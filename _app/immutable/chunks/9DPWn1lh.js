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
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
import { d as _m, a as z, f as X, c as qn, e as Kn, t as xo } from "./B2n41Y6H.js";
import { o as vr, a as lc } from "./BDiDAp2H.js";
import { aX as km, U as Sm, h as Ds, d as xm, q as cc, v as mr, u as $d, G as Tm, aY as Em, aP as Am, aZ as Mm, a_ as Pm, a$ as Cm, b0 as Ud, Q as zr, Y as vu, b1 as Rm, r as _, b as Lm, m as Im, aw as Si, a8 as Q, ae as Ht, w as i, a9 as L, b2 as Jt, p as bt, B as yt, f as xt, a as wt, t as ue, s as T, c as S, x as ve, aL as hn, b3 as Yr, b4 as Sa, y as dl, ak as Om } from "./CA2ViqGK.js";
import { d as pn, a as oe, e as Mn, s as J } from "./nlfkhrBh.js";
import { B as Fm, i as Re } from "./qttXzvwW.js";
import { b as fn } from "./CWS0aOqh.js";
import { _ as Nm, p as Mt, c as gu } from "./wQEP9J7G.js";
import { t as Dm, s as rt, c as wr } from "./B0Vp23SB.js";
import { D as Bm, C as yu, c as $m, t as Gi, p as Um, a as Wm, d as zm, r as Hm, b as jm, P as xa } from "./BtSAfBMJ.js";
import { s as re, r as It, a as On, b as Fn } from "./D-ZxpiCb.js";
import { e as Qe, i as di } from "./98dOq9ol.js";
import { i as uc } from "./PcqeKypV.js";
let dx;
let __tla = (async () => {
  var _e, _t, _n, _dc_instances, r_fn, _e2, _t2;
  const Vm = Symbol("NaN");
  function qm(n, e, t) {
    Ds && xm();
    var r = new Fm(n), s = !km();
    Sm(() => {
      var o = e();
      o !== o && (o = Vm), s && o !== null && typeof o == "object" && (o = {}), r.ensure(o, t);
    });
  }
  function Gn(n, e, t) {
    cc(() => {
      var r = mr(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var s = false, o = {};
        $d(() => {
          var l = t();
          Tm(l), s && Em(o, l) && (o = l, r.update(l));
        }), s = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function Ta(n, e = {}, t, r) {
    for (var s in t) {
      var o = t[s];
      e[s] !== o && (t[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
    }
  }
  function Lt(n, e, t, r) {
    var s = n.__style;
    if (Ds || s !== e) {
      var o = Dm(e, r);
      (!Ds || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Ta(n, t == null ? void 0 : t[0], r[0]), Ta(n, t == null ? void 0 : t[1], r[1], "important")) : Ta(n, t, r));
    return r;
  }
  function jr(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Mm(e)) return Pm();
      for (var r of n.options) r.selected = e.includes(hi(r));
      return;
    }
    for (r of n.options) {
      var s = hi(r);
      if (Cm(s, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function us(n) {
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
    }), Am(() => {
      e.disconnect();
    });
  }
  function Ym(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), s = true;
    Ud(n, "change", (o) => {
      var l = o ? "[selected]" : ":checked", u;
      if (n.multiple) u = [].map.call(n.querySelectorAll(l), hi);
      else {
        var d = n.querySelector(l) ?? n.querySelector("option:not([disabled])");
        u = d && hi(d);
      }
      t(u), n.__value = u, zr !== null && r.add(zr);
    }), cc(() => {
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
    }), us(n);
  }
  function hi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let Ea = null;
  function Gm() {
    var _a, _b2;
    if (Ea === null) {
      var n = Im("select");
      n.innerHTML = _m("<option><span>t</span></option>"), Ea = ((_b2 = (_a = n.firstChild) == null ? void 0 : _a.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return Ea;
  }
  function Xm(n, e) {
    var t = Ds;
    Gm() || (vu(false), n.textContent = "", n.append(Rm("")));
    try {
      e();
    } finally {
      t && (Ds ? _(n) : (vu(true), Lm(n)));
    }
  }
  function Wd(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Ud(n, "input", async (s) => {
      var o = s ? n.defaultValue : n.value;
      if (o = Aa(n) ? Ma(o) : o, t(o), zr !== null && r.add(zr), await Si(), o !== (o = e())) {
        var l = n.selectionStart, u = n.selectionEnd, d = n.value.length;
        if (n.value = o ?? "", u !== null) {
          var f = n.value.length;
          l === u && u === d && f > d ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = l, n.selectionEnd = Math.min(u, f));
        }
      }
    }), (Ds && n.defaultValue !== n.value || mr(e) == null && n.value) && (t(Aa(n) ? Ma(n.value) : n.value), zr !== null && r.add(zr)), $d(() => {
      var s = e();
      if (n === document.activeElement) {
        var o = zr;
        if (r.has(o)) return;
      }
      Aa(n) && s === Ma(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
    });
  }
  function Aa(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Ma(n) {
    return n === "" ? null : +n;
  }
  const _dc = class _dc {
    constructor(e) {
      __privateAdd(this, _dc_instances);
      __privateAdd(this, _e, /* @__PURE__ */ new WeakMap());
      __privateAdd(this, _t);
      __privateAdd(this, _n);
      __privateSet(this, _n, e);
    }
    observe(e, t) {
      var r = __privateGet(this, _e).get(e) || /* @__PURE__ */ new Set();
      return r.add(t), __privateGet(this, _e).set(e, r), __privateMethod(this, _dc_instances, r_fn).call(this).observe(e, __privateGet(this, _n)), () => {
        var s = __privateGet(this, _e).get(e);
        s.delete(t), s.size === 0 && (__privateGet(this, _e).delete(e), __privateGet(this, _t).unobserve(e));
      };
    }
  };
  _e = new WeakMap();
  _t = new WeakMap();
  _n = new WeakMap();
  _dc_instances = new WeakSet();
  r_fn = function() {
    return __privateGet(this, _t) ?? __privateSet(this, _t, new ResizeObserver((e) => {
      for (var t of e) {
        _dc.entries.set(t.target, t);
        for (var r of __privateGet(this, _e).get(t.target) || []) r(t);
      }
    }));
  };
  __publicField(_dc, "entries", /* @__PURE__ */ new WeakMap());
  let dc = _dc;
  var Km = new dc({
    box: "border-box"
  });
  function Jm(n, e, t) {
    var r = Km.observe(n, () => t(n[e]));
    cc(() => (mr(() => t(n[e])), r));
  }
  const pr = [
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
  ], Go = "normal";
  function Hs(n) {
    return pr.find((e) => e.id === n) ?? pr.find((e) => e.id === Go);
  }
  function zd(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function Qm(n = {}) {
    var _a2, _b2, _c2, _d2, _e4, _f2;
    var e;
    (function() {
      var _a3;
      function a(j) {
        j = j.split("-")[0];
        for (var ke = j.split(".").slice(0, 3); ke.length < 3; ) ke.push("00");
        return ke = ke.map((Ie, je, He) => Ie.padStart(2, "0")), ke.join("");
      }
      var c = (j) => [
        j / 1e4 | 0,
        (j / 100 | 0) % 100,
        j % 100
      ].join("."), h = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? a(process.versions.node) : h;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${c(180300)} (detected v${c(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var P = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? a(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : h;
        if (P < 15e4) throw new Error(`This emscripten-generated code requires Safari v${c(15e4)} (detected v${P})`);
        var O = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : h;
        if (O < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${O})`);
        var B = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : h;
        if (B < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${B})`);
      }
    })();
    var t = n, r = !!globalThis.window, s = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", l = !r && !o && !s;
    if (o) {
      const { createRequire: a } = await Nm(async () => {
        const { createRequire: c } = await import("./98dOq9ol.js").then((h) => h._);
        return {
          createRequire: c
        };
      }, __vite__mapDeps([0,1]), import.meta.url);
      var u = a(import.meta.url);
    }
    t.expectedDataFileDownloads || (t.expectedDataFileDownloads = 0), t.expectedDataFileDownloads++, (() => {
      var a = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, c = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
      if (a || c) return;
      var h = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      async function p(w) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var P = "build/micropolisengine.data", O = "micropolisengine.data", B = t.locateFile ? t.locateFile(O, "") : O, j = w.remote_package_size;
        async function ke(Oe, at) {
          if (h) {
            var St = u("fs").readFileSync(Oe);
            return new Uint8Array(St).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Wt = await fetch(Oe);
          } catch (ur) {
            throw new Error(`Network Error: ${Oe}`, {
              e: ur
            });
          }
          if (!Wt.ok) throw new Error(`${Wt.status}: ${Wt.url}`);
          const $t = [], Kt = Wt.headers, ln = Number(Kt.get("Content-Length") || at);
          let Sn = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const zn = Wt.body.getReader();
          for (; ; ) {
            var { done: dn, value: bs } = await zn.read();
            if (dn) break;
            $t.push(bs), Sn += bs.length, t.dataFileDownloads[Oe] = {
              loaded: Sn,
              total: ln
            };
            let ur = 0, Yi = 0;
            for (const mu of Object.values(t.dataFileDownloads)) ur += mu.loaded, Yi += mu.total;
            t.setStatus && t.setStatus(`Downloading data... (${ur}/${Yi})`);
          }
          const Js = new Uint8Array($t.map((ur) => ur.length).reduce((ur, Yi) => ur + Yi, 0));
          let pu = 0;
          for (const ur of $t) Js.set(ur, pu), pu += ur.length;
          return Js.buffer;
        }
        var Ie, je = t.getPreloadedPackage && t.getPreloadedPackage(B, j);
        je || (Ie = ke(B, j));
        async function He(Oe) {
          function at(Kt, ln) {
            if (!Kt) throw new Error(ln);
          }
          Oe.FS_createPath("/", "cities", true, true);
          for (var St of w.files) {
            var Wt = St.filename;
            Oe.addRunDependency(`fp ${Wt}`);
          }
          async function $t(Kt) {
            at(Kt, "Loading data file failed."), at(Kt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Kt.constructor.name);
            var ln = new Uint8Array(Kt);
            for (var Sn of w.files) {
              var zn = Sn.filename, dn = ln.subarray(Sn.start, Sn.end);
              Oe.FS_createDataFile(zn, null, dn, true, true, true), Oe.removeRunDependency(`fp ${zn}`);
            }
            Oe.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Oe.addRunDependency("datafile_build/micropolisengine.data"), Oe.preloadResults || (Oe.preloadResults = {}), Oe.preloadResults[P] = {
            fromCache: false
          }, je || (je = await Ie), $t(je);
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
    var d = t.preRun.slice();
    if (!t.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    d.forEach((a) => {
      if (t.preRun.indexOf(a) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var f = (a, c) => {
      throw c;
    }, v = import.meta.url, g = "";
    function y(a) {
      return t.locateFile ? t.locateFile(a, g) : g + a;
    }
    var k, M;
    if (o) {
      if (!(((_e4 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e4.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var m = u("node:fs");
      v.startsWith("file:") && (g = u("node:path").dirname(u("node:url").fileURLToPath(v)) + "/"), M = (c) => {
        c = R(c) ? new URL(c) : c;
        var h = m.readFileSync(c);
        return E(Buffer.isBuffer(h)), h;
      }, k = async (c, h = true) => {
        c = R(c) ? new URL(c) : c;
        var p = m.readFileSync(c, h ? void 0 : "utf8");
        return E(h ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (c, h) => {
        throw process.exitCode = c, h;
      };
    } else if (!l) if (r || s) {
      try {
        g = new URL(".", v).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      s && (M = (a) => {
        var c = new XMLHttpRequest();
        return c.open("GET", a, false), c.responseType = "arraybuffer", c.send(null), new Uint8Array(c.response);
      }), k = async (a) => {
        E(!R(a), "readAsync does not work with file:// URLs");
        var c = await fetch(a, {
          credentials: "same-origin"
        });
        if (c.ok) return c.arrayBuffer();
        throw new Error(c.status + " : " + c.url);
      };
    } else throw new Error("environment detection error");
    var A = console.log.bind(console), I = console.error.bind(console);
    E(!l, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var x;
    globalThis.WebAssembly || I("no native wasm support detected");
    var C = false;
    function E(a, c) {
      a || _e3("Assertion failed" + (c ? ": " + c : ""));
    }
    var R = (a) => a.startsWith("file://");
    function F() {
      var a = wa();
      E((a & 3) == 0), a == 0 && (a += 4), ee[a >> 2] = 34821223, ee[a + 4 >> 2] = 2310721022, ee[0] = 1668509029;
    }
    function $() {
      if (!C) {
        var a = wa();
        a == 0 && (a += 4);
        var c = ee[a >> 2], h = ee[a + 4 >> 2];
        (c != 34821223 || h != 2310721022) && _e3(`Stack overflow! Stack cookie has been overwritten at ${Ke(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ke(h)} ${Ke(c)}`), ee[0] != 1668509029 && _e3("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var a = new Int16Array(1), c = new Int8Array(a.buffer);
      a[0] = 25459, (c[0] !== 115 || c[1] !== 99) && _e3("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function D(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        set() {
          _e3(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function W(a) {
      return () => E(false, `call to '${a}' via reference taken before Wasm module initialization`);
    }
    function me(a) {
      Object.getOwnPropertyDescriptor(t, a) && _e3(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`);
    }
    function be(a) {
      return a === "FS_createPath" || a === "FS_createDataFile" || a === "FS_createPreloadedFile" || a === "FS_preloadFile" || a === "FS_unlink" || a === "addRunDependency" || a === "FS_createLazyFile" || a === "FS_createDevice" || a === "removeRunDependency";
    }
    function Z(a) {
      se(a);
    }
    function se(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        get() {
          var c = `'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          be(a) && (c += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), _e3(c);
        }
      });
    }
    var K, te, de = false;
    function G() {
      var a = qi.buffer;
      Be = new Int8Array(a), ce = new Int16Array(a), We = new Uint8Array(a), t.HEAPU16 = we = new Uint16Array(a), Y = new Int32Array(a), ee = new Uint32Array(a), ht = new Float32Array(a), ie = new Float64Array(a), Fe = new BigInt64Array(a), Ge = new BigUint64Array(a);
    }
    E(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function pe() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) Ce(t.preRun.shift());
      D("preRun"), ze(ne);
    }
    function Se() {
      E(!de), de = true, $(), !t.noFSInit && !b.initialized && b.init(), ys.__wasm_call_ctors(), b.ignorePermissions = false;
    }
    function Le() {
      if ($(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) ct(t.postRun.shift());
      D("postRun"), ze(lt);
    }
    function _e3(a) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, a), a = `Aborted(${a})`, I(a), C = true;
      var c = new WebAssembly.RuntimeError(a);
      throw te == null ? void 0 : te(c), c;
    }
    function q(a, c) {
      return (...h) => {
        E(de, `native function \`${a}\` called before runtime initialization`);
        var p = ys[a];
        return E(p, `exported native function \`${a}\` not found`), E(h.length <= c, `native function \`${a}\` called with ${h.length} args but expects ${c}`), p(...h);
      };
    }
    var fe;
    function xe() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Pe(a) {
      if (a == fe && x) return new Uint8Array(x);
      if (M) return M(a);
      throw "both async and sync fetching of the wasm failed";
    }
    async function he(a) {
      if (!x) try {
        var c = await k(a);
        return new Uint8Array(c);
      } catch {
      }
      return Pe(a);
    }
    async function Ue(a, c) {
      try {
        var h = await he(a), p = await WebAssembly.instantiate(h, c);
        return p;
      } catch (w) {
        I(`failed to asynchronously prepare wasm: ${w}`), R(a) && I(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), _e3(w);
      }
    }
    async function Ye(a, c, h) {
      if (!a && !o) try {
        var p = fetch(c, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, h);
        return w;
      } catch (P) {
        I(`wasm streaming compile failed: ${P}`), I("falling back to ArrayBuffer instantiation");
      }
      return Ue(c, h);
    }
    function qe() {
      var a = {
        env: hu,
        wasi_snapshot_preview1: hu
      };
      return a;
    }
    async function ae() {
      function a(O, B) {
        return ys = O.exports, ym(ys), G(), ys;
      }
      var c = t;
      function h(O) {
        return E(t === c, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), c = null, a(O.instance);
      }
      var p = qe();
      if (t.instantiateWasm) return new Promise((O, B) => {
        try {
          t.instantiateWasm(p, (j, ke) => {
            O(a(j, ke));
          });
        } catch (j) {
          I(`Module.instantiateWasm callback failed with error: ${j}`), B(j);
        }
      });
      fe ?? (fe = xe());
      var w = await Ye(x, fe, p), P = h(w);
      return P;
    }
    class U {
      constructor(c) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${c})`, this.status = c;
      }
    }
    var ce, Y, Fe, Be, ht, ie, we, ee, Ge, We, ze = (a) => {
      for (; a.length > 0; ) a.shift()(t);
    }, lt = [], ct = (a) => lt.push(a), ne = [], Ce = (a) => ne.push(a), Ve = true;
    function Ke(a) {
      return E(typeof a == "number", `ptrToString expects a number, got ${typeof a}`), a >>>= 0, "0x" + a.toString(16).padStart(8, "0");
    }
    var Ne = (a) => {
      Ne.shown || (Ne.shown = {}), Ne.shown[a] || (Ne.shown[a] = 1, o && (a = "warning: " + a), I(a));
    }, De = globalThis.TextDecoder && new TextDecoder(), Te = (a, c, h, p) => {
      var w = c + h;
      if (p) return w;
      for (; a[c] && !(c >= w); ) ++c;
      return c;
    }, Ae = (a, c = 0, h, p) => {
      var w = Te(a, c, h, p);
      if (w - c > 16 && a.buffer && De) return De.decode(a.subarray(c, w));
      for (var P = ""; c < w; ) {
        var O = a[c++];
        if (!(O & 128)) {
          P += String.fromCharCode(O);
          continue;
        }
        var B = a[c++] & 63;
        if ((O & 224) == 192) {
          P += String.fromCharCode((O & 31) << 6 | B);
          continue;
        }
        var j = a[c++] & 63;
        if ((O & 240) == 224 ? O = (O & 15) << 12 | B << 6 | j : ((O & 248) != 240 && Ne(`Invalid UTF-8 leading byte ${Ke(O)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), O = (O & 7) << 18 | B << 12 | j << 6 | a[c++] & 63), O < 65536) P += String.fromCharCode(O);
        else {
          var ke = O - 65536;
          P += String.fromCharCode(55296 | ke >> 10, 56320 | ke & 1023);
        }
      }
      return P;
    }, Ze = (a, c, h) => (E(typeof a == "number", `UTF8ToString expects a number (got ${typeof a})`), a ? Ae(We, a, c, h) : ""), kt = (a, c, h, p) => _e3(`Assertion failed: ${Ze(a)}, at: ` + [
      c ? Ze(c) : "unknown filename",
      h,
      p ? Ze(p) : "unknown function"
    ]);
    class et {
      constructor(c) {
        this.excPtr = c, this.ptr = c - 24;
      }
      set_type(c) {
        ee[this.ptr + 4 >> 2] = c;
      }
      get_type() {
        return ee[this.ptr + 4 >> 2];
      }
      set_destructor(c) {
        ee[this.ptr + 8 >> 2] = c;
      }
      get_destructor() {
        return ee[this.ptr + 8 >> 2];
      }
      set_caught(c) {
        c = c ? 1 : 0, Be[this.ptr + 12] = c;
      }
      get_caught() {
        return Be[this.ptr + 12] != 0;
      }
      set_rethrown(c) {
        c = c ? 1 : 0, Be[this.ptr + 13] = c;
      }
      get_rethrown() {
        return Be[this.ptr + 13] != 0;
      }
      init(c, h) {
        this.set_adjusted_ptr(0), this.set_type(c), this.set_destructor(h);
      }
      set_adjusted_ptr(c) {
        ee[this.ptr + 16 >> 2] = c;
      }
      get_adjusted_ptr() {
        return ee[this.ptr + 16 >> 2];
      }
    }
    var Ot = (a, c, h) => {
      var p = new et(a);
      p.init(c, h), E(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, _t3 = () => {
      E(Bt.varargs != null);
      var a = Y[+Bt.varargs >> 2];
      return Bt.varargs += 4, a;
    }, Pt = _t3, Xe = {
      isAbs: (a) => a.charAt(0) === "/",
      splitPath: (a) => {
        var c = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return c.exec(a).slice(1);
      },
      normalizeArray: (a, c) => {
        for (var h = 0, p = a.length - 1; p >= 0; p--) {
          var w = a[p];
          w === "." ? a.splice(p, 1) : w === ".." ? (a.splice(p, 1), h++) : h && (a.splice(p, 1), h--);
        }
        if (c) for (; h; h--) a.unshift("..");
        return a;
      },
      normalize: (a) => {
        var c = Xe.isAbs(a), h = a.slice(-1) === "/";
        return a = Xe.normalizeArray(a.split("/").filter((p) => !!p), !c).join("/"), !a && !c && (a = "."), a && h && (a += "/"), (c ? "/" : "") + a;
      },
      dirname: (a) => {
        var c = Xe.splitPath(a), h = c[0], p = c[1];
        return !h && !p ? "." : (p && (p = p.slice(0, -1)), h + p);
      },
      basename: (a) => a && a.match(/([^\/]+|\/)\/*$/)[1],
      join: (...a) => Xe.normalize(a.join("/")),
      join2: (a, c) => Xe.normalize(a + "/" + c)
    }, jt = () => {
      if (o) {
        var a = u("node:crypto");
        return (c) => a.randomFillSync(c);
      }
      return (c) => (crypto.getRandomValues(c), 0);
    }, Vt = (a) => (Vt = jt())(a), mt = {
      resolve: (...a) => {
        for (var c = "", h = false, p = a.length - 1; p >= -1 && !h; p--) {
          var w = p >= 0 ? a[p] : b.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          c = w + "/" + c, h = Xe.isAbs(w);
        }
        return c = Xe.normalizeArray(c.split("/").filter((P) => !!P), !h).join("/"), (h ? "/" : "") + c || ".";
      },
      relative: (a, c) => {
        a = mt.resolve(a).slice(1), c = mt.resolve(c).slice(1);
        function h(ke) {
          for (var Ie = 0; Ie < ke.length && ke[Ie] === ""; Ie++) ;
          for (var je = ke.length - 1; je >= 0 && ke[je] === ""; je--) ;
          return Ie > je ? [] : ke.slice(Ie, je - Ie + 1);
        }
        for (var p = h(a.split("/")), w = h(c.split("/")), P = Math.min(p.length, w.length), O = P, B = 0; B < P; B++) if (p[B] !== w[B]) {
          O = B;
          break;
        }
        for (var j = [], B = O; B < p.length; B++) j.push("..");
        return j = j.concat(w.slice(O)), j.join("/");
      }
    }, Je = [], Tt = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var p = a.charCodeAt(h);
        p <= 127 ? c++ : p <= 2047 ? c += 2 : p >= 55296 && p <= 57343 ? (c += 4, ++h) : c += 3;
      }
      return c;
    }, Ft = (a, c, h, p) => {
      if (E(typeof a == "string", `stringToUTF8Array expects a string (got ${typeof a})`), !(p > 0)) return 0;
      for (var w = h, P = h + p - 1, O = 0; O < a.length; ++O) {
        var B = a.codePointAt(O);
        if (B <= 127) {
          if (h >= P) break;
          c[h++] = B;
        } else if (B <= 2047) {
          if (h + 1 >= P) break;
          c[h++] = 192 | B >> 6, c[h++] = 128 | B & 63;
        } else if (B <= 65535) {
          if (h + 2 >= P) break;
          c[h++] = 224 | B >> 12, c[h++] = 128 | B >> 6 & 63, c[h++] = 128 | B & 63;
        } else {
          if (h + 3 >= P) break;
          B > 1114111 && Ne(`Invalid Unicode code point ${Ke(B)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), c[h++] = 240 | B >> 18, c[h++] = 128 | B >> 12 & 63, c[h++] = 128 | B >> 6 & 63, c[h++] = 128 | B & 63, O++;
        }
      }
      return c[h] = 0, h - w;
    }, an = (a, c, h) => {
      var p = Tt(a) + 1, w = new Array(p), P = Ft(a, w, 0, w.length);
      return w.length = P, w;
    }, _n2 = () => {
      var _a3;
      if (!Je.length) {
        var a = null;
        if (o) {
          var c = 256, h = Buffer.alloc(c), p = 0, w = process.stdin.fd;
          try {
            p = m.readSync(w, h, 0, c);
          } catch (P) {
            if (P.toString().includes("EOF")) p = 0;
            else throw P;
          }
          p > 0 && (a = h.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (a = window.prompt("Input: "), a !== null && (a += `
`));
        if (!a) return null;
        Je = an(a);
      }
      return Je.shift();
    }, cn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(a, c) {
        cn.ttys[a] = {
          input: [],
          output: [],
          ops: c
        }, b.registerDevice(a, cn.stream_ops);
      },
      stream_ops: {
        open(a) {
          var c = cn.ttys[a.node.rdev];
          if (!c) throw new b.ErrnoError(43);
          a.tty = c, a.seekable = false;
        },
        close(a) {
          a.tty.ops.fsync(a.tty);
        },
        fsync(a) {
          a.tty.ops.fsync(a.tty);
        },
        read(a, c, h, p, w) {
          if (!a.tty || !a.tty.ops.get_char) throw new b.ErrnoError(60);
          for (var P = 0, O = 0; O < p; O++) {
            var B;
            try {
              B = a.tty.ops.get_char(a.tty);
            } catch {
              throw new b.ErrnoError(29);
            }
            if (B === void 0 && P === 0) throw new b.ErrnoError(6);
            if (B == null) break;
            P++, c[h + O] = B;
          }
          return P && (a.node.atime = Date.now()), P;
        },
        write(a, c, h, p, w) {
          if (!a.tty || !a.tty.ops.put_char) throw new b.ErrnoError(60);
          try {
            for (var P = 0; P < p; P++) a.tty.ops.put_char(a.tty, c[h + P]);
          } catch {
            throw new b.ErrnoError(29);
          }
          return p && (a.node.mtime = a.node.ctime = Date.now()), P;
        }
      },
      default_tty_ops: {
        get_char(a) {
          return _n2();
        },
        put_char(a, c) {
          c === null || c === 10 ? (A(Ae(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (A(Ae(a.output)), a.output = []);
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
        ioctl_tcsets(a, c, h) {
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
          c === null || c === 10 ? (I(Ae(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (I(Ae(a.output)), a.output = []);
        }
      }
    }, Et = (a) => {
      _e3("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ee = {
      ops_table: null,
      mount(a) {
        return Ee.createNode(null, "/", 16895, 0);
      },
      createNode(a, c, h, p) {
        if (b.isBlkdev(h) || b.isFIFO(h)) throw new b.ErrnoError(63);
        Ee.ops_table || (Ee.ops_table = {
          dir: {
            node: {
              getattr: Ee.node_ops.getattr,
              setattr: Ee.node_ops.setattr,
              lookup: Ee.node_ops.lookup,
              mknod: Ee.node_ops.mknod,
              rename: Ee.node_ops.rename,
              unlink: Ee.node_ops.unlink,
              rmdir: Ee.node_ops.rmdir,
              readdir: Ee.node_ops.readdir,
              symlink: Ee.node_ops.symlink
            },
            stream: {
              llseek: Ee.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Ee.node_ops.getattr,
              setattr: Ee.node_ops.setattr
            },
            stream: {
              llseek: Ee.stream_ops.llseek,
              read: Ee.stream_ops.read,
              write: Ee.stream_ops.write,
              mmap: Ee.stream_ops.mmap,
              msync: Ee.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Ee.node_ops.getattr,
              setattr: Ee.node_ops.setattr,
              readlink: Ee.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Ee.node_ops.getattr,
              setattr: Ee.node_ops.setattr
            },
            stream: b.chrdev_stream_ops
          }
        });
        var w = b.createNode(a, c, h, p);
        return b.isDir(w.mode) ? (w.node_ops = Ee.ops_table.dir.node, w.stream_ops = Ee.ops_table.dir.stream, w.contents = {}) : b.isFile(w.mode) ? (w.node_ops = Ee.ops_table.file.node, w.stream_ops = Ee.ops_table.file.stream, w.usedBytes = 0, w.contents = Ee.emptyFileContents ?? (Ee.emptyFileContents = new Uint8Array(0))) : b.isLink(w.mode) ? (w.node_ops = Ee.ops_table.link.node, w.stream_ops = Ee.ops_table.link.stream) : b.isChrdev(w.mode) && (w.node_ops = Ee.ops_table.chrdev.node, w.stream_ops = Ee.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), a && (a.contents[c] = w, a.atime = a.mtime = a.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(a) {
        return E(b.isFile(a.mode), "getFileDataAsTypedArray called on non-file"), a.contents.subarray(0, a.usedBytes);
      },
      expandFileStorage(a, c) {
        var h = a.contents.length;
        if (!(h >= c)) {
          var p = 1024 * 1024;
          c = Math.max(c, h * (h < p ? 2 : 1.125) >>> 0), h && (c = Math.max(c, 256));
          var w = Ee.getFileDataAsTypedArray(a);
          a.contents = new Uint8Array(c), a.contents.set(w);
        }
      },
      resizeFileStorage(a, c) {
        if (a.usedBytes != c) {
          var h = a.contents;
          a.contents = new Uint8Array(c), a.contents.set(h.subarray(0, Math.min(c, a.usedBytes))), a.usedBytes = c;
        }
      },
      node_ops: {
        getattr(a) {
          var c = {};
          return c.dev = b.isChrdev(a.mode) ? a.id : 1, c.ino = a.id, c.mode = a.mode, c.nlink = 1, c.uid = 0, c.gid = 0, c.rdev = a.rdev, b.isDir(a.mode) ? c.size = 4096 : b.isFile(a.mode) ? c.size = a.usedBytes : b.isLink(a.mode) ? c.size = a.link.length : c.size = 0, c.atime = new Date(a.atime), c.mtime = new Date(a.mtime), c.ctime = new Date(a.ctime), c.blksize = 4096, c.blocks = Math.ceil(c.size / c.blksize), c;
        },
        setattr(a, c) {
          for (const h of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) c[h] != null && (a[h] = c[h]);
          c.size !== void 0 && Ee.resizeFileStorage(a, c.size);
        },
        lookup(a, c) {
          throw new b.ErrnoError(44);
        },
        mknod(a, c, h, p) {
          return Ee.createNode(a, c, h, p);
        },
        rename(a, c, h) {
          var p;
          try {
            p = b.lookupNode(c, h);
          } catch {
          }
          if (p) {
            if (b.isDir(a.mode)) for (var w in p.contents) throw new b.ErrnoError(55);
            b.hashRemoveNode(p);
          }
          delete a.parent.contents[a.name], c.contents[h] = a, a.name = h, c.ctime = c.mtime = a.parent.ctime = a.parent.mtime = Date.now();
        },
        unlink(a, c) {
          delete a.contents[c], a.ctime = a.mtime = Date.now();
        },
        rmdir(a, c) {
          var h = b.lookupNode(a, c);
          for (var p in h.contents) throw new b.ErrnoError(55);
          delete a.contents[c], a.ctime = a.mtime = Date.now();
        },
        readdir(a) {
          return [
            ".",
            "..",
            ...Object.keys(a.contents)
          ];
        },
        symlink(a, c, h) {
          var p = Ee.createNode(a, c, 41471, 0);
          return p.link = h, p;
        },
        readlink(a) {
          if (!b.isLink(a.mode)) throw new b.ErrnoError(28);
          return a.link;
        }
      },
      stream_ops: {
        read(a, c, h, p, w) {
          var P = a.node.contents;
          if (w >= a.node.usedBytes) return 0;
          var O = Math.min(a.node.usedBytes - w, p);
          return E(O >= 0), c.set(P.subarray(w, w + O), h), O;
        },
        write(a, c, h, p, w, P) {
          if (E(c.subarray, "FS.write expects a TypedArray"), c.buffer === Be.buffer && (P = false), !p) return 0;
          var O = a.node;
          return O.mtime = O.ctime = Date.now(), P ? (E(w === 0, "canOwn must imply no weird position inside the file"), O.contents = c.subarray(h, h + p), O.usedBytes = p) : O.usedBytes === 0 && w === 0 ? (O.contents = c.slice(h, h + p), O.usedBytes = p) : (Ee.expandFileStorage(O, w + p), O.contents.set(c.subarray(h, h + p), w), O.usedBytes = Math.max(O.usedBytes, w + p)), p;
        },
        llseek(a, c, h) {
          var p = c;
          if (h === 1 ? p += a.position : h === 2 && b.isFile(a.node.mode) && (p += a.node.usedBytes), p < 0) throw new b.ErrnoError(28);
          return p;
        },
        mmap(a, c, h, p, w) {
          if (!b.isFile(a.node.mode)) throw new b.ErrnoError(43);
          var P, O, B = a.node.contents;
          if (!(w & 2) && B.buffer === Be.buffer) O = false, P = B.byteOffset;
          else {
            if (O = true, P = Et(), !P) throw new b.ErrnoError(48);
            B && ((h > 0 || h + c < B.length) && (B.subarray ? B = B.subarray(h, h + c) : B = Array.prototype.slice.call(B, h, h + c)), Be.set(B, P));
          }
          return {
            ptr: P,
            allocated: O
          };
        },
        msync(a, c, h, p, w) {
          return Ee.stream_ops.write(a, c, 0, p, h, false), 0;
        }
      }
    }, tt = (a) => {
      if (typeof a != "string") return a;
      var c = {
        r: 0,
        "r+": 2,
        w: 577,
        "w+": 578,
        a: 1089,
        "a+": 1090
      }, h = c[a];
      if (typeof h > "u") throw new Error(`Unknown file open mode: ${a}`);
      return h;
    }, ut = (a) => (typeof a == "string" && (a = an(a)), a.subarray || (a = new Uint8Array(a)), a), nt = (a, c) => {
      var h = 0;
      return a && (h |= 365), c && (h |= 146), h;
    }, tn = (a) => Ze(uu(a)), nn = {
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
    }, Pn = async (a) => {
      var c = await k(a);
      return E(c, `Loading data file "${a}" failed (no arrayBuffer).`), new Uint8Array(c);
    }, Nn = (...a) => b.createDataFile(...a), H = (a) => {
      for (var c = a; ; ) {
        if (!st[a]) return a;
        a = c + Math.random();
      }
    }, ge = 0, $e = null, st = {}, vt = null, it = (a) => {
      var _a3;
      if (ge--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, ge), E(a, "removeRunDependency requires an ID"), E(st[a]), delete st[a], ge == 0 && (vt !== null && (clearInterval(vt), vt = null), $e)) {
        var c = $e;
        $e = null, c();
      }
    }, Rt = (a) => {
      var _a3, _b3;
      ge++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, ge), E(a, "addRunDependency requires an ID"), E(!st[a]), st[a] = 1, vt === null && globalThis.setInterval && (vt = setInterval(() => {
        if (C) {
          clearInterval(vt), vt = null;
          return;
        }
        var c = false;
        for (var h in st) c || (c = true, I("still waiting on run dependencies:")), I(`dependency: ${h}`);
        c && I("(end of list)");
      }, 1e4), (_b3 = vt.unref) == null ? void 0 : _b3.call(vt));
    }, Nt = [], qt = async (a, c) => {
      typeof Browser < "u" && Browser.init();
      for (var h of Nt) if (h.canHandle(c)) return E(h.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), h.handle(a, c);
      return a;
    }, Dt = async (a, c, h, p, w, P, O, B) => {
      var j = c ? mt.resolve(Xe.join2(a, c)) : a, ke = H(`cp ${j}`);
      Rt(ke);
      try {
        var Ie = h;
        typeof h == "string" && (Ie = await Pn(h)), Ie = await qt(Ie, j), B == null ? void 0 : B(), P || Nn(a, c, Ie, p, w, O);
      } finally {
        it(ke);
      }
    }, xn = (a, c, h, p, w, P, O, B, j, ke) => {
      Dt(a, c, h, p, w, B, j, ke).then(P).catch(O);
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
          super(de ? tn(a) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = a;
          for (var c in nn) if (nn[c] === a) {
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
        constructor(a, c, h, p) {
          __publicField(this, "node_ops", {});
          __publicField(this, "stream_ops", {});
          __publicField(this, "readMode", 365);
          __publicField(this, "writeMode", 146);
          __publicField(this, "mounted", null);
          a || (a = this), this.parent = a, this.mount = a.mount, this.id = b.nextInode++, this.name = c, this.mode = h, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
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
        c.follow_mount ?? (c.follow_mount = true), Xe.isAbs(a) || (a = b.cwd() + "/" + a);
        e: for (var h = 0; h < 40; h++) {
          for (var p = a.split("/").filter((ke) => !!ke), w = b.root, P = "/", O = 0; O < p.length; O++) {
            var B = O === p.length - 1;
            if (B && c.parent) break;
            if (p[O] !== ".") {
              if (p[O] === "..") {
                if (P = Xe.dirname(P), b.isRoot(w)) {
                  a = P + "/" + p.slice(O + 1).join("/"), h--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              P = Xe.join2(P, p[O]);
              try {
                w = b.lookupNode(w, p[O]);
              } catch (ke) {
                if ((ke == null ? void 0 : ke.errno) === 44 && B && c.noent_okay) return {
                  path: P
                };
                throw ke;
              }
              if (b.isMountpoint(w) && (!B || c.follow_mount) && (w = w.mounted.root), b.isLink(w.mode) && (!B || c.follow)) {
                if (!w.node_ops.readlink) throw new b.ErrnoError(52);
                var j = w.node_ops.readlink(w);
                Xe.isAbs(j) || (j = Xe.dirname(P) + "/" + j), a = j + "/" + p.slice(O + 1).join("/");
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
            var h = a.mount.mountpoint;
            return c ? h[h.length - 1] !== "/" ? `${h}/${c}` : h + c : h;
          }
          c = c ? `${a.name}/${c}` : a.name, a = a.parent;
        }
      },
      hashName(a, c) {
        for (var h = 0, p = 0; p < c.length; p++) h = (h << 5) - h + c.charCodeAt(p) | 0;
        return (a + h >>> 0) % b.nameTable.length;
      },
      hashAddNode(a) {
        var c = b.hashName(a.parent.id, a.name);
        a.name_next = b.nameTable[c], b.nameTable[c] = a;
      },
      hashRemoveNode(a) {
        var c = b.hashName(a.parent.id, a.name);
        if (b.nameTable[c] === a) b.nameTable[c] = a.name_next;
        else for (var h = b.nameTable[c]; h; ) {
          if (h.name_next === a) {
            h.name_next = a.name_next;
            break;
          }
          h = h.name_next;
        }
      },
      lookupNode(a, c) {
        var h = b.mayLookup(a);
        if (h) throw new b.ErrnoError(h);
        for (var p = b.hashName(a.id, c), w = b.nameTable[p]; w; w = w.name_next) {
          var P = w.name;
          if (w.parent.id === a.id && P === c) return w;
        }
        return b.lookup(a, c);
      },
      createNode(a, c, h, p) {
        E(typeof a == "object");
        var w = new b.FSNode(a, c, h, p);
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
          var h = b.lookupNode(a, c);
          return 20;
        } catch {
        }
        return b.nodePermissions(a, "wx");
      },
      mayDelete(a, c, h) {
        var p;
        try {
          p = b.lookupNode(a, c);
        } catch (P) {
          return P.errno;
        }
        var w = b.nodePermissions(a, "wx");
        if (w) return w;
        if (h) {
          if (!b.isDir(p.mode)) return 54;
          if (b.isRoot(p) || b.getPath(p) === b.cwd()) return 10;
        } else if (b.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(a, c) {
        if (!a) return 44;
        if (b.isLink(a.mode)) return 32;
        var h = b.flagsToPermissionString(c);
        return b.isDir(a.mode) && (h !== "r" || c & 576) ? 31 : b.nodePermissions(a, h);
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
        return E(c >= -1), a = Object.assign(new b.FSStream(), a), c == -1 && (c = b.nextfd()), a.fd = c, b.streams[c] = a, a;
      },
      closeStream(a) {
        b.streams[a] = null;
      },
      dupStream(a, c = -1) {
        var _a3, _b3;
        var h = b.createStream(a, c);
        return (_b3 = (_a3 = h.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, h), h;
      },
      doSetAttr(a, c, h) {
        var p = a == null ? void 0 : a.stream_ops.setattr, w = p ? a : c;
        p ?? (p = c.node_ops.setattr), b.checkOpExists(p, 63), p(w, h);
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
        for (var c = [], h = [
          a
        ]; h.length; ) {
          var p = h.pop();
          c.push(p), h.push(...p.mounts);
        }
        return c;
      },
      syncfs(a, c) {
        typeof a == "function" && (c = a, a = false), b.syncFSRequests++, b.syncFSRequests > 1 && I(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var h = b.getMounts(b.root.mount), p = 0;
        function w(B) {
          return E(b.syncFSRequests > 0), b.syncFSRequests--, c(B);
        }
        function P(B) {
          if (B) return P.errored ? void 0 : (P.errored = true, w(B));
          ++p >= h.length && w(null);
        }
        for (var O of h) O.type.syncfs ? O.type.syncfs(O, a, P) : P(null);
      },
      mount(a, c, h) {
        if (typeof a == "string") throw a;
        var p = h === "/", w = !h, P;
        if (p && b.root) throw new b.ErrnoError(10);
        if (!p && !w) {
          var O = b.lookupPath(h, {
            follow_mount: false
          });
          if (h = O.path, P = O.node, b.isMountpoint(P)) throw new b.ErrnoError(10);
          if (!b.isDir(P.mode)) throw new b.ErrnoError(54);
        }
        var B = {
          type: a,
          opts: c,
          mountpoint: h,
          mounts: []
        }, j = a.mount(B);
        return j.mount = B, B.root = j, p ? b.root = j : P && (P.mounted = B, P.mount && P.mount.mounts.push(B)), j;
      },
      unmount(a) {
        var c = b.lookupPath(a, {
          follow_mount: false
        });
        if (!b.isMountpoint(c.node)) throw new b.ErrnoError(28);
        var h = c.node, p = h.mounted, w = b.getMounts(p);
        for (var [P, O] of Object.entries(b.nameTable)) for (; O; ) {
          var B = O.name_next;
          w.includes(O.mount) && b.destroyNode(O), O = B;
        }
        h.mounted = null;
        var j = h.mount.mounts.indexOf(p);
        E(j !== -1), h.mount.mounts.splice(j, 1);
      },
      lookup(a, c) {
        return a.node_ops.lookup(a, c);
      },
      mknod(a, c, h) {
        var p = b.lookupPath(a, {
          parent: true
        }), w = p.node, P = Xe.basename(a);
        if (!P) throw new b.ErrnoError(28);
        if (P === "." || P === "..") throw new b.ErrnoError(20);
        var O = b.mayCreate(w, P);
        if (O) throw new b.ErrnoError(O);
        if (!w.node_ops.mknod) throw new b.ErrnoError(63);
        return w.node_ops.mknod(w, P, c, h);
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
        var h = a.split("/"), p = "";
        for (var w of h) if (w) {
          (p || Xe.isAbs(a)) && (p += "/"), p += w;
          try {
            b.mkdir(p, c);
          } catch (P) {
            if (P.errno != 20) throw P;
          }
        }
      },
      mkdev(a, c, h) {
        return typeof h > "u" && (h = c, c = 438), c |= 8192, b.mknod(a, c, h);
      },
      symlink(a, c) {
        if (!mt.resolve(a)) throw new b.ErrnoError(44);
        var h = b.lookupPath(c, {
          parent: true
        }), p = h.node;
        if (!p) throw new b.ErrnoError(44);
        var w = Xe.basename(c), P = b.mayCreate(p, w);
        if (P) throw new b.ErrnoError(P);
        if (!p.node_ops.symlink) throw new b.ErrnoError(63);
        return p.node_ops.symlink(p, w, a);
      },
      rename(a, c) {
        var h = Xe.dirname(a), p = Xe.dirname(c), w = Xe.basename(a), P = Xe.basename(c), O, B, j;
        if (O = b.lookupPath(a, {
          parent: true
        }), B = O.node, O = b.lookupPath(c, {
          parent: true
        }), j = O.node, !B || !j) throw new b.ErrnoError(44);
        if (B.mount !== j.mount) throw new b.ErrnoError(75);
        var ke = b.lookupNode(B, w), Ie = mt.relative(a, p);
        if (Ie.charAt(0) !== ".") throw new b.ErrnoError(28);
        if (Ie = mt.relative(c, h), Ie.charAt(0) !== ".") throw new b.ErrnoError(55);
        var je;
        try {
          je = b.lookupNode(j, P);
        } catch {
        }
        if (ke !== je) {
          var He = b.isDir(ke.mode), Oe = b.mayDelete(B, w, He);
          if (Oe) throw new b.ErrnoError(Oe);
          if (Oe = je ? b.mayDelete(j, P, He) : b.mayCreate(j, P), Oe) throw new b.ErrnoError(Oe);
          if (!B.node_ops.rename) throw new b.ErrnoError(63);
          if (b.isMountpoint(ke) || je && b.isMountpoint(je)) throw new b.ErrnoError(10);
          if (j !== B && (Oe = b.nodePermissions(B, "w"), Oe)) throw new b.ErrnoError(Oe);
          b.hashRemoveNode(ke);
          try {
            B.node_ops.rename(ke, j, P), ke.parent = j;
          } catch (at) {
            throw at;
          } finally {
            b.hashAddNode(ke);
          }
        }
      },
      rmdir(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), h = c.node, p = Xe.basename(a), w = b.lookupNode(h, p), P = b.mayDelete(h, p, true);
        if (P) throw new b.ErrnoError(P);
        if (!h.node_ops.rmdir) throw new b.ErrnoError(63);
        if (b.isMountpoint(w)) throw new b.ErrnoError(10);
        h.node_ops.rmdir(h, p), b.destroyNode(w);
      },
      readdir(a) {
        var c = b.lookupPath(a, {
          follow: true
        }), h = c.node, p = b.checkOpExists(h.node_ops.readdir, 54);
        return p(h);
      },
      unlink(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), h = c.node;
        if (!h) throw new b.ErrnoError(44);
        var p = Xe.basename(a), w = b.lookupNode(h, p), P = b.mayDelete(h, p, false);
        if (P) throw new b.ErrnoError(P);
        if (!h.node_ops.unlink) throw new b.ErrnoError(63);
        if (b.isMountpoint(w)) throw new b.ErrnoError(10);
        h.node_ops.unlink(h, p), b.destroyNode(w);
      },
      readlink(a) {
        var c = b.lookupPath(a), h = c.node;
        if (!h) throw new b.ErrnoError(44);
        if (!h.node_ops.readlink) throw new b.ErrnoError(28);
        return h.node_ops.readlink(h);
      },
      stat(a, c) {
        var h = b.lookupPath(a, {
          follow: !c
        }), p = h.node, w = b.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(a) {
        var c = b.getStreamChecked(a), h = c.node, p = c.stream_ops.getattr, w = p ? c : h;
        return p ?? (p = h.node_ops.getattr), b.checkOpExists(p, 63), p(w);
      },
      lstat(a) {
        return b.stat(a, true);
      },
      doChmod(a, c, h, p) {
        b.doSetAttr(a, c, {
          mode: h & 4095 | c.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(a, c, h) {
        var p;
        if (typeof a == "string") {
          var w = b.lookupPath(a, {
            follow: !h
          });
          p = w.node;
        } else p = a;
        b.doChmod(null, p, c, h);
      },
      lchmod(a, c) {
        b.chmod(a, c, true);
      },
      fchmod(a, c) {
        var h = b.getStreamChecked(a);
        b.doChmod(h, h.node, c, false);
      },
      doChown(a, c, h) {
        b.doSetAttr(a, c, {
          timestamp: Date.now(),
          dontFollow: h
        });
      },
      chown(a, c, h, p) {
        var w;
        if (typeof a == "string") {
          var P = b.lookupPath(a, {
            follow: !p
          });
          w = P.node;
        } else w = a;
        b.doChown(null, w, p);
      },
      lchown(a, c, h) {
        b.chown(a, c, h, true);
      },
      fchown(a, c, h) {
        var p = b.getStreamChecked(a);
        b.doChown(p, p.node, false);
      },
      doTruncate(a, c, h) {
        if (b.isDir(c.mode)) throw new b.ErrnoError(31);
        if (!b.isFile(c.mode)) throw new b.ErrnoError(28);
        var p = b.nodePermissions(c, "w");
        if (p) throw new b.ErrnoError(p);
        b.doSetAttr(a, c, {
          size: h,
          timestamp: Date.now()
        });
      },
      truncate(a, c) {
        if (c < 0) throw new b.ErrnoError(28);
        var h;
        if (typeof a == "string") {
          var p = b.lookupPath(a, {
            follow: true
          });
          h = p.node;
        } else h = a;
        b.doTruncate(null, h, c);
      },
      ftruncate(a, c) {
        var h = b.getStreamChecked(a);
        if (c < 0 || !(h.flags & 2097155)) throw new b.ErrnoError(28);
        b.doTruncate(h, h.node, c);
      },
      utime(a, c, h) {
        var p = b.lookupPath(a, {
          follow: true
        }), w = p.node, P = b.checkOpExists(w.node_ops.setattr, 63);
        P(w, {
          atime: c,
          mtime: h
        });
      },
      open(a, c, h = 438) {
        if (a === "") throw new b.ErrnoError(44);
        c = tt(c), c & 64 ? h = h & 4095 | 32768 : h = 0;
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
        var O = false;
        if (c & 64) if (p) {
          if (c & 128) throw new b.ErrnoError(20);
        } else {
          if (w) throw new b.ErrnoError(31);
          p = b.mknod(a, h | 511, 0), O = true;
        }
        if (!p) throw new b.ErrnoError(44);
        if (b.isChrdev(p.mode) && (c &= -513), c & 65536 && !b.isDir(p.mode)) throw new b.ErrnoError(54);
        if (!O) {
          var B = b.mayOpen(p, c);
          if (B) throw new b.ErrnoError(B);
        }
        c & 512 && !O && b.truncate(p, 0), c &= -131713;
        var j = b.createStream({
          node: p,
          path: b.getPath(p),
          flags: c,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return j.stream_ops.open && j.stream_ops.open(j), O && b.chmod(p, h & 511), j;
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
      llseek(a, c, h) {
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if (!a.seekable || !a.stream_ops.llseek) throw new b.ErrnoError(70);
        if (h != 0 && h != 1 && h != 2) throw new b.ErrnoError(28);
        return a.position = a.stream_ops.llseek(a, c, h), a.ungotten = [], a.position;
      },
      read(a, c, h, p, w) {
        if (E(h >= 0), p < 0 || w < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.read) throw new b.ErrnoError(28);
        var P = typeof w < "u";
        if (!P) w = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var O = a.stream_ops.read(a, c, h, p, w);
        return P || (a.position += O), O;
      },
      write(a, c, h, p, w, P) {
        if (E(h >= 0), E(c.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if (!(a.flags & 2097155)) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.write) throw new b.ErrnoError(28);
        a.seekable && a.flags & 1024 && b.llseek(a, 0, 2);
        var O = typeof w < "u";
        if (!O) w = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var B = a.stream_ops.write(a, c, h, p, w, P);
        return O || (a.position += B), B;
      },
      mmap(a, c, h, p, w) {
        if (p & 2 && !(w & 2) && (a.flags & 2097155) !== 2) throw new b.ErrnoError(2);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(2);
        if (!a.stream_ops.mmap) throw new b.ErrnoError(43);
        if (!c) throw new b.ErrnoError(28);
        return a.stream_ops.mmap(a, c, h, p, w);
      },
      msync(a, c, h, p, w) {
        return E(h >= 0), a.stream_ops.msync ? a.stream_ops.msync(a, c, h, p, w) : 0;
      },
      ioctl(a, c, h) {
        if (!a.stream_ops.ioctl) throw new b.ErrnoError(59);
        return a.stream_ops.ioctl(a, c, h);
      },
      readFile(a, c = {}) {
        c.flags = c.flags || 0, c.encoding = c.encoding || "binary", c.encoding !== "utf8" && c.encoding !== "binary" && _e3(`Invalid encoding type "${c.encoding}"`);
        var h = b.open(a, c.flags), p = b.stat(a), w = p.size, P = new Uint8Array(w);
        return b.read(h, P, 0, w, 0), c.encoding === "utf8" && (P = Ae(P)), b.close(h), P;
      },
      writeFile(a, c, h = {}) {
        h.flags = h.flags || 577;
        var p = b.open(a, h.flags, h.mode);
        c = ut(c), b.write(p, c, 0, c.byteLength, void 0, h.canOwn), b.close(p);
      },
      cwd: () => b.currentPath,
      chdir(a) {
        var c = b.lookupPath(a, {
          follow: true
        });
        if (c.node === null) throw new b.ErrnoError(44);
        if (!b.isDir(c.node.mode)) throw new b.ErrnoError(54);
        var h = b.nodePermissions(c.node, "x");
        if (h) throw new b.ErrnoError(h);
        b.currentPath = c.path;
      },
      createDefaultDirectories() {
        b.mkdir("/tmp"), b.mkdir("/home"), b.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        b.mkdir("/dev"), b.registerDevice(b.makedev(1, 3), {
          read: () => 0,
          write: (p, w, P, O, B) => O,
          llseek: () => 0
        }), b.mkdev("/dev/null", b.makedev(1, 3)), cn.register(b.makedev(5, 0), cn.default_tty_ops), cn.register(b.makedev(6, 0), cn.default_tty1_ops), b.mkdev("/dev/tty", b.makedev(5, 0)), b.mkdev("/dev/tty1", b.makedev(6, 0));
        var a = new Uint8Array(1024), c = 0, h = () => (c === 0 && (Vt(a), c = a.byteLength), a[--c]);
        b.createDevice("/dev", "random", h), b.createDevice("/dev", "urandom", h), b.mkdir("/dev/shm"), b.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        b.mkdir("/proc");
        var a = b.mkdir("/proc/self");
        b.mkdir("/proc/self/fd"), b.mount({
          mount() {
            var c = b.createNode(a, "fd", 16895, 73);
            return c.stream_ops = {
              llseek: Ee.stream_ops.llseek
            }, c.node_ops = {
              lookup(h, p) {
                var w = +p, P = b.getStreamChecked(w), O = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => P.path
                  },
                  id: w + 1
                };
                return O.parent = O, O;
              },
              readdir() {
                return Array.from(b.streams.entries()).filter(([h, p]) => p).map(([h, p]) => h.toString());
              }
            }, c;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(a, c, h) {
        a ? b.createDevice("/dev", "stdin", a) : b.symlink("/dev/tty", "/dev/stdin"), c ? b.createDevice("/dev", "stdout", null, c) : b.symlink("/dev/tty", "/dev/stdout"), h ? b.createDevice("/dev", "stderr", null, h) : b.symlink("/dev/tty1", "/dev/stderr");
        var p = b.open("/dev/stdin", 0), w = b.open("/dev/stdout", 1), P = b.open("/dev/stderr", 1);
        E(p.fd === 0, `invalid handle for stdin (${p.fd})`), E(w.fd === 1, `invalid handle for stdout (${w.fd})`), E(P.fd === 2, `invalid handle for stderr (${P.fd})`);
      },
      staticInit() {
        b.nameTable = new Array(4096), b.mount(Ee, {}, "/"), b.createDefaultDirectories(), b.createDefaultDevices(), b.createSpecialDirectories(), b.filesystems = {
          MEMFS: Ee
        };
      },
      init(a, c, h) {
        E(!b.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), b.initialized = true, a ?? (a = t.stdin), c ?? (c = t.stdout), h ?? (h = t.stderr), b.createStandardStreams(a, c, h);
      },
      quit() {
        b.initialized = false, ba(0);
        for (var a of b.streams) a && b.close(a);
      },
      findObject(a, c) {
        var h = b.analyzePath(a, c);
        return h.exists ? h.object : null;
      },
      analyzePath(a, c) {
        try {
          var h = b.lookupPath(a, {
            follow: !c
          });
          a = h.path;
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
          var h = b.lookupPath(a, {
            parent: true
          });
          p.parentExists = true, p.parentPath = h.path, p.parentObject = h.node, p.name = Xe.basename(a), h = b.lookupPath(a, {
            follow: !c
          }), p.exists = true, p.path = h.path, p.object = h.node, p.name = h.node.name, p.isRoot = h.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(a, c, h, p) {
        a = typeof a == "string" ? a : b.getPath(a);
        for (var w = c.split("/").reverse(); w.length; ) {
          var P = w.pop();
          if (P) {
            var O = Xe.join2(a, P);
            try {
              b.mkdir(O);
            } catch (B) {
              if (B.errno != 20) throw B;
            }
            a = O;
          }
        }
        return O;
      },
      createFile(a, c, h, p, w) {
        var P = Xe.join2(typeof a == "string" ? a : b.getPath(a), c), O = nt(p, w);
        return b.create(P, O);
      },
      createDataFile(a, c, h, p, w, P) {
        var O = c;
        a && (a = typeof a == "string" ? a : b.getPath(a), O = c ? Xe.join2(a, c) : a);
        var B = nt(p, w), j = b.create(O, B);
        if (h) {
          h = ut(h), b.chmod(j, B | 146);
          var ke = b.open(j, 577);
          b.write(ke, h, 0, h.length, 0, P), b.close(ke), b.chmod(j, B);
        }
      },
      createDevice(a, c, h, p) {
        var _a3;
        var w = Xe.join2(typeof a == "string" ? a : b.getPath(a), c), P = nt(!!h, !!p);
        (_a3 = b.createDevice).major ?? (_a3.major = 64);
        var O = b.makedev(b.createDevice.major++, 0);
        return b.registerDevice(O, {
          open(B) {
            B.seekable = false;
          },
          close(B) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(B, j, ke, Ie, je) {
            for (var He = 0, Oe = 0; Oe < Ie; Oe++) {
              var at;
              try {
                at = h();
              } catch {
                throw new b.ErrnoError(29);
              }
              if (at === void 0 && He === 0) throw new b.ErrnoError(6);
              if (at == null) break;
              He++, j[ke + Oe] = at;
            }
            return He && (B.node.atime = Date.now()), He;
          },
          write(B, j, ke, Ie, je) {
            for (var He = 0; He < Ie; He++) try {
              p(j[ke + He]);
            } catch {
              throw new b.ErrnoError(29);
            }
            return Ie && (B.node.mtime = B.node.ctime = Date.now()), He;
          }
        }), b.mkdev(w, P, O);
      },
      forceLoadFile(a) {
        if (a.isDevice || a.isFolder || a.link || a.contents) return true;
        if (globalThis.XMLHttpRequest) _e3("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          a.contents = M(a.url);
        } catch {
          throw new b.ErrnoError(29);
        }
      },
      createLazyFile(a, c, h, p, w) {
        class P {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(He) {
            if (!(He > this.length - 1 || He < 0)) {
              var Oe = He % this.chunkSize, at = He / this.chunkSize | 0;
              return this.getter(at)[Oe];
            }
          }
          setDataGetter(He) {
            this.getter = He;
          }
          cacheLength() {
            var He = new XMLHttpRequest();
            He.open("HEAD", h, false), He.send(null), He.status >= 200 && He.status < 300 || He.status === 304 || _e3("Couldn't load " + h + ". Status: " + He.status);
            var Oe = Number(He.getResponseHeader("Content-length")), at, St = (at = He.getResponseHeader("Accept-Ranges")) && at === "bytes", Wt = (at = He.getResponseHeader("Content-Encoding")) && at === "gzip", $t = 1024 * 1024;
            St || ($t = Oe);
            var Kt = (Sn, zn) => {
              Sn > zn && _e3("invalid range (" + Sn + ", " + zn + ") or no bytes requested!"), zn > Oe - 1 && _e3("only " + Oe + " bytes available! programmer error!");
              var dn = new XMLHttpRequest();
              return dn.open("GET", h, false), Oe !== $t && dn.setRequestHeader("Range", "bytes=" + Sn + "-" + zn), dn.responseType = "arraybuffer", dn.overrideMimeType && dn.overrideMimeType("text/plain; charset=x-user-defined"), dn.send(null), dn.status >= 200 && dn.status < 300 || dn.status === 304 || _e3("Couldn't load " + h + ". Status: " + dn.status), dn.response !== void 0 ? new Uint8Array(dn.response || []) : an(dn.responseText || "");
            }, ln = this;
            ln.setDataGetter((Sn) => {
              var zn = Sn * $t, dn = (Sn + 1) * $t - 1;
              return dn = Math.min(dn, Oe - 1), typeof ln.chunks[Sn] > "u" && (ln.chunks[Sn] = Kt(zn, dn)), typeof ln.chunks[Sn] > "u" && _e3("doXHR failed!"), ln.chunks[Sn];
            }), (Wt || !Oe) && ($t = Oe = 1, Oe = this.getter(0).length, $t = Oe, A("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Oe, this._chunkSize = $t, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          s || _e3("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var O = new P(), B = {
            isDevice: false,
            contents: O
          };
        } else var B = {
          isDevice: false,
          url: h
        };
        var j = b.createFile(a, c, B, p, w);
        B.contents ? j.contents = B.contents : B.url && (j.contents = null, j.url = B.url), Object.defineProperties(j, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ke = {};
        for (const [je, He] of Object.entries(j.stream_ops)) ke[je] = (...Oe) => (b.forceLoadFile(j), He(...Oe));
        function Ie(je, He, Oe, at, St) {
          var Wt = je.node.contents;
          if (St >= Wt.length) return 0;
          var $t = Math.min(Wt.length - St, at);
          if (E($t >= 0), Wt.slice) for (var Kt = 0; Kt < $t; Kt++) He[Oe + Kt] = Wt[St + Kt];
          else for (var Kt = 0; Kt < $t; Kt++) He[Oe + Kt] = Wt.get(St + Kt);
          return $t;
        }
        return ke.read = (je, He, Oe, at, St) => (b.forceLoadFile(j), Ie(je, He, Oe, at, St)), ke.mmap = (je, He, Oe, at, St) => {
          b.forceLoadFile(j);
          var Wt = Et();
          if (!Wt) throw new b.ErrnoError(48);
          return Ie(je, Be, Wt, He, Oe), {
            ptr: Wt,
            allocated: true
          };
        }, j.stream_ops = ke, j;
      }
    }, Bt = {
      calculateAt(a, c, h) {
        if (Xe.isAbs(c)) return c;
        var p;
        if (a === -100) p = b.cwd();
        else {
          var w = Bt.getStreamFromFD(a);
          p = w.path;
        }
        if (c.length == 0) {
          if (!h) throw new b.ErrnoError(44);
          return p;
        }
        return p + "/" + c;
      },
      writeStat(a, c) {
        ee[a >> 2] = c.dev, ee[a + 4 >> 2] = c.mode, ee[a + 8 >> 2] = c.nlink, ee[a + 12 >> 2] = c.uid, ee[a + 16 >> 2] = c.gid, ee[a + 20 >> 2] = c.rdev, Fe[a + 24 >> 3] = BigInt(c.size), Y[a + 32 >> 2] = 4096, Y[a + 36 >> 2] = c.blocks;
        var h = c.atime.getTime(), p = c.mtime.getTime(), w = c.ctime.getTime();
        return Fe[a + 40 >> 3] = BigInt(Math.floor(h / 1e3)), ee[a + 48 >> 2] = h % 1e3 * 1e3 * 1e3, Fe[a + 56 >> 3] = BigInt(Math.floor(p / 1e3)), ee[a + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Fe[a + 72 >> 3] = BigInt(Math.floor(w / 1e3)), ee[a + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Fe[a + 88 >> 3] = BigInt(c.ino), 0;
      },
      writeStatFs(a, c) {
        ee[a + 4 >> 2] = c.bsize, ee[a + 60 >> 2] = c.bsize, Fe[a + 8 >> 3] = BigInt(c.blocks), Fe[a + 16 >> 3] = BigInt(c.bfree), Fe[a + 24 >> 3] = BigInt(c.bavail), Fe[a + 32 >> 3] = BigInt(c.files), Fe[a + 40 >> 3] = BigInt(c.ffree), ee[a + 48 >> 2] = c.fsid, ee[a + 64 >> 2] = c.flags, ee[a + 56 >> 2] = c.namelen;
      },
      doMsync(a, c, h, p, w) {
        if (!b.isFile(c.node.mode)) throw new b.ErrnoError(43);
        if (p & 2) return 0;
        var P = We.slice(a, a + h);
        b.msync(c, P, w, h, p);
      },
      getStreamFromFD(a) {
        var c = b.getStreamChecked(a);
        return c;
      },
      varargs: void 0,
      getStr(a) {
        var c = Ze(a);
        return c;
      }
    };
    function bn(a, c, h) {
      Bt.varargs = h;
      try {
        var p = Bt.getStreamFromFD(a);
        switch (c) {
          case 0: {
            var w = _t3();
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
            var w = _t3();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = Pt(), O = 0;
            return ce[w + O >> 1] = 2, 0;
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
    function Yn(a, c, h) {
      Bt.varargs = h;
      try {
        var p = Bt.getStreamFromFD(a);
        switch (c) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), P = Pt();
              Y[P >> 2] = w.c_iflag || 0, Y[P + 4 >> 2] = w.c_oflag || 0, Y[P + 8 >> 2] = w.c_cflag || 0, Y[P + 12 >> 2] = w.c_lflag || 0;
              for (var O = 0; O < 32; O++) Be[P + O + 17] = w.c_cc[O] || 0;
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
              for (var P = Pt(), B = Y[P >> 2], j = Y[P + 4 >> 2], ke = Y[P + 8 >> 2], Ie = Y[P + 12 >> 2], je = [], O = 0; O < 32; O++) je.push(Be[P + O + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, c, {
                c_iflag: B,
                c_oflag: j,
                c_cflag: ke,
                c_lflag: Ie,
                c_cc: je
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var P = Pt();
            return Y[P >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var P = Pt();
            return b.ioctl(p, c, P);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var He = p.tty.ops.ioctl_tiocgwinsz(p.tty), P = Pt();
              ce[P >> 1] = He[0], ce[P + 2 >> 1] = He[1];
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
      } catch (Oe) {
        if (typeof b > "u" || Oe.name !== "ErrnoError") throw Oe;
        return -Oe.errno;
      }
    }
    function Jn(a, c, h, p) {
      Bt.varargs = p;
      try {
        c = Bt.getStr(c), c = Bt.calculateAt(a, c);
        var w = p ? _t3() : 0;
        return b.open(c, h, w).fd;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return -P.errno;
      }
    }
    var kn = () => _e3("native code called abort()"), rn = (a) => {
      for (var c = ""; ; ) {
        var h = We[a++];
        if (!h) return c;
        c += String.fromCharCode(h);
      }
    }, Qn = {}, Dn = {}, Fr = {}, yr = class extends Error {
      constructor(c) {
        super(c), this.name = "BindingError";
      }
    }, pt = (a) => {
      throw new yr(a);
    };
    function Kr(a, c, h = {}) {
      var p = c.name;
      if (a || pt(`type "${p}" must have a positive integer typeid pointer`), Dn.hasOwnProperty(a)) {
        if (h.ignoreDuplicateRegistrations) return;
        pt(`Cannot register type '${p}' twice`);
      }
      if (Dn[a] = c, delete Fr[a], Qn.hasOwnProperty(a)) {
        var w = Qn[a];
        delete Qn[a], w.forEach((P) => P());
      }
    }
    function Tn(a, c, h = {}) {
      return Kr(a, c, h);
    }
    var Jr = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? (p) => Be[p] : (p) => We[p];
        case 2:
          return h ? (p) => ce[p >> 1] : (p) => we[p >> 1];
        case 4:
          return h ? (p) => Y[p >> 2] : (p) => ee[p >> 2];
        case 8:
          return h ? (p) => Fe[p >> 3] : (p) => Ge[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    }, Zn = (a) => {
      if (a === null) return "null";
      var c = typeof a;
      return c === "object" || c === "array" || c === "function" ? a.toString() : "" + a;
    }, xr = (a, c, h, p) => {
      if (c < h || c > p) throw new TypeError(`Passing a number "${Zn(c)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${h}, ${p}]!`);
    }, Xs = (a, c, h, p, w) => {
      c = rn(c);
      const P = p === 0n;
      let O = (B) => B;
      if (P) {
        const B = h * 8;
        O = (j) => BigInt.asUintN(B, j), w = O(w);
      }
      Tn(a, {
        name: c,
        fromWireType: O,
        toWireType: (B, j) => {
          if (typeof j == "number") j = BigInt(j);
          else if (typeof j != "bigint") throw new TypeError(`Cannot convert "${Zn(j)}" to ${c}`);
          return xr(c, j, p, w), j;
        },
        readValueFromPointer: Jr(c, h, !P),
        destructorFunction: null
      });
    }, ms = (a, c, h, p) => {
      c = rn(c), Tn(a, {
        name: c,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, P) {
          return P ? h : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(We[w]);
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
    }), V = (a) => {
      function c(h) {
        return h.$$.ptrType.registeredClass.name;
      }
      pt(c(a) + " instance already deleted");
    }, ye = false, Me = (a) => {
    }, dt = (a) => {
      a.smartPtr ? a.smartPtrType.rawDestructor(a.smartPtr) : a.ptrType.registeredClass.rawDestructor(a.ptr);
    }, ot = (a) => {
      a.count.value -= 1;
      var c = a.count.value === 0;
      c && dt(a);
    }, Yt = (a, c, h) => {
      if (c === h) return a;
      if (h.baseClass === void 0) return null;
      var p = Yt(a, c, h.baseClass);
      return p === null ? null : h.downcast(p);
    }, Ct = {}, Gt = {}, Xt = (a, c) => {
      for (c === void 0 && pt("ptr should not be undefined"); a.baseClass; ) c = a.upcast(c), a = a.baseClass;
      return c;
    }, Ln = (a, c) => (c = Xt(a, c), Gt[c]), un = class extends Error {
      constructor(c) {
        super(c), this.name = "InternalError";
      }
    }, Cn = (a) => {
      throw new un(a);
    }, er = (a, c) => {
      (!c.ptrType || !c.ptr) && Cn("makeClassHandle requires ptr and ptrType");
      var h = !!c.smartPtrType, p = !!c.smartPtr;
      return h !== p && Cn("Both smartPtrType and smartPtr must be specified"), c.count = {
        value: 1
      }, lr(Object.create(a, {
        $$: {
          value: c,
          writable: true
        }
      }));
    };
    function Wi(a) {
      var c = this.getPointee(a);
      if (!c) return this.destructor(a), null;
      var h = Ln(this.registeredClass, c);
      if (h !== void 0) {
        if (h.$$.count.value === 0) return h.$$.ptr = c, h.$$.smartPtr = a, h.clone();
        var p = h.clone();
        return this.destructor(a), p;
      }
      function w() {
        return this.isSmartPointer ? er(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: c,
          smartPtrType: this,
          smartPtr: a
        }) : er(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: a
        });
      }
      var P = this.registeredClass.getActualType(c), O = Ct[P];
      if (!O) return w.call(this);
      var B;
      this.isConst ? B = O.constPointerType : B = O.pointerType;
      var j = Yt(c, this.registeredClass, B.registeredClass);
      return j === null ? w.call(this) : this.isSmartPointer ? er(B.registeredClass.instancePrototype, {
        ptrType: B,
        ptr: j,
        smartPtrType: this,
        smartPtr: a
      }) : er(B.registeredClass.instancePrototype, {
        ptrType: B,
        ptr: j
      });
    }
    var lr = (a) => globalThis.FinalizationRegistry ? (ye = new FinalizationRegistry((c) => {
      console.warn(c.leakWarning), ot(c.$$);
    }), lr = (c) => {
      var h = c.$$, p = !!h.smartPtr;
      if (p) {
        var w = {
          $$: h
        }, P = h.ptrType.registeredClass, O = new Error(`Embind found a leaked C++ instance ${P.name} <${Ke(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(O, Wi), w.leakWarning = O.stack.replace(/^Error: /, ""), ye.register(c, w, c);
      }
      return c;
    }, Me = (c) => ye.unregister(c), lr(a)) : (lr = (c) => c, a), da = () => {
      let a = vs.prototype;
      Object.assign(a, {
        isAliasOf(h) {
          if (!(this instanceof vs) || !(h instanceof vs)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          h.$$ = h.$$;
          for (var P = h.$$.ptrType.registeredClass, O = h.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; P.baseClass; ) O = P.upcast(O), P = P.baseClass;
          return p === P && w === O;
        },
        clone() {
          if (this.$$.ptr || V(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var h = lr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: N(this.$$)
            }
          }));
          return h.$$.count.value += 1, h.$$.deleteScheduled = false, h;
        },
        delete() {
          this.$$.ptr || V(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && pt("Object already scheduled for deletion"), Me(this), ot(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || V(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && pt("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const c = Symbol.dispose;
      c && (a[c] = a.delete);
    };
    function vs() {
    }
    var zi = (a, c) => Object.defineProperty(c, "name", {
      value: a
    }), Kc = (a, c, h) => {
      if (a[c].overloadTable === void 0) {
        var p = a[c];
        a[c] = function(...w) {
          return a[c].overloadTable.hasOwnProperty(w.length) || pt(`Function '${h}' called with an invalid number of arguments (${w.length}) - expects one of (${a[c].overloadTable})!`), a[c].overloadTable[w.length].apply(this, w);
        }, a[c].overloadTable = [], a[c].overloadTable[p.argCount] = p;
      }
    }, Ks = (a, c, h) => {
      t.hasOwnProperty(a) ? ((h === void 0 || t[a].overloadTable !== void 0 && t[a].overloadTable[h] !== void 0) && pt(`Cannot register public name '${a}' twice`), Kc(t, a, a), t[a].overloadTable.hasOwnProperty(h) && pt(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`), t[a].overloadTable[h] = c) : (t[a] = c, t[a].argCount = h);
    }, Qf = 48, Zf = 57, ep = (a) => {
      E(typeof a == "string"), a = a.replace(/[^a-zA-Z0-9_]/g, "$");
      var c = a.charCodeAt(0);
      return c >= Qf && c <= Zf ? `_${a}` : a;
    };
    function tp(a, c, h, p, w, P, O, B) {
      this.name = a, this.constructor = c, this.instancePrototype = h, this.rawDestructor = p, this.baseClass = w, this.getActualType = P, this.upcast = O, this.downcast = B, this.pureVirtualFunctions = [];
    }
    var Hi = (a, c, h) => {
      for (; c !== h; ) c.upcast || pt(`Expected null or instance of ${h.name}, got an instance of ${c.name}`), a = c.upcast(a), c = c.baseClass;
      return a;
    };
    function np(a, c) {
      if (c === null) return this.isReference && pt(`null is not a valid ${this.name}`), 0;
      c.$$ || pt(`Cannot pass "${Zn(c)}" as a ${this.name}`), c.$$.ptr || pt(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, p = Hi(c.$$.ptr, h, this.registeredClass);
      return p;
    }
    function rp(a, c) {
      var h;
      if (c === null) return this.isReference && pt(`null is not a valid ${this.name}`), this.isSmartPointer ? (h = this.rawConstructor(), a !== null && a.push(this.rawDestructor, h), h) : 0;
      (!c || !c.$$) && pt(`Cannot pass "${Zn(c)}" as a ${this.name}`), c.$$.ptr || pt(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && c.$$.ptrType.isConst && pt(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
      var p = c.$$.ptrType.registeredClass;
      if (h = Hi(c.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (c.$$.smartPtr === void 0 && pt("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          c.$$.smartPtrType === this ? h = c.$$.smartPtr : pt(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          h = c.$$.smartPtr;
          break;
        case 2:
          if (c.$$.smartPtrType === this) h = c.$$.smartPtr;
          else {
            var w = c.clone();
            h = this.rawShare(h, tr.toHandle(() => w.delete())), a !== null && a.push(this.rawDestructor, h);
          }
          break;
        default:
          pt("Unsupported sharing policy");
      }
      return h;
    }
    function sp(a, c) {
      if (c === null) return this.isReference && pt(`null is not a valid ${this.name}`), 0;
      c.$$ || pt(`Cannot pass "${Zn(c)}" as a ${this.name}`), c.$$.ptr || pt(`Cannot pass deleted object as a pointer of type ${this.name}`), c.$$.ptrType.isConst && pt(`Cannot convert argument of type ${c.$$.ptrType.name} to parameter type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, p = Hi(c.$$.ptr, h, this.registeredClass);
      return p;
    }
    function ji(a) {
      return this.fromWireType(ee[a >> 2]);
    }
    var ip = () => {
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
    function Vi(a, c, h, p, w, P, O, B, j, ke, Ie) {
      this.name = a, this.registeredClass = c, this.isReference = h, this.isConst = p, this.isSmartPointer = w, this.pointeeType = P, this.sharingPolicy = O, this.rawGetPointee = B, this.rawConstructor = j, this.rawShare = ke, this.rawDestructor = Ie, !w && c.baseClass === void 0 ? p ? (this.toWireType = np, this.destructorFunction = null) : (this.toWireType = sp, this.destructorFunction = null) : this.toWireType = rp;
    }
    var Jc = (a, c, h) => {
      t.hasOwnProperty(a) || Cn("Replacing nonexistent public symbol"), t[a].overloadTable !== void 0 && h !== void 0 ? t[a].overloadTable[h] = c : (t[a] = c, t[a].argCount = h);
    }, Qc = [], op = (a) => {
      var c = Qc[a];
      return c || (Qc[a] = c = _a.get(a)), E(_a.get(a) == c, "JavaScript-side Wasm function table mirror is out of date!"), c;
    }, Tr = (a, c, h = false) => {
      E(!h, "Async bindings are only supported with JSPI."), a = rn(a);
      function p() {
        var P = op(c);
        return P;
      }
      var w = p();
      return typeof w != "function" && pt(`unknown function pointer with signature ${a}: ${c}`), w;
    };
    class ap extends Error {
    }
    var Zc = (a) => {
      var c = cu(a), h = rn(c);
      return Nr(c), h;
    }, gs = (a, c) => {
      var h = [], p = {};
      function w(P) {
        if (!p[P] && !Dn[P]) {
          if (Fr[P]) {
            Fr[P].forEach(w);
            return;
          }
          h.push(P), p[P] = true;
        }
      }
      throw c.forEach(w), new ap(`${a}: ` + h.map(Zc).join([
        ", "
      ]));
    }, Er = (a, c, h) => {
      a.forEach((B) => Fr[B] = c);
      function p(B) {
        var j = h(B);
        j.length !== a.length && Cn("Mismatched type converter count");
        for (var ke = 0; ke < a.length; ++ke) Tn(a[ke], j[ke]);
      }
      var w = new Array(c.length), P = [], O = 0;
      for (let [B, j] of c.entries()) Dn.hasOwnProperty(j) ? w[B] = Dn[j] : (P.push(j), Qn.hasOwnProperty(j) || (Qn[j] = []), Qn[j].push(() => {
        w[B] = Dn[j], ++O, O === P.length && p(w);
      }));
      P.length === 0 && p(w);
    }, lp = (a, c, h, p, w, P, O, B, j, ke, Ie, je, He) => {
      Ie = rn(Ie), P = Tr(w, P), B && (B = Tr(O, B)), ke && (ke = Tr(j, ke)), He = Tr(je, He);
      var Oe = ep(Ie);
      Ks(Oe, function() {
        gs(`Cannot construct ${Ie} due to unbound types`, [
          p
        ]);
      }), Er([
        a,
        c,
        h
      ], p ? [
        p
      ] : [], (at) => {
        var _a3;
        at = at[0];
        var St, Wt;
        p ? (St = at.registeredClass, Wt = St.instancePrototype) : Wt = vs.prototype;
        var $t = zi(Ie, function(...bs) {
          if (Object.getPrototypeOf(this) !== Kt) throw new yr(`Use 'new' to construct ${Ie}`);
          if (ln.constructor_body === void 0) throw new yr(`${Ie} has no accessible constructor`);
          var Js = ln.constructor_body[bs.length];
          if (Js === void 0) throw new yr(`Tried to invoke ctor of ${Ie} with invalid number of parameters (${bs.length}) - expected (${Object.keys(ln.constructor_body).toString()}) parameters instead!`);
          return Js.apply(this, bs);
        }), Kt = Object.create(Wt, {
          constructor: {
            value: $t
          }
        });
        $t.prototype = Kt;
        var ln = new tp(Ie, $t, Kt, He, St, P, B, ke);
        ln.baseClass && ((_a3 = ln.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), ln.baseClass.__derivedClasses.push(ln));
        var Sn = new Vi(Ie, ln, true, false, false), zn = new Vi(Ie + "*", ln, false, false, false), dn = new Vi(Ie + " const*", ln, false, true, false);
        return Ct[a] = {
          pointerType: zn,
          constPointerType: dn
        }, Jc(Oe, $t), [
          Sn,
          zn,
          dn
        ];
      });
    }, ha = (a, c) => {
      for (var h = [], p = 0; p < a; p++) h.push(ee[c + p * 4 >> 2]);
      return h;
    }, fa = (a) => {
      for (; a.length; ) {
        var c = a.pop(), h = a.pop();
        h(c);
      }
    };
    function eu(a) {
      for (var c = 1; c < a.length; ++c) if (a[c] !== null && a[c].destructorFunction === void 0) return true;
      return false;
    }
    function cp(a, c, h, p, w) {
      if (a < c || a > h) {
        var P = c == h ? c : `${c} to ${h}`;
        w(`function ${p} called with ${a} arguments, expected ${P}`);
      }
    }
    function up(a, c, h, p) {
      var w = eu(a), P = a.length - 2, O = [], B = [
        "fn"
      ];
      c && B.push("thisWired");
      for (var j = 0; j < P; ++j) O.push(`arg${j}`), B.push(`arg${j}Wired`);
      O = O.join(","), B = B.join(",");
      var ke = `return function (${O}) {
`;
      ke += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (ke += `var destructors = [];
`);
      var Ie = w ? "destructors" : "null", je = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      c && (ke += `var thisWired = toClassParamWire(${Ie}, this);
`);
      for (var j = 0; j < P; ++j) {
        var He = `toArg${j}Wire`;
        ke += `var arg${j}Wired = ${He}(${Ie}, arg${j});
`, je.push(He);
      }
      if (ke += (h || p ? "var rv = " : "") + `invoker(${B});
`, w) ke += `runDestructors(destructors);
`;
      else for (var j = c ? 1 : 2; j < a.length; ++j) {
        var Oe = j === 1 ? "thisWired" : "arg" + (j - 2) + "Wired";
        a[j].destructorFunction !== null && (ke += `${Oe}_dtor(${Oe});
`, je.push(`${Oe}_dtor`));
      }
      return h && (ke += `var ret = fromRetWire(rv);
return ret;
`), ke += `}
`, je.push("checkArgCount", "minArgs", "maxArgs"), ke = `if (arguments.length !== ${je.length}){ throw new Error(humanName + "Expected ${je.length} closure arguments " + arguments.length + " given."); }
${ke}`, new Function(je, ke);
    }
    function dp(a) {
      for (var c = a.length - 2, h = a.length - 1; h >= 2 && a[h].optional; --h) c--;
      return c;
    }
    function pa(a, c, h, p, w, P) {
      var O = c.length;
      O < 2 && pt("argTypes array size mismatch! Must at least get return value and 'this' types!"), E(!P, "Async bindings are only supported with JSPI.");
      for (var B = c[1] !== null && h !== null, j = eu(c), ke = !c[0].isVoid, Ie = O - 2, je = dp(c), He = c[0], Oe = c[1], at = [
        a,
        pt,
        p,
        w,
        fa,
        He.fromWireType.bind(He),
        Oe == null ? void 0 : Oe.toWireType.bind(Oe)
      ], St = 2; St < O; ++St) {
        var Wt = c[St];
        at.push(Wt.toWireType.bind(Wt));
      }
      if (!j) for (var St = B ? 1 : 2; St < c.length; ++St) c[St].destructorFunction !== null && at.push(c[St].destructorFunction);
      at.push(cp, je, Ie);
      var Kt = up(c, B, ke, P)(...at);
      return zi(a, Kt);
    }
    var hp = (a, c, h, p, w, P) => {
      E(c > 0);
      var O = ha(c, h);
      w = Tr(p, w), Er([], [
        a
      ], (B) => {
        B = B[0];
        var j = `constructor ${B.name}`;
        if (B.registeredClass.constructor_body === void 0 && (B.registeredClass.constructor_body = []), B.registeredClass.constructor_body[c - 1] !== void 0) throw new yr(`Cannot register multiple constructors with identical number of parameters (${c - 1}) for class '${B.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return B.registeredClass.constructor_body[c - 1] = () => {
          gs(`Cannot construct ${B.name} due to unbound types`, O);
        }, Er([], O, (ke) => (ke.splice(1, 0, null), B.registeredClass.constructor_body[c - 1] = pa(j, ke, null, w, P), [])), [];
      });
    }, tu = (a) => {
      a = a.trim();
      const c = a.indexOf("(");
      return c === -1 ? a : (E(a.endsWith(")"), "Parentheses for argument names should match."), a.slice(0, c));
    }, fp = (a, c, h, p, w, P, O, B, j, ke) => {
      var Ie = ha(h, p);
      c = rn(c), c = tu(c), P = Tr(w, P, j), Er([], [
        a
      ], (je) => {
        je = je[0];
        var He = `${je.name}.${c}`;
        c.startsWith("@@") && (c = Symbol[c.substring(2)]), B && je.registeredClass.pureVirtualFunctions.push(c);
        function Oe() {
          gs(`Cannot call ${He} due to unbound types`, Ie);
        }
        var at = je.registeredClass.instancePrototype, St = at[c];
        return St === void 0 || St.overloadTable === void 0 && St.className !== je.name && St.argCount === h - 2 ? (Oe.argCount = h - 2, Oe.className = je.name, at[c] = Oe) : (Kc(at, c, He), at[c].overloadTable[h - 2] = Oe), Er([], Ie, (Wt) => {
          var $t = pa(He, Wt, je, P, O, j);
          return at[c].overloadTable === void 0 ? ($t.argCount = h - 2, at[c] = $t) : at[c].overloadTable[h - 2] = $t, [];
        }), [];
      });
    }, nu = (a, c, h) => (a instanceof Object || pt(`${h} with invalid "this": ${a}`), a instanceof c.registeredClass.constructor || pt(`${h} incompatible with "this" of type ${a.constructor.name}`), a.$$.ptr || pt(`cannot call emscripten binding method ${h} on deleted object`), Hi(a.$$.ptr, a.$$.ptrType.registeredClass, c.registeredClass)), pp = (a, c, h, p, w, P, O, B, j, ke) => {
      c = rn(c), w = Tr(p, w), Er([], [
        a
      ], (Ie) => {
        Ie = Ie[0];
        var je = `${Ie.name}.${c}`, He = {
          get() {
            gs(`Cannot access ${je} due to unbound types`, [
              h,
              O
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return j ? He.set = () => gs(`Cannot access ${je} due to unbound types`, [
          h,
          O
        ]) : He.set = (Oe) => pt(je + " is a read-only property"), Object.defineProperty(Ie.registeredClass.instancePrototype, c, He), Er([], j ? [
          h,
          O
        ] : [
          h
        ], (Oe) => {
          var at = Oe[0], St = {
            get() {
              var $t = nu(this, Ie, je + " getter");
              return at.fromWireType(w(P, $t));
            },
            enumerable: true
          };
          if (j) {
            j = Tr(B, j);
            var Wt = Oe[1];
            St.set = function($t) {
              var Kt = nu(this, Ie, je + " setter"), ln = [];
              j(ke, Kt, Wt.toWireType(ln, $t)), fa(ln);
            };
          }
          return Object.defineProperty(Ie.registeredClass.instancePrototype, c, St), [];
        }), [];
      });
    }, mp = (a, c, h) => {
      a = rn(a), Er([], [
        c
      ], (p) => (p = p[0], t[a] = p.fromWireType(h), []));
    }, ru = [], cr = [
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
    ], ma = (a) => {
      a > 9 && --cr[a + 1] === 0 && (E(cr[a] !== void 0, "Decref for unallocated handle."), cr[a], cr[a] = void 0, ru.push(a));
    }, tr = {
      toValue: (a) => (a || pt(`Cannot use deleted val. handle = ${a}`), E(a === 2 || cr[a] !== void 0 && a % 2 === 0, `invalid handle: ${a}`), cr[a]),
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
            const c = ru.pop() || cr.length;
            return cr[c] = a, cr[c + 1] = 1, c;
          }
        }
      }
    }, vp = {
      name: "emscripten::val",
      fromWireType: (a) => {
        var c = tr.toValue(a);
        return ma(a), c;
      },
      toWireType: (a, c) => tr.toHandle(c),
      readValueFromPointer: ji,
      destructorFunction: null
    }, gp = (a) => Tn(a, vp), va = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? function(p) {
            return this.fromWireType(Be[p]);
          } : function(p) {
            return this.fromWireType(We[p]);
          };
        case 2:
          return h ? function(p) {
            return this.fromWireType(ce[p >> 1]);
          } : function(p) {
            return this.fromWireType(we[p >> 1]);
          };
        case 4:
          return h ? function(p) {
            return this.fromWireType(Y[p >> 2]);
          } : function(p) {
            return this.fromWireType(ee[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    };
    function yp(a) {
      return a === 0 ? "object" : a === 1 ? "number" : "string";
    }
    var bp = (a, c, h, p, w) => {
      c = rn(c);
      const P = yp(w);
      switch (P) {
        case "object": {
          let ke = function() {
          };
          ke.values = {}, Tn(a, {
            name: c,
            constructor: ke,
            valueType: P,
            fromWireType: function(Ie) {
              return this.constructor.values[Ie];
            },
            toWireType: (Ie, je) => je.value,
            readValueFromPointer: va(c, h, p),
            destructorFunction: null
          }), Ks(c, ke);
          break;
        }
        case "number": {
          var O = {};
          Tn(a, {
            name: c,
            keysMap: O,
            valueType: P,
            fromWireType: (ke) => ke,
            toWireType: (ke, Ie) => Ie,
            readValueFromPointer: va(c, h, p),
            destructorFunction: null
          }), Ks(c, O), delete t[c].argCount;
          break;
        }
        case "string": {
          var B = {}, j = {}, O = {};
          Tn(a, {
            name: c,
            valuesMap: B,
            reverseMap: j,
            keysMap: O,
            valueType: P,
            fromWireType: function(Ie) {
              return this.reverseMap[Ie];
            },
            toWireType: function(Ie, je) {
              return this.valuesMap[je];
            },
            readValueFromPointer: va(c, h, p),
            destructorFunction: null
          }), Ks(c, O), delete t[c].argCount;
          break;
        }
      }
    }, su = (a, c) => {
      var h = Dn[a];
      return h === void 0 && pt(`${c} has unknown type ${Zc(a)}`), h;
    }, wp = (a, c, h) => {
      var p = su(a, "enum");
      switch (c = rn(c), p.valueType) {
        case "object": {
          var w = p.constructor, P = Object.create(p.constructor.prototype, {
            value: {
              value: h
            },
            constructor: {
              value: zi(`${p.name}_${c}`, function() {
              })
            }
          });
          w.values[h] = P, w[c] = P;
          break;
        }
        case "number": {
          p.keysMap[c] = h;
          break;
        }
        case "string": {
          p.valuesMap[c] = h, p.reverseMap[h] = c, p.keysMap[c] = c;
          break;
        }
      }
    }, _p = (a, c) => {
      switch (c) {
        case 4:
          return function(h) {
            return this.fromWireType(ht[h >> 2]);
          };
        case 8:
          return function(h) {
            return this.fromWireType(ie[h >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${c}): ${a}`);
      }
    }, kp = (a, c, h) => {
      c = rn(c), Tn(a, {
        name: c,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Zn(w)} to ${c}`);
          return w;
        },
        readValueFromPointer: _p(c, h),
        destructorFunction: null
      });
    }, Sp = (a, c, h, p, w, P, O, B) => {
      var j = ha(c, h);
      a = rn(a), a = tu(a), w = Tr(p, w, O), Ks(a, function() {
        gs(`Cannot call ${a} due to unbound types`, j);
      }, c - 1), Er([], j, (ke) => {
        var Ie = [
          ke[0],
          null
        ].concat(ke.slice(1));
        return Jc(a, pa(a, Ie, null, w, P, O), c - 1), [];
      });
    }, xp = (a, c, h, p, w) => {
      c = rn(c);
      const P = p === 0;
      let O = (j) => j;
      if (P) {
        var B = 32 - 8 * h;
        O = (j) => j << B >>> B, w = O(w);
      }
      Tn(a, {
        name: c,
        fromWireType: O,
        toWireType: (j, ke) => {
          if (typeof ke != "number" && typeof ke != "boolean") throw new TypeError(`Cannot convert "${Zn(ke)}" to ${c}`);
          return xr(c, ke, p, w), ke;
        },
        readValueFromPointer: Jr(c, h, p !== 0),
        destructorFunction: null
      });
    }, Tp = (a, c, h) => {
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
      function P(O) {
        var B = ee[O >> 2], j = ee[O + 4 >> 2];
        return new w(Be.buffer, j, B);
      }
      h = rn(h), Tn(a, {
        name: h,
        fromWireType: P,
        readValueFromPointer: P
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Ep = (a, c, h) => (E(typeof h == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Ft(a, We, c, h)), Ap = (a, c) => {
      c = rn(c), Tn(a, {
        name: c,
        fromWireType(h) {
          var p = ee[h >> 2], w = h + 4, P;
          return P = Ze(w, p, true), Nr(h), P;
        },
        toWireType(h, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, P = typeof p == "string";
          P || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || pt("Cannot pass non-string to std::string"), P ? w = Tt(p) : w = p.length;
          var O = ya(4 + w + 1), B = O + 4;
          return ee[O >> 2] = w, P ? Ep(p, B, w + 1) : We.set(p, B), h !== null && h.push(Nr, O), O;
        },
        readValueFromPointer: ji,
        destructorFunction(h) {
          Nr(h);
        }
      });
    }, iu = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Mp = (a, c, h) => {
      E(a % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = a >> 1, w = Te(we, p, c / 2, h);
      if (w - p > 16 && iu) return iu.decode(we.subarray(p, w));
      for (var P = "", O = p; O < w; ++O) {
        var B = we[O];
        P += String.fromCharCode(B);
      }
      return P;
    }, Pp = (a, c, h) => {
      if (E(c % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), E(typeof h == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 2) return 0;
      h -= 2;
      for (var p = c, w = h < a.length * 2 ? h / 2 : a.length, P = 0; P < w; ++P) {
        var O = a.charCodeAt(P);
        ce[c >> 1] = O, c += 2;
      }
      return ce[c >> 1] = 0, c - p;
    }, Cp = (a) => a.length * 2, Rp = (a, c, h) => {
      E(a % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = a >> 2, P = 0; !(P >= c / 4); P++) {
        var O = ee[w + P];
        if (!O && !h) break;
        p += String.fromCodePoint(O);
      }
      return p;
    }, Lp = (a, c, h) => {
      if (E(c % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), E(typeof h == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 4) return 0;
      for (var p = c, w = p + h - 4, P = 0; P < a.length; ++P) {
        var O = a.codePointAt(P);
        if (O > 65535 && P++, Y[c >> 2] = O, c += 4, c + 4 > w) break;
      }
      return Y[c >> 2] = 0, c - p;
    }, Ip = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var p = a.codePointAt(h);
        p > 65535 && h++, c += 4;
      }
      return c;
    }, Op = (a, c, h) => {
      h = rn(h);
      var p, w, P;
      c === 2 ? (p = Mp, w = Pp, P = Cp) : (E(c === 4, "only 2-byte and 4-byte strings are currently supported"), p = Rp, w = Lp, P = Ip), Tn(a, {
        name: h,
        fromWireType: (O) => {
          var B = ee[O >> 2], j = p(O + 4, B * c, true);
          return Nr(O), j;
        },
        toWireType: (O, B) => {
          typeof B != "string" && pt(`Cannot pass non-string to C++ string type ${h}`);
          var j = P(B), ke = ya(4 + j + c);
          return ee[ke >> 2] = j / c, w(B, ke + 4, j + c), O !== null && O.push(Nr, ke), ke;
        },
        readValueFromPointer: ji,
        destructorFunction(O) {
          Nr(O);
        }
      });
    }, Fp = (a, c) => {
      c = rn(c), Tn(a, {
        isVoid: true,
        name: c,
        fromWireType: () => {
        },
        toWireType: (h, p) => {
        }
      });
    }, ga = [], Np = (a) => {
      var c = ga.length;
      return ga.push(a), c;
    }, Dp = (a, c) => {
      for (var h = new Array(a), p = 0; p < a; ++p) h[p] = su(ee[c + p * 4 >> 2], `parameter ${p}`);
      return h;
    }, Bp = (a, c, h) => {
      var p = [], w = a(p, h);
      return p.length && (ee[c >> 2] = tr.toHandle(p)), w;
    }, $p = {}, ou = (a) => {
      var c = $p[a];
      return c === void 0 ? rn(a) : c;
    }, Up = (a, c, h) => {
      var p = 8, [w, ...P] = Dp(a, c), O = w.toWireType.bind(w), B = P.map((Oe) => Oe.readValueFromPointer.bind(Oe));
      a--;
      var j = {
        toValue: tr.toValue
      }, ke = B.map((Oe, at) => {
        var St = `argFromPtr${at}`;
        return j[St] = Oe, `${St}(args${at ? "+" + at * p : ""})`;
      }), Ie;
      switch (h) {
        case 0:
          Ie = "toValue(handle)";
          break;
        case 2:
          Ie = "new (toValue(handle))";
          break;
        case 3:
          Ie = "";
          break;
        case 1:
          j.getStringOrSymbol = ou, Ie = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Ie += `(${ke})`, w.isVoid || (j.toReturnWire = O, j.emval_returnValue = Bp, Ie = `return emval_returnValue(toReturnWire, destructorsRef, ${Ie})`), Ie = `return function (handle, methodName, destructorsRef, args) {
${Ie}
}`;
      var je = new Function(Object.keys(j), Ie)(...Object.values(j)), He = `methodCaller<(${P.map((Oe) => Oe.name)}) => ${w.name}>`;
      return Np(zi(He, je));
    }, Wp = (a) => {
      a > 9 && (cr[a + 1] += 1);
    }, zp = (a, c, h, p, w) => ga[a](c, h, p, w), Hp = () => tr.toHandle([]), jp = (a) => tr.toHandle(ou(a)), Vp = () => tr.toHandle({}), qp = (a) => {
      var c = tr.toValue(a);
      fa(c), ma(a);
    }, Yp = (a, c, h) => {
      a = tr.toValue(a), c = tr.toValue(c), h = tr.toValue(h), a[c] = h;
    }, Gp = () => Date.now(), Xp = () => 2147483648, Kp = (a, c) => (E(c, "alignment argument is required"), Math.ceil(a / c) * c), Jp = (a) => {
      var c = qi.buffer.byteLength, h = (a - c + 65535) / 65536 | 0;
      try {
        return qi.grow(h), G(), 1;
      } catch (p) {
        I(`growMemory: Attempted to grow heap from ${c} bytes to ${a} bytes, but got error: ${p}`);
      }
    }, Qp = (a) => {
      var c = We.length;
      a >>>= 0, E(a > c);
      var h = Xp();
      if (a > h) return I(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${h} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = c * (1 + 0.2 / p);
        w = Math.min(w, a + 100663296);
        var P = Math.min(h, Kp(Math.max(a, w), 65536)), O = Jp(P);
        if (O) return true;
      }
      return I(`Failed to grow the heap from ${c} bytes to ${P} bytes, not enough memory!`), false;
    }, au = 0, lu = () => Ve || au > 0, Zp = (a) => {
      var _a3;
      lu() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, a), C = true), f(a, new U(a));
    }, em = (a, c) => {
      if (wm(), lu() && !c) {
        var h = `program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${au}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        te == null ? void 0 : te(h), I(h);
      }
      Zp(a);
    }, tm = em;
    function nm(a) {
      try {
        var c = Bt.getStreamFromFD(a);
        return b.close(c), 0;
      } catch (h) {
        if (typeof b > "u" || h.name !== "ErrnoError") throw h;
        return h.errno;
      }
    }
    var rm = (a, c, h, p) => {
      for (var w = 0, P = 0; P < h; P++) {
        var O = ee[c >> 2], B = ee[c + 4 >> 2];
        c += 8;
        var j = b.read(a, Be, O, B, p);
        if (j < 0) return -1;
        if (w += j, j < B) break;
      }
      return w;
    };
    function sm(a, c, h, p) {
      try {
        var w = Bt.getStreamFromFD(a), P = rm(w, c, h);
        return ee[p >> 2] = P, 0;
      } catch (O) {
        if (typeof b > "u" || O.name !== "ErrnoError") throw O;
        return O.errno;
      }
    }
    var im = 9007199254740992, om = -9007199254740992, am = (a) => a < om || a > im ? NaN : Number(a);
    function lm(a, c, h, p) {
      c = am(c);
      try {
        if (isNaN(c)) return 61;
        var w = Bt.getStreamFromFD(a);
        return b.llseek(w, c, h), Fe[p >> 3] = BigInt(w.position), w.getdents && c === 0 && h === 0 && (w.getdents = null), 0;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var cm = (a, c, h, p) => {
      for (var w = 0, P = 0; P < h; P++) {
        var O = ee[c >> 2], B = ee[c + 4 >> 2];
        c += 8;
        var j = b.write(a, Be, O, B, p);
        if (j < 0) return -1;
        if (w += j, j < B) break;
      }
      return w;
    };
    function um(a, c, h, p) {
      try {
        var w = Bt.getStreamFromFD(a), P = cm(w, c, h);
        return ee[p >> 2] = P, 0;
      } catch (O) {
        if (typeof b > "u" || O.name !== "ErrnoError") throw O;
        return O.errno;
      }
    }
    var dm = (...a) => b.createPath(...a), hm = (...a) => b.unlink(...a), fm = (...a) => b.createLazyFile(...a), pm = (...a) => b.createDevice(...a);
    b.createPreloadedFile = xn, b.preloadFile = Dt, b.staticInit(), da(), ip(), E(cr.length === 5 * 2);
    {
      if (t.noExitRuntime && (Ve = t.noExitRuntime), t.preloadPlugins && (Nt = t.preloadPlugins), t.print && (A = t.print), t.printErr && (I = t.printErr), t.wasmBinary && (x = t.wasmBinary), gm(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, E(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), E(typeof t.read > "u", "Module.read option was removed"), E(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), E(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), E(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), E(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), E(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), E(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), E(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), E(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      D("preInit");
    }
    t.addRunDependency = Rt, t.removeRunDependency = it, t.FS_preloadFile = Dt, t.FS_unlink = hm, t.FS_createPath = dm, t.FS_createDevice = pm, t.FS = b, t.FS_createDataFile = Nn, t.FS_createLazyFile = fm;
    var mm = [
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
    mm.forEach(Z);
    var vm = [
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
    vm.forEach(se);
    function gm() {
      me("fetchSettings"), me("logReadFiles"), me("loadSplitModule"), me("onMalloc"), me("onRealloc"), me("onFree"), me("onSbrkGrow");
    }
    var cu = W("___getTypeName"), ya = W("_malloc"), Nr = W("_free"), ba = W("_fflush"), wa = W("_emscripten_stack_get_end"), uu = W("_strerror"), du = W("_emscripten_stack_init"), qi = W("wasmMemory"), _a = W("wasmTable");
    function ym(a) {
      E(typeof a.__getTypeName < "u", "missing Wasm export: __getTypeName"), E(typeof a.malloc < "u", "missing Wasm export: malloc"), E(typeof a.free < "u", "missing Wasm export: free"), E(typeof a.fflush < "u", "missing Wasm export: fflush"), E(typeof a.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), E(typeof a.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), E(typeof a.strerror < "u", "missing Wasm export: strerror"), E(typeof a.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), E(typeof a.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), E(typeof a._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), E(typeof a._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), E(typeof a.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), E(typeof a.memory < "u", "missing Wasm export: memory"), E(typeof a.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), cu = q("__getTypeName", 1), ya = q("malloc", 1), Nr = q("free", 1), ba = q("fflush", 1), wa = a.emscripten_stack_get_end, a.emscripten_stack_get_base, uu = q("strerror", 1), du = a.emscripten_stack_init, a.emscripten_stack_get_free, a._emscripten_stack_restore, a._emscripten_stack_alloc, a.emscripten_stack_get_current, qi = t.wasmMemory = a.memory, _a = a.__indirect_function_table;
    }
    var hu = {
      __assert_fail: kt,
      __cxa_throw: Ot,
      __syscall_fcntl64: bn,
      __syscall_ioctl: Yn,
      __syscall_openat: Jn,
      _abort_js: kn,
      _embind_register_bigint: Xs,
      _embind_register_bool: ms,
      _embind_register_class: lp,
      _embind_register_class_constructor: hp,
      _embind_register_class_function: fp,
      _embind_register_class_property: pp,
      _embind_register_constant: mp,
      _embind_register_emval: gp,
      _embind_register_enum: bp,
      _embind_register_enum_value: wp,
      _embind_register_float: kp,
      _embind_register_function: Sp,
      _embind_register_integer: xp,
      _embind_register_memory_view: Tp,
      _embind_register_std_string: Ap,
      _embind_register_std_wstring: Op,
      _embind_register_void: Fp,
      _emval_create_invoker: Up,
      _emval_decref: ma,
      _emval_incref: Wp,
      _emval_invoke: zp,
      _emval_new_array: Hp,
      _emval_new_cstring: jp,
      _emval_new_object: Vp,
      _emval_run_destructors: qp,
      _emval_set_property: Yp,
      emscripten_date_now: Gp,
      emscripten_resize_heap: Qp,
      exit: tm,
      fd_close: nm,
      fd_read: sm,
      fd_seek: lm,
      fd_write: um
    }, fu;
    function bm() {
      du(), F();
    }
    function ka() {
      if (ge > 0) {
        $e = ka;
        return;
      }
      if (bm(), pe(), ge > 0) {
        $e = ka;
        return;
      }
      function a() {
        var _a3;
        E(!fu), fu = true, t.calledRun = true, !C && (Se(), K == null ? void 0 : K(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), D("onRuntimeInitialized"), E(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Le());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), a();
      }, 1)) : a(), $();
    }
    function wm() {
      var _a3;
      var a = A, c = I, h = false;
      A = I = (j) => {
        h = true;
      };
      try {
        ba(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = b.analyzePath("/dev/" + p);
          if (!w) return;
          var P = w.object, O = P.rdev, B = cn.ttys[O];
          ((_a3 = B == null ? void 0 : B.output) == null ? void 0 : _a3.length) && (h = true);
        }
      } catch {
      }
      A = a, I = c, h && Ne("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ys;
    ys = await ae(), ka(), de ? e = t : e = new Promise((a, c) => {
      K = a, te = c;
    });
    for (const a of Object.keys(t)) a in n || Object.defineProperty(n, a, {
      configurable: true,
      get() {
        _e3(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const Xn = (n) => n;
  function hl(n) {
    return true;
  }
  let Xi = null;
  function Zm() {
    return Xi || (Xi = Qm({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => Xn(n.startsWith("/") ? n : `/${n}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Xi);
  }
  function Hd(n) {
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
  function bu(n, e) {
    const t = Hd(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, s = r + e.getMapSize() / 2, o = t.subarray(r, s), l = e.getMopAddress() / 2, u = l + e.getMopSize() / 2, d = t.subarray(l, u);
    return {
      mapData: o,
      mopData: d
    };
  }
  let Ar = null, Hn = null;
  const Pa = "__MICROPOLIS_SINGLETON__";
  function hc() {
    const n = globalThis;
    return n[Pa] || (n[Pa] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Pa];
  }
  async function ev() {
    const n = hc();
    return n.engine ? (Ar = n.engine, Ar) : Ar ? (n.engine = Ar, Ar) : (Ar = await Zm(), n.engine = Ar, Ar);
  }
  class tv {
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
      __publicField(this, "speed", Hs(Go));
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
      if (this.disposed = false, this.micropolisengine = await ev(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new Ar.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = bu(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = bu(this.micropolisengine, this.micropolis);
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
      var _a, _b2, _c2;
      this.disposed || (this.ticks % (((_a = this.speed) == null ? void 0 : _a.every) ?? 1) === 0 && ((_b2 = this.micropolis) == null ? void 0 : _b2.simTick()), this.ticks += 1, (_c2 = this.micropolis) == null ? void 0 : _c2.animateTiles(), this.drawViews());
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
      var _a;
      this.tileSet = e, this.fillMopTiles(e), this.render(), (_a = this.onTileSetChange) == null ? void 0 : _a.call(this, e);
    }
    setSpeed(e) {
      var _a;
      this.speed = e;
      const t = this.micropolis;
      if (t) {
        const r = t.simPaused;
        t.simPaused = false, t.setSpeed(e.engineSpeed), t.simPaused = r, t.setPasses(e.passes);
      }
      this.paused ? this.pausedFramesPerSecond = e.ticksPerSecond : this.setFramesPerSecond(e.ticksPerSecond), (_a = this.onSpeedChange) == null ? void 0 : _a.call(this, e);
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
      var _a;
      const t = this.paused;
      this.paused = e, this.micropolis.simPaused = e, (_a = this.onPausedChange) == null ? void 0 : _a.call(this, e), !t && e ? (this.framesPerSecond !== 0 && (this.pausedFramesPerSecond = this.framesPerSecond), this.setFramesPerSecond(0)) : t && !e ? (this.framesPerSecond = this.pausedFramesPerSecond, this.setFramesPerSecond(this.framesPerSecond)) : this.resetFramesPerSecond(), this.tick();
    }
    dispose() {
      var _a, _b2, _c2, _d2;
      this.tickIntervalId !== null && (clearInterval(this.tickIntervalId), this.tickIntervalId = null), this.disposed = true, this.render = () => {
      };
      try {
        (_b2 = (_a = this.callback) == null ? void 0 : _a.delete) == null ? void 0 : _b2.call(_a);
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
  async function nv(n, e) {
    const t = hc();
    if (t.simulator && (Hn = t.simulator), Hn ? Hn.registerRenderCallback(e || (() => {
    })) : (Hn = new tv(), await Hn.initialize(n, e), Hn.registerRenderCallback(e || (() => {
    })), Hn.loadDefaultCityOnce(), Hn.micropolis.enableDisasters = true, Hn.setSpeed(Hn.speed), Hn.setPaused(false), t.simulator = Hn), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      Hn.setPaused(false);
    } catch {
    }
    return Hn;
  }
  function rv(n) {
    const e = hc();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const sv = {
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
    return n < 0 ? "" : sv[n] ?? `City message #${n}`;
  }
  const jd = /* @__PURE__ */ new Set([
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
  ]), iv = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), fr = [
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
  ], Vd = "micropolis-tile-set";
  function ov() {
    var _a;
    try {
      const n = Number((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Vd));
      return Number.isInteger(n) && n >= 0 && n < fr.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function fc(n) {
    var _a;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(Vd, String(n));
    } catch {
    }
  }
  let sn = Q(null);
  function En() {
    var _a;
    const n = (_a = i(sn)) == null ? void 0 : _a.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let To = Q(0), is = Q(0), os = Q(0), Eo = Q(""), fl = Q(""), pl = Q(0), ml = Q(0), vl = Q(0), Ao = Q(0), Mo = Q(0), Po = Q(1), fi = Q(false), Ca = Q(Ht(Go)), gl = Q(0), Ra = Q(0), Co = Q(0), Rn = Q(0), wu = Q(0), _u = Q(Ht({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Ro = Q(0), fo = Q(0), yl = Q(0), bl = Q(-1), wl = Q(0), _l = Q(0), kl = Q(false), Sl = Q(false), oi = Q(false), po = Q(Ht({
    visible: false
  })), xl = Q(0), Tl = Q(0), El = Q(0);
  function Qt() {
    var _a, _b2;
    const n = (_a = i(sn)) == null ? void 0 : _a.micropolis;
    n && (L(To, n.totalFunds, true), L(is, n.cityYear, true), L(os, n.cityMonth, true), L(Eo, n.cityName, true), L(fl, n.cityFileName, true), L(Ao, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), L(Mo, n.simSpeed, true), L(Po, n.simPasses, true), L(fi, n.simPaused, true), L(Co, n.cityTax, true), L(xl, n.cityPop, true), L(Tl, n.cityScore, true), L(El, n.cityTime, true));
  }
  let La = null, Lo = Q(null), qd = null, Yd = null, Al = null;
  const Ml = /* @__PURE__ */ new Set();
  function Ia() {
    for (const n of Ml) try {
      n();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const Pl = /* @__PURE__ */ new Set();
  let Cl = Q(Ht({
    strength: 0,
    at: 0
  }));
  const ku = 2e3;
  let es = Ht([]);
  class av {
    autoGoto(e, t, r, s, o) {
      var _a;
      (_a = i(Lo)) == null ? void 0 : _a(r, s, true);
    }
    didGenerateMap(e, t, r) {
      Qt(), Jt(Rn), Ia();
    }
    didLoadCity(e, t, r) {
      Qt(), Jt(Rn), Ia();
    }
    didLoadScenario(e, t, r, s) {
      Qt(), Ia();
    }
    didLoseGame(e, t) {
      Qt();
    }
    didSaveCity(e, t, r) {
      Qt();
    }
    didTool(e, t, r, s, o) {
      Jt(Rn);
    }
    didWinGame(e, t) {
      Qt();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, s, o, l) {
      qd == null ? void 0 : qd(r, s, o, l);
    }
    newGame(e, t) {
      Qt(), Jt(Rn);
    }
    saveCityAs(e, t, r) {
      Qt();
    }
    sendMessage(e, t, r, s, o, l, u) {
      var _a, _b2, _c2;
      L(bl, r, true), L(wl, s, true), L(_l, o, true), L(kl, l, true), L(Sl, u, true);
      const d = es[es.length - 1];
      if (r > 0 && !(d && d.index === r && d.year === i(is) && d.month === i(os))) {
        es.push({
          index: r,
          x: s,
          y: o,
          picture: l,
          important: u,
          year: i(is),
          month: i(os)
        });
        for (const f of Pl) try {
          f({
            index: r,
            x: s,
            y: o,
            important: u,
            year: i(is),
            month: i(os)
          });
        } catch (v) {
          console.warn("a city message listener failed:", v);
        }
        s >= 0 && o >= 0 && jd.has(r) && ((_b2 = (_a = i(sn)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = i(Lo)) == null ? void 0 : _c2(s, o, true)), es.length > ku && es.splice(0, es.length - ku);
      }
    }
    showBudgetAndWait(e, t) {
      L(oi, true), Jt(Ro), Yd == null ? void 0 : Yd();
    }
    showZoneStatus(e, t, r, s, o, l, u, d, f, v) {
      L(po, {
        visible: true,
        tileCategory: r,
        populationDensity: s,
        landValue: o,
        crimeRate: l,
        pollution: u,
        growthRate: d,
        x: f,
        y: v
      }, true);
    }
    simulateRobots(e, t) {
    }
    simulateChurch(e, t, r, s, o) {
    }
    startEarthquake(e, t, r) {
      Jt(Rn), L(Cl, {
        strength: r,
        at: performance.now()
      }, true), Al == null ? void 0 : Al(r);
    }
    startGame(e, t) {
      Qt();
    }
    startScenario(e, t, r) {
      Qt();
    }
    updateBudget(e, t) {
      Jt(Ro);
    }
    updateCityName(e, t, r) {
      L(Eo, r, true);
    }
    updateDate(e, t, r, s) {
      L(is, r, true), L(os, s, true);
    }
    updateDemand(e, t, r, s, o) {
      L(pl, r, true), L(ml, s, true), L(vl, o, true);
    }
    updateEvaluation(e, t) {
      Jt(fo);
    }
    updateFunds(e, t, r) {
      L(To, r, true);
    }
    updateGameLevel(e, t, r) {
      L(Ao, r, true);
    }
    updateHistory(e, t) {
      Jt(yl);
    }
    updateMap(e, t) {
      Jt(Rn);
    }
    updateOptions(e, t) {
      Jt(gl), Qt();
    }
    updatePasses(e, t, r) {
      L(Po, r, true);
    }
    updatePaused(e, t, r) {
      L(fi, r, true);
    }
    updateSpeed(e, t, r) {
      L(Mo, r, true);
    }
    updateTaxRate(e, t, r) {
      L(Co, r, true);
    }
    delete() {
    }
  }
  const lv = new av();
  function cv() {
    var _a, _b2, _c2;
    const n = (_a = i(sn)) == null ? void 0 : _a.micropolis;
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
  function Gd() {
    var _a;
    const n = (_a = i(sn)) == null ? void 0 : _a.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function Oa(n, e) {
    const t = Gd();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const le = {
    get engineCallback() {
      return lv;
    },
    attach(n) {
      var _a;
      L(sn, n, true), n.onPausedChange = (e) => {
        L(fi, e, true);
      }, n.onSpeedChange = (e) => {
        L(Ca, e.id, true);
      }, n.onTileSetChange = (e) => {
        L(Ra, e, true), fc(e);
      }, L(Ra, n.tileSet ?? 0, true), L(Ca, ((_a = n.speed) == null ? void 0 : _a.id) ?? Go, true), Qt();
    },
    detach() {
      i(sn) && (i(sn).onPausedChange = null, i(sn).onSpeedChange = null, i(sn).onTileSetChange = null), L(sn, null);
    },
    syncFromEngine: Qt,
    get quake() {
      return i(Cl);
    },
    get simulator() {
      return i(sn);
    },
    get wasmModule() {
      var _a;
      return ((_a = i(sn)) == null ? void 0 : _a.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a;
        return ((_a = i(sn)) == null ? void 0 : _a.mapData) ?? null;
      },
      get mopU16() {
        var _a;
        return ((_a = i(sn)) == null ? void 0 : _a.mopData) ?? null;
      },
      get heapU16() {
        var _a;
        const n = (_a = i(sn)) == null ? void 0 : _a.micropolisengine;
        return n ? Hd(n) : null;
      },
      get mapWordLength() {
        var _a;
        const n = (_a = i(sn)) == null ? void 0 : _a.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a;
        const n = (_a = i(sn)) == null ? void 0 : _a.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: Gd,
      tileLinearIndex: Oa,
      mapByteAddress() {
        var _a, _b2;
        return ((_b2 = (_a = i(sn)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a, _b2;
        return ((_b2 = (_a = i(sn)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: cv,
      tile(n, e) {
        var _a;
        const t = (_a = i(sn)) == null ? void 0 : _a.micropolis;
        return !t || Oa(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = En();
        Oa(n, e) !== null && (r.setTile(n, e, t), Jt(Rn));
      },
      setFunds(n) {
        En().setFunds(n), Qt();
      },
      setCityTax(n) {
        En().setCityTax(n), Qt();
      },
      setPasses(n) {
        En().setPasses(n), Qt();
      },
      setSpeed(n) {
        En().setSpeed(n), Qt();
      },
      setGameLevel(n) {
        En().setGameLevel(n), Qt();
      },
      pause() {
        En().pause(), Qt();
      },
      resume() {
        En().resume(), Qt();
      },
      doTool(n, e, t) {
        const r = En().doTool(n, e, t);
        return Jt(Rn), r;
      },
      loadCity(n) {
        const e = En().loadCity(n);
        return Qt(), Jt(Rn), e;
      },
      generateSomeRandomCity() {
        En().generateSomeRandomCity(), Qt(), Jt(Rn);
      },
      clearMap() {
        En().clearMap(), Qt(), Jt(Rn);
      },
      generateMap(n) {
        En().generateMap(n), Qt(), Jt(Rn);
      },
      updateMaps() {
        En().updateMaps(), Jt(Rn);
      },
      updateEvaluation() {
        En().updateEvaluation(), Jt(fo);
      },
      updateFundsFromEngine() {
        En().updateFunds(), Qt();
      },
      doBudget() {
        En().doBudget(), Qt(), L(oi, false);
      },
      setAutoBudget(n) {
        En().setAutoBudget(n), Qt();
      },
      bumpMap() {
        Jt(Rn);
      }
    },
    registerMapPan(n) {
      L(Lo, n, true);
    },
    registerEarthquake(n) {
      Al = n;
    },
    onCityReplaced(n) {
      return Ml.add(n), () => void Ml.delete(n);
    },
    onCityMessage(n) {
      return Pl.add(n), () => void Pl.delete(n);
    },
    shakeFor(n) {
      Jt(Rn), L(Cl, {
        strength: n,
        at: performance.now()
      }, true), Al == null ? void 0 : Al(n);
    },
    registerBudgetWait(n) {
      Yd = n;
    },
    get messageLog() {
      return es;
    },
    registerMapCamera(n) {
      La = n;
    },
    get mapCamera() {
      return (La == null ? void 0 : La.get()) ?? null;
    },
    setMapCamera(n) {
      La == null ? void 0 : La.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a;
      (_a = i(Lo)) == null ? void 0 : _a(n, e, t);
    },
    registerSound(n) {
      qd = n;
    },
    clearBudgetModalRequest() {
      L(oi, false);
    },
    clearZoneStatus() {
      L(po, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return i(sn);
    },
    get totalFunds() {
      return i(To);
    },
    get cityYear() {
      return i(is);
    },
    get cityMonth() {
      return i(os);
    },
    get cityName() {
      return i(Eo);
    },
    get cityFileName() {
      return i(fl);
    },
    get demandR() {
      return i(pl);
    },
    get demandC() {
      return i(ml);
    },
    get demandI() {
      return i(vl);
    },
    get gameLevel() {
      return i(Ao);
    },
    get simSpeed() {
      return i(Mo);
    },
    get simPasses() {
      return i(Po);
    },
    get simPaused() {
      return i(fi);
    },
    get speedId() {
      return i(Ca);
    },
    get tileSet() {
      return i(Ra);
    },
    get optionsRevision() {
      return i(gl);
    },
    bumpOptions() {
      Jt(gl);
    },
    get cityTax() {
      return i(Co);
    },
    get mapRevision() {
      return i(Rn);
    },
    get mapCameraRevision() {
      return i(wu);
    },
    bumpMapCameraRevision() {
      Jt(wu);
    },
    get mapView() {
      return i(_u);
    },
    setMapView(n, e, t, r) {
      L(_u, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return i(Ro);
    },
    get evaluationRevision() {
      return i(fo);
    },
    get historyRevision() {
      return i(yl);
    },
    get messageIndex() {
      return i(bl);
    },
    get messageX() {
      return i(wl);
    },
    get messageY() {
      return i(_l);
    },
    get messagePicture() {
      return i(kl);
    },
    get messageImportant() {
      return i(Sl);
    },
    get budgetModalRequested() {
      return i(oi);
    },
    get zoneStatus() {
      return i(po);
    },
    get cityPop() {
      return i(xl);
    },
    get cityScore() {
      return i(Tl);
    },
    get cityTime() {
      return i(El);
    },
    get worldWidth() {
      var _a, _b2;
      return ((_b2 = (_a = i(sn)) == null ? void 0 : _a.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a, _b2;
      return ((_b2 = (_a = i(sn)) == null ? void 0 : _a.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a, _b2, _c2, _d2;
      return {
        totalFunds: i(To),
        cityYear: i(is),
        cityMonth: i(os),
        cityName: i(Eo),
        cityFileName: i(fl),
        demandR: i(pl),
        demandC: i(ml),
        demandI: i(vl),
        gameLevel: i(Ao),
        simSpeed: i(Mo),
        simPasses: i(Po),
        simPaused: i(fi),
        cityTax: i(Co),
        mapRevision: i(Rn),
        budgetRevision: i(Ro),
        evaluationRevision: i(fo),
        historyRevision: i(yl),
        messageIndex: i(bl),
        messageX: i(wl),
        messageY: i(_l),
        messagePicture: i(kl),
        messageImportant: i(Sl),
        budgetModalRequested: i(oi),
        zoneStatus: i(po),
        cityPop: i(xl),
        cityScore: i(Tl),
        cityTime: i(El),
        worldWidth: ((_b2 = (_a = i(sn)) == null ? void 0 : _a.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = i(sn)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, ws = 1e-6;
  function Fa(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class uv {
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
      this.panX = Fa(e, this.panXMin, this.panXMax), this.panY = Fa(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < ws || Math.abs(this.tileWidth) < ws || Math.abs(this.tileHeight) < ws) return;
      const [s, o] = e, [l, u] = t, d = s - (l - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(d, f);
    }
    zoomTo(e) {
      this.zoom = Fa(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [t, r] = e, s = t - this.screenWidth * this.screenAnchorX, o = r - this.screenHeight * this.screenAnchorY, l = s / this.effectiveZoom(), u = o / this.effectiveZoom(), d = l / this.tileWidth + this.panX, f = u / this.tileHeight + this.panY;
      return [
        d,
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
      const [t, r] = e, s = t - this.panX, o = r - this.panY, l = this.effectiveZoom(), u = s * l * this.tileWidth + this.screenWidth * this.screenAnchorX, d = o * l * this.tileHeight + this.screenHeight * this.screenAnchorY;
      return [
        u,
        d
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
      ]), [u, d] = this.worldTileToScreen([
        e + r,
        t + s
      ]), f = Math.min(o, u), v = Math.min(l, d);
      return {
        x: f,
        y: v,
        w: Math.abs(u - o),
        h: Math.abs(d - l)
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
        const [u, d] = this.screenToWorldTile(l);
        t = Math.min(t, u), r = Math.min(r, d), s = Math.max(s, u), o = Math.max(o, d);
      }
      return {
        minX: t,
        minY: r,
        maxX: s,
        maxY: o
      };
    }
  }
  const dv = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function hv(n) {
    return dv.includes(n);
  }
  function fv(n) {
    return n ? Object.keys(n).filter((e) => !hv(e)) : [];
  }
  function pv(n) {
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
  function mv(n, e) {
    return pv({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...vv(n),
      ...e
    });
  }
  function vv(n) {
    if (!n) return {};
    const e = {};
    for (const t of fv(n)) e[t] = n[t];
    return e;
  }
  function gv(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, s] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(s)) && (n.values[r] = s, t = true);
    }
    for (const [r, s] of Object.entries(e.propUpdates ?? {})) {
      const o = mv(n.values[r], s), l = n.values[r];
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
  function yv(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function bv(n, e, t) {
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
  class pc {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new uv());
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
    async initialize(e, t, r, s, o, l, u, d, f) {
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = s, this.mapWidth = o, this.mapHeight = l, this.atlasTileWidth = u, this.atlasTileHeight = d, this.tileLayers = f.map((v) => bv(v, u, d)), this.tileTextureURLs = this.tileLayers.map((v) => v.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
      var _a, _b2;
      const r = ((_a = this.canvas) == null ? void 0 : _a.width) ?? 0, s = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, o = this.atlasTileWidth * 4 * this.zoom, l = this.atlasTileHeight * 4 * this.zoom;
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
  class mc {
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
  function vc(n, e, t) {
    console.warn(`[${n}] sprite sheet ${e} did not load; its sprites will be missing:`, t);
  }
  const Qs = 24, wv = [
    1,
    1,
    1,
    1
  ], Na = "", _v = `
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
  class kv {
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
        code: _v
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
      }), this.upload(Na, 1, 1, new Uint8Array([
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
      const u = new Float32Array(l.length * Qs), d = [];
      let f = 0;
      for (const y of l) {
        const k = y.sheetUrl ?? Na, M = this.sheet(k);
        if (typeof M == "string") continue;
        const m = k !== Na;
        let A = m ? y.srcX ?? 0 : 0, I = m ? y.srcY ?? 0 : 0, x = m ? y.srcW ?? M.width : 1, C = m ? y.srcH ?? M.height : 1;
        y.flipX && ([A, x] = [
          A + x,
          -x
        ]), y.flipY && ([I, C] = [
          I + C,
          -C
        ]);
        const E = y.color ?? wv, R = f * Qs;
        u.set([
          y.x,
          y.y,
          y.w,
          y.h,
          A,
          I,
          x,
          C
        ], R), u.set(E, R + 8), u.set(y.color2 ?? E, R + 12), u.set([
          y.dash ?? 0,
          y.axis === "y" ? 1 : 0,
          y.origin ?? 0,
          y.offset ?? 0
        ], R + 16), u.set([
          y.opacity ?? 1,
          y.rotation ?? 0,
          y.pivotX ?? y.x + y.w / 2,
          y.pivotY ?? y.y + y.h / 2
        ], R + 20);
        const F = d[d.length - 1];
        F && F.bindGroup === M.bindGroup ? F.count++ : d.push({
          bindGroup: M.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const v = f * Qs * 4;
      let g = this.buffers[o] ?? null;
      (!g || g.size < v) && (g == null ? void 0 : g.destroy(), g = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(v))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(g, 0, u, 0, f * Qs), e.setPipeline(this.pipeline), e.setVertexBuffer(0, g);
      for (const y of d) e.setBindGroup(0, y.bindGroup), e.draw(6, y.count, 0, y.first);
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
      return t || (this.sheets.set(e, "loading"), gc(e).then(({ width: r, height: s, data: o }) => {
        var _a;
        this.upload(e, r, s, o), (_a = this.onSheetLoaded) == null ? void 0 : _a.call(this);
      }).catch((r) => {
        vc("WebGPUTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  async function gc(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), s = new OffscreenCanvas(t.width, t.height).getContext("2d");
    s.drawImage(t, 0, 0);
    const o = s.getImageData(0, 0, t.width, t.height);
    return Sv(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Sv(n) {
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
  function xv(n) {
    return !n || n[0] >= 1 && n[1] >= 1 && n[2] >= 1;
  }
  class Tv {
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
      for (const s of t) Av(e, s, r);
    }
    drawSheetQuad(e, t) {
      const r = this.sheet(t.sheetUrl);
      if (typeof r == "string") return;
      const s = t.srcX ?? 0, o = t.srcY ?? 0, l = t.srcW ?? r.width, u = t.srcH ?? r.height;
      let d = r, f = s, v = o;
      const g = t.color;
      if (!xv(g)) {
        const y = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (y.width < l || y.height < u) && (y.width = Math.max(y.width, l), y.height = Math.max(y.height, u));
        const k = y.getContext("2d");
        k.globalCompositeOperation = "copy", k.drawImage(r, s, o, l, u, 0, 0, l, u), k.globalCompositeOperation = "multiply", k.fillStyle = mo([
          g[0],
          g[1],
          g[2],
          1
        ]), k.fillRect(0, 0, l, u), k.globalCompositeOperation = "destination-in", k.drawImage(r, s, o, l, u, 0, 0, l, u), k.globalCompositeOperation = "source-over", d = y, f = 0, v = 0;
      }
      g && g[3] < 1 && (e.globalAlpha *= g[3]), e.imageSmoothingEnabled = false, e.translate(t.x + (t.flipX ? t.w : 0), t.y + (t.flipY ? t.h : 0)), e.scale(t.flipX ? -1 : 1, t.flipY ? -1 : 1), e.drawImage(d, f, v, l, u, 0, 0, t.w, t.h);
    }
    drawDashedQuad(e, t) {
      const r = t.axis === "y", s = r ? t.y : t.x, o = r ? t.h : t.w, l = t.dash, u = t.origin ?? 0, d = t.offset ?? 0, f = (v) => {
        const g = Math.floor((s + v + 0.5 - u + d) / l);
        return g - 2 * Math.floor(g / 2) > 0.5 ? t.color2 : t.color ?? [
          1,
          1,
          1,
          1
        ];
      };
      Ev(Math.ceil(o), f, (v, g, y) => {
        e.fillStyle = mo(y), r ? e.fillRect(t.x, t.y + v, t.w, g) : e.fillRect(t.x + v, t.y, g, t.h);
      });
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), gc(e).then(({ width: r, height: s, data: o }) => {
        var _a;
        const l = document.createElement("canvas");
        l.width = r, l.height = s, l.getContext("2d").putImageData(new ImageData(o, r, s), 0, 0), this.sheets.set(e, l), (_a = this.onSheetLoaded) == null ? void 0 : _a.call(this);
      }).catch((r) => {
        vc("CanvasTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function Ev(n, e, t) {
    let r = 0;
    for (; r < n; ) {
      const s = e(r);
      let o = r + 1;
      for (; o < n && e(o) === s; ) o++;
      t(r, o - r, s), r = o;
    }
  }
  function Av(n, e, t) {
    const { l: r, t: s, r: o, b: l } = e, u = e.inner, d = e.code, f = e.outer, v = u + d + f;
    if (v <= 0) return;
    const g = u + d, y = r - g, k = s - g, M = o + g, m = l + g, A = M - y, I = m - k, x = (e.march ?? 0) * t, C = ($, D) => {
      const W = $ + 0.5, me = D + 0.5, be = Math.floor(Math.max(r - W, W - o, s - me, me - l));
      if (be < 0 || be >= v) return null;
      const Z = me < s, se = me > l, K = !Z && !se && W < r, te = Z || K;
      if (be < u) return te ? e.innerTL : e.innerBR;
      if (be < g) {
        if (e.dash <= 0) return e.code1;
        let de;
        Z ? de = W - y : !K && !se ? de = A + (me - k) : se ? de = A + I + (M - W) : de = 2 * A + I + (m - me);
        const G = Math.floor((de - x) / e.dash);
        return G - 2 * Math.floor(G / 2) > 0.5 ? e.code2 : e.code1;
      }
      return te ? e.outerTL : e.outerBR;
    }, E = ($, D, W, me, be) => {
      !me || me[3] <= 0 || (n.fillStyle = mo(me), be ? n.fillRect($, D, 1, W) : n.fillRect($, D, W, 1));
    }, R = ($) => {
      const D = r - v;
      let W = 0;
      const me = o - r + 2 * v;
      for (; W < me; ) {
        const be = C(D + W, $);
        let Z = W + 1;
        for (; Z < me && C(D + Z, $) === be; ) Z++;
        E(D + W, $, Z - W, be, false), W = Z;
      }
    };
    for (let $ = s - v; $ < s; $++) R($);
    for (let $ = l; $ < l + v; $++) R($);
    const F = ($) => {
      let D = 0;
      const W = l - s;
      for (; D < W; ) {
        const me = C($, s + D);
        let be = D + 1;
        for (; be < W && C($, s + be) === me; ) be++;
        E($, s + D, be - D, me, true), D = be;
      }
    };
    for (let $ = r - v; $ < r; $++) F($);
    for (let $ = o; $ < o + v; $++) F($);
  }
  function yc() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Bm,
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
  const Mv = 0.6;
  function Xo(n, e) {
    return n.cursorScale !== "auto" ? Math.max(1, Math.round(n.cursorScale)) : Wm(e.devicePixelsPerTile(), n.cursorSteps);
  }
  function bc(n) {
    return n.show.tileCursors && n.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function wc(n, e, t) {
    if (!n.show.tileCursors) return [];
    const r = yu[n.palette] ?? yu.x11, s = Xo(n, e), o = n.cursorStyle, l = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / Mv);
    return n.tileCursors.map((u) => {
      const [d, f] = e.worldTileToDevice(u.tileX, u.tileY), [v, g] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), y = s + Math.round((u.throb ?? 0) * s * l), k = $m(u, r, o.look ?? "bevel");
      return {
        l: Gi(d),
        t: Gi(f),
        r: Gi(v),
        b: Gi(g),
        inner: (o.inner ?? 1) * y,
        code: (o.color ?? 1) * y,
        outer: (o.outer ?? 1) * y,
        dash: k.dashed ? (o.dash ?? 4) * s : 0,
        march: (u.march ?? 0) * s,
        ...k
      };
    });
  }
  function _c(n, e) {
    if (!n.show.pointers) return [];
    const t = n.pointerScale === "auto" ? Math.max(1, Math.round(e.backingStoreScale())) : n.pointerScale;
    return n.pointers.flatMap((r) => Um(r, t));
  }
  class Xd extends pc {
    constructor() {
      super();
      __publicField(this, "atlases", []);
      __publicField(this, "overlayCanvas", new Tv());
      __publicField(this, "drawnTiles", null);
      __publicField(this, "drawnKey", "");
      __publicField(this, "drawnAtlas", null);
      __publicField(this, "drawnMap", null);
      __publicField(this, "drawnMop", null);
      __publicField(this, "overlays", yc());
      __publicField(this, "onNeedsRender", null);
      this.overlayCanvas.onSheetLoaded = () => {
        var _a;
        return (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
      };
    }
    cursorUnit() {
      return Xo(this.overlays, this);
    }
    animating() {
      return bc(this.overlays);
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((v) => v.url ? Pv(v) : null));
    }
    render() {
      var _a;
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
      ].join(","), r = !Su(this.drawnMap, this.mapData) || !Su(this.drawnMop, this.mopData);
      if (!this.drawnTiles || t !== this.drawnKey || e !== this.drawnAtlas || r) {
        const s = zm({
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
            tileset_url: ((_a = this.tileTextureURLs) == null ? void 0 : _a[this.tileLayer]) ?? void 0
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
        const o = Hm(s, this.mapData, e, this.mopData), l = new Uint8ClampedArray(o.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
        u.width = o.width, u.height = o.height, u.getContext("2d").putImageData(new ImageData(l, o.width, o.height), 0, 0), this.drawnKey = t, this.drawnAtlas = e, this.drawnMap = xu(this.drawnMap, this.mapData), this.drawnMop = xu(this.drawnMop, this.mopData);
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
      this.overlayCanvas.drawFrames(e, wc(t, this, r), r), this.overlayCanvas.drawQuads(e, _c(t, this)), e.restore();
    }
  }
  function Su(n, e) {
    if (!n || !e || n.length !== e.length) return false;
    for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return false;
    return true;
  }
  function xu(n, e) {
    return e ? ((!n || n.length !== e.length) && (n = new Uint16Array(e.length)), n.set(e), n) : null;
  }
  async function Pv(n) {
    const e = await Cv(n.url), t = document.createElement("canvas");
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
  function Cv(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  const Rv = `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`, Lv = `#version 300 es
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
}`, Iv = `#version 300 es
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
${Rv}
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
}`, Ov = `#version 300 es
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
}`, Fv = `#version 300 es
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
}`, Nv = `#version 300 es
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
}`, Dv = `#version 300 es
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
}`, Zs = 24, Ki = 36, Bv = [
    1,
    1,
    1,
    1
  ], Da = "";
  function $v(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, v = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (v * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: v,
      setsPerTexture: g,
      tileCount: d
    };
  }
  const Uv = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  };
  class Rl extends pc {
    constructor() {
      super(...arguments);
      __publicField(this, "dither", true);
      __publicField(this, "ditherFrame", 0);
      __publicField(this, "overlays", yc());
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
      __publicField(this, "errors", new mc("[WebGLTileRenderer]"));
      __publicField(this, "destroyed", false);
      __publicField(this, "framesSinceErrorCheck", 0);
      __publicField(this, "lostTimer", null);
    }
    fail(e) {
      var _a;
      this.failure !== null || this.destroyed || (this.failure = e, console.error(`[WebGLTileRenderer] giving up: ${e}`), (_a = this.onFailure) == null ? void 0 : _a.call(this, e));
    }
    destroy() {
      var _a, _b2;
      this.destroyed = true, this.lostTimer && clearTimeout(this.lostTimer), (_b2 = (_a = this.gl) == null ? void 0 : _a.getExtension("WEBGL_lose_context")) == null ? void 0 : _b2.loseContext();
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.gl = t, this.zoom = 1, this.tileImages = await Promise.all(this.tileLayers.map((v) => v.url ? Wv(v.url) : null)), this.createResources(), e.addEventListener("webglcontextlost", (v) => {
        v.preventDefault(), this.lost = true, !this.destroyed && (console.warn("[WebGLTileRenderer] WebGL context lost; waiting for the browser to give it back"), this.lostTimer = setTimeout(() => this.fail("WebGL context lost and not restored within 5 seconds"), 5e3));
      }), e.addEventListener("webglcontextrestored", () => {
        var _a;
        if (this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = null, !this.destroyed) {
          console.warn("[WebGLTileRenderer] WebGL context restored; making its textures and shaders again");
          try {
            this.lost = false, this.sheets = /* @__PURE__ */ new Map(), this.createResources(), (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
          } catch (v) {
            this.fail(`could not start again after the context came back: ${v instanceof Error ? v.message : String(v)}`);
          }
        }
      });
    }
    cursorUnit() {
      return Xo(this.overlays, this);
    }
    animating() {
      return bc(this.overlays);
    }
    render() {
      const e = this.gl;
      if (!e || !this.canvas || !this.tileProgram || !this.mapTexture || !this.mopTexture) throw new Error("WebGLTileRenderer is not initialized.");
      if (this.lost || this.destroyed || this.failure !== null || e.isContextLost()) return;
      const t = this.tileLayersGl[this.tileLayer] ?? this.tileLayersGl.find((g) => g !== null);
      if (!t) throw new Error("WebGLTileRenderer requires at least one tile texture.");
      this.syncViewportScreenScale(false);
      const r = this.canvas.width, s = this.canvas.height;
      e.viewport(0, 0, r, s), e.disable(e.BLEND), e.clearColor(0, 0, 0, 1), e.clear(e.COLOR_BUFFER_BIT), this.uploadMap(this.mapTexture, this.mapData), this.uploadMap(this.mopTexture, this.mopData);
      const o = this.tileProgram;
      e.useProgram(o.program);
      const l = t.layer.sampling === "linear";
      e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, this.mapTexture), e.activeTexture(e.TEXTURE1), e.bindTexture(e.TEXTURE_2D, this.mopTexture), e.activeTexture(e.TEXTURE2), e.bindTexture(e.TEXTURE_2D, t.texture), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, l ? e.LINEAR : e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, l ? e.LINEAR : e.NEAREST), e.uniform1i(o.uniforms.u_mapTexture, 0), e.uniform1i(o.uniforms.u_mopTexture, 1), e.uniform1i(o.uniforms.u_tiles, 2);
      const u = t.layer, d = t.info;
      e.uniform4f(o.uniforms.u_screen, r, s, this.panX, this.panY), e.uniform4f(o.uniforms.u_map, this.mapWidth, this.mapHeight, this.tileWidth, this.tileHeight), e.uniform4f(o.uniforms.u_atlas, u.tileWidth, u.tileHeight, u.strideX, u.strideY), e.uniform4f(o.uniforms.u_sets, d.tilesPerRow, d.tilesPerSet, d.rowsPerSet, d.setsPerTexture), e.uniform4f(o.uniforms.u_atlasRect, u.atlasX, u.atlasY, u.atlasWidth ?? t.width - u.atlasX, u.atlasHeight ?? t.height - u.atlasY), e.uniform4f(o.uniforms.u_policy, d.tileCount, u.wrap === "repeat" ? 1 : 0, u.opacity, 0), this.ditherFrame = (this.ditherFrame + 1) % 65536, e.uniform4f(o.uniforms.u_params, 4 * this.zoom, this.tileRotate, this.dither ? 1 : 0, this.ditherFrame), e.bindVertexArray(this.vao), e.drawArrays(e.TRIANGLES, 0, 6), e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA);
      const f = this.overlays;
      this.drawQuads([
        ...f.show.sprites ? f.sprites : [],
        ...f.extra.flatMap((g) => g.quads)
      ], r, s);
      const v = performance.now() / 1e3;
      if (this.drawFrames(wc(f, this, v), r, s, v), this.drawQuads(_c(f, this), r, s), e.bindVertexArray(null), ++this.framesSinceErrorCheck >= 120) {
        this.framesSinceErrorCheck = 0;
        for (let g = e.getError(), y = 0; g !== e.NO_ERROR && y < 8 && g !== e.CONTEXT_LOST_WEBGL; g = e.getError(), y++) this.errors.report(`WebGL error 0x${g.toString(16)} while drawing`);
      }
    }
    createResources() {
      const e = this.gl;
      e.pixelStorei(e.UNPACK_ALIGNMENT, 1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.tileProgram = Ba(e, Lv, Iv), this.quadProgram = Ba(e, Ov, Fv), this.frameProgram = Ba(e, Nv, Dv), this.vao = e.createVertexArray(), [this.quadVao, this.quadBuffer] = Eu(e, Zs / 4), [this.frameVao, this.frameBuffer] = Eu(e, Ki / 4), this.mapTexture = this.createMapTexture(), this.mopTexture = this.createMapTexture(), this.tileLayersGl = this.tileLayers.map((t, r) => {
        const s = this.tileImages[r];
        return s ? {
          layer: t,
          texture: $a(e, s),
          width: s.width,
          height: s.height,
          info: $v(t, s.width, s.height)
        } : null;
      }), this.sheets.set(Da, {
        texture: $a(e, new Uint8Array([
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
      let d = 0;
      for (const f of e) {
        const v = f.sheetUrl ?? Da, g = this.sheet(v);
        if (typeof g == "string") continue;
        const y = v !== Da;
        let k = y ? f.srcX ?? 0 : 0, M = y ? f.srcY ?? 0 : 0, m = y ? f.srcW ?? g.width : 1, A = y ? f.srcH ?? g.height : 1;
        f.flipX && ([k, m] = [
          k + m,
          -m
        ]), f.flipY && ([M, A] = [
          M + A,
          -A
        ]);
        const I = f.color ?? Bv, x = d * Zs;
        l.set([
          f.x,
          f.y,
          f.w,
          f.h,
          k,
          M,
          m,
          A
        ], x), l.set(I, x + 8), l.set(f.color2 ?? I, x + 12), l.set([
          f.dash ?? 0,
          f.axis === "y" ? 1 : 0,
          f.origin ?? 0,
          f.offset ?? 0
        ], x + 16), l.set([
          f.opacity ?? 1,
          f.rotation ?? 0,
          f.pivotX ?? f.x + f.w / 2,
          f.pivotY ?? f.y + f.h / 2
        ], x + 20);
        const C = u[u.length - 1];
        C && C.texture === g.texture ? C.count++ : u.push({
          texture: g.texture,
          first: d,
          count: 1
        }), d++;
      }
      if (d) {
        s.useProgram(o.program), s.uniform4f(o.uniforms.u_size, t, r, 0, 0), s.uniform1i(o.uniforms.u_sheet, 0), s.bindVertexArray(this.quadVao), s.bindBuffer(s.ARRAY_BUFFER, this.quadBuffer), s.bufferData(s.ARRAY_BUFFER, l.subarray(0, d * Zs), s.STREAM_DRAW), s.activeTexture(s.TEXTURE0);
        for (const f of u) s.bindTexture(s.TEXTURE_2D, f.texture), Au(s, Zs / 4, f.first), s.drawArraysInstanced(s.TRIANGLES, 0, 6, f.count);
      }
    }
    drawFrames(e, t, r, s) {
      if (!e.length) return;
      const o = this.gl, l = this.frameProgram, u = new Float32Array(e.length * Ki);
      e.forEach((d, f) => {
        const v = f * Ki;
        u.set([
          d.l,
          d.t,
          d.r,
          d.b,
          d.inner,
          d.code,
          d.outer,
          d.dash
        ], v), u.set(d.innerTL, v + 8), u.set(d.innerBR, v + 12), u.set(d.code1, v + 16), u.set(d.code2, v + 20), u.set(d.outerTL, v + 24), u.set(d.outerBR, v + 28), u.set([
          d.march ?? 0,
          0,
          0,
          0
        ], v + 32);
      }), o.useProgram(l.program), o.uniform4f(l.uniforms.u_size, t, r, s, 0), o.bindVertexArray(this.frameVao), o.bindBuffer(o.ARRAY_BUFFER, this.frameBuffer), o.bufferData(o.ARRAY_BUFFER, u, o.STREAM_DRAW), Au(o, Ki / 4, 0), o.drawArraysInstanced(o.TRIANGLES, 0, 6, e.length);
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), gc(e).then(({ width: r, height: s, data: o }) => {
        var _a;
        !this.gl || this.gl.isContextLost() || (this.sheets.set(e, {
          texture: $a(this.gl, new Uint8Array(o.buffer, o.byteOffset, o.byteLength), r, s),
          width: r,
          height: s
        }), (_a = this.onNeedsRender) == null ? void 0 : _a.call(this));
      }).catch((r) => {
        vc("WebGLTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function Tu(n, e, t) {
    const r = n.createShader(e);
    if (n.shaderSource(r, t), n.compileShader(r), !n.getShaderParameter(r, n.COMPILE_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: shader: ${n.getShaderInfoLog(r)}`);
    return r;
  }
  function Ba(n, e, t) {
    const r = n.createProgram();
    if (n.attachShader(r, Tu(n, n.VERTEX_SHADER, e)), n.attachShader(r, Tu(n, n.FRAGMENT_SHADER, t)), n.linkProgram(r), !n.getProgramParameter(r, n.LINK_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: program: ${n.getProgramInfoLog(r)}`);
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
  function Eu(n, e) {
    const t = n.createVertexArray(), r = n.createBuffer();
    n.bindVertexArray(t), n.bindBuffer(n.ARRAY_BUFFER, r);
    for (let s = 0; s < e; s++) n.enableVertexAttribArray(s), n.vertexAttribPointer(s, 4, n.FLOAT, false, e * 16, s * 16), n.vertexAttribDivisor(s, 1);
    return n.bindVertexArray(null), [
      t,
      r
    ];
  }
  function Au(n, e, t) {
    const r = e * 16;
    for (let s = 0; s < e; s++) n.vertexAttribPointer(s, 4, n.FLOAT, false, r, t * r + s * 16);
  }
  function $a(n, e, t, r) {
    const s = n.createTexture();
    return n.bindTexture(n.TEXTURE_2D, s), e instanceof Uint8Array ? n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, t, r, 0, n.RGBA, n.UNSIGNED_BYTE, e) : n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, n.RGBA, n.UNSIGNED_BYTE, e), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), s;
  }
  async function Wv(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    });
  }
  const Kd = 9, Ua = Kd * 4, zv = `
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
  class Hv {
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
        code: zv
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Ua * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Kd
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
      var _a;
      if (!o.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        t,
        r,
        s,
        0
      ]));
      const l = new Float32Array(o.length * Ua);
      o.forEach((d, f) => {
        const v = f * Ua;
        l.set([
          d.l,
          d.t,
          d.r,
          d.b,
          d.inner,
          d.code,
          d.outer,
          d.dash
        ], v), l.set(d.innerTL, v + 8), l.set(d.innerBR, v + 12), l.set(d.code1, v + 16), l.set(d.code2, v + 20), l.set(d.outerTL, v + 24), l.set(d.outerBR, v + 28), l.set([
          d.march ?? 0,
          0,
          0,
          0
        ], v + 32);
      });
      const u = l.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a = this.buffer) == null ? void 0 : _a.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, l), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function jv(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, v = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (v * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: v,
      setsPerTexture: g,
      tileCount: d
    };
  }
  class Ll extends pc {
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
      __publicField(this, "overlays", yc());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "errors", new mc("[WebGPUTileRenderer]"));
      __publicField(this, "destroyed", false);
    }
    fail(e) {
      var _a;
      this.failure !== null || this.destroyed || (this.failure = e, console.error(`[WebGPUTileRenderer] giving up: ${e}`), (_a = this.onFailure) == null ? void 0 : _a.call(this, e));
    }
    destroy() {
      var _a;
      this.destroyed = true, (_a = this.device) == null ? void 0 : _a.destroy();
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.zoom = 1;
      const v = navigator.gpu;
      if (!v) throw new Error("WebGPU is not available in this browser.");
      const g = await v.requestAdapter();
      if (!g) throw new Error("WebGPU adapter unavailable.");
      this.device = await g.requestDevice();
      const y = this.device;
      y.addEventListener("uncapturederror", (A) => {
        var _a;
        const I = A.error, x = `${((_a = I.constructor) == null ? void 0 : _a.name) ?? "GPUError"}: ${I.message || "(no message)"}`;
        this.errors.report(x), this.fail(x);
      }), y.lost.then((A) => {
        this.destroyed || (console.error(`[WebGPUTileRenderer] device lost (${A.reason}): ${A.message}`), this.fail(`device lost (${A.reason}): ${A.message}`));
      }), y.pushErrorScope("out-of-memory"), y.pushErrorScope("validation"), this.presentationFormat = v.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new kv(this.device, this.presentationFormat), this.frameGpu = new Hv(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a;
        return (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((A) => A.url ? this.loadTileLayer(A) : null));
      const k = await y.popErrorScope(), M = await y.popErrorScope(), m = k ?? M;
      if (m) throw this.destroy(), new Error(`WebGPU refused the renderer while starting: ${m.message}`);
    }
    render() {
      var _a, _b2, _c2;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      if (this.failure !== null || this.destroyed) return;
      const e = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((v) => v !== null);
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
      const l = this.overlays, u = this.canvas.width, d = this.canvas.height;
      (_a = this.overlayGpu) == null ? void 0 : _a.encode(o, u, d, [
        {
          name: "sprites",
          quads: l.show.sprites ? l.sprites : []
        },
        ...l.extra
      ], 0);
      const f = performance.now() / 1e3;
      (_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, u, d, f, wc(l, this, f)), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(o, u, d, [
        {
          name: "pointers",
          quads: _c(l, this)
        }
      ], 1), o.end(), this.device.queue.submit([
        s.finish()
      ]);
    }
    cursorUnit() {
      return Xo(this.overlays, this);
    }
    animating() {
      return bc(this.overlays);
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
      const o = Vv(r * 2, 256), l = new Uint8Array(o * s), u = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
      for (let d = 0; d < s; d += 1) l.set(u.subarray(d * r * 2, (d + 1) * r * 2), d * o);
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
      const t = await qv(e.url), r = this.device.createTexture({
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
        info: jv(e, t.width, t.height)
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
  function Vv(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function qv(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e);
  }
  const vo = [
    "webgpu",
    "webgl",
    "canvas"
  ];
  function Jd(n, e = {}) {
    const t = e.prefer ?? vo;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const s = n.getContext("webgpu");
        if (s) return {
          backend: "webgpu",
          renderer: new Ll(),
          context: s,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const s = n.getContext("webgl2", Uv);
        if (s) return {
          backend: "webgl",
          renderer: new Rl(),
          context: s,
          webglContext: s
        };
      }
      if (r === "canvas") {
        const s = n.getContext("2d");
        if (s) return {
          backend: "canvas",
          renderer: new Xd(),
          context: s,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Qd = Q(Ht([])), Zd = Q(Ht([]));
  function Yv(n) {
    L(Zd, n, true);
  }
  function Gv(n) {
    L(Qd, n, true);
  }
  function xi() {
    return [
      ...i(Zd),
      ...i(Qd)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Xv = [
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
  function Kv(n, e) {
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
  const Ko = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Jv(n, e) {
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
  function Qv(n, e = Ko) {
    if (e.rampMs <= 0) return 1;
    const t = Jv(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const Zv = {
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
  function eg(n, e, t, r = Ko) {
    const s = Qv(e, r), o = r.fullSpeedScreenPxPerSec * s, [l, u] = Zv[n];
    return {
      screenDx: l * o * t,
      screenDy: u * o * t
    };
  }
  function tg(n, e, t = Ko) {
    let r = 0, s = 0;
    for (const o of Object.keys(n)) {
      const l = n[o];
      if (l == null) continue;
      const u = eg(o, l, e, t);
      r += u.screenDx, s += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: s
    };
  }
  function ng(n, e, t, r = 1, s = 1) {
    const o = n.worldTileToScreenRect(e, t, r, s);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const rg = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function Ji(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function sg(n, e, t, r, s = rg) {
    const o = (Ji(t - n, s) - Ji(n, s)) * s.maxVelocityPxPerSec, l = (Ji(r - e, s) - Ji(e, s)) * s.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: l
    };
  }
  let Io = null, Mu = false;
  function ig() {
    const n = globalThis;
    return n.AudioContext ?? n.webkitAudioContext;
  }
  function eh() {
    const n = ig();
    if (!n) return null;
    try {
      Io ?? (Io = new n());
    } catch (r) {
      return console.warn("[SamplePlayer] could not make an AudioContext:", r), null;
    }
    const e = Io, t = e.state;
    if ((t === "suspended" || t === "interrupted") && e.resume().catch((r) => console.warn(`[SamplePlayer] could not resume audio (${t}):`, r)), !Mu) try {
      const r = e.createBufferSource();
      r.buffer = e.createBuffer(1, 1, 22050), r.connect(e.destination), r.start(0), Mu = true;
    } catch (r) {
      console.warn("[SamplePlayer] could not start the silent unlocking sound:", r);
    }
    return e;
  }
  const Pu = [
    "pointerdown",
    "pointerup",
    "mousedown",
    "mouseup",
    "click",
    "touchend",
    "keydown"
  ];
  function og(n = globalThis) {
    const e = () => {
      (Io == null ? void 0 : Io.state) !== "running" && eh();
    };
    for (const t of Pu) n.addEventListener(t, e, {
      capture: true
    });
    return () => {
      for (const t of Pu) n.removeEventListener(t, e, {
        capture: true
      });
    };
  }
  class th {
    constructor(e) {
      this.urlOf = e, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0, this.sounding = /* @__PURE__ */ new Set(), this.hushes = 0;
    }
    get context() {
      return Io;
    }
    unlock() {
      eh();
    }
    buffer(e) {
      let t = this.buffers.get(e);
      if (!t) {
        const r = this.context, s = this.urlOf(e);
        t = fetch(s).then((o) => o.ok ? o.arrayBuffer() : Promise.reject(new Error(`HTTP ${o.status}`))).then((o) => new Promise((l, u) => {
          const d = r.decodeAudioData(o, l, u);
          d && typeof d.then == "function" && d.then(l, u);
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
        const d = r.createBufferSource();
        d.buffer = u, d.playbackRate.value = t.speed ?? 1;
        const f = r.createGain();
        return f.gain.value = Math.max(0, Math.min(1, (t.volume ?? 1) * this.volume)), d.connect(f).connect(r.destination), d.start(), this.sounding.add(d), d.onended = () => this.sounding.delete(d), t.cut && (this.cutSource = d), true;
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
      var _a;
      try {
        (_a = this.cutSource) == null ? void 0 : _a.stop();
      } catch {
      }
      this.cutSource = null;
    }
  }
  const Il = "cabinet-voice", Cu = [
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
  ], Ru = [
    ...Cu.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...Cu.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], ag = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Lu = (n) => {
    const e = Ru.findIndex((r) => r.test(n.name)), t = e < 0 ? Ru.length + (ag.test(n.name) ? 1 : 0) : e;
    return (n.localService === false ? 1e3 : 0) + t;
  }, Iu = [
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
  ], Ol = "cabinet-voice-you", ds = {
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
  }, Ut = Ht({
    name: "",
    you: "",
    voices: [],
    volume: ds.volume.normal,
    rate: ds.rate.normal,
    pitch: ds.pitch.normal
  });
  let Ou = false;
  function Fu() {
    var _a;
    const n = ((_a = globalThis.speechSynthesis) == null ? void 0 : _a.getVoices()) ?? [];
    Ut.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => Lu(e) - Lu(t) || e.name.localeCompare(t.name));
  }
  function Gr() {
    if (!(Ou || typeof window > "u" || !globalThis.speechSynthesis)) {
      Ou = true, Ut.name = localStorage.getItem(Il) ?? "", Ut.you = localStorage.getItem(Ol) ?? "";
      for (const [n, e] of Object.entries(ds)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        Ut[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      Fu(), speechSynthesis.addEventListener("voiceschanged", Fu);
    }
  }
  function Nu(n, e) {
    const t = ds[n];
    Ut[n] = Math.min(t.max, Math.max(t.min, e)), Ut[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(Ut[n]));
  }
  function lg() {
    return Gr(), {
      volume: Ut.volume,
      rate: Ut.rate,
      pitch: Ut.pitch
    };
  }
  function cg(n) {
    Ut.name = n, n ? localStorage.setItem(Il, n) : localStorage.removeItem(Il);
  }
  function Fl() {
    return Gr(), Ut.voices.find((n) => n.name === Ut.name) ?? Ut.voices[0] ?? null;
  }
  function Du() {
    return Gr(), Ut.voices.find((n) => n.localService !== false) ?? null;
  }
  const ug = () => {
    var _a;
    return ((_a = Ut.voices[0]) == null ? void 0 : _a.name) ?? "";
  }, dg = () => {
    var _a;
    return ((_a = nh()) == null ? void 0 : _a.name) ?? "";
  };
  function hg(n) {
    Ut.you = n, n ? localStorage.setItem(Ol, n) : localStorage.removeItem(Ol);
  }
  function nh() {
    var _a;
    Gr();
    const n = (_a = Fl()) == null ? void 0 : _a.name, e = Ut.voices.filter((r) => r.name !== n), t = (r) => {
      const s = Iu.findIndex((o) => o.test(r.name));
      return s < 0 ? Iu.length : s;
    };
    return [
      ...e
    ].sort((r, s) => t(r) - t(s))[0] ?? Fl();
  }
  function fg() {
    return Gr(), Ut.voices.find((n) => n.name === Ut.you) ?? nh();
  }
  function Ti(n, e = Fl()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, lg()), t;
  }
  const pg = (n) => Ti(n, fg()), kc = [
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
  ], Sc = kc.flatMap((n) => n.tools), Ri = Object.fromEntries(Sc.map((n) => [
    n.id,
    n
  ])), mg = Object.fromEntries(Sc.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function xc(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function rh(n) {
    return `${n.label} ${xc(n)}`;
  }
  function vg(n, e) {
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
  const sh = {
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
  }, gg = {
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
  function yg(n, e, t, r) {
    const s = gg[n];
    if (!s) return false;
    const o = Oo(e, t, n);
    for (let l = o.y; l < o.y + o.h; l++) for (let u = o.x; u < o.x + o.w; u++) {
      const d = r(u, l);
      if (d !== null && d >= s[0] && d <= s[1]) return true;
    }
    return false;
  }
  const bg = (n) => sh[n] ?? 1;
  function Oo(n, e, t) {
    const r = sh[t];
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
  function wg(n, e, t = false) {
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
  function _g(n, e, t, r, s = false) {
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
  const ih = "micropolis-sound";
  function kg() {
    var _a;
    const n = {
      effects: true,
      volume: 0.7,
      speech: true,
      speechSource: "custom",
      disabledVolume: 0.3,
      sorry: true
    };
    try {
      const e = JSON.parse(((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(ih)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const Zt = Ht(kg()), or = new th((n) => Xn(`/sounds/${n}.mp3`)), Ei = new th((n) => Xn(`/sounds/${n}.mp3`)), Sg = {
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
  }, xg = {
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
  function Tg(n) {
    return xg[n] ?? null;
  }
  const Tc = (n) => `tools.${n}.label`;
  function Eg(n) {
    return typeof n.action == "string" && n.action in Ri ? Tc(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const kr = Ht({
    last: ""
  });
  function Ag() {
    if (!Zt.speech) {
      kr.last = "Speech is off";
      return;
    }
    if (Zt.speechSource === "synth" && !globalThis.speechSynthesis) {
      kr.last = "This browser has no speech synthesizer";
      return;
    }
    kr.last = "Trying\u2026", Lr = {
      token: "",
      at: 0,
      heard: false
    }, Ec(Tc("road"), "Road"), setTimeout(() => {
      kr.last === "Trying\u2026" && (kr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Lr = {
    token: "",
    at: 0,
    heard: false
  };
  const Mg = 2e3;
  function Ec(n, e, t = 1) {
    if (!Zt.speech || !e) return;
    Ei.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    Lr = r;
    const s = Zt.speechSource === "custom" && n ? Tg(n) : null;
    if (!s) return Nl(e, t, r);
    oh(), Ei.play(s, {
      cut: true,
      volume: Ut.volume * t
    }).then((o) => {
      Lr === r && (o ? (r.heard = true, kr.last = `Recording said "${e}"`) : Nl(e, t, r));
    });
  }
  function oh() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Nl(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const s = (o = false) => {
      if (Lr !== t) return;
      const l = o ? Ti(n, Du() ?? void 0) : Ti(n);
      l.onend = () => {
      }, l.volume *= e, l.onstart = () => {
        t.heard = true, kr.last = `Synthesizer said "${n}"${l.voice ? ` (${l.voice.name})` : ""}`;
      }, l.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (kr.last = `Synthesizer could not say "${n}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(l), !o && l.voice && l.voice.localService === false && Du() && setTimeout(() => {
        Lr !== t || t.heard || (r.cancel(), setTimeout(() => s(true), 30));
      }, 1e3);
    };
    oh() ? setTimeout(() => s(), 30) : s();
  }
  function ah() {
    var _a;
    or.enabled = Zt.effects, or.volume = Zt.volume, Ei.enabled = Zt.speech;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(ih, JSON.stringify(Zt));
    } catch {
    }
  }
  function Qr(n) {
    var _a;
    Object.assign(Zt, n), ah(), (n.speech === false || n.speechSource) && ((_a = globalThis.speechSynthesis) == null ? void 0 : _a.cancel(), Ei.stopCut());
  }
  function Pg() {
    ah(), Gr();
    const n = og();
    return le.registerSound((e, t) => {
      or.play(t.replace("-", ""));
    }), () => {
      n(), le.registerSound(null);
    };
  }
  function Cg(n) {
    const e = Sg[n];
    e && or.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Rg(n) {
    var _a;
    const e = Tc(n);
    Lr.token === e && Lr.heard && performance.now() - Lr.at < Mg || Ec(e, ((_a = Ri[n]) == null ? void 0 : _a.label) ?? n);
  }
  const Bu = 0.6, Lg = 1.8;
  function lh() {
    if (!Zt.sorry) {
      or.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Bu * (Lg / Bu) ** Math.random();
    or.play("Sorry", {
      speed: n
    });
  }
  function Fo(n) {
    if (!n) return;
    if (!Zt.speech) {
      or.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    Ec(Eg(n), n.submenu && e ? `${e}?` : e, n.disabled ? Zt.disabledVolume : 1);
  }
  function Ig() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Lr = n, Ei.stopCut(), Nl("Thank you!", 1, n);
  }
  function Og() {
    or.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function No() {
    or.play("bop", {
      volume: 0.6
    });
  }
  function Do() {
    or.play("oop", {
      volume: 0.8
    });
  }
  function Fg(n) {
    n <= 0.02 || or.play("ExplosionLow", {
      volume: Math.min(1, n),
      speed: 0.55 + 0.25 * n
    });
  }
  function Ng() {
    or.stopAll();
  }
  function Dg(n, e, t = 1) {
    const [r, s] = n, [o, l] = e, u = o - r, d = l - s;
    if (u === 0 && d === 0) return [];
    const f = [];
    if (t <= 1) {
      let g = r, y = s;
      const k = Math.sign(u), M = Math.sign(d), m = Math.abs(u), A = Math.abs(d);
      let I = 0, x = 0;
      for (; I < m || x < A; ) x >= A || I < m && (I + 0.5) / m < (x + 0.5) / A ? (g += k, I++) : (y += M, x++), f.push([
        g,
        y
      ]);
      return f;
    }
    const v = Math.ceil(Math.max(Math.abs(u), Math.abs(d)) / t);
    for (let g = 1; g <= v; g++) {
      const y = g / v, k = [
        Math.round(r + u * y),
        Math.round(s + d * y)
      ], M = f[f.length - 1];
      (!M || M[0] !== k[0] || M[1] !== k[1]) && f.push(k);
    }
    return f;
  }
  const Qi = {
    webgpu: "WebGPU",
    webgl: "WebGL 2",
    canvas: "Canvas 2D"
  }, $u = {
    webgpu: "webgpu",
    webgl: "webgl",
    canvas: "canvas2d"
  };
  class Bg {
    constructor() {
      __privateAdd(this, _e2, Q(null));
      __privateAdd(this, _t2, Q(false));
    }
    get backend() {
      return i(__privateGet(this, _e2));
    }
    set backend(e) {
      L(__privateGet(this, _e2), e, true);
    }
    get forced() {
      return i(__privateGet(this, _t2));
    }
    set forced(e) {
      L(__privateGet(this, _t2), e, true);
    }
  }
  _e2 = new WeakMap();
  _t2 = new WeakMap();
  const pi = new Bg(), Ac = "smoke-puff", $g = 1, Ug = "airplane", Wg = 3, zg = "x11-sprite-plane.png", Hg = 48, jg = 48, Vg = {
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
  ], Yg = {
    schema_version: $g,
    id: Ug,
    engineType: Wg,
    sheet: zg,
    frameWidth: Hg,
    frameHeight: jg,
    defaultMeasurements: Vg,
    frames: qg
  }, Gg = 1, Xg = "helicopter", Kg = 2, Jg = "x11-sprite-chopper.png", Qg = 32, Zg = 32, ey = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, ty = [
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
  ], ny = {
    schema_version: Gg,
    id: Xg,
    engineType: Kg,
    sheet: Jg,
    frameWidth: Qg,
    frameHeight: Zg,
    defaultMeasurements: ey,
    frames: ty
  }, ry = 1, sy = "train", iy = 1, oy = "x11-sprite-train.png", ay = 32, ly = 32, cy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, uy = [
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
  ], dy = {
    schema_version: ry,
    id: sy,
    engineType: iy,
    sheet: oy,
    frameWidth: ay,
    frameHeight: ly,
    defaultMeasurements: cy,
    frames: uy
  }, hy = 1, fy = "ship", py = 4, my = "x11-sprite-ship.png", vy = 48, gy = 48, yy = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, by = [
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
  ], wy = {
    schema_version: hy,
    id: fy,
    engineType: py,
    sheet: my,
    frameWidth: vy,
    frameHeight: gy,
    defaultMeasurements: yy,
    frames: by
  }, _y = 1, ky = "monster", Sy = 5, xy = "x11-sprite-monster.png", Ty = 48, Ey = 48, Ay = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, My = [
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
  ], Py = {
    schema_version: _y,
    id: ky,
    engineType: Sy,
    sheet: xy,
    frameWidth: Ty,
    frameHeight: Ey,
    defaultMeasurements: Ay,
    frames: My
  }, Cy = 1, Ry = "tornado", Ly = 6, Iy = "x11-sprite-tornado.png", Oy = 48, Fy = 48, Ny = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Dy = [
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
  ], By = {
    schema_version: Cy,
    id: Ry,
    engineType: Ly,
    sheet: Iy,
    frameWidth: Oy,
    frameHeight: Fy,
    defaultMeasurements: Ny,
    frames: Dy
  }, $y = 1, Uy = "explosion", Wy = 7, zy = "x11-sprite-explode.png", Hy = 48, jy = 48, Vy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, qy = [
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
  ], Yy = {
    schema_version: $y,
    id: Uy,
    engineType: Wy,
    sheet: zy,
    frameWidth: Hy,
    frameHeight: jy,
    defaultMeasurements: Vy,
    frames: qy
  }, Gy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Xy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Ky = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Jy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Qy = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Zy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", eb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", tb = {
    "x11-sprite-plane.png": Gy,
    "x11-sprite-chopper.png": Xy,
    "x11-sprite-train.png": Ky,
    "x11-sprite-ship.png": Jy,
    "x11-sprite-monster.png": Qy,
    "x11-sprite-tornado.png": Zy,
    "x11-sprite-explode.png": eb
  }, ch = [
    Yg,
    ny,
    dy,
    wy,
    Py,
    By,
    Yy
  ];
  function nb(n) {
    const e = n.sheet ? tb[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const rb = ch.map(nb), sb = Object.fromEntries(ch.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function uh(n, e) {
    return n !== "classic" ? null : rb.find((t) => t.id === e) ?? null;
  }
  function ib(n, e) {
    const t = sb[e];
    return t ? uh(n, t) : null;
  }
  function ob() {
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
  function ab(n) {
    return n.zoom * n.tileWidth;
  }
  function lb(n) {
    return n.zoom * n.tileHeight;
  }
  function cb(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function Wa(n, e) {
    const t = cb(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function Jo(n, e) {
    return e === Ac ? ob() : uh(n, e);
  }
  function ub(n, e) {
    var _a, _b2;
    const t = Jo(e.packId, e.manifestId);
    if (!t) return null;
    const r = ab(n), s = lb(n), o = e.xHot ?? ((_a = Wa(t, e.frame).hotspot) == null ? void 0 : _a.x) ?? 0, l = e.yHot ?? ((_b2 = Wa(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, d = t.frameWidth * r * u, f = t.frameHeight * s * u, [v, g] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: v - o * r * u,
      y: g - l * s * u,
      w: d,
      h: f
    }, k = Wa(t, e.frame), M = Object.entries(k).map(([m, A]) => ({
      id: m,
      x: y.x + A.x * r * u,
      y: y.y + A.y * s * u
    }));
    return {
      bounds: y,
      attachments: M
    };
  }
  function db(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function hb(n, e) {
    var _a, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const s of n) {
      const o = Jo(s.packId, s.manifestId);
      if (!o) continue;
      const l = o.frames.find((I) => I.index === s.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...l == null ? void 0 : l.measurements
      }, d = s.xHot ?? ((_a = u.hotspot) == null ? void 0 : _a.x) ?? 0, f = s.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, v = t * (s.scale ?? 1), [g, y] = e.worldPixelToDevice(s.worldX, s.worldY), k = g - d * v, M = y - f * v, m = o.frameWidth * v, A = o.frameHeight * v;
      if (s.manifestId === Ac) {
        r.push({
          x: Math.round(k + m / 4),
          y: Math.round(M + A / 4),
          w: Math.round(m / 2),
          h: Math.round(A / 2),
          color: db(s.tint, s.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !l || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(k),
        y: Math.round(M),
        w: Math.round(m),
        h: Math.round(A),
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
  const fb = (n) => n.flag === true || n.type === "boolean";
  function pb(n, e = []) {
    const t = (r) => {
      const s = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = fb(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${s}` : s;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function mb(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function vb(n, e, t = {}) {
    const r = {};
    for (const s of Object.keys(t)) if (!e.some((o) => o.name === s)) throw new Error(`${n} has no ${s}`);
    for (const s of e) {
      const o = t[s.name];
      if (o == null) {
        if (!s.optional) throw new Error(`${s.name} is missing: ${pb(n, e)}`);
        continue;
      }
      if (s.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${s.name} is true or false`);
        r[s.name] = o;
      } else if (s.type === "number" || s.type === "integer") {
        const l = typeof o == "number" ? o : mb(String(o));
        if (s.type === "integer" && !Number.isInteger(l)) throw new Error(`${s.name} is a whole number`);
        r[s.name] = l;
      } else r[s.name] = String(o);
      if (s.oneOf && !s.oneOf.includes(String(o))) throw new Error(`${s.name} is one of ${s.oneOf.join(", ")}`);
    }
    return r;
  }
  function za(n, e) {
    return `commands.${n}.${e}`;
  }
  class gb {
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
      const t = yb(e);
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
      var _a;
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
        s = vb(e, r.args, t.args ?? {});
      } catch (v) {
        return {
          handled: false,
          message: v.message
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
        const v = await this.propose(e, o);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${v.id}`,
          data: v
        };
      }
      const l = await r.run(o), u = this.normalizeResult(l), d = u.undo ?? ((_a = r.undo) == null ? void 0 : _a.call(r, o));
      d && this.undoStack.push(d);
      const f = {
        command: r,
        context: o,
        result: u
      };
      return this.emit(f), u;
    }
    async dispatchShortcut(e, t = {}) {
      const r = this.shortcuts.get(Dl(e));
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
      var _a;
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
      if (s.source === "llm" && ((_a = r.policy) == null ? void 0 : _a.allowLLM) === false) throw new Error(`Command does not allow LLM proposals: ${e}`);
      const o = await this.preview(e, s), l = {
        id: bb(e),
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
      for (const r of t) this.shortcuts.set(Dl(r), e.id);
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
      var _a, _b2;
      if (t.approvedProposalId) return false;
      const r = (_a = e.policy) == null ? void 0 : _a.requiresApproval;
      return typeof r == "boolean" ? r : typeof r == "function" ? r(t) : ((_b2 = e.policy) == null ? void 0 : _b2.risk) !== "safe";
    }
  }
  function Dl(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Wu(e) - Wu(t) || e.localeCompare(t)).join("+");
  }
  function yb(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? za(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? za(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? za(n.id, "group") : void 0)
    };
  }
  function Uu(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Dl(e.join("+"));
  }
  function Wu(n) {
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
  function bb(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function wb(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const _b = /* @__PURE__ */ new Map();
  function Qo(n) {
    return _b.set(n.name, n), n;
  }
  Qo({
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
  Qo({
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
  Qo({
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
  const dh = "command";
  Qo({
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
  function kb(n, e) {
    return n.subscribe(({ command: t, context: r, result: s }) => {
      r.source === "replay" || (s == null ? void 0 : s.handled) === false || e(dh, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Sb {
    constructor(e = () => 0, t = 1, r = 1e4) {
      __publicField(this, "now");
      __publicField(this, "timebase");
      __publicField(this, "limit");
      __publicField(this, "events", []);
      __publicField(this, "stop", null);
      this.now = e, this.timebase = t, this.limit = r;
    }
    attach(e) {
      var _a;
      return (_a = this.stop) == null ? void 0 : _a.call(this), this.stop = kb(e, (t, r, ...s) => {
        this.events.push([
          this.now(),
          t,
          r,
          ...s
        ]), this.events.length > this.limit && this.events.shift();
      }), this;
    }
    detach() {
      var _a;
      (_a = this.stop) == null ? void 0 : _a.call(this), this.stop = null;
    }
    clear() {
      this.events = [];
    }
    stream(e = "commands") {
      const t = wb(e, this.timebase, {
        [dh]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const en = new gb();
  let hh = () => 0;
  function xb(n) {
    hh = n;
  }
  const Tb = new Sb(() => hh(), 1).attach(en), Ai = [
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
  ], fh = Object.fromEntries(Ai.map((n) => [
    n.id,
    n
  ])), ph = 1023, Eb = 816, Ab = 0, Mb = 2, Pb = 20, Cb = 48, zu = 4096, Hu = 8192, Rb = 42;
  function Lb(n, e, t) {
    const r = Math.floor(e.length / t), s = (g) => g === Ab || (g & (zu | Hu)) === (zu | Hu), o = (g, y) => {
      if (g < 0 || y < 0 || g >= r || y >= t) return false;
      const k = e[g * t + y] & ph;
      return k >= Mb && k <= Pb;
    }, l = [], u = [];
    for (let g = 0; g < r; g++) for (let y = 0; y < t; y++) s(e[g * t + y]) && (u.push([
      g,
      y
    ]), (o(g - 1, y) || o(g + 1, y) || o(g, y - 1) || o(g, y + 1)) && l.push([
      g,
      y
    ]));
    const d = l.length ? l : u;
    if (!d.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, v] = d[Math.floor(Math.random() * d.length)];
    return n.setTile(f, v, Cb), n.floodCount = 30, n.sendMessage(Rb, f, v, true, true), {
      ok: true
    };
  }
  const Ib = 5, Ob = 6, ju = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, Vu = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function qu(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const s = Vu(n);
    for (let o = 0; o < e; o++) if (t(), Vu(n) !== s) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Zi = {
    ok: true
  }, Bl = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => ju(n, Ib) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), Zi)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => qu(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = qu(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : Lb(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & ph) === Eb) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), Zi)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => ju(n, Ob) ? {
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
  ], Bo = [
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
  function $r(n, e = false) {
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
    const d = n.atlasTileWidth * 4 * n.zoom / l;
    n.viewport.setScreenSize(s, o), n.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: d / u
    });
  }
  function xs(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function Fb(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  const $o = 3, Nb = 9, mh = 2e3, vh = (n) => n >= mh ? Math.min(10, n / 600) : Math.max(0.4, Math.min(1.5, n / 600)), gh = 10, Db = 4, Bb = 2;
  let yh = gh;
  function $b(n) {
    yh = Math.max(3, Math.min(30, n));
  }
  const bh = (n) => n >= mh ? yh : $o, Yu = (n) => {
    const e = Math.max(0, Math.min(1, n));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function ai(n, e = $o) {
    if (n < 0 || n >= e) return 0;
    if (e <= $o) return Math.sin(Math.PI * n / e);
    const t = Math.min(Db, e * 0.4), r = Math.min(Bb, e * 0.25);
    return Math.min(Yu(n / t) ** 2, Yu((e - n) / r));
  }
  function wh(n, e, t = 0, r = $o) {
    if (n < 0 || n >= r) return null;
    const s = Nb * e * ai(n, r), o = 1 + 0.25 * Math.sin(t * 2.399), l = t * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * o * n + l) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * l), d = 0.6 * Math.sin(2 * Math.PI * 11 * o * n + 0.7 + 3 * l) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + l);
    return [
      s * u,
      s * d
    ];
  }
  function Mc(n, e, t = performance.now(), r = 0) {
    const s = vh(e), o = bh(e);
    let l = 0;
    const u = () => {
      const d = wh((performance.now() - t) / 1e3, s, r, o);
      if (!d) {
        n.style.transform = "", l = 0;
        return;
      }
      n.style.transform = `translate(${d[0].toFixed(2)}px, ${d[1].toFixed(2)}px)`, l = requestAnimationFrame(u);
    };
    return l = requestAnimationFrame(u), () => {
      cancelAnimationFrame(l), n.style.transform = "";
    };
  }
  function Ub(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((s, o) => Mc(s, e, t, o + 1));
    return () => r.forEach((s) => s());
  }
  const _h = [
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
  ], As = 128, mi = 960, kh = 10, At = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: gh,
    quaking: false
  }, $l = /* @__PURE__ */ new Set();
  function Wb(n) {
    return $l.add(n), n({
      ...At
    }), () => void $l.delete(n);
  }
  const Un = () => $l.forEach((n) => n({
    ...At
  }));
  function zb(n, e) {
    var _a;
    const t = n == null ? void 0 : n.micropolis;
    t && (At.melting = t.heatSteps > 0, At.rule = t.heatRule === 1 ? "eco" : "melt", At.flow = t.heatFlow, At.edges = ((_a = Li.find((r) => r.wrap === t.heatWrap)) == null ? void 0 : _a.id) ?? "wrap", t.heatSteps > 0 && (At.steps = t.heatSteps), Un());
  }
  const Zo = (n, e, t) => Math.max(e, Math.min(t, Math.round(n)));
  function Hb(n, e) {
    At.flow = Zo(e, -As, As), n.micropolis.heatFlow = At.flow, Un();
  }
  function jb(n, e) {
    At.edges = e, n.micropolis.heatWrap = Li.find((t) => t.id === e).wrap, Un();
  }
  function Vb(n, e) {
    At.steps = Zo(e, 1, kh), At.melting && (n.micropolis.heatSteps = At.steps), Un();
  }
  function qb(n, e, t) {
    At.offset = (Math.round(t) % mi + mi) % mi, At.melting && e && Sh(n, e, At.offset), Un();
  }
  function Sh(n, e, t) {
    e.tileRotate && n.rotateMapTiles(e.tileRotate), e.tileRotate = t, vi = t ? e : null, t && n.rotateMapTiles(-t), n.render();
  }
  let vi = null;
  function Yb(n) {
    vi && (vi.tileRotate = 0), vi = null;
    const e = n == null ? void 0 : n.micropolis;
    e && (e.heatSteps = 0), At.melting && (At.melting = false, Un());
  }
  function Gb(n, e, t) {
    const r = n.micropolis;
    At.rule = e, !At.melting && t && Sh(n, t, At.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = At.flow, r.heatWrap = Li.find((s) => s.id === At.edges).wrap, r.heatSteps = At.steps, At.melting = true, n.render(), Un();
  }
  function Xb(n, e) {
    const t = n.micropolis;
    (e == null ? void 0 : e.tileRotate) && (n.rotateMapTiles(e.tileRotate), e.tileRotate = 0), vi = null, t.heatSteps = 0, At.melting = false, n.render(), Un();
  }
  const Kb = [
    1e4,
    1e5,
    1e6
  ], Jb = 2e9;
  function xh(n, e) {
    const t = n.micropolis, r = Math.max(0, Math.min(Jb, Number(t.totalFunds) + Math.round(e)));
    return t.setFunds(r), n.render(), r;
  }
  const Qb = 1e4;
  function Zb(n, e = Math.random) {
    const t = xh(n, Qb), r = e() < 0.25;
    return r && n.micropolis.makeEarthquake(), {
      funds: t,
      quake: r
    };
  }
  const gi = /* @__PURE__ */ new Set(), Ul = /* @__PURE__ */ new Set();
  function e0(n) {
    return Ul.add(n), () => void Ul.delete(n);
  }
  function t0(n) {
    return gi.add(n), () => void gi.delete(n);
  }
  function n0(n) {
    At.quakeEnergy = Zo(n, 1, 10), Un();
  }
  function r0(n) {
    At.quakeSeconds = Zo(n, 3, 30), Un();
  }
  let ts = null;
  function s0() {
    ts == null ? void 0 : ts();
  }
  const i0 = (n) => 2e3 + 400 * n, Gu = 1023, Xu = 20, o0 = 44, a0 = 56, l0 = 2048, c0 = 4096;
  function u0(n, e = Math.random, t = setInterval, r = clearInterval, s = () => Date.now()) {
    const o = n.micropolis, l = n.mapData, u = At.quakeSeconds, d = 0.3 + 0.7 * (At.quakeEnergy - 1) / 9;
    if ($b(u), At.quaking = true, Un(), o.makeEarthquake(), gi.forEach((x) => x(i0(At.quakeEnergy))), !l) {
      const x = setTimeout(() => {
        ts = null, At.quaking = false, Un();
      }, u * 1e3);
      return ts = () => {
        clearTimeout(x), ts = null, At.quaking = false, gi.forEach((C) => C(0)), Un();
      }, 0;
    }
    const f = [];
    for (let x = 0; x < l.length; x++) (l[x] & Gu) > Xu && f.push(x);
    for (let x = f.length - 1; x > 0; x--) {
      const C = Math.floor(e() * (x + 1));
      [f[x], f[C]] = [
        f[C],
        f[x]
      ];
    }
    const v = 0.05, g = Array.from({
      length: Math.ceil(u / v)
    }, (x, C) => ai(C * v, u)).reduce((x, C) => x + C, 0), y = (x) => {
      let C = 0;
      for (let E = 0; E * v < Math.min(x, u); E++) C += ai(E * v, u);
      return d * (x >= u ? 1 : C / g);
    }, k = s();
    let M = 0, m = -1, A;
    return ts = () => {
      r(A), ts = null, At.quaking = false, gi.forEach((x) => x(0)), Un();
    }, A = t(() => {
      const x = (s() - k) / 1e3;
      if (x - m >= 0.8 && x < u) {
        m = x;
        const E = ai(x, u);
        Ul.forEach((R) => R(E));
      }
      const C = Math.floor(f.length * y(x));
      for (; M < C; M++) {
        const E = f[M];
        if ((l[E] & Gu) <= Xu) continue;
        const R = e() < 0.15 + 0.3 * ai(x, u);
        l[E] = R ? a0 + Math.floor(e() * 8) | l0 : o0 + Math.floor(e() * 4) | c0;
      }
      n.syncMapViews(), n.render(), x >= u && (r(A), ts = null, At.quaking = false, Un());
    }, 100), Math.floor(f.length * d);
  }
  let Ha = false;
  function d0() {
    if (!Ha) {
      if (en.get("sim.toggle-pause")) {
        Ha = true;
        return;
      }
      en.registerAll(h0()), Ha = true;
    }
  }
  function h0() {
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
            oneOf: Sc.filter((n) => !n.disabled).map((n) => n.id)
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
        enabled: wn,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, s = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, l = t.WORLD_H, u = yg(r.tool, r.x, r.y, (g, y) => g < 0 || y < 0 || g >= o || y >= l ? null : e.getTile(g, y) & 1023), d = e.doTool(vg(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = _g(t, d, r.tool, s, u);
          return {
            handled: d.value === t.ToolResult.TOOLRESULT_OK.value,
            ...f ? {
              message: f
            } : {},
            data: {
              result: d.value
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
        enabled: ja,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...pr.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round(zd(n))} steps a second`,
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
        enabled: ja,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Bl.map((n) => ({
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
        enabled: wn,
        run: ({ simulator: e }) => {
          var _a;
          if (!(e == null ? void 0 : e.micropolis)) return;
          e.syncMapViews();
          const t = n.make(e.micropolis, e.mapData, ((_a = e.micropolisengine) == null ? void 0 : _a.WORLD_H) ?? 100);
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
        enabled: wn,
        run: (n) => {
          var _a;
          const e = (_a = n.simulator) == null ? void 0 : _a.micropolis, t = n.args, r = fh[t.option];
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
            oneOf: Bo.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: wn,
        run: (n) => {
          var _a;
          const e = (_a = n.simulator) == null ? void 0 : _a.micropolis, t = n.args, r = Bo.find((s) => s.label.toLowerCase() === t.level);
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
        enabled: wn,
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
        enabled: br,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % fr.length);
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
        enabled: br,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + fr.length - 1) % fr.length);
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
            oneOf: fr.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: ja,
        run: (n) => {
          const e = fr.findIndex((t) => t.id === n.args.set);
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
        enabled: br,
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
        enabled: br,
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
            oneOf: _h.map((n) => n.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: wn,
        run: (n) => Gb(n.simulator, n.args.rule, n.tileRenderer)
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
        enabled: wn,
        run: (n) => Xb(n.simulator, n.tileRenderer)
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
        enabled: wn,
        run: (n) => qb(n.simulator, n.tileRenderer, n.args.offset)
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
        enabled: wn,
        run: (n) => ({
          handled: true,
          message: `Funds: $${xh(n.simulator, n.args.amount).toLocaleString()}`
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
        enabled: wn,
        run: (n) => {
          const e = Zb(n.simulator);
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
        enabled: wn,
        run: ({ simulator: n }) => {
          var _a;
          const e = n.micropolis, t = ((_a = n.micropolisengine) == null ? void 0 : _a.WORLD_H) ?? 100, r = Bl.map((s) => [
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
        enabled: wn,
        run: (n) => ({
          handled: true,
          message: `${u0(n.simulator).toLocaleString()} tiles going`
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
        enabled: wn,
        run: () => (s0(), {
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
        enabled: wn,
        run: (n) => n0(n.args.energy)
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
        enabled: wn,
        run: (n) => r0(n.args.seconds)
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
        enabled: wn,
        run: (n) => Hb(n.simulator, n.args.flow)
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
        enabled: wn,
        run: (n) => jb(n.simulator, n.args.edges)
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
        enabled: wn,
        run: (n) => Vb(n.simulator, n.args.steps)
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
        enabled: br,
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
        enabled: br,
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
        enabled: br,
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
        enabled: br,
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
        enabled: br,
        run: (n) => Ju(n, Ku(n, 1.025))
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
        enabled: br,
        run: (n) => Ju(n, Ku(n, 0.975))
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
        enabled: wn,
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
        enabled: wn,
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
  function ja(n) {
    return !!n.simulator;
  }
  function wn(n) {
    var _a;
    return !!((_a = n.simulator) == null ? void 0 : _a.micropolis);
  }
  function br(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function eo(n, e, t) {
    var _a;
    const { simulator: r, tileRenderer: s } = n;
    if (!r || !s) return;
    $r(s, false);
    const o = xs(s);
    if (o <= 0) return;
    const l = 48 * Number(((_a = n.args) == null ? void 0 : _a.scale) ?? 1);
    s.panBy(e * l / o, t * l / o), r.render();
  }
  function Ku(n, e) {
    var _a;
    const t = Number((_a = n.args) == null ? void 0 : _a.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Ju(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let to = Q("road"), _s = Q(null), Va = Q(null), qa = Q(0), ei = Q(0);
  const zt = {
    get activeToolId() {
      return i(to);
    },
    get toolRevision() {
      return i(qa);
    },
    setActiveTool(n) {
      var _a;
      ((_a = Ri[n]) == null ? void 0 : _a.disabled) || i(to) !== n && (i(to) === "query" && le.clearZoneStatus(), L(to, n, true), L(Va, null), L(qa, i(qa) + 1), Rg(n));
    },
    get hoverTile() {
      return i(_s);
    },
    get hoverRevision() {
      return i(ei);
    },
    setHoverTile(n) {
      var _a, _b2;
      if (n === null) {
        i(_s) !== null && (L(_s, null), L(ei, i(ei) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a = i(_s)) == null ? void 0 : _a[0]) === e && ((_b2 = i(_s)) == null ? void 0 : _b2[1]) === t || (L(_s, [
        e,
        t
      ], true), L(ei, i(ei) + 1));
    },
    get lastToolFeedback() {
      return i(Va);
    },
    setLastToolFeedback(n) {
      L(Va, n, true);
    }
  }, Th = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var f0 = X('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>'), p0 = X('<div class="renderer-problem svelte-1ogsnyu" role="alert"> </div>'), m0 = X("<!> <!>", 1);
  function v0(n, e) {
    bt(e, true);
    const t = {
      ...Ko
    }, r = [
      {
        url: Th,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], s = 16, o = 16;
    let l = Q(null);
    const u = new mc("TileView.svelte:");
    let d = null, f = Q(null);
    function v(N) {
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
    function g(N) {
      return N.addEventListener("wheel", Dn, {
        passive: false
      }), {
        destroy: () => N.removeEventListener("wheel", Dn)
      };
    }
    let y = Q(0), k = null, M = null, m = null, A = false, I = false, x = Q(false), C = Q(null), E = null, R = false, F = false, $ = Q(false);
    function D(N) {
      return N instanceof Ll || N instanceof Rl || N instanceof Xd ? N : null;
    }
    let W = true, me = 0, be = null, Z = false, se = null;
    function K(N, V) {
      if (!Z || !se) return [
        N,
        V
      ];
      const ye = N - se[0], Me = V - se[1];
      return Math.abs(ye) >= Math.abs(Me) ? [
        N,
        se[1]
      ] : [
        se[0],
        V
      ];
    }
    function te(N) {
      if (!Z || !Se) return N;
      const V = N[0] - Se[0], ye = N[1] - Se[1];
      return Math.abs(V) >= Math.abs(ye) ? [
        N[0],
        Se[1]
      ] : [
        Se[0],
        N[1]
      ];
    }
    let de = Q(false), G = [
      0,
      0
    ], pe = [
      0,
      0
    ], Se = [
      0,
      0
    ], Le = false, _e3 = false, q = false, fe = false, xe = false, Pe = false, he = 0.05, Ue = null, Ye = 1e3 / 60, qe = [], ae = null, U = 0;
    const ce = {};
    let Y = null, Fe = null, Be = "";
    function ht(N) {
      if (!i(l)) return [
        0,
        0
      ];
      const V = i(l).getBoundingClientRect();
      return [
        N.clientX - V.left,
        N.clientY - V.top
      ];
    }
    function ie(N) {
      !m || !i(x) || !E || ($r(m, false), G = ht(N), Z = N.ctrlKey, N.shiftKey !== i(de) && L(de, N.shiftKey, true), Fb(m, E, te(G)), _t3(), Je(), We());
    }
    let we = 0, ee = 0;
    function Ge() {
      if (!i(l)) return {
        vx: 0,
        vy: 0
      };
      const N = i(l).getBoundingClientRect();
      return sg(G[0], G[1], N.width, N.height);
    }
    function We() {
      if (we || !(R || i(x)) || !m) return;
      const N = Ge();
      !N.vx && !N.vy || (ee = performance.now(), we = requestAnimationFrame(ze));
    }
    function ze(N) {
      if (we = 0, !(R || i(x)) || !m) return;
      const V = Ge();
      if (Z && i(x) && Se && (Math.abs(G[0] - Se[0]) >= Math.abs(G[1] - Se[1]) ? V.vy = 0 : V.vx = 0), !V.vx && !V.vy) return;
      const ye = Math.min(0.05, Math.max(0, (N - ee) / 1e3));
      ee = N, $r(m, false);
      const Me = xs(m);
      if (Me > 0) {
        const dt = i(x) ? -1 : 1;
        m.panBy(dt * V.vx * ye / Me, dt * V.vy * ye / Me), i(x) ? E = m.viewport.screenToWorldTile(G) : (pe = nt(), zt.setHoverTile(pe), xn(pe[0], pe[1])), _t3(), Je();
      }
      we = requestAnimationFrame(ze);
    }
    function lt(N) {
      i(x) && (N && i(C) !== null && N.button !== i(C) || (L(x, false), L(C, null), E = null, window.removeEventListener("mousemove", ie), window.removeEventListener("mouseup", lt), Je()));
    }
    function ct() {
      window.addEventListener("mousemove", ie), window.addEventListener("mouseup", lt);
    }
    function ne() {
      return {
        source: "keyboard",
        simulator: Y,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Ce() {
      return Le || _e3 || q || fe;
    }
    function Ve(N) {
      const V = {};
      return Le && ce.left != null && (V.left = N - ce.left), _e3 && ce.right != null && (V.right = N - ce.right), q && ce.up != null && (V.up = N - ce.up), fe && ce.down != null && (V.down = N - ce.down), V;
    }
    function Ke(N, V = performance.now()) {
      if (!m || !Y || N <= 0) return false;
      const ye = Ve(V);
      if (Object.keys(ye).length === 0) return false;
      $r(m, false);
      const Me = xs(m);
      if (Me <= 0) return false;
      const { screenDx: dt, screenDy: ot } = tg(ye, N, t);
      return dt === 0 && ot === 0 ? false : (m.panBy(dt / Me, ot / Me), _t3(), Je(), true);
    }
    function Ne(N) {
      if (!Ce() || !m || !Y) {
        ae = null, U = 0;
        return;
      }
      ae = requestAnimationFrame(Ne);
      const V = U;
      U = N, !(V <= 0) && Ke(Math.min((N - V) / 1e3, 0.05), N);
    }
    function De() {
      typeof window > "u" || ae === null && (U = 0, ae = requestAnimationFrame(Ne));
    }
    function Te() {
      ae !== null && typeof window < "u" && (cancelAnimationFrame(ae), ae = null), U = 0;
    }
    function Ae(N) {
      tt();
      const V = performance.now();
      ce[N] = V, Ke(1 / 60, V), De();
    }
    function Ze(N) {
      delete ce[N], Ce() || Te();
    }
    function kt(N) {
      qe.indexOf(N) < 0 && qe.push(N), Ue === null && (Ue = setInterval(Ot, Ye));
    }
    function et(N) {
      N === null ? qe = [] : qe.indexOf(N) >= 0 && qe.splice(qe.indexOf(N), 1), qe.length === 0 && Ue !== null && (clearInterval(Ue), Ue = null);
    }
    function Ot() {
      if (!m || !Y) return;
      const N = ne();
      xe && en.dispatch("view.zoom-in", N), Pe && en.dispatch("view.zoom-out", N);
    }
    function _t3() {
      const N = m == null ? void 0 : m.viewport;
      if (!N) return;
      const V = `${N.panX},${N.panY},${N.zoom},${N.screenWidth},${N.screenHeight},${N.screenZoomFactor}`;
      if (V === Be) return;
      Be = V;
      const ye = m ? xs(m) : 0;
      ye > 0 && le.setMapView(N.panX, N.panY, N.screenWidth / ye, N.screenHeight / ye), le.bumpMapCameraRevision();
    }
    d0(), yt(() => {
      le.mapRevision, I && m && Je();
    });
    async function Pt(N) {
      var _a, _b2;
      const V = Y == null ? void 0 : Y.micropolisengine;
      if (!V || !Y) return null;
      let ye = [
        ...N
      ];
      for (; ye.length && i(l); ) {
        const Me = Jd(i(l), {
          prefer: ye
        });
        if (Me == null) {
          console.warn(`TileView.svelte: this browser offers none of ${ye.join(", ")}`);
          break;
        }
        try {
          return await Me.renderer.initialize(i(l), Me.context, Y.mapData, Y.mopData, V.WORLD_W, V.WORLD_H, s, o, r), {
            renderer: Me.renderer,
            backend: Me.backend,
            webglContext: Me.webglContext
          };
        } catch (dt) {
          const ot = ye.slice(ye.indexOf(Me.backend) + 1);
          console.warn(`TileView.svelte: the ${Me.backend} renderer did not start${ot.length ? `, trying ${ot[0]}` : ""}:`, dt), (_b2 = (_a = Me.renderer).destroy) == null ? void 0 : _b2.call(_a), ye = ot, L(y, i(y) + 1), await Si();
        }
      }
      return null;
    }
    function Xe(N, V, ye) {
      m = N, M = V, k = ye, console.log(`TileView.svelte: using ${V} tile renderer`), pi.backend = V, pi.forced = d !== null, N.zoomMin = 1 / 64;
      const Me = D(N);
      Me && (Me.onNeedsRender = () => Je()), (N instanceof Ll || N instanceof Rl) && (N.onFailure = (dt) => void Vt(N, V, dt), N.failure !== null && Vt(N, V, N.failure)), Y && en.setDefaultContext({
        simulator: Y,
        tileRenderer: N
      });
    }
    let jt = false;
    async function Vt(N, V, ye) {
      var _a;
      if (!(jt || N !== m)) {
        jt = true;
        try {
          const Me = it(), dt = N.tileLayer;
          I = false, m = null, (_a = N.destroy) == null ? void 0 : _a.call(N);
          const ot = d ? [] : vo.slice(vo.indexOf(V) + 1);
          if (console.warn(`TileView.svelte: the ${V} renderer failed (${ye})${ot.length ? `; moving to ${ot[0]}` : ""}`), !ot.length) {
            L(f, `The ${V} renderer stopped working: ${ye}`);
            return;
          }
          L(y, i(y) + 1), await Si();
          const Yt = await Pt(ot);
          if (!Yt) {
            L(f, `The ${V} renderer stopped working, and no other would start. (${ye})`), console.error(`TileView.svelte: no renderer would start after ${V} failed`);
            return;
          }
          Xe(Yt.renderer, Yt.backend, Yt.webglContext), Yt.renderer.tileLayer = dt, Me && (Yt.renderer.zoomTo(Me.zoom), Yt.renderer.panTo(Me.panX, Me.panY)), I = true, qt(), Je(), pt();
        } finally {
          jt = false;
        }
      }
    }
    async function mt(N) {
      var _a;
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", N), Y = N;
      const V = N;
      if (xb(() => V.ticks), !Y || !i(l)) return;
      if (A && m) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), qt();
        return;
      }
      if (i(l) == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const ye = v(new URLSearchParams(location.search).get("renderer"));
      d = ye;
      const Me = ye ? [
        ye
      ] : vo, dt = new URLSearchParams(location.search), ot = (un, Cn) => {
        if (!dt.has(un)) return Cn;
        const er = dt.get(un);
        return er !== "0" && er !== "off" && er !== "false";
      }, Yt = ot("pointer", true), Ct = ot("ghost", false);
      W = ot("ants", true);
      const Gt = Y.micropolisengine;
      if (!Gt) return;
      const Xt = await Pt(Me);
      if (!Xt || !i(l)) {
        const un = ye ? `?renderer=${ye} was asked for, and this browser can't run it.` : "This browser offers none of WebGPU, WebGL 2 or a 2D canvas.";
        console.error(`TileView.svelte: no map renderer: ${un}`), L(f, un, true);
        return;
      }
      if (Xe(Xt.renderer, Xt.backend, Xt.webglContext), L($, Yt && D(Xt.renderer) !== null, true), Ct) {
        const un = Math.floor(Gt.WORLD_W / 2), Cn = Math.floor(Gt.WORLD_H / 2);
        nn = [
          {
            tileX: un + 3,
            tileY: Cn - 1,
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
      if (I = true, Xt.renderer.panTo(Gt.WORLD_W * 0.5, Gt.WORLD_H * 0.5), Xt.renderer.zoomTo(1), Xt.renderer.tileLayer = 0, Y.setTileSet(ov()), le.registerEarthquake((un) => cn(un)), le.registerMapCamera({
        get: it,
        set: Rt
      }), le.registerMapPan((un, Cn, er) => {
        er ? ut(un, Cn) : (tt(), m == null ? void 0 : m.panTo(un, Cn), Je());
      }), A = true, qt(), pt(), typeof document < "u") {
        const un = () => {
          const Cn = document.hidden;
          Y && Y.setPaused(Cn), Cn || requestAnimationFrame(() => {
            qt(), Je();
          });
        };
        document.addEventListener("visibilitychange", un);
      }
      const Ln = (_a = i(l)) == null ? void 0 : _a.parentElement;
      Ln && typeof ResizeObserver < "u" ? (Fe = new ResizeObserver((un) => {
        requestAnimationFrame(qt);
      }), Fe.observe(Ln), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(qt)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Tn), requestAnimationFrame(qt));
    }
    function Je() {
      if (!I || !m || !Y || !Y.syncMapViews()) return;
      m.mapData = Y.mapData, m.mopData = Y.mopData;
      const N = D(m);
      N && vt(N);
      try {
        const V = tn();
        V && (m.panX += V[0], m.panY += V[1]), m.render(), V && (m.panX -= V[0], m.panY -= V[1]), _t3(), N && N.animating() && !me && (me = requestAnimationFrame(() => {
          me = 0, Je();
        }));
      } catch (V) {
        u.report(`render failed: ${V instanceof Error ? V.message : String(V)}`);
      }
    }
    let Tt = 0, Ft = 0, an = 0, _n2 = 0;
    function cn(N = 600) {
      if (N <= 0) {
        Tt = 0;
        return;
      }
      Tt = performance.now(), Ft = vh(N), an = bh(N), _n2 || (_n2 = requestAnimationFrame(Et));
    }
    function Et() {
      _n2 = 0, m && zt.hoverTile !== null && !i(x) && (pe = nt(), zt.setHoverTile(pe), R && xn(pe[0], pe[1])), Je(), performance.now() - Tt < an * 1e3 && (_n2 = requestAnimationFrame(Et));
    }
    let Ee = 0;
    function tt() {
      Ee && cancelAnimationFrame(Ee), Ee = 0;
    }
    function ut(N, V) {
      if (!m) return;
      tt();
      const ye = m.panX, Me = m.panY, dt = xs(m) || 1, ot = Math.hypot(N - ye, V - Me) * dt / Math.max(1, Math.min(m.viewport.screenWidth, m.viewport.screenHeight)), Yt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(ot))), Ct = performance.now(), Gt = () => {
        if (!m) return;
        const Xt = Math.min(1, (performance.now() - Ct) / Yt), Ln = Xt < 0.5 ? 4 * Xt * Xt * Xt : 1 - (-2 * Xt + 2) ** 3 / 2;
        m.panTo(ye + (N - ye) * Ln, Me + (V - Me) * Ln), Je(), Ee = Xt < 1 ? requestAnimationFrame(Gt) : 0;
      };
      Ee = requestAnimationFrame(Gt);
    }
    function nt() {
      const N = m.viewport.screenToWorldTile(G), V = tn();
      return V ? [
        N[0] + V[0],
        N[1] + V[1]
      ] : N;
    }
    function tn() {
      if (!Tt || !m) return null;
      const N = (performance.now() - Tt) / 1e3;
      if (N >= an) return Tt = 0, null;
      const V = xs(m), ye = wh(N, Ft, 0, an);
      return V <= 0 || !ye ? null : [
        ye[0] / V,
        ye[1] / V
      ];
    }
    let nn = [], Pn = [];
    function Nn(N, V = []) {
      nn = N, Pn = V, Je();
    }
    function H() {
      return i($);
    }
    let ge = false;
    function $e(N) {
      ge = N, Je();
    }
    function st() {
      return D(m) !== null;
    }
    function vt(N) {
      var _a;
      const V = N.overlays;
      V.sprites = hb(xi(), {
        worldPixelToDevice: (Ct, Gt) => N.worldPixelToDevice(Ct, Gt),
        devicePixelsPerTile: () => N.devicePixelsPerTile(),
        tileWidth: s
      });
      const ye = nn.map((Ct) => ({
        march: 8,
        ...Ct
      })), Me = zt.hoverTile, dt = zt.activeToolId;
      if (Me && !i(x) && !i(de)) {
        const Ct = Oo(Me[0], Me[1], dt), Xt = (((_a = Ri[dt]) == null ? void 0 : _a.cost) ?? 0) > le.totalFunds ? jm : {};
        V.tileCursors = [
          ...ye,
          {
            tileX: Ct.x,
            tileY: Ct.y,
            tilesW: Ct.w,
            tilesH: Ct.h,
            tool: dt,
            pressed: F,
            ...F ? {
              throb: 1
            } : {},
            ...W ? {
              march: 8
            } : {},
            ...Xt
          }
        ];
      } else V.tileCursors = ye;
      const ot = N.backingStoreScale(), Yt = Pn.map((Ct) => ({
        ...Ct,
        x: Ct.x * ot,
        y: Ct.y * ot
      }));
      V.pointers = i($) && Me && !ge ? [
        ...Yt,
        {
          x: G[0] * ot,
          y: G[1] * ot,
          shape: i(x) ? "hand" : i(de) ? "open-hand" : "arrow"
        }
      ] : Yt;
    }
    yt(() => {
      xi(), mr(() => {
        D(m) && Je();
      });
    });
    function it() {
      return m ? {
        panX: m.panX,
        panY: m.panY,
        zoom: m.zoom
      } : null;
    }
    function Rt(N) {
      m && (m.zoomTo(N.zoom), m.panTo(N.panX, N.panY), Je());
    }
    function Nt() {
      return m && $r(m, false), (m == null ? void 0 : m.viewport) ?? null;
    }
    function qt() {
      if (!i(l) || !m) return;
      const N = i(l).getBoundingClientRect(), V = N.width, ye = N.height, Me = window.devicePixelRatio || 1, dt = Math.round(V * Me), ot = Math.round(ye * Me);
      if (i(l).width !== dt || i(l).height !== ot || dt < 100 || ot < 100) {
        const Yt = Math.max(dt, 100), Ct = Math.max(ot, 100);
        if (i(l).width = Yt, i(l).height = Ct, console.log(`TileView.svelte: Resized canvas drawing buffer to ${i(l).width}x${i(l).height}`), k && k.viewport(0, 0, i(l).width, i(l).height), M === "canvas") {
          const Xt = i(l).getContext("2d");
          Xt && (m.context = Xt);
        }
        const Gt = V > 0 ? i(l).width / V : Me;
        m.setScreenSize(V, ye, Gt, true), Je();
      } else {
        const Yt = V > 0 ? i(l).width / V : Me;
        m.setScreenSize(V, ye, Yt, true), Je();
      }
    }
    function Dt(N) {
      G = ht(N), Z = N.ctrlKey, N.shiftKey !== i(de) && L(de, N.shiftKey, true), m != null && ($r(m, false), pe = nt(), zt.setHoverTile(pe));
    }
    function xn(N, V) {
      if (!(Y == null ? void 0 : Y.micropolis)) return;
      be || (se = [
        Math.floor(N),
        Math.floor(V)
      ]);
      const [ye, Me] = K(Math.floor(N), Math.floor(V));
      if ((be == null ? void 0 : be[0]) === ye && be[1] === Me) return;
      const dt = zt.activeToolId, ot = be ? Dg(be, [
        ye,
        Me
      ], bg(dt)) : [
        [
          ye,
          Me
        ]
      ];
      if (be = [
        ye,
        Me
      ], !ot.length) return;
      const Yt = Y;
      (async () => {
        let Ct = false, Gt = null;
        for (const [Xt, Ln] of ot) {
          const un = await en.dispatch("tool.apply", {
            source: "pointer",
            simulator: Yt,
            tileRenderer: m,
            args: {
              tool: dt,
              x: Xt,
              y: Ln
            }
          });
          un.message ? Gt = un.message : un.handled !== false && (Ct = true);
        }
        zt.setLastToolFeedback(Ct ? null : Gt), Ct ? Cg(dt) : Gt && lh(), le.poke.bumpMap();
      })();
    }
    function b(N) {
      return N === 1 || N === 2 && !e.onpie;
    }
    function Bt(N) {
      return i(de) || b(N.button) || N.button === 0 && N.shiftKey;
    }
    function bn(N) {
      if (m) {
        if (tt(), Dt(N), N.button === 2 && e.onpie && !N.shiftKey) {
          N.preventDefault(), e.onpie(N.clientX, N.clientY);
          return;
        }
        if (Bt(N)) {
          N.preventDefault(), $r(m, false), L(x, true), L(C, N.button, true), Se = G, m.panX, m.panY, E = m.viewport.screenToWorldTile(G), ct();
          return;
        }
        N.button === 0 && (be = null, R = true, F = true, xn(pe[0], pe[1]), Je());
      }
    }
    function Yn(N) {
      m && (Dt(N), !i(x) && (R && N.buttons & 1 && (xn(pe[0], pe[1]), We()), D(m) && Je()));
    }
    function Jn(N) {
      i(x) && lt(N), N.button === 0 && (R = false, F = false, be = null, Je());
    }
    function kn(N) {
      if (!Y || !Y.micropolis || !m || !Y) return;
      const V = N.key;
      if (V === "Shift" && (L(de, true), Je()), V === "Control" && (Z = true), V.length === 1 && !N.ctrlKey && !N.metaKey && !N.altKey) {
        const ye = mg[V.toLowerCase()];
        if (ye) {
          zt.setActiveTool(ye);
          return;
        }
      }
      switch (V) {
        case " ":
          N.preventDefault(), en.dispatchShortcut(Uu(N), rn(N));
          break;
        case "ArrowLeft":
          Le || (Le = true, Ae("left"));
          break;
        case "ArrowRight":
          _e3 || (_e3 = true, Ae("right"));
          break;
        case "ArrowUp":
          q || (q = true, Ae("up"));
          break;
        case "ArrowDown":
          fe || (fe = true, Ae("down"));
          break;
        case ",":
          xe || (xe = true, en.dispatch("view.zoom-in", ne()), kt(V));
          break;
        case ".":
          Pe || (Pe = true, en.dispatch("view.zoom-out", ne()), kt(V));
          break;
        case "+":
          N.preventDefault(), en.dispatch("tile-layer.next", rn(N));
          break;
        case "_":
          N.preventDefault(), en.dispatch("tile-layer.previous", rn(N));
          break;
        default:
          en.dispatchShortcut(Uu(N), rn(N));
          break;
      }
    }
    function rn(N, V = {}) {
      return {
        source: "keyboard",
        event: N,
        target: N.target,
        simulator: Y,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: V
      };
    }
    function Qn(N) {
      const V = N.key;
      switch (V === "Shift" && (L(de, false), Je()), V === "Control" && (Z = false), V) {
        case "ArrowLeft":
          Le = false, Ze("left");
          break;
        case "ArrowRight":
          _e3 = false, Ze("right");
          break;
        case "ArrowDown":
          fe = false, Ze("down");
          break;
        case "ArrowUp":
          q = false, Ze("up");
          break;
        case ",":
          xe = false, et(V);
          break;
        case ".":
          Pe = false, et(V);
          break;
      }
    }
    function Dn(N) {
      if (!m || !Y) return;
      N.preventDefault(), N.stopPropagation();
      const ye = 1 + (N.deltaY > 0 ? -he : he);
      m.zoomBy(ye), Y.render();
    }
    function Fr(N) {
      Y && Y.setTileSet(N);
    }
    function yr(N) {
      !m || !Y || (m.tileLayer = N, Y.render());
    }
    function pt() {
      i(l) && document.activeElement !== i(l) && i(l).focus();
    }
    function Kr(N) {
      if (N.rotationRate) {
        const { alpha: V, beta: ye, gamma: Me } = N.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${N} alpha: ${V} beta: ${ye} gamma: ${Me}`);
      }
    }
    vr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Kr, false), i(l))) {
        const N = i(l);
        N.addEventListener("mouseenter", () => {
          N.focus();
        });
      }
    }), lc(() => {
      if (console.log("TileView.svelte: onDestroy"), et(null), Te(), typeof window < "u") {
        if (window.removeEventListener("mousemove", ie), window.removeEventListener("mouseup", lt), window.removeEventListener("devicemotion", Kr), i(l)) {
          const N = i(l);
          N.removeEventListener("wheel", Dn), N.removeEventListener("mouseenter", () => {
            N.focus();
          });
        }
        window.removeEventListener("resize", Tn);
      }
      A = false, I = false, m = null, Fe && (Fe.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Tn() {
      requestAnimationFrame(qt);
    }
    var Jr = {
      initialize: mt,
      render: Je,
      shake: cn,
      setRemoteCursors: Nn,
      drawsPointer: H,
      liftPointer: $e,
      drawsOverlays: st,
      getView: it,
      setView: Rt,
      getMapViewport: Nt,
      trackMouse: Dt,
      onmousedown: bn,
      onmousemove: Yn,
      onmouseup: Jn,
      onkeydown: kn,
      onkeyup: Qn,
      onwheel: Dn,
      setTileSet: Fr,
      setTileLayer: yr,
      refocusCanvas: pt
    }, Zn = m0(), xr = xt(Zn);
    qm(xr, () => i(y), (N) => {
      var V = f0();
      let ye;
      Gn(V, (Me) => g == null ? void 0 : g(Me)), fn(V, (Me) => L(l, Me), () => i(l)), ue((Me) => ye = Lt(V, "", ye, Me), [
        () => ({
          cursor: i($) ? "none" : wg(zt.activeToolId, i(x), i(de))
        })
      ]), oe("mousedown", V, bn), oe("mousemove", V, Yn), oe("mouseup", V, Jn), oe("keydown", V, kn), oe("keyup", V, Qn), Mn("mouseleave", V, () => {
        i(x) || (R = false, F = false, be = null, zt.setHoverTile(null), Je());
      }), oe("contextmenu", V, (Me) => Me.preventDefault()), z(N, V);
    });
    var Xs = T(xr, 2);
    {
      var ms = (N) => {
        var V = p0(), ye = S(V, true);
        _(V), ue(() => J(ye, i(f))), z(N, V);
      };
      Re(Xs, (N) => {
        i(f) && N(ms);
      });
    }
    return z(n, Zn), wt(Jr);
  }
  pn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Wl = "micropolis-tools-shown", zl = "micropolis-tools-width", Ur = 110, Eh = 360;
  function g0() {
    var _a;
    try {
      return ((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Wl)) !== "0";
    } catch {
      return true;
    }
  }
  function y0() {
    var _a;
    try {
      const n = Number((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(zl));
      return Number.isFinite(n) && n > 0 ? Math.max(Ur, Math.min(Eh, n)) : null;
    } catch {
      return null;
    }
  }
  const mn = Ht({
    shown: g0(),
    width: y0()
  });
  function Ts(n) {
    mn.width = n === null ? null : Math.round(Math.max(Ur, Math.min(Eh, n)));
    try {
      mn.width === null ? localStorage.removeItem(zl) : localStorage.setItem(zl, String(mn.width));
    } catch {
    }
  }
  function go() {
    mn.shown = !mn.shown;
    try {
      mn.shown ? localStorage.removeItem(Wl) : localStorage.setItem(Wl, "0");
    } catch {
    }
  }
  let Ah = null;
  function Qu(n) {
    Ah = n;
  }
  function Zu(n, e) {
    Ah == null ? void 0 : Ah(n, e);
  }
  var b0 = X('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), w0 = X('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Hl(n, e) {
    bt(e, true);
    let t = Mt(e, "ghosts", 19, () => []), r = Mt(e, "linger", 3, 240), s = Q(Ht([])), o = Q(0), l = null, u = 0;
    yt(() => {
      const k = e.value, M = t();
      if (l !== null && l !== k) {
        const m = performance.now(), A = [
          l,
          ...M
        ].filter((x) => x !== k), I = mr(() => i(s).filter((x) => m - x.at < r()));
        L(s, [
          ...I,
          ...A.map((x) => ({
            text: x,
            at: m,
            id: u++
          }))
        ], true);
      }
      l = k;
    }), yt(() => {
      if (!i(s).length) return;
      let k = requestAnimationFrame(function M(m) {
        L(o, m, true), i(s).some((A) => m - A.at < r()) ? k = requestAnimationFrame(M) : L(s, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const d = (k) => Math.max(0, 1 - (i(o) - k.at) / r());
    var f = w0(), v = S(f);
    Qe(v, 17, () => i(s), (k) => k.id, (k, M) => {
      var m = b0();
      let A;
      var I = S(m, true);
      _(m), ue((x) => {
        A = Lt(m, "", A, x), J(I, i(M).text);
      }, [
        () => ({
          "--fade": d(i(M))
        })
      ]), z(k, m);
    });
    var g = T(v, 2), y = S(g, true);
    _(g), _(f), ue(() => J(y, e.value)), z(n, f), wt();
  }
  var _0 = X('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function k0(n, e) {
    bt(e, true);
    let t = Mt(e, "monthNames", 3, Xv), r = Mt(e, "linger", 3, 240), s = null;
    const o = ve(() => {
      const v = {
        month: e.month,
        year: e.year
      }, g = s ? Kv(s, v) : {
        months: [],
        years: []
      };
      return s = v, g;
    }), l = (v) => t()[(v % 12 + 12) % 12] ?? "";
    var u = _0(), d = S(u);
    {
      let v = ve(() => l(e.month)), g = ve(() => i(o).months.map(l));
      Hl(d, {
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
    var f = T(d, 2);
    {
      let v = ve(() => String(e.year)), g = ve(() => i(o).years.map(String));
      Hl(f, {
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
    _(u), z(n, u), wt();
  }
  var S0 = X('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), x0 = X('<div data-panel-body="demand"></div>');
  function Mh(n, e) {
    bt(e, true);
    let t = Mt(e, "compact", 3, false);
    const r = ve(() => {
      var _a, _b2;
      le.demandR, le.demandC, le.demandI, le.cityTime;
      const u = ((_b2 = (_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = x0();
    let o;
    Qe(s, 21, () => i(r), (l) => l.key, (l, u) => {
      var d = S0();
      re(d, "aria-valuemin", -100), re(d, "aria-valuemax", 100);
      var f = S(d), v = S(f);
      let g;
      hn(2), _(f);
      var y = T(f, 2), k = S(y, true);
      _(y), _(d), ue((M, m) => {
        re(d, "aria-label", `${i(u).name ?? ""} demand`), re(d, "aria-valuenow", M), g = Lt(v, "", g, m), J(k, i(u).key);
      }, [
        () => Math.round(i(u).value * 100),
        () => ({
          background: i(u).colour,
          height: `${Math.abs(i(u).value) * 50}%`,
          bottom: i(u).value >= 0 ? "50%" : `${50 - Math.abs(i(u).value) * 50}%`
        })
      ]), z(l, d);
    }), _(s), ue(() => o = rt(s, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), z(n, s), wt();
  }
  const Uo = Ht({
    open: false
  });
  function Ph() {
    Uo.open = !Uo.open;
  }
  const In = Ht({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function ti() {
    In.text = "";
  }
  function rr(n, e) {
    let t = e;
    const r = () => {
      const s = n.getBoundingClientRect();
      In.text = t, In.x = s.left + s.width / 2, In.y = s.bottom + 6, In.below = s.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", ti), n.addEventListener("pointerdown", ti), {
      update(s) {
        t = s, In.text && r();
      },
      destroy() {
        n.removeEventListener("pointerenter", r), n.removeEventListener("pointerleave", ti), n.removeEventListener("pointerdown", ti), ti();
      }
    };
  }
  const jl = [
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
  ], T0 = (n) => typeof n == "string" && jl.includes(n), Ch = "micropolis-stack", Es = 220, E0 = 640;
  function Vl() {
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
  function Rh(n) {
    const e = Vl();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), s = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !T0(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const l = typeof o.height == "number" ? Fh(o.height) : void 0, u = {
        panel: o.panel,
        open: !!o.open
      };
      l !== void 0 && (u.height = l), o.folded === true && (u.folded = true), s.push(u);
    }
    return jl.forEach((o, l) => {
      if (r.has(o)) return;
      const u = jl.slice(0, l).reverse().find((f) => r.has(f)), d = u ? s.findIndex((f) => f.panel === u) + 1 : s.length;
      s.splice(d, 0, {
        panel: o,
        open: false
      }), r.add(o);
    }), {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? Lh(t.width) : e.width,
      entries: s
    };
  }
  const Lh = (n) => Math.round(Math.max(Es, Math.min(E0, n))), Ih = 40, Oh = 2e3, Fh = (n) => Math.round(Math.max(Ih, Math.min(Oh, n)));
  function A0() {
    var _a;
    try {
      const n = (_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Ch);
      return n ? Rh(JSON.parse(n)) : Vl();
    } catch {
      return Vl();
    }
  }
  const gt = Ht(A0()), Wo = Ht({
    panel: null,
    at: 0
  });
  function Xr() {
    var _a;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(Ch, JSON.stringify(gt));
    } catch {
    }
  }
  function ea(n) {
    return gt.entries.find((e) => e.panel === n);
  }
  function Mi(n, e) {
    const t = ea(n);
    t && (t.open = e, Xr());
  }
  function ed(n, e) {
    const t = ea(n);
    t && (e ? t.folded = true : delete t.folded, Xr());
  }
  function Ya(n) {
    const e = ea(n);
    e && Mi(n, !e.open);
  }
  function ql(n, e) {
    const t = gt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < gt.entries.length; r += e) if (gt.entries[r].open) return r;
    return -1;
  }
  function td(n, e) {
    const t = gt.entries.findIndex((o) => o.panel === n), r = ql(n, e);
    if (t < 0 || r < 0) return;
    const [s] = gt.entries.splice(t, 1);
    gt.entries.splice(r, 0, s), Xr();
  }
  function ss(n, e) {
    const t = ea(n);
    t && (e === null ? delete t.height : t.height = Fh(e), Xr());
  }
  function nd(n, e) {
    const t = gt.entries.findIndex((s) => s.panel === n);
    if (t < 0) return;
    const [r] = gt.entries.splice(t, 1);
    e === "top" ? gt.entries.unshift(r) : gt.entries.push(r), Xr();
  }
  function yo(n) {
    gt.shown = n, Xr();
  }
  function no(n) {
    gt.width = Lh(n), Xr();
  }
  function $s(n) {
    gt.shown = true, Mi(n, true), Wo.panel = n, Wo.at = Date.now();
  }
  let Yl = null;
  function rd(n) {
    Yl = n;
  }
  let ns = null;
  const sd = () => JSON.stringify({
    shown: gt.shown,
    entries: gt.entries
  });
  function M0(n, e) {
    if (ns && ns.key === n && ns.after === sd()) {
      const o = ns;
      if (ns = null, !o.shown) yo(false);
      else if (o.opened.length) for (const l of o.opened) Mi(l, false);
      else Yl == null ? void 0 : Yl.set(o.scroll);
      return;
    }
    const t = gt.shown, r = (Yl == null ? void 0 : Yl.get()) ?? 0, s = e.filter((o) => {
      var _a;
      return !((_a = gt.entries.find((l) => l.panel === o)) == null ? void 0 : _a.open);
    });
    for (const o of e) $s(o);
    ns = {
      key: n,
      shown: t,
      opened: s,
      scroll: r,
      after: sd()
    };
  }
  function P0() {
    ns = null;
  }
  const C0 = () => JSON.stringify(gt, null, 2);
  function R0(n) {
    const e = Rh(JSON.parse(n));
    Object.assign(gt, e), Xr();
  }
  const Nh = [
    "road",
    "police",
    "fire"
  ], L0 = {
    road: 0,
    police: 1,
    fire: 2
  }, I0 = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let hs = null, Ir = Q(false), Ii = Q(0);
  function Oi() {
    var _a;
    return ((_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
  }
  function Dh() {
    le.budgetRevision, le.totalFunds, le.cityTax;
    const n = Oi(), e = (d) => {
      if (!n) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = n[`${d}Percent`], v = Number(n[`${d}Fund`]);
      return {
        percent: f,
        requested: v,
        granted: Math.floor(v * f)
      };
    }, t = e("road"), r = e("police"), s = e("fire"), o = n ? Number(n.taxFund) : 0, l = n ? Number(n.totalFunds) : 0, u = o - t.granted - r.granted - s.granted;
    return {
      tax: (n == null ? void 0 : n.cityTax) ?? 0,
      road: t,
      police: r,
      fire: s,
      collected: o,
      cashFlow: u,
      previous: l - (i(Ir) ? u : 0),
      current: l,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: i(Ir)
    };
  }
  function Pc(n) {
    Oi() && (le.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Jt(Ii));
  }
  function Bh(n, e) {
    const t = Oi();
    t && (t.setFundingPercent(L0[n], Math.max(0, Math.min(1, e))), Jt(Ii));
  }
  function O0(n) {
    Oi() && (le.poke.setAutoBudget(n), Jt(Ii));
  }
  function F0() {
    const n = le.attachedSimulator;
    n && hs && !hs.wasPaused && n.setPaused(false), le.syncFromEngine();
  }
  function $h() {
    i(Ir) && (L(Ir, false), le.clearBudgetModalRequest(), F0(), hs = null, Jt(Ii));
  }
  function N0() {
    if (!(!i(Ir) || !hs)) {
      Pc(hs.tax);
      for (const n of Nh) Bh(n, hs.percents[n]);
      $h();
    }
  }
  function D0() {
    const n = Oi(), e = le.attachedSimulator;
    !n || !e || (i(Ir) || (hs = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), L(Ir, true), queueMicrotask(() => {
      i(Ir) && (e.setPaused(true), le.syncFromEngine());
    }), Jt(Ii));
  }
  function B0() {
    return le.registerBudgetWait(D0), () => le.registerBudgetWait(null);
  }
  function $0() {
    return i(Ir);
  }
  var U0 = X('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), W0 = X('<div class="hud-feedback svelte-15fxgtu"> </div>'), z0 = X('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function H0(n, e) {
    bt(e, true);
    const t = ve(() => le.totalFunds), r = ve(() => `${le.cityMonth}/${le.cityYear} \xB7 ${le.cityName || "Micropolis"}`), s = ve(() => le.simPaused ? "Paused" : Hs(le.speedId).label), o = ve(() => `Tax: ${le.cityTax}%`);
    let l = Q(null), u = Q(null), d = Q(false);
    const f = (ae, U) => {
      const ce = U == null ? void 0 : U.getBoundingClientRect();
      return !!ce && ae.clientX >= ce.left && ae.clientX <= ce.right && ae.clientY >= ce.top && ae.clientY <= ce.bottom;
    };
    yt(() => {
      const ae = (U) => {
        L(d, f(U, i(l)) || i(y) !== null, true);
      };
      return addEventListener("pointermove", ae, {
        passive: true
      }), () => removeEventListener("pointermove", ae);
    });
    const v = (...ae) => M0(`hud-${ae.join("+")}`, ae), g = 240;
    let y = Q(null);
    const k = (ae) => ae === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: pr.length - 1
    }, M = (ae) => ae === "tax" ? le.cityTax : Math.max(0, pr.findIndex((U) => U.id === le.speedId));
    function m(ae, U) {
      if (ae === "tax") U !== le.cityTax && Pc(U);
      else {
        const ce = pr[U];
        ce && ce.id !== le.speedId && en.dispatch(`sim.speed.${ce.id}`, {
          source: "panel"
        });
      }
    }
    const A = ve(() => i(y) ? M(i(y).kind) : 0), I = ve(() => {
      var _a;
      return i(y) ? i(y).kind === "tax" ? `${i(A)}%` : ((_a = pr[i(A)]) == null ? void 0 : _a.label) ?? "" : "";
    });
    function x(ae, U) {
      if (ae.button !== 0) return;
      ae.preventDefault();
      const ce = ae.currentTarget;
      ce.setPointerCapture(ae.pointerId);
      const { min: Y, max: Fe } = k(U), Be = M(U), ht = ce.getBoundingClientRect(), ie = Math.max(4, Math.min(innerWidth - g - 4, ae.clientX - (Be - Y) / (Fe - Y) * g));
      L(y, {
        kind: U,
        left: ie,
        top: ht.bottom + 6,
        startX: ae.clientX,
        start: Be,
        dragging: true,
        moved: false
      }, true);
    }
    function C(ae) {
      var _a;
      if (!((_a = i(y)) == null ? void 0 : _a.dragging)) return;
      const { min: U, max: ce } = k(i(y).kind);
      Math.abs(ae.clientX - i(y).startX) > 3 && (i(y).moved = true);
      const Y = Math.max(U, Math.min(ce, Math.round(i(y).start + (ae.clientX - i(y).startX) / g * (ce - U))));
      m(i(y).kind, Y);
    }
    function E() {
      if (!i(y)) return;
      const { kind: ae, moved: U } = i(y);
      L(y, null), U || v(ae === "tax" ? "budget" : "speed");
    }
    function R(ae) {
      var _a;
      !i(y) || i(y).dragging || ((_a = ae.target) == null ? void 0 : _a.closest(".scrub, .hud-tax, .hud-speed")) || L(y, null);
    }
    function F(ae) {
      if (!i(y)) return;
      if (ae.key === "Escape") {
        L(y, null);
        return;
      }
      const U = ae.key === "ArrowRight" || ae.key === "ArrowUp" ? 1 : ae.key === "ArrowLeft" || ae.key === "ArrowDown" ? -1 : 0;
      if (!U) return;
      ae.preventDefault(), ae.stopPropagation();
      const { min: ce, max: Y } = k(i(y).kind);
      m(i(y).kind, Math.max(ce, Math.min(Y, M(i(y).kind) + U)));
    }
    var $ = z0();
    Mn("pointerdown", Yr, R), Mn("keydown", Yr, F, true);
    let D;
    var W = S($), me = S(W), be = S(me);
    {
      let ae = ve(() => `$${i(t).toLocaleString()}`);
      Hl(be, {
        get value() {
          return i(ae);
        }
      });
    }
    _(me), Gn(me, (ae, U) => rr == null ? void 0 : rr(ae, U), () => "Money: click to see the Budget; click again to put it away");
    var Z = T(me, 2), se = S(Z), K = S(se);
    k0(K, {
      get month() {
        return le.cityMonth;
      },
      get year() {
        return le.cityYear;
      }
    }), _(se), Gn(se, (ae, U) => rr == null ? void 0 : rr(ae, U), () => "The date: click to see the Graphs; click again to put them away");
    var te = T(se, 2), de = S(te, true);
    _(te), Gn(te, (ae, U) => rr == null ? void 0 : rr(ae, U), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), _(Z), _(W);
    var G = T(W, 2), pe = S(G), Se = S(pe);
    Mh(Se, {
      compact: true
    }), _(pe), Gn(pe, (ae, U) => rr == null ? void 0 : rr(ae, U), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Le = T(pe, 2), _e3 = S(Le, true);
    _(Le), Gn(Le, (ae, U) => rr == null ? void 0 : rr(ae, U), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var q = T(Le, 2);
    let fe;
    var xe = S(q, true);
    _(q), Gn(q, (ae, U) => rr == null ? void 0 : rr(ae, U), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Pe = T(q, 2);
    fn(Pe, (ae) => L(u, ae), () => i(u)), Gn(Pe, (ae, U) => rr == null ? void 0 : rr(ae, U), () => "Keys and help (or press ?)"), _(G);
    var he = T(G, 2);
    {
      var Ue = (ae) => {
        const U = ve(() => k(i(y).kind));
        var ce = U0();
        let Y;
        var Fe = S(ce), Be = S(Fe), ht = S(Be, true);
        _(Be);
        var ie = T(Be), we = S(ie, true);
        _(ie), _(Fe);
        var ee = T(Fe, 2);
        It(ee);
        var Ge = T(ee, 2), We = S(Ge), ze = S(We, true);
        _(We);
        var lt = T(We), ct = S(lt, true);
        _(lt), _(Ge), _(ce), ue(() => {
          re(ce, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), Y = Lt(ce, "", Y, {
            left: `${i(y).left ?? ""}px`,
            top: `${i(y).top ?? ""}px`,
            width: "240px"
          }), J(ht, i(y).kind === "tax" ? "Tax" : "Speed"), J(we, i(I)), re(ee, "min", i(U).min), re(ee, "max", i(U).max), On(ee, i(A)), re(ee, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), J(ze, i(y).kind === "tax" ? "lower" : "slower"), J(ct, i(y).kind === "tax" ? "higher" : "faster");
        }), oe("input", ee, (ne) => i(y) && m(i(y).kind, Number(ne.currentTarget.value))), z(ae, ce);
      };
      Re(he, (ae) => {
        i(y) && ae(Ue);
      });
    }
    var Ye = T(he, 2);
    {
      var qe = (ae) => {
        var U = W0(), ce = S(U, true);
        _(U), ue(() => J(ce, zt.lastToolFeedback)), z(ae, U);
      };
      Re(Ye, (ae) => {
        zt.lastToolFeedback && ae(qe);
      });
    }
    _($), fn($, (ae) => L(l, ae), () => i(l)), ue(() => {
      D = rt($, 1, "game-hud svelte-15fxgtu", null, D, {
        "beside-toggle": !mn.shown,
        "see-through": i(d)
      }), re(Z, "title", i(r)), J(de, le.cityName || "Micropolis"), J(_e3, i(o)), fe = rt(q, 1, "hot hud-speed svelte-15fxgtu", null, fe, {
        paused: le.simPaused
      }), J(xe, i(s));
    }), oe("click", me, () => v("budget")), oe("click", se, () => v("graph")), oe("click", te, () => v("evaluation")), oe("click", pe, () => v("demand")), oe("pointerdown", Le, (ae) => x(ae, "tax")), oe("pointermove", Le, C), oe("pointerup", Le, E), Mn("pointercancel", Le, E), oe("pointerdown", q, (ae) => x(ae, "speed")), oe("pointermove", q, C), oe("pointerup", q, E), Mn("pointercancel", q, E), oe("click", Pe, function(...ae) {
      Ph == null ? void 0 : Ph.apply(this, ae);
    }), z(n, $), wt();
  }
  pn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const j0 = [
    {
      title: "Tools",
      rows: kc.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: rh(e)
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
  var V0 = X('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), q0 = X('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Y0 = X('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function G0(n, e) {
    bt(e, true);
    const t = ve(() => Uo.open);
    function r() {
      Uo.open = false;
    }
    const s = Ph;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    vr(() => {
      const f = (v) => {
        if (!(!i(t) && !hl())) {
          if (o(v)) {
            v.preventDefault(), v.stopImmediatePropagation(), s();
            return;
          }
          if (i(t)) {
            if (v.key === "Escape") {
              v.preventDefault(), v.stopImmediatePropagation(), r();
              return;
            }
            v.stopImmediatePropagation();
          }
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var l = qn(), u = xt(l);
    {
      var d = (f) => {
        var v = Y0(), g = xt(v), y = T(g, 2), k = S(y), M = T(S(k), 2);
        _(k);
        var m = T(k, 2);
        Qe(m, 21, () => j0, (K) => K.title, (K, te) => {
          var de = q0(), G = S(de), pe = S(G, true);
          _(G);
          var Se = T(G, 2);
          Qe(Se, 21, () => i(te).rows, (Le) => Le.keys + Le.action, (Le, _e3) => {
            var q = V0(), fe = S(q), xe = S(fe), Pe = S(xe, true);
            _(xe), _(fe);
            var he = T(fe, 2), Ue = S(he, true);
            _(he), _(q), ue(() => {
              J(Pe, i(_e3).keys), J(Ue, i(_e3).action);
            }), z(Le, q);
          }), _(Se), _(de), ue(() => J(pe, i(te).title)), z(K, de);
        }), _(m);
        var A = T(m, 2), I = T(S(A), 2), x = S(I), C = S(x);
        hn(), _(x);
        var E = T(x, 2), R = S(E);
        hn(), _(E);
        var F = T(E, 2), $ = S(F);
        hn(), _(F);
        var D = T(F, 2), W = S(D);
        hn(), _(D);
        var me = T(D, 2), be = S(me);
        _(me);
        var Z = T(me, 2), se = S(Z);
        _(Z), _(I), _(A), hn(2), _(y), ue((K, te, de, G, pe, Se) => {
          re(C, "href", K), re(R, "href", te), re($, "href", de), re(W, "href", G), re(be, "href", pe), re(se, "href", Se);
        }, [
          () => Xn("/guide.html"),
          () => Xn("/manual/tutorial.html"),
          () => Xn("/manual/reference.html"),
          () => Xn("/manual/inside.html"),
          () => Xn("/manual/index.html"),
          () => Xn("/about.html")
        ]), oe("click", g, r), oe("click", M, r), z(f, v);
      };
      Re(u, (f) => {
        i(t) && f(d);
      });
    }
    z(n, l), wt();
  }
  pn([
    "click"
  ]);
  const An = "center", Vn = (n) => (n % 360 + 360) % 360, Cc = (n, e) => Vn(Math.atan2(n, -e) * 180 / Math.PI), Rc = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, as = (n, e) => {
    const t = Math.abs(Vn(n) - Vn(e));
    return t > 180 ? 360 - t : t;
  }, Gl = 1e-9, Uh = (n, e) => n.subtend >= 360 || as(e, n.direction) <= n.subtend / 2 + Gl, Wh = (n, e) => e.inner ?? n.center.radius, X0 = (n, e, t) => t >= Wh(n, e) && (e.outer == null || t < e.outer);
  function K0(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? An : null;
    const s = Cc(e, t);
    let o = null;
    for (const l of n.slices) l.enabled === false || !X0(n, l, r) || !Uh(l, s) || (!o || as(s, l.direction) < as(s, o.direction) - Gl || Math.abs(as(s, l.direction) - as(s, o.direction)) <= Gl && (l.ring ?? 0) < (o.ring ?? 0)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function id(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const s = n[r];
      if (e >= s.x && e < s.x + s.w && t >= s.y && t < s.y + s.h) return s.id;
    }
    return null;
  }
  function Xl(n, e, t) {
    const r = n.slices.filter((l) => l.enabled !== false);
    if (!r.length) return null;
    const s = Math.min(...r.map((l) => l.ring ?? 0));
    let o = null;
    for (const l of r) (l.ring ?? 0) !== s || !Uh(l, e) || (!o || as(e, l.direction) < as(e, o.direction)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function od(n, e, t) {
    const r = Wh(n, e), s = e.outer ?? t, o = (g) => +g.toFixed(3);
    if (e.subtend >= 360) {
      const g = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${g(s)} ${g(r)}` : g(s);
    }
    const l = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, d = (g, y) => {
      const k = Rc(g);
      return `${o(k.x * y)} ${o(k.y * y)}`;
    }, f = e.subtend > 180 ? 1 : 0, v = r > 0 ? `L ${d(u, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${d(l, r)}` : "L 0 0";
    return `M ${d(l, s)} A ${o(s)} ${o(s)} 0 ${f} 1 ${d(u, s)} ${v} Z`;
  }
  function zh(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: s = 0, inner: o, outer: l, ring: u } = n;
    if (!(e >= 1)) return [];
    const d = 360 / e, f = n.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (v, g) => {
      var _a;
      const y = {
        id: ((_a = n.ids) == null ? void 0 : _a[g]) ?? `${f}${g}`,
        direction: Vn(t + (r ? 1 : -1) * g * d),
        subtend: Math.max(0, d - s)
      };
      return o !== void 0 && (y.inner = o), l !== void 0 && (y.outer = l), u !== void 0 && (y.ring = u), y;
    });
  }
  function J0(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: Vn(o.direction)
    })).sort((o, l) => o.direction - l.direction), r = t.length, s = e.gap ?? 0;
    return t.map((o, l) => {
      const u = t[(l + r - 1) % r].direction, d = t[(l + 1) % r].direction, f = r === 1 ? 180 : Vn(o.direction - u) / 2, v = r === 1 ? 180 : Vn(d - o.direction) / 2, g = {
        id: o.id,
        direction: Vn(o.direction + (v - f) / 2),
        subtend: Math.max(0, f + v - s)
      };
      return e.inner !== void 0 && (g.inner = e.inner), e.outer !== void 0 && (g.outer = e.outer), e.ring !== void 0 && (g.ring = e.ring), g;
    });
  }
  const Ga = 10;
  function Q0(n, e, t = false, r = {}) {
    const s = Vn(n), o = Rc(s), l = s <= Ga || s >= 360 - Ga, u = Math.abs(s - 180) <= Ga;
    if (t) {
      const M = s < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: M ? "start" : "end",
        baseline: "middle",
        rotate: M ? s - 90 : s + 90,
        justify: "first",
        flow: "down"
      };
    }
    const d = {
      x: o.x * e,
      y: o.y * e,
      rotate: 0
    };
    if (l) return {
      ...d,
      anchor: "middle",
      baseline: "auto",
      justify: "bottom",
      flow: "up"
    };
    if (u) return {
      ...d,
      anchor: "middle",
      baseline: "hanging",
      justify: "top",
      flow: "down"
    };
    const f = s < 180, v = Math.abs(s - 90) <= 22.5 || Math.abs(s - 270) <= 22.5, g = s < 90 || s > 270, y = r.justify === "away" ? v ? "middle" : g ? "bottom" : "top" : "first", k = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...d,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: k
    };
  }
  function Z0(n, e, t = {}) {
    if (!n.length) return zh({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((M) => ({
      ...M,
      direction: Vn(M.direction)
    })).sort((M, m) => M.direction - m.direction), s = r.map((M, m) => {
      const A = r[(m + 1) % r.length], I = r.length === 1 ? 360 : Vn(A.direction - M.direction) || 360;
      return {
        from: M.direction,
        size: I,
        count: 0,
        share: 0
      };
    }), o = s.reduce((M, m) => M + m.size, 0);
    for (const M of s) M.share = e.length * M.size / o, M.count = Math.floor(M.share);
    let l = e.length - s.reduce((M, m) => M + m.count, 0);
    for (const M of [
      ...s
    ].sort((m, A) => A.share - A.count - (m.share - m.count))) {
      if (l-- <= 0) break;
      M.count++;
    }
    const u = r.map((M) => ({
      ...M,
      pinned: true
    }));
    let d = 0;
    for (const M of s) for (let m = 1; m <= M.count; m++) u.push({
      id: e[d++],
      direction: Vn(M.from + M.size * m / (M.count + 1)),
      pinned: false
    });
    u.sort((M, m) => M.direction - m.direction);
    const f = u.length;
    if (f === 1) return J0(u, t);
    const v = (M) => Vn(u[(M + 1) % f].direction - u[M].direction) || 360, g = u.map((M, m) => v(m) / 2), y = u.map((M, m) => v((m + f - 1) % f) / 2);
    u.forEach((M, m) => {
      if (!M.pinned) return;
      const A = Math.min(y[m], g[m]);
      y[m] = g[m] = A, g[(m + f - 1) % f] = v((m + f - 1) % f) - A, y[(m + 1) % f] = v(m) - A;
    });
    const k = t.gap ?? 0;
    return u.map((M, m) => {
      const A = M.direction - y[m], I = M.direction + g[m], x = {
        id: M.id,
        direction: Vn((A + I) / 2),
        subtend: Math.max(0, I - A - k)
      };
      return t.inner !== void 0 && (x.inner = t.inner), t.outer !== void 0 && (x.outer = t.outer), t.ring !== void 0 && (x.ring = t.ring), x;
    });
  }
  function ew(n, e, t, r = {}) {
    const s = r.gap ?? 4, o = r.step ?? 2, l = r.max ?? t + 240, u = (d) => {
      const f = n.map((v) => {
        const g = d - e;
        return {
          left: v.left + v.dx * g,
          right: v.right + v.dx * g,
          top: v.top + v.dy * g,
          bottom: v.bottom + v.dy * g
        };
      });
      for (let v = 0; v < f.length; v++) for (let g = v + 1; g < f.length; g++) {
        const y = f[v], k = f[g];
        if (y.left < k.right + s && k.left < y.right + s && y.top < k.bottom + s && k.top < y.bottom + s) return true;
      }
      return false;
    };
    for (let d = t; d < l; d += o) if (!u(d)) return d;
    return l;
  }
  const tw = 12;
  function fs(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === "always" ? 1 / 0 : n.evenify === true || n.evenify === void 0 ? tw : n.evenify, s = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = zh({
      ...n,
      count: s
    }), l = {};
    return o.forEach((u, d) => {
      const f = e[d];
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
  const ad = (n) => !!n && n.kind !== "linear";
  function Bn(n, e) {
    var _a;
    const t = e.lastIndexOf(".");
    if (t < 0 || n.items[e]) return n.items[e];
    const r = n.items[e.slice(0, t)], s = Number(e.slice(t + 1));
    return Number.isInteger(s) ? (_a = r == null ? void 0 : r.list) == null ? void 0 : _a[s] : void 0;
  }
  Object.fromEntries(Array.from({
    length: 12
  }, (n, e) => [
    String(e === 0 ? 12 : e),
    e * 30
  ]));
  const yi = "back";
  function nw(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((u) => n.items[u.id]).filter((u) => !!u), s = r.map((u, d) => `i${d}`), o = Z0([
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
    return r.forEach((u, d) => l[s[d]] = u), {
      ...n,
      shape: {
        ...n.shape,
        slices: o
      },
      items: l
    };
  }
  const ld = {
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
  function cd(n) {
    return n ? Object.keys(ld).filter((e) => n[e]).map((e) => `${ld[e]}:${n[e]}`).join(";") : "";
  }
  const rw = {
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
  class sw {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...rw,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a, _b2;
      const e = this.current;
      if (e === null || e === An) return 0;
      const t = (_a = Bn(this.pie, e)) == null ? void 0 : _a.pull;
      if (!t) return 1;
      const s = (((_b2 = this.pie.shape.slices.find((v) => v.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (v, g) => v * Math.sin(s) - g * Math.cos(s), l = t.most ?? 1 / 0, [u, d] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= d ? o(this.x, this.y) - u : 0;
      return t.smooth ? Math.min(l, Math.max(0, 1 + f / (f > 0 ? t.step : Math.max(1, u - d)) + this.nudged / 10)) : Math.min(l, Math.max(1, 1 + Math.max(0, Math.floor(f / t.step)) + this.nudged));
    }
    pullFrom(e) {
      var _a, _b2;
      const r = (((_a = this.pie.shape.slices.find((o) => o.id === e.split(".")[0])) == null ? void 0 : _a.direction) ?? 0) * Math.PI / 180, s = this.targets.find((o) => o.id === e);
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? An : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = Xl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a, _b2;
      const e = this.pie.shape.center.target ? [
        An
      ] : [];
      for (const t of this.pie.shape.slices) {
        const r = this.pie.items[t.id];
        t.enabled === false || !r || ((r.label || !((_a = r.list) == null ? void 0 : _a.length)) && e.push(t.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((s, o) => e.push(`${t.id}.${o}`)));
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
      if (this.pie.linear) return id(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Xl(e, Cc(this.sx, this.sy)) : this.current;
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
      return id(this.targets, this.x, this.y) ?? K0(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === An) return !!this.pie.shape.center.target;
      const t = Bn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== An || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      if (this.readable(r)) return this.stayToRead(r);
      const s = r !== null && r !== An ? Bn(this.pie, r) : void 0;
      return (s == null ? void 0 : s.tap) && !s.disabled && this.pulled <= 1 ? (s.tap(e), this.phase = "clicked", this.visible = true, {
        tapped: r
      }) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === An) return false;
      const t = Bn(this.pie, e);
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
  var iw = X('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), ow = X('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), aw = X('<span tabindex="-1"><!> <!></span>'), lw = Kn('<circle class="shadow svelte-aa7qmt"></circle>'), cw = Kn("<path></path>"), uw = Kn('<path class="lit svelte-aa7qmt"></path>'), dw = Kn('<line class="edge svelte-aa7qmt"></line>'), hw = Kn("<line></line>"), fw = Kn('<line class="notch passed svelte-aa7qmt"></line>'), pw = X("<div><!> <!></div>"), mw = X('<span class="title svelte-aa7qmt"> </span>'), vw = X("<span> </span>"), gw = X('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), yw = Kn('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), bw = X("<!>  <!>", 1);
  function zo(n, e) {
    bt(e, true);
    const t = (H, ge = Sa, $e = Sa, st = Sa) => {
      const vt = ve(() => ge().radio ? "menuitemradio" : ge().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var it = aw(), Rt = S(it);
      {
        var Nt = (Bt) => {
          var bn = iw(), Yn = S(bn, true);
          _(bn), ue(() => J(Yn, ge().radio ? ge().checked ? "\u25C9" : "\u25CB" : ge().checked ? "\u2611" : "\u2610")), z(Bt, bn);
        };
        Re(Rt, (Bt) => {
          i(vt) !== "menuitem" && Bt(Nt);
        });
      }
      var qt = T(Rt, 1, true), Dt = T(qt);
      {
        var xn = (Bt) => {
          var bn = ow(), Yn = S(bn, true);
          _(bn), ue((Jn) => J(Yn, Jn), [
            () => A(ge())
          ]), z(Bt, bn);
        }, b = ve(() => A(ge()));
        Re(Dt, (Bt) => {
          i(b) && Bt(xn);
        });
      }
      _(it), ue((Bt, bn) => {
        rt(it, 1, wr([
          "label",
          {
            entry: st(),
            current: i(R) === $e(),
            off: ge().disabled,
            readout: ge().readout,
            info: ge().info || ge().readout,
            wrap: ge().wrap
          }
        ]), "svelte-aa7qmt"), re(it, "role", i(vt)), re(it, "aria-checked", i(vt) === "menuitem" ? void 0 : !!ge().checked), Lt(it, Bt), re(it, "aria-disabled", ge().disabled || void 0), re(it, "aria-haspopup", ge().submenu ? "menu" : void 0), re(it, "aria-roledescription", ge().info || ge().readout ? "information" : void 0), re(it, "title", ge().about), re(it, "data-target", $e()), J(qt, bn);
      }, [
        () => cd(ge().colors),
        () => jt(ge(), $e())
      ]), oe("click", it, () => _n2($e())), z(H, it);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let s = Mt(e, "pressed", 3, true), o = Mt(e, "pinned", 3, false), l = Mt(e, "policy", 19, () => ({})), u = Mt(e, "shadow", 19, () => ({})), d = Mt(e, "lock", 3, false), f = Mt(e, "backSlice", 3, false), v = Mt(e, "title", 3, true), g = Mt(e, "describe", 3, true), y = Mt(e, "edgeSlide", 3, false), k = Mt(e, "marks", 3, r), M = Mt(e, "layout", 19, () => ({})), m = null;
    const A = (H) => {
      if (!k()) return "";
      const ge = {
        ...r,
        ...k()
      };
      return H.submenu ? ad(H.submenu) ? ge.pie : ge.menu : H.info || H.readout || H.disabled ? "" : ge.command;
    };
    let I = Q(Ht([]));
    const x = ve(() => i(I).length ? i(I)[i(I).length - 1].pie : e.pie), C = ve(() => i(I).length ? i(I)[i(I).length - 1].at : e.at);
    let E = {
      x: 0,
      y: 0
    }, R = Q(null), F = Q(false), $ = Q(0), D = Q(0), W = 0, me = Q(void 0), be = Q(null);
    const Z = ve(() => {
      var _a;
      return ((_a = i(x).labels) == null ? void 0 : _a.radius) ?? 60;
    }), se = ve(() => i(be) && i(be).pie === i(x) ? i(be).radius : i(Z)), K = ve(() => e.radius ?? i(se) + 44), te = ve(() => i(x).shape.center.radius), de = ve(() => e.edge ?? i(te) + Math.max(12, (i(se) - i(te)) * 0.55)), G = ve(() => u().radius ?? i(se) + 64), pe = ve(() => i(G) + 96), Se = ve(() => u().opacity ?? 0.72), Le = ve(() => i(Se) * 0.55), _e3 = ve(() => i(x).linear ? 4 : 10), q = ve(() => !!i(x).linear), fe = 96;
    let xe = Q(Ht({
      top: -(i(se) + 24),
      bottom: i(se) + 24
    }));
    const Pe = (H, ge) => {
      const $e = H * Math.PI / 180;
      return {
        x: +(Math.sin($e) * ge).toFixed(3),
        y: +(-Math.cos($e) * ge).toFixed(3)
      };
    }, he = ve(() => i(x).shape.slices.length < 2 ? [] : i(x).shape.slices.map((H) => H.direction - H.subtend / 2)), Ue = ve(() => i(R) && i(R) !== An ? i(x).shape.slices.find((H) => (H.id === i(R) || i(R).startsWith(`${H.id}.`)) && !!i(x).items[H.id]) : void 0), Ye = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, qe = {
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
    let ae = null;
    function U(H, ge) {
      ae && ae.item !== H && ce(), !(!(H == null ? void 0 : H.preview) || H.disabled || (ae == null ? void 0 : ae.n) === ge) && (ae = {
        item: H,
        n: ge
      }, H.preview(ge));
    }
    function ce() {
      var _a, _b2;
      const H = ae;
      ae = null, (_b2 = H == null ? void 0 : (_a = H.item).preview) == null ? void 0 : _b2.call(_a, null);
    }
    function Y() {
      var _a;
      if (m) {
        if (L($, m.pulled, true), m.open) {
          const H = m.current && m.current !== An ? Bn(i(x), m.current) : void 0;
          (H == null ? void 0 : H.pull) && L(D, m.pullFrom(m.current), true), U(H, i($));
        }
        m.current !== i(R) && (L(R, m.current, true), (_a = e.onhighlight) == null ? void 0 : _a.call(e, i(R), i(R) ? Bn(i(x), i(R)) : void 0)), L(F, o() || m.visible, true);
      }
    }
    function Fe(H, ge = false) {
      var _a, _b2;
      if (Y(), !!H) {
        if ("read" in H) {
          ut(H.read);
          return;
        }
        if (!("tapped" in H)) {
          if ("cancelled" in H && !ge && i(I).length && (H = {
            chosen: yi
          }), "chosen" in H) {
            const $e = H.chosen, st = $e === An ? void 0 : Bn(i(x), $e);
            if ((st == null ? void 0 : st.preview) && ((ae == null ? void 0 : ae.item) !== st && U(st, 1), ae = null), $e === yi && i(I).length) {
              L(I, i(I).slice(0, -1).map((vt, it, Rt) => it === Rt.length - 1 ? {
                ...vt,
                at: {
                  ...E
                }
              } : vt), true), i(I).length || L(Be, {
                ...E
              }, true), Ot(false);
              return;
            }
            if (st && ad(st.submenu)) {
              const vt = i(x).shape.slices.find((it) => it.id === $e.split(".")[0]);
              L(I, [
                ...i(I),
                {
                  pie: f() ? nw(st.submenu, (vt == null ? void 0 : vt.direction) ?? 0) : st.submenu,
                  at: {
                    ...E
                  }
                }
              ], true), Ot(false);
              return;
            }
            _t3(), L(I, [], true), ct(), (_a = e.onchoose) == null ? void 0 : _a.call(e, $e, st);
            return;
          }
          _t3(), L(I, [], true), ct(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
        }
      }
    }
    let Be = Q(null);
    const ht = ve(() => i(Be) ?? e.at);
    let ie = Q(Ht({
      x: 0,
      y: 0
    }));
    const we = ve(() => {
      const H = (i(I).length ? i(C) : i(ht)) ?? e.at;
      return H ? {
        x: H.x + i(ie).x,
        y: H.y + i(ie).y
      } : null;
    });
    let ee = Q(null), Ge = false, We = false;
    const ze = () => typeof document < "u" && !!document.pointerLockElement;
    function lt() {
      var _a, _b2;
      if (ze() || typeof document > "u") return;
      const H = document.documentElement;
      try {
        const ge = (_a = H.requestPointerLock) == null ? void 0 : _a.call(H);
        We = true, (_b2 = ge == null ? void 0 : ge.catch) == null ? void 0 : _b2.call(ge, () => We = false);
      } catch {
        We = false;
      }
    }
    function ct() {
      We && (We = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function ne() {
      const H = i(we);
      m && H && ze() && L(ee, {
        x: H.x + m.x,
        y: H.y + m.y
      }, true);
    }
    yt(() => (i(we), mr(ne), document.addEventListener("pointerlockchange", ne), () => document.removeEventListener("pointerlockchange", ne)));
    function Ce(H) {
      E = {
        x: H.clientX,
        y: H.clientY
      };
      const ge = i(we);
      if (H.clientX, H.clientY, !m || !ge) return;
      const $e = !!document.pointerLockElement;
      $e ? m.motion(H.movementX, H.movementY, H.timeStamp) : m.pointer(H.clientX - ge.x, H.clientY - ge.y, H.timeStamp), L(ee, $e ? {
        x: ge.x + m.x,
        y: ge.y + m.y
      } : null, true), Y();
    }
    function Ve(H) {
      !m || o() || (H.preventDefault(), H.stopPropagation());
    }
    function Ke() {
      const H = (st) => {
        st.preventDefault(), st.stopPropagation(), ge();
      }, ge = () => {
        window.removeEventListener("click", H, true), clearTimeout($e);
      };
      window.addEventListener("click", H, true);
      const $e = setTimeout(ge, 400);
    }
    function Ne(H) {
      !m || o() || (H.preventDefault(), H.stopPropagation(), m.press(H.timeStamp), Y());
    }
    function De(H) {
      !m || o() || (H.preventDefault(), H.stopPropagation(), Ge = false, ze() || L(ee, null), Fe(m.release(H.timeStamp)), m || Ke());
    }
    const Te = /* @__PURE__ */ new Set(), Ae = {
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
    function Ze(H) {
      Te.delete(H.key);
    }
    function kt(H) {
      var _a, _b2;
      if (!m) return;
      if (H.key === "Escape") {
        H.preventDefault(), Fe(m.cancel(), true);
        return;
      }
      if (Ae[H.key] && i(q)) {
        H.preventDefault(), H.stopPropagation(), m.step(H.key === "ArrowDown" || H.key === "ArrowRight" ? 1 : -1, H.timeStamp), Y();
        return;
      }
      if (Ae[H.key]) {
        H.preventDefault(), H.stopPropagation(), Te.add(H.key);
        let st = 0, vt = 0;
        for (const it of Te) st += Ae[it][0], vt += Ae[it][1];
        (st || vt) && m.aim(Cc(st, vt), H.timeStamp), Y();
        return;
      }
      if (H.key === "Tab") {
        H.preventDefault(), H.stopPropagation(), m.step(H.shiftKey ? -1 : 1, H.timeStamp), Y();
        return;
      }
      if (H.key === "Enter" || H.key === " ") {
        H.preventDefault(), H.stopPropagation(), Fe(m.choose(H.timeStamp), true);
        return;
      }
      if ((H.key === "+" || H.key === "=" || H.key === "-") && i(R) && ((_a = Bn(i(x), i(R))) == null ? void 0 : _a.pull)) {
        H.preventDefault(), H.stopPropagation(), m.nudge(H.key === "-" ? -1 : 1), Y();
        return;
      }
      const ge = qe[H.code];
      if (ge === void 0) return;
      H.preventDefault();
      const $e = ge === "center" ? i(x).shape.center.target ? An : null : Xl(i(x).shape, ge);
      $e && ($e === An || i(x).items[$e] && !((_b2 = i(x).items[$e]) == null ? void 0 : _b2.disabled)) && Fe({
        chosen: $e
      });
    }
    function et() {
      m && (m.tick(performance.now()), Y(), i(F) || (W = requestAnimationFrame(et)));
    }
    function Ot(H = s()) {
      if (_t3(), !e.at) return;
      L(ie, {
        x: 0,
        y: 0
      }, true), L(ee, null), i(I).length || i(Be) ? {
        ...E
      } : {
        ...e.at
      }, m = new sw(i(x), l());
      const ge = performance.now();
      Ge = H && !o(), Ge && !i(I).length && !i(Be) && ({
        ...e.at
      }, d() && lt()), H && !o() ? m.press(ge) : m.openClicked(ge), Y(), ne(), window.addEventListener("pointermove", Ce, true), window.addEventListener("pointerdown", Ne, true), window.addEventListener("pointerup", De, true), window.addEventListener("keydown", kt, true), window.addEventListener("keyup", Ze, true);
      for (const $e of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener($e, Ve, true);
      i(F) || (W = requestAnimationFrame(et));
    }
    function _t3() {
      if (ce(), m = null, L(R, null), L($, 0), L(F, false), !(typeof window > "u")) {
        cancelAnimationFrame(W), window.removeEventListener("pointermove", Ce, true), window.removeEventListener("pointerdown", Ne, true), window.removeEventListener("pointerup", De, true), window.removeEventListener("keydown", kt, true), window.removeEventListener("keyup", Ze, true);
        for (const H of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(H, Ve, true);
        Te.clear();
      }
    }
    yt(() => (e.at, e.pie, o(), mr(() => {
      L(I, [], true), L(Be, null), Ot();
    }), () => mr(_t3))), lc(() => {
      _t3(), ct();
    }), yt(() => {
      if (!i(F) || !i(me) || !e.at) return;
      const H = i(me), ge = i(we) ?? e.at, $e = i(se), st = requestAnimationFrame(() => {
        var _a, _b2;
        if (!m) return;
        const vt = (_a = i(x).labels) == null ? void 0 : _a.fit;
        if (vt && !i(q)) {
          const Rt = [
            ...H.querySelectorAll(".group[data-dir]")
          ].map((Dt) => {
            const xn = Dt.getBoundingClientRect(), b = Rc(Number(Dt.dataset.dir));
            return {
              left: xn.left - ge.x,
              right: xn.right - ge.x,
              top: xn.top - ge.y,
              bottom: xn.bottom - ge.y,
              dx: b.x,
              dy: b.y
            };
          }), Nt = typeof vt == "object" ? vt : {}, qt = ew(Rt, $e, i(Z), Nt);
          if (qt !== $e) {
            L(be, {
              pie: i(x),
              radius: qt
            });
            return;
          }
        }
        const it = [
          ...H.querySelectorAll(".group")
        ].map((Rt) => Rt.getBoundingClientRect());
        if (it.length) {
          const Rt = i(q) ? -1 / 0 : i(de), Nt = Math.round(Math.min(-Rt, ...it.map((Dt) => Dt.top - ge.y))), qt = Math.round(Math.max(Rt, ...it.map((Dt) => Dt.bottom - ge.y)));
          (Nt !== i(xe).top || qt !== i(xe).bottom) && L(xe, {
            top: Nt,
            bottom: qt
          }, true);
        }
        if (it.length && !i(ie).x && !i(ie).y && !Pt && typeof innerWidth == "number") {
          const Nt = (_b2 = H.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), Dt = g() && (!!i(x).note || Object.values(i(x).items).some((kn) => kn == null ? void 0 : kn.about)) ? [
            ...it,
            {
              left: ge.x,
              right: ge.x,
              top: ge.y + i(xe).bottom + i(_e3),
              bottom: ge.y + i(xe).bottom + i(_e3) + fe
            }
          ] : [
            ...it
          ];
          Nt && Dt.push({
            left: ge.x - Nt.width / 2,
            right: ge.x + Nt.width / 2,
            top: ge.y + i(xe).top - i(_e3) - Nt.height,
            bottom: ge.y + i(xe).top - i(_e3)
          });
          const xn = Math.min(...Dt.map((kn) => kn.left)), b = Math.max(...Dt.map((kn) => kn.right)), Bt = Math.min(...Dt.map((kn) => kn.top)), bn = Math.max(...Dt.map((kn) => kn.bottom)), Yn = xn < 4 ? 4 - xn : b > innerWidth - 4 ? innerWidth - 4 - b : 0, Jn = Bt < 4 ? 4 - Bt : bn > innerHeight - 4 ? innerHeight - 4 - bn : 0;
          if (Yn || Jn) {
            const kn = {
              x: Math.round(Yn),
              y: Math.round(Jn)
            };
            y() ? Xe(kn) : L(ie, kn, true);
            return;
          }
        }
        m.targets = [
          ...H.querySelectorAll("[data-target]")
        ].map((Rt) => {
          const Nt = Rt.getBoundingClientRect();
          return {
            id: Rt.dataset.target ?? "",
            x: Nt.left - ge.x,
            y: Nt.top - ge.y,
            w: Nt.width,
            h: Nt.height
          };
        });
      });
      return () => cancelAnimationFrame(st);
    });
    let Pt = false;
    function Xe(H) {
      Pt = true;
      const ge = performance.now(), $e = 180, st = (vt) => {
        const it = Math.min(1, (vt - ge) / $e), Rt = 1 - (1 - it) ** 3;
        L(ie, {
          x: Math.round(H.x * Rt),
          y: Math.round(H.y * Rt)
        }, true);
        const Nt = i(we);
        m && Nt && ze() && L(ee, {
          x: Nt.x + m.x,
          y: Nt.y + m.y
        }, true), it < 1 && m ? requestAnimationFrame(st) : Pt = false;
      };
      requestAnimationFrame(st);
    }
    const jt = (H, ge) => {
      var _a;
      return ((_a = H == null ? void 0 : H.pull) == null ? void 0 : _a.text) && i(R) === ge && i($) ? H.pull.text(i($)) : H == null ? void 0 : H.label;
    }, Vt = ve(() => {
      const H = i(R) && i(R) !== An ? Bn(i(x), i(R)) : void 0, ge = (H == null ? void 0 : H.pull) && i(x).shape.slices.find((vt) => {
        var _a;
        return vt.id === ((_a = i(R)) == null ? void 0 : _a.split(".")[0]);
      });
      if (!(H == null ? void 0 : H.pull) || !ge) return [];
      const { step: $e, most: st = 1 / 0 } = H.pull;
      return Array.from({
        length: Math.max(0, Math.min(st, Math.floor(i($)) + Math.ceil(120 / $e), 400) - 1)
      }, (vt, it) => {
        const Rt = Pe(ge.direction, i(D) + (it + 1) * $e), [Nt, qt] = [
          Pe(ge.direction + 90, 1).x,
          Pe(ge.direction + 90, 1).y
        ], Dt = (it + 2) % 10 && $e < 10 ? 4 : 9;
        return {
          x1: Rt.x - Nt * Dt,
          y1: Rt.y - qt * Dt,
          x2: Rt.x + Nt * Dt,
          y2: Rt.y + qt * Dt,
          passed: it + 2 <= i($)
        };
      });
    }), mt = ve(() => {
      var _a;
      const H = i(R) && i(R) !== An ? Bn(i(x), i(R)) : void 0, ge = ((_a = H == null ? void 0 : H.pull) == null ? void 0 : _a.smooth) && i(x).shape.slices.find(($e) => {
        var _a2;
        return $e.id === ((_a2 = i(R)) == null ? void 0 : _a2.split(".")[0]);
      });
      return !(H == null ? void 0 : H.pull) || !ge ? null : {
        a: Pe(ge.direction, i(te)),
        b: Pe(ge.direction, i($) <= 1 ? i(te) + (i(D) - i(te)) * i($) : i(D) + (i($) - 1) * H.pull.step)
      };
    });
    let Je = Q(null), Tt = Q(0);
    yt(() => {
      i(an), i(we), i(ie);
      const H = i(Je);
      if (!H || typeof innerWidth != "number") return;
      const ge = requestAnimationFrame(() => {
        const $e = H.getBoundingClientRect(), st = 4, vt = $e.left - i(Tt), it = $e.right - i(Tt);
        L(Tt, vt < st ? st - vt : it > innerWidth - st ? innerWidth - st - it : 0, true);
      });
      return () => cancelAnimationFrame(ge);
    });
    const Ft = ve(() => {
      var _a;
      return i(R) && i(R) !== An ? ((_a = Bn(i(x), i(R))) == null ? void 0 : _a.about) ?? "" : "";
    }), an = ve(() => i(Ft) || (i(R) ? "" : i(x).note ?? ""));
    function _n2(H) {
      var _a;
      const ge = Bn(i(x), H);
      !o() || !ge || ge.disabled || ((ge.info || ge.readout) && !ge.submenu ? ut(H) : (_a = e.onchoose) == null ? void 0 : _a.call(e, H, ge));
    }
    function cn(H) {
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
      }[H.anchor], $e = {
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
      }[H.justify], vt = H.flow === "up" || H.flow === "down" ? {
        start: "flex-start",
        middle: "center",
        end: "flex-end"
      }[H.anchor] : {
        first: "flex-start",
        top: "flex-start",
        middle: "center",
        bottom: "flex-end"
      }[H.justify];
      return {
        translate: `${ge[0]} ${$e[0]}`,
        origin: `${ge[1]} ${$e[1]}`,
        align: vt
      };
    }
    const Et = (H) => (H ?? "").replace(/\s*\n\s*/g, " "), Ee = (H) => H ? H.submenu ? ", submenu" : H.info || H.readout ? ", information" : H.disabled ? ", unavailable" : H.radio || H.checked !== void 0 ? H.checked ? ", checked" : ", not checked" : "" : "";
    let tt = Q("");
    function ut(H) {
      var _a;
      const ge = Bn(i(x), H), $e = [
        Et(ge == null ? void 0 : ge.label),
        ge == null ? void 0 : ge.about
      ].filter(Boolean).join(". ");
      L(tt, i(tt) === $e ? `${$e} ` : $e, true), (_a = e.onread) == null ? void 0 : _a.call(e, H, ge);
    }
    var nt = bw(), tn = xt(nt);
    {
      var nn = (H) => {
        const ge = ve(() => i(we) ?? e.at);
        var $e = gw();
        let st;
        var vt = S($e), it = S(vt), Rt = S(it), Nt = S(Rt);
        Lt(Nt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var qt = T(Nt);
        Lt(qt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Dt = T(qt);
        Lt(Dt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var xn = T(Dt);
        Lt(xn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), _(Rt), _(it);
        var b = T(it);
        {
          var Bt = (V) => {
            var ye = lw();
            ue(() => {
              re(ye, "r", i(pe)), re(ye, "fill", `url(#${Ye})`);
            }), z(V, ye);
          };
          Re(b, (V) => {
            i(q) || V(Bt);
          });
        }
        var bn = T(b);
        {
          var Yn = (V) => {
            var ye = qn(), Me = xt(ye);
            Qe(Me, 17, () => i(x).shape.slices, (dt) => dt.id, (dt, ot) => {
              const Yt = ve(() => i(x).items[i(ot).id]);
              var Ct = cw();
              ue((Gt) => {
                var _a;
                re(Ct, "d", Gt), re(Ct, "data-slot", i(ot).id), rt(Ct, 0, wr([
                  "hit",
                  {
                    off: !i(Yt) || i(ot).enabled === false || ((_a = i(Yt)) == null ? void 0 : _a.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => od(i(x).shape, i(ot), i(K))
              ]), oe("click", Ct, () => _n2(i(ot).id)), z(dt, Ct);
            }), z(V, ye);
          };
          Re(bn, (V) => {
            o() && !i(q) && V(Yn);
          });
        }
        var Jn = T(bn);
        {
          var kn = (V) => {
            var ye = uw();
            ue((Me) => re(ye, "d", Me), [
              () => od(i(x).shape, i(Ue), i(de))
            ]), z(V, ye);
          };
          Re(Jn, (V) => {
            i(Ue) && !i(q) && V(kn);
          });
        }
        var rn = T(Jn);
        Qe(rn, 17, () => i(q) ? [] : i(he), di, (V, ye) => {
          const Me = ve(() => Pe(i(ye), i(te))), dt = ve(() => Pe(i(ye), i(de)));
          var ot = dw();
          ue(() => {
            re(ot, "x1", i(Me).x), re(ot, "y1", i(Me).y), re(ot, "x2", i(dt).x), re(ot, "y2", i(dt).y);
          }), z(V, ot);
        });
        var Qn = T(rn);
        Qe(Qn, 17, () => i(Vt), di, (V, ye) => {
          var Me = hw();
          ue(() => {
            re(Me, "x1", i(ye).x1), re(Me, "y1", i(ye).y1), re(Me, "x2", i(ye).x2), re(Me, "y2", i(ye).y2), rt(Me, 0, wr([
              "notch",
              {
                passed: i(ye).passed
              }
            ]), "svelte-aa7qmt");
          }), z(V, Me);
        });
        var Dn = T(Qn);
        {
          var Fr = (V) => {
            var ye = fw();
            ue(() => {
              re(ye, "x1", i(mt).a.x), re(ye, "y1", i(mt).a.y), re(ye, "x2", i(mt).b.x), re(ye, "y2", i(mt).b.y);
            }), z(V, ye);
          };
          Re(Dn, (V) => {
            i(mt) && V(Fr);
          });
        }
        var yr = T(Dn);
        _(vt);
        var pt = T(vt, 2);
        Qe(pt, 17, () => i(x).shape.slices, (V) => V.id, (V, ye) => {
          const Me = ve(() => i(x).items[i(ye).id]);
          var dt = qn(), ot = xt(dt);
          {
            var Yt = (Ct) => {
              const Gt = ve(() => {
                var _a;
                return Q0(i(ye).direction, i(se), (_a = i(x).labels) == null ? void 0 : _a.rotate, {
                  ...M(),
                  ...i(x).labels,
                  ...i(Me).layout
                });
              }), Xt = ve(() => cn(i(Gt)));
              var Ln = pw();
              let un;
              var Cn = S(Ln);
              {
                var er = (lr) => {
                  t(lr, () => i(Me), () => i(ye).id, () => false);
                };
                Re(Cn, (lr) => {
                  i(Me).label && lr(er);
                });
              }
              var Wi = T(Cn, 2);
              Qe(Wi, 17, () => i(Me).list ?? [], di, (lr, da, vs) => {
                t(lr, () => i(da), () => `${i(ye).id}.${vs}`, () => true);
              }), _(Ln), ue(() => {
                rt(Ln, 1, wr([
                  "group",
                  `flow-${i(Gt).flow}`
                ]), "svelte-aa7qmt"), re(Ln, "data-dir", i(ye).direction), un = Lt(Ln, "", un, {
                  left: `${i(Gt).x ?? ""}px`,
                  top: `${i(Gt).y ?? ""}px`,
                  translate: i(Xt).translate,
                  "transform-origin": i(Xt).origin,
                  "align-items": i(q) ? "stretch" : i(Xt).align,
                  transform: i(Gt).rotate ? `rotate(${i(Gt).rotate}deg)` : void 0
                });
              }), z(Ct, Ln);
            };
            Re(ot, (Ct) => {
              var _a;
              i(Me) && (i(Me).label || ((_a = i(Me).list) == null ? void 0 : _a.length)) && Ct(Yt);
            });
          }
          z(V, dt);
        });
        var Kr = T(pt, 2);
        {
          var Tn = (V) => {
            var ye = mw();
            let Me;
            var dt = S(ye, true);
            _(ye), ue(() => {
              Me = Lt(ye, "", Me, {
                "--t": `${i(xe).top - i(_e3)}px`
              }), J(dt, i(x).label);
            }), z(V, ye);
          };
          Re(Kr, (V) => {
            v() && i(x).label && V(Tn);
          });
        }
        var Jr = T(Kr, 2);
        {
          var Zn = (V) => {
            var ye = vw();
            let Me;
            var dt = S(ye, true);
            _(ye), fn(ye, (ot) => L(Je, ot), () => i(Je)), ue(() => {
              rt(ye, 1, wr([
                "about",
                {
                  note: !i(Ft)
                }
              ]), "svelte-aa7qmt"), Me = Lt(ye, "", Me, {
                "--d": `${i(xe).bottom + i(_e3)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${i(Tt) ?? ""}px`
              }), J(dt, i(an));
            }), z(V, ye);
          };
          Re(Jr, (V) => {
            g() && i(an) && V(Zn);
          });
        }
        var xr = T(Jr, 2), Xs = S(xr, true);
        _(xr);
        var ms = T(xr, 2), N = S(ms, true);
        _(ms), _($e), fn($e, (V) => L(me, V), () => i(me)), ue((V, ye) => {
          rt($e, 1, wr([
            "pie",
            {
              pinned: o(),
              linear: i(q)
            }
          ]), "svelte-aa7qmt"), st = Lt($e, V, st, {
            left: `${i(ge).x ?? ""}px`,
            top: `${i(ge).y ?? ""}px`
          }), re($e, "aria-label", i(x).label ?? "Pie menu"), re(Rt, "id", Ye), re(Rt, "r", i(pe)), re(Nt, "stop-opacity", i(Le)), re(qt, "offset", 0.55 * i(se) / i(pe)), re(qt, "stop-opacity", i(Le)), re(Dt, "offset", i(G) / i(pe)), re(Dt, "stop-opacity", i(Se)), re(yr, "r", i(q) ? 0 : i(te)), rt(yr, 0, wr([
            "center",
            {
              current: i(R) === An,
              target: i(x).shape.center.target
            }
          ]), "svelte-aa7qmt"), J(Xs, ye), J(N, i(tt));
        }, [
          () => cd({
            ...e.colors,
            ...i(x).colors
          }),
          () => i(R) === An ? "Centre" : i(R) ? `${Et(jt(Bn(i(x), i(R)), i(R)))}${Ee(Bn(i(x), i(R)))}${i(Ft) ? `. ${i(Ft)}` : ""}` : ""
        ]), z(H, $e);
      };
      Re(tn, (H) => {
        e.at && i(F) && H(nn);
      });
    }
    var Pn = T(tn, 2);
    {
      var Nn = (H) => {
        var ge = yw();
        let $e;
        ue(() => $e = Lt(ge, "", $e, {
          left: `${i(ee).x ?? ""}px`,
          top: `${i(ee).y ?? ""}px`
        })), z(H, ge);
      };
      Re(Pn, (H) => {
        i(ee) && H(Nn);
      });
    }
    z(n, nt), wt();
  }
  pn([
    "click"
  ]);
  var ww = Kn('<rect height="1"></rect>'), _w = Kn('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function kw(n, e) {
    bt(e, true);
    let t = Mt(e, "hotX", 3, 0), r = Mt(e, "hotY", 3, 0), s = Mt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Mt(e, "scale", 3, 1), l = Mt(e, "dark", 3, "#000"), u = Mt(e, "light", 3, "#fff"), d = Q(Ht(s().x)), f = Q(Ht(s().y));
    const v = ve(() => {
      const m = [];
      return e.rows.forEach((A, I) => {
        let x = 0;
        for (; x < A.length; ) {
          const C = A[x];
          if (C !== "X" && C !== ".") {
            x++;
            continue;
          }
          let E = x;
          for (; E < A.length && A[E] === C; ) E++;
          m.push({
            x,
            y: I,
            w: E - x,
            dark: C === "X"
          }), x = E;
        }
      }), m;
    }), g = ve(() => Math.max(...e.rows.map((m) => m.length)));
    function y(m) {
      L(d, m.clientX, true), L(f, m.clientY, true);
    }
    var k = _w();
    Mn("pointermove", Yr, y), Mn("pointerdown", Yr, y);
    let M;
    Qe(k, 21, () => i(v), di, (m, A) => {
      var I = ww();
      ue(() => {
        re(I, "x", i(A).x), re(I, "y", i(A).y), re(I, "width", i(A).w), re(I, "fill", i(A).dark ? l() : u());
      }), z(m, I);
    }), _(k), ue(() => {
      re(k, "width", i(g) * o()), re(k, "height", e.rows.length * o()), re(k, "viewBox", `0 0 ${i(g) ?? ""} ${e.rows.length ?? ""}`), M = Lt(k, "", M, {
        left: `${i(d) - t() * o()}px`,
        top: `${i(f) - r() * o()}px`
      });
    }), z(n, k), wt();
  }
  const ud = {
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
  function Dr(n) {
    const e = Ri[n];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        ud[n]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${xc(e)}`,
        ud[n]
      ].filter(Boolean).join(`
`),
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const Xa = (n) => ((90 - n) % 360 + 360) % 360;
  function Sw() {
    const n = fs({
      count: 6,
      first: Xa(270),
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
    ].map(Dr)), e = fs({
      count: 6,
      first: Xa(270),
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
    ].map(Dr));
    return fs({
      count: 8,
      first: Xa(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Dr("road"),
      Dr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      Dr("wire"),
      Dr("rail"),
      Dr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Dr("eraser")
    ]);
  }
  var xw = X('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function Tw(n, e) {
    bt(e, true);
    let t = Q(null), r = Q(0), s = Q(0);
    yt(() => {
      if (In.text, In.x, In.y, !i(t) || !In.text) return;
      const d = i(t).getBoundingClientRect();
      L(r, Math.max(6, Math.min(innerWidth - d.width - 6, In.x - d.width / 2)), true), L(s, In.y + d.height > innerHeight - 6 ? Math.max(6, In.below - d.height - 6) : In.y, true);
    });
    var o = qn(), l = xt(o);
    {
      var u = (d) => {
        var f = xw();
        let v;
        var g = S(f, true);
        _(f), fn(f, (y) => L(t, y), () => i(t)), ue(() => {
          v = Lt(f, "", v, {
            left: `${i(r) ?? ""}px`,
            top: `${i(s) ?? ""}px`
          }), J(g, In.text);
        }), z(d, f);
      };
      Re(l, (d) => {
        In.text && d(u);
      });
    }
    z(n, o), wt();
  }
  const Vr = Ht({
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
  function Ho() {
    return mr(() => Vr.open++), () => {
      mr(() => Vr.open = Math.max(0, Vr.open - 1));
    };
  }
  const jo = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", Ew = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Hh = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), _r = (n) => (n < 0 ? "-$" : "$") + Ew.format(Math.abs(n)), bi = (n) => Hh.format(n), dd = (n) => (n > 0 ? "+" : "") + Hh.format(n), Aw = [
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
  ], Lc = (n, e) => `${Aw[n] ?? ""} ${e}`;
  var Mw = X('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), Pw = X('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), Cw = X('<button type="button" class="svelte-16u5g1o">Cancel</button>'), Rw = X('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Lw(n, e) {
    bt(e, true);
    const t = ve(Dh), r = ve(() => le.simPaused), s = () => void en.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      i(t).waiting && $h(), le.simPaused && s();
    }
    var l = Rw(), u = S(l);
    {
      var d = (_e3) => {
        var q = Mw();
        z(_e3, q);
      };
      Re(u, (_e3) => {
        i(t).waiting && _e3(d);
      });
    }
    var f = T(u, 2), v = T(S(f), 2), g = T(S(v), 2);
    It(g);
    var y = T(g, 2), k = S(y);
    _(y), _(v), _(f);
    var M = T(f, 2), m = T(S(M), 2);
    Qe(m, 16, () => Nh, (_e3) => _e3, (_e3, q) => {
      const fe = ve(() => i(t)[q]);
      var xe = Pw(), Pe = S(xe), he = S(Pe), Ue = S(he);
      _(he);
      var Ye = T(he, 2);
      It(Ye);
      var qe = T(Ye, 2), ae = S(qe);
      _(qe), _(Pe);
      var U = T(Pe, 2), ce = S(U);
      _(U), _(xe), ue((Y, Fe, Be, ht) => {
        J(Ue, `${I0[q] ?? ""}:`), On(Ye, Y), J(ae, `${Fe ?? ""}%`), J(ce, `${Be ?? ""} of ${ht ?? ""} requested`);
      }, [
        () => Math.round(i(fe).percent * 100),
        () => Math.round(i(fe).percent * 100),
        () => _r(i(fe).granted),
        () => _r(i(fe).requested)
      ]), oe("input", Ye, (Y) => Bh(q, Number(Y.currentTarget.value) / 100)), z(_e3, xe);
    }), _(M);
    var A = T(M, 2), I = T(S(A), 2), x = T(S(I), 2), C = S(x, true);
    _(x);
    var E = T(x, 4);
    let R;
    var F = S(E, true);
    _(E);
    var $ = T(E, 4), D = S($, true);
    _($);
    var W = T($, 4), me = S(W, true);
    _(W), _(I), _(A);
    var be = T(A, 2), Z = S(be), se = S(Z);
    It(se), hn(), _(Z);
    var K = T(Z, 2), te = S(K);
    It(te), hn(), _(K), _(be);
    var de = T(be, 2), G = S(de);
    {
      var pe = (_e3) => {
        var q = Cw();
        oe("click", q, function(...fe) {
          N0 == null ? void 0 : N0.apply(this, fe);
        }), z(_e3, q);
      };
      Re(G, (_e3) => {
        i(t).waiting && _e3(pe);
      });
    }
    var Se = T(G, 2), Le = S(Se, true);
    _(Se), _(de), _(l), ue((_e3, q, fe, xe) => {
      On(g, i(t).tax), J(k, `${i(t).tax ?? ""}%`), J(C, _e3), R = rt(E, 1, "", null, R, {
        negative: i(t).cashFlow < 0,
        positive: i(t).cashFlow > 0
      }), J(F, q), J(D, fe), J(me, xe), Fn(se, i(t).auto), Fn(te, i(r)), Se.disabled = !i(r) && !i(t).waiting, J(Le, i(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => _r(i(t).collected),
      () => _r(i(t).cashFlow),
      () => _r(i(t).previous),
      () => _r(i(t).current)
    ]), oe("input", g, (_e3) => Pc(Number(_e3.currentTarget.value))), oe("change", se, (_e3) => O0(_e3.currentTarget.checked)), oe("change", te, s), oe("click", Se, o), z(n, l), wt();
  }
  pn([
    "input",
    "change",
    "click"
  ]);
  const Ls = "/tmp/micropolis-scratch.cty";
  function jh(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function bo(n, e) {
    const t = jh(n);
    if (!e.saveFile(Ls)) throw new Error("the engine could not save the city");
    const r = t.readFile(Ls).slice();
    return t.unlink(Ls), r;
  }
  function Kl(n, e, t) {
    const r = jh(n);
    r.writeFile(Ls, t);
    const s = e.loadCity(Ls);
    return r.unlink(Ls), s;
  }
  const Iw = "micropolis", Vo = "cities";
  function Ow() {
    return new Promise((n, e) => {
      const t = indexedDB.open(Iw, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(Vo) || t.result.createObjectStore(Vo, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function ta(n, e) {
    const t = await Ow();
    try {
      return await new Promise((r, s) => {
        const o = e(t.transaction(Vo, n).objectStore(Vo));
        o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function Fw() {
    return (await ta("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function Nw(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await ta("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...s } = e;
    return s;
  }
  async function Ka(n) {
    return ta("readonly", (e) => e.get(n));
  }
  async function Dw(n) {
    await ta("readwrite", (e) => e.delete(n));
  }
  function ro(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const Bw = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Ic = Symbol.for("yaml.alias"), Jl = Symbol.for("yaml.document"), qr = Symbol.for("yaml.map"), Vh = Symbol.for("yaml.pair"), Sr = Symbol.for("yaml.scalar"), js = Symbol.for("yaml.seq"), ar = Symbol.for("yaml.node.type"), Vs = (n) => !!n && typeof n == "object" && n[ar] === Ic, Fi = (n) => !!n && typeof n == "object" && n[ar] === Jl, Ni = (n) => !!n && typeof n == "object" && n[ar] === qr, yn = (n) => !!n && typeof n == "object" && n[ar] === Vh, on = (n) => !!n && typeof n == "object" && n[ar] === Sr, Di = (n) => !!n && typeof n == "object" && n[ar] === js;
  function vn(n) {
    if (n && typeof n == "object") switch (n[ar]) {
      case qr:
      case js:
        return true;
    }
    return false;
  }
  function gn(n) {
    if (n && typeof n == "object") switch (n[ar]) {
      case Ic:
      case qr:
      case Sr:
      case js:
        return true;
    }
    return false;
  }
  const qh = (n) => (on(n) || vn(n)) && !!n.anchor, rs = Symbol("break visit"), $w = Symbol("skip children"), wi = Symbol("remove node");
  function qs(n, e) {
    const t = Uw(e);
    Fi(n) ? Ms(null, n.contents, t, Object.freeze([
      n
    ])) === wi && (n.contents = null) : Ms(null, n, t, Object.freeze([]));
  }
  qs.BREAK = rs;
  qs.SKIP = $w;
  qs.REMOVE = wi;
  function Ms(n, e, t, r) {
    const s = Ww(n, e, t, r);
    if (gn(s) || yn(s)) return zw(n, r, s), Ms(n, s, t, r);
    if (typeof s != "symbol") {
      if (vn(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const l = Ms(o, e.items[o], t, r);
          if (typeof l == "number") o = l - 1;
          else {
            if (l === rs) return rs;
            l === wi && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (yn(e)) {
        r = Object.freeze(r.concat(e));
        const o = Ms("key", e.key, t, r);
        if (o === rs) return rs;
        o === wi && (e.key = null);
        const l = Ms("value", e.value, t, r);
        if (l === rs) return rs;
        l === wi && (e.value = null);
      }
    }
    return s;
  }
  function Uw(n) {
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
  function Ww(n, e, t, r) {
    var _a, _b2, _c2, _d2, _e3;
    if (typeof t == "function") return t(n, e, r);
    if (Ni(e)) return (_a = t.Map) == null ? void 0 : _a.call(t, n, e, r);
    if (Di(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (yn(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (on(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Vs(e)) return (_e3 = t.Alias) == null ? void 0 : _e3.call(t, n, e, r);
  }
  function zw(n, e, t) {
    const r = e[e.length - 1];
    if (vn(r)) r.items[n] = t;
    else if (yn(r)) n === "key" ? r.key = t : r.value = t;
    else if (Fi(r)) r.contents = t;
    else {
      const s = Vs(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${s} parent`);
    }
  }
  const Hw = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, jw = (n) => n.replace(/[!,[\]{}]/g, (e) => Hw[e]);
  class $n {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, $n.defaultYaml, e), this.tags = Object.assign({}, $n.defaultTags, t);
    }
    clone() {
      const e = new $n(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new $n(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: $n.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, $n.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: $n.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, $n.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + jw(e.substring(r.length));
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
  $n.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  $n.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function Yh(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function Gh(n) {
    const e = /* @__PURE__ */ new Set();
    return qs(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function Xh(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function Vw(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let s = null;
    return {
      onAnchor: (o) => {
        t.push(o), s ?? (s = Gh(n));
        const l = Xh(e, s);
        return s.add(l), l;
      },
      setAnchors: () => {
        for (const o of t) {
          const l = r.get(o);
          if (typeof l == "object" && l.anchor && (on(l.node) || vn(l.node))) l.node.anchor = l.anchor;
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
  function ir(n, e, t) {
    if (Array.isArray(n)) return n.map((r, s) => ir(r, String(s), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !qh(n)) return n.toJSON(e, t);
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
  class Oc {
    constructor(e) {
      Object.defineProperty(this, ar, {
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
      }, u = ir(this, "", l);
      if (typeof s == "function") for (const { count: d, res: f } of l.anchors.values()) s(f, d);
      return typeof o == "function" ? Ps(o, {
        "": u
      }, "", u) : u;
    }
  }
  class Fc extends Oc {
    constructor(e) {
      super(Ic), this.source = e, Object.defineProperty(this, "tag", {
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
          (Vs(l) || qh(l)) && r.push(l);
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
        const d = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(d);
      }
      let u = r.get(l);
      if (u || (ir(l, null, t), u = r.get(l)), (u == null ? void 0 : u.res) === void 0) {
        const d = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(d);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = wo(s, l, r)), u.count * u.aliasCount > o)) {
        const d = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(d);
      }
      return u.res;
    }
    toString(e, t, r) {
      const s = `*${this.source}`;
      if (e) {
        if (Yh(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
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
    } else if (vn(e)) {
      let r = 0;
      for (const s of e.items) {
        const o = wo(n, s, t);
        o > r && (r = o);
      }
      return r;
    } else if (yn(e)) {
      const r = wo(n, e.key, t), s = wo(n, e.value, t);
      return Math.max(r, s);
    }
    return 1;
  }
  const Kh = (n) => !n || typeof n != "function" && typeof n != "object";
  class ft extends Oc {
    constructor(e) {
      super(Sr), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : ir(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  ft.BLOCK_FOLDED = "BLOCK_FOLDED";
  ft.BLOCK_LITERAL = "BLOCK_LITERAL";
  ft.PLAIN = "PLAIN";
  ft.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  ft.QUOTE_SINGLE = "QUOTE_SINGLE";
  const qw = "tag:yaml.org,2002:";
  function Yw(n, e, t) {
    if (e) {
      const r = t.filter((o) => o.tag === e), s = r.find((o) => !o.format) ?? r[0];
      if (!s) throw new Error(`Tag ${e} not found`);
      return s;
    }
    return t.find((r) => {
      var _a;
      return ((_a = r.identify) == null ? void 0 : _a.call(r, n)) && !r.format;
    });
  }
  function Pi(n, e, t) {
    var _a, _b2, _c2;
    if (Fi(n) && (n = n.contents), gn(n)) return n;
    if (yn(n)) {
      const g = (_b2 = (_a = t.schema[qr]).createNode) == null ? void 0 : _b2.call(_a, t.schema, null, t);
      return g.items.push(n), g;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: s, onTagObj: o, schema: l, sourceObjects: u } = t;
    let d;
    if (r && n && typeof n == "object") {
      if (d = u.get(n), d) return d.anchor ?? (d.anchor = s(n)), new Fc(d.anchor);
      d = {
        anchor: null,
        node: null
      }, u.set(n, d);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = qw + e.slice(2));
    let f = Yw(n, e, l.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const g = new ft(n);
        return d && (d.node = g), g;
      }
      f = n instanceof Map ? l[qr] : Symbol.iterator in Object(n) ? l[js] : l[qr];
    }
    o && (o(f), delete t.onTagObj);
    const v = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new ft(n);
    return e ? v.tag = e : f.default || (v.tag = f.tag), d && (d.node = v), v;
  }
  function qo(n, e, t) {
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
  class Jh extends Oc {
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
      return e && (t.schema = e), t.items = t.items.map((r) => gn(r) || yn(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (li(e)) this.add(t);
      else {
        const [r, ...s] = e, o = this.get(r, true);
        if (vn(o)) o.addIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, qo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const s = this.get(t, true);
      if (vn(s)) return s.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...s] = e, o = this.get(r, true);
      return s.length === 0 ? !t && on(o) ? o.value : o : vn(o) ? o.getIn(s, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!yn(t)) return false;
        const r = t.value;
        return r == null || e && on(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const s = this.get(t, true);
      return vn(s) ? s.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...s] = e;
      if (s.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (vn(o)) o.setIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, qo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
  }
  const Gw = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function Mr(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const ls = (n, e, t) => n.endsWith(`
`) ? Mr(t, e) : t.includes(`
`) ? `
` + Mr(t, e) : (n.endsWith(" ") ? "" : " ") + t, Qh = "flow", Ql = "block", _o = "quoted";
  function na(n, e, t = "flow", { indentAtStart: r, lineWidth: s = 80, minContentWidth: o = 20, onFold: l, onOverflow: u } = {}) {
    if (!s || s < 0) return n;
    s < o && (o = 0);
    const d = Math.max(1 + o, 1 + s - e.length);
    if (n.length <= d) return n;
    const f = [], v = {};
    let g = s - e.length;
    typeof r == "number" && (r > s - Math.max(2, o) ? f.push(0) : g = s - r);
    let y, k, M = false, m = -1, A = -1, I = -1;
    t === Ql && (m = hd(n, m, e.length), m !== -1 && (g = m + d));
    for (let C; C = n[m += 1]; ) {
      if (t === _o && C === "\\") {
        switch (A = m, n[m + 1]) {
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
        I = m;
      }
      if (C === `
`) t === Ql && (m = hd(n, m, e.length)), g = m + e.length + d, y = void 0;
      else {
        if (C === " " && k && k !== " " && k !== `
` && k !== "	") {
          const E = n[m + 1];
          E && E !== " " && E !== `
` && E !== "	" && (y = m);
        }
        if (m >= g) if (y) f.push(y), g = y + d, y = void 0;
        else if (t === _o) {
          for (; k === " " || k === "	"; ) k = C, C = n[m += 1], M = true;
          const E = m > I + 1 ? m - 2 : A - 1;
          if (v[E]) return n;
          f.push(E), v[E] = true, g = E + d, y = void 0;
        } else M = true;
      }
      k = C;
    }
    if (M && u && u(), f.length === 0) return n;
    l && l();
    let x = n.slice(0, f[0]);
    for (let C = 0; C < f.length; ++C) {
      const E = f[C], R = f[C + 1] || n.length;
      E === 0 ? x = `
${e}${n.slice(0, R)}` : (t === _o && v[E] && (x += `${n[E]}\\`), x += `
${e}${n.slice(E + 1, R)}`);
    }
    return x;
  }
  function hd(n, e, t) {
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
  const ra = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), sa = (n) => /^(%|---|\.\.\.)/m.test(n);
  function Xw(n, e, t) {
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
    const { implicitKey: r } = e, s = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (sa(n) ? "  " : "");
    let l = "", u = 0;
    for (let d = 0, f = t[d]; f; f = t[++d]) if (f === " " && t[d + 1] === "\\" && t[d + 2] === "n" && (l += t.slice(u, d) + "\\ ", d += 1, u = d, f = "\\"), f === "\\") switch (t[d + 1]) {
      case "u":
        {
          l += t.slice(u, d);
          const v = t.substr(d + 2, 4);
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
              v.substr(0, 2) === "00" ? l += "\\x" + v.substr(2) : l += t.substr(d, 6);
          }
          d += 5, u = d + 1;
        }
        break;
      case "n":
        if (r || t[d + 2] === '"' || t.length < s) d += 1;
        else {
          for (l += t.slice(u, d) + `

`; t[d + 2] === "\\" && t[d + 3] === "n" && t[d + 4] !== '"'; ) l += `
`, d += 2;
          l += o, t[d + 2] === " " && (l += "\\"), d += 1, u = d + 1;
        }
        break;
      default:
        d += 1;
    }
    return l = u ? l + t.slice(u) : t, r ? l : na(l, o, _o, ra(e, false));
  }
  function Zl(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return _i(n, e);
    const t = e.indent || (sa(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : na(r, t, Qh, ra(e, false));
  }
  function Cs(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = _i;
    else {
      const s = n.includes('"'), o = n.includes("'");
      s && !o ? r = Zl : o && !s ? r = _i : r = t ? Zl : _i;
    }
    return r(n, e);
  }
  let ec;
  try {
    ec = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    ec = /\n+(?!\n|$)/g;
  }
  function ko({ comment: n, type: e, value: t }, r, s, o) {
    const { blockQuote: l, commentString: u, lineWidth: d } = r.options;
    if (!l || /\n[\t ]+$/.test(t)) return Cs(t, r);
    const f = r.indent || (r.forceBlockIndent || sa(t) ? "  " : ""), v = l === "literal" ? true : l === "folded" || e === ft.BLOCK_FOLDED ? false : e === ft.BLOCK_LITERAL ? true : !Xw(t, d, f.length);
    if (!t) return v ? `|
` : `>
`;
    let g, y;
    for (y = t.length; y > 0; --y) {
      const R = t[y - 1];
      if (R !== `
` && R !== "	" && R !== " ") break;
    }
    let k = t.substring(y);
    const M = k.indexOf(`
`);
    M === -1 ? g = "-" : t === k || M !== k.length - 1 ? (g = "+", o && o()) : g = "", k && (t = t.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(ec, `$&${f}`));
    let m = false, A, I = -1;
    for (A = 0; A < t.length; ++A) {
      const R = t[A];
      if (R === " ") m = true;
      else if (R === `
`) I = A;
      else break;
    }
    let x = t.substring(0, I < A ? I + 1 : A);
    x && (t = t.substring(x.length), x = x.replace(/\n+/g, `$&${f}`));
    let E = (m ? f ? "2" : "1" : "") + g;
    if (n && (E += " " + u(n.replace(/ ?[\r\n]+/g, " ")), s && s()), !v) {
      const R = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let F = false;
      const $ = ra(r, true);
      l !== "folded" && e !== ft.BLOCK_FOLDED && ($.onOverflow = () => {
        F = true;
      });
      const D = na(`${x}${R}${k}`, f, Ql, $);
      if (!F) return `>${E}
${f}${D}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${E}
${f}${x}${t}${k}`;
  }
  function Kw(n, e, t, r) {
    const { type: s, value: o } = n, { actualString: l, implicitKey: u, indent: d, indentStep: f, inFlow: v } = e;
    if (u && o.includes(`
`) || v && /[[\]{},]/.test(o)) return Cs(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || v || !o.includes(`
`) ? Cs(o, e) : ko(n, e, t, r);
    if (!u && !v && s !== ft.PLAIN && o.includes(`
`)) return ko(n, e, t, r);
    if (sa(o)) {
      if (d === "") return e.forceBlockIndent = true, ko(n, e, t, r);
      if (u && d === f) return Cs(o, e);
    }
    const g = o.replace(/\n+/g, `$&
${d}`);
    if (l) {
      const y = (m) => {
        var _a;
        return m.default && m.tag !== "tag:yaml.org,2002:str" && ((_a = m.test) == null ? void 0 : _a.test(g));
      }, { compat: k, tags: M } = e.doc.schema;
      if (M.some(y) || (k == null ? void 0 : k.some(y))) return Cs(o, e);
    }
    return u ? g : na(g, d, Qh, ra(e, false));
  }
  function Nc(n, e, t, r) {
    const { implicitKey: s, inFlow: o } = e, l = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: u } = n;
    u !== ft.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(l.value) && (u = ft.QUOTE_DOUBLE);
    const d = (v) => {
      switch (v) {
        case ft.BLOCK_FOLDED:
        case ft.BLOCK_LITERAL:
          return s || o ? Cs(l.value, e) : ko(l, e, t, r);
        case ft.QUOTE_DOUBLE:
          return _i(l.value, e);
        case ft.QUOTE_SINGLE:
          return Zl(l.value, e);
        case ft.PLAIN:
          return Kw(l, e, t, r);
        default:
          return null;
      }
    };
    let f = d(u);
    if (f === null) {
      const { defaultKeyType: v, defaultStringType: g } = e.options, y = s && v || g;
      if (f = d(y), f === null) throw new Error(`Unsupported default string type ${y}`);
    }
    return f;
  }
  function Zh(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: Gw,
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
  function Jw(n, e) {
    var _a;
    if (e.tag) {
      const s = n.filter((o) => o.tag === e.tag);
      if (s.length > 0) return s.find((o) => o.format === e.format) ?? s[0];
    }
    let t, r;
    if (on(e)) {
      r = e.value;
      let s = n.filter((o) => {
        var _a2;
        return (_a2 = o.identify) == null ? void 0 : _a2.call(o, r);
      });
      if (s.length > 1) {
        const o = s.filter((l) => l.test);
        o.length > 0 && (s = o);
      }
      t = s.find((o) => o.format === e.format) ?? s.find((o) => !o.format);
    } else r = e, t = n.find((s) => s.nodeClass && r instanceof s.nodeClass);
    if (!t) {
      const s = ((_a = r == null ? void 0 : r.constructor) == null ? void 0 : _a.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${s} value`);
    }
    return t;
  }
  function Qw(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const s = [], o = (on(n) || vn(n)) && n.anchor;
    o && Yh(o) && (t.add(o), s.push(`&${o}`));
    const l = n.tag ?? (e.default ? null : e.tag);
    return l && s.push(r.directives.tagString(l)), s.join(" ");
  }
  function Us(n, e, t, r) {
    var _a;
    if (yn(n)) return n.toString(e, t, r);
    if (Vs(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a = e.resolvedAliases) == null ? void 0 : _a.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let s;
    const o = gn(n) ? n : e.doc.createNode(n, {
      onTagObj: (d) => s = d
    });
    s ?? (s = Jw(e.doc.schema.tags, o));
    const l = Qw(o, s, e);
    l.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + l.length + 1);
    const u = typeof s.stringify == "function" ? s.stringify(o, e, t, r) : on(o) ? Nc(o, e, t, r) : o.toString(e, t, r);
    return l ? on(o) || u[0] === "{" || u[0] === "[" ? `${l} ${u}` : `${l}
${e.indent}${u}` : u;
  }
  function Zw({ key: n, value: e }, t, r, s) {
    const { allNullValues: o, doc: l, indent: u, indentStep: d, options: { commentString: f, indentSeq: v, simpleKeys: g } } = t;
    let y = gn(n) && n.comment || null;
    if (g) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (vn(n) || !gn(n) && typeof n == "object") {
        const $ = "With simple keys, collection cannot be used as a key value";
        throw new Error($);
      }
    }
    let k = !g && (!n || y && e == null && !t.inFlow || vn(n) || (on(n) ? n.type === ft.BLOCK_FOLDED || n.type === ft.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !k && (g || !o),
      indent: u + d
    });
    let M = false, m = false, A = Us(n, t, () => M = true, () => m = true);
    if (!k && !t.inFlow && A.length > 1024) {
      if (g) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (t.inFlow) {
      if (o || e == null) return M && r && r(), A === "" ? "?" : k ? `? ${A}` : A;
    } else if (o && !g || e == null && k) return A = `? ${A}`, y && !M ? A += ls(A, t.indent, f(y)) : m && s && s(), A;
    M && (y = null), k ? (y && (A += ls(A, t.indent, f(y))), A = `? ${A}
${u}:`) : (A = `${A}:`, y && (A += ls(A, t.indent, f(y))));
    let I, x, C;
    gn(e) ? (I = !!e.spaceBefore, x = e.commentBefore, C = e.comment) : (I = false, x = null, C = null, e && typeof e == "object" && (e = l.createNode(e))), t.implicitKey = false, !k && !y && on(e) && (t.indentAtStart = A.length + 1), m = false, !v && d.length >= 2 && !t.inFlow && !k && Di(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let E = false;
    const R = Us(e, t, () => E = true, () => m = true);
    let F = " ";
    if (y || I || x) {
      if (F = I ? `
` : "", x) {
        const $ = f(x);
        F += `
${Mr($, t.indent)}`;
      }
      R === "" && !t.inFlow ? F === `
` && C && (F = `

`) : F += `
${t.indent}`;
    } else if (!k && vn(e)) {
      const $ = R[0], D = R.indexOf(`
`), W = D !== -1, me = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (W || !me) {
        let be = false;
        if (W && ($ === "&" || $ === "!")) {
          let Z = R.indexOf(" ");
          $ === "&" && Z !== -1 && Z < D && R[Z + 1] === "!" && (Z = R.indexOf(" ", Z + 1)), (Z === -1 || D < Z) && (be = true);
        }
        be || (F = `
${t.indent}`);
      }
    } else (R === "" || R[0] === `
`) && (F = "");
    return A += F + R, t.inFlow ? E && r && r() : C && !E ? A += ls(A, t.indent, f(C)) : m && s && s(), A;
  }
  function ef(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const so = "<<", Or = {
    identify: (n) => n === so || typeof n == "symbol" && n.description === so,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new ft(Symbol(so)), {
      addToJSMap: tf
    }),
    stringify: () => so
  }, e1 = (n, e) => (Or.identify(e) || on(e) && (!e.type || e.type === ft.PLAIN) && Or.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === Or.tag && t.default));
  function tf(n, e, t) {
    const r = nf(n, t);
    if (Di(r)) for (const s of r.items) Ja(n, e, s);
    else if (Array.isArray(r)) for (const s of r) Ja(n, e, s);
    else Ja(n, e, r);
  }
  function Ja(n, e, t) {
    const r = nf(n, t);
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
  function nf(n, e) {
    return n && Vs(e) ? e.resolve(n.doc, n) : e;
  }
  function rf(n, e, { key: t, value: r }) {
    if (gn(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (e1(n, t)) tf(n, e, r);
    else {
      const s = ir(t, "", n);
      if (e instanceof Map) e.set(s, ir(r, s, n));
      else if (e instanceof Set) e.add(s);
      else {
        const o = t1(t, s, n), l = ir(r, o, n);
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
  function t1(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (gn(n) && (t == null ? void 0 : t.doc)) {
      const r = Zh(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const s = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(s);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), ef(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return s;
    }
    return JSON.stringify(e);
  }
  function Dc(n, e, t) {
    const r = Pi(n, void 0, t), s = Pi(e, void 0, t);
    return new Wn(r, s);
  }
  class Wn {
    constructor(e, t = null) {
      Object.defineProperty(this, ar, {
        value: Vh
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return gn(t) && (t = t.clone(e)), gn(r) && (r = r.clone(e)), new Wn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return rf(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? Zw(this, e, t, r) : JSON.stringify(this);
    }
  }
  function sf(n, e, t) {
    return (e.inFlow ?? n.flow ? r1 : n1)(n, e, t);
  }
  function n1({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: s, itemIndent: o, onChompKeep: l, onComment: u }) {
    const { indent: d, options: { commentString: f } } = t, v = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let g = false;
    const y = [];
    for (let M = 0; M < e.length; ++M) {
      const m = e[M];
      let A = null;
      if (gn(m)) !g && m.spaceBefore && y.push(""), Yo(t, y, m.commentBefore, g), m.comment && (A = m.comment);
      else if (yn(m)) {
        const x = gn(m.key) ? m.key : null;
        x && (!g && x.spaceBefore && y.push(""), Yo(t, y, x.commentBefore, g));
      }
      g = false;
      let I = Us(m, v, () => A = null, () => g = true);
      A && (I += ls(I, o, f(A))), g && A && (g = false), y.push(r + I);
    }
    let k;
    if (y.length === 0) k = s.start + s.end;
    else {
      k = y[0];
      for (let M = 1; M < y.length; ++M) {
        const m = y[M];
        k += m ? `
${d}${m}` : `
`;
      }
    }
    return n ? (k += `
` + Mr(f(n), d), u && u()) : g && l && l(), k;
  }
  function r1({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: s, indentStep: o, flowCollectionPadding: l, options: { commentString: u } } = e;
    r += o;
    const d = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, v = 0;
    const g = [];
    for (let M = 0; M < n.length; ++M) {
      const m = n[M];
      let A = null;
      if (gn(m)) m.spaceBefore && g.push(""), Yo(e, g, m.commentBefore, false), m.comment && (A = m.comment);
      else if (yn(m)) {
        const x = gn(m.key) ? m.key : null;
        x && (x.spaceBefore && g.push(""), Yo(e, g, x.commentBefore, false), x.comment && (f = true));
        const C = gn(m.value) ? m.value : null;
        C ? (C.comment && (A = C.comment), C.commentBefore && (f = true)) : m.value == null && (x == null ? void 0 : x.comment) && (A = x.comment);
      }
      A && (f = true);
      let I = Us(m, d, () => A = null);
      f || (f = g.length > v || I.includes(`
`)), M < n.length - 1 ? I += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = g.reduce((x, C) => x + C.length + 2, 2) + (I.length + 2) > e.options.lineWidth)), f && (I += ",")), A && (I += ls(I, r, u(A))), g.push(I), v = g.length;
    }
    const { start: y, end: k } = t;
    if (g.length === 0) return y + k;
    if (!f) {
      const M = g.reduce((m, A) => m + A.length + 2, 2);
      f = e.options.lineWidth > 0 && M > e.options.lineWidth;
    }
    if (f) {
      let M = y;
      for (const m of g) M += m ? `
${o}${s}${m}` : `
`;
      return `${M}
${s}${k}`;
    } else return `${y}${l}${g.join(" ")}${l}${k}`;
  }
  function Yo({ indent: n, options: { commentString: e } }, t, r, s) {
    if (r && s && (r = r.replace(/^\n+/, "")), r) {
      const o = Mr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function cs(n, e) {
    const t = on(e) ? e.value : e;
    for (const r of n) if (yn(r) && (r.key === e || r.key === t || on(r.key) && r.key.value === t)) return r;
  }
  class sr extends Jh {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(qr, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: s, replacer: o } = r, l = new this(e), u = (d, f) => {
        if (typeof o == "function") f = o.call(t, d, f);
        else if (Array.isArray(o) && !o.includes(d)) return;
        (f !== void 0 || s) && l.items.push(Dc(d, f, r));
      };
      if (t instanceof Map) for (const [d, f] of t) u(d, f);
      else if (t && typeof t == "object") for (const d of Object.keys(t)) u(d, t[d]);
      return typeof e.sortMapEntries == "function" && l.items.sort(e.sortMapEntries), l;
    }
    add(e, t) {
      var _a;
      let r;
      yn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Wn(e, e == null ? void 0 : e.value) : r = new Wn(e.key, e.value);
      const s = cs(this.items, r.key), o = (_a = this.schema) == null ? void 0 : _a.sortMapEntries;
      if (s) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        on(s.value) && Kh(r.value) ? s.value.value = r.value : s.value = r.value;
      } else if (o) {
        const l = this.items.findIndex((u) => o(r, u) < 0);
        l === -1 ? this.items.push(r) : this.items.splice(l, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = cs(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a;
      const s = (_a = cs(this.items, e)) == null ? void 0 : _a.value;
      return (!t && on(s) ? s.value : s) ?? void 0;
    }
    has(e) {
      return !!cs(this.items, e);
    }
    set(e, t) {
      this.add(new Wn(e, t), true);
    }
    toJSON(e, t, r) {
      const s = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(s);
      for (const o of this.items) rf(t, s, o);
      return s;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const s of this.items) if (!yn(s)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), sf(this, e, {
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
    nodeClass: sr,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return Ni(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => sr.from(n, e, t)
  };
  class ps extends Jh {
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
      return !t && on(s) ? s.value : s;
    }
    has(e) {
      const t = io(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = io(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const s = this.items[r];
      on(s) && Kh(t) ? s.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let s = 0;
      for (const o of this.items) r.push(ir(o, String(s++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? sf(this, e, {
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
            const d = t instanceof Set ? u : String(l++);
            u = s.call(t, d, u);
          }
          o.items.push(Pi(u, void 0, r));
        }
      }
      return o;
    }
  }
  function io(n) {
    let e = on(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Gs = {
    collection: "seq",
    default: true,
    nodeClass: ps,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return Di(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => ps.from(n, e, t)
  }, ia = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Nc(n, e, t, r);
    }
  }, oa = {
    identify: (n) => n == null,
    createNode: () => new ft(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new ft(null),
    stringify: ({ source: n }, e) => typeof n == "string" && oa.test.test(n) ? n : e.options.nullStr
  }, Bc = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new ft(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Bc.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function gr({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
  const of = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: gr
  }, af = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : gr(n);
    }
  }, lf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new ft(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: gr
  }, aa = (n) => typeof n == "bigint" || Number.isInteger(n), $c = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function cf(n, e, t) {
    const { value: r } = n;
    return aa(r) && r >= 0 ? t + r.toString(e) : gr(n);
  }
  const uf = {
    identify: (n) => aa(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => $c(n, 2, 8, t),
    stringify: (n) => cf(n, 8, "0o")
  }, df = {
    identify: aa,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => $c(n, 0, 10, t),
    stringify: gr
  }, hf = {
    identify: (n) => aa(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => $c(n, 2, 16, t),
    stringify: (n) => cf(n, 16, "0x")
  }, s1 = [
    Ys,
    Gs,
    ia,
    oa,
    Bc,
    uf,
    df,
    hf,
    of,
    af,
    lf
  ];
  function fd(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const oo = ({ value: n }) => JSON.stringify(n), i1 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: oo
    },
    {
      identify: (n) => n == null,
      createNode: () => new ft(null),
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
      identify: fd,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => fd(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: oo
    }
  ], o1 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, a1 = [
    Ys,
    Gs
  ].concat(i1, o1), Uc = {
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
        let d = "";
        for (let f = 0; f < l.length; ++f) d += String.fromCharCode(l[f]);
        u = btoa(d);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = ft.BLOCK_LITERAL), e !== ft.QUOTE_DOUBLE) {
        const d = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / d), v = new Array(f);
        for (let g = 0, y = 0; g < f; ++g, y += d) v[g] = u.substr(y, d);
        u = v.join(e === ft.BLOCK_LITERAL ? `
` : " ");
      }
      return Nc({
        comment: n,
        type: e,
        value: u
      }, r, s, o);
    }
  };
  function ff(n, e) {
    if (Di(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!yn(r)) {
        if (Ni(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const s = r.items[0] || new Wn(new ft(null));
          if (r.commentBefore && (s.key.commentBefore = s.key.commentBefore ? `${r.commentBefore}
${s.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = s.value ?? s.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = s;
        }
        n.items[t] = yn(r) ? r : new Wn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function pf(n, e, t) {
    const { replacer: r } = t, s = new ps(n);
    s.tag = "tag:yaml.org,2002:pairs";
    let o = 0;
    if (e && Symbol.iterator in Object(e)) for (let l of e) {
      typeof r == "function" && (l = r.call(e, String(o++), l));
      let u, d;
      if (Array.isArray(l)) if (l.length === 2) u = l[0], d = l[1];
      else throw new TypeError(`Expected [key, value] tuple: ${l}`);
      else if (l && l instanceof Object) {
        const f = Object.keys(l);
        if (f.length === 1) u = f[0], d = l[u];
        else throw new TypeError(`Expected tuple with one key, not ${f.length} keys`);
      } else u = l;
      s.items.push(Dc(u, d, t));
    }
    return s;
  }
  const Wc = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: ff,
    createNode: pf
  };
  class Is extends ps {
    constructor() {
      super(), this.add = sr.prototype.add.bind(this), this.delete = sr.prototype.delete.bind(this), this.get = sr.prototype.get.bind(this), this.has = sr.prototype.has.bind(this), this.set = sr.prototype.set.bind(this), this.tag = Is.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const s of this.items) {
        let o, l;
        if (yn(s) ? (o = ir(s.key, "", t), l = ir(s.value, o, t)) : o = ir(s, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, l);
      }
      return r;
    }
    static from(e, t, r) {
      const s = pf(e, t, r), o = new this();
      return o.items = s.items, o;
    }
  }
  Is.tag = "tag:yaml.org,2002:omap";
  const zc = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: Is,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = ff(n, e), r = [];
      for (const { key: s } of t.items) on(s) && (r.includes(s.value) ? e(`Ordered maps must not include duplicate keys: ${s.value}`) : r.push(s.value));
      return Object.assign(new Is(), t);
    },
    createNode: (n, e, t) => Is.from(n, e, t)
  };
  function mf({ value: n, source: e }, t) {
    return e && (n ? vf : gf).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const vf = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new ft(true),
    stringify: mf
  }, gf = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new ft(false),
    stringify: mf
  }, l1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: gr
  }, c1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : gr(n);
    }
  }, u1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new ft(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: gr
  }, Bi = (n) => typeof n == "bigint" || Number.isInteger(n);
  function la(n, e, t, { intAsBigInt: r }) {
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
  function Hc(n, e, t) {
    const { value: r } = n;
    if (Bi(r)) {
      const s = r.toString(e);
      return r < 0 ? "-" + t + s.substr(1) : t + s;
    }
    return gr(n);
  }
  const d1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => la(n, 2, 2, t),
    stringify: (n) => Hc(n, 2, "0b")
  }, h1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => la(n, 1, 8, t),
    stringify: (n) => Hc(n, 8, "0")
  }, f1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => la(n, 0, 10, t),
    stringify: gr
  }, p1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => la(n, 2, 16, t),
    stringify: (n) => Hc(n, 16, "0x")
  };
  class Os extends sr {
    constructor(e) {
      super(e), this.tag = Os.tag;
    }
    add(e) {
      let t;
      yn(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Wn(e.key, null) : t = new Wn(e, null), cs(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = cs(this.items, e);
      return !t && yn(r) ? on(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = cs(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new Wn(e));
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
      if (t && Symbol.iterator in Object(t)) for (let l of t) typeof s == "function" && (l = s.call(t, l, l)), o.items.push(Dc(l, null, r));
      return o;
    }
  }
  Os.tag = "tag:yaml.org,2002:set";
  const jc = {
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
  function Vc(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, s = (l) => e ? BigInt(l) : Number(l), o = r.replace(/_/g, "").split(":").reduce((l, u) => l * s(60) + s(u), s(0));
    return t === "-" ? s(-1) * o : o;
  }
  function yf(n) {
    let { value: e } = n, t = (l) => l;
    if (typeof e == "bigint") t = (l) => BigInt(l);
    else if (isNaN(e) || !isFinite(e)) return gr(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const s = t(60), o = [
      e % s
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / s, o.unshift(e % s), e >= 60 && (e = (e - o[0]) / s, o.unshift(e))), r + o.map((l) => String(l).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const bf = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => Vc(n, t),
    stringify: yf
  }, wf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => Vc(n, false),
    stringify: yf
  }, ca = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(ca.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, s, o, l, u] = e.map(Number), d = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, s, o || 0, l || 0, u || 0, d);
      const v = e[8];
      if (v && v !== "Z") {
        let g = Vc(v, false);
        Math.abs(g) < 30 && (g *= 60), f -= 6e4 * g;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, pd = [
    Ys,
    Gs,
    ia,
    oa,
    vf,
    gf,
    d1,
    h1,
    f1,
    p1,
    l1,
    c1,
    u1,
    Uc,
    Or,
    zc,
    Wc,
    jc,
    bf,
    wf,
    ca
  ], md = /* @__PURE__ */ new Map([
    [
      "core",
      s1
    ],
    [
      "failsafe",
      [
        Ys,
        Gs,
        ia
      ]
    ],
    [
      "json",
      a1
    ],
    [
      "yaml11",
      pd
    ],
    [
      "yaml-1.1",
      pd
    ]
  ]), vd = {
    binary: Uc,
    bool: Bc,
    float: lf,
    floatExp: af,
    floatNaN: of,
    floatTime: wf,
    int: df,
    intHex: hf,
    intOct: uf,
    intTime: bf,
    map: Ys,
    merge: Or,
    null: oa,
    omap: zc,
    pairs: Wc,
    seq: Gs,
    set: jc,
    timestamp: ca
  }, m1 = {
    "tag:yaml.org,2002:binary": Uc,
    "tag:yaml.org,2002:merge": Or,
    "tag:yaml.org,2002:omap": zc,
    "tag:yaml.org,2002:pairs": Wc,
    "tag:yaml.org,2002:set": jc,
    "tag:yaml.org,2002:timestamp": ca
  };
  function Qa(n, e, t) {
    const r = md.get(e);
    if (r && !n) return t && !r.includes(Or) ? r.concat(Or) : r.slice();
    let s = r;
    if (!s) if (Array.isArray(n)) s = [];
    else {
      const o = Array.from(md.keys()).filter((l) => l !== "yaml11").map((l) => JSON.stringify(l)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) s = s.concat(o);
    else typeof n == "function" && (s = n(s.slice()));
    return t && (s = s.concat(Or)), s.reduce((o, l) => {
      const u = typeof l == "string" ? vd[l] : l;
      if (!u) {
        const d = JSON.stringify(l), f = Object.keys(vd).map((v) => JSON.stringify(v)).join(", ");
        throw new Error(`Unknown custom tag ${d}; use one of ${f}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const v1 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class qc {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: s, schema: o, sortMapEntries: l, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? Qa(e, "compat") : e ? Qa(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = s ? m1 : {}, this.tags = Qa(t, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, qr, {
        value: Ys
      }), Object.defineProperty(this, Sr, {
        value: ia
      }), Object.defineProperty(this, js, {
        value: Gs
      }), this.sortMapEntries = typeof l == "function" ? l : l === true ? v1 : null;
    }
    clone() {
      const e = Object.create(qc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function g1(n, e) {
    var _a;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const d = n.directives.toString(n);
      d ? (t.push(d), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const s = Zh(n, e), { commentString: o } = s.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const d = o(n.commentBefore);
      t.unshift(Mr(d, ""));
    }
    let l = false, u = null;
    if (n.contents) {
      if (gn(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const v = o(n.contents.commentBefore);
          t.push(Mr(v, ""));
        }
        s.forceBlockIndent = !!n.comment, u = n.contents.comment;
      }
      const d = u ? void 0 : () => l = true;
      let f = Us(n.contents, s, () => u = null, d);
      u && (f += ls(f, "", o(u))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(Us(n.contents, s));
    if ((_a = n.directives) == null ? void 0 : _a.docEnd) if (n.comment) {
      const d = o(n.comment);
      d.includes(`
`) ? (t.push("..."), t.push(Mr(d, ""))) : t.push(`... ${d}`);
    } else t.push("...");
    else {
      let d = n.comment;
      d && l && (d = d.replace(/^\n+/, "")), d && ((!l || u) && t[t.length - 1] !== "" && t.push(""), t.push(Mr(o(d), "")));
    }
    return t.join(`
`) + `
`;
  }
  class $i {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, ar, {
        value: Jl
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (l = this.directives.yaml.version)) : this.directives = new $n({
        version: l
      }), this.setSchema(l, r), this.contents = e === void 0 ? null : this.createNode(e, s, r);
    }
    clone() {
      const e = Object.create($i.prototype, {
        [ar]: {
          value: Jl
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
        const r = Gh(this);
        e.anchor = !t || r.has(t) ? Xh(t || "a", r) : t;
      }
      return new Fc(e.anchor);
    }
    createNode(e, t, r) {
      let s;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), s = t;
      else if (Array.isArray(t)) {
        const A = (x) => typeof x == "number" || x instanceof String || x instanceof Number, I = t.filter(A).map(String);
        I.length > 0 && (t = t.concat(I)), s = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: l, flow: u, keepUndefined: d, onTagObj: f, tag: v } = r ?? {}, { onAnchor: g, setAnchors: y, sourceObjects: k } = Vw(this, l || "a"), M = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: d ?? false,
        onAnchor: g,
        onTagObj: f,
        replacer: s,
        schema: this.schema,
        sourceObjects: k
      }, m = Pi(e, v, M);
      return u && vn(m) && (m.flow = true), y(), m;
    }
    createPair(e, t, r = {}) {
      const s = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new Wn(s, o);
    }
    delete(e) {
      return ks(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return li(e) ? this.contents == null ? false : (this.contents = null, true) : ks(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return vn(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return li(e) ? !t && on(this.contents) ? this.contents.value : this.contents : vn(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return vn(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return li(e) ? this.contents !== void 0 : vn(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = qo(this.schema, [
        e
      ], t) : ks(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      li(e) ? this.contents = t : this.contents == null ? this.contents = qo(this.schema, Array.from(e), t) : ks(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new $n({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new $n({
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
      else if (r) this.schema = new qc(Object.assign(r, t));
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
      }, d = ir(this.contents, t ?? "", u);
      if (typeof o == "function") for (const { count: f, res: v } of u.anchors.values()) o(v, f);
      return typeof l == "function" ? Ps(l, {
        "": d
      }, "", d) : d;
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
      return g1(this, e);
    }
  }
  function ks(n) {
    if (vn(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class _f extends Error {
    constructor(e, t, r, s) {
      super(), this.name = e, this.code = r, this.message = s, this.pos = t;
    }
  }
  class ci extends _f {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class y1 extends _f {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const gd = (n, e) => (t) => {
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
      const d = t.linePos[1];
      (d == null ? void 0 : d.line) === r && d.col > s && (u = Math.max(1, Math.min(d.col - s, 80 - o)));
      const f = " ".repeat(o) + "^".repeat(u);
      t.message += `:

${l}
${f}
`;
    }
  };
  function Ws(n, { flow: e, indicator: t, next: r, offset: s, onError: o, parentIndent: l, startOnNewline: u }) {
    let d = false, f = u, v = u, g = "", y = "", k = false, M = false, m = null, A = null, I = null, x = null, C = null, E = null, R = null;
    for (const D of n) switch (M && (D.type !== "space" && D.type !== "newline" && D.type !== "comma" && o(D.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), M = false), m && (f && D.type !== "comment" && D.type !== "newline" && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), m = null), D.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && D.source.includes("	") && (m = D), v = true;
        break;
      case "comment": {
        v || o(D, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const W = D.source.substring(1) || " ";
        g ? g += y + W : g = W, y = "", f = false;
        break;
      }
      case "newline":
        f ? g ? g += D.source : (!E || t !== "seq-item-ind") && (d = true) : y += D.source, f = true, k = true, (A || I) && (x = D), v = true;
        break;
      case "anchor":
        A && o(D, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), D.source.endsWith(":") && o(D.offset + D.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), A = D, R ?? (R = D.offset), f = false, v = false, M = true;
        break;
      case "tag": {
        I && o(D, "MULTIPLE_TAGS", "A node can have at most one tag"), I = D, R ?? (R = D.offset), f = false, v = false, M = true;
        break;
      }
      case t:
        (A || I) && o(D, "BAD_PROP_ORDER", `Anchors and tags must be after the ${D.source} indicator`), E && o(D, "UNEXPECTED_TOKEN", `Unexpected ${D.source} in ${e ?? "collection"}`), E = D, f = t === "seq-item-ind" || t === "explicit-key-ind", v = false;
        break;
      case "comma":
        if (e) {
          C && o(D, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), C = D, f = false, v = false;
          break;
        }
      default:
        o(D, "UNEXPECTED_TOKEN", `Unexpected ${D.type} token`), f = false, v = false;
    }
    const F = n[n.length - 1], $ = F ? F.offset + F.source.length : s;
    return M && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), m && (f && m.indent <= l || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: C,
      found: E,
      spaceBefore: d,
      comment: g,
      hasNewline: k,
      anchor: A,
      tag: I,
      newlineAfterProp: x,
      end: $,
      start: R ?? $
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
  function tc(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Ci(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function kf(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const s = typeof r == "function" ? r : (o, l) => o === l || on(o) && on(l) && o.value === l.value;
    return e.some((o) => s(o.key, t));
  }
  const yd = "All mapping items must start at the same column";
  function b1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a;
    const l = (o == null ? void 0 : o.nodeClass) ?? sr, u = new l(t.schema);
    t.atRoot && (t.atRoot = false);
    let d = r.offset, f = null;
    for (const v of r.items) {
      const { start: g, key: y, sep: k, value: M } = v, m = Ws(g, {
        indicator: "explicit-key-ind",
        next: y ?? (k == null ? void 0 : k[0]),
        offset: d,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      }), A = !m.found;
      if (A) {
        if (y && (y.type === "block-seq" ? s(d, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && s(d, "BAD_INDENT", yd)), !m.anchor && !m.tag && !k) {
          f = m.end, m.comment && (u.comment ? u.comment += `
` + m.comment : u.comment = m.comment);
          continue;
        }
        (m.newlineAfterProp || Ci(y)) && s(y ?? g[g.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a = m.found) == null ? void 0 : _a.indent) !== r.indent && s(d, "BAD_INDENT", yd);
      t.atKey = true;
      const I = m.end, x = y ? n(t, y, m, s) : e(t, I, g, null, m, s);
      t.schema.compat && tc(r.indent, y, s), t.atKey = false, kf(t, u.items, x) && s(I, "DUPLICATE_KEY", "Map keys must be unique");
      const C = Ws(k ?? [], {
        indicator: "map-value-ind",
        next: M,
        offset: x.range[2],
        onError: s,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (d = C.end, C.found) {
        A && ((M == null ? void 0 : M.type) === "block-map" && !C.hasNewline && s(d, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && m.start < C.found.offset - 1024 && s(x.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const E = M ? n(t, M, C, s) : e(t, d, k, null, C, s);
        t.schema.compat && tc(r.indent, M, s), d = E.range[2];
        const R = new Wn(x, E);
        t.options.keepSourceTokens && (R.srcToken = v), u.items.push(R);
      } else {
        A && s(x.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), C.comment && (x.comment ? x.comment += `
` + C.comment : x.comment = C.comment);
        const E = new Wn(x);
        t.options.keepSourceTokens && (E.srcToken = v), u.items.push(E);
      }
    }
    return f && f < d && s(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      d,
      f ?? d
    ], u;
  }
  function w1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    const l = (o == null ? void 0 : o.nodeClass) ?? ps, u = new l(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let d = r.offset, f = null;
    for (const { start: v, value: g } of r.items) {
      const y = Ws(v, {
        indicator: "seq-item-ind",
        next: g,
        offset: d,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!y.found) if (y.anchor || y.tag || g) (g == null ? void 0 : g.type) === "block-seq" ? s(y.end, "BAD_INDENT", "All sequence items must start at the same column") : s(d, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = y.end, y.comment && (u.comment = y.comment);
        continue;
      }
      const k = g ? n(t, g, y, s) : e(t, y.end, v, null, y, s);
      t.schema.compat && tc(r.indent, g, s), d = k.range[2], u.items.push(k);
    }
    return u.range = [
      r.offset,
      d,
      f ?? d
    ], u;
  }
  function Ui(n, e, t, r) {
    let s = "";
    if (n) {
      let o = false, l = "";
      for (const u of n) {
        const { source: d, type: f } = u;
        switch (f) {
          case "space":
            o = true;
            break;
          case "comment": {
            t && !o && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const v = d.substring(1) || " ";
            s ? s += l + v : s = v, l = "";
            break;
          }
          case "newline":
            s && (l += d), o = true;
            break;
          default:
            r(u, "UNEXPECTED_TOKEN", `Unexpected ${f} at node end`);
        }
        e += d.length;
      }
    }
    return {
      comment: s,
      offset: e
    };
  }
  const Za = "Block collections are not allowed within flow collections", el = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function _1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a;
    const l = r.start.source === "{", u = l ? "flow map" : "flow sequence", d = (o == null ? void 0 : o.nodeClass) ?? (l ? sr : ps), f = new d(t.schema);
    f.flow = true;
    const v = t.atRoot;
    v && (t.atRoot = false), t.atKey && (t.atKey = false);
    let g = r.offset + r.start.source.length;
    for (let A = 0; A < r.items.length; ++A) {
      const I = r.items[A], { start: x, key: C, sep: E, value: R } = I, F = Ws(x, {
        flow: u,
        indicator: "explicit-key-ind",
        next: C ?? (E == null ? void 0 : E[0]),
        offset: g,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!F.found) {
        if (!F.anchor && !F.tag && !E && !R) {
          A === 0 && F.comma ? s(F.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : A < r.items.length - 1 && s(F.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), F.comment && (f.comment ? f.comment += `
` + F.comment : f.comment = F.comment), g = F.end;
          continue;
        }
        !l && t.options.strict && Ci(C) && s(C, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (A === 0) F.comma && s(F.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (F.comma || s(F.start, "MISSING_CHAR", `Missing , between ${u} items`), F.comment) {
        let $ = "";
        e: for (const D of x) switch (D.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            $ = D.source.substring(1);
            break e;
          default:
            break e;
        }
        if ($) {
          let D = f.items[f.items.length - 1];
          yn(D) && (D = D.value ?? D.key), D.comment ? D.comment += `
` + $ : D.comment = $, F.comment = F.comment.substring($.length + 1);
        }
      }
      if (!l && !E && !F.found) {
        const $ = R ? n(t, R, F, s) : e(t, F.end, E, null, F, s);
        f.items.push($), g = $.range[2], el(R) && s($.range, "BLOCK_IN_FLOW", Za);
      } else {
        t.atKey = true;
        const $ = F.end, D = C ? n(t, C, F, s) : e(t, $, x, null, F, s);
        el(C) && s(D.range, "BLOCK_IN_FLOW", Za), t.atKey = false;
        const W = Ws(E ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: R,
          offset: D.range[2],
          onError: s,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (W.found) {
          if (!l && !F.found && t.options.strict) {
            if (E) for (const Z of E) {
              if (Z === W.found) break;
              if (Z.type === "newline") {
                s(Z, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            F.start < W.found.offset - 1024 && s(W.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else R && ("source" in R && ((_a = R.source) == null ? void 0 : _a[0]) === ":" ? s(R, "MISSING_CHAR", `Missing space after : in ${u}`) : s(W.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const me = R ? n(t, R, W, s) : W.found ? e(t, W.end, E, null, W, s) : null;
        me ? el(R) && s(me.range, "BLOCK_IN_FLOW", Za) : W.comment && (D.comment ? D.comment += `
` + W.comment : D.comment = W.comment);
        const be = new Wn(D, me);
        if (t.options.keepSourceTokens && (be.srcToken = I), l) {
          const Z = f;
          kf(t, Z.items, D) && s($, "DUPLICATE_KEY", "Map keys must be unique"), Z.items.push(be);
        } else {
          const Z = new sr(t.schema);
          Z.flow = true, Z.items.push(be);
          const se = (me ?? D).range;
          Z.range = [
            D.range[0],
            se[1],
            se[2]
          ], f.items.push(Z);
        }
        g = me ? me.range[2] : W.end;
      }
    }
    const y = l ? "}" : "]", [k, ...M] = r.end;
    let m = g;
    if ((k == null ? void 0 : k.source) === y) m = k.offset + k.source.length;
    else {
      const A = u[0].toUpperCase() + u.substring(1), I = v ? `${A} must end with a ${y}` : `${A} in block collection must be sufficiently indented and end with a ${y}`;
      s(g, v ? "MISSING_CHAR" : "BAD_INDENT", I), k && k.source.length !== 1 && M.unshift(k);
    }
    if (M.length > 0) {
      const A = Ui(M, m, t.options.strict, s);
      A.comment && (f.comment ? f.comment += `
` + A.comment : f.comment = A.comment), f.range = [
        r.offset,
        m,
        A.offset
      ];
    } else f.range = [
      r.offset,
      m,
      m
    ];
    return f;
  }
  function tl(n, e, t, r, s, o) {
    const l = t.type === "block-map" ? b1(n, e, t, r, o) : t.type === "block-seq" ? w1(n, e, t, r, o) : _1(n, e, t, r, o), u = l.constructor;
    return s === "!" || s === u.tagName ? (l.tag = u.tagName, l) : (s && (l.tag = s), l);
  }
  function k1(n, e, t, r, s) {
    var _a;
    const o = r.tag, l = o ? e.directives.tagName(o.source, (y) => s(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: k } = r, M = y && o ? y.offset > o.offset ? y : o : y ?? o;
      M && (!k || k.offset < M.offset) && s(M, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !l || l === "!" || l === sr.tagName && u === "map" || l === ps.tagName && u === "seq") return tl(n, e, t, s, l);
    let d = e.schema.tags.find((y) => y.tag === l && y.collection === u);
    if (!d) {
      const y = e.schema.knownTags[l];
      if ((y == null ? void 0 : y.collection) === u) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), d = y;
      else return y ? s(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${u} collection, but expects ${y.collection ?? "scalar"}`, true) : s(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${l}`, true), tl(n, e, t, s, l);
    }
    const f = tl(n, e, t, s, l, d), v = ((_a = d.resolve) == null ? void 0 : _a.call(d, f, (y) => s(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, g = gn(v) ? v : new ft(v);
    return g.range = f.range, g.tag = l, (d == null ? void 0 : d.format) && (g.format = d.format), g;
  }
  function S1(n, e, t) {
    const r = e.offset, s = x1(e, n.options.strict, t);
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
    const o = s.mode === ">" ? ft.BLOCK_FOLDED : ft.BLOCK_LITERAL, l = e.source ? T1(e.source) : [];
    let u = l.length;
    for (let m = l.length - 1; m >= 0; --m) {
      const A = l[m][1];
      if (A === "" || A === "\r") u = m;
      else break;
    }
    if (u === 0) {
      const m = s.chomp === "+" && l.length > 0 ? `
`.repeat(Math.max(1, l.length - 1)) : "";
      let A = r + s.length;
      return e.source && (A += e.source.length), {
        value: m,
        type: o,
        comment: s.comment,
        range: [
          r,
          A,
          A
        ]
      };
    }
    let d = e.indent + s.indent, f = e.offset + s.length, v = 0;
    for (let m = 0; m < u; ++m) {
      const [A, I] = l[m];
      if (I === "" || I === "\r") s.indent === 0 && A.length > d && (d = A.length);
      else {
        A.length < d && t(f + A.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), s.indent === 0 && (d = A.length), v = m, d === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += A.length + I.length + 1;
    }
    for (let m = l.length - 1; m >= u; --m) l[m][0].length > d && (u = m + 1);
    let g = "", y = "", k = false;
    for (let m = 0; m < v; ++m) g += l[m][0].slice(d) + `
`;
    for (let m = v; m < u; ++m) {
      let [A, I] = l[m];
      f += A.length + I.length + 1;
      const x = I[I.length - 1] === "\r";
      if (x && (I = I.slice(0, -1)), I && A.length < d) {
        const E = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - I.length - (x ? 2 : 1), "BAD_INDENT", E), A = "";
      }
      o === ft.BLOCK_LITERAL ? (g += y + A.slice(d) + I, y = `
`) : A.length > d || I[0] === "	" ? (y === " " ? y = `
` : !k && y === `
` && (y = `

`), g += y + A.slice(d) + I, y = `
`, k = true) : I === "" ? y === `
` ? g += `
` : y = `
` : (g += y + I, y = " ", k = false);
    }
    switch (s.chomp) {
      case "-":
        break;
      case "+":
        for (let m = u; m < l.length; ++m) g += `
` + l[m][0].slice(d);
        g[g.length - 1] !== `
` && (g += `
`);
        break;
      default:
        g += `
`;
    }
    const M = r + s.length + e.source.length;
    return {
      value: g,
      type: o,
      comment: s.comment,
      range: [
        r,
        M,
        M
      ]
    };
  }
  function x1({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: s } = e[0], o = s[0];
    let l = 0, u = "", d = -1;
    for (let y = 1; y < s.length; ++y) {
      const k = s[y];
      if (!u && (k === "-" || k === "+")) u = k;
      else {
        const M = Number(k);
        !l && M ? l = M : d === -1 && (d = n + y);
      }
    }
    d !== -1 && r(d, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${s}`);
    let f = false, v = "", g = s.length;
    for (let y = 1; y < e.length; ++y) {
      const k = e[y];
      switch (k.type) {
        case "space":
          f = true;
        case "newline":
          g += k.source.length;
          break;
        case "comment":
          t && !f && r(k, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), g += k.source.length, v = k.source.substring(1);
          break;
        case "error":
          r(k, "UNEXPECTED_TOKEN", k.message), g += k.source.length;
          break;
        default: {
          const M = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", M);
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
  function T1(n) {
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
  function E1(n, e, t) {
    const { offset: r, type: s, source: o, end: l } = n;
    let u, d;
    const f = (y, k, M) => t(r + y, k, M);
    switch (s) {
      case "scalar":
        u = ft.PLAIN, d = A1(o, f);
        break;
      case "single-quoted-scalar":
        u = ft.QUOTE_SINGLE, d = M1(o, f);
        break;
      case "double-quoted-scalar":
        u = ft.QUOTE_DOUBLE, d = P1(o, f);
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
    const v = r + o.length, g = Ui(l, v, e, t);
    return {
      value: d,
      type: u,
      comment: g.comment,
      range: [
        r,
        v,
        g.offset
      ]
    };
  }
  function A1(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Sf(n);
  }
  function M1(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Sf(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Sf(n) {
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
  function P1(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const s = n[r];
      if (!(s === "\r" && n[r + 1] === `
`)) if (s === `
`) {
        const { fold: o, offset: l } = C1(n, r);
        t += o, r = l;
      } else if (s === "\\") {
        let o = n[++r];
        const l = R1[o];
        if (l) t += l;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += L1(n, r + 1, u, e), r += u;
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
  function C1(n, e) {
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
  const R1 = {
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
  function L1(n, e, t, r) {
    const s = n.substr(e, t), l = s.length === t && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
    try {
      return String.fromCodePoint(l);
    } catch {
      const u = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function xf(n, e, t, r) {
    const { value: s, type: o, comment: l, range: u } = e.type === "block-scalar" ? S1(n, e, r) : E1(e, n.options.strict, r), d = t ? n.directives.tagName(t.source, (g) => r(t, "TAG_RESOLVE_FAILED", g)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[Sr] : d ? f = I1(n.schema, s, d, t, r) : e.type === "scalar" ? f = O1(n, s, e, r) : f = n.schema[Sr];
    let v;
    try {
      const g = f.resolve(s, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      v = on(g) ? g : new ft(g);
    } catch (g) {
      const y = g instanceof Error ? g.message : String(g);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), v = new ft(s);
    }
    return v.range = u, v.source = s, o && (v.type = o), d && (v.tag = d), f.format && (v.format = f.format), l && (v.comment = l), v;
  }
  function I1(n, e, t, r, s) {
    var _a;
    if (t === "!") return n[Sr];
    const o = [];
    for (const u of n.tags) if (!u.collection && u.tag === t) if (u.default && u.test) o.push(u);
    else return u;
    for (const u of o) if ((_a = u.test) == null ? void 0 : _a.test(e)) return u;
    const l = n.knownTags[t];
    return l && !l.collection ? (n.tags.push(Object.assign({}, l, {
      default: false,
      test: void 0
    })), l) : (s(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[Sr]);
  }
  function O1({ atKey: n, directives: e, schema: t }, r, s, o) {
    const l = t.tags.find((u) => {
      var _a;
      return (u.default === true || n && u.default === "key") && ((_a = u.test) == null ? void 0 : _a.test(r));
    }) || t[Sr];
    if (t.compat) {
      const u = t.compat.find((d) => {
        var _a;
        return d.default && ((_a = d.test) == null ? void 0 : _a.test(r));
      }) ?? t[Sr];
      if (l.tag !== u.tag) {
        const d = e.tagString(l.tag), f = e.tagString(u.tag), v = `Value may be parsed as either ${d} or ${f}`;
        o(s, "TAG_RESOLVE_FAILED", v, true);
      }
    }
    return l;
  }
  function F1(n, e, t) {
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
  const N1 = {
    composeNode: Tf,
    composeEmptyNode: Yc
  };
  function Tf(n, e, t, r) {
    const s = n.atKey, { spaceBefore: o, comment: l, anchor: u, tag: d } = t;
    let f, v = true;
    switch (e.type) {
      case "alias":
        f = D1(n, e, r), (u || d) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = xf(n, e, d, r), u && (f.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = k1(N1, n, e, t, r), u && (f.anchor = u.source.substring(1));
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
    return f ?? (f = Yc(n, e.offset, void 0, null, t, r)), u && f.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), s && n.options.stringKeys && (!on(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(d ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), l && (e.type === "scalar" && e.source === "" ? f.comment = l : f.commentBefore = l), n.options.keepSourceTokens && v && (f.srcToken = e), f;
  }
  function Yc(n, e, t, r, { spaceBefore: s, comment: o, anchor: l, tag: u, end: d }, f) {
    const v = {
      type: "scalar",
      offset: F1(e, t, r),
      indent: -1,
      source: ""
    }, g = xf(n, v, u, f);
    return l && (g.anchor = l.source.substring(1), g.anchor === "" && f(l, "BAD_ALIAS", "Anchor cannot be an empty string")), s && (g.spaceBefore = true), o && (g.comment = o, g.range[2] = d), g;
  }
  function D1({ options: n }, { offset: e, source: t, end: r }, s) {
    const o = new Fc(t.substring(1));
    o.source === "" && s(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && s(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const l = e + t.length, u = Ui(r, l, n.strict, s);
    return o.range = [
      e,
      l,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function B1(n, e, { offset: t, start: r, value: s, end: o }, l) {
    const u = Object.assign({
      _directives: e
    }, n), d = new $i(void 0, u), f = {
      atKey: false,
      atRoot: true,
      directives: d.directives,
      options: d.options,
      schema: d.schema
    }, v = Ws(r, {
      indicator: "doc-start",
      next: s ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: l,
      parentIndent: 0,
      startOnNewline: true
    });
    v.found && (d.directives.docStart = true, s && (s.type === "block-map" || s.type === "block-seq") && !v.hasNewline && l(v.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), d.contents = s ? Tf(f, s, v, l) : Yc(f, v.end, r, null, v, l);
    const g = d.contents.range[2], y = Ui(o, g, false, l);
    return y.comment && (d.comment = y.comment), d.range = [
      t,
      g,
      y.offset
    ], d;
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
  function bd(n) {
    var _a;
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
          ((_a = n[s + 1]) == null ? void 0 : _a[0]) !== "#" && (s += 1), t = false;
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
  class $1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, s, o) => {
        const l = ni(t);
        o ? this.warnings.push(new y1(l, r, s)) : this.errors.push(new ci(l, r, s));
      }, this.directives = new $n({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: s } = bd(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (s || e.directives.docStart || !o) e.commentBefore = r;
        else if (vn(o) && !o.flow && o.items.length > 0) {
          let l = o.items[0];
          yn(l) && (l = l.key);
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
        comment: bd(this.prelude).comment,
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
          const t = B1(this.options, this.directives, e, this.onError);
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
  const Ef = "\uFEFF", Af = "", Mf = "", nc = "";
  function U1(n) {
    switch (n) {
      case Ef:
        return "byte-order-mark";
      case Af:
        return "doc-mode";
      case Mf:
        return "flow-error-end";
      case nc:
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
  function dr(n) {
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
  const wd = new Set("0123456789ABCDEFabcdef"), W1 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), ao = new Set(",[]{}"), z1 = new Set(` ,[]{}
\r	`), nl = (n) => !n || z1.has(n);
  class H1 {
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
        if ((r === "---" || r === "...") && dr(this.buffer[e + 3])) return -1;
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
      if (e[0] === Ef && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield Af, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && dr(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !dr(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && dr(t)) {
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
          return yield* this.pushUntil(nl), "doc";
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
      if ((r !== -1 && r < this.indentNext && s[0] !== "#" || r === 0 && (s.startsWith("---") || s.startsWith("...")) && dr(s[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (s[0] === "]" || s[0] === "}"))) return this.flowLevel = 0, yield Mf, yield* this.parseLineStart();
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
          return yield* this.pushUntil(nl), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const l = this.charAt(1);
          if (this.flowKey || dr(l) || l === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => dr(t) || t === "#");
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
      return yield nc, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, s;
      for (; s = this.buffer[++r]; ) if (s === ":") {
        const o = this.buffer[r + 1];
        if (dr(o) || e && ao.has(o)) break;
        t = r;
      } else if (dr(s)) {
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
      return !s && !this.atEnd ? this.setNext("plain-scalar") : (yield nc, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(nl)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (dr(t) || e && ao.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !dr(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (W1.has(t)) t = this.buffer[++e];
        else if (t === "%" && wd.has(this.buffer[e + 1]) && wd.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class j1 {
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
  function _d(n) {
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
  function Pf(n) {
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
    var _a;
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
    for (; ((_a = n[++e]) == null ? void 0 : _a.type) === "space"; ) ;
    return n.splice(e, n.length);
  }
  function kd(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !Wr(e.start, "explicit-key-ind") && !Wr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Pf(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class V1 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new H1(), this.onNewLine = e;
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
      const t = U1(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && kd(t), r.type) {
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
          s && !s.sep && !s.value && s.start.length > 0 && _d(s.start) === -1 && (t.indent === 0 || s.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = s.start : r.items.push({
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
          _d(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
      var _a, _b2, _c2;
      const t = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (this.onKeyLine = false, t.value) {
            const r = "end" in t.value ? t.value.end : void 0;
            ((_a = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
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
            const d = t.sep[u];
            switch (d.type) {
              case "newline":
                l.push(u);
                break;
              case "space":
                break;
              case "comment":
                d.indent > e.indent && (l.length = 0);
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
            else if (Pf(t.key) && !Wr(t.sep, "newline")) {
              const l = Ss(t.start), u = t.key, d = t.sep;
              d.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: l,
                    key: u,
                    sep: d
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
      var _a, _b2, _c2;
      const t = e.items[e.items.length - 1];
      switch (this.type) {
        case "newline":
          if (t.value) {
            const r = "end" in t.value ? t.value.end : void 0;
            ((_a = Array.isArray(r) ? r[r.length - 1] : void 0) == null ? void 0 : _a.type) === "comment" ? r == null ? void 0 : r.push(this.sourceToken) : e.items.push({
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
          kd(e);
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
  function q1(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new j1() || null,
      prettyErrors: e
    };
  }
  function Y1(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = q1(e), s = new V1(t == null ? void 0 : t.addNewLine), o = new $1(e);
    let l = null;
    for (const u of o.compose(s.parse(n), true, n.length)) if (!l) l = u;
    else if (l.options.logLevel !== "silent") {
      l.errors.push(new ci(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (l.errors.forEach(gd(n, t)), l.warnings.forEach(gd(n, t))), l;
  }
  function Fs(n, e, t) {
    let r;
    const s = Y1(n, t);
    if (!s) return null;
    if (s.warnings.forEach((o) => ef(s.options.logLevel, o)), s.errors.length > 0) {
      if (s.options.logLevel !== "silent") throw s.errors[0];
      s.errors = [];
    }
    return s.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function rc(n, e, t) {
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
  const G1 = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function X1(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = G1[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function K1(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function J1(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, s] = K1(e), o = [], l = [];
    let u = 0;
    for (const [k, M] of n) {
      const m = t.encode(k), A = X1(M), I = new Uint8Array(30 + m.length), x = new DataView(I.buffer);
      x.setUint32(0, 67324752, true), x.setUint16(4, 20, true), x.setUint16(6, 2048, true), x.setUint16(8, 0, true), x.setUint16(10, r, true), x.setUint16(12, s, true), x.setUint32(14, A, true), x.setUint32(18, M.length, true), x.setUint32(22, M.length, true), x.setUint16(26, m.length, true), I.set(m, 30);
      const C = new Uint8Array(46 + m.length), E = new DataView(C.buffer);
      E.setUint32(0, 33639248, true), E.setUint16(4, 20, true), E.setUint16(6, 20, true), E.setUint16(8, 2048, true), E.setUint16(10, 0, true), E.setUint16(12, r, true), E.setUint16(14, s, true), E.setUint32(16, A, true), E.setUint32(20, M.length, true), E.setUint32(24, M.length, true), E.setUint16(28, m.length, true), E.setUint32(42, u, true), C.set(m, 46), o.push(I, M), l.push(C), u += I.length + M.length;
    }
    const d = l.reduce((k, M) => k + M.length, 0), f = new Uint8Array(22), v = new DataView(f.buffer);
    v.setUint32(0, 101010256, true), v.setUint16(8, n.length, true), v.setUint16(10, n.length, true), v.setUint32(12, d, true), v.setUint32(16, u, true);
    const g = new Uint8Array(u + d + f.length);
    let y = 0;
    for (const k of [
      ...o,
      ...l,
      f
    ]) g.set(k, y), y += k.length;
    return g;
  }
  const Cf = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function Q1(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function Z1(n) {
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
      const d = e.getUint16(s + 10, true), f = e.getUint32(s + 20, true), v = e.getUint16(s + 28, true), g = e.getUint16(s + 30, true), y = e.getUint16(s + 32, true), k = e.getUint32(s + 42, true), M = o.decode(n.subarray(s + 46, s + 46 + v)), m = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), A = n.subarray(m, m + f);
      M.endsWith("/") || (d === 0 ? l.set(M, A.slice()) : d === 8 && l.set(M, await Q1(A))), s += 46 + v + g + y;
    }
    return l;
  }
  const Rf = "MICROPOLIS-GAME.yml", Lf = "city.cty", If = "city.mop", Of = 27120, e_ = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, t_ = (n) => e_ + rc(n, {
    lineWidth: 100
  });
  function n_(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        Rf,
        r.encode(t_(n))
      ],
      [
        Lf,
        e.slice(0, Of)
      ],
      [
        If,
        e
      ],
      ...t
    ];
  }
  const rl = (n, e, t = []) => J1(n_(n, e, t));
  async function sl(n) {
    var _a, _b2;
    if (!Cf(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await Z1(n), t = e.get(Rf), r = t ? Fs(new TextDecoder().decode(t)) : null, s = e.get(((_a = r == null ? void 0 : r.city) == null ? void 0 : _a.tiles) ?? If) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Lf) ?? null;
    return {
      game: r,
      city: s,
      files: e
    };
  }
  const il = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, So = [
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
  ], ua = (n) => So.find((e) => e.id === n) ?? null;
  function r_(n, e) {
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
  const s_ = 0.5;
  function Sd(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, s = e & 255;
    return (255 << 24 | s << 16 | r << 8 | t) >>> 0;
  }
  const sc = "micropolis-map-overlay";
  function i_() {
    var _a, _b2;
    try {
      return ((_b2 = ua((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(sc))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const hr = Ht({
    id: i_()
  });
  function ui(n) {
    var _a;
    hr.id = ((_a = ua(n)) == null ? void 0 : _a.id) ?? "";
    try {
      hr.id ? localStorage.setItem(sc, hr.id) : localStorage.removeItem(sc);
    } catch {
    }
  }
  const o_ = "Micropolis City - Don Hopkins' Web Edition";
  function ic(n, e = crypto.randomUUID(), t) {
    var _a;
    const r = le, s = (_a = r.simulator) == null ? void 0 : _a.micropolis, o = r.mapCamera, l = {
      ...o ? {
        view: {
          panX: ol(o.panX),
          panY: ol(o.panY),
          zoom: ol(o.zoom, 4)
        }
      } : {},
      tool: zt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: hr.id || void 0,
      panels: JSON.parse(C0()),
      tool_palette: {
        shown: mn.shown,
        width: mn.width
      }
    }, u = r.messageLog.slice(-500).map((d) => ({
      year: d.year,
      month: d.month,
      index: d.index,
      text: Bs(d.index),
      ...d.x >= 0 && d.y >= 0 ? {
        x: d.x,
        y: d.y
      } : {},
      ...d.important ? {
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
      saved_by: o_,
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
  const ol = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Ff(n) {
    const e = n.ui ?? {}, t = le.simulator;
    if (e.panels) try {
      R0(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== mn.shown && go(), Ts(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), fc(e.tile_set)), e.overlay !== void 0 && ui(e.overlay ?? ""), e.tool && zt.setActiveTool(e.tool), e.speed && Hs(e.speed).id === e.speed && en.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && le.setMapCamera(e.view);
  }
  var a_ = X('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), l_ = X("<dt>Score</dt><dd> </dd>", 1), c_ = X("<dt>Level</dt><dd> </dd>", 1), u_ = X("<dt>Speed</dt><dd> </dd>", 1), d_ = X("<dt>Tile set</dt><dd> </dd>", 1), h_ = X("<dt>Overlay</dt><dd> </dd>", 1), f_ = X("<dt>Messages</dt><dd> </dd>", 1), p_ = X("<!> <!> <!> <!> <!> <!>", 1), m_ = X('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), v_ = X('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), g_ = X('<p class="none">No games saved yet.</p>'), y_ = X("<option> </option>"), b_ = X("<option> </option>"), w_ = X('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), __ = X('<p class="note svelte-1m9rd6u" role="status"> </p>'), k_ = X('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function S_(n, e) {
    bt(e, true);
    let t = Q(Ht([])), r = Q(""), s = Q(null), o = Q(null), l = Q("");
    const u = () => le.attachedSimulator, d = ve(() => {
      var _a;
      return (((_a = u()) == null ? void 0 : _a.cityFileNames) ?? []).map((ie) => {
        const we = ie.split("/").pop().replace(/\.cty$/, ""), ee = we.startsWith("scenario_"), Ge = we.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (We) => We.toUpperCase());
        return {
          path: ie,
          name: Ge,
          scenario: ee
        };
      }).sort((ie, we) => Number(we.scenario) - Number(ie.scenario) || ie.name.localeCompare(we.name));
    }), f = ve(() => i(d).filter((ie) => ie.scenario)), v = ve(() => i(d).filter((ie) => !ie.scenario));
    async function g() {
      try {
        L(t, await Fw(), true);
      } catch {
        L(s, "This browser will not keep cities.");
      }
    }
    vr(() => {
      g(), L(r, le.cityName || "", true);
    });
    function y(ie, we) {
      const ee = u();
      ee && (we && ee.micropolis && ee.micropolis.setCityName(we), ee.syncMapViews(), ee.render(), le.syncFromEngine(), le.poke.bumpMap(), L(r, le.cityName || i(r), true), L(s, `Loaded ${ie}.`));
    }
    let k = null;
    const M = () => i(r).trim() || le.cityName || "My City";
    function m() {
      const ie = M(), we = ic(ie, k == null ? void 0 : k.id, k);
      return k = we, we;
    }
    function A(ie, we) {
      const ee = new Set(i(t).filter((ze) => ze.id !== we).map((ze) => ze.name.toLowerCase()));
      if (!ee.has(ie.toLowerCase())) return ie;
      const Ge = ie.replace(/\s+\d+$/, "");
      let We = 2;
      for (; ee.has(`${Ge} ${We}`.toLowerCase()); ) We++;
      return `${Ge} ${We}`;
    }
    async function I(ie) {
      const we = u();
      if (!(we == null ? void 0 : we.micropolis) || !we.micropolisengine) return;
      const ee = we.micropolis, Ge = ie ? ie.name : A(M()), We = {
        ...m(),
        name: Ge
      }, ze = await Nw({
        ...ie ? {
          id: ie.id
        } : {},
        name: Ge,
        year: le.cityYear,
        month: le.cityMonth,
        population: Number(ee.cityPop),
        funds: Number(ee.totalFunds),
        bytes: rl(We, bo(we.micropolisengine, ee))
      });
      L(s, ie ? `Saved over ${Ge}.` : `Saved ${Ge} in this browser.`, true), await g(), await F(ze.id);
    }
    const x = () => I();
    let C = Q(null), E = Q(null);
    const R = ve(() => i(t).find((ie) => ie.id === i(C)) ?? null);
    async function F(ie) {
      L(C, ie, true), L(E, null);
      const we = await Ka(ie);
      !we || i(C) !== ie || L(E, we.game ? Fs(we.game) : (await sl(we.bytes)).game, true);
    }
    async function $() {
      var _a;
      if (!i(C)) return;
      const ie = (_a = i(R)) == null ? void 0 : _a.name;
      await Dw(i(C)), L(C, null), L(E, null), await g(), L(s, `Deleted ${ie}.`);
    }
    async function D(ie) {
      const we = u(), ee = await Ka(ie);
      if (!(we == null ? void 0 : we.micropolis) || !we.micropolisengine || !ee) return;
      const Ge = await sl(ee.bytes), We = Ge.game ?? (ee.game ? Fs(ee.game) : null);
      if (!Ge.city || !Kl(we.micropolisengine, we.micropolis, Ge.city)) {
        L(s, `Could not load ${ee.name}.`);
        return;
      }
      y(ee.name, ee.name), W(We);
    }
    function W(ie) {
      k = ie, ie && Ff(ie);
    }
    async function me(ie) {
      const we = await Ka(ie);
      we && (Cf(we.bytes) ? ro(we.bytes, il(we.name)) : ro(rl(we.game ? Fs(we.game) : ic(we.name), we.bytes), il(we.name)));
    }
    function be() {
      const ie = u();
      !(ie == null ? void 0 : ie.micropolis) || !ie.micropolisengine || ro(bo(ie.micropolisengine, ie.micropolis).slice(0, Of), Bw(M()));
    }
    function Z() {
      const ie = u();
      !(ie == null ? void 0 : ie.micropolis) || !ie.micropolisengine || ro(rl(m(), bo(ie.micropolisengine, ie.micropolis)), il(M()));
    }
    async function se(ie) {
      var _a;
      const we = u();
      if (!ie || !(we == null ? void 0 : we.micropolis) || !we.micropolisengine) return;
      let ee;
      try {
        ee = await sl(new Uint8Array(await ie.arrayBuffer()));
      } catch {
        L(s, `${ie.name} is not a city or a game.`);
        return;
      }
      const Ge = ((_a = ee.game) == null ? void 0 : _a.name) ?? ie.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!ee.city || !Kl(we.micropolisengine, we.micropolis, ee.city)) {
        L(s, `${ie.name} is not a city or a game.`);
        return;
      }
      y(ie.name, Ge), W(ee.game);
    }
    function K(ie) {
      const we = u();
      if (!(we == null ? void 0 : we.micropolis) || !ie) return;
      const ee = i(d).find((We) => We.path === ie), Ge = ee ? ee.scenario ? `the ${ee.name} scenario` : ee.name : ie;
      k = null, we.micropolis.loadCity(ie) ? y(Ge, ee == null ? void 0 : ee.name) : L(s, `Could not load ${ie}.`), L(l, "");
    }
    async function te() {
      k = null, await en.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var de = k_(), G = S(de), pe = T(S(G), 2), Se = S(pe), Le = T(S(Se), 2);
    It(Le), _(Se);
    var _e3 = T(Se, 2), q = S(_e3), fe = T(q, 2), xe = T(fe, 2), Pe = T(xe, 2);
    _(_e3);
    var he = T(_e3, 2);
    fn(he, (ie) => L(o, ie), () => i(o)), _(pe), _(G);
    var Ue = T(G, 2), Ye = T(S(Ue), 2);
    {
      var qe = (ie) => {
        var we = v_(), ee = xt(we);
        Qe(ee, 21, () => i(t), (ze) => ze.id, (ze, lt) => {
          var ct = a_(), ne = S(ct);
          let Ce;
          var Ve = S(ne), Ke = S(Ve, true);
          _(Ve);
          var Ne = T(Ve, 2), De = S(Ne);
          _(Ne), _(ne), _(ct), ue((Te, Ae, Ze) => {
            Ce = rt(ne, 1, "open svelte-1m9rd6u", null, Ce, {
              selected: i(C) === i(lt).id
            }), re(ne, "aria-selected", i(C) === i(lt).id), J(Ke, i(lt).name), J(De, `${Te ?? ""} \xB7 pop. ${Ae ?? ""} \xB7 ${Ze ?? ""}`);
          }, [
            () => Lc(i(lt).month, i(lt).year),
            () => bi(i(lt).population),
            () => _r(i(lt).funds)
          ]), oe("click", ne, () => F(i(lt).id)), oe("dblclick", ne, () => D(i(lt).id)), z(ze, ct);
        }), _(ee);
        var Ge = T(ee, 2);
        {
          var We = (ze) => {
            var lt = m_(), ct = S(lt), ne = T(S(ct), 2), Ce = S(ne, true);
            _(ne);
            var Ve = T(ne, 2);
            {
              var Ke = (kt) => {
                const et = ve(() => i(E));
                var Ot = p_(), _t3 = xt(Ot);
                {
                  var Pt = (Et) => {
                    var Ee = l_(), tt = T(xt(Ee)), ut = S(tt, true);
                    _(tt), ue((nt) => J(ut, nt), [
                      () => bi(i(et).city.score)
                    ]), z(Et, Ee);
                  };
                  Re(_t3, (Et) => {
                    i(et).city.score !== void 0 && Et(Pt);
                  });
                }
                var Xe = T(_t3, 2);
                {
                  var jt = (Et) => {
                    var Ee = c_(), tt = T(xt(Ee)), ut = S(tt, true);
                    _(tt), ue((nt) => J(ut, nt), [
                      () => {
                        var _a;
                        return ((_a = Bo.find((nt) => nt.value === i(et).city.level)) == null ? void 0 : _a.label) ?? i(et).city.level;
                      }
                    ]), z(Et, Ee);
                  };
                  Re(Xe, (Et) => {
                    i(et).city.level !== void 0 && Et(jt);
                  });
                }
                var Vt = T(Xe, 2);
                {
                  var mt = (Et) => {
                    var Ee = u_(), tt = T(xt(Ee)), ut = S(tt);
                    _(tt), ue((nt) => J(ut, `${nt ?? ""}${i(et).ui.paused ? ", paused" : ""}`), [
                      () => Hs(i(et).ui.speed).label
                    ]), z(Et, Ee);
                  };
                  Re(Vt, (Et) => {
                    var _a;
                    ((_a = i(et).ui) == null ? void 0 : _a.speed) && Et(mt);
                  });
                }
                var Je = T(Vt, 2);
                {
                  var Tt = (Et) => {
                    var Ee = d_(), tt = T(xt(Ee)), ut = S(tt, true);
                    _(tt), ue(() => {
                      var _a;
                      return J(ut, ((_a = fr[i(et).ui.tile_set]) == null ? void 0 : _a.label) ?? i(et).ui.tile_set);
                    }), z(Et, Ee);
                  };
                  Re(Je, (Et) => {
                    var _a;
                    ((_a = i(et).ui) == null ? void 0 : _a.tile_set) !== void 0 && Et(Tt);
                  });
                }
                var Ft = T(Je, 2);
                {
                  var an = (Et) => {
                    var Ee = h_(), tt = T(xt(Ee)), ut = S(tt, true);
                    _(tt), ue((nt) => J(ut, nt), [
                      () => {
                        var _a;
                        return ((_a = ua(i(et).ui.overlay)) == null ? void 0 : _a.label) ?? i(et).ui.overlay;
                      }
                    ]), z(Et, Ee);
                  };
                  Re(Ft, (Et) => {
                    var _a;
                    ((_a = i(et).ui) == null ? void 0 : _a.overlay) && Et(an);
                  });
                }
                var _n2 = T(Ft, 2);
                {
                  var cn = (Et) => {
                    var Ee = f_(), tt = T(xt(Ee)), ut = S(tt, true);
                    _(tt), ue((nt) => J(ut, nt), [
                      () => bi(i(et).messages.length)
                    ]), z(Et, Ee);
                  };
                  Re(_n2, (Et) => {
                    var _a;
                    ((_a = i(et).messages) == null ? void 0 : _a.length) && Et(cn);
                  });
                }
                z(kt, Ot);
              };
              Re(Ve, (kt) => {
                i(E) && kt(Ke);
              });
            }
            _(ct);
            var Ne = T(ct, 2), De = S(Ne), Te = T(De, 2), Ae = T(Te, 2), Ze = T(Ae, 2);
            _(Ne), _(lt), ue((kt) => {
              J(Ce, kt), re(Te, "title", `Save the game as it is now over ${i(R).name ?? ""}`);
            }, [
              () => new Date(i(R).savedAt).toLocaleString()
            ]), oe("click", De, () => D(i(R).id)), oe("click", Te, () => I(i(R))), oe("click", Ae, () => me(i(R).id)), oe("click", Ze, $), z(ze, lt);
          };
          Re(Ge, (ze) => {
            i(R) && ze(We);
          });
        }
        z(ie, we);
      }, ae = (ie) => {
        var we = g_();
        z(ie, we);
      };
      Re(Ye, (ie) => {
        i(t).length ? ie(qe) : ie(ae, -1);
      });
    }
    _(Ue);
    var U = T(Ue, 2), ce = T(S(U), 2), Y = S(ce);
    Xm(Y, () => {
      var ie = S(Y), we = w_(), ee = xt(we);
      ee.value = ee.__value = "";
      var Ge = T(ee);
      Qe(Ge, 21, () => i(f), (ze) => ze.path, (ze, lt) => {
        var ct = y_(), ne = S(ct, true);
        _(ct);
        var Ce = {};
        ue(() => {
          J(ne, i(lt).name), Ce !== (Ce = i(lt).path) && (ct.value = (ct.__value = i(lt).path) ?? "");
        }), z(ze, ct);
      }), _(Ge);
      var We = T(Ge, 2);
      Qe(We, 21, () => i(v), (ze) => ze.path, (ze, lt) => {
        var ct = b_(), ne = S(ct, true);
        _(ct);
        var Ce = {};
        ue(() => {
          J(ne, i(lt).name), Ce !== (Ce = i(lt).path) && (ct.value = (ct.__value = i(lt).path) ?? "");
        }), z(ze, ct);
      }), _(We), z(ie, we);
    });
    var Fe = T(Y, 2);
    _(ce), _(U);
    var Be = T(U, 2);
    {
      var ht = (ie) => {
        var we = __(), ee = S(we, true);
        _(we), ue(() => J(ee, i(s))), z(ie, we);
      };
      Re(Be, (ie) => {
        i(s) && ie(ht);
      });
    }
    _(de), ue(() => re(Le, "placeholder", le.cityName || "My City")), Wd(Le, () => i(r), (ie) => L(r, ie)), oe("click", q, x), oe("click", fe, be), oe("click", xe, Z), oe("click", Pe, () => {
      var _a;
      return (_a = i(o)) == null ? void 0 : _a.click();
    }), oe("change", he, (ie) => {
      var _a;
      return se((_a = ie.currentTarget.files) == null ? void 0 : _a[0]);
    }), oe("change", Y, () => K(i(l))), Ym(Y, () => i(l), (ie) => L(l, ie)), oe("click", Fe, te), z(n, de), wt();
  }
  pn([
    "click",
    "change",
    "dblclick"
  ]);
  const Ns = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, x_ = {
    21: Ns.monster,
    22: Ns.tornado,
    41: Ns.helicopter
  }, T_ = (n) => x_[n.index] ?? null, Nf = (n) => n.important || iv.has(n.index), E_ = (n) => jd.has(n.index), ri = () => le.messageLog.filter(Nf), Br = Ht({
    at: null
  }), nr = {
    get list() {
      return ri();
    },
    get index() {
      const n = ri().length;
      return Br.at === null ? n - 1 : Math.min(Br.at, n - 1);
    },
    get current() {
      return ri()[this.index] ?? null;
    },
    get following() {
      return Br.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (Br.at = n - 1);
    },
    next() {
      const n = this.index, e = ri().length;
      Br.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      Br.at = null;
    },
    hold(n) {
      n >= 0 && (Br.at = n);
    },
    show(n) {
      const e = ri();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return Br.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var A_ = X('<button type="button" class="svelte-1dqtq2z"> </button>'), M_ = X('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function P_(n, e) {
    bt(e, true);
    const t = ve(() => {
      var _a;
      le.optionsRevision;
      const g = (_a = le.attachedSimulator) == null ? void 0 : _a.micropolis;
      return g ? fh.disasters.get(g) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function s(g) {
      var _a;
      const y = await en.dispatch(`disaster.${g}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const k = le.messageX, M = le.messageY;
        k >= 0 && M >= 0 && le.panMapTo(k, M, true), $s("notice");
        return;
      }
      if ((_a = y.data) == null ? void 0 : _a.busy) {
        Og(), r[g] !== void 0 && nr.show(r[g]) && $s("notice"), zt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (lh(), zt.setLastToolFeedback(y.message));
    }
    async function o(g) {
      await en.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: g
        }
      }), le.bumpOptions();
    }
    var l = M_(), u = S(l), d = T(S(u), 2);
    Qe(d, 21, () => Bl, (g) => g.id, (g, y) => {
      var k = A_(), M = S(k, true);
      _(k), ue(() => J(M, i(y).label)), oe("click", k, () => s(i(y).id)), z(g, k);
    }), _(d), _(u);
    var f = T(u, 2), v = S(f);
    It(v), hn(), _(f), _(l), ue(() => Fn(v, i(t))), oe("change", v, (g) => o(g.currentTarget.checked)), z(n, l), wt();
  }
  pn([
    "click",
    "change"
  ]);
  const C_ = [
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
  function R_() {
    try {
      for (const n of C_) localStorage.removeItem(n);
    } catch {
    }
    location.reload();
  }
  function L_(n) {
    for (const e of Ai) e.set(n, e.normal);
  }
  var I_ = X('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), O_ = X("<option> </option>"), F_ = X('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), N_ = X('<a target="_blank" rel="noopener" class="svelte-1kbrrw1"> </a>'), D_ = X('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Map drawing</h3> <div class="indent"><p class="renderer-now svelte-1kbrrw1"><!></p> <p class="renderer-try svelte-1kbrrw1">Try another in a new tab; this city stays here.</p> <div class="renderer-links svelte-1kbrrw1"><a target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D" class="svelte-1kbrrw1">Best</a> <!></div></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function B_(n, e) {
    bt(e, true);
    function t(K) {
      const te = new URL(location.href);
      return K ? te.searchParams.set("renderer", $u[K]) : te.searchParams.delete("renderer"), te.toString();
    }
    function r() {
      const K = le.attachedSimulator;
      (K == null ? void 0 : K.micropolis) && (L_(K.micropolis), K.setTileSet(0), fc(0), le.bumpOptions());
    }
    function s() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && R_();
    }
    const o = ve(() => {
      var _a;
      le.optionsRevision, le.gameLevel;
      const K = (_a = le.attachedSimulator) == null ? void 0 : _a.micropolis;
      return {
        on: Object.fromEntries(Ai.map((te) => [
          te.id,
          K ? te.get(K) : false
        ])),
        level: le.gameLevel
      };
    });
    async function l(K, te) {
      await en.dispatch("options.set", {
        source: "panel",
        args: {
          option: K,
          on: te
        }
      }), le.bumpOptions();
    }
    async function u(K) {
      await en.dispatch("options.level", {
        source: "panel",
        args: {
          level: K.toLowerCase()
        }
      }), le.syncFromEngine();
    }
    var d = D_(), f = S(d), v = T(S(f), 2);
    Qe(v, 21, () => Ai, (K) => K.id, (K, te) => {
      var de = I_(), G = S(de);
      It(G);
      var pe = T(G, 2), Se = S(pe, true);
      _(pe), _(de), ue(() => {
        re(de, "title", i(te).about), Fn(G, i(o).on[i(te).id]), J(Se, i(te).label);
      }), oe("change", G, (Le) => l(i(te).id, Le.currentTarget.checked)), z(K, de);
    }), _(v), _(f);
    var g = T(f, 2), y = T(S(g), 2), k = S(y);
    Qe(k, 21, () => fr, (K) => K.id, (K, te) => {
      var de = O_(), G = S(de, true);
      _(de);
      var pe = {};
      ue(() => {
        J(G, i(te).label), pe !== (pe = i(te).id) && (de.value = (de.__value = i(te).id) ?? "");
      }), z(K, de);
    }), _(k);
    var M;
    us(k), _(y), _(g);
    var m = T(g, 2), A = T(S(m), 2);
    Qe(A, 21, () => Bo, (K) => K.value, (K, te) => {
      var de = F_(), G = S(de);
      It(G);
      var pe = T(G);
      _(de), ue(() => {
        Fn(G, i(o).level === i(te).value), J(pe, ` ${i(te).label ?? ""}`);
      }), oe("change", G, () => u(i(te).label)), z(K, de);
    }), _(A), _(m);
    var I = T(m, 2), x = T(S(I), 2), C = S(x), E = S(C);
    {
      var R = (K) => {
        var te = xo();
        ue(() => J(te, `Drawn with ${Qi[pi.backend] ?? ""}${pi.forced ? ", as the address asks" : ", the best this browser offers"}.`)), z(K, te);
      }, F = (K) => {
        var te = xo("Not drawn yet.");
        z(K, te);
      };
      Re(E, (K) => {
        pi.backend ? K(R) : K(F, -1);
      });
    }
    _(C);
    var $ = T(C, 4), D = S($), W = T(D, 2);
    Qe(W, 16, () => Object.keys(Qi), (K) => K, (K, te) => {
      var de = N_(), G = S(de, true);
      _(de), ue((pe) => {
        re(de, "href", pe), re(de, "title", `?renderer=${$u[te]}: ${Qi[te]} only, no fallback`), J(G, Qi[te]);
      }, [
        () => t(te)
      ]), z(K, de);
    }), _($), _(x), _(I);
    var me = T(I, 2), be = T(S(me), 2), Z = S(be), se = T(Z, 2);
    _(be), _(me), _(d), ue((K) => {
      var _a, _b2, _c2;
      M !== (M = (_a = fr[le.tileSet]) == null ? void 0 : _a.id) && (k.value = (k.__value = (_b2 = fr[le.tileSet]) == null ? void 0 : _b2.id) ?? "", jr(k, (_c2 = fr[le.tileSet]) == null ? void 0 : _c2.id)), re(D, "href", K);
    }, [
      () => t(null)
    ]), oe("change", k, (K) => void en.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: K.currentTarget.value
      }
    })), oe("click", Z, r), oe("click", se, s), z(n, d), wt();
  }
  pn([
    "change",
    "click"
  ]);
  var $_ = X("<span> </span>"), U_ = X('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function W_(n, e) {
    bt(e, true);
    const t = ve(() => Hs(le.speedId)), r = ve(() => pr.indexOf(i(t))), s = (C) => {
      const E = pr[C];
      E && E.id !== le.speedId && en.dispatch(`sim.speed.${E.id}`, {
        source: "panel"
      });
    }, o = () => void en.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var l = U_(), u = S(l), d = T(S(u), 2), f = S(d), v = S(f, true);
    _(f);
    var g = T(f, 2), y = S(g);
    _(g);
    var k = T(g, 2), M = S(k, true);
    _(k);
    var m = T(k, 2);
    It(m);
    var A = T(m, 2);
    Qe(A, 23, () => pr, (C) => C.id, (C, E, R) => {
      var F = $_();
      let $;
      var D = S(F, true);
      _(F), ue(() => {
        re(F, "title", i(E).label), $ = rt(F, 1, "svelte-pp38xc", null, $, {
          on: i(R) === i(r)
        }), J(D, i(E).key);
      }), z(C, F);
    }), _(A), _(d), _(u);
    var I = T(u, 2), x = S(I);
    It(x), hn(2), _(I), _(l), ue((C) => {
      J(v, i(t).label), J(y, `${C ?? ""} steps/s`), J(M, i(t).key), re(m, "max", pr.length - 1), On(m, i(r)), re(m, "aria-valuetext", i(t).label), Fn(x, le.simPaused);
    }, [
      () => Math.round(zd(i(t)))
    ]), oe("input", m, (C) => s(Number(C.currentTarget.value))), oe("change", x, o), z(n, l), wt();
  }
  pn([
    "input",
    "change"
  ]);
  const z_ = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], H_ = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], j_ = [
    "Easy",
    "Medium",
    "Hard"
  ], xd = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function Df() {
    var _a;
    le.evaluationRevision, le.cityPop, le.cityScore;
    const n = ((_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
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
        name: z_[o] ?? `Problem ${o}`,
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
      cityClass: H_[xd(n.cityClass)] ?? "",
      gameLevel: j_[xd(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var V_ = X("<dt> </dt> <dd> </dd>", 1), q_ = X('<dl class="rows"></dl>'), Y_ = X('<p class="none">No complaints yet.</p>'), G_ = X('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function X_(n, e) {
    bt(e, true);
    const t = ve(Df);
    var r = G_(), s = S(r), o = T(S(s), 4), l = T(S(o), 2), u = S(l);
    _(l);
    var d = T(l, 4), f = S(d);
    _(d), _(o), _(s);
    var v = T(s, 2), g = T(S(v), 2);
    {
      var y = (pe) => {
        var Se = q_();
        Qe(Se, 21, () => i(t).problems, (Le) => Le.name, (Le, _e3) => {
          var q = V_(), fe = xt(q), xe = S(fe, true);
          _(fe);
          var Pe = T(fe, 2), he = S(Pe);
          _(Pe), ue(() => {
            J(xe, i(_e3).name), J(he, `${i(_e3).percent ?? ""}%`);
          }), z(Le, q);
        }), _(Se), z(pe, Se);
      }, k = (pe) => {
        var Se = Y_();
        z(pe, Se);
      };
      Re(g, (pe) => {
        i(t).problems.length ? pe(y) : pe(k, -1);
      });
    }
    _(v);
    var M = T(v, 2), m = T(S(M), 2), A = T(S(m), 2), I = S(A, true);
    _(A);
    var x = T(A, 4);
    let C;
    var E = S(x, true);
    _(x);
    var R = T(x, 4), F = S(R, true);
    _(R);
    var $ = T(R, 4), D = S($, true);
    _($);
    var W = T($, 4), me = S(W, true);
    _(W), _(m), _(M);
    var be = T(M, 2), Z = T(S(be), 2), se = T(S(Z), 2), K = S(se, true);
    _(se);
    var te = T(se, 4);
    let de;
    var G = S(te, true);
    _(te), _(Z), _(be), _(r), ue((pe, Se, Le, _e3, q) => {
      J(u, `${i(t).yes ?? ""}%`), J(f, `${i(t).no ?? ""}%`), J(I, pe), C = rt(x, 1, "", null, C, {
        positive: i(t).migration > 0,
        negative: i(t).migration < 0
      }), J(E, Se), J(F, Le), J(D, i(t).cityClass), J(me, i(t).gameLevel), J(K, _e3), de = rt(te, 1, "", null, de, {
        positive: i(t).scoreChange > 0,
        negative: i(t).scoreChange < 0
      }), J(G, q);
    }, [
      () => bi(i(t).population),
      () => dd(i(t).migration),
      () => _r(i(t).assessedValue),
      () => bi(i(t).score),
      () => dd(i(t).scoreChange)
    ]), z(n, r), wt();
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
  ], K_ = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, J_ = {
    ten: 0,
    "hundred-twenty": 1
  }, Td = [
    "res",
    "com",
    "ind"
  ];
  function Q_(n) {
    var _a;
    le.historyRevision, le.cityTime;
    const e = ((_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of ki) {
      const l = e.getHistorySeries(o.type, J_[n]);
      t.set(o.id, l.slice().reverse());
    }
    const r = Math.max(...Td.flatMap((o) => t.get(o))), s = r > 128 ? 128 / r : 1;
    return ki.map((o) => {
      const l = Td.includes(o.id) ? s : 1;
      return {
        info: o,
        values: t.get(o.id).map((u) => Math.max(0, Math.min(255, u * l)) / 256)
      };
    });
  }
  var Z_ = Kn('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), ek = Kn('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), tk = X('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), nk = X('<span class="shown-count svelte-13wj123"> </span>'), rk = X('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), sk = X('<div class="legend svelte-13wj123"></div>'), ik = X('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function ok(n, e) {
    var _a;
    bt(e, true);
    let t = Q(false);
    const r = "micropolis-graph-histories-folded";
    let s = Q(((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(r)) === "1");
    function o() {
      L(s, !i(s));
      try {
        i(s) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function l(Z) {
      if (Z.button !== 0) return;
      const se = Z.currentTarget, K = se.closest(".body");
      if (!K) return;
      Z.preventDefault(), se.setPointerCapture(Z.pointerId), L(t, true);
      const te = Z.clientY, de = K.getBoundingClientRect().height, G = (Se) => ss("graph", de + (Se.clientY - te)), pe = () => {
        L(t, false), se.removeEventListener("pointermove", G), se.removeEventListener("pointerup", pe), se.removeEventListener("pointercancel", pe);
      };
      se.addEventListener("pointermove", G), se.addEventListener("pointerup", pe), se.addEventListener("pointercancel", pe);
    }
    let u = Q("ten"), d = Ht({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = ve(() => Q_(i(u))), v = 240, g = 128;
    function y(Z) {
      const se = Z.length > 1 ? v / (Z.length - 1) : v;
      return Z.map((K, te) => `${(te * se).toFixed(1)},${(g - K * g).toFixed(1)}`).join(" ");
    }
    var k = ik(), M = S(k);
    re(M, "viewBox", "0 0 240 128");
    var m = S(M);
    re(m, "width", v), re(m, "height", g);
    var A = T(m);
    Qe(A, 16, () => [
      0.25,
      0.5,
      0.75
    ], (Z) => Z, (Z, se) => {
      var K = Z_();
      re(K, "x2", v), ue(() => {
        re(K, "y1", g * se), re(K, "y2", g * se);
      }), z(Z, K);
    });
    var I = T(A);
    Qe(I, 17, () => i(f), (Z) => Z.info.id, (Z, se) => {
      var K = qn(), te = xt(K);
      {
        var de = (G) => {
          var pe = ek();
          ue((Se) => {
            re(pe, "points", Se), re(pe, "stroke", i(se).info.colour);
          }, [
            () => y(i(se).values)
          ]), z(G, pe);
        };
        Re(te, (G) => {
          d[i(se).info.id] && G(de);
        });
      }
      z(Z, K);
    }), _(M);
    var x = T(M, 2);
    let C;
    var E = T(x, 2);
    Qe(E, 21, () => Object.entries(K_), ([Z, se]) => Z, (Z, se) => {
      var K = ve(() => dl(i(se), 2));
      let te = () => i(K)[0], de = () => i(K)[1];
      var G = tk(), pe = S(G);
      It(pe);
      var Se = T(pe);
      _(G), ue(() => {
        On(pe, te()), Fn(pe, i(u) === te()), J(Se, ` ${de() ?? ""}`);
      }), oe("change", pe, () => L(u, te(), true)), z(Z, G);
    }), _(E);
    var R = T(E, 2), F = S(R);
    let $;
    var D = T(F, 2);
    {
      var W = (Z) => {
        var se = nk(), K = S(se);
        _(se), ue((te) => J(K, `${te ?? ""} of ${ki.length ?? ""} shown`), [
          () => ki.filter((te) => d[te.id]).length
        ]), z(Z, se);
      };
      Re(D, (Z) => {
        i(s) && Z(W);
      });
    }
    _(R);
    var me = T(R, 2);
    {
      var be = (Z) => {
        var se = sk();
        Qe(se, 21, () => ki, (K) => K.id, (K, te) => {
          var de = rk(), G = S(de);
          It(G);
          var pe = T(G, 2);
          let Se;
          var Le = T(pe);
          _(de), ue(() => {
            Fn(G, d[i(te).id]), Se = Lt(pe, "", Se, {
              background: i(te).colour
            }), J(Le, ` ${i(te).label ?? ""}`);
          }), oe("change", G, (_e3) => d[i(te).id] = _e3.currentTarget.checked), z(K, de);
        }), _(se), z(Z, se);
      };
      Re(me, (Z) => {
        i(s) || Z(be);
      });
    }
    _(k), ue(() => {
      C = rt(x, 1, "split svelte-13wj123", null, C, {
        active: i(t)
      }), re(R, "aria-expanded", !i(s)), re(R, "title", i(s) ? "Show the histories to choose from" : "Fold the histories away"), $ = rt(F, 1, "chevron svelte-13wj123", null, $, {
        open: !i(s)
      });
    }), oe("pointerdown", x, l), oe("dblclick", x, () => ss("graph", null)), oe("click", R, o), z(n, k), wt();
  }
  pn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var ak = X('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), lk = X('<span class="text svelte-61lacj"> </span>'), ck = X('<li><span class="when svelte-61lacj"> </span> <!></li>'), uk = X('<ol class="svelte-61lacj"></ol>'), dk = X('<p class="none svelte-61lacj">No messages yet.</p>'), hk = X('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function fk(n, e) {
    bt(e, true);
    const t = ve(() => [
      ...le.messageLog
    ].reverse());
    var r = hk(), s = S(r);
    {
      var o = (u) => {
        var d = uk();
        Qe(d, 23, () => i(t), (f, v) => i(t).length - v, (f, v) => {
          var g = ck();
          let y;
          var k = S(g), M = S(k, true);
          _(k);
          var m = T(k, 2);
          {
            var A = (x) => {
              var C = ak(), E = S(C, true);
              _(C), ue((R) => J(E, R), [
                () => Bs(i(v).index)
              ]), oe("click", C, () => le.panMapTo(i(v).x, i(v).y, true)), z(x, C);
            }, I = (x) => {
              var C = lk(), E = S(C, true);
              _(C), ue((R) => J(E, R), [
                () => Bs(i(v).index)
              ]), z(x, C);
            };
            Re(m, (x) => {
              i(v).x >= 0 && i(v).y >= 0 ? x(A) : x(I, -1);
            });
          }
          _(g), ue((x) => {
            y = rt(g, 1, "svelte-61lacj", null, y, {
              important: i(v).important
            }), J(M, x);
          }, [
            () => Lc(i(v).month, i(v).year)
          ]), z(f, g);
        }), _(d), z(u, d);
      }, l = (u) => {
        var d = dk();
        z(u, d);
      };
      Re(s, (u) => {
        i(t).length ? u(o) : u(l, -1);
      });
    }
    _(r), z(n, r), wt();
  }
  pn([
    "click"
  ]);
  const pk = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var mk = X("<option> </option>"), vk = X('<span class="swatch svelte-6tafd5" title="Falling"></span>'), gk = X('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), yk = X('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function bk(n, e) {
    bt(e, true);
    const t = fs({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...So.slice(0, 5).map((ne) => ({
        label: ne.label,
        about: ne.about,
        action: `overlay:${ne.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...So.slice(5).map((ne) => ({
        label: ne.label,
        about: ne.about,
        action: `overlay:${ne.id}`
      }))
    ]);
    let r = Q(null);
    yt(() => {
      if (i(r)) return Ho();
    });
    let s = Q(true), o = "";
    function l(ne) {
      Fo(ne), ui(typeof (ne == null ? void 0 : ne.action) == "string" ? ne.action.replace(/^overlay:/, "") : o);
    }
    function u(ne) {
      o = hr.id, ne.preventDefault(), ne.currentTarget.setPointerCapture(ne.pointerId), L(s, true), L(r, {
        x: ne.clientX,
        y: ne.clientY
      }, true);
    }
    function d(ne) {
      if (ne.key !== "Enter" && ne.key !== " ") return;
      ne.preventDefault();
      const Ce = ne.currentTarget.getBoundingClientRect();
      o = hr.id, L(s, false), L(r, {
        x: Ce.left + Ce.width / 2,
        y: Ce.top + Ce.height / 2
      }, true);
    }
    function f(ne, Ce) {
      L(r, null), No(), typeof (Ce == null ? void 0 : Ce.action) == "string" && ui(Ce.action.replace(/^overlay:/, ""));
    }
    function v() {
      L(r, null), ui(o), Do();
    }
    const g = 3, y = 1023, k = 250, M = 100;
    let m = Q(null), A = Q(null), I = Q(null), x = Q(120), C = Q(100), E = Q(Ht({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const R = ve(() => ua(hr.id));
    let F = null, $ = 0, D = null;
    async function W() {
      const ne = new Image();
      ne.crossOrigin = "anonymous", ne.src = pk, await ne.decode();
      const Ce = document.createElement("canvas");
      Ce.width = ne.width, Ce.height = ne.height;
      const Ve = Ce.getContext("2d");
      Ve.drawImage(ne, 0, 0);
      const Ke = new Uint32Array(Ve.getImageData(0, 0, ne.width, ne.height).data.buffer);
      $ = Math.floor(ne.height / g), F = new Uint32Array($ * g * g);
      for (let Ne = 0; Ne < $; Ne++) for (let De = 0; De < g; De++) for (let Te = 0; Te < g; Te++) F[Ne * 9 + De * g + Te] = Ke[(Ne * g + De) * ne.width + Te];
    }
    function me() {
      const ne = le.memory.mapU16, Ce = le.memory.bounds();
      if (!ne || !Ce || !F || !i(A)) return;
      (Ce.w !== i(x) || Ce.h !== i(C)) && (L(x, Ce.w, true), L(C, Ce.h, true));
      const Ve = i(x) * g, Ke = i(C) * g;
      (!D || D.width !== Ve || D.height !== Ke) && (D = new ImageData(Ve, Ke));
      const Ne = new Uint32Array(D.data.buffer);
      for (let De = 0; De < i(x); De++) for (let Te = 0; Te < i(C); Te++) {
        let Ae = ne[De * i(C) + Te] & y;
        Ae >= $ && (Ae = 0);
        const Ze = Ae * 9, kt = Te * g * Ve + De * g;
        for (let et = 0; et < g; et++) for (let Ot = 0; Ot < g; Ot++) Ne[kt + et * Ve + Ot] = F[Ze + et * g + Ot];
      }
      (i(A).width !== Ve || i(A).height !== Ke) && (i(A).width = Ve, i(A).height = Ke, be()), i(A).getContext("2d").putImageData(D, 0, 0);
    }
    function be() {
      if (!i(m) || !i(A) || !i(I) || !i(A).width) return;
      const ne = i(m).getBoundingClientRect(), Ce = Math.min(ne.width / i(A).width, ne.height / i(A).height), Ve = i(A).width * Ce, Ke = i(A).height * Ce;
      L(E, {
        left: (ne.width - Ve) / 2,
        top: (ne.height - Ke) / 2,
        width: Ve,
        height: Ke
      }, true), L(Se, Ce < 1);
      const Ne = window.devicePixelRatio || 1, De = Math.max(1, Math.round(Ve * Ne)), Te = Math.max(1, Math.round(Ke * Ne));
      (i(I).width !== De || i(I).height !== Te) && (i(I).width = De, i(I).height = Te), pe();
    }
    let Z = null, se = null, K = null, te = 2654435769;
    function de() {
      return te ^= te << 13, te ^= te >>> 17, te ^= te << 5, (te >>> 0) / 4294967296;
    }
    function G() {
      var _a;
      const ne = (_a = le.simulator) == null ? void 0 : _a.micropolis;
      if (!i(R) || !(ne == null ? void 0 : ne.getDataMap)) {
        Z = null;
        return;
      }
      const Ce = ne.getDataMap(i(R).which);
      (Ce == null ? void 0 : Ce.data) && (se = {
        data: [],
        blockSize: Ce.blockSize,
        width: Ce.width,
        height: Ce.height
      }, Z = r_(i(R), Ce));
    }
    function pe() {
      if (!i(I) || !i(I).width) return;
      const ne = i(I).getContext("2d"), Ce = i(I).width, Ve = i(I).height;
      if (ne.clearRect(0, 0, Ce, Ve), i(R) && Z && se) {
        (!K || K.width !== Ce || K.height !== Ve) && (K = new ImageData(Ce, Ve));
        const kt = new Uint32Array(K.data.buffer);
        kt.fill(0);
        const et = Sd(i(R).color), Ot = Sd(i(R).negative ?? i(R).color), _t3 = se.blockSize, Pt = se.height, Xe = i(x) / Ce, jt = i(C) / Ve;
        for (let Vt = 0; Vt < Ve; Vt++) {
          const mt = Math.floor((Vt + 0.5) * jt / _t3), Je = Vt * Ce;
          for (let Tt = 0; Tt < Ce; Tt++) {
            const Ft = Math.floor((Tt + 0.5) * Xe / _t3), an = Z[Ft * Pt + mt];
            an !== 0 && de() < Math.abs(an) * s_ && (kt[Je + Tt] = an > 0 ? et : Ot);
          }
        }
        ne.putImageData(K, 0, 0);
      }
      const Ke = le.mapView;
      if (Ke.w <= 0) return;
      const Ne = Ce / i(x), De = Ve / i(C), Te = window.devicePixelRatio || 1, Ae = (Ke.x - Ke.w / 2) * Ne, Ze = (Ke.y - Ke.h / 2) * De;
      ne.lineWidth = 2 * Te, ne.strokeStyle = "rgba(0, 0, 0, 0.7)", ne.strokeRect(Ae + Te, Ze + Te, Ke.w * Ne, Ke.h * De), ne.lineWidth = 1.5 * Te, ne.strokeStyle = "#ffffff", ne.strokeRect(Ae, Ze, Ke.w * Ne, Ke.h * De);
    }
    yt(() => {
      le.mapView, pe();
    }), yt(() => {
      le.mapRevision, me(), G();
    }), yt(() => {
      hr.id, G(), pe();
    });
    let Se = Q(false);
    yt(() => {
      const ne = le.quake;
      if (!(!ne.strength || !i(m))) return Mc(i(m), ne.strength, ne.at);
    }), vr(() => {
      const ne = new ResizeObserver(be);
      i(m) && ne.observe(i(m));
      let Ce = 0, Ve = 0;
      return W().then(() => {
        me(), G(), be(), Ce = window.setInterval(() => {
          me(), G();
        }, k), Ve = window.setInterval(() => {
          i(R) && pe();
        }, M);
      }), () => {
        clearInterval(Ce), clearInterval(Ve), ne.disconnect();
      };
    });
    function Le(ne) {
      if (!i(m) || i(E).width <= 0) return null;
      const Ce = i(m).getBoundingClientRect(), Ve = (ne.clientX - Ce.left - i(E).left) / i(E).width * i(x), Ke = (ne.clientY - Ce.top - i(E).top) / i(E).height * i(C);
      return [
        Math.max(0, Math.min(i(x), Ve)),
        Math.max(0, Math.min(i(C), Ke))
      ];
    }
    function _e3(ne) {
      ne.preventDefault();
      const Ce = Math.exp(-ne.deltaY * (ne.deltaMode === 1 ? 0.05 : 15e-4)), Ve = Math.max(0.8, Math.min(1.25, Ce));
      en.dispatch(Ve > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Ve
        }
      });
    }
    let q = false;
    function fe(ne) {
      const Ce = Le(ne);
      Ce && le.panMapTo(Ce[0], Ce[1]);
    }
    function xe(ne) {
      var _a;
      ne.button === 0 && (q = true, (_a = i(m)) == null ? void 0 : _a.setPointerCapture(ne.pointerId), fe(ne));
    }
    function Pe(ne) {
      q && fe(ne);
    }
    function he(ne) {
      var _a;
      q = false, (_a = i(m)) == null ? void 0 : _a.releasePointerCapture(ne.pointerId);
    }
    var Ue = yk(), Ye = xt(Ue), qe = S(Ye), ae = T(S(qe), 2), U = T(ae, 2), ce = S(U);
    ce.value = ce.__value = "";
    var Y = T(ce);
    Qe(Y, 17, () => So, (ne) => ne.id, (ne, Ce) => {
      var Ve = mk(), Ke = S(Ve, true);
      _(Ve);
      var Ne = {};
      ue(() => {
        J(Ke, i(Ce).label), Ne !== (Ne = i(Ce).id) && (Ve.value = (Ve.__value = i(Ce).id) ?? "");
      }), z(ne, Ve);
    }), _(U);
    var Fe;
    us(U);
    var Be = T(U, 2);
    {
      var ht = (ne) => {
        var Ce = gk(), Ve = xt(Ce);
        let Ke;
        var Ne = T(Ve, 2);
        {
          var De = (Te) => {
            var Ae = vk();
            let Ze;
            ue(() => Ze = Lt(Ae, "", Ze, {
              background: i(R).negative
            })), z(Te, Ae);
          };
          Re(Ne, (Te) => {
            i(R).negative && Te(De);
          });
        }
        ue(() => Ke = Lt(Ve, "", Ke, {
          background: i(R).color
        })), z(ne, Ce);
      };
      Re(Be, (ne) => {
        i(R) && ne(ht);
      });
    }
    _(qe);
    var ie = T(qe, 2);
    let we;
    var ee = S(ie);
    let Ge;
    fn(ee, (ne) => L(A, ne), () => i(A));
    var We = T(ee, 2);
    let ze;
    fn(We, (ne) => L(I, ne), () => i(I)), _(ie), fn(ie, (ne) => L(m, ne), () => i(m)), _(Ye);
    var lt = T(Ye, 2);
    {
      var ct = (ne) => {
        {
          let Ce = ve(() => jo && i(s));
          zo(ne, {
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
              return i(Ce);
            },
            onchoose: f,
            oncancel: v,
            onhighlight: (Ve, Ke) => l(Ke)
          });
        }
      };
      Re(lt, (ne) => {
        i(r) && ne(ct);
      });
    }
    ue(() => {
      Fe !== (Fe = hr.id) && (U.value = (U.__value = hr.id) ?? "", jr(U, hr.id)), we = Lt(ie, "", we, {
        "aspect-ratio": `${i(x) ?? ""} / ${i(C) ?? ""}`
      }), Ge = rt(ee, 1, "city svelte-6tafd5", null, Ge, {
        shrunk: i(Se)
      }), ze = Lt(We, "", ze, {
        left: `${i(E).left ?? ""}px`,
        top: `${i(E).top ?? ""}px`,
        width: `${i(E).width ?? ""}px`,
        height: `${i(E).height ?? ""}px`
      });
    }), oe("pointerdown", ae, u), oe("contextmenu", ae, (ne) => ne.preventDefault()), oe("keydown", ae, d), oe("change", U, (ne) => ui(ne.currentTarget.value)), oe("pointerdown", ie, xe), oe("pointermove", ie, Pe), oe("pointerup", ie, he), Mn("pointercancel", ie, he), Mn("wheel", ie, _e3), z(n, Ue), wt();
  }
  pn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var wk = X('<div class="sprite-smoke svelte-1mg280h"></div>'), _k = X('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Bf(n, e) {
    bt(e, true);
    const t = ve(() => ub(e.viewport, e.instance)), r = ve(() => Jo(e.instance.packId, e.instance.manifestId)), s = ve(() => {
      var _a, _b2;
      return ((_a = i(r)) == null ? void 0 : _a.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = i(r)) == null ? void 0 : _b2.frames[0]);
    }), o = ve(() => e.instance.manifestId === Ac);
    var l = qn(), u = xt(l);
    {
      var d = (f) => {
        var v = qn(), g = xt(v);
        {
          var y = (M) => {
            var m = wk();
            let A;
            ue(() => A = Lt(m, "", A, {
              left: `${i(t).bounds.x + i(t).bounds.w * 0.25}px`,
              top: `${i(t).bounds.y + i(t).bounds.h * 0.25}px`,
              width: `${i(t).bounds.w * 0.5}px`,
              height: `${i(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), z(M, m);
          }, k = (M) => {
            var m = _k();
            let A;
            ue(() => {
              var _a, _b2;
              return A = Lt(m, "", A, {
                left: `${i(t).bounds.x ?? ""}px`,
                top: `${i(t).bounds.y ?? ""}px`,
                width: `${i(t).bounds.w ?? ""}px`,
                height: `${i(t).bounds.h ?? ""}px`,
                "background-image": `url(${i(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a = i(s)) == null ? void 0 : _a.atlas.x) ?? 0) * (i(t).bounds.w / i(r).frameWidth)}px -${(((_b2 = i(s)) == null ? void 0 : _b2.atlas.y) ?? 0) * (i(t).bounds.h / i(r).frameHeight)}px`,
                "background-size": `${(i(r).frames.length > 0 ? (i(r).frames[i(r).frames.length - 1].atlas.x + i(r).frameWidth) * (i(t).bounds.w / i(r).frameWidth) : i(t).bounds.w) ?? ""}px ${i(t).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), z(M, m);
          };
          Re(g, (M) => {
            i(o) ? M(y) : M(k, -1);
          });
        }
        z(f, v);
      };
      Re(u, (f) => {
        i(t) && i(r) && f(d);
      });
    }
    z(n, l), wt();
  }
  var kk = X('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), Sk = X('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), xk = X('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), Tk = X('<span class="follow svelte-1qhr7s7"> </span>'), Ek = X('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function Ak(n, e) {
    bt(e, true);
    const t = 16, r = 0, s = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, l = ve(() => nr.current), u = ve(() => nr.list.length), d = ve(() => nr.index), f = ve(() => i(l) !== null && i(l).x >= 0 && i(l).y >= 0), v = ve(() => i(l) ? T_(i(l)) : null), g = ve(() => i(v) === Ns.monster ? "the monster" : i(v) === Ns.tornado ? "the tornado" : i(v) === Ns.helicopter ? "the helicopter" : null);
    let y = Q(null), k = Q(null), M = null, m = o, A = Q(false);
    yt(() => {
      const q = i(l) ? s[i(l).index] ?? o : o;
      L(A, q === r), i(A) || (m = q), F(), $();
    });
    let I = {
      x: 0,
      y: 0
    }, x = Q(false), C = Q(null);
    const E = ve(() => i(C) ? xi() : []);
    function R() {
      if (i(v) === null) return null;
      const q = xi().find((he) => he.id.startsWith(`engine-${i(v)}-`));
      if (!q) return null;
      const fe = Jo(q.packId, q.manifestId), xe = (fe == null ? void 0 : fe.frameWidth) ?? 0, Pe = (fe == null ? void 0 : fe.frameHeight) ?? 0;
      return [
        (q.worldX - (q.xHot ?? 0) + xe / 2) / t,
        (q.worldY - (q.yHot ?? 0) + Pe / 2) / t
      ];
    }
    function F() {
      var _a;
      if (!M || !i(k)) return;
      const q = i(k).getBoundingClientRect();
      if (q.width <= 0 || q.height <= 0) return;
      const fe = window.devicePixelRatio || 1;
      if (i(A)) {
        const he = (_a = le.simulator) == null ? void 0 : _a.micropolisengine, Ue = (he == null ? void 0 : he.WORLD_W) ?? 120, Ye = (he == null ? void 0 : he.WORLD_H) ?? 100;
        m = Math.min(q.width / Ue, q.height / Ye);
      }
      const xe = Math.round(q.width * fe), Pe = Math.round(q.height * fe);
      (i(k).width !== xe || i(k).height !== Pe) && (i(k).width = xe, i(k).height = Pe), M.setScreenSize(q.width, q.height, fe, false), M.zoomTo(m * fe / (M.atlasTileWidth * 4)), $r(M, false);
    }
    function $() {
      const q = le.simulator;
      if (!M || !q || !i(f) || !i(l) || !q.syncMapViews()) return;
      M.mapData = q.mapData, M.mopData = q.mopData;
      const fe = R();
      L(x, fe !== null);
      const xe = q.micropolisengine;
      I = fe ? {
        x: fe[0],
        y: fe[1]
      } : i(A) && xe ? {
        x: xe.WORLD_W / 2,
        y: xe.WORLD_H / 2
      } : {
        x: i(l).x + 0.5,
        y: i(l).y + 0.5
      }, M.panTo(I.x, I.y), M.render();
      const Pe = i(k).getBoundingClientRect(), he = m / t, Ue = I.x * t, Ye = I.y * t;
      L(C, {
        zoom: he,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([qe, ae]) => [
          (qe - Ue) * he + Pe.width / 2,
          (ae - Ye) * he + Pe.height / 2
        ]
      }, true);
    }
    let D = nr.list.length;
    yt(() => {
      const q = nr.list;
      q.length > D && q.slice(D).some(E_) ? nr.newest() : q.length > D && nr.following && nr.hold(D - 1), D = q.length;
    }), yt(() => {
      const q = le.quake;
      if (!(!q.strength || !i(y))) return Mc(i(y), q.strength, q.at);
    }), vr(() => {
      let q = 0, fe = 0, xe = false;
      const Pe = new ResizeObserver(() => {
        F(), $();
      });
      i(y) && Pe.observe(i(y));
      let he = false;
      async function Ue() {
        const qe = le.simulator, ae = qe == null ? void 0 : qe.micropolisengine;
        if (!i(k) || !qe || !ae || !qe.syncMapViews()) return;
        he = true;
        const U = Jd(i(k), {
          prefer: [
            "canvas"
          ]
        });
        U && (await U.renderer.initialize(i(k), U.context, qe.mapData, qe.mopData, ae.WORLD_W, ae.WORLD_H, t, t, [
          {
            url: Th,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !xe && (M = U.renderer, F()));
      }
      const Ye = (qe) => {
        !M && !he && Ue(), M && qe - fe > 50 && (fe = qe, $()), q = requestAnimationFrame(Ye);
      };
      return q = requestAnimationFrame(Ye), () => {
        xe = true, cancelAnimationFrame(q), Pe.disconnect();
      };
    });
    function W() {
      le.panMapTo(I.x, I.y, true);
    }
    function me(q) {
      q.preventDefault(), L(A, false), m = Math.max(2, Math.min(64, m * (q.deltaY > 0 ? 0.9 : 1.1))), F(), $();
    }
    var be = Ek(), Z = S(be);
    {
      var se = (q) => {
        var fe = kk(), xe = xt(fe), Pe = S(xe), he = T(Pe, 2), Ue = S(he);
        _(he);
        var Ye = T(he, 2), qe = T(Ye, 2), ae = S(qe, true);
        _(qe), _(xe);
        var U = T(xe, 2), ce = S(U, true);
        _(U), ue((Y, Fe) => {
          Pe.disabled = i(d) <= 0, J(Ue, `${i(d) + 1} of ${i(u) ?? ""}`), Ye.disabled = i(d) >= i(u) - 1, J(ae, Y), J(ce, Fe);
        }, [
          () => Lc(i(l).month, i(l).year),
          () => Bs(i(l).index)
        ]), oe("click", Pe, () => nr.previous()), oe("click", Ye, () => nr.next()), z(q, fe);
      }, K = (q) => {
        var fe = Sk();
        z(q, fe);
      };
      Re(Z, (q) => {
        i(l) ? q(se) : q(K, -1);
      });
    }
    var te = T(Z, 2);
    let de;
    var G = S(te);
    fn(G, (q) => L(k, q), () => i(k));
    var pe = T(G, 2);
    {
      var Se = (q) => {
        var fe = xk();
        Qe(fe, 21, () => i(E), (xe) => xe.id, (xe, Pe) => {
          Bf(xe, {
            get instance() {
              return i(Pe);
            },
            get viewport() {
              return i(C);
            }
          });
        }), _(fe), z(q, fe);
      };
      Re(pe, (q) => {
        i(C) && q(Se);
      });
    }
    var Le = T(pe, 2);
    {
      var _e3 = (q) => {
        var fe = Tk(), xe = S(fe, true);
        _(fe), ue((Pe) => J(xe, Pe), [
          () => i(x) ? `Following ${i(g)}` : `${i(g)[0].toUpperCase()}${i(g).slice(1)} is gone`
        ]), z(q, fe);
      };
      Re(Le, (q) => {
        i(g) && q(_e3);
      });
    }
    _(te), fn(te, (q) => L(y, q), () => i(y)), _(be), ue(() => de = rt(te, 1, "view svelte-1qhr7s7", null, de, {
      hidden: !i(f)
    })), oe("pointerdown", G, W), Mn("wheel", G, me), z(n, be), wt();
  }
  pn([
    "click",
    "pointerdown"
  ]);
  var Mk = X("<option> </option>"), Pk = X('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function Ck(n, e) {
    bt(e, true);
    let t = Mt(e, "sample", 3, ""), r = Mt(e, "yours", 3, false);
    vr(Gr);
    function s(d) {
      r() ? hg(d) : cg(d), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? pg(f) : Ti(f));
    }
    var o = qn(), l = xt(o);
    {
      var u = (d) => {
        var f = Pk(), v = S(f), g = S(v);
        _(v), v.value = v.__value = "";
        var y = T(v);
        Qe(y, 17, () => Ut.voices, (M) => M.voiceURI, (M, m) => {
          var A = Mk(), I = S(A);
          _(A);
          var x = {};
          ue(() => {
            J(I, `${i(m).name ?? ""}${i(m).localService ? "" : " (online)"}`), x !== (x = i(m).name) && (A.value = (A.__value = i(m).name) ?? "");
          }), z(M, A);
        }), _(f);
        var k;
        us(f), ue((M) => {
          re(f, "aria-label", r() ? "Your voice" : "Voice"), re(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), J(g, `Default (${M ?? ""})`), k !== (k = r() ? Ut.you : Ut.name) && (f.value = (f.__value = r() ? Ut.you : Ut.name) ?? "", jr(f, r() ? Ut.you : Ut.name));
        }, [
          () => r() ? dg() : ug()
        ]), oe("change", f, (M) => s(M.currentTarget.value)), z(d, f);
      };
      Re(l, (d) => {
        Ut.voices.length && d(u);
      });
    }
    z(n, o), wt();
  }
  pn([
    "change"
  ]);
  var Rk = X('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), Lk = X('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function Ik(n, e) {
    bt(e, false), vr(Gr);
    const t = Object.keys(ds);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const l = () => speechSynthesis.speak(Ti("This is how the Machine Room will sound."));
      o ? setTimeout(l, 30) : l();
    }
    uc();
    var s = Lk();
    Qe(s, 5, () => t, (o) => o, (o, l) => {
      const u = Om(() => ds[i(l)]);
      var d = Rk(), f = S(d), v = T(f);
      It(v);
      var g = T(v, 2), y = S(g, true);
      _(g), _(d), ue((k) => {
        re(d, "title", `${i(u).label ?? ""} of every voice, ${i(u).min ?? ""} to ${i(u).max ?? ""}; ${i(u).normal ?? ""} is normal. Double-click to set it back.`), J(f, `${i(u).label ?? ""} `), re(v, "min", i(u).min), re(v, "max", i(u).max), re(v, "step", i(u).step), On(v, Ut[i(l)]), J(y, k);
      }, [
        () => Ut[i(l)].toFixed(2)
      ]), oe("input", v, (k) => Nu(i(l), Number(k.currentTarget.value))), oe("change", v, r), oe("dblclick", v, () => {
        Nu(i(l), i(u).normal), r();
      }), z(o, d);
    }), _(s), z(n, s), wt();
  }
  pn([
    "input",
    "change",
    "dblclick"
  ]);
  var Ok = X('<span class="status svelte-2nsgm5"> </span>'), Fk = X(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function Nk(n, e) {
    bt(e, false), uc();
    var t = Fk(), r = S(t), s = T(S(r), 2), o = S(s), l = S(o);
    It(l), hn(), _(o);
    var u = T(o, 2);
    let d;
    var f = S(u);
    It(f), hn(), _(u);
    var v = T(u, 2);
    let g;
    var y = T(S(v), 2);
    It(y), _(v), _(s), _(r);
    var k = T(r, 2), M = T(S(k), 2), m = S(M), A = S(m);
    It(A), hn(), _(m);
    var I = T(m, 2);
    let x;
    var C = T(S(I), 2);
    It(C), _(I);
    var E = T(I, 2), R = T(S(E), 2), F = S(R);
    It(F), hn(), _(R);
    var $ = T(R, 2), D = S($);
    It(D), hn(), _($), _(E);
    var W = T(E, 2), me = S(W), be = T(me, 2);
    {
      var Z = (G) => {
        var pe = Ok(), Se = S(pe, true);
        _(pe), ue(() => J(Se, kr.last)), z(G, pe);
      };
      Re(be, (G) => {
        kr.last && G(Z);
      });
    }
    _(W), _(M), _(k);
    var se = T(k, 2), K = T(S(se), 2), te = S(K);
    Ck(te, {
      sample: "Residential"
    });
    var de = T(te, 2);
    Ik(de, {}), _(K), _(se), _(t), ue(() => {
      Fn(l, Zt.effects), d = rt(u, 1, "check svelte-2nsgm5", null, d, {
        off: !Zt.effects
      }), Fn(f, Zt.sorry), f.disabled = !Zt.effects, g = rt(v, 1, "slider svelte-2nsgm5", null, g, {
        off: !Zt.effects
      }), On(y, Zt.volume), y.disabled = !Zt.effects, Fn(A, Zt.speech), x = rt(I, 1, "slider svelte-2nsgm5", null, x, {
        off: !Zt.speech
      }), On(C, Zt.disabledVolume), C.disabled = !Zt.speech, E.disabled = !Zt.speech, Fn(F, Zt.speechSource === "custom"), Fn(D, Zt.speechSource === "synth"), me.disabled = !Zt.speech;
    }), oe("change", l, (G) => Qr({
      effects: G.currentTarget.checked
    })), oe("change", f, (G) => Qr({
      sorry: G.currentTarget.checked
    })), oe("input", y, (G) => Qr({
      volume: Number(G.currentTarget.value)
    })), oe("change", A, (G) => Qr({
      speech: G.currentTarget.checked
    })), oe("input", C, (G) => Qr({
      disabledVolume: Number(G.currentTarget.value)
    })), oe("change", F, () => Qr({
      speechSource: "custom"
    })), oe("change", D, () => Qr({
      speechSource: "synth"
    })), oe("click", me, function(...G) {
      Ag == null ? void 0 : Ag.apply(this, G);
    }), z(n, t), wt();
  }
  pn([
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
  function Dk(n, e) {
    var _a, _b2;
    const t = co(n.beats, e), r = n.beats[t] ?? 0, s = n.beats[t + 1] ?? r + 60 / (n.tempo.bpm || 120), o = Math.max(1e-3, s - r), l = n.beats.slice(Math.max(0, t - 4), Math.max(0, t - 4) + 9), u = l.slice(1).map((A, I) => A - l[I]).sort((A, I) => A - I), d = u.length ? 60 / u[u.length >> 1] : n.tempo.bpm, f = co(n.downbeats, r + 1e-3), v = f >= 0 && Math.abs(n.downbeats[f] - r) < 1e-3, g = n.downbeats[f] ?? 0, y = f >= 0 ? Math.max(0, t - co(n.beats, g + 1e-3)) % 4 : t % 4, k = Math.min(n.curves.energy.length - 1, Math.max(0, Math.floor(e * n.curves.hz))), M = Math.min(n.curves.onset_density.length - 1, Math.max(0, Math.floor(e * n.curves.onset_density_hz))), m = co(n.sections, e);
    return {
      t: e,
      beat: Math.max(0, t),
      beatPhase: t < 0 ? 0 : Math.min(1, (e - r) / o),
      bpm: d,
      downbeat: v,
      barBeat: y,
      energy: n.curves.energy[k] ?? 0,
      brightness: n.curves.brightness[k] ?? 0,
      density: n.curves.onset_density[M] ?? 0,
      danceability: ((_b2 = n.curves.danceability) == null ? void 0 : _b2[Math.min((((_a = n.curves.danceability) == null ? void 0 : _a.length) ?? 1) - 1, Math.max(0, Math.floor((e - 4) * (n.curves.danceability_hz ?? 0.5))))]) ?? n.danceability,
      loudnessDb: n.curves.loudness_db[k] ?? -60,
      section: m + 1,
      sectionTime: e - (n.sections[m] ?? 0),
      analysis: n
    };
  }
  function $f(n, e) {
    var _a, _b2;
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
      const l = r.searchParams.get("list"), u = s === "youtu.be" ? r.pathname.slice(1) : r.searchParams.get("v") ?? ((_a = r.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/)) == null ? void 0 : _a[1]) ?? null, d = Number(((_b2 = r.searchParams.get("t")) == null ? void 0 : _b2.replace(/s$/, "")) ?? r.searchParams.get("start") ?? 0) || void 0;
      if (l && !u) return {
        kind: "youtube-list",
        listId: l,
        title: o || "YouTube playlist"
      };
      if (u) return {
        kind: "youtube",
        videoId: u,
        title: o || "YouTube video",
        start: d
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
  class Gc {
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
  class Bk extends Gc {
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
        var _a, _b2;
        const e = ((_a = this.el.error) == null ? void 0 : _a.code) ?? 0;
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
      this.el.src !== r && (this.el.src = r);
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
  function $k() {
    var _a;
    return ((_a = window.YT) == null ? void 0 : _a.Player) ? Promise.resolve() : si || (si = new Promise((n, e) => {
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
  class Uk extends Gc {
    constructor(e) {
      super(), this.host = e, this.kind = "youtube", this.controllable = true, this.player = null, this.ready = null, this.volume = 100, this.inList = false, this.title = "";
    }
    make() {
      return this.ready ? this.ready : (this.ready = $k().then(() => new Promise((e) => {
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
              var _a;
              (_a = this.player) == null ? void 0 : _a.setVolume(this.volume), e();
            },
            onStateChange: (r) => {
              var _a, _b2, _c2;
              if (r.data === 1) this.title = ((_b2 = (_a = this.player) == null ? void 0 : _a.getVideoData) == null ? void 0 : _b2.call(_a).title) ?? this.title, this.emit({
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
    async load(e, t = 0, r = false) {
      if (await this.make(), e.kind === "youtube") {
        this.inList = false;
        const s = {
          videoId: e.videoId,
          startSeconds: t || e.start || 0
        };
        r ? this.player.cueVideoById(s) : this.player.loadVideoById(s);
      } else if (e.kind === "youtube-list") {
        this.inList = true;
        const s = {
          list: e.listId,
          listType: "playlist"
        };
        r ? this.player.cuePlaylist(s) : this.player.loadPlaylist(s);
      } else throw new Error(`YouTube cannot play ${e.kind}`);
    }
    play() {
      var _a;
      (_a = this.player) == null ? void 0 : _a.playVideo();
    }
    pause() {
      var _a;
      (_a = this.player) == null ? void 0 : _a.pauseVideo();
    }
    position() {
      var _a, _b2;
      return ((_b2 = (_a = this.player) == null ? void 0 : _a.getCurrentTime) == null ? void 0 : _b2.call(_a)) ?? 0;
    }
    duration() {
      var _a, _b2;
      return ((_b2 = (_a = this.player) == null ? void 0 : _a.getDuration) == null ? void 0 : _b2.call(_a)) ?? 0;
    }
    setVolume(e) {
      var _a;
      this.volume = Math.round(Math.max(0, Math.min(1, e)) * 100), (_a = this.player) == null ? void 0 : _a.setVolume(this.volume);
    }
    nextWithin() {
      var _a;
      const e = (_a = this.player) == null ? void 0 : _a.getPlaylist();
      return !this.player || !e || this.player.getPlaylistIndex() >= e.length - 1 ? false : (this.player.nextVideo(), true);
    }
    destroy() {
      var _a;
      (_a = this.player) == null ? void 0 : _a.destroy(), this.player = null, this.ready = null, this.host.replaceChildren();
    }
  }
  class Wk extends Gc {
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
  const Ed = {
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
  }, zk = 2.5, Hk = 100, al = 8e-3, Ad = 16;
  let ll = null;
  function jk() {
    return ll || (ll = new AudioContext()), ll;
  }
  class cl {
    constructor(e) {
      this.analysisFor = e, this.kind = "track", this.controllable = true, this.settings = {
        ...Ed,
        target: {
          ...Ed.target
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
      }), this.ctx = jk(), this.out || (this.out = this.ctx.createGain(), this.out.connect(this.ctx.destination)), this.out.gain.value = this.volume, this.url !== e.track.audio || !this.buffer) {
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
      var _a, _b2;
      this.analysis = e, this.graph = (e == null ? void 0 : e.infinite) ?? null, this.from = /* @__PURE__ */ new Map();
      for (const [l, u, d] of ((_a = this.graph) == null ? void 0 : _a.jumps) ?? []) {
        let f = this.from.get(l);
        f || this.from.set(l, f = []), f.push([
          u,
          d
        ]);
      }
      const t = ((_b2 = this.graph) == null ? void 0 : _b2.beats) ?? 0, r = [], s = [], o = [];
      if (e) {
        const l = e.curves;
        for (let u = 0; u < t; u++) {
          const d = e.beats[u], f = Math.min(l.energy.length - 1, Math.floor(d * l.hz));
          r.push(l.energy[f] ?? 0), s.push(l.brightness[f] ?? 0);
          const v = l.danceability, g = v ? Math.min(v.length - 1, Math.max(0, Math.floor((d - 4) * (l.danceability_hz ?? 0.5)))) : 0;
          o.push(Math.min(1, ((v == null ? void 0 : v[g]) ?? e.danceability) / 2.5));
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
      }), this.startFrom(this.pausedAt), this.playing = true, this.timer = setInterval(() => this.schedule(), Hk), this.emit({
        type: "playing"
      }));
    }
    pause() {
      this.playing && (this.pausedAt = this.position(), this.playedBefore = this.played(), this.halt(), this.emit({
        type: "paused"
      }));
    }
    halt() {
      var _a;
      this.playing = false, this.timer && clearInterval(this.timer), this.timer = null;
      const e = ((_a = this.ctx) == null ? void 0 : _a.currentTime) ?? 0;
      for (const t of this.voices) this.stopVoice(t, e);
      this.voices = [], this.voice = null, this.anchors = [];
    }
    stopVoice(e, t) {
      if (e) try {
        if (e.start > t) {
          e.node.onended = null, e.node.stop(), e.node.disconnect(), this.voices = this.voices.filter((r) => r !== e);
          return;
        }
        e.gain.gain.cancelScheduledValues(t), e.gain.gain.setValueAtTime(e.gain.gain.value, t), e.gain.gain.linearRampToValueAtTime(0, t + al), e.node.stop(t + al + 0.01);
      } catch {
      }
    }
    startVoice(e, t) {
      const r = this.ctx, s = r.createBufferSource();
      s.buffer = this.buffer;
      const o = r.createGain();
      o.gain.setValueAtTime(0, e), o.gain.linearRampToValueAtTime(1, e + al), s.connect(o).connect(this.out), s.start(e, t);
      const l = {
        node: s,
        gain: o,
        start: e
      };
      return this.voices.push(l), s.onended = () => {
        var _a;
        this.voices = this.voices.filter((u) => u !== l), ((_a = this.voice) == null ? void 0 : _a.node) === s && this.playing && this.next < 0 && (this.playing = false, this.timer && clearInterval(this.timer), this.timer = null, this.pausedAt = 0, this.emit({
          type: "ended"
        }));
      }, l;
    }
    startFrom(e) {
      var _a;
      const r = this.ctx.currentTime + 0.05;
      this.startedAt = r, this.voice = this.startVoice(r, e);
      const s = ((_a = this.analysis) == null ? void 0 : _a.beats) ?? [], o = this.graph ? this.graph.beats : 0;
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
      var _a, _b2;
      if (!this.ctx || !this.playing) return;
      const e = ((_a = this.analysis) == null ? void 0 : _a.beats) ?? [], t = ((_b2 = this.graph) == null ? void 0 : _b2.beats) ?? 0;
      let r = 0;
      for (; this.next >= 0 && this.nextAt < this.ctx.currentTime + zk && r++ < 64; ) {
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
        const d = l + 1 < t ? e[l + 1] : -1;
        if (d < 0) {
          this.next = -1;
          break;
        }
        this.nextAt = u + (d - e[l]), this.next = l + 1;
      }
      const s = this.ctx.currentTime;
      for (; this.anchors.length > 2 && this.anchors[1].ctx <= s - 1; ) this.anchors.shift();
    }
    choose(e) {
      if (this.forced !== null) {
        const m = this.forced;
        return this.forced = null, m;
      }
      const t = this.settings, r = t.length > 0 && this.playedAt(this.nextAt) >= t.length;
      if (!t.on || r || !this.graph) return e;
      const s = this.graph.last_jump_back, o = t.length === 0 && s !== null;
      if (o && e > s) return this.rescue(s) ?? e;
      const l = (this.from.get(e) ?? []).filter(([m]) => !o || m <= s);
      if (!l.length) return e;
      const u = o && e === s;
      if (this.since < t.minBeats && !u) return e;
      const d = Math.min(2, this.since / 32), f = this.moodGap(e), v = [];
      if (!u) {
        let m = t.stay * (1 - 0.3 * d) + t.guide * (f - this.moodGap(e + 1, Ad)) * 2;
        v.push([
          e,
          m
        ]);
      }
      for (const [m, A] of l) {
        if (u && m >= e) continue;
        const I = this.recentness(m);
        let x = t.jumpiness * (0.4 + 0.6 * A) * (0.5 + d);
        x += t.novelty * (0.5 - I), x += t.guide * (f - this.moodGap(m, Ad)) * 2, v.push([
          m,
          x
        ]);
      }
      if (!v.length) return e;
      for (const m of v) m[1] = m[1] * (1 + t.noise * (Math.random() * 2 - 1)) + t.noise * 0.3 * Math.random();
      v.sort((m, A) => A[1] - m[1]);
      const g = v.slice(0, Math.max(1, Math.round(t.dither))), y = Math.min(...g.map((m) => m[1])), k = g.map((m) => m[1] - y + 0.05);
      let M = Math.random() * k.reduce((m, A) => m + A, 0);
      for (let m = 0; m < g.length; m++) if (M -= k[m], M <= 0) return g[m][0];
      return g[0][0];
    }
    rescue(e) {
      let t = null;
      for (const [r, s] of this.from.get(e) ?? []) r < e && (!t || s > t[1]) && (t = [
        r,
        s
      ]);
      return t ? t[0] : null;
    }
    moodGap(e, t = 1) {
      const r = this.settings.target, s = [
        "energy",
        "brightness",
        "danceability"
      ].filter((d) => r[d] !== null);
      if (!s.length) return 0;
      let o = 0, l = 0;
      const u = this.mood.energy.length;
      for (let d = e; d < Math.min(u, e + t); d++) for (const f of s) o += Math.abs((this.mood[f][d] ?? 0) - r[f]), l++;
      return l ? o / l : 1;
    }
    recentness(e) {
      for (let t = this.recent.length - 1; t >= 0; t--) if (Math.abs(this.recent[t] - e) < 4) return 1 - (this.recent.length - 1 - t) / this.recent.length;
      return 0;
    }
    hasMap() {
      var _a;
      return !!((_a = this.graph) == null ? void 0 : _a.jumps.length);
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
      var _a;
      return ((_a = this.buffer) == null ? void 0 : _a.duration) ?? 0;
    }
    setVolume(e) {
      this.volume = Math.max(0, Math.min(1, e)), this.out && this.ctx && this.out.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
    goTo(e) {
      var _a, _b2;
      const t = ((_a = this.graph) == null ? void 0 : _a.beats) ?? 0;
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
      const d = this.jumpLog.filter((f) => f.at > s).length;
      this.jumpLog = this.jumpLog.filter((f) => f.at <= s), this.jumpCount -= d, this.voice = this.voices.filter((f) => f.start <= s).pop() ?? null, this.anchors = this.anchors.slice(0, o), this.next = l.beat + 1, this.nextAt = u, this.forced = e, this.schedule();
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
      var _a, _b2, _c2;
      const e = this.position(), t = ((_a = this.analysis) == null ? void 0 : _a.beats) ?? [];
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
  const Md = 15, Vk = 0.15;
  function ul(n) {
    return n.kind === "track" ? `${n.track.title} \xB7 ${n.track.artist}` : n.title;
  }
  function Uf(n, e) {
    const t = [];
    for (const r of n) if ("album" in r) {
      const s = e.find((o) => o.id === r.album);
      if (s) for (const o of s.tracks) t.push({
        kind: "track",
        track: o,
        album: s
      });
    } else t.push($f(r.url, r.title));
    return t;
  }
  class qk {
    constructor(e = null) {
      this.host = e, this.items = [], this.index = -1, this.state = "stopped", this.automatic = true, this.shuffle = false, this.volume = 0.8, this.note = "", this.sources = {}, this.infiniteOn = false, this.source = null, this.offSource = null, this.failures = 0, this.retries = 0, this.lastPos = -1, this.stillFor = 0, this.watchdog = null, this.holds = /* @__PURE__ */ new Map(), this.holdId = 0, this.resumeAfterHold = false, this.listeners = /* @__PURE__ */ new Set(), this.history = [], this.analysis = null, this.analyses = /* @__PURE__ */ new Map(), this.resumeAt = 0, this.wentOffline = () => {
        (this.state === "playing" || this.state === "waiting" || this.state === "loading") && (this.note = "Offline: the music carries on when the network is back", this.setState("offline"));
      }, this.cameOnline = () => {
        var _a;
        this.state === "offline" && this.index >= 0 && (this.note = "Back online", this.playAt(this.index, false, ((_a = this.source) == null ? void 0 : _a.position()) ?? 0));
      }, typeof window < "u" && (window.addEventListener("offline", this.wentOffline), window.addEventListener("online", this.cameOnline)), this.watchdog = setInterval(() => this.watch(), 1e3);
    }
    setHost(e) {
      var _a, _b2;
      if (e === this.host) return;
      this.host = e;
      const t = this.source;
      for (const o of [
        "youtube",
        "bandcamp"
      ]) {
        const l = this.sources[o];
        l && (l === t && (this.resumeAt = l.position(), (_a = this.offSource) == null ? void 0 : _a.call(this), this.offSource = null, this.source = null, this.note = "Stopped when its panel closed: open it and press play to carry on", this.setState("paused")), l.destroy(), delete this.sources[o]);
      }
      const r = (_b2 = this.items[this.index]) == null ? void 0 : _b2.item, s = r && (r.kind === "youtube" || r.kind === "youtube-list" || r.kind === "bandcamp");
      e && s && !this.source && this.playAt(this.index, false, this.resumeAt, false);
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
      this.add($f(e), t);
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
      var _a, _b2, _c2;
      if (e === this.infiniteOn) return;
      this.infiniteOn = e, this.note = e ? "Infinite: our pieces play on, jumping between beats that sound alike" : "Infinite off: each piece plays straight through";
      const t = (_a = this.items[this.index]) == null ? void 0 : _a.item, r = this.state === "playing" || this.state === "loading" || this.state === "waiting";
      if ((t == null ? void 0 : t.kind) === "track" && this.index >= 0) {
        const s = ((_b2 = this.source) == null ? void 0 : _b2.position()) ?? 0;
        (_c2 = this.source) == null ? void 0 : _c2.pause(), this.playAt(this.index, false, s, r);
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
      return e || (e = new cl((t) => this.analysisAt(t)), this.sources.infinite = e), e;
    }
    analysisAt(e) {
      let t = this.analyses.get(e);
      return t || (t = fetch(e).then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
        return r.json();
      }).catch((r) => (console.warn(`[jukebox] analysis ${e} did not load:`, r), this.analyses.delete(e), null)), this.analyses.set(e, t)), t;
    }
    play() {
      if (this.holds.size) {
        this.resumeAfterHold = true, this.changed();
        return;
      }
      if (this.index < 0 || !this.source) {
        this.next(true);
        return;
      }
      this.state === "failed" && (this.failures = 0), this.source.play();
    }
    pause() {
      var _a;
      this.resumeAfterHold = false, (_a = this.source) == null ? void 0 : _a.pause(), this.source && !this.source.controllable && this.setState("paused");
    }
    toggle() {
      this.state === "playing" || this.state === "loading" || this.state === "waiting" ? this.pause() : this.play();
    }
    stop() {
      var _a;
      (_a = this.source) == null ? void 0 : _a.pause(), this.setState("stopped");
    }
    get rolling() {
      return this.state === "playing" || this.state === "loading" || this.state === "waiting" || this.index < 0;
    }
    async next(e = this.rolling) {
      var _a, _b2;
      if (e && ((_b2 = (_a = this.source) == null ? void 0 : _a.nextWithin) == null ? void 0 : _b2.call(_a))) return;
      const t = this.pick(1);
      if (t < 0) {
        this.note = "Nothing to play: check some pieces", this.setState("stopped");
        return;
      }
      await this.playAt(t, true, 0, e);
    }
    async prev(e = this.rolling) {
      var _a;
      const t = ((_a = this.source) == null ? void 0 : _a.position()) ?? 0;
      if (this.source && this.index >= 0 && t > (e ? 4 : 0.25)) {
        await this.playAt(this.index, false, 0, e);
        return;
      }
      const r = this.history.pop();
      if (r !== void 0 && r !== this.index) {
        await this.playAt(r, false, 0, e);
        return;
      }
      const s = this.pick(-1);
      s >= 0 && await this.playAt(s, false, 0, e);
    }
    async choose(e) {
      await this.playAt(e, true, 0, this.rolling);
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
    async playAt(e, t = true, r = 0, s = true) {
      var _a, _b2;
      const o = this.items[e];
      if (!o) return;
      t && this.index >= 0 && this.index !== e && this.history.push(this.index), this.history.length > 100 && this.history.shift(), this.index = e, this.retries = 0, this.stillFor = 0, this.lastPos = -1;
      const l = o.item;
      if (this.analysis = null, l.kind === "track" && l.track.analysis && this.fetchAnalysis(l.track.analysis, e), l.kind === "page") {
        window.open(l.url, "_blank", "noopener"), this.note = `${l.title} opened in a tab of its own: it does not play inside another page`, this.setState("paused");
        return;
      }
      const u = this.sourceFor(l);
      u !== this.source && ((_a = this.source) == null ? void 0 : _a.pause(), (_b2 = this.offSource) == null ? void 0 : _b2.call(this), this.source = u, this.offSource = u.on((d) => this.heard(d))), this.setState("loading");
      try {
        if (await u.load(l, r, !s), this.applyVolume(), !u.controllable) {
          this.note = "Press play in the player below. The Jukebox cannot start or stop it, so it waits for you to choose the next piece.", this.setState("paused");
          return;
        }
        if (u instanceof cl && !u.hasMap() && (this.note = "This piece has no jump map (its analysis did not load): it plays straight through", console.warn("[jukebox] Infinite Jukebox: no jump map for", ul(l))), !s) {
          u.pause(), this.note = r > 0 ? "" : "Cued at the start: press play to begin on the first note", this.setState("paused");
          return;
        }
        if (this.holds.size) {
          this.resumeAfterHold = true, u.pause(), this.setState("paused");
          return;
        }
        u.play();
      } catch (d) {
        this.heard({
          type: "error",
          message: d.message,
          fatal: !!navigator.onLine
        });
      }
    }
    fetchAnalysis(e, t) {
      return this.analysisAt(e).then((r) => (this.index === t && (this.analysis = r, this.changed()), r));
    }
    music() {
      var _a;
      return !this.analysis || this.state !== "playing" ? null : Dk(this.analysis, ((_a = this.source) == null ? void 0 : _a.position()) ?? 0);
    }
    sourceFor(e) {
      if (this.infiniteOn && e.kind === "track" && e.track.analysis) return this.infiniteSource();
      const t = e.kind === "track" || e.kind === "audio" ? "audio" : e.kind === "bandcamp" ? "bandcamp" : "youtube";
      let r = this.sources[t];
      if (!r) {
        const s = this.host ?? document.createElement("div");
        r = t === "audio" ? new Bk() : t === "bandcamp" ? new Wk(s) : new Uk(s), this.sources[t] = r;
      }
      return r;
    }
    heard(e) {
      var _a;
      switch (e.type) {
        case "playing": {
          this.failures = 0, this.retries = 0, /^(Offline|Back online|Cued at the start)|trying again/.test(this.note) && (this.note = "");
          const t = (_a = this.items[this.index]) == null ? void 0 : _a.item, r = this.source;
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
      var _a;
      if (!navigator.onLine) {
        this.note = "Offline: the music carries on when the network is back", this.setState("offline");
        return;
      }
      const r = this.items[this.index] ? ul(this.items[this.index].item) : "the piece";
      if (!t && this.retries < 3) {
        this.retries++;
        const o = 1e3 * 2 ** this.retries;
        this.note = `${r}: ${e}; trying again in ${o / 1e3} s`, this.setState("waiting");
        const l = ((_a = this.source) == null ? void 0 : _a.position()) ?? 0, u = this.index;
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
      var _a;
      if (this.state !== "playing" && this.state !== "waiting") {
        this.stillFor = 0;
        return;
      }
      const e = ((_a = this.source) == null ? void 0 : _a.position()) ?? 0;
      Math.abs(e - this.lastPos) < 0.05 ? this.stillFor++ : this.stillFor = 0, this.lastPos = e, this.stillFor >= Md && (this.stillFor = 0, this.recover(`stuck for ${Md} s`, this.retries >= 2)), this.changed();
    }
    interrupt(e = "pause") {
      var _a;
      const t = ++this.holdId, r = this.state === "playing" || this.state === "loading" || this.state === "waiting";
      return this.holds.size || (this.resumeAfterHold = r), this.holds.set(t, e), e === "pause" && ((_a = this.source) == null ? void 0 : _a.pause()), this.applyVolume(), this.changed(), () => {
        var _a2;
        this.holds.delete(t) && (this.applyVolume(), !this.holds.size && this.resumeAfterHold && ((_a2 = this.source) == null ? void 0 : _a2.play()), this.changed());
      };
    }
    applyVolume() {
      var _a;
      const e = [
        ...this.holds.values()
      ].includes("duck");
      (_a = this.source) == null ? void 0 : _a.setVolume(e ? this.volume * Vk : this.volume);
    }
    setState(e) {
      this.state = e, this.changed();
    }
    get view() {
      var _a, _b2, _c2, _d2, _e3;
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
          label: ul(t.item)
        })),
        current: ((_a = this.items[this.index]) == null ? void 0 : _a.item) ?? null,
        position: ((_b2 = this.source) == null ? void 0 : _b2.position()) ?? 0,
        duration: ((_c2 = this.source) == null ? void 0 : _c2.duration()) || (((_d2 = this.items[this.index]) == null ? void 0 : _d2.item.kind) === "track" ? this.items[this.index].item.track.seconds ?? 0 : 0),
        volume: this.volume,
        note: this.note,
        interrupted: e.includes("pause") ? "pause" : e.length ? "duck" : null,
        manual: !!this.source && !this.source.controllable,
        infinite: this.infiniteOn,
        played: this.source instanceof cl ? this.source.played() : ((_e3 = this.source) == null ? void 0 : _e3.position()) ?? 0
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
  function Wf(n) {
    return uo || (uo = new qk(), uo.setItems(n())), uo;
  }
  const zf = [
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
  ], Hf = [
    {
      album: "jerry-martin/be-tonal"
    }
  ];
  var Yk = X(`<div class="infinite-room svelte-eean8a"><canvas class="infinite-map svelte-eean8a" title="The Infinite Jukebox's map: the piece's beats round the circle, colored by their sound, and the jumps between beats that sound alike. Click a beat to go there."></canvas></div>`);
  function Gk(n, e) {
    bt(e, true);
    let t = Mt(e, "size", 3, 260), r = Q(null), s = Q(0);
    const o = ve(() => Math.max(80, Math.floor(i(s) ? Math.min(t(), i(s)) : t())));
    let l = null, u = "", d = 0;
    const f = (C, E) => {
      const R = E / 2, F = E / 2 - 2, $ = F - Math.max(8, E * 0.06);
      return {
        c: R,
        rOut: F,
        rIn: $,
        ang: (W) => -Math.PI / 2 + 2 * Math.PI * (W + 0.5) / C
      };
    };
    function v(C, E) {
      const R = parseInt(C.slice(1), 16);
      return `rgba(${R >> 16 & 255},${R >> 8 & 255},${R & 255},${E})`;
    }
    function g(C, E, R, F) {
      const $ = E.rIn - 1, D = E.ang(R), W = E.ang(F), me = E.c + $ * Math.cos(D), be = E.c + $ * Math.sin(D), Z = E.c + $ * Math.cos(W), se = E.c + $ * Math.sin(W);
      let K = Math.abs(D - W);
      K > Math.PI && (K = 2 * Math.PI - K);
      const te = 0.15 + 0.5 * (1 - K / Math.PI), de = E.c + ((me + Z) / 2 - E.c) * te, G = E.c + ((be + se) / 2 - E.c) * te;
      C.beginPath(), C.moveTo(me, be), C.quadraticCurveTo(de, G, Z, se), C.stroke();
    }
    function y(C, E, R) {
      var _a, _b2, _c2;
      const F = C.graph;
      l = document.createElement("canvas"), l.width = l.height = E * R;
      const $ = l.getContext("2d");
      $.scale(R, R);
      const D = F.beats, W = f(D, E);
      $.lineWidth = 1;
      const me = /* @__PURE__ */ new Map();
      for (const se of F.jumps) {
        const K = me.get(se[0]);
        (!K || se[2] > K[2]) && me.set(se[0], se);
      }
      const be = /* @__PURE__ */ new Set();
      for (const [se, K, te] of me.values()) {
        const de = se < K ? `${se}:${K}` : `${K}:${se}`;
        if (be.has(de)) continue;
        be.add(de);
        const G = $.createLinearGradient(W.c + W.rIn * Math.cos(W.ang(se)), W.c + W.rIn * Math.sin(W.ang(se)), W.c + W.rIn * Math.cos(W.ang(K)), W.c + W.rIn * Math.sin(W.ang(K)));
        G.addColorStop(0, v(((_a = F.colors) == null ? void 0 : _a[se]) ?? "#888888", 0.25 + 0.45 * te)), G.addColorStop(1, v(((_b2 = F.colors) == null ? void 0 : _b2[K]) ?? "#888888", 0.25 + 0.45 * te)), $.strokeStyle = G, g($, W, se, K);
      }
      const Z = 2 * Math.PI / D;
      for (let se = 0; se < D; se++) {
        const K = W.ang(se);
        $.beginPath(), $.arc(W.c, W.c, W.rOut, K - Z / 2, K + Z / 2 + 2e-3), $.arc(W.c, W.c, W.rIn, K + Z / 2 + 2e-3, K - Z / 2, true), $.closePath(), $.fillStyle = ((_c2 = F.colors) == null ? void 0 : _c2[se]) ?? "#888", $.fill();
      }
    }
    let k = "";
    function M() {
      d = requestAnimationFrame(M);
      try {
        m();
      } catch (C) {
        const E = C.message;
        E !== k && (k = E, console.error("Infinite Jukebox map:", C));
      }
    }
    function m() {
      var _a, _b2;
      if (!i(r)) return;
      const C = i(r).getContext("2d");
      if (!C) return;
      const E = window.devicePixelRatio || 1, R = i(o);
      i(r).width !== R * E && (i(r).width = i(r).height = R * E, u = ""), C.setTransform(1, 0, 0, 1, 0, 0), C.clearRect(0, 0, i(r).width, i(r).height);
      const F = (_a = e.source) == null ? void 0 : _a.state();
      if (!(F == null ? void 0 : F.graph)) {
        C.scale(E, E), C.fillStyle = "rgba(255,255,255,0.5)", C.font = "12px system-ui, sans-serif", C.textAlign = "center", C.fillText(e.source ? "No map for this piece" : "Play one of our pieces", R / 2, R / 2);
        return;
      }
      const $ = `${F.beatTimes.length}:${F.graph.jumps.length}:${(_b2 = F.graph.colors) == null ? void 0 : _b2[0]}:${R}:${E}`;
      ($ !== u || !l) && (y(F, R, E), u = $), C.drawImage(l, 0, 0), C.scale(E, E);
      const D = F.graph.beats, W = f(D, R);
      C.lineWidth = 1.6;
      for (const [de, G] of F.graph.jumps) de === F.beat + 1 && (C.strokeStyle = "rgba(255,255,255,0.55)", g(C, W, de, G));
      if (F.lastJump) {
        const de = F.played - F.lastJump.played, G = Math.max(0.25, 1 - de / 4);
        C.lineWidth = 4, C.strokeStyle = `rgba(60,255,40,${G})`, g(C, W, F.lastJump.from, F.lastJump.to);
      }
      if (F.beat >= 0 && F.beat < D) {
        const de = W.ang(F.beat);
        C.lineWidth = 2, C.strokeStyle = "rgba(255,255,255,0.9)", C.beginPath(), C.moveTo(W.c + W.rIn * 0.35 * Math.cos(de), W.c + W.rIn * 0.35 * Math.sin(de)), C.lineTo(W.c + (W.rIn - 2) * Math.cos(de), W.c + (W.rIn - 2) * Math.sin(de)), C.stroke(), C.beginPath(), C.arc(W.c + (W.rOut + W.rIn) / 2 * Math.cos(de), W.c + (W.rOut + W.rIn) / 2 * Math.sin(de), Math.max(3.5, (W.rOut - W.rIn) * 0.5 + 1), 0, 2 * Math.PI), C.fillStyle = "#ffffff", C.fill(), C.strokeStyle = "#000", C.lineWidth = 1.5, C.stroke();
      }
      const me = (de) => `${Math.floor(de / 60)}:${String(Math.floor(de % 60)).padStart(2, "0")}`, be = `${F.jumps} jump${F.jumps === 1 ? "" : "s"} \xB7 ${me(F.played)} played`, Z = F.ending ? "heading for the ending" : `beat ${F.beat + 1} of ${D}`, se = Math.max(11, Math.round(R / 20));
      C.font = `600 ${se}px system-ui, sans-serif`, C.textAlign = "center", C.textBaseline = "middle";
      const K = Math.max(C.measureText(be).width, C.measureText(Z).width) + se * 1.4, te = se * 3;
      C.fillStyle = "rgba(0,0,0,0.78)", C.beginPath(), C.roundRect(R / 2 - K / 2, R / 2 - te / 2, K, te, se * 0.6), C.fill(), C.fillStyle = "#ffffff", C.fillText(be, R / 2, R / 2 - se * 0.6), C.font = `${se}px system-ui, sans-serif`, C.fillStyle = "rgba(255,255,255,0.75)", C.fillText(Z, R / 2, R / 2 + se * 0.65);
    }
    yt(() => (d = requestAnimationFrame(M), () => cancelAnimationFrame(d)));
    function A(C) {
      var _a, _b2;
      const E = (_a = e.source) == null ? void 0 : _a.state();
      if (!(E == null ? void 0 : E.graph) || !i(r)) return;
      const R = i(r).getBoundingClientRect(), F = C.clientX - R.left - R.width / 2, $ = C.clientY - R.top - R.height / 2, D = Math.hypot(F, $) / (R.width / i(o)), W = f(E.graph.beats, i(o));
      if (D < W.rIn - 12 || D > W.rOut + 6) return;
      let me = Math.atan2($, F) + Math.PI / 2;
      me < 0 && (me += 2 * Math.PI), (_b2 = e.source) == null ? void 0 : _b2.goTo(Math.floor(me / (2 * Math.PI) * E.graph.beats));
    }
    var I = Yk(), x = S(I);
    fn(x, (C) => L(r, C), () => i(r)), _(I), ue(() => Lt(x, `width: ${i(o) ?? ""}px; height: ${i(o) ?? ""}px`)), oe("click", x, A), Jm(I, "clientWidth", (C) => L(s, C)), z(n, I), wt();
  }
  pn([
    "click"
  ]);
  var Xk = X('<img class="cover svelte-197vs7s"/>'), Kk = X('<div class="by svelte-197vs7s"> <i> </i> </div>'), Jk = X('<p class="note svelte-197vs7s"> </p>'), Qk = X('<p class="inf-hint svelte-197vs7s">Press <b>\u221E Infinite</b> to play our pieces on as long as you like, jumping between beats that sound alike, and see the map.</p>'), Zk = X('<p class="inf-hint svelte-197vs7s">The Infinite Jukebox plays our own pieces: pick one from the list below to see its map.</p>'), e2 = X("<option> </option>"), t2 = X("<option> </option>"), n2 = X("<option> </option>"), r2 = X('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), s2 = X('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"><input type="checkbox"/> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), i2 = X(`<div class="inf-row svelte-197vs7s"><label title="How long to play before heading for the piece's own ending" class="svelte-197vs7s">Length <select></select></label> <label title="Pick at random among the best this many choices, weighted by score (1: always the best)" class="svelte-197vs7s">Best of <select></select></label> <label title="Beats to play after a jump before the next" class="svelte-197vs7s">Gap <select></select></label></div> <details class="inf-more svelte-197vs7s"><summary class="svelte-197vs7s">How it chooses</summary> <p class="inf-gloss svelte-197vs7s">At every beat each choice, carrying on or one of the jumps from here, gets a score from these rules, each as strong as its slider. Noise is added, and one of the best is picked.</p> <!> <p class="inf-gloss svelte-197vs7s">The mood to head for (Essentia's measures of the piece, low to high):</p> <!></details>`, 1), o2 = X('<div class="infinite svelte-197vs7s"><!> <!></div>'), a2 = X("<span><b> </b> </span>"), l2 = X('<p class="tnote svelte-197vs7s"> </p>'), c2 = X('<a target="_blank" rel="noopener" class="svelte-197vs7s"> </a>'), u2 = X('<div class="credits"><div class="musicians svelte-197vs7s"></div> <!> <div class="links svelte-197vs7s"></div> <details class="svelte-197vs7s"><summary> </summary> <p class="svelte-197vs7s"> </p> <p class="perm svelte-197vs7s"> </p></details></div>'), d2 = X('<button type="button" class="x svelte-197vs7s" title="Take it off the list">\xD7</button>'), h2 = X('<li><input type="checkbox" class="svelte-197vs7s"/> <button type="button" class="pick svelte-197vs7s"> </button> <!></li>'), f2 = X(`<div class="now svelte-197vs7s"><!> <div class="what svelte-197vs7s"><div class="title svelte-197vs7s"> </div> <!> <div class="state svelte-197vs7s"><span class="clock svelte-197vs7s"> </span> </div></div></div> <div class="controls svelte-197vs7s"><button type="button" title="Back: the start of this piece, or the one before. Paused, it waits there: cued to begin on the first note." class="svelte-197vs7s">\u23EE</button> <button type="button" class="big svelte-197vs7s"> </button> <button type="button" title="Next piece. Paused, it waits at its start: cued to begin on the first note." class="svelte-197vs7s">\u23ED</button> <button type="button"> </button> <button type="button"><span class="inf-sign svelte-197vs7s">\u221E</span> Infinite</button> <button type="button">\u{1F500}</button> <input type="range" min="0" max="1" step="0.01" aria-label="Volume" title="Volume" class="svelte-197vs7s"/></div> <!> <!> <!> <!> <ol class="list svelte-197vs7s"></ol> <form class="add svelte-197vs7s"><input type="url" placeholder="A YouTube video or playlist, a Bandcamp embed, an MP3\u2026" aria-label="Add music by its address" class="svelte-197vs7s"/> <button type="submit">Add</button></form> <p class="tribute svelte-197vs7s">The Infinite Jukebox is based on the work of <a href="https://musicmachinery.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Paul Lamere</a> at <a href="https://en.wikipedia.org/wiki/The_Echo_Nest" target="_blank" rel="noopener" class="svelte-197vs7s">The Echo Nest</a>: his <a href="https://musicmachinery.com/2012/11/12/the-infinite-jukebox/" target="_blank" rel="noopener" class="svelte-197vs7s">Infinite Jukebox</a>,
			made at the Boston Music Hack Day in November 2012
			(<a href="https://musicmachinery.substack.com/p/the-infinite-jukebox-10-years-later" target="_blank" rel="noopener" class="svelte-197vs7s">ten years later</a>),
			which played a song forever by jumping between beats that sound alike, using The Echo Nest's analysis of music by <a href="https://www.media.mit.edu/people/tristan/overview/" target="_blank" rel="noopener" class="svelte-197vs7s">Tristan Jehan</a>, <a href="https://variogram.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Brian Whitman</a> and their colleagues.
			Izzy Dahanela's <a href="https://github.com/UnderMybrella/EternalJukebox" target="_blank" rel="noopener" class="svelte-197vs7s">Eternal Jukebox</a> carried it on. This one makes its own analysis from the audio with <a href="https://essentia.upf.edu/" target="_blank" rel="noopener" class="svelte-197vs7s">Essentia</a>.</p>`, 1), p2 = X("<div><div></div> <!></div>");
  function m2(n, e) {
    bt(e, true);
    let t = Mt(e, "jukebox", 3, null), r = Mt(e, "compact", 3, false), s = Q(void 0), o = Q(null), l = Q(""), u = null;
    vr(() => {
      u = t() ?? Wf(() => Uf(Hf, zf)), u.setHost(i(s) ?? null);
      const D = u.subscribe((W) => L(o, W, true));
      return () => {
        D(), u == null ? void 0 : u.setHost(null);
      };
    });
    const d = (D) => Number.isFinite(D) && D > 0 ? `${Math.floor(D / 60)}:${String(Math.floor(D % 60)).padStart(2, "0")}` : "0:00", f = (D) => D.state === "playing" || D.state === "loading" || D.state === "waiting";
    function v(D) {
      return (D == null ? void 0 : D.kind) === "track" ? D : null;
    }
    function g() {
      !i(l).trim() || !u || (u.addUrl(i(l).trim(), true), L(l, ""));
    }
    let y = Q(null);
    function k(D) {
      u && L(y, structuredClone(u.infiniteSettings(D)), true);
    }
    function M(D, W) {
      k({
        target: {
          [D]: W ? 0.5 : null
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
    ], A = [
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
    ], I = {
      stopped: "Stopped",
      loading: "Loading\u2026",
      playing: "Playing",
      paused: "Paused",
      waiting: "Buffering\u2026",
      offline: "Offline",
      failed: "Nothing would play"
    };
    var x = p2();
    let C;
    var E = S(x);
    let R;
    fn(E, (D) => L(s, D), () => i(s));
    var F = T(E, 2);
    {
      var $ = (D) => {
        const W = ve(() => v(i(o).current)), me = ve(() => {
          var _a;
          return i(o).current ? i(W) ? i(W).track.title : (_a = i(o).items[i(o).index]) == null ? void 0 : _a.label : "Nothing playing";
        });
        var be = f2(), Z = xt(be), se = S(Z);
        {
          var K = (Ne) => {
            var De = Xk();
            ue(() => {
              re(De, "src", i(W).album.cover), re(De, "alt", `${i(W).album.title ?? ""} cover`);
            }), z(Ne, De);
          };
          Re(se, (Ne) => {
            var _a;
            ((_a = i(W)) == null ? void 0 : _a.album.cover) && Ne(K);
          });
        }
        var te = T(se, 2), de = S(te), G = S(de, true);
        _(de);
        var pe = T(de, 2);
        {
          var Se = (Ne) => {
            var De = Kk(), Te = S(De), Ae = T(Te), Ze = S(Ae, true);
            _(Ae);
            var kt = T(Ae);
            _(De), ue(() => {
              re(De, "title", `${i(W).track.artist ?? ""}, ${i(W).album.title ?? ""} (${i(W).album.year ?? ""}), track ${i(W).track.track ?? ""}`), J(Te, `${i(W).track.artist ?? ""} \xB7 `), J(Ze, i(W).album.title), J(kt, ` (${i(W).album.year ?? ""}) \xB7 track ${i(W).track.track ?? ""}`);
            }), z(Ne, De);
          };
          Re(pe, (Ne) => {
            i(W) && Ne(Se);
          });
        }
        var Le = T(pe, 2), _e3 = S(Le), q = S(_e3);
        _(_e3);
        var fe = T(_e3);
        _(Le), _(te), _(Z);
        var xe = T(Z, 2), Pe = S(xe), he = T(Pe, 2), Ue = S(he, true);
        _(he);
        var Ye = T(he, 2), qe = T(Ye, 2);
        let ae;
        var U = S(qe, true);
        _(qe);
        var ce = T(qe, 2);
        let Y;
        var Fe = T(ce, 2);
        let Be;
        var ht = T(Fe, 2);
        It(ht), _(xe);
        var ie = T(xe, 2);
        {
          var we = (Ne) => {
            var De = Jk(), Te = S(De, true);
            _(De), ue(() => J(Te, i(o).note)), z(Ne, De);
          };
          Re(ie, (Ne) => {
            i(o).note && Ne(we);
          });
        }
        var ee = T(ie, 2);
        {
          var Ge = (Ne) => {
            var De = Qk();
            z(Ne, De);
          }, We = (Ne) => {
            var De = Zk();
            z(Ne, De);
          };
          Re(ee, (Ne) => {
            var _a;
            i(o).infinite ? ((_a = i(o).current) == null ? void 0 : _a.kind) !== "track" && Ne(We, 1) : Ne(Ge);
          });
        }
        var ze = T(ee, 2);
        {
          var lt = (Ne) => {
            const De = ve(() => i(y) ?? (u == null ? void 0 : u.infiniteSettings()) ?? null);
            var Te = o2(), Ae = S(Te);
            {
              let et = ve(() => (u == null ? void 0 : u.infinite()) ?? null), Ot = ve(() => r() ? 180 : 250);
              Gk(Ae, {
                get source() {
                  return i(et);
                },
                get size() {
                  return i(Ot);
                }
              });
            }
            var Ze = T(Ae, 2);
            {
              var kt = (et) => {
                var Ot = i2(), _t3 = xt(Ot), Pt = S(_t3), Xe = T(S(Pt));
                Qe(Xe, 21, () => A, ([Ee, tt]) => Ee, (Ee, tt) => {
                  var ut = ve(() => dl(i(tt), 2));
                  let nt = () => i(ut)[0], tn = () => i(ut)[1];
                  var nn = e2(), Pn = S(nn, true);
                  _(nn);
                  var Nn = {};
                  ue(() => {
                    J(Pn, tn()), Nn !== (Nn = nt()) && (nn.value = (nn.__value = nt()) ?? "");
                  }), z(Ee, nn);
                }), _(Xe);
                var jt;
                us(Xe), _(Pt);
                var Vt = T(Pt, 2), mt = T(S(Vt));
                Qe(mt, 20, () => [
                  1,
                  2,
                  3,
                  4,
                  5
                ], (Ee) => Ee, (Ee, tt) => {
                  var ut = t2(), nt = S(ut, true);
                  _(ut);
                  var tn = {};
                  ue(() => {
                    J(nt, tt), tn !== (tn = tt) && (ut.value = (ut.__value = tt) ?? "");
                  }), z(Ee, ut);
                }), _(mt);
                var Je;
                us(mt), _(Vt);
                var Tt = T(Vt, 2), Ft = T(S(Tt));
                Qe(Ft, 20, () => [
                  4,
                  8,
                  16,
                  32,
                  64
                ], (Ee) => Ee, (Ee, tt) => {
                  var ut = n2(), nt = S(ut, true);
                  _(ut);
                  var tn = {};
                  ue(() => {
                    J(nt, tt), tn !== (tn = tt) && (ut.value = (ut.__value = tt) ?? "");
                  }), z(Ee, ut);
                }), _(Ft);
                var an;
                us(Ft), _(Tt), _(_t3);
                var _n2 = T(_t3, 2), cn = T(S(_n2), 4);
                Qe(cn, 17, () => m, (Ee) => Ee.key, (Ee, tt) => {
                  var ut = r2(), nt = S(ut), tn = S(nt, true);
                  _(nt);
                  var nn = T(nt, 2);
                  It(nn), _(ut), ue(() => {
                    re(ut, "title", i(tt).about), J(tn, i(tt).label), On(nn, i(De)[i(tt).key]);
                  }), oe("input", nn, (Pn) => k({
                    [i(tt).key]: Pn.currentTarget.valueAsNumber
                  })), z(Ee, ut);
                });
                var Et = T(cn, 4);
                Qe(Et, 16, () => [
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
                ], ([Ee, tt]) => Ee, (Ee, tt) => {
                  var ut = ve(() => dl(tt, 2));
                  let nt = () => i(ut)[0], tn = () => i(ut)[1];
                  const nn = ve(nt);
                  var Pn = s2(), Nn = S(Pn), H = S(Nn);
                  It(H);
                  var ge = T(H);
                  _(Nn);
                  var $e = T(Nn, 2);
                  It($e), _(Pn), ue((st) => {
                    re(Pn, "title", `Head for ${st ?? ""} this high; unchecked, any`), Fn(H, i(De).target[i(nn)] !== null), J(ge, ` ${tn() ?? ""}`), $e.disabled = i(De).target[i(nn)] === null, On($e, i(De).target[i(nn)] ?? 0.5);
                  }, [
                    () => tn().toLowerCase()
                  ]), oe("change", H, (st) => M(i(nn), st.currentTarget.checked)), oe("input", $e, (st) => k({
                    target: {
                      [i(nn)]: st.currentTarget.valueAsNumber
                    }
                  })), z(Ee, Pn);
                }), _(_n2), ue(() => {
                  jt !== (jt = i(De).length) && (Xe.value = (Xe.__value = i(De).length) ?? "", jr(Xe, i(De).length)), Je !== (Je = i(De).dither) && (mt.value = (mt.__value = i(De).dither) ?? "", jr(mt, i(De).dither)), an !== (an = i(De).minBeats) && (Ft.value = (Ft.__value = i(De).minBeats) ?? "", jr(Ft, i(De).minBeats));
                }), oe("change", Xe, (Ee) => k({
                  length: Number(Ee.currentTarget.value)
                })), oe("change", mt, (Ee) => k({
                  dither: Number(Ee.currentTarget.value)
                })), oe("change", Ft, (Ee) => k({
                  minBeats: Number(Ee.currentTarget.value)
                })), z(et, Ot);
              };
              Re(Ze, (et) => {
                i(De) && et(kt);
              });
            }
            _(Te), z(Ne, Te);
          };
          Re(ze, (Ne) => {
            var _a;
            i(o).infinite && ((_a = i(o).current) == null ? void 0 : _a.kind) === "track" && Ne(lt);
          });
        }
        var ct = T(ze, 2);
        {
          var ne = (Ne) => {
            var De = u2(), Te = S(De);
            Qe(Te, 21, () => i(W).track.musicians, (mt) => mt.name + mt.plays, (mt, Je) => {
              var Tt = a2(), Ft = S(Tt), an = S(Ft, true);
              _(Ft);
              var _n2 = T(Ft);
              _(Tt), ue(() => {
                J(an, i(Je).name), J(_n2, ` ${i(Je).plays ?? ""}`);
              }), z(mt, Tt);
            }), _(Te);
            var Ae = T(Te, 2);
            {
              var Ze = (mt) => {
                var Je = l2(), Tt = S(Je, true);
                _(Je), ue(() => J(Tt, i(W).track.note)), z(mt, Je);
              };
              Re(Ae, (mt) => {
                i(W).track.note && mt(Ze);
              });
            }
            var kt = T(Ae, 2);
            Qe(kt, 21, () => i(W).track.links, (mt) => mt.url, (mt, Je) => {
              var Tt = c2(), Ft = S(Tt, true);
              _(Tt), ue(() => {
                re(Tt, "href", i(Je).url), J(Ft, i(Je).title);
              }), z(mt, Tt);
            }), _(kt);
            var et = T(kt, 2), Ot = S(et), _t3 = S(Ot);
            _(Ot);
            var Pt = T(Ot, 2), Xe = S(Pt, true);
            _(Pt);
            var jt = T(Pt, 2), Vt = S(jt, true);
            _(jt), _(et), _(De), ue(() => {
              J(_t3, `About ${i(W).album.artist ?? ""} and ${i(W).album.title ?? ""}`), J(Xe, i(W).album.about), J(Vt, i(W).album.permission);
            }), z(Ne, De);
          };
          Re(ct, (Ne) => {
            i(W) && !r() && Ne(ne);
          });
        }
        var Ce = T(ct, 2);
        Qe(Ce, 21, () => i(o).items, di, (Ne, De, Te) => {
          var Ae = h2();
          let Ze;
          var kt = S(Ae);
          It(kt);
          var et = T(kt, 2), Ot = S(et, true);
          _(et);
          var _t3 = T(et, 2);
          {
            var Pt = (Xe) => {
              var jt = d2();
              oe("click", jt, () => u == null ? void 0 : u.remove(Te)), z(Xe, jt);
            };
            Re(_t3, (Xe) => {
              i(De).item.kind !== "track" && Xe(Pt);
            });
          }
          _(Ae), ue(() => {
            Ze = rt(Ae, 1, "svelte-197vs7s", null, Ze, {
              current: Te === i(o).index
            }), Fn(kt, i(De).on), re(kt, "aria-label", `Play ${i(De).label ?? ""}`), re(et, "title", `Play ${i(De).label ?? ""} (paused: cue it at its start)`), J(Ot, i(De).label);
          }), oe("change", kt, (Xe) => u == null ? void 0 : u.setOn(Te, Xe.currentTarget.checked)), oe("click", et, () => void (u == null ? void 0 : u.choose(Te))), z(Ne, Ae);
        }), _(Ce);
        var Ve = T(Ce, 2), Ke = S(Ve);
        It(Ke), hn(2), _(Ve), hn(2), ue((Ne, De, Te, Ae) => {
          re(de, "title", i(me)), J(G, i(me)), re(Le, "title", `${I[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? ", held by the game" : i(o).interrupted === "duck" ? ", quieted by the game" : ""}`), J(q, `${Ne ?? ""} / ${De ?? ""}`), J(fe, ` \xB7 ${I[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? " (held)" : i(o).interrupted === "duck" ? " (quiet)" : ""}`), re(he, "title", Te), J(Ue, Ae), re(qe, "aria-pressed", i(o).automatic), re(qe, "title", i(o).automatic ? "Automatic: on to the next piece by itself. Press for manual." : "Manual: stops at the end of each piece. Press for automatic."), ae = rt(qe, 1, "svelte-197vs7s", null, ae, {
            on: i(o).automatic
          }), J(U, i(o).automatic ? "Auto" : "Manual"), re(ce, "aria-pressed", i(o).infinite), re(ce, "title", i(o).infinite ? "Infinite: our pieces play on as long as you like, jumping between beats that sound alike. Press to play them straight through." : "Press for the Infinite Jukebox: our pieces play on as long as you like, jumping between beats that sound alike"), Y = rt(ce, 1, "svelte-197vs7s", null, Y, {
            on: i(o).infinite
          }), re(Fe, "aria-pressed", i(o).shuffle), re(Fe, "title", i(o).shuffle ? "At random. Press for in turn." : "In turn. Press for at random."), Be = rt(Fe, 1, "svelte-197vs7s", null, Be, {
            on: i(o).shuffle
          }), On(ht, i(o).volume);
        }, [
          () => d(i(o).position),
          () => d(i(o).duration),
          () => f(i(o)) ? "Pause" : "Play",
          () => f(i(o)) ? "\u23F8" : "\u25B6"
        ]), oe("click", Pe, () => void (u == null ? void 0 : u.prev())), oe("click", he, () => u == null ? void 0 : u.toggle()), oe("click", Ye, () => void (u == null ? void 0 : u.next())), oe("click", qe, () => {
          var _a;
          return u == null ? void 0 : u.setAutomatic(!((_a = i(o)) == null ? void 0 : _a.automatic));
        }), oe("click", ce, () => {
          var _a;
          u == null ? void 0 : u.setInfinite(!((_a = i(o)) == null ? void 0 : _a.infinite)), !i(y) && u && L(y, structuredClone(u.infiniteSettings()), true);
        }), oe("click", Fe, () => {
          var _a;
          return u == null ? void 0 : u.setShuffle(!((_a = i(o)) == null ? void 0 : _a.shuffle));
        }), oe("input", ht, (Ne) => u == null ? void 0 : u.setVolume(Ne.currentTarget.valueAsNumber)), Mn("submit", Ve, (Ne) => {
          Ne.preventDefault(), g();
        }), Wd(Ke, () => i(l), (Ne) => L(l, Ne)), z(D, be);
      };
      Re(F, (D) => {
        i(o) && D($);
      });
    }
    _(x), ue(() => {
      var _a;
      C = rt(x, 1, "jukebox svelte-197vs7s", null, C, {
        compact: r()
      }), R = rt(E, 1, "player svelte-197vs7s", null, R, {
        shown: !!((_a = i(o)) == null ? void 0 : _a.current) && (i(o).current.kind === "youtube" || i(o).current.kind === "youtube-list" || i(o).current.kind === "bandcamp")
      });
    }), z(n, x), wt();
  }
  pn([
    "click",
    "input",
    "change"
  ]);
  var v2 = X('<div class="panel-body"><!></div>');
  function g2(n) {
    var e = v2(), t = S(e);
    m2(t, {}), _(e), z(n, e);
  }
  var y2 = X('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), b2 = X('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), w2 = X(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function _2(n, e) {
    bt(e, false);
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
    uc();
    var s = w2(), o = T(S(s), 2), l = T(S(o), 10);
    hn(), _(o);
    var u = T(o, 2);
    Qe(u, 1, () => r, (d) => d.title, (d, f) => {
      var v = b2(), g = S(v), y = S(g, true);
      _(g);
      var k = T(g, 2), M = S(k, true);
      _(k);
      var m = T(k, 2);
      Qe(m, 5, () => i(f).links, (A) => A.href, (A, I) => {
        var x = y2(), C = S(x), E = S(C, true);
        _(C);
        var R = T(C, 2), F = S(R, true);
        _(R), _(x), ue(($) => {
          re(C, "href", $), J(E, i(I).label), J(F, i(I).about);
        }, [
          () => i(I).href.startsWith("/") ? Xn(i(I).href) : i(I).href
        ]), z(A, x);
      }), _(m), _(v), ue(() => {
        J(y, i(f).title), J(M, i(f).for);
      }), z(d, v);
    }), hn(2), _(s), ue((d) => re(l, "href", d), [
      () => Xn("/manual/credits.html")
    ]), z(n, s), wt();
  }
  var k2 = X('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), S2 = X('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), x2 = X('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), T2 = X('<button type="button" class="svelte-176qx86"> </button>'), E2 = X('<p class="said svelte-176qx86" role="status"> </p>'), A2 = X(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function M2(n, e) {
    bt(e, true);
    const t = (G) => {
      var pe = S2(), Se = S(pe), Le = T(S(Se), 2), _e3 = S(Le);
      _(Le);
      var q = T(Le, 2);
      Gn(q, (We, ze) => rr == null ? void 0 : rr(We, ze), () => "A random flow");
      var fe = T(q, 2);
      It(fe);
      var xe = T(fe, 2), Pe = S(xe), he = S(Pe);
      _(Pe);
      var Ue = T(Pe), Ye = T(Ue), qe = S(Ye);
      _(Ye), _(xe), _(Se);
      var ae = T(Se, 2), U = T(S(ae), 2), ce = S(U, true);
      _(U);
      var Y = T(U, 2);
      Gn(Y, (We, ze) => rr == null ? void 0 : rr(We, ze), () => "A random offset");
      var Fe = T(Y, 2);
      It(Fe), _(ae);
      var Be = T(ae, 2), ht = T(S(Be), 2), ie = S(ht, true);
      _(ht);
      var we = T(ht, 4);
      It(we), _(Be);
      var ee = T(Be, 2), Ge = T(S(ee), 2);
      Qe(Ge, 17, () => Li, (We) => We.id, (We, ze) => {
        var lt = k2(), ct = S(lt);
        It(ct);
        var ne = T(ct, 2), Ce = S(ne, true), Ve = T(Ce), Ke = S(Ve, true);
        _(Ve), _(ne), _(lt), ue(() => {
          Fn(ct, i(r).edges === i(ze).id), J(Ce, i(ze).label), J(Ke, i(ze).about);
        }), oe("change", ct, () => l("egg.edges", {
          edges: i(ze).id
        })), z(We, lt);
      }), _(ee), _(pe), ue(() => {
        J(_e3, `${i(r).flow > 0 ? "+" : ""}${i(r).flow ?? ""}`), re(fe, "min", -As), re(fe, "max", As), On(fe, i(r).flow), J(he, `\u2212${As}`), J(qe, `+${As}`), J(ce, i(r).offset), re(Fe, "max", mi - 1), On(Fe, i(r).offset), J(ie, i(r).steps), re(we, "max", kh), On(we, i(r).steps);
      }), oe("click", q, d), oe("input", fe, (We) => l("egg.flow", {
        flow: Number(We.currentTarget.value)
      })), oe("click", Ue, () => l("egg.flow", {
        flow: 0
      })), oe("click", Y, f), oe("input", Fe, (We) => l("egg.offset", {
        offset: Number(We.currentTarget.value)
      })), oe("input", we, (We) => l("egg.steps", {
        steps: Number(We.currentTarget.value)
      })), z(G, pe);
    };
    let r = Q(Ht({
      ...At
    }));
    yt(() => Wb((G) => L(r, G, true))), yt(() => zb(le.simulator));
    let s = Q("");
    const o = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), l = async (G, pe = {}) => {
      const Se = await en.dispatch(G, {
        source: "panel",
        args: pe
      });
      L(s, Se.message ?? "", true);
    }, u = (G) => l("egg.zap", {
      rule: G
    }), d = () => l("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), f = () => l("egg.offset", {
      offset: Math.floor(Math.random() * mi)
    });
    var v = A2(), g = T(S(v), 2), y = T(S(g), 2);
    Qe(y, 17, () => _h, (G) => G.id, (G, pe) => {
      const Se = ve(() => i(r).melting && i(r).rule === i(pe).id);
      var Le = x2(), _e3 = S(Le), q = S(_e3), fe = S(q, true);
      _(q);
      var xe = T(q, 2), Pe = S(xe, true);
      _(xe), _(_e3);
      var he = T(_e3, 2);
      {
        var Ue = (Ye) => {
          t(Ye);
        };
        Re(he, (Ye) => {
          i(Se) && Ye(Ue);
        });
      }
      _(Le), ue(() => {
        rt(Le, 1, wr([
          "rule",
          {
            on: i(Se)
          }
        ]), "svelte-176qx86"), rt(q, 1, wr([
          "go",
          {
            stop: i(Se)
          }
        ]), "svelte-176qx86"), re(q, "aria-label", i(Se) ? "Stop the zap and go back to simulating the city" : i(pe).label), J(fe, i(Se) ? "Stop" : i(pe).label), J(Pe, i(pe).about);
      }), oe("click", q, () => i(Se) ? l("egg.stop") : u(i(pe).id)), z(G, Le);
    }), _(g);
    var k = T(g, 2), M = T(S(k), 2), m = S(M);
    hn(2), _(M);
    var A = T(M, 2);
    Qe(A, 20, () => Kb, (G) => G, (G, pe) => {
      var Se = T2(), Le = S(Se);
      _(Se), Gn(Se, (_e3, q) => rr == null ? void 0 : rr(_e3, q), () => "No strings attached"), ue((_e3) => J(Le, `+$${_e3 ?? ""}`), [
        () => pe.toLocaleString()
      ]), oe("click", Se, () => l("egg.money", {
        amount: pe
      })), z(G, Se);
    }), _(A), _(k);
    var I = T(k, 2), x = T(S(I), 2), C = S(x);
    hn(2), _(x);
    var E = T(x, 2), R = S(E);
    hn(2), _(E);
    var F = T(E, 2), $ = S(F), D = T(S($), 2), W = S(D, true);
    _(D);
    var me = T(D, 4);
    It(me), _($);
    var be = T($, 2), Z = T(S(be), 2), se = S(Z);
    _(Z);
    var K = T(Z, 4);
    It(K), _(be), _(F), _(I);
    var te = T(I, 2);
    {
      var de = (G) => {
        var pe = E2(), Se = S(pe, true);
        _(pe), ue(() => J(Se, i(s))), z(G, pe);
      };
      Re(te, (G) => {
        i(s) && G(de);
      });
    }
    _(v), ue(() => {
      rt(R, 1, wr([
        "mega",
        {
          quaking: i(r).quaking
        }
      ]), "svelte-176qx86"), re(R, "title", o), J(W, i(r).quakeEnergy), On(me, i(r).quakeEnergy), J(se, `${i(r).quakeSeconds ?? ""} s`), On(K, i(r).quakeSeconds);
    }), oe("click", m, () => l("egg.fund")), oe("click", C, () => l("egg.all-disasters")), oe("click", R, () => l(i(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), oe("input", me, (G) => l("egg.quake-energy", {
      energy: Number(G.currentTarget.value)
    })), oe("input", K, (G) => l("egg.quake-duration", {
      seconds: Number(G.currentTarget.value)
    })), z(n, v), wt();
  }
  pn([
    "click",
    "input",
    "change"
  ]);
  var P2 = X('<span class="summary-text"><!></span>');
  function C2(n, e) {
    bt(e, true);
    let t = Q(null);
    vr(() => Wf(() => Uf(Hf, zf)).subscribe((v) => L(t, v, true)));
    const r = (v) => Number.isFinite(v) && v > 0 ? `${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, "0")}` : "", s = ve(() => {
      var _a, _b2;
      return ((_a = i(t)) == null ? void 0 : _a.current) ? ((_b2 = i(t).items[i(t).index]) == null ? void 0 : _b2.label) ?? "" : "";
    }), o = ve(() => {
      var _a, _b2, _c2, _d2;
      return ((_a = i(t)) == null ? void 0 : _a.state) === "playing" ? "\u25B6" : ((_b2 = i(t)) == null ? void 0 : _b2.state) === "paused" ? "\u275A\u275A" : ((_c2 = i(t)) == null ? void 0 : _c2.state) === "loading" || ((_d2 = i(t)) == null ? void 0 : _d2.state) === "waiting" ? "\u2026" : "\u25A0";
    });
    var l = P2(), u = S(l);
    {
      var d = (v) => {
        var g = xo();
        ue((y) => J(g, `${i(o) ?? ""} ${i(s) ?? ""} ${y ?? ""}`), [
          () => {
            var _a;
            return r(((_a = i(t)) == null ? void 0 : _a.position) ?? 0);
          }
        ]), z(v, g);
      }, f = (v) => {
        var g = xo("Nothing playing");
        z(v, g);
      };
      Re(u, (v) => {
        i(s) ? v(d) : v(f, -1);
      });
    }
    _(l), ue(() => re(l, "title", i(s))), z(n, l), wt();
  }
  var R2 = X('<span class="summary-text"> </span>');
  function L2(n, e) {
    bt(e, true);
    const t = ve(Dh);
    var r = R2(), s = S(r);
    _(r), ue((o, l) => J(s, `${o ?? ""} \xB7 ${i(t).cashFlow >= 0 ? "+" : ""}${l ?? ""} a year \xB7 tax ${i(t).tax ?? ""}%`), [
      () => _r(i(t).current),
      () => _r(i(t).cashFlow)
    ]), z(n, r), wt();
  }
  var I2 = X('<span class="summary-text"> </span>');
  function O2(n, e) {
    bt(e, true);
    const t = ve(Df);
    var r = I2(), s = S(r);
    _(r), ue(() => J(s, `${i(t).yes ?? ""}% approve \xB7 score ${i(t).score ?? ""} \xB7 ${i(t).cityClass ?? ""}`)), z(n, r), wt();
  }
  var F2 = Kn('<rect width="8"></rect>'), N2 = Kn('<svg class="summary-graphic" width="30" height="14" role="img"><line x1="0" x2="30" stroke="currentColor" stroke-opacity="0.4" stroke-width="0.5"></line><!></svg>');
  function D2(n, e) {
    bt(e, true);
    const t = ve(() => {
      var _a, _b2;
      le.demandR, le.demandC, le.demandI, le.cityTime;
      const d = ((_b2 = (_a = le.attachedSimulator) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
        res: 0,
        com: 0,
        ind: 0
      };
      return [
        {
          key: "R",
          value: d.res,
          color: "#00e600"
        },
        {
          key: "C",
          value: d.com,
          color: "#3c5cff"
        },
        {
          key: "I",
          value: d.ind,
          color: "#ffff00"
        }
      ];
    }), r = 7;
    var s = N2();
    re(s, "viewBox", "0 0 30 14");
    var o = S(s);
    re(o, "y1", r), re(o, "y2", r);
    var l = T(o);
    Qe(l, 19, () => i(t), (u) => u.key, (u, d, f) => {
      const v = ve(() => Math.min(1, Math.abs(i(d).value)) * r);
      var g = F2();
      ue((y) => {
        re(g, "x", 1 + i(f) * 10), re(g, "y", i(d).value >= 0 ? r - i(v) : r), re(g, "height", y), re(g, "fill", i(d).color);
      }, [
        () => Math.max(0.5, i(v))
      ]), z(u, g);
    }), _(s), ue((u) => re(s, "aria-label", `Demand: ${u ?? ""}`), [
      () => i(t).map((u) => `${u.key} ${Math.round(u.value * 100)}`).join(", ")
    ]), z(n, s), wt();
  }
  var B2 = X('<canvas class="summary-graphic" aria-hidden="true"></canvas>');
  function jf(n, e) {
    bt(e, true);
    let t = Mt(e, "selector", 3, "canvas"), r = Mt(e, "width", 3, 44), s = Mt(e, "height", 3, 14), o = Q(void 0);
    vr(() => {
      const d = () => {
        var _a;
        const v = document.querySelector(`[data-stack-panel="${e.panel}"] .body ${t()}`), g = (_a = i(o)) == null ? void 0 : _a.getContext("2d");
        if (!v || !g || !v.width || !v.height) return;
        const y = Math.min(i(o).width / v.width, i(o).height / v.height), k = v.width * y, M = v.height * y;
        g.clearRect(0, 0, i(o).width, i(o).height), g.imageSmoothingEnabled = true, g.drawImage(v, (i(o).width - k) / 2, (i(o).height - M) / 2, k, M);
      };
      d();
      const f = setInterval(d, 500);
      return () => clearInterval(f);
    });
    var l = B2();
    let u;
    fn(l, (d) => L(o, d), () => i(o)), ue(() => {
      re(l, "width", r() * 2), re(l, "height", s() * 2), u = Lt(l, "", u, {
        width: `${r() ?? ""}px`,
        height: `${s() ?? ""}px`
      });
    }), z(n, l), wt();
  }
  function $2(n) {
    jf(n, {
      panel: "map",
      selector: "canvas.city",
      width: 20,
      height: 17
    });
  }
  function U2(n) {
    jf(n, {
      panel: "notice",
      width: 30,
      height: 17
    });
  }
  const Zr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: bk,
      summary: $2
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: S_
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: W_
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Mh,
      summary: D2
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: Lw,
      summary: L2
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: X_,
      summary: O2
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: ok
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: Ak,
      summary: U2
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: fk
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: B_
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: P_
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: Nk
    },
    jukebox: {
      id: "jukebox",
      title: "Infinite Jukebox",
      about: "Recorded music: Jerry Martin's Be Tonal, and any YouTube or Bandcamp link",
      body: g2,
      summary: C2
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: M2
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: _2
    }
  };
  var W2 = X('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), z2 = X('<button type="button" class="chip svelte-f6d2vr"> </button>'), H2 = X('<div role="status"> </div>'), j2 = X('<span class="summary svelte-f6d2vr"><!></span>'), V2 = X(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><button type="button" class="fold svelte-f6d2vr"> </button> <h2 class="svelte-f6d2vr"> </h2> <!> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), q2 = X('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), Y2 = X('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function G2(n, e) {
    bt(e, true);
    let t = Q(null);
    yt(() => {
      $0() && mr(() => $s("budget"));
    });
    let r = Q(null);
    yt(() => {
      const U = Wo.panel;
      Wo.at, U && Si().then(() => {
        var _a;
        const ce = (_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${U}"]`);
        ce == null ? void 0 : ce.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), ce == null ? void 0 : ce.animate([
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
        }), L(r, U, true), setTimeout(() => L(r, null), 1200);
      });
    });
    const s = "micropolis-strip-height";
    function o() {
      try {
        const U = Number(localStorage.getItem(s));
        return localStorage.getItem(s) !== null && Number.isFinite(U) && U >= 0 ? U : null;
      } catch {
        return null;
      }
    }
    let l = Q(Ht(o())), u = Q(null), d = Q(false);
    function f(U) {
      L(l, U === null ? null : Math.max(0, Math.round(U)), true);
      try {
        i(l) === null ? localStorage.removeItem(s) : localStorage.setItem(s, String(i(l)));
      } catch {
      }
    }
    let v = Q(null);
    function g(U) {
      if (U.button !== 0 || !i(u)) return;
      U.preventDefault();
      const ce = U.currentTarget;
      ce.setPointerCapture(U.pointerId), L(d, true);
      const Y = U.clientY, Fe = i(u).getBoundingClientRect().height, Be = i(u).scrollHeight;
      L(v, i(l) === 0 ? "open" : "close", true);
      let ht = false;
      const ie = (ee) => {
        if (!ht && Math.abs(ee.clientY - Y) < 4) return;
        ht = true, L(v, null);
        const Ge = Fe + (ee.clientY - Y);
        f(Ge >= Be ? null : Ge);
      }, we = () => {
        i(v) === "close" ? f(0) : i(v) === "open" && f(null), L(v, null), L(d, false), ce.removeEventListener("pointermove", ie), ce.removeEventListener("pointerup", we), ce.removeEventListener("pointercancel", we);
      };
      ce.addEventListener("pointermove", ie), ce.addEventListener("pointerup", we), ce.addEventListener("pointercancel", we);
    }
    const y = ve(() => i(l) !== null && i(l) < 30);
    let k = Q(null);
    yt(() => (rd({
      get: () => {
        var _a;
        return ((_a = i(k)) == null ? void 0 : _a.scrollTop) ?? 0;
      },
      set: (U) => {
        var _a;
        return (_a = i(k)) == null ? void 0 : _a.scrollTo({
          top: U,
          behavior: "smooth"
        });
      }
    }), () => rd(null)));
    let M = Q(null);
    function m(U) {
      var _a, _b2;
      const ce = ql(U, -1) < 0, Y = ql(U, 1) < 0, Fe = gt.entries.findIndex((ze) => ze.panel === U), Be = (ze, lt, ct, ne) => ({
        label: ze,
        action: lt,
        about: ct ? `${ne}
${ct}` : ne,
        ...ct ? {
          disabled: true
        } : {}
      }), ht = ce && `Already at the top;
move a panel above it first`, ie = Y && `Already at the bottom;
move a panel below it first`, we = x(U), ee = (_a = gt.entries[Fe]) == null ? void 0 : _a.height, Ge = (ze) => ee !== void 0 && Math.abs(ee - ze) <= 2, We = fs({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Be("Big", "big", Ge(we.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Be("Own size", "fit", ee === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Be("Small", "small", Ge(we.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return fs({
        count: 8,
        first: 0,
        clockwise: true,
        label: Zr[U].title,
        note: `${Zr[U].about}
Move it, size it, or close it`
      }, [
        Be("Up", "up", ht, "Up past the panel above"),
        Be("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: We
        },
        ((_b2 = gt.entries.find((ze) => ze.panel === U)) == null ? void 0 : _b2.folded) ? Be("Unfold", "fold", false, "Show the panel again") : Be("Fold", "fold", false, "Down to its header: hidden, but still working, so music plays on"),
        Be("Down", "down", ie, "Down past the panel below"),
        Be("Bottom", "bottom", ie, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: i(de)
        },
        Be("Top", "top", ht, "To the top of the stack")
      ]);
    }
    const A = {};
    function I(U) {
      var _a;
      return ((_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${U}"] .body`)) ?? null;
    }
    function x(U) {
      const ce = I(U), Y = gt.entries.find((Be) => Be.panel === U);
      ce && (Y == null ? void 0 : Y.height) === void 0 && (A[U] = ce.getBoundingClientRect().height);
      const Fe = A[U] ?? (Y == null ? void 0 : Y.height) ?? 200;
      return {
        own: Fe,
        big: Math.round(Math.min(Oh, Fe * 1.75)),
        small: Math.round(Math.max(Ih + 20, Fe * 0.5))
      };
    }
    function C(U) {
      Si().then(() => {
        var _a, _b2;
        return (_b2 = (_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${U}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    yt(() => {
      if (i(M)) return Ho();
    });
    function E(U, ce) {
      U.button !== 0 && U.button !== 2 || U.target.closest("button") || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), L(M, {
        id: ce,
        pie: m(ce),
        at: {
          x: U.clientX,
          y: U.clientY
        },
        pressed: true
      }, true));
    }
    function R(U, ce) {
      if (U.key !== "Enter" && U.key !== " " || U.target !== U.currentTarget) return;
      U.preventDefault();
      const Y = U.currentTarget.getBoundingClientRect();
      L(M, {
        id: ce,
        pie: m(ce),
        at: {
          x: Y.left + Y.width / 2,
          y: Y.top + Y.height / 2
        },
        pressed: false
      }, true);
    }
    function F(U, ce) {
      var _a, _b2;
      const Y = (_a = i(M)) == null ? void 0 : _a.id;
      if (L(M, null), !(!Y || typeof (ce == null ? void 0 : ce.action) != "string")) switch (No(), ce.action) {
        case "up":
          td(Y, -1);
          break;
        case "down":
          td(Y, 1);
          break;
        case "top":
          nd(Y, "top");
          break;
        case "bottom":
          nd(Y, "bottom");
          break;
        case "fit":
          ss(Y, null), C(Y);
          break;
        case "big":
          ss(Y, x(Y).big), C(Y);
          break;
        case "small":
          ss(Y, x(Y).small), C(Y);
          break;
        default:
          ce.action.startsWith("toggle:") && Ya(ce.action.slice(7));
          break;
        case "fold":
          ed(Y, !((_b2 = gt.entries.find((Fe) => Fe.panel === Y)) == null ? void 0 : _b2.folded));
          break;
        case "close":
          Mi(Y, false);
          break;
      }
    }
    function $() {
      L(M, null), Do();
    }
    function D(U, ce) {
      var _a;
      const Y = U.currentTarget, Fe = (_a = Y.parentElement) == null ? void 0 : _a.querySelector(".body");
      if (!Fe) return;
      U.preventDefault(), Y.setPointerCapture(U.pointerId);
      const Be = U.clientY, ht = Fe.getBoundingClientRect().height, ie = (ee) => ss(ce, ht + (ee.clientY - Be)), we = () => {
        Y.removeEventListener("pointermove", ie), Y.removeEventListener("pointerup", we);
      };
      Y.addEventListener("pointermove", ie), Y.addEventListener("pointerup", we);
    }
    const W = 60, me = 6;
    let be = Q(null), Z = Q(false);
    function se(U, ce = false) {
      L(Z, true);
      const Y = U.currentTarget;
      Y.setPointerCapture(U.pointerId);
      const Fe = U.clientX, Be = U.clientY, ht = gt.width, ie = ht <= Es && !ce;
      L(be, ie ? "close" : null, true);
      let we = false;
      const ee = (We) => {
        if (!we && Math.abs(We.clientX - Fe) < 4) return;
        we = true;
        const ze = ht + (Fe - We.clientX);
        L(be, ie ? ze > Es + me ? null : "close" : ze < Es - W ? "close" : null, true), no(ze);
      }, Ge = () => {
        Y.removeEventListener("pointermove", ee), Y.removeEventListener("pointerup", Ge), Y.removeEventListener("pointercancel", Ge), i(be) === "close" && (no(ht), yo(false)), L(be, null), L(Z, false), ce && !we && L(te, {
          at: {
            x: Fe,
            y: Be
          },
          pressed: false
        }, true);
      };
      Y.addEventListener("pointermove", ee), Y.addEventListener("pointerup", Ge), Y.addEventListener("pointercancel", Ge);
    }
    function K(U) {
      const ce = U.target;
      if (!(ce !== U.currentTarget && !ce.classList.contains("panels") && !ce.closest(".panels-space"))) {
        if (U.preventDefault(), U.button === 2) {
          U.currentTarget.setPointerCapture(U.pointerId), L(te, {
            at: {
              x: U.clientX,
              y: U.clientY
            },
            pressed: true
          }, true);
          return;
        }
        U.button === 0 && se(U, true);
      }
    }
    let te = Q(null);
    const de = ve(() => fs({
      count: gt.entries.length,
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
    }, gt.entries.map((U) => ({
      label: Zr[U.panel].title,
      action: `toggle:${U.panel}`,
      checked: U.open,
      about: `${U.open ? "Close" : "Open"} ${Zr[U.panel].title}
${Zr[U.panel].about}`
    }))));
    function G(U, ce) {
      L(te, null), No();
      const Y = typeof (ce == null ? void 0 : ce.action) == "string" ? ce.action.replace(/^toggle:/, "") : "";
      Y && Ya(Y);
    }
    function pe() {
      L(te, null), Do();
    }
    yt(() => {
      if (i(te)) return Ho();
    });
    function Se(U) {
      if (gt.shown) return;
      L(Z, true);
      const ce = U.currentTarget;
      ce.setPointerCapture(U.pointerId);
      const Y = U.clientX;
      no(Es), yo(true), L(be, "open");
      const Fe = (ht) => {
        no(Math.max(Es, Y - ht.clientX));
      }, Be = () => {
        ce.removeEventListener("pointermove", Fe), ce.removeEventListener("pointerup", Be), ce.removeEventListener("pointercancel", Be), L(be, null), L(Z, false);
      };
      ce.addEventListener("pointermove", Fe), ce.addEventListener("pointerup", Be), ce.addEventListener("pointercancel", Be);
    }
    var Le = Y2(), _e3 = xt(Le);
    let q;
    var fe = T(_e3, 2);
    {
      var xe = (U) => {
        var ce = q2();
        let Y, Fe;
        var Be = S(ce);
        {
          var ht = (Te) => {
            var Ae = W2(), Ze = T(S(Ae), 4, true);
            _(Ae), ue(() => J(Ze, i(be) === "open" ? "Open" : "Close")), z(Te, Ae);
          };
          Re(Be, (Te) => {
            i(be) && Te(ht);
          });
        }
        var ie = T(Be, 2);
        let we;
        var ee = T(ie, 2);
        let Ge, We;
        var ze = T(S(ee), 2);
        Gn(ze, (Te, Ae) => rr == null ? void 0 : rr(Te, Ae), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var lt = T(ze, 2);
        Qe(lt, 17, () => gt.entries, (Te) => Te.panel, (Te, Ae) => {
          var Ze = z2(), kt = S(Ze, true);
          _(Ze), ue(() => {
            re(Ze, "aria-pressed", i(Ae).open), J(kt, Zr[i(Ae).panel].title);
          }), oe("click", Ze, () => Ya(i(Ae).panel)), z(Te, Ze);
        }), _(ee), fn(ee, (Te) => L(u, Te), () => i(u));
        var ct = T(ee, 2);
        {
          var ne = (Te) => {
            var Ae = H2();
            let Ze;
            var kt = S(Ae);
            _(Ae), ue(() => {
              Ze = rt(Ae, 1, "strip-release svelte-f6d2vr", null, Ze, {
                opening: i(v) === "open"
              }), J(kt, `Release to ${i(v) === "open" ? "Open" : "Close"}`);
            }), z(Te, Ae);
          };
          Re(ct, (Te) => {
            i(v) && Te(ne);
          });
        }
        var Ce = T(ct, 2);
        let Ve;
        var Ke = T(Ce, 2);
        let Ne;
        var De = S(Ke);
        Qe(De, 19, () => gt.entries, (Te) => Te.panel, (Te, Ae) => {
          var Ze = qn(), kt = xt(Ze);
          {
            var et = (Ot) => {
              const _t3 = ve(() => Zr[i(Ae).panel]);
              var Pt = V2();
              let Xe;
              var jt = S(Pt), Vt = S(jt), mt = S(Vt, true);
              _(Vt);
              var Je = T(Vt, 2), Tt = S(Je, true);
              _(Je);
              var Ft = T(Je, 2);
              {
                var an = (nt) => {
                  var tn = j2(), nn = S(tn);
                  gu(nn, () => i(_t3).summary, (Pn, Nn) => {
                    Nn(Pn, {});
                  }), _(tn), z(nt, tn);
                };
                Re(Ft, (nt) => {
                  i(Ae).folded && i(_t3).summary && nt(an);
                });
              }
              var _n2 = T(Ft, 2);
              _(jt);
              var cn = T(jt, 2);
              let Et, Ee;
              var tt = S(cn);
              gu(tt, () => i(_t3).body, (nt, tn) => {
                tn(nt, {});
              }), _(cn);
              var ut = T(cn, 2);
              _(Pt), ue(() => {
                Xe = rt(Pt, 1, "panel svelte-f6d2vr", null, Xe, {
                  flash: i(r) === i(Ae).panel
                }), re(Pt, "data-shake", i(Ae).panel !== "egg" || void 0), re(Pt, "data-stack-panel", i(Ae).panel), re(Pt, "aria-label", i(_t3).title), re(jt, "aria-label", `${i(_t3).title ?? ""}: panel menu`), re(Vt, "title", i(Ae).folded ? "Unfold" : "Fold to the header: hidden, but still working, so music plays on"), re(Vt, "aria-label", `${i(Ae).folded ? "Unfold" : "Fold"} ${i(_t3).title ?? ""}`), re(Vt, "aria-expanded", !i(Ae).folded), J(mt, i(Ae).folded ? "\u25B8" : "\u25BE"), J(Tt, i(_t3).title), re(_n2, "aria-label", `Close ${i(_t3).title ?? ""}`), Et = rt(cn, 1, "body svelte-f6d2vr", null, Et, {
                  sized: i(Ae).height !== void 0,
                  folded: i(Ae).folded
                }), Ee = Lt(cn, "", Ee, {
                  height: i(Ae).height !== void 0 && !i(Ae).folded ? `${i(Ae).height}px` : null
                }), re(ut, "aria-label", `Resize ${i(_t3).title ?? ""}`);
              }), oe("pointerdown", jt, (nt) => E(nt, i(Ae).panel)), oe("keydown", jt, (nt) => R(nt, i(Ae).panel)), oe("contextmenu", jt, (nt) => nt.preventDefault()), oe("click", Vt, () => ed(i(Ae).panel, !i(Ae).folded)), oe("click", _n2, () => Mi(i(Ae).panel, false)), oe("pointerdown", ut, (nt) => D(nt, i(Ae).panel)), oe("dblclick", ut, () => ss(i(Ae).panel, null)), z(Ot, Pt);
            };
            Re(kt, (Ot) => {
              i(Ae).open && Ot(et);
            });
          }
          z(Te, Ze);
        }), hn(2), _(Ke), fn(Ke, (Te) => L(k, Te), () => i(k)), _(ce), fn(ce, (Te) => L(t, Te), () => i(t)), ue(() => {
          Y = rt(ce, 1, "stack svelte-f6d2vr", null, Y, {
            closing: i(be) === "close",
            opening: i(be) === "open"
          }), re(ce, "aria-label", `${gt.name ?? ""} panels`), Fe = Lt(ce, "", Fe, {
            width: `${gt.width ?? ""}px`
          }), we = rt(ie, 1, "resize svelte-f6d2vr", null, we, {
            active: i(Z)
          }), Ge = rt(ee, 1, "strip svelte-f6d2vr", null, Ge, {
            hidden: i(l) === 0,
            releasing: i(v) === "close"
          }), We = Lt(ee, "", We, {
            height: i(l) !== null ? `${i(l)}px` : null
          }), Ve = rt(Ce, 1, "strip-edge svelte-f6d2vr", null, Ve, {
            active: i(d)
          }), Ne = rt(Ke, 1, "panels svelte-f6d2vr", null, Ne, {
            "strip-low": i(y)
          });
        }), oe("pointerdown", ce, K), oe("pointerdown", ie, se), oe("pointerdown", ze, (Te) => {
          Te.preventDefault(), Te.currentTarget.setPointerCapture(Te.pointerId), L(te, {
            at: {
              x: Te.clientX,
              y: Te.clientY
            },
            pressed: true
          }, true);
        }), oe("contextmenu", ze, (Te) => Te.preventDefault()), oe("keydown", ze, (Te) => {
          if (Te.key !== "Enter" && Te.key !== " ") return;
          Te.preventDefault();
          const Ae = Te.currentTarget.getBoundingClientRect();
          L(te, {
            at: {
              x: Ae.left + Ae.width / 2,
              y: Ae.top + Ae.height / 2
            },
            pressed: false
          }, true);
        }), oe("pointerdown", Ce, g), Mn("wheel", Ke, function(...Te) {
          P0 == null ? void 0 : P0.apply(this, Te);
        }), z(U, ce);
      };
      Re(fe, (U) => {
        gt.shown && U(xe);
      });
    }
    var Pe = T(fe, 2), he = S(Pe, true);
    _(Pe);
    var Ue = T(Pe, 2);
    {
      var Ye = (U) => {
        {
          let ce = ve(() => jo && i(te).pressed);
          zo(U, {
            get pie() {
              return i(de);
            },
            get at() {
              return i(te).at;
            },
            get pressed() {
              return i(te).pressed;
            },
            get lock() {
              return i(ce);
            },
            onchoose: G,
            oncancel: pe,
            onhighlight: (Y, Fe) => Fo(Fe)
          });
        }
      };
      Re(Ue, (U) => {
        i(te) && U(Ye);
      });
    }
    var qe = T(Ue, 2);
    {
      var ae = (U) => {
        {
          let ce = ve(() => jo && i(M).pressed);
          zo(U, {
            get pie() {
              return i(M).pie;
            },
            get at() {
              return i(M).at;
            },
            get pressed() {
              return i(M).pressed;
            },
            get lock() {
              return i(ce);
            },
            onchoose: F,
            oncancel: $,
            onhighlight: (Y, Fe) => Fo(Fe)
          });
        }
      };
      Re(qe, (U) => {
        i(M) && U(ae);
      });
    }
    ue(() => {
      q = rt(_e3, 1, "grip svelte-f6d2vr", null, q, {
        active: i(Z),
        open: gt.shown
      }), re(Pe, "aria-expanded", gt.shown), re(Pe, "title", gt.shown ? "Hide the panels" : "Show the panels"), re(Pe, "aria-label", gt.shown ? "Hide the panels" : "Show the panels"), J(he, gt.shown ? "\xBB" : "\xAB");
    }), oe("pointerdown", _e3, Se), oe("click", Pe, () => yo(!gt.shown)), z(n, Le), wt();
  }
  pn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var X2 = X('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), K2 = X('<div class="tool-group-label svelte-1dqac8y"> </div>'), J2 = X('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), Q2 = X("<!> <!>", 1), Z2 = X('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), eS = X('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function tS(n, e) {
    bt(e, true);
    function t(F) {
      zt.setActiveTool(F);
    }
    const r = 4, s = 6;
    let o = Q(null), l = Q(false), u = Q(null), d = Q(null), f = Q(null), v = Q(false), g = Q(false);
    yt(() => {
      const F = i(d);
      if (!F) return;
      const $ = () => {
        const W = F.offsetWidth - F.clientWidth;
        if (L(v, W <= 0 && F.scrollHeight > F.clientHeight, true), W <= 0) {
          L(f, null);
          return;
        }
        const me = F.style.width;
        F.style.width = "max-content";
        const be = F.getBoundingClientRect().width;
        F.style.width = me, L(f, Math.ceil(be + W), true);
      }, D = new ResizeObserver($);
      return D.observe(F), $(), () => D.disconnect();
    });
    function y(F) {
      var _a;
      L(l, true);
      const $ = F.currentTarget;
      $.setPointerCapture(F.pointerId);
      const D = F.clientX, W = mn.width, me = ((_a = i(u)) == null ? void 0 : _a.getBoundingClientRect().width) ?? Ur, be = me <= Ur + 1;
      L(o, be ? "close" : null, true);
      const Z = (K) => {
        const te = me + (K.clientX - D);
        L(o, be ? te > Ur + s ? null : "close" : te < Ur - r ? "close" : null, true), Ts(te);
      }, se = () => {
        $.removeEventListener("pointermove", Z), $.removeEventListener("pointerup", se), $.removeEventListener("pointercancel", se), i(o) === "close" && (Ts(W), go()), L(o, null), L(l, false);
      };
      $.addEventListener("pointermove", Z), $.addEventListener("pointerup", se), $.addEventListener("pointercancel", se);
    }
    function k(F) {
      const $ = F.target;
      F.button !== 0 || $ !== F.currentTarget && !$.classList.contains("tools") || (F.preventDefault(), y(F));
    }
    function M(F) {
      if (mn.shown) return;
      L(l, true);
      const $ = F.currentTarget;
      $.setPointerCapture(F.pointerId);
      const D = F.clientX;
      Ts(Ur), go(), L(o, "open");
      const W = (be) => {
        Ts(Math.max(Ur, be.clientX - D));
      }, me = () => {
        $.removeEventListener("pointermove", W), $.removeEventListener("pointerup", me), $.removeEventListener("pointercancel", me), L(o, null), L(l, false);
      };
      $.addEventListener("pointermove", W), $.addEventListener("pointerup", me), $.addEventListener("pointercancel", me);
    }
    var m = eS(), A = xt(m);
    let I;
    var x = T(A, 2), C = S(x, true);
    _(x);
    var E = T(x, 2);
    {
      var R = (F) => {
        var $ = Z2();
        let D, W;
        var me = S($);
        {
          var be = (fe) => {
            var xe = X2(), Pe = T(S(xe), 4, true);
            _(xe), ue(() => J(Pe, i(o) === "open" ? "Open" : "Close")), z(fe, xe);
          };
          Re(me, (fe) => {
            i(o) && fe(be);
          });
        }
        var Z = T(me, 2);
        let se;
        var K = T(Z, 2);
        let te;
        var de = S(K);
        Gn(de, (fe, xe) => rr == null ? void 0 : rr(fe, xe), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), hn(), _(K);
        var G = T(K, 2);
        let pe;
        Qe(G, 21, () => kc, (fe) => fe.id, (fe, xe) => {
          var Pe = Q2(), he = xt(Pe);
          {
            var Ue = (qe) => {
              var ae = K2(), U = S(ae, true);
              _(ae), ue(() => J(U, i(xe).label)), z(qe, ae);
            };
            Re(he, (qe) => {
              i(xe).label && qe(Ue);
            });
          }
          var Ye = T(he, 2);
          Qe(Ye, 17, () => i(xe).tools, (qe) => qe.id, (qe, ae) => {
            var U = J2();
            let ce;
            var Y = S(U), Fe = S(Y, true);
            _(Y);
            var Be = T(Y, 2), ht = S(Be, true);
            _(Be);
            var ie = T(Be, 2), we = S(ie, true);
            _(ie), _(U), ue((ee, Ge) => {
              ce = rt(U, 1, "tool-item svelte-1dqac8y", null, ce, {
                active: zt.activeToolId === i(ae).id
              }), U.disabled = i(ae).disabled, re(U, "title", ee), J(Fe, i(ae).shortcut ? `${i(ae).shortcut}:` : ""), J(ht, i(ae).label), J(we, Ge);
            }, [
              () => i(ae).disabled ? `${i(ae).label}: not yet` : `${i(ae).shortcut}: ${rh(i(ae))}`,
              () => xc(i(ae))
            ]), oe("click", U, () => t(i(ae).id)), z(qe, U);
          }), z(fe, Pe);
        }), _(G), fn(G, (fe) => L(d, fe), () => i(d));
        var Se = T(G, 2), Le = T(Se, 2), _e3 = S(Le), q = T(_e3, 2);
        _(Le), _($), fn($, (fe) => L(u, fe), () => i(u)), ue((fe, xe) => {
          D = rt($, 1, "toolbar svelte-1dqac8y", null, D, {
            closing: i(o) === "close",
            opening: i(o) === "open",
            sized: mn.width !== null
          }), W = Lt($, "", W, {
            width: mn.width !== null ? `${mn.width}px` : null,
            "min-width": mn.width === null && i(f) ? `${i(f)}px` : null
          }), se = rt(Z, 1, "resize svelte-1dqac8y", null, se, {
            active: i(l)
          }), te = rt(K, 1, "title svelte-1dqac8y", null, te, {
            under: i(g)
          }), pe = rt(G, 1, "tools svelte-1dqac8y", null, pe, {
            "overlay-bar": i(v)
          }), re(_e3, "href", fe), re(q, "href", xe);
        }, [
          () => Xn("/about.html"),
          () => Xn("/license.html")
        ]), oe("pointerdown", $, k), oe("pointerdown", Z, y), oe("dblclick", Z, () => Ts(null)), oe("pointerdown", de, (fe) => {
          fe.preventDefault(), fe.currentTarget.setPointerCapture(fe.pointerId), Zu(fe.clientX, fe.clientY);
        }), oe("contextmenu", de, (fe) => fe.preventDefault()), oe("keydown", de, (fe) => {
          if (fe.key !== "Enter" && fe.key !== " ") return;
          fe.preventDefault();
          const xe = fe.currentTarget.getBoundingClientRect();
          Zu(xe.left + xe.width / 2, xe.top + xe.height / 2);
        }), Mn("scroll", G, (fe) => L(g, fe.currentTarget.scrollTop > 0)), oe("click", Se, function(...fe) {
          Ig == null ? void 0 : Ig.apply(this, fe);
        }), z(F, $);
      };
      Re(E, (F) => {
        mn.shown && F(R);
      });
    }
    ue(() => {
      I = rt(A, 1, "grip svelte-1dqac8y", null, I, {
        active: i(l),
        open: mn.shown
      }), re(x, "aria-expanded", mn.shown), re(x, "title", mn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), re(x, "aria-label", mn.shown ? "Hide the tools" : "Show the tools"), J(C, mn.shown ? "\xAB" : "\xBB");
    }), oe("pointerdown", A, M), oe("click", x, function(...F) {
      go == null ? void 0 : go.apply(this, F);
    }), z(n, m), wt();
  }
  pn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var nS = X('<span class="coords svelte-zc36ri"> </span>'), rS = X('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function sS(n, e) {
    bt(e, true);
    function t() {
      const k = le.messageIndex;
      k < 0 || (Nf({
        index: k,
        important: le.messageImportant
      }) && nr.show(k) ? $s("notice") : $s("messages"));
    }
    const r = "Welcome to Micropolis.", s = ve(() => le.messageIndex >= 0 ? Bs(le.messageIndex) : r), o = ve(() => le.messageIndex >= 0 && le.messageX >= 0);
    var l = rS();
    let u;
    var d = S(l), f = S(d), v = S(f, true);
    _(f);
    var g = T(f, 2);
    {
      var y = (k) => {
        var M = nS(), m = S(M);
        _(M), ue(() => J(m, `(${le.messageX ?? ""}, ${le.messageY ?? ""})`)), z(k, M);
      };
      Re(g, (k) => {
        i(o) && k(y);
      });
    }
    _(d), _(l), ue(() => {
      u = rt(l, 1, "message-bar svelte-zc36ri", null, u, {
        important: le.messageImportant
      }), d.disabled = le.messageIndex < 0, J(v, i(s));
    }), oe("click", d, t), z(n, l), wt();
  }
  pn([
    "click"
  ]);
  const Pd = [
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
  ], iS = [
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
  ], Cd = (n) => Pd[n - 1] ?? Pd[0], ii = (n) => iS[n - 1] ?? String(n);
  var oS = X('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function aS(n, e) {
    bt(e, true);
    const t = ve(() => le.zoneStatus);
    function r() {
      le.clearZoneStatus();
    }
    var s = qn(), o = xt(s);
    {
      var l = (u) => {
        var d = oS(), f = S(d), v = S(f), g = S(v, true);
        _(v);
        var y = T(v, 2), k = S(y);
        _(y);
        var M = T(y, 2);
        _(f);
        var m = T(f, 2), A = S(m), I = T(S(A), 2), x = S(I, true);
        _(I), _(A);
        var C = T(A, 2), E = T(S(C), 2), R = S(E, true);
        _(E), _(C);
        var F = T(C, 2), $ = T(S(F), 2), D = S($, true);
        _($), _(F);
        var W = T(F, 2), me = T(S(W), 2), be = S(me, true);
        _(me), _(W);
        var Z = T(W, 2), se = T(S(Z), 2), K = S(se, true);
        _(se), _(Z), _(m), _(d), ue((te, de, G, pe, Se, Le, _e3) => {
          re(d, "aria-label", `Zone query: ${te ?? ""}`), J(g, de), J(k, `Tile ${i(t).x ?? ""}, ${i(t).y ?? ""}`), J(x, G), J(R, pe), J(D, Se), J(be, Le), J(K, _e3);
        }, [
          () => Cd(i(t).tileCategory),
          () => Cd(i(t).tileCategory),
          () => ii(i(t).populationDensity),
          () => ii(i(t).landValue),
          () => ii(i(t).crimeRate),
          () => ii(i(t).pollution),
          () => ii(i(t).growthRate)
        ]), oe("click", M, r), z(u, d);
      };
      Re(o, (u) => {
        i(t).visible && zt.activeToolId === "query" && u(l);
      });
    }
    z(n, s), wt();
  }
  pn([
    "click"
  ]);
  class lS {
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
      const [d, f] = this.worldToLayer(e, t), v = Math.max(1, u / this.scale), g = v * v, y = Math.max(0, Math.floor(d - v)), k = Math.min(this.width - 1, Math.ceil(d + v)), M = Math.max(0, Math.floor(f - v)), m = Math.min(this.height - 1, Math.ceil(f + v));
      for (let A = M; A <= m; A++) for (let I = y; I <= k; I++) {
        const x = I - d, C = A - f;
        if (x * x + C * C > g) continue;
        const E = 1 - Math.sqrt(x * x + C * C) / v, R = (A * this.width + I) * 4, F = l * E;
        this.data[R] = Math.min(255, this.data[R] + r * F), this.data[R + 1] = Math.min(255, this.data[R + 1] + s * F), this.data[R + 2] = Math.min(255, this.data[R + 2] + o * F), this.data[R + 3] = Math.min(255, this.data[R + 3] + F * 255);
      }
    }
    depositHex(e, t, r, s, o) {
      const l = cS(r);
      this.deposit(e, t, l[0], l[1], l[2], s, o);
    }
    fillFromTileGrid(e, t, r, s, o = 16, l = 16) {
      const u = uS(e, t * r);
      for (let d = 0; d < this.height; d++) for (let f = 0; f < this.width; f++) {
        const v = (f + 0.5) * this.scale / o, g = (d + 0.5) * this.scale / l, y = Math.min(t - 1, Math.max(0, Math.floor(v))), k = Math.min(r - 1, Math.max(0, Math.floor(g))), M = e[k * t + y] ?? 0, m = u > 0 ? M / u : 0, [A, I, x, C] = s(m), E = (d * this.width + f) * 4;
        this.data[E] = A, this.data[E + 1] = I, this.data[E + 2] = x, this.data[E + 3] = C;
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
      for (let u = 1; u < o - 1; u++) for (let d = 1; d < s - 1; d++) {
        const f = (u * s + d) * 4;
        for (let v = 0; v < 4; v++) {
          const g = f + v, y = (t[g - 4] + t[g + 4] + t[g - s * 4] + t[g + s * 4] + t[g]) / 5;
          r[g] = Math.min(255, y * l + t[g] * (1 - l) * e);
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
  function cS(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function uS(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const s = n[r] ?? 0;
      s > t && (t = s);
    }
    return t;
  }
  const zs = /* @__PURE__ */ new Map();
  function dS(n, e, t, r) {
    let s = zs.get(n);
    return s || (s = {
      layer: new lS(n, {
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
  function hS(n) {
    var _a;
    return (_a = zs.get(n)) == null ? void 0 : _a.layer;
  }
  function fS(n, e, t, r = "source-over") {
    const s = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), l = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), u = Math.max(0, Math.min(o[0], l[0])), d = Math.max(0, Math.min(o[1], l[1])), f = Math.min(e.worldWidth, Math.max(o[0], l[0])), v = Math.min(e.worldHeight, Math.max(o[1], l[1])), g = Math.floor(u / e.scale), y = Math.floor(d / e.scale), k = Math.max(1, Math.ceil((f - u) / e.scale)), M = Math.max(1, Math.ceil((v - d) / e.scale)), [m, A] = t.worldPixelToScreen([
      u,
      d
    ]), [I, x] = t.worldPixelToScreen([
      f,
      v
    ]), C = I - m, E = x - A;
    n.save(), n.globalCompositeOperation = r, n.drawImage(s, g, y, k, M, m, A, C, E), n.restore();
  }
  function pS() {
    for (const n of zs.values()) n.animate && n.layer.step();
  }
  function mS() {
    return [
      ...zs.keys()
    ];
  }
  function vS(n) {
    var _a;
    return ((_a = zs.get(n)) == null ? void 0 : _a.blend) ?? "source-over";
  }
  var gS = X('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function yS(n, e) {
    bt(e, true);
    let t = Q(null);
    function r() {
      if (!i(t)) return;
      const l = i(t).getContext("2d");
      if (l) {
        l.clearRect(0, 0, i(t).width, i(t).height);
        for (const u of mS()) {
          const d = hS(u);
          d && fS(l, d, e.viewport, vS(u));
        }
      }
    }
    yt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), yt(() => {
      i(t) && (i(t).width = e.viewport.screenWidth, i(t).height = e.viewport.screenHeight, r());
    });
    var s = {
      refresh: r
    }, o = gS();
    return fn(o, (l) => L(t, l), () => i(t)), z(n, o), wt(s);
  }
  function bS(n, e) {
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
      const u = ib(e, l.type);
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
  const Rd = {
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
  }, wS = 6, _S = 2;
  function Vf(n, e, t, r) {
    const s = [];
    let o = e;
    const l = n.toUpperCase();
    for (const u of l) {
      const d = Rd[u] ?? Rd[" "];
      for (const f of d) {
        for (const [v, g] of f) s.push({
          x: o + v * r,
          y: t + g * r
        });
        if (s.length > 0) {
          const v = s[s.length - 1];
          s.push({
            x: v.x,
            y: v.y
          });
        }
      }
      o += (wS + _S) * r;
    }
    return s;
  }
  function qf(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const s = n[r], o = n[r + 1], l = o.x - s.x, u = o.y - s.y, d = Math.hypot(l, u);
      if (d < 0.5) continue;
      const f = Math.atan2(u, l), v = Math.max(1, Math.ceil(d / e));
      for (let g = 0; g < v; g++) {
        const y = g / v;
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
  const kS = [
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
  ], SS = "skywriting-smoke", ho = 14, xS = 0.55, TS = 8, ES = 2;
  let Pr = Q(false), Cr = Q(960), Rr = Q(320), Rs = Q(0), Xc = Q("#ff6688"), Hr = Q(false), jn = Q(null);
  const Ld = /* @__PURE__ */ new Set();
  function Yf() {
    const n = le.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function AS() {
    const { w: n, h: e } = Yf();
    return dS(SS, n, e, {
      animate: true
    });
  }
  function Id(n, e, t) {
    AS().depositHex(n, e, t, xS, TS);
  }
  function Gf() {
    return L(Pr, !i(Pr)), i(Pr) && L(jn, null), i(Pr);
  }
  function Od() {
    return i(Pr);
  }
  function MS(n) {
    if (!i(Pr) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (L(Cr, i(Cr) - ho), L(Rs, Math.PI, true), L(Hr, true), n.preventDefault(), true) : e === "ArrowRight" ? (L(Cr, i(Cr) + ho), L(Rs, 0), L(Hr, true), n.preventDefault(), true) : e === "ArrowUp" ? (L(Rr, i(Rr) - ho), L(Rs, -Math.PI / 2), L(Hr, true), n.preventDefault(), true) : e === "ArrowDown" ? (L(Rr, i(Rr) + ho), L(Rs, Math.PI / 2), L(Hr, true), n.preventDefault(), true) : e === " " ? (L(Hr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (CS(e), n.preventDefault(), true) : false;
  }
  function PS(n) {
    return i(Pr) ? n.key === " " ? (L(Hr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (L(Hr, false), true) : false : false;
  }
  function CS(n) {
    const t = Vf(n, i(Cr), i(Rr), 12), r = qf(t, 4);
    r.length !== 0 && L(jn, {
      text: n,
      color: i(Xc),
      path: r,
      index: 0
    }, true);
  }
  function Xf(n, e = {}) {
    const { w: t, h: r } = Yf(), s = e.pixelScale ?? 12, o = Vf(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, s), l = qf(o, 4);
    l.length !== 0 && (L(Cr, l[0].x, true), L(Rr, l[0].y, true), L(jn, {
      text: n,
      color: e.color ?? i(Xc),
      path: l,
      index: 0
    }, true), Kf());
  }
  function RS() {
    if (pS(), i(Pr) && i(Hr) && Id(i(Cr), i(Rr), i(Xc)), i(jn)) {
      for (let n = 0; n < ES && i(jn).index < i(jn).path.length; n++) {
        const e = i(jn).path[i(jn).index];
        i(jn).index += 1, L(Cr, e.x, true), L(Rr, e.y, true), L(Rs, e.heading, true), Id(e.x, e.y, i(jn).color);
      }
      i(jn).index >= i(jn).path.length && L(jn, null);
    }
    Kf();
  }
  function Kf() {
    const n = [];
    (i(Pr) || i(jn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: i(Cr),
      worldY: i(Rr),
      heading: i(Rs),
      zIndex: 100
    }), Gv(n);
  }
  function LS() {
    const n = le.cityPop;
    for (const e of kS) n >= e.pop && !Ld.has(e.pop) && (Ld.add(e.pop), Xf(e.message, {
      color: e.color
    }));
  }
  var IS = X("<!> <!>", 1), OS = X('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function FS(n, e) {
    bt(e, true);
    let t = Mt(e, "simulator", 3, null), r = Mt(e, "draw", 3, true), s = Q(null);
    const o = ve(xi), l = ve(() => e.getViewport() ?? null);
    function u() {
      var _a, _b2;
      const k = ((_a = t()) == null ? void 0 : _a.micropolis) ?? null;
      k && Yv(bS(k, "classic")), LS(), RS(), (_b2 = i(s)) == null ? void 0 : _b2.refresh();
    }
    function d(k) {
      if (k.key === "`" || k.key === "F9") {
        const M = Gf();
        console.info(`Skywriting pilot: ${M ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      Od() && MS(k);
    }
    function f(k) {
      Od() && PS(k);
    }
    yt(() => {
      le.cityPop, le.mapRevision, u();
    }), yt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const M = () => {
        u(), k = requestAnimationFrame(M);
      };
      return k = requestAnimationFrame(M), () => cancelAnimationFrame(k);
    });
    var v = OS();
    Mn("keydown", Yr, d), Mn("keyup", Yr, f);
    var g = S(v);
    {
      var y = (k) => {
        var M = IS(), m = xt(M);
        fn(yS(m, {
          get viewport() {
            return i(l);
          }
        }), (x) => L(s, x, true), () => i(s));
        var A = T(m, 2);
        {
          var I = (x) => {
            var C = qn(), E = xt(C);
            Qe(E, 17, () => i(o), (R) => R.id, (R, F) => {
              Bf(R, {
                get instance() {
                  return i(F);
                },
                get viewport() {
                  return i(l);
                }
              });
            }), z(x, C);
          };
          Re(A, (x) => {
            r() && x(I);
          });
        }
        z(k, M);
      };
      Re(g, (k) => {
        i(l) && k(y);
      });
    }
    _(v), z(n, v), wt();
  }
  var NS = X("<div></div>"), DS = X('<div class="cursor-label svelte-fhhs4o"> </div>'), BS = X('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), $S = X("<!> <!> <!>", 1), US = X('<div class="cursor-layer-root" aria-hidden="true"></div>'), WS = X('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), zS = X("<!> <!>", 1);
  function HS(n, e) {
    bt(e, true);
    let t = Mt(e, "backend", 3, "dom"), r = Mt(e, "presences", 19, () => []), s = Mt(e, "dev", 3, false), o = Mt(e, "domFrameRects", 19, () => ({}));
    const l = ve(() => t() === "webgpu" || t() === "both"), u = ve(() => t() === "dom" || t() === "svg" || t() === "both");
    yt(() => {
      i(l) && e.sink && e.sink.setPresences(r());
    });
    const d = Ht(yv()), f = ve(() => r().filter((R) => {
      var _a;
      return R.visible ? (((_a = R.representations.dom) == null ? void 0 : _a.length) ?? 0) > 0 ? true : i(u) && R.anchorSpace === "world-tile" : false;
    }));
    function v(R) {
      var _a;
      const F = R.playerId, $ = [];
      return R.anchorSpace === "world-tile" && $.push(`editing-tool-cursor/${F}/inner/bounds`, `editing-tool-cursor/${F}/outer/bounds`), (R.anchorSpace === "screen" || ((_a = R.avatar) == null ? void 0 : _a.attachTo) === "pointer") && $.push(`pointer-cursors/${F}/hotspot/point`), R.avatar && $.push(`player-avatars/${F}/icon/bounds`), $;
    }
    function g() {
      return [
        ...new Set(r().flatMap((R) => v(R)))
      ];
    }
    function y(R) {
      return R.representations.dom ?? [];
    }
    function k() {
      const R = {};
      for (const F of r()) F.visible && (F.anchorSpace === "world-tile" && F.tile && (R[`editing-tool-cursor/${F.playerId}`] = {
        toolId: F.toolId,
        tileX: F.tile.x,
        tileY: F.tile.y,
        tw: F.tile.w ?? 1,
        th: F.tile.h ?? 1,
        styleId: F.styleId,
        rimPolicy: F.rimPolicy ?? (F.local ? "fat" : "thin")
      }), F.anchorSpace === "world-pixel" && F.worldPx && (R[`world-strokes/${F.playerId}`] = {
        toolId: F.toolId,
        x: F.worldPx.x,
        y: F.worldPx.y,
        stroke: F.stroke
      }), F.screen && (R[`pointer-cursors/${F.playerId}`] = {
        x: F.screen.x,
        y: F.screen.y,
        visible: F.visible
      }), F.avatar && (R[`player-avatars/${F.playerId}`] = {
        spriteId: F.avatar.spriteId,
        attachTo: F.avatar.attachTo
      }));
      return R;
    }
    function M() {
      if (!i(l) || !e.stage) return;
      const R = k();
      Object.keys(R).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: R
      }), e.stage.render();
      const F = g();
      if (F.length > 0) {
        const $ = e.stage.measurePatch(F, d.frame);
        gv(d, $);
      }
    }
    function m(R) {
      return d.values[R];
    }
    yt(() => {
      r(), e.localPointer, M();
    });
    var A = zS(), I = xt(A);
    {
      var x = (R) => {
        var F = US();
        Qe(F, 21, () => i(f), ($) => $.playerId, ($, D) => {
          var W = $S(), me = xt(W);
          {
            var be = (Se) => {
              const Le = ve(() => o()[i(D).playerId]), _e3 = ve(() => m(`editing-tool-cursor/${i(D).playerId}/outer/bounds`));
              var q = qn(), fe = xt(q);
              {
                var xe = (Pe) => {
                  const he = ve(() => i(Le) ?? i(_e3).bounds);
                  var Ue = NS();
                  let Ye;
                  ue(() => {
                    Ye = rt(Ue, 1, "cursor-tool-frame svelte-fhhs4o", null, Ye, {
                      local: i(D).local
                    }), Lt(Ue, `left:${i(he).x ?? ""}px; top:${i(he).y ?? ""}px; width:${i(he).w ?? ""}px; height:${i(he).h ?? ""}px;`);
                  }), z(Pe, Ue);
                };
                Re(fe, (Pe) => {
                  var _a;
                  (i(Le) || ((_a = i(_e3)) == null ? void 0 : _a.bounds)) && Pe(xe);
                });
              }
              z(Se, q);
            }, Z = ve(() => y(i(D)).includes("label") || y(i(D)).length === 0 && i(D).anchorSpace === "world-tile");
            Re(me, (Se) => {
              i(Z) && Se(be);
            });
          }
          var se = T(me, 2);
          {
            var K = (Se) => {
              const Le = ve(() => m(`editing-tool-cursor/${i(D).playerId}/outer/bounds`));
              var _e3 = qn(), q = xt(_e3);
              {
                var fe = (xe) => {
                  var Pe = DS(), he = S(Pe, true);
                  _(Pe), ue(() => {
                    Lt(Pe, `left:${i(Le).bounds.x ?? ""}px; top:${i(Le).bounds.y + i(Le).bounds.h}px;`), J(he, i(D).toolId);
                  }), z(xe, Pe);
                };
                Re(q, (xe) => {
                  var _a;
                  ((_a = i(Le)) == null ? void 0 : _a.bounds) && xe(fe);
                });
              }
              z(Se, _e3);
            }, te = ve(() => y(i(D)).includes("label"));
            Re(se, (Se) => {
              i(te) && Se(K);
            });
          }
          var de = T(se, 2);
          {
            var G = (Se) => {
              const Le = ve(() => m(`player-avatars/${i(D).playerId}/icon/bounds`));
              var _e3 = qn(), q = xt(_e3);
              {
                var fe = (xe) => {
                  var Pe = BS();
                  ue(() => Lt(Pe, `left:${i(Le).bounds.x ?? ""}px; top:${i(Le).bounds.y ?? ""}px; width:${i(Le).bounds.w ?? ""}px; height:${i(Le).bounds.h ?? ""}px;`)), z(xe, Pe);
                };
                Re(q, (xe) => {
                  var _a;
                  ((_a = i(Le)) == null ? void 0 : _a.bounds) && xe(fe);
                });
              }
              z(Se, _e3);
            }, pe = ve(() => y(i(D)).includes("avatar") && i(D).avatar);
            Re(de, (Se) => {
              i(pe) && Se(G);
            });
          }
          z($, W);
        }), _(F), z(R, F);
      };
      Re(I, (R) => {
        i(u) && R(x);
      });
    }
    var C = T(I, 2);
    {
      var E = (R) => {
        var F = WS();
        ue(() => Lt(F, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), z(R, F);
      };
      Re(C, (R) => {
        s() && e.localPointer && !e.stage && R(E);
      });
    }
    z(n, A), wt();
  }
  const oc = "SNAPSHOT.yml", ac = "programs/micropolis/city.mop", Jf = "programs/micropolis/city.yml", Fd = new TextEncoder(), Nd = new TextDecoder();
  function jS(n, e, t, r = {}, s = "micropolis") {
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
          oc,
          Fd.encode(rc(o))
        ],
        [
          ac,
          bo(n, e)
        ],
        [
          Jf,
          Fd.encode(rc(l))
        ]
      ]
    };
  }
  function VS(n, e, t) {
    var _a;
    const r = (f) => {
      var _a2;
      return (_a2 = t.find(([v]) => v === f)) == null ? void 0 : _a2[1];
    }, s = r(oc);
    if (!s) throw new Error(`a snapshot has ${oc}`);
    const o = Fs(Nd.decode(s));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a = o.requires) == null ? void 0 : _a.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const l = r(ac);
    if (!l) throw new Error(`the snapshot has no ${ac}`);
    if (!Kl(n, e, l)) throw new Error("the engine could not load the snapshot's city");
    const u = r(Jf), d = u ? Fs(Nd.decode(u)) : {};
    return d.name && e.setCityName(d.name), {
      header: o,
      sidecar: d
    };
  }
  function qS(n, e, t, r) {
    const s = {
      take() {
        const o = r.get();
        return jS(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused,
          ...YS()
        });
      },
      put(o) {
        const l = o instanceof Map ? [
          ...o
        ] : o, { header: u, sidecar: d } = VS(n.micropolisengine, n.micropolis, l);
        return n.ticks = u.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Hs(d.speed)), d.ui && Ff({
          ui: d.ui
        }), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks,
      onMessage(o) {
        return le.onCityMessage((l) => o({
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
        var _a;
        const l = n.micropolis, u = l.simPaused;
        l.simPaused = false, l.setSpeed(n.speed.engineSpeed), l.setPasses(n.speed.passes);
        for (let d = 0; d < o; d++) n.ticks % (((_a = n.speed) == null ? void 0 : _a.every) ?? 1) === 0 && l.simTick(), n.ticks += 1, l.animateTiles();
        l.simPaused = u, n.syncMapViews(), n.drawViews();
      }
    };
    return globalThis.micropolisPort = s, XS(s), s;
  }
  function YS() {
    const { ui: n, messages: e } = ic("", "snapshot");
    return {
      ui: n,
      messages: e
    };
  }
  function GS(n) {
    try {
      const { hostname: e, protocol: t } = new URL(n);
      return e === "localhost" || e === "127.0.0.1" ? true : t === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Dd = false, Bd = false;
  function XS(n) {
    typeof window > "u" || Dd || (Dd = true, window.addEventListener("message", async (e) => {
      const t = e.data;
      if (!t || t.micropolis !== "call" || !GS(e.origin) || !e.source) return;
      const r = (s) => e.source.postMessage({
        micropolis: "reply",
        id: t.id,
        ...s
      }, e.origin);
      !Bd && e.source === window.parent && (Bd = true, n.onMessage((s) => window.parent.postMessage({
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
  var KS = X('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  dx = function(n, e) {
    bt(e, true);
    let t = null, r = Q(null), s = null, o = Q(false);
    const l = Sw();
    let u = Q(null), d = Q(false);
    yt(() => {
      const he = () => L(d, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", he), () => document.removeEventListener("pointerlockchange", he);
    });
    const f = ve(() => {
      var _a;
      return Vr.open > 0 && (((_a = i(r)) == null ? void 0 : _a.drawsPointer()) ?? false);
    });
    yt(() => {
      if (i(u)) return Ho();
    }), yt(() => {
      var _a;
      (_a = i(r)) == null ? void 0 : _a.liftPointer(i(f)), document.body.classList.toggle("pointer-lifted", i(f));
    });
    function v(he, Ue) {
      L(u, {
        x: he,
        y: Ue
      }, true);
    }
    Qu(v);
    function g(he, Ue) {
      No(), typeof (Ue == null ? void 0 : Ue.action) == "string" && zt.setActiveTool(Ue.action), L(u, null);
    }
    function y() {
      Do(), L(u, null);
    }
    function k(he) {
      const Ue = he.target;
      if (!Ue || Ue.tagName === "CANVAS" || Ue.isContentEditable || Ue.tagName === "TEXTAREA" || Ue.tagName === "SELECT") return true;
      if (Ue.tagName === "INPUT") {
        const Ye = Ue.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Ye) || Ye === "range" && /^(Arrow|Page|Home|End)/.test(he.key)) return true;
      }
      return !!((he.key === " " || he.key === "Enter") && Ue.closest('input, button, [role="button"], a'));
    }
    function M(he) {
      var _a;
      he.defaultPrevented || k(he) || !hl() || ((_a = i(r)) == null ? void 0 : _a.onkeydown(he));
    }
    function m(he) {
      var _a, _b2;
      ((_a = he.target) == null ? void 0 : _a.tagName) === "CANVAS" || !hl() || ((_b2 = i(r)) == null ? void 0 : _b2.onkeyup(he));
    }
    yt(() => t0((he) => {
      le.shakeFor(he), he <= 0 && Ng();
    })), yt(() => e0(Fg)), yt(() => le.onCityReplaced(() => Yb(le.simulator)));
    let A = Q(null);
    yt(() => {
      const he = le.quake;
      if (!(!he.strength || !i(A))) return Ub(i(A), he.strength, he.at);
    });
    function I(he) {
      var _a;
      ((_a = he.target) == null ? void 0 : _a.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || he.preventDefault();
    }
    function x() {
      var _a;
      return ((_a = i(r)) == null ? void 0 : _a.getMapViewport()) ?? null;
    }
    const C = "local", E = ve(() => {
      zt.toolRevision, zt.hoverRevision;
      const he = zt.hoverTile, Ue = zt.activeToolId;
      if (!he) return [];
      const Ye = Oo(he[0], he[1], Ue);
      return [
        {
          playerId: C,
          local: true,
          toolId: Ue,
          anchorSpace: "world-tile",
          visible: true,
          tile: Ye,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), R = ve(() => {
      var _a, _b2;
      le.mapCameraRevision, zt.toolRevision, zt.hoverRevision;
      const he = zt.hoverTile, Ue = zt.activeToolId, Ye = (_b2 = (_a = i(r)) == null ? void 0 : _a.getMapViewport) == null ? void 0 : _b2.call(_a);
      if (!he || !Ye || Ye.screenWidth <= 0 || Ye.screenHeight <= 0) return {};
      const qe = Oo(he[0], he[1], Ue), ae = ng(Ye, qe.x, qe.y, qe.w, qe.h);
      return ae.w <= 0 || ae.h <= 0 ? {} : {
        [C]: ae
      };
    });
    let F = null, $ = null;
    vr(async () => {
      var _a;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), F = Pg(), $ = B0(), s = () => {
        var _a2, _b2;
        (_b2 = (_a2 = i(r)) == null ? void 0 : _a2.render) == null ? void 0 : _b2.call(_a2);
      }, t = await nv(le.engineCallback, s), le.attach(t), t.setPaused(true), t.syncMapViews(), await i(r).initialize(t), L(o, ((_a = i(r)) == null ? void 0 : _a.drawsOverlays()) ?? false, true), qS(t, en, Tb, {
        get: () => {
          var _a2;
          return ((_a2 = i(r)) == null ? void 0 : _a2.getView()) ?? null;
        },
        set: (he) => {
          var _a2;
          return (_a2 = i(r)) == null ? void 0 : _a2.setView(he);
        },
        tool: () => zt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const he = window;
        he.micropolisSkywrite = Xf, he.micropolisSkyPilot = Gf;
      }
    }), lc(() => {
      console.log("MicropolisView: onDestroy"), F == null ? void 0 : F(), $ == null ? void 0 : $(), le.registerMapPan(null), le.registerMapCamera(null), Qu(null), le.registerEarthquake(null), le.detach(), rv(s || void 0);
    });
    var D = KS();
    Mn("keydown", Yr, M), Mn("keyup", Yr, m);
    var W = S(D);
    tS(W, {});
    var me = T(W, 2), be = S(me), Z = S(be);
    fn(v0(Z, {
      onpie: v
    }), (he) => L(r, he, true), () => i(r));
    var se = T(Z, 2);
    {
      let he = ve(() => !i(o));
      FS(se, {
        getViewport: x,
        get simulator() {
          return t;
        },
        get draw() {
          return i(he);
        }
      });
    }
    var K = T(se, 2);
    {
      var te = (he) => {
        HS(he, {
          backend: "dom",
          get presences() {
            return i(E);
          },
          get domFrameRects() {
            return i(R);
          }
        });
      };
      Re(K, (he) => {
        i(o) || he(te);
      });
    }
    var de = T(K, 2);
    H0(de, {});
    var G = T(de, 2);
    aS(G, {});
    var pe = T(G, 2);
    G0(pe, {});
    var Se = T(pe, 2);
    {
      var Le = (he) => {
        zo(he, {
          get pie() {
            return l;
          },
          get at() {
            return i(u);
          },
          pressed: true,
          get lock() {
            return jo;
          },
          onchoose: g,
          oncancel: y,
          onhighlight: (Ue, Ye) => Fo(Ye)
        });
      };
      Re(Se, (he) => {
        i(u) && he(Le);
      });
    }
    _(be);
    var _e3 = T(be, 2);
    sS(_e3, {}), _(me);
    var q = T(me, 2);
    G2(q, {});
    var fe = T(q, 2);
    Tw(fe, {});
    var xe = T(fe, 2);
    {
      var Pe = (he) => {
        {
          let Ue = ve(() => ({
            x: Vr.x,
            y: Vr.y
          }));
          kw(he, {
            get rows() {
              return xa.rows;
            },
            get hotX() {
              return xa.hotX;
            },
            get hotY() {
              return xa.hotY;
            },
            get at() {
              return i(Ue);
            }
          });
        }
      };
      Re(xe, (he) => {
        i(f) && !i(d) && he(Pe);
      });
    }
    _(D), fn(D, (he) => L(A, he), () => i(A)), Mn("dragstart", D, (he) => he.preventDefault()), oe("contextmenu", D, I), z(n, D), wt();
  };
  pn([
    "contextmenu"
  ]);
})();
export {
  dx as M,
  __tla
};
