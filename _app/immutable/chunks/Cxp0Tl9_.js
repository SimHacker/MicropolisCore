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
import { d as Fm, a as H, f as J, c as Zn, e as rr, t as Co } from "./B2n41Y6H.js";
import { o as Sr, a as vc } from "./BDiDAp2H.js";
import { aX as Nm, U as Dm, h as $s, d as Bm, q as gc, v as _r, u as Xd, G as $m, aY as Um, aP as Wm, aZ as zm, a_ as jm, a$ as Hm, b0 as Kd, Q as qr, Y as xu, b1 as Vm, r as w, b as qm, m as Ym, aw as xi, a8 as re, ae as Ht, w as i, a9 as P, b2 as tn, p as St, B as _t, f as kt, a as xt, t as pe, s as x, c as S, x as ge, aL as cn, b3 as Jr, b4 as yo, y as gl, ak as Gm } from "./CA2ViqGK.js";
import { d as _n, a as se, e as An, s as ne } from "./nlfkhrBh.js";
import { B as Xm, i as Pe } from "./qttXzvwW.js";
import { b as kn } from "./CWS0aOqh.js";
import { _ as Jd, p as Ot, c as Tu } from "./wQEP9J7G.js";
import { t as Km, a as nt, c as Er, s as Jm } from "./CAgwbJwO.js";
import { D as Qm, C as Eu, c as Zm, t as Ji, p as ev, a as tv, d as nv, r as rv, b as sv, P as Pa } from "./BtSAfBMJ.js";
import { s as ae, r as Wt, a as jn, b as Hn } from "./D-ZxpiCb.js";
import { e as tt, i as hi } from "./98dOq9ol.js";
import { i as yc } from "./PcqeKypV.js";
let Xx;
let __tla = (async () => {
  var _e, _t2, _n2, _bc_instances, r_fn, _e2, _t3;
  const iv = Symbol("NaN");
  function ov(n, e, t) {
    $s && Bm();
    var r = new Xm(n), s = !Nm();
    Dm(() => {
      var o = e();
      o !== o && (o = iv), s && o !== null && typeof o == "object" && (o = {}), r.ensure(o, t);
    });
  }
  function tr(n, e, t) {
    gc(() => {
      var r = _r(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var s = false, o = {};
        Xd(() => {
          var l = t();
          $m(l), s && Um(o, l) && (o = l, r.update(l));
        }), s = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function Ca(n, e = {}, t, r) {
    for (var s in t) {
      var o = t[s];
      e[s] !== o && (t[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
    }
  }
  function Ut(n, e, t, r) {
    var s = n.__style;
    if ($s || s !== e) {
      var o = Km(e, r);
      (!$s || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Ca(n, t == null ? void 0 : t[0], r[0]), Ca(n, t == null ? void 0 : t[1], r[1], "important")) : Ca(n, t, r));
    return r;
  }
  function Gr(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!zm(e)) return jm();
      for (var r of n.options) r.selected = e.includes(fi(r));
      return;
    }
    for (r of n.options) {
      var s = fi(r);
      if (Hm(s, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function fs(n) {
    var e = new MutationObserver(() => {
      Gr(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), Wm(() => {
      e.disconnect();
    });
  }
  function av(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), s = true;
    Kd(n, "change", (o) => {
      var l = o ? "[selected]" : ":checked", u;
      if (n.multiple) u = [].map.call(n.querySelectorAll(l), fi);
      else {
        var d = n.querySelector(l) ?? n.querySelector("option:not([disabled])");
        u = d && fi(d);
      }
      t(u), n.__value = u, qr !== null && r.add(qr);
    }), gc(() => {
      var o = e();
      if (n === document.activeElement) {
        var l = qr;
        if (r.has(l)) return;
      }
      if (Gr(n, o, s), s && o === void 0) {
        var u = n.querySelector(":checked");
        u !== null && (o = fi(u), t(o));
      }
      n.__value = o, s = false;
    }), fs(n);
  }
  function fi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let La = null;
  function lv() {
    var _a, _b2;
    if (La === null) {
      var n = Ym("select");
      n.innerHTML = Fm("<option><span>t</span></option>"), La = ((_b2 = (_a = n.firstChild) == null ? void 0 : _a.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return La;
  }
  function cv(n, e) {
    var t = $s;
    lv() || (xu(false), n.textContent = "", n.append(Vm("")));
    try {
      e();
    } finally {
      t && ($s ? w(n) : (xu(true), qm(n)));
    }
  }
  function Qd(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Kd(n, "input", async (s) => {
      var o = s ? n.defaultValue : n.value;
      if (o = Ra(n) ? Ia(o) : o, t(o), qr !== null && r.add(qr), await xi(), o !== (o = e())) {
        var l = n.selectionStart, u = n.selectionEnd, d = n.value.length;
        if (n.value = o ?? "", u !== null) {
          var f = n.value.length;
          l === u && u === d && f > d ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = l, n.selectionEnd = Math.min(u, f));
        }
      }
    }), ($s && n.defaultValue !== n.value || _r(e) == null && n.value) && (t(Ra(n) ? Ia(n.value) : n.value), qr !== null && r.add(qr)), Xd(() => {
      var s = e();
      if (n === document.activeElement) {
        var o = qr;
        if (r.has(o)) return;
      }
      Ra(n) && s === Ia(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
    });
  }
  function Ra(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Ia(n) {
    return n === "" ? null : +n;
  }
  const _bc = class _bc {
    constructor(e) {
      __privateAdd(this, _bc_instances);
      __privateAdd(this, _e, /* @__PURE__ */ new WeakMap());
      __privateAdd(this, _t2);
      __privateAdd(this, _n2);
      __privateSet(this, _n2, e);
    }
    observe(e, t) {
      var r = __privateGet(this, _e).get(e) || /* @__PURE__ */ new Set();
      return r.add(t), __privateGet(this, _e).set(e, r), __privateMethod(this, _bc_instances, r_fn).call(this).observe(e, __privateGet(this, _n2)), () => {
        var s = __privateGet(this, _e).get(e);
        s.delete(t), s.size === 0 && (__privateGet(this, _e).delete(e), __privateGet(this, _t2).unobserve(e));
      };
    }
  };
  _e = new WeakMap();
  _t2 = new WeakMap();
  _n2 = new WeakMap();
  _bc_instances = new WeakSet();
  r_fn = function() {
    return __privateGet(this, _t2) ?? __privateSet(this, _t2, new ResizeObserver((e) => {
      for (var t of e) {
        _bc.entries.set(t.target, t);
        for (var r of __privateGet(this, _e).get(t.target) || []) r(t);
      }
    }));
  };
  __publicField(_bc, "entries", /* @__PURE__ */ new WeakMap());
  let bc = _bc;
  var uv = new bc({
    box: "border-box"
  });
  function dv(n, e, t) {
    var r = uv.observe(n, () => t(n[e]));
    gc(() => (_r(() => t(n[e])), r));
  }
  const kr = [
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
  ], Zo = "normal";
  function Vs(n) {
    return kr.find((e) => e.id === n) ?? kr.find((e) => e.id === Zo);
  }
  function Zd(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function hv(n = {}) {
    var _a2, _b2, _c2, _d2, _e4, _f2;
    var e;
    (function() {
      var _a3;
      function a(q) {
        q = q.split("-")[0];
        for (var Ee = q.split(".").slice(0, 3); Ee.length < 3; ) Ee.push("00");
        return Ee = Ee.map((Oe, Ve, He) => Oe.padStart(2, "0")), Ee.join("");
      }
      var c = (q) => [
        q / 1e4 | 0,
        (q / 100 | 0) % 100,
        q % 100
      ].join("."), h = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? a(process.versions.node) : h;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${c(180300)} (detected v${c(p)})`);
      var k = typeof navigator < "u" && navigator.userAgent;
      if (k) {
        var M = k.includes("Safari/") && !k.includes("Chrome/") && k.match(/Version\/(\d+\.?\d*\.?\d*)/) ? a(k.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : h;
        if (M < 15e4) throw new Error(`This emscripten-generated code requires Safari v${c(15e4)} (detected v${M})`);
        var R = k.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(k.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : h;
        if (R < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${R})`);
        var U = k.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(k.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : h;
        if (U < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${U})`);
      }
    })();
    var t = n, r = !!globalThis.window, s = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", l = !r && !o && !s;
    if (o) {
      const { createRequire: a } = await Jd(async () => {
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
      async function p(k) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var M = "build/micropolisengine.data", R = "micropolisengine.data", U = t.locateFile ? t.locateFile(R, "") : R, q = k.remote_package_size;
        async function Ee(Ne, at) {
          if (h) {
            var At = u("fs").readFileSync(Ne);
            return new Uint8Array(At).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Gt = await fetch(Ne);
          } catch (gr) {
            throw new Error(`Network Error: ${Ne}`, {
              e: gr
            });
          }
          if (!Gt.ok) throw new Error(`${Gt.status}: ${Gt.url}`);
          const jt = [], en = Gt.headers, mn = Number(en.get("Content-Length") || at);
          let In = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const Xn = Gt.body.getReader();
          for (; ; ) {
            var { done: wn, value: ks } = await Xn.read();
            if (wn) break;
            jt.push(ks), In += ks.length, t.dataFileDownloads[Ne] = {
              loaded: In,
              total: mn
            };
            let gr = 0, Ki = 0;
            for (const Su of Object.values(t.dataFileDownloads)) gr += Su.loaded, Ki += Su.total;
            t.setStatus && t.setStatus(`Downloading data... (${gr}/${Ki})`);
          }
          const Qs = new Uint8Array(jt.map((gr) => gr.length).reduce((gr, Ki) => gr + Ki, 0));
          let _u = 0;
          for (const gr of jt) Qs.set(gr, _u), _u += gr.length;
          return Qs.buffer;
        }
        var Oe, Ve = t.getPreloadedPackage && t.getPreloadedPackage(U, q);
        Ve || (Oe = Ee(U, q));
        async function He(Ne) {
          function at(en, mn) {
            if (!en) throw new Error(mn);
          }
          Ne.FS_createPath("/", "cities", true, true);
          for (var At of k.files) {
            var Gt = At.filename;
            Ne.addRunDependency(`fp ${Gt}`);
          }
          async function jt(en) {
            at(en, "Loading data file failed."), at(en.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + en.constructor.name);
            var mn = new Uint8Array(en);
            for (var In of k.files) {
              var Xn = In.filename, wn = mn.subarray(In.start, In.end);
              Ne.FS_createDataFile(Xn, null, wn, true, true, true), Ne.removeRunDependency(`fp ${Xn}`);
            }
            Ne.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Ne.addRunDependency("datafile_build/micropolisengine.data"), Ne.preloadResults || (Ne.preloadResults = {}), Ne.preloadResults[M] = {
            fromCache: false
          }, Ve || (Ve = await Oe), jt(Ve);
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
    }, m = import.meta.url, g = "";
    function y(a) {
      return t.locateFile ? t.locateFile(a, g) : g + a;
    }
    var _, T;
    if (o) {
      if (!(((_e4 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e4.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var v = u("node:fs");
      m.startsWith("file:") && (g = u("node:path").dirname(u("node:url").fileURLToPath(m)) + "/"), T = (c) => {
        c = I(c) ? new URL(c) : c;
        var h = v.readFileSync(c);
        return C(Buffer.isBuffer(h)), h;
      }, _ = async (c, h = true) => {
        c = I(c) ? new URL(c) : c;
        var p = v.readFileSync(c, h ? void 0 : "utf8");
        return C(h ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (c, h) => {
        throw process.exitCode = c, h;
      };
    } else if (!l) if (r || s) {
      try {
        g = new URL(".", m).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      s && (T = (a) => {
        var c = new XMLHttpRequest();
        return c.open("GET", a, false), c.responseType = "arraybuffer", c.send(null), new Uint8Array(c.response);
      }), _ = async (a) => {
        C(!I(a), "readAsync does not work with file:// URLs");
        var c = await fetch(a, {
          credentials: "same-origin"
        });
        if (c.ok) return c.arrayBuffer();
        throw new Error(c.status + " : " + c.url);
      };
    } else throw new Error("environment detection error");
    var A = console.log.bind(console), L = console.error.bind(console);
    C(!l, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var E;
    globalThis.WebAssembly || L("no native wasm support detected");
    var B = false;
    function C(a, c) {
      a || ye("Assertion failed" + (c ? ": " + c : ""));
    }
    var I = (a) => a.startsWith("file://");
    function $() {
      var a = Ea();
      C((a & 3) == 0), a == 0 && (a += 4), oe[a >> 2] = 34821223, oe[a + 4 >> 2] = 2310721022, oe[0] = 1668509029;
    }
    function V() {
      if (!B) {
        var a = Ea();
        a == 0 && (a += 4);
        var c = oe[a >> 2], h = oe[a + 4 >> 2];
        (c != 34821223 || h != 2310721022) && ye(`Stack overflow! Stack cookie has been overwritten at ${Je(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Je(h)} ${Je(c)}`), oe[0] != 1668509029 && ye("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var a = new Int16Array(1), c = new Int8Array(a.buffer);
      a[0] = 25459, (c[0] !== 115 || c[1] !== 99) && ye("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function Y(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        set() {
          ye(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function _e3(a) {
      return () => C(false, `call to '${a}' via reference taken before Wasm module initialization`);
    }
    function xe(a) {
      Object.getOwnPropertyDescriptor(t, a) && ye(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Ae(a) {
      return a === "FS_createPath" || a === "FS_createDataFile" || a === "FS_createPreloadedFile" || a === "FS_preloadFile" || a === "FS_unlink" || a === "addRunDependency" || a === "FS_createLazyFile" || a === "FS_createDevice" || a === "removeRunDependency";
    }
    function de(a) {
      be(a);
    }
    function be(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        get() {
          var c = `'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          Ae(a) && (c += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), ye(c);
        }
      });
    }
    var ve, fe, D = false;
    function j() {
      var a = Xi.buffer;
      Be = new Int8Array(a), me = new Int16Array(a), We = new Uint8Array(a), t.HEAPU16 = ke = new Uint16Array(a), te = new Int32Array(a), oe = new Uint32Array(a), Ze = new Float32Array(a), ie = new Float64Array(a), Ie = new BigInt64Array(a), Ye = new BigUint64Array(a);
    }
    C(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Q() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) Le(t.preRun.shift());
      Y("preRun"), ze(le);
    }
    function Z() {
      C(!D), D = true, V(), !t.noFSInit && !b.initialized && b.init(), ws.__wasm_call_ctors(), b.ignorePermissions = false;
    }
    function Se() {
      if (V(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) lt(t.postRun.shift());
      Y("postRun"), ze(ct);
    }
    function ye(a) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, a), a = `Aborted(${a})`, L(a), B = true;
      var c = new WebAssembly.RuntimeError(a);
      throw fe == null ? void 0 : fe(c), c;
    }
    function F(a, c) {
      return (...h) => {
        C(D, `native function \`${a}\` called before runtime initialization`);
        var p = ws[a];
        return C(p, `exported native function \`${a}\` not found`), C(h.length <= c, `native function \`${a}\` called with ${h.length} args but expects ${c}`), p(...h);
      };
    }
    var ce;
    function Te() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function K(a) {
      if (a == ce && E) return new Uint8Array(E);
      if (T) return T(a);
      throw "both async and sync fetching of the wasm failed";
    }
    async function z(a) {
      if (!E) try {
        var c = await _(a);
        return new Uint8Array(c);
      } catch {
      }
      return K(a);
    }
    async function ue(a, c) {
      try {
        var h = await z(a), p = await WebAssembly.instantiate(h, c);
        return p;
      } catch (k) {
        L(`failed to asynchronously prepare wasm: ${k}`), I(a) && L(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), ye(k);
      }
    }
    async function Re(a, c, h) {
      if (!a && !o) try {
        var p = fetch(c, {
          credentials: "same-origin"
        }), k = await WebAssembly.instantiateStreaming(p, h);
        return k;
      } catch (M) {
        L(`wasm streaming compile failed: ${M}`), L("falling back to ArrayBuffer instantiation");
      }
      return ue(c, h);
    }
    function Ue() {
      var a = {
        env: wu,
        wasi_snapshot_preview1: wu
      };
      return a;
    }
    async function ee() {
      function a(R, U) {
        return ws = R.exports, Rm(ws), j(), ws;
      }
      var c = t;
      function h(R) {
        return C(t === c, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), c = null, a(R.instance);
      }
      var p = Ue();
      if (t.instantiateWasm) return new Promise((R, U) => {
        try {
          t.instantiateWasm(p, (q, Ee) => {
            R(a(q, Ee));
          });
        } catch (q) {
          L(`Module.instantiateWasm callback failed with error: ${q}`), U(q);
        }
      });
      ce ?? (ce = Te());
      var k = await Re(E, ce, p), M = h(k);
      return M;
    }
    class W {
      constructor(c) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${c})`, this.status = c;
      }
    }
    var me, te, Ie, Be, Ze, ie, ke, oe, Ye, We, ze = (a) => {
      for (; a.length > 0; ) a.shift()(t);
    }, ct = [], lt = (a) => ct.push(a), le = [], Le = (a) => le.push(a), Xe = true;
    function Je(a) {
      return C(typeof a == "number", `ptrToString expects a number, got ${typeof a}`), a >>>= 0, "0x" + a.toString(16).padStart(8, "0");
    }
    var it = (a) => {
      it.shown || (it.shown = {}), it.shown[a] || (it.shown[a] = 1, o && (a = "warning: " + a), L(a));
    }, Rt = globalThis.TextDecoder && new TextDecoder(), De = (a, c, h, p) => {
      var k = c + h;
      if (p) return k;
      for (; a[c] && !(c >= k); ) ++c;
      return c;
    }, Fe = (a, c = 0, h, p) => {
      var k = De(a, c, h, p);
      if (k - c > 16 && a.buffer && Rt) return Rt.decode(a.subarray(c, k));
      for (var M = ""; c < k; ) {
        var R = a[c++];
        if (!(R & 128)) {
          M += String.fromCharCode(R);
          continue;
        }
        var U = a[c++] & 63;
        if ((R & 224) == 192) {
          M += String.fromCharCode((R & 31) << 6 | U);
          continue;
        }
        var q = a[c++] & 63;
        if ((R & 240) == 224 ? R = (R & 15) << 12 | U << 6 | q : ((R & 248) != 240 && it(`Invalid UTF-8 leading byte ${Je(R)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), R = (R & 7) << 18 | U << 12 | q << 6 | a[c++] & 63), R < 65536) M += String.fromCharCode(R);
        else {
          var Ee = R - 65536;
          M += String.fromCharCode(55296 | Ee >> 10, 56320 | Ee & 1023);
        }
      }
      return M;
    }, ft = (a, c, h) => (C(typeof a == "number", `UTF8ToString expects a number (got ${typeof a})`), a ? Fe(We, a, c, h) : ""), qt = (a, c, h, p) => ye(`Assertion failed: ${ft(a)}, at: ` + [
      c ? ft(c) : "unknown filename",
      h,
      p ? ft(p) : "unknown function"
    ]);
    class Mt {
      constructor(c) {
        this.excPtr = c, this.ptr = c - 24;
      }
      set_type(c) {
        oe[this.ptr + 4 >> 2] = c;
      }
      get_type() {
        return oe[this.ptr + 4 >> 2];
      }
      set_destructor(c) {
        oe[this.ptr + 8 >> 2] = c;
      }
      get_destructor() {
        return oe[this.ptr + 8 >> 2];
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
        oe[this.ptr + 16 >> 2] = c;
      }
      get_adjusted_ptr() {
        return oe[this.ptr + 16 >> 2];
      }
    }
    var an = (a, c, h) => {
      var p = new Mt(a);
      p.init(c, h), C(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, $t = () => {
      C(yt.varargs != null);
      var a = te[+yt.varargs >> 2];
      return yt.varargs += 4, a;
    }, Kt = $t, pt = {
      isAbs: (a) => a.charAt(0) === "/",
      splitPath: (a) => {
        var c = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return c.exec(a).slice(1);
      },
      normalizeArray: (a, c) => {
        for (var h = 0, p = a.length - 1; p >= 0; p--) {
          var k = a[p];
          k === "." ? a.splice(p, 1) : k === ".." ? (a.splice(p, 1), h++) : h && (a.splice(p, 1), h--);
        }
        if (c) for (; h; h--) a.unshift("..");
        return a;
      },
      normalize: (a) => {
        var c = pt.isAbs(a), h = a.slice(-1) === "/";
        return a = pt.normalizeArray(a.split("/").filter((p) => !!p), !c).join("/"), !a && !c && (a = "."), a && h && (a += "/"), (c ? "/" : "") + a;
      },
      dirname: (a) => {
        var c = pt.splitPath(a), h = c[0], p = c[1];
        return !h && !p ? "." : (p && (p = p.slice(0, -1)), h + p);
      },
      basename: (a) => a && a.match(/([^\/]+|\/)\/*$/)[1],
      join: (...a) => pt.normalize(a.join("/")),
      join2: (a, c) => pt.normalize(a + "/" + c)
    }, Sn = () => {
      if (o) {
        var a = u("node:crypto");
        return (c) => a.randomFillSync(c);
      }
      return (c) => (crypto.getRandomValues(c), 0);
    }, dn = (a) => (dn = Sn())(a), vn = {
      resolve: (...a) => {
        for (var c = "", h = false, p = a.length - 1; p >= -1 && !h; p--) {
          var k = p >= 0 ? a[p] : b.cwd();
          if (typeof k != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!k) return "";
          c = k + "/" + c, h = pt.isAbs(k);
        }
        return c = pt.normalizeArray(c.split("/").filter((M) => !!M), !h).join("/"), (h ? "/" : "") + c || ".";
      },
      relative: (a, c) => {
        a = vn.resolve(a).slice(1), c = vn.resolve(c).slice(1);
        function h(Ee) {
          for (var Oe = 0; Oe < Ee.length && Ee[Oe] === ""; Oe++) ;
          for (var Ve = Ee.length - 1; Ve >= 0 && Ee[Ve] === ""; Ve--) ;
          return Oe > Ve ? [] : Ee.slice(Oe, Ve - Oe + 1);
        }
        for (var p = h(a.split("/")), k = h(c.split("/")), M = Math.min(p.length, k.length), R = M, U = 0; U < M; U++) if (p[U] !== k[U]) {
          R = U;
          break;
        }
        for (var q = [], U = R; U < p.length; U++) q.push("..");
        return q = q.concat(k.slice(R)), q.join("/");
      }
    }, ut = [], hn = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var p = a.charCodeAt(h);
        p <= 127 ? c++ : p <= 2047 ? c += 2 : p >= 55296 && p <= 57343 ? (c += 4, ++h) : c += 3;
      }
      return c;
    }, Mn = (a, c, h, p) => {
      if (C(typeof a == "string", `stringToUTF8Array expects a string (got ${typeof a})`), !(p > 0)) return 0;
      for (var k = h, M = h + p - 1, R = 0; R < a.length; ++R) {
        var U = a.codePointAt(R);
        if (U <= 127) {
          if (h >= M) break;
          c[h++] = U;
        } else if (U <= 2047) {
          if (h + 1 >= M) break;
          c[h++] = 192 | U >> 6, c[h++] = 128 | U & 63;
        } else if (U <= 65535) {
          if (h + 2 >= M) break;
          c[h++] = 224 | U >> 12, c[h++] = 128 | U >> 6 & 63, c[h++] = 128 | U & 63;
        } else {
          if (h + 3 >= M) break;
          U > 1114111 && it(`Invalid Unicode code point ${Je(U)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), c[h++] = 240 | U >> 18, c[h++] = 128 | U >> 12 & 63, c[h++] = 128 | U >> 6 & 63, c[h++] = 128 | U & 63, R++;
        }
      }
      return c[h] = 0, h - k;
    }, xn = (a, c, h) => {
      var p = hn(a) + 1, k = new Array(p), M = Mn(a, k, 0, k.length);
      return k.length = M, k;
    }, Bn = () => {
      var _a3;
      if (!ut.length) {
        var a = null;
        if (o) {
          var c = 256, h = Buffer.alloc(c), p = 0, k = process.stdin.fd;
          try {
            p = v.readSync(k, h, 0, c);
          } catch (M) {
            if (M.toString().includes("EOF")) p = 0;
            else throw M;
          }
          p > 0 && (a = h.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (a = window.prompt("Input: "), a !== null && (a += `
`));
        if (!a) return null;
        ut = xn(a);
      }
      return ut.shift();
    }, gn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(a, c) {
        gn.ttys[a] = {
          input: [],
          output: [],
          ops: c
        }, b.registerDevice(a, gn.stream_ops);
      },
      stream_ops: {
        open(a) {
          var c = gn.ttys[a.node.rdev];
          if (!c) throw new b.ErrnoError(43);
          a.tty = c, a.seekable = false;
        },
        close(a) {
          a.tty.ops.fsync(a.tty);
        },
        fsync(a) {
          a.tty.ops.fsync(a.tty);
        },
        read(a, c, h, p, k) {
          if (!a.tty || !a.tty.ops.get_char) throw new b.ErrnoError(60);
          for (var M = 0, R = 0; R < p; R++) {
            var U;
            try {
              U = a.tty.ops.get_char(a.tty);
            } catch {
              throw new b.ErrnoError(29);
            }
            if (U === void 0 && M === 0) throw new b.ErrnoError(6);
            if (U == null) break;
            M++, c[h + R] = U;
          }
          return M && (a.node.atime = Date.now()), M;
        },
        write(a, c, h, p, k) {
          if (!a.tty || !a.tty.ops.put_char) throw new b.ErrnoError(60);
          try {
            for (var M = 0; M < p; M++) a.tty.ops.put_char(a.tty, c[h + M]);
          } catch {
            throw new b.ErrnoError(29);
          }
          return p && (a.node.mtime = a.node.ctime = Date.now()), M;
        }
      },
      default_tty_ops: {
        get_char(a) {
          return Bn();
        },
        put_char(a, c) {
          c === null || c === 10 ? (A(Fe(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (A(Fe(a.output)), a.output = []);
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
          c === null || c === 10 ? (L(Fe(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (L(Fe(a.output)), a.output = []);
        }
      }
    }, Pt = (a) => {
      ye("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, $e = {
      ops_table: null,
      mount(a) {
        return $e.createNode(null, "/", 16895, 0);
      },
      createNode(a, c, h, p) {
        if (b.isBlkdev(h) || b.isFIFO(h)) throw new b.ErrnoError(63);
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
        var k = b.createNode(a, c, h, p);
        return b.isDir(k.mode) ? (k.node_ops = $e.ops_table.dir.node, k.stream_ops = $e.ops_table.dir.stream, k.contents = {}) : b.isFile(k.mode) ? (k.node_ops = $e.ops_table.file.node, k.stream_ops = $e.ops_table.file.stream, k.usedBytes = 0, k.contents = $e.emptyFileContents ?? ($e.emptyFileContents = new Uint8Array(0))) : b.isLink(k.mode) ? (k.node_ops = $e.ops_table.link.node, k.stream_ops = $e.ops_table.link.stream) : b.isChrdev(k.mode) && (k.node_ops = $e.ops_table.chrdev.node, k.stream_ops = $e.ops_table.chrdev.stream), k.atime = k.mtime = k.ctime = Date.now(), a && (a.contents[c] = k, a.atime = a.mtime = a.ctime = k.atime), k;
      },
      getFileDataAsTypedArray(a) {
        return C(b.isFile(a.mode), "getFileDataAsTypedArray called on non-file"), a.contents.subarray(0, a.usedBytes);
      },
      expandFileStorage(a, c) {
        var h = a.contents.length;
        if (!(h >= c)) {
          var p = 1024 * 1024;
          c = Math.max(c, h * (h < p ? 2 : 1.125) >>> 0), h && (c = Math.max(c, 256));
          var k = $e.getFileDataAsTypedArray(a);
          a.contents = new Uint8Array(c), a.contents.set(k);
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
          c.size !== void 0 && $e.resizeFileStorage(a, c.size);
        },
        lookup(a, c) {
          throw new b.ErrnoError(44);
        },
        mknod(a, c, h, p) {
          return $e.createNode(a, c, h, p);
        },
        rename(a, c, h) {
          var p;
          try {
            p = b.lookupNode(c, h);
          } catch {
          }
          if (p) {
            if (b.isDir(a.mode)) for (var k in p.contents) throw new b.ErrnoError(55);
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
          var p = $e.createNode(a, c, 41471, 0);
          return p.link = h, p;
        },
        readlink(a) {
          if (!b.isLink(a.mode)) throw new b.ErrnoError(28);
          return a.link;
        }
      },
      stream_ops: {
        read(a, c, h, p, k) {
          var M = a.node.contents;
          if (k >= a.node.usedBytes) return 0;
          var R = Math.min(a.node.usedBytes - k, p);
          return C(R >= 0), c.set(M.subarray(k, k + R), h), R;
        },
        write(a, c, h, p, k, M) {
          if (C(c.subarray, "FS.write expects a TypedArray"), c.buffer === Be.buffer && (M = false), !p) return 0;
          var R = a.node;
          return R.mtime = R.ctime = Date.now(), M ? (C(k === 0, "canOwn must imply no weird position inside the file"), R.contents = c.subarray(h, h + p), R.usedBytes = p) : R.usedBytes === 0 && k === 0 ? (R.contents = c.slice(h, h + p), R.usedBytes = p) : ($e.expandFileStorage(R, k + p), R.contents.set(c.subarray(h, h + p), k), R.usedBytes = Math.max(R.usedBytes, k + p)), p;
        },
        llseek(a, c, h) {
          var p = c;
          if (h === 1 ? p += a.position : h === 2 && b.isFile(a.node.mode) && (p += a.node.usedBytes), p < 0) throw new b.ErrnoError(28);
          return p;
        },
        mmap(a, c, h, p, k) {
          if (!b.isFile(a.node.mode)) throw new b.ErrnoError(43);
          var M, R, U = a.node.contents;
          if (!(k & 2) && U.buffer === Be.buffer) R = false, M = U.byteOffset;
          else {
            if (R = true, M = Pt(), !M) throw new b.ErrnoError(48);
            U && ((h > 0 || h + c < U.length) && (U.subarray ? U = U.subarray(h, h + c) : U = Array.prototype.slice.call(U, h, h + c)), Be.set(U, M));
          }
          return {
            ptr: M,
            allocated: R
          };
        },
        msync(a, c, h, p, k) {
          return $e.stream_ops.write(a, c, 0, p, h, false), 0;
        }
      }
    }, Dt = (a) => {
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
    }, fn = (a) => (typeof a == "string" && (a = xn(a)), a.subarray || (a = new Uint8Array(a)), a), Tt = (a, c) => {
      var h = 0;
      return a && (h |= 365), c && (h |= 146), h;
    }, $n = (a) => ft(yu(a)), sr = {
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
    }, ir = async (a) => {
      var c = await _(a);
      return C(c, `Loading data file "${a}" failed (no arrayBuffer).`), new Uint8Array(c);
    }, pr = (...a) => b.createDataFile(...a), N = (a) => {
      for (var c = a; ; ) {
        if (!Ge[a]) return a;
        a = c + Math.random();
      }
    }, G = 0, Me = null, Ge = {}, Qe = null, qe = (a) => {
      var _a3;
      if (G--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, G), C(a, "removeRunDependency requires an ID"), C(Ge[a]), delete Ge[a], G == 0 && (Qe !== null && (clearInterval(Qe), Qe = null), Me)) {
        var c = Me;
        Me = null, c();
      }
    }, et = (a) => {
      var _a3, _b3;
      G++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, G), C(a, "addRunDependency requires an ID"), C(!Ge[a]), Ge[a] = 1, Qe === null && globalThis.setInterval && (Qe = setInterval(() => {
        if (B) {
          clearInterval(Qe), Qe = null;
          return;
        }
        var c = false;
        for (var h in Ge) c || (c = true, L("still waiting on run dependencies:")), L(`dependency: ${h}`);
        c && L("(end of list)");
      }, 1e4), (_b3 = Qe.unref) == null ? void 0 : _b3.call(Qe));
    }, rt = [], Et = async (a, c) => {
      typeof Browser < "u" && Browser.init();
      for (var h of rt) if (h.canHandle(c)) return C(h.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), h.handle(a, c);
      return a;
    }, dt = async (a, c, h, p, k, M, R, U) => {
      var q = c ? vn.resolve(pt.join2(a, c)) : a, Ee = N(`cp ${q}`);
      et(Ee);
      try {
        var Oe = h;
        typeof h == "string" && (Oe = await ir(h)), Oe = await Et(Oe, q), U == null ? void 0 : U(), M || pr(a, c, Oe, p, k, R);
      } finally {
        qe(Ee);
      }
    }, zt = (a, c, h, p, k, M, R, U, q, Ee) => {
      dt(a, c, h, p, k, U, q, Ee).then(M).catch(R);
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
          super(D ? $n(a) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = a;
          for (var c in sr) if (sr[c] === a) {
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
        c.follow_mount ?? (c.follow_mount = true), pt.isAbs(a) || (a = b.cwd() + "/" + a);
        e: for (var h = 0; h < 40; h++) {
          for (var p = a.split("/").filter((Ee) => !!Ee), k = b.root, M = "/", R = 0; R < p.length; R++) {
            var U = R === p.length - 1;
            if (U && c.parent) break;
            if (p[R] !== ".") {
              if (p[R] === "..") {
                if (M = pt.dirname(M), b.isRoot(k)) {
                  a = M + "/" + p.slice(R + 1).join("/"), h--;
                  continue e;
                } else k = k.parent;
                continue;
              }
              M = pt.join2(M, p[R]);
              try {
                k = b.lookupNode(k, p[R]);
              } catch (Ee) {
                if ((Ee == null ? void 0 : Ee.errno) === 44 && U && c.noent_okay) return {
                  path: M
                };
                throw Ee;
              }
              if (b.isMountpoint(k) && (!U || c.follow_mount) && (k = k.mounted.root), b.isLink(k.mode) && (!U || c.follow)) {
                if (!k.node_ops.readlink) throw new b.ErrnoError(52);
                var q = k.node_ops.readlink(k);
                pt.isAbs(q) || (q = pt.dirname(M) + "/" + q), a = q + "/" + p.slice(R + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: M,
            node: k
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
        for (var p = b.hashName(a.id, c), k = b.nameTable[p]; k; k = k.name_next) {
          var M = k.name;
          if (k.parent.id === a.id && M === c) return k;
        }
        return b.lookup(a, c);
      },
      createNode(a, c, h, p) {
        C(typeof a == "object");
        var k = new b.FSNode(a, c, h, p);
        return b.hashAddNode(k), k;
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
        } catch (M) {
          return M.errno;
        }
        var k = b.nodePermissions(a, "wx");
        if (k) return k;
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
        return C(c >= -1), a = Object.assign(new b.FSStream(), a), c == -1 && (c = b.nextfd()), a.fd = c, b.streams[c] = a, a;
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
        var p = a == null ? void 0 : a.stream_ops.setattr, k = p ? a : c;
        p ?? (p = c.node_ops.setattr), b.checkOpExists(p, 63), p(k, h);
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
        typeof a == "function" && (c = a, a = false), b.syncFSRequests++, b.syncFSRequests > 1 && L(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var h = b.getMounts(b.root.mount), p = 0;
        function k(U) {
          return C(b.syncFSRequests > 0), b.syncFSRequests--, c(U);
        }
        function M(U) {
          if (U) return M.errored ? void 0 : (M.errored = true, k(U));
          ++p >= h.length && k(null);
        }
        for (var R of h) R.type.syncfs ? R.type.syncfs(R, a, M) : M(null);
      },
      mount(a, c, h) {
        if (typeof a == "string") throw a;
        var p = h === "/", k = !h, M;
        if (p && b.root) throw new b.ErrnoError(10);
        if (!p && !k) {
          var R = b.lookupPath(h, {
            follow_mount: false
          });
          if (h = R.path, M = R.node, b.isMountpoint(M)) throw new b.ErrnoError(10);
          if (!b.isDir(M.mode)) throw new b.ErrnoError(54);
        }
        var U = {
          type: a,
          opts: c,
          mountpoint: h,
          mounts: []
        }, q = a.mount(U);
        return q.mount = U, U.root = q, p ? b.root = q : M && (M.mounted = U, M.mount && M.mount.mounts.push(U)), q;
      },
      unmount(a) {
        var c = b.lookupPath(a, {
          follow_mount: false
        });
        if (!b.isMountpoint(c.node)) throw new b.ErrnoError(28);
        var h = c.node, p = h.mounted, k = b.getMounts(p);
        for (var [M, R] of Object.entries(b.nameTable)) for (; R; ) {
          var U = R.name_next;
          k.includes(R.mount) && b.destroyNode(R), R = U;
        }
        h.mounted = null;
        var q = h.mount.mounts.indexOf(p);
        C(q !== -1), h.mount.mounts.splice(q, 1);
      },
      lookup(a, c) {
        return a.node_ops.lookup(a, c);
      },
      mknod(a, c, h) {
        var p = b.lookupPath(a, {
          parent: true
        }), k = p.node, M = pt.basename(a);
        if (!M) throw new b.ErrnoError(28);
        if (M === "." || M === "..") throw new b.ErrnoError(20);
        var R = b.mayCreate(k, M);
        if (R) throw new b.ErrnoError(R);
        if (!k.node_ops.mknod) throw new b.ErrnoError(63);
        return k.node_ops.mknod(k, M, c, h);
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
        for (var k of h) if (k) {
          (p || pt.isAbs(a)) && (p += "/"), p += k;
          try {
            b.mkdir(p, c);
          } catch (M) {
            if (M.errno != 20) throw M;
          }
        }
      },
      mkdev(a, c, h) {
        return typeof h > "u" && (h = c, c = 438), c |= 8192, b.mknod(a, c, h);
      },
      symlink(a, c) {
        if (!vn.resolve(a)) throw new b.ErrnoError(44);
        var h = b.lookupPath(c, {
          parent: true
        }), p = h.node;
        if (!p) throw new b.ErrnoError(44);
        var k = pt.basename(c), M = b.mayCreate(p, k);
        if (M) throw new b.ErrnoError(M);
        if (!p.node_ops.symlink) throw new b.ErrnoError(63);
        return p.node_ops.symlink(p, k, a);
      },
      rename(a, c) {
        var h = pt.dirname(a), p = pt.dirname(c), k = pt.basename(a), M = pt.basename(c), R, U, q;
        if (R = b.lookupPath(a, {
          parent: true
        }), U = R.node, R = b.lookupPath(c, {
          parent: true
        }), q = R.node, !U || !q) throw new b.ErrnoError(44);
        if (U.mount !== q.mount) throw new b.ErrnoError(75);
        var Ee = b.lookupNode(U, k), Oe = vn.relative(a, p);
        if (Oe.charAt(0) !== ".") throw new b.ErrnoError(28);
        if (Oe = vn.relative(c, h), Oe.charAt(0) !== ".") throw new b.ErrnoError(55);
        var Ve;
        try {
          Ve = b.lookupNode(q, M);
        } catch {
        }
        if (Ee !== Ve) {
          var He = b.isDir(Ee.mode), Ne = b.mayDelete(U, k, He);
          if (Ne) throw new b.ErrnoError(Ne);
          if (Ne = Ve ? b.mayDelete(q, M, He) : b.mayCreate(q, M), Ne) throw new b.ErrnoError(Ne);
          if (!U.node_ops.rename) throw new b.ErrnoError(63);
          if (b.isMountpoint(Ee) || Ve && b.isMountpoint(Ve)) throw new b.ErrnoError(10);
          if (q !== U && (Ne = b.nodePermissions(U, "w"), Ne)) throw new b.ErrnoError(Ne);
          b.hashRemoveNode(Ee);
          try {
            U.node_ops.rename(Ee, q, M), Ee.parent = q;
          } catch (at) {
            throw at;
          } finally {
            b.hashAddNode(Ee);
          }
        }
      },
      rmdir(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), h = c.node, p = pt.basename(a), k = b.lookupNode(h, p), M = b.mayDelete(h, p, true);
        if (M) throw new b.ErrnoError(M);
        if (!h.node_ops.rmdir) throw new b.ErrnoError(63);
        if (b.isMountpoint(k)) throw new b.ErrnoError(10);
        h.node_ops.rmdir(h, p), b.destroyNode(k);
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
        var p = pt.basename(a), k = b.lookupNode(h, p), M = b.mayDelete(h, p, false);
        if (M) throw new b.ErrnoError(M);
        if (!h.node_ops.unlink) throw new b.ErrnoError(63);
        if (b.isMountpoint(k)) throw new b.ErrnoError(10);
        h.node_ops.unlink(h, p), b.destroyNode(k);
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
        }), p = h.node, k = b.checkOpExists(p.node_ops.getattr, 63);
        return k(p);
      },
      fstat(a) {
        var c = b.getStreamChecked(a), h = c.node, p = c.stream_ops.getattr, k = p ? c : h;
        return p ?? (p = h.node_ops.getattr), b.checkOpExists(p, 63), p(k);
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
          var k = b.lookupPath(a, {
            follow: !h
          });
          p = k.node;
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
        var k;
        if (typeof a == "string") {
          var M = b.lookupPath(a, {
            follow: !p
          });
          k = M.node;
        } else k = a;
        b.doChown(null, k, p);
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
        }), k = p.node, M = b.checkOpExists(k.node_ops.setattr, 63);
        M(k, {
          atime: c,
          mtime: h
        });
      },
      open(a, c, h = 438) {
        if (a === "") throw new b.ErrnoError(44);
        c = Dt(c), c & 64 ? h = h & 4095 | 32768 : h = 0;
        var p, k;
        if (typeof a == "object") p = a;
        else {
          k = a.endsWith("/");
          var M = b.lookupPath(a, {
            follow: !(c & 131072),
            noent_okay: true
          });
          p = M.node, a = M.path;
        }
        var R = false;
        if (c & 64) if (p) {
          if (c & 128) throw new b.ErrnoError(20);
        } else {
          if (k) throw new b.ErrnoError(31);
          p = b.mknod(a, h | 511, 0), R = true;
        }
        if (!p) throw new b.ErrnoError(44);
        if (b.isChrdev(p.mode) && (c &= -513), c & 65536 && !b.isDir(p.mode)) throw new b.ErrnoError(54);
        if (!R) {
          var U = b.mayOpen(p, c);
          if (U) throw new b.ErrnoError(U);
        }
        c & 512 && !R && b.truncate(p, 0), c &= -131713;
        var q = b.createStream({
          node: p,
          path: b.getPath(p),
          flags: c,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return q.stream_ops.open && q.stream_ops.open(q), R && b.chmod(p, h & 511), q;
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
      read(a, c, h, p, k) {
        if (C(h >= 0), p < 0 || k < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.read) throw new b.ErrnoError(28);
        var M = typeof k < "u";
        if (!M) k = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var R = a.stream_ops.read(a, c, h, p, k);
        return M || (a.position += R), R;
      },
      write(a, c, h, p, k, M) {
        if (C(h >= 0), C(c.subarray, "FS.write expects a TypedArray"), p < 0 || k < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if (!(a.flags & 2097155)) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.write) throw new b.ErrnoError(28);
        a.seekable && a.flags & 1024 && b.llseek(a, 0, 2);
        var R = typeof k < "u";
        if (!R) k = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var U = a.stream_ops.write(a, c, h, p, k, M);
        return R || (a.position += U), U;
      },
      mmap(a, c, h, p, k) {
        if (p & 2 && !(k & 2) && (a.flags & 2097155) !== 2) throw new b.ErrnoError(2);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(2);
        if (!a.stream_ops.mmap) throw new b.ErrnoError(43);
        if (!c) throw new b.ErrnoError(28);
        return a.stream_ops.mmap(a, c, h, p, k);
      },
      msync(a, c, h, p, k) {
        return C(h >= 0), a.stream_ops.msync ? a.stream_ops.msync(a, c, h, p, k) : 0;
      },
      ioctl(a, c, h) {
        if (!a.stream_ops.ioctl) throw new b.ErrnoError(59);
        return a.stream_ops.ioctl(a, c, h);
      },
      readFile(a, c = {}) {
        c.flags = c.flags || 0, c.encoding = c.encoding || "binary", c.encoding !== "utf8" && c.encoding !== "binary" && ye(`Invalid encoding type "${c.encoding}"`);
        var h = b.open(a, c.flags), p = b.stat(a), k = p.size, M = new Uint8Array(k);
        return b.read(h, M, 0, k, 0), c.encoding === "utf8" && (M = Fe(M)), b.close(h), M;
      },
      writeFile(a, c, h = {}) {
        h.flags = h.flags || 577;
        var p = b.open(a, h.flags, h.mode);
        c = fn(c), b.write(p, c, 0, c.byteLength, void 0, h.canOwn), b.close(p);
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
          write: (p, k, M, R, U) => R,
          llseek: () => 0
        }), b.mkdev("/dev/null", b.makedev(1, 3)), gn.register(b.makedev(5, 0), gn.default_tty_ops), gn.register(b.makedev(6, 0), gn.default_tty1_ops), b.mkdev("/dev/tty", b.makedev(5, 0)), b.mkdev("/dev/tty1", b.makedev(6, 0));
        var a = new Uint8Array(1024), c = 0, h = () => (c === 0 && (dn(a), c = a.byteLength), a[--c]);
        b.createDevice("/dev", "random", h), b.createDevice("/dev", "urandom", h), b.mkdir("/dev/shm"), b.mkdir("/dev/shm/tmp");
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
              lookup(h, p) {
                var k = +p, M = b.getStreamChecked(k), R = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => M.path
                  },
                  id: k + 1
                };
                return R.parent = R, R;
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
        var p = b.open("/dev/stdin", 0), k = b.open("/dev/stdout", 1), M = b.open("/dev/stderr", 1);
        C(p.fd === 0, `invalid handle for stdin (${p.fd})`), C(k.fd === 1, `invalid handle for stdout (${k.fd})`), C(M.fd === 2, `invalid handle for stderr (${M.fd})`);
      },
      staticInit() {
        b.nameTable = new Array(4096), b.mount($e, {}, "/"), b.createDefaultDirectories(), b.createDefaultDevices(), b.createSpecialDirectories(), b.filesystems = {
          MEMFS: $e
        };
      },
      init(a, c, h) {
        C(!b.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), b.initialized = true, a ?? (a = t.stdin), c ?? (c = t.stdout), h ?? (h = t.stderr), b.createStandardStreams(a, c, h);
      },
      quit() {
        b.initialized = false, Ta(0);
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
          p.parentExists = true, p.parentPath = h.path, p.parentObject = h.node, p.name = pt.basename(a), h = b.lookupPath(a, {
            follow: !c
          }), p.exists = true, p.path = h.path, p.object = h.node, p.name = h.node.name, p.isRoot = h.path === "/";
        } catch (k) {
          p.error = k.errno;
        }
        return p;
      },
      createPath(a, c, h, p) {
        a = typeof a == "string" ? a : b.getPath(a);
        for (var k = c.split("/").reverse(); k.length; ) {
          var M = k.pop();
          if (M) {
            var R = pt.join2(a, M);
            try {
              b.mkdir(R);
            } catch (U) {
              if (U.errno != 20) throw U;
            }
            a = R;
          }
        }
        return R;
      },
      createFile(a, c, h, p, k) {
        var M = pt.join2(typeof a == "string" ? a : b.getPath(a), c), R = Tt(p, k);
        return b.create(M, R);
      },
      createDataFile(a, c, h, p, k, M) {
        var R = c;
        a && (a = typeof a == "string" ? a : b.getPath(a), R = c ? pt.join2(a, c) : a);
        var U = Tt(p, k), q = b.create(R, U);
        if (h) {
          h = fn(h), b.chmod(q, U | 146);
          var Ee = b.open(q, 577);
          b.write(Ee, h, 0, h.length, 0, M), b.close(Ee), b.chmod(q, U);
        }
      },
      createDevice(a, c, h, p) {
        var _a3;
        var k = pt.join2(typeof a == "string" ? a : b.getPath(a), c), M = Tt(!!h, !!p);
        (_a3 = b.createDevice).major ?? (_a3.major = 64);
        var R = b.makedev(b.createDevice.major++, 0);
        return b.registerDevice(R, {
          open(U) {
            U.seekable = false;
          },
          close(U) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(U, q, Ee, Oe, Ve) {
            for (var He = 0, Ne = 0; Ne < Oe; Ne++) {
              var at;
              try {
                at = h();
              } catch {
                throw new b.ErrnoError(29);
              }
              if (at === void 0 && He === 0) throw new b.ErrnoError(6);
              if (at == null) break;
              He++, q[Ee + Ne] = at;
            }
            return He && (U.node.atime = Date.now()), He;
          },
          write(U, q, Ee, Oe, Ve) {
            for (var He = 0; He < Oe; He++) try {
              p(q[Ee + He]);
            } catch {
              throw new b.ErrnoError(29);
            }
            return Oe && (U.node.mtime = U.node.ctime = Date.now()), He;
          }
        }), b.mkdev(k, M, R);
      },
      forceLoadFile(a) {
        if (a.isDevice || a.isFolder || a.link || a.contents) return true;
        if (globalThis.XMLHttpRequest) ye("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          a.contents = T(a.url);
        } catch {
          throw new b.ErrnoError(29);
        }
      },
      createLazyFile(a, c, h, p, k) {
        class M {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(He) {
            if (!(He > this.length - 1 || He < 0)) {
              var Ne = He % this.chunkSize, at = He / this.chunkSize | 0;
              return this.getter(at)[Ne];
            }
          }
          setDataGetter(He) {
            this.getter = He;
          }
          cacheLength() {
            var He = new XMLHttpRequest();
            He.open("HEAD", h, false), He.send(null), He.status >= 200 && He.status < 300 || He.status === 304 || ye("Couldn't load " + h + ". Status: " + He.status);
            var Ne = Number(He.getResponseHeader("Content-length")), at, At = (at = He.getResponseHeader("Accept-Ranges")) && at === "bytes", Gt = (at = He.getResponseHeader("Content-Encoding")) && at === "gzip", jt = 1024 * 1024;
            At || (jt = Ne);
            var en = (In, Xn) => {
              In > Xn && ye("invalid range (" + In + ", " + Xn + ") or no bytes requested!"), Xn > Ne - 1 && ye("only " + Ne + " bytes available! programmer error!");
              var wn = new XMLHttpRequest();
              return wn.open("GET", h, false), Ne !== jt && wn.setRequestHeader("Range", "bytes=" + In + "-" + Xn), wn.responseType = "arraybuffer", wn.overrideMimeType && wn.overrideMimeType("text/plain; charset=x-user-defined"), wn.send(null), wn.status >= 200 && wn.status < 300 || wn.status === 304 || ye("Couldn't load " + h + ". Status: " + wn.status), wn.response !== void 0 ? new Uint8Array(wn.response || []) : xn(wn.responseText || "");
            }, mn = this;
            mn.setDataGetter((In) => {
              var Xn = In * jt, wn = (In + 1) * jt - 1;
              return wn = Math.min(wn, Ne - 1), typeof mn.chunks[In] > "u" && (mn.chunks[In] = en(Xn, wn)), typeof mn.chunks[In] > "u" && ye("doXHR failed!"), mn.chunks[In];
            }), (Gt || !Ne) && (jt = Ne = 1, Ne = this.getter(0).length, jt = Ne, A("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Ne, this._chunkSize = jt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          s || ye("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var R = new M(), U = {
            isDevice: false,
            contents: R
          };
        } else var U = {
          isDevice: false,
          url: h
        };
        var q = b.createFile(a, c, U, p, k);
        U.contents ? q.contents = U.contents : U.url && (q.contents = null, q.url = U.url), Object.defineProperties(q, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var Ee = {};
        for (const [Ve, He] of Object.entries(q.stream_ops)) Ee[Ve] = (...Ne) => (b.forceLoadFile(q), He(...Ne));
        function Oe(Ve, He, Ne, at, At) {
          var Gt = Ve.node.contents;
          if (At >= Gt.length) return 0;
          var jt = Math.min(Gt.length - At, at);
          if (C(jt >= 0), Gt.slice) for (var en = 0; en < jt; en++) He[Ne + en] = Gt[At + en];
          else for (var en = 0; en < jt; en++) He[Ne + en] = Gt.get(At + en);
          return jt;
        }
        return Ee.read = (Ve, He, Ne, at, At) => (b.forceLoadFile(q), Oe(Ve, He, Ne, at, At)), Ee.mmap = (Ve, He, Ne, at, At) => {
          b.forceLoadFile(q);
          var Gt = Pt();
          if (!Gt) throw new b.ErrnoError(48);
          return Oe(Ve, Be, Gt, He, Ne), {
            ptr: Gt,
            allocated: true
          };
        }, q.stream_ops = Ee, q;
      }
    }, yt = {
      calculateAt(a, c, h) {
        if (pt.isAbs(c)) return c;
        var p;
        if (a === -100) p = b.cwd();
        else {
          var k = yt.getStreamFromFD(a);
          p = k.path;
        }
        if (c.length == 0) {
          if (!h) throw new b.ErrnoError(44);
          return p;
        }
        return p + "/" + c;
      },
      writeStat(a, c) {
        oe[a >> 2] = c.dev, oe[a + 4 >> 2] = c.mode, oe[a + 8 >> 2] = c.nlink, oe[a + 12 >> 2] = c.uid, oe[a + 16 >> 2] = c.gid, oe[a + 20 >> 2] = c.rdev, Ie[a + 24 >> 3] = BigInt(c.size), te[a + 32 >> 2] = 4096, te[a + 36 >> 2] = c.blocks;
        var h = c.atime.getTime(), p = c.mtime.getTime(), k = c.ctime.getTime();
        return Ie[a + 40 >> 3] = BigInt(Math.floor(h / 1e3)), oe[a + 48 >> 2] = h % 1e3 * 1e3 * 1e3, Ie[a + 56 >> 3] = BigInt(Math.floor(p / 1e3)), oe[a + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ie[a + 72 >> 3] = BigInt(Math.floor(k / 1e3)), oe[a + 80 >> 2] = k % 1e3 * 1e3 * 1e3, Ie[a + 88 >> 3] = BigInt(c.ino), 0;
      },
      writeStatFs(a, c) {
        oe[a + 4 >> 2] = c.bsize, oe[a + 60 >> 2] = c.bsize, Ie[a + 8 >> 3] = BigInt(c.blocks), Ie[a + 16 >> 3] = BigInt(c.bfree), Ie[a + 24 >> 3] = BigInt(c.bavail), Ie[a + 32 >> 3] = BigInt(c.files), Ie[a + 40 >> 3] = BigInt(c.ffree), oe[a + 48 >> 2] = c.fsid, oe[a + 64 >> 2] = c.flags, oe[a + 56 >> 2] = c.namelen;
      },
      doMsync(a, c, h, p, k) {
        if (!b.isFile(c.node.mode)) throw new b.ErrnoError(43);
        if (p & 2) return 0;
        var M = We.slice(a, a + h);
        b.msync(c, M, k, h, p);
      },
      getStreamFromFD(a) {
        var c = b.getStreamChecked(a);
        return c;
      },
      varargs: void 0,
      getStr(a) {
        var c = ft(a);
        return c;
      }
    };
    function Ke(a, c, h) {
      yt.varargs = h;
      try {
        var p = yt.getStreamFromFD(a);
        switch (c) {
          case 0: {
            var k = $t();
            if (k < 0) return -28;
            for (; b.streams[k]; ) k++;
            var M;
            return M = b.dupStream(p, k), M.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var k = $t();
            return p.flags |= k, 0;
          }
          case 12: {
            var k = Kt(), R = 0;
            return me[k + R >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (U) {
        if (typeof b > "u" || U.name !== "ErrnoError") throw U;
        return -U.errno;
      }
    }
    function st(a, c, h) {
      yt.varargs = h;
      try {
        var p = yt.getStreamFromFD(a);
        switch (c) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var k = p.tty.ops.ioctl_tcgets(p), M = Kt();
              te[M >> 2] = k.c_iflag || 0, te[M + 4 >> 2] = k.c_oflag || 0, te[M + 8 >> 2] = k.c_cflag || 0, te[M + 12 >> 2] = k.c_lflag || 0;
              for (var R = 0; R < 32; R++) Be[M + R + 17] = k.c_cc[R] || 0;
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
              for (var M = Kt(), U = te[M >> 2], q = te[M + 4 >> 2], Ee = te[M + 8 >> 2], Oe = te[M + 12 >> 2], Ve = [], R = 0; R < 32; R++) Ve.push(Be[M + R + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, c, {
                c_iflag: U,
                c_oflag: q,
                c_cflag: Ee,
                c_lflag: Oe,
                c_cc: Ve
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var M = Kt();
            return te[M >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var M = Kt();
            return b.ioctl(p, c, M);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var He = p.tty.ops.ioctl_tiocgwinsz(p.tty), M = Kt();
              me[M >> 1] = He[0], me[M + 2 >> 1] = He[1];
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
      } catch (Ne) {
        if (typeof b > "u" || Ne.name !== "ErrnoError") throw Ne;
        return -Ne.errno;
      }
    }
    function bt(a, c, h, p) {
      yt.varargs = p;
      try {
        c = yt.getStr(c), c = yt.calculateAt(a, c);
        var k = p ? $t() : 0;
        return b.open(c, h, k).fd;
      } catch (M) {
        if (typeof b > "u" || M.name !== "ErrnoError") throw M;
        return -M.errno;
      }
    }
    var mt = () => ye("native code called abort()"), Ct = (a) => {
      for (var c = ""; ; ) {
        var h = We[a++];
        if (!h) return c;
        c += String.fromCharCode(h);
      }
    }, yn = {}, pn = {}, Un = {}, vt = class extends Error {
      constructor(c) {
        super(c), this.name = "BindingError";
      }
    }, je = (a) => {
      throw new vt(a);
    };
    function It(a, c, h = {}) {
      var p = c.name;
      if (a || je(`type "${p}" must have a positive integer typeid pointer`), pn.hasOwnProperty(a)) {
        if (h.ignoreDuplicateRegistrations) return;
        je(`Cannot register type '${p}' twice`);
      }
      if (pn[a] = c, delete Un[a], yn.hasOwnProperty(a)) {
        var k = yn[a];
        delete yn[a], k.forEach((M) => M());
      }
    }
    function Ft(a, c, h = {}) {
      return It(a, c, h);
    }
    var Tn = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? (p) => Be[p] : (p) => We[p];
        case 2:
          return h ? (p) => me[p >> 1] : (p) => ke[p >> 1];
        case 4:
          return h ? (p) => te[p >> 2] : (p) => oe[p >> 2];
        case 8:
          return h ? (p) => Ie[p >> 3] : (p) => Ye[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    }, Yt = (a) => {
      if (a === null) return "null";
      var c = typeof a;
      return c === "object" || c === "array" || c === "function" ? a.toString() : "" + a;
    }, Bt = (a, c, h, p) => {
      if (c < h || c > p) throw new TypeError(`Passing a number "${Yt(c)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${h}, ${p}]!`);
    }, nn = (a, c, h, p, k) => {
      c = Ct(c);
      const M = p === 0n;
      let R = (U) => U;
      if (M) {
        const U = h * 8;
        R = (q) => BigInt.asUintN(U, q), k = R(k);
      }
      Ft(a, {
        name: c,
        fromWireType: R,
        toWireType: (U, q) => {
          if (typeof q == "number") q = BigInt(q);
          else if (typeof q != "bigint") throw new TypeError(`Cannot convert "${Yt(q)}" to ${c}`);
          return Bt(c, q, p, k), q;
        },
        readValueFromPointer: Tn(c, h, !M),
        destructorFunction: null
      });
    }, er = (a, c, h, p) => {
      c = Ct(c), Ft(a, {
        name: c,
        fromWireType: function(k) {
          return !!k;
        },
        toWireType: function(k, M) {
          return M ? h : p;
        },
        readValueFromPointer: function(k) {
          return this.fromWireType(We[k]);
        },
        destructorFunction: null
      });
    }, O = (a) => ({
      count: a.count,
      deleteScheduled: a.deleteScheduled,
      preservePointerOnDelete: a.preservePointerOnDelete,
      ptr: a.ptr,
      ptrType: a.ptrType,
      smartPtr: a.smartPtr,
      smartPtrType: a.smartPtrType
    }), X = (a) => {
      function c(h) {
        return h.$$.ptrType.registeredClass.name;
      }
      je(c(a) + " instance already deleted");
    }, we = false, Ce = (a) => {
    }, ht = (a) => {
      a.smartPtr ? a.smartPtrType.rawDestructor(a.smartPtr) : a.ptrType.registeredClass.rawDestructor(a.ptr);
    }, ot = (a) => {
      a.count.value -= 1;
      var c = a.count.value === 0;
      c && ht(a);
    }, Jt = (a, c, h) => {
      if (c === h) return a;
      if (h.baseClass === void 0) return null;
      var p = Jt(a, c, h.baseClass);
      return p === null ? null : h.downcast(p);
    }, Nt = {}, Qt = {}, Zt = (a, c) => {
      for (c === void 0 && je("ptr should not be undefined"); a.baseClass; ) c = a.upcast(c), a = a.baseClass;
      return c;
    }, Wn = (a, c) => (c = Zt(a, c), Qt[c]), bn = class extends Error {
      constructor(c) {
        super(c), this.name = "InternalError";
      }
    }, Nn = (a) => {
      throw new bn(a);
    }, or = (a, c) => {
      (!c.ptrType || !c.ptr) && Nn("makeClassHandle requires ptr and ptrType");
      var h = !!c.smartPtrType, p = !!c.smartPtr;
      return h !== p && Nn("Both smartPtrType and smartPtr must be specified"), c.count = {
        value: 1
      }, mr(Object.create(a, {
        $$: {
          value: c,
          writable: true
        }
      }));
    };
    function Hi(a) {
      var c = this.getPointee(a);
      if (!c) return this.destructor(a), null;
      var h = Wn(this.registeredClass, c);
      if (h !== void 0) {
        if (h.$$.count.value === 0) return h.$$.ptr = c, h.$$.smartPtr = a, h.clone();
        var p = h.clone();
        return this.destructor(a), p;
      }
      function k() {
        return this.isSmartPointer ? or(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: c,
          smartPtrType: this,
          smartPtr: a
        }) : or(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: a
        });
      }
      var M = this.registeredClass.getActualType(c), R = Nt[M];
      if (!R) return k.call(this);
      var U;
      this.isConst ? U = R.constPointerType : U = R.pointerType;
      var q = Jt(c, this.registeredClass, U.registeredClass);
      return q === null ? k.call(this) : this.isSmartPointer ? or(U.registeredClass.instancePrototype, {
        ptrType: U,
        ptr: q,
        smartPtrType: this,
        smartPtr: a
      }) : or(U.registeredClass.instancePrototype, {
        ptrType: U,
        ptr: q
      });
    }
    var mr = (a) => globalThis.FinalizationRegistry ? (we = new FinalizationRegistry((c) => {
      console.warn(c.leakWarning), ot(c.$$);
    }), mr = (c) => {
      var h = c.$$, p = !!h.smartPtr;
      if (p) {
        var k = {
          $$: h
        }, M = h.ptrType.registeredClass, R = new Error(`Embind found a leaked C++ instance ${M.name} <${Je(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(R, Hi), k.leakWarning = R.stack.replace(/^Error: /, ""), we.register(c, k, c);
      }
      return c;
    }, Ce = (c) => we.unregister(c), mr(a)) : (mr = (c) => c, a), ga = () => {
      let a = ys.prototype;
      Object.assign(a, {
        isAliasOf(h) {
          if (!(this instanceof ys) || !(h instanceof ys)) return false;
          var p = this.$$.ptrType.registeredClass, k = this.$$.ptr;
          h.$$ = h.$$;
          for (var M = h.$$.ptrType.registeredClass, R = h.$$.ptr; p.baseClass; ) k = p.upcast(k), p = p.baseClass;
          for (; M.baseClass; ) R = M.upcast(R), M = M.baseClass;
          return p === M && k === R;
        },
        clone() {
          if (this.$$.ptr || X(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var h = mr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: O(this.$$)
            }
          }));
          return h.$$.count.value += 1, h.$$.deleteScheduled = false, h;
        },
        delete() {
          this.$$.ptr || X(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && je("Object already scheduled for deletion"), Ce(this), ot(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || X(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && je("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const c = Symbol.dispose;
      c && (a[c] = a.delete);
    };
    function ys() {
    }
    var Vi = (a, c) => Object.defineProperty(c, "name", {
      value: a
    }), su = (a, c, h) => {
      if (a[c].overloadTable === void 0) {
        var p = a[c];
        a[c] = function(...k) {
          return a[c].overloadTable.hasOwnProperty(k.length) || je(`Function '${h}' called with an invalid number of arguments (${k.length}) - expects one of (${a[c].overloadTable})!`), a[c].overloadTable[k.length].apply(this, k);
        }, a[c].overloadTable = [], a[c].overloadTable[p.argCount] = p;
      }
    }, Js = (a, c, h) => {
      t.hasOwnProperty(a) ? ((h === void 0 || t[a].overloadTable !== void 0 && t[a].overloadTable[h] !== void 0) && je(`Cannot register public name '${a}' twice`), su(t, a, a), t[a].overloadTable.hasOwnProperty(h) && je(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`), t[a].overloadTable[h] = c) : (t[a] = c, t[a].argCount = h);
    }, hp = 48, fp = 57, pp = (a) => {
      C(typeof a == "string"), a = a.replace(/[^a-zA-Z0-9_]/g, "$");
      var c = a.charCodeAt(0);
      return c >= hp && c <= fp ? `_${a}` : a;
    };
    function mp(a, c, h, p, k, M, R, U) {
      this.name = a, this.constructor = c, this.instancePrototype = h, this.rawDestructor = p, this.baseClass = k, this.getActualType = M, this.upcast = R, this.downcast = U, this.pureVirtualFunctions = [];
    }
    var qi = (a, c, h) => {
      for (; c !== h; ) c.upcast || je(`Expected null or instance of ${h.name}, got an instance of ${c.name}`), a = c.upcast(a), c = c.baseClass;
      return a;
    };
    function vp(a, c) {
      if (c === null) return this.isReference && je(`null is not a valid ${this.name}`), 0;
      c.$$ || je(`Cannot pass "${Yt(c)}" as a ${this.name}`), c.$$.ptr || je(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, p = qi(c.$$.ptr, h, this.registeredClass);
      return p;
    }
    function gp(a, c) {
      var h;
      if (c === null) return this.isReference && je(`null is not a valid ${this.name}`), this.isSmartPointer ? (h = this.rawConstructor(), a !== null && a.push(this.rawDestructor, h), h) : 0;
      (!c || !c.$$) && je(`Cannot pass "${Yt(c)}" as a ${this.name}`), c.$$.ptr || je(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && c.$$.ptrType.isConst && je(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
      var p = c.$$.ptrType.registeredClass;
      if (h = qi(c.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (c.$$.smartPtr === void 0 && je("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          c.$$.smartPtrType === this ? h = c.$$.smartPtr : je(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          h = c.$$.smartPtr;
          break;
        case 2:
          if (c.$$.smartPtrType === this) h = c.$$.smartPtr;
          else {
            var k = c.clone();
            h = this.rawShare(h, ar.toHandle(() => k.delete())), a !== null && a.push(this.rawDestructor, h);
          }
          break;
        default:
          je("Unsupported sharing policy");
      }
      return h;
    }
    function yp(a, c) {
      if (c === null) return this.isReference && je(`null is not a valid ${this.name}`), 0;
      c.$$ || je(`Cannot pass "${Yt(c)}" as a ${this.name}`), c.$$.ptr || je(`Cannot pass deleted object as a pointer of type ${this.name}`), c.$$.ptrType.isConst && je(`Cannot convert argument of type ${c.$$.ptrType.name} to parameter type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, p = qi(c.$$.ptr, h, this.registeredClass);
      return p;
    }
    function Yi(a) {
      return this.fromWireType(oe[a >> 2]);
    }
    var bp = () => {
      Object.assign(Gi.prototype, {
        getPointee(a) {
          return this.rawGetPointee && (a = this.rawGetPointee(a)), a;
        },
        destructor(a) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, a);
        },
        readValueFromPointer: Yi,
        fromWireType: Hi
      });
    };
    function Gi(a, c, h, p, k, M, R, U, q, Ee, Oe) {
      this.name = a, this.registeredClass = c, this.isReference = h, this.isConst = p, this.isSmartPointer = k, this.pointeeType = M, this.sharingPolicy = R, this.rawGetPointee = U, this.rawConstructor = q, this.rawShare = Ee, this.rawDestructor = Oe, !k && c.baseClass === void 0 ? p ? (this.toWireType = vp, this.destructorFunction = null) : (this.toWireType = yp, this.destructorFunction = null) : this.toWireType = gp;
    }
    var iu = (a, c, h) => {
      t.hasOwnProperty(a) || Nn("Replacing nonexistent public symbol"), t[a].overloadTable !== void 0 && h !== void 0 ? t[a].overloadTable[h] = c : (t[a] = c, t[a].argCount = h);
    }, ou = [], wp = (a) => {
      var c = ou[a];
      return c || (ou[a] = c = Aa.get(a)), C(Aa.get(a) == c, "JavaScript-side Wasm function table mirror is out of date!"), c;
    }, Cr = (a, c, h = false) => {
      C(!h, "Async bindings are only supported with JSPI."), a = Ct(a);
      function p() {
        var M = wp(c);
        return M;
      }
      var k = p();
      return typeof k != "function" && je(`unknown function pointer with signature ${a}: ${c}`), k;
    };
    class kp extends Error {
    }
    var au = (a) => {
      var c = gu(a), h = Ct(c);
      return Ur(c), h;
    }, bs = (a, c) => {
      var h = [], p = {};
      function k(M) {
        if (!p[M] && !pn[M]) {
          if (Un[M]) {
            Un[M].forEach(k);
            return;
          }
          h.push(M), p[M] = true;
        }
      }
      throw c.forEach(k), new kp(`${a}: ` + h.map(au).join([
        ", "
      ]));
    }, Lr = (a, c, h) => {
      a.forEach((U) => Un[U] = c);
      function p(U) {
        var q = h(U);
        q.length !== a.length && Nn("Mismatched type converter count");
        for (var Ee = 0; Ee < a.length; ++Ee) Ft(a[Ee], q[Ee]);
      }
      var k = new Array(c.length), M = [], R = 0;
      for (let [U, q] of c.entries()) pn.hasOwnProperty(q) ? k[U] = pn[q] : (M.push(q), yn.hasOwnProperty(q) || (yn[q] = []), yn[q].push(() => {
        k[U] = pn[q], ++R, R === M.length && p(k);
      }));
      M.length === 0 && p(k);
    }, _p = (a, c, h, p, k, M, R, U, q, Ee, Oe, Ve, He) => {
      Oe = Ct(Oe), M = Cr(k, M), U && (U = Cr(R, U)), Ee && (Ee = Cr(q, Ee)), He = Cr(Ve, He);
      var Ne = pp(Oe);
      Js(Ne, function() {
        bs(`Cannot construct ${Oe} due to unbound types`, [
          p
        ]);
      }), Lr([
        a,
        c,
        h
      ], p ? [
        p
      ] : [], (at) => {
        var _a3;
        at = at[0];
        var At, Gt;
        p ? (At = at.registeredClass, Gt = At.instancePrototype) : Gt = ys.prototype;
        var jt = Vi(Oe, function(...ks) {
          if (Object.getPrototypeOf(this) !== en) throw new vt(`Use 'new' to construct ${Oe}`);
          if (mn.constructor_body === void 0) throw new vt(`${Oe} has no accessible constructor`);
          var Qs = mn.constructor_body[ks.length];
          if (Qs === void 0) throw new vt(`Tried to invoke ctor of ${Oe} with invalid number of parameters (${ks.length}) - expected (${Object.keys(mn.constructor_body).toString()}) parameters instead!`);
          return Qs.apply(this, ks);
        }), en = Object.create(Gt, {
          constructor: {
            value: jt
          }
        });
        jt.prototype = en;
        var mn = new mp(Oe, jt, en, He, At, M, U, Ee);
        mn.baseClass && ((_a3 = mn.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), mn.baseClass.__derivedClasses.push(mn));
        var In = new Gi(Oe, mn, true, false, false), Xn = new Gi(Oe + "*", mn, false, false, false), wn = new Gi(Oe + " const*", mn, false, true, false);
        return Nt[a] = {
          pointerType: Xn,
          constPointerType: wn
        }, iu(Ne, jt), [
          In,
          Xn,
          wn
        ];
      });
    }, ya = (a, c) => {
      for (var h = [], p = 0; p < a; p++) h.push(oe[c + p * 4 >> 2]);
      return h;
    }, ba = (a) => {
      for (; a.length; ) {
        var c = a.pop(), h = a.pop();
        h(c);
      }
    };
    function lu(a) {
      for (var c = 1; c < a.length; ++c) if (a[c] !== null && a[c].destructorFunction === void 0) return true;
      return false;
    }
    function Sp(a, c, h, p, k) {
      if (a < c || a > h) {
        var M = c == h ? c : `${c} to ${h}`;
        k(`function ${p} called with ${a} arguments, expected ${M}`);
      }
    }
    function xp(a, c, h, p) {
      var k = lu(a), M = a.length - 2, R = [], U = [
        "fn"
      ];
      c && U.push("thisWired");
      for (var q = 0; q < M; ++q) R.push(`arg${q}`), U.push(`arg${q}Wired`);
      R = R.join(","), U = U.join(",");
      var Ee = `return function (${R}) {
`;
      Ee += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, k && (Ee += `var destructors = [];
`);
      var Oe = k ? "destructors" : "null", Ve = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      c && (Ee += `var thisWired = toClassParamWire(${Oe}, this);
`);
      for (var q = 0; q < M; ++q) {
        var He = `toArg${q}Wire`;
        Ee += `var arg${q}Wired = ${He}(${Oe}, arg${q});
`, Ve.push(He);
      }
      if (Ee += (h || p ? "var rv = " : "") + `invoker(${U});
`, k) Ee += `runDestructors(destructors);
`;
      else for (var q = c ? 1 : 2; q < a.length; ++q) {
        var Ne = q === 1 ? "thisWired" : "arg" + (q - 2) + "Wired";
        a[q].destructorFunction !== null && (Ee += `${Ne}_dtor(${Ne});
`, Ve.push(`${Ne}_dtor`));
      }
      return h && (Ee += `var ret = fromRetWire(rv);
return ret;
`), Ee += `}
`, Ve.push("checkArgCount", "minArgs", "maxArgs"), Ee = `if (arguments.length !== ${Ve.length}){ throw new Error(humanName + "Expected ${Ve.length} closure arguments " + arguments.length + " given."); }
${Ee}`, new Function(Ve, Ee);
    }
    function Tp(a) {
      for (var c = a.length - 2, h = a.length - 1; h >= 2 && a[h].optional; --h) c--;
      return c;
    }
    function wa(a, c, h, p, k, M) {
      var R = c.length;
      R < 2 && je("argTypes array size mismatch! Must at least get return value and 'this' types!"), C(!M, "Async bindings are only supported with JSPI.");
      for (var U = c[1] !== null && h !== null, q = lu(c), Ee = !c[0].isVoid, Oe = R - 2, Ve = Tp(c), He = c[0], Ne = c[1], at = [
        a,
        je,
        p,
        k,
        ba,
        He.fromWireType.bind(He),
        Ne == null ? void 0 : Ne.toWireType.bind(Ne)
      ], At = 2; At < R; ++At) {
        var Gt = c[At];
        at.push(Gt.toWireType.bind(Gt));
      }
      if (!q) for (var At = U ? 1 : 2; At < c.length; ++At) c[At].destructorFunction !== null && at.push(c[At].destructorFunction);
      at.push(Sp, Ve, Oe);
      var en = xp(c, U, Ee, M)(...at);
      return Vi(a, en);
    }
    var Ep = (a, c, h, p, k, M) => {
      C(c > 0);
      var R = ya(c, h);
      k = Cr(p, k), Lr([], [
        a
      ], (U) => {
        U = U[0];
        var q = `constructor ${U.name}`;
        if (U.registeredClass.constructor_body === void 0 && (U.registeredClass.constructor_body = []), U.registeredClass.constructor_body[c - 1] !== void 0) throw new vt(`Cannot register multiple constructors with identical number of parameters (${c - 1}) for class '${U.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return U.registeredClass.constructor_body[c - 1] = () => {
          bs(`Cannot construct ${U.name} due to unbound types`, R);
        }, Lr([], R, (Ee) => (Ee.splice(1, 0, null), U.registeredClass.constructor_body[c - 1] = wa(q, Ee, null, k, M), [])), [];
      });
    }, cu = (a) => {
      a = a.trim();
      const c = a.indexOf("(");
      return c === -1 ? a : (C(a.endsWith(")"), "Parentheses for argument names should match."), a.slice(0, c));
    }, Ap = (a, c, h, p, k, M, R, U, q, Ee) => {
      var Oe = ya(h, p);
      c = Ct(c), c = cu(c), M = Cr(k, M, q), Lr([], [
        a
      ], (Ve) => {
        Ve = Ve[0];
        var He = `${Ve.name}.${c}`;
        c.startsWith("@@") && (c = Symbol[c.substring(2)]), U && Ve.registeredClass.pureVirtualFunctions.push(c);
        function Ne() {
          bs(`Cannot call ${He} due to unbound types`, Oe);
        }
        var at = Ve.registeredClass.instancePrototype, At = at[c];
        return At === void 0 || At.overloadTable === void 0 && At.className !== Ve.name && At.argCount === h - 2 ? (Ne.argCount = h - 2, Ne.className = Ve.name, at[c] = Ne) : (su(at, c, He), at[c].overloadTable[h - 2] = Ne), Lr([], Oe, (Gt) => {
          var jt = wa(He, Gt, Ve, M, R, q);
          return at[c].overloadTable === void 0 ? (jt.argCount = h - 2, at[c] = jt) : at[c].overloadTable[h - 2] = jt, [];
        }), [];
      });
    }, uu = (a, c, h) => (a instanceof Object || je(`${h} with invalid "this": ${a}`), a instanceof c.registeredClass.constructor || je(`${h} incompatible with "this" of type ${a.constructor.name}`), a.$$.ptr || je(`cannot call emscripten binding method ${h} on deleted object`), qi(a.$$.ptr, a.$$.ptrType.registeredClass, c.registeredClass)), Mp = (a, c, h, p, k, M, R, U, q, Ee) => {
      c = Ct(c), k = Cr(p, k), Lr([], [
        a
      ], (Oe) => {
        Oe = Oe[0];
        var Ve = `${Oe.name}.${c}`, He = {
          get() {
            bs(`Cannot access ${Ve} due to unbound types`, [
              h,
              R
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return q ? He.set = () => bs(`Cannot access ${Ve} due to unbound types`, [
          h,
          R
        ]) : He.set = (Ne) => je(Ve + " is a read-only property"), Object.defineProperty(Oe.registeredClass.instancePrototype, c, He), Lr([], q ? [
          h,
          R
        ] : [
          h
        ], (Ne) => {
          var at = Ne[0], At = {
            get() {
              var jt = uu(this, Oe, Ve + " getter");
              return at.fromWireType(k(M, jt));
            },
            enumerable: true
          };
          if (q) {
            q = Cr(U, q);
            var Gt = Ne[1];
            At.set = function(jt) {
              var en = uu(this, Oe, Ve + " setter"), mn = [];
              q(Ee, en, Gt.toWireType(mn, jt)), ba(mn);
            };
          }
          return Object.defineProperty(Oe.registeredClass.instancePrototype, c, At), [];
        }), [];
      });
    }, Pp = (a, c, h) => {
      a = Ct(a), Lr([], [
        c
      ], (p) => (p = p[0], t[a] = p.fromWireType(h), []));
    }, du = [], vr = [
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
    ], ka = (a) => {
      a > 9 && --vr[a + 1] === 0 && (C(vr[a] !== void 0, "Decref for unallocated handle."), vr[a], vr[a] = void 0, du.push(a));
    }, ar = {
      toValue: (a) => (a || je(`Cannot use deleted val. handle = ${a}`), C(a === 2 || vr[a] !== void 0 && a % 2 === 0, `invalid handle: ${a}`), vr[a]),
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
            const c = du.pop() || vr.length;
            return vr[c] = a, vr[c + 1] = 1, c;
          }
        }
      }
    }, Cp = {
      name: "emscripten::val",
      fromWireType: (a) => {
        var c = ar.toValue(a);
        return ka(a), c;
      },
      toWireType: (a, c) => ar.toHandle(c),
      readValueFromPointer: Yi,
      destructorFunction: null
    }, Lp = (a) => Ft(a, Cp), _a = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? function(p) {
            return this.fromWireType(Be[p]);
          } : function(p) {
            return this.fromWireType(We[p]);
          };
        case 2:
          return h ? function(p) {
            return this.fromWireType(me[p >> 1]);
          } : function(p) {
            return this.fromWireType(ke[p >> 1]);
          };
        case 4:
          return h ? function(p) {
            return this.fromWireType(te[p >> 2]);
          } : function(p) {
            return this.fromWireType(oe[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    };
    function Rp(a) {
      return a === 0 ? "object" : a === 1 ? "number" : "string";
    }
    var Ip = (a, c, h, p, k) => {
      c = Ct(c);
      const M = Rp(k);
      switch (M) {
        case "object": {
          let Ee = function() {
          };
          Ee.values = {}, Ft(a, {
            name: c,
            constructor: Ee,
            valueType: M,
            fromWireType: function(Oe) {
              return this.constructor.values[Oe];
            },
            toWireType: (Oe, Ve) => Ve.value,
            readValueFromPointer: _a(c, h, p),
            destructorFunction: null
          }), Js(c, Ee);
          break;
        }
        case "number": {
          var R = {};
          Ft(a, {
            name: c,
            keysMap: R,
            valueType: M,
            fromWireType: (Ee) => Ee,
            toWireType: (Ee, Oe) => Oe,
            readValueFromPointer: _a(c, h, p),
            destructorFunction: null
          }), Js(c, R), delete t[c].argCount;
          break;
        }
        case "string": {
          var U = {}, q = {}, R = {};
          Ft(a, {
            name: c,
            valuesMap: U,
            reverseMap: q,
            keysMap: R,
            valueType: M,
            fromWireType: function(Oe) {
              return this.reverseMap[Oe];
            },
            toWireType: function(Oe, Ve) {
              return this.valuesMap[Ve];
            },
            readValueFromPointer: _a(c, h, p),
            destructorFunction: null
          }), Js(c, R), delete t[c].argCount;
          break;
        }
      }
    }, hu = (a, c) => {
      var h = pn[a];
      return h === void 0 && je(`${c} has unknown type ${au(a)}`), h;
    }, Op = (a, c, h) => {
      var p = hu(a, "enum");
      switch (c = Ct(c), p.valueType) {
        case "object": {
          var k = p.constructor, M = Object.create(p.constructor.prototype, {
            value: {
              value: h
            },
            constructor: {
              value: Vi(`${p.name}_${c}`, function() {
              })
            }
          });
          k.values[h] = M, k[c] = M;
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
    }, Fp = (a, c) => {
      switch (c) {
        case 4:
          return function(h) {
            return this.fromWireType(Ze[h >> 2]);
          };
        case 8:
          return function(h) {
            return this.fromWireType(ie[h >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${c}): ${a}`);
      }
    }, Np = (a, c, h) => {
      c = Ct(c), Ft(a, {
        name: c,
        fromWireType: (p) => p,
        toWireType: (p, k) => {
          if (typeof k != "number" && typeof k != "boolean") throw new TypeError(`Cannot convert ${Yt(k)} to ${c}`);
          return k;
        },
        readValueFromPointer: Fp(c, h),
        destructorFunction: null
      });
    }, Dp = (a, c, h, p, k, M, R, U) => {
      var q = ya(c, h);
      a = Ct(a), a = cu(a), k = Cr(p, k, R), Js(a, function() {
        bs(`Cannot call ${a} due to unbound types`, q);
      }, c - 1), Lr([], q, (Ee) => {
        var Oe = [
          Ee[0],
          null
        ].concat(Ee.slice(1));
        return iu(a, wa(a, Oe, null, k, M, R), c - 1), [];
      });
    }, Bp = (a, c, h, p, k) => {
      c = Ct(c);
      const M = p === 0;
      let R = (q) => q;
      if (M) {
        var U = 32 - 8 * h;
        R = (q) => q << U >>> U, k = R(k);
      }
      Ft(a, {
        name: c,
        fromWireType: R,
        toWireType: (q, Ee) => {
          if (typeof Ee != "number" && typeof Ee != "boolean") throw new TypeError(`Cannot convert "${Yt(Ee)}" to ${c}`);
          return Bt(c, Ee, p, k), Ee;
        },
        readValueFromPointer: Tn(c, h, p !== 0),
        destructorFunction: null
      });
    }, $p = (a, c, h) => {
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
      ], k = p[c];
      function M(R) {
        var U = oe[R >> 2], q = oe[R + 4 >> 2];
        return new k(Be.buffer, q, U);
      }
      h = Ct(h), Ft(a, {
        name: h,
        fromWireType: M,
        readValueFromPointer: M
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Up = (a, c, h) => (C(typeof h == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Mn(a, We, c, h)), Wp = (a, c) => {
      c = Ct(c), Ft(a, {
        name: c,
        fromWireType(h) {
          var p = oe[h >> 2], k = h + 4, M;
          return M = ft(k, p, true), Ur(h), M;
        },
        toWireType(h, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var k, M = typeof p == "string";
          M || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || je("Cannot pass non-string to std::string"), M ? k = hn(p) : k = p.length;
          var R = xa(4 + k + 1), U = R + 4;
          return oe[R >> 2] = k, M ? Up(p, U, k + 1) : We.set(p, U), h !== null && h.push(Ur, R), R;
        },
        readValueFromPointer: Yi,
        destructorFunction(h) {
          Ur(h);
        }
      });
    }, fu = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, zp = (a, c, h) => {
      C(a % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = a >> 1, k = De(ke, p, c / 2, h);
      if (k - p > 16 && fu) return fu.decode(ke.subarray(p, k));
      for (var M = "", R = p; R < k; ++R) {
        var U = ke[R];
        M += String.fromCharCode(U);
      }
      return M;
    }, jp = (a, c, h) => {
      if (C(c % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), C(typeof h == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 2) return 0;
      h -= 2;
      for (var p = c, k = h < a.length * 2 ? h / 2 : a.length, M = 0; M < k; ++M) {
        var R = a.charCodeAt(M);
        me[c >> 1] = R, c += 2;
      }
      return me[c >> 1] = 0, c - p;
    }, Hp = (a) => a.length * 2, Vp = (a, c, h) => {
      C(a % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", k = a >> 2, M = 0; !(M >= c / 4); M++) {
        var R = oe[k + M];
        if (!R && !h) break;
        p += String.fromCodePoint(R);
      }
      return p;
    }, qp = (a, c, h) => {
      if (C(c % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), C(typeof h == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 4) return 0;
      for (var p = c, k = p + h - 4, M = 0; M < a.length; ++M) {
        var R = a.codePointAt(M);
        if (R > 65535 && M++, te[c >> 2] = R, c += 4, c + 4 > k) break;
      }
      return te[c >> 2] = 0, c - p;
    }, Yp = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var p = a.codePointAt(h);
        p > 65535 && h++, c += 4;
      }
      return c;
    }, Gp = (a, c, h) => {
      h = Ct(h);
      var p, k, M;
      c === 2 ? (p = zp, k = jp, M = Hp) : (C(c === 4, "only 2-byte and 4-byte strings are currently supported"), p = Vp, k = qp, M = Yp), Ft(a, {
        name: h,
        fromWireType: (R) => {
          var U = oe[R >> 2], q = p(R + 4, U * c, true);
          return Ur(R), q;
        },
        toWireType: (R, U) => {
          typeof U != "string" && je(`Cannot pass non-string to C++ string type ${h}`);
          var q = M(U), Ee = xa(4 + q + c);
          return oe[Ee >> 2] = q / c, k(U, Ee + 4, q + c), R !== null && R.push(Ur, Ee), Ee;
        },
        readValueFromPointer: Yi,
        destructorFunction(R) {
          Ur(R);
        }
      });
    }, Xp = (a, c) => {
      c = Ct(c), Ft(a, {
        isVoid: true,
        name: c,
        fromWireType: () => {
        },
        toWireType: (h, p) => {
        }
      });
    }, Sa = [], Kp = (a) => {
      var c = Sa.length;
      return Sa.push(a), c;
    }, Jp = (a, c) => {
      for (var h = new Array(a), p = 0; p < a; ++p) h[p] = hu(oe[c + p * 4 >> 2], `parameter ${p}`);
      return h;
    }, Qp = (a, c, h) => {
      var p = [], k = a(p, h);
      return p.length && (oe[c >> 2] = ar.toHandle(p)), k;
    }, Zp = {}, pu = (a) => {
      var c = Zp[a];
      return c === void 0 ? Ct(a) : c;
    }, em = (a, c, h) => {
      var p = 8, [k, ...M] = Jp(a, c), R = k.toWireType.bind(k), U = M.map((Ne) => Ne.readValueFromPointer.bind(Ne));
      a--;
      var q = {
        toValue: ar.toValue
      }, Ee = U.map((Ne, at) => {
        var At = `argFromPtr${at}`;
        return q[At] = Ne, `${At}(args${at ? "+" + at * p : ""})`;
      }), Oe;
      switch (h) {
        case 0:
          Oe = "toValue(handle)";
          break;
        case 2:
          Oe = "new (toValue(handle))";
          break;
        case 3:
          Oe = "";
          break;
        case 1:
          q.getStringOrSymbol = pu, Oe = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Oe += `(${Ee})`, k.isVoid || (q.toReturnWire = R, q.emval_returnValue = Qp, Oe = `return emval_returnValue(toReturnWire, destructorsRef, ${Oe})`), Oe = `return function (handle, methodName, destructorsRef, args) {
${Oe}
}`;
      var Ve = new Function(Object.keys(q), Oe)(...Object.values(q)), He = `methodCaller<(${M.map((Ne) => Ne.name)}) => ${k.name}>`;
      return Kp(Vi(He, Ve));
    }, tm = (a) => {
      a > 9 && (vr[a + 1] += 1);
    }, nm = (a, c, h, p, k) => Sa[a](c, h, p, k), rm = () => ar.toHandle([]), sm = (a) => ar.toHandle(pu(a)), im = () => ar.toHandle({}), om = (a) => {
      var c = ar.toValue(a);
      ba(c), ka(a);
    }, am = (a, c, h) => {
      a = ar.toValue(a), c = ar.toValue(c), h = ar.toValue(h), a[c] = h;
    }, lm = () => Date.now(), cm = () => 2147483648, um = (a, c) => (C(c, "alignment argument is required"), Math.ceil(a / c) * c), dm = (a) => {
      var c = Xi.buffer.byteLength, h = (a - c + 65535) / 65536 | 0;
      try {
        return Xi.grow(h), j(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${c} bytes to ${a} bytes, but got error: ${p}`);
      }
    }, hm = (a) => {
      var c = We.length;
      a >>>= 0, C(a > c);
      var h = cm();
      if (a > h) return L(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${h} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var k = c * (1 + 0.2 / p);
        k = Math.min(k, a + 100663296);
        var M = Math.min(h, um(Math.max(a, k), 65536)), R = dm(M);
        if (R) return true;
      }
      return L(`Failed to grow the heap from ${c} bytes to ${M} bytes, not enough memory!`), false;
    }, mu = 0, vu = () => Xe || mu > 0, fm = (a) => {
      var _a3;
      vu() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, a), B = true), f(a, new W(a));
    }, pm = (a, c) => {
      if (Om(), vu() && !c) {
        var h = `program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${mu}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        fe == null ? void 0 : fe(h), L(h);
      }
      fm(a);
    }, mm = pm;
    function vm(a) {
      try {
        var c = yt.getStreamFromFD(a);
        return b.close(c), 0;
      } catch (h) {
        if (typeof b > "u" || h.name !== "ErrnoError") throw h;
        return h.errno;
      }
    }
    var gm = (a, c, h, p) => {
      for (var k = 0, M = 0; M < h; M++) {
        var R = oe[c >> 2], U = oe[c + 4 >> 2];
        c += 8;
        var q = b.read(a, Be, R, U, p);
        if (q < 0) return -1;
        if (k += q, q < U) break;
      }
      return k;
    };
    function ym(a, c, h, p) {
      try {
        var k = yt.getStreamFromFD(a), M = gm(k, c, h);
        return oe[p >> 2] = M, 0;
      } catch (R) {
        if (typeof b > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var bm = 9007199254740992, wm = -9007199254740992, km = (a) => a < wm || a > bm ? NaN : Number(a);
    function _m(a, c, h, p) {
      c = km(c);
      try {
        if (isNaN(c)) return 61;
        var k = yt.getStreamFromFD(a);
        return b.llseek(k, c, h), Ie[p >> 3] = BigInt(k.position), k.getdents && c === 0 && h === 0 && (k.getdents = null), 0;
      } catch (M) {
        if (typeof b > "u" || M.name !== "ErrnoError") throw M;
        return M.errno;
      }
    }
    var Sm = (a, c, h, p) => {
      for (var k = 0, M = 0; M < h; M++) {
        var R = oe[c >> 2], U = oe[c + 4 >> 2];
        c += 8;
        var q = b.write(a, Be, R, U, p);
        if (q < 0) return -1;
        if (k += q, q < U) break;
      }
      return k;
    };
    function xm(a, c, h, p) {
      try {
        var k = yt.getStreamFromFD(a), M = Sm(k, c, h);
        return oe[p >> 2] = M, 0;
      } catch (R) {
        if (typeof b > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var Tm = (...a) => b.createPath(...a), Em = (...a) => b.unlink(...a), Am = (...a) => b.createLazyFile(...a), Mm = (...a) => b.createDevice(...a);
    b.createPreloadedFile = zt, b.preloadFile = dt, b.staticInit(), ga(), bp(), C(vr.length === 5 * 2);
    {
      if (t.noExitRuntime && (Xe = t.noExitRuntime), t.preloadPlugins && (rt = t.preloadPlugins), t.print && (A = t.print), t.printErr && (L = t.printErr), t.wasmBinary && (E = t.wasmBinary), Lm(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, C(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), C(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), C(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), C(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), C(typeof t.read > "u", "Module.read option was removed"), C(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), C(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), C(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), C(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), C(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), C(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), C(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), C(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      Y("preInit");
    }
    t.addRunDependency = et, t.removeRunDependency = qe, t.FS_preloadFile = dt, t.FS_unlink = Em, t.FS_createPath = Tm, t.FS_createDevice = Mm, t.FS = b, t.FS_createDataFile = pr, t.FS_createLazyFile = Am;
    var Pm = [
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
    Pm.forEach(de);
    var Cm = [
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
    Cm.forEach(be);
    function Lm() {
      xe("fetchSettings"), xe("logReadFiles"), xe("loadSplitModule"), xe("onMalloc"), xe("onRealloc"), xe("onFree"), xe("onSbrkGrow");
    }
    var gu = _e3("___getTypeName"), xa = _e3("_malloc"), Ur = _e3("_free"), Ta = _e3("_fflush"), Ea = _e3("_emscripten_stack_get_end"), yu = _e3("_strerror"), bu = _e3("_emscripten_stack_init"), Xi = _e3("wasmMemory"), Aa = _e3("wasmTable");
    function Rm(a) {
      C(typeof a.__getTypeName < "u", "missing Wasm export: __getTypeName"), C(typeof a.malloc < "u", "missing Wasm export: malloc"), C(typeof a.free < "u", "missing Wasm export: free"), C(typeof a.fflush < "u", "missing Wasm export: fflush"), C(typeof a.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), C(typeof a.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), C(typeof a.strerror < "u", "missing Wasm export: strerror"), C(typeof a.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), C(typeof a.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), C(typeof a._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), C(typeof a._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), C(typeof a.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), C(typeof a.memory < "u", "missing Wasm export: memory"), C(typeof a.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), gu = F("__getTypeName", 1), xa = F("malloc", 1), Ur = F("free", 1), Ta = F("fflush", 1), Ea = a.emscripten_stack_get_end, a.emscripten_stack_get_base, yu = F("strerror", 1), bu = a.emscripten_stack_init, a.emscripten_stack_get_free, a._emscripten_stack_restore, a._emscripten_stack_alloc, a.emscripten_stack_get_current, Xi = t.wasmMemory = a.memory, Aa = a.__indirect_function_table;
    }
    var wu = {
      __assert_fail: qt,
      __cxa_throw: an,
      __syscall_fcntl64: Ke,
      __syscall_ioctl: st,
      __syscall_openat: bt,
      _abort_js: mt,
      _embind_register_bigint: nn,
      _embind_register_bool: er,
      _embind_register_class: _p,
      _embind_register_class_constructor: Ep,
      _embind_register_class_function: Ap,
      _embind_register_class_property: Mp,
      _embind_register_constant: Pp,
      _embind_register_emval: Lp,
      _embind_register_enum: Ip,
      _embind_register_enum_value: Op,
      _embind_register_float: Np,
      _embind_register_function: Dp,
      _embind_register_integer: Bp,
      _embind_register_memory_view: $p,
      _embind_register_std_string: Wp,
      _embind_register_std_wstring: Gp,
      _embind_register_void: Xp,
      _emval_create_invoker: em,
      _emval_decref: ka,
      _emval_incref: tm,
      _emval_invoke: nm,
      _emval_new_array: rm,
      _emval_new_cstring: sm,
      _emval_new_object: im,
      _emval_run_destructors: om,
      _emval_set_property: am,
      emscripten_date_now: lm,
      emscripten_resize_heap: hm,
      exit: mm,
      fd_close: vm,
      fd_read: ym,
      fd_seek: _m,
      fd_write: xm
    }, ku;
    function Im() {
      bu(), $();
    }
    function Ma() {
      if (G > 0) {
        Me = Ma;
        return;
      }
      if (Im(), Q(), G > 0) {
        Me = Ma;
        return;
      }
      function a() {
        var _a3;
        C(!ku), ku = true, t.calledRun = true, !B && (Z(), ve == null ? void 0 : ve(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), Y("onRuntimeInitialized"), C(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Se());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), a();
      }, 1)) : a(), V();
    }
    function Om() {
      var _a3;
      var a = A, c = L, h = false;
      A = L = (q) => {
        h = true;
      };
      try {
        Ta(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var k = b.analyzePath("/dev/" + p);
          if (!k) return;
          var M = k.object, R = M.rdev, U = gn.ttys[R];
          ((_a3 = U == null ? void 0 : U.output) == null ? void 0 : _a3.length) && (h = true);
        }
      } catch {
      }
      A = a, L = c, h && it("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ws;
    ws = await ee(), Ma(), D ? e = t : e = new Promise((a, c) => {
      ve = a, fe = c;
    });
    for (const a of Object.keys(t)) a in n || Object.defineProperty(n, a, {
      configurable: true,
      get() {
        ye(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const nr = (n) => n;
  function yl(n) {
    return true;
  }
  let Qi = null;
  function fv() {
    return Qi || (Qi = hv({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => nr(n.startsWith("/") ? n : `/${n}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Qi);
  }
  function eh(n) {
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
  function Au(n, e) {
    const t = eh(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, s = r + e.getMapSize() / 2, o = t.subarray(r, s), l = e.getMopAddress() / 2, u = l + e.getMopSize() / 2, d = t.subarray(l, u);
    return {
      mapData: o,
      mopData: d
    };
  }
  let Rr = null, Kn = null;
  const Oa = "__MICROPOLIS_SINGLETON__";
  function wc() {
    const n = globalThis;
    return n[Oa] || (n[Oa] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Oa];
  }
  async function pv() {
    const n = wc();
    return n.engine ? (Rr = n.engine, Rr) : Rr ? (n.engine = Rr, Rr) : (Rr = await fv(), n.engine = Rr, Rr);
  }
  class mv {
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
      __publicField(this, "speed", Vs(Zo));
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
      if (this.disposed = false, this.micropolisengine = await pv(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new Rr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = Au(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Au(this.micropolisengine, this.micropolis);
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
  async function vv(n, e) {
    const t = wc();
    if (t.simulator && (Kn = t.simulator), Kn ? Kn.registerRenderCallback(e || (() => {
    })) : (Kn = new mv(), await Kn.initialize(n, e), Kn.registerRenderCallback(e || (() => {
    })), Kn.loadDefaultCityOnce(), Kn.micropolis.enableDisasters = true, Kn.setSpeed(Kn.speed), Kn.setPaused(false), t.simulator = Kn), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      Kn.setPaused(false);
    } catch {
    }
    return Kn;
  }
  function gv(n) {
    const e = wc();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const yv = {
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
  }, kc = 1e3;
  let th = "";
  function nh(n) {
    th = n;
  }
  function Us(n) {
    return n < 0 ? "" : n === kc ? `You have started playing ${th || "your city"}.` : yv[n] ?? `City message #${n}`;
  }
  const rh = /* @__PURE__ */ new Set([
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
  ]), bv = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), wr = [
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
  ], sh = "micropolis-tile-set";
  function wv() {
    var _a;
    try {
      const n = Number((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(sh));
      return Number.isInteger(n) && n >= 0 && n < wr.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function _c(n) {
    var _a;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(sh, String(n));
    } catch {
    }
  }
  let ln = re(null);
  function On() {
    var _a;
    const n = (_a = i(ln)) == null ? void 0 : _a.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Lo = re(0), ls = re(0), cs = re(0), Ti = re(""), bl = re(""), wl = re(0), kl = re(0), _l = re(0), Ro = re(0), Io = re(0), Oo = re(1), pi = re(false), Fa = re(Ht(Zo)), Sl = re(0), Na = re(0), Fo = re(0), Dn = re(0), Mu = re(0), Pu = re(Ht({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), No = re(0), bo = re(0), xl = re(0), Tl = re(-1), El = re(0), Al = re(0), Ml = re(false), Pl = re(false), ai = re(false), wo = re(Ht({
    visible: false
  })), Cl = re(0), Ll = re(0), Rl = re(0);
  function rn() {
    var _a, _b2;
    const n = (_a = i(ln)) == null ? void 0 : _a.micropolis;
    n && (P(Lo, n.totalFunds, true), P(ls, n.cityYear, true), P(cs, n.cityMonth, true), P(Ti, n.cityName, true), nh(i(Ti)), P(bl, n.cityFileName, true), P(Ro, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), P(Io, n.simSpeed, true), P(Oo, n.simPasses, true), P(pi, n.simPaused, true), P(Fo, n.cityTax, true), P(Cl, n.cityPop, true), P(Ll, n.cityScore, true), P(Rl, n.cityTime, true));
  }
  let Da = null, Do = re(null), ih = null, oh = null, Il = null;
  const Ol = /* @__PURE__ */ new Set();
  let Fl = false;
  function Ba() {
    Fl = true;
    for (const n of Ol) try {
      n();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const Nl = /* @__PURE__ */ new Set();
  let Dl = re(Ht({
    strength: 0,
    at: 0
  }));
  const Cu = 2e3;
  let rs = Ht([]);
  class kv {
    autoGoto(e, t, r, s, o) {
      var _a;
      (_a = i(Do)) == null ? void 0 : _a(r, s, true);
    }
    didGenerateMap(e, t, r) {
      rn(), tn(Dn), Ba();
    }
    didLoadCity(e, t, r) {
      rn(), tn(Dn), Ba();
    }
    didLoadScenario(e, t, r, s) {
      rn(), Ba();
    }
    didLoseGame(e, t) {
      rn();
    }
    didSaveCity(e, t, r) {
      rn();
    }
    didTool(e, t, r, s, o) {
      tn(Dn);
    }
    didWinGame(e, t) {
      rn();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, s, o, l) {
      ih == null ? void 0 : ih(r, s, o, l);
    }
    newGame(e, t) {
      rn(), tn(Dn);
    }
    saveCityAs(e, t, r) {
      rn();
    }
    sendMessage(e, t, r, s, o, l, u) {
      var _a, _b2, _c2;
      P(Tl, r, true), P(El, s, true), P(Al, o, true), P(Ml, l, true), P(Pl, u, true);
      const d = rs[rs.length - 1];
      if (r > 0 && !(d && d.index === r && d.year === i(ls) && d.month === i(cs))) {
        rs.push({
          index: r,
          x: s,
          y: o,
          picture: l,
          important: u,
          year: i(ls),
          month: i(cs)
        });
        for (const f of Nl) try {
          f({
            index: r,
            x: s,
            y: o,
            important: u,
            year: i(ls),
            month: i(cs)
          });
        } catch (m) {
          console.warn("a city message listener failed:", m);
        }
        s >= 0 && o >= 0 && rh.has(r) && ((_b2 = (_a = i(ln)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = i(Do)) == null ? void 0 : _c2(s, o, true)), rs.length > Cu && rs.splice(0, rs.length - Cu);
      }
    }
    showBudgetAndWait(e, t) {
      P(ai, true), tn(No), oh == null ? void 0 : oh();
    }
    showZoneStatus(e, t, r, s, o, l, u, d, f, m) {
      P(wo, {
        visible: true,
        tileCategory: r,
        populationDensity: s,
        landValue: o,
        crimeRate: l,
        pollution: u,
        growthRate: d,
        x: f,
        y: m
      }, true);
    }
    simulateRobots(e, t) {
    }
    simulateChurch(e, t, r, s, o) {
    }
    startEarthquake(e, t, r) {
      tn(Dn), P(Dl, {
        strength: r,
        at: performance.now()
      }, true), Il == null ? void 0 : Il(r);
    }
    startGame(e, t) {
      rn();
    }
    startScenario(e, t, r) {
      rn();
    }
    updateBudget(e, t) {
      tn(No);
    }
    updateCityName(e, t, r) {
      P(Ti, r, true), nh(r);
    }
    updateDate(e, t, r, s) {
      P(ls, r, true), P(cs, s, true), Fl && (Fl = false, this.sendMessage(e, t, kc, 60, 50, false, true));
    }
    updateDemand(e, t, r, s, o) {
      P(wl, r, true), P(kl, s, true), P(_l, o, true);
    }
    updateEvaluation(e, t) {
      tn(bo);
    }
    updateFunds(e, t, r) {
      P(Lo, r, true);
    }
    updateGameLevel(e, t, r) {
      P(Ro, r, true);
    }
    updateHistory(e, t) {
      tn(xl);
    }
    updateMap(e, t) {
      tn(Dn);
    }
    updateOptions(e, t) {
      tn(Sl), rn();
    }
    updatePasses(e, t, r) {
      P(Oo, r, true);
    }
    updatePaused(e, t, r) {
      P(pi, r, true);
    }
    updateSpeed(e, t, r) {
      P(Io, r, true);
    }
    updateTaxRate(e, t, r) {
      P(Fo, r, true);
    }
    delete() {
    }
  }
  const _v = new kv();
  function Sv() {
    var _a, _b2, _c2;
    const n = (_a = i(ln)) == null ? void 0 : _a.micropolis;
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
  function ah() {
    var _a;
    const n = (_a = i(ln)) == null ? void 0 : _a.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function $a(n, e) {
    const t = ah();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const he = {
    get engineCallback() {
      return _v;
    },
    attach(n) {
      var _a;
      P(ln, n, true), n.onPausedChange = (e) => {
        P(pi, e, true);
      }, n.onSpeedChange = (e) => {
        P(Fa, e.id, true);
      }, n.onTileSetChange = (e) => {
        P(Na, e, true), _c(e);
      }, P(Na, n.tileSet ?? 0, true), P(Fa, ((_a = n.speed) == null ? void 0 : _a.id) ?? Zo, true), rn();
    },
    detach() {
      i(ln) && (i(ln).onPausedChange = null, i(ln).onSpeedChange = null, i(ln).onTileSetChange = null), P(ln, null);
    },
    syncFromEngine: rn,
    get quake() {
      return i(Dl);
    },
    get simulator() {
      return i(ln);
    },
    get wasmModule() {
      var _a;
      return ((_a = i(ln)) == null ? void 0 : _a.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a;
        return ((_a = i(ln)) == null ? void 0 : _a.mapData) ?? null;
      },
      get mopU16() {
        var _a;
        return ((_a = i(ln)) == null ? void 0 : _a.mopData) ?? null;
      },
      get heapU16() {
        var _a;
        const n = (_a = i(ln)) == null ? void 0 : _a.micropolisengine;
        return n ? eh(n) : null;
      },
      get mapWordLength() {
        var _a;
        const n = (_a = i(ln)) == null ? void 0 : _a.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a;
        const n = (_a = i(ln)) == null ? void 0 : _a.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: ah,
      tileLinearIndex: $a,
      mapByteAddress() {
        var _a, _b2;
        return ((_b2 = (_a = i(ln)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a, _b2;
        return ((_b2 = (_a = i(ln)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: Sv,
      tile(n, e) {
        var _a;
        const t = (_a = i(ln)) == null ? void 0 : _a.micropolis;
        return !t || $a(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = On();
        $a(n, e) !== null && (r.setTile(n, e, t), tn(Dn));
      },
      setFunds(n) {
        On().setFunds(n), rn();
      },
      setCityTax(n) {
        On().setCityTax(n), rn();
      },
      setPasses(n) {
        On().setPasses(n), rn();
      },
      setSpeed(n) {
        On().setSpeed(n), rn();
      },
      setGameLevel(n) {
        On().setGameLevel(n), rn();
      },
      pause() {
        On().pause(), rn();
      },
      resume() {
        On().resume(), rn();
      },
      doTool(n, e, t) {
        const r = On().doTool(n, e, t);
        return tn(Dn), r;
      },
      loadCity(n) {
        const e = On().loadCity(n);
        return rn(), tn(Dn), e;
      },
      generateSomeRandomCity() {
        On().generateSomeRandomCity(), rn(), tn(Dn);
      },
      clearMap() {
        On().clearMap(), rn(), tn(Dn);
      },
      generateMap(n) {
        On().generateMap(n), rn(), tn(Dn);
      },
      updateMaps() {
        On().updateMaps(), tn(Dn);
      },
      updateEvaluation() {
        On().updateEvaluation(), tn(bo);
      },
      updateFundsFromEngine() {
        On().updateFunds(), rn();
      },
      doBudget() {
        On().doBudget(), rn(), P(ai, false);
      },
      setAutoBudget(n) {
        On().setAutoBudget(n), rn();
      },
      bumpMap() {
        tn(Dn);
      }
    },
    registerMapPan(n) {
      P(Do, n, true);
    },
    registerEarthquake(n) {
      Il = n;
    },
    onCityReplaced(n) {
      return Ol.add(n), () => void Ol.delete(n);
    },
    onCityMessage(n) {
      return Nl.add(n), () => void Nl.delete(n);
    },
    shakeFor(n) {
      tn(Dn), P(Dl, {
        strength: n,
        at: performance.now()
      }, true), Il == null ? void 0 : Il(n);
    },
    registerBudgetWait(n) {
      oh = n;
    },
    get messageLog() {
      return rs;
    },
    registerMapCamera(n) {
      Da = n;
    },
    get mapCamera() {
      return (Da == null ? void 0 : Da.get()) ?? null;
    },
    setMapCamera(n) {
      Da == null ? void 0 : Da.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a;
      (_a = i(Do)) == null ? void 0 : _a(n, e, t);
    },
    registerSound(n) {
      ih = n;
    },
    clearBudgetModalRequest() {
      P(ai, false);
    },
    clearZoneStatus() {
      P(wo, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return i(ln);
    },
    get totalFunds() {
      return i(Lo);
    },
    get cityYear() {
      return i(ls);
    },
    get cityMonth() {
      return i(cs);
    },
    get cityName() {
      return i(Ti);
    },
    get cityFileName() {
      return i(bl);
    },
    get demandR() {
      return i(wl);
    },
    get demandC() {
      return i(kl);
    },
    get demandI() {
      return i(_l);
    },
    get gameLevel() {
      return i(Ro);
    },
    get simSpeed() {
      return i(Io);
    },
    get simPasses() {
      return i(Oo);
    },
    get simPaused() {
      return i(pi);
    },
    get speedId() {
      return i(Fa);
    },
    get tileSet() {
      return i(Na);
    },
    get optionsRevision() {
      return i(Sl);
    },
    bumpOptions() {
      tn(Sl);
    },
    get cityTax() {
      return i(Fo);
    },
    get mapRevision() {
      return i(Dn);
    },
    get mapCameraRevision() {
      return i(Mu);
    },
    bumpMapCameraRevision() {
      tn(Mu);
    },
    get mapView() {
      return i(Pu);
    },
    setMapView(n, e, t, r) {
      P(Pu, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return i(No);
    },
    get evaluationRevision() {
      return i(bo);
    },
    get historyRevision() {
      return i(xl);
    },
    get messageIndex() {
      return i(Tl);
    },
    get messageX() {
      return i(El);
    },
    get messageY() {
      return i(Al);
    },
    get messagePicture() {
      return i(Ml);
    },
    get messageImportant() {
      return i(Pl);
    },
    get budgetModalRequested() {
      return i(ai);
    },
    get zoneStatus() {
      return i(wo);
    },
    get cityPop() {
      return i(Cl);
    },
    get cityScore() {
      return i(Ll);
    },
    get cityTime() {
      return i(Rl);
    },
    get worldWidth() {
      var _a, _b2;
      return ((_b2 = (_a = i(ln)) == null ? void 0 : _a.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a, _b2;
      return ((_b2 = (_a = i(ln)) == null ? void 0 : _a.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a, _b2, _c2, _d2;
      return {
        totalFunds: i(Lo),
        cityYear: i(ls),
        cityMonth: i(cs),
        cityName: i(Ti),
        cityFileName: i(bl),
        demandR: i(wl),
        demandC: i(kl),
        demandI: i(_l),
        gameLevel: i(Ro),
        simSpeed: i(Io),
        simPasses: i(Oo),
        simPaused: i(pi),
        cityTax: i(Fo),
        mapRevision: i(Dn),
        budgetRevision: i(No),
        evaluationRevision: i(bo),
        historyRevision: i(xl),
        messageIndex: i(Tl),
        messageX: i(El),
        messageY: i(Al),
        messagePicture: i(Ml),
        messageImportant: i(Pl),
        budgetModalRequested: i(ai),
        zoneStatus: i(wo),
        cityPop: i(Cl),
        cityScore: i(Ll),
        cityTime: i(Rl),
        worldWidth: ((_b2 = (_a = i(ln)) == null ? void 0 : _a.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = i(ln)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, _s = 1e-6;
  function Ua(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class xv {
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
      this.panX = Ua(e, this.panXMin, this.panXMax), this.panY = Ua(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < _s || Math.abs(this.tileWidth) < _s || Math.abs(this.tileHeight) < _s) return;
      const [s, o] = e, [l, u] = t, d = s - (l - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(d, f);
    }
    zoomTo(e) {
      this.zoom = Ua(e, this.zoomMin, this.zoomMax);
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
      if (Math.abs(r) < _s || Math.abs(s) < _s || Math.abs(o) < _s) return t.fill(0), t[8] = 1, t;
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
      ]), f = Math.min(o, u), m = Math.min(l, d);
      return {
        x: f,
        y: m,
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
  const Tv = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Ev(n) {
    return Tv.includes(n);
  }
  function Av(n) {
    return n ? Object.keys(n).filter((e) => !Ev(e)) : [];
  }
  function Mv(n) {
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
  function Pv(n, e) {
    return Mv({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...Cv(n),
      ...e
    });
  }
  function Cv(n) {
    if (!n) return {};
    const e = {};
    for (const t of Av(n)) e[t] = n[t];
    return e;
  }
  function Lv(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, s] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(s)) && (n.values[r] = s, t = true);
    }
    for (const [r, s] of Object.entries(e.propUpdates ?? {})) {
      const o = Pv(n.values[r], s), l = n.values[r];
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
  function Rv(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Iv(n, e, t) {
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
  class Sc {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new xv());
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = s, this.mapWidth = o, this.mapHeight = l, this.atlasTileWidth = u, this.atlasTileHeight = d, this.tileLayers = f.map((m) => Iv(m, u, d)), this.tileTextureURLs = this.tileLayers.map((m) => m.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class xc {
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
  function Tc(n, e, t) {
    console.warn(`[${n}] sprite sheet ${e} did not load; its sprites will be missing:`, t);
  }
  const Zs = 24, Ov = [
    1,
    1,
    1,
    1
  ], Wa = "", Fv = `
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
  class Nv {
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
        code: Fv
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
              arrayStride: Zs * 4,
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
      }), this.upload(Wa, 1, 1, new Uint8Array([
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
      const u = new Float32Array(l.length * Zs), d = [];
      let f = 0;
      for (const y of l) {
        const _ = y.sheetUrl ?? Wa, T = this.sheet(_);
        if (typeof T == "string") continue;
        const v = _ !== Wa;
        let A = v ? y.srcX ?? 0 : 0, L = v ? y.srcY ?? 0 : 0, E = v ? y.srcW ?? T.width : 1, B = v ? y.srcH ?? T.height : 1;
        y.flipX && ([A, E] = [
          A + E,
          -E
        ]), y.flipY && ([L, B] = [
          L + B,
          -B
        ]);
        const C = y.color ?? Ov, I = f * Zs;
        u.set([
          y.x,
          y.y,
          y.w,
          y.h,
          A,
          L,
          E,
          B
        ], I), u.set(C, I + 8), u.set(y.color2 ?? C, I + 12), u.set([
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
        const $ = d[d.length - 1];
        $ && $.bindGroup === T.bindGroup ? $.count++ : d.push({
          bindGroup: T.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const m = f * Zs * 4;
      let g = this.buffers[o] ?? null;
      (!g || g.size < m) && (g == null ? void 0 : g.destroy(), g = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(m))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(g, 0, u, 0, f * Zs), e.setPipeline(this.pipeline), e.setVertexBuffer(0, g);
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
      return t || (this.sheets.set(e, "loading"), Ec(e).then(({ width: r, height: s, data: o }) => {
        var _a;
        this.upload(e, r, s, o), (_a = this.onSheetLoaded) == null ? void 0 : _a.call(this);
      }).catch((r) => {
        Tc("WebGPUTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  async function Ec(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), s = new OffscreenCanvas(t.width, t.height).getContext("2d");
    s.drawImage(t, 0, 0);
    const o = s.getImageData(0, 0, t.width, t.height);
    return Dv(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Dv(n) {
    for (let s = 3; s < n.length; s += 4) if (n[s] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let s = 0; s < n.length; s += 4) n[s] === e && n[s + 1] === t && n[s + 2] === r && (n[s + 3] = 0);
  }
  function ko(n) {
    return `rgba(${Math.round(n[0] * 255)},${Math.round(n[1] * 255)},${Math.round(n[2] * 255)},${n[3]})`;
  }
  function Bv(n) {
    return !n || n[0] >= 1 && n[1] >= 1 && n[2] >= 1;
  }
  class $v {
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
        e.globalAlpha = s, r.sheetUrl ? this.drawSheetQuad(e, r) : r.dash && r.color2 ? this.drawDashedQuad(e, r) : (e.fillStyle = ko(r.color ?? [
          1,
          1,
          1,
          1
        ]), e.fillRect(r.x, r.y, r.w, r.h)), e.restore();
      }
    }
    drawFrames(e, t, r) {
      for (const s of t) Wv(e, s, r);
    }
    drawSheetQuad(e, t) {
      const r = this.sheet(t.sheetUrl);
      if (typeof r == "string") return;
      const s = t.srcX ?? 0, o = t.srcY ?? 0, l = t.srcW ?? r.width, u = t.srcH ?? r.height;
      let d = r, f = s, m = o;
      const g = t.color;
      if (!Bv(g)) {
        const y = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (y.width < l || y.height < u) && (y.width = Math.max(y.width, l), y.height = Math.max(y.height, u));
        const _ = y.getContext("2d");
        _.globalCompositeOperation = "copy", _.drawImage(r, s, o, l, u, 0, 0, l, u), _.globalCompositeOperation = "multiply", _.fillStyle = ko([
          g[0],
          g[1],
          g[2],
          1
        ]), _.fillRect(0, 0, l, u), _.globalCompositeOperation = "destination-in", _.drawImage(r, s, o, l, u, 0, 0, l, u), _.globalCompositeOperation = "source-over", d = y, f = 0, m = 0;
      }
      g && g[3] < 1 && (e.globalAlpha *= g[3]), e.imageSmoothingEnabled = false, e.translate(t.x + (t.flipX ? t.w : 0), t.y + (t.flipY ? t.h : 0)), e.scale(t.flipX ? -1 : 1, t.flipY ? -1 : 1), e.drawImage(d, f, m, l, u, 0, 0, t.w, t.h);
    }
    drawDashedQuad(e, t) {
      const r = t.axis === "y", s = r ? t.y : t.x, o = r ? t.h : t.w, l = t.dash, u = t.origin ?? 0, d = t.offset ?? 0, f = (m) => {
        const g = Math.floor((s + m + 0.5 - u + d) / l);
        return g - 2 * Math.floor(g / 2) > 0.5 ? t.color2 : t.color ?? [
          1,
          1,
          1,
          1
        ];
      };
      Uv(Math.ceil(o), f, (m, g, y) => {
        e.fillStyle = ko(y), r ? e.fillRect(t.x, t.y + m, t.w, g) : e.fillRect(t.x + m, t.y, g, t.h);
      });
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), Ec(e).then(({ width: r, height: s, data: o }) => {
        var _a;
        const l = document.createElement("canvas");
        l.width = r, l.height = s, l.getContext("2d").putImageData(new ImageData(o, r, s), 0, 0), this.sheets.set(e, l), (_a = this.onSheetLoaded) == null ? void 0 : _a.call(this);
      }).catch((r) => {
        Tc("CanvasTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function Uv(n, e, t) {
    let r = 0;
    for (; r < n; ) {
      const s = e(r);
      let o = r + 1;
      for (; o < n && e(o) === s; ) o++;
      t(r, o - r, s), r = o;
    }
  }
  function Wv(n, e, t) {
    const { l: r, t: s, r: o, b: l } = e, u = e.inner, d = e.code, f = e.outer, m = u + d + f;
    if (m <= 0) return;
    const g = u + d, y = r - g, _ = s - g, T = o + g, v = l + g, A = T - y, L = v - _, E = (e.march ?? 0) * t, B = (V, Y) => {
      const _e3 = V + 0.5, xe = Y + 0.5, Ae = Math.floor(Math.max(r - _e3, _e3 - o, s - xe, xe - l));
      if (Ae < 0 || Ae >= m) return null;
      const de = xe < s, be = xe > l, ve = !de && !be && _e3 < r, fe = de || ve;
      if (Ae < u) return fe ? e.innerTL : e.innerBR;
      if (Ae < g) {
        if (e.dash <= 0) return e.code1;
        let D;
        de ? D = _e3 - y : !ve && !be ? D = A + (xe - _) : be ? D = A + L + (T - _e3) : D = 2 * A + L + (v - xe);
        const j = Math.floor((D - E) / e.dash);
        return j - 2 * Math.floor(j / 2) > 0.5 ? e.code2 : e.code1;
      }
      return fe ? e.outerTL : e.outerBR;
    }, C = (V, Y, _e3, xe, Ae) => {
      !xe || xe[3] <= 0 || (n.fillStyle = ko(xe), Ae ? n.fillRect(V, Y, 1, _e3) : n.fillRect(V, Y, _e3, 1));
    }, I = (V) => {
      const Y = r - m;
      let _e3 = 0;
      const xe = o - r + 2 * m;
      for (; _e3 < xe; ) {
        const Ae = B(Y + _e3, V);
        let de = _e3 + 1;
        for (; de < xe && B(Y + de, V) === Ae; ) de++;
        C(Y + _e3, V, de - _e3, Ae, false), _e3 = de;
      }
    };
    for (let V = s - m; V < s; V++) I(V);
    for (let V = l; V < l + m; V++) I(V);
    const $ = (V) => {
      let Y = 0;
      const _e3 = l - s;
      for (; Y < _e3; ) {
        const xe = B(V, s + Y);
        let Ae = Y + 1;
        for (; Ae < _e3 && B(V, s + Ae) === xe; ) Ae++;
        C(V, s + Y, Ae - Y, xe, true), Y = Ae;
      }
    };
    for (let V = r - m; V < r; V++) $(V);
    for (let V = o; V < o + m; V++) $(V);
  }
  function Ac() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Qm,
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
  const zv = 0.6;
  function ea(n, e) {
    return n.cursorScale !== "auto" ? Math.max(1, Math.round(n.cursorScale)) : tv(e.devicePixelsPerTile(), n.cursorSteps);
  }
  function Mc(n) {
    return n.show.tileCursors && n.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function Pc(n, e, t) {
    if (!n.show.tileCursors) return [];
    const r = Eu[n.palette] ?? Eu.x11, s = ea(n, e), o = n.cursorStyle, l = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / zv);
    return n.tileCursors.map((u) => {
      const [d, f] = e.worldTileToDevice(u.tileX, u.tileY), [m, g] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), y = s + Math.round((u.throb ?? 0) * s * l), _ = Zm(u, r, o.look ?? "bevel");
      return {
        l: Ji(d),
        t: Ji(f),
        r: Ji(m),
        b: Ji(g),
        inner: (o.inner ?? 1) * y,
        code: (o.color ?? 1) * y,
        outer: (o.outer ?? 1) * y,
        dash: _.dashed ? (o.dash ?? 4) * s : 0,
        march: (u.march ?? 0) * s,
        ..._
      };
    });
  }
  function Cc(n, e) {
    if (!n.show.pointers) return [];
    const t = n.pointerScale === "auto" ? Math.max(1, Math.round(e.backingStoreScale())) : n.pointerScale;
    return n.pointers.flatMap((r) => ev(r, t));
  }
  class lh extends Sc {
    constructor() {
      super();
      __publicField(this, "atlases", []);
      __publicField(this, "overlayCanvas", new $v());
      __publicField(this, "drawnTiles", null);
      __publicField(this, "drawnKey", "");
      __publicField(this, "drawnAtlas", null);
      __publicField(this, "drawnMap", null);
      __publicField(this, "drawnMop", null);
      __publicField(this, "overlays", Ac());
      __publicField(this, "onNeedsRender", null);
      this.overlayCanvas.onSheetLoaded = () => {
        var _a;
        return (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
      };
    }
    cursorUnit() {
      return ea(this.overlays, this);
    }
    animating() {
      return Mc(this.overlays);
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((m) => m.url ? jv(m) : null));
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
      ].join(","), r = !Lu(this.drawnMap, this.mapData) || !Lu(this.drawnMop, this.mopData);
      if (!this.drawnTiles || t !== this.drawnKey || e !== this.drawnAtlas || r) {
        const s = nv({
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
        const o = rv(s, this.mapData, e, this.mopData), l = new Uint8ClampedArray(o.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
        u.width = o.width, u.height = o.height, u.getContext("2d").putImageData(new ImageData(l, o.width, o.height), 0, 0), this.drawnKey = t, this.drawnAtlas = e, this.drawnMap = Ru(this.drawnMap, this.mapData), this.drawnMop = Ru(this.drawnMop, this.mopData);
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
      this.overlayCanvas.drawFrames(e, Pc(t, this, r), r), this.overlayCanvas.drawQuads(e, Cc(t, this)), e.restore();
    }
  }
  function Lu(n, e) {
    if (!n || !e || n.length !== e.length) return false;
    for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return false;
    return true;
  }
  function Ru(n, e) {
    return e ? ((!n || n.length !== e.length) && (n = new Uint16Array(e.length)), n.set(e), n) : null;
  }
  async function jv(n) {
    const e = await Hv(n.url), t = document.createElement("canvas");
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
  function Hv(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  const Vv = `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`, qv = `#version 300 es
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
}`, Yv = `#version 300 es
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
${Vv}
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
}`, Gv = `#version 300 es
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
}`, Xv = `#version 300 es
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
}`, Kv = `#version 300 es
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
}`, Jv = `#version 300 es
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
}`, ei = 24, Zi = 36, Qv = [
    1,
    1,
    1,
    1
  ], za = "";
  function Zv(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, m = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (m * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: m,
      setsPerTexture: g,
      tileCount: d
    };
  }
  const eg = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  };
  class Bl extends Sc {
    constructor() {
      super(...arguments);
      __publicField(this, "dither", true);
      __publicField(this, "ditherFrame", 0);
      __publicField(this, "overlays", Ac());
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
      __publicField(this, "errors", new xc("[WebGLTileRenderer]"));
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
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.gl = t, this.zoom = 1, this.tileImages = await Promise.all(this.tileLayers.map((m) => m.url ? tg(m.url) : null)), this.createResources(), e.addEventListener("webglcontextlost", (m) => {
        m.preventDefault(), this.lost = true, !this.destroyed && (console.warn("[WebGLTileRenderer] WebGL context lost; waiting for the browser to give it back"), this.lostTimer = setTimeout(() => this.fail("WebGL context lost and not restored within 5 seconds"), 5e3));
      }), e.addEventListener("webglcontextrestored", () => {
        var _a;
        if (this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = null, !this.destroyed) {
          console.warn("[WebGLTileRenderer] WebGL context restored; making its textures and shaders again");
          try {
            this.lost = false, this.sheets = /* @__PURE__ */ new Map(), this.createResources(), (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
          } catch (m) {
            this.fail(`could not start again after the context came back: ${m instanceof Error ? m.message : String(m)}`);
          }
        }
      });
    }
    cursorUnit() {
      return ea(this.overlays, this);
    }
    animating() {
      return Mc(this.overlays);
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
      const m = performance.now() / 1e3;
      if (this.drawFrames(Pc(f, this, m), r, s, m), this.drawQuads(Cc(f, this), r, s), e.bindVertexArray(null), ++this.framesSinceErrorCheck >= 120) {
        this.framesSinceErrorCheck = 0;
        for (let g = e.getError(), y = 0; g !== e.NO_ERROR && y < 8 && g !== e.CONTEXT_LOST_WEBGL; g = e.getError(), y++) this.errors.report(`WebGL error 0x${g.toString(16)} while drawing`);
      }
    }
    createResources() {
      const e = this.gl;
      e.pixelStorei(e.UNPACK_ALIGNMENT, 1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.tileProgram = ja(e, qv, Yv), this.quadProgram = ja(e, Gv, Xv), this.frameProgram = ja(e, Kv, Jv), this.vao = e.createVertexArray(), [this.quadVao, this.quadBuffer] = Ou(e, ei / 4), [this.frameVao, this.frameBuffer] = Ou(e, Zi / 4), this.mapTexture = this.createMapTexture(), this.mopTexture = this.createMapTexture(), this.tileLayersGl = this.tileLayers.map((t, r) => {
        const s = this.tileImages[r];
        return s ? {
          layer: t,
          texture: Ha(e, s),
          width: s.width,
          height: s.height,
          info: Zv(t, s.width, s.height)
        } : null;
      }), this.sheets.set(za, {
        texture: Ha(e, new Uint8Array([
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
      const s = this.gl, o = this.quadProgram, l = new Float32Array(e.length * ei), u = [];
      let d = 0;
      for (const f of e) {
        const m = f.sheetUrl ?? za, g = this.sheet(m);
        if (typeof g == "string") continue;
        const y = m !== za;
        let _ = y ? f.srcX ?? 0 : 0, T = y ? f.srcY ?? 0 : 0, v = y ? f.srcW ?? g.width : 1, A = y ? f.srcH ?? g.height : 1;
        f.flipX && ([_, v] = [
          _ + v,
          -v
        ]), f.flipY && ([T, A] = [
          T + A,
          -A
        ]);
        const L = f.color ?? Qv, E = d * ei;
        l.set([
          f.x,
          f.y,
          f.w,
          f.h,
          _,
          T,
          v,
          A
        ], E), l.set(L, E + 8), l.set(f.color2 ?? L, E + 12), l.set([
          f.dash ?? 0,
          f.axis === "y" ? 1 : 0,
          f.origin ?? 0,
          f.offset ?? 0
        ], E + 16), l.set([
          f.opacity ?? 1,
          f.rotation ?? 0,
          f.pivotX ?? f.x + f.w / 2,
          f.pivotY ?? f.y + f.h / 2
        ], E + 20);
        const B = u[u.length - 1];
        B && B.texture === g.texture ? B.count++ : u.push({
          texture: g.texture,
          first: d,
          count: 1
        }), d++;
      }
      if (d) {
        s.useProgram(o.program), s.uniform4f(o.uniforms.u_size, t, r, 0, 0), s.uniform1i(o.uniforms.u_sheet, 0), s.bindVertexArray(this.quadVao), s.bindBuffer(s.ARRAY_BUFFER, this.quadBuffer), s.bufferData(s.ARRAY_BUFFER, l.subarray(0, d * ei), s.STREAM_DRAW), s.activeTexture(s.TEXTURE0);
        for (const f of u) s.bindTexture(s.TEXTURE_2D, f.texture), Fu(s, ei / 4, f.first), s.drawArraysInstanced(s.TRIANGLES, 0, 6, f.count);
      }
    }
    drawFrames(e, t, r, s) {
      if (!e.length) return;
      const o = this.gl, l = this.frameProgram, u = new Float32Array(e.length * Zi);
      e.forEach((d, f) => {
        const m = f * Zi;
        u.set([
          d.l,
          d.t,
          d.r,
          d.b,
          d.inner,
          d.code,
          d.outer,
          d.dash
        ], m), u.set(d.innerTL, m + 8), u.set(d.innerBR, m + 12), u.set(d.code1, m + 16), u.set(d.code2, m + 20), u.set(d.outerTL, m + 24), u.set(d.outerBR, m + 28), u.set([
          d.march ?? 0,
          0,
          0,
          0
        ], m + 32);
      }), o.useProgram(l.program), o.uniform4f(l.uniforms.u_size, t, r, s, 0), o.bindVertexArray(this.frameVao), o.bindBuffer(o.ARRAY_BUFFER, this.frameBuffer), o.bufferData(o.ARRAY_BUFFER, u, o.STREAM_DRAW), Fu(o, Zi / 4, 0), o.drawArraysInstanced(o.TRIANGLES, 0, 6, e.length);
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), Ec(e).then(({ width: r, height: s, data: o }) => {
        var _a;
        !this.gl || this.gl.isContextLost() || (this.sheets.set(e, {
          texture: Ha(this.gl, new Uint8Array(o.buffer, o.byteOffset, o.byteLength), r, s),
          width: r,
          height: s
        }), (_a = this.onNeedsRender) == null ? void 0 : _a.call(this));
      }).catch((r) => {
        Tc("WebGLTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function Iu(n, e, t) {
    const r = n.createShader(e);
    if (n.shaderSource(r, t), n.compileShader(r), !n.getShaderParameter(r, n.COMPILE_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: shader: ${n.getShaderInfoLog(r)}`);
    return r;
  }
  function ja(n, e, t) {
    const r = n.createProgram();
    if (n.attachShader(r, Iu(n, n.VERTEX_SHADER, e)), n.attachShader(r, Iu(n, n.FRAGMENT_SHADER, t)), n.linkProgram(r), !n.getProgramParameter(r, n.LINK_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: program: ${n.getProgramInfoLog(r)}`);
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
  function Ou(n, e) {
    const t = n.createVertexArray(), r = n.createBuffer();
    n.bindVertexArray(t), n.bindBuffer(n.ARRAY_BUFFER, r);
    for (let s = 0; s < e; s++) n.enableVertexAttribArray(s), n.vertexAttribPointer(s, 4, n.FLOAT, false, e * 16, s * 16), n.vertexAttribDivisor(s, 1);
    return n.bindVertexArray(null), [
      t,
      r
    ];
  }
  function Fu(n, e, t) {
    const r = e * 16;
    for (let s = 0; s < e; s++) n.vertexAttribPointer(s, 4, n.FLOAT, false, r, t * r + s * 16);
  }
  function Ha(n, e, t, r) {
    const s = n.createTexture();
    return n.bindTexture(n.TEXTURE_2D, s), e instanceof Uint8Array ? n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, t, r, 0, n.RGBA, n.UNSIGNED_BYTE, e) : n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, n.RGBA, n.UNSIGNED_BYTE, e), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), s;
  }
  async function tg(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    });
  }
  const ch = 9, Va = ch * 4, ng = `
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
  class rg {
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
        code: ng
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Va * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: ch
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
      const l = new Float32Array(o.length * Va);
      o.forEach((d, f) => {
        const m = f * Va;
        l.set([
          d.l,
          d.t,
          d.r,
          d.b,
          d.inner,
          d.code,
          d.outer,
          d.dash
        ], m), l.set(d.innerTL, m + 8), l.set(d.innerBR, m + 12), l.set(d.code1, m + 16), l.set(d.code2, m + 20), l.set(d.outerTL, m + 24), l.set(d.outerBR, m + 28), l.set([
          d.march ?? 0,
          0,
          0,
          0
        ], m + 32);
      });
      const u = l.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a = this.buffer) == null ? void 0 : _a.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, l), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function sg(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, m = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (m * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: m,
      setsPerTexture: g,
      tileCount: d
    };
  }
  class $l extends Sc {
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
      __publicField(this, "overlays", Ac());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "errors", new xc("[WebGPUTileRenderer]"));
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
      const m = navigator.gpu;
      if (!m) throw new Error("WebGPU is not available in this browser.");
      const g = await m.requestAdapter();
      if (!g) throw new Error("WebGPU adapter unavailable.");
      this.device = await g.requestDevice();
      const y = this.device;
      y.addEventListener("uncapturederror", (A) => {
        var _a;
        const L = A.error, E = `${((_a = L.constructor) == null ? void 0 : _a.name) ?? "GPUError"}: ${L.message || "(no message)"}`;
        this.errors.report(E), this.fail(E);
      }), y.lost.then((A) => {
        this.destroyed || (console.error(`[WebGPUTileRenderer] device lost (${A.reason}): ${A.message}`), this.fail(`device lost (${A.reason}): ${A.message}`));
      }), y.pushErrorScope("out-of-memory"), y.pushErrorScope("validation"), this.presentationFormat = m.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Nv(this.device, this.presentationFormat), this.frameGpu = new rg(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a;
        return (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((A) => A.url ? this.loadTileLayer(A) : null));
      const _ = await y.popErrorScope(), T = await y.popErrorScope(), v = _ ?? T;
      if (v) throw this.destroy(), new Error(`WebGPU refused the renderer while starting: ${v.message}`);
    }
    render() {
      var _a, _b2, _c2;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      if (this.failure !== null || this.destroyed) return;
      const e = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((m) => m !== null);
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
      (_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, u, d, f, Pc(l, this, f)), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(o, u, d, [
        {
          name: "pointers",
          quads: Cc(l, this)
        }
      ], 1), o.end(), this.device.queue.submit([
        s.finish()
      ]);
    }
    cursorUnit() {
      return ea(this.overlays, this);
    }
    animating() {
      return Mc(this.overlays);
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
      const o = ig(r * 2, 256), l = new Uint8Array(o * s), u = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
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
      const t = await og(e.url), r = this.device.createTexture({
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
        info: sg(e, t.width, t.height)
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
  function ig(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function og(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e);
  }
  const _o = [
    "webgpu",
    "webgl",
    "canvas"
  ];
  function uh(n, e = {}) {
    const t = e.prefer ?? _o;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const s = n.getContext("webgpu");
        if (s) return {
          backend: "webgpu",
          renderer: new $l(),
          context: s,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const s = n.getContext("webgl2", eg);
        if (s) return {
          backend: "webgl",
          renderer: new Bl(),
          context: s,
          webglContext: s
        };
      }
      if (r === "canvas") {
        const s = n.getContext("2d");
        if (s) return {
          backend: "canvas",
          renderer: new lh(),
          context: s,
          webglContext: null
        };
      }
    }
    return null;
  }
  let dh = re(Ht([])), hh = re(Ht([]));
  function ag(n) {
    P(hh, n, true);
  }
  function lg(n) {
    P(dh, n, true);
  }
  function Ei() {
    return [
      ...i(hh),
      ...i(dh)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const cg = [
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
  function ug(n, e) {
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
  const ta = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function dg(n, e) {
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
  function hg(n, e = ta) {
    if (e.rampMs <= 0) return 1;
    const t = dg(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const fg = {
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
  function pg(n, e, t, r = ta) {
    const s = hg(e, r), o = r.fullSpeedScreenPxPerSec * s, [l, u] = fg[n];
    return {
      screenDx: l * o * t,
      screenDy: u * o * t
    };
  }
  function mg(n, e, t = ta) {
    let r = 0, s = 0;
    for (const o of Object.keys(n)) {
      const l = n[o];
      if (l == null) continue;
      const u = pg(o, l, e, t);
      r += u.screenDx, s += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: s
    };
  }
  function vg(n, e, t, r = 1, s = 1) {
    const o = n.worldTileToScreenRect(e, t, r, s);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const gg = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function eo(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function yg(n, e, t, r, s = gg) {
    const o = (eo(t - n, s) - eo(n, s)) * s.maxVelocityPxPerSec, l = (eo(r - e, s) - eo(e, s)) * s.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: l
    };
  }
  let Bo = null, Nu = false;
  function bg() {
    const n = globalThis;
    return n.AudioContext ?? n.webkitAudioContext;
  }
  function fh() {
    const n = bg();
    if (!n) return null;
    try {
      Bo ?? (Bo = new n());
    } catch (r) {
      return console.warn("[SamplePlayer] could not make an AudioContext:", r), null;
    }
    const e = Bo, t = e.state;
    if ((t === "suspended" || t === "interrupted") && e.resume().catch((r) => console.warn(`[SamplePlayer] could not resume audio (${t}):`, r)), !Nu) try {
      const r = e.createBufferSource();
      r.buffer = e.createBuffer(1, 1, 22050), r.connect(e.destination), r.start(0), Nu = true;
    } catch (r) {
      console.warn("[SamplePlayer] could not start the silent unlocking sound:", r);
    }
    return e;
  }
  const Du = [
    "pointerdown",
    "pointerup",
    "mousedown",
    "mouseup",
    "click",
    "touchend",
    "keydown"
  ];
  function wg(n = globalThis) {
    const e = () => {
      (Bo == null ? void 0 : Bo.state) !== "running" && fh();
    };
    for (const t of Du) n.addEventListener(t, e, {
      capture: true
    });
    return () => {
      for (const t of Du) n.removeEventListener(t, e, {
        capture: true
      });
    };
  }
  class ph {
    constructor(e) {
      this.urlOf = e, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0, this.sounding = /* @__PURE__ */ new Set(), this.hushes = 0;
    }
    get context() {
      return Bo;
    }
    unlock() {
      fh();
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
  const Ul = "cabinet-voice", Bu = [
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
  ], $u = [
    ...Bu.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...Bu.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], kg = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Uu = (n) => {
    const e = $u.findIndex((r) => r.test(n.name)), t = e < 0 ? $u.length + (kg.test(n.name) ? 1 : 0) : e;
    return (n.localService === false ? 1e3 : 0) + t;
  }, Wu = [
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
  ], Wl = "cabinet-voice-you", ps = {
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
  }, Vt = Ht({
    name: "",
    you: "",
    voices: [],
    volume: ps.volume.normal,
    rate: ps.rate.normal,
    pitch: ps.pitch.normal
  });
  let zu = false;
  function ju() {
    var _a;
    const n = ((_a = globalThis.speechSynthesis) == null ? void 0 : _a.getVoices()) ?? [];
    Vt.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => Uu(e) - Uu(t) || e.name.localeCompare(t.name));
  }
  function Qr() {
    if (!(zu || typeof window > "u" || !globalThis.speechSynthesis)) {
      zu = true, Vt.name = localStorage.getItem(Ul) ?? "", Vt.you = localStorage.getItem(Wl) ?? "";
      for (const [n, e] of Object.entries(ps)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        Vt[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      ju(), speechSynthesis.addEventListener("voiceschanged", ju);
    }
  }
  function Hu(n, e) {
    const t = ps[n];
    Vt[n] = Math.min(t.max, Math.max(t.min, e)), Vt[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(Vt[n]));
  }
  function _g() {
    return Qr(), {
      volume: Vt.volume,
      rate: Vt.rate,
      pitch: Vt.pitch
    };
  }
  function Sg(n) {
    Vt.name = n, n ? localStorage.setItem(Ul, n) : localStorage.removeItem(Ul);
  }
  function zl() {
    return Qr(), Vt.voices.find((n) => n.name === Vt.name) ?? Vt.voices[0] ?? null;
  }
  function Vu() {
    return Qr(), Vt.voices.find((n) => n.localService !== false) ?? null;
  }
  const xg = () => {
    var _a;
    return ((_a = Vt.voices[0]) == null ? void 0 : _a.name) ?? "";
  }, Tg = () => {
    var _a;
    return ((_a = mh()) == null ? void 0 : _a.name) ?? "";
  };
  function Eg(n) {
    Vt.you = n, n ? localStorage.setItem(Wl, n) : localStorage.removeItem(Wl);
  }
  function mh() {
    var _a;
    Qr();
    const n = (_a = zl()) == null ? void 0 : _a.name, e = Vt.voices.filter((r) => r.name !== n), t = (r) => {
      const s = Wu.findIndex((o) => o.test(r.name));
      return s < 0 ? Wu.length : s;
    };
    return [
      ...e
    ].sort((r, s) => t(r) - t(s))[0] ?? zl();
  }
  function Ag() {
    return Qr(), Vt.voices.find((n) => n.name === Vt.you) ?? mh();
  }
  function Ai(n, e = zl()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, _g()), t;
  }
  const Mg = (n) => Ai(n, Ag()), Lc = [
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
  ], Rc = Lc.flatMap((n) => n.tools), Oi = Object.fromEntries(Rc.map((n) => [
    n.id,
    n
  ])), Pg = Object.fromEntries(Rc.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function Ic(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function vh(n) {
    return `${n.label} ${Ic(n)}`;
  }
  function Cg(n, e) {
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
  const gh = {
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
  }, Lg = {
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
  function Rg(n, e, t, r) {
    const s = Lg[n];
    if (!s) return false;
    const o = $o(e, t, n);
    for (let l = o.y; l < o.y + o.h; l++) for (let u = o.x; u < o.x + o.w; u++) {
      const d = r(u, l);
      if (d !== null && d >= s[0] && d <= s[1]) return true;
    }
    return false;
  }
  const Ig = (n) => gh[n] ?? 1;
  function $o(n, e, t) {
    const r = gh[t];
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
  function Og(n, e, t = false) {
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
  function Fg(n, e, t, r, s = false) {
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
  const yh = "micropolis-sound";
  function Ng() {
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
      const e = JSON.parse(((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(yh)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const sn = Ht(Ng()), hr = new ph((n) => nr(`/sounds/${n}.mp3`)), Mi = new ph((n) => nr(`/sounds/${n}.mp3`)), Dg = {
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
  }, Bg = {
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
  function $g(n) {
    return Bg[n] ?? null;
  }
  const Oc = (n) => `tools.${n}.label`;
  function Ug(n) {
    return typeof n.action == "string" && n.action in Oi ? Oc(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const Mr = Ht({
    last: ""
  });
  function Wg() {
    if (!sn.speech) {
      Mr.last = "Speech is off";
      return;
    }
    if (sn.speechSource === "synth" && !globalThis.speechSynthesis) {
      Mr.last = "This browser has no speech synthesizer";
      return;
    }
    Mr.last = "Trying\u2026", Dr = {
      token: "",
      at: 0,
      heard: false
    }, Fc(Oc("road"), "Road"), setTimeout(() => {
      Mr.last === "Trying\u2026" && (Mr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Dr = {
    token: "",
    at: 0,
    heard: false
  };
  const zg = 2e3;
  function Fc(n, e, t = 1) {
    if (!sn.speech || !e) return;
    Mi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    Dr = r;
    const s = sn.speechSource === "custom" && n ? $g(n) : null;
    if (!s) return jl(e, t, r);
    bh(), Mi.play(s, {
      cut: true,
      volume: Vt.volume * t
    }).then((o) => {
      Dr === r && (o ? (r.heard = true, Mr.last = `Recording said "${e}"`) : jl(e, t, r));
    });
  }
  function bh() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function jl(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const s = (o = false) => {
      if (Dr !== t) return;
      const l = o ? Ai(n, Vu() ?? void 0) : Ai(n);
      l.onend = () => {
      }, l.volume *= e, l.onstart = () => {
        t.heard = true, Mr.last = `Synthesizer said "${n}"${l.voice ? ` (${l.voice.name})` : ""}`;
      }, l.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (Mr.last = `Synthesizer could not say "${n}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(l), !o && l.voice && l.voice.localService === false && Vu() && setTimeout(() => {
        Dr !== t || t.heard || (r.cancel(), setTimeout(() => s(true), 30));
      }, 1e3);
    };
    bh() ? setTimeout(() => s(), 30) : s();
  }
  function wh() {
    var _a;
    hr.enabled = sn.effects, hr.volume = sn.volume, Mi.enabled = sn.speech;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(yh, JSON.stringify(sn));
    } catch {
    }
  }
  function es(n) {
    var _a;
    Object.assign(sn, n), wh(), (n.speech === false || n.speechSource) && ((_a = globalThis.speechSynthesis) == null ? void 0 : _a.cancel(), Mi.stopCut());
  }
  function jg() {
    wh(), Qr();
    const n = wg();
    return he.registerSound((e, t) => {
      hr.play(t.replace("-", ""));
    }), () => {
      n(), he.registerSound(null);
    };
  }
  function Hg(n) {
    const e = Dg[n];
    e && hr.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Vg(n) {
    var _a;
    const e = Oc(n);
    Dr.token === e && Dr.heard && performance.now() - Dr.at < zg || Fc(e, ((_a = Oi[n]) == null ? void 0 : _a.label) ?? n);
  }
  const qu = 0.6, qg = 1.8;
  function kh() {
    if (!sn.sorry) {
      hr.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = qu * (qg / qu) ** Math.random();
    hr.play("Sorry", {
      speed: n
    });
  }
  function Uo(n) {
    if (!n) return;
    if (!sn.speech) {
      hr.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    Fc(Ug(n), n.submenu && e ? `${e}?` : e, n.disabled ? sn.disabledVolume : 1);
  }
  function Yg() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Dr = n, Mi.stopCut(), jl("Thank you!", 1, n);
  }
  function Gg() {
    hr.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function Wo() {
    hr.play("bop", {
      volume: 0.6
    });
  }
  function zo() {
    hr.play("oop", {
      volume: 0.8
    });
  }
  function Xg(n) {
    n <= 0.02 || hr.play("ExplosionLow", {
      volume: Math.min(1, n),
      speed: 0.55 + 0.25 * n
    });
  }
  function Kg() {
    hr.stopAll();
  }
  function Jg(n, e, t = 1) {
    const [r, s] = n, [o, l] = e, u = o - r, d = l - s;
    if (u === 0 && d === 0) return [];
    const f = [];
    if (t <= 1) {
      let g = r, y = s;
      const _ = Math.sign(u), T = Math.sign(d), v = Math.abs(u), A = Math.abs(d);
      let L = 0, E = 0;
      for (; L < v || E < A; ) E >= A || L < v && (L + 0.5) / v < (E + 0.5) / A ? (g += _, L++) : (y += T, E++), f.push([
        g,
        y
      ]);
      return f;
    }
    const m = Math.ceil(Math.max(Math.abs(u), Math.abs(d)) / t);
    for (let g = 1; g <= m; g++) {
      const y = g / m, _ = [
        Math.round(r + u * y),
        Math.round(s + d * y)
      ], T = f[f.length - 1];
      (!T || T[0] !== _[0] || T[1] !== _[1]) && f.push(_);
    }
    return f;
  }
  const to = {
    webgpu: "WebGPU",
    webgl: "WebGL 2",
    canvas: "Canvas 2D"
  }, Yu = {
    webgpu: "webgpu",
    webgl: "webgl",
    canvas: "canvas2d"
  };
  class Qg {
    constructor() {
      __privateAdd(this, _e2, re(null));
      __privateAdd(this, _t3, re(false));
    }
    get backend() {
      return i(__privateGet(this, _e2));
    }
    set backend(e) {
      P(__privateGet(this, _e2), e, true);
    }
    get forced() {
      return i(__privateGet(this, _t3));
    }
    set forced(e) {
      P(__privateGet(this, _t3), e, true);
    }
  }
  _e2 = new WeakMap();
  _t3 = new WeakMap();
  const mi = new Qg(), Nc = "smoke-puff", Zg = 1, ey = "airplane", ty = 3, ny = "x11-sprite-plane.png", ry = 48, sy = 48, iy = {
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
  }, oy = [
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
  ], ay = {
    schema_version: Zg,
    id: ey,
    engineType: ty,
    sheet: ny,
    frameWidth: ry,
    frameHeight: sy,
    defaultMeasurements: iy,
    frames: oy
  }, ly = 1, cy = "helicopter", uy = 2, dy = "x11-sprite-chopper.png", hy = 32, fy = 32, py = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, my = [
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
  ], vy = {
    schema_version: ly,
    id: cy,
    engineType: uy,
    sheet: dy,
    frameWidth: hy,
    frameHeight: fy,
    defaultMeasurements: py,
    frames: my
  }, gy = 1, yy = "train", by = 1, wy = "x11-sprite-train.png", ky = 32, _y = 32, Sy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, xy = [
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
  ], Ty = {
    schema_version: gy,
    id: yy,
    engineType: by,
    sheet: wy,
    frameWidth: ky,
    frameHeight: _y,
    defaultMeasurements: Sy,
    frames: xy
  }, Ey = 1, Ay = "ship", My = 4, Py = "x11-sprite-ship.png", Cy = 48, Ly = 48, Ry = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, Iy = [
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
  ], Oy = {
    schema_version: Ey,
    id: Ay,
    engineType: My,
    sheet: Py,
    frameWidth: Cy,
    frameHeight: Ly,
    defaultMeasurements: Ry,
    frames: Iy
  }, Fy = 1, Ny = "monster", Dy = 5, By = "x11-sprite-monster.png", $y = 48, Uy = 48, Wy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, zy = [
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
  ], jy = {
    schema_version: Fy,
    id: Ny,
    engineType: Dy,
    sheet: By,
    frameWidth: $y,
    frameHeight: Uy,
    defaultMeasurements: Wy,
    frames: zy
  }, Hy = 1, Vy = "tornado", qy = 6, Yy = "x11-sprite-tornado.png", Gy = 48, Xy = 48, Ky = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Jy = [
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
  ], Qy = {
    schema_version: Hy,
    id: Vy,
    engineType: qy,
    sheet: Yy,
    frameWidth: Gy,
    frameHeight: Xy,
    defaultMeasurements: Ky,
    frames: Jy
  }, Zy = 1, eb = "explosion", tb = 7, nb = "x11-sprite-explode.png", rb = 48, sb = 48, ib = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, ob = [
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
  ], ab = {
    schema_version: Zy,
    id: eb,
    engineType: tb,
    sheet: nb,
    frameWidth: rb,
    frameHeight: sb,
    defaultMeasurements: ib,
    frames: ob
  }, lb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", cb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", ub = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", db = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", hb = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, fb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", pb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", mb = {
    "x11-sprite-plane.png": lb,
    "x11-sprite-chopper.png": cb,
    "x11-sprite-train.png": ub,
    "x11-sprite-ship.png": db,
    "x11-sprite-monster.png": hb,
    "x11-sprite-tornado.png": fb,
    "x11-sprite-explode.png": pb
  }, _h = [
    ay,
    vy,
    Ty,
    Oy,
    jy,
    Qy,
    ab
  ];
  function vb(n) {
    const e = n.sheet ? mb[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const gb = _h.map(vb), yb = Object.fromEntries(_h.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Sh(n, e) {
    return n !== "classic" ? null : gb.find((t) => t.id === e) ?? null;
  }
  function bb(n, e) {
    const t = yb[e];
    return t ? Sh(n, t) : null;
  }
  function wb() {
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
  function kb(n) {
    return n.zoom * n.tileWidth;
  }
  function _b(n) {
    return n.zoom * n.tileHeight;
  }
  function Sb(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function qa(n, e) {
    const t = Sb(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function na(n, e) {
    return e === Nc ? wb() : Sh(n, e);
  }
  function xb(n, e) {
    var _a, _b2;
    const t = na(e.packId, e.manifestId);
    if (!t) return null;
    const r = kb(n), s = _b(n), o = e.xHot ?? ((_a = qa(t, e.frame).hotspot) == null ? void 0 : _a.x) ?? 0, l = e.yHot ?? ((_b2 = qa(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, d = t.frameWidth * r * u, f = t.frameHeight * s * u, [m, g] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: m - o * r * u,
      y: g - l * s * u,
      w: d,
      h: f
    }, _ = qa(t, e.frame), T = Object.entries(_).map(([v, A]) => ({
      id: v,
      x: y.x + A.x * r * u,
      y: y.y + A.y * s * u
    }));
    return {
      bounds: y,
      attachments: T
    };
  }
  function Tb(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Eb(n, e) {
    var _a, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const s of n) {
      const o = na(s.packId, s.manifestId);
      if (!o) continue;
      const l = o.frames.find((L) => L.index === s.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...l == null ? void 0 : l.measurements
      }, d = s.xHot ?? ((_a = u.hotspot) == null ? void 0 : _a.x) ?? 0, f = s.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, m = t * (s.scale ?? 1), [g, y] = e.worldPixelToDevice(s.worldX, s.worldY), _ = g - d * m, T = y - f * m, v = o.frameWidth * m, A = o.frameHeight * m;
      if (s.manifestId === Nc) {
        r.push({
          x: Math.round(_ + v / 4),
          y: Math.round(T + A / 4),
          w: Math.round(v / 2),
          h: Math.round(A / 2),
          color: Tb(s.tint, s.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !l || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(_),
        y: Math.round(T),
        w: Math.round(v),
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
  const Ab = (n) => n.flag === true || n.type === "boolean";
  function Mb(n, e = []) {
    const t = (r) => {
      const s = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = Ab(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${s}` : s;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function Pb(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function Cb(n, e, t = {}) {
    const r = {};
    for (const s of Object.keys(t)) if (!e.some((o) => o.name === s)) throw new Error(`${n} has no ${s}`);
    for (const s of e) {
      const o = t[s.name];
      if (o == null) {
        if (!s.optional) throw new Error(`${s.name} is missing: ${Mb(n, e)}`);
        continue;
      }
      if (s.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${s.name} is true or false`);
        r[s.name] = o;
      } else if (s.type === "number" || s.type === "integer") {
        const l = typeof o == "number" ? o : Pb(String(o));
        if (s.type === "integer" && !Number.isInteger(l)) throw new Error(`${s.name} is a whole number`);
        r[s.name] = l;
      } else r[s.name] = String(o);
      if (s.oneOf && !s.oneOf.includes(String(o))) throw new Error(`${s.name} is one of ${s.oneOf.join(", ")}`);
    }
    return r;
  }
  function Ya(n, e) {
    return `commands.${n}.${e}`;
  }
  class Lb {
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
      const t = Rb(e);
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
        s = Cb(e, r.args, t.args ?? {});
      } catch (m) {
        return {
          handled: false,
          message: m.message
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
        const m = await this.propose(e, o);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${m.id}`,
          data: m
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
      const r = this.shortcuts.get(Hl(e));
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
        id: Ib(e),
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
      for (const r of t) this.shortcuts.set(Hl(r), e.id);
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
  function Hl(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Xu(e) - Xu(t) || e.localeCompare(t)).join("+");
  }
  function Rb(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Ya(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Ya(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Ya(n.id, "group") : void 0)
    };
  }
  function Gu(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Hl(e.join("+"));
  }
  function Xu(n) {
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
  function Ib(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function Ob(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const Fb = /* @__PURE__ */ new Map();
  function ra(n) {
    return Fb.set(n.name, n), n;
  }
  ra({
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
  ra({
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
  ra({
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
  const xh = "command";
  ra({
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
  function Nb(n, e) {
    return n.subscribe(({ command: t, context: r, result: s }) => {
      r.source === "replay" || (s == null ? void 0 : s.handled) === false || e(xh, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Db {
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
      return (_a = this.stop) == null ? void 0 : _a.call(this), this.stop = Nb(e, (t, r, ...s) => {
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
      const t = Ob(e, this.timebase, {
        [xh]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const on = new Lb();
  let Th = () => 0;
  function Bb(n) {
    Th = n;
  }
  const $b = new Db(() => Th(), 1).attach(on), Pi = [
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
  ], Eh = Object.fromEntries(Pi.map((n) => [
    n.id,
    n
  ])), Ah = 1023, Ub = 816, Wb = 0, zb = 2, jb = 20, Hb = 48, Ku = 4096, Ju = 8192, Vb = 42;
  function qb(n, e, t) {
    const r = Math.floor(e.length / t), s = (g) => g === Wb || (g & (Ku | Ju)) === (Ku | Ju), o = (g, y) => {
      if (g < 0 || y < 0 || g >= r || y >= t) return false;
      const _ = e[g * t + y] & Ah;
      return _ >= zb && _ <= jb;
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
    const [f, m] = d[Math.floor(Math.random() * d.length)];
    return n.setTile(f, m, Hb), n.floodCount = 30, n.sendMessage(Vb, f, m, true, true), {
      ok: true
    };
  }
  const Yb = 5, Gb = 6, Qu = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, Zu = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function ed(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const s = Zu(n);
    for (let o = 0; o < e; o++) if (t(), Zu(n) !== s) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const no = {
    ok: true
  }, Vl = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Qu(n, Yb) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), no)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => ed(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = ed(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : qb(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Ah) === Ub) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), no)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Qu(n, Gb) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), no)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), no)
    }
  ], jo = [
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
  function jr(n, e = false) {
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
  function Es(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function Xb(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  const Ho = 3, Kb = 9, Mh = 2e3, Ph = (n) => n >= Mh ? Math.min(10, n / 600) : Math.max(0.4, Math.min(1.5, n / 600)), Ch = 10, Jb = 4, Qb = 2;
  let Lh = Ch;
  function Zb(n) {
    Lh = Math.max(3, Math.min(30, n));
  }
  const Rh = (n) => n >= Mh ? Lh : Ho, td = (n) => {
    const e = Math.max(0, Math.min(1, n));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function li(n, e = Ho) {
    if (n < 0 || n >= e) return 0;
    if (e <= Ho) return Math.sin(Math.PI * n / e);
    const t = Math.min(Jb, e * 0.4), r = Math.min(Qb, e * 0.25);
    return Math.min(td(n / t) ** 2, td((e - n) / r));
  }
  function Ih(n, e, t = 0, r = Ho) {
    if (n < 0 || n >= r) return null;
    const s = Kb * e * li(n, r), o = 1 + 0.25 * Math.sin(t * 2.399), l = t * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * o * n + l) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * l), d = 0.6 * Math.sin(2 * Math.PI * 11 * o * n + 0.7 + 3 * l) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + l);
    return [
      s * u,
      s * d
    ];
  }
  function Dc(n, e, t = performance.now(), r = 0) {
    const s = Ph(e), o = Rh(e);
    let l = 0;
    const u = () => {
      const d = Ih((performance.now() - t) / 1e3, s, r, o);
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
  function ew(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((s, o) => Dc(s, e, t, o + 1));
    return () => r.forEach((s) => s());
  }
  const Oh = [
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
  ], Fi = [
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
  ], Ps = 128, vi = 960, Fh = 10, Lt = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: Ch,
    quaking: false
  }, ql = /* @__PURE__ */ new Set();
  function tw(n) {
    return ql.add(n), n({
      ...Lt
    }), () => void ql.delete(n);
  }
  const Yn = () => ql.forEach((n) => n({
    ...Lt
  }));
  function nw(n, e) {
    var _a;
    const t = n == null ? void 0 : n.micropolis;
    t && (Lt.melting = t.heatSteps > 0, Lt.rule = t.heatRule === 1 ? "eco" : "melt", Lt.flow = t.heatFlow, Lt.edges = ((_a = Fi.find((r) => r.wrap === t.heatWrap)) == null ? void 0 : _a.id) ?? "wrap", t.heatSteps > 0 && (Lt.steps = t.heatSteps), Yn());
  }
  const sa = (n, e, t) => Math.max(e, Math.min(t, Math.round(n)));
  function rw(n, e) {
    Lt.flow = sa(e, -Ps, Ps), n.micropolis.heatFlow = Lt.flow, Yn();
  }
  function sw(n, e) {
    Lt.edges = e, n.micropolis.heatWrap = Fi.find((t) => t.id === e).wrap, Yn();
  }
  function iw(n, e) {
    Lt.steps = sa(e, 1, Fh), Lt.melting && (n.micropolis.heatSteps = Lt.steps), Yn();
  }
  function ow(n, e, t) {
    Lt.offset = (Math.round(t) % vi + vi) % vi, Lt.melting && e && Nh(n, e, Lt.offset), Yn();
  }
  function Nh(n, e, t) {
    e.tileRotate && n.rotateMapTiles(e.tileRotate), e.tileRotate = t, gi = t ? e : null, t && n.rotateMapTiles(-t), n.render();
  }
  let gi = null;
  function aw(n) {
    gi && (gi.tileRotate = 0), gi = null;
    const e = n == null ? void 0 : n.micropolis;
    e && (e.heatSteps = 0), Lt.melting && (Lt.melting = false, Yn());
  }
  function lw(n, e, t) {
    const r = n.micropolis;
    Lt.rule = e, !Lt.melting && t && Nh(n, t, Lt.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = Lt.flow, r.heatWrap = Fi.find((s) => s.id === Lt.edges).wrap, r.heatSteps = Lt.steps, Lt.melting = true, n.render(), Yn();
  }
  function cw(n, e) {
    const t = n.micropolis;
    (e == null ? void 0 : e.tileRotate) && (n.rotateMapTiles(e.tileRotate), e.tileRotate = 0), gi = null, t.heatSteps = 0, Lt.melting = false, n.render(), Yn();
  }
  const uw = [
    1e4,
    1e5,
    1e6
  ], dw = 2e9;
  function Dh(n, e) {
    const t = n.micropolis, r = Math.max(0, Math.min(dw, Number(t.totalFunds) + Math.round(e)));
    return t.setFunds(r), n.render(), r;
  }
  const hw = 1e4;
  function fw(n, e = Math.random) {
    const t = Dh(n, hw), r = e() < 0.25;
    return r && n.micropolis.makeEarthquake(), {
      funds: t,
      quake: r
    };
  }
  const yi = /* @__PURE__ */ new Set(), Yl = /* @__PURE__ */ new Set();
  function pw(n) {
    return Yl.add(n), () => void Yl.delete(n);
  }
  function mw(n) {
    return yi.add(n), () => void yi.delete(n);
  }
  function vw(n) {
    Lt.quakeEnergy = sa(n, 1, 10), Yn();
  }
  function gw(n) {
    Lt.quakeSeconds = sa(n, 3, 30), Yn();
  }
  let ss = null;
  function yw() {
    ss == null ? void 0 : ss();
  }
  const bw = (n) => 2e3 + 400 * n, nd = 1023, rd = 20, ww = 44, kw = 56, _w = 2048, Sw = 4096;
  function xw(n, e = Math.random, t = setInterval, r = clearInterval, s = () => Date.now()) {
    const o = n.micropolis, l = n.mapData, u = Lt.quakeSeconds, d = 0.3 + 0.7 * (Lt.quakeEnergy - 1) / 9;
    if (Zb(u), Lt.quaking = true, Yn(), o.makeEarthquake(), yi.forEach((E) => E(bw(Lt.quakeEnergy))), !l) {
      const E = setTimeout(() => {
        ss = null, Lt.quaking = false, Yn();
      }, u * 1e3);
      return ss = () => {
        clearTimeout(E), ss = null, Lt.quaking = false, yi.forEach((B) => B(0)), Yn();
      }, 0;
    }
    const f = [];
    for (let E = 0; E < l.length; E++) (l[E] & nd) > rd && f.push(E);
    for (let E = f.length - 1; E > 0; E--) {
      const B = Math.floor(e() * (E + 1));
      [f[E], f[B]] = [
        f[B],
        f[E]
      ];
    }
    const m = 0.05, g = Array.from({
      length: Math.ceil(u / m)
    }, (E, B) => li(B * m, u)).reduce((E, B) => E + B, 0), y = (E) => {
      let B = 0;
      for (let C = 0; C * m < Math.min(E, u); C++) B += li(C * m, u);
      return d * (E >= u ? 1 : B / g);
    }, _ = s();
    let T = 0, v = -1, A;
    return ss = () => {
      r(A), ss = null, Lt.quaking = false, yi.forEach((E) => E(0)), Yn();
    }, A = t(() => {
      const E = (s() - _) / 1e3;
      if (E - v >= 0.8 && E < u) {
        v = E;
        const C = li(E, u);
        Yl.forEach((I) => I(C));
      }
      const B = Math.floor(f.length * y(E));
      for (; T < B; T++) {
        const C = f[T];
        if ((l[C] & nd) <= rd) continue;
        const I = e() < 0.15 + 0.3 * li(E, u);
        l[C] = I ? kw + Math.floor(e() * 8) | _w : ww + Math.floor(e() * 4) | Sw;
      }
      n.syncMapViews(), n.render(), E >= u && (r(A), ss = null, Lt.quaking = false, Yn());
    }, 100), Math.floor(f.length * d);
  }
  let Ga = false;
  function Tw() {
    if (!Ga) {
      if (on.get("sim.toggle-pause")) {
        Ga = true;
        return;
      }
      on.registerAll(Ew()), Ga = true;
    }
  }
  function Ew() {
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
            oneOf: Rc.filter((n) => !n.disabled).map((n) => n.id)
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
        enabled: Rn,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, s = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, l = t.WORLD_H, u = Rg(r.tool, r.x, r.y, (g, y) => g < 0 || y < 0 || g >= o || y >= l ? null : e.getTile(g, y) & 1023), d = e.doTool(Cg(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = Fg(t, d, r.tool, s, u);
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
        enabled: Xa,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...kr.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round(Zd(n))} steps a second`,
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
        enabled: Xa,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Vl.map((n) => ({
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
        enabled: Rn,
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
            oneOf: Pi.map((n) => n.id)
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
        enabled: Rn,
        run: (n) => {
          var _a;
          const e = (_a = n.simulator) == null ? void 0 : _a.micropolis, t = n.args, r = Eh[t.option];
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
            oneOf: jo.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Rn,
        run: (n) => {
          var _a;
          const e = (_a = n.simulator) == null ? void 0 : _a.micropolis, t = n.args, r = jo.find((s) => s.label.toLowerCase() === t.level);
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
        enabled: Rn,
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
        enabled: Tr,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % wr.length);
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
        enabled: Tr,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + wr.length - 1) % wr.length);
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
            oneOf: wr.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Xa,
        run: (n) => {
          const e = wr.findIndex((t) => t.id === n.args.set);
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
        enabled: Tr,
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
        enabled: Tr,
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
            oneOf: Oh.map((n) => n.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: Rn,
        run: (n) => lw(n.simulator, n.args.rule, n.tileRenderer)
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
        enabled: Rn,
        run: (n) => cw(n.simulator, n.tileRenderer)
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
        enabled: Rn,
        run: (n) => ow(n.simulator, n.tileRenderer, n.args.offset)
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
        enabled: Rn,
        run: (n) => ({
          handled: true,
          message: `Funds: $${Dh(n.simulator, n.args.amount).toLocaleString()}`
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
        enabled: Rn,
        run: (n) => {
          const e = fw(n.simulator);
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
        enabled: Rn,
        run: ({ simulator: n }) => {
          var _a;
          const e = n.micropolis, t = ((_a = n.micropolisengine) == null ? void 0 : _a.WORLD_H) ?? 100, r = Vl.map((s) => [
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
        enabled: Rn,
        run: (n) => ({
          handled: true,
          message: `${xw(n.simulator).toLocaleString()} tiles going`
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
        enabled: Rn,
        run: () => (yw(), {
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
        enabled: Rn,
        run: (n) => vw(n.args.energy)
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
        enabled: Rn,
        run: (n) => gw(n.args.seconds)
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
        enabled: Rn,
        run: (n) => rw(n.simulator, n.args.flow)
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
            oneOf: Fi.map((n) => n.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Rn,
        run: (n) => sw(n.simulator, n.args.edges)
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
        enabled: Rn,
        run: (n) => iw(n.simulator, n.args.steps)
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
        enabled: Tr,
        run: (n) => ro(n, -1, 0)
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
        enabled: Tr,
        run: (n) => ro(n, 1, 0)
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
        enabled: Tr,
        run: (n) => ro(n, 0, -1)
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
        enabled: Tr,
        run: (n) => ro(n, 0, 1)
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
        enabled: Tr,
        run: (n) => id(n, sd(n, 1.025))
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
        enabled: Tr,
        run: (n) => id(n, sd(n, 0.975))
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
        enabled: Rn,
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
        enabled: Rn,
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
  function Xa(n) {
    return !!n.simulator;
  }
  function Rn(n) {
    var _a;
    return !!((_a = n.simulator) == null ? void 0 : _a.micropolis);
  }
  function Tr(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function ro(n, e, t) {
    var _a;
    const { simulator: r, tileRenderer: s } = n;
    if (!r || !s) return;
    jr(s, false);
    const o = Es(s);
    if (o <= 0) return;
    const l = 48 * Number(((_a = n.args) == null ? void 0 : _a.scale) ?? 1);
    s.panBy(e * l / o, t * l / o), r.render();
  }
  function sd(n, e) {
    var _a;
    const t = Number((_a = n.args) == null ? void 0 : _a.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function id(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let so = re("road"), Ss = re(null), Ka = re(null), Ja = re(0), ti = re(0);
  const Xt = {
    get activeToolId() {
      return i(so);
    },
    get toolRevision() {
      return i(Ja);
    },
    setActiveTool(n) {
      var _a;
      ((_a = Oi[n]) == null ? void 0 : _a.disabled) || i(so) !== n && (i(so) === "query" && he.clearZoneStatus(), P(so, n, true), P(Ka, null), P(Ja, i(Ja) + 1), Vg(n));
    },
    get hoverTile() {
      return i(Ss);
    },
    get hoverRevision() {
      return i(ti);
    },
    setHoverTile(n) {
      var _a, _b2;
      if (n === null) {
        i(Ss) !== null && (P(Ss, null), P(ti, i(ti) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a = i(Ss)) == null ? void 0 : _a[0]) === e && ((_b2 = i(Ss)) == null ? void 0 : _b2[1]) === t || (P(Ss, [
        e,
        t
      ], true), P(ti, i(ti) + 1));
    },
    get lastToolFeedback() {
      return i(Ka);
    },
    setLastToolFeedback(n) {
      P(Ka, n, true);
    }
  }, Bh = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var Aw = J('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>'), Mw = J('<div class="renderer-problem svelte-1ogsnyu" role="alert"> </div>'), Pw = J("<!> <!>", 1);
  function Cw(n, e) {
    St(e, true);
    const t = {
      ...ta
    }, r = [
      {
        url: Bh,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], s = 16, o = 16;
    let l = re(null);
    const u = new xc("TileView.svelte:");
    let d = null, f = re(null);
    function m(O) {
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
    function g(O) {
      return O.addEventListener("wheel", pn, {
        passive: false
      }), {
        destroy: () => O.removeEventListener("wheel", pn)
      };
    }
    let y = re(0), _ = null, T = null, v = null, A = false, L = false, E = re(false), B = re(null), C = null, I = false, $ = false, V = re(false);
    function Y(O) {
      return O instanceof $l || O instanceof Bl || O instanceof lh ? O : null;
    }
    let _e3 = true, xe = 0, Ae = null, de = false, be = null;
    function ve(O, X) {
      if (!de || !be) return [
        O,
        X
      ];
      const we = O - be[0], Ce = X - be[1];
      return Math.abs(we) >= Math.abs(Ce) ? [
        O,
        be[1]
      ] : [
        be[0],
        X
      ];
    }
    function fe(O) {
      if (!de || !Z) return O;
      const X = O[0] - Z[0], we = O[1] - Z[1];
      return Math.abs(X) >= Math.abs(we) ? [
        O[0],
        Z[1]
      ] : [
        Z[0],
        O[1]
      ];
    }
    let D = re(false), j = [
      0,
      0
    ], Q = [
      0,
      0
    ], Z = [
      0,
      0
    ], Se = false, ye = false, F = false, ce = false, Te = false, K = false, z = 0.05, ue = null, Re = 1e3 / 60, Ue = [], ee = null, W = 0;
    const me = {};
    let te = null, Ie = null, Be = "";
    function Ze(O) {
      if (!i(l)) return [
        0,
        0
      ];
      const X = i(l).getBoundingClientRect();
      return [
        O.clientX - X.left,
        O.clientY - X.top
      ];
    }
    function ie(O) {
      !v || !i(E) || !C || (jr(v, false), j = Ze(O), de = O.ctrlKey, O.shiftKey !== i(D) && P(D, O.shiftKey, true), Xb(v, C, fe(j)), $t(), ut(), We());
    }
    let ke = 0, oe = 0;
    function Ye() {
      if (!i(l)) return {
        vx: 0,
        vy: 0
      };
      const O = i(l).getBoundingClientRect();
      return yg(j[0], j[1], O.width, O.height);
    }
    function We() {
      if (ke || !(I || i(E)) || !v) return;
      const O = Ye();
      !O.vx && !O.vy || (oe = performance.now(), ke = requestAnimationFrame(ze));
    }
    function ze(O) {
      if (ke = 0, !(I || i(E)) || !v) return;
      const X = Ye();
      if (de && i(E) && Z && (Math.abs(j[0] - Z[0]) >= Math.abs(j[1] - Z[1]) ? X.vy = 0 : X.vx = 0), !X.vx && !X.vy) return;
      const we = Math.min(0.05, Math.max(0, (O - oe) / 1e3));
      oe = O, jr(v, false);
      const Ce = Es(v);
      if (Ce > 0) {
        const ht = i(E) ? -1 : 1;
        v.panBy(ht * X.vx * we / Ce, ht * X.vy * we / Ce), i(E) ? C = v.viewport.screenToWorldTile(j) : (Q = Tt(), Xt.setHoverTile(Q), zt(Q[0], Q[1])), $t(), ut();
      }
      ke = requestAnimationFrame(ze);
    }
    function ct(O) {
      i(E) && (O && i(B) !== null && O.button !== i(B) || (P(E, false), P(B, null), C = null, window.removeEventListener("mousemove", ie), window.removeEventListener("mouseup", ct), ut()));
    }
    function lt() {
      window.addEventListener("mousemove", ie), window.addEventListener("mouseup", ct);
    }
    function le() {
      return {
        source: "keyboard",
        simulator: te,
        tileRenderer: v,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Le() {
      return Se || ye || F || ce;
    }
    function Xe(O) {
      const X = {};
      return Se && me.left != null && (X.left = O - me.left), ye && me.right != null && (X.right = O - me.right), F && me.up != null && (X.up = O - me.up), ce && me.down != null && (X.down = O - me.down), X;
    }
    function Je(O, X = performance.now()) {
      if (!v || !te || O <= 0) return false;
      const we = Xe(X);
      if (Object.keys(we).length === 0) return false;
      jr(v, false);
      const Ce = Es(v);
      if (Ce <= 0) return false;
      const { screenDx: ht, screenDy: ot } = mg(we, O, t);
      return ht === 0 && ot === 0 ? false : (v.panBy(ht / Ce, ot / Ce), $t(), ut(), true);
    }
    function it(O) {
      if (!Le() || !v || !te) {
        ee = null, W = 0;
        return;
      }
      ee = requestAnimationFrame(it);
      const X = W;
      W = O, !(X <= 0) && Je(Math.min((O - X) / 1e3, 0.05), O);
    }
    function Rt() {
      typeof window > "u" || ee === null && (W = 0, ee = requestAnimationFrame(it));
    }
    function De() {
      ee !== null && typeof window < "u" && (cancelAnimationFrame(ee), ee = null), W = 0;
    }
    function Fe(O) {
      Dt();
      const X = performance.now();
      me[O] = X, Je(1 / 60, X), Rt();
    }
    function ft(O) {
      delete me[O], Le() || De();
    }
    function qt(O) {
      Ue.indexOf(O) < 0 && Ue.push(O), ue === null && (ue = setInterval(an, Re));
    }
    function Mt(O) {
      O === null ? Ue = [] : Ue.indexOf(O) >= 0 && Ue.splice(Ue.indexOf(O), 1), Ue.length === 0 && ue !== null && (clearInterval(ue), ue = null);
    }
    function an() {
      if (!v || !te) return;
      const O = le();
      Te && on.dispatch("view.zoom-in", O), K && on.dispatch("view.zoom-out", O);
    }
    function $t() {
      const O = v == null ? void 0 : v.viewport;
      if (!O) return;
      const X = `${O.panX},${O.panY},${O.zoom},${O.screenWidth},${O.screenHeight},${O.screenZoomFactor}`;
      if (X === Be) return;
      Be = X;
      const we = v ? Es(v) : 0;
      we > 0 && he.setMapView(O.panX, O.panY, O.screenWidth / we, O.screenHeight / we), he.bumpMapCameraRevision();
    }
    Tw(), _t(() => {
      he.mapRevision, L && v && ut();
    });
    async function Kt(O) {
      var _a, _b2;
      const X = te == null ? void 0 : te.micropolisengine;
      if (!X || !te) return null;
      let we = [
        ...O
      ];
      for (; we.length && i(l); ) {
        const Ce = uh(i(l), {
          prefer: we
        });
        if (Ce == null) {
          console.warn(`TileView.svelte: this browser offers none of ${we.join(", ")}`);
          break;
        }
        try {
          return await Ce.renderer.initialize(i(l), Ce.context, te.mapData, te.mopData, X.WORLD_W, X.WORLD_H, s, o, r), {
            renderer: Ce.renderer,
            backend: Ce.backend,
            webglContext: Ce.webglContext
          };
        } catch (ht) {
          const ot = we.slice(we.indexOf(Ce.backend) + 1);
          console.warn(`TileView.svelte: the ${Ce.backend} renderer did not start${ot.length ? `, trying ${ot[0]}` : ""}:`, ht), (_b2 = (_a = Ce.renderer).destroy) == null ? void 0 : _b2.call(_a), we = ot, P(y, i(y) + 1), await xi();
        }
      }
      return null;
    }
    function pt(O, X, we) {
      v = O, T = X, _ = we, console.log(`TileView.svelte: using ${X} tile renderer`), mi.backend = X, mi.forced = d !== null, O.zoomMin = 1 / 64;
      const Ce = Y(O);
      Ce && (Ce.onNeedsRender = () => ut()), (O instanceof $l || O instanceof Bl) && (O.onFailure = (ht) => void dn(O, X, ht), O.failure !== null && dn(O, X, O.failure)), te && on.setDefaultContext({
        simulator: te,
        tileRenderer: O
      });
    }
    let Sn = false;
    async function dn(O, X, we) {
      var _a;
      if (!(Sn || O !== v)) {
        Sn = true;
        try {
          const Ce = qe(), ht = O.tileLayer;
          L = false, v = null, (_a = O.destroy) == null ? void 0 : _a.call(O);
          const ot = d ? [] : _o.slice(_o.indexOf(X) + 1);
          if (console.warn(`TileView.svelte: the ${X} renderer failed (${we})${ot.length ? `; moving to ${ot[0]}` : ""}`), !ot.length) {
            P(f, `The ${X} renderer stopped working: ${we}`);
            return;
          }
          P(y, i(y) + 1), await xi();
          const Jt = await Kt(ot);
          if (!Jt) {
            P(f, `The ${X} renderer stopped working, and no other would start. (${we})`), console.error(`TileView.svelte: no renderer would start after ${X} failed`);
            return;
          }
          pt(Jt.renderer, Jt.backend, Jt.webglContext), Jt.renderer.tileLayer = ht, Ce && (Jt.renderer.zoomTo(Ce.zoom), Jt.renderer.panTo(Ce.panX, Ce.panY)), L = true, Et(), ut(), je();
        } finally {
          Sn = false;
        }
      }
    }
    async function vn(O) {
      var _a;
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", O), te = O;
      const X = O;
      if (Bb(() => X.ticks), !te || !i(l)) return;
      if (A && v) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Et();
        return;
      }
      if (i(l) == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const we = m(new URLSearchParams(location.search).get("renderer"));
      d = we;
      const Ce = we ? [
        we
      ] : _o, ht = new URLSearchParams(location.search), ot = (bn, Nn) => {
        if (!ht.has(bn)) return Nn;
        const or = ht.get(bn);
        return or !== "0" && or !== "off" && or !== "false";
      }, Jt = ot("pointer", true), Nt = ot("ghost", false);
      _e3 = ot("ants", true);
      const Qt = te.micropolisengine;
      if (!Qt) return;
      const Zt = await Kt(Ce);
      if (!Zt || !i(l)) {
        const bn = we ? `?renderer=${we} was asked for, and this browser can't run it.` : "This browser offers none of WebGPU, WebGL 2 or a 2D canvas.";
        console.error(`TileView.svelte: no map renderer: ${bn}`), P(f, bn, true);
        return;
      }
      if (pt(Zt.renderer, Zt.backend, Zt.webglContext), P(V, Jt && Y(Zt.renderer) !== null, true), Nt) {
        const bn = Math.floor(Qt.WORLD_W / 2), Nn = Math.floor(Qt.WORLD_H / 2);
        sr = [
          {
            tileX: bn + 3,
            tileY: Nn - 1,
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
      if (L = true, Zt.renderer.panTo(Qt.WORLD_W * 0.5, Qt.WORLD_H * 0.5), Zt.renderer.zoomTo(1), Zt.renderer.tileLayer = 0, te.setTileSet(wv()), he.registerEarthquake((bn) => gn(bn)), he.registerMapCamera({
        get: qe,
        set: et
      }), he.registerMapPan((bn, Nn, or) => {
        or ? fn(bn, Nn) : (Dt(), v == null ? void 0 : v.panTo(bn, Nn), ut());
      }), A = true, Et(), je(), typeof document < "u") {
        const bn = () => {
          const Nn = document.hidden;
          te && te.setPaused(Nn), Nn || requestAnimationFrame(() => {
            Et(), ut();
          });
        };
        document.addEventListener("visibilitychange", bn);
      }
      const Wn = (_a = i(l)) == null ? void 0 : _a.parentElement;
      Wn && typeof ResizeObserver < "u" ? (Ie = new ResizeObserver((bn) => {
        requestAnimationFrame(Et);
      }), Ie.observe(Wn), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Et)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Ft), requestAnimationFrame(Et));
    }
    function ut() {
      if (!L || !v || !te || !te.syncMapViews()) return;
      v.mapData = te.mapData, v.mopData = te.mopData;
      const O = Y(v);
      O && Qe(O);
      try {
        const X = $n();
        X && (v.panX += X[0], v.panY += X[1]), v.render(), X && (v.panX -= X[0], v.panY -= X[1]), $t(), O && O.animating() && !xe && (xe = requestAnimationFrame(() => {
          xe = 0, ut();
        }));
      } catch (X) {
        u.report(`render failed: ${X instanceof Error ? X.message : String(X)}`);
      }
    }
    let hn = 0, Mn = 0, xn = 0, Bn = 0;
    function gn(O = 600) {
      if (O <= 0) {
        hn = 0;
        return;
      }
      hn = performance.now(), Mn = Ph(O), xn = Rh(O), Bn || (Bn = requestAnimationFrame(Pt));
    }
    function Pt() {
      Bn = 0, v && Xt.hoverTile !== null && !i(E) && (Q = Tt(), Xt.setHoverTile(Q), I && zt(Q[0], Q[1])), ut(), performance.now() - hn < xn * 1e3 && (Bn = requestAnimationFrame(Pt));
    }
    let $e = 0;
    function Dt() {
      $e && cancelAnimationFrame($e), $e = 0;
    }
    function fn(O, X) {
      if (!v) return;
      Dt();
      const we = v.panX, Ce = v.panY, ht = Es(v) || 1, ot = Math.hypot(O - we, X - Ce) * ht / Math.max(1, Math.min(v.viewport.screenWidth, v.viewport.screenHeight)), Jt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(ot))), Nt = performance.now(), Qt = () => {
        if (!v) return;
        const Zt = Math.min(1, (performance.now() - Nt) / Jt), Wn = Zt < 0.5 ? 4 * Zt * Zt * Zt : 1 - (-2 * Zt + 2) ** 3 / 2;
        v.panTo(we + (O - we) * Wn, Ce + (X - Ce) * Wn), ut(), $e = Zt < 1 ? requestAnimationFrame(Qt) : 0;
      };
      $e = requestAnimationFrame(Qt);
    }
    function Tt() {
      const O = v.viewport.screenToWorldTile(j), X = $n();
      return X ? [
        O[0] + X[0],
        O[1] + X[1]
      ] : O;
    }
    function $n() {
      if (!hn || !v) return null;
      const O = (performance.now() - hn) / 1e3;
      if (O >= xn) return hn = 0, null;
      const X = Es(v), we = Ih(O, Mn, 0, xn);
      return X <= 0 || !we ? null : [
        we[0] / X,
        we[1] / X
      ];
    }
    let sr = [], ir = [];
    function pr(O, X = []) {
      sr = O, ir = X, ut();
    }
    function N() {
      return i(V);
    }
    let G = false;
    function Me(O) {
      G = O, ut();
    }
    function Ge() {
      return Y(v) !== null;
    }
    function Qe(O) {
      var _a;
      const X = O.overlays;
      X.sprites = Eb(Ei(), {
        worldPixelToDevice: (Nt, Qt) => O.worldPixelToDevice(Nt, Qt),
        devicePixelsPerTile: () => O.devicePixelsPerTile(),
        tileWidth: s
      });
      const we = sr.map((Nt) => ({
        march: 8,
        ...Nt
      })), Ce = Xt.hoverTile, ht = Xt.activeToolId;
      if (Ce && !i(E) && !i(D)) {
        const Nt = $o(Ce[0], Ce[1], ht), Zt = (((_a = Oi[ht]) == null ? void 0 : _a.cost) ?? 0) > he.totalFunds ? sv : {};
        X.tileCursors = [
          ...we,
          {
            tileX: Nt.x,
            tileY: Nt.y,
            tilesW: Nt.w,
            tilesH: Nt.h,
            tool: ht,
            pressed: $,
            ...$ ? {
              throb: 1
            } : {},
            ..._e3 ? {
              march: 8
            } : {},
            ...Zt
          }
        ];
      } else X.tileCursors = we;
      const ot = O.backingStoreScale(), Jt = ir.map((Nt) => ({
        ...Nt,
        x: Nt.x * ot,
        y: Nt.y * ot
      }));
      X.pointers = i(V) && Ce && !G ? [
        ...Jt,
        {
          x: j[0] * ot,
          y: j[1] * ot,
          shape: i(E) ? "hand" : i(D) ? "open-hand" : "arrow"
        }
      ] : Jt;
    }
    _t(() => {
      Ei(), _r(() => {
        Y(v) && ut();
      });
    });
    function qe() {
      return v ? {
        panX: v.panX,
        panY: v.panY,
        zoom: v.zoom
      } : null;
    }
    function et(O) {
      v && (v.zoomTo(O.zoom), v.panTo(O.panX, O.panY), ut());
    }
    function rt() {
      return v && jr(v, false), (v == null ? void 0 : v.viewport) ?? null;
    }
    function Et() {
      if (!i(l) || !v) return;
      const O = i(l).getBoundingClientRect(), X = O.width, we = O.height, Ce = window.devicePixelRatio || 1, ht = Math.round(X * Ce), ot = Math.round(we * Ce);
      if (i(l).width !== ht || i(l).height !== ot || ht < 100 || ot < 100) {
        const Jt = Math.max(ht, 100), Nt = Math.max(ot, 100);
        if (i(l).width = Jt, i(l).height = Nt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${i(l).width}x${i(l).height}`), _ && _.viewport(0, 0, i(l).width, i(l).height), T === "canvas") {
          const Zt = i(l).getContext("2d");
          Zt && (v.context = Zt);
        }
        const Qt = X > 0 ? i(l).width / X : Ce;
        v.setScreenSize(X, we, Qt, true), ut();
      } else {
        const Jt = X > 0 ? i(l).width / X : Ce;
        v.setScreenSize(X, we, Jt, true), ut();
      }
    }
    function dt(O) {
      j = Ze(O), de = O.ctrlKey, O.shiftKey !== i(D) && P(D, O.shiftKey, true), v != null && (jr(v, false), Q = Tt(), Xt.setHoverTile(Q));
    }
    function zt(O, X) {
      if (!(te == null ? void 0 : te.micropolis)) return;
      Ae || (be = [
        Math.floor(O),
        Math.floor(X)
      ]);
      const [we, Ce] = ve(Math.floor(O), Math.floor(X));
      if ((Ae == null ? void 0 : Ae[0]) === we && Ae[1] === Ce) return;
      const ht = Xt.activeToolId, ot = Ae ? Jg(Ae, [
        we,
        Ce
      ], Ig(ht)) : [
        [
          we,
          Ce
        ]
      ];
      if (Ae = [
        we,
        Ce
      ], !ot.length) return;
      const Jt = te;
      (async () => {
        let Nt = false, Qt = null;
        for (const [Zt, Wn] of ot) {
          const bn = await on.dispatch("tool.apply", {
            source: "pointer",
            simulator: Jt,
            tileRenderer: v,
            args: {
              tool: ht,
              x: Zt,
              y: Wn
            }
          });
          bn.message ? Qt = bn.message : bn.handled !== false && (Nt = true);
        }
        Xt.setLastToolFeedback(Nt ? null : Qt), Nt ? Hg(ht) : Qt && kh(), he.poke.bumpMap();
      })();
    }
    function b(O) {
      return O === 1 || O === 2 && !e.onpie;
    }
    function yt(O) {
      return i(D) || b(O.button) || O.button === 0 && O.shiftKey;
    }
    function Ke(O) {
      if (v) {
        if (Dt(), dt(O), O.button === 2 && e.onpie && !O.shiftKey) {
          O.preventDefault(), e.onpie(O.clientX, O.clientY);
          return;
        }
        if (yt(O)) {
          O.preventDefault(), jr(v, false), P(E, true), P(B, O.button, true), Z = j, v.panX, v.panY, C = v.viewport.screenToWorldTile(j), lt();
          return;
        }
        O.button === 0 && (Ae = null, I = true, $ = true, zt(Q[0], Q[1]), ut());
      }
    }
    function st(O) {
      v && (dt(O), !i(E) && (I && O.buttons & 1 && (zt(Q[0], Q[1]), We()), Y(v) && ut()));
    }
    function bt(O) {
      i(E) && ct(O), O.button === 0 && (I = false, $ = false, Ae = null, ut());
    }
    function mt(O) {
      if (!te || !te.micropolis || !v || !te) return;
      const X = O.key;
      if (X === "Shift" && (P(D, true), ut()), X === "Control" && (de = true), X.length === 1 && !O.ctrlKey && !O.metaKey && !O.altKey) {
        const we = Pg[X.toLowerCase()];
        if (we) {
          Xt.setActiveTool(we);
          return;
        }
      }
      switch (X) {
        case " ":
          O.preventDefault(), on.dispatchShortcut(Gu(O), Ct(O));
          break;
        case "ArrowLeft":
          Se || (Se = true, Fe("left"));
          break;
        case "ArrowRight":
          ye || (ye = true, Fe("right"));
          break;
        case "ArrowUp":
          F || (F = true, Fe("up"));
          break;
        case "ArrowDown":
          ce || (ce = true, Fe("down"));
          break;
        case ",":
          Te || (Te = true, on.dispatch("view.zoom-in", le()), qt(X));
          break;
        case ".":
          K || (K = true, on.dispatch("view.zoom-out", le()), qt(X));
          break;
        case "+":
          O.preventDefault(), on.dispatch("tile-layer.next", Ct(O));
          break;
        case "_":
          O.preventDefault(), on.dispatch("tile-layer.previous", Ct(O));
          break;
        default:
          on.dispatchShortcut(Gu(O), Ct(O));
          break;
      }
    }
    function Ct(O, X = {}) {
      return {
        source: "keyboard",
        event: O,
        target: O.target,
        simulator: te,
        tileRenderer: v,
        tileLayersLength: r.length,
        args: X
      };
    }
    function yn(O) {
      const X = O.key;
      switch (X === "Shift" && (P(D, false), ut()), X === "Control" && (de = false), X) {
        case "ArrowLeft":
          Se = false, ft("left");
          break;
        case "ArrowRight":
          ye = false, ft("right");
          break;
        case "ArrowDown":
          ce = false, ft("down");
          break;
        case "ArrowUp":
          F = false, ft("up");
          break;
        case ",":
          Te = false, Mt(X);
          break;
        case ".":
          K = false, Mt(X);
          break;
      }
    }
    function pn(O) {
      if (!v || !te) return;
      O.preventDefault(), O.stopPropagation();
      const we = 1 + (O.deltaY > 0 ? -z : z);
      v.zoomBy(we), te.render();
    }
    function Un(O) {
      te && te.setTileSet(O);
    }
    function vt(O) {
      !v || !te || (v.tileLayer = O, te.render());
    }
    function je() {
      i(l) && document.activeElement !== i(l) && i(l).focus();
    }
    function It(O) {
      if (O.rotationRate) {
        const { alpha: X, beta: we, gamma: Ce } = O.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${O} alpha: ${X} beta: ${we} gamma: ${Ce}`);
      }
    }
    Sr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", It, false), i(l))) {
        const O = i(l);
        O.addEventListener("mouseenter", () => {
          O.focus();
        });
      }
    }), vc(() => {
      if (console.log("TileView.svelte: onDestroy"), Mt(null), De(), typeof window < "u") {
        if (window.removeEventListener("mousemove", ie), window.removeEventListener("mouseup", ct), window.removeEventListener("devicemotion", It), i(l)) {
          const O = i(l);
          O.removeEventListener("wheel", pn), O.removeEventListener("mouseenter", () => {
            O.focus();
          });
        }
        window.removeEventListener("resize", Ft);
      }
      A = false, L = false, v = null, Ie && (Ie.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Ft() {
      requestAnimationFrame(Et);
    }
    var Tn = {
      initialize: vn,
      render: ut,
      shake: gn,
      setRemoteCursors: pr,
      drawsPointer: N,
      liftPointer: Me,
      drawsOverlays: Ge,
      getView: qe,
      setView: et,
      getMapViewport: rt,
      trackMouse: dt,
      onmousedown: Ke,
      onmousemove: st,
      onmouseup: bt,
      onkeydown: mt,
      onkeyup: yn,
      onwheel: pn,
      setTileSet: Un,
      setTileLayer: vt,
      refocusCanvas: je
    }, Yt = Pw(), Bt = kt(Yt);
    ov(Bt, () => i(y), (O) => {
      var X = Aw();
      let we;
      tr(X, (Ce) => g == null ? void 0 : g(Ce)), kn(X, (Ce) => P(l, Ce), () => i(l)), pe((Ce) => we = Ut(X, "", we, Ce), [
        () => ({
          cursor: i(V) ? "none" : Og(Xt.activeToolId, i(E), i(D))
        })
      ]), se("mousedown", X, Ke), se("mousemove", X, st), se("mouseup", X, bt), se("keydown", X, mt), se("keyup", X, yn), An("mouseleave", X, () => {
        i(E) || (I = false, $ = false, Ae = null, Xt.setHoverTile(null), ut());
      }), se("contextmenu", X, (Ce) => Ce.preventDefault()), H(O, X);
    });
    var nn = x(Bt, 2);
    {
      var er = (O) => {
        var X = Mw(), we = S(X, true);
        w(X), pe(() => ne(we, i(f))), H(O, X);
      };
      Pe(nn, (O) => {
        i(f) && O(er);
      });
    }
    return H(n, Yt), xt(Tn);
  }
  _n([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Gl = "micropolis-tools-shown", Xl = "micropolis-tools-width", Hr = 110, $h = 360;
  function Lw() {
    var _a;
    try {
      return ((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Gl)) !== "0";
    } catch {
      return true;
    }
  }
  function Rw() {
    var _a;
    try {
      const n = Number((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Xl));
      return Number.isFinite(n) && n > 0 ? Math.max(Hr, Math.min($h, n)) : null;
    } catch {
      return null;
    }
  }
  const En = Ht({
    shown: Lw(),
    width: Rw()
  });
  function As(n) {
    En.width = n === null ? null : Math.round(Math.max(Hr, Math.min($h, n)));
    try {
      En.width === null ? localStorage.removeItem(Xl) : localStorage.setItem(Xl, String(En.width));
    } catch {
    }
  }
  function So() {
    En.shown = !En.shown;
    try {
      En.shown ? localStorage.removeItem(Gl) : localStorage.setItem(Gl, "0");
    } catch {
    }
  }
  let Uh = null;
  function od(n) {
    Uh = n;
  }
  function ad(n, e) {
    Uh == null ? void 0 : Uh(n, e);
  }
  var Iw = J('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Ow = J('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Kl(n, e) {
    St(e, true);
    let t = Ot(e, "ghosts", 19, () => []), r = Ot(e, "linger", 3, 240), s = re(Ht([])), o = re(0), l = null, u = 0;
    _t(() => {
      const _ = e.value, T = t();
      if (l !== null && l !== _) {
        const v = performance.now(), A = [
          l,
          ...T
        ].filter((E) => E !== _), L = _r(() => i(s).filter((E) => v - E.at < r()));
        P(s, [
          ...L,
          ...A.map((E) => ({
            text: E,
            at: v,
            id: u++
          }))
        ], true);
      }
      l = _;
    }), _t(() => {
      if (!i(s).length) return;
      let _ = requestAnimationFrame(function T(v) {
        P(o, v, true), i(s).some((A) => v - A.at < r()) ? _ = requestAnimationFrame(T) : P(s, [], true);
      });
      return () => cancelAnimationFrame(_);
    });
    const d = (_) => Math.max(0, 1 - (i(o) - _.at) / r());
    var f = Ow(), m = S(f);
    tt(m, 17, () => i(s), (_) => _.id, (_, T) => {
      var v = Iw();
      let A;
      var L = S(v, true);
      w(v), pe((E) => {
        A = Ut(v, "", A, E), ne(L, i(T).text);
      }, [
        () => ({
          "--fade": d(i(T))
        })
      ]), H(_, v);
    });
    var g = x(m, 2), y = S(g, true);
    w(g), w(f), pe(() => ne(y, e.value)), H(n, f), xt();
  }
  var Fw = J('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Nw(n, e) {
    St(e, true);
    let t = Ot(e, "monthNames", 3, cg), r = Ot(e, "linger", 3, 240), s = null;
    const o = ge(() => {
      const m = {
        month: e.month,
        year: e.year
      }, g = s ? ug(s, m) : {
        months: [],
        years: []
      };
      return s = m, g;
    }), l = (m) => t()[(m % 12 + 12) % 12] ?? "";
    var u = Fw(), d = S(u);
    {
      let m = ge(() => l(e.month)), g = ge(() => i(o).months.map(l));
      Kl(d, {
        get value() {
          return i(m);
        },
        get ghosts() {
          return i(g);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = x(d, 2);
    {
      let m = ge(() => String(e.year)), g = ge(() => i(o).years.map(String));
      Kl(f, {
        get value() {
          return i(m);
        },
        get ghosts() {
          return i(g);
        },
        get linger() {
          return r();
        }
      });
    }
    w(u), H(n, u), xt();
  }
  var Dw = J('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Bw = J('<div data-panel-body="demand"></div>');
  function Wh(n, e) {
    St(e, true);
    let t = Ot(e, "compact", 3, false);
    const r = ge(() => {
      var _a, _b2;
      he.demandR, he.demandC, he.demandI, he.cityTime;
      const u = ((_b2 = (_a = he.attachedSimulator) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = Bw();
    let o;
    tt(s, 21, () => i(r), (l) => l.key, (l, u) => {
      var d = Dw();
      ae(d, "aria-valuemin", -100), ae(d, "aria-valuemax", 100);
      var f = S(d), m = S(f);
      let g;
      cn(2), w(f);
      var y = x(f, 2), _ = S(y, true);
      w(y), w(d), pe((T, v) => {
        ae(d, "aria-label", `${i(u).name ?? ""} demand`), ae(d, "aria-valuenow", T), g = Ut(m, "", g, v), ne(_, i(u).key);
      }, [
        () => Math.round(i(u).value * 100),
        () => ({
          background: i(u).colour,
          height: `${Math.abs(i(u).value) * 50}%`,
          bottom: i(u).value >= 0 ? "50%" : `${50 - Math.abs(i(u).value) * 50}%`
        })
      ]), H(l, d);
    }), w(s), pe(() => o = nt(s, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), H(n, s), xt();
  }
  const Vo = Ht({
    open: false
  });
  function zh() {
    Vo.open = !Vo.open;
  }
  const zn = Ht({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function ni() {
    zn.text = "";
  }
  function cr(n, e) {
    let t = e;
    const r = () => {
      const s = n.getBoundingClientRect();
      zn.text = t, zn.x = s.left + s.width / 2, zn.y = s.bottom + 6, zn.below = s.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", ni), n.addEventListener("pointerdown", ni), {
      update(s) {
        t = s, zn.text && r();
      },
      destroy() {
        n.removeEventListener("pointerenter", r), n.removeEventListener("pointerleave", ni), n.removeEventListener("pointerdown", ni), ni();
      }
    };
  }
  const Jl = [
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
  ], $w = (n) => typeof n == "string" && Jl.includes(n), jh = "micropolis-stack", Ms = 220, Uw = 640;
  function Ql() {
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
  function Hh(n) {
    const e = Ql();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), s = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !$w(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const l = typeof o.height == "number" ? Gh(o.height) : void 0, u = {
        panel: o.panel,
        open: !!o.open
      };
      l !== void 0 && (u.height = l), o.folded === true && (u.folded = true), s.push(u);
    }
    return Jl.forEach((o, l) => {
      if (r.has(o)) return;
      const u = Jl.slice(0, l).reverse().find((f) => r.has(f)), d = u ? s.findIndex((f) => f.panel === u) + 1 : s.length;
      s.splice(d, 0, {
        panel: o,
        open: false
      }), r.add(o);
    }), {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? Vh(t.width) : e.width,
      entries: s
    };
  }
  const Vh = (n) => Math.round(Math.max(Ms, Math.min(Uw, n))), qh = 40, Yh = 2e3, Gh = (n) => Math.round(Math.max(qh, Math.min(Yh, n)));
  function Ww() {
    var _a;
    try {
      const n = (_a = globalThis.localStorage) == null ? void 0 : _a.getItem(jh);
      return n ? Hh(JSON.parse(n)) : Ql();
    } catch {
      return Ql();
    }
  }
  const wt = Ht(Ww()), qo = Ht({
    panel: null,
    at: 0
  });
  function Zr() {
    var _a;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(jh, JSON.stringify(wt));
    } catch {
    }
  }
  function ia(n) {
    return wt.entries.find((e) => e.panel === n);
  }
  function Ci(n, e) {
    const t = ia(n);
    t && (t.open = e, Zr());
  }
  function ld(n, e) {
    const t = ia(n);
    t && (e ? t.folded = true : delete t.folded, Zr());
  }
  function Qa(n) {
    const e = ia(n);
    e && Ci(n, !e.open);
  }
  function Zl(n, e) {
    const t = wt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < wt.entries.length; r += e) if (wt.entries[r].open) return r;
    return -1;
  }
  function cd(n, e) {
    const t = wt.entries.findIndex((o) => o.panel === n), r = Zl(n, e);
    if (t < 0 || r < 0) return;
    const [s] = wt.entries.splice(t, 1);
    wt.entries.splice(r, 0, s), Zr();
  }
  function as(n, e) {
    const t = ia(n);
    t && (e === null ? delete t.height : t.height = Gh(e), Zr());
  }
  function ud(n, e) {
    const t = wt.entries.findIndex((s) => s.panel === n);
    if (t < 0) return;
    const [r] = wt.entries.splice(t, 1);
    e === "top" ? wt.entries.unshift(r) : wt.entries.push(r), Zr();
  }
  function xo(n) {
    wt.shown = n, Zr();
  }
  function io(n) {
    wt.width = Vh(n), Zr();
  }
  function Ws(n) {
    wt.shown = true, Ci(n, true), qo.panel = n, qo.at = Date.now();
  }
  let ec = null;
  function dd(n) {
    ec = n;
  }
  let is = null;
  const hd = () => JSON.stringify({
    shown: wt.shown,
    entries: wt.entries
  });
  function zw(n, e) {
    if (is && is.key === n && is.after === hd()) {
      const o = is;
      if (is = null, !o.shown) xo(false);
      else if (o.opened.length) for (const l of o.opened) Ci(l, false);
      else ec == null ? void 0 : ec.set(o.scroll);
      return;
    }
    const t = wt.shown, r = (ec == null ? void 0 : ec.get()) ?? 0, s = e.filter((o) => {
      var _a;
      return !((_a = wt.entries.find((l) => l.panel === o)) == null ? void 0 : _a.open);
    });
    for (const o of e) Ws(o);
    is = {
      key: n,
      shown: t,
      opened: s,
      scroll: r,
      after: hd()
    };
  }
  function jw() {
    is = null;
  }
  const Hw = () => JSON.stringify(wt, null, 2);
  function Vw(n) {
    const e = Hh(JSON.parse(n));
    Object.assign(wt, e), Zr();
  }
  const Xh = [
    "road",
    "police",
    "fire"
  ], qw = {
    road: 0,
    police: 1,
    fire: 2
  }, Yw = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let ms = null, Br = re(false), Ni = re(0);
  function Di() {
    var _a;
    return ((_a = he.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
  }
  function Kh() {
    he.budgetRevision, he.totalFunds, he.cityTax;
    const n = Di(), e = (d) => {
      if (!n) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = n[`${d}Percent`], m = Number(n[`${d}Fund`]);
      return {
        percent: f,
        requested: m,
        granted: Math.floor(m * f)
      };
    }, t = e("road"), r = e("police"), s = e("fire"), o = n ? Number(n.taxFund) : 0, l = n ? Number(n.totalFunds) : 0, u = o - t.granted - r.granted - s.granted;
    return {
      tax: (n == null ? void 0 : n.cityTax) ?? 0,
      road: t,
      police: r,
      fire: s,
      collected: o,
      cashFlow: u,
      previous: l - (i(Br) ? u : 0),
      current: l,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: i(Br)
    };
  }
  function Bc(n) {
    Di() && (he.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), tn(Ni));
  }
  function Jh(n, e) {
    const t = Di();
    t && (t.setFundingPercent(qw[n], Math.max(0, Math.min(1, e))), tn(Ni));
  }
  function Gw(n) {
    Di() && (he.poke.setAutoBudget(n), tn(Ni));
  }
  function Xw() {
    const n = he.attachedSimulator;
    n && ms && !ms.wasPaused && n.setPaused(false), he.syncFromEngine();
  }
  function Qh() {
    i(Br) && (P(Br, false), he.clearBudgetModalRequest(), Xw(), ms = null, tn(Ni));
  }
  function Kw() {
    if (!(!i(Br) || !ms)) {
      Bc(ms.tax);
      for (const n of Xh) Jh(n, ms.percents[n]);
      Qh();
    }
  }
  function Jw() {
    const n = Di(), e = he.attachedSimulator;
    !n || !e || (i(Br) || (ms = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), P(Br, true), queueMicrotask(() => {
      i(Br) && (e.setPaused(true), he.syncFromEngine());
    }), tn(Ni));
  }
  function Qw() {
    return he.registerBudgetWait(Jw), () => he.registerBudgetWait(null);
  }
  function Zw() {
    return i(Br);
  }
  var e0 = J('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), t0 = J('<div class="hud-feedback svelte-15fxgtu"> </div>'), n0 = J('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function r0(n, e) {
    St(e, true);
    const t = ge(() => he.totalFunds), r = ge(() => `${he.cityMonth}/${he.cityYear} \xB7 ${he.cityName || "Micropolis"}`), s = ge(() => he.simPaused ? "Paused" : Vs(he.speedId).label), o = ge(() => `Tax: ${he.cityTax}%`);
    let l = re(null), u = re(null), d = re(false);
    const f = (ee, W) => {
      const me = W == null ? void 0 : W.getBoundingClientRect();
      return !!me && ee.clientX >= me.left && ee.clientX <= me.right && ee.clientY >= me.top && ee.clientY <= me.bottom;
    };
    _t(() => {
      const ee = (W) => {
        P(d, f(W, i(l)) || i(y) !== null, true);
      };
      return addEventListener("pointermove", ee, {
        passive: true
      }), () => removeEventListener("pointermove", ee);
    });
    const m = (...ee) => zw(`hud-${ee.join("+")}`, ee), g = 240;
    let y = re(null);
    const _ = (ee) => ee === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: kr.length - 1
    }, T = (ee) => ee === "tax" ? he.cityTax : Math.max(0, kr.findIndex((W) => W.id === he.speedId));
    function v(ee, W) {
      if (ee === "tax") W !== he.cityTax && Bc(W);
      else {
        const me = kr[W];
        me && me.id !== he.speedId && on.dispatch(`sim.speed.${me.id}`, {
          source: "panel"
        });
      }
    }
    const A = ge(() => i(y) ? T(i(y).kind) : 0), L = ge(() => {
      var _a;
      return i(y) ? i(y).kind === "tax" ? `${i(A)}%` : ((_a = kr[i(A)]) == null ? void 0 : _a.label) ?? "" : "";
    });
    function E(ee, W) {
      if (ee.button !== 0) return;
      ee.preventDefault();
      const me = ee.currentTarget;
      me.setPointerCapture(ee.pointerId);
      const { min: te, max: Ie } = _(W), Be = T(W), Ze = me.getBoundingClientRect(), ie = Math.max(4, Math.min(innerWidth - g - 4, ee.clientX - (Be - te) / (Ie - te) * g));
      P(y, {
        kind: W,
        left: ie,
        top: Ze.bottom + 6,
        startX: ee.clientX,
        start: Be,
        dragging: true,
        moved: false
      }, true);
    }
    function B(ee) {
      var _a;
      if (!((_a = i(y)) == null ? void 0 : _a.dragging)) return;
      const { min: W, max: me } = _(i(y).kind);
      Math.abs(ee.clientX - i(y).startX) > 3 && (i(y).moved = true);
      const te = Math.max(W, Math.min(me, Math.round(i(y).start + (ee.clientX - i(y).startX) / g * (me - W))));
      v(i(y).kind, te);
    }
    function C() {
      if (!i(y)) return;
      const { kind: ee, moved: W } = i(y);
      P(y, null), W || m(ee === "tax" ? "budget" : "speed");
    }
    function I(ee) {
      var _a;
      !i(y) || i(y).dragging || ((_a = ee.target) == null ? void 0 : _a.closest(".scrub, .hud-tax, .hud-speed")) || P(y, null);
    }
    function $(ee) {
      if (!i(y)) return;
      if (ee.key === "Escape") {
        P(y, null);
        return;
      }
      const W = ee.key === "ArrowRight" || ee.key === "ArrowUp" ? 1 : ee.key === "ArrowLeft" || ee.key === "ArrowDown" ? -1 : 0;
      if (!W) return;
      ee.preventDefault(), ee.stopPropagation();
      const { min: me, max: te } = _(i(y).kind);
      v(i(y).kind, Math.max(me, Math.min(te, T(i(y).kind) + W)));
    }
    var V = n0();
    An("pointerdown", Jr, I), An("keydown", Jr, $, true);
    let Y;
    var _e3 = S(V), xe = S(_e3), Ae = S(xe);
    {
      let ee = ge(() => `$${i(t).toLocaleString()}`);
      Kl(Ae, {
        get value() {
          return i(ee);
        }
      });
    }
    w(xe), tr(xe, (ee, W) => cr == null ? void 0 : cr(ee, W), () => "Money: click to see the Budget; click again to put it away");
    var de = x(xe, 2), be = S(de), ve = S(be);
    Nw(ve, {
      get month() {
        return he.cityMonth;
      },
      get year() {
        return he.cityYear;
      }
    }), w(be), tr(be, (ee, W) => cr == null ? void 0 : cr(ee, W), () => "The date: click to see the Graphs; click again to put them away");
    var fe = x(be, 2), D = S(fe, true);
    w(fe), tr(fe, (ee, W) => cr == null ? void 0 : cr(ee, W), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), w(de), w(_e3);
    var j = x(_e3, 2), Q = S(j), Z = S(Q);
    Wh(Z, {
      compact: true
    }), w(Q), tr(Q, (ee, W) => cr == null ? void 0 : cr(ee, W), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Se = x(Q, 2), ye = S(Se, true);
    w(Se), tr(Se, (ee, W) => cr == null ? void 0 : cr(ee, W), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var F = x(Se, 2);
    let ce;
    var Te = S(F, true);
    w(F), tr(F, (ee, W) => cr == null ? void 0 : cr(ee, W), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var K = x(F, 2);
    kn(K, (ee) => P(u, ee), () => i(u)), tr(K, (ee, W) => cr == null ? void 0 : cr(ee, W), () => "Keys and help (or press ?)"), w(j);
    var z = x(j, 2);
    {
      var ue = (ee) => {
        const W = ge(() => _(i(y).kind));
        var me = e0();
        let te;
        var Ie = S(me), Be = S(Ie), Ze = S(Be, true);
        w(Be);
        var ie = x(Be), ke = S(ie, true);
        w(ie), w(Ie);
        var oe = x(Ie, 2);
        Wt(oe);
        var Ye = x(oe, 2), We = S(Ye), ze = S(We, true);
        w(We);
        var ct = x(We), lt = S(ct, true);
        w(ct), w(Ye), w(me), pe(() => {
          ae(me, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), te = Ut(me, "", te, {
            left: `${i(y).left ?? ""}px`,
            top: `${i(y).top ?? ""}px`,
            width: "240px"
          }), ne(Ze, i(y).kind === "tax" ? "Tax" : "Speed"), ne(ke, i(L)), ae(oe, "min", i(W).min), ae(oe, "max", i(W).max), jn(oe, i(A)), ae(oe, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), ne(ze, i(y).kind === "tax" ? "lower" : "slower"), ne(lt, i(y).kind === "tax" ? "higher" : "faster");
        }), se("input", oe, (le) => i(y) && v(i(y).kind, Number(le.currentTarget.value))), H(ee, me);
      };
      Pe(z, (ee) => {
        i(y) && ee(ue);
      });
    }
    var Re = x(z, 2);
    {
      var Ue = (ee) => {
        var W = t0(), me = S(W, true);
        w(W), pe(() => ne(me, Xt.lastToolFeedback)), H(ee, W);
      };
      Pe(Re, (ee) => {
        Xt.lastToolFeedback && ee(Ue);
      });
    }
    w(V), kn(V, (ee) => P(l, ee), () => i(l)), pe(() => {
      Y = nt(V, 1, "game-hud svelte-15fxgtu", null, Y, {
        "beside-toggle": !En.shown,
        "see-through": i(d)
      }), ae(de, "title", i(r)), ne(D, he.cityName || "Micropolis"), ne(ye, i(o)), ce = nt(F, 1, "hot hud-speed svelte-15fxgtu", null, ce, {
        paused: he.simPaused
      }), ne(Te, i(s));
    }), se("click", xe, () => m("budget")), se("click", be, () => m("graph")), se("click", fe, () => m("evaluation")), se("click", Q, () => m("demand")), se("pointerdown", Se, (ee) => E(ee, "tax")), se("pointermove", Se, B), se("pointerup", Se, C), An("pointercancel", Se, C), se("pointerdown", F, (ee) => E(ee, "speed")), se("pointermove", F, B), se("pointerup", F, C), An("pointercancel", F, C), se("click", K, function(...ee) {
      zh == null ? void 0 : zh.apply(this, ee);
    }), H(n, V), xt();
  }
  _n([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const s0 = [
    {
      title: "Tools",
      rows: Lc.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: vh(e)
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
  var i0 = J('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), o0 = J('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), a0 = J('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function l0(n, e) {
    St(e, true);
    const t = ge(() => Vo.open);
    function r() {
      Vo.open = false;
    }
    const s = zh;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Sr(() => {
      const f = (m) => {
        if (!(!i(t) && !yl())) {
          if (o(m)) {
            m.preventDefault(), m.stopImmediatePropagation(), s();
            return;
          }
          if (i(t)) {
            if (m.key === "Escape") {
              m.preventDefault(), m.stopImmediatePropagation(), r();
              return;
            }
            m.stopImmediatePropagation();
          }
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var l = Zn(), u = kt(l);
    {
      var d = (f) => {
        var m = a0(), g = kt(m), y = x(g, 2), _ = S(y), T = x(S(_), 2);
        w(_);
        var v = x(_, 2);
        tt(v, 21, () => s0, (ve) => ve.title, (ve, fe) => {
          var D = o0(), j = S(D), Q = S(j, true);
          w(j);
          var Z = x(j, 2);
          tt(Z, 21, () => i(fe).rows, (Se) => Se.keys + Se.action, (Se, ye) => {
            var F = i0(), ce = S(F), Te = S(ce), K = S(Te, true);
            w(Te), w(ce);
            var z = x(ce, 2), ue = S(z, true);
            w(z), w(F), pe(() => {
              ne(K, i(ye).keys), ne(ue, i(ye).action);
            }), H(Se, F);
          }), w(Z), w(D), pe(() => ne(Q, i(fe).title)), H(ve, D);
        }), w(v);
        var A = x(v, 2), L = x(S(A), 2), E = S(L), B = S(E);
        cn(), w(E);
        var C = x(E, 2), I = S(C);
        cn(), w(C);
        var $ = x(C, 2), V = S($);
        cn(), w($);
        var Y = x($, 2), _e3 = S(Y);
        cn(), w(Y);
        var xe = x(Y, 2), Ae = S(xe);
        w(xe);
        var de = x(xe, 2), be = S(de);
        w(de), w(L), w(A), cn(2), w(y), pe((ve, fe, D, j, Q, Z) => {
          ae(B, "href", ve), ae(I, "href", fe), ae(V, "href", D), ae(_e3, "href", j), ae(Ae, "href", Q), ae(be, "href", Z);
        }, [
          () => nr("/guide.html"),
          () => nr("/manual/tutorial.html"),
          () => nr("/manual/reference.html"),
          () => nr("/manual/inside.html"),
          () => nr("/manual/index.html"),
          () => nr("/about.html")
        ]), se("click", g, r), se("click", T, r), H(f, m);
      };
      Pe(u, (f) => {
        i(t) && f(d);
      });
    }
    H(n, l), xt();
  }
  _n([
    "click"
  ]);
  const Fn = "center", Qn = (n) => (n % 360 + 360) % 360, $c = (n, e) => Qn(Math.atan2(n, -e) * 180 / Math.PI), Uc = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, us = (n, e) => {
    const t = Math.abs(Qn(n) - Qn(e));
    return t > 180 ? 360 - t : t;
  }, tc = 1e-9, Zh = (n, e) => n.subtend >= 360 || us(e, n.direction) <= n.subtend / 2 + tc, ef = (n, e) => e.inner ?? n.center.radius, c0 = (n, e, t) => t >= ef(n, e) && (e.outer == null || t < e.outer);
  function u0(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? Fn : null;
    const s = $c(e, t);
    let o = null;
    for (const l of n.slices) l.enabled === false || !c0(n, l, r) || !Zh(l, s) || (!o || us(s, l.direction) < us(s, o.direction) - tc || Math.abs(us(s, l.direction) - us(s, o.direction)) <= tc && (l.ring ?? 0) < (o.ring ?? 0)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function fd(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const s = n[r];
      if (e >= s.x && e < s.x + s.w && t >= s.y && t < s.y + s.h) return s.id;
    }
    return null;
  }
  function nc(n, e, t) {
    const r = n.slices.filter((l) => l.enabled !== false);
    if (!r.length) return null;
    const s = Math.min(...r.map((l) => l.ring ?? 0));
    let o = null;
    for (const l of r) (l.ring ?? 0) !== s || !Zh(l, e) || (!o || us(e, l.direction) < us(e, o.direction)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function pd(n, e, t) {
    const r = ef(n, e), s = e.outer ?? t, o = (g) => +g.toFixed(3);
    if (e.subtend >= 360) {
      const g = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${g(s)} ${g(r)}` : g(s);
    }
    const l = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, d = (g, y) => {
      const _ = Uc(g);
      return `${o(_.x * y)} ${o(_.y * y)}`;
    }, f = e.subtend > 180 ? 1 : 0, m = r > 0 ? `L ${d(u, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${d(l, r)}` : "L 0 0";
    return `M ${d(l, s)} A ${o(s)} ${o(s)} 0 ${f} 1 ${d(u, s)} ${m} Z`;
  }
  function tf(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: s = 0, inner: o, outer: l, ring: u } = n;
    if (!(e >= 1)) return [];
    const d = 360 / e, f = n.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (m, g) => {
      var _a;
      const y = {
        id: ((_a = n.ids) == null ? void 0 : _a[g]) ?? `${f}${g}`,
        direction: Qn(t + (r ? 1 : -1) * g * d),
        subtend: Math.max(0, d - s)
      };
      return o !== void 0 && (y.inner = o), l !== void 0 && (y.outer = l), u !== void 0 && (y.ring = u), y;
    });
  }
  function d0(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: Qn(o.direction)
    })).sort((o, l) => o.direction - l.direction), r = t.length, s = e.gap ?? 0;
    return t.map((o, l) => {
      const u = t[(l + r - 1) % r].direction, d = t[(l + 1) % r].direction, f = r === 1 ? 180 : Qn(o.direction - u) / 2, m = r === 1 ? 180 : Qn(d - o.direction) / 2, g = {
        id: o.id,
        direction: Qn(o.direction + (m - f) / 2),
        subtend: Math.max(0, f + m - s)
      };
      return e.inner !== void 0 && (g.inner = e.inner), e.outer !== void 0 && (g.outer = e.outer), e.ring !== void 0 && (g.ring = e.ring), g;
    });
  }
  const Za = 10;
  function h0(n, e, t = false, r = {}) {
    const s = Qn(n), o = Uc(s), l = s <= Za || s >= 360 - Za, u = Math.abs(s - 180) <= Za;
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
    const f = s < 180, m = Math.abs(s - 90) <= 22.5 || Math.abs(s - 270) <= 22.5, g = s < 90 || s > 270, y = r.justify === "away" ? m ? "middle" : g ? "bottom" : "top" : "first", _ = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...d,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: _
    };
  }
  function f0(n, e, t = {}) {
    if (!n.length) return tf({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((T) => ({
      ...T,
      direction: Qn(T.direction)
    })).sort((T, v) => T.direction - v.direction), s = r.map((T, v) => {
      const A = r[(v + 1) % r.length], L = r.length === 1 ? 360 : Qn(A.direction - T.direction) || 360;
      return {
        from: T.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), o = s.reduce((T, v) => T + v.size, 0);
    for (const T of s) T.share = e.length * T.size / o, T.count = Math.floor(T.share);
    let l = e.length - s.reduce((T, v) => T + v.count, 0);
    for (const T of [
      ...s
    ].sort((v, A) => A.share - A.count - (v.share - v.count))) {
      if (l-- <= 0) break;
      T.count++;
    }
    const u = r.map((T) => ({
      ...T,
      pinned: true
    }));
    let d = 0;
    for (const T of s) for (let v = 1; v <= T.count; v++) u.push({
      id: e[d++],
      direction: Qn(T.from + T.size * v / (T.count + 1)),
      pinned: false
    });
    u.sort((T, v) => T.direction - v.direction);
    const f = u.length;
    if (f === 1) return d0(u, t);
    const m = (T) => Qn(u[(T + 1) % f].direction - u[T].direction) || 360, g = u.map((T, v) => m(v) / 2), y = u.map((T, v) => m((v + f - 1) % f) / 2);
    u.forEach((T, v) => {
      if (!T.pinned) return;
      const A = Math.min(y[v], g[v]);
      y[v] = g[v] = A, g[(v + f - 1) % f] = m((v + f - 1) % f) - A, y[(v + 1) % f] = m(v) - A;
    });
    const _ = t.gap ?? 0;
    return u.map((T, v) => {
      const A = T.direction - y[v], L = T.direction + g[v], E = {
        id: T.id,
        direction: Qn((A + L) / 2),
        subtend: Math.max(0, L - A - _)
      };
      return t.inner !== void 0 && (E.inner = t.inner), t.outer !== void 0 && (E.outer = t.outer), t.ring !== void 0 && (E.ring = t.ring), E;
    });
  }
  function p0(n, e, t, r = {}) {
    const s = r.gap ?? 4, o = r.step ?? 2, l = r.max ?? t + 240, u = (d) => {
      const f = n.map((m) => {
        const g = d - e;
        return {
          left: m.left + m.dx * g,
          right: m.right + m.dx * g,
          top: m.top + m.dy * g,
          bottom: m.bottom + m.dy * g
        };
      });
      for (let m = 0; m < f.length; m++) for (let g = m + 1; g < f.length; g++) {
        const y = f[m], _ = f[g];
        if (y.left < _.right + s && _.left < y.right + s && y.top < _.bottom + s && _.top < y.bottom + s) return true;
      }
      return false;
    };
    for (let d = t; d < l; d += o) if (!u(d)) return d;
    return l;
  }
  const m0 = 12;
  function vs(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === "always" ? 1 / 0 : n.evenify === true || n.evenify === void 0 ? m0 : n.evenify, s = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = tf({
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
  const md = (n) => !!n && n.kind !== "linear";
  function Vn(n, e) {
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
  const bi = "back";
  function v0(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((u) => n.items[u.id]).filter((u) => !!u), s = r.map((u, d) => `i${d}`), o = f0([
      {
        id: bi,
        direction: e + 180
      }
    ], s), l = {
      [bi]: {
        label: t,
        action: bi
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
  const vd = {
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
  function gd(n) {
    return n ? Object.keys(vd).filter((e) => n[e]).map((e) => `${vd[e]}:${n[e]}`).join(";") : "";
  }
  const g0 = {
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
  class y0 {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...g0,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a, _b2;
      const e = this.current;
      if (e === null || e === Fn) return 0;
      const t = (_a = Vn(this.pie, e)) == null ? void 0 : _a.pull;
      if (!t) return 1;
      const s = (((_b2 = this.pie.shape.slices.find((m) => m.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (m, g) => m * Math.sin(s) - g * Math.cos(s), l = t.most ?? 1 / 0, [u, d] = [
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? Fn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = nc(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a, _b2;
      const e = this.pie.shape.center.target ? [
        Fn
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
      if (this.pie.linear) return fd(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? nc(e, $c(this.sx, this.sy)) : this.current;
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
      return fd(this.targets, this.x, this.y) ?? u0(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === Fn) return !!this.pie.shape.center.target;
      const t = Vn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== Fn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      if (this.readable(r)) return this.stayToRead(r);
      const s = r !== null && r !== Fn ? Vn(this.pie, r) : void 0;
      return (s == null ? void 0 : s.tap) && !s.disabled && this.pulled <= 1 ? (s.tap(e), this.phase = "clicked", this.visible = true, {
        tapped: r
      }) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === Fn) return false;
      const t = Vn(this.pie, e);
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
  var b0 = J('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), w0 = J('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), k0 = J('<span tabindex="-1"><!> <!></span>'), _0 = rr('<circle class="shadow svelte-aa7qmt"></circle>'), S0 = rr("<path></path>"), x0 = rr('<path class="lit svelte-aa7qmt"></path>'), T0 = rr('<line class="edge svelte-aa7qmt"></line>'), E0 = rr("<line></line>"), A0 = rr('<line class="notch passed svelte-aa7qmt"></line>'), M0 = J("<div><!> <!></div>"), P0 = J('<span class="title svelte-aa7qmt"> </span>'), C0 = J("<span> </span>"), L0 = J('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), R0 = rr('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), I0 = J("<!>  <!>", 1);
  function Yo(n, e) {
    St(e, true);
    const t = (N, G = yo, Me = yo, Ge = yo) => {
      const Qe = ge(() => G().radio ? "menuitemradio" : G().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var qe = k0(), et = S(qe);
      {
        var rt = (yt) => {
          var Ke = b0(), st = S(Ke, true);
          w(Ke), pe(() => ne(st, G().radio ? G().checked ? "\u25C9" : "\u25CB" : G().checked ? "\u2611" : "\u2610")), H(yt, Ke);
        };
        Pe(et, (yt) => {
          i(Qe) !== "menuitem" && yt(rt);
        });
      }
      var Et = x(et, 1, true), dt = x(Et);
      {
        var zt = (yt) => {
          var Ke = w0(), st = S(Ke, true);
          w(Ke), pe((bt) => ne(st, bt), [
            () => A(G())
          ]), H(yt, Ke);
        }, b = ge(() => A(G()));
        Pe(dt, (yt) => {
          i(b) && yt(zt);
        });
      }
      w(qe), pe((yt, Ke) => {
        nt(qe, 1, Er([
          "label",
          {
            entry: Ge(),
            current: i(I) === Me(),
            off: G().disabled,
            readout: G().readout,
            info: G().info || G().readout,
            wrap: G().wrap
          }
        ]), "svelte-aa7qmt"), ae(qe, "role", i(Qe)), ae(qe, "aria-checked", i(Qe) === "menuitem" ? void 0 : !!G().checked), Ut(qe, yt), ae(qe, "aria-disabled", G().disabled || void 0), ae(qe, "aria-haspopup", G().submenu ? "menu" : void 0), ae(qe, "aria-roledescription", G().info || G().readout ? "information" : void 0), ae(qe, "title", G().about), ae(qe, "data-target", Me()), ne(Et, Ke);
      }, [
        () => gd(G().colors),
        () => Sn(G(), Me())
      ]), se("click", qe, () => Bn(Me())), H(N, qe);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let s = Ot(e, "pressed", 3, true), o = Ot(e, "pinned", 3, false), l = Ot(e, "policy", 19, () => ({})), u = Ot(e, "shadow", 19, () => ({})), d = Ot(e, "lock", 3, false), f = Ot(e, "backSlice", 3, false), m = Ot(e, "title", 3, true), g = Ot(e, "describe", 3, true), y = Ot(e, "edgeSlide", 3, false), _ = Ot(e, "marks", 3, r), T = Ot(e, "layout", 19, () => ({})), v = null;
    const A = (N) => {
      if (!_()) return "";
      const G = {
        ...r,
        ..._()
      };
      return N.submenu ? md(N.submenu) ? G.pie : G.menu : N.info || N.readout || N.disabled ? "" : G.command;
    };
    let L = re(Ht([]));
    const E = ge(() => i(L).length ? i(L)[i(L).length - 1].pie : e.pie), B = ge(() => i(L).length ? i(L)[i(L).length - 1].at : e.at);
    let C = {
      x: 0,
      y: 0
    }, I = re(null), $ = re(false), V = re(0), Y = re(0), _e3 = 0, xe = re(void 0), Ae = re(null);
    const de = ge(() => {
      var _a;
      return ((_a = i(E).labels) == null ? void 0 : _a.radius) ?? 60;
    }), be = ge(() => i(Ae) && i(Ae).pie === i(E) ? i(Ae).radius : i(de)), ve = ge(() => e.radius ?? i(be) + 44), fe = ge(() => i(E).shape.center.radius), D = ge(() => e.edge ?? i(fe) + Math.max(12, (i(be) - i(fe)) * 0.55)), j = ge(() => u().radius ?? i(be) + 64), Q = ge(() => i(j) + 96), Z = ge(() => u().opacity ?? 0.72), Se = ge(() => i(Z) * 0.55), ye = ge(() => i(E).linear ? 4 : 10), F = ge(() => !!i(E).linear), ce = 96;
    let Te = re(Ht({
      top: -(i(be) + 24),
      bottom: i(be) + 24
    }));
    const K = (N, G) => {
      const Me = N * Math.PI / 180;
      return {
        x: +(Math.sin(Me) * G).toFixed(3),
        y: +(-Math.cos(Me) * G).toFixed(3)
      };
    }, z = ge(() => i(E).shape.slices.length < 2 ? [] : i(E).shape.slices.map((N) => N.direction - N.subtend / 2)), ue = ge(() => i(I) && i(I) !== Fn ? i(E).shape.slices.find((N) => (N.id === i(I) || i(I).startsWith(`${N.id}.`)) && !!i(E).items[N.id]) : void 0), Re = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Ue = {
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
    let ee = null;
    function W(N, G) {
      ee && ee.item !== N && me(), !(!(N == null ? void 0 : N.preview) || N.disabled || (ee == null ? void 0 : ee.n) === G) && (ee = {
        item: N,
        n: G
      }, N.preview(G));
    }
    function me() {
      var _a, _b2;
      const N = ee;
      ee = null, (_b2 = N == null ? void 0 : (_a = N.item).preview) == null ? void 0 : _b2.call(_a, null);
    }
    function te() {
      var _a;
      if (v) {
        if (P(V, v.pulled, true), v.open) {
          const N = v.current && v.current !== Fn ? Vn(i(E), v.current) : void 0;
          (N == null ? void 0 : N.pull) && P(Y, v.pullFrom(v.current), true), W(N, i(V));
        }
        v.current !== i(I) && (P(I, v.current, true), (_a = e.onhighlight) == null ? void 0 : _a.call(e, i(I), i(I) ? Vn(i(E), i(I)) : void 0)), P($, o() || v.visible, true);
      }
    }
    function Ie(N, G = false) {
      var _a, _b2;
      if (te(), !!N) {
        if ("read" in N) {
          fn(N.read);
          return;
        }
        if (!("tapped" in N)) {
          if ("cancelled" in N && !G && i(L).length && (N = {
            chosen: bi
          }), "chosen" in N) {
            const Me = N.chosen, Ge = Me === Fn ? void 0 : Vn(i(E), Me);
            if ((Ge == null ? void 0 : Ge.preview) && ((ee == null ? void 0 : ee.item) !== Ge && W(Ge, 1), ee = null), Me === bi && i(L).length) {
              P(L, i(L).slice(0, -1).map((Qe, qe, et) => qe === et.length - 1 ? {
                ...Qe,
                at: {
                  ...C
                }
              } : Qe), true), i(L).length || P(Be, {
                ...C
              }, true), an(false);
              return;
            }
            if (Ge && md(Ge.submenu)) {
              const Qe = i(E).shape.slices.find((qe) => qe.id === Me.split(".")[0]);
              P(L, [
                ...i(L),
                {
                  pie: f() ? v0(Ge.submenu, (Qe == null ? void 0 : Qe.direction) ?? 0) : Ge.submenu,
                  at: {
                    ...C
                  }
                }
              ], true), an(false);
              return;
            }
            $t(), P(L, [], true), lt(), (_a = e.onchoose) == null ? void 0 : _a.call(e, Me, Ge);
            return;
          }
          $t(), P(L, [], true), lt(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
        }
      }
    }
    let Be = re(null);
    const Ze = ge(() => i(Be) ?? e.at);
    let ie = re(Ht({
      x: 0,
      y: 0
    }));
    const ke = ge(() => {
      const N = (i(L).length ? i(B) : i(Ze)) ?? e.at;
      return N ? {
        x: N.x + i(ie).x,
        y: N.y + i(ie).y
      } : null;
    });
    let oe = re(null), Ye = false, We = false;
    const ze = () => typeof document < "u" && !!document.pointerLockElement;
    function ct() {
      var _a, _b2;
      if (ze() || typeof document > "u") return;
      const N = document.documentElement;
      try {
        const G = (_a = N.requestPointerLock) == null ? void 0 : _a.call(N);
        We = true, (_b2 = G == null ? void 0 : G.catch) == null ? void 0 : _b2.call(G, () => We = false);
      } catch {
        We = false;
      }
    }
    function lt() {
      We && (We = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function le() {
      const N = i(ke);
      v && N && ze() && P(oe, {
        x: N.x + v.x,
        y: N.y + v.y
      }, true);
    }
    _t(() => (i(ke), _r(le), document.addEventListener("pointerlockchange", le), () => document.removeEventListener("pointerlockchange", le)));
    function Le(N) {
      C = {
        x: N.clientX,
        y: N.clientY
      };
      const G = i(ke);
      if (N.clientX, N.clientY, !v || !G) return;
      const Me = !!document.pointerLockElement;
      Me ? v.motion(N.movementX, N.movementY, N.timeStamp) : v.pointer(N.clientX - G.x, N.clientY - G.y, N.timeStamp), P(oe, Me ? {
        x: G.x + v.x,
        y: G.y + v.y
      } : null, true), te();
    }
    function Xe(N) {
      !v || o() || (N.preventDefault(), N.stopPropagation());
    }
    function Je() {
      const N = (Ge) => {
        Ge.preventDefault(), Ge.stopPropagation(), G();
      }, G = () => {
        window.removeEventListener("click", N, true), clearTimeout(Me);
      };
      window.addEventListener("click", N, true);
      const Me = setTimeout(G, 400);
    }
    function it(N) {
      !v || o() || (N.preventDefault(), N.stopPropagation(), v.press(N.timeStamp), te());
    }
    function Rt(N) {
      !v || o() || (N.preventDefault(), N.stopPropagation(), Ye = false, ze() || P(oe, null), Ie(v.release(N.timeStamp)), v || Je());
    }
    const De = /* @__PURE__ */ new Set(), Fe = {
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
    function ft(N) {
      De.delete(N.key);
    }
    function qt(N) {
      var _a, _b2;
      if (!v) return;
      if (N.key === "Escape") {
        N.preventDefault(), Ie(v.cancel(), true);
        return;
      }
      if (Fe[N.key] && i(F)) {
        N.preventDefault(), N.stopPropagation(), v.step(N.key === "ArrowDown" || N.key === "ArrowRight" ? 1 : -1, N.timeStamp), te();
        return;
      }
      if (Fe[N.key]) {
        N.preventDefault(), N.stopPropagation(), De.add(N.key);
        let Ge = 0, Qe = 0;
        for (const qe of De) Ge += Fe[qe][0], Qe += Fe[qe][1];
        (Ge || Qe) && v.aim($c(Ge, Qe), N.timeStamp), te();
        return;
      }
      if (N.key === "Tab") {
        N.preventDefault(), N.stopPropagation(), v.step(N.shiftKey ? -1 : 1, N.timeStamp), te();
        return;
      }
      if (N.key === "Enter" || N.key === " ") {
        N.preventDefault(), N.stopPropagation(), Ie(v.choose(N.timeStamp), true);
        return;
      }
      if ((N.key === "+" || N.key === "=" || N.key === "-") && i(I) && ((_a = Vn(i(E), i(I))) == null ? void 0 : _a.pull)) {
        N.preventDefault(), N.stopPropagation(), v.nudge(N.key === "-" ? -1 : 1), te();
        return;
      }
      const G = Ue[N.code];
      if (G === void 0) return;
      N.preventDefault();
      const Me = G === "center" ? i(E).shape.center.target ? Fn : null : nc(i(E).shape, G);
      Me && (Me === Fn || i(E).items[Me] && !((_b2 = i(E).items[Me]) == null ? void 0 : _b2.disabled)) && Ie({
        chosen: Me
      });
    }
    function Mt() {
      v && (v.tick(performance.now()), te(), i($) || (_e3 = requestAnimationFrame(Mt)));
    }
    function an(N = s()) {
      if ($t(), !e.at) return;
      P(ie, {
        x: 0,
        y: 0
      }, true), P(oe, null), i(L).length || i(Be) ? {
        ...C
      } : {
        ...e.at
      }, v = new y0(i(E), l());
      const G = performance.now();
      Ye = N && !o(), Ye && !i(L).length && !i(Be) && ({
        ...e.at
      }, d() && ct()), N && !o() ? v.press(G) : v.openClicked(G), te(), le(), window.addEventListener("pointermove", Le, true), window.addEventListener("pointerdown", it, true), window.addEventListener("pointerup", Rt, true), window.addEventListener("keydown", qt, true), window.addEventListener("keyup", ft, true);
      for (const Me of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Me, Xe, true);
      i($) || (_e3 = requestAnimationFrame(Mt));
    }
    function $t() {
      if (me(), v = null, P(I, null), P(V, 0), P($, false), !(typeof window > "u")) {
        cancelAnimationFrame(_e3), window.removeEventListener("pointermove", Le, true), window.removeEventListener("pointerdown", it, true), window.removeEventListener("pointerup", Rt, true), window.removeEventListener("keydown", qt, true), window.removeEventListener("keyup", ft, true);
        for (const N of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(N, Xe, true);
        De.clear();
      }
    }
    _t(() => (e.at, e.pie, o(), _r(() => {
      P(L, [], true), P(Be, null), an();
    }), () => _r($t))), vc(() => {
      $t(), lt();
    }), _t(() => {
      if (!i($) || !i(xe) || !e.at) return;
      const N = i(xe), G = i(ke) ?? e.at, Me = i(be), Ge = requestAnimationFrame(() => {
        var _a, _b2;
        if (!v) return;
        const Qe = (_a = i(E).labels) == null ? void 0 : _a.fit;
        if (Qe && !i(F)) {
          const et = [
            ...N.querySelectorAll(".group[data-dir]")
          ].map((dt) => {
            const zt = dt.getBoundingClientRect(), b = Uc(Number(dt.dataset.dir));
            return {
              left: zt.left - G.x,
              right: zt.right - G.x,
              top: zt.top - G.y,
              bottom: zt.bottom - G.y,
              dx: b.x,
              dy: b.y
            };
          }), rt = typeof Qe == "object" ? Qe : {}, Et = p0(et, Me, i(de), rt);
          if (Et !== Me) {
            P(Ae, {
              pie: i(E),
              radius: Et
            });
            return;
          }
        }
        const qe = [
          ...N.querySelectorAll(".group")
        ].map((et) => et.getBoundingClientRect());
        if (qe.length) {
          const et = i(F) ? -1 / 0 : i(D), rt = Math.round(Math.min(-et, ...qe.map((dt) => dt.top - G.y))), Et = Math.round(Math.max(et, ...qe.map((dt) => dt.bottom - G.y)));
          (rt !== i(Te).top || Et !== i(Te).bottom) && P(Te, {
            top: rt,
            bottom: Et
          }, true);
        }
        if (qe.length && !i(ie).x && !i(ie).y && !Kt && typeof innerWidth == "number") {
          const rt = (_b2 = N.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), dt = g() && (!!i(E).note || Object.values(i(E).items).some((mt) => mt == null ? void 0 : mt.about)) ? [
            ...qe,
            {
              left: G.x,
              right: G.x,
              top: G.y + i(Te).bottom + i(ye),
              bottom: G.y + i(Te).bottom + i(ye) + ce
            }
          ] : [
            ...qe
          ];
          rt && dt.push({
            left: G.x - rt.width / 2,
            right: G.x + rt.width / 2,
            top: G.y + i(Te).top - i(ye) - rt.height,
            bottom: G.y + i(Te).top - i(ye)
          });
          const zt = Math.min(...dt.map((mt) => mt.left)), b = Math.max(...dt.map((mt) => mt.right)), yt = Math.min(...dt.map((mt) => mt.top)), Ke = Math.max(...dt.map((mt) => mt.bottom)), st = zt < 4 ? 4 - zt : b > innerWidth - 4 ? innerWidth - 4 - b : 0, bt = yt < 4 ? 4 - yt : Ke > innerHeight - 4 ? innerHeight - 4 - Ke : 0;
          if (st || bt) {
            const mt = {
              x: Math.round(st),
              y: Math.round(bt)
            };
            y() ? pt(mt) : P(ie, mt, true);
            return;
          }
        }
        v.targets = [
          ...N.querySelectorAll("[data-target]")
        ].map((et) => {
          const rt = et.getBoundingClientRect();
          return {
            id: et.dataset.target ?? "",
            x: rt.left - G.x,
            y: rt.top - G.y,
            w: rt.width,
            h: rt.height
          };
        });
      });
      return () => cancelAnimationFrame(Ge);
    });
    let Kt = false;
    function pt(N) {
      Kt = true;
      const G = performance.now(), Me = 180, Ge = (Qe) => {
        const qe = Math.min(1, (Qe - G) / Me), et = 1 - (1 - qe) ** 3;
        P(ie, {
          x: Math.round(N.x * et),
          y: Math.round(N.y * et)
        }, true);
        const rt = i(ke);
        v && rt && ze() && P(oe, {
          x: rt.x + v.x,
          y: rt.y + v.y
        }, true), qe < 1 && v ? requestAnimationFrame(Ge) : Kt = false;
      };
      requestAnimationFrame(Ge);
    }
    const Sn = (N, G) => {
      var _a;
      return ((_a = N == null ? void 0 : N.pull) == null ? void 0 : _a.text) && i(I) === G && i(V) ? N.pull.text(i(V)) : N == null ? void 0 : N.label;
    }, dn = ge(() => {
      const N = i(I) && i(I) !== Fn ? Vn(i(E), i(I)) : void 0, G = (N == null ? void 0 : N.pull) && i(E).shape.slices.find((Qe) => {
        var _a;
        return Qe.id === ((_a = i(I)) == null ? void 0 : _a.split(".")[0]);
      });
      if (!(N == null ? void 0 : N.pull) || !G) return [];
      const { step: Me, most: Ge = 1 / 0 } = N.pull;
      return Array.from({
        length: Math.max(0, Math.min(Ge, Math.floor(i(V)) + Math.ceil(120 / Me), 400) - 1)
      }, (Qe, qe) => {
        const et = K(G.direction, i(Y) + (qe + 1) * Me), [rt, Et] = [
          K(G.direction + 90, 1).x,
          K(G.direction + 90, 1).y
        ], dt = (qe + 2) % 10 && Me < 10 ? 4 : 9;
        return {
          x1: et.x - rt * dt,
          y1: et.y - Et * dt,
          x2: et.x + rt * dt,
          y2: et.y + Et * dt,
          passed: qe + 2 <= i(V)
        };
      });
    }), vn = ge(() => {
      var _a;
      const N = i(I) && i(I) !== Fn ? Vn(i(E), i(I)) : void 0, G = ((_a = N == null ? void 0 : N.pull) == null ? void 0 : _a.smooth) && i(E).shape.slices.find((Me) => {
        var _a2;
        return Me.id === ((_a2 = i(I)) == null ? void 0 : _a2.split(".")[0]);
      });
      return !(N == null ? void 0 : N.pull) || !G ? null : {
        a: K(G.direction, i(fe)),
        b: K(G.direction, i(V) <= 1 ? i(fe) + (i(Y) - i(fe)) * i(V) : i(Y) + (i(V) - 1) * N.pull.step)
      };
    });
    let ut = re(null), hn = re(0);
    _t(() => {
      i(xn), i(ke), i(ie);
      const N = i(ut);
      if (!N || typeof innerWidth != "number") return;
      const G = requestAnimationFrame(() => {
        const Me = N.getBoundingClientRect(), Ge = 4, Qe = Me.left - i(hn), qe = Me.right - i(hn);
        P(hn, Qe < Ge ? Ge - Qe : qe > innerWidth - Ge ? innerWidth - Ge - qe : 0, true);
      });
      return () => cancelAnimationFrame(G);
    });
    const Mn = ge(() => {
      var _a;
      return i(I) && i(I) !== Fn ? ((_a = Vn(i(E), i(I))) == null ? void 0 : _a.about) ?? "" : "";
    }), xn = ge(() => i(Mn) || (i(I) ? "" : i(E).note ?? ""));
    function Bn(N) {
      var _a;
      const G = Vn(i(E), N);
      !o() || !G || G.disabled || ((G.info || G.readout) && !G.submenu ? fn(N) : (_a = e.onchoose) == null ? void 0 : _a.call(e, N, G));
    }
    function gn(N) {
      const G = {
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
      }[N.anchor], Me = {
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
      }[N.justify], Qe = N.flow === "up" || N.flow === "down" ? {
        start: "flex-start",
        middle: "center",
        end: "flex-end"
      }[N.anchor] : {
        first: "flex-start",
        top: "flex-start",
        middle: "center",
        bottom: "flex-end"
      }[N.justify];
      return {
        translate: `${G[0]} ${Me[0]}`,
        origin: `${G[1]} ${Me[1]}`,
        align: Qe
      };
    }
    const Pt = (N) => (N ?? "").replace(/\s*\n\s*/g, " "), $e = (N) => N ? N.submenu ? ", submenu" : N.info || N.readout ? ", information" : N.disabled ? ", unavailable" : N.radio || N.checked !== void 0 ? N.checked ? ", checked" : ", not checked" : "" : "";
    let Dt = re("");
    function fn(N) {
      var _a;
      const G = Vn(i(E), N), Me = [
        Pt(G == null ? void 0 : G.label),
        G == null ? void 0 : G.about
      ].filter(Boolean).join(". ");
      P(Dt, i(Dt) === Me ? `${Me} ` : Me, true), (_a = e.onread) == null ? void 0 : _a.call(e, N, G);
    }
    var Tt = I0(), $n = kt(Tt);
    {
      var sr = (N) => {
        const G = ge(() => i(ke) ?? e.at);
        var Me = L0();
        let Ge;
        var Qe = S(Me), qe = S(Qe), et = S(qe), rt = S(et);
        Ut(rt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Et = x(rt);
        Ut(Et, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var dt = x(Et);
        Ut(dt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var zt = x(dt);
        Ut(zt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), w(et), w(qe);
        var b = x(qe);
        {
          var yt = (X) => {
            var we = _0();
            pe(() => {
              ae(we, "r", i(Q)), ae(we, "fill", `url(#${Re})`);
            }), H(X, we);
          };
          Pe(b, (X) => {
            i(F) || X(yt);
          });
        }
        var Ke = x(b);
        {
          var st = (X) => {
            var we = Zn(), Ce = kt(we);
            tt(Ce, 17, () => i(E).shape.slices, (ht) => ht.id, (ht, ot) => {
              const Jt = ge(() => i(E).items[i(ot).id]);
              var Nt = S0();
              pe((Qt) => {
                var _a;
                ae(Nt, "d", Qt), ae(Nt, "data-slot", i(ot).id), nt(Nt, 0, Er([
                  "hit",
                  {
                    off: !i(Jt) || i(ot).enabled === false || ((_a = i(Jt)) == null ? void 0 : _a.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => pd(i(E).shape, i(ot), i(ve))
              ]), se("click", Nt, () => Bn(i(ot).id)), H(ht, Nt);
            }), H(X, we);
          };
          Pe(Ke, (X) => {
            o() && !i(F) && X(st);
          });
        }
        var bt = x(Ke);
        {
          var mt = (X) => {
            var we = x0();
            pe((Ce) => ae(we, "d", Ce), [
              () => pd(i(E).shape, i(ue), i(D))
            ]), H(X, we);
          };
          Pe(bt, (X) => {
            i(ue) && !i(F) && X(mt);
          });
        }
        var Ct = x(bt);
        tt(Ct, 17, () => i(F) ? [] : i(z), hi, (X, we) => {
          const Ce = ge(() => K(i(we), i(fe))), ht = ge(() => K(i(we), i(D)));
          var ot = T0();
          pe(() => {
            ae(ot, "x1", i(Ce).x), ae(ot, "y1", i(Ce).y), ae(ot, "x2", i(ht).x), ae(ot, "y2", i(ht).y);
          }), H(X, ot);
        });
        var yn = x(Ct);
        tt(yn, 17, () => i(dn), hi, (X, we) => {
          var Ce = E0();
          pe(() => {
            ae(Ce, "x1", i(we).x1), ae(Ce, "y1", i(we).y1), ae(Ce, "x2", i(we).x2), ae(Ce, "y2", i(we).y2), nt(Ce, 0, Er([
              "notch",
              {
                passed: i(we).passed
              }
            ]), "svelte-aa7qmt");
          }), H(X, Ce);
        });
        var pn = x(yn);
        {
          var Un = (X) => {
            var we = A0();
            pe(() => {
              ae(we, "x1", i(vn).a.x), ae(we, "y1", i(vn).a.y), ae(we, "x2", i(vn).b.x), ae(we, "y2", i(vn).b.y);
            }), H(X, we);
          };
          Pe(pn, (X) => {
            i(vn) && X(Un);
          });
        }
        var vt = x(pn);
        w(Qe);
        var je = x(Qe, 2);
        tt(je, 17, () => i(E).shape.slices, (X) => X.id, (X, we) => {
          const Ce = ge(() => i(E).items[i(we).id]);
          var ht = Zn(), ot = kt(ht);
          {
            var Jt = (Nt) => {
              const Qt = ge(() => {
                var _a;
                return h0(i(we).direction, i(be), (_a = i(E).labels) == null ? void 0 : _a.rotate, {
                  ...T(),
                  ...i(E).labels,
                  ...i(Ce).layout
                });
              }), Zt = ge(() => gn(i(Qt)));
              var Wn = M0();
              let bn;
              var Nn = S(Wn);
              {
                var or = (mr) => {
                  t(mr, () => i(Ce), () => i(we).id, () => false);
                };
                Pe(Nn, (mr) => {
                  i(Ce).label && mr(or);
                });
              }
              var Hi = x(Nn, 2);
              tt(Hi, 17, () => i(Ce).list ?? [], hi, (mr, ga, ys) => {
                t(mr, () => i(ga), () => `${i(we).id}.${ys}`, () => true);
              }), w(Wn), pe(() => {
                nt(Wn, 1, Er([
                  "group",
                  `flow-${i(Qt).flow}`
                ]), "svelte-aa7qmt"), ae(Wn, "data-dir", i(we).direction), bn = Ut(Wn, "", bn, {
                  left: `${i(Qt).x ?? ""}px`,
                  top: `${i(Qt).y ?? ""}px`,
                  translate: i(Zt).translate,
                  "transform-origin": i(Zt).origin,
                  "align-items": i(F) ? "stretch" : i(Zt).align,
                  transform: i(Qt).rotate ? `rotate(${i(Qt).rotate}deg)` : void 0
                });
              }), H(Nt, Wn);
            };
            Pe(ot, (Nt) => {
              var _a;
              i(Ce) && (i(Ce).label || ((_a = i(Ce).list) == null ? void 0 : _a.length)) && Nt(Jt);
            });
          }
          H(X, ht);
        });
        var It = x(je, 2);
        {
          var Ft = (X) => {
            var we = P0();
            let Ce;
            var ht = S(we, true);
            w(we), pe(() => {
              Ce = Ut(we, "", Ce, {
                "--t": `${i(Te).top - i(ye)}px`
              }), ne(ht, i(E).label);
            }), H(X, we);
          };
          Pe(It, (X) => {
            m() && i(E).label && X(Ft);
          });
        }
        var Tn = x(It, 2);
        {
          var Yt = (X) => {
            var we = C0();
            let Ce;
            var ht = S(we, true);
            w(we), kn(we, (ot) => P(ut, ot), () => i(ut)), pe(() => {
              nt(we, 1, Er([
                "about",
                {
                  note: !i(Mn)
                }
              ]), "svelte-aa7qmt"), Ce = Ut(we, "", Ce, {
                "--d": `${i(Te).bottom + i(ye)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${i(hn) ?? ""}px`
              }), ne(ht, i(xn));
            }), H(X, we);
          };
          Pe(Tn, (X) => {
            g() && i(xn) && X(Yt);
          });
        }
        var Bt = x(Tn, 2), nn = S(Bt, true);
        w(Bt);
        var er = x(Bt, 2), O = S(er, true);
        w(er), w(Me), kn(Me, (X) => P(xe, X), () => i(xe)), pe((X, we) => {
          nt(Me, 1, Er([
            "pie",
            {
              pinned: o(),
              linear: i(F)
            }
          ]), "svelte-aa7qmt"), Ge = Ut(Me, X, Ge, {
            left: `${i(G).x ?? ""}px`,
            top: `${i(G).y ?? ""}px`
          }), ae(Me, "aria-label", i(E).label ?? "Pie menu"), ae(et, "id", Re), ae(et, "r", i(Q)), ae(rt, "stop-opacity", i(Se)), ae(Et, "offset", 0.55 * i(be) / i(Q)), ae(Et, "stop-opacity", i(Se)), ae(dt, "offset", i(j) / i(Q)), ae(dt, "stop-opacity", i(Z)), ae(vt, "r", i(F) ? 0 : i(fe)), nt(vt, 0, Er([
            "center",
            {
              current: i(I) === Fn,
              target: i(E).shape.center.target
            }
          ]), "svelte-aa7qmt"), ne(nn, we), ne(O, i(Dt));
        }, [
          () => gd({
            ...e.colors,
            ...i(E).colors
          }),
          () => i(I) === Fn ? "Centre" : i(I) ? `${Pt(Sn(Vn(i(E), i(I)), i(I)))}${$e(Vn(i(E), i(I)))}${i(Mn) ? `. ${i(Mn)}` : ""}` : ""
        ]), H(N, Me);
      };
      Pe($n, (N) => {
        e.at && i($) && N(sr);
      });
    }
    var ir = x($n, 2);
    {
      var pr = (N) => {
        var G = R0();
        let Me;
        pe(() => Me = Ut(G, "", Me, {
          left: `${i(oe).x ?? ""}px`,
          top: `${i(oe).y ?? ""}px`
        })), H(N, G);
      };
      Pe(ir, (N) => {
        i(oe) && N(pr);
      });
    }
    H(n, Tt), xt();
  }
  _n([
    "click"
  ]);
  var O0 = rr('<rect height="1"></rect>'), F0 = rr('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function N0(n, e) {
    St(e, true);
    let t = Ot(e, "hotX", 3, 0), r = Ot(e, "hotY", 3, 0), s = Ot(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Ot(e, "scale", 3, 1), l = Ot(e, "dark", 3, "#000"), u = Ot(e, "light", 3, "#fff"), d = re(Ht(s().x)), f = re(Ht(s().y));
    const m = ge(() => {
      const v = [];
      return e.rows.forEach((A, L) => {
        let E = 0;
        for (; E < A.length; ) {
          const B = A[E];
          if (B !== "X" && B !== ".") {
            E++;
            continue;
          }
          let C = E;
          for (; C < A.length && A[C] === B; ) C++;
          v.push({
            x: E,
            y: L,
            w: C - E,
            dark: B === "X"
          }), E = C;
        }
      }), v;
    }), g = ge(() => Math.max(...e.rows.map((v) => v.length)));
    function y(v) {
      P(d, v.clientX, true), P(f, v.clientY, true);
    }
    var _ = F0();
    An("pointermove", Jr, y), An("pointerdown", Jr, y);
    let T;
    tt(_, 21, () => i(m), hi, (v, A) => {
      var L = O0();
      pe(() => {
        ae(L, "x", i(A).x), ae(L, "y", i(A).y), ae(L, "width", i(A).w), ae(L, "fill", i(A).dark ? l() : u());
      }), H(v, L);
    }), w(_), pe(() => {
      ae(_, "width", i(g) * o()), ae(_, "height", e.rows.length * o()), ae(_, "viewBox", `0 0 ${i(g) ?? ""} ${e.rows.length ?? ""}`), T = Ut(_, "", T, {
        left: `${i(d) - t() * o()}px`,
        top: `${i(f) - r() * o()}px`
      });
    }), H(n, _), xt();
  }
  const yd = {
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
  function Wr(n) {
    const e = Oi[n];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        yd[n]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${Ic(e)}`,
        yd[n]
      ].filter(Boolean).join(`
`),
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const el = (n) => ((90 - n) % 360 + 360) % 360;
  function D0() {
    const n = vs({
      count: 6,
      first: el(270),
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
    ].map(Wr)), e = vs({
      count: 6,
      first: el(270),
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
    ].map(Wr));
    return vs({
      count: 8,
      first: el(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Wr("road"),
      Wr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      Wr("wire"),
      Wr("rail"),
      Wr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Wr("eraser")
    ]);
  }
  var B0 = J('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function $0(n, e) {
    St(e, true);
    let t = re(null), r = re(0), s = re(0);
    _t(() => {
      if (zn.text, zn.x, zn.y, !i(t) || !zn.text) return;
      const d = i(t).getBoundingClientRect();
      P(r, Math.max(6, Math.min(innerWidth - d.width - 6, zn.x - d.width / 2)), true), P(s, zn.y + d.height > innerHeight - 6 ? Math.max(6, zn.below - d.height - 6) : zn.y, true);
    });
    var o = Zn(), l = kt(o);
    {
      var u = (d) => {
        var f = B0();
        let m;
        var g = S(f, true);
        w(f), kn(f, (y) => P(t, y), () => i(t)), pe(() => {
          m = Ut(f, "", m, {
            left: `${i(r) ?? ""}px`,
            top: `${i(s) ?? ""}px`
          }), ne(g, zn.text);
        }), H(d, f);
      };
      Pe(l, (d) => {
        zn.text && d(u);
      });
    }
    H(n, o), xt();
  }
  const Xr = Ht({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const n = (e) => {
      Xr.x = e.clientX, Xr.y = e.clientY;
    };
    addEventListener("pointermove", n, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", n, {
      capture: true,
      passive: true
    });
  }
  function Go() {
    return _r(() => Xr.open++), () => {
      _r(() => Xr.open = Math.max(0, Xr.open - 1));
    };
  }
  const Xo = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", U0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), nf = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Ar = (n) => (n < 0 ? "-$" : "$") + U0.format(Math.abs(n)), wi = (n) => nf.format(n), bd = (n) => (n > 0 ? "+" : "") + nf.format(n), W0 = [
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
  ], Wc = (n, e) => `${W0[n] ?? ""} ${e}`;
  var z0 = J('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), j0 = J('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), H0 = J('<button type="button" class="svelte-16u5g1o">Cancel</button>'), V0 = J('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function q0(n, e) {
    St(e, true);
    const t = ge(Kh), r = ge(() => he.simPaused), s = () => void on.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      i(t).waiting && Qh(), he.simPaused && s();
    }
    var l = V0(), u = S(l);
    {
      var d = (ye) => {
        var F = z0();
        H(ye, F);
      };
      Pe(u, (ye) => {
        i(t).waiting && ye(d);
      });
    }
    var f = x(u, 2), m = x(S(f), 2), g = x(S(m), 2);
    Wt(g);
    var y = x(g, 2), _ = S(y);
    w(y), w(m), w(f);
    var T = x(f, 2), v = x(S(T), 2);
    tt(v, 16, () => Xh, (ye) => ye, (ye, F) => {
      const ce = ge(() => i(t)[F]);
      var Te = j0(), K = S(Te), z = S(K), ue = S(z);
      w(z);
      var Re = x(z, 2);
      Wt(Re);
      var Ue = x(Re, 2), ee = S(Ue);
      w(Ue), w(K);
      var W = x(K, 2), me = S(W);
      w(W), w(Te), pe((te, Ie, Be, Ze) => {
        ne(ue, `${Yw[F] ?? ""}:`), jn(Re, te), ne(ee, `${Ie ?? ""}%`), ne(me, `${Be ?? ""} of ${Ze ?? ""} requested`);
      }, [
        () => Math.round(i(ce).percent * 100),
        () => Math.round(i(ce).percent * 100),
        () => Ar(i(ce).granted),
        () => Ar(i(ce).requested)
      ]), se("input", Re, (te) => Jh(F, Number(te.currentTarget.value) / 100)), H(ye, Te);
    }), w(T);
    var A = x(T, 2), L = x(S(A), 2), E = x(S(L), 2), B = S(E, true);
    w(E);
    var C = x(E, 4);
    let I;
    var $ = S(C, true);
    w(C);
    var V = x(C, 4), Y = S(V, true);
    w(V);
    var _e3 = x(V, 4), xe = S(_e3, true);
    w(_e3), w(L), w(A);
    var Ae = x(A, 2), de = S(Ae), be = S(de);
    Wt(be), cn(), w(de);
    var ve = x(de, 2), fe = S(ve);
    Wt(fe), cn(), w(ve), w(Ae);
    var D = x(Ae, 2), j = S(D);
    {
      var Q = (ye) => {
        var F = H0();
        se("click", F, function(...ce) {
          Kw == null ? void 0 : Kw.apply(this, ce);
        }), H(ye, F);
      };
      Pe(j, (ye) => {
        i(t).waiting && ye(Q);
      });
    }
    var Z = x(j, 2), Se = S(Z, true);
    w(Z), w(D), w(l), pe((ye, F, ce, Te) => {
      jn(g, i(t).tax), ne(_, `${i(t).tax ?? ""}%`), ne(B, ye), I = nt(C, 1, "", null, I, {
        negative: i(t).cashFlow < 0,
        positive: i(t).cashFlow > 0
      }), ne($, F), ne(Y, ce), ne(xe, Te), Hn(be, i(t).auto), Hn(fe, i(r)), Z.disabled = !i(r) && !i(t).waiting, ne(Se, i(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ar(i(t).collected),
      () => Ar(i(t).cashFlow),
      () => Ar(i(t).previous),
      () => Ar(i(t).current)
    ]), se("input", g, (ye) => Bc(Number(ye.currentTarget.value))), se("change", be, (ye) => Gw(ye.currentTarget.checked)), se("change", fe, s), se("click", Z, o), H(n, l), xt();
  }
  _n([
    "input",
    "change",
    "click"
  ]);
  const Os = "/tmp/micropolis-scratch.cty";
  function rf(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function To(n, e) {
    const t = rf(n);
    if (!e.saveFile(Os)) throw new Error("the engine could not save the city");
    const r = t.readFile(Os).slice();
    return t.unlink(Os), r;
  }
  function rc(n, e, t) {
    const r = rf(n);
    r.writeFile(Os, t);
    const s = e.loadCity(Os);
    return r.unlink(Os), s;
  }
  const Y0 = "micropolis", Ko = "cities";
  function G0() {
    return new Promise((n, e) => {
      const t = indexedDB.open(Y0, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(Ko) || t.result.createObjectStore(Ko, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function oa(n, e) {
    const t = await G0();
    try {
      return await new Promise((r, s) => {
        const o = e(t.transaction(Ko, n).objectStore(Ko));
        o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function X0() {
    return (await oa("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function K0(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await oa("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...s } = e;
    return s;
  }
  async function tl(n) {
    return oa("readonly", (e) => e.get(n));
  }
  async function J0(n) {
    await oa("readwrite", (e) => e.delete(n));
  }
  function oo(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const Q0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, zc = Symbol.for("yaml.alias"), sc = Symbol.for("yaml.document"), Kr = Symbol.for("yaml.map"), sf = Symbol.for("yaml.pair"), Pr = Symbol.for("yaml.scalar"), qs = Symbol.for("yaml.seq"), fr = Symbol.for("yaml.node.type"), Ys = (n) => !!n && typeof n == "object" && n[fr] === zc, Bi = (n) => !!n && typeof n == "object" && n[fr] === sc, $i = (n) => !!n && typeof n == "object" && n[fr] === Kr, Ln = (n) => !!n && typeof n == "object" && n[fr] === sf, un = (n) => !!n && typeof n == "object" && n[fr] === Pr, Ui = (n) => !!n && typeof n == "object" && n[fr] === qs;
  function Pn(n) {
    if (n && typeof n == "object") switch (n[fr]) {
      case Kr:
      case qs:
        return true;
    }
    return false;
  }
  function Cn(n) {
    if (n && typeof n == "object") switch (n[fr]) {
      case zc:
      case Kr:
      case Pr:
      case qs:
        return true;
    }
    return false;
  }
  const of = (n) => (un(n) || Pn(n)) && !!n.anchor, os = Symbol("break visit"), Z0 = Symbol("skip children"), ki = Symbol("remove node");
  function Gs(n, e) {
    const t = e1(e);
    Bi(n) ? Cs(null, n.contents, t, Object.freeze([
      n
    ])) === ki && (n.contents = null) : Cs(null, n, t, Object.freeze([]));
  }
  Gs.BREAK = os;
  Gs.SKIP = Z0;
  Gs.REMOVE = ki;
  function Cs(n, e, t, r) {
    const s = t1(n, e, t, r);
    if (Cn(s) || Ln(s)) return n1(n, r, s), Cs(n, s, t, r);
    if (typeof s != "symbol") {
      if (Pn(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const l = Cs(o, e.items[o], t, r);
          if (typeof l == "number") o = l - 1;
          else {
            if (l === os) return os;
            l === ki && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Ln(e)) {
        r = Object.freeze(r.concat(e));
        const o = Cs("key", e.key, t, r);
        if (o === os) return os;
        o === ki && (e.key = null);
        const l = Cs("value", e.value, t, r);
        if (l === os) return os;
        l === ki && (e.value = null);
      }
    }
    return s;
  }
  function e1(n) {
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
  function t1(n, e, t, r) {
    var _a, _b2, _c2, _d2, _e3;
    if (typeof t == "function") return t(n, e, r);
    if ($i(e)) return (_a = t.Map) == null ? void 0 : _a.call(t, n, e, r);
    if (Ui(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Ln(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (un(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Ys(e)) return (_e3 = t.Alias) == null ? void 0 : _e3.call(t, n, e, r);
  }
  function n1(n, e, t) {
    const r = e[e.length - 1];
    if (Pn(r)) r.items[n] = t;
    else if (Ln(r)) n === "key" ? r.key = t : r.value = t;
    else if (Bi(r)) r.contents = t;
    else {
      const s = Ys(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${s} parent`);
    }
  }
  const r1 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, s1 = (n) => n.replace(/[!,[\]{}]/g, (e) => r1[e]);
  class qn {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, qn.defaultYaml, e), this.tags = Object.assign({}, qn.defaultTags, t);
    }
    clone() {
      const e = new qn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new qn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: qn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, qn.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: qn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, qn.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + s1(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let s;
      if (e && r.length > 0 && Cn(e.contents)) {
        const o = {};
        Gs(e.contents, (l, u) => {
          Cn(u) && u.tag && (o[u.tag] = true);
        }), s = Object.keys(o);
      } else s = [];
      for (const [o, l] of r) o === "!!" && l === "tag:yaml.org,2002:" || (!e || s.some((u) => u.startsWith(l))) && t.push(`%TAG ${o} ${l}`);
      return t.join(`
`);
    }
  }
  qn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  qn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function af(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function lf(n) {
    const e = /* @__PURE__ */ new Set();
    return Gs(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function cf(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function i1(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let s = null;
    return {
      onAnchor: (o) => {
        t.push(o), s ?? (s = lf(n));
        const l = cf(e, s);
        return s.add(l), l;
      },
      setAnchors: () => {
        for (const o of t) {
          const l = r.get(o);
          if (typeof l == "object" && l.anchor && (un(l.node) || Pn(l.node))) l.node.anchor = l.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = o, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function Ls(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let s = 0, o = r.length; s < o; ++s) {
      const l = r[s], u = Ls(n, r, String(s), l);
      u === void 0 ? delete r[s] : u !== l && (r[s] = u);
    }
    else if (r instanceof Map) for (const s of Array.from(r.keys())) {
      const o = r.get(s), l = Ls(n, r, s, o);
      l === void 0 ? r.delete(s) : l !== o && r.set(s, l);
    }
    else if (r instanceof Set) for (const s of Array.from(r)) {
      const o = Ls(n, r, s, s);
      o === void 0 ? r.delete(s) : o !== s && (r.delete(s), r.add(o));
    }
    else for (const [s, o] of Object.entries(r)) {
      const l = Ls(n, r, s, o);
      l === void 0 ? delete r[s] : l !== o && (r[s] = l);
    }
    return n.call(e, t, r);
  }
  function dr(n, e, t) {
    if (Array.isArray(n)) return n.map((r, s) => dr(r, String(s), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !of(n)) return n.toJSON(e, t);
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
  class jc {
    constructor(e) {
      Object.defineProperty(this, fr, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: s, reviver: o } = {}) {
      if (!Bi(e)) throw new TypeError("A document argument is required");
      const l = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = dr(this, "", l);
      if (typeof s == "function") for (const { count: d, res: f } of l.anchors.values()) s(f, d);
      return typeof o == "function" ? Ls(o, {
        "": u
      }, "", u) : u;
    }
  }
  class Hc extends jc {
    constructor(e) {
      super(zc), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], Gs(e, {
        Node: (o, l) => {
          (Ys(l) || of(l)) && r.push(l);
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
      if (u || (dr(l, null, t), u = r.get(l)), (u == null ? void 0 : u.res) === void 0) {
        const d = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(d);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = Eo(s, l, r)), u.count * u.aliasCount > o)) {
        const d = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(d);
      }
      return u.res;
    }
    toString(e, t, r) {
      const s = `*${this.source}`;
      if (e) {
        if (af(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${s} `;
      }
      return s;
    }
  }
  function Eo(n, e, t) {
    if (Ys(e)) {
      const r = e.resolve(n), s = t && r && t.get(r);
      return s ? s.count * s.aliasCount : 0;
    } else if (Pn(e)) {
      let r = 0;
      for (const s of e.items) {
        const o = Eo(n, s, t);
        o > r && (r = o);
      }
      return r;
    } else if (Ln(e)) {
      const r = Eo(n, e.key, t), s = Eo(n, e.value, t);
      return Math.max(r, s);
    }
    return 1;
  }
  const uf = (n) => !n || typeof n != "function" && typeof n != "object";
  class gt extends jc {
    constructor(e) {
      super(Pr), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : dr(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  gt.BLOCK_FOLDED = "BLOCK_FOLDED";
  gt.BLOCK_LITERAL = "BLOCK_LITERAL";
  gt.PLAIN = "PLAIN";
  gt.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  gt.QUOTE_SINGLE = "QUOTE_SINGLE";
  const o1 = "tag:yaml.org,2002:";
  function a1(n, e, t) {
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
  function Li(n, e, t) {
    var _a, _b2, _c2;
    if (Bi(n) && (n = n.contents), Cn(n)) return n;
    if (Ln(n)) {
      const g = (_b2 = (_a = t.schema[Kr]).createNode) == null ? void 0 : _b2.call(_a, t.schema, null, t);
      return g.items.push(n), g;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: s, onTagObj: o, schema: l, sourceObjects: u } = t;
    let d;
    if (r && n && typeof n == "object") {
      if (d = u.get(n), d) return d.anchor ?? (d.anchor = s(n)), new Hc(d.anchor);
      d = {
        anchor: null,
        node: null
      }, u.set(n, d);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = o1 + e.slice(2));
    let f = a1(n, e, l.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const g = new gt(n);
        return d && (d.node = g), g;
      }
      f = n instanceof Map ? l[Kr] : Symbol.iterator in Object(n) ? l[qs] : l[Kr];
    }
    o && (o(f), delete t.onTagObj);
    const m = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new gt(n);
    return e ? m.tag = e : f.default || (m.tag = f.tag), d && (d.node = m), m;
  }
  function Jo(n, e, t) {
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
    return Li(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const ci = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class df extends jc {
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
      return e && (t.schema = e), t.items = t.items.map((r) => Cn(r) || Ln(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (ci(e)) this.add(t);
      else {
        const [r, ...s] = e, o = this.get(r, true);
        if (Pn(o)) o.addIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, Jo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const s = this.get(t, true);
      if (Pn(s)) return s.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...s] = e, o = this.get(r, true);
      return s.length === 0 ? !t && un(o) ? o.value : o : Pn(o) ? o.getIn(s, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Ln(t)) return false;
        const r = t.value;
        return r == null || e && un(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const s = this.get(t, true);
      return Pn(s) ? s.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...s] = e;
      if (s.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (Pn(o)) o.setIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, Jo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
  }
  const l1 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function Ir(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const ds = (n, e, t) => n.endsWith(`
`) ? Ir(t, e) : t.includes(`
`) ? `
` + Ir(t, e) : (n.endsWith(" ") ? "" : " ") + t, hf = "flow", ic = "block", Ao = "quoted";
  function aa(n, e, t = "flow", { indentAtStart: r, lineWidth: s = 80, minContentWidth: o = 20, onFold: l, onOverflow: u } = {}) {
    if (!s || s < 0) return n;
    s < o && (o = 0);
    const d = Math.max(1 + o, 1 + s - e.length);
    if (n.length <= d) return n;
    const f = [], m = {};
    let g = s - e.length;
    typeof r == "number" && (r > s - Math.max(2, o) ? f.push(0) : g = s - r);
    let y, _, T = false, v = -1, A = -1, L = -1;
    t === ic && (v = wd(n, v, e.length), v !== -1 && (g = v + d));
    for (let B; B = n[v += 1]; ) {
      if (t === Ao && B === "\\") {
        switch (A = v, n[v + 1]) {
          case "x":
            v += 3;
            break;
          case "u":
            v += 5;
            break;
          case "U":
            v += 9;
            break;
          default:
            v += 1;
        }
        L = v;
      }
      if (B === `
`) t === ic && (v = wd(n, v, e.length)), g = v + e.length + d, y = void 0;
      else {
        if (B === " " && _ && _ !== " " && _ !== `
` && _ !== "	") {
          const C = n[v + 1];
          C && C !== " " && C !== `
` && C !== "	" && (y = v);
        }
        if (v >= g) if (y) f.push(y), g = y + d, y = void 0;
        else if (t === Ao) {
          for (; _ === " " || _ === "	"; ) _ = B, B = n[v += 1], T = true;
          const C = v > L + 1 ? v - 2 : A - 1;
          if (m[C]) return n;
          f.push(C), m[C] = true, g = C + d, y = void 0;
        } else T = true;
      }
      _ = B;
    }
    if (T && u && u(), f.length === 0) return n;
    l && l();
    let E = n.slice(0, f[0]);
    for (let B = 0; B < f.length; ++B) {
      const C = f[B], I = f[B + 1] || n.length;
      C === 0 ? E = `
${e}${n.slice(0, I)}` : (t === Ao && m[C] && (E += `${n[C]}\\`), E += `
${e}${n.slice(C + 1, I)}`);
    }
    return E;
  }
  function wd(n, e, t) {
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
  const la = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), ca = (n) => /^(%|---|\.\.\.)/m.test(n);
  function c1(n, e, t) {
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
    const { implicitKey: r } = e, s = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (ca(n) ? "  " : "");
    let l = "", u = 0;
    for (let d = 0, f = t[d]; f; f = t[++d]) if (f === " " && t[d + 1] === "\\" && t[d + 2] === "n" && (l += t.slice(u, d) + "\\ ", d += 1, u = d, f = "\\"), f === "\\") switch (t[d + 1]) {
      case "u":
        {
          l += t.slice(u, d);
          const m = t.substr(d + 2, 4);
          switch (m) {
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
              m.substr(0, 2) === "00" ? l += "\\x" + m.substr(2) : l += t.substr(d, 6);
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
    return l = u ? l + t.slice(u) : t, r ? l : aa(l, o, Ao, la(e, false));
  }
  function oc(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return _i(n, e);
    const t = e.indent || (ca(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : aa(r, t, hf, la(e, false));
  }
  function Rs(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = _i;
    else {
      const s = n.includes('"'), o = n.includes("'");
      s && !o ? r = oc : o && !s ? r = _i : r = t ? oc : _i;
    }
    return r(n, e);
  }
  let ac;
  try {
    ac = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    ac = /\n+(?!\n|$)/g;
  }
  function Mo({ comment: n, type: e, value: t }, r, s, o) {
    const { blockQuote: l, commentString: u, lineWidth: d } = r.options;
    if (!l || /\n[\t ]+$/.test(t)) return Rs(t, r);
    const f = r.indent || (r.forceBlockIndent || ca(t) ? "  " : ""), m = l === "literal" ? true : l === "folded" || e === gt.BLOCK_FOLDED ? false : e === gt.BLOCK_LITERAL ? true : !c1(t, d, f.length);
    if (!t) return m ? `|
` : `>
`;
    let g, y;
    for (y = t.length; y > 0; --y) {
      const I = t[y - 1];
      if (I !== `
` && I !== "	" && I !== " ") break;
    }
    let _ = t.substring(y);
    const T = _.indexOf(`
`);
    T === -1 ? g = "-" : t === _ || T !== _.length - 1 ? (g = "+", o && o()) : g = "", _ && (t = t.slice(0, -_.length), _[_.length - 1] === `
` && (_ = _.slice(0, -1)), _ = _.replace(ac, `$&${f}`));
    let v = false, A, L = -1;
    for (A = 0; A < t.length; ++A) {
      const I = t[A];
      if (I === " ") v = true;
      else if (I === `
`) L = A;
      else break;
    }
    let E = t.substring(0, L < A ? L + 1 : A);
    E && (t = t.substring(E.length), E = E.replace(/\n+/g, `$&${f}`));
    let C = (v ? f ? "2" : "1" : "") + g;
    if (n && (C += " " + u(n.replace(/ ?[\r\n]+/g, " ")), s && s()), !m) {
      const I = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let $ = false;
      const V = la(r, true);
      l !== "folded" && e !== gt.BLOCK_FOLDED && (V.onOverflow = () => {
        $ = true;
      });
      const Y = aa(`${E}${I}${_}`, f, ic, V);
      if (!$) return `>${C}
${f}${Y}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${C}
${f}${E}${t}${_}`;
  }
  function u1(n, e, t, r) {
    const { type: s, value: o } = n, { actualString: l, implicitKey: u, indent: d, indentStep: f, inFlow: m } = e;
    if (u && o.includes(`
`) || m && /[[\]{},]/.test(o)) return Rs(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || m || !o.includes(`
`) ? Rs(o, e) : Mo(n, e, t, r);
    if (!u && !m && s !== gt.PLAIN && o.includes(`
`)) return Mo(n, e, t, r);
    if (ca(o)) {
      if (d === "") return e.forceBlockIndent = true, Mo(n, e, t, r);
      if (u && d === f) return Rs(o, e);
    }
    const g = o.replace(/\n+/g, `$&
${d}`);
    if (l) {
      const y = (v) => {
        var _a;
        return v.default && v.tag !== "tag:yaml.org,2002:str" && ((_a = v.test) == null ? void 0 : _a.test(g));
      }, { compat: _, tags: T } = e.doc.schema;
      if (T.some(y) || (_ == null ? void 0 : _.some(y))) return Rs(o, e);
    }
    return u ? g : aa(g, d, hf, la(e, false));
  }
  function Vc(n, e, t, r) {
    const { implicitKey: s, inFlow: o } = e, l = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: u } = n;
    u !== gt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(l.value) && (u = gt.QUOTE_DOUBLE);
    const d = (m) => {
      switch (m) {
        case gt.BLOCK_FOLDED:
        case gt.BLOCK_LITERAL:
          return s || o ? Rs(l.value, e) : Mo(l, e, t, r);
        case gt.QUOTE_DOUBLE:
          return _i(l.value, e);
        case gt.QUOTE_SINGLE:
          return oc(l.value, e);
        case gt.PLAIN:
          return u1(l, e, t, r);
        default:
          return null;
      }
    };
    let f = d(u);
    if (f === null) {
      const { defaultKeyType: m, defaultStringType: g } = e.options, y = s && m || g;
      if (f = d(y), f === null) throw new Error(`Unsupported default string type ${y}`);
    }
    return f;
  }
  function ff(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: l1,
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
  function d1(n, e) {
    var _a;
    if (e.tag) {
      const s = n.filter((o) => o.tag === e.tag);
      if (s.length > 0) return s.find((o) => o.format === e.format) ?? s[0];
    }
    let t, r;
    if (un(e)) {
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
  function h1(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const s = [], o = (un(n) || Pn(n)) && n.anchor;
    o && af(o) && (t.add(o), s.push(`&${o}`));
    const l = n.tag ?? (e.default ? null : e.tag);
    return l && s.push(r.directives.tagString(l)), s.join(" ");
  }
  function zs(n, e, t, r) {
    var _a;
    if (Ln(n)) return n.toString(e, t, r);
    if (Ys(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a = e.resolvedAliases) == null ? void 0 : _a.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let s;
    const o = Cn(n) ? n : e.doc.createNode(n, {
      onTagObj: (d) => s = d
    });
    s ?? (s = d1(e.doc.schema.tags, o));
    const l = h1(o, s, e);
    l.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + l.length + 1);
    const u = typeof s.stringify == "function" ? s.stringify(o, e, t, r) : un(o) ? Vc(o, e, t, r) : o.toString(e, t, r);
    return l ? un(o) || u[0] === "{" || u[0] === "[" ? `${l} ${u}` : `${l}
${e.indent}${u}` : u;
  }
  function f1({ key: n, value: e }, t, r, s) {
    const { allNullValues: o, doc: l, indent: u, indentStep: d, options: { commentString: f, indentSeq: m, simpleKeys: g } } = t;
    let y = Cn(n) && n.comment || null;
    if (g) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (Pn(n) || !Cn(n) && typeof n == "object") {
        const V = "With simple keys, collection cannot be used as a key value";
        throw new Error(V);
      }
    }
    let _ = !g && (!n || y && e == null && !t.inFlow || Pn(n) || (un(n) ? n.type === gt.BLOCK_FOLDED || n.type === gt.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !_ && (g || !o),
      indent: u + d
    });
    let T = false, v = false, A = zs(n, t, () => T = true, () => v = true);
    if (!_ && !t.inFlow && A.length > 1024) {
      if (g) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      _ = true;
    }
    if (t.inFlow) {
      if (o || e == null) return T && r && r(), A === "" ? "?" : _ ? `? ${A}` : A;
    } else if (o && !g || e == null && _) return A = `? ${A}`, y && !T ? A += ds(A, t.indent, f(y)) : v && s && s(), A;
    T && (y = null), _ ? (y && (A += ds(A, t.indent, f(y))), A = `? ${A}
${u}:`) : (A = `${A}:`, y && (A += ds(A, t.indent, f(y))));
    let L, E, B;
    Cn(e) ? (L = !!e.spaceBefore, E = e.commentBefore, B = e.comment) : (L = false, E = null, B = null, e && typeof e == "object" && (e = l.createNode(e))), t.implicitKey = false, !_ && !y && un(e) && (t.indentAtStart = A.length + 1), v = false, !m && d.length >= 2 && !t.inFlow && !_ && Ui(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let C = false;
    const I = zs(e, t, () => C = true, () => v = true);
    let $ = " ";
    if (y || L || E) {
      if ($ = L ? `
` : "", E) {
        const V = f(E);
        $ += `
${Ir(V, t.indent)}`;
      }
      I === "" && !t.inFlow ? $ === `
` && B && ($ = `

`) : $ += `
${t.indent}`;
    } else if (!_ && Pn(e)) {
      const V = I[0], Y = I.indexOf(`
`), _e3 = Y !== -1, xe = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (_e3 || !xe) {
        let Ae = false;
        if (_e3 && (V === "&" || V === "!")) {
          let de = I.indexOf(" ");
          V === "&" && de !== -1 && de < Y && I[de + 1] === "!" && (de = I.indexOf(" ", de + 1)), (de === -1 || Y < de) && (Ae = true);
        }
        Ae || ($ = `
${t.indent}`);
      }
    } else (I === "" || I[0] === `
`) && ($ = "");
    return A += $ + I, t.inFlow ? C && r && r() : B && !C ? A += ds(A, t.indent, f(B)) : v && s && s(), A;
  }
  function pf(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const ao = "<<", $r = {
    identify: (n) => n === ao || typeof n == "symbol" && n.description === ao,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new gt(Symbol(ao)), {
      addToJSMap: mf
    }),
    stringify: () => ao
  }, p1 = (n, e) => ($r.identify(e) || un(e) && (!e.type || e.type === gt.PLAIN) && $r.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === $r.tag && t.default));
  function mf(n, e, t) {
    const r = vf(n, t);
    if (Ui(r)) for (const s of r.items) nl(n, e, s);
    else if (Array.isArray(r)) for (const s of r) nl(n, e, s);
    else nl(n, e, r);
  }
  function nl(n, e, t) {
    const r = vf(n, t);
    if (!$i(r)) throw new Error("Merge sources must be maps or map aliases");
    const s = r.toJSON(null, n, Map);
    for (const [o, l] of s) e instanceof Map ? e.has(o) || e.set(o, l) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: l,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function vf(n, e) {
    return n && Ys(e) ? e.resolve(n.doc, n) : e;
  }
  function gf(n, e, { key: t, value: r }) {
    if (Cn(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (p1(n, t)) mf(n, e, r);
    else {
      const s = dr(t, "", n);
      if (e instanceof Map) e.set(s, dr(r, s, n));
      else if (e instanceof Set) e.add(s);
      else {
        const o = m1(t, s, n), l = dr(r, o, n);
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
  function m1(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (Cn(n) && (t == null ? void 0 : t.doc)) {
      const r = ff(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const s = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(s);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), pf(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return s;
    }
    return JSON.stringify(e);
  }
  function qc(n, e, t) {
    const r = Li(n, void 0, t), s = Li(e, void 0, t);
    return new Gn(r, s);
  }
  class Gn {
    constructor(e, t = null) {
      Object.defineProperty(this, fr, {
        value: sf
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Cn(t) && (t = t.clone(e)), Cn(r) && (r = r.clone(e)), new Gn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return gf(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? f1(this, e, t, r) : JSON.stringify(this);
    }
  }
  function yf(n, e, t) {
    return (e.inFlow ?? n.flow ? g1 : v1)(n, e, t);
  }
  function v1({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: s, itemIndent: o, onChompKeep: l, onComment: u }) {
    const { indent: d, options: { commentString: f } } = t, m = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let g = false;
    const y = [];
    for (let T = 0; T < e.length; ++T) {
      const v = e[T];
      let A = null;
      if (Cn(v)) !g && v.spaceBefore && y.push(""), Qo(t, y, v.commentBefore, g), v.comment && (A = v.comment);
      else if (Ln(v)) {
        const E = Cn(v.key) ? v.key : null;
        E && (!g && E.spaceBefore && y.push(""), Qo(t, y, E.commentBefore, g));
      }
      g = false;
      let L = zs(v, m, () => A = null, () => g = true);
      A && (L += ds(L, o, f(A))), g && A && (g = false), y.push(r + L);
    }
    let _;
    if (y.length === 0) _ = s.start + s.end;
    else {
      _ = y[0];
      for (let T = 1; T < y.length; ++T) {
        const v = y[T];
        _ += v ? `
${d}${v}` : `
`;
      }
    }
    return n ? (_ += `
` + Ir(f(n), d), u && u()) : g && l && l(), _;
  }
  function g1({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: s, indentStep: o, flowCollectionPadding: l, options: { commentString: u } } = e;
    r += o;
    const d = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, m = 0;
    const g = [];
    for (let T = 0; T < n.length; ++T) {
      const v = n[T];
      let A = null;
      if (Cn(v)) v.spaceBefore && g.push(""), Qo(e, g, v.commentBefore, false), v.comment && (A = v.comment);
      else if (Ln(v)) {
        const E = Cn(v.key) ? v.key : null;
        E && (E.spaceBefore && g.push(""), Qo(e, g, E.commentBefore, false), E.comment && (f = true));
        const B = Cn(v.value) ? v.value : null;
        B ? (B.comment && (A = B.comment), B.commentBefore && (f = true)) : v.value == null && (E == null ? void 0 : E.comment) && (A = E.comment);
      }
      A && (f = true);
      let L = zs(v, d, () => A = null);
      f || (f = g.length > m || L.includes(`
`)), T < n.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = g.reduce((E, B) => E + B.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), f && (L += ",")), A && (L += ds(L, r, u(A))), g.push(L), m = g.length;
    }
    const { start: y, end: _ } = t;
    if (g.length === 0) return y + _;
    if (!f) {
      const T = g.reduce((v, A) => v + A.length + 2, 2);
      f = e.options.lineWidth > 0 && T > e.options.lineWidth;
    }
    if (f) {
      let T = y;
      for (const v of g) T += v ? `
${o}${s}${v}` : `
`;
      return `${T}
${s}${_}`;
    } else return `${y}${l}${g.join(" ")}${l}${_}`;
  }
  function Qo({ indent: n, options: { commentString: e } }, t, r, s) {
    if (r && s && (r = r.replace(/^\n+/, "")), r) {
      const o = Ir(e(r), n);
      t.push(o.trimStart());
    }
  }
  function hs(n, e) {
    const t = un(e) ? e.value : e;
    for (const r of n) if (Ln(r) && (r.key === e || r.key === t || un(r.key) && r.key.value === t)) return r;
  }
  class ur extends df {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Kr, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: s, replacer: o } = r, l = new this(e), u = (d, f) => {
        if (typeof o == "function") f = o.call(t, d, f);
        else if (Array.isArray(o) && !o.includes(d)) return;
        (f !== void 0 || s) && l.items.push(qc(d, f, r));
      };
      if (t instanceof Map) for (const [d, f] of t) u(d, f);
      else if (t && typeof t == "object") for (const d of Object.keys(t)) u(d, t[d]);
      return typeof e.sortMapEntries == "function" && l.items.sort(e.sortMapEntries), l;
    }
    add(e, t) {
      var _a;
      let r;
      Ln(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Gn(e, e == null ? void 0 : e.value) : r = new Gn(e.key, e.value);
      const s = hs(this.items, r.key), o = (_a = this.schema) == null ? void 0 : _a.sortMapEntries;
      if (s) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        un(s.value) && uf(r.value) ? s.value.value = r.value : s.value = r.value;
      } else if (o) {
        const l = this.items.findIndex((u) => o(r, u) < 0);
        l === -1 ? this.items.push(r) : this.items.splice(l, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = hs(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a;
      const s = (_a = hs(this.items, e)) == null ? void 0 : _a.value;
      return (!t && un(s) ? s.value : s) ?? void 0;
    }
    has(e) {
      return !!hs(this.items, e);
    }
    set(e, t) {
      this.add(new Gn(e, t), true);
    }
    toJSON(e, t, r) {
      const s = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(s);
      for (const o of this.items) gf(t, s, o);
      return s;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const s of this.items) if (!Ln(s)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), yf(this, e, {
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
  const Xs = {
    collection: "map",
    default: true,
    nodeClass: ur,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return $i(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => ur.from(n, e, t)
  };
  class gs extends df {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(qs, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = lo(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = lo(e);
      if (typeof r != "number") return;
      const s = this.items[r];
      return !t && un(s) ? s.value : s;
    }
    has(e) {
      const t = lo(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = lo(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const s = this.items[r];
      un(s) && uf(t) ? s.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let s = 0;
      for (const o of this.items) r.push(dr(o, String(s++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? yf(this, e, {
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
          o.items.push(Li(u, void 0, r));
        }
      }
      return o;
    }
  }
  function lo(n) {
    let e = un(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Ks = {
    collection: "seq",
    default: true,
    nodeClass: gs,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return Ui(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => gs.from(n, e, t)
  }, ua = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Vc(n, e, t, r);
    }
  }, da = {
    identify: (n) => n == null,
    createNode: () => new gt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new gt(null),
    stringify: ({ source: n }, e) => typeof n == "string" && da.test.test(n) ? n : e.options.nullStr
  }, Yc = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new gt(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Yc.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function xr({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
  const bf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: xr
  }, wf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : xr(n);
    }
  }, kf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new gt(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: xr
  }, ha = (n) => typeof n == "bigint" || Number.isInteger(n), Gc = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function _f(n, e, t) {
    const { value: r } = n;
    return ha(r) && r >= 0 ? t + r.toString(e) : xr(n);
  }
  const Sf = {
    identify: (n) => ha(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Gc(n, 2, 8, t),
    stringify: (n) => _f(n, 8, "0o")
  }, xf = {
    identify: ha,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Gc(n, 0, 10, t),
    stringify: xr
  }, Tf = {
    identify: (n) => ha(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Gc(n, 2, 16, t),
    stringify: (n) => _f(n, 16, "0x")
  }, y1 = [
    Xs,
    Ks,
    ua,
    da,
    Yc,
    Sf,
    xf,
    Tf,
    bf,
    wf,
    kf
  ];
  function kd(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const co = ({ value: n }) => JSON.stringify(n), b1 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: co
    },
    {
      identify: (n) => n == null,
      createNode: () => new gt(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: co
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: co
    },
    {
      identify: kd,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => kd(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: co
    }
  ], w1 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, k1 = [
    Xs,
    Ks
  ].concat(b1, w1), Xc = {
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
      if (e ?? (e = gt.BLOCK_LITERAL), e !== gt.QUOTE_DOUBLE) {
        const d = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / d), m = new Array(f);
        for (let g = 0, y = 0; g < f; ++g, y += d) m[g] = u.substr(y, d);
        u = m.join(e === gt.BLOCK_LITERAL ? `
` : " ");
      }
      return Vc({
        comment: n,
        type: e,
        value: u
      }, r, s, o);
    }
  };
  function Ef(n, e) {
    if (Ui(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Ln(r)) {
        if ($i(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const s = r.items[0] || new Gn(new gt(null));
          if (r.commentBefore && (s.key.commentBefore = s.key.commentBefore ? `${r.commentBefore}
${s.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = s.value ?? s.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = s;
        }
        n.items[t] = Ln(r) ? r : new Gn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function Af(n, e, t) {
    const { replacer: r } = t, s = new gs(n);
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
      s.items.push(qc(u, d, t));
    }
    return s;
  }
  const Kc = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Ef,
    createNode: Af
  };
  class Fs extends gs {
    constructor() {
      super(), this.add = ur.prototype.add.bind(this), this.delete = ur.prototype.delete.bind(this), this.get = ur.prototype.get.bind(this), this.has = ur.prototype.has.bind(this), this.set = ur.prototype.set.bind(this), this.tag = Fs.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const s of this.items) {
        let o, l;
        if (Ln(s) ? (o = dr(s.key, "", t), l = dr(s.value, o, t)) : o = dr(s, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, l);
      }
      return r;
    }
    static from(e, t, r) {
      const s = Af(e, t, r), o = new this();
      return o.items = s.items, o;
    }
  }
  Fs.tag = "tag:yaml.org,2002:omap";
  const Jc = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: Fs,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Ef(n, e), r = [];
      for (const { key: s } of t.items) un(s) && (r.includes(s.value) ? e(`Ordered maps must not include duplicate keys: ${s.value}`) : r.push(s.value));
      return Object.assign(new Fs(), t);
    },
    createNode: (n, e, t) => Fs.from(n, e, t)
  };
  function Mf({ value: n, source: e }, t) {
    return e && (n ? Pf : Cf).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const Pf = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new gt(true),
    stringify: Mf
  }, Cf = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new gt(false),
    stringify: Mf
  }, _1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: xr
  }, S1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : xr(n);
    }
  }, x1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new gt(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: xr
  }, Wi = (n) => typeof n == "bigint" || Number.isInteger(n);
  function fa(n, e, t, { intAsBigInt: r }) {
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
  function Qc(n, e, t) {
    const { value: r } = n;
    if (Wi(r)) {
      const s = r.toString(e);
      return r < 0 ? "-" + t + s.substr(1) : t + s;
    }
    return xr(n);
  }
  const T1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => fa(n, 2, 2, t),
    stringify: (n) => Qc(n, 2, "0b")
  }, E1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => fa(n, 1, 8, t),
    stringify: (n) => Qc(n, 8, "0")
  }, A1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => fa(n, 0, 10, t),
    stringify: xr
  }, M1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => fa(n, 2, 16, t),
    stringify: (n) => Qc(n, 16, "0x")
  };
  class Ns extends ur {
    constructor(e) {
      super(e), this.tag = Ns.tag;
    }
    add(e) {
      let t;
      Ln(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Gn(e.key, null) : t = new Gn(e, null), hs(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = hs(this.items, e);
      return !t && Ln(r) ? un(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = hs(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new Gn(e));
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
      if (t && Symbol.iterator in Object(t)) for (let l of t) typeof s == "function" && (l = s.call(t, l, l)), o.items.push(qc(l, null, r));
      return o;
    }
  }
  Ns.tag = "tag:yaml.org,2002:set";
  const Zc = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: Ns,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => Ns.from(n, e, t),
    resolve(n, e) {
      if ($i(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new Ns(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function eu(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, s = (l) => e ? BigInt(l) : Number(l), o = r.replace(/_/g, "").split(":").reduce((l, u) => l * s(60) + s(u), s(0));
    return t === "-" ? s(-1) * o : o;
  }
  function Lf(n) {
    let { value: e } = n, t = (l) => l;
    if (typeof e == "bigint") t = (l) => BigInt(l);
    else if (isNaN(e) || !isFinite(e)) return xr(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const s = t(60), o = [
      e % s
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / s, o.unshift(e % s), e >= 60 && (e = (e - o[0]) / s, o.unshift(e))), r + o.map((l) => String(l).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const Rf = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => eu(n, t),
    stringify: Lf
  }, If = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => eu(n, false),
    stringify: Lf
  }, pa = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(pa.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, s, o, l, u] = e.map(Number), d = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, s, o || 0, l || 0, u || 0, d);
      const m = e[8];
      if (m && m !== "Z") {
        let g = eu(m, false);
        Math.abs(g) < 30 && (g *= 60), f -= 6e4 * g;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, _d = [
    Xs,
    Ks,
    ua,
    da,
    Pf,
    Cf,
    T1,
    E1,
    A1,
    M1,
    _1,
    S1,
    x1,
    Xc,
    $r,
    Jc,
    Kc,
    Zc,
    Rf,
    If,
    pa
  ], Sd = /* @__PURE__ */ new Map([
    [
      "core",
      y1
    ],
    [
      "failsafe",
      [
        Xs,
        Ks,
        ua
      ]
    ],
    [
      "json",
      k1
    ],
    [
      "yaml11",
      _d
    ],
    [
      "yaml-1.1",
      _d
    ]
  ]), xd = {
    binary: Xc,
    bool: Yc,
    float: kf,
    floatExp: wf,
    floatNaN: bf,
    floatTime: If,
    int: xf,
    intHex: Tf,
    intOct: Sf,
    intTime: Rf,
    map: Xs,
    merge: $r,
    null: da,
    omap: Jc,
    pairs: Kc,
    seq: Ks,
    set: Zc,
    timestamp: pa
  }, P1 = {
    "tag:yaml.org,2002:binary": Xc,
    "tag:yaml.org,2002:merge": $r,
    "tag:yaml.org,2002:omap": Jc,
    "tag:yaml.org,2002:pairs": Kc,
    "tag:yaml.org,2002:set": Zc,
    "tag:yaml.org,2002:timestamp": pa
  };
  function rl(n, e, t) {
    const r = Sd.get(e);
    if (r && !n) return t && !r.includes($r) ? r.concat($r) : r.slice();
    let s = r;
    if (!s) if (Array.isArray(n)) s = [];
    else {
      const o = Array.from(Sd.keys()).filter((l) => l !== "yaml11").map((l) => JSON.stringify(l)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) s = s.concat(o);
    else typeof n == "function" && (s = n(s.slice()));
    return t && (s = s.concat($r)), s.reduce((o, l) => {
      const u = typeof l == "string" ? xd[l] : l;
      if (!u) {
        const d = JSON.stringify(l), f = Object.keys(xd).map((m) => JSON.stringify(m)).join(", ");
        throw new Error(`Unknown custom tag ${d}; use one of ${f}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const C1 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class tu {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: s, schema: o, sortMapEntries: l, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? rl(e, "compat") : e ? rl(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = s ? P1 : {}, this.tags = rl(t, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, Kr, {
        value: Xs
      }), Object.defineProperty(this, Pr, {
        value: ua
      }), Object.defineProperty(this, qs, {
        value: Ks
      }), this.sortMapEntries = typeof l == "function" ? l : l === true ? C1 : null;
    }
    clone() {
      const e = Object.create(tu.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function L1(n, e) {
    var _a;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const d = n.directives.toString(n);
      d ? (t.push(d), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const s = ff(n, e), { commentString: o } = s.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const d = o(n.commentBefore);
      t.unshift(Ir(d, ""));
    }
    let l = false, u = null;
    if (n.contents) {
      if (Cn(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const m = o(n.contents.commentBefore);
          t.push(Ir(m, ""));
        }
        s.forceBlockIndent = !!n.comment, u = n.contents.comment;
      }
      const d = u ? void 0 : () => l = true;
      let f = zs(n.contents, s, () => u = null, d);
      u && (f += ds(f, "", o(u))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(zs(n.contents, s));
    if ((_a = n.directives) == null ? void 0 : _a.docEnd) if (n.comment) {
      const d = o(n.comment);
      d.includes(`
`) ? (t.push("..."), t.push(Ir(d, ""))) : t.push(`... ${d}`);
    } else t.push("...");
    else {
      let d = n.comment;
      d && l && (d = d.replace(/^\n+/, "")), d && ((!l || u) && t[t.length - 1] !== "" && t.push(""), t.push(Ir(o(d), "")));
    }
    return t.join(`
`) + `
`;
  }
  class zi {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, fr, {
        value: sc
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (l = this.directives.yaml.version)) : this.directives = new qn({
        version: l
      }), this.setSchema(l, r), this.contents = e === void 0 ? null : this.createNode(e, s, r);
    }
    clone() {
      const e = Object.create(zi.prototype, {
        [fr]: {
          value: sc
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Cn(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      xs(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      xs(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = lf(this);
        e.anchor = !t || r.has(t) ? cf(t || "a", r) : t;
      }
      return new Hc(e.anchor);
    }
    createNode(e, t, r) {
      let s;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), s = t;
      else if (Array.isArray(t)) {
        const A = (E) => typeof E == "number" || E instanceof String || E instanceof Number, L = t.filter(A).map(String);
        L.length > 0 && (t = t.concat(L)), s = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: l, flow: u, keepUndefined: d, onTagObj: f, tag: m } = r ?? {}, { onAnchor: g, setAnchors: y, sourceObjects: _ } = i1(this, l || "a"), T = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: d ?? false,
        onAnchor: g,
        onTagObj: f,
        replacer: s,
        schema: this.schema,
        sourceObjects: _
      }, v = Li(e, m, T);
      return u && Pn(v) && (v.flow = true), y(), v;
    }
    createPair(e, t, r = {}) {
      const s = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new Gn(s, o);
    }
    delete(e) {
      return xs(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return ci(e) ? this.contents == null ? false : (this.contents = null, true) : xs(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Pn(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return ci(e) ? !t && un(this.contents) ? this.contents.value : this.contents : Pn(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Pn(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return ci(e) ? this.contents !== void 0 : Pn(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = Jo(this.schema, [
        e
      ], t) : xs(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      ci(e) ? this.contents = t : this.contents == null ? this.contents = Jo(this.schema, Array.from(e), t) : xs(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new qn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new qn({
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
      else if (r) this.schema = new tu(Object.assign(r, t));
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
      }, d = dr(this.contents, t ?? "", u);
      if (typeof o == "function") for (const { count: f, res: m } of u.anchors.values()) o(m, f);
      return typeof l == "function" ? Ls(l, {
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
      return L1(this, e);
    }
  }
  function xs(n) {
    if (Pn(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Of extends Error {
    constructor(e, t, r, s) {
      super(), this.name = e, this.code = r, this.message = s, this.pos = t;
    }
  }
  class ui extends Of {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class R1 extends Of {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const Td = (n, e) => (t) => {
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
  function js(n, { flow: e, indicator: t, next: r, offset: s, onError: o, parentIndent: l, startOnNewline: u }) {
    let d = false, f = u, m = u, g = "", y = "", _ = false, T = false, v = null, A = null, L = null, E = null, B = null, C = null, I = null;
    for (const Y of n) switch (T && (Y.type !== "space" && Y.type !== "newline" && Y.type !== "comma" && o(Y.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), T = false), v && (f && Y.type !== "comment" && Y.type !== "newline" && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), v = null), Y.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && Y.source.includes("	") && (v = Y), m = true;
        break;
      case "comment": {
        m || o(Y, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const _e3 = Y.source.substring(1) || " ";
        g ? g += y + _e3 : g = _e3, y = "", f = false;
        break;
      }
      case "newline":
        f ? g ? g += Y.source : (!C || t !== "seq-item-ind") && (d = true) : y += Y.source, f = true, _ = true, (A || L) && (E = Y), m = true;
        break;
      case "anchor":
        A && o(Y, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), Y.source.endsWith(":") && o(Y.offset + Y.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), A = Y, I ?? (I = Y.offset), f = false, m = false, T = true;
        break;
      case "tag": {
        L && o(Y, "MULTIPLE_TAGS", "A node can have at most one tag"), L = Y, I ?? (I = Y.offset), f = false, m = false, T = true;
        break;
      }
      case t:
        (A || L) && o(Y, "BAD_PROP_ORDER", `Anchors and tags must be after the ${Y.source} indicator`), C && o(Y, "UNEXPECTED_TOKEN", `Unexpected ${Y.source} in ${e ?? "collection"}`), C = Y, f = t === "seq-item-ind" || t === "explicit-key-ind", m = false;
        break;
      case "comma":
        if (e) {
          B && o(Y, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), B = Y, f = false, m = false;
          break;
        }
      default:
        o(Y, "UNEXPECTED_TOKEN", `Unexpected ${Y.type} token`), f = false, m = false;
    }
    const $ = n[n.length - 1], V = $ ? $.offset + $.source.length : s;
    return T && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), v && (f && v.indent <= l || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: B,
      found: C,
      spaceBefore: d,
      comment: g,
      hasNewline: _,
      anchor: A,
      tag: L,
      newlineAfterProp: E,
      end: V,
      start: I ?? V
    };
  }
  function Ri(n) {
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
          if (Ri(e.key) || Ri(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function lc(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Ri(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Ff(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const s = typeof r == "function" ? r : (o, l) => o === l || un(o) && un(l) && o.value === l.value;
    return e.some((o) => s(o.key, t));
  }
  const Ed = "All mapping items must start at the same column";
  function I1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a;
    const l = (o == null ? void 0 : o.nodeClass) ?? ur, u = new l(t.schema);
    t.atRoot && (t.atRoot = false);
    let d = r.offset, f = null;
    for (const m of r.items) {
      const { start: g, key: y, sep: _, value: T } = m, v = js(g, {
        indicator: "explicit-key-ind",
        next: y ?? (_ == null ? void 0 : _[0]),
        offset: d,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      }), A = !v.found;
      if (A) {
        if (y && (y.type === "block-seq" ? s(d, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && s(d, "BAD_INDENT", Ed)), !v.anchor && !v.tag && !_) {
          f = v.end, v.comment && (u.comment ? u.comment += `
` + v.comment : u.comment = v.comment);
          continue;
        }
        (v.newlineAfterProp || Ri(y)) && s(y ?? g[g.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a = v.found) == null ? void 0 : _a.indent) !== r.indent && s(d, "BAD_INDENT", Ed);
      t.atKey = true;
      const L = v.end, E = y ? n(t, y, v, s) : e(t, L, g, null, v, s);
      t.schema.compat && lc(r.indent, y, s), t.atKey = false, Ff(t, u.items, E) && s(L, "DUPLICATE_KEY", "Map keys must be unique");
      const B = js(_ ?? [], {
        indicator: "map-value-ind",
        next: T,
        offset: E.range[2],
        onError: s,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (d = B.end, B.found) {
        A && ((T == null ? void 0 : T.type) === "block-map" && !B.hasNewline && s(d, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && v.start < B.found.offset - 1024 && s(E.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const C = T ? n(t, T, B, s) : e(t, d, _, null, B, s);
        t.schema.compat && lc(r.indent, T, s), d = C.range[2];
        const I = new Gn(E, C);
        t.options.keepSourceTokens && (I.srcToken = m), u.items.push(I);
      } else {
        A && s(E.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), B.comment && (E.comment ? E.comment += `
` + B.comment : E.comment = B.comment);
        const C = new Gn(E);
        t.options.keepSourceTokens && (C.srcToken = m), u.items.push(C);
      }
    }
    return f && f < d && s(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      d,
      f ?? d
    ], u;
  }
  function O1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    const l = (o == null ? void 0 : o.nodeClass) ?? gs, u = new l(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let d = r.offset, f = null;
    for (const { start: m, value: g } of r.items) {
      const y = js(m, {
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
      const _ = g ? n(t, g, y, s) : e(t, y.end, m, null, y, s);
      t.schema.compat && lc(r.indent, g, s), d = _.range[2], u.items.push(_);
    }
    return u.range = [
      r.offset,
      d,
      f ?? d
    ], u;
  }
  function ji(n, e, t, r) {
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
            const m = d.substring(1) || " ";
            s ? s += l + m : s = m, l = "";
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
  const sl = "Block collections are not allowed within flow collections", il = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function F1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a;
    const l = r.start.source === "{", u = l ? "flow map" : "flow sequence", d = (o == null ? void 0 : o.nodeClass) ?? (l ? ur : gs), f = new d(t.schema);
    f.flow = true;
    const m = t.atRoot;
    m && (t.atRoot = false), t.atKey && (t.atKey = false);
    let g = r.offset + r.start.source.length;
    for (let A = 0; A < r.items.length; ++A) {
      const L = r.items[A], { start: E, key: B, sep: C, value: I } = L, $ = js(E, {
        flow: u,
        indicator: "explicit-key-ind",
        next: B ?? (C == null ? void 0 : C[0]),
        offset: g,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!$.found) {
        if (!$.anchor && !$.tag && !C && !I) {
          A === 0 && $.comma ? s($.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : A < r.items.length - 1 && s($.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), $.comment && (f.comment ? f.comment += `
` + $.comment : f.comment = $.comment), g = $.end;
          continue;
        }
        !l && t.options.strict && Ri(B) && s(B, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (A === 0) $.comma && s($.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if ($.comma || s($.start, "MISSING_CHAR", `Missing , between ${u} items`), $.comment) {
        let V = "";
        e: for (const Y of E) switch (Y.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            V = Y.source.substring(1);
            break e;
          default:
            break e;
        }
        if (V) {
          let Y = f.items[f.items.length - 1];
          Ln(Y) && (Y = Y.value ?? Y.key), Y.comment ? Y.comment += `
` + V : Y.comment = V, $.comment = $.comment.substring(V.length + 1);
        }
      }
      if (!l && !C && !$.found) {
        const V = I ? n(t, I, $, s) : e(t, $.end, C, null, $, s);
        f.items.push(V), g = V.range[2], il(I) && s(V.range, "BLOCK_IN_FLOW", sl);
      } else {
        t.atKey = true;
        const V = $.end, Y = B ? n(t, B, $, s) : e(t, V, E, null, $, s);
        il(B) && s(Y.range, "BLOCK_IN_FLOW", sl), t.atKey = false;
        const _e3 = js(C ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: I,
          offset: Y.range[2],
          onError: s,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (_e3.found) {
          if (!l && !$.found && t.options.strict) {
            if (C) for (const de of C) {
              if (de === _e3.found) break;
              if (de.type === "newline") {
                s(de, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            $.start < _e3.found.offset - 1024 && s(_e3.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else I && ("source" in I && ((_a = I.source) == null ? void 0 : _a[0]) === ":" ? s(I, "MISSING_CHAR", `Missing space after : in ${u}`) : s(_e3.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const xe = I ? n(t, I, _e3, s) : _e3.found ? e(t, _e3.end, C, null, _e3, s) : null;
        xe ? il(I) && s(xe.range, "BLOCK_IN_FLOW", sl) : _e3.comment && (Y.comment ? Y.comment += `
` + _e3.comment : Y.comment = _e3.comment);
        const Ae = new Gn(Y, xe);
        if (t.options.keepSourceTokens && (Ae.srcToken = L), l) {
          const de = f;
          Ff(t, de.items, Y) && s(V, "DUPLICATE_KEY", "Map keys must be unique"), de.items.push(Ae);
        } else {
          const de = new ur(t.schema);
          de.flow = true, de.items.push(Ae);
          const be = (xe ?? Y).range;
          de.range = [
            Y.range[0],
            be[1],
            be[2]
          ], f.items.push(de);
        }
        g = xe ? xe.range[2] : _e3.end;
      }
    }
    const y = l ? "}" : "]", [_, ...T] = r.end;
    let v = g;
    if ((_ == null ? void 0 : _.source) === y) v = _.offset + _.source.length;
    else {
      const A = u[0].toUpperCase() + u.substring(1), L = m ? `${A} must end with a ${y}` : `${A} in block collection must be sufficiently indented and end with a ${y}`;
      s(g, m ? "MISSING_CHAR" : "BAD_INDENT", L), _ && _.source.length !== 1 && T.unshift(_);
    }
    if (T.length > 0) {
      const A = ji(T, v, t.options.strict, s);
      A.comment && (f.comment ? f.comment += `
` + A.comment : f.comment = A.comment), f.range = [
        r.offset,
        v,
        A.offset
      ];
    } else f.range = [
      r.offset,
      v,
      v
    ];
    return f;
  }
  function ol(n, e, t, r, s, o) {
    const l = t.type === "block-map" ? I1(n, e, t, r, o) : t.type === "block-seq" ? O1(n, e, t, r, o) : F1(n, e, t, r, o), u = l.constructor;
    return s === "!" || s === u.tagName ? (l.tag = u.tagName, l) : (s && (l.tag = s), l);
  }
  function N1(n, e, t, r, s) {
    var _a;
    const o = r.tag, l = o ? e.directives.tagName(o.source, (y) => s(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: _ } = r, T = y && o ? y.offset > o.offset ? y : o : y ?? o;
      T && (!_ || _.offset < T.offset) && s(T, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !l || l === "!" || l === ur.tagName && u === "map" || l === gs.tagName && u === "seq") return ol(n, e, t, s, l);
    let d = e.schema.tags.find((y) => y.tag === l && y.collection === u);
    if (!d) {
      const y = e.schema.knownTags[l];
      if ((y == null ? void 0 : y.collection) === u) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), d = y;
      else return y ? s(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${u} collection, but expects ${y.collection ?? "scalar"}`, true) : s(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${l}`, true), ol(n, e, t, s, l);
    }
    const f = ol(n, e, t, s, l, d), m = ((_a = d.resolve) == null ? void 0 : _a.call(d, f, (y) => s(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, g = Cn(m) ? m : new gt(m);
    return g.range = f.range, g.tag = l, (d == null ? void 0 : d.format) && (g.format = d.format), g;
  }
  function D1(n, e, t) {
    const r = e.offset, s = B1(e, n.options.strict, t);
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
    const o = s.mode === ">" ? gt.BLOCK_FOLDED : gt.BLOCK_LITERAL, l = e.source ? $1(e.source) : [];
    let u = l.length;
    for (let v = l.length - 1; v >= 0; --v) {
      const A = l[v][1];
      if (A === "" || A === "\r") u = v;
      else break;
    }
    if (u === 0) {
      const v = s.chomp === "+" && l.length > 0 ? `
`.repeat(Math.max(1, l.length - 1)) : "";
      let A = r + s.length;
      return e.source && (A += e.source.length), {
        value: v,
        type: o,
        comment: s.comment,
        range: [
          r,
          A,
          A
        ]
      };
    }
    let d = e.indent + s.indent, f = e.offset + s.length, m = 0;
    for (let v = 0; v < u; ++v) {
      const [A, L] = l[v];
      if (L === "" || L === "\r") s.indent === 0 && A.length > d && (d = A.length);
      else {
        A.length < d && t(f + A.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), s.indent === 0 && (d = A.length), m = v, d === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += A.length + L.length + 1;
    }
    for (let v = l.length - 1; v >= u; --v) l[v][0].length > d && (u = v + 1);
    let g = "", y = "", _ = false;
    for (let v = 0; v < m; ++v) g += l[v][0].slice(d) + `
`;
    for (let v = m; v < u; ++v) {
      let [A, L] = l[v];
      f += A.length + L.length + 1;
      const E = L[L.length - 1] === "\r";
      if (E && (L = L.slice(0, -1)), L && A.length < d) {
        const C = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - L.length - (E ? 2 : 1), "BAD_INDENT", C), A = "";
      }
      o === gt.BLOCK_LITERAL ? (g += y + A.slice(d) + L, y = `
`) : A.length > d || L[0] === "	" ? (y === " " ? y = `
` : !_ && y === `
` && (y = `

`), g += y + A.slice(d) + L, y = `
`, _ = true) : L === "" ? y === `
` ? g += `
` : y = `
` : (g += y + L, y = " ", _ = false);
    }
    switch (s.chomp) {
      case "-":
        break;
      case "+":
        for (let v = u; v < l.length; ++v) g += `
` + l[v][0].slice(d);
        g[g.length - 1] !== `
` && (g += `
`);
        break;
      default:
        g += `
`;
    }
    const T = r + s.length + e.source.length;
    return {
      value: g,
      type: o,
      comment: s.comment,
      range: [
        r,
        T,
        T
      ]
    };
  }
  function B1({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: s } = e[0], o = s[0];
    let l = 0, u = "", d = -1;
    for (let y = 1; y < s.length; ++y) {
      const _ = s[y];
      if (!u && (_ === "-" || _ === "+")) u = _;
      else {
        const T = Number(_);
        !l && T ? l = T : d === -1 && (d = n + y);
      }
    }
    d !== -1 && r(d, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${s}`);
    let f = false, m = "", g = s.length;
    for (let y = 1; y < e.length; ++y) {
      const _ = e[y];
      switch (_.type) {
        case "space":
          f = true;
        case "newline":
          g += _.source.length;
          break;
        case "comment":
          t && !f && r(_, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), g += _.source.length, m = _.source.substring(1);
          break;
        case "error":
          r(_, "UNEXPECTED_TOKEN", _.message), g += _.source.length;
          break;
        default: {
          const T = `Unexpected token in block scalar header: ${_.type}`;
          r(_, "UNEXPECTED_TOKEN", T);
          const v = _.source;
          v && typeof v == "string" && (g += v.length);
        }
      }
    }
    return {
      mode: o,
      indent: l,
      chomp: u,
      comment: m,
      length: g
    };
  }
  function $1(n) {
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
  function U1(n, e, t) {
    const { offset: r, type: s, source: o, end: l } = n;
    let u, d;
    const f = (y, _, T) => t(r + y, _, T);
    switch (s) {
      case "scalar":
        u = gt.PLAIN, d = W1(o, f);
        break;
      case "single-quoted-scalar":
        u = gt.QUOTE_SINGLE, d = z1(o, f);
        break;
      case "double-quoted-scalar":
        u = gt.QUOTE_DOUBLE, d = j1(o, f);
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
    const m = r + o.length, g = ji(l, m, e, t);
    return {
      value: d,
      type: u,
      comment: g.comment,
      range: [
        r,
        m,
        g.offset
      ]
    };
  }
  function W1(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Nf(n);
  }
  function z1(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Nf(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Nf(n) {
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
  function j1(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const s = n[r];
      if (!(s === "\r" && n[r + 1] === `
`)) if (s === `
`) {
        const { fold: o, offset: l } = H1(n, r);
        t += o, r = l;
      } else if (s === "\\") {
        let o = n[++r];
        const l = V1[o];
        if (l) t += l;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += q1(n, r + 1, u, e), r += u;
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
  function H1(n, e) {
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
  const V1 = {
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
  function q1(n, e, t, r) {
    const s = n.substr(e, t), l = s.length === t && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
    try {
      return String.fromCodePoint(l);
    } catch {
      const u = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function Df(n, e, t, r) {
    const { value: s, type: o, comment: l, range: u } = e.type === "block-scalar" ? D1(n, e, r) : U1(e, n.options.strict, r), d = t ? n.directives.tagName(t.source, (g) => r(t, "TAG_RESOLVE_FAILED", g)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[Pr] : d ? f = Y1(n.schema, s, d, t, r) : e.type === "scalar" ? f = G1(n, s, e, r) : f = n.schema[Pr];
    let m;
    try {
      const g = f.resolve(s, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      m = un(g) ? g : new gt(g);
    } catch (g) {
      const y = g instanceof Error ? g.message : String(g);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), m = new gt(s);
    }
    return m.range = u, m.source = s, o && (m.type = o), d && (m.tag = d), f.format && (m.format = f.format), l && (m.comment = l), m;
  }
  function Y1(n, e, t, r, s) {
    var _a;
    if (t === "!") return n[Pr];
    const o = [];
    for (const u of n.tags) if (!u.collection && u.tag === t) if (u.default && u.test) o.push(u);
    else return u;
    for (const u of o) if ((_a = u.test) == null ? void 0 : _a.test(e)) return u;
    const l = n.knownTags[t];
    return l && !l.collection ? (n.tags.push(Object.assign({}, l, {
      default: false,
      test: void 0
    })), l) : (s(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[Pr]);
  }
  function G1({ atKey: n, directives: e, schema: t }, r, s, o) {
    const l = t.tags.find((u) => {
      var _a;
      return (u.default === true || n && u.default === "key") && ((_a = u.test) == null ? void 0 : _a.test(r));
    }) || t[Pr];
    if (t.compat) {
      const u = t.compat.find((d) => {
        var _a;
        return d.default && ((_a = d.test) == null ? void 0 : _a.test(r));
      }) ?? t[Pr];
      if (l.tag !== u.tag) {
        const d = e.tagString(l.tag), f = e.tagString(u.tag), m = `Value may be parsed as either ${d} or ${f}`;
        o(s, "TAG_RESOLVE_FAILED", m, true);
      }
    }
    return l;
  }
  function X1(n, e, t) {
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
  const K1 = {
    composeNode: Bf,
    composeEmptyNode: nu
  };
  function Bf(n, e, t, r) {
    const s = n.atKey, { spaceBefore: o, comment: l, anchor: u, tag: d } = t;
    let f, m = true;
    switch (e.type) {
      case "alias":
        f = J1(n, e, r), (u || d) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Df(n, e, d, r), u && (f.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = N1(K1, n, e, t, r), u && (f.anchor = u.source.substring(1));
        } catch (g) {
          const y = g instanceof Error ? g.message : String(g);
          r(e, "RESOURCE_EXHAUSTION", y);
        }
        break;
      default: {
        const g = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", g), m = false;
      }
    }
    return f ?? (f = nu(n, e.offset, void 0, null, t, r)), u && f.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), s && n.options.stringKeys && (!un(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(d ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), l && (e.type === "scalar" && e.source === "" ? f.comment = l : f.commentBefore = l), n.options.keepSourceTokens && m && (f.srcToken = e), f;
  }
  function nu(n, e, t, r, { spaceBefore: s, comment: o, anchor: l, tag: u, end: d }, f) {
    const m = {
      type: "scalar",
      offset: X1(e, t, r),
      indent: -1,
      source: ""
    }, g = Df(n, m, u, f);
    return l && (g.anchor = l.source.substring(1), g.anchor === "" && f(l, "BAD_ALIAS", "Anchor cannot be an empty string")), s && (g.spaceBefore = true), o && (g.comment = o, g.range[2] = d), g;
  }
  function J1({ options: n }, { offset: e, source: t, end: r }, s) {
    const o = new Hc(t.substring(1));
    o.source === "" && s(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && s(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const l = e + t.length, u = ji(r, l, n.strict, s);
    return o.range = [
      e,
      l,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function Q1(n, e, { offset: t, start: r, value: s, end: o }, l) {
    const u = Object.assign({
      _directives: e
    }, n), d = new zi(void 0, u), f = {
      atKey: false,
      atRoot: true,
      directives: d.directives,
      options: d.options,
      schema: d.schema
    }, m = js(r, {
      indicator: "doc-start",
      next: s ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: l,
      parentIndent: 0,
      startOnNewline: true
    });
    m.found && (d.directives.docStart = true, s && (s.type === "block-map" || s.type === "block-seq") && !m.hasNewline && l(m.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), d.contents = s ? Bf(f, s, m, l) : nu(f, m.end, r, null, m, l);
    const g = d.contents.range[2], y = ji(o, g, false, l);
    return y.comment && (d.comment = y.comment), d.range = [
      t,
      g,
      y.offset
    ], d;
  }
  function ri(n) {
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
  function Ad(n) {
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
  class Z1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, s, o) => {
        const l = ri(t);
        o ? this.warnings.push(new R1(l, r, s)) : this.errors.push(new ui(l, r, s));
      }, this.directives = new qn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: s } = Ad(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (s || e.directives.docStart || !o) e.commentBefore = r;
        else if (Pn(o) && !o.flow && o.items.length > 0) {
          let l = o.items[0];
          Ln(l) && (l = l.key);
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
        comment: Ad(this.prelude).comment,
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
            const o = ri(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, s);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = Q1(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new ui(ri(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new ui(ri(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = ji(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new ui(ri(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), s = new zi(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), s.range = [
          0,
          t,
          t
        ], this.decorate(s, false), yield s;
      }
    }
  }
  const $f = "\uFEFF", Uf = "", Wf = "", cc = "";
  function ek(n) {
    switch (n) {
      case $f:
        return "byte-order-mark";
      case Uf:
        return "doc-mode";
      case Wf:
        return "flow-error-end";
      case cc:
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
  function yr(n) {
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
  const Md = new Set("0123456789ABCDEFabcdef"), tk = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), uo = new Set(",[]{}"), nk = new Set(` ,[]{}
\r	`), al = (n) => !n || nk.has(n);
  class rk {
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
        if ((r === "---" || r === "...") && yr(this.buffer[e + 3])) return -1;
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
      if (e[0] === $f && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield Uf, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && yr(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !yr(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && yr(t)) {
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
          return yield* this.pushUntil(al), "doc";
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
      if ((r !== -1 && r < this.indentNext && s[0] !== "#" || r === 0 && (s.startsWith("---") || s.startsWith("...")) && yr(s[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (s[0] === "]" || s[0] === "}"))) return this.flowLevel = 0, yield Wf, yield* this.parseLineStart();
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
          return yield* this.pushUntil(al), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const l = this.charAt(1);
          if (this.flowKey || yr(l) || l === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => yr(t) || t === "#");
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
      return yield cc, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, s;
      for (; s = this.buffer[++r]; ) if (s === ":") {
        const o = this.buffer[r + 1];
        if (yr(o) || e && uo.has(o)) break;
        t = r;
      } else if (yr(s)) {
        let o = this.buffer[r + 1];
        if (s === "\r" && (o === `
` ? (r += 1, s = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && uo.has(o)) break;
        if (s === `
`) {
          const l = this.continueScalar(r + 1);
          if (l === -1) break;
          r = Math.max(r, l - 2);
        }
      } else {
        if (e && uo.has(s)) break;
        t = r;
      }
      return !s && !this.atEnd ? this.setNext("plain-scalar") : (yield cc, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(al)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (yr(t) || e && uo.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !yr(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (tk.has(t)) t = this.buffer[++e];
        else if (t === "%" && Md.has(this.buffer[e + 1]) && Md.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class sk {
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
  function Vr(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function Pd(n) {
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
  function zf(n) {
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
  function ho(n) {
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
  function Ts(n) {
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
  function Cd(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !Vr(e.start, "explicit-key-ind") && !Vr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, zf(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class ik {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new rk(), this.onNewLine = e;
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
      const t = ek(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && Cd(t), r.type) {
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
          s && !s.sep && !s.value && s.start.length > 0 && Pd(s.start) === -1 && (t.indent === 0 || s.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = s.start : r.items.push({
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
          Pd(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = ho(this.peek(2)), r = Ts(t);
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
            else if (Vr(t.sep, "map-value-ind")) this.stack.push({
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
            else if (zf(t.key) && !Vr(t.sep, "newline")) {
              const l = Ts(t.start), u = t.key, d = t.sep;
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
            else if (Vr(t.start, "newline")) Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const l = Ts(t.start);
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
            }) : Vr(t.sep, "map-value-ind") ? this.stack.push({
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
                if (!t.explicitKey && t.sep && !Vr(t.sep, "newline")) {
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
          t.value || Vr(t.start, "seq-item-ind") ? e.items.push({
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
          const s = ho(r), o = Ts(s);
          Cd(e);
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
          const t = ho(e), r = Ts(t);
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
          const t = ho(e), r = Ts(t);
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
  function ok(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new sk() || null,
      prettyErrors: e
    };
  }
  function ak(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = ok(e), s = new ik(t == null ? void 0 : t.addNewLine), o = new Z1(e);
    let l = null;
    for (const u of o.compose(s.parse(n), true, n.length)) if (!l) l = u;
    else if (l.options.logLevel !== "silent") {
      l.errors.push(new ui(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (l.errors.forEach(Td(n, t)), l.warnings.forEach(Td(n, t))), l;
  }
  function Ds(n, e, t) {
    let r;
    const s = ak(n, t);
    if (!s) return null;
    if (s.warnings.forEach((o) => pf(s.options.logLevel, o)), s.errors.length > 0) {
      if (s.options.logLevel !== "silent") throw s.errors[0];
      s.errors = [];
    }
    return s.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function uc(n, e, t) {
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
    return Bi(n) && !r ? n.toString(t) : new zi(n, r, t).toString(t);
  }
  const lk = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function ck(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = lk[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function uk(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function dk(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, s] = uk(e), o = [], l = [];
    let u = 0;
    for (const [_, T] of n) {
      const v = t.encode(_), A = ck(T), L = new Uint8Array(30 + v.length), E = new DataView(L.buffer);
      E.setUint32(0, 67324752, true), E.setUint16(4, 20, true), E.setUint16(6, 2048, true), E.setUint16(8, 0, true), E.setUint16(10, r, true), E.setUint16(12, s, true), E.setUint32(14, A, true), E.setUint32(18, T.length, true), E.setUint32(22, T.length, true), E.setUint16(26, v.length, true), L.set(v, 30);
      const B = new Uint8Array(46 + v.length), C = new DataView(B.buffer);
      C.setUint32(0, 33639248, true), C.setUint16(4, 20, true), C.setUint16(6, 20, true), C.setUint16(8, 2048, true), C.setUint16(10, 0, true), C.setUint16(12, r, true), C.setUint16(14, s, true), C.setUint32(16, A, true), C.setUint32(20, T.length, true), C.setUint32(24, T.length, true), C.setUint16(28, v.length, true), C.setUint32(42, u, true), B.set(v, 46), o.push(L, T), l.push(B), u += L.length + T.length;
    }
    const d = l.reduce((_, T) => _ + T.length, 0), f = new Uint8Array(22), m = new DataView(f.buffer);
    m.setUint32(0, 101010256, true), m.setUint16(8, n.length, true), m.setUint16(10, n.length, true), m.setUint32(12, d, true), m.setUint32(16, u, true);
    const g = new Uint8Array(u + d + f.length);
    let y = 0;
    for (const _ of [
      ...o,
      ...l,
      f
    ]) g.set(_, y), y += _.length;
    return g;
  }
  const jf = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function hk(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function fk(n) {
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
      const d = e.getUint16(s + 10, true), f = e.getUint32(s + 20, true), m = e.getUint16(s + 28, true), g = e.getUint16(s + 30, true), y = e.getUint16(s + 32, true), _ = e.getUint32(s + 42, true), T = o.decode(n.subarray(s + 46, s + 46 + m)), v = _ + 30 + e.getUint16(_ + 26, true) + e.getUint16(_ + 28, true), A = n.subarray(v, v + f);
      T.endsWith("/") || (d === 0 ? l.set(T, A.slice()) : d === 8 && l.set(T, await hk(A))), s += 46 + m + g + y;
    }
    return l;
  }
  const Hf = "MICROPOLIS-GAME.yml", Vf = "city.cty", qf = "city.mop", Yf = 27120, pk = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, mk = (n) => pk + uc(n, {
    lineWidth: 100
  });
  function vk(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        Hf,
        r.encode(mk(n))
      ],
      [
        Vf,
        e.slice(0, Yf)
      ],
      [
        qf,
        e
      ],
      ...t
    ];
  }
  const ll = (n, e, t = []) => dk(vk(n, e, t));
  async function cl(n) {
    var _a, _b2;
    if (!jf(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await fk(n), t = e.get(Hf), r = t ? Ds(new TextDecoder().decode(t)) : null, s = e.get(((_a = r == null ? void 0 : r.city) == null ? void 0 : _a.tiles) ?? qf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Vf) ?? null;
    return {
      game: r,
      city: s,
      files: e
    };
  }
  const ul = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, Po = [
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
  ], ma = (n) => Po.find((e) => e.id === n) ?? null;
  function gk(n, e) {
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
  const yk = 0.5;
  function Ld(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, s = e & 255;
    return (255 << 24 | s << 16 | r << 8 | t) >>> 0;
  }
  const dc = "micropolis-map-overlay";
  function bk() {
    var _a, _b2;
    try {
      return ((_b2 = ma((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(dc))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const br = Ht({
    id: bk()
  });
  function di(n) {
    var _a;
    br.id = ((_a = ma(n)) == null ? void 0 : _a.id) ?? "";
    try {
      br.id ? localStorage.setItem(dc, br.id) : localStorage.removeItem(dc);
    } catch {
    }
  }
  const wk = "Micropolis City - Don Hopkins' Web Edition";
  function hc(n, e = crypto.randomUUID(), t) {
    var _a;
    const r = he, s = (_a = r.simulator) == null ? void 0 : _a.micropolis, o = r.mapCamera, l = {
      ...o ? {
        view: {
          panX: dl(o.panX),
          panY: dl(o.panY),
          zoom: dl(o.zoom, 4)
        }
      } : {},
      tool: Xt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: br.id || void 0,
      panels: JSON.parse(Hw()),
      tool_palette: {
        shown: En.shown,
        width: En.width
      }
    }, u = r.messageLog.slice(-500).map((d) => ({
      year: d.year,
      month: d.month,
      index: d.index,
      text: Us(d.index),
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
      saved_by: wk,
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
  const dl = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Gf(n) {
    const e = n.ui ?? {}, t = he.simulator;
    if (e.panels) try {
      Vw(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== En.shown && So(), As(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), _c(e.tile_set)), e.overlay !== void 0 && di(e.overlay ?? ""), e.tool && Xt.setActiveTool(e.tool), e.speed && Vs(e.speed).id === e.speed && on.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && he.setMapCamera(e.view);
  }
  var kk = J('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), _k = J("<dt>Score</dt><dd> </dd>", 1), Sk = J("<dt>Level</dt><dd> </dd>", 1), xk = J("<dt>Speed</dt><dd> </dd>", 1), Tk = J("<dt>Tile set</dt><dd> </dd>", 1), Ek = J("<dt>Overlay</dt><dd> </dd>", 1), Ak = J("<dt>Messages</dt><dd> </dd>", 1), Mk = J("<!> <!> <!> <!> <!> <!>", 1), Pk = J('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Ck = J('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Lk = J('<p class="none">No games saved yet.</p>'), Rk = J("<option> </option>"), Ik = J("<option> </option>"), Ok = J('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Fk = J('<p class="note svelte-1m9rd6u" role="status"> </p>'), Nk = J('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Dk(n, e) {
    St(e, true);
    let t = re(Ht([])), r = re(""), s = re(null), o = re(null), l = re("");
    const u = () => he.attachedSimulator, d = ge(() => {
      var _a;
      return (((_a = u()) == null ? void 0 : _a.cityFileNames) ?? []).map((ie) => {
        const ke = ie.split("/").pop().replace(/\.cty$/, ""), oe = ke.startsWith("scenario_"), Ye = ke.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (We) => We.toUpperCase());
        return {
          path: ie,
          name: Ye,
          scenario: oe
        };
      }).sort((ie, ke) => Number(ke.scenario) - Number(ie.scenario) || ie.name.localeCompare(ke.name));
    }), f = ge(() => i(d).filter((ie) => ie.scenario)), m = ge(() => i(d).filter((ie) => !ie.scenario));
    async function g() {
      try {
        P(t, await X0(), true);
      } catch {
        P(s, "This browser will not keep cities.");
      }
    }
    Sr(() => {
      g(), P(r, he.cityName || "", true);
    });
    function y(ie, ke) {
      const oe = u();
      oe && (ke && oe.micropolis && oe.micropolis.setCityName(ke), oe.syncMapViews(), oe.render(), he.syncFromEngine(), he.poke.bumpMap(), P(r, he.cityName || i(r), true), P(s, `Loaded ${ie}.`));
    }
    let _ = null;
    const T = () => i(r).trim() || he.cityName || "My City";
    function v() {
      const ie = T(), ke = hc(ie, _ == null ? void 0 : _.id, _);
      return _ = ke, ke;
    }
    function A(ie, ke) {
      const oe = new Set(i(t).filter((ze) => ze.id !== ke).map((ze) => ze.name.toLowerCase()));
      if (!oe.has(ie.toLowerCase())) return ie;
      const Ye = ie.replace(/\s+\d+$/, "");
      let We = 2;
      for (; oe.has(`${Ye} ${We}`.toLowerCase()); ) We++;
      return `${Ye} ${We}`;
    }
    async function L(ie) {
      const ke = u();
      if (!(ke == null ? void 0 : ke.micropolis) || !ke.micropolisengine) return;
      const oe = ke.micropolis, Ye = ie ? ie.name : A(T()), We = {
        ...v(),
        name: Ye
      }, ze = await K0({
        ...ie ? {
          id: ie.id
        } : {},
        name: Ye,
        year: he.cityYear,
        month: he.cityMonth,
        population: Number(oe.cityPop),
        funds: Number(oe.totalFunds),
        bytes: ll(We, To(ke.micropolisengine, oe))
      });
      P(s, ie ? `Saved over ${Ye}.` : `Saved ${Ye} in this browser.`, true), await g(), await $(ze.id);
    }
    const E = () => L();
    let B = re(null), C = re(null);
    const I = ge(() => i(t).find((ie) => ie.id === i(B)) ?? null);
    async function $(ie) {
      P(B, ie, true), P(C, null);
      const ke = await tl(ie);
      !ke || i(B) !== ie || P(C, ke.game ? Ds(ke.game) : (await cl(ke.bytes)).game, true);
    }
    async function V() {
      var _a;
      if (!i(B)) return;
      const ie = (_a = i(I)) == null ? void 0 : _a.name;
      await J0(i(B)), P(B, null), P(C, null), await g(), P(s, `Deleted ${ie}.`);
    }
    async function Y(ie) {
      const ke = u(), oe = await tl(ie);
      if (!(ke == null ? void 0 : ke.micropolis) || !ke.micropolisengine || !oe) return;
      const Ye = await cl(oe.bytes), We = Ye.game ?? (oe.game ? Ds(oe.game) : null);
      if (!Ye.city || !rc(ke.micropolisengine, ke.micropolis, Ye.city)) {
        P(s, `Could not load ${oe.name}.`);
        return;
      }
      y(oe.name, oe.name), _e3(We);
    }
    function _e3(ie) {
      _ = ie, ie && Gf(ie);
    }
    async function xe(ie) {
      const ke = await tl(ie);
      ke && (jf(ke.bytes) ? oo(ke.bytes, ul(ke.name)) : oo(ll(ke.game ? Ds(ke.game) : hc(ke.name), ke.bytes), ul(ke.name)));
    }
    function Ae() {
      const ie = u();
      !(ie == null ? void 0 : ie.micropolis) || !ie.micropolisengine || oo(To(ie.micropolisengine, ie.micropolis).slice(0, Yf), Q0(T()));
    }
    function de() {
      const ie = u();
      !(ie == null ? void 0 : ie.micropolis) || !ie.micropolisengine || oo(ll(v(), To(ie.micropolisengine, ie.micropolis)), ul(T()));
    }
    async function be(ie) {
      var _a;
      const ke = u();
      if (!ie || !(ke == null ? void 0 : ke.micropolis) || !ke.micropolisengine) return;
      let oe;
      try {
        oe = await cl(new Uint8Array(await ie.arrayBuffer()));
      } catch {
        P(s, `${ie.name} is not a city or a game.`);
        return;
      }
      const Ye = ((_a = oe.game) == null ? void 0 : _a.name) ?? ie.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!oe.city || !rc(ke.micropolisengine, ke.micropolis, oe.city)) {
        P(s, `${ie.name} is not a city or a game.`);
        return;
      }
      y(ie.name, Ye), _e3(oe.game);
    }
    function ve(ie) {
      const ke = u();
      if (!(ke == null ? void 0 : ke.micropolis) || !ie) return;
      const oe = i(d).find((We) => We.path === ie), Ye = oe ? oe.scenario ? `the ${oe.name} scenario` : oe.name : ie;
      _ = null, ke.micropolis.loadCity(ie) ? y(Ye, oe == null ? void 0 : oe.name) : P(s, `Could not load ${ie}.`), P(l, "");
    }
    async function fe() {
      _ = null, await on.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var D = Nk(), j = S(D), Q = x(S(j), 2), Z = S(Q), Se = x(S(Z), 2);
    Wt(Se), w(Z);
    var ye = x(Z, 2), F = S(ye), ce = x(F, 2), Te = x(ce, 2), K = x(Te, 2);
    w(ye);
    var z = x(ye, 2);
    kn(z, (ie) => P(o, ie), () => i(o)), w(Q), w(j);
    var ue = x(j, 2), Re = x(S(ue), 2);
    {
      var Ue = (ie) => {
        var ke = Ck(), oe = kt(ke);
        tt(oe, 21, () => i(t), (ze) => ze.id, (ze, ct) => {
          var lt = kk(), le = S(lt);
          let Le;
          var Xe = S(le), Je = S(Xe, true);
          w(Xe);
          var it = x(Xe, 2), Rt = S(it);
          w(it), w(le), w(lt), pe((De, Fe, ft) => {
            Le = nt(le, 1, "open svelte-1m9rd6u", null, Le, {
              selected: i(B) === i(ct).id
            }), ae(le, "aria-selected", i(B) === i(ct).id), ne(Je, i(ct).name), ne(Rt, `${De ?? ""} \xB7 pop. ${Fe ?? ""} \xB7 ${ft ?? ""}`);
          }, [
            () => Wc(i(ct).month, i(ct).year),
            () => wi(i(ct).population),
            () => Ar(i(ct).funds)
          ]), se("click", le, () => $(i(ct).id)), se("dblclick", le, () => Y(i(ct).id)), H(ze, lt);
        }), w(oe);
        var Ye = x(oe, 2);
        {
          var We = (ze) => {
            var ct = Pk(), lt = S(ct), le = x(S(lt), 2), Le = S(le, true);
            w(le);
            var Xe = x(le, 2);
            {
              var Je = (qt) => {
                const Mt = ge(() => i(C));
                var an = Mk(), $t = kt(an);
                {
                  var Kt = (Pt) => {
                    var $e = _k(), Dt = x(kt($e)), fn = S(Dt, true);
                    w(Dt), pe((Tt) => ne(fn, Tt), [
                      () => wi(i(Mt).city.score)
                    ]), H(Pt, $e);
                  };
                  Pe($t, (Pt) => {
                    i(Mt).city.score !== void 0 && Pt(Kt);
                  });
                }
                var pt = x($t, 2);
                {
                  var Sn = (Pt) => {
                    var $e = Sk(), Dt = x(kt($e)), fn = S(Dt, true);
                    w(Dt), pe((Tt) => ne(fn, Tt), [
                      () => {
                        var _a;
                        return ((_a = jo.find((Tt) => Tt.value === i(Mt).city.level)) == null ? void 0 : _a.label) ?? i(Mt).city.level;
                      }
                    ]), H(Pt, $e);
                  };
                  Pe(pt, (Pt) => {
                    i(Mt).city.level !== void 0 && Pt(Sn);
                  });
                }
                var dn = x(pt, 2);
                {
                  var vn = (Pt) => {
                    var $e = xk(), Dt = x(kt($e)), fn = S(Dt);
                    w(Dt), pe((Tt) => ne(fn, `${Tt ?? ""}${i(Mt).ui.paused ? ", paused" : ""}`), [
                      () => Vs(i(Mt).ui.speed).label
                    ]), H(Pt, $e);
                  };
                  Pe(dn, (Pt) => {
                    var _a;
                    ((_a = i(Mt).ui) == null ? void 0 : _a.speed) && Pt(vn);
                  });
                }
                var ut = x(dn, 2);
                {
                  var hn = (Pt) => {
                    var $e = Tk(), Dt = x(kt($e)), fn = S(Dt, true);
                    w(Dt), pe(() => {
                      var _a;
                      return ne(fn, ((_a = wr[i(Mt).ui.tile_set]) == null ? void 0 : _a.label) ?? i(Mt).ui.tile_set);
                    }), H(Pt, $e);
                  };
                  Pe(ut, (Pt) => {
                    var _a;
                    ((_a = i(Mt).ui) == null ? void 0 : _a.tile_set) !== void 0 && Pt(hn);
                  });
                }
                var Mn = x(ut, 2);
                {
                  var xn = (Pt) => {
                    var $e = Ek(), Dt = x(kt($e)), fn = S(Dt, true);
                    w(Dt), pe((Tt) => ne(fn, Tt), [
                      () => {
                        var _a;
                        return ((_a = ma(i(Mt).ui.overlay)) == null ? void 0 : _a.label) ?? i(Mt).ui.overlay;
                      }
                    ]), H(Pt, $e);
                  };
                  Pe(Mn, (Pt) => {
                    var _a;
                    ((_a = i(Mt).ui) == null ? void 0 : _a.overlay) && Pt(xn);
                  });
                }
                var Bn = x(Mn, 2);
                {
                  var gn = (Pt) => {
                    var $e = Ak(), Dt = x(kt($e)), fn = S(Dt, true);
                    w(Dt), pe((Tt) => ne(fn, Tt), [
                      () => wi(i(Mt).messages.length)
                    ]), H(Pt, $e);
                  };
                  Pe(Bn, (Pt) => {
                    var _a;
                    ((_a = i(Mt).messages) == null ? void 0 : _a.length) && Pt(gn);
                  });
                }
                H(qt, an);
              };
              Pe(Xe, (qt) => {
                i(C) && qt(Je);
              });
            }
            w(lt);
            var it = x(lt, 2), Rt = S(it), De = x(Rt, 2), Fe = x(De, 2), ft = x(Fe, 2);
            w(it), w(ct), pe((qt) => {
              ne(Le, qt), ae(De, "title", `Save the game as it is now over ${i(I).name ?? ""}`);
            }, [
              () => new Date(i(I).savedAt).toLocaleString()
            ]), se("click", Rt, () => Y(i(I).id)), se("click", De, () => L(i(I))), se("click", Fe, () => xe(i(I).id)), se("click", ft, V), H(ze, ct);
          };
          Pe(Ye, (ze) => {
            i(I) && ze(We);
          });
        }
        H(ie, ke);
      }, ee = (ie) => {
        var ke = Lk();
        H(ie, ke);
      };
      Pe(Re, (ie) => {
        i(t).length ? ie(Ue) : ie(ee, -1);
      });
    }
    w(ue);
    var W = x(ue, 2), me = x(S(W), 2), te = S(me);
    cv(te, () => {
      var ie = S(te), ke = Ok(), oe = kt(ke);
      oe.value = oe.__value = "";
      var Ye = x(oe);
      tt(Ye, 21, () => i(f), (ze) => ze.path, (ze, ct) => {
        var lt = Rk(), le = S(lt, true);
        w(lt);
        var Le = {};
        pe(() => {
          ne(le, i(ct).name), Le !== (Le = i(ct).path) && (lt.value = (lt.__value = i(ct).path) ?? "");
        }), H(ze, lt);
      }), w(Ye);
      var We = x(Ye, 2);
      tt(We, 21, () => i(m), (ze) => ze.path, (ze, ct) => {
        var lt = Ik(), le = S(lt, true);
        w(lt);
        var Le = {};
        pe(() => {
          ne(le, i(ct).name), Le !== (Le = i(ct).path) && (lt.value = (lt.__value = i(ct).path) ?? "");
        }), H(ze, lt);
      }), w(We), H(ie, ke);
    });
    var Ie = x(te, 2);
    w(me), w(W);
    var Be = x(W, 2);
    {
      var Ze = (ie) => {
        var ke = Fk(), oe = S(ke, true);
        w(ke), pe(() => ne(oe, i(s))), H(ie, ke);
      };
      Pe(Be, (ie) => {
        i(s) && ie(Ze);
      });
    }
    w(D), pe(() => ae(Se, "placeholder", he.cityName || "My City")), Qd(Se, () => i(r), (ie) => P(r, ie)), se("click", F, E), se("click", ce, Ae), se("click", Te, de), se("click", K, () => {
      var _a;
      return (_a = i(o)) == null ? void 0 : _a.click();
    }), se("change", z, (ie) => {
      var _a;
      return be((_a = ie.currentTarget.files) == null ? void 0 : _a[0]);
    }), se("change", te, () => ve(i(l))), av(te, () => i(l), (ie) => P(l, ie)), se("click", Ie, fe), H(n, D), xt();
  }
  _n([
    "click",
    "change",
    "dblclick"
  ]);
  const Bs = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Bk = {
    21: Bs.monster,
    22: Bs.tornado,
    41: Bs.helicopter
  }, $k = (n) => Bk[n.index] ?? null, Xf = (n) => n.important || bv.has(n.index), Uk = (n) => rh.has(n.index), si = () => he.messageLog.filter(Xf), zr = Ht({
    at: null
  }), lr = {
    get list() {
      return si();
    },
    get index() {
      const n = si().length;
      return zr.at === null ? n - 1 : Math.min(zr.at, n - 1);
    },
    get current() {
      return si()[this.index] ?? null;
    },
    get following() {
      return zr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (zr.at = n - 1);
    },
    next() {
      const n = this.index, e = si().length;
      zr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      zr.at = null;
    },
    hold(n) {
      n >= 0 && (zr.at = n);
    },
    show(n) {
      const e = si();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return zr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var Wk = J('<button type="button" class="svelte-1dqtq2z"> </button>'), zk = J('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function jk(n, e) {
    St(e, true);
    const t = ge(() => {
      var _a;
      he.optionsRevision;
      const g = (_a = he.attachedSimulator) == null ? void 0 : _a.micropolis;
      return g ? Eh.disasters.get(g) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function s(g) {
      var _a;
      const y = await on.dispatch(`disaster.${g}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const _ = he.messageX, T = he.messageY;
        _ >= 0 && T >= 0 && he.panMapTo(_, T, true), Ws("notice");
        return;
      }
      if ((_a = y.data) == null ? void 0 : _a.busy) {
        Gg(), r[g] !== void 0 && lr.show(r[g]) && Ws("notice"), Xt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (kh(), Xt.setLastToolFeedback(y.message));
    }
    async function o(g) {
      await on.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: g
        }
      }), he.bumpOptions();
    }
    var l = zk(), u = S(l), d = x(S(u), 2);
    tt(d, 21, () => Vl, (g) => g.id, (g, y) => {
      var _ = Wk(), T = S(_, true);
      w(_), pe(() => ne(T, i(y).label)), se("click", _, () => s(i(y).id)), H(g, _);
    }), w(d), w(u);
    var f = x(u, 2), m = S(f);
    Wt(m), cn(), w(f), w(l), pe(() => Hn(m, i(t))), se("change", m, (g) => o(g.currentTarget.checked)), H(n, l), xt();
  }
  _n([
    "click",
    "change"
  ]);
  const Hk = [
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
  function Vk() {
    try {
      for (const n of Hk) localStorage.removeItem(n);
    } catch {
    }
    location.reload();
  }
  function qk(n) {
    for (const e of Pi) e.set(n, e.normal);
  }
  var Yk = J('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), Gk = J("<option> </option>"), Xk = J('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), Kk = J('<a target="_blank" rel="noopener" class="svelte-1kbrrw1"> </a>'), Jk = J('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Map drawing</h3> <div class="indent"><p class="renderer-now svelte-1kbrrw1"><!></p> <p class="renderer-try svelte-1kbrrw1">Try another in a new tab; this city stays here.</p> <div class="renderer-links svelte-1kbrrw1"><a target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D" class="svelte-1kbrrw1">Best</a> <!></div></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function Qk(n, e) {
    St(e, true);
    function t(ve) {
      const fe = new URL(location.href);
      return ve ? fe.searchParams.set("renderer", Yu[ve]) : fe.searchParams.delete("renderer"), fe.toString();
    }
    function r() {
      const ve = he.attachedSimulator;
      (ve == null ? void 0 : ve.micropolis) && (qk(ve.micropolis), ve.setTileSet(0), _c(0), he.bumpOptions());
    }
    function s() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && Vk();
    }
    const o = ge(() => {
      var _a;
      he.optionsRevision, he.gameLevel;
      const ve = (_a = he.attachedSimulator) == null ? void 0 : _a.micropolis;
      return {
        on: Object.fromEntries(Pi.map((fe) => [
          fe.id,
          ve ? fe.get(ve) : false
        ])),
        level: he.gameLevel
      };
    });
    async function l(ve, fe) {
      await on.dispatch("options.set", {
        source: "panel",
        args: {
          option: ve,
          on: fe
        }
      }), he.bumpOptions();
    }
    async function u(ve) {
      await on.dispatch("options.level", {
        source: "panel",
        args: {
          level: ve.toLowerCase()
        }
      }), he.syncFromEngine();
    }
    var d = Jk(), f = S(d), m = x(S(f), 2);
    tt(m, 21, () => Pi, (ve) => ve.id, (ve, fe) => {
      var D = Yk(), j = S(D);
      Wt(j);
      var Q = x(j, 2), Z = S(Q, true);
      w(Q), w(D), pe(() => {
        ae(D, "title", i(fe).about), Hn(j, i(o).on[i(fe).id]), ne(Z, i(fe).label);
      }), se("change", j, (Se) => l(i(fe).id, Se.currentTarget.checked)), H(ve, D);
    }), w(m), w(f);
    var g = x(f, 2), y = x(S(g), 2), _ = S(y);
    tt(_, 21, () => wr, (ve) => ve.id, (ve, fe) => {
      var D = Gk(), j = S(D, true);
      w(D);
      var Q = {};
      pe(() => {
        ne(j, i(fe).label), Q !== (Q = i(fe).id) && (D.value = (D.__value = i(fe).id) ?? "");
      }), H(ve, D);
    }), w(_);
    var T;
    fs(_), w(y), w(g);
    var v = x(g, 2), A = x(S(v), 2);
    tt(A, 21, () => jo, (ve) => ve.value, (ve, fe) => {
      var D = Xk(), j = S(D);
      Wt(j);
      var Q = x(j);
      w(D), pe(() => {
        Hn(j, i(o).level === i(fe).value), ne(Q, ` ${i(fe).label ?? ""}`);
      }), se("change", j, () => u(i(fe).label)), H(ve, D);
    }), w(A), w(v);
    var L = x(v, 2), E = x(S(L), 2), B = S(E), C = S(B);
    {
      var I = (ve) => {
        var fe = Co();
        pe(() => ne(fe, `Drawn with ${to[mi.backend] ?? ""}${mi.forced ? ", as the address asks" : ", the best this browser offers"}.`)), H(ve, fe);
      }, $ = (ve) => {
        var fe = Co("Not drawn yet.");
        H(ve, fe);
      };
      Pe(C, (ve) => {
        mi.backend ? ve(I) : ve($, -1);
      });
    }
    w(B);
    var V = x(B, 4), Y = S(V), _e3 = x(Y, 2);
    tt(_e3, 16, () => Object.keys(to), (ve) => ve, (ve, fe) => {
      var D = Kk(), j = S(D, true);
      w(D), pe((Q) => {
        ae(D, "href", Q), ae(D, "title", `?renderer=${Yu[fe]}: ${to[fe]} only, no fallback`), ne(j, to[fe]);
      }, [
        () => t(fe)
      ]), H(ve, D);
    }), w(V), w(E), w(L);
    var xe = x(L, 2), Ae = x(S(xe), 2), de = S(Ae), be = x(de, 2);
    w(Ae), w(xe), w(d), pe((ve) => {
      var _a, _b2, _c2;
      T !== (T = (_a = wr[he.tileSet]) == null ? void 0 : _a.id) && (_.value = (_.__value = (_b2 = wr[he.tileSet]) == null ? void 0 : _b2.id) ?? "", Gr(_, (_c2 = wr[he.tileSet]) == null ? void 0 : _c2.id)), ae(Y, "href", ve);
    }, [
      () => t(null)
    ]), se("change", _, (ve) => void on.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: ve.currentTarget.value
      }
    })), se("click", de, r), se("click", be, s), H(n, d), xt();
  }
  _n([
    "change",
    "click"
  ]);
  var Zk = J("<span> </span>"), e_ = J('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function t_(n, e) {
    St(e, true);
    const t = ge(() => Vs(he.speedId)), r = ge(() => kr.indexOf(i(t))), s = (B) => {
      const C = kr[B];
      C && C.id !== he.speedId && on.dispatch(`sim.speed.${C.id}`, {
        source: "panel"
      });
    }, o = () => void on.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var l = e_(), u = S(l), d = x(S(u), 2), f = S(d), m = S(f, true);
    w(f);
    var g = x(f, 2), y = S(g);
    w(g);
    var _ = x(g, 2), T = S(_, true);
    w(_);
    var v = x(_, 2);
    Wt(v);
    var A = x(v, 2);
    tt(A, 23, () => kr, (B) => B.id, (B, C, I) => {
      var $ = Zk();
      let V;
      var Y = S($, true);
      w($), pe(() => {
        ae($, "title", i(C).label), V = nt($, 1, "svelte-pp38xc", null, V, {
          on: i(I) === i(r)
        }), ne(Y, i(C).key);
      }), H(B, $);
    }), w(A), w(d), w(u);
    var L = x(u, 2), E = S(L);
    Wt(E), cn(2), w(L), w(l), pe((B) => {
      ne(m, i(t).label), ne(y, `${B ?? ""} steps/s`), ne(T, i(t).key), ae(v, "max", kr.length - 1), jn(v, i(r)), ae(v, "aria-valuetext", i(t).label), Hn(E, he.simPaused);
    }, [
      () => Math.round(Zd(i(t)))
    ]), se("input", v, (B) => s(Number(B.currentTarget.value))), se("change", E, o), H(n, l), xt();
  }
  _n([
    "input",
    "change"
  ]);
  const n_ = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], r_ = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], s_ = [
    "Easy",
    "Medium",
    "Hard"
  ], Rd = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function Kf() {
    var _a;
    he.evaluationRevision, he.cityPop, he.cityScore;
    const n = ((_a = he.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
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
        name: n_[o] ?? `Problem ${o}`,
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
      cityClass: r_[Rd(n.cityClass)] ?? "",
      gameLevel: s_[Rd(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var i_ = J("<dt> </dt> <dd> </dd>", 1), o_ = J('<dl class="rows"></dl>'), a_ = J('<p class="none">No complaints yet.</p>'), l_ = J('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function c_(n, e) {
    St(e, true);
    const t = ge(Kf);
    var r = l_(), s = S(r), o = x(S(s), 4), l = x(S(o), 2), u = S(l);
    w(l);
    var d = x(l, 4), f = S(d);
    w(d), w(o), w(s);
    var m = x(s, 2), g = x(S(m), 2);
    {
      var y = (Q) => {
        var Z = o_();
        tt(Z, 21, () => i(t).problems, (Se) => Se.name, (Se, ye) => {
          var F = i_(), ce = kt(F), Te = S(ce, true);
          w(ce);
          var K = x(ce, 2), z = S(K);
          w(K), pe(() => {
            ne(Te, i(ye).name), ne(z, `${i(ye).percent ?? ""}%`);
          }), H(Se, F);
        }), w(Z), H(Q, Z);
      }, _ = (Q) => {
        var Z = a_();
        H(Q, Z);
      };
      Pe(g, (Q) => {
        i(t).problems.length ? Q(y) : Q(_, -1);
      });
    }
    w(m);
    var T = x(m, 2), v = x(S(T), 2), A = x(S(v), 2), L = S(A, true);
    w(A);
    var E = x(A, 4);
    let B;
    var C = S(E, true);
    w(E);
    var I = x(E, 4), $ = S(I, true);
    w(I);
    var V = x(I, 4), Y = S(V, true);
    w(V);
    var _e3 = x(V, 4), xe = S(_e3, true);
    w(_e3), w(v), w(T);
    var Ae = x(T, 2), de = x(S(Ae), 2), be = x(S(de), 2), ve = S(be, true);
    w(be);
    var fe = x(be, 4);
    let D;
    var j = S(fe, true);
    w(fe), w(de), w(Ae), w(r), pe((Q, Z, Se, ye, F) => {
      ne(u, `${i(t).yes ?? ""}%`), ne(f, `${i(t).no ?? ""}%`), ne(L, Q), B = nt(E, 1, "", null, B, {
        positive: i(t).migration > 0,
        negative: i(t).migration < 0
      }), ne(C, Z), ne($, Se), ne(Y, i(t).cityClass), ne(xe, i(t).gameLevel), ne(ve, ye), D = nt(fe, 1, "", null, D, {
        positive: i(t).scoreChange > 0,
        negative: i(t).scoreChange < 0
      }), ne(j, F);
    }, [
      () => wi(i(t).population),
      () => bd(i(t).migration),
      () => Ar(i(t).assessedValue),
      () => wi(i(t).score),
      () => bd(i(t).scoreChange)
    ]), H(n, r), xt();
  }
  const Si = [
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
  ], u_ = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, d_ = {
    ten: 0,
    "hundred-twenty": 1
  }, Id = [
    "res",
    "com",
    "ind"
  ];
  function h_(n) {
    var _a;
    he.historyRevision, he.cityTime;
    const e = ((_a = he.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of Si) {
      const l = e.getHistorySeries(o.type, d_[n]);
      t.set(o.id, l.slice().reverse());
    }
    const r = Math.max(...Id.flatMap((o) => t.get(o))), s = r > 128 ? 128 / r : 1;
    return Si.map((o) => {
      const l = Id.includes(o.id) ? s : 1;
      return {
        info: o,
        values: t.get(o.id).map((u) => Math.max(0, Math.min(255, u * l)) / 256)
      };
    });
  }
  var f_ = rr('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), p_ = rr('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), m_ = J('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), v_ = J('<span class="shown-count svelte-13wj123"> </span>'), g_ = J('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), y_ = J('<div class="legend svelte-13wj123"></div>'), b_ = J('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function w_(n, e) {
    var _a;
    St(e, true);
    let t = re(false);
    const r = "micropolis-graph-histories-folded";
    let s = re(((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(r)) === "1");
    function o() {
      P(s, !i(s));
      try {
        i(s) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function l(de) {
      if (de.button !== 0) return;
      const be = de.currentTarget, ve = be.closest(".body");
      if (!ve) return;
      de.preventDefault(), be.setPointerCapture(de.pointerId), P(t, true);
      const fe = de.clientY, D = ve.getBoundingClientRect().height, j = (Z) => as("graph", D + (Z.clientY - fe)), Q = () => {
        P(t, false), be.removeEventListener("pointermove", j), be.removeEventListener("pointerup", Q), be.removeEventListener("pointercancel", Q);
      };
      be.addEventListener("pointermove", j), be.addEventListener("pointerup", Q), be.addEventListener("pointercancel", Q);
    }
    let u = re("ten"), d = Ht({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = ge(() => h_(i(u))), m = 240, g = 128;
    function y(de) {
      const be = de.length > 1 ? m / (de.length - 1) : m;
      return de.map((ve, fe) => `${(fe * be).toFixed(1)},${(g - ve * g).toFixed(1)}`).join(" ");
    }
    var _ = b_(), T = S(_);
    ae(T, "viewBox", "0 0 240 128");
    var v = S(T);
    ae(v, "width", m), ae(v, "height", g);
    var A = x(v);
    tt(A, 16, () => [
      0.25,
      0.5,
      0.75
    ], (de) => de, (de, be) => {
      var ve = f_();
      ae(ve, "x2", m), pe(() => {
        ae(ve, "y1", g * be), ae(ve, "y2", g * be);
      }), H(de, ve);
    });
    var L = x(A);
    tt(L, 17, () => i(f), (de) => de.info.id, (de, be) => {
      var ve = Zn(), fe = kt(ve);
      {
        var D = (j) => {
          var Q = p_();
          pe((Z) => {
            ae(Q, "points", Z), ae(Q, "stroke", i(be).info.colour);
          }, [
            () => y(i(be).values)
          ]), H(j, Q);
        };
        Pe(fe, (j) => {
          d[i(be).info.id] && j(D);
        });
      }
      H(de, ve);
    }), w(T);
    var E = x(T, 2);
    let B;
    var C = x(E, 2);
    tt(C, 21, () => Object.entries(u_), ([de, be]) => de, (de, be) => {
      var ve = ge(() => gl(i(be), 2));
      let fe = () => i(ve)[0], D = () => i(ve)[1];
      var j = m_(), Q = S(j);
      Wt(Q);
      var Z = x(Q);
      w(j), pe(() => {
        jn(Q, fe()), Hn(Q, i(u) === fe()), ne(Z, ` ${D() ?? ""}`);
      }), se("change", Q, () => P(u, fe(), true)), H(de, j);
    }), w(C);
    var I = x(C, 2), $ = S(I);
    let V;
    var Y = x($, 2);
    {
      var _e3 = (de) => {
        var be = v_(), ve = S(be);
        w(be), pe((fe) => ne(ve, `${fe ?? ""} of ${Si.length ?? ""} shown`), [
          () => Si.filter((fe) => d[fe.id]).length
        ]), H(de, be);
      };
      Pe(Y, (de) => {
        i(s) && de(_e3);
      });
    }
    w(I);
    var xe = x(I, 2);
    {
      var Ae = (de) => {
        var be = y_();
        tt(be, 21, () => Si, (ve) => ve.id, (ve, fe) => {
          var D = g_(), j = S(D);
          Wt(j);
          var Q = x(j, 2);
          let Z;
          var Se = x(Q);
          w(D), pe(() => {
            Hn(j, d[i(fe).id]), Z = Ut(Q, "", Z, {
              background: i(fe).colour
            }), ne(Se, ` ${i(fe).label ?? ""}`);
          }), se("change", j, (ye) => d[i(fe).id] = ye.currentTarget.checked), H(ve, D);
        }), w(be), H(de, be);
      };
      Pe(xe, (de) => {
        i(s) || de(Ae);
      });
    }
    w(_), pe(() => {
      B = nt(E, 1, "split svelte-13wj123", null, B, {
        active: i(t)
      }), ae(I, "aria-expanded", !i(s)), ae(I, "title", i(s) ? "Show the histories to choose from" : "Fold the histories away"), V = nt($, 1, "chevron svelte-13wj123", null, V, {
        open: !i(s)
      });
    }), se("pointerdown", E, l), se("dblclick", E, () => as("graph", null)), se("click", I, o), H(n, _), xt();
  }
  _n([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var k_ = J('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), __ = J('<span class="text svelte-61lacj"> </span>'), S_ = J('<li><span class="when svelte-61lacj"> </span> <!></li>'), x_ = J('<ol class="svelte-61lacj"></ol>'), T_ = J('<p class="none svelte-61lacj">No messages yet.</p>'), E_ = J('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function A_(n, e) {
    St(e, true);
    const t = ge(() => [
      ...he.messageLog
    ].reverse());
    var r = E_(), s = S(r);
    {
      var o = (u) => {
        var d = x_();
        tt(d, 23, () => i(t), (f, m) => i(t).length - m, (f, m) => {
          var g = S_();
          let y;
          var _ = S(g), T = S(_, true);
          w(_);
          var v = x(_, 2);
          {
            var A = (E) => {
              var B = k_(), C = S(B, true);
              w(B), pe((I) => ne(C, I), [
                () => Us(i(m).index)
              ]), se("click", B, () => he.panMapTo(i(m).x, i(m).y, true)), H(E, B);
            }, L = (E) => {
              var B = __(), C = S(B, true);
              w(B), pe((I) => ne(C, I), [
                () => Us(i(m).index)
              ]), H(E, B);
            };
            Pe(v, (E) => {
              i(m).x >= 0 && i(m).y >= 0 ? E(A) : E(L, -1);
            });
          }
          w(g), pe((E) => {
            y = nt(g, 1, "svelte-61lacj", null, y, {
              important: i(m).important
            }), ne(T, E);
          }, [
            () => Wc(i(m).month, i(m).year)
          ]), H(f, g);
        }), w(d), H(u, d);
      }, l = (u) => {
        var d = T_();
        H(u, d);
      };
      Pe(s, (u) => {
        i(t).length ? u(o) : u(l, -1);
      });
    }
    w(r), H(n, r), xt();
  }
  _n([
    "click"
  ]);
  const M_ = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var P_ = J("<option> </option>"), C_ = J('<span class="swatch svelte-6tafd5" title="Falling"></span>'), L_ = J('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), R_ = J('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function I_(n, e) {
    St(e, true);
    const t = vs({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...Po.slice(0, 5).map((le) => ({
        label: le.label,
        about: le.about,
        action: `overlay:${le.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...Po.slice(5).map((le) => ({
        label: le.label,
        about: le.about,
        action: `overlay:${le.id}`
      }))
    ]);
    let r = re(null);
    _t(() => {
      if (i(r)) return Go();
    });
    let s = re(true), o = "";
    function l(le) {
      Uo(le), di(typeof (le == null ? void 0 : le.action) == "string" ? le.action.replace(/^overlay:/, "") : o);
    }
    function u(le) {
      o = br.id, le.preventDefault(), le.currentTarget.setPointerCapture(le.pointerId), P(s, true), P(r, {
        x: le.clientX,
        y: le.clientY
      }, true);
    }
    function d(le) {
      if (le.key !== "Enter" && le.key !== " ") return;
      le.preventDefault();
      const Le = le.currentTarget.getBoundingClientRect();
      o = br.id, P(s, false), P(r, {
        x: Le.left + Le.width / 2,
        y: Le.top + Le.height / 2
      }, true);
    }
    function f(le, Le) {
      P(r, null), Wo(), typeof (Le == null ? void 0 : Le.action) == "string" && di(Le.action.replace(/^overlay:/, ""));
    }
    function m() {
      P(r, null), di(o), zo();
    }
    const g = 3, y = 1023, _ = 250, T = 100;
    let v = re(null), A = re(null), L = re(null), E = re(120), B = re(100), C = re(Ht({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const I = ge(() => ma(br.id));
    let $ = null, V = 0, Y = null;
    async function _e3() {
      const le = new Image();
      le.crossOrigin = "anonymous", le.src = M_, await le.decode();
      const Le = document.createElement("canvas");
      Le.width = le.width, Le.height = le.height;
      const Xe = Le.getContext("2d");
      Xe.drawImage(le, 0, 0);
      const Je = new Uint32Array(Xe.getImageData(0, 0, le.width, le.height).data.buffer);
      V = Math.floor(le.height / g), $ = new Uint32Array(V * g * g);
      for (let it = 0; it < V; it++) for (let Rt = 0; Rt < g; Rt++) for (let De = 0; De < g; De++) $[it * 9 + Rt * g + De] = Je[(it * g + Rt) * le.width + De];
    }
    function xe() {
      const le = he.memory.mapU16, Le = he.memory.bounds();
      if (!le || !Le || !$ || !i(A)) return;
      (Le.w !== i(E) || Le.h !== i(B)) && (P(E, Le.w, true), P(B, Le.h, true));
      const Xe = i(E) * g, Je = i(B) * g;
      (!Y || Y.width !== Xe || Y.height !== Je) && (Y = new ImageData(Xe, Je));
      const it = new Uint32Array(Y.data.buffer);
      for (let Rt = 0; Rt < i(E); Rt++) for (let De = 0; De < i(B); De++) {
        let Fe = le[Rt * i(B) + De] & y;
        Fe >= V && (Fe = 0);
        const ft = Fe * 9, qt = De * g * Xe + Rt * g;
        for (let Mt = 0; Mt < g; Mt++) for (let an = 0; an < g; an++) it[qt + Mt * Xe + an] = $[ft + Mt * g + an];
      }
      (i(A).width !== Xe || i(A).height !== Je) && (i(A).width = Xe, i(A).height = Je, Ae()), i(A).getContext("2d").putImageData(Y, 0, 0);
    }
    function Ae() {
      if (!i(v) || !i(A) || !i(L) || !i(A).width) return;
      const le = i(v).getBoundingClientRect(), Le = Math.min(le.width / i(A).width, le.height / i(A).height), Xe = i(A).width * Le, Je = i(A).height * Le;
      P(C, {
        left: (le.width - Xe) / 2,
        top: (le.height - Je) / 2,
        width: Xe,
        height: Je
      }, true), P(Z, Le < 1);
      const it = window.devicePixelRatio || 1, Rt = Math.max(1, Math.round(Xe * it)), De = Math.max(1, Math.round(Je * it));
      (i(L).width !== Rt || i(L).height !== De) && (i(L).width = Rt, i(L).height = De), Q();
    }
    let de = null, be = null, ve = null, fe = 2654435769;
    function D() {
      return fe ^= fe << 13, fe ^= fe >>> 17, fe ^= fe << 5, (fe >>> 0) / 4294967296;
    }
    function j() {
      var _a;
      const le = (_a = he.simulator) == null ? void 0 : _a.micropolis;
      if (!i(I) || !(le == null ? void 0 : le.getDataMap)) {
        de = null;
        return;
      }
      const Le = le.getDataMap(i(I).which);
      (Le == null ? void 0 : Le.data) && (be = {
        data: [],
        blockSize: Le.blockSize,
        width: Le.width,
        height: Le.height
      }, de = gk(i(I), Le));
    }
    function Q() {
      if (!i(L) || !i(L).width) return;
      const le = i(L).getContext("2d"), Le = i(L).width, Xe = i(L).height;
      if (le.clearRect(0, 0, Le, Xe), i(I) && de && be) {
        (!ve || ve.width !== Le || ve.height !== Xe) && (ve = new ImageData(Le, Xe));
        const qt = new Uint32Array(ve.data.buffer);
        qt.fill(0);
        const Mt = Ld(i(I).color), an = Ld(i(I).negative ?? i(I).color), $t = be.blockSize, Kt = be.height, pt = i(E) / Le, Sn = i(B) / Xe;
        for (let dn = 0; dn < Xe; dn++) {
          const vn = Math.floor((dn + 0.5) * Sn / $t), ut = dn * Le;
          for (let hn = 0; hn < Le; hn++) {
            const Mn = Math.floor((hn + 0.5) * pt / $t), xn = de[Mn * Kt + vn];
            xn !== 0 && D() < Math.abs(xn) * yk && (qt[ut + hn] = xn > 0 ? Mt : an);
          }
        }
        le.putImageData(ve, 0, 0);
      }
      const Je = he.mapView;
      if (Je.w <= 0) return;
      const it = Le / i(E), Rt = Xe / i(B), De = window.devicePixelRatio || 1, Fe = (Je.x - Je.w / 2) * it, ft = (Je.y - Je.h / 2) * Rt;
      le.lineWidth = 2 * De, le.strokeStyle = "rgba(0, 0, 0, 0.7)", le.strokeRect(Fe + De, ft + De, Je.w * it, Je.h * Rt), le.lineWidth = 1.5 * De, le.strokeStyle = "#ffffff", le.strokeRect(Fe, ft, Je.w * it, Je.h * Rt);
    }
    _t(() => {
      he.mapView, Q();
    }), _t(() => {
      he.mapRevision, xe(), j();
    }), _t(() => {
      br.id, j(), Q();
    });
    let Z = re(false);
    _t(() => {
      const le = he.quake;
      if (!(!le.strength || !i(v))) return Dc(i(v), le.strength, le.at);
    }), Sr(() => {
      const le = new ResizeObserver(Ae);
      i(v) && le.observe(i(v));
      let Le = 0, Xe = 0;
      return _e3().then(() => {
        xe(), j(), Ae(), Le = window.setInterval(() => {
          xe(), j();
        }, _), Xe = window.setInterval(() => {
          i(I) && Q();
        }, T);
      }), () => {
        clearInterval(Le), clearInterval(Xe), le.disconnect();
      };
    });
    function Se(le) {
      if (!i(v) || i(C).width <= 0) return null;
      const Le = i(v).getBoundingClientRect(), Xe = (le.clientX - Le.left - i(C).left) / i(C).width * i(E), Je = (le.clientY - Le.top - i(C).top) / i(C).height * i(B);
      return [
        Math.max(0, Math.min(i(E), Xe)),
        Math.max(0, Math.min(i(B), Je))
      ];
    }
    function ye(le) {
      le.preventDefault();
      const Le = Math.exp(-le.deltaY * (le.deltaMode === 1 ? 0.05 : 15e-4)), Xe = Math.max(0.8, Math.min(1.25, Le));
      on.dispatch(Xe > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Xe
        }
      });
    }
    let F = false;
    function ce(le) {
      const Le = Se(le);
      Le && he.panMapTo(Le[0], Le[1]);
    }
    function Te(le) {
      var _a;
      le.button === 0 && (F = true, (_a = i(v)) == null ? void 0 : _a.setPointerCapture(le.pointerId), ce(le));
    }
    function K(le) {
      F && ce(le);
    }
    function z(le) {
      var _a;
      F = false, (_a = i(v)) == null ? void 0 : _a.releasePointerCapture(le.pointerId);
    }
    var ue = R_(), Re = kt(ue), Ue = S(Re), ee = x(S(Ue), 2), W = x(ee, 2), me = S(W);
    me.value = me.__value = "";
    var te = x(me);
    tt(te, 17, () => Po, (le) => le.id, (le, Le) => {
      var Xe = P_(), Je = S(Xe, true);
      w(Xe);
      var it = {};
      pe(() => {
        ne(Je, i(Le).label), it !== (it = i(Le).id) && (Xe.value = (Xe.__value = i(Le).id) ?? "");
      }), H(le, Xe);
    }), w(W);
    var Ie;
    fs(W);
    var Be = x(W, 2);
    {
      var Ze = (le) => {
        var Le = L_(), Xe = kt(Le);
        let Je;
        var it = x(Xe, 2);
        {
          var Rt = (De) => {
            var Fe = C_();
            let ft;
            pe(() => ft = Ut(Fe, "", ft, {
              background: i(I).negative
            })), H(De, Fe);
          };
          Pe(it, (De) => {
            i(I).negative && De(Rt);
          });
        }
        pe(() => Je = Ut(Xe, "", Je, {
          background: i(I).color
        })), H(le, Le);
      };
      Pe(Be, (le) => {
        i(I) && le(Ze);
      });
    }
    w(Ue);
    var ie = x(Ue, 2);
    let ke;
    var oe = S(ie);
    let Ye;
    kn(oe, (le) => P(A, le), () => i(A));
    var We = x(oe, 2);
    let ze;
    kn(We, (le) => P(L, le), () => i(L)), w(ie), kn(ie, (le) => P(v, le), () => i(v)), w(Re);
    var ct = x(Re, 2);
    {
      var lt = (le) => {
        {
          let Le = ge(() => Xo && i(s));
          Yo(le, {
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
              return i(Le);
            },
            onchoose: f,
            oncancel: m,
            onhighlight: (Xe, Je) => l(Je)
          });
        }
      };
      Pe(ct, (le) => {
        i(r) && le(lt);
      });
    }
    pe(() => {
      Ie !== (Ie = br.id) && (W.value = (W.__value = br.id) ?? "", Gr(W, br.id)), ke = Ut(ie, "", ke, {
        "aspect-ratio": `${i(E) ?? ""} / ${i(B) ?? ""}`
      }), Ye = nt(oe, 1, "city svelte-6tafd5", null, Ye, {
        shrunk: i(Z)
      }), ze = Ut(We, "", ze, {
        left: `${i(C).left ?? ""}px`,
        top: `${i(C).top ?? ""}px`,
        width: `${i(C).width ?? ""}px`,
        height: `${i(C).height ?? ""}px`
      });
    }), se("pointerdown", ee, u), se("contextmenu", ee, (le) => le.preventDefault()), se("keydown", ee, d), se("change", W, (le) => di(le.currentTarget.value)), se("pointerdown", ie, Te), se("pointermove", ie, K), se("pointerup", ie, z), An("pointercancel", ie, z), An("wheel", ie, ye), H(n, ue), xt();
  }
  _n([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var O_ = J('<div class="sprite-smoke svelte-1mg280h"></div>'), F_ = J('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Jf(n, e) {
    St(e, true);
    const t = ge(() => xb(e.viewport, e.instance)), r = ge(() => na(e.instance.packId, e.instance.manifestId)), s = ge(() => {
      var _a, _b2;
      return ((_a = i(r)) == null ? void 0 : _a.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = i(r)) == null ? void 0 : _b2.frames[0]);
    }), o = ge(() => e.instance.manifestId === Nc);
    var l = Zn(), u = kt(l);
    {
      var d = (f) => {
        var m = Zn(), g = kt(m);
        {
          var y = (T) => {
            var v = O_();
            let A;
            pe(() => A = Ut(v, "", A, {
              left: `${i(t).bounds.x + i(t).bounds.w * 0.25}px`,
              top: `${i(t).bounds.y + i(t).bounds.h * 0.25}px`,
              width: `${i(t).bounds.w * 0.5}px`,
              height: `${i(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), H(T, v);
          }, _ = (T) => {
            var v = F_();
            let A;
            pe(() => {
              var _a, _b2;
              return A = Ut(v, "", A, {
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
            }), H(T, v);
          };
          Pe(g, (T) => {
            i(o) ? T(y) : T(_, -1);
          });
        }
        H(f, m);
      };
      Pe(u, (f) => {
        i(t) && i(r) && f(d);
      });
    }
    H(n, l), xt();
  }
  var N_ = J('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), D_ = J('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), B_ = J('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), $_ = J('<span class="follow svelte-1qhr7s7"> </span>'), U_ = J('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function W_(n, e) {
    St(e, true);
    const t = 16, r = 0, s = {
      23: r,
      [kc]: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, l = ge(() => lr.current), u = ge(() => lr.list.length), d = ge(() => lr.index), f = ge(() => i(l) !== null && i(l).x >= 0 && i(l).y >= 0), m = ge(() => i(l) ? $k(i(l)) : null), g = ge(() => i(m) === Bs.monster ? "the monster" : i(m) === Bs.tornado ? "the tornado" : i(m) === Bs.helicopter ? "the helicopter" : null);
    let y = re(null), _ = re(null), T = null, v = o, A = re(false);
    _t(() => {
      const F = i(l) ? s[i(l).index] ?? o : o;
      P(A, F === r), i(A) || (v = F), $(), V();
    });
    let L = {
      x: 0,
      y: 0
    }, E = re(false), B = re(null);
    const C = ge(() => i(B) ? Ei() : []);
    function I() {
      if (i(m) === null) return null;
      const F = Ei().find((z) => z.id.startsWith(`engine-${i(m)}-`));
      if (!F) return null;
      const ce = na(F.packId, F.manifestId), Te = (ce == null ? void 0 : ce.frameWidth) ?? 0, K = (ce == null ? void 0 : ce.frameHeight) ?? 0;
      return [
        (F.worldX - (F.xHot ?? 0) + Te / 2) / t,
        (F.worldY - (F.yHot ?? 0) + K / 2) / t
      ];
    }
    function $() {
      var _a;
      if (!T || !i(_)) return;
      const F = i(_).getBoundingClientRect();
      if (F.width <= 0 || F.height <= 0) return;
      const ce = window.devicePixelRatio || 1;
      if (i(A)) {
        const z = (_a = he.simulator) == null ? void 0 : _a.micropolisengine, ue = (z == null ? void 0 : z.WORLD_W) ?? 120, Re = (z == null ? void 0 : z.WORLD_H) ?? 100;
        v = Math.min(F.width / ue, F.height / Re);
      }
      const Te = Math.round(F.width * ce), K = Math.round(F.height * ce);
      (i(_).width !== Te || i(_).height !== K) && (i(_).width = Te, i(_).height = K), T.setScreenSize(F.width, F.height, ce, false), T.zoomTo(v * ce / (T.atlasTileWidth * 4)), jr(T, false);
    }
    function V() {
      const F = he.simulator;
      if (!T || !F || !i(f) || !i(l) || !F.syncMapViews()) return;
      T.mapData = F.mapData, T.mopData = F.mopData;
      const ce = I();
      P(E, ce !== null);
      const Te = F.micropolisengine;
      L = ce ? {
        x: ce[0],
        y: ce[1]
      } : i(A) && Te ? {
        x: Te.WORLD_W / 2,
        y: Te.WORLD_H / 2
      } : {
        x: i(l).x + 0.5,
        y: i(l).y + 0.5
      }, T.panTo(L.x, L.y), T.render();
      const K = i(_).getBoundingClientRect(), z = v / t, ue = L.x * t, Re = L.y * t;
      P(B, {
        zoom: z,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Ue, ee]) => [
          (Ue - ue) * z + K.width / 2,
          (ee - Re) * z + K.height / 2
        ]
      }, true);
    }
    let Y = lr.list.length;
    _t(() => {
      const F = lr.list;
      F.length > Y && F.slice(Y).some(Uk) ? lr.newest() : F.length > Y && lr.following && lr.hold(Y - 1), Y = F.length;
    }), _t(() => {
      const F = he.quake;
      if (!(!F.strength || !i(y))) return Dc(i(y), F.strength, F.at);
    }), Sr(() => {
      let F = 0, ce = 0, Te = false;
      const K = new ResizeObserver(() => {
        $(), V();
      });
      i(y) && K.observe(i(y));
      let z = false;
      async function ue() {
        const Ue = he.simulator, ee = Ue == null ? void 0 : Ue.micropolisengine;
        if (!i(_) || !Ue || !ee || !Ue.syncMapViews()) return;
        z = true;
        const W = uh(i(_), {
          prefer: [
            "canvas"
          ]
        });
        W && (await W.renderer.initialize(i(_), W.context, Ue.mapData, Ue.mopData, ee.WORLD_W, ee.WORLD_H, t, t, [
          {
            url: Bh,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !Te && (T = W.renderer, $()));
      }
      const Re = (Ue) => {
        !T && !z && ue(), T && Ue - ce > 50 && (ce = Ue, V()), F = requestAnimationFrame(Re);
      };
      return F = requestAnimationFrame(Re), () => {
        Te = true, cancelAnimationFrame(F), K.disconnect();
      };
    });
    function _e3() {
      he.panMapTo(L.x, L.y, true);
    }
    function xe(F) {
      F.preventDefault(), P(A, false), v = Math.max(2, Math.min(64, v * (F.deltaY > 0 ? 0.9 : 1.1))), $(), V();
    }
    var Ae = U_(), de = S(Ae);
    {
      var be = (F) => {
        var ce = N_(), Te = kt(ce), K = S(Te), z = x(K, 2), ue = S(z);
        w(z);
        var Re = x(z, 2), Ue = x(Re, 2), ee = S(Ue, true);
        w(Ue), w(Te);
        var W = x(Te, 2), me = S(W, true);
        w(W), pe((te, Ie) => {
          K.disabled = i(d) <= 0, ne(ue, `${i(d) + 1} of ${i(u) ?? ""}`), Re.disabled = i(d) >= i(u) - 1, ne(ee, te), ne(me, Ie);
        }, [
          () => Wc(i(l).month, i(l).year),
          () => Us(i(l).index)
        ]), se("click", K, () => lr.previous()), se("click", Re, () => lr.next()), H(F, ce);
      }, ve = (F) => {
        var ce = D_();
        H(F, ce);
      };
      Pe(de, (F) => {
        i(l) ? F(be) : F(ve, -1);
      });
    }
    var fe = x(de, 2);
    let D;
    var j = S(fe);
    kn(j, (F) => P(_, F), () => i(_));
    var Q = x(j, 2);
    {
      var Z = (F) => {
        var ce = B_();
        tt(ce, 21, () => i(C), (Te) => Te.id, (Te, K) => {
          Jf(Te, {
            get instance() {
              return i(K);
            },
            get viewport() {
              return i(B);
            }
          });
        }), w(ce), H(F, ce);
      };
      Pe(Q, (F) => {
        i(B) && F(Z);
      });
    }
    var Se = x(Q, 2);
    {
      var ye = (F) => {
        var ce = $_(), Te = S(ce, true);
        w(ce), pe((K) => ne(Te, K), [
          () => i(E) ? `Following ${i(g)}` : `${i(g)[0].toUpperCase()}${i(g).slice(1)} is gone`
        ]), H(F, ce);
      };
      Pe(Se, (F) => {
        i(g) && F(ye);
      });
    }
    w(fe), kn(fe, (F) => P(y, F), () => i(y)), w(Ae), pe(() => D = nt(fe, 1, "view svelte-1qhr7s7", null, D, {
      hidden: !i(f)
    })), se("pointerdown", j, _e3), An("wheel", j, xe), H(n, Ae), xt();
  }
  _n([
    "click",
    "pointerdown"
  ]);
  var z_ = J("<option> </option>"), j_ = J('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function H_(n, e) {
    St(e, true);
    let t = Ot(e, "sample", 3, ""), r = Ot(e, "yours", 3, false);
    Sr(Qr);
    function s(d) {
      r() ? Eg(d) : Sg(d), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Mg(f) : Ai(f));
    }
    var o = Zn(), l = kt(o);
    {
      var u = (d) => {
        var f = j_(), m = S(f), g = S(m);
        w(m), m.value = m.__value = "";
        var y = x(m);
        tt(y, 17, () => Vt.voices, (T) => T.voiceURI, (T, v) => {
          var A = z_(), L = S(A);
          w(A);
          var E = {};
          pe(() => {
            ne(L, `${i(v).name ?? ""}${i(v).localService ? "" : " (online)"}`), E !== (E = i(v).name) && (A.value = (A.__value = i(v).name) ?? "");
          }), H(T, A);
        }), w(f);
        var _;
        fs(f), pe((T) => {
          ae(f, "aria-label", r() ? "Your voice" : "Voice"), ae(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ne(g, `Default (${T ?? ""})`), _ !== (_ = r() ? Vt.you : Vt.name) && (f.value = (f.__value = r() ? Vt.you : Vt.name) ?? "", Gr(f, r() ? Vt.you : Vt.name));
        }, [
          () => r() ? Tg() : xg()
        ]), se("change", f, (T) => s(T.currentTarget.value)), H(d, f);
      };
      Pe(l, (d) => {
        Vt.voices.length && d(u);
      });
    }
    H(n, o), xt();
  }
  _n([
    "change"
  ]);
  var V_ = J('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), q_ = J('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function Y_(n, e) {
    St(e, false), Sr(Qr);
    const t = Object.keys(ps);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const l = () => speechSynthesis.speak(Ai("This is how the Machine Room will sound."));
      o ? setTimeout(l, 30) : l();
    }
    yc();
    var s = q_();
    tt(s, 5, () => t, (o) => o, (o, l) => {
      const u = Gm(() => ps[i(l)]);
      var d = V_(), f = S(d), m = x(f);
      Wt(m);
      var g = x(m, 2), y = S(g, true);
      w(g), w(d), pe((_) => {
        ae(d, "title", `${i(u).label ?? ""} of every voice, ${i(u).min ?? ""} to ${i(u).max ?? ""}; ${i(u).normal ?? ""} is normal. Double-click to set it back.`), ne(f, `${i(u).label ?? ""} `), ae(m, "min", i(u).min), ae(m, "max", i(u).max), ae(m, "step", i(u).step), jn(m, Vt[i(l)]), ne(y, _);
      }, [
        () => Vt[i(l)].toFixed(2)
      ]), se("input", m, (_) => Hu(i(l), Number(_.currentTarget.value))), se("change", m, r), se("dblclick", m, () => {
        Hu(i(l), i(u).normal), r();
      }), H(o, d);
    }), w(s), H(n, s), xt();
  }
  _n([
    "input",
    "change",
    "dblclick"
  ]);
  var G_ = J('<span class="status svelte-2nsgm5"> </span>'), X_ = J(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function K_(n, e) {
    St(e, false), yc();
    var t = X_(), r = S(t), s = x(S(r), 2), o = S(s), l = S(o);
    Wt(l), cn(), w(o);
    var u = x(o, 2);
    let d;
    var f = S(u);
    Wt(f), cn(), w(u);
    var m = x(u, 2);
    let g;
    var y = x(S(m), 2);
    Wt(y), w(m), w(s), w(r);
    var _ = x(r, 2), T = x(S(_), 2), v = S(T), A = S(v);
    Wt(A), cn(), w(v);
    var L = x(v, 2);
    let E;
    var B = x(S(L), 2);
    Wt(B), w(L);
    var C = x(L, 2), I = x(S(C), 2), $ = S(I);
    Wt($), cn(), w(I);
    var V = x(I, 2), Y = S(V);
    Wt(Y), cn(), w(V), w(C);
    var _e3 = x(C, 2), xe = S(_e3), Ae = x(xe, 2);
    {
      var de = (j) => {
        var Q = G_(), Z = S(Q, true);
        w(Q), pe(() => ne(Z, Mr.last)), H(j, Q);
      };
      Pe(Ae, (j) => {
        Mr.last && j(de);
      });
    }
    w(_e3), w(T), w(_);
    var be = x(_, 2), ve = x(S(be), 2), fe = S(ve);
    H_(fe, {
      sample: "Residential"
    });
    var D = x(fe, 2);
    Y_(D, {}), w(ve), w(be), w(t), pe(() => {
      Hn(l, sn.effects), d = nt(u, 1, "check svelte-2nsgm5", null, d, {
        off: !sn.effects
      }), Hn(f, sn.sorry), f.disabled = !sn.effects, g = nt(m, 1, "slider svelte-2nsgm5", null, g, {
        off: !sn.effects
      }), jn(y, sn.volume), y.disabled = !sn.effects, Hn(A, sn.speech), E = nt(L, 1, "slider svelte-2nsgm5", null, E, {
        off: !sn.speech
      }), jn(B, sn.disabledVolume), B.disabled = !sn.speech, C.disabled = !sn.speech, Hn($, sn.speechSource === "custom"), Hn(Y, sn.speechSource === "synth"), xe.disabled = !sn.speech;
    }), se("change", l, (j) => es({
      effects: j.currentTarget.checked
    })), se("change", f, (j) => es({
      sorry: j.currentTarget.checked
    })), se("input", y, (j) => es({
      volume: Number(j.currentTarget.value)
    })), se("change", A, (j) => es({
      speech: j.currentTarget.checked
    })), se("input", B, (j) => es({
      disabledVolume: Number(j.currentTarget.value)
    })), se("change", $, () => es({
      speechSource: "custom"
    })), se("change", Y, () => es({
      speechSource: "synth"
    })), se("click", xe, function(...j) {
      Wg == null ? void 0 : Wg.apply(this, j);
    }), H(n, t), xt();
  }
  _n([
    "change",
    "input",
    "click"
  ]);
  function fo(n, e) {
    let t = 0, r = n.length - 1, s = -1;
    for (; t <= r; ) {
      const o = t + r >> 1;
      n[o] <= e ? (s = o, t = o + 1) : r = o - 1;
    }
    return s;
  }
  function J_(n, e) {
    var _a, _b2;
    const t = fo(n.beats, e), r = n.beats[t] ?? 0, s = n.beats[t + 1] ?? r + 60 / (n.tempo.bpm || 120), o = Math.max(1e-3, s - r), l = n.beats.slice(Math.max(0, t - 4), Math.max(0, t - 4) + 9), u = l.slice(1).map((A, L) => A - l[L]).sort((A, L) => A - L), d = u.length ? 60 / u[u.length >> 1] : n.tempo.bpm, f = fo(n.downbeats, r + 1e-3), m = f >= 0 && Math.abs(n.downbeats[f] - r) < 1e-3, g = n.downbeats[f] ?? 0, y = f >= 0 ? Math.max(0, t - fo(n.beats, g + 1e-3)) % 4 : t % 4, _ = Math.min(n.curves.energy.length - 1, Math.max(0, Math.floor(e * n.curves.hz))), T = Math.min(n.curves.onset_density.length - 1, Math.max(0, Math.floor(e * n.curves.onset_density_hz))), v = fo(n.sections, e);
    return {
      t: e,
      beat: Math.max(0, t),
      beatPhase: t < 0 ? 0 : Math.min(1, (e - r) / o),
      bpm: d,
      downbeat: m,
      barBeat: y,
      energy: n.curves.energy[_] ?? 0,
      brightness: n.curves.brightness[_] ?? 0,
      density: n.curves.onset_density[T] ?? 0,
      danceability: ((_b2 = n.curves.danceability) == null ? void 0 : _b2[Math.min((((_a = n.curves.danceability) == null ? void 0 : _a.length) ?? 1) - 1, Math.max(0, Math.floor((e - 4) * (n.curves.danceability_hz ?? 0.5))))]) ?? n.danceability,
      loudnessDb: n.curves.loudness_db[_] ?? -60,
      section: v + 1,
      sectionTime: e - (n.sections[v] ?? 0),
      analysis: n
    };
  }
  function Q_(n, e) {
    let t = null;
    try {
      t = new URL(n.trim());
    } catch {
      return `"${n.trim()}" isn't a web address: paste one that starts with https://`;
    }
    const r = t.hostname.replace(/^www\.|^m\./, ""), s = /(^|\.)youtube(-nocookie)?\.com$|^youtu\.be$/.test(r);
    switch (e.kind) {
      case "youtube":
        return "Added a YouTube video.";
      case "youtube-list":
        return "Added a YouTube playlist: its videos play in turn, then the Jukebox goes on.";
      case "audio":
        return "Added an audio file.";
      case "bandcamp":
        return e.embed ? "Added a Bandcamp player: press play in it." : "A Bandcamp page opens in a tab of its own (Bandcamp pages can't play inside another page). Its Share / Embed link plays here.";
      case "page":
        return s ? "This YouTube page has no video or playlist in its address (a channel, a search, a home page): open a video or a playlist on YouTube and copy that address." : "This doesn't look like a YouTube video or playlist, a Bandcamp player or an audio file, so it will open in a tab of its own when its turn comes.";
      default:
        return "";
    }
  }
  function Qf(n, e) {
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
  const Z_ = "hyperties-jukebox", fc = "local";
  function e2() {
    return new Promise((n, e) => {
      const t = indexedDB.open(Z_, 1);
      t.onupgradeneeded = () => t.result.createObjectStore(fc, {
        keyPath: "id"
      }), t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function po(n, e) {
    const t = await e2();
    return new Promise((r, s) => {
      const o = e(t.transaction(fc, n).objectStore(fc));
      o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
    });
  }
  const t2 = (n) => `${n.name}|${n.size}|${n.lastModified}`, n2 = (n) => n.replace(/\.[^.]+$/, "").replace(/[_]+/g, " "), Zf = (n) => n.type.startsWith("video/") || /\.(mp4|m4v|mov|webm|mkv|ogv)$/i.test(n.name), r2 = (n) => n.type.startsWith("audio/") || Zf(n) || /\.(mp3|m4a|aac|wav|flac|ogg|oga|opus|aiff?)$/i.test(n.name), mo = (n, e = false) => {
    var _a, _b2;
    const t = n;
    return (e ? (_a = t.requestPermission) == null ? void 0 : _a.call(t, {
      mode: "read"
    }) : (_b2 = t.queryPermission) == null ? void 0 : _b2.call(t, {
      mode: "read"
    })) ?? Promise.resolve("granted");
  }, ts = /* @__PURE__ */ new Map();
  class s2 {
    constructor() {
      this.fns = /* @__PURE__ */ new Set();
    }
    onChange(e) {
      return this.fns.add(e), () => this.fns.delete(e);
    }
    changed() {
      for (const e of this.fns) e();
    }
    async list() {
      return (await po("readonly", (t) => t.getAll())).sort((t, r) => t.added - r.added);
    }
    async get(e) {
      return await po("readonly", (t) => t.get(e)) ?? null;
    }
    async put(e) {
      await po("readwrite", (t) => t.put(e));
    }
    async add(e) {
      const t = [];
      for (const { file: r, handle: s } of e) {
        if (!r2(r)) continue;
        const o = t2(r), u = await this.get(o) ?? {
          id: o,
          name: r.name,
          size: r.size,
          lastModified: r.lastModified,
          type: r.type,
          video: Zf(r),
          title: n2(r.name),
          added: Date.now(),
          analysis: null
        };
        s && (u.handle = s), ts.set(o, r), await this.put(u), t.push(u);
      }
      return this.changed(), t;
    }
    async remove(e) {
      ts.delete(e), await po("readwrite", (t) => t.delete(e)), this.changed();
    }
    async saveAnalysis(e, t) {
      const r = await this.get(e);
      r && (r.analysis = t, await this.put(r), this.changed());
    }
    async state(e) {
      if (ts.has(e.id)) return "ready";
      if (!e.handle) return "closed";
      try {
        return await mo(e.handle) !== "granted" ? "needs-permission" : (await e.handle.getFile(), "ready");
      } catch {
        return "missing";
      }
    }
    async file(e) {
      const t = ts.get(e);
      if (t) return t;
      const r = await this.get(e);
      if (!(r == null ? void 0 : r.handle)) return null;
      try {
        if (await mo(r.handle) !== "granted") return null;
        const s = await r.handle.getFile();
        return ts.set(e, s), s;
      } catch {
        return null;
      }
    }
    async reconnect(e) {
      let t = 0;
      for (const r of e) if (r.handle) try {
        (await mo(r.handle) === "granted" ? "granted" : await mo(r.handle, true)) === "granted" && (ts.set(r.id, await r.handle.getFile()), t++);
      } catch {
      }
      return this.changed(), t;
    }
    async findInFolder(e) {
      const t = window.showDirectoryPicker;
      if (!t) throw new Error("This browser cannot open folders: open the files again instead");
      const r = await t({
        mode: "read"
      }), s = new Map(e.map((u) => [
        `${u.name}|${u.size}`,
        u
      ]));
      let o = 0;
      const l = async (u, d) => {
        for await (const f of u.values()) {
          if (!s.size) return;
          if (f.kind === "directory" && d < 6) await l(f, d + 1);
          else if (f.kind === "file") {
            const m = f, g = await m.getFile(), y = s.get(`${g.name}|${g.size}`);
            if (!y) continue;
            s.delete(`${g.name}|${g.size}`), y.handle = m, ts.set(y.id, g), await this.put(y), o++;
          }
        }
      };
      return await l(r, 0), this.changed(), o;
    }
  }
  let Od = null;
  function Ii() {
    return Od ?? (Od = new s2());
  }
  async function i2() {
    const n = window.showOpenFilePicker;
    if (n) {
      const e = await n({
        multiple: true,
        types: [
          {
            description: "Music and video",
            accept: {
              "audio/*": [],
              "video/*": []
            }
          }
        ]
      });
      return Promise.all(e.map(async (t) => ({
        file: await t.getFile(),
        handle: t
      })));
    }
    return new Promise((e) => {
      const t = document.createElement("input");
      t.type = "file", t.multiple = true, t.accept = "audio/*,video/*", t.onchange = () => e(Array.from(t.files ?? []).map((r) => ({
        file: r
      }))), t.click();
    });
  }
  async function o2(n) {
    const e = Array.from(n.items).filter((l) => l.kind === "file"), t = e.map((l) => l.getAsFile()), r = e.map((l) => {
      const u = l.getAsFileSystemHandle;
      return u ? u.call(l).catch(() => null) : Promise.resolve(null);
    }), s = await Promise.all(r), o = [];
    for (let l = 0; l < e.length; l++) {
      const u = s[l];
      (u == null ? void 0 : u.kind) === "file" ? o.push({
        file: await u.getFile(),
        handle: u
      }) : (u == null ? void 0 : u.kind) !== "directory" && t[l] && o.push({
        file: t[l]
      });
    }
    return o;
  }
  async function a2(n) {
    const e = await n.arrayBuffer(), t = new AudioContext(), r = await t.decodeAudioData(e);
    t.close();
    const s = 22050, o = new OfflineAudioContext(1, Math.ceil(r.duration * s), s), l = o.createBufferSource();
    l.buffer = r, l.connect(o.destination), l.start();
    const d = {
      samples: (await o.startRendering()).getChannelData(0),
      rate: s
    };
    try {
      const f = new Worker(new URL("" + new URL("../workers/analyze-worker-CQdK6EPb.js", import.meta.url).href, import.meta.url), {
        type: "module"
      });
      return await new Promise((m, g) => {
        f.onmessage = (_) => {
          f.terminate(), _.data.analysis ? m(_.data.analysis) : g(new Error(_.data.error ?? "the analysis failed"));
        }, f.onerror = (_) => {
          f.terminate(), g(new Error(_.message || "the analysis worker failed"));
        };
        const y = d.samples.slice();
        f.postMessage({
          samples: y,
          rate: d.rate,
          piece: n.name
        }, [
          y.buffer
        ]);
      });
    } catch {
      await new Promise((m) => setTimeout(m, 50));
      const { analyzePcm: f } = await Jd(async () => {
        const { analyzePcm: m } = await import("./COmfwRzx.js");
        return {
          analyzePcm: m
        };
      }, [], import.meta.url);
      return f(d, n.name);
    }
  }
  class va {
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
  class l2 extends va {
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
  let ii = null;
  function c2() {
    var _a;
    return ((_a = window.YT) == null ? void 0 : _a.Player) ? Promise.resolve() : ii || (ii = new Promise((n, e) => {
      const t = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        t == null ? void 0 : t(), n();
      };
      const r = document.createElement("script");
      r.src = "https://www.youtube.com/iframe_api", r.onerror = () => {
        ii = null, e(new Error("YouTube did not load: offline, or blocked"));
      }, document.head.appendChild(r);
    }), ii);
  }
  class hl extends va {
    constructor(e) {
      super(), this.host = e, this.kind = "youtube", this.controllable = true, this.player = null, this.ready = null, this.volume = 100, this.inList = false, this.title = "", this.madeFor = "";
    }
    make(e) {
      const t = e ? `${e.id}#${e.index}` : "";
      if (this.ready && (!e || this.madeFor === t)) return this.ready;
      this.player && (this.player.destroy(), this.player = null), this.madeFor = t;
      const r = {
        playsinline: 1,
        rel: 0,
        modestbranding: 1
      };
      return e && Object.assign(r, {
        listType: "playlist",
        list: e.id,
        index: e.index
      }), this.ready = c2().then(() => new Promise((s) => {
        const o = document.createElement("div");
        this.host.replaceChildren(o), this.player = new window.YT.Player(o, {
          width: "100%",
          height: "100%",
          playerVars: r,
          events: {
            onReady: () => {
              var _a;
              (_a = this.player) == null ? void 0 : _a.setVolume(this.volume), s();
            },
            onStateChange: (l) => {
              var _a, _b2, _c2;
              if (l.data === 1) this.title = ((_b2 = (_a = this.player) == null ? void 0 : _a.getVideoData) == null ? void 0 : _b2.call(_a).title) ?? this.title, this.emit({
                type: "playing"
              });
              else if (l.data === 2) this.emit({
                type: "paused"
              });
              else if (l.data === 3) this.emit({
                type: "waiting"
              });
              else if (l.data === 0) {
                const u = (_c2 = this.player) == null ? void 0 : _c2.getPlaylist();
                (!this.inList || !u || this.player.getPlaylistIndex() >= u.length - 1) && this.emit({
                  type: "ended"
                });
              }
            },
            onError: (l) => {
              const u = l.data === 100 ? "the video is gone, or private" : l.data === 101 || l.data === 150 ? "its owner does not allow it to play outside YouTube" : l.data === 2 ? "the address does not name a YouTube video or playlist" : l.data === 5 ? "it cannot play in a web page player" : `YouTube error ${l.data}`;
              this.inList && this.nextWithin() || this.emit({
                type: "error",
                message: u,
                fatal: true
              });
            }
          }
        });
      })), this.ready;
    }
    async load(e, t = 0, r = false) {
      if (e.kind === "youtube-list") {
        await this.make({
          id: e.listId,
          index: e.at ?? 0
        }), this.inList = true, r || this.player.playVideo();
        return;
      }
      if (this.madeFor && (this.ready = null), await this.make(), e.kind === "youtube") {
        this.inList = false;
        const s = {
          videoId: e.videoId,
          startSeconds: t || e.start || 0
        };
        r ? this.player.cueVideoById(s) : this.player.loadVideoById(s);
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
    playlist() {
      var _a, _b2;
      if (!this.inList) return null;
      const e = (_b2 = (_a = this.player) == null ? void 0 : _a.getPlaylist) == null ? void 0 : _b2.call(_a);
      return e && e.length ? {
        ids: e,
        index: this.player.getPlaylistIndex()
      } : null;
    }
    playIndex(e) {
      return !this.inList || !this.player ? false : (this.player.playVideoAt(e), true);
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
      (_a = this.player) == null ? void 0 : _a.destroy(), this.player = null, this.ready = null, this.madeFor = "", this.host.replaceChildren();
    }
  }
  class u2 extends va {
    constructor(e) {
      super(), this.host = e, this.kind = "local", this.controllable = true, this.url = "", this.id = "", this.el = document.createElement("video"), this.el.preload = "auto", this.el.playsInline = true, this.el.style.width = "100%", this.el.style.height = "100%", this.el.style.background = "#000", this.el.addEventListener("playing", () => this.emit({
        type: "playing"
      })), this.el.addEventListener("pause", () => {
        this.el.ended || this.emit({
          type: "paused"
        });
      }), this.el.addEventListener("ended", () => this.emit({
        type: "ended"
      })), this.el.addEventListener("waiting", () => this.emit({
        type: "waiting"
      })), this.el.addEventListener("error", () => {
        var _a;
        return this.emit({
          type: "error",
          message: `this file would not play${((_a = this.el.error) == null ? void 0 : _a.message) ? `: ${this.el.error.message}` : ""}`,
          fatal: true
        });
      });
    }
    async load(e, t = 0) {
      if (e.kind !== "local") throw new Error(`A local source cannot play ${e.kind}`);
      if (this.id !== e.id) {
        const s = await Ii().file(e.id);
        if (!s) throw new Error(`${e.title}: the file can't be read now. Reconnect it, or find it in a folder`);
        this.url && URL.revokeObjectURL(this.url), this.url = URL.createObjectURL(s), this.id = e.id, this.el.src = this.url;
      }
      if (e.video) this.host.replaceChildren(this.el);
      else {
        const s = document.createElement("div");
        s.className = "local-card", s.textContent = `\u266B ${e.title}`, s.style.cssText = "display:flex;align-items:center;justify-content:center;height:100%;padding:8px;text-align:center;font-weight:700;background:#123;color:#cde", this.host.replaceChildren(s);
      }
      const r = () => {
        try {
          this.el.currentTime = t;
        } catch {
        }
      };
      this.el.readyState >= 1 ? r() : this.el.addEventListener("loadedmetadata", r, {
        once: true
      });
    }
    play() {
      this.el.play().catch((e) => this.emit(e.name === "NotAllowedError" ? {
        type: "paused"
      } : {
        type: "error",
        message: e.message,
        fatal: false
      }));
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
      this.el.pause(), this.el.removeAttribute("src"), this.el.load(), this.url && URL.revokeObjectURL(this.url), this.url = this.id = "", this.host.replaceChildren();
    }
  }
  class d2 extends va {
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
  const Fd = {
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
  }, h2 = 2.5, f2 = 100, fl = 8e-3, Nd = 16;
  let pl = null;
  function p2() {
    return pl || (pl = new AudioContext()), pl;
  }
  class ml {
    constructor(e, t = () => null) {
      this.analysisFor = e, this.hostOf = t, this.kind = "track", this.controllable = true, this.settings = {
        ...Fd,
        target: {
          ...Fd.target
        }
      }, this.fns = /* @__PURE__ */ new Set(), this.ctx = null, this.out = null, this.buffer = null, this.url = "", this.analysis = null, this.graph = null, this.from = /* @__PURE__ */ new Map(), this.mood = {
        energy: [],
        brightness: [],
        danceability: []
      }, this.voice = null, this.voices = [], this.anchors = [], this.next = -1, this.nextAt = 0, this.since = 0, this.recent = [], this.jumpCount = 0, this.jumpLog = [], this.playedBefore = 0, this.startedAt = 0, this.playing = false, this.pausedAt = 0, this.timer = null, this.volume = 0.8, this.forced = null, this.soon = null, this.soonTaken = null, this.loadId = 0, this.follower = null, this.followUrl = "", this.followTimer = null;
    }
    on(e) {
      return this.fns.add(e), () => this.fns.delete(e);
    }
    emit(e) {
      for (const t of this.fns) t(e);
    }
    async load(e, t = 0) {
      var _a;
      if (e.kind !== "track" && e.kind !== "local") throw new Error(`The Infinite Jukebox plays our own pieces and your own files, not ${e.kind}`);
      const r = e.kind === "track" ? e.track.audio : `local:${e.id}`, s = ++this.loadId;
      this.halt(), this.soon = this.soonTaken = null, this.emit({
        type: "waiting"
      }), this.ctx = p2(), this.out || (this.out = this.ctx.createGain(), this.out.connect(this.ctx.destination)), this.out.gain.value = this.volume;
      let o = null;
      if (e.kind === "local" && (o = await Ii().file(e.id), !o)) throw new Error(`${e.title}: the file can't be read now. Reconnect it, or find it in a folder`);
      if (this.url !== r || !this.buffer) {
        this.buffer = null;
        let u;
        if (e.kind === "track") {
          const d = await fetch(e.track.audio);
          if (!d.ok) throw new Error(`${d.status} ${d.statusText} for ${e.track.audio}`);
          u = await d.arrayBuffer();
        } else u = await o.arrayBuffer();
        if (s !== this.loadId) return;
        this.buffer = await this.ctx.decodeAudioData(u), this.url = r;
      }
      const l = e.kind === "track" ? e.track.analysis ? await this.analysisFor(e.track.analysis) : null : ((_a = await Ii().get(e.id)) == null ? void 0 : _a.analysis) ?? null;
      this.follow(e.kind === "local" && e.video ? o : null), s === this.loadId && (this.useAnalysis(l), this.playedBefore = 0, this.jumpCount = 0, this.jumpLog = [], this.recent = [], this.since = 0, this.pausedAt = Math.max(0, Math.min(t, this.buffer.duration - 0.05)));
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
          const m = l.danceability, g = m ? Math.min(m.length - 1, Math.max(0, Math.floor((d - 4) * (l.danceability_hz ?? 0.5)))) : 0;
          o.push(Math.min(1, ((m == null ? void 0 : m[g]) ?? e.danceability) / 2.5));
        }
      }
      this.mood = {
        energy: r,
        brightness: s,
        danceability: o
      };
    }
    follow(e) {
      if (this.followTimer && clearInterval(this.followTimer), this.followTimer = null, !e) {
        this.follower && (this.follower.pause(), this.follower.remove()), this.followUrl && URL.revokeObjectURL(this.followUrl), this.follower = null, this.followUrl = "";
        return;
      }
      const t = this.hostOf();
      if (t) {
        if (!this.follower) {
          const r = document.createElement("video");
          r.muted = true, r.playsInline = true, r.preload = "auto", r.style.cssText = "width:100%;height:100%;background:#000", this.follower = r;
        }
        this.followUrl && URL.revokeObjectURL(this.followUrl), this.followUrl = URL.createObjectURL(e), this.follower.src = this.followUrl, t.replaceChildren(this.follower), this.followTimer = setInterval(() => {
          const r = this.follower;
          if (!r || r.readyState < 1) return;
          const s = this.position();
          Math.abs(r.currentTime - s) > 0.2 && (r.currentTime = s), this.playing && r.paused && r.play().catch(() => {
          }), !this.playing && !r.paused && r.pause();
        }, 100);
      }
    }
    refollow() {
      const e = this.hostOf();
      this.follower && e && this.follower.parentElement !== e && e.replaceChildren(this.follower);
    }
    play() {
      !this.ctx || !this.buffer || this.playing || (this.ctx.resume().then(() => {
        if (this.ctx.state !== "running") {
          this.emit({
            type: "paused"
          });
          return;
        }
      }), this.startFrom(this.pausedAt), this.playing = true, this.timer = setInterval(() => this.schedule(), f2), this.emit({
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
        e.gain.gain.cancelScheduledValues(t), e.gain.gain.setValueAtTime(e.gain.gain.value, t), e.gain.gain.linearRampToValueAtTime(0, t + fl), e.node.stop(t + fl + 0.01);
      } catch {
      }
    }
    startVoice(e, t) {
      const r = this.ctx, s = r.createBufferSource();
      s.buffer = this.buffer;
      const o = r.createGain();
      o.gain.setValueAtTime(0, e), o.gain.linearRampToValueAtTime(1, e + fl), s.connect(o).connect(this.out), s.start(e, t);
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
      for (; this.next >= 0 && this.nextAt < this.ctx.currentTime + h2 && r++ < 64; ) {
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
        const v = this.forced;
        return this.forced = null, v;
      }
      if (this.soon) {
        if (e === this.soon.from) {
          const v = this.soon.to;
          return this.soonTaken = {
            ...this.soon,
            at: this.nextAt
          }, this.soon = null, v;
        }
        if (e < this.soon.from) return e;
        this.soon = null;
      }
      const t = this.settings, r = t.length > 0 && this.playedAt(this.nextAt) >= t.length;
      if (!t.on || r || !this.graph) return e;
      const s = this.graph.last_jump_back, o = t.length === 0 && s !== null;
      if (o && e > s) return this.rescue(s) ?? e;
      const l = (this.from.get(e) ?? []).filter(([v]) => !o || v <= s);
      if (!l.length) return e;
      const u = o && e === s;
      if (this.since < t.minBeats && !u) return e;
      const d = Math.min(2, this.since / 32), f = this.moodGap(e), m = [];
      if (!u) {
        let v = t.stay * (1 - 0.3 * d) + t.guide * (f - this.moodGap(e + 1, Nd)) * 2;
        m.push([
          e,
          v
        ]);
      }
      for (const [v, A] of l) {
        if (u && v >= e) continue;
        const L = this.recentness(v);
        let E = t.jumpiness * (0.4 + 0.6 * A) * (0.5 + d);
        E += t.novelty * (0.5 - L), E += t.guide * (f - this.moodGap(v, Nd)) * 2, m.push([
          v,
          E
        ]);
      }
      if (!m.length) return e;
      for (const v of m) v[1] = v[1] * (1 + t.noise * (Math.random() * 2 - 1)) + t.noise * 0.3 * Math.random();
      m.sort((v, A) => A[1] - v[1]);
      const g = m.slice(0, Math.max(1, Math.round(t.dither))), y = Math.min(...g.map((v) => v[1])), _ = g.map((v) => v[1] - y + 0.05);
      let T = Math.random() * _.reduce((v, A) => v + A, 0);
      for (let v = 0; v < g.length; v++) if (T -= _[v], T <= 0) return g[v][0];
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
      if (!(e < 0 || e >= t || !this.ctx)) {
        if (this.soon = this.soonTaken = null, !this.playing) {
          this.pausedAt = ((_b2 = this.analysis) == null ? void 0 : _b2.beats[e]) ?? 0;
          return;
        }
        this.undecide(), this.forced = e, this.schedule();
      }
    }
    exits(e, t) {
      var _a, _b2;
      const r = [], s = ((_a = this.graph) == null ? void 0 : _a.beats) ?? 0, o = ((_b2 = this.graph) == null ? void 0 : _b2.last_jump_back) ?? null, l = this.settings.length === 0 && o !== null;
      for (let u = Math.max(0, e); u < s && r.length < t; u++) {
        if (l && u > o) {
          const f = this.rescue(o);
          f !== null && r.push({
            from: u,
            to: f
          });
          break;
        }
        let d = null;
        for (const [f, m] of this.from.get(u) ?? []) l && f > o || (!d || m > d[1]) && (d = [
          f,
          m
        ]);
        if (d && r.push({
          from: u,
          to: d[0]
        }), l && u === o) break;
      }
      return r;
    }
    nextBeat() {
      var _a, _b2;
      if (this.playing) {
        const r = (((_a = this.ctx) == null ? void 0 : _a.currentTime) ?? 0) + 0.03, s = this.anchors.find((l) => l.ctx > r), o = [
          ...this.anchors
        ].reverse().find((l) => l.ctx <= r);
        return s && o ? o.beat + 1 : this.next;
      }
      const e = ((_b2 = this.analysis) == null ? void 0 : _b2.beats) ?? [];
      let t = 0;
      for (; t + 1 < e.length && e[t + 1] <= this.pausedAt; ) t++;
      return t + 1;
    }
    jumpSoon(e = 1) {
      if (!this.graph) return null;
      const t = this.exits(this.nextBeat(), Math.max(1, e)), r = t[Math.min(Math.max(1, e), t.length) - 1] ?? null;
      return r ? (this.forced = null, this.playing && this.undecide(), this.soon = r, this.soonTaken = null, this.playing && this.schedule(), r) : null;
    }
    undecide() {
      if (!this.ctx) return;
      const e = this.ctx.currentTime + 0.03, t = this.anchors.findIndex((l) => l.ctx > e);
      if (t <= 0) return;
      const r = this.anchors[t - 1], s = this.anchors[t].ctx;
      this.soonTaken && this.soonTaken.at > e && (this.soon = {
        from: this.soonTaken.from,
        to: this.soonTaken.to
      }, this.soonTaken = null);
      for (const l of [
        ...this.voices
      ]) l.start > e && this.stopVoice(l, e);
      const o = this.jumpLog.filter((l) => l.at > e).length;
      this.jumpLog = this.jumpLog.filter((l) => l.at <= e), this.jumpCount -= o, this.voice = this.voices.filter((l) => l.start <= e).pop() ?? null, this.anchors = this.anchors.slice(0, t), this.next = r.beat + 1, this.nextAt = s;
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
        soon: this.soon ?? (this.soonTaken && this.soonTaken.at > s ? {
          from: this.soonTaken.from,
          to: this.soonTaken.to
        } : null),
        graph: this.graph,
        beatTimes: t
      };
    }
    destroy() {
      this.halt(), this.follow(null), this.buffer = null, this.fns.clear();
    }
  }
  const Dd = /* @__PURE__ */ new Map();
  function m2(n) {
    let e = Dd.get(n);
    return e || (e = fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${n}`)}`).then((t) => t.ok ? t.json() : null).then((t) => (t == null ? void 0 : t.title) ?? null).catch(() => null), Dd.set(n, e)), e;
  }
  const Bd = 15, v2 = 0.15;
  function vl(n) {
    return n.kind === "track" ? `${n.track.title} \xB7 ${n.track.artist}` : n.title;
  }
  function ep(n, e) {
    const t = [];
    for (const r of n) if ("album" in r) {
      const s = e.find((o) => o.id === r.album);
      if (s) for (const o of s.tracks) t.push({
        kind: "track",
        track: o,
        album: s
      });
    } else t.push(Qf(r.url, r.title));
    return t;
  }
  class g2 {
    constructor(e = null) {
      this.host = e, this.items = [], this.index = -1, this.state = "stopped", this.automatic = true, this.shuffle = false, this.volume = 0.8, this.note = "", this.sources = {}, this.infiniteOn = false, this.source = null, this.offSource = null, this.failures = 0, this.retries = 0, this.lastPos = -1, this.stillFor = 0, this.watchdog = null, this.holds = /* @__PURE__ */ new Map(), this.holdId = 0, this.resumeAfterHold = false, this.listeners = /* @__PURE__ */ new Set(), this.history = [], this.analysis = null, this.analyses = /* @__PURE__ */ new Map(), this.resumeAt = 0, this.namingList = /* @__PURE__ */ new Set(), this.wentOffline = () => {
        (this.state === "playing" || this.state === "waiting" || this.state === "loading") && (this.note = "Offline: the music carries on when the network is back", this.setState("offline"));
      }, this.cameOnline = () => {
        var _a;
        this.state === "offline" && this.index >= 0 && (this.note = "Back online", this.playAt(this.index, false, ((_a = this.source) == null ? void 0 : _a.position()) ?? 0));
      }, typeof window < "u" && (window.addEventListener("offline", this.wentOffline), window.addEventListener("online", this.cameOnline)), this.watchdog = setInterval(() => this.watch(), 1e3);
    }
    setHost(e) {
      var _a, _b2, _c2;
      if (e === this.host) return;
      this.host = e;
      const t = this.source;
      for (const o of [
        "youtube",
        "bandcamp",
        "local"
      ]) {
        const l = this.sources[o];
        l && (l === t && (this.resumeAt = l.position(), (_a = this.offSource) == null ? void 0 : _a.call(this), this.offSource = null, this.source = null, this.note = "Stopped when its panel closed: open it and press play to carry on", this.setState("paused")), l.destroy(), delete this.sources[o]);
      }
      const r = (_b2 = this.items[this.index]) == null ? void 0 : _b2.item, s = r && (r.kind === "youtube" || r.kind === "youtube-list" || r.kind === "bandcamp" || r.kind === "local");
      e && s && !this.source && this.playAt(this.index, false, this.resumeAt, false), e && ((_c2 = this.sources.infinite) == null ? void 0 : _c2.refollow());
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
    addLocal(e, t = false) {
      var _a;
      let r = -1;
      for (const s of e) {
        let o = this.items.findIndex((l) => l.item.kind === "local" && l.item.id === s.id);
        o < 0 && (this.items.push({
          item: {
            kind: "local",
            id: s.id,
            title: s.title,
            video: s.video,
            analyzed: !!((_a = s.analysis) == null ? void 0 : _a.infinite)
          },
          on: true
        }), o = this.items.length - 1), r < 0 && (r = o);
      }
      t && r >= 0 ? this.playAt(r) : this.changed();
    }
    markAnalyzed(e) {
      var _a, _b2;
      const t = this.items.findIndex((s) => s.item.kind === "local" && s.item.id === e);
      if (t < 0) return;
      const r = this.items[t].item;
      if (r.analyzed = true, t === this.index && this.infiniteOn) {
        const s = ((_a = this.source) == null ? void 0 : _a.position()) ?? 0, o = this.state === "playing" || this.state === "loading" || this.state === "waiting";
        (_b2 = this.source) == null ? void 0 : _b2.pause(), this.playAt(t, false, s, o);
      } else this.changed();
    }
    syncPlaylist() {
      var _a, _b2, _c2;
      const e = (_a = this.items[this.index]) == null ? void 0 : _a.item, t = this.source;
      if ((e == null ? void 0 : e.kind) !== "youtube-list" || !(t instanceof hl)) return;
      const r = t.playlist();
      if (!r) return;
      const s = new Map((e.videos ?? []).map((d) => [
        d.id,
        d.title
      ]));
      ((_b2 = e.videos) == null ? void 0 : _b2.length) === r.ids.length && e.at === r.index || (e.videos = r.ids.map((d) => ({
        id: d,
        title: s.get(d)
      })), e.at = r.index, this.changed()), e.title === "YouTube playlist" && !this.namingList.has(e.listId) && (this.namingList.add(e.listId), fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/playlist?list=${e.listId}`)}`).then((d) => d.ok ? d.json() : null).then((d) => {
        (d == null ? void 0 : d.title) && (e.title = d.title, this.changed());
      }).catch(() => {
      }));
      const l = t.title, u = (_c2 = e.videos) == null ? void 0 : _c2[r.index];
      u && l && !u.title && (u.title = l, this.changed());
      for (const d of e.videos ?? []) d.title || m2(d.id).then((f) => {
        f && !d.title && (d.title = f, this.changed());
      });
    }
    playInList(e, t) {
      var _a;
      const r = (_a = this.items[e]) == null ? void 0 : _a.item;
      if ((r == null ? void 0 : r.kind) === "youtube-list") {
        if (r.at = t, e === this.index && this.source instanceof hl && this.source.playIndex(t)) {
          this.changed();
          return;
        }
        this.playAt(e);
      }
    }
    addUrl(e, t = true) {
      const r = Qf(e), s = Q_(e, r);
      let o = true;
      try {
        new URL(e.trim());
      } catch {
        o = false;
      }
      const l = r.kind === "page" && /youtube|youtu\.be/.test(r.url);
      o && !l && this.add(r, t), this.note = s, this.changed();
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
      if (((t == null ? void 0 : t.kind) === "track" || (t == null ? void 0 : t.kind) === "local" && t.analyzed) && this.index >= 0) {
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
      return e || (e = new ml((t) => this.analysisAt(t), () => this.host), this.sources.infinite = e), e;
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
      if (this.analysis = null, l.kind === "track" && l.track.analysis && this.fetchAnalysis(l.track.analysis, e), l.kind === "local" && l.analyzed && Ii().get(l.id).then((d) => {
        this.index === e && (this.analysis = (d == null ? void 0 : d.analysis) ?? null, this.changed());
      }), l.kind === "page") {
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
        if (u instanceof ml && !u.hasMap() && (this.note = "This piece has no jump map (its analysis did not load): it plays straight through", console.warn("[jukebox] Infinite Jukebox: no jump map for", vl(l))), !s) {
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
      return !this.analysis || this.state !== "playing" ? null : J_(this.analysis, ((_a = this.source) == null ? void 0 : _a.position()) ?? 0);
    }
    sourceFor(e) {
      if (this.infiniteOn && (e.kind === "track" && e.track.analysis || e.kind === "local" && e.analyzed)) return this.infiniteSource();
      const t = e.kind === "track" || e.kind === "audio" ? "audio" : e.kind === "bandcamp" ? "bandcamp" : e.kind === "local" ? "local" : "youtube";
      let r = this.sources[t];
      if (!r) {
        const s = this.host ?? document.createElement("div");
        r = t === "audio" ? new l2() : t === "bandcamp" ? new d2(s) : t === "local" ? new u2(s) : new hl(s), this.sources[t] = r;
      }
      return r;
    }
    heard(e) {
      var _a;
      switch (e.type) {
        case "playing": {
          this.failures = 0, this.retries = 0, /^(Offline|Back online|Cued at the start)|trying again/.test(this.note) && (this.note = "");
          const t = (_a = this.items[this.index]) == null ? void 0 : _a.item, r = this.source;
          t && t.kind === "youtube" && r.title && t.title === "YouTube video" && (t.title = r.title), this.setState("playing"), this.syncPlaylist();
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
      const r = this.items[this.index] ? vl(this.items[this.index].item) : "the piece";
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
      this.syncPlaylist();
      const e = ((_a = this.source) == null ? void 0 : _a.position()) ?? 0;
      Math.abs(e - this.lastPos) < 0.05 ? this.stillFor++ : this.stillFor = 0, this.lastPos = e, this.stillFor >= Bd && (this.stillFor = 0, this.recover(`stuck for ${Bd} s`, this.retries >= 2)), this.changed();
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
      (_a = this.source) == null ? void 0 : _a.setVolume(e ? this.volume * v2 : this.volume);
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
          label: vl(t.item)
        })),
        current: ((_a = this.items[this.index]) == null ? void 0 : _a.item) ?? null,
        position: ((_b2 = this.source) == null ? void 0 : _b2.position()) ?? 0,
        duration: ((_c2 = this.source) == null ? void 0 : _c2.duration()) || (((_d2 = this.items[this.index]) == null ? void 0 : _d2.item.kind) === "track" ? this.items[this.index].item.track.seconds ?? 0 : 0),
        volume: this.volume,
        note: this.note,
        interrupted: e.includes("pause") ? "pause" : e.length ? "duck" : null,
        manual: !!this.source && !this.source.controllable,
        infinite: this.infiniteOn,
        played: this.source instanceof ml ? this.source.played() : ((_e3 = this.source) == null ? void 0 : _e3.position()) ?? 0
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
  let vo = null;
  function tp(n) {
    return vo || (vo = new g2(), vo.setItems(n())), vo;
  }
  const np = [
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
  ], rp = [
    {
      album: "jerry-martin/be-tonal"
    }
  ];
  var y2 = J('<div class="infinite-caption svelte-eean8a"><b class="svelte-eean8a"> </b> </div>'), b2 = J(`<div class="infinite-room svelte-eean8a"><canvas class="infinite-map svelte-eean8a" title="The Infinite Jukebox's map: the piece's beats round the circle, colored by their sound, and the jumps between beats that sound alike. Click a beat on the ring to go there. Press in the middle to jump at the next place it can; pull out from there to pick a later one, one more each step out."></canvas> <!></div>`);
  function w2(n, e) {
    St(e, true);
    let t = Ot(e, "size", 3, 260), r = re(null), s = re(0);
    const o = ge(() => Math.max(80, Math.floor(i(s) ? Math.min(t(), i(s)) : t())));
    let l = null, u = "", d = 0, f = re(""), m = re("");
    const g = 14, y = 16;
    let _ = {
      x: 0,
      y: 0
    }, T = re(null), v = false;
    const A = (D, j) => {
      const Q = j / 2, Z = j / 2 - 2, Se = Z - Math.max(8, j * 0.06);
      return {
        c: Q,
        rOut: Z,
        rIn: Se,
        ang: (F) => -Math.PI / 2 + 2 * Math.PI * (F + 0.5) / D
      };
    };
    function L(D, j) {
      const Q = parseInt(D.slice(1), 16);
      return `rgba(${Q >> 16 & 255},${Q >> 8 & 255},${Q & 255},${j})`;
    }
    function E(D, j, Q, Z) {
      const Se = j.rIn - 1, ye = j.ang(Q), F = j.ang(Z), ce = j.c + Se * Math.cos(ye), Te = j.c + Se * Math.sin(ye), K = j.c + Se * Math.cos(F), z = j.c + Se * Math.sin(F);
      let ue = Math.abs(ye - F);
      ue > Math.PI && (ue = 2 * Math.PI - ue);
      const Re = 0.15 + 0.5 * (1 - ue / Math.PI), Ue = j.c + ((ce + K) / 2 - j.c) * Re, ee = j.c + ((Te + z) / 2 - j.c) * Re;
      D.beginPath(), D.moveTo(ce, Te), D.quadraticCurveTo(Ue, ee, K, z), D.stroke();
    }
    function B(D, j, Q) {
      var _a, _b2, _c2;
      const Z = D.graph;
      l = document.createElement("canvas"), l.width = l.height = j * Q;
      const Se = l.getContext("2d");
      Se.scale(Q, Q);
      const ye = Z.beats, F = A(ye, j);
      Se.lineWidth = 1;
      const ce = /* @__PURE__ */ new Map();
      for (const z of Z.jumps) {
        const ue = ce.get(z[0]);
        (!ue || z[2] > ue[2]) && ce.set(z[0], z);
      }
      const Te = /* @__PURE__ */ new Set();
      for (const [z, ue, Re] of ce.values()) {
        const Ue = z < ue ? `${z}:${ue}` : `${ue}:${z}`;
        if (Te.has(Ue)) continue;
        Te.add(Ue);
        const ee = Se.createLinearGradient(F.c + F.rIn * Math.cos(F.ang(z)), F.c + F.rIn * Math.sin(F.ang(z)), F.c + F.rIn * Math.cos(F.ang(ue)), F.c + F.rIn * Math.sin(F.ang(ue)));
        ee.addColorStop(0, L(((_a = Z.colors) == null ? void 0 : _a[z]) ?? "#888888", 0.25 + 0.45 * Re)), ee.addColorStop(1, L(((_b2 = Z.colors) == null ? void 0 : _b2[ue]) ?? "#888888", 0.25 + 0.45 * Re)), Se.strokeStyle = ee, E(Se, F, z, ue);
      }
      const K = 2 * Math.PI / ye;
      for (let z = 0; z < ye; z++) {
        const ue = F.ang(z);
        Se.beginPath(), Se.arc(F.c, F.c, F.rOut, ue - K / 2, ue + K / 2 + 2e-3), Se.arc(F.c, F.c, F.rIn, ue + K / 2 + 2e-3, ue - K / 2, true), Se.closePath(), Se.fillStyle = ((_c2 = Z.colors) == null ? void 0 : _c2[z]) ?? "#888", Se.fill();
      }
    }
    let C = "";
    function I() {
      d = requestAnimationFrame(I);
      try {
        $();
      } catch (D) {
        const j = D.message;
        j !== C && (C = j, console.error("Infinite Jukebox map:", D));
      }
    }
    function $() {
      var _a, _b2;
      if (!i(r)) return;
      const D = i(r).getContext("2d");
      if (!D) return;
      const j = window.devicePixelRatio || 1, Q = i(o);
      i(r).width !== Q * j && (i(r).width = i(r).height = Q * j, u = ""), D.setTransform(1, 0, 0, 1, 0, 0), D.clearRect(0, 0, i(r).width, i(r).height);
      const Z = (_a = e.source) == null ? void 0 : _a.state();
      if (!(Z == null ? void 0 : Z.graph)) {
        P(f, P(m, ""), true), D.scale(j, j), D.fillStyle = "rgba(255,255,255,0.5)", D.font = "12px system-ui, sans-serif", D.textAlign = "center", D.fillText(e.source ? "No map for this piece" : "Play one of our pieces", Q / 2, Q / 2);
        return;
      }
      const Se = `${Z.beatTimes.length}:${Z.graph.jumps.length}:${(_b2 = Z.graph.colors) == null ? void 0 : _b2[0]}:${Q}:${j}`;
      (Se !== u || !l) && (B(Z, Q, j), u = Se), D.drawImage(l, 0, 0), D.scale(j, j);
      const ye = Z.graph.beats, F = A(ye, Q);
      D.lineWidth = 1.6;
      for (const [ue, Re] of Z.graph.jumps) ue === Z.beat + 1 && (D.strokeStyle = "rgba(255,255,255,0.55)", E(D, F, ue, Re));
      const ce = (ue) => (ue - Z.beat + ye) % ye;
      if (i(T) && e.source) {
        const ue = i(r).getBoundingClientRect(), Re = i(o) / (ue.width || i(o)), Ue = (i(T).x - ue.left) * Re, ee = (i(T).y - ue.top) * Re, W = (_.x - i(T).x) * Re, me = (_.y - i(T).y) * Re;
        D.fillStyle = i(T).nth === 1 ? "rgba(255,220,40,0.25)" : "rgba(255,255,255,0.08)", D.beginPath(), D.arc(Ue, ee, g * Re, 0, 2 * Math.PI), D.fill(), i(T).nth > 1 && (D.fillStyle = "rgba(255,220,40,0.18)", D.beginPath(), D.arc(Ue, ee, (g + (i(T).nth - 1) * y) * Re, 0, 2 * Math.PI), D.arc(Ue, ee, (g + (i(T).nth - 2) * y) * Re, 0, 2 * Math.PI, true), D.fill());
        const te = Math.max(i(T).nth + 2, 4);
        for (let Ze = 0; Ze < te; Ze++) {
          const ie = Ze === i(T).nth - 1 || Ze === i(T).nth - 2;
          D.lineWidth = ie ? 1.6 : 1, D.strokeStyle = ie ? "rgba(255,220,40,0.8)" : "rgba(255,255,255,0.4)", D.beginPath(), D.arc(Ue, ee, (g + Ze * y) * Re, 0, 2 * Math.PI), D.stroke();
        }
        D.lineWidth = 1, D.strokeStyle = "rgba(255,255,255,0.35)", D.beginPath(), D.moveTo(Ue, ee), D.lineTo(Ue + W, ee + me), D.stroke(), D.fillStyle = "rgb(255,220,40)", D.font = "bold 12px system-ui, sans-serif", D.textAlign = "center", D.textBaseline = "middle", D.fillText(String(i(T).nth), Ue + W, ee + me - 12);
        const Ie = e.source.exits(e.source.nextBeat(), i(T).nth);
        Ie.forEach((Ze, ie) => {
          const ke = ie === Ie.length - 1;
          D.lineWidth = ke ? 4 : 1.5, D.strokeStyle = ke ? "rgba(255,220,40,0.95)" : "rgba(255,220,40,0.35)", E(D, F, Ze.from, Ze.to);
        });
        const Be = Ie[Ie.length - 1];
        if (Be) {
          const Ze = F.ang(Be.from);
          D.beginPath(), D.arc(F.c + (F.rOut + F.rIn) / 2 * Math.cos(Ze), F.c + (F.rOut + F.rIn) / 2 * Math.sin(Ze), Math.max(3, (F.rOut - F.rIn) * 0.4), 0, 2 * Math.PI), D.fillStyle = "rgb(255,220,40)", D.fill();
        }
      } else Z.soon && (D.lineWidth = 3, D.setLineDash([
        6,
        4
      ]), D.strokeStyle = "rgba(255,220,40,0.9)", E(D, F, Z.soon.from, Z.soon.to), D.setLineDash([]));
      if (Z.lastJump) {
        const ue = Z.played - Z.lastJump.played, Re = Math.max(0.25, 1 - ue / 4);
        D.lineWidth = 4, D.strokeStyle = `rgba(60,255,40,${Re})`, E(D, F, Z.lastJump.from, Z.lastJump.to);
      }
      if (Z.beat >= 0 && Z.beat < ye) {
        const ue = F.ang(Z.beat);
        D.lineWidth = 2, D.strokeStyle = "rgba(255,255,255,0.9)", D.beginPath(), D.moveTo(F.c + F.rIn * 0.35 * Math.cos(ue), F.c + F.rIn * 0.35 * Math.sin(ue)), D.lineTo(F.c + (F.rIn - 2) * Math.cos(ue), F.c + (F.rIn - 2) * Math.sin(ue)), D.stroke(), D.beginPath(), D.arc(F.c + (F.rOut + F.rIn) / 2 * Math.cos(ue), F.c + (F.rOut + F.rIn) / 2 * Math.sin(ue), Math.max(3.5, (F.rOut - F.rIn) * 0.5 + 1), 0, 2 * Math.PI), D.fillStyle = "#ffffff", D.fill(), D.strokeStyle = "#000", D.lineWidth = 1.5, D.stroke();
      }
      const Te = (ue) => `${Math.floor(ue / 60)}:${String(Math.floor(ue % 60)).padStart(2, "0")}`, K = `${Z.jumps} jump${Z.jumps === 1 ? "" : "s"} \xB7 ${Te(Z.played)} played`;
      let z = Z.ending ? "heading for the ending" : `beat ${Z.beat + 1} of ${ye}`;
      if (i(T) && e.source) {
        const ue = e.source.exits(e.source.nextBeat(), i(T).nth), Re = ue[ue.length - 1];
        z = Re ? `let go for exit ${ue.length}: jump in ${ce(Re.from)} beat${ce(Re.from) === 1 ? "" : "s"}, to beat ${Re.to + 1}` : "nowhere to jump from";
      } else Z.soon && (z = `jumping in ${ce(Z.soon.from)} beat${ce(Z.soon.from) === 1 ? "" : "s"}, to beat ${Z.soon.to + 1}`);
      K !== i(f) && P(f, K), z !== i(m) && P(m, z, true);
    }
    _t(() => (d = requestAnimationFrame(I), () => cancelAnimationFrame(d)));
    function V(D) {
      var _a;
      const j = (_a = e.source) == null ? void 0 : _a.state();
      if (!(j == null ? void 0 : j.graph) || !i(r)) return null;
      const Q = i(r).getBoundingClientRect(), Z = D.clientX - Q.left - Q.width / 2, Se = D.clientY - Q.top - Q.height / 2, ye = Math.hypot(Z, Se) / (Q.width / i(o)), F = A(j.graph.beats, i(o));
      let ce = Math.atan2(Se, Z) + Math.PI / 2;
      ce < 0 && (ce += 2 * Math.PI);
      const Te = Math.floor(ce / (2 * Math.PI) * j.graph.beats);
      return {
        dist: ye,
        beat: Te,
        middle: ye < F.rIn - 12,
        ring: ye >= F.rIn - 12 && ye <= F.rOut + 6
      };
    }
    function Y(D) {
      var _a;
      if (D.button !== 0) return;
      const j = V(D);
      j && (j.middle ? (P(T, {
        x: D.clientX,
        y: D.clientY,
        nth: 1
      }, true), _ = {
        x: D.clientX,
        y: D.clientY
      }, (_a = i(r)) == null ? void 0 : _a.setPointerCapture(D.pointerId), D.preventDefault()) : v = j.ring);
    }
    function _e3(D) {
      if (!i(T)) return;
      _ = {
        x: D.clientX,
        y: D.clientY
      };
      const j = Math.hypot(D.clientX - i(T).x, D.clientY - i(T).y), Q = j < g ? 1 : 2 + Math.floor((j - g) / y);
      Q !== i(T).nth && P(T, {
        ...i(T),
        nth: Q
      }, true);
    }
    function xe(D) {
      var _a, _b2;
      if (i(T)) {
        const Q = i(T).nth;
        P(T, null), (_a = e.source) == null ? void 0 : _a.jumpSoon(Q);
        return;
      }
      if (!v) return;
      v = false;
      const j = V(D);
      (j == null ? void 0 : j.ring) && ((_b2 = e.source) == null ? void 0 : _b2.goTo(j.beat));
    }
    function Ae() {
      P(T, null), v = false;
    }
    var de = b2(), be = S(de);
    kn(be, (D) => P(r, D), () => i(r));
    var ve = x(be, 2);
    {
      var fe = (D) => {
        var j = y2(), Q = S(j), Z = S(Q, true);
        w(Q);
        var Se = x(Q);
        w(j), pe(() => {
          ne(Z, i(f)), ne(Se, ` \xB7 ${i(m) ?? ""}`);
        }), H(D, j);
      };
      Pe(ve, (D) => {
        i(f) && D(fe);
      });
    }
    w(de), pe(() => Ut(be, `width: ${i(o) ?? ""}px; height: ${i(o) ?? ""}px`)), se("pointerdown", be, Y), se("pointermove", be, _e3), se("pointerup", be, xe), An("pointercancel", be, Ae), dv(de, "clientWidth", (D) => P(s, D)), H(n, de), xt();
  }
  _n([
    "pointerdown",
    "pointermove",
    "pointerup"
  ]);
  var k2 = J('<img class="cover svelte-197vs7s"/>'), _2 = J('<div class="by svelte-197vs7s"> </div>'), S2 = J('<div class="by svelte-197vs7s"> <i> </i> </div>'), x2 = J('<p class="note svelte-197vs7s"> </p>'), T2 = J('<p class="inf-hint svelte-197vs7s">Analyzing this file for the Infinite Jukebox\u2026</p>'), E2 = J("<option> </option>"), A2 = J("<option> </option>"), M2 = J("<option> </option>"), P2 = J('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), C2 = J('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"><input type="checkbox"/> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), L2 = J(`<div class="inf-row svelte-197vs7s"><label title="How long to play before heading for the piece's own ending" class="svelte-197vs7s">Length <select></select></label> <label title="Pick at random among the best this many choices, weighted by score (1: always the best)" class="svelte-197vs7s">Best of <select></select></label> <label title="Beats to play after a jump before the next" class="svelte-197vs7s">Gap <select></select></label></div> <details class="inf-more svelte-197vs7s"><summary class="svelte-197vs7s">How it chooses</summary> <p class="inf-gloss svelte-197vs7s">At every beat each choice, carrying on or one of the jumps from here, gets a score from these rules, each as strong as its slider. Noise is added, and one of the best is picked.</p> <!> <p class="inf-gloss svelte-197vs7s">The mood to head for (Essentia's measures of the piece, low to high):</p> <!></details>`, 1), R2 = J('<div class="infinite svelte-197vs7s"><!> <!></div>'), I2 = J("<span><b> </b> </span>"), O2 = J('<p class="tnote svelte-197vs7s"> </p>'), F2 = J('<a target="_blank" rel="noopener" class="svelte-197vs7s"> </a>'), N2 = J('<div class="credits svelte-197vs7s"><div class="musicians svelte-197vs7s"></div> <!> <div class="links svelte-197vs7s"></div> <details class="svelte-197vs7s"><summary> </summary> <p class="svelte-197vs7s"> </p> <p class="perm svelte-197vs7s"> </p></details></div>'), D2 = J('<span class="chip svelte-197vs7s">analyzing\u2026</span>'), B2 = J('<button type="button" class="chip svelte-197vs7s" title="Let this page read the file again">reconnect</button>'), $2 = J('<span class="chip svelte-197vs7s"> </span>'), U2 = J('<span class="chip on svelte-197vs7s" title="Analyzed: the Infinite Jukebox can play it">\u221E</span>'), W2 = J('<button type="button" class="chip svelte-197vs7s" title="Analyze it for the Infinite Jukebox">\u221E?</button>'), z2 = J('<!> <button type="button" class="x svelte-197vs7s" title="Take it off the list (the file stays where it is)">\xD7</button>', 1), j2 = J('<button type="button" class="x svelte-197vs7s" title="Take it off the list">\xD7</button>'), H2 = J('<li><button type="button" class="pick svelte-197vs7s" title="Play this video, and the playlist on from it"> </button></li>'), V2 = J(`<li class="sub svelte-197vs7s"><ol class="videos svelte-197vs7s" title="The playlist's videos, as YouTube lists them"></ol></li>`), q2 = J('<li><input type="checkbox" class="svelte-197vs7s"/> <button type="button" class="pick svelte-197vs7s"> </button> <!></li> <!>', 1), Y2 = J('<button type="button" title="Let this page read your files again: the browser asks once" class="svelte-197vs7s">Reconnect all</button>'), G2 = J('<button type="button" title="Moved them? Pick the folder they are in now" class="svelte-197vs7s">Find in a folder\u2026</button>'), X2 = J('<p class="note svelte-197vs7s"> </p>'), K2 = J('<div class="local-row svelte-197vs7s"><button type="button" title="Your own music and videos: they stay on your disk; this browser keeps a link to each, and its analysis" class="svelte-197vs7s">Open files\u2026</button> <!> <!> <span class="drop-hint svelte-197vs7s">or drop them here</span></div> <!>', 1), J2 = J(`<div class="now svelte-197vs7s"><!> <div class="what svelte-197vs7s"><div class="title svelte-197vs7s"> </div> <!> <!> <div class="state svelte-197vs7s"><span class="clock svelte-197vs7s"> </span> </div></div></div> <div class="controls svelte-197vs7s"><button type="button" title="Back: the start of this piece, or the one before. Paused, it waits there: cued to begin on the first note." class="svelte-197vs7s">\u23EE</button> <button type="button" class="big svelte-197vs7s"> </button> <button type="button" title="Next piece. Paused, it waits at its start: cued to begin on the first note." class="svelte-197vs7s">\u23ED</button> <button type="button"> </button> <button type="button"><span class="inf-sign svelte-197vs7s">\u221E</span> Infinite</button> <button type="button">\u{1F500}</button> <input type="range" min="0" max="1" step="0.01" aria-label="Volume" title="Volume" class="svelte-197vs7s"/> <!></div> <!> <!> <details class="inf-about svelte-197vs7s"><summary class="svelte-197vs7s">About the Infinite Jukebox</summary> <p class="inf-hint svelte-197vs7s">Press <b>\u221E Infinite</b> to play a piece on as long as you like: at each beat it may jump to another beat that sounds alike, so the music never has to end. The map shows the piece's beats round a circle and the jumps across it.</p> <p class="inf-hint svelte-197vs7s">It plays our own pieces and your own files: <button type="button" class="linkish svelte-197vs7s">open your files</button> or drop them here, and press \u221E beside one to analyze it, in this browser. YouTube and Bandcamp play straight through: a page can't hear them, so they can't be analyzed.</p> <p class="tribute svelte-197vs7s">The Infinite Jukebox is based on the work of <a href="https://musicmachinery.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Paul Lamere</a> at <a href="https://en.wikipedia.org/wiki/The_Echo_Nest" target="_blank" rel="noopener" class="svelte-197vs7s">The Echo Nest</a>: his <a href="https://musicmachinery.com/2012/11/12/the-infinite-jukebox/" target="_blank" rel="noopener" class="svelte-197vs7s">Infinite Jukebox</a>,
			made at the Boston Music Hack Day in November 2012
			(<a href="https://musicmachinery.substack.com/p/the-infinite-jukebox-10-years-later" target="_blank" rel="noopener" class="svelte-197vs7s">ten years later</a>),
			which played a song forever by jumping between beats that sound alike, using The Echo Nest's analysis of music by <a href="https://www.media.mit.edu/people/tristan/overview/" target="_blank" rel="noopener" class="svelte-197vs7s">Tristan Jehan</a>, <a href="https://variogram.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Brian Whitman</a> and their colleagues.
			Izzy Dahanela's <a href="https://github.com/UnderMybrella/EternalJukebox" target="_blank" rel="noopener" class="svelte-197vs7s">Eternal Jukebox</a> carried it on. This one makes its own analysis from the audio with <a href="https://essentia.upf.edu/" target="_blank" rel="noopener" class="svelte-197vs7s">Essentia</a>.</p></details> <!> <!> <details class="playlist svelte-197vs7s" open=""><summary class="svelte-197vs7s"> </summary> <ol class="list svelte-197vs7s"></ol></details> <!> <form class="add svelte-197vs7s"><input type="url" placeholder="Music URL" title="A YouTube video or playlist, a Bandcamp embed, or the address of an MP3 or another sound file" aria-label="Add music by its address: a YouTube video or playlist, a Bandcamp embed, an MP3" class="svelte-197vs7s"/> <button type="submit">Add</button></form>`, 1), Q2 = J('<div role="region" aria-label="The Jukebox: drop music or video files here"><div></div> <!></div>');
  function Z2(n, e) {
    St(e, true);
    let t = Ot(e, "jukebox", 3, null), r = Ot(e, "compact", 3, false), s = re(void 0), o = re(null), l = re(""), u = null;
    const d = typeof indexedDB < "u" ? Ii() : null;
    let f = re(Ht({})), m = Ht({}), g = re(false), y = re("");
    const _ = typeof window < "u" && "showDirectoryPicker" in window;
    async function T() {
      if (!d) return;
      const K = await d.list();
      P(f, Object.fromEntries(K.map((z) => [
        z.id,
        z
      ])), true);
      for (const z of K) m[z.id] !== "analyzing" && (m[z.id] = await d.state(z));
    }
    Sr(() => {
      u = t() ?? tp(() => ep(rp, np)), u.setHost(i(s) ?? null);
      const K = u.subscribe((ue) => P(o, ue, true));
      let z = () => {
      };
      return d && (z = d.onChange(() => void T()), d.list().then((ue) => {
        u == null ? void 0 : u.addLocal(ue), T();
      })), () => {
        K(), z(), u == null ? void 0 : u.setHost(null);
      };
    });
    async function v(K) {
      var _a;
      if (!d || !u) return;
      const z = await d.add(K), ue = K.length - z.length;
      if (P(y, ue ? `${ue} of them ${ue === 1 ? "is" : "are"} not music or video, and ${ue === 1 ? "was" : "were"} left out.` : "", true), !!z.length) {
        u.addLocal(z, true);
        for (const Re of z) ((_a = Re.analysis) == null ? void 0 : _a.infinite) || await E(Re);
      }
    }
    async function A() {
      try {
        await v(await i2());
      } catch (K) {
        K.name !== "AbortError" && P(y, K.message, true);
      }
    }
    async function L(K) {
      K.preventDefault(), P(g, false), K.dataTransfer && await v(await o2(K.dataTransfer));
    }
    async function E(K) {
      if (!d || !u) return;
      const z = await d.file(K.id);
      if (z) {
        m[K.id] = "analyzing";
        try {
          const ue = await a2(z);
          await d.saveAnalysis(K.id, ue), u.markAnalyzed(K.id), P(y, ue.infinite ? "" : `${K.title} is too short to jump in: it plays straight through.`, true);
        } catch (ue) {
          P(y, `${K.title} could not be analyzed: ${ue.message}`);
        }
        m[K.id] = await d.state(K) ?? "ready";
      }
    }
    const B = (K) => K === "needs-permission", C = (K) => K === "missing" || K === "closed";
    async function I() {
      if (!d) return;
      const K = await d.reconnect(Object.values(i(f)).filter((z) => B(m[z.id])));
      P(y, K ? `${K} file${K === 1 ? "" : "s"} reconnected.` : "None reconnected.", true);
    }
    async function $() {
      if (d) try {
        const K = await d.findInFolder(Object.values(i(f)).filter((z) => m[z.id] !== "ready" && m[z.id] !== "analyzing"));
        P(y, K ? `Found ${K} there.` : "None of them are in that folder.", true);
      } catch (K) {
        K.name !== "AbortError" && P(y, K.message, true);
      }
    }
    async function V(K, z) {
      u == null ? void 0 : u.remove(K), await (d == null ? void 0 : d.remove(z));
    }
    const Y = (K) => (K == null ? void 0 : K.kind) === "track" || (K == null ? void 0 : K.kind) === "local" && K.analyzed, _e3 = (K) => Number.isFinite(K) && K > 0 ? `${Math.floor(K / 60)}:${String(Math.floor(K % 60)).padStart(2, "0")}` : "0:00", xe = (K) => K.state === "playing" || K.state === "loading" || K.state === "waiting";
    function Ae(K) {
      return (K == null ? void 0 : K.kind) === "track" ? K : null;
    }
    function de() {
      !i(l).trim() || !u || (u.addUrl(i(l).trim(), true), P(l, ""));
    }
    let be = re(null);
    function ve(K) {
      u && P(be, structuredClone(u.infiniteSettings(K)), true);
    }
    function fe(K, z) {
      ve({
        target: {
          [K]: z ? 0.5 : null
        }
      });
    }
    const D = [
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
    ], j = [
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
    ], Q = {
      stopped: "Stopped",
      loading: "Loading\u2026",
      playing: "Playing",
      paused: "Paused",
      waiting: "Buffering\u2026",
      offline: "Offline",
      failed: "Nothing would play"
    };
    var Z = Q2();
    let Se;
    var ye = S(Z);
    let F;
    kn(ye, (K) => P(s, K), () => i(s));
    var ce = x(ye, 2);
    {
      var Te = (K) => {
        const z = ge(() => Ae(i(o).current)), ue = ge(() => {
          var _a, _b2;
          return ((_a = i(o).current) == null ? void 0 : _a.kind) === "youtube-list" && ((_b2 = i(o).current.videos) == null ? void 0 : _b2.length) ? i(o).current : null;
        }), Re = ge(() => {
          var _a, _b2, _c2, _d2;
          return i(o).current ? i(z) ? i(z).track.title : i(ue) ? ((_b2 = (_a = i(ue).videos) == null ? void 0 : _a[i(ue).at ?? 0]) == null ? void 0 : _b2.title) ?? ((_c2 = i(o).items[i(o).index]) == null ? void 0 : _c2.label) : (_d2 = i(o).items[i(o).index]) == null ? void 0 : _d2.label : "Nothing playing";
        });
        var Ue = J2(), ee = kt(Ue), W = S(ee);
        {
          var me = (N) => {
            var G = k2();
            pe(() => {
              ae(G, "src", i(z).album.cover), ae(G, "alt", `${i(z).album.title ?? ""} cover`);
            }), H(N, G);
          };
          Pe(W, (N) => {
            var _a;
            ((_a = i(z)) == null ? void 0 : _a.album.cover) && N(me);
          });
        }
        var te = x(W, 2), Ie = S(te), Be = S(Ie, true);
        w(Ie);
        var Ze = x(Ie, 2);
        {
          var ie = (N) => {
            var G = _2(), Me = S(G);
            w(G), pe(() => {
              var _a;
              ae(G, "title", i(ue).title), ne(Me, `${i(ue).title ?? ""} \xB7 video ${(i(ue).at ?? 0) + 1} of ${((_a = i(ue).videos) == null ? void 0 : _a.length) ?? ""}`);
            }), H(N, G);
          };
          Pe(Ze, (N) => {
            i(ue) && N(ie);
          });
        }
        var ke = x(Ze, 2);
        {
          var oe = (N) => {
            var G = S2(), Me = S(G), Ge = x(Me), Qe = S(Ge, true);
            w(Ge);
            var qe = x(Ge);
            w(G), pe(() => {
              ae(G, "title", `${i(z).track.artist ?? ""}, ${i(z).album.title ?? ""} (${i(z).album.year ?? ""}), track ${i(z).track.track ?? ""}`), ne(Me, `${i(z).track.artist ?? ""} \xB7 `), ne(Qe, i(z).album.title), ne(qe, ` (${i(z).album.year ?? ""}) \xB7 track ${i(z).track.track ?? ""}`);
            }), H(N, G);
          };
          Pe(ke, (N) => {
            i(z) && N(oe);
          });
        }
        var Ye = x(ke, 2), We = S(Ye), ze = S(We);
        w(We);
        var ct = x(We);
        w(Ye), w(te), w(ee);
        var lt = x(ee, 2), le = S(lt), Le = x(le, 2), Xe = S(Le, true);
        w(Le);
        var Je = x(Le, 2), it = x(Je, 2);
        let Rt;
        var De = S(it, true);
        w(it);
        var Fe = x(it, 2);
        let ft;
        var qt = x(Fe, 2);
        let Mt;
        var an = x(qt, 2);
        Wt(an);
        var $t = x(an, 2);
        Jm($t, () => e.controls ?? yo), w(lt);
        var Kt = x(lt, 2);
        {
          var pt = (N) => {
            var G = x2(), Me = S(G, true);
            w(G), pe(() => ne(Me, i(o).note)), H(N, G);
          };
          Pe(Kt, (N) => {
            i(o).note && N(pt);
          });
        }
        var Sn = x(Kt, 2);
        {
          var dn = (N) => {
            var G = T2();
            H(N, G);
          };
          Pe(Sn, (N) => {
            var _a;
            ((_a = i(o).current) == null ? void 0 : _a.kind) === "local" && !i(o).current.analyzed && m[i(o).current.id] === "analyzing" && N(dn);
          });
        }
        var vn = x(Sn, 2), ut = x(S(vn), 4), hn = x(S(ut));
        cn(), w(ut), cn(2), w(vn);
        var Mn = x(vn, 2);
        {
          var xn = (N) => {
            const G = ge(() => i(be) ?? (u == null ? void 0 : u.infiniteSettings()) ?? null);
            var Me = R2(), Ge = S(Me);
            {
              let et = ge(() => (u == null ? void 0 : u.infinite()) ?? null), rt = ge(() => r() ? 180 : 250);
              w2(Ge, {
                get source() {
                  return i(et);
                },
                get size() {
                  return i(rt);
                }
              });
            }
            var Qe = x(Ge, 2);
            {
              var qe = (et) => {
                var rt = L2(), Et = kt(rt), dt = S(Et), zt = x(S(dt));
                tt(zt, 21, () => j, ([vt, je]) => vt, (vt, je) => {
                  var It = ge(() => gl(i(je), 2));
                  let Ft = () => i(It)[0], Tn = () => i(It)[1];
                  var Yt = E2(), Bt = S(Yt, true);
                  w(Yt);
                  var nn = {};
                  pe(() => {
                    ne(Bt, Tn()), nn !== (nn = Ft()) && (Yt.value = (Yt.__value = Ft()) ?? "");
                  }), H(vt, Yt);
                }), w(zt);
                var b;
                fs(zt), w(dt);
                var yt = x(dt, 2), Ke = x(S(yt));
                tt(Ke, 20, () => [
                  1,
                  2,
                  3,
                  4,
                  5
                ], (vt) => vt, (vt, je) => {
                  var It = A2(), Ft = S(It, true);
                  w(It);
                  var Tn = {};
                  pe(() => {
                    ne(Ft, je), Tn !== (Tn = je) && (It.value = (It.__value = je) ?? "");
                  }), H(vt, It);
                }), w(Ke);
                var st;
                fs(Ke), w(yt);
                var bt = x(yt, 2), mt = x(S(bt));
                tt(mt, 20, () => [
                  4,
                  8,
                  16,
                  32,
                  64
                ], (vt) => vt, (vt, je) => {
                  var It = M2(), Ft = S(It, true);
                  w(It);
                  var Tn = {};
                  pe(() => {
                    ne(Ft, je), Tn !== (Tn = je) && (It.value = (It.__value = je) ?? "");
                  }), H(vt, It);
                }), w(mt);
                var Ct;
                fs(mt), w(bt), w(Et);
                var yn = x(Et, 2), pn = x(S(yn), 4);
                tt(pn, 17, () => D, (vt) => vt.key, (vt, je) => {
                  var It = P2(), Ft = S(It), Tn = S(Ft, true);
                  w(Ft);
                  var Yt = x(Ft, 2);
                  Wt(Yt), w(It), pe(() => {
                    ae(It, "title", i(je).about), ne(Tn, i(je).label), jn(Yt, i(G)[i(je).key]);
                  }), se("input", Yt, (Bt) => ve({
                    [i(je).key]: Bt.currentTarget.valueAsNumber
                  })), H(vt, It);
                });
                var Un = x(pn, 4);
                tt(Un, 16, () => [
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
                ], ([vt, je]) => vt, (vt, je) => {
                  var It = ge(() => gl(je, 2));
                  let Ft = () => i(It)[0], Tn = () => i(It)[1];
                  const Yt = ge(Ft);
                  var Bt = C2(), nn = S(Bt), er = S(nn);
                  Wt(er);
                  var O = x(er);
                  w(nn);
                  var X = x(nn, 2);
                  Wt(X), w(Bt), pe((we) => {
                    ae(Bt, "title", `Head for ${we ?? ""} this high; unchecked, any`), Hn(er, i(G).target[i(Yt)] !== null), ne(O, ` ${Tn() ?? ""}`), X.disabled = i(G).target[i(Yt)] === null, jn(X, i(G).target[i(Yt)] ?? 0.5);
                  }, [
                    () => Tn().toLowerCase()
                  ]), se("change", er, (we) => fe(i(Yt), we.currentTarget.checked)), se("input", X, (we) => ve({
                    target: {
                      [i(Yt)]: we.currentTarget.valueAsNumber
                    }
                  })), H(vt, Bt);
                }), w(yn), pe(() => {
                  b !== (b = i(G).length) && (zt.value = (zt.__value = i(G).length) ?? "", Gr(zt, i(G).length)), st !== (st = i(G).dither) && (Ke.value = (Ke.__value = i(G).dither) ?? "", Gr(Ke, i(G).dither)), Ct !== (Ct = i(G).minBeats) && (mt.value = (mt.__value = i(G).minBeats) ?? "", Gr(mt, i(G).minBeats));
                }), se("change", zt, (vt) => ve({
                  length: Number(vt.currentTarget.value)
                })), se("change", Ke, (vt) => ve({
                  dither: Number(vt.currentTarget.value)
                })), se("change", mt, (vt) => ve({
                  minBeats: Number(vt.currentTarget.value)
                })), H(et, rt);
              };
              Pe(Qe, (et) => {
                i(G) && et(qe);
              });
            }
            w(Me), H(N, Me);
          }, Bn = ge(() => i(o).infinite && Y(i(o).current));
          Pe(Mn, (N) => {
            i(Bn) && N(xn);
          });
        }
        var gn = x(Mn, 2);
        {
          var Pt = (N) => {
            var G = N2(), Me = S(G);
            tt(Me, 21, () => i(z).track.musicians, (Ke) => Ke.name + Ke.plays, (Ke, st) => {
              var bt = I2(), mt = S(bt), Ct = S(mt, true);
              w(mt);
              var yn = x(mt);
              w(bt), pe(() => {
                ne(Ct, i(st).name), ne(yn, ` ${i(st).plays ?? ""}`);
              }), H(Ke, bt);
            }), w(Me);
            var Ge = x(Me, 2);
            {
              var Qe = (Ke) => {
                var st = O2(), bt = S(st, true);
                w(st), pe(() => ne(bt, i(z).track.note)), H(Ke, st);
              };
              Pe(Ge, (Ke) => {
                i(z).track.note && Ke(Qe);
              });
            }
            var qe = x(Ge, 2);
            tt(qe, 21, () => i(z).track.links, (Ke) => Ke.url, (Ke, st) => {
              var bt = F2(), mt = S(bt, true);
              w(bt), pe(() => {
                ae(bt, "href", i(st).url), ne(mt, i(st).title);
              }), H(Ke, bt);
            }), w(qe);
            var et = x(qe, 2), rt = S(et), Et = S(rt);
            w(rt);
            var dt = x(rt, 2), zt = S(dt, true);
            w(dt);
            var b = x(dt, 2), yt = S(b, true);
            w(b), w(et), w(G), pe(() => {
              ne(Et, `About ${i(z).album.artist ?? ""} and ${i(z).album.title ?? ""}`), ne(zt, i(z).album.about), ne(yt, i(z).album.permission);
            }), H(N, G);
          };
          Pe(gn, (N) => {
            i(z) && !r() && N(Pt);
          });
        }
        var $e = x(gn, 2), Dt = S($e), fn = S(Dt);
        w(Dt);
        var Tt = x(Dt, 2);
        tt(Tt, 21, () => i(o).items, hi, (N, G, Me) => {
          var Ge = q2(), Qe = kt(Ge);
          let qe;
          var et = S(Qe);
          Wt(et);
          var rt = x(et, 2), Et = S(rt, true);
          w(rt);
          var dt = x(rt, 2);
          {
            var zt = (st) => {
              const bt = ge(() => i(G).item.id), mt = ge(() => m[i(bt)]);
              var Ct = z2(), yn = kt(Ct);
              {
                var pn = (Bt) => {
                  var nn = D2();
                  H(Bt, nn);
                }, Un = (Bt) => {
                  var nn = B2();
                  se("click", nn, () => i(f)[i(bt)] && void (d == null ? void 0 : d.reconnect([
                    i(f)[i(bt)]
                  ]))), H(Bt, nn);
                }, vt = ge(() => B(i(mt))), je = (Bt) => {
                  var nn = $2(), er = S(nn, true);
                  w(nn), pe(() => {
                    ae(nn, "title", i(mt) === "missing" ? "Moved or gone: Find in a folder looks for it" : "This browser keeps no link to it: open it again, and its analysis is still here"), ne(er, i(mt) === "missing" ? "missing" : "open it again");
                  }), H(Bt, nn);
                }, It = ge(() => C(i(mt))), Ft = (Bt) => {
                  var nn = U2();
                  H(Bt, nn);
                }, Tn = (Bt) => {
                  var nn = W2();
                  se("click", nn, () => i(f)[i(bt)] && void E(i(f)[i(bt)])), H(Bt, nn);
                };
                Pe(yn, (Bt) => {
                  i(mt) === "analyzing" ? Bt(pn) : i(vt) ? Bt(Un, 1) : i(It) ? Bt(je, 2) : i(G).item.analyzed ? Bt(Ft, 3) : Bt(Tn, -1);
                });
              }
              var Yt = x(yn, 2);
              se("click", Yt, () => void V(Me, i(bt))), H(st, Ct);
            }, b = (st) => {
              var bt = j2();
              se("click", bt, () => u == null ? void 0 : u.remove(Me)), H(st, bt);
            };
            Pe(dt, (st) => {
              i(G).item.kind === "local" ? st(zt) : i(G).item.kind !== "track" && st(b, 1);
            });
          }
          w(Qe);
          var yt = x(Qe, 2);
          {
            var Ke = (st) => {
              const bt = ge(() => i(G).item);
              var mt = V2(), Ct = S(mt);
              tt(Ct, 23, () => i(bt).videos ?? [], (yn, pn) => yn.id + ":" + pn, (yn, pn, Un) => {
                var vt = H2();
                let je;
                var It = S(vt), Ft = S(It);
                w(It), w(vt), pe(() => {
                  je = nt(vt, 1, "svelte-197vs7s", null, je, {
                    current: Me === i(o).index && i(Un) === i(bt).at
                  }), ne(Ft, `${i(Un) + 1}. ${i(pn).title ?? i(pn).id ?? ""}`);
                }), se("click", It, () => u == null ? void 0 : u.playInList(Me, i(Un))), H(yn, vt);
              }), w(Ct), w(mt), H(st, mt);
            };
            Pe(yt, (st) => {
              var _a;
              i(G).item.kind === "youtube-list" && ((_a = i(G).item.videos) == null ? void 0 : _a.length) && st(Ke);
            });
          }
          pe(() => {
            qe = nt(Qe, 1, "svelte-197vs7s", null, qe, {
              current: Me === i(o).index
            }), Hn(et, i(G).on), ae(et, "aria-label", `Play ${i(G).label ?? ""}`), ae(rt, "title", `Play ${i(G).label ?? ""} (paused: cue it at its start)`), ne(Et, i(G).label);
          }), se("change", et, (st) => u == null ? void 0 : u.setOn(Me, st.currentTarget.checked)), se("click", rt, () => void (u == null ? void 0 : u.choose(Me))), H(N, Ge);
        }), w(Tt), w($e);
        var $n = x($e, 2);
        {
          var sr = (N) => {
            const G = ge(() => Object.keys(i(f)));
            var Me = K2(), Ge = kt(Me), Qe = S(Ge), qe = x(Qe, 2);
            {
              var et = (Ke) => {
                var st = Y2();
                se("click", st, () => void I()), H(Ke, st);
              }, rt = ge(() => i(G).some((Ke) => B(m[Ke])));
              Pe(qe, (Ke) => {
                i(rt) && Ke(et);
              });
            }
            var Et = x(qe, 2);
            {
              var dt = (Ke) => {
                var st = G2();
                se("click", st, () => void $()), H(Ke, st);
              }, zt = ge(() => _ && i(G).some((Ke) => C(m[Ke]) || B(m[Ke])));
              Pe(Et, (Ke) => {
                i(zt) && Ke(dt);
              });
            }
            cn(2), w(Ge);
            var b = x(Ge, 2);
            {
              var yt = (Ke) => {
                var st = X2(), bt = S(st, true);
                w(st), pe(() => ne(bt, i(y))), H(Ke, st);
              };
              Pe(b, (Ke) => {
                i(y) && Ke(yt);
              });
            }
            se("click", Qe, () => void A()), H(N, Me);
          };
          Pe($n, (N) => {
            d && N(sr);
          });
        }
        var ir = x($n, 2), pr = S(ir);
        Wt(pr), cn(2), w(ir), pe((N, G, Me, Ge) => {
          ae(Ie, "title", i(Re)), ne(Be, i(Re)), ae(Ye, "title", `${Q[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? ", held by the game" : i(o).interrupted === "duck" ? ", quieted by the game" : ""}`), ne(ze, `${N ?? ""} / ${G ?? ""}`), ne(ct, ` \xB7 ${Q[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? " (held)" : i(o).interrupted === "duck" ? " (quiet)" : ""}`), ae(Le, "title", Me), ne(Xe, Ge), ae(it, "aria-pressed", i(o).automatic), ae(it, "title", i(o).automatic ? "Automatic: on to the next piece by itself. Press for manual." : "Manual: stops at the end of each piece. Press for automatic."), Rt = nt(it, 1, "svelte-197vs7s", null, Rt, {
            on: i(o).automatic
          }), ne(De, i(o).automatic ? "Auto" : "Manual"), ae(Fe, "aria-pressed", i(o).infinite), ae(Fe, "title", i(o).infinite ? "Infinite: our pieces play on as long as you like, jumping between beats that sound alike. Press to play them straight through." : "Press for the Infinite Jukebox: our pieces play on as long as you like, jumping between beats that sound alike"), ft = nt(Fe, 1, "svelte-197vs7s", null, ft, {
            on: i(o).infinite
          }), ae(qt, "aria-pressed", i(o).shuffle), ae(qt, "title", i(o).shuffle ? "At random. Press for in turn." : "In turn. Press for at random."), Mt = nt(qt, 1, "svelte-197vs7s", null, Mt, {
            on: i(o).shuffle
          }), jn(an, i(o).volume), ne(fn, `Playlist \xB7 ${i(o).items.length ?? ""} piece${i(o).items.length === 1 ? "" : "s"}`);
        }, [
          () => _e3(i(o).position),
          () => _e3(i(o).duration),
          () => xe(i(o)) ? "Pause" : "Play",
          () => xe(i(o)) ? "\u23F8" : "\u25B6"
        ]), se("click", le, () => void (u == null ? void 0 : u.prev())), se("click", Le, () => u == null ? void 0 : u.toggle()), se("click", Je, () => void (u == null ? void 0 : u.next())), se("click", it, () => {
          var _a;
          return u == null ? void 0 : u.setAutomatic(!((_a = i(o)) == null ? void 0 : _a.automatic));
        }), se("click", Fe, () => {
          var _a;
          u == null ? void 0 : u.setInfinite(!((_a = i(o)) == null ? void 0 : _a.infinite)), !i(be) && u && P(be, structuredClone(u.infiniteSettings()), true);
        }), se("click", qt, () => {
          var _a;
          return u == null ? void 0 : u.setShuffle(!((_a = i(o)) == null ? void 0 : _a.shuffle));
        }), se("input", an, (N) => u == null ? void 0 : u.setVolume(N.currentTarget.valueAsNumber)), se("click", hn, () => void A()), An("submit", ir, (N) => {
          N.preventDefault(), de();
        }), Qd(pr, () => i(l), (N) => P(l, N)), H(K, Ue);
      };
      Pe(ce, (K) => {
        i(o) && K(Te);
      });
    }
    w(Z), pe(() => {
      var _a;
      Se = nt(Z, 1, "jukebox svelte-197vs7s", null, Se, {
        compact: r(),
        dropping: i(g)
      }), F = nt(ye, 1, "player svelte-197vs7s", null, F, {
        shown: !!((_a = i(o)) == null ? void 0 : _a.current) && (i(o).current.kind === "youtube" || i(o).current.kind === "youtube-list" || i(o).current.kind === "bandcamp" || i(o).current.kind === "local")
      });
    }), An("dragover", Z, (K) => {
      var _a;
      ((_a = K.dataTransfer) == null ? void 0 : _a.types.includes("Files")) && (K.preventDefault(), P(g, true));
    }), An("dragleave", Z, () => P(g, false)), An("drop", Z, (K) => void L(K)), H(n, Z), xt();
  }
  _n([
    "click",
    "input",
    "change"
  ]);
  var eS = J('<div class="panel-body"><!></div>');
  function tS(n) {
    var e = eS(), t = S(e);
    Z2(t, {}), w(e), H(n, e);
  }
  var nS = J('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), rS = J('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), sS = J(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function iS(n, e) {
    St(e, false);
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
    yc();
    var s = sS(), o = x(S(s), 2), l = x(S(o), 10);
    cn(), w(o);
    var u = x(o, 2);
    tt(u, 1, () => r, (d) => d.title, (d, f) => {
      var m = rS(), g = S(m), y = S(g, true);
      w(g);
      var _ = x(g, 2), T = S(_, true);
      w(_);
      var v = x(_, 2);
      tt(v, 5, () => i(f).links, (A) => A.href, (A, L) => {
        var E = nS(), B = S(E), C = S(B, true);
        w(B);
        var I = x(B, 2), $ = S(I, true);
        w(I), w(E), pe((V) => {
          ae(B, "href", V), ne(C, i(L).label), ne($, i(L).about);
        }, [
          () => i(L).href.startsWith("/") ? nr(i(L).href) : i(L).href
        ]), H(A, E);
      }), w(v), w(m), pe(() => {
        ne(y, i(f).title), ne(T, i(f).for);
      }), H(d, m);
    }), cn(2), w(s), pe((d) => ae(l, "href", d), [
      () => nr("/manual/credits.html")
    ]), H(n, s), xt();
  }
  var oS = J('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), aS = J('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), lS = J('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), cS = J('<button type="button" class="svelte-176qx86"> </button>'), uS = J('<p class="said svelte-176qx86" role="status"> </p>'), dS = J(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function hS(n, e) {
    St(e, true);
    const t = (j) => {
      var Q = aS(), Z = S(Q), Se = x(S(Z), 2), ye = S(Se);
      w(Se);
      var F = x(Se, 2);
      tr(F, (We, ze) => cr == null ? void 0 : cr(We, ze), () => "A random flow");
      var ce = x(F, 2);
      Wt(ce);
      var Te = x(ce, 2), K = S(Te), z = S(K);
      w(K);
      var ue = x(K), Re = x(ue), Ue = S(Re);
      w(Re), w(Te), w(Z);
      var ee = x(Z, 2), W = x(S(ee), 2), me = S(W, true);
      w(W);
      var te = x(W, 2);
      tr(te, (We, ze) => cr == null ? void 0 : cr(We, ze), () => "A random offset");
      var Ie = x(te, 2);
      Wt(Ie), w(ee);
      var Be = x(ee, 2), Ze = x(S(Be), 2), ie = S(Ze, true);
      w(Ze);
      var ke = x(Ze, 4);
      Wt(ke), w(Be);
      var oe = x(Be, 2), Ye = x(S(oe), 2);
      tt(Ye, 17, () => Fi, (We) => We.id, (We, ze) => {
        var ct = oS(), lt = S(ct);
        Wt(lt);
        var le = x(lt, 2), Le = S(le, true), Xe = x(Le), Je = S(Xe, true);
        w(Xe), w(le), w(ct), pe(() => {
          Hn(lt, i(r).edges === i(ze).id), ne(Le, i(ze).label), ne(Je, i(ze).about);
        }), se("change", lt, () => l("egg.edges", {
          edges: i(ze).id
        })), H(We, ct);
      }), w(oe), w(Q), pe(() => {
        ne(ye, `${i(r).flow > 0 ? "+" : ""}${i(r).flow ?? ""}`), ae(ce, "min", -Ps), ae(ce, "max", Ps), jn(ce, i(r).flow), ne(z, `\u2212${Ps}`), ne(Ue, `+${Ps}`), ne(me, i(r).offset), ae(Ie, "max", vi - 1), jn(Ie, i(r).offset), ne(ie, i(r).steps), ae(ke, "max", Fh), jn(ke, i(r).steps);
      }), se("click", F, d), se("input", ce, (We) => l("egg.flow", {
        flow: Number(We.currentTarget.value)
      })), se("click", ue, () => l("egg.flow", {
        flow: 0
      })), se("click", te, f), se("input", Ie, (We) => l("egg.offset", {
        offset: Number(We.currentTarget.value)
      })), se("input", ke, (We) => l("egg.steps", {
        steps: Number(We.currentTarget.value)
      })), H(j, Q);
    };
    let r = re(Ht({
      ...Lt
    }));
    _t(() => tw((j) => P(r, j, true))), _t(() => nw(he.simulator));
    let s = re("");
    const o = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), l = async (j, Q = {}) => {
      const Z = await on.dispatch(j, {
        source: "panel",
        args: Q
      });
      P(s, Z.message ?? "", true);
    }, u = (j) => l("egg.zap", {
      rule: j
    }), d = () => l("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), f = () => l("egg.offset", {
      offset: Math.floor(Math.random() * vi)
    });
    var m = dS(), g = x(S(m), 2), y = x(S(g), 2);
    tt(y, 17, () => Oh, (j) => j.id, (j, Q) => {
      const Z = ge(() => i(r).melting && i(r).rule === i(Q).id);
      var Se = lS(), ye = S(Se), F = S(ye), ce = S(F, true);
      w(F);
      var Te = x(F, 2), K = S(Te, true);
      w(Te), w(ye);
      var z = x(ye, 2);
      {
        var ue = (Re) => {
          t(Re);
        };
        Pe(z, (Re) => {
          i(Z) && Re(ue);
        });
      }
      w(Se), pe(() => {
        nt(Se, 1, Er([
          "rule",
          {
            on: i(Z)
          }
        ]), "svelte-176qx86"), nt(F, 1, Er([
          "go",
          {
            stop: i(Z)
          }
        ]), "svelte-176qx86"), ae(F, "aria-label", i(Z) ? "Stop the zap and go back to simulating the city" : i(Q).label), ne(ce, i(Z) ? "Stop" : i(Q).label), ne(K, i(Q).about);
      }), se("click", F, () => i(Z) ? l("egg.stop") : u(i(Q).id)), H(j, Se);
    }), w(g);
    var _ = x(g, 2), T = x(S(_), 2), v = S(T);
    cn(2), w(T);
    var A = x(T, 2);
    tt(A, 20, () => uw, (j) => j, (j, Q) => {
      var Z = cS(), Se = S(Z);
      w(Z), tr(Z, (ye, F) => cr == null ? void 0 : cr(ye, F), () => "No strings attached"), pe((ye) => ne(Se, `+$${ye ?? ""}`), [
        () => Q.toLocaleString()
      ]), se("click", Z, () => l("egg.money", {
        amount: Q
      })), H(j, Z);
    }), w(A), w(_);
    var L = x(_, 2), E = x(S(L), 2), B = S(E);
    cn(2), w(E);
    var C = x(E, 2), I = S(C);
    cn(2), w(C);
    var $ = x(C, 2), V = S($), Y = x(S(V), 2), _e3 = S(Y, true);
    w(Y);
    var xe = x(Y, 4);
    Wt(xe), w(V);
    var Ae = x(V, 2), de = x(S(Ae), 2), be = S(de);
    w(de);
    var ve = x(de, 4);
    Wt(ve), w(Ae), w($), w(L);
    var fe = x(L, 2);
    {
      var D = (j) => {
        var Q = uS(), Z = S(Q, true);
        w(Q), pe(() => ne(Z, i(s))), H(j, Q);
      };
      Pe(fe, (j) => {
        i(s) && j(D);
      });
    }
    w(m), pe(() => {
      nt(I, 1, Er([
        "mega",
        {
          quaking: i(r).quaking
        }
      ]), "svelte-176qx86"), ae(I, "title", o), ne(_e3, i(r).quakeEnergy), jn(xe, i(r).quakeEnergy), ne(be, `${i(r).quakeSeconds ?? ""} s`), jn(ve, i(r).quakeSeconds);
    }), se("click", v, () => l("egg.fund")), se("click", B, () => l("egg.all-disasters")), se("click", I, () => l(i(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), se("input", xe, (j) => l("egg.quake-energy", {
      energy: Number(j.currentTarget.value)
    })), se("input", ve, (j) => l("egg.quake-duration", {
      seconds: Number(j.currentTarget.value)
    })), H(n, m), xt();
  }
  _n([
    "click",
    "input",
    "change"
  ]);
  var fS = J('<span class="summary-text"><!></span>');
  function pS(n, e) {
    St(e, true);
    let t = re(null);
    Sr(() => tp(() => ep(rp, np)).subscribe((m) => P(t, m, true)));
    const r = (m) => Number.isFinite(m) && m > 0 ? `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}` : "", s = ge(() => {
      var _a, _b2;
      return ((_a = i(t)) == null ? void 0 : _a.current) ? ((_b2 = i(t).items[i(t).index]) == null ? void 0 : _b2.label) ?? "" : "";
    }), o = ge(() => {
      var _a, _b2, _c2, _d2;
      return ((_a = i(t)) == null ? void 0 : _a.state) === "playing" ? "\u25B6" : ((_b2 = i(t)) == null ? void 0 : _b2.state) === "paused" ? "\u275A\u275A" : ((_c2 = i(t)) == null ? void 0 : _c2.state) === "loading" || ((_d2 = i(t)) == null ? void 0 : _d2.state) === "waiting" ? "\u2026" : "\u25A0";
    });
    var l = fS(), u = S(l);
    {
      var d = (m) => {
        var g = Co();
        pe((y) => ne(g, `${i(o) ?? ""} ${i(s) ?? ""} ${y ?? ""}`), [
          () => {
            var _a;
            return r(((_a = i(t)) == null ? void 0 : _a.position) ?? 0);
          }
        ]), H(m, g);
      }, f = (m) => {
        var g = Co("Nothing playing");
        H(m, g);
      };
      Pe(u, (m) => {
        i(s) ? m(d) : m(f, -1);
      });
    }
    w(l), pe(() => ae(l, "title", i(s))), H(n, l), xt();
  }
  var mS = J('<span class="summary-text"> </span>');
  function vS(n, e) {
    St(e, true);
    const t = ge(Kh);
    var r = mS(), s = S(r);
    w(r), pe((o, l) => ne(s, `${o ?? ""} \xB7 ${i(t).cashFlow >= 0 ? "+" : ""}${l ?? ""} a year \xB7 tax ${i(t).tax ?? ""}%`), [
      () => Ar(i(t).current),
      () => Ar(i(t).cashFlow)
    ]), H(n, r), xt();
  }
  var gS = J('<span class="summary-text"> </span>');
  function yS(n, e) {
    St(e, true);
    const t = ge(Kf);
    var r = gS(), s = S(r);
    w(r), pe(() => ne(s, `${i(t).yes ?? ""}% approve \xB7 score ${i(t).score ?? ""} \xB7 ${i(t).cityClass ?? ""}`)), H(n, r), xt();
  }
  var bS = rr('<rect width="8"></rect>'), wS = rr('<svg class="summary-graphic" width="30" height="14" role="img"><line x1="0" x2="30" stroke="currentColor" stroke-opacity="0.4" stroke-width="0.5"></line><!></svg>');
  function kS(n, e) {
    St(e, true);
    const t = ge(() => {
      var _a, _b2;
      he.demandR, he.demandC, he.demandI, he.cityTime;
      const d = ((_b2 = (_a = he.attachedSimulator) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = wS();
    ae(s, "viewBox", "0 0 30 14");
    var o = S(s);
    ae(o, "y1", r), ae(o, "y2", r);
    var l = x(o);
    tt(l, 19, () => i(t), (u) => u.key, (u, d, f) => {
      const m = ge(() => Math.min(1, Math.abs(i(d).value)) * r);
      var g = bS();
      pe((y) => {
        ae(g, "x", 1 + i(f) * 10), ae(g, "y", i(d).value >= 0 ? r - i(m) : r), ae(g, "height", y), ae(g, "fill", i(d).color);
      }, [
        () => Math.max(0.5, i(m))
      ]), H(u, g);
    }), w(s), pe((u) => ae(s, "aria-label", `Demand: ${u ?? ""}`), [
      () => i(t).map((u) => `${u.key} ${Math.round(u.value * 100)}`).join(", ")
    ]), H(n, s), xt();
  }
  var _S = J('<canvas class="summary-graphic" aria-hidden="true"></canvas>');
  function sp(n, e) {
    St(e, true);
    let t = Ot(e, "selector", 3, "canvas"), r = Ot(e, "width", 3, 44), s = Ot(e, "height", 3, 14), o = re(void 0);
    Sr(() => {
      const d = () => {
        var _a;
        const m = document.querySelector(`[data-stack-panel="${e.panel}"] .body ${t()}`), g = (_a = i(o)) == null ? void 0 : _a.getContext("2d");
        if (!m || !g || !m.width || !m.height) return;
        const y = Math.min(i(o).width / m.width, i(o).height / m.height), _ = m.width * y, T = m.height * y;
        g.clearRect(0, 0, i(o).width, i(o).height), g.imageSmoothingEnabled = true, g.drawImage(m, (i(o).width - _) / 2, (i(o).height - T) / 2, _, T);
      };
      d();
      const f = setInterval(d, 500);
      return () => clearInterval(f);
    });
    var l = _S();
    let u;
    kn(l, (d) => P(o, d), () => i(o)), pe(() => {
      ae(l, "width", r() * 2), ae(l, "height", s() * 2), u = Ut(l, "", u, {
        width: `${r() ?? ""}px`,
        height: `${s() ?? ""}px`
      });
    }), H(n, l), xt();
  }
  function SS(n) {
    sp(n, {
      panel: "map",
      selector: "canvas.city",
      width: 20,
      height: 17
    });
  }
  function xS(n) {
    sp(n, {
      panel: "notice",
      width: 30,
      height: 17
    });
  }
  const ns = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: I_,
      summary: SS
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: Dk
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: t_
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Wh,
      summary: kS
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: q0,
      summary: vS
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: c_,
      summary: yS
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: w_
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: W_,
      summary: xS
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: A_
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: Qk
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: jk
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: K_
    },
    jukebox: {
      id: "jukebox",
      title: "Infinite Jukebox",
      about: "Music to play: our pieces, each with its own credits, your own files, and any YouTube or Bandcamp link",
      body: tS,
      summary: pS
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: hS
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: iS
    }
  };
  var TS = J('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), ES = J('<button type="button" class="chip svelte-f6d2vr"> </button>'), AS = J('<div role="status"> </div>'), MS = J('<span class="summary svelte-f6d2vr"><!></span>'), PS = J(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><button type="button" class="fold svelte-f6d2vr"> </button> <h2 class="svelte-f6d2vr"> </h2> <!> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), CS = J('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), LS = J('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function RS(n, e) {
    St(e, true);
    let t = re(null);
    _t(() => {
      Zw() && _r(() => Ws("budget"));
    });
    let r = re(null);
    _t(() => {
      const W = qo.panel;
      qo.at, W && xi().then(() => {
        var _a;
        const me = (_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${W}"]`);
        me == null ? void 0 : me.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), me == null ? void 0 : me.animate([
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
        }), P(r, W, true), setTimeout(() => P(r, null), 1200);
      });
    });
    const s = "micropolis-strip-height";
    function o() {
      try {
        const W = Number(localStorage.getItem(s));
        return localStorage.getItem(s) !== null && Number.isFinite(W) && W >= 0 ? W : null;
      } catch {
        return null;
      }
    }
    let l = re(Ht(o())), u = re(null), d = re(false);
    function f(W) {
      P(l, W === null ? null : Math.max(0, Math.round(W)), true);
      try {
        i(l) === null ? localStorage.removeItem(s) : localStorage.setItem(s, String(i(l)));
      } catch {
      }
    }
    let m = re(null);
    function g(W) {
      if (W.button !== 0 || !i(u)) return;
      W.preventDefault();
      const me = W.currentTarget;
      me.setPointerCapture(W.pointerId), P(d, true);
      const te = W.clientY, Ie = i(u).getBoundingClientRect().height, Be = i(u).scrollHeight;
      P(m, i(l) === 0 ? "open" : "close", true);
      let Ze = false;
      const ie = (oe) => {
        if (!Ze && Math.abs(oe.clientY - te) < 4) return;
        Ze = true, P(m, null);
        const Ye = Ie + (oe.clientY - te);
        f(Ye >= Be ? null : Ye);
      }, ke = () => {
        i(m) === "close" ? f(0) : i(m) === "open" && f(null), P(m, null), P(d, false), me.removeEventListener("pointermove", ie), me.removeEventListener("pointerup", ke), me.removeEventListener("pointercancel", ke);
      };
      me.addEventListener("pointermove", ie), me.addEventListener("pointerup", ke), me.addEventListener("pointercancel", ke);
    }
    const y = ge(() => i(l) !== null && i(l) < 30);
    let _ = re(null);
    _t(() => (dd({
      get: () => {
        var _a;
        return ((_a = i(_)) == null ? void 0 : _a.scrollTop) ?? 0;
      },
      set: (W) => {
        var _a;
        return (_a = i(_)) == null ? void 0 : _a.scrollTo({
          top: W,
          behavior: "smooth"
        });
      }
    }), () => dd(null)));
    let T = re(null);
    function v(W) {
      var _a, _b2;
      const me = Zl(W, -1) < 0, te = Zl(W, 1) < 0, Ie = wt.entries.findIndex((ze) => ze.panel === W), Be = (ze, ct, lt, le) => ({
        label: ze,
        action: ct,
        about: lt ? `${le}
${lt}` : le,
        ...lt ? {
          disabled: true
        } : {}
      }), Ze = me && `Already at the top;
move a panel above it first`, ie = te && `Already at the bottom;
move a panel below it first`, ke = E(W), oe = (_a = wt.entries[Ie]) == null ? void 0 : _a.height, Ye = (ze) => oe !== void 0 && Math.abs(oe - ze) <= 2, We = vs({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Be("Big", "big", Ye(ke.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Be("Own size", "fit", oe === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Be("Small", "small", Ye(ke.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return vs({
        count: 8,
        first: 0,
        clockwise: true,
        label: ns[W].title,
        note: `${ns[W].about}
Move it, size it, or close it`
      }, [
        Be("Up", "up", Ze, "Up past the panel above"),
        Be("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: We
        },
        ((_b2 = wt.entries.find((ze) => ze.panel === W)) == null ? void 0 : _b2.folded) ? Be("Unfold", "fold", false, "Show the panel again") : Be("Fold", "fold", false, "Down to its header: hidden, but still working, so music plays on"),
        Be("Down", "down", ie, "Down past the panel below"),
        Be("Bottom", "bottom", ie, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: i(D)
        },
        Be("Top", "top", Ze, "To the top of the stack")
      ]);
    }
    const A = {};
    function L(W) {
      var _a;
      return ((_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${W}"] .body`)) ?? null;
    }
    function E(W) {
      const me = L(W), te = wt.entries.find((Be) => Be.panel === W);
      me && (te == null ? void 0 : te.height) === void 0 && (A[W] = me.getBoundingClientRect().height);
      const Ie = A[W] ?? (te == null ? void 0 : te.height) ?? 200;
      return {
        own: Ie,
        big: Math.round(Math.min(Yh, Ie * 1.75)),
        small: Math.round(Math.max(qh + 20, Ie * 0.5))
      };
    }
    function B(W) {
      xi().then(() => {
        var _a, _b2;
        return (_b2 = (_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${W}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    _t(() => {
      if (i(T)) return Go();
    });
    function C(W, me) {
      W.button !== 0 && W.button !== 2 || W.target.closest("button") || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), P(T, {
        id: me,
        pie: v(me),
        at: {
          x: W.clientX,
          y: W.clientY
        },
        pressed: true
      }, true));
    }
    function I(W, me) {
      if (W.key !== "Enter" && W.key !== " " || W.target !== W.currentTarget) return;
      W.preventDefault();
      const te = W.currentTarget.getBoundingClientRect();
      P(T, {
        id: me,
        pie: v(me),
        at: {
          x: te.left + te.width / 2,
          y: te.top + te.height / 2
        },
        pressed: false
      }, true);
    }
    function $(W, me) {
      var _a, _b2;
      const te = (_a = i(T)) == null ? void 0 : _a.id;
      if (P(T, null), !(!te || typeof (me == null ? void 0 : me.action) != "string")) switch (Wo(), me.action) {
        case "up":
          cd(te, -1);
          break;
        case "down":
          cd(te, 1);
          break;
        case "top":
          ud(te, "top");
          break;
        case "bottom":
          ud(te, "bottom");
          break;
        case "fit":
          as(te, null), B(te);
          break;
        case "big":
          as(te, E(te).big), B(te);
          break;
        case "small":
          as(te, E(te).small), B(te);
          break;
        default:
          me.action.startsWith("toggle:") && Qa(me.action.slice(7));
          break;
        case "fold":
          ld(te, !((_b2 = wt.entries.find((Ie) => Ie.panel === te)) == null ? void 0 : _b2.folded));
          break;
        case "close":
          Ci(te, false);
          break;
      }
    }
    function V() {
      P(T, null), zo();
    }
    function Y(W, me) {
      var _a;
      const te = W.currentTarget, Ie = (_a = te.parentElement) == null ? void 0 : _a.querySelector(".body");
      if (!Ie) return;
      W.preventDefault(), te.setPointerCapture(W.pointerId);
      const Be = W.clientY, Ze = Ie.getBoundingClientRect().height, ie = (oe) => as(me, Ze + (oe.clientY - Be)), ke = () => {
        te.removeEventListener("pointermove", ie), te.removeEventListener("pointerup", ke);
      };
      te.addEventListener("pointermove", ie), te.addEventListener("pointerup", ke);
    }
    const _e3 = 60, xe = 6;
    let Ae = re(null), de = re(false);
    function be(W, me = false) {
      P(de, true);
      const te = W.currentTarget;
      te.setPointerCapture(W.pointerId);
      const Ie = W.clientX, Be = W.clientY, Ze = wt.width, ie = Ze <= Ms && !me;
      P(Ae, ie ? "close" : null, true);
      let ke = false;
      const oe = (We) => {
        if (!ke && Math.abs(We.clientX - Ie) < 4) return;
        ke = true;
        const ze = Ze + (Ie - We.clientX);
        P(Ae, ie ? ze > Ms + xe ? null : "close" : ze < Ms - _e3 ? "close" : null, true), io(ze);
      }, Ye = () => {
        te.removeEventListener("pointermove", oe), te.removeEventListener("pointerup", Ye), te.removeEventListener("pointercancel", Ye), i(Ae) === "close" && (io(Ze), xo(false)), P(Ae, null), P(de, false), me && !ke && P(fe, {
          at: {
            x: Ie,
            y: Be
          },
          pressed: false
        }, true);
      };
      te.addEventListener("pointermove", oe), te.addEventListener("pointerup", Ye), te.addEventListener("pointercancel", Ye);
    }
    function ve(W) {
      const me = W.target;
      if (!(me !== W.currentTarget && !me.classList.contains("panels") && !me.closest(".panels-space"))) {
        if (W.preventDefault(), W.button === 2) {
          W.currentTarget.setPointerCapture(W.pointerId), P(fe, {
            at: {
              x: W.clientX,
              y: W.clientY
            },
            pressed: true
          }, true);
          return;
        }
        W.button === 0 && be(W, true);
      }
    }
    let fe = re(null);
    const D = ge(() => vs({
      count: wt.entries.length,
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
    }, wt.entries.map((W) => ({
      label: ns[W.panel].title,
      action: `toggle:${W.panel}`,
      checked: W.open,
      about: `${W.open ? "Close" : "Open"} ${ns[W.panel].title}
${ns[W.panel].about}`
    }))));
    function j(W, me) {
      P(fe, null), Wo();
      const te = typeof (me == null ? void 0 : me.action) == "string" ? me.action.replace(/^toggle:/, "") : "";
      te && Qa(te);
    }
    function Q() {
      P(fe, null), zo();
    }
    _t(() => {
      if (i(fe)) return Go();
    });
    function Z(W) {
      if (wt.shown) return;
      P(de, true);
      const me = W.currentTarget;
      me.setPointerCapture(W.pointerId);
      const te = W.clientX;
      io(Ms), xo(true), P(Ae, "open");
      const Ie = (Ze) => {
        io(Math.max(Ms, te - Ze.clientX));
      }, Be = () => {
        me.removeEventListener("pointermove", Ie), me.removeEventListener("pointerup", Be), me.removeEventListener("pointercancel", Be), P(Ae, null), P(de, false);
      };
      me.addEventListener("pointermove", Ie), me.addEventListener("pointerup", Be), me.addEventListener("pointercancel", Be);
    }
    var Se = LS(), ye = kt(Se);
    let F;
    var ce = x(ye, 2);
    {
      var Te = (W) => {
        var me = CS();
        let te, Ie;
        var Be = S(me);
        {
          var Ze = (De) => {
            var Fe = TS(), ft = x(S(Fe), 4, true);
            w(Fe), pe(() => ne(ft, i(Ae) === "open" ? "Open" : "Close")), H(De, Fe);
          };
          Pe(Be, (De) => {
            i(Ae) && De(Ze);
          });
        }
        var ie = x(Be, 2);
        let ke;
        var oe = x(ie, 2);
        let Ye, We;
        var ze = x(S(oe), 2);
        tr(ze, (De, Fe) => cr == null ? void 0 : cr(De, Fe), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var ct = x(ze, 2);
        tt(ct, 17, () => wt.entries, (De) => De.panel, (De, Fe) => {
          var ft = ES(), qt = S(ft, true);
          w(ft), pe(() => {
            ae(ft, "aria-pressed", i(Fe).open), ne(qt, ns[i(Fe).panel].title);
          }), se("click", ft, () => Qa(i(Fe).panel)), H(De, ft);
        }), w(oe), kn(oe, (De) => P(u, De), () => i(u));
        var lt = x(oe, 2);
        {
          var le = (De) => {
            var Fe = AS();
            let ft;
            var qt = S(Fe);
            w(Fe), pe(() => {
              ft = nt(Fe, 1, "strip-release svelte-f6d2vr", null, ft, {
                opening: i(m) === "open"
              }), ne(qt, `Release to ${i(m) === "open" ? "Open" : "Close"}`);
            }), H(De, Fe);
          };
          Pe(lt, (De) => {
            i(m) && De(le);
          });
        }
        var Le = x(lt, 2);
        let Xe;
        var Je = x(Le, 2);
        let it;
        var Rt = S(Je);
        tt(Rt, 19, () => wt.entries, (De) => De.panel, (De, Fe) => {
          var ft = Zn(), qt = kt(ft);
          {
            var Mt = (an) => {
              const $t = ge(() => ns[i(Fe).panel]);
              var Kt = PS();
              let pt;
              var Sn = S(Kt), dn = S(Sn), vn = S(dn, true);
              w(dn);
              var ut = x(dn, 2), hn = S(ut, true);
              w(ut);
              var Mn = x(ut, 2);
              {
                var xn = (Tt) => {
                  var $n = MS(), sr = S($n);
                  Tu(sr, () => i($t).summary, (ir, pr) => {
                    pr(ir, {});
                  }), w($n), H(Tt, $n);
                };
                Pe(Mn, (Tt) => {
                  i(Fe).folded && i($t).summary && Tt(xn);
                });
              }
              var Bn = x(Mn, 2);
              w(Sn);
              var gn = x(Sn, 2);
              let Pt, $e;
              var Dt = S(gn);
              Tu(Dt, () => i($t).body, (Tt, $n) => {
                $n(Tt, {});
              }), w(gn);
              var fn = x(gn, 2);
              w(Kt), pe(() => {
                pt = nt(Kt, 1, "panel svelte-f6d2vr", null, pt, {
                  flash: i(r) === i(Fe).panel
                }), ae(Kt, "data-shake", i(Fe).panel !== "egg" || void 0), ae(Kt, "data-stack-panel", i(Fe).panel), ae(Kt, "aria-label", i($t).title), ae(Sn, "aria-label", `${i($t).title ?? ""}: panel menu`), ae(dn, "title", i(Fe).folded ? "Unfold" : "Fold to the header: hidden, but still working, so music plays on"), ae(dn, "aria-label", `${i(Fe).folded ? "Unfold" : "Fold"} ${i($t).title ?? ""}`), ae(dn, "aria-expanded", !i(Fe).folded), ne(vn, i(Fe).folded ? "\u25B8" : "\u25BE"), ne(hn, i($t).title), ae(Bn, "aria-label", `Close ${i($t).title ?? ""}`), Pt = nt(gn, 1, "body svelte-f6d2vr", null, Pt, {
                  sized: i(Fe).height !== void 0,
                  folded: i(Fe).folded
                }), $e = Ut(gn, "", $e, {
                  height: i(Fe).height !== void 0 && !i(Fe).folded ? `${i(Fe).height}px` : null
                }), ae(fn, "aria-label", `Resize ${i($t).title ?? ""}`);
              }), se("pointerdown", Sn, (Tt) => C(Tt, i(Fe).panel)), se("keydown", Sn, (Tt) => I(Tt, i(Fe).panel)), se("contextmenu", Sn, (Tt) => Tt.preventDefault()), se("click", dn, () => ld(i(Fe).panel, !i(Fe).folded)), se("click", Bn, () => Ci(i(Fe).panel, false)), se("pointerdown", fn, (Tt) => Y(Tt, i(Fe).panel)), se("dblclick", fn, () => as(i(Fe).panel, null)), H(an, Kt);
            };
            Pe(qt, (an) => {
              i(Fe).open && an(Mt);
            });
          }
          H(De, ft);
        }), cn(2), w(Je), kn(Je, (De) => P(_, De), () => i(_)), w(me), kn(me, (De) => P(t, De), () => i(t)), pe(() => {
          te = nt(me, 1, "stack svelte-f6d2vr", null, te, {
            closing: i(Ae) === "close",
            opening: i(Ae) === "open"
          }), ae(me, "aria-label", `${wt.name ?? ""} panels`), Ie = Ut(me, "", Ie, {
            width: `${wt.width ?? ""}px`
          }), ke = nt(ie, 1, "resize svelte-f6d2vr", null, ke, {
            active: i(de)
          }), Ye = nt(oe, 1, "strip svelte-f6d2vr", null, Ye, {
            hidden: i(l) === 0,
            releasing: i(m) === "close"
          }), We = Ut(oe, "", We, {
            height: i(l) !== null ? `${i(l)}px` : null
          }), Xe = nt(Le, 1, "strip-edge svelte-f6d2vr", null, Xe, {
            active: i(d)
          }), it = nt(Je, 1, "panels svelte-f6d2vr", null, it, {
            "strip-low": i(y)
          });
        }), se("pointerdown", me, ve), se("pointerdown", ie, be), se("pointerdown", ze, (De) => {
          De.preventDefault(), De.currentTarget.setPointerCapture(De.pointerId), P(fe, {
            at: {
              x: De.clientX,
              y: De.clientY
            },
            pressed: true
          }, true);
        }), se("contextmenu", ze, (De) => De.preventDefault()), se("keydown", ze, (De) => {
          if (De.key !== "Enter" && De.key !== " ") return;
          De.preventDefault();
          const Fe = De.currentTarget.getBoundingClientRect();
          P(fe, {
            at: {
              x: Fe.left + Fe.width / 2,
              y: Fe.top + Fe.height / 2
            },
            pressed: false
          }, true);
        }), se("pointerdown", Le, g), An("wheel", Je, function(...De) {
          jw == null ? void 0 : jw.apply(this, De);
        }), H(W, me);
      };
      Pe(ce, (W) => {
        wt.shown && W(Te);
      });
    }
    var K = x(ce, 2), z = S(K, true);
    w(K);
    var ue = x(K, 2);
    {
      var Re = (W) => {
        {
          let me = ge(() => Xo && i(fe).pressed);
          Yo(W, {
            get pie() {
              return i(D);
            },
            get at() {
              return i(fe).at;
            },
            get pressed() {
              return i(fe).pressed;
            },
            get lock() {
              return i(me);
            },
            onchoose: j,
            oncancel: Q,
            onhighlight: (te, Ie) => Uo(Ie)
          });
        }
      };
      Pe(ue, (W) => {
        i(fe) && W(Re);
      });
    }
    var Ue = x(ue, 2);
    {
      var ee = (W) => {
        {
          let me = ge(() => Xo && i(T).pressed);
          Yo(W, {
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
              return i(me);
            },
            onchoose: $,
            oncancel: V,
            onhighlight: (te, Ie) => Uo(Ie)
          });
        }
      };
      Pe(Ue, (W) => {
        i(T) && W(ee);
      });
    }
    pe(() => {
      F = nt(ye, 1, "grip svelte-f6d2vr", null, F, {
        active: i(de),
        open: wt.shown
      }), ae(K, "aria-expanded", wt.shown), ae(K, "title", wt.shown ? "Hide the panels" : "Show the panels"), ae(K, "aria-label", wt.shown ? "Hide the panels" : "Show the panels"), ne(z, wt.shown ? "\xBB" : "\xAB");
    }), se("pointerdown", ye, Z), se("click", K, () => xo(!wt.shown)), H(n, Se), xt();
  }
  _n([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var IS = J('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), OS = J('<div class="tool-group-label svelte-1dqac8y"> </div>'), FS = J('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), NS = J("<!> <!>", 1), DS = J('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), BS = J('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function $S(n, e) {
    St(e, true);
    function t($) {
      Xt.setActiveTool($);
    }
    const r = 4, s = 6;
    let o = re(null), l = re(false), u = re(null), d = re(null), f = re(null), m = re(false), g = re(false);
    _t(() => {
      const $ = i(d);
      if (!$) return;
      const V = () => {
        const _e3 = $.offsetWidth - $.clientWidth;
        if (P(m, _e3 <= 0 && $.scrollHeight > $.clientHeight, true), _e3 <= 0) {
          P(f, null);
          return;
        }
        const xe = $.style.width;
        $.style.width = "max-content";
        const Ae = $.getBoundingClientRect().width;
        $.style.width = xe, P(f, Math.ceil(Ae + _e3), true);
      }, Y = new ResizeObserver(V);
      return Y.observe($), V(), () => Y.disconnect();
    });
    function y($) {
      var _a;
      P(l, true);
      const V = $.currentTarget;
      V.setPointerCapture($.pointerId);
      const Y = $.clientX, _e3 = En.width, xe = ((_a = i(u)) == null ? void 0 : _a.getBoundingClientRect().width) ?? Hr, Ae = xe <= Hr + 1;
      P(o, Ae ? "close" : null, true);
      const de = (ve) => {
        const fe = xe + (ve.clientX - Y);
        P(o, Ae ? fe > Hr + s ? null : "close" : fe < Hr - r ? "close" : null, true), As(fe);
      }, be = () => {
        V.removeEventListener("pointermove", de), V.removeEventListener("pointerup", be), V.removeEventListener("pointercancel", be), i(o) === "close" && (As(_e3), So()), P(o, null), P(l, false);
      };
      V.addEventListener("pointermove", de), V.addEventListener("pointerup", be), V.addEventListener("pointercancel", be);
    }
    function _($) {
      const V = $.target;
      $.button !== 0 || V !== $.currentTarget && !V.classList.contains("tools") || ($.preventDefault(), y($));
    }
    function T($) {
      if (En.shown) return;
      P(l, true);
      const V = $.currentTarget;
      V.setPointerCapture($.pointerId);
      const Y = $.clientX;
      As(Hr), So(), P(o, "open");
      const _e3 = (Ae) => {
        As(Math.max(Hr, Ae.clientX - Y));
      }, xe = () => {
        V.removeEventListener("pointermove", _e3), V.removeEventListener("pointerup", xe), V.removeEventListener("pointercancel", xe), P(o, null), P(l, false);
      };
      V.addEventListener("pointermove", _e3), V.addEventListener("pointerup", xe), V.addEventListener("pointercancel", xe);
    }
    var v = BS(), A = kt(v);
    let L;
    var E = x(A, 2), B = S(E, true);
    w(E);
    var C = x(E, 2);
    {
      var I = ($) => {
        var V = DS();
        let Y, _e3;
        var xe = S(V);
        {
          var Ae = (ce) => {
            var Te = IS(), K = x(S(Te), 4, true);
            w(Te), pe(() => ne(K, i(o) === "open" ? "Open" : "Close")), H(ce, Te);
          };
          Pe(xe, (ce) => {
            i(o) && ce(Ae);
          });
        }
        var de = x(xe, 2);
        let be;
        var ve = x(de, 2);
        let fe;
        var D = S(ve);
        tr(D, (ce, Te) => cr == null ? void 0 : cr(ce, Te), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), cn(), w(ve);
        var j = x(ve, 2);
        let Q;
        tt(j, 21, () => Lc, (ce) => ce.id, (ce, Te) => {
          var K = NS(), z = kt(K);
          {
            var ue = (Ue) => {
              var ee = OS(), W = S(ee, true);
              w(ee), pe(() => ne(W, i(Te).label)), H(Ue, ee);
            };
            Pe(z, (Ue) => {
              i(Te).label && Ue(ue);
            });
          }
          var Re = x(z, 2);
          tt(Re, 17, () => i(Te).tools, (Ue) => Ue.id, (Ue, ee) => {
            var W = FS();
            let me;
            var te = S(W), Ie = S(te, true);
            w(te);
            var Be = x(te, 2), Ze = S(Be, true);
            w(Be);
            var ie = x(Be, 2), ke = S(ie, true);
            w(ie), w(W), pe((oe, Ye) => {
              me = nt(W, 1, "tool-item svelte-1dqac8y", null, me, {
                active: Xt.activeToolId === i(ee).id
              }), W.disabled = i(ee).disabled, ae(W, "title", oe), ne(Ie, i(ee).shortcut ? `${i(ee).shortcut}:` : ""), ne(Ze, i(ee).label), ne(ke, Ye);
            }, [
              () => i(ee).disabled ? `${i(ee).label}: not yet` : `${i(ee).shortcut}: ${vh(i(ee))}`,
              () => Ic(i(ee))
            ]), se("click", W, () => t(i(ee).id)), H(Ue, W);
          }), H(ce, K);
        }), w(j), kn(j, (ce) => P(d, ce), () => i(d));
        var Z = x(j, 2), Se = x(Z, 2), ye = S(Se), F = x(ye, 2);
        w(Se), w(V), kn(V, (ce) => P(u, ce), () => i(u)), pe((ce, Te) => {
          Y = nt(V, 1, "toolbar svelte-1dqac8y", null, Y, {
            closing: i(o) === "close",
            opening: i(o) === "open",
            sized: En.width !== null
          }), _e3 = Ut(V, "", _e3, {
            width: En.width !== null ? `${En.width}px` : null,
            "min-width": En.width === null && i(f) ? `${i(f)}px` : null
          }), be = nt(de, 1, "resize svelte-1dqac8y", null, be, {
            active: i(l)
          }), fe = nt(ve, 1, "title svelte-1dqac8y", null, fe, {
            under: i(g)
          }), Q = nt(j, 1, "tools svelte-1dqac8y", null, Q, {
            "overlay-bar": i(m)
          }), ae(ye, "href", ce), ae(F, "href", Te);
        }, [
          () => nr("/about.html"),
          () => nr("/license.html")
        ]), se("pointerdown", V, _), se("pointerdown", de, y), se("dblclick", de, () => As(null)), se("pointerdown", D, (ce) => {
          ce.preventDefault(), ce.currentTarget.setPointerCapture(ce.pointerId), ad(ce.clientX, ce.clientY);
        }), se("contextmenu", D, (ce) => ce.preventDefault()), se("keydown", D, (ce) => {
          if (ce.key !== "Enter" && ce.key !== " ") return;
          ce.preventDefault();
          const Te = ce.currentTarget.getBoundingClientRect();
          ad(Te.left + Te.width / 2, Te.top + Te.height / 2);
        }), An("scroll", j, (ce) => P(g, ce.currentTarget.scrollTop > 0)), se("click", Z, function(...ce) {
          Yg == null ? void 0 : Yg.apply(this, ce);
        }), H($, V);
      };
      Pe(C, ($) => {
        En.shown && $(I);
      });
    }
    pe(() => {
      L = nt(A, 1, "grip svelte-1dqac8y", null, L, {
        active: i(l),
        open: En.shown
      }), ae(E, "aria-expanded", En.shown), ae(E, "title", En.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ae(E, "aria-label", En.shown ? "Hide the tools" : "Show the tools"), ne(B, En.shown ? "\xAB" : "\xBB");
    }), se("pointerdown", A, T), se("click", E, function(...$) {
      So == null ? void 0 : So.apply(this, $);
    }), H(n, v), xt();
  }
  _n([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var US = J('<span class="coords svelte-zc36ri"> </span>'), WS = J('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function zS(n, e) {
    St(e, true);
    function t() {
      const _ = he.messageIndex;
      _ < 0 || (Xf({
        index: _,
        important: he.messageImportant
      }) && lr.show(_) ? Ws("notice") : Ws("messages"));
    }
    const r = "Welcome to Micropolis.", s = ge(() => he.messageIndex >= 0 ? Us(he.messageIndex) : r), o = ge(() => he.messageIndex >= 0 && he.messageX >= 0);
    var l = WS();
    let u;
    var d = S(l), f = S(d), m = S(f, true);
    w(f);
    var g = x(f, 2);
    {
      var y = (_) => {
        var T = US(), v = S(T);
        w(T), pe(() => ne(v, `(${he.messageX ?? ""}, ${he.messageY ?? ""})`)), H(_, T);
      };
      Pe(g, (_) => {
        i(o) && _(y);
      });
    }
    w(d), w(l), pe(() => {
      u = nt(l, 1, "message-bar svelte-zc36ri", null, u, {
        important: he.messageImportant
      }), d.disabled = he.messageIndex < 0, ne(m, i(s));
    }), se("click", d, t), H(n, l), xt();
  }
  _n([
    "click"
  ]);
  const $d = [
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
  ], jS = [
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
  ], Ud = (n) => $d[n - 1] ?? $d[0], oi = (n) => jS[n - 1] ?? String(n);
  var HS = J('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function VS(n, e) {
    St(e, true);
    const t = ge(() => he.zoneStatus);
    function r() {
      he.clearZoneStatus();
    }
    var s = Zn(), o = kt(s);
    {
      var l = (u) => {
        var d = HS(), f = S(d), m = S(f), g = S(m, true);
        w(m);
        var y = x(m, 2), _ = S(y);
        w(y);
        var T = x(y, 2);
        w(f);
        var v = x(f, 2), A = S(v), L = x(S(A), 2), E = S(L, true);
        w(L), w(A);
        var B = x(A, 2), C = x(S(B), 2), I = S(C, true);
        w(C), w(B);
        var $ = x(B, 2), V = x(S($), 2), Y = S(V, true);
        w(V), w($);
        var _e3 = x($, 2), xe = x(S(_e3), 2), Ae = S(xe, true);
        w(xe), w(_e3);
        var de = x(_e3, 2), be = x(S(de), 2), ve = S(be, true);
        w(be), w(de), w(v), w(d), pe((fe, D, j, Q, Z, Se, ye) => {
          ae(d, "aria-label", `Zone query: ${fe ?? ""}`), ne(g, D), ne(_, `Tile ${i(t).x ?? ""}, ${i(t).y ?? ""}`), ne(E, j), ne(I, Q), ne(Y, Z), ne(Ae, Se), ne(ve, ye);
        }, [
          () => Ud(i(t).tileCategory),
          () => Ud(i(t).tileCategory),
          () => oi(i(t).populationDensity),
          () => oi(i(t).landValue),
          () => oi(i(t).crimeRate),
          () => oi(i(t).pollution),
          () => oi(i(t).growthRate)
        ]), se("click", T, r), H(u, d);
      };
      Pe(o, (u) => {
        i(t).visible && Xt.activeToolId === "query" && u(l);
      });
    }
    H(n, s), xt();
  }
  _n([
    "click"
  ]);
  class qS {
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
      const [d, f] = this.worldToLayer(e, t), m = Math.max(1, u / this.scale), g = m * m, y = Math.max(0, Math.floor(d - m)), _ = Math.min(this.width - 1, Math.ceil(d + m)), T = Math.max(0, Math.floor(f - m)), v = Math.min(this.height - 1, Math.ceil(f + m));
      for (let A = T; A <= v; A++) for (let L = y; L <= _; L++) {
        const E = L - d, B = A - f;
        if (E * E + B * B > g) continue;
        const C = 1 - Math.sqrt(E * E + B * B) / m, I = (A * this.width + L) * 4, $ = l * C;
        this.data[I] = Math.min(255, this.data[I] + r * $), this.data[I + 1] = Math.min(255, this.data[I + 1] + s * $), this.data[I + 2] = Math.min(255, this.data[I + 2] + o * $), this.data[I + 3] = Math.min(255, this.data[I + 3] + $ * 255);
      }
    }
    depositHex(e, t, r, s, o) {
      const l = YS(r);
      this.deposit(e, t, l[0], l[1], l[2], s, o);
    }
    fillFromTileGrid(e, t, r, s, o = 16, l = 16) {
      const u = GS(e, t * r);
      for (let d = 0; d < this.height; d++) for (let f = 0; f < this.width; f++) {
        const m = (f + 0.5) * this.scale / o, g = (d + 0.5) * this.scale / l, y = Math.min(t - 1, Math.max(0, Math.floor(m))), _ = Math.min(r - 1, Math.max(0, Math.floor(g))), T = e[_ * t + y] ?? 0, v = u > 0 ? T / u : 0, [A, L, E, B] = s(v), C = (d * this.width + f) * 4;
        this.data[C] = A, this.data[C + 1] = L, this.data[C + 2] = E, this.data[C + 3] = B;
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
        for (let m = 0; m < 4; m++) {
          const g = f + m, y = (t[g - 4] + t[g + 4] + t[g - s * 4] + t[g + s * 4] + t[g]) / 5;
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
  function YS(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function GS(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const s = n[r] ?? 0;
      s > t && (t = s);
    }
    return t;
  }
  const Hs = /* @__PURE__ */ new Map();
  function XS(n, e, t, r) {
    let s = Hs.get(n);
    return s || (s = {
      layer: new qS(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Hs.set(n, s)), s.layer;
  }
  function KS(n) {
    var _a;
    return (_a = Hs.get(n)) == null ? void 0 : _a.layer;
  }
  function JS(n, e, t, r = "source-over") {
    const s = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), l = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), u = Math.max(0, Math.min(o[0], l[0])), d = Math.max(0, Math.min(o[1], l[1])), f = Math.min(e.worldWidth, Math.max(o[0], l[0])), m = Math.min(e.worldHeight, Math.max(o[1], l[1])), g = Math.floor(u / e.scale), y = Math.floor(d / e.scale), _ = Math.max(1, Math.ceil((f - u) / e.scale)), T = Math.max(1, Math.ceil((m - d) / e.scale)), [v, A] = t.worldPixelToScreen([
      u,
      d
    ]), [L, E] = t.worldPixelToScreen([
      f,
      m
    ]), B = L - v, C = E - A;
    n.save(), n.globalCompositeOperation = r, n.drawImage(s, g, y, _, T, v, A, B, C), n.restore();
  }
  function QS() {
    for (const n of Hs.values()) n.animate && n.layer.step();
  }
  function ZS() {
    return [
      ...Hs.keys()
    ];
  }
  function ex(n) {
    var _a;
    return ((_a = Hs.get(n)) == null ? void 0 : _a.blend) ?? "source-over";
  }
  var tx = J('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function nx(n, e) {
    St(e, true);
    let t = re(null);
    function r() {
      if (!i(t)) return;
      const l = i(t).getContext("2d");
      if (l) {
        l.clearRect(0, 0, i(t).width, i(t).height);
        for (const u of ZS()) {
          const d = KS(u);
          d && JS(l, d, e.viewport, ex(u));
        }
      }
    }
    _t(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), _t(() => {
      i(t) && (i(t).width = e.viewport.screenWidth, i(t).height = e.viewport.screenHeight, r());
    });
    var s = {
      refresh: r
    }, o = tx();
    return kn(o, (l) => P(t, l), () => i(t)), H(n, o), xt(s);
  }
  function rx(n, e) {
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
      const u = bb(e, l.type);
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
  const Wd = {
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
  }, sx = 6, ix = 2;
  function ip(n, e, t, r) {
    const s = [];
    let o = e;
    const l = n.toUpperCase();
    for (const u of l) {
      const d = Wd[u] ?? Wd[" "];
      for (const f of d) {
        for (const [m, g] of f) s.push({
          x: o + m * r,
          y: t + g * r
        });
        if (s.length > 0) {
          const m = s[s.length - 1];
          s.push({
            x: m.x,
            y: m.y
          });
        }
      }
      o += (sx + ix) * r;
    }
    return s;
  }
  function op(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const s = n[r], o = n[r + 1], l = o.x - s.x, u = o.y - s.y, d = Math.hypot(l, u);
      if (d < 0.5) continue;
      const f = Math.atan2(u, l), m = Math.max(1, Math.ceil(d / e));
      for (let g = 0; g < m; g++) {
        const y = g / m;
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
  const ox = [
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
  ], ax = "skywriting-smoke", go = 14, lx = 0.55, cx = 8, ux = 2;
  let Or = re(false), Fr = re(960), Nr = re(320), Is = re(0), ru = re("#ff6688"), Yr = re(false), Jn = re(null);
  const zd = /* @__PURE__ */ new Set();
  function ap() {
    const n = he.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function dx() {
    const { w: n, h: e } = ap();
    return XS(ax, n, e, {
      animate: true
    });
  }
  function jd(n, e, t) {
    dx().depositHex(n, e, t, lx, cx);
  }
  function lp() {
    return P(Or, !i(Or)), i(Or) && P(Jn, null), i(Or);
  }
  function Hd() {
    return i(Or);
  }
  function hx(n) {
    if (!i(Or) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (P(Fr, i(Fr) - go), P(Is, Math.PI, true), P(Yr, true), n.preventDefault(), true) : e === "ArrowRight" ? (P(Fr, i(Fr) + go), P(Is, 0), P(Yr, true), n.preventDefault(), true) : e === "ArrowUp" ? (P(Nr, i(Nr) - go), P(Is, -Math.PI / 2), P(Yr, true), n.preventDefault(), true) : e === "ArrowDown" ? (P(Nr, i(Nr) + go), P(Is, Math.PI / 2), P(Yr, true), n.preventDefault(), true) : e === " " ? (P(Yr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (px(e), n.preventDefault(), true) : false;
  }
  function fx(n) {
    return i(Or) ? n.key === " " ? (P(Yr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (P(Yr, false), true) : false : false;
  }
  function px(n) {
    const t = ip(n, i(Fr), i(Nr), 12), r = op(t, 4);
    r.length !== 0 && P(Jn, {
      text: n,
      color: i(ru),
      path: r,
      index: 0
    }, true);
  }
  function cp(n, e = {}) {
    const { w: t, h: r } = ap(), s = e.pixelScale ?? 12, o = ip(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, s), l = op(o, 4);
    l.length !== 0 && (P(Fr, l[0].x, true), P(Nr, l[0].y, true), P(Jn, {
      text: n,
      color: e.color ?? i(ru),
      path: l,
      index: 0
    }, true), up());
  }
  function mx() {
    if (QS(), i(Or) && i(Yr) && jd(i(Fr), i(Nr), i(ru)), i(Jn)) {
      for (let n = 0; n < ux && i(Jn).index < i(Jn).path.length; n++) {
        const e = i(Jn).path[i(Jn).index];
        i(Jn).index += 1, P(Fr, e.x, true), P(Nr, e.y, true), P(Is, e.heading, true), jd(e.x, e.y, i(Jn).color);
      }
      i(Jn).index >= i(Jn).path.length && P(Jn, null);
    }
    up();
  }
  function up() {
    const n = [];
    (i(Or) || i(Jn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: i(Fr),
      worldY: i(Nr),
      heading: i(Is),
      zIndex: 100
    }), lg(n);
  }
  function vx() {
    const n = he.cityPop;
    for (const e of ox) n >= e.pop && !zd.has(e.pop) && (zd.add(e.pop), cp(e.message, {
      color: e.color
    }));
  }
  var gx = J("<!> <!>", 1), yx = J('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function bx(n, e) {
    St(e, true);
    let t = Ot(e, "simulator", 3, null), r = Ot(e, "draw", 3, true), s = re(null);
    const o = ge(Ei), l = ge(() => e.getViewport() ?? null);
    function u() {
      var _a, _b2;
      const _ = ((_a = t()) == null ? void 0 : _a.micropolis) ?? null;
      _ && ag(rx(_, "classic")), vx(), mx(), (_b2 = i(s)) == null ? void 0 : _b2.refresh();
    }
    function d(_) {
      if (_.key === "`" || _.key === "F9") {
        const T = lp();
        console.info(`Skywriting pilot: ${T ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), _.preventDefault();
        return;
      }
      Hd() && hx(_);
    }
    function f(_) {
      Hd() && fx(_);
    }
    _t(() => {
      he.cityPop, he.mapRevision, u();
    }), _t(() => {
      if (typeof requestAnimationFrame > "u") return;
      let _ = 0;
      const T = () => {
        u(), _ = requestAnimationFrame(T);
      };
      return _ = requestAnimationFrame(T), () => cancelAnimationFrame(_);
    });
    var m = yx();
    An("keydown", Jr, d), An("keyup", Jr, f);
    var g = S(m);
    {
      var y = (_) => {
        var T = gx(), v = kt(T);
        kn(nx(v, {
          get viewport() {
            return i(l);
          }
        }), (E) => P(s, E, true), () => i(s));
        var A = x(v, 2);
        {
          var L = (E) => {
            var B = Zn(), C = kt(B);
            tt(C, 17, () => i(o), (I) => I.id, (I, $) => {
              Jf(I, {
                get instance() {
                  return i($);
                },
                get viewport() {
                  return i(l);
                }
              });
            }), H(E, B);
          };
          Pe(A, (E) => {
            r() && E(L);
          });
        }
        H(_, T);
      };
      Pe(g, (_) => {
        i(l) && _(y);
      });
    }
    w(m), H(n, m), xt();
  }
  var wx = J("<div></div>"), kx = J('<div class="cursor-label svelte-fhhs4o"> </div>'), _x = J('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), Sx = J("<!> <!> <!>", 1), xx = J('<div class="cursor-layer-root" aria-hidden="true"></div>'), Tx = J('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), Ex = J("<!> <!>", 1);
  function Ax(n, e) {
    St(e, true);
    let t = Ot(e, "backend", 3, "dom"), r = Ot(e, "presences", 19, () => []), s = Ot(e, "dev", 3, false), o = Ot(e, "domFrameRects", 19, () => ({}));
    const l = ge(() => t() === "webgpu" || t() === "both"), u = ge(() => t() === "dom" || t() === "svg" || t() === "both");
    _t(() => {
      i(l) && e.sink && e.sink.setPresences(r());
    });
    const d = Ht(Rv()), f = ge(() => r().filter((I) => {
      var _a;
      return I.visible ? (((_a = I.representations.dom) == null ? void 0 : _a.length) ?? 0) > 0 ? true : i(u) && I.anchorSpace === "world-tile" : false;
    }));
    function m(I) {
      var _a;
      const $ = I.playerId, V = [];
      return I.anchorSpace === "world-tile" && V.push(`editing-tool-cursor/${$}/inner/bounds`, `editing-tool-cursor/${$}/outer/bounds`), (I.anchorSpace === "screen" || ((_a = I.avatar) == null ? void 0 : _a.attachTo) === "pointer") && V.push(`pointer-cursors/${$}/hotspot/point`), I.avatar && V.push(`player-avatars/${$}/icon/bounds`), V;
    }
    function g() {
      return [
        ...new Set(r().flatMap((I) => m(I)))
      ];
    }
    function y(I) {
      return I.representations.dom ?? [];
    }
    function _() {
      const I = {};
      for (const $ of r()) $.visible && ($.anchorSpace === "world-tile" && $.tile && (I[`editing-tool-cursor/${$.playerId}`] = {
        toolId: $.toolId,
        tileX: $.tile.x,
        tileY: $.tile.y,
        tw: $.tile.w ?? 1,
        th: $.tile.h ?? 1,
        styleId: $.styleId,
        rimPolicy: $.rimPolicy ?? ($.local ? "fat" : "thin")
      }), $.anchorSpace === "world-pixel" && $.worldPx && (I[`world-strokes/${$.playerId}`] = {
        toolId: $.toolId,
        x: $.worldPx.x,
        y: $.worldPx.y,
        stroke: $.stroke
      }), $.screen && (I[`pointer-cursors/${$.playerId}`] = {
        x: $.screen.x,
        y: $.screen.y,
        visible: $.visible
      }), $.avatar && (I[`player-avatars/${$.playerId}`] = {
        spriteId: $.avatar.spriteId,
        attachTo: $.avatar.attachTo
      }));
      return I;
    }
    function T() {
      if (!i(l) || !e.stage) return;
      const I = _();
      Object.keys(I).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: I
      }), e.stage.render();
      const $ = g();
      if ($.length > 0) {
        const V = e.stage.measurePatch($, d.frame);
        Lv(d, V);
      }
    }
    function v(I) {
      return d.values[I];
    }
    _t(() => {
      r(), e.localPointer, T();
    });
    var A = Ex(), L = kt(A);
    {
      var E = (I) => {
        var $ = xx();
        tt($, 21, () => i(f), (V) => V.playerId, (V, Y) => {
          var _e3 = Sx(), xe = kt(_e3);
          {
            var Ae = (Z) => {
              const Se = ge(() => o()[i(Y).playerId]), ye = ge(() => v(`editing-tool-cursor/${i(Y).playerId}/outer/bounds`));
              var F = Zn(), ce = kt(F);
              {
                var Te = (K) => {
                  const z = ge(() => i(Se) ?? i(ye).bounds);
                  var ue = wx();
                  let Re;
                  pe(() => {
                    Re = nt(ue, 1, "cursor-tool-frame svelte-fhhs4o", null, Re, {
                      local: i(Y).local
                    }), Ut(ue, `left:${i(z).x ?? ""}px; top:${i(z).y ?? ""}px; width:${i(z).w ?? ""}px; height:${i(z).h ?? ""}px;`);
                  }), H(K, ue);
                };
                Pe(ce, (K) => {
                  var _a;
                  (i(Se) || ((_a = i(ye)) == null ? void 0 : _a.bounds)) && K(Te);
                });
              }
              H(Z, F);
            }, de = ge(() => y(i(Y)).includes("label") || y(i(Y)).length === 0 && i(Y).anchorSpace === "world-tile");
            Pe(xe, (Z) => {
              i(de) && Z(Ae);
            });
          }
          var be = x(xe, 2);
          {
            var ve = (Z) => {
              const Se = ge(() => v(`editing-tool-cursor/${i(Y).playerId}/outer/bounds`));
              var ye = Zn(), F = kt(ye);
              {
                var ce = (Te) => {
                  var K = kx(), z = S(K, true);
                  w(K), pe(() => {
                    Ut(K, `left:${i(Se).bounds.x ?? ""}px; top:${i(Se).bounds.y + i(Se).bounds.h}px;`), ne(z, i(Y).toolId);
                  }), H(Te, K);
                };
                Pe(F, (Te) => {
                  var _a;
                  ((_a = i(Se)) == null ? void 0 : _a.bounds) && Te(ce);
                });
              }
              H(Z, ye);
            }, fe = ge(() => y(i(Y)).includes("label"));
            Pe(be, (Z) => {
              i(fe) && Z(ve);
            });
          }
          var D = x(be, 2);
          {
            var j = (Z) => {
              const Se = ge(() => v(`player-avatars/${i(Y).playerId}/icon/bounds`));
              var ye = Zn(), F = kt(ye);
              {
                var ce = (Te) => {
                  var K = _x();
                  pe(() => Ut(K, `left:${i(Se).bounds.x ?? ""}px; top:${i(Se).bounds.y ?? ""}px; width:${i(Se).bounds.w ?? ""}px; height:${i(Se).bounds.h ?? ""}px;`)), H(Te, K);
                };
                Pe(F, (Te) => {
                  var _a;
                  ((_a = i(Se)) == null ? void 0 : _a.bounds) && Te(ce);
                });
              }
              H(Z, ye);
            }, Q = ge(() => y(i(Y)).includes("avatar") && i(Y).avatar);
            Pe(D, (Z) => {
              i(Q) && Z(j);
            });
          }
          H(V, _e3);
        }), w($), H(I, $);
      };
      Pe(L, (I) => {
        i(u) && I(E);
      });
    }
    var B = x(L, 2);
    {
      var C = (I) => {
        var $ = Tx();
        pe(() => Ut($, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), H(I, $);
      };
      Pe(B, (I) => {
        s() && e.localPointer && !e.stage && I(C);
      });
    }
    H(n, A), xt();
  }
  const pc = "SNAPSHOT.yml", mc = "programs/micropolis/city.mop", dp = "programs/micropolis/city.yml", Vd = new TextEncoder(), qd = new TextDecoder();
  function Mx(n, e, t, r = {}, s = "micropolis") {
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
          pc,
          Vd.encode(uc(o))
        ],
        [
          mc,
          To(n, e)
        ],
        [
          dp,
          Vd.encode(uc(l))
        ]
      ]
    };
  }
  function Px(n, e, t) {
    var _a;
    const r = (f) => {
      var _a2;
      return (_a2 = t.find(([m]) => m === f)) == null ? void 0 : _a2[1];
    }, s = r(pc);
    if (!s) throw new Error(`a snapshot has ${pc}`);
    const o = Ds(qd.decode(s));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a = o.requires) == null ? void 0 : _a.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const l = r(mc);
    if (!l) throw new Error(`the snapshot has no ${mc}`);
    if (!rc(n, e, l)) throw new Error("the engine could not load the snapshot's city");
    const u = r(dp), d = u ? Ds(qd.decode(u)) : {};
    return d.name && e.setCityName(d.name), {
      header: o,
      sidecar: d
    };
  }
  function Cx(n, e, t, r) {
    const s = {
      take() {
        const o = r.get();
        return Mx(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused,
          ...Lx()
        });
      },
      put(o) {
        const l = o instanceof Map ? [
          ...o
        ] : o, { header: u, sidecar: d } = Px(n.micropolisengine, n.micropolis, l);
        return n.ticks = u.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Vs(d.speed)), d.ui && Gf({
          ui: d.ui
        }), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks,
      onMessage(o) {
        return he.onCityMessage((l) => o({
          ...l,
          month: l.month + 1,
          text: Us(l.index)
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
    return globalThis.micropolisPort = s, Ix(s), s;
  }
  function Lx() {
    const { ui: n, messages: e } = hc("", "snapshot");
    return {
      ui: n,
      messages: e
    };
  }
  function Rx(n) {
    try {
      const { hostname: e, protocol: t } = new URL(n);
      return e === "localhost" || e === "127.0.0.1" ? true : t === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Yd = false, Gd = false;
  function Ix(n) {
    typeof window > "u" || Yd || (Yd = true, window.addEventListener("message", async (e) => {
      const t = e.data;
      if (!t || t.micropolis !== "call" || !Rx(e.origin) || !e.source) return;
      const r = (s) => e.source.postMessage({
        micropolis: "reply",
        id: t.id,
        ...s
      }, e.origin);
      !Gd && e.source === window.parent && (Gd = true, n.onMessage((s) => window.parent.postMessage({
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
  var Ox = J('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  Xx = function(n, e) {
    St(e, true);
    let t = null, r = re(null), s = null, o = re(false);
    const l = D0();
    let u = re(null), d = re(false);
    _t(() => {
      const z = () => P(d, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", z), () => document.removeEventListener("pointerlockchange", z);
    });
    const f = ge(() => {
      var _a;
      return Xr.open > 0 && (((_a = i(r)) == null ? void 0 : _a.drawsPointer()) ?? false);
    });
    _t(() => {
      if (i(u)) return Go();
    }), _t(() => {
      var _a;
      (_a = i(r)) == null ? void 0 : _a.liftPointer(i(f)), document.body.classList.toggle("pointer-lifted", i(f));
    });
    function m(z, ue) {
      P(u, {
        x: z,
        y: ue
      }, true);
    }
    od(m);
    function g(z, ue) {
      Wo(), typeof (ue == null ? void 0 : ue.action) == "string" && Xt.setActiveTool(ue.action), P(u, null);
    }
    function y() {
      zo(), P(u, null);
    }
    function _(z) {
      const ue = z.target;
      if (!ue || ue.tagName === "CANVAS" || ue.isContentEditable || ue.tagName === "TEXTAREA" || ue.tagName === "SELECT") return true;
      if (ue.tagName === "INPUT") {
        const Re = ue.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Re) || Re === "range" && /^(Arrow|Page|Home|End)/.test(z.key)) return true;
      }
      return !!((z.key === " " || z.key === "Enter") && ue.closest('input, button, [role="button"], a'));
    }
    function T(z) {
      var _a;
      z.defaultPrevented || _(z) || !yl() || ((_a = i(r)) == null ? void 0 : _a.onkeydown(z));
    }
    function v(z) {
      var _a, _b2;
      ((_a = z.target) == null ? void 0 : _a.tagName) === "CANVAS" || !yl() || ((_b2 = i(r)) == null ? void 0 : _b2.onkeyup(z));
    }
    _t(() => mw((z) => {
      he.shakeFor(z), z <= 0 && Kg();
    })), _t(() => pw(Xg)), _t(() => he.onCityReplaced(() => aw(he.simulator)));
    let A = re(null);
    _t(() => {
      const z = he.quake;
      if (!(!z.strength || !i(A))) return ew(i(A), z.strength, z.at);
    });
    function L(z) {
      var _a;
      ((_a = z.target) == null ? void 0 : _a.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || z.preventDefault();
    }
    function E() {
      var _a;
      return ((_a = i(r)) == null ? void 0 : _a.getMapViewport()) ?? null;
    }
    const B = "local", C = ge(() => {
      Xt.toolRevision, Xt.hoverRevision;
      const z = Xt.hoverTile, ue = Xt.activeToolId;
      if (!z) return [];
      const Re = $o(z[0], z[1], ue);
      return [
        {
          playerId: B,
          local: true,
          toolId: ue,
          anchorSpace: "world-tile",
          visible: true,
          tile: Re,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), I = ge(() => {
      var _a, _b2;
      he.mapCameraRevision, Xt.toolRevision, Xt.hoverRevision;
      const z = Xt.hoverTile, ue = Xt.activeToolId, Re = (_b2 = (_a = i(r)) == null ? void 0 : _a.getMapViewport) == null ? void 0 : _b2.call(_a);
      if (!z || !Re || Re.screenWidth <= 0 || Re.screenHeight <= 0) return {};
      const Ue = $o(z[0], z[1], ue), ee = vg(Re, Ue.x, Ue.y, Ue.w, Ue.h);
      return ee.w <= 0 || ee.h <= 0 ? {} : {
        [B]: ee
      };
    });
    let $ = null, V = null;
    Sr(async () => {
      var _a;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), $ = jg(), V = Qw(), s = () => {
        var _a2, _b2;
        (_b2 = (_a2 = i(r)) == null ? void 0 : _a2.render) == null ? void 0 : _b2.call(_a2);
      }, t = await vv(he.engineCallback, s), he.attach(t), t.setPaused(true), t.syncMapViews(), await i(r).initialize(t), P(o, ((_a = i(r)) == null ? void 0 : _a.drawsOverlays()) ?? false, true), Cx(t, on, $b, {
        get: () => {
          var _a2;
          return ((_a2 = i(r)) == null ? void 0 : _a2.getView()) ?? null;
        },
        set: (z) => {
          var _a2;
          return (_a2 = i(r)) == null ? void 0 : _a2.setView(z);
        },
        tool: () => Xt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const z = window;
        z.micropolisSkywrite = cp, z.micropolisSkyPilot = lp;
      }
    }), vc(() => {
      console.log("MicropolisView: onDestroy"), $ == null ? void 0 : $(), V == null ? void 0 : V(), he.registerMapPan(null), he.registerMapCamera(null), od(null), he.registerEarthquake(null), he.detach(), gv(s || void 0);
    });
    var Y = Ox();
    An("keydown", Jr, T), An("keyup", Jr, v);
    var _e3 = S(Y);
    $S(_e3, {});
    var xe = x(_e3, 2), Ae = S(xe), de = S(Ae);
    kn(Cw(de, {
      onpie: m
    }), (z) => P(r, z, true), () => i(r));
    var be = x(de, 2);
    {
      let z = ge(() => !i(o));
      bx(be, {
        getViewport: E,
        get simulator() {
          return t;
        },
        get draw() {
          return i(z);
        }
      });
    }
    var ve = x(be, 2);
    {
      var fe = (z) => {
        Ax(z, {
          backend: "dom",
          get presences() {
            return i(C);
          },
          get domFrameRects() {
            return i(I);
          }
        });
      };
      Pe(ve, (z) => {
        i(o) || z(fe);
      });
    }
    var D = x(ve, 2);
    r0(D, {});
    var j = x(D, 2);
    VS(j, {});
    var Q = x(j, 2);
    l0(Q, {});
    var Z = x(Q, 2);
    {
      var Se = (z) => {
        Yo(z, {
          get pie() {
            return l;
          },
          get at() {
            return i(u);
          },
          pressed: true,
          get lock() {
            return Xo;
          },
          onchoose: g,
          oncancel: y,
          onhighlight: (ue, Re) => Uo(Re)
        });
      };
      Pe(Z, (z) => {
        i(u) && z(Se);
      });
    }
    w(Ae);
    var ye = x(Ae, 2);
    zS(ye, {}), w(xe);
    var F = x(xe, 2);
    RS(F, {});
    var ce = x(F, 2);
    $0(ce, {});
    var Te = x(ce, 2);
    {
      var K = (z) => {
        {
          let ue = ge(() => ({
            x: Xr.x,
            y: Xr.y
          }));
          N0(z, {
            get rows() {
              return Pa.rows;
            },
            get hotX() {
              return Pa.hotX;
            },
            get hotY() {
              return Pa.hotY;
            },
            get at() {
              return i(ue);
            }
          });
        }
      };
      Pe(Te, (z) => {
        i(f) && !i(d) && z(K);
      });
    }
    w(Y), kn(Y, (z) => P(A, z), () => i(A)), An("dragstart", Y, (z) => z.preventDefault()), se("contextmenu", Y, L), H(n, Y), xt();
  };
  _n([
    "contextmenu"
  ]);
})();
export {
  Xx as M,
  __tla
};
