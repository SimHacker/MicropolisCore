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
import { d as Fm, a as U, f as q, c as er, e as rr, t as Po } from "./B2n41Y6H.js";
import { o as _r, a as vc } from "./BDiDAp2H.js";
import { aX as Nm, U as Dm, h as Bs, d as $m, q as gc, v as kr, u as Xd, G as Bm, aY as Um, aP as Wm, aZ as zm, a_ as jm, a$ as Hm, b0 as Kd, Q as qr, Y as xu, b1 as Vm, r as k, b as qm, m as Ym, aw as xi, a8 as ee, ae as Ht, w as i, a9 as L, b2 as tn, p as Et, B as Tt, f as _t, a as At, t as de, s as x, c as S, x as he, aL as cn, b3 as Jr, b4 as Ma, y as gl, ak as Gm } from "./CA2ViqGK.js";
import { d as Sn, a as te, e as Cn, s as Q } from "./nlfkhrBh.js";
import { B as Xm, i as Ae } from "./qttXzvwW.js";
import { b as _n } from "./CWS0aOqh.js";
import { _ as Jd, p as Nt, c as Tu } from "./wQEP9J7G.js";
import { t as Km, s as rt, c as Er } from "./B0Vp23SB.js";
import { D as Jm, C as Eu, c as Qm, t as Ji, p as Zm, a as ev, d as tv, r as nv, b as rv, P as Pa } from "./BtSAfBMJ.js";
import { s as ie, r as zt, a as Hn, b as Vn } from "./D-ZxpiCb.js";
import { e as nt, i as hi } from "./98dOq9ol.js";
import { i as yc } from "./PcqeKypV.js";
let Kx;
let __tla = (async () => {
  var _e, _t2, _n2, _bc_instances, r_fn, _e2, _t3;
  const sv = Symbol("NaN");
  function iv(n, e, t) {
    Bs && $m();
    var r = new Xm(n), s = !Nm();
    Dm(() => {
      var o = e();
      o !== o && (o = sv), s && o !== null && typeof o == "object" && (o = {}), r.ensure(o, t);
    });
  }
  function tr(n, e, t) {
    gc(() => {
      var r = kr(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var s = false, o = {};
        Xd(() => {
          var l = t();
          Bm(l), s && Um(o, l) && (o = l, r.update(l));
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
  function Wt(n, e, t, r) {
    var s = n.__style;
    if (Bs || s !== e) {
      var o = Km(e, r);
      (!Bs || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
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
  function ov(n, e, t = e) {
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
  function av() {
    var _a, _b2;
    if (La === null) {
      var n = Ym("select");
      n.innerHTML = Fm("<option><span>t</span></option>"), La = ((_b2 = (_a = n.firstChild) == null ? void 0 : _a.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return La;
  }
  function lv(n, e) {
    var t = Bs;
    av() || (xu(false), n.textContent = "", n.append(Vm("")));
    try {
      e();
    } finally {
      t && (Bs ? k(n) : (xu(true), qm(n)));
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
    }), (Bs && n.defaultValue !== n.value || kr(e) == null && n.value) && (t(Ra(n) ? Ia(n.value) : n.value), qr !== null && r.add(qr)), Xd(() => {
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
  var cv = new bc({
    box: "border-box"
  });
  function uv(n, e, t) {
    var r = cv.observe(n, () => t(n[e]));
    gc(() => (kr(() => t(n[e])), r));
  }
  const wr = [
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
  ], Qo = "normal";
  function Vs(n) {
    return wr.find((e) => e.id === n) ?? wr.find((e) => e.id === Qo);
  }
  function Zd(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function dv(n = {}) {
    var _a2, _b2, _c2, _d2, _e4, _f2;
    var e;
    (function() {
      var _a3;
      function a(j) {
        j = j.split("-")[0];
        for (var xe = j.split(".").slice(0, 3); xe.length < 3; ) xe.push("00");
        return xe = xe.map((Le, je, ze) => Le.padStart(2, "0")), xe.join("");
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
        var D = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : h;
        if (D < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${D})`);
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
      async function p(w) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var P = "build/micropolisengine.data", O = "micropolisengine.data", D = t.locateFile ? t.locateFile(O, "") : O, j = w.remote_package_size;
        async function xe(Oe, ot) {
          if (h) {
            var Ct = u("fs").readFileSync(Oe);
            return new Uint8Array(Ct).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Yt = await fetch(Oe);
          } catch (vr) {
            throw new Error(`Network Error: ${Oe}`, {
              e: vr
            });
          }
          if (!Yt.ok) throw new Error(`${Yt.status}: ${Yt.url}`);
          const jt = [], en = Yt.headers, vn = Number(en.get("Content-Length") || ot);
          let Fn = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const Kn = Yt.body.getReader();
          for (; ; ) {
            var { done: kn, value: ks } = await Kn.read();
            if (kn) break;
            jt.push(ks), Fn += ks.length, t.dataFileDownloads[Oe] = {
              loaded: Fn,
              total: vn
            };
            let vr = 0, Ki = 0;
            for (const Su of Object.values(t.dataFileDownloads)) vr += Su.loaded, Ki += Su.total;
            t.setStatus && t.setStatus(`Downloading data... (${vr}/${Ki})`);
          }
          const Qs = new Uint8Array(jt.map((vr) => vr.length).reduce((vr, Ki) => vr + Ki, 0));
          let _u = 0;
          for (const vr of jt) Qs.set(vr, _u), _u += vr.length;
          return Qs.buffer;
        }
        var Le, je = t.getPreloadedPackage && t.getPreloadedPackage(D, j);
        je || (Le = xe(D, j));
        async function ze(Oe) {
          function ot(en, vn) {
            if (!en) throw new Error(vn);
          }
          Oe.FS_createPath("/", "cities", true, true);
          for (var Ct of w.files) {
            var Yt = Ct.filename;
            Oe.addRunDependency(`fp ${Yt}`);
          }
          async function jt(en) {
            ot(en, "Loading data file failed."), ot(en.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + en.constructor.name);
            var vn = new Uint8Array(en);
            for (var Fn of w.files) {
              var Kn = Fn.filename, kn = vn.subarray(Fn.start, Fn.end);
              Oe.FS_createDataFile(Kn, null, kn, true, true, true), Oe.removeRunDependency(`fp ${Kn}`);
            }
            Oe.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Oe.addRunDependency("datafile_build/micropolisengine.data"), Oe.preloadResults || (Oe.preloadResults = {}), Oe.preloadResults[P] = {
            fromCache: false
          }, je || (je = await Le), jt(je);
        }
        t.calledRun ? ze(t) : (t.preRun || (t.preRun = []), t.preRun.push(ze));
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
    var _, M;
    if (o) {
      if (!(((_e4 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e4.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var v = u("node:fs");
      m.startsWith("file:") && (g = u("node:path").dirname(u("node:url").fileURLToPath(m)) + "/"), M = (c) => {
        c = R(c) ? new URL(c) : c;
        var h = v.readFileSync(c);
        return E(Buffer.isBuffer(h)), h;
      }, _ = async (c, h = true) => {
        c = R(c) ? new URL(c) : c;
        var p = v.readFileSync(c, h ? void 0 : "utf8");
        return E(h ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (c, h) => {
        throw process.exitCode = c, h;
      };
    } else if (!l) if (r || s) {
      try {
        g = new URL(".", m).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      s && (M = (a) => {
        var c = new XMLHttpRequest();
        return c.open("GET", a, false), c.responseType = "arraybuffer", c.send(null), new Uint8Array(c.response);
      }), _ = async (a) => {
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
    var T;
    globalThis.WebAssembly || I("no native wasm support detected");
    var C = false;
    function E(a, c) {
      a || Se("Assertion failed" + (c ? ": " + c : ""));
    }
    var R = (a) => a.startsWith("file://");
    function F() {
      var a = Ta();
      E((a & 3) == 0), a == 0 && (a += 4), ne[a >> 2] = 34821223, ne[a + 4 >> 2] = 2310721022, ne[0] = 1668509029;
    }
    function $() {
      if (!C) {
        var a = Ta();
        a == 0 && (a += 4);
        var c = ne[a >> 2], h = ne[a + 4 >> 2];
        (c != 34821223 || h != 2310721022) && Se(`Stack overflow! Stack cookie has been overwritten at ${tt(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${tt(h)} ${tt(c)}`), ne[0] != 1668509029 && Se("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var a = new Int16Array(1), c = new Int8Array(a.buffer);
      a[0] = 25459, (c[0] !== 115 || c[1] !== 99) && Se("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function z(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        set() {
          Se(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function Y(a) {
      return () => E(false, `call to '${a}' via reference taken before Wasm module initialization`);
    }
    function ye(a) {
      Object.getOwnPropertyDescriptor(t, a) && Se(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`);
    }
    function ke(a) {
      return a === "FS_createPath" || a === "FS_createDataFile" || a === "FS_createPreloadedFile" || a === "FS_preloadFile" || a === "FS_unlink" || a === "addRunDependency" || a === "FS_createLazyFile" || a === "FS_createDevice" || a === "removeRunDependency";
    }
    function re(a) {
      oe(a);
    }
    function oe(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        get() {
          var c = `'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          ke(a) && (c += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), Se(c);
        }
      });
    }
    var K, se, ve = false;
    function Z() {
      var a = Xi.buffer;
      De = new Int8Array(a), pe = new Int16Array(a), Ue = new Uint8Array(a), t.HEAPU16 = we = new Uint16Array(a), J = new Int32Array(a), ne = new Uint32Array(a), bt = new Float32Array(a), ce = new Float64Array(a), Ne = new BigInt64Array(a), Ve = new BigUint64Array(a);
    }
    E(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function ge() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) Pe(t.preRun.shift());
      z("preRun"), We(ae);
    }
    function _e3() {
      E(!ve), ve = true, $(), !t.noFSInit && !b.initialized && b.init(), ws.__wasm_call_ctors(), b.ignorePermissions = false;
    }
    function Ce() {
      if ($(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) at(t.postRun.shift());
      z("postRun"), We(lt);
    }
    function Se(a) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, a), a = `Aborted(${a})`, I(a), C = true;
      var c = new WebAssembly.RuntimeError(a);
      throw se == null ? void 0 : se(c), c;
    }
    function X(a, c) {
      return (...h) => {
        E(ve, `native function \`${a}\` called before runtime initialization`);
        var p = ws[a];
        return E(p, `exported native function \`${a}\` not found`), E(h.length <= c, `native function \`${a}\` called with ${h.length} args but expects ${c}`), p(...h);
      };
    }
    var me;
    function Te() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function G(a) {
      if (a == me && T) return new Uint8Array(T);
      if (M) return M(a);
      throw "both async and sync fetching of the wasm failed";
    }
    async function H(a) {
      if (!T) try {
        var c = await _(a);
        return new Uint8Array(c);
      } catch {
      }
      return G(a);
    }
    async function Ee(a, c) {
      try {
        var h = await H(a), p = await WebAssembly.instantiate(h, c);
        return p;
      } catch (w) {
        I(`failed to asynchronously prepare wasm: ${w}`), R(a) && I(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), Se(w);
      }
    }
    async function He(a, c, h) {
      if (!a && !o) try {
        var p = fetch(c, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, h);
        return w;
      } catch (P) {
        I(`wasm streaming compile failed: ${P}`), I("falling back to ArrayBuffer instantiation");
      }
      return Ee(c, h);
    }
    function et() {
      var a = {
        env: wu,
        wasi_snapshot_preview1: wu
      };
      return a;
    }
    async function le() {
      function a(O, D) {
        return ws = O.exports, Rm(ws), Z(), ws;
      }
      var c = t;
      function h(O) {
        return E(t === c, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), c = null, a(O.instance);
      }
      var p = et();
      if (t.instantiateWasm) return new Promise((O, D) => {
        try {
          t.instantiateWasm(p, (j, xe) => {
            O(a(j, xe));
          });
        } catch (j) {
          I(`Module.instantiateWasm callback failed with error: ${j}`), D(j);
        }
      });
      me ?? (me = Te());
      var w = await He(T, me, p), P = h(w);
      return P;
    }
    class B {
      constructor(c) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${c})`, this.status = c;
      }
    }
    var pe, J, Ne, De, bt, ce, we, ne, Ve, Ue, We = (a) => {
      for (; a.length > 0; ) a.shift()(t);
    }, lt = [], at = (a) => lt.push(a), ae = [], Pe = (a) => ae.push(a), Ge = true;
    function tt(a) {
      return E(typeof a == "number", `ptrToString expects a number, got ${typeof a}`), a >>>= 0, "0x" + a.toString(16).padStart(8, "0");
    }
    var st = (a) => {
      st.shown || (st.shown = {}), st.shown[a] || (st.shown[a] = 1, o && (a = "warning: " + a), I(a));
    }, Ft = globalThis.TextDecoder && new TextDecoder(), Fe = (a, c, h, p) => {
      var w = c + h;
      if (p) return w;
      for (; a[c] && !(c >= w); ) ++c;
      return c;
    }, Re = (a, c = 0, h, p) => {
      var w = Fe(a, c, h, p);
      if (w - c > 16 && a.buffer && Ft) return Ft.decode(a.subarray(c, w));
      for (var P = ""; c < w; ) {
        var O = a[c++];
        if (!(O & 128)) {
          P += String.fromCharCode(O);
          continue;
        }
        var D = a[c++] & 63;
        if ((O & 224) == 192) {
          P += String.fromCharCode((O & 31) << 6 | D);
          continue;
        }
        var j = a[c++] & 63;
        if ((O & 240) == 224 ? O = (O & 15) << 12 | D << 6 | j : ((O & 248) != 240 && st(`Invalid UTF-8 leading byte ${tt(O)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), O = (O & 7) << 18 | D << 12 | j << 6 | a[c++] & 63), O < 65536) P += String.fromCharCode(O);
        else {
          var xe = O - 65536;
          P += String.fromCharCode(55296 | xe >> 10, 56320 | xe & 1023);
        }
      }
      return P;
    }, vt = (a, c, h) => (E(typeof a == "number", `UTF8ToString expects a number (got ${typeof a})`), a ? Re(Ue, a, c, h) : ""), qt = (a, c, h, p) => Se(`Assertion failed: ${vt(a)}, at: ` + [
      c ? vt(c) : "unknown filename",
      h,
      p ? vt(p) : "unknown function"
    ]);
    class Lt {
      constructor(c) {
        this.excPtr = c, this.ptr = c - 24;
      }
      set_type(c) {
        ne[this.ptr + 4 >> 2] = c;
      }
      get_type() {
        return ne[this.ptr + 4 >> 2];
      }
      set_destructor(c) {
        ne[this.ptr + 8 >> 2] = c;
      }
      get_destructor() {
        return ne[this.ptr + 8 >> 2];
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
      init(c, h) {
        this.set_adjusted_ptr(0), this.set_type(c), this.set_destructor(h);
      }
      set_adjusted_ptr(c) {
        ne[this.ptr + 16 >> 2] = c;
      }
      get_adjusted_ptr() {
        return ne[this.ptr + 16 >> 2];
      }
    }
    var dn = (a, c, h) => {
      var p = new Lt(a);
      p.init(c, h), E(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, $t = () => {
      E(Ye.varargs != null);
      var a = J[+Ye.varargs >> 2];
      return Ye.varargs += 4, a;
    }, nn = $t, ht = {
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
        var c = ht.isAbs(a), h = a.slice(-1) === "/";
        return a = ht.normalizeArray(a.split("/").filter((p) => !!p), !c).join("/"), !a && !c && (a = "."), a && h && (a += "/"), (c ? "/" : "") + a;
      },
      dirname: (a) => {
        var c = ht.splitPath(a), h = c[0], p = c[1];
        return !h && !p ? "." : (p && (p = p.slice(0, -1)), h + p);
      },
      basename: (a) => a && a.match(/([^\/]+|\/)\/*$/)[1],
      join: (...a) => ht.normalize(a.join("/")),
      join2: (a, c) => ht.normalize(a + "/" + c)
    }, xn = () => {
      if (o) {
        var a = u("node:crypto");
        return (c) => a.randomFillSync(c);
      }
      return (c) => (crypto.getRandomValues(c), 0);
    }, hn = (a) => (hn = xn())(a), Tn = {
      resolve: (...a) => {
        for (var c = "", h = false, p = a.length - 1; p >= -1 && !h; p--) {
          var w = p >= 0 ? a[p] : b.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          c = w + "/" + c, h = ht.isAbs(w);
        }
        return c = ht.normalizeArray(c.split("/").filter((P) => !!P), !h).join("/"), (h ? "/" : "") + c || ".";
      },
      relative: (a, c) => {
        a = Tn.resolve(a).slice(1), c = Tn.resolve(c).slice(1);
        function h(xe) {
          for (var Le = 0; Le < xe.length && xe[Le] === ""; Le++) ;
          for (var je = xe.length - 1; je >= 0 && xe[je] === ""; je--) ;
          return Le > je ? [] : xe.slice(Le, je - Le + 1);
        }
        for (var p = h(a.split("/")), w = h(c.split("/")), P = Math.min(p.length, w.length), O = P, D = 0; D < P; D++) if (p[D] !== w[D]) {
          O = D;
          break;
        }
        for (var j = [], D = O; D < p.length; D++) j.push("..");
        return j = j.concat(w.slice(O)), j.join("/");
      }
    }, ft = [], fn = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var p = a.charCodeAt(h);
        p <= 127 ? c++ : p <= 2047 ? c += 2 : p >= 55296 && p <= 57343 ? (c += 4, ++h) : c += 3;
      }
      return c;
    }, Mn = (a, c, h, p) => {
      if (E(typeof a == "string", `stringToUTF8Array expects a string (got ${typeof a})`), !(p > 0)) return 0;
      for (var w = h, P = h + p - 1, O = 0; O < a.length; ++O) {
        var D = a.codePointAt(O);
        if (D <= 127) {
          if (h >= P) break;
          c[h++] = D;
        } else if (D <= 2047) {
          if (h + 1 >= P) break;
          c[h++] = 192 | D >> 6, c[h++] = 128 | D & 63;
        } else if (D <= 65535) {
          if (h + 2 >= P) break;
          c[h++] = 224 | D >> 12, c[h++] = 128 | D >> 6 & 63, c[h++] = 128 | D & 63;
        } else {
          if (h + 3 >= P) break;
          D > 1114111 && st(`Invalid Unicode code point ${tt(D)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), c[h++] = 240 | D >> 18, c[h++] = 128 | D >> 12 & 63, c[h++] = 128 | D >> 6 & 63, c[h++] = 128 | D & 63, O++;
        }
      }
      return c[h] = 0, h - w;
    }, En = (a, c, h) => {
      var p = fn(a) + 1, w = new Array(p), P = Mn(a, w, 0, w.length);
      return w.length = P, w;
    }, Un = () => {
      var _a3;
      if (!ft.length) {
        var a = null;
        if (o) {
          var c = 256, h = Buffer.alloc(c), p = 0, w = process.stdin.fd;
          try {
            p = v.readSync(w, h, 0, c);
          } catch (P) {
            if (P.toString().includes("EOF")) p = 0;
            else throw P;
          }
          p > 0 && (a = h.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (a = window.prompt("Input: "), a !== null && (a += `
`));
        if (!a) return null;
        ft = En(a);
      }
      return ft.shift();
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
        read(a, c, h, p, w) {
          if (!a.tty || !a.tty.ops.get_char) throw new b.ErrnoError(60);
          for (var P = 0, O = 0; O < p; O++) {
            var D;
            try {
              D = a.tty.ops.get_char(a.tty);
            } catch {
              throw new b.ErrnoError(29);
            }
            if (D === void 0 && P === 0) throw new b.ErrnoError(6);
            if (D == null) break;
            P++, c[h + O] = D;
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
          return Un();
        },
        put_char(a, c) {
          c === null || c === 10 ? (A(Re(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (A(Re(a.output)), a.output = []);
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
          c === null || c === 10 ? (I(Re(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (I(Re(a.output)), a.output = []);
        }
      }
    }, Rt = (a) => {
      Se("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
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
        var w = b.createNode(a, c, h, p);
        return b.isDir(w.mode) ? (w.node_ops = $e.ops_table.dir.node, w.stream_ops = $e.ops_table.dir.stream, w.contents = {}) : b.isFile(w.mode) ? (w.node_ops = $e.ops_table.file.node, w.stream_ops = $e.ops_table.file.stream, w.usedBytes = 0, w.contents = $e.emptyFileContents ?? ($e.emptyFileContents = new Uint8Array(0))) : b.isLink(w.mode) ? (w.node_ops = $e.ops_table.link.node, w.stream_ops = $e.ops_table.link.stream) : b.isChrdev(w.mode) && (w.node_ops = $e.ops_table.chrdev.node, w.stream_ops = $e.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), a && (a.contents[c] = w, a.atime = a.mtime = a.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(a) {
        return E(b.isFile(a.mode), "getFileDataAsTypedArray called on non-file"), a.contents.subarray(0, a.usedBytes);
      },
      expandFileStorage(a, c) {
        var h = a.contents.length;
        if (!(h >= c)) {
          var p = 1024 * 1024;
          c = Math.max(c, h * (h < p ? 2 : 1.125) >>> 0), h && (c = Math.max(c, 256));
          var w = $e.getFileDataAsTypedArray(a);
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
          var p = $e.createNode(a, c, 41471, 0);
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
          if (E(c.subarray, "FS.write expects a TypedArray"), c.buffer === De.buffer && (P = false), !p) return 0;
          var O = a.node;
          return O.mtime = O.ctime = Date.now(), P ? (E(w === 0, "canOwn must imply no weird position inside the file"), O.contents = c.subarray(h, h + p), O.usedBytes = p) : O.usedBytes === 0 && w === 0 ? (O.contents = c.slice(h, h + p), O.usedBytes = p) : ($e.expandFileStorage(O, w + p), O.contents.set(c.subarray(h, h + p), w), O.usedBytes = Math.max(O.usedBytes, w + p)), p;
        },
        llseek(a, c, h) {
          var p = c;
          if (h === 1 ? p += a.position : h === 2 && b.isFile(a.node.mode) && (p += a.node.usedBytes), p < 0) throw new b.ErrnoError(28);
          return p;
        },
        mmap(a, c, h, p, w) {
          if (!b.isFile(a.node.mode)) throw new b.ErrnoError(43);
          var P, O, D = a.node.contents;
          if (!(w & 2) && D.buffer === De.buffer) O = false, P = D.byteOffset;
          else {
            if (O = true, P = Rt(), !P) throw new b.ErrnoError(48);
            D && ((h > 0 || h + c < D.length) && (D.subarray ? D = D.subarray(h, h + c) : D = Array.prototype.slice.call(D, h, h + c)), De.set(D, P));
          }
          return {
            ptr: P,
            allocated: O
          };
        },
        msync(a, c, h, p, w) {
          return $e.stream_ops.write(a, c, 0, p, h, false), 0;
        }
      }
    }, Ut = (a) => {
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
    }, pn = (a) => (typeof a == "string" && (a = En(a)), a.subarray || (a = new Uint8Array(a)), a), St = (a, c) => {
      var h = 0;
      return a && (h |= 365), c && (h |= 146), h;
    }, Wn = (a) => vt(yu(a)), qe = {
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
    }, Be = async (a) => {
      var c = await _(a);
      return E(c, `Loading data file "${a}" failed (no arrayBuffer).`), new Uint8Array(c);
    }, xt = (...a) => b.createDataFile(...a), W = (a) => {
      for (var c = a; ; ) {
        if (!Xe[a]) return a;
        a = c + Math.random();
      }
    }, fe = 0, Ie = null, Xe = {}, Ke = null, Je = (a) => {
      var _a3;
      if (fe--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, fe), E(a, "removeRunDependency requires an ID"), E(Xe[a]), delete Xe[a], fe == 0 && (Ke !== null && (clearInterval(Ke), Ke = null), Ie)) {
        var c = Ie;
        Ie = null, c();
      }
    }, ct = (a) => {
      var _a3, _b3;
      fe++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, fe), E(a, "addRunDependency requires an ID"), E(!Xe[a]), Xe[a] = 1, Ke === null && globalThis.setInterval && (Ke = setInterval(() => {
        if (C) {
          clearInterval(Ke), Ke = null;
          return;
        }
        var c = false;
        for (var h in Xe) c || (c = true, I("still waiting on run dependencies:")), I(`dependency: ${h}`);
        c && I("(end of list)");
      }, 1e4), (_b3 = Ke.unref) == null ? void 0 : _b3.call(Ke));
    }, ut = [], Pt = async (a, c) => {
      typeof Browser < "u" && Browser.init();
      for (var h of ut) if (h.canHandle(c)) return E(h.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), h.handle(a, c);
      return a;
    }, wt = async (a, c, h, p, w, P, O, D) => {
      var j = c ? Tn.resolve(ht.join2(a, c)) : a, xe = W(`cp ${j}`);
      ct(xe);
      try {
        var Le = h;
        typeof h == "string" && (Le = await Be(h)), Le = await Pt(Le, j), D == null ? void 0 : D(), P || xt(a, c, Le, p, w, O);
      } finally {
        Je(xe);
      }
    }, Qe = (a, c, h, p, w, P, O, D, j, xe) => {
      wt(a, c, h, p, w, D, j, xe).then(P).catch(O);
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
          super(ve ? Wn(a) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = a;
          for (var c in qe) if (qe[c] === a) {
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
        c.follow_mount ?? (c.follow_mount = true), ht.isAbs(a) || (a = b.cwd() + "/" + a);
        e: for (var h = 0; h < 40; h++) {
          for (var p = a.split("/").filter((xe) => !!xe), w = b.root, P = "/", O = 0; O < p.length; O++) {
            var D = O === p.length - 1;
            if (D && c.parent) break;
            if (p[O] !== ".") {
              if (p[O] === "..") {
                if (P = ht.dirname(P), b.isRoot(w)) {
                  a = P + "/" + p.slice(O + 1).join("/"), h--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              P = ht.join2(P, p[O]);
              try {
                w = b.lookupNode(w, p[O]);
              } catch (xe) {
                if ((xe == null ? void 0 : xe.errno) === 44 && D && c.noent_okay) return {
                  path: P
                };
                throw xe;
              }
              if (b.isMountpoint(w) && (!D || c.follow_mount) && (w = w.mounted.root), b.isLink(w.mode) && (!D || c.follow)) {
                if (!w.node_ops.readlink) throw new b.ErrnoError(52);
                var j = w.node_ops.readlink(w);
                ht.isAbs(j) || (j = ht.dirname(P) + "/" + j), a = j + "/" + p.slice(O + 1).join("/");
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
        function w(D) {
          return E(b.syncFSRequests > 0), b.syncFSRequests--, c(D);
        }
        function P(D) {
          if (D) return P.errored ? void 0 : (P.errored = true, w(D));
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
        var D = {
          type: a,
          opts: c,
          mountpoint: h,
          mounts: []
        }, j = a.mount(D);
        return j.mount = D, D.root = j, p ? b.root = j : P && (P.mounted = D, P.mount && P.mount.mounts.push(D)), j;
      },
      unmount(a) {
        var c = b.lookupPath(a, {
          follow_mount: false
        });
        if (!b.isMountpoint(c.node)) throw new b.ErrnoError(28);
        var h = c.node, p = h.mounted, w = b.getMounts(p);
        for (var [P, O] of Object.entries(b.nameTable)) for (; O; ) {
          var D = O.name_next;
          w.includes(O.mount) && b.destroyNode(O), O = D;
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
        }), w = p.node, P = ht.basename(a);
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
          (p || ht.isAbs(a)) && (p += "/"), p += w;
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
        if (!Tn.resolve(a)) throw new b.ErrnoError(44);
        var h = b.lookupPath(c, {
          parent: true
        }), p = h.node;
        if (!p) throw new b.ErrnoError(44);
        var w = ht.basename(c), P = b.mayCreate(p, w);
        if (P) throw new b.ErrnoError(P);
        if (!p.node_ops.symlink) throw new b.ErrnoError(63);
        return p.node_ops.symlink(p, w, a);
      },
      rename(a, c) {
        var h = ht.dirname(a), p = ht.dirname(c), w = ht.basename(a), P = ht.basename(c), O, D, j;
        if (O = b.lookupPath(a, {
          parent: true
        }), D = O.node, O = b.lookupPath(c, {
          parent: true
        }), j = O.node, !D || !j) throw new b.ErrnoError(44);
        if (D.mount !== j.mount) throw new b.ErrnoError(75);
        var xe = b.lookupNode(D, w), Le = Tn.relative(a, p);
        if (Le.charAt(0) !== ".") throw new b.ErrnoError(28);
        if (Le = Tn.relative(c, h), Le.charAt(0) !== ".") throw new b.ErrnoError(55);
        var je;
        try {
          je = b.lookupNode(j, P);
        } catch {
        }
        if (xe !== je) {
          var ze = b.isDir(xe.mode), Oe = b.mayDelete(D, w, ze);
          if (Oe) throw new b.ErrnoError(Oe);
          if (Oe = je ? b.mayDelete(j, P, ze) : b.mayCreate(j, P), Oe) throw new b.ErrnoError(Oe);
          if (!D.node_ops.rename) throw new b.ErrnoError(63);
          if (b.isMountpoint(xe) || je && b.isMountpoint(je)) throw new b.ErrnoError(10);
          if (j !== D && (Oe = b.nodePermissions(D, "w"), Oe)) throw new b.ErrnoError(Oe);
          b.hashRemoveNode(xe);
          try {
            D.node_ops.rename(xe, j, P), xe.parent = j;
          } catch (ot) {
            throw ot;
          } finally {
            b.hashAddNode(xe);
          }
        }
      },
      rmdir(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), h = c.node, p = ht.basename(a), w = b.lookupNode(h, p), P = b.mayDelete(h, p, true);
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
        var p = ht.basename(a), w = b.lookupNode(h, p), P = b.mayDelete(h, p, false);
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
        c = Ut(c), c & 64 ? h = h & 4095 | 32768 : h = 0;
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
          var D = b.mayOpen(p, c);
          if (D) throw new b.ErrnoError(D);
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
        var D = a.stream_ops.write(a, c, h, p, w, P);
        return O || (a.position += D), D;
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
        c.flags = c.flags || 0, c.encoding = c.encoding || "binary", c.encoding !== "utf8" && c.encoding !== "binary" && Se(`Invalid encoding type "${c.encoding}"`);
        var h = b.open(a, c.flags), p = b.stat(a), w = p.size, P = new Uint8Array(w);
        return b.read(h, P, 0, w, 0), c.encoding === "utf8" && (P = Re(P)), b.close(h), P;
      },
      writeFile(a, c, h = {}) {
        h.flags = h.flags || 577;
        var p = b.open(a, h.flags, h.mode);
        c = pn(c), b.write(p, c, 0, c.byteLength, void 0, h.canOwn), b.close(p);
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
          write: (p, w, P, O, D) => O,
          llseek: () => 0
        }), b.mkdev("/dev/null", b.makedev(1, 3)), gn.register(b.makedev(5, 0), gn.default_tty_ops), gn.register(b.makedev(6, 0), gn.default_tty1_ops), b.mkdev("/dev/tty", b.makedev(5, 0)), b.mkdev("/dev/tty1", b.makedev(6, 0));
        var a = new Uint8Array(1024), c = 0, h = () => (c === 0 && (hn(a), c = a.byteLength), a[--c]);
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
        b.nameTable = new Array(4096), b.mount($e, {}, "/"), b.createDefaultDirectories(), b.createDefaultDevices(), b.createSpecialDirectories(), b.filesystems = {
          MEMFS: $e
        };
      },
      init(a, c, h) {
        E(!b.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), b.initialized = true, a ?? (a = t.stdin), c ?? (c = t.stdout), h ?? (h = t.stderr), b.createStandardStreams(a, c, h);
      },
      quit() {
        b.initialized = false, xa(0);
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
          p.parentExists = true, p.parentPath = h.path, p.parentObject = h.node, p.name = ht.basename(a), h = b.lookupPath(a, {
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
            var O = ht.join2(a, P);
            try {
              b.mkdir(O);
            } catch (D) {
              if (D.errno != 20) throw D;
            }
            a = O;
          }
        }
        return O;
      },
      createFile(a, c, h, p, w) {
        var P = ht.join2(typeof a == "string" ? a : b.getPath(a), c), O = St(p, w);
        return b.create(P, O);
      },
      createDataFile(a, c, h, p, w, P) {
        var O = c;
        a && (a = typeof a == "string" ? a : b.getPath(a), O = c ? ht.join2(a, c) : a);
        var D = St(p, w), j = b.create(O, D);
        if (h) {
          h = pn(h), b.chmod(j, D | 146);
          var xe = b.open(j, 577);
          b.write(xe, h, 0, h.length, 0, P), b.close(xe), b.chmod(j, D);
        }
      },
      createDevice(a, c, h, p) {
        var _a3;
        var w = ht.join2(typeof a == "string" ? a : b.getPath(a), c), P = St(!!h, !!p);
        (_a3 = b.createDevice).major ?? (_a3.major = 64);
        var O = b.makedev(b.createDevice.major++, 0);
        return b.registerDevice(O, {
          open(D) {
            D.seekable = false;
          },
          close(D) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(D, j, xe, Le, je) {
            for (var ze = 0, Oe = 0; Oe < Le; Oe++) {
              var ot;
              try {
                ot = h();
              } catch {
                throw new b.ErrnoError(29);
              }
              if (ot === void 0 && ze === 0) throw new b.ErrnoError(6);
              if (ot == null) break;
              ze++, j[xe + Oe] = ot;
            }
            return ze && (D.node.atime = Date.now()), ze;
          },
          write(D, j, xe, Le, je) {
            for (var ze = 0; ze < Le; ze++) try {
              p(j[xe + ze]);
            } catch {
              throw new b.ErrnoError(29);
            }
            return Le && (D.node.mtime = D.node.ctime = Date.now()), ze;
          }
        }), b.mkdev(w, P, O);
      },
      forceLoadFile(a) {
        if (a.isDevice || a.isFolder || a.link || a.contents) return true;
        if (globalThis.XMLHttpRequest) Se("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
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
          get(ze) {
            if (!(ze > this.length - 1 || ze < 0)) {
              var Oe = ze % this.chunkSize, ot = ze / this.chunkSize | 0;
              return this.getter(ot)[Oe];
            }
          }
          setDataGetter(ze) {
            this.getter = ze;
          }
          cacheLength() {
            var ze = new XMLHttpRequest();
            ze.open("HEAD", h, false), ze.send(null), ze.status >= 200 && ze.status < 300 || ze.status === 304 || Se("Couldn't load " + h + ". Status: " + ze.status);
            var Oe = Number(ze.getResponseHeader("Content-length")), ot, Ct = (ot = ze.getResponseHeader("Accept-Ranges")) && ot === "bytes", Yt = (ot = ze.getResponseHeader("Content-Encoding")) && ot === "gzip", jt = 1024 * 1024;
            Ct || (jt = Oe);
            var en = (Fn, Kn) => {
              Fn > Kn && Se("invalid range (" + Fn + ", " + Kn + ") or no bytes requested!"), Kn > Oe - 1 && Se("only " + Oe + " bytes available! programmer error!");
              var kn = new XMLHttpRequest();
              return kn.open("GET", h, false), Oe !== jt && kn.setRequestHeader("Range", "bytes=" + Fn + "-" + Kn), kn.responseType = "arraybuffer", kn.overrideMimeType && kn.overrideMimeType("text/plain; charset=x-user-defined"), kn.send(null), kn.status >= 200 && kn.status < 300 || kn.status === 304 || Se("Couldn't load " + h + ". Status: " + kn.status), kn.response !== void 0 ? new Uint8Array(kn.response || []) : En(kn.responseText || "");
            }, vn = this;
            vn.setDataGetter((Fn) => {
              var Kn = Fn * jt, kn = (Fn + 1) * jt - 1;
              return kn = Math.min(kn, Oe - 1), typeof vn.chunks[Fn] > "u" && (vn.chunks[Fn] = en(Kn, kn)), typeof vn.chunks[Fn] > "u" && Se("doXHR failed!"), vn.chunks[Fn];
            }), (Yt || !Oe) && (jt = Oe = 1, Oe = this.getter(0).length, jt = Oe, A("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Oe, this._chunkSize = jt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          s || Se("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var O = new P(), D = {
            isDevice: false,
            contents: O
          };
        } else var D = {
          isDevice: false,
          url: h
        };
        var j = b.createFile(a, c, D, p, w);
        D.contents ? j.contents = D.contents : D.url && (j.contents = null, j.url = D.url), Object.defineProperties(j, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var xe = {};
        for (const [je, ze] of Object.entries(j.stream_ops)) xe[je] = (...Oe) => (b.forceLoadFile(j), ze(...Oe));
        function Le(je, ze, Oe, ot, Ct) {
          var Yt = je.node.contents;
          if (Ct >= Yt.length) return 0;
          var jt = Math.min(Yt.length - Ct, ot);
          if (E(jt >= 0), Yt.slice) for (var en = 0; en < jt; en++) ze[Oe + en] = Yt[Ct + en];
          else for (var en = 0; en < jt; en++) ze[Oe + en] = Yt.get(Ct + en);
          return jt;
        }
        return xe.read = (je, ze, Oe, ot, Ct) => (b.forceLoadFile(j), Le(je, ze, Oe, ot, Ct)), xe.mmap = (je, ze, Oe, ot, Ct) => {
          b.forceLoadFile(j);
          var Yt = Rt();
          if (!Yt) throw new b.ErrnoError(48);
          return Le(je, De, Yt, ze, Oe), {
            ptr: Yt,
            allocated: true
          };
        }, j.stream_ops = xe, j;
      }
    }, Ye = {
      calculateAt(a, c, h) {
        if (ht.isAbs(c)) return c;
        var p;
        if (a === -100) p = b.cwd();
        else {
          var w = Ye.getStreamFromFD(a);
          p = w.path;
        }
        if (c.length == 0) {
          if (!h) throw new b.ErrnoError(44);
          return p;
        }
        return p + "/" + c;
      },
      writeStat(a, c) {
        ne[a >> 2] = c.dev, ne[a + 4 >> 2] = c.mode, ne[a + 8 >> 2] = c.nlink, ne[a + 12 >> 2] = c.uid, ne[a + 16 >> 2] = c.gid, ne[a + 20 >> 2] = c.rdev, Ne[a + 24 >> 3] = BigInt(c.size), J[a + 32 >> 2] = 4096, J[a + 36 >> 2] = c.blocks;
        var h = c.atime.getTime(), p = c.mtime.getTime(), w = c.ctime.getTime();
        return Ne[a + 40 >> 3] = BigInt(Math.floor(h / 1e3)), ne[a + 48 >> 2] = h % 1e3 * 1e3 * 1e3, Ne[a + 56 >> 3] = BigInt(Math.floor(p / 1e3)), ne[a + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ne[a + 72 >> 3] = BigInt(Math.floor(w / 1e3)), ne[a + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Ne[a + 88 >> 3] = BigInt(c.ino), 0;
      },
      writeStatFs(a, c) {
        ne[a + 4 >> 2] = c.bsize, ne[a + 60 >> 2] = c.bsize, Ne[a + 8 >> 3] = BigInt(c.blocks), Ne[a + 16 >> 3] = BigInt(c.bfree), Ne[a + 24 >> 3] = BigInt(c.bavail), Ne[a + 32 >> 3] = BigInt(c.files), Ne[a + 40 >> 3] = BigInt(c.ffree), ne[a + 48 >> 2] = c.fsid, ne[a + 64 >> 2] = c.flags, ne[a + 56 >> 2] = c.namelen;
      },
      doMsync(a, c, h, p, w) {
        if (!b.isFile(c.node.mode)) throw new b.ErrnoError(43);
        if (p & 2) return 0;
        var P = Ue.slice(a, a + h);
        b.msync(c, P, w, h, p);
      },
      getStreamFromFD(a) {
        var c = b.getStreamChecked(a);
        return c;
      },
      varargs: void 0,
      getStr(a) {
        var c = vt(a);
        return c;
      }
    };
    function pt(a, c, h) {
      Ye.varargs = h;
      try {
        var p = Ye.getStreamFromFD(a);
        switch (c) {
          case 0: {
            var w = $t();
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
            var w = $t();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = nn(), O = 0;
            return pe[w + O >> 1] = 2, 0;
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
    function yn(a, c, h) {
      Ye.varargs = h;
      try {
        var p = Ye.getStreamFromFD(a);
        switch (c) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), P = nn();
              J[P >> 2] = w.c_iflag || 0, J[P + 4 >> 2] = w.c_oflag || 0, J[P + 8 >> 2] = w.c_cflag || 0, J[P + 12 >> 2] = w.c_lflag || 0;
              for (var O = 0; O < 32; O++) De[P + O + 17] = w.c_cc[O] || 0;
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
              for (var P = nn(), D = J[P >> 2], j = J[P + 4 >> 2], xe = J[P + 8 >> 2], Le = J[P + 12 >> 2], je = [], O = 0; O < 32; O++) je.push(De[P + O + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, c, {
                c_iflag: D,
                c_oflag: j,
                c_cflag: xe,
                c_lflag: Le,
                c_cc: je
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var P = nn();
            return J[P >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var P = nn();
            return b.ioctl(p, c, P);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var ze = p.tty.ops.ioctl_tiocgwinsz(p.tty), P = nn();
              pe[P >> 1] = ze[0], pe[P + 2 >> 1] = ze[1];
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
    function bn(a, c, h, p) {
      Ye.varargs = p;
      try {
        c = Ye.getStr(c), c = Ye.calculateAt(a, c);
        var w = p ? $t() : 0;
        return b.open(c, h, w).fd;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return -P.errno;
      }
    }
    var Xt = () => Se("native code called abort()"), Bt = (a) => {
      for (var c = ""; ; ) {
        var h = Ue[a++];
        if (!h) return c;
        c += String.fromCharCode(h);
      }
    }, dt = {}, Mt = {}, It = {}, rn = class extends Error {
      constructor(c) {
        super(c), this.name = "BindingError";
      }
    }, Ze = (a) => {
      throw new rn(a);
    };
    function mn(a, c, h = {}) {
      var p = c.name;
      if (a || Ze(`type "${p}" must have a positive integer typeid pointer`), Mt.hasOwnProperty(a)) {
        if (h.ignoreDuplicateRegistrations) return;
        Ze(`Cannot register type '${p}' twice`);
      }
      if (Mt[a] = c, delete It[a], dt.hasOwnProperty(a)) {
        var w = dt[a];
        delete dt[a], w.forEach((P) => P());
      }
    }
    function gt(a, c, h = {}) {
      return mn(a, c, h);
    }
    var Kt = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? (p) => De[p] : (p) => Ue[p];
        case 2:
          return h ? (p) => pe[p >> 1] : (p) => we[p >> 1];
        case 4:
          return h ? (p) => J[p >> 2] : (p) => ne[p >> 2];
        case 8:
          return h ? (p) => Ne[p >> 3] : (p) => Ve[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    }, On = (a) => {
      if (a === null) return "null";
      var c = typeof a;
      return c === "object" || c === "array" || c === "function" ? a.toString() : "" + a;
    }, fr = (a, c, h, p) => {
      if (c < h || c > p) throw new TypeError(`Passing a number "${On(c)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${h}, ${p}]!`);
    }, xr = (a, c, h, p, w) => {
      c = Bt(c);
      const P = p === 0n;
      let O = (D) => D;
      if (P) {
        const D = h * 8;
        O = (j) => BigInt.asUintN(D, j), w = O(w);
      }
      gt(a, {
        name: c,
        fromWireType: O,
        toWireType: (D, j) => {
          if (typeof j == "number") j = BigInt(j);
          else if (typeof j != "bigint") throw new TypeError(`Cannot convert "${On(j)}" to ${c}`);
          return fr(c, j, p, w), j;
        },
        readValueFromPointer: Kt(c, h, !P),
        destructorFunction: null
      });
    }, sr = (a, c, h, p) => {
      c = Bt(c), gt(a, {
        name: c,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, P) {
          return P ? h : p;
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
    }), V = (a) => {
      function c(h) {
        return h.$$.ptrType.registeredClass.name;
      }
      Ze(c(a) + " instance already deleted");
    }, be = false, Me = (a) => {
    }, mt = (a) => {
      a.smartPtr ? a.smartPtrType.rawDestructor(a.smartPtr) : a.ptrType.registeredClass.rawDestructor(a.ptr);
    }, it = (a) => {
      a.count.value -= 1;
      var c = a.count.value === 0;
      c && mt(a);
    }, Jt = (a, c, h) => {
      if (c === h) return a;
      if (h.baseClass === void 0) return null;
      var p = Jt(a, c, h.baseClass);
      return p === null ? null : h.downcast(p);
    }, Dt = {}, Qt = {}, Zt = (a, c) => {
      for (c === void 0 && Ze("ptr should not be undefined"); a.baseClass; ) c = a.upcast(c), a = a.baseClass;
      return c;
    }, zn = (a, c) => (c = Zt(a, c), Qt[c]), wn = class extends Error {
      constructor(c) {
        super(c), this.name = "InternalError";
      }
    }, $n = (a) => {
      throw new wn(a);
    }, ir = (a, c) => {
      (!c.ptrType || !c.ptr) && $n("makeClassHandle requires ptr and ptrType");
      var h = !!c.smartPtrType, p = !!c.smartPtr;
      return h !== p && $n("Both smartPtrType and smartPtr must be specified"), c.count = {
        value: 1
      }, pr(Object.create(a, {
        $$: {
          value: c,
          writable: true
        }
      }));
    };
    function Hi(a) {
      var c = this.getPointee(a);
      if (!c) return this.destructor(a), null;
      var h = zn(this.registeredClass, c);
      if (h !== void 0) {
        if (h.$$.count.value === 0) return h.$$.ptr = c, h.$$.smartPtr = a, h.clone();
        var p = h.clone();
        return this.destructor(a), p;
      }
      function w() {
        return this.isSmartPointer ? ir(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: c,
          smartPtrType: this,
          smartPtr: a
        }) : ir(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: a
        });
      }
      var P = this.registeredClass.getActualType(c), O = Dt[P];
      if (!O) return w.call(this);
      var D;
      this.isConst ? D = O.constPointerType : D = O.pointerType;
      var j = Jt(c, this.registeredClass, D.registeredClass);
      return j === null ? w.call(this) : this.isSmartPointer ? ir(D.registeredClass.instancePrototype, {
        ptrType: D,
        ptr: j,
        smartPtrType: this,
        smartPtr: a
      }) : ir(D.registeredClass.instancePrototype, {
        ptrType: D,
        ptr: j
      });
    }
    var pr = (a) => globalThis.FinalizationRegistry ? (be = new FinalizationRegistry((c) => {
      console.warn(c.leakWarning), it(c.$$);
    }), pr = (c) => {
      var h = c.$$, p = !!h.smartPtr;
      if (p) {
        var w = {
          $$: h
        }, P = h.ptrType.registeredClass, O = new Error(`Embind found a leaked C++ instance ${P.name} <${tt(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(O, Hi), w.leakWarning = O.stack.replace(/^Error: /, ""), be.register(c, w, c);
      }
      return c;
    }, Me = (c) => be.unregister(c), pr(a)) : (pr = (c) => c, a), va = () => {
      let a = ys.prototype;
      Object.assign(a, {
        isAliasOf(h) {
          if (!(this instanceof ys) || !(h instanceof ys)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          h.$$ = h.$$;
          for (var P = h.$$.ptrType.registeredClass, O = h.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; P.baseClass; ) O = P.upcast(O), P = P.baseClass;
          return p === P && w === O;
        },
        clone() {
          if (this.$$.ptr || V(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var h = pr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: N(this.$$)
            }
          }));
          return h.$$.count.value += 1, h.$$.deleteScheduled = false, h;
        },
        delete() {
          this.$$.ptr || V(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ze("Object already scheduled for deletion"), Me(this), it(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || V(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ze("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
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
        a[c] = function(...w) {
          return a[c].overloadTable.hasOwnProperty(w.length) || Ze(`Function '${h}' called with an invalid number of arguments (${w.length}) - expects one of (${a[c].overloadTable})!`), a[c].overloadTable[w.length].apply(this, w);
        }, a[c].overloadTable = [], a[c].overloadTable[p.argCount] = p;
      }
    }, Js = (a, c, h) => {
      t.hasOwnProperty(a) ? ((h === void 0 || t[a].overloadTable !== void 0 && t[a].overloadTable[h] !== void 0) && Ze(`Cannot register public name '${a}' twice`), su(t, a, a), t[a].overloadTable.hasOwnProperty(h) && Ze(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`), t[a].overloadTable[h] = c) : (t[a] = c, t[a].argCount = h);
    }, hp = 48, fp = 57, pp = (a) => {
      E(typeof a == "string"), a = a.replace(/[^a-zA-Z0-9_]/g, "$");
      var c = a.charCodeAt(0);
      return c >= hp && c <= fp ? `_${a}` : a;
    };
    function mp(a, c, h, p, w, P, O, D) {
      this.name = a, this.constructor = c, this.instancePrototype = h, this.rawDestructor = p, this.baseClass = w, this.getActualType = P, this.upcast = O, this.downcast = D, this.pureVirtualFunctions = [];
    }
    var qi = (a, c, h) => {
      for (; c !== h; ) c.upcast || Ze(`Expected null or instance of ${h.name}, got an instance of ${c.name}`), a = c.upcast(a), c = c.baseClass;
      return a;
    };
    function vp(a, c) {
      if (c === null) return this.isReference && Ze(`null is not a valid ${this.name}`), 0;
      c.$$ || Ze(`Cannot pass "${On(c)}" as a ${this.name}`), c.$$.ptr || Ze(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, p = qi(c.$$.ptr, h, this.registeredClass);
      return p;
    }
    function gp(a, c) {
      var h;
      if (c === null) return this.isReference && Ze(`null is not a valid ${this.name}`), this.isSmartPointer ? (h = this.rawConstructor(), a !== null && a.push(this.rawDestructor, h), h) : 0;
      (!c || !c.$$) && Ze(`Cannot pass "${On(c)}" as a ${this.name}`), c.$$.ptr || Ze(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && c.$$.ptrType.isConst && Ze(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
      var p = c.$$.ptrType.registeredClass;
      if (h = qi(c.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (c.$$.smartPtr === void 0 && Ze("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          c.$$.smartPtrType === this ? h = c.$$.smartPtr : Ze(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          h = c.$$.smartPtr;
          break;
        case 2:
          if (c.$$.smartPtrType === this) h = c.$$.smartPtr;
          else {
            var w = c.clone();
            h = this.rawShare(h, or.toHandle(() => w.delete())), a !== null && a.push(this.rawDestructor, h);
          }
          break;
        default:
          Ze("Unsupported sharing policy");
      }
      return h;
    }
    function yp(a, c) {
      if (c === null) return this.isReference && Ze(`null is not a valid ${this.name}`), 0;
      c.$$ || Ze(`Cannot pass "${On(c)}" as a ${this.name}`), c.$$.ptr || Ze(`Cannot pass deleted object as a pointer of type ${this.name}`), c.$$.ptrType.isConst && Ze(`Cannot convert argument of type ${c.$$.ptrType.name} to parameter type ${this.name}`);
      var h = c.$$.ptrType.registeredClass, p = qi(c.$$.ptr, h, this.registeredClass);
      return p;
    }
    function Yi(a) {
      return this.fromWireType(ne[a >> 2]);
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
    function Gi(a, c, h, p, w, P, O, D, j, xe, Le) {
      this.name = a, this.registeredClass = c, this.isReference = h, this.isConst = p, this.isSmartPointer = w, this.pointeeType = P, this.sharingPolicy = O, this.rawGetPointee = D, this.rawConstructor = j, this.rawShare = xe, this.rawDestructor = Le, !w && c.baseClass === void 0 ? p ? (this.toWireType = vp, this.destructorFunction = null) : (this.toWireType = yp, this.destructorFunction = null) : this.toWireType = gp;
    }
    var iu = (a, c, h) => {
      t.hasOwnProperty(a) || $n("Replacing nonexistent public symbol"), t[a].overloadTable !== void 0 && h !== void 0 ? t[a].overloadTable[h] = c : (t[a] = c, t[a].argCount = h);
    }, ou = [], wp = (a) => {
      var c = ou[a];
      return c || (ou[a] = c = Ea.get(a)), E(Ea.get(a) == c, "JavaScript-side Wasm function table mirror is out of date!"), c;
    }, Cr = (a, c, h = false) => {
      E(!h, "Async bindings are only supported with JSPI."), a = Bt(a);
      function p() {
        var P = wp(c);
        return P;
      }
      var w = p();
      return typeof w != "function" && Ze(`unknown function pointer with signature ${a}: ${c}`), w;
    };
    class kp extends Error {
    }
    var au = (a) => {
      var c = gu(a), h = Bt(c);
      return Ur(c), h;
    }, bs = (a, c) => {
      var h = [], p = {};
      function w(P) {
        if (!p[P] && !Mt[P]) {
          if (It[P]) {
            It[P].forEach(w);
            return;
          }
          h.push(P), p[P] = true;
        }
      }
      throw c.forEach(w), new kp(`${a}: ` + h.map(au).join([
        ", "
      ]));
    }, Lr = (a, c, h) => {
      a.forEach((D) => It[D] = c);
      function p(D) {
        var j = h(D);
        j.length !== a.length && $n("Mismatched type converter count");
        for (var xe = 0; xe < a.length; ++xe) gt(a[xe], j[xe]);
      }
      var w = new Array(c.length), P = [], O = 0;
      for (let [D, j] of c.entries()) Mt.hasOwnProperty(j) ? w[D] = Mt[j] : (P.push(j), dt.hasOwnProperty(j) || (dt[j] = []), dt[j].push(() => {
        w[D] = Mt[j], ++O, O === P.length && p(w);
      }));
      P.length === 0 && p(w);
    }, _p = (a, c, h, p, w, P, O, D, j, xe, Le, je, ze) => {
      Le = Bt(Le), P = Cr(w, P), D && (D = Cr(O, D)), xe && (xe = Cr(j, xe)), ze = Cr(je, ze);
      var Oe = pp(Le);
      Js(Oe, function() {
        bs(`Cannot construct ${Le} due to unbound types`, [
          p
        ]);
      }), Lr([
        a,
        c,
        h
      ], p ? [
        p
      ] : [], (ot) => {
        var _a3;
        ot = ot[0];
        var Ct, Yt;
        p ? (Ct = ot.registeredClass, Yt = Ct.instancePrototype) : Yt = ys.prototype;
        var jt = Vi(Le, function(...ks) {
          if (Object.getPrototypeOf(this) !== en) throw new rn(`Use 'new' to construct ${Le}`);
          if (vn.constructor_body === void 0) throw new rn(`${Le} has no accessible constructor`);
          var Qs = vn.constructor_body[ks.length];
          if (Qs === void 0) throw new rn(`Tried to invoke ctor of ${Le} with invalid number of parameters (${ks.length}) - expected (${Object.keys(vn.constructor_body).toString()}) parameters instead!`);
          return Qs.apply(this, ks);
        }), en = Object.create(Yt, {
          constructor: {
            value: jt
          }
        });
        jt.prototype = en;
        var vn = new mp(Le, jt, en, ze, Ct, P, D, xe);
        vn.baseClass && ((_a3 = vn.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), vn.baseClass.__derivedClasses.push(vn));
        var Fn = new Gi(Le, vn, true, false, false), Kn = new Gi(Le + "*", vn, false, false, false), kn = new Gi(Le + " const*", vn, false, true, false);
        return Dt[a] = {
          pointerType: Kn,
          constPointerType: kn
        }, iu(Oe, jt), [
          Fn,
          Kn,
          kn
        ];
      });
    }, ga = (a, c) => {
      for (var h = [], p = 0; p < a; p++) h.push(ne[c + p * 4 >> 2]);
      return h;
    }, ya = (a) => {
      for (; a.length; ) {
        var c = a.pop(), h = a.pop();
        h(c);
      }
    };
    function lu(a) {
      for (var c = 1; c < a.length; ++c) if (a[c] !== null && a[c].destructorFunction === void 0) return true;
      return false;
    }
    function Sp(a, c, h, p, w) {
      if (a < c || a > h) {
        var P = c == h ? c : `${c} to ${h}`;
        w(`function ${p} called with ${a} arguments, expected ${P}`);
      }
    }
    function xp(a, c, h, p) {
      var w = lu(a), P = a.length - 2, O = [], D = [
        "fn"
      ];
      c && D.push("thisWired");
      for (var j = 0; j < P; ++j) O.push(`arg${j}`), D.push(`arg${j}Wired`);
      O = O.join(","), D = D.join(",");
      var xe = `return function (${O}) {
`;
      xe += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (xe += `var destructors = [];
`);
      var Le = w ? "destructors" : "null", je = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      c && (xe += `var thisWired = toClassParamWire(${Le}, this);
`);
      for (var j = 0; j < P; ++j) {
        var ze = `toArg${j}Wire`;
        xe += `var arg${j}Wired = ${ze}(${Le}, arg${j});
`, je.push(ze);
      }
      if (xe += (h || p ? "var rv = " : "") + `invoker(${D});
`, w) xe += `runDestructors(destructors);
`;
      else for (var j = c ? 1 : 2; j < a.length; ++j) {
        var Oe = j === 1 ? "thisWired" : "arg" + (j - 2) + "Wired";
        a[j].destructorFunction !== null && (xe += `${Oe}_dtor(${Oe});
`, je.push(`${Oe}_dtor`));
      }
      return h && (xe += `var ret = fromRetWire(rv);
return ret;
`), xe += `}
`, je.push("checkArgCount", "minArgs", "maxArgs"), xe = `if (arguments.length !== ${je.length}){ throw new Error(humanName + "Expected ${je.length} closure arguments " + arguments.length + " given."); }
${xe}`, new Function(je, xe);
    }
    function Tp(a) {
      for (var c = a.length - 2, h = a.length - 1; h >= 2 && a[h].optional; --h) c--;
      return c;
    }
    function ba(a, c, h, p, w, P) {
      var O = c.length;
      O < 2 && Ze("argTypes array size mismatch! Must at least get return value and 'this' types!"), E(!P, "Async bindings are only supported with JSPI.");
      for (var D = c[1] !== null && h !== null, j = lu(c), xe = !c[0].isVoid, Le = O - 2, je = Tp(c), ze = c[0], Oe = c[1], ot = [
        a,
        Ze,
        p,
        w,
        ya,
        ze.fromWireType.bind(ze),
        Oe == null ? void 0 : Oe.toWireType.bind(Oe)
      ], Ct = 2; Ct < O; ++Ct) {
        var Yt = c[Ct];
        ot.push(Yt.toWireType.bind(Yt));
      }
      if (!j) for (var Ct = D ? 1 : 2; Ct < c.length; ++Ct) c[Ct].destructorFunction !== null && ot.push(c[Ct].destructorFunction);
      ot.push(Sp, je, Le);
      var en = xp(c, D, xe, P)(...ot);
      return Vi(a, en);
    }
    var Ep = (a, c, h, p, w, P) => {
      E(c > 0);
      var O = ga(c, h);
      w = Cr(p, w), Lr([], [
        a
      ], (D) => {
        D = D[0];
        var j = `constructor ${D.name}`;
        if (D.registeredClass.constructor_body === void 0 && (D.registeredClass.constructor_body = []), D.registeredClass.constructor_body[c - 1] !== void 0) throw new rn(`Cannot register multiple constructors with identical number of parameters (${c - 1}) for class '${D.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return D.registeredClass.constructor_body[c - 1] = () => {
          bs(`Cannot construct ${D.name} due to unbound types`, O);
        }, Lr([], O, (xe) => (xe.splice(1, 0, null), D.registeredClass.constructor_body[c - 1] = ba(j, xe, null, w, P), [])), [];
      });
    }, cu = (a) => {
      a = a.trim();
      const c = a.indexOf("(");
      return c === -1 ? a : (E(a.endsWith(")"), "Parentheses for argument names should match."), a.slice(0, c));
    }, Ap = (a, c, h, p, w, P, O, D, j, xe) => {
      var Le = ga(h, p);
      c = Bt(c), c = cu(c), P = Cr(w, P, j), Lr([], [
        a
      ], (je) => {
        je = je[0];
        var ze = `${je.name}.${c}`;
        c.startsWith("@@") && (c = Symbol[c.substring(2)]), D && je.registeredClass.pureVirtualFunctions.push(c);
        function Oe() {
          bs(`Cannot call ${ze} due to unbound types`, Le);
        }
        var ot = je.registeredClass.instancePrototype, Ct = ot[c];
        return Ct === void 0 || Ct.overloadTable === void 0 && Ct.className !== je.name && Ct.argCount === h - 2 ? (Oe.argCount = h - 2, Oe.className = je.name, ot[c] = Oe) : (su(ot, c, ze), ot[c].overloadTable[h - 2] = Oe), Lr([], Le, (Yt) => {
          var jt = ba(ze, Yt, je, P, O, j);
          return ot[c].overloadTable === void 0 ? (jt.argCount = h - 2, ot[c] = jt) : ot[c].overloadTable[h - 2] = jt, [];
        }), [];
      });
    }, uu = (a, c, h) => (a instanceof Object || Ze(`${h} with invalid "this": ${a}`), a instanceof c.registeredClass.constructor || Ze(`${h} incompatible with "this" of type ${a.constructor.name}`), a.$$.ptr || Ze(`cannot call emscripten binding method ${h} on deleted object`), qi(a.$$.ptr, a.$$.ptrType.registeredClass, c.registeredClass)), Mp = (a, c, h, p, w, P, O, D, j, xe) => {
      c = Bt(c), w = Cr(p, w), Lr([], [
        a
      ], (Le) => {
        Le = Le[0];
        var je = `${Le.name}.${c}`, ze = {
          get() {
            bs(`Cannot access ${je} due to unbound types`, [
              h,
              O
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return j ? ze.set = () => bs(`Cannot access ${je} due to unbound types`, [
          h,
          O
        ]) : ze.set = (Oe) => Ze(je + " is a read-only property"), Object.defineProperty(Le.registeredClass.instancePrototype, c, ze), Lr([], j ? [
          h,
          O
        ] : [
          h
        ], (Oe) => {
          var ot = Oe[0], Ct = {
            get() {
              var jt = uu(this, Le, je + " getter");
              return ot.fromWireType(w(P, jt));
            },
            enumerable: true
          };
          if (j) {
            j = Cr(D, j);
            var Yt = Oe[1];
            Ct.set = function(jt) {
              var en = uu(this, Le, je + " setter"), vn = [];
              j(xe, en, Yt.toWireType(vn, jt)), ya(vn);
            };
          }
          return Object.defineProperty(Le.registeredClass.instancePrototype, c, Ct), [];
        }), [];
      });
    }, Pp = (a, c, h) => {
      a = Bt(a), Lr([], [
        c
      ], (p) => (p = p[0], t[a] = p.fromWireType(h), []));
    }, du = [], mr = [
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
    ], wa = (a) => {
      a > 9 && --mr[a + 1] === 0 && (E(mr[a] !== void 0, "Decref for unallocated handle."), mr[a], mr[a] = void 0, du.push(a));
    }, or = {
      toValue: (a) => (a || Ze(`Cannot use deleted val. handle = ${a}`), E(a === 2 || mr[a] !== void 0 && a % 2 === 0, `invalid handle: ${a}`), mr[a]),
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
            const c = du.pop() || mr.length;
            return mr[c] = a, mr[c + 1] = 1, c;
          }
        }
      }
    }, Cp = {
      name: "emscripten::val",
      fromWireType: (a) => {
        var c = or.toValue(a);
        return wa(a), c;
      },
      toWireType: (a, c) => or.toHandle(c),
      readValueFromPointer: Yi,
      destructorFunction: null
    }, Lp = (a) => gt(a, Cp), ka = (a, c, h) => {
      switch (c) {
        case 1:
          return h ? function(p) {
            return this.fromWireType(De[p]);
          } : function(p) {
            return this.fromWireType(Ue[p]);
          };
        case 2:
          return h ? function(p) {
            return this.fromWireType(pe[p >> 1]);
          } : function(p) {
            return this.fromWireType(we[p >> 1]);
          };
        case 4:
          return h ? function(p) {
            return this.fromWireType(J[p >> 2]);
          } : function(p) {
            return this.fromWireType(ne[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    };
    function Rp(a) {
      return a === 0 ? "object" : a === 1 ? "number" : "string";
    }
    var Ip = (a, c, h, p, w) => {
      c = Bt(c);
      const P = Rp(w);
      switch (P) {
        case "object": {
          let xe = function() {
          };
          xe.values = {}, gt(a, {
            name: c,
            constructor: xe,
            valueType: P,
            fromWireType: function(Le) {
              return this.constructor.values[Le];
            },
            toWireType: (Le, je) => je.value,
            readValueFromPointer: ka(c, h, p),
            destructorFunction: null
          }), Js(c, xe);
          break;
        }
        case "number": {
          var O = {};
          gt(a, {
            name: c,
            keysMap: O,
            valueType: P,
            fromWireType: (xe) => xe,
            toWireType: (xe, Le) => Le,
            readValueFromPointer: ka(c, h, p),
            destructorFunction: null
          }), Js(c, O), delete t[c].argCount;
          break;
        }
        case "string": {
          var D = {}, j = {}, O = {};
          gt(a, {
            name: c,
            valuesMap: D,
            reverseMap: j,
            keysMap: O,
            valueType: P,
            fromWireType: function(Le) {
              return this.reverseMap[Le];
            },
            toWireType: function(Le, je) {
              return this.valuesMap[je];
            },
            readValueFromPointer: ka(c, h, p),
            destructorFunction: null
          }), Js(c, O), delete t[c].argCount;
          break;
        }
      }
    }, hu = (a, c) => {
      var h = Mt[a];
      return h === void 0 && Ze(`${c} has unknown type ${au(a)}`), h;
    }, Op = (a, c, h) => {
      var p = hu(a, "enum");
      switch (c = Bt(c), p.valueType) {
        case "object": {
          var w = p.constructor, P = Object.create(p.constructor.prototype, {
            value: {
              value: h
            },
            constructor: {
              value: Vi(`${p.name}_${c}`, function() {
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
    }, Fp = (a, c) => {
      switch (c) {
        case 4:
          return function(h) {
            return this.fromWireType(bt[h >> 2]);
          };
        case 8:
          return function(h) {
            return this.fromWireType(ce[h >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${c}): ${a}`);
      }
    }, Np = (a, c, h) => {
      c = Bt(c), gt(a, {
        name: c,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${On(w)} to ${c}`);
          return w;
        },
        readValueFromPointer: Fp(c, h),
        destructorFunction: null
      });
    }, Dp = (a, c, h, p, w, P, O, D) => {
      var j = ga(c, h);
      a = Bt(a), a = cu(a), w = Cr(p, w, O), Js(a, function() {
        bs(`Cannot call ${a} due to unbound types`, j);
      }, c - 1), Lr([], j, (xe) => {
        var Le = [
          xe[0],
          null
        ].concat(xe.slice(1));
        return iu(a, ba(a, Le, null, w, P, O), c - 1), [];
      });
    }, $p = (a, c, h, p, w) => {
      c = Bt(c);
      const P = p === 0;
      let O = (j) => j;
      if (P) {
        var D = 32 - 8 * h;
        O = (j) => j << D >>> D, w = O(w);
      }
      gt(a, {
        name: c,
        fromWireType: O,
        toWireType: (j, xe) => {
          if (typeof xe != "number" && typeof xe != "boolean") throw new TypeError(`Cannot convert "${On(xe)}" to ${c}`);
          return fr(c, xe, p, w), xe;
        },
        readValueFromPointer: Kt(c, h, p !== 0),
        destructorFunction: null
      });
    }, Bp = (a, c, h) => {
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
        var D = ne[O >> 2], j = ne[O + 4 >> 2];
        return new w(De.buffer, j, D);
      }
      h = Bt(h), gt(a, {
        name: h,
        fromWireType: P,
        readValueFromPointer: P
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Up = (a, c, h) => (E(typeof h == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Mn(a, Ue, c, h)), Wp = (a, c) => {
      c = Bt(c), gt(a, {
        name: c,
        fromWireType(h) {
          var p = ne[h >> 2], w = h + 4, P;
          return P = vt(w, p, true), Ur(h), P;
        },
        toWireType(h, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, P = typeof p == "string";
          P || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Ze("Cannot pass non-string to std::string"), P ? w = fn(p) : w = p.length;
          var O = Sa(4 + w + 1), D = O + 4;
          return ne[O >> 2] = w, P ? Up(p, D, w + 1) : Ue.set(p, D), h !== null && h.push(Ur, O), O;
        },
        readValueFromPointer: Yi,
        destructorFunction(h) {
          Ur(h);
        }
      });
    }, fu = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, zp = (a, c, h) => {
      E(a % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = a >> 1, w = Fe(we, p, c / 2, h);
      if (w - p > 16 && fu) return fu.decode(we.subarray(p, w));
      for (var P = "", O = p; O < w; ++O) {
        var D = we[O];
        P += String.fromCharCode(D);
      }
      return P;
    }, jp = (a, c, h) => {
      if (E(c % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), E(typeof h == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 2) return 0;
      h -= 2;
      for (var p = c, w = h < a.length * 2 ? h / 2 : a.length, P = 0; P < w; ++P) {
        var O = a.charCodeAt(P);
        pe[c >> 1] = O, c += 2;
      }
      return pe[c >> 1] = 0, c - p;
    }, Hp = (a) => a.length * 2, Vp = (a, c, h) => {
      E(a % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = a >> 2, P = 0; !(P >= c / 4); P++) {
        var O = ne[w + P];
        if (!O && !h) break;
        p += String.fromCodePoint(O);
      }
      return p;
    }, qp = (a, c, h) => {
      if (E(c % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), E(typeof h == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), h ?? (h = 2147483647), h < 4) return 0;
      for (var p = c, w = p + h - 4, P = 0; P < a.length; ++P) {
        var O = a.codePointAt(P);
        if (O > 65535 && P++, J[c >> 2] = O, c += 4, c + 4 > w) break;
      }
      return J[c >> 2] = 0, c - p;
    }, Yp = (a) => {
      for (var c = 0, h = 0; h < a.length; ++h) {
        var p = a.codePointAt(h);
        p > 65535 && h++, c += 4;
      }
      return c;
    }, Gp = (a, c, h) => {
      h = Bt(h);
      var p, w, P;
      c === 2 ? (p = zp, w = jp, P = Hp) : (E(c === 4, "only 2-byte and 4-byte strings are currently supported"), p = Vp, w = qp, P = Yp), gt(a, {
        name: h,
        fromWireType: (O) => {
          var D = ne[O >> 2], j = p(O + 4, D * c, true);
          return Ur(O), j;
        },
        toWireType: (O, D) => {
          typeof D != "string" && Ze(`Cannot pass non-string to C++ string type ${h}`);
          var j = P(D), xe = Sa(4 + j + c);
          return ne[xe >> 2] = j / c, w(D, xe + 4, j + c), O !== null && O.push(Ur, xe), xe;
        },
        readValueFromPointer: Yi,
        destructorFunction(O) {
          Ur(O);
        }
      });
    }, Xp = (a, c) => {
      c = Bt(c), gt(a, {
        isVoid: true,
        name: c,
        fromWireType: () => {
        },
        toWireType: (h, p) => {
        }
      });
    }, _a = [], Kp = (a) => {
      var c = _a.length;
      return _a.push(a), c;
    }, Jp = (a, c) => {
      for (var h = new Array(a), p = 0; p < a; ++p) h[p] = hu(ne[c + p * 4 >> 2], `parameter ${p}`);
      return h;
    }, Qp = (a, c, h) => {
      var p = [], w = a(p, h);
      return p.length && (ne[c >> 2] = or.toHandle(p)), w;
    }, Zp = {}, pu = (a) => {
      var c = Zp[a];
      return c === void 0 ? Bt(a) : c;
    }, em = (a, c, h) => {
      var p = 8, [w, ...P] = Jp(a, c), O = w.toWireType.bind(w), D = P.map((Oe) => Oe.readValueFromPointer.bind(Oe));
      a--;
      var j = {
        toValue: or.toValue
      }, xe = D.map((Oe, ot) => {
        var Ct = `argFromPtr${ot}`;
        return j[Ct] = Oe, `${Ct}(args${ot ? "+" + ot * p : ""})`;
      }), Le;
      switch (h) {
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
          j.getStringOrSymbol = pu, Le = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Le += `(${xe})`, w.isVoid || (j.toReturnWire = O, j.emval_returnValue = Qp, Le = `return emval_returnValue(toReturnWire, destructorsRef, ${Le})`), Le = `return function (handle, methodName, destructorsRef, args) {
${Le}
}`;
      var je = new Function(Object.keys(j), Le)(...Object.values(j)), ze = `methodCaller<(${P.map((Oe) => Oe.name)}) => ${w.name}>`;
      return Kp(Vi(ze, je));
    }, tm = (a) => {
      a > 9 && (mr[a + 1] += 1);
    }, nm = (a, c, h, p, w) => _a[a](c, h, p, w), rm = () => or.toHandle([]), sm = (a) => or.toHandle(pu(a)), im = () => or.toHandle({}), om = (a) => {
      var c = or.toValue(a);
      ya(c), wa(a);
    }, am = (a, c, h) => {
      a = or.toValue(a), c = or.toValue(c), h = or.toValue(h), a[c] = h;
    }, lm = () => Date.now(), cm = () => 2147483648, um = (a, c) => (E(c, "alignment argument is required"), Math.ceil(a / c) * c), dm = (a) => {
      var c = Xi.buffer.byteLength, h = (a - c + 65535) / 65536 | 0;
      try {
        return Xi.grow(h), Z(), 1;
      } catch (p) {
        I(`growMemory: Attempted to grow heap from ${c} bytes to ${a} bytes, but got error: ${p}`);
      }
    }, hm = (a) => {
      var c = Ue.length;
      a >>>= 0, E(a > c);
      var h = cm();
      if (a > h) return I(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${h} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = c * (1 + 0.2 / p);
        w = Math.min(w, a + 100663296);
        var P = Math.min(h, um(Math.max(a, w), 65536)), O = dm(P);
        if (O) return true;
      }
      return I(`Failed to grow the heap from ${c} bytes to ${P} bytes, not enough memory!`), false;
    }, mu = 0, vu = () => Ge || mu > 0, fm = (a) => {
      var _a3;
      vu() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, a), C = true), f(a, new B(a));
    }, pm = (a, c) => {
      if (Om(), vu() && !c) {
        var h = `program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${mu}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        se == null ? void 0 : se(h), I(h);
      }
      fm(a);
    }, mm = pm;
    function vm(a) {
      try {
        var c = Ye.getStreamFromFD(a);
        return b.close(c), 0;
      } catch (h) {
        if (typeof b > "u" || h.name !== "ErrnoError") throw h;
        return h.errno;
      }
    }
    var gm = (a, c, h, p) => {
      for (var w = 0, P = 0; P < h; P++) {
        var O = ne[c >> 2], D = ne[c + 4 >> 2];
        c += 8;
        var j = b.read(a, De, O, D, p);
        if (j < 0) return -1;
        if (w += j, j < D) break;
      }
      return w;
    };
    function ym(a, c, h, p) {
      try {
        var w = Ye.getStreamFromFD(a), P = gm(w, c, h);
        return ne[p >> 2] = P, 0;
      } catch (O) {
        if (typeof b > "u" || O.name !== "ErrnoError") throw O;
        return O.errno;
      }
    }
    var bm = 9007199254740992, wm = -9007199254740992, km = (a) => a < wm || a > bm ? NaN : Number(a);
    function _m(a, c, h, p) {
      c = km(c);
      try {
        if (isNaN(c)) return 61;
        var w = Ye.getStreamFromFD(a);
        return b.llseek(w, c, h), Ne[p >> 3] = BigInt(w.position), w.getdents && c === 0 && h === 0 && (w.getdents = null), 0;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var Sm = (a, c, h, p) => {
      for (var w = 0, P = 0; P < h; P++) {
        var O = ne[c >> 2], D = ne[c + 4 >> 2];
        c += 8;
        var j = b.write(a, De, O, D, p);
        if (j < 0) return -1;
        if (w += j, j < D) break;
      }
      return w;
    };
    function xm(a, c, h, p) {
      try {
        var w = Ye.getStreamFromFD(a), P = Sm(w, c, h);
        return ne[p >> 2] = P, 0;
      } catch (O) {
        if (typeof b > "u" || O.name !== "ErrnoError") throw O;
        return O.errno;
      }
    }
    var Tm = (...a) => b.createPath(...a), Em = (...a) => b.unlink(...a), Am = (...a) => b.createLazyFile(...a), Mm = (...a) => b.createDevice(...a);
    b.createPreloadedFile = Qe, b.preloadFile = wt, b.staticInit(), va(), bp(), E(mr.length === 5 * 2);
    {
      if (t.noExitRuntime && (Ge = t.noExitRuntime), t.preloadPlugins && (ut = t.preloadPlugins), t.print && (A = t.print), t.printErr && (I = t.printErr), t.wasmBinary && (T = t.wasmBinary), Lm(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, E(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), E(typeof t.read > "u", "Module.read option was removed"), E(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), E(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), E(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), E(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), E(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), E(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), E(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), E(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      z("preInit");
    }
    t.addRunDependency = ct, t.removeRunDependency = Je, t.FS_preloadFile = wt, t.FS_unlink = Em, t.FS_createPath = Tm, t.FS_createDevice = Mm, t.FS = b, t.FS_createDataFile = xt, t.FS_createLazyFile = Am;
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
    Pm.forEach(re);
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
    Cm.forEach(oe);
    function Lm() {
      ye("fetchSettings"), ye("logReadFiles"), ye("loadSplitModule"), ye("onMalloc"), ye("onRealloc"), ye("onFree"), ye("onSbrkGrow");
    }
    var gu = Y("___getTypeName"), Sa = Y("_malloc"), Ur = Y("_free"), xa = Y("_fflush"), Ta = Y("_emscripten_stack_get_end"), yu = Y("_strerror"), bu = Y("_emscripten_stack_init"), Xi = Y("wasmMemory"), Ea = Y("wasmTable");
    function Rm(a) {
      E(typeof a.__getTypeName < "u", "missing Wasm export: __getTypeName"), E(typeof a.malloc < "u", "missing Wasm export: malloc"), E(typeof a.free < "u", "missing Wasm export: free"), E(typeof a.fflush < "u", "missing Wasm export: fflush"), E(typeof a.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), E(typeof a.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), E(typeof a.strerror < "u", "missing Wasm export: strerror"), E(typeof a.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), E(typeof a.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), E(typeof a._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), E(typeof a._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), E(typeof a.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), E(typeof a.memory < "u", "missing Wasm export: memory"), E(typeof a.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), gu = X("__getTypeName", 1), Sa = X("malloc", 1), Ur = X("free", 1), xa = X("fflush", 1), Ta = a.emscripten_stack_get_end, a.emscripten_stack_get_base, yu = X("strerror", 1), bu = a.emscripten_stack_init, a.emscripten_stack_get_free, a._emscripten_stack_restore, a._emscripten_stack_alloc, a.emscripten_stack_get_current, Xi = t.wasmMemory = a.memory, Ea = a.__indirect_function_table;
    }
    var wu = {
      __assert_fail: qt,
      __cxa_throw: dn,
      __syscall_fcntl64: pt,
      __syscall_ioctl: yn,
      __syscall_openat: bn,
      _abort_js: Xt,
      _embind_register_bigint: xr,
      _embind_register_bool: sr,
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
      _embind_register_integer: $p,
      _embind_register_memory_view: Bp,
      _embind_register_std_string: Wp,
      _embind_register_std_wstring: Gp,
      _embind_register_void: Xp,
      _emval_create_invoker: em,
      _emval_decref: wa,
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
      bu(), F();
    }
    function Aa() {
      if (fe > 0) {
        Ie = Aa;
        return;
      }
      if (Im(), ge(), fe > 0) {
        Ie = Aa;
        return;
      }
      function a() {
        var _a3;
        E(!ku), ku = true, t.calledRun = true, !C && (_e3(), K == null ? void 0 : K(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), z("onRuntimeInitialized"), E(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Ce());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), a();
      }, 1)) : a(), $();
    }
    function Om() {
      var _a3;
      var a = A, c = I, h = false;
      A = I = (j) => {
        h = true;
      };
      try {
        xa(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = b.analyzePath("/dev/" + p);
          if (!w) return;
          var P = w.object, O = P.rdev, D = gn.ttys[O];
          ((_a3 = D == null ? void 0 : D.output) == null ? void 0 : _a3.length) && (h = true);
        }
      } catch {
      }
      A = a, I = c, h && st("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ws;
    ws = await le(), Aa(), ve ? e = t : e = new Promise((a, c) => {
      K = a, se = c;
    });
    for (const a of Object.keys(t)) a in n || Object.defineProperty(n, a, {
      configurable: true,
      get() {
        Se(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const nr = (n) => n;
  function yl(n) {
    return true;
  }
  let Qi = null;
  function hv() {
    return Qi || (Qi = dv({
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
  let Rr = null, Jn = null;
  const Oa = "__MICROPOLIS_SINGLETON__";
  function wc() {
    const n = globalThis;
    return n[Oa] || (n[Oa] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Oa];
  }
  async function fv() {
    const n = wc();
    return n.engine ? (Rr = n.engine, Rr) : Rr ? (n.engine = Rr, Rr) : (Rr = await hv(), n.engine = Rr, Rr);
  }
  class pv {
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
      __publicField(this, "speed", Vs(Qo));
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
      if (this.disposed = false, this.micropolisengine = await fv(), this.micropolisengine === null) {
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
  async function mv(n, e) {
    const t = wc();
    if (t.simulator && (Jn = t.simulator), Jn ? Jn.registerRenderCallback(e || (() => {
    })) : (Jn = new pv(), await Jn.initialize(n, e), Jn.registerRenderCallback(e || (() => {
    })), Jn.loadDefaultCityOnce(), Jn.micropolis.enableDisasters = true, Jn.setSpeed(Jn.speed), Jn.setPaused(false), t.simulator = Jn), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      Jn.setPaused(false);
    } catch {
    }
    return Jn;
  }
  function vv(n) {
    const e = wc();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const gv = {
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
    return n < 0 ? "" : n === kc ? `You have started playing ${th || "your city"}.` : gv[n] ?? `City message #${n}`;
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
  ]), yv = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), br = [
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
  function bv() {
    var _a;
    try {
      const n = Number((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(sh));
      return Number.isInteger(n) && n >= 0 && n < br.length ? n : 0;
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
  let ln = ee(null);
  function Nn() {
    var _a;
    const n = (_a = i(ln)) == null ? void 0 : _a.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Co = ee(0), ls = ee(0), cs = ee(0), Ti = ee(""), bl = ee(""), wl = ee(0), kl = ee(0), _l = ee(0), Lo = ee(0), Ro = ee(0), Io = ee(1), pi = ee(false), Fa = ee(Ht(Qo)), Sl = ee(0), Na = ee(0), Oo = ee(0), Bn = ee(0), Mu = ee(0), Pu = ee(Ht({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Fo = ee(0), yo = ee(0), xl = ee(0), Tl = ee(-1), El = ee(0), Al = ee(0), Ml = ee(false), Pl = ee(false), ai = ee(false), bo = ee(Ht({
    visible: false
  })), Cl = ee(0), Ll = ee(0), Rl = ee(0);
  function sn() {
    var _a, _b2;
    const n = (_a = i(ln)) == null ? void 0 : _a.micropolis;
    n && (L(Co, n.totalFunds, true), L(ls, n.cityYear, true), L(cs, n.cityMonth, true), L(Ti, n.cityName, true), nh(i(Ti)), L(bl, n.cityFileName, true), L(Lo, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), L(Ro, n.simSpeed, true), L(Io, n.simPasses, true), L(pi, n.simPaused, true), L(Oo, n.cityTax, true), L(Cl, n.cityPop, true), L(Ll, n.cityScore, true), L(Rl, n.cityTime, true));
  }
  let Da = null, No = ee(null), ih = null, oh = null, Il = null;
  const Ol = /* @__PURE__ */ new Set();
  let Fl = false;
  function $a() {
    Fl = true;
    for (const n of Ol) try {
      n();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const Nl = /* @__PURE__ */ new Set();
  let Dl = ee(Ht({
    strength: 0,
    at: 0
  }));
  const Cu = 2e3;
  let rs = Ht([]);
  class wv {
    autoGoto(e, t, r, s, o) {
      var _a;
      (_a = i(No)) == null ? void 0 : _a(r, s, true);
    }
    didGenerateMap(e, t, r) {
      sn(), tn(Bn), $a();
    }
    didLoadCity(e, t, r) {
      sn(), tn(Bn), $a();
    }
    didLoadScenario(e, t, r, s) {
      sn(), $a();
    }
    didLoseGame(e, t) {
      sn();
    }
    didSaveCity(e, t, r) {
      sn();
    }
    didTool(e, t, r, s, o) {
      tn(Bn);
    }
    didWinGame(e, t) {
      sn();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, s, o, l) {
      ih == null ? void 0 : ih(r, s, o, l);
    }
    newGame(e, t) {
      sn(), tn(Bn);
    }
    saveCityAs(e, t, r) {
      sn();
    }
    sendMessage(e, t, r, s, o, l, u) {
      var _a, _b2, _c2;
      L(Tl, r, true), L(El, s, true), L(Al, o, true), L(Ml, l, true), L(Pl, u, true);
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
        s >= 0 && o >= 0 && rh.has(r) && ((_b2 = (_a = i(ln)) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = i(No)) == null ? void 0 : _c2(s, o, true)), rs.length > Cu && rs.splice(0, rs.length - Cu);
      }
    }
    showBudgetAndWait(e, t) {
      L(ai, true), tn(Fo), oh == null ? void 0 : oh();
    }
    showZoneStatus(e, t, r, s, o, l, u, d, f, m) {
      L(bo, {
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
      tn(Bn), L(Dl, {
        strength: r,
        at: performance.now()
      }, true), Il == null ? void 0 : Il(r);
    }
    startGame(e, t) {
      sn();
    }
    startScenario(e, t, r) {
      sn();
    }
    updateBudget(e, t) {
      tn(Fo);
    }
    updateCityName(e, t, r) {
      L(Ti, r, true), nh(r);
    }
    updateDate(e, t, r, s) {
      L(ls, r, true), L(cs, s, true), Fl && (Fl = false, this.sendMessage(e, t, kc, 60, 50, false, true));
    }
    updateDemand(e, t, r, s, o) {
      L(wl, r, true), L(kl, s, true), L(_l, o, true);
    }
    updateEvaluation(e, t) {
      tn(yo);
    }
    updateFunds(e, t, r) {
      L(Co, r, true);
    }
    updateGameLevel(e, t, r) {
      L(Lo, r, true);
    }
    updateHistory(e, t) {
      tn(xl);
    }
    updateMap(e, t) {
      tn(Bn);
    }
    updateOptions(e, t) {
      tn(Sl), sn();
    }
    updatePasses(e, t, r) {
      L(Io, r, true);
    }
    updatePaused(e, t, r) {
      L(pi, r, true);
    }
    updateSpeed(e, t, r) {
      L(Ro, r, true);
    }
    updateTaxRate(e, t, r) {
      L(Oo, r, true);
    }
    delete() {
    }
  }
  const kv = new wv();
  function _v() {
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
  function Ba(n, e) {
    const t = ah();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const ue = {
    get engineCallback() {
      return kv;
    },
    attach(n) {
      var _a;
      L(ln, n, true), n.onPausedChange = (e) => {
        L(pi, e, true);
      }, n.onSpeedChange = (e) => {
        L(Fa, e.id, true);
      }, n.onTileSetChange = (e) => {
        L(Na, e, true), _c(e);
      }, L(Na, n.tileSet ?? 0, true), L(Fa, ((_a = n.speed) == null ? void 0 : _a.id) ?? Qo, true), sn();
    },
    detach() {
      i(ln) && (i(ln).onPausedChange = null, i(ln).onSpeedChange = null, i(ln).onTileSetChange = null), L(ln, null);
    },
    syncFromEngine: sn,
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
      tileLinearIndex: Ba,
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
      scalars: _v,
      tile(n, e) {
        var _a;
        const t = (_a = i(ln)) == null ? void 0 : _a.micropolis;
        return !t || Ba(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = Nn();
        Ba(n, e) !== null && (r.setTile(n, e, t), tn(Bn));
      },
      setFunds(n) {
        Nn().setFunds(n), sn();
      },
      setCityTax(n) {
        Nn().setCityTax(n), sn();
      },
      setPasses(n) {
        Nn().setPasses(n), sn();
      },
      setSpeed(n) {
        Nn().setSpeed(n), sn();
      },
      setGameLevel(n) {
        Nn().setGameLevel(n), sn();
      },
      pause() {
        Nn().pause(), sn();
      },
      resume() {
        Nn().resume(), sn();
      },
      doTool(n, e, t) {
        const r = Nn().doTool(n, e, t);
        return tn(Bn), r;
      },
      loadCity(n) {
        const e = Nn().loadCity(n);
        return sn(), tn(Bn), e;
      },
      generateSomeRandomCity() {
        Nn().generateSomeRandomCity(), sn(), tn(Bn);
      },
      clearMap() {
        Nn().clearMap(), sn(), tn(Bn);
      },
      generateMap(n) {
        Nn().generateMap(n), sn(), tn(Bn);
      },
      updateMaps() {
        Nn().updateMaps(), tn(Bn);
      },
      updateEvaluation() {
        Nn().updateEvaluation(), tn(yo);
      },
      updateFundsFromEngine() {
        Nn().updateFunds(), sn();
      },
      doBudget() {
        Nn().doBudget(), sn(), L(ai, false);
      },
      setAutoBudget(n) {
        Nn().setAutoBudget(n), sn();
      },
      bumpMap() {
        tn(Bn);
      }
    },
    registerMapPan(n) {
      L(No, n, true);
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
      tn(Bn), L(Dl, {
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
      (_a = i(No)) == null ? void 0 : _a(n, e, t);
    },
    registerSound(n) {
      ih = n;
    },
    clearBudgetModalRequest() {
      L(ai, false);
    },
    clearZoneStatus() {
      L(bo, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return i(ln);
    },
    get totalFunds() {
      return i(Co);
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
      return i(Lo);
    },
    get simSpeed() {
      return i(Ro);
    },
    get simPasses() {
      return i(Io);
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
      return i(Oo);
    },
    get mapRevision() {
      return i(Bn);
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
      L(Pu, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return i(Fo);
    },
    get evaluationRevision() {
      return i(yo);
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
      return i(bo);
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
        totalFunds: i(Co),
        cityYear: i(ls),
        cityMonth: i(cs),
        cityName: i(Ti),
        cityFileName: i(bl),
        demandR: i(wl),
        demandC: i(kl),
        demandI: i(_l),
        gameLevel: i(Lo),
        simSpeed: i(Ro),
        simPasses: i(Io),
        simPaused: i(pi),
        cityTax: i(Oo),
        mapRevision: i(Bn),
        budgetRevision: i(Fo),
        evaluationRevision: i(yo),
        historyRevision: i(xl),
        messageIndex: i(Tl),
        messageX: i(El),
        messageY: i(Al),
        messagePicture: i(Ml),
        messageImportant: i(Pl),
        budgetModalRequested: i(ai),
        zoneStatus: i(bo),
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
  class Sv {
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
  const xv = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Tv(n) {
    return xv.includes(n);
  }
  function Ev(n) {
    return n ? Object.keys(n).filter((e) => !Tv(e)) : [];
  }
  function Av(n) {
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
  function Mv(n, e) {
    return Av({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...Pv(n),
      ...e
    });
  }
  function Pv(n) {
    if (!n) return {};
    const e = {};
    for (const t of Ev(n)) e[t] = n[t];
    return e;
  }
  function Cv(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, s] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(s)) && (n.values[r] = s, t = true);
    }
    for (const [r, s] of Object.entries(e.propUpdates ?? {})) {
      const o = Mv(n.values[r], s), l = n.values[r];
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
  function Lv(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Rv(n, e, t) {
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
      __publicField(this, "viewport", new Sv());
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = s, this.mapWidth = o, this.mapHeight = l, this.atlasTileWidth = u, this.atlasTileHeight = d, this.tileLayers = f.map((m) => Rv(m, u, d)), this.tileTextureURLs = this.tileLayers.map((m) => m.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  const Zs = 24, Iv = [
    1,
    1,
    1,
    1
  ], Wa = "", Ov = `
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
  class Fv {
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
        code: Ov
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
        const _ = y.sheetUrl ?? Wa, M = this.sheet(_);
        if (typeof M == "string") continue;
        const v = _ !== Wa;
        let A = v ? y.srcX ?? 0 : 0, I = v ? y.srcY ?? 0 : 0, T = v ? y.srcW ?? M.width : 1, C = v ? y.srcH ?? M.height : 1;
        y.flipX && ([A, T] = [
          A + T,
          -T
        ]), y.flipY && ([I, C] = [
          I + C,
          -C
        ]);
        const E = y.color ?? Iv, R = f * Zs;
        u.set([
          y.x,
          y.y,
          y.w,
          y.h,
          A,
          I,
          T,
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
    return Nv(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Nv(n) {
    for (let s = 3; s < n.length; s += 4) if (n[s] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let s = 0; s < n.length; s += 4) n[s] === e && n[s + 1] === t && n[s + 2] === r && (n[s + 3] = 0);
  }
  function wo(n) {
    return `rgba(${Math.round(n[0] * 255)},${Math.round(n[1] * 255)},${Math.round(n[2] * 255)},${n[3]})`;
  }
  function Dv(n) {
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
        e.globalAlpha = s, r.sheetUrl ? this.drawSheetQuad(e, r) : r.dash && r.color2 ? this.drawDashedQuad(e, r) : (e.fillStyle = wo(r.color ?? [
          1,
          1,
          1,
          1
        ]), e.fillRect(r.x, r.y, r.w, r.h)), e.restore();
      }
    }
    drawFrames(e, t, r) {
      for (const s of t) Uv(e, s, r);
    }
    drawSheetQuad(e, t) {
      const r = this.sheet(t.sheetUrl);
      if (typeof r == "string") return;
      const s = t.srcX ?? 0, o = t.srcY ?? 0, l = t.srcW ?? r.width, u = t.srcH ?? r.height;
      let d = r, f = s, m = o;
      const g = t.color;
      if (!Dv(g)) {
        const y = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (y.width < l || y.height < u) && (y.width = Math.max(y.width, l), y.height = Math.max(y.height, u));
        const _ = y.getContext("2d");
        _.globalCompositeOperation = "copy", _.drawImage(r, s, o, l, u, 0, 0, l, u), _.globalCompositeOperation = "multiply", _.fillStyle = wo([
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
      Bv(Math.ceil(o), f, (m, g, y) => {
        e.fillStyle = wo(y), r ? e.fillRect(t.x, t.y + m, t.w, g) : e.fillRect(t.x + m, t.y, g, t.h);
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
  function Bv(n, e, t) {
    let r = 0;
    for (; r < n; ) {
      const s = e(r);
      let o = r + 1;
      for (; o < n && e(o) === s; ) o++;
      t(r, o - r, s), r = o;
    }
  }
  function Uv(n, e, t) {
    const { l: r, t: s, r: o, b: l } = e, u = e.inner, d = e.code, f = e.outer, m = u + d + f;
    if (m <= 0) return;
    const g = u + d, y = r - g, _ = s - g, M = o + g, v = l + g, A = M - y, I = v - _, T = (e.march ?? 0) * t, C = ($, z) => {
      const Y = $ + 0.5, ye = z + 0.5, ke = Math.floor(Math.max(r - Y, Y - o, s - ye, ye - l));
      if (ke < 0 || ke >= m) return null;
      const re = ye < s, oe = ye > l, K = !re && !oe && Y < r, se = re || K;
      if (ke < u) return se ? e.innerTL : e.innerBR;
      if (ke < g) {
        if (e.dash <= 0) return e.code1;
        let ve;
        re ? ve = Y - y : !K && !oe ? ve = A + (ye - _) : oe ? ve = A + I + (M - Y) : ve = 2 * A + I + (v - ye);
        const Z = Math.floor((ve - T) / e.dash);
        return Z - 2 * Math.floor(Z / 2) > 0.5 ? e.code2 : e.code1;
      }
      return se ? e.outerTL : e.outerBR;
    }, E = ($, z, Y, ye, ke) => {
      !ye || ye[3] <= 0 || (n.fillStyle = wo(ye), ke ? n.fillRect($, z, 1, Y) : n.fillRect($, z, Y, 1));
    }, R = ($) => {
      const z = r - m;
      let Y = 0;
      const ye = o - r + 2 * m;
      for (; Y < ye; ) {
        const ke = C(z + Y, $);
        let re = Y + 1;
        for (; re < ye && C(z + re, $) === ke; ) re++;
        E(z + Y, $, re - Y, ke, false), Y = re;
      }
    };
    for (let $ = s - m; $ < s; $++) R($);
    for (let $ = l; $ < l + m; $++) R($);
    const F = ($) => {
      let z = 0;
      const Y = l - s;
      for (; z < Y; ) {
        const ye = C($, s + z);
        let ke = z + 1;
        for (; ke < Y && C($, s + ke) === ye; ) ke++;
        E($, s + z, ke - z, ye, true), z = ke;
      }
    };
    for (let $ = r - m; $ < r; $++) F($);
    for (let $ = o; $ < o + m; $++) F($);
  }
  function Ac() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Jm,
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
  const Wv = 0.6;
  function Zo(n, e) {
    return n.cursorScale !== "auto" ? Math.max(1, Math.round(n.cursorScale)) : ev(e.devicePixelsPerTile(), n.cursorSteps);
  }
  function Mc(n) {
    return n.show.tileCursors && n.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function Pc(n, e, t) {
    if (!n.show.tileCursors) return [];
    const r = Eu[n.palette] ?? Eu.x11, s = Zo(n, e), o = n.cursorStyle, l = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / Wv);
    return n.tileCursors.map((u) => {
      const [d, f] = e.worldTileToDevice(u.tileX, u.tileY), [m, g] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), y = s + Math.round((u.throb ?? 0) * s * l), _ = Qm(u, r, o.look ?? "bevel");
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
    return n.pointers.flatMap((r) => Zm(r, t));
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
      return Zo(this.overlays, this);
    }
    animating() {
      return Mc(this.overlays);
    }
    async initialize(e, t, r, s, o, l, u, d, f) {
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((m) => m.url ? zv(m) : null));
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
        const s = tv({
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
        const o = nv(s, this.mapData, e, this.mopData), l = new Uint8ClampedArray(o.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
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
  async function zv(n) {
    const e = await jv(n.url), t = document.createElement("canvas");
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
  function jv(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  const Hv = `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`, Vv = `#version 300 es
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
}`, qv = `#version 300 es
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
${Hv}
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
}`, Yv = `#version 300 es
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
}`, Gv = `#version 300 es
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
}`, Xv = `#version 300 es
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
}`, Kv = `#version 300 es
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
}`, ei = 24, Zi = 36, Jv = [
    1,
    1,
    1,
    1
  ], za = "";
  function Qv(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, m = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (m * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: m,
      setsPerTexture: g,
      tileCount: d
    };
  }
  const Zv = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  };
  class $l extends Sc {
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
      await super.initialize(e, t, r, s, o, l, u, d, f), this.context = t, this.gl = t, this.zoom = 1, this.tileImages = await Promise.all(this.tileLayers.map((m) => m.url ? eg(m.url) : null)), this.createResources(), e.addEventListener("webglcontextlost", (m) => {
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
      return Zo(this.overlays, this);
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
      e.pixelStorei(e.UNPACK_ALIGNMENT, 1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.tileProgram = ja(e, Vv, qv), this.quadProgram = ja(e, Yv, Gv), this.frameProgram = ja(e, Xv, Kv), this.vao = e.createVertexArray(), [this.quadVao, this.quadBuffer] = Ou(e, ei / 4), [this.frameVao, this.frameBuffer] = Ou(e, Zi / 4), this.mapTexture = this.createMapTexture(), this.mopTexture = this.createMapTexture(), this.tileLayersGl = this.tileLayers.map((t, r) => {
        const s = this.tileImages[r];
        return s ? {
          layer: t,
          texture: Ha(e, s),
          width: s.width,
          height: s.height,
          info: Qv(t, s.width, s.height)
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
        let _ = y ? f.srcX ?? 0 : 0, M = y ? f.srcY ?? 0 : 0, v = y ? f.srcW ?? g.width : 1, A = y ? f.srcH ?? g.height : 1;
        f.flipX && ([_, v] = [
          _ + v,
          -v
        ]), f.flipY && ([M, A] = [
          M + A,
          -A
        ]);
        const I = f.color ?? Jv, T = d * ei;
        l.set([
          f.x,
          f.y,
          f.w,
          f.h,
          _,
          M,
          v,
          A
        ], T), l.set(I, T + 8), l.set(f.color2 ?? I, T + 12), l.set([
          f.dash ?? 0,
          f.axis === "y" ? 1 : 0,
          f.origin ?? 0,
          f.offset ?? 0
        ], T + 16), l.set([
          f.opacity ?? 1,
          f.rotation ?? 0,
          f.pivotX ?? f.x + f.w / 2,
          f.pivotY ?? f.y + f.h / 2
        ], T + 20);
        const C = u[u.length - 1];
        C && C.texture === g.texture ? C.count++ : u.push({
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
  async function eg(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    });
  }
  const ch = 9, Va = ch * 4, tg = `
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
  class ng {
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
        code: tg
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
  function rg(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, d = n.tileCount ?? u, f = n.tilesPerSet ?? d, m = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), g = Math.max(1, Math.floor(s / (m * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: m,
      setsPerTexture: g,
      tileCount: d
    };
  }
  class Bl extends Sc {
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
        const I = A.error, T = `${((_a = I.constructor) == null ? void 0 : _a.name) ?? "GPUError"}: ${I.message || "(no message)"}`;
        this.errors.report(T), this.fail(T);
      }), y.lost.then((A) => {
        this.destroyed || (console.error(`[WebGPUTileRenderer] device lost (${A.reason}): ${A.message}`), this.fail(`device lost (${A.reason}): ${A.message}`));
      }), y.pushErrorScope("out-of-memory"), y.pushErrorScope("validation"), this.presentationFormat = m.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Fv(this.device, this.presentationFormat), this.frameGpu = new ng(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a;
        return (_a = this.onNeedsRender) == null ? void 0 : _a.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((A) => A.url ? this.loadTileLayer(A) : null));
      const _ = await y.popErrorScope(), M = await y.popErrorScope(), v = _ ?? M;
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
      return Zo(this.overlays, this);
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
      const o = sg(r * 2, 256), l = new Uint8Array(o * s), u = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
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
      const t = await ig(e.url), r = this.device.createTexture({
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
        info: rg(e, t.width, t.height)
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
  function sg(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function ig(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e);
  }
  const ko = [
    "webgpu",
    "webgl",
    "canvas"
  ];
  function uh(n, e = {}) {
    const t = e.prefer ?? ko;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const s = n.getContext("webgpu");
        if (s) return {
          backend: "webgpu",
          renderer: new Bl(),
          context: s,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const s = n.getContext("webgl2", Zv);
        if (s) return {
          backend: "webgl",
          renderer: new $l(),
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
  let dh = ee(Ht([])), hh = ee(Ht([]));
  function og(n) {
    L(hh, n, true);
  }
  function ag(n) {
    L(dh, n, true);
  }
  function Ei() {
    return [
      ...i(hh),
      ...i(dh)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const lg = [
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
  function cg(n, e) {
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
  const ea = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function ug(n, e) {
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
  function dg(n, e = ea) {
    if (e.rampMs <= 0) return 1;
    const t = ug(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const hg = {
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
  function fg(n, e, t, r = ea) {
    const s = dg(e, r), o = r.fullSpeedScreenPxPerSec * s, [l, u] = hg[n];
    return {
      screenDx: l * o * t,
      screenDy: u * o * t
    };
  }
  function pg(n, e, t = ea) {
    let r = 0, s = 0;
    for (const o of Object.keys(n)) {
      const l = n[o];
      if (l == null) continue;
      const u = fg(o, l, e, t);
      r += u.screenDx, s += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: s
    };
  }
  function mg(n, e, t, r = 1, s = 1) {
    const o = n.worldTileToScreenRect(e, t, r, s);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const vg = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function eo(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function gg(n, e, t, r, s = vg) {
    const o = (eo(t - n, s) - eo(n, s)) * s.maxVelocityPxPerSec, l = (eo(r - e, s) - eo(e, s)) * s.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: l
    };
  }
  let Do = null, Nu = false;
  function yg() {
    const n = globalThis;
    return n.AudioContext ?? n.webkitAudioContext;
  }
  function fh() {
    const n = yg();
    if (!n) return null;
    try {
      Do ?? (Do = new n());
    } catch (r) {
      return console.warn("[SamplePlayer] could not make an AudioContext:", r), null;
    }
    const e = Do, t = e.state;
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
  function bg(n = globalThis) {
    const e = () => {
      (Do == null ? void 0 : Do.state) !== "running" && fh();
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
      return Do;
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
  const Ul = "cabinet-voice", $u = [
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
  ], Bu = [
    ...$u.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...$u.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], wg = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Uu = (n) => {
    const e = Bu.findIndex((r) => r.test(n.name)), t = e < 0 ? Bu.length + (wg.test(n.name) ? 1 : 0) : e;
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
  function kg() {
    return Qr(), {
      volume: Vt.volume,
      rate: Vt.rate,
      pitch: Vt.pitch
    };
  }
  function _g(n) {
    Vt.name = n, n ? localStorage.setItem(Ul, n) : localStorage.removeItem(Ul);
  }
  function zl() {
    return Qr(), Vt.voices.find((n) => n.name === Vt.name) ?? Vt.voices[0] ?? null;
  }
  function Vu() {
    return Qr(), Vt.voices.find((n) => n.localService !== false) ?? null;
  }
  const Sg = () => {
    var _a;
    return ((_a = Vt.voices[0]) == null ? void 0 : _a.name) ?? "";
  }, xg = () => {
    var _a;
    return ((_a = mh()) == null ? void 0 : _a.name) ?? "";
  };
  function Tg(n) {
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
  function Eg() {
    return Qr(), Vt.voices.find((n) => n.name === Vt.you) ?? mh();
  }
  function Ai(n, e = zl()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, kg()), t;
  }
  const Ag = (n) => Ai(n, Eg()), Lc = [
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
  ])), Mg = Object.fromEntries(Rc.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function Ic(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function vh(n) {
    return `${n.label} ${Ic(n)}`;
  }
  function Pg(n, e) {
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
  }, Cg = {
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
  function Lg(n, e, t, r) {
    const s = Cg[n];
    if (!s) return false;
    const o = $o(e, t, n);
    for (let l = o.y; l < o.y + o.h; l++) for (let u = o.x; u < o.x + o.w; u++) {
      const d = r(u, l);
      if (d !== null && d >= s[0] && d <= s[1]) return true;
    }
    return false;
  }
  const Rg = (n) => gh[n] ?? 1;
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
  function Ig(n, e, t = false) {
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
  function Og(n, e, t, r, s = false) {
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
  function Fg() {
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
  const on = Ht(Fg()), dr = new ph((n) => nr(`/sounds/${n}.mp3`)), Mi = new ph((n) => nr(`/sounds/${n}.mp3`)), Ng = {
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
  }, Dg = {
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
    return Dg[n] ?? null;
  }
  const Oc = (n) => `tools.${n}.label`;
  function Bg(n) {
    return typeof n.action == "string" && n.action in Oi ? Oc(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const Mr = Ht({
    last: ""
  });
  function Ug() {
    if (!on.speech) {
      Mr.last = "Speech is off";
      return;
    }
    if (on.speechSource === "synth" && !globalThis.speechSynthesis) {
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
  const Wg = 2e3;
  function Fc(n, e, t = 1) {
    if (!on.speech || !e) return;
    Mi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    Dr = r;
    const s = on.speechSource === "custom" && n ? $g(n) : null;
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
    dr.enabled = on.effects, dr.volume = on.volume, Mi.enabled = on.speech;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(yh, JSON.stringify(on));
    } catch {
    }
  }
  function es(n) {
    var _a;
    Object.assign(on, n), wh(), (n.speech === false || n.speechSource) && ((_a = globalThis.speechSynthesis) == null ? void 0 : _a.cancel(), Mi.stopCut());
  }
  function zg() {
    wh(), Qr();
    const n = bg();
    return ue.registerSound((e, t) => {
      dr.play(t.replace("-", ""));
    }), () => {
      n(), ue.registerSound(null);
    };
  }
  function jg(n) {
    const e = Ng[n];
    e && dr.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Hg(n) {
    var _a;
    const e = Oc(n);
    Dr.token === e && Dr.heard && performance.now() - Dr.at < Wg || Fc(e, ((_a = Oi[n]) == null ? void 0 : _a.label) ?? n);
  }
  const qu = 0.6, Vg = 1.8;
  function kh() {
    if (!on.sorry) {
      dr.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = qu * (Vg / qu) ** Math.random();
    dr.play("Sorry", {
      speed: n
    });
  }
  function Bo(n) {
    if (!n) return;
    if (!on.speech) {
      dr.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    Fc(Bg(n), n.submenu && e ? `${e}?` : e, n.disabled ? on.disabledVolume : 1);
  }
  function qg() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Dr = n, Mi.stopCut(), jl("Thank you!", 1, n);
  }
  function Yg() {
    dr.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function Uo() {
    dr.play("bop", {
      volume: 0.6
    });
  }
  function Wo() {
    dr.play("oop", {
      volume: 0.8
    });
  }
  function Gg(n) {
    n <= 0.02 || dr.play("ExplosionLow", {
      volume: Math.min(1, n),
      speed: 0.55 + 0.25 * n
    });
  }
  function Xg() {
    dr.stopAll();
  }
  function Kg(n, e, t = 1) {
    const [r, s] = n, [o, l] = e, u = o - r, d = l - s;
    if (u === 0 && d === 0) return [];
    const f = [];
    if (t <= 1) {
      let g = r, y = s;
      const _ = Math.sign(u), M = Math.sign(d), v = Math.abs(u), A = Math.abs(d);
      let I = 0, T = 0;
      for (; I < v || T < A; ) T >= A || I < v && (I + 0.5) / v < (T + 0.5) / A ? (g += _, I++) : (y += M, T++), f.push([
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
      ], M = f[f.length - 1];
      (!M || M[0] !== _[0] || M[1] !== _[1]) && f.push(_);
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
  class Jg {
    constructor() {
      __privateAdd(this, _e2, ee(null));
      __privateAdd(this, _t3, ee(false));
    }
    get backend() {
      return i(__privateGet(this, _e2));
    }
    set backend(e) {
      L(__privateGet(this, _e2), e, true);
    }
    get forced() {
      return i(__privateGet(this, _t3));
    }
    set forced(e) {
      L(__privateGet(this, _t3), e, true);
    }
  }
  _e2 = new WeakMap();
  _t3 = new WeakMap();
  const mi = new Jg(), Nc = "smoke-puff", Qg = 1, Zg = "airplane", ey = 3, ty = "x11-sprite-plane.png", ny = 48, ry = 48, sy = {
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
    }
  ], oy = {
    schema_version: Qg,
    id: Zg,
    engineType: ey,
    sheet: ty,
    frameWidth: ny,
    frameHeight: ry,
    defaultMeasurements: sy,
    frames: iy
  }, ay = 1, ly = "helicopter", cy = 2, uy = "x11-sprite-chopper.png", dy = 32, hy = 32, fy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
  ], my = {
    schema_version: ay,
    id: ly,
    engineType: cy,
    sheet: uy,
    frameWidth: dy,
    frameHeight: hy,
    defaultMeasurements: fy,
    frames: py
  }, vy = 1, gy = "train", yy = 1, by = "x11-sprite-train.png", wy = 32, ky = 32, _y = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
  ], xy = {
    schema_version: vy,
    id: gy,
    engineType: yy,
    sheet: by,
    frameWidth: wy,
    frameHeight: ky,
    defaultMeasurements: _y,
    frames: Sy
  }, Ty = 1, Ey = "ship", Ay = 4, My = "x11-sprite-ship.png", Py = 48, Cy = 48, Ly = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, Ry = [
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
  ], Iy = {
    schema_version: Ty,
    id: Ey,
    engineType: Ay,
    sheet: My,
    frameWidth: Py,
    frameHeight: Cy,
    defaultMeasurements: Ly,
    frames: Ry
  }, Oy = 1, Fy = "monster", Ny = 5, Dy = "x11-sprite-monster.png", $y = 48, By = 48, Uy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Wy = [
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
  ], zy = {
    schema_version: Oy,
    id: Fy,
    engineType: Ny,
    sheet: Dy,
    frameWidth: $y,
    frameHeight: By,
    defaultMeasurements: Uy,
    frames: Wy
  }, jy = 1, Hy = "tornado", Vy = 6, qy = "x11-sprite-tornado.png", Yy = 48, Gy = 48, Xy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Ky = [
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
  ], Jy = {
    schema_version: jy,
    id: Hy,
    engineType: Vy,
    sheet: qy,
    frameWidth: Yy,
    frameHeight: Gy,
    defaultMeasurements: Xy,
    frames: Ky
  }, Qy = 1, Zy = "explosion", eb = 7, tb = "x11-sprite-explode.png", nb = 48, rb = 48, sb = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, ib = [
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
  ], ob = {
    schema_version: Qy,
    id: Zy,
    engineType: eb,
    sheet: tb,
    frameWidth: nb,
    frameHeight: rb,
    defaultMeasurements: sb,
    frames: ib
  }, ab = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", lb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", cb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", ub = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", db = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, hb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", fb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", pb = {
    "x11-sprite-plane.png": ab,
    "x11-sprite-chopper.png": lb,
    "x11-sprite-train.png": cb,
    "x11-sprite-ship.png": ub,
    "x11-sprite-monster.png": db,
    "x11-sprite-tornado.png": hb,
    "x11-sprite-explode.png": fb
  }, _h = [
    oy,
    my,
    xy,
    Iy,
    zy,
    Jy,
    ob
  ];
  function mb(n) {
    const e = n.sheet ? pb[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const vb = _h.map(mb), gb = Object.fromEntries(_h.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Sh(n, e) {
    return n !== "classic" ? null : vb.find((t) => t.id === e) ?? null;
  }
  function yb(n, e) {
    const t = gb[e];
    return t ? Sh(n, t) : null;
  }
  function bb() {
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
  function wb(n) {
    return n.zoom * n.tileWidth;
  }
  function kb(n) {
    return n.zoom * n.tileHeight;
  }
  function _b(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function qa(n, e) {
    const t = _b(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function ta(n, e) {
    return e === Nc ? bb() : Sh(n, e);
  }
  function Sb(n, e) {
    var _a, _b2;
    const t = ta(e.packId, e.manifestId);
    if (!t) return null;
    const r = wb(n), s = kb(n), o = e.xHot ?? ((_a = qa(t, e.frame).hotspot) == null ? void 0 : _a.x) ?? 0, l = e.yHot ?? ((_b2 = qa(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, d = t.frameWidth * r * u, f = t.frameHeight * s * u, [m, g] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: m - o * r * u,
      y: g - l * s * u,
      w: d,
      h: f
    }, _ = qa(t, e.frame), M = Object.entries(_).map(([v, A]) => ({
      id: v,
      x: y.x + A.x * r * u,
      y: y.y + A.y * s * u
    }));
    return {
      bounds: y,
      attachments: M
    };
  }
  function xb(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Tb(n, e) {
    var _a, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const s of n) {
      const o = ta(s.packId, s.manifestId);
      if (!o) continue;
      const l = o.frames.find((I) => I.index === s.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...l == null ? void 0 : l.measurements
      }, d = s.xHot ?? ((_a = u.hotspot) == null ? void 0 : _a.x) ?? 0, f = s.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, m = t * (s.scale ?? 1), [g, y] = e.worldPixelToDevice(s.worldX, s.worldY), _ = g - d * m, M = y - f * m, v = o.frameWidth * m, A = o.frameHeight * m;
      if (s.manifestId === Nc) {
        r.push({
          x: Math.round(_ + v / 4),
          y: Math.round(M + A / 4),
          w: Math.round(v / 2),
          h: Math.round(A / 2),
          color: xb(s.tint, s.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !l || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(_),
        y: Math.round(M),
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
  const Eb = (n) => n.flag === true || n.type === "boolean";
  function Ab(n, e = []) {
    const t = (r) => {
      const s = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = Eb(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${s}` : s;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function Mb(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function Pb(n, e, t = {}) {
    const r = {};
    for (const s of Object.keys(t)) if (!e.some((o) => o.name === s)) throw new Error(`${n} has no ${s}`);
    for (const s of e) {
      const o = t[s.name];
      if (o == null) {
        if (!s.optional) throw new Error(`${s.name} is missing: ${Ab(n, e)}`);
        continue;
      }
      if (s.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${s.name} is true or false`);
        r[s.name] = o;
      } else if (s.type === "number" || s.type === "integer") {
        const l = typeof o == "number" ? o : Mb(String(o));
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
  class Cb {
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
      const t = Lb(e);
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
        s = Pb(e, r.args, t.args ?? {});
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
        id: Rb(e),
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
  function Lb(n) {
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
  function Rb(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function Ib(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const Ob = /* @__PURE__ */ new Map();
  function na(n) {
    return Ob.set(n.name, n), n;
  }
  na({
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
  na({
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
  na({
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
  na({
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
  function Fb(n, e) {
    return n.subscribe(({ command: t, context: r, result: s }) => {
      r.source === "replay" || (s == null ? void 0 : s.handled) === false || e(xh, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Nb {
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
      return (_a = this.stop) == null ? void 0 : _a.call(this), this.stop = Fb(e, (t, r, ...s) => {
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
      const t = Ib(e, this.timebase, {
        [xh]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const an = new Cb();
  let Th = () => 0;
  function Db(n) {
    Th = n;
  }
  const $b = new Nb(() => Th(), 1).attach(an), Pi = [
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
  ])), Ah = 1023, Bb = 816, Ub = 0, Wb = 2, zb = 20, jb = 48, Ku = 4096, Ju = 8192, Hb = 42;
  function Vb(n, e, t) {
    const r = Math.floor(e.length / t), s = (g) => g === Ub || (g & (Ku | Ju)) === (Ku | Ju), o = (g, y) => {
      if (g < 0 || y < 0 || g >= r || y >= t) return false;
      const _ = e[g * t + y] & Ah;
      return _ >= Wb && _ <= zb;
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
    return n.setTile(f, m, jb), n.floodCount = 30, n.sendMessage(Hb, f, m, true, true), {
      ok: true
    };
  }
  const qb = 5, Yb = 6, Qu = (n, e) => {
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
      make: (n) => Qu(n, qb) ? {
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
        return r.ok || !e ? r : Vb(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Ah) === Bb) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), no)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Qu(n, Yb) ? {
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
  ], zo = [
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
  function Gb(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  const jo = 3, Xb = 9, Mh = 2e3, Ph = (n) => n >= Mh ? Math.min(10, n / 600) : Math.max(0.4, Math.min(1.5, n / 600)), Ch = 10, Kb = 4, Jb = 2;
  let Lh = Ch;
  function Qb(n) {
    Lh = Math.max(3, Math.min(30, n));
  }
  const Rh = (n) => n >= Mh ? Lh : jo, td = (n) => {
    const e = Math.max(0, Math.min(1, n));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function li(n, e = jo) {
    if (n < 0 || n >= e) return 0;
    if (e <= jo) return Math.sin(Math.PI * n / e);
    const t = Math.min(Kb, e * 0.4), r = Math.min(Jb, e * 0.25);
    return Math.min(td(n / t) ** 2, td((e - n) / r));
  }
  function Ih(n, e, t = 0, r = jo) {
    if (n < 0 || n >= r) return null;
    const s = Xb * e * li(n, r), o = 1 + 0.25 * Math.sin(t * 2.399), l = t * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * o * n + l) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * l), d = 0.6 * Math.sin(2 * Math.PI * 11 * o * n + 0.7 + 3 * l) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + l);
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
  function Zb(n, e, t) {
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
  ], Ps = 128, vi = 960, Fh = 10, Ot = {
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
  function ew(n) {
    return ql.add(n), n({
      ...Ot
    }), () => void ql.delete(n);
  }
  const Gn = () => ql.forEach((n) => n({
    ...Ot
  }));
  function tw(n, e) {
    var _a;
    const t = n == null ? void 0 : n.micropolis;
    t && (Ot.melting = t.heatSteps > 0, Ot.rule = t.heatRule === 1 ? "eco" : "melt", Ot.flow = t.heatFlow, Ot.edges = ((_a = Fi.find((r) => r.wrap === t.heatWrap)) == null ? void 0 : _a.id) ?? "wrap", t.heatSteps > 0 && (Ot.steps = t.heatSteps), Gn());
  }
  const ra = (n, e, t) => Math.max(e, Math.min(t, Math.round(n)));
  function nw(n, e) {
    Ot.flow = ra(e, -Ps, Ps), n.micropolis.heatFlow = Ot.flow, Gn();
  }
  function rw(n, e) {
    Ot.edges = e, n.micropolis.heatWrap = Fi.find((t) => t.id === e).wrap, Gn();
  }
  function sw(n, e) {
    Ot.steps = ra(e, 1, Fh), Ot.melting && (n.micropolis.heatSteps = Ot.steps), Gn();
  }
  function iw(n, e, t) {
    Ot.offset = (Math.round(t) % vi + vi) % vi, Ot.melting && e && Nh(n, e, Ot.offset), Gn();
  }
  function Nh(n, e, t) {
    e.tileRotate && n.rotateMapTiles(e.tileRotate), e.tileRotate = t, gi = t ? e : null, t && n.rotateMapTiles(-t), n.render();
  }
  let gi = null;
  function ow(n) {
    gi && (gi.tileRotate = 0), gi = null;
    const e = n == null ? void 0 : n.micropolis;
    e && (e.heatSteps = 0), Ot.melting && (Ot.melting = false, Gn());
  }
  function aw(n, e, t) {
    const r = n.micropolis;
    Ot.rule = e, !Ot.melting && t && Nh(n, t, Ot.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = Ot.flow, r.heatWrap = Fi.find((s) => s.id === Ot.edges).wrap, r.heatSteps = Ot.steps, Ot.melting = true, n.render(), Gn();
  }
  function lw(n, e) {
    const t = n.micropolis;
    (e == null ? void 0 : e.tileRotate) && (n.rotateMapTiles(e.tileRotate), e.tileRotate = 0), gi = null, t.heatSteps = 0, Ot.melting = false, n.render(), Gn();
  }
  const cw = [
    1e4,
    1e5,
    1e6
  ], uw = 2e9;
  function Dh(n, e) {
    const t = n.micropolis, r = Math.max(0, Math.min(uw, Number(t.totalFunds) + Math.round(e)));
    return t.setFunds(r), n.render(), r;
  }
  const dw = 1e4;
  function hw(n, e = Math.random) {
    const t = Dh(n, dw), r = e() < 0.25;
    return r && n.micropolis.makeEarthquake(), {
      funds: t,
      quake: r
    };
  }
  const yi = /* @__PURE__ */ new Set(), Yl = /* @__PURE__ */ new Set();
  function fw(n) {
    return Yl.add(n), () => void Yl.delete(n);
  }
  function pw(n) {
    return yi.add(n), () => void yi.delete(n);
  }
  function mw(n) {
    Ot.quakeEnergy = ra(n, 1, 10), Gn();
  }
  function vw(n) {
    Ot.quakeSeconds = ra(n, 3, 30), Gn();
  }
  let ss = null;
  function gw() {
    ss == null ? void 0 : ss();
  }
  const yw = (n) => 2e3 + 400 * n, nd = 1023, rd = 20, bw = 44, ww = 56, kw = 2048, _w = 4096;
  function Sw(n, e = Math.random, t = setInterval, r = clearInterval, s = () => Date.now()) {
    const o = n.micropolis, l = n.mapData, u = Ot.quakeSeconds, d = 0.3 + 0.7 * (Ot.quakeEnergy - 1) / 9;
    if (Qb(u), Ot.quaking = true, Gn(), o.makeEarthquake(), yi.forEach((T) => T(yw(Ot.quakeEnergy))), !l) {
      const T = setTimeout(() => {
        ss = null, Ot.quaking = false, Gn();
      }, u * 1e3);
      return ss = () => {
        clearTimeout(T), ss = null, Ot.quaking = false, yi.forEach((C) => C(0)), Gn();
      }, 0;
    }
    const f = [];
    for (let T = 0; T < l.length; T++) (l[T] & nd) > rd && f.push(T);
    for (let T = f.length - 1; T > 0; T--) {
      const C = Math.floor(e() * (T + 1));
      [f[T], f[C]] = [
        f[C],
        f[T]
      ];
    }
    const m = 0.05, g = Array.from({
      length: Math.ceil(u / m)
    }, (T, C) => li(C * m, u)).reduce((T, C) => T + C, 0), y = (T) => {
      let C = 0;
      for (let E = 0; E * m < Math.min(T, u); E++) C += li(E * m, u);
      return d * (T >= u ? 1 : C / g);
    }, _ = s();
    let M = 0, v = -1, A;
    return ss = () => {
      r(A), ss = null, Ot.quaking = false, yi.forEach((T) => T(0)), Gn();
    }, A = t(() => {
      const T = (s() - _) / 1e3;
      if (T - v >= 0.8 && T < u) {
        v = T;
        const E = li(T, u);
        Yl.forEach((R) => R(E));
      }
      const C = Math.floor(f.length * y(T));
      for (; M < C; M++) {
        const E = f[M];
        if ((l[E] & nd) <= rd) continue;
        const R = e() < 0.15 + 0.3 * li(T, u);
        l[E] = R ? ww + Math.floor(e() * 8) | kw : bw + Math.floor(e() * 4) | _w;
      }
      n.syncMapViews(), n.render(), T >= u && (r(A), ss = null, Ot.quaking = false, Gn());
    }, 100), Math.floor(f.length * d);
  }
  let Ga = false;
  function xw() {
    if (!Ga) {
      if (an.get("sim.toggle-pause")) {
        Ga = true;
        return;
      }
      an.registerAll(Tw()), Ga = true;
    }
  }
  function Tw() {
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
        enabled: In,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, s = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, l = t.WORLD_H, u = Lg(r.tool, r.x, r.y, (g, y) => g < 0 || y < 0 || g >= o || y >= l ? null : e.getTile(g, y) & 1023), d = e.doTool(Pg(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = Og(t, d, r.tool, s, u);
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
      ...wr.map((n) => ({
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
        enabled: In,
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
        enabled: In,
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
            oneOf: zo.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: In,
        run: (n) => {
          var _a;
          const e = (_a = n.simulator) == null ? void 0 : _a.micropolis, t = n.args, r = zo.find((s) => s.label.toLowerCase() === t.level);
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
        enabled: In,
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
          n && n.setTileSet((n.tileSet + 1) % br.length);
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
          n && n.setTileSet((n.tileSet + br.length - 1) % br.length);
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
            oneOf: br.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Xa,
        run: (n) => {
          const e = br.findIndex((t) => t.id === n.args.set);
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
        enabled: In,
        run: (n) => aw(n.simulator, n.args.rule, n.tileRenderer)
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
        enabled: In,
        run: (n) => lw(n.simulator, n.tileRenderer)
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
        enabled: In,
        run: (n) => iw(n.simulator, n.tileRenderer, n.args.offset)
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
        enabled: In,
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
        enabled: In,
        run: (n) => {
          const e = hw(n.simulator);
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
        enabled: In,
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
        enabled: In,
        run: (n) => ({
          handled: true,
          message: `${Sw(n.simulator).toLocaleString()} tiles going`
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
        enabled: In,
        run: () => (gw(), {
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
        enabled: In,
        run: (n) => mw(n.args.energy)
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
        enabled: In,
        run: (n) => vw(n.args.seconds)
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
        enabled: In,
        run: (n) => nw(n.simulator, n.args.flow)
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
        enabled: In,
        run: (n) => rw(n.simulator, n.args.edges)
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
        enabled: In,
        run: (n) => sw(n.simulator, n.args.steps)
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
        enabled: In,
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
        enabled: In,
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
  function In(n) {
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
  let so = ee("road"), Ss = ee(null), Ka = ee(null), Ja = ee(0), ti = ee(0);
  const Gt = {
    get activeToolId() {
      return i(so);
    },
    get toolRevision() {
      return i(Ja);
    },
    setActiveTool(n) {
      var _a;
      ((_a = Oi[n]) == null ? void 0 : _a.disabled) || i(so) !== n && (i(so) === "query" && ue.clearZoneStatus(), L(so, n, true), L(Ka, null), L(Ja, i(Ja) + 1), Hg(n));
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
        i(Ss) !== null && (L(Ss, null), L(ti, i(ti) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a = i(Ss)) == null ? void 0 : _a[0]) === e && ((_b2 = i(Ss)) == null ? void 0 : _b2[1]) === t || (L(Ss, [
        e,
        t
      ], true), L(ti, i(ti) + 1));
    },
    get lastToolFeedback() {
      return i(Ka);
    },
    setLastToolFeedback(n) {
      L(Ka, n, true);
    }
  }, $h = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var Ew = q('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>'), Aw = q('<div class="renderer-problem svelte-1ogsnyu" role="alert"> </div>'), Mw = q("<!> <!>", 1);
  function Pw(n, e) {
    Et(e, true);
    const t = {
      ...ea
    }, r = [
      {
        url: $h,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], s = 16, o = 16;
    let l = ee(null);
    const u = new xc("TileView.svelte:");
    let d = null, f = ee(null);
    function m(N) {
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
      return N.addEventListener("wheel", Mt, {
        passive: false
      }), {
        destroy: () => N.removeEventListener("wheel", Mt)
      };
    }
    let y = ee(0), _ = null, M = null, v = null, A = false, I = false, T = ee(false), C = ee(null), E = null, R = false, F = false, $ = ee(false);
    function z(N) {
      return N instanceof Bl || N instanceof $l || N instanceof lh ? N : null;
    }
    let Y = true, ye = 0, ke = null, re = false, oe = null;
    function K(N, V) {
      if (!re || !oe) return [
        N,
        V
      ];
      const be = N - oe[0], Me = V - oe[1];
      return Math.abs(be) >= Math.abs(Me) ? [
        N,
        oe[1]
      ] : [
        oe[0],
        V
      ];
    }
    function se(N) {
      if (!re || !_e3) return N;
      const V = N[0] - _e3[0], be = N[1] - _e3[1];
      return Math.abs(V) >= Math.abs(be) ? [
        N[0],
        _e3[1]
      ] : [
        _e3[0],
        N[1]
      ];
    }
    let ve = ee(false), Z = [
      0,
      0
    ], ge = [
      0,
      0
    ], _e3 = [
      0,
      0
    ], Ce = false, Se = false, X = false, me = false, Te = false, G = false, H = 0.05, Ee = null, He = 1e3 / 60, et = [], le = null, B = 0;
    const pe = {};
    let J = null, Ne = null, De = "";
    function bt(N) {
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
    function ce(N) {
      !v || !i(T) || !E || (jr(v, false), Z = bt(N), re = N.ctrlKey, N.shiftKey !== i(ve) && L(ve, N.shiftKey, true), Gb(v, E, se(Z)), $t(), ft(), Ue());
    }
    let we = 0, ne = 0;
    function Ve() {
      if (!i(l)) return {
        vx: 0,
        vy: 0
      };
      const N = i(l).getBoundingClientRect();
      return gg(Z[0], Z[1], N.width, N.height);
    }
    function Ue() {
      if (we || !(R || i(T)) || !v) return;
      const N = Ve();
      !N.vx && !N.vy || (ne = performance.now(), we = requestAnimationFrame(We));
    }
    function We(N) {
      if (we = 0, !(R || i(T)) || !v) return;
      const V = Ve();
      if (re && i(T) && _e3 && (Math.abs(Z[0] - _e3[0]) >= Math.abs(Z[1] - _e3[1]) ? V.vy = 0 : V.vx = 0), !V.vx && !V.vy) return;
      const be = Math.min(0.05, Math.max(0, (N - ne) / 1e3));
      ne = N, jr(v, false);
      const Me = Es(v);
      if (Me > 0) {
        const mt = i(T) ? -1 : 1;
        v.panBy(mt * V.vx * be / Me, mt * V.vy * be / Me), i(T) ? E = v.viewport.screenToWorldTile(Z) : (ge = St(), Gt.setHoverTile(ge), Qe(ge[0], ge[1])), $t(), ft();
      }
      we = requestAnimationFrame(We);
    }
    function lt(N) {
      i(T) && (N && i(C) !== null && N.button !== i(C) || (L(T, false), L(C, null), E = null, window.removeEventListener("mousemove", ce), window.removeEventListener("mouseup", lt), ft()));
    }
    function at() {
      window.addEventListener("mousemove", ce), window.addEventListener("mouseup", lt);
    }
    function ae() {
      return {
        source: "keyboard",
        simulator: J,
        tileRenderer: v,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Pe() {
      return Ce || Se || X || me;
    }
    function Ge(N) {
      const V = {};
      return Ce && pe.left != null && (V.left = N - pe.left), Se && pe.right != null && (V.right = N - pe.right), X && pe.up != null && (V.up = N - pe.up), me && pe.down != null && (V.down = N - pe.down), V;
    }
    function tt(N, V = performance.now()) {
      if (!v || !J || N <= 0) return false;
      const be = Ge(V);
      if (Object.keys(be).length === 0) return false;
      jr(v, false);
      const Me = Es(v);
      if (Me <= 0) return false;
      const { screenDx: mt, screenDy: it } = pg(be, N, t);
      return mt === 0 && it === 0 ? false : (v.panBy(mt / Me, it / Me), $t(), ft(), true);
    }
    function st(N) {
      if (!Pe() || !v || !J) {
        le = null, B = 0;
        return;
      }
      le = requestAnimationFrame(st);
      const V = B;
      B = N, !(V <= 0) && tt(Math.min((N - V) / 1e3, 0.05), N);
    }
    function Ft() {
      typeof window > "u" || le === null && (B = 0, le = requestAnimationFrame(st));
    }
    function Fe() {
      le !== null && typeof window < "u" && (cancelAnimationFrame(le), le = null), B = 0;
    }
    function Re(N) {
      Ut();
      const V = performance.now();
      pe[N] = V, tt(1 / 60, V), Ft();
    }
    function vt(N) {
      delete pe[N], Pe() || Fe();
    }
    function qt(N) {
      et.indexOf(N) < 0 && et.push(N), Ee === null && (Ee = setInterval(dn, He));
    }
    function Lt(N) {
      N === null ? et = [] : et.indexOf(N) >= 0 && et.splice(et.indexOf(N), 1), et.length === 0 && Ee !== null && (clearInterval(Ee), Ee = null);
    }
    function dn() {
      if (!v || !J) return;
      const N = ae();
      Te && an.dispatch("view.zoom-in", N), G && an.dispatch("view.zoom-out", N);
    }
    function $t() {
      const N = v == null ? void 0 : v.viewport;
      if (!N) return;
      const V = `${N.panX},${N.panY},${N.zoom},${N.screenWidth},${N.screenHeight},${N.screenZoomFactor}`;
      if (V === De) return;
      De = V;
      const be = v ? Es(v) : 0;
      be > 0 && ue.setMapView(N.panX, N.panY, N.screenWidth / be, N.screenHeight / be), ue.bumpMapCameraRevision();
    }
    xw(), Tt(() => {
      ue.mapRevision, I && v && ft();
    });
    async function nn(N) {
      var _a, _b2;
      const V = J == null ? void 0 : J.micropolisengine;
      if (!V || !J) return null;
      let be = [
        ...N
      ];
      for (; be.length && i(l); ) {
        const Me = uh(i(l), {
          prefer: be
        });
        if (Me == null) {
          console.warn(`TileView.svelte: this browser offers none of ${be.join(", ")}`);
          break;
        }
        try {
          return await Me.renderer.initialize(i(l), Me.context, J.mapData, J.mopData, V.WORLD_W, V.WORLD_H, s, o, r), {
            renderer: Me.renderer,
            backend: Me.backend,
            webglContext: Me.webglContext
          };
        } catch (mt) {
          const it = be.slice(be.indexOf(Me.backend) + 1);
          console.warn(`TileView.svelte: the ${Me.backend} renderer did not start${it.length ? `, trying ${it[0]}` : ""}:`, mt), (_b2 = (_a = Me.renderer).destroy) == null ? void 0 : _b2.call(_a), be = it, L(y, i(y) + 1), await xi();
        }
      }
      return null;
    }
    function ht(N, V, be) {
      v = N, M = V, _ = be, console.log(`TileView.svelte: using ${V} tile renderer`), mi.backend = V, mi.forced = d !== null, N.zoomMin = 1 / 64;
      const Me = z(N);
      Me && (Me.onNeedsRender = () => ft()), (N instanceof Bl || N instanceof $l) && (N.onFailure = (mt) => void hn(N, V, mt), N.failure !== null && hn(N, V, N.failure)), J && an.setDefaultContext({
        simulator: J,
        tileRenderer: N
      });
    }
    let xn = false;
    async function hn(N, V, be) {
      var _a;
      if (!(xn || N !== v)) {
        xn = true;
        try {
          const Me = Je(), mt = N.tileLayer;
          I = false, v = null, (_a = N.destroy) == null ? void 0 : _a.call(N);
          const it = d ? [] : ko.slice(ko.indexOf(V) + 1);
          if (console.warn(`TileView.svelte: the ${V} renderer failed (${be})${it.length ? `; moving to ${it[0]}` : ""}`), !it.length) {
            L(f, `The ${V} renderer stopped working: ${be}`);
            return;
          }
          L(y, i(y) + 1), await xi();
          const Jt = await nn(it);
          if (!Jt) {
            L(f, `The ${V} renderer stopped working, and no other would start. (${be})`), console.error(`TileView.svelte: no renderer would start after ${V} failed`);
            return;
          }
          ht(Jt.renderer, Jt.backend, Jt.webglContext), Jt.renderer.tileLayer = mt, Me && (Jt.renderer.zoomTo(Me.zoom), Jt.renderer.panTo(Me.panX, Me.panY)), I = true, Pt(), ft(), Ze();
        } finally {
          xn = false;
        }
      }
    }
    async function Tn(N) {
      var _a;
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", N), J = N;
      const V = N;
      if (Db(() => V.ticks), !J || !i(l)) return;
      if (A && v) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Pt();
        return;
      }
      if (i(l) == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const be = m(new URLSearchParams(location.search).get("renderer"));
      d = be;
      const Me = be ? [
        be
      ] : ko, mt = new URLSearchParams(location.search), it = (wn, $n) => {
        if (!mt.has(wn)) return $n;
        const ir = mt.get(wn);
        return ir !== "0" && ir !== "off" && ir !== "false";
      }, Jt = it("pointer", true), Dt = it("ghost", false);
      Y = it("ants", true);
      const Qt = J.micropolisengine;
      if (!Qt) return;
      const Zt = await nn(Me);
      if (!Zt || !i(l)) {
        const wn = be ? `?renderer=${be} was asked for, and this browser can't run it.` : "This browser offers none of WebGPU, WebGL 2 or a 2D canvas.";
        console.error(`TileView.svelte: no map renderer: ${wn}`), L(f, wn, true);
        return;
      }
      if (ht(Zt.renderer, Zt.backend, Zt.webglContext), L($, Jt && z(Zt.renderer) !== null, true), Dt) {
        const wn = Math.floor(Qt.WORLD_W / 2), $n = Math.floor(Qt.WORLD_H / 2);
        qe = [
          {
            tileX: wn + 3,
            tileY: $n - 1,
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
      if (I = true, Zt.renderer.panTo(Qt.WORLD_W * 0.5, Qt.WORLD_H * 0.5), Zt.renderer.zoomTo(1), Zt.renderer.tileLayer = 0, J.setTileSet(bv()), ue.registerEarthquake((wn) => gn(wn)), ue.registerMapCamera({
        get: Je,
        set: ct
      }), ue.registerMapPan((wn, $n, ir) => {
        ir ? pn(wn, $n) : (Ut(), v == null ? void 0 : v.panTo(wn, $n), ft());
      }), A = true, Pt(), Ze(), typeof document < "u") {
        const wn = () => {
          const $n = document.hidden;
          J && J.setPaused($n), $n || requestAnimationFrame(() => {
            Pt(), ft();
          });
        };
        document.addEventListener("visibilitychange", wn);
      }
      const zn = (_a = i(l)) == null ? void 0 : _a.parentElement;
      zn && typeof ResizeObserver < "u" ? (Ne = new ResizeObserver((wn) => {
        requestAnimationFrame(Pt);
      }), Ne.observe(zn), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Pt)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", gt), requestAnimationFrame(Pt));
    }
    function ft() {
      if (!I || !v || !J || !J.syncMapViews()) return;
      v.mapData = J.mapData, v.mopData = J.mopData;
      const N = z(v);
      N && Ke(N);
      try {
        const V = Wn();
        V && (v.panX += V[0], v.panY += V[1]), v.render(), V && (v.panX -= V[0], v.panY -= V[1]), $t(), N && N.animating() && !ye && (ye = requestAnimationFrame(() => {
          ye = 0, ft();
        }));
      } catch (V) {
        u.report(`render failed: ${V instanceof Error ? V.message : String(V)}`);
      }
    }
    let fn = 0, Mn = 0, En = 0, Un = 0;
    function gn(N = 600) {
      if (N <= 0) {
        fn = 0;
        return;
      }
      fn = performance.now(), Mn = Ph(N), En = Rh(N), Un || (Un = requestAnimationFrame(Rt));
    }
    function Rt() {
      Un = 0, v && Gt.hoverTile !== null && !i(T) && (ge = St(), Gt.setHoverTile(ge), R && Qe(ge[0], ge[1])), ft(), performance.now() - fn < En * 1e3 && (Un = requestAnimationFrame(Rt));
    }
    let $e = 0;
    function Ut() {
      $e && cancelAnimationFrame($e), $e = 0;
    }
    function pn(N, V) {
      if (!v) return;
      Ut();
      const be = v.panX, Me = v.panY, mt = Es(v) || 1, it = Math.hypot(N - be, V - Me) * mt / Math.max(1, Math.min(v.viewport.screenWidth, v.viewport.screenHeight)), Jt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(it))), Dt = performance.now(), Qt = () => {
        if (!v) return;
        const Zt = Math.min(1, (performance.now() - Dt) / Jt), zn = Zt < 0.5 ? 4 * Zt * Zt * Zt : 1 - (-2 * Zt + 2) ** 3 / 2;
        v.panTo(be + (N - be) * zn, Me + (V - Me) * zn), ft(), $e = Zt < 1 ? requestAnimationFrame(Qt) : 0;
      };
      $e = requestAnimationFrame(Qt);
    }
    function St() {
      const N = v.viewport.screenToWorldTile(Z), V = Wn();
      return V ? [
        N[0] + V[0],
        N[1] + V[1]
      ] : N;
    }
    function Wn() {
      if (!fn || !v) return null;
      const N = (performance.now() - fn) / 1e3;
      if (N >= En) return fn = 0, null;
      const V = Es(v), be = Ih(N, Mn, 0, En);
      return V <= 0 || !be ? null : [
        be[0] / V,
        be[1] / V
      ];
    }
    let qe = [], Be = [];
    function xt(N, V = []) {
      qe = N, Be = V, ft();
    }
    function W() {
      return i($);
    }
    let fe = false;
    function Ie(N) {
      fe = N, ft();
    }
    function Xe() {
      return z(v) !== null;
    }
    function Ke(N) {
      var _a;
      const V = N.overlays;
      V.sprites = Tb(Ei(), {
        worldPixelToDevice: (Dt, Qt) => N.worldPixelToDevice(Dt, Qt),
        devicePixelsPerTile: () => N.devicePixelsPerTile(),
        tileWidth: s
      });
      const be = qe.map((Dt) => ({
        march: 8,
        ...Dt
      })), Me = Gt.hoverTile, mt = Gt.activeToolId;
      if (Me && !i(T) && !i(ve)) {
        const Dt = $o(Me[0], Me[1], mt), Zt = (((_a = Oi[mt]) == null ? void 0 : _a.cost) ?? 0) > ue.totalFunds ? rv : {};
        V.tileCursors = [
          ...be,
          {
            tileX: Dt.x,
            tileY: Dt.y,
            tilesW: Dt.w,
            tilesH: Dt.h,
            tool: mt,
            pressed: F,
            ...F ? {
              throb: 1
            } : {},
            ...Y ? {
              march: 8
            } : {},
            ...Zt
          }
        ];
      } else V.tileCursors = be;
      const it = N.backingStoreScale(), Jt = Be.map((Dt) => ({
        ...Dt,
        x: Dt.x * it,
        y: Dt.y * it
      }));
      V.pointers = i($) && Me && !fe ? [
        ...Jt,
        {
          x: Z[0] * it,
          y: Z[1] * it,
          shape: i(T) ? "hand" : i(ve) ? "open-hand" : "arrow"
        }
      ] : Jt;
    }
    Tt(() => {
      Ei(), kr(() => {
        z(v) && ft();
      });
    });
    function Je() {
      return v ? {
        panX: v.panX,
        panY: v.panY,
        zoom: v.zoom
      } : null;
    }
    function ct(N) {
      v && (v.zoomTo(N.zoom), v.panTo(N.panX, N.panY), ft());
    }
    function ut() {
      return v && jr(v, false), (v == null ? void 0 : v.viewport) ?? null;
    }
    function Pt() {
      if (!i(l) || !v) return;
      const N = i(l).getBoundingClientRect(), V = N.width, be = N.height, Me = window.devicePixelRatio || 1, mt = Math.round(V * Me), it = Math.round(be * Me);
      if (i(l).width !== mt || i(l).height !== it || mt < 100 || it < 100) {
        const Jt = Math.max(mt, 100), Dt = Math.max(it, 100);
        if (i(l).width = Jt, i(l).height = Dt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${i(l).width}x${i(l).height}`), _ && _.viewport(0, 0, i(l).width, i(l).height), M === "canvas") {
          const Zt = i(l).getContext("2d");
          Zt && (v.context = Zt);
        }
        const Qt = V > 0 ? i(l).width / V : Me;
        v.setScreenSize(V, be, Qt, true), ft();
      } else {
        const Jt = V > 0 ? i(l).width / V : Me;
        v.setScreenSize(V, be, Jt, true), ft();
      }
    }
    function wt(N) {
      Z = bt(N), re = N.ctrlKey, N.shiftKey !== i(ve) && L(ve, N.shiftKey, true), v != null && (jr(v, false), ge = St(), Gt.setHoverTile(ge));
    }
    function Qe(N, V) {
      if (!(J == null ? void 0 : J.micropolis)) return;
      ke || (oe = [
        Math.floor(N),
        Math.floor(V)
      ]);
      const [be, Me] = K(Math.floor(N), Math.floor(V));
      if ((ke == null ? void 0 : ke[0]) === be && ke[1] === Me) return;
      const mt = Gt.activeToolId, it = ke ? Kg(ke, [
        be,
        Me
      ], Rg(mt)) : [
        [
          be,
          Me
        ]
      ];
      if (ke = [
        be,
        Me
      ], !it.length) return;
      const Jt = J;
      (async () => {
        let Dt = false, Qt = null;
        for (const [Zt, zn] of it) {
          const wn = await an.dispatch("tool.apply", {
            source: "pointer",
            simulator: Jt,
            tileRenderer: v,
            args: {
              tool: mt,
              x: Zt,
              y: zn
            }
          });
          wn.message ? Qt = wn.message : wn.handled !== false && (Dt = true);
        }
        Gt.setLastToolFeedback(Dt ? null : Qt), Dt ? jg(mt) : Qt && kh(), ue.poke.bumpMap();
      })();
    }
    function b(N) {
      return N === 1 || N === 2 && !e.onpie;
    }
    function Ye(N) {
      return i(ve) || b(N.button) || N.button === 0 && N.shiftKey;
    }
    function pt(N) {
      if (v) {
        if (Ut(), wt(N), N.button === 2 && e.onpie && !N.shiftKey) {
          N.preventDefault(), e.onpie(N.clientX, N.clientY);
          return;
        }
        if (Ye(N)) {
          N.preventDefault(), jr(v, false), L(T, true), L(C, N.button, true), _e3 = Z, v.panX, v.panY, E = v.viewport.screenToWorldTile(Z), at();
          return;
        }
        N.button === 0 && (ke = null, R = true, F = true, Qe(ge[0], ge[1]), ft());
      }
    }
    function yn(N) {
      v && (wt(N), !i(T) && (R && N.buttons & 1 && (Qe(ge[0], ge[1]), Ue()), z(v) && ft()));
    }
    function bn(N) {
      i(T) && lt(N), N.button === 0 && (R = false, F = false, ke = null, ft());
    }
    function Xt(N) {
      if (!J || !J.micropolis || !v || !J) return;
      const V = N.key;
      if (V === "Shift" && (L(ve, true), ft()), V === "Control" && (re = true), V.length === 1 && !N.ctrlKey && !N.metaKey && !N.altKey) {
        const be = Mg[V.toLowerCase()];
        if (be) {
          Gt.setActiveTool(be);
          return;
        }
      }
      switch (V) {
        case " ":
          N.preventDefault(), an.dispatchShortcut(Gu(N), Bt(N));
          break;
        case "ArrowLeft":
          Ce || (Ce = true, Re("left"));
          break;
        case "ArrowRight":
          Se || (Se = true, Re("right"));
          break;
        case "ArrowUp":
          X || (X = true, Re("up"));
          break;
        case "ArrowDown":
          me || (me = true, Re("down"));
          break;
        case ",":
          Te || (Te = true, an.dispatch("view.zoom-in", ae()), qt(V));
          break;
        case ".":
          G || (G = true, an.dispatch("view.zoom-out", ae()), qt(V));
          break;
        case "+":
          N.preventDefault(), an.dispatch("tile-layer.next", Bt(N));
          break;
        case "_":
          N.preventDefault(), an.dispatch("tile-layer.previous", Bt(N));
          break;
        default:
          an.dispatchShortcut(Gu(N), Bt(N));
          break;
      }
    }
    function Bt(N, V = {}) {
      return {
        source: "keyboard",
        event: N,
        target: N.target,
        simulator: J,
        tileRenderer: v,
        tileLayersLength: r.length,
        args: V
      };
    }
    function dt(N) {
      const V = N.key;
      switch (V === "Shift" && (L(ve, false), ft()), V === "Control" && (re = false), V) {
        case "ArrowLeft":
          Ce = false, vt("left");
          break;
        case "ArrowRight":
          Se = false, vt("right");
          break;
        case "ArrowDown":
          me = false, vt("down");
          break;
        case "ArrowUp":
          X = false, vt("up");
          break;
        case ",":
          Te = false, Lt(V);
          break;
        case ".":
          G = false, Lt(V);
          break;
      }
    }
    function Mt(N) {
      if (!v || !J) return;
      N.preventDefault(), N.stopPropagation();
      const be = 1 + (N.deltaY > 0 ? -H : H);
      v.zoomBy(be), J.render();
    }
    function It(N) {
      J && J.setTileSet(N);
    }
    function rn(N) {
      !v || !J || (v.tileLayer = N, J.render());
    }
    function Ze() {
      i(l) && document.activeElement !== i(l) && i(l).focus();
    }
    function mn(N) {
      if (N.rotationRate) {
        const { alpha: V, beta: be, gamma: Me } = N.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${N} alpha: ${V} beta: ${be} gamma: ${Me}`);
      }
    }
    _r(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", mn, false), i(l))) {
        const N = i(l);
        N.addEventListener("mouseenter", () => {
          N.focus();
        });
      }
    }), vc(() => {
      if (console.log("TileView.svelte: onDestroy"), Lt(null), Fe(), typeof window < "u") {
        if (window.removeEventListener("mousemove", ce), window.removeEventListener("mouseup", lt), window.removeEventListener("devicemotion", mn), i(l)) {
          const N = i(l);
          N.removeEventListener("wheel", Mt), N.removeEventListener("mouseenter", () => {
            N.focus();
          });
        }
        window.removeEventListener("resize", gt);
      }
      A = false, I = false, v = null, Ne && (Ne.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function gt() {
      requestAnimationFrame(Pt);
    }
    var Kt = {
      initialize: Tn,
      render: ft,
      shake: gn,
      setRemoteCursors: xt,
      drawsPointer: W,
      liftPointer: Ie,
      drawsOverlays: Xe,
      getView: Je,
      setView: ct,
      getMapViewport: ut,
      trackMouse: wt,
      onmousedown: pt,
      onmousemove: yn,
      onmouseup: bn,
      onkeydown: Xt,
      onkeyup: dt,
      onwheel: Mt,
      setTileSet: It,
      setTileLayer: rn,
      refocusCanvas: Ze
    }, On = Mw(), fr = _t(On);
    iv(fr, () => i(y), (N) => {
      var V = Ew();
      let be;
      tr(V, (Me) => g == null ? void 0 : g(Me)), _n(V, (Me) => L(l, Me), () => i(l)), de((Me) => be = Wt(V, "", be, Me), [
        () => ({
          cursor: i($) ? "none" : Ig(Gt.activeToolId, i(T), i(ve))
        })
      ]), te("mousedown", V, pt), te("mousemove", V, yn), te("mouseup", V, bn), te("keydown", V, Xt), te("keyup", V, dt), Cn("mouseleave", V, () => {
        i(T) || (R = false, F = false, ke = null, Gt.setHoverTile(null), ft());
      }), te("contextmenu", V, (Me) => Me.preventDefault()), U(N, V);
    });
    var xr = x(fr, 2);
    {
      var sr = (N) => {
        var V = Aw(), be = S(V, true);
        k(V), de(() => Q(be, i(f))), U(N, V);
      };
      Ae(xr, (N) => {
        i(f) && N(sr);
      });
    }
    return U(n, On), At(Kt);
  }
  Sn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Gl = "micropolis-tools-shown", Xl = "micropolis-tools-width", Hr = 110, Bh = 360;
  function Cw() {
    var _a;
    try {
      return ((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Gl)) !== "0";
    } catch {
      return true;
    }
  }
  function Lw() {
    var _a;
    try {
      const n = Number((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(Xl));
      return Number.isFinite(n) && n > 0 ? Math.max(Hr, Math.min(Bh, n)) : null;
    } catch {
      return null;
    }
  }
  const An = Ht({
    shown: Cw(),
    width: Lw()
  });
  function As(n) {
    An.width = n === null ? null : Math.round(Math.max(Hr, Math.min(Bh, n)));
    try {
      An.width === null ? localStorage.removeItem(Xl) : localStorage.setItem(Xl, String(An.width));
    } catch {
    }
  }
  function _o() {
    An.shown = !An.shown;
    try {
      An.shown ? localStorage.removeItem(Gl) : localStorage.setItem(Gl, "0");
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
  var Rw = q('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Iw = q('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Kl(n, e) {
    Et(e, true);
    let t = Nt(e, "ghosts", 19, () => []), r = Nt(e, "linger", 3, 240), s = ee(Ht([])), o = ee(0), l = null, u = 0;
    Tt(() => {
      const _ = e.value, M = t();
      if (l !== null && l !== _) {
        const v = performance.now(), A = [
          l,
          ...M
        ].filter((T) => T !== _), I = kr(() => i(s).filter((T) => v - T.at < r()));
        L(s, [
          ...I,
          ...A.map((T) => ({
            text: T,
            at: v,
            id: u++
          }))
        ], true);
      }
      l = _;
    }), Tt(() => {
      if (!i(s).length) return;
      let _ = requestAnimationFrame(function M(v) {
        L(o, v, true), i(s).some((A) => v - A.at < r()) ? _ = requestAnimationFrame(M) : L(s, [], true);
      });
      return () => cancelAnimationFrame(_);
    });
    const d = (_) => Math.max(0, 1 - (i(o) - _.at) / r());
    var f = Iw(), m = S(f);
    nt(m, 17, () => i(s), (_) => _.id, (_, M) => {
      var v = Rw();
      let A;
      var I = S(v, true);
      k(v), de((T) => {
        A = Wt(v, "", A, T), Q(I, i(M).text);
      }, [
        () => ({
          "--fade": d(i(M))
        })
      ]), U(_, v);
    });
    var g = x(m, 2), y = S(g, true);
    k(g), k(f), de(() => Q(y, e.value)), U(n, f), At();
  }
  var Ow = q('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Fw(n, e) {
    Et(e, true);
    let t = Nt(e, "monthNames", 3, lg), r = Nt(e, "linger", 3, 240), s = null;
    const o = he(() => {
      const m = {
        month: e.month,
        year: e.year
      }, g = s ? cg(s, m) : {
        months: [],
        years: []
      };
      return s = m, g;
    }), l = (m) => t()[(m % 12 + 12) % 12] ?? "";
    var u = Ow(), d = S(u);
    {
      let m = he(() => l(e.month)), g = he(() => i(o).months.map(l));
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
      let m = he(() => String(e.year)), g = he(() => i(o).years.map(String));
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
    k(u), U(n, u), At();
  }
  var Nw = q('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Dw = q('<div data-panel-body="demand"></div>');
  function Wh(n, e) {
    Et(e, true);
    let t = Nt(e, "compact", 3, false);
    const r = he(() => {
      var _a, _b2;
      ue.demandR, ue.demandC, ue.demandI, ue.cityTime;
      const u = ((_b2 = (_a = ue.attachedSimulator) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = Dw();
    let o;
    nt(s, 21, () => i(r), (l) => l.key, (l, u) => {
      var d = Nw();
      ie(d, "aria-valuemin", -100), ie(d, "aria-valuemax", 100);
      var f = S(d), m = S(f);
      let g;
      cn(2), k(f);
      var y = x(f, 2), _ = S(y, true);
      k(y), k(d), de((M, v) => {
        ie(d, "aria-label", `${i(u).name ?? ""} demand`), ie(d, "aria-valuenow", M), g = Wt(m, "", g, v), Q(_, i(u).key);
      }, [
        () => Math.round(i(u).value * 100),
        () => ({
          background: i(u).colour,
          height: `${Math.abs(i(u).value) * 50}%`,
          bottom: i(u).value >= 0 ? "50%" : `${50 - Math.abs(i(u).value) * 50}%`
        })
      ]), U(l, d);
    }), k(s), de(() => o = rt(s, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), U(n, s), At();
  }
  const Ho = Ht({
    open: false
  });
  function zh() {
    Ho.open = !Ho.open;
  }
  const jn = Ht({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function ni() {
    jn.text = "";
  }
  function lr(n, e) {
    let t = e;
    const r = () => {
      const s = n.getBoundingClientRect();
      jn.text = t, jn.x = s.left + s.width / 2, jn.y = s.bottom + 6, jn.below = s.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", ni), n.addEventListener("pointerdown", ni), {
      update(s) {
        t = s, jn.text && r();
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
  ], $w = (n) => typeof n == "string" && Jl.includes(n), jh = "micropolis-stack", Ms = 220, Bw = 640;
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
  const Vh = (n) => Math.round(Math.max(Ms, Math.min(Bw, n))), qh = 40, Yh = 2e3, Gh = (n) => Math.round(Math.max(qh, Math.min(Yh, n)));
  function Uw() {
    var _a;
    try {
      const n = (_a = globalThis.localStorage) == null ? void 0 : _a.getItem(jh);
      return n ? Hh(JSON.parse(n)) : Ql();
    } catch {
      return Ql();
    }
  }
  const kt = Ht(Uw()), Vo = Ht({
    panel: null,
    at: 0
  });
  function Zr() {
    var _a;
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(jh, JSON.stringify(kt));
    } catch {
    }
  }
  function sa(n) {
    return kt.entries.find((e) => e.panel === n);
  }
  function Ci(n, e) {
    const t = sa(n);
    t && (t.open = e, Zr());
  }
  function ld(n, e) {
    const t = sa(n);
    t && (e ? t.folded = true : delete t.folded, Zr());
  }
  function Qa(n) {
    const e = sa(n);
    e && Ci(n, !e.open);
  }
  function Zl(n, e) {
    const t = kt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < kt.entries.length; r += e) if (kt.entries[r].open) return r;
    return -1;
  }
  function cd(n, e) {
    const t = kt.entries.findIndex((o) => o.panel === n), r = Zl(n, e);
    if (t < 0 || r < 0) return;
    const [s] = kt.entries.splice(t, 1);
    kt.entries.splice(r, 0, s), Zr();
  }
  function as(n, e) {
    const t = sa(n);
    t && (e === null ? delete t.height : t.height = Gh(e), Zr());
  }
  function ud(n, e) {
    const t = kt.entries.findIndex((s) => s.panel === n);
    if (t < 0) return;
    const [r] = kt.entries.splice(t, 1);
    e === "top" ? kt.entries.unshift(r) : kt.entries.push(r), Zr();
  }
  function So(n) {
    kt.shown = n, Zr();
  }
  function io(n) {
    kt.width = Vh(n), Zr();
  }
  function Ws(n) {
    kt.shown = true, Ci(n, true), Vo.panel = n, Vo.at = Date.now();
  }
  let ec = null;
  function dd(n) {
    ec = n;
  }
  let is = null;
  const hd = () => JSON.stringify({
    shown: kt.shown,
    entries: kt.entries
  });
  function Ww(n, e) {
    if (is && is.key === n && is.after === hd()) {
      const o = is;
      if (is = null, !o.shown) So(false);
      else if (o.opened.length) for (const l of o.opened) Ci(l, false);
      else ec == null ? void 0 : ec.set(o.scroll);
      return;
    }
    const t = kt.shown, r = (ec == null ? void 0 : ec.get()) ?? 0, s = e.filter((o) => {
      var _a;
      return !((_a = kt.entries.find((l) => l.panel === o)) == null ? void 0 : _a.open);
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
  function zw() {
    is = null;
  }
  const jw = () => JSON.stringify(kt, null, 2);
  function Hw(n) {
    const e = Hh(JSON.parse(n));
    Object.assign(kt, e), Zr();
  }
  const Xh = [
    "road",
    "police",
    "fire"
  ], Vw = {
    road: 0,
    police: 1,
    fire: 2
  }, qw = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let ms = null, $r = ee(false), Ni = ee(0);
  function Di() {
    var _a;
    return ((_a = ue.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
  }
  function Kh() {
    ue.budgetRevision, ue.totalFunds, ue.cityTax;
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
      previous: l - (i($r) ? u : 0),
      current: l,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: i($r)
    };
  }
  function $c(n) {
    Di() && (ue.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), tn(Ni));
  }
  function Jh(n, e) {
    const t = Di();
    t && (t.setFundingPercent(Vw[n], Math.max(0, Math.min(1, e))), tn(Ni));
  }
  function Yw(n) {
    Di() && (ue.poke.setAutoBudget(n), tn(Ni));
  }
  function Gw() {
    const n = ue.attachedSimulator;
    n && ms && !ms.wasPaused && n.setPaused(false), ue.syncFromEngine();
  }
  function Qh() {
    i($r) && (L($r, false), ue.clearBudgetModalRequest(), Gw(), ms = null, tn(Ni));
  }
  function Xw() {
    if (!(!i($r) || !ms)) {
      $c(ms.tax);
      for (const n of Xh) Jh(n, ms.percents[n]);
      Qh();
    }
  }
  function Kw() {
    const n = Di(), e = ue.attachedSimulator;
    !n || !e || (i($r) || (ms = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), L($r, true), queueMicrotask(() => {
      i($r) && (e.setPaused(true), ue.syncFromEngine());
    }), tn(Ni));
  }
  function Jw() {
    return ue.registerBudgetWait(Kw), () => ue.registerBudgetWait(null);
  }
  function Qw() {
    return i($r);
  }
  var Zw = q('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), e0 = q('<div class="hud-feedback svelte-15fxgtu"> </div>'), t0 = q('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function n0(n, e) {
    Et(e, true);
    const t = he(() => ue.totalFunds), r = he(() => `${ue.cityMonth}/${ue.cityYear} \xB7 ${ue.cityName || "Micropolis"}`), s = he(() => ue.simPaused ? "Paused" : Vs(ue.speedId).label), o = he(() => `Tax: ${ue.cityTax}%`);
    let l = ee(null), u = ee(null), d = ee(false);
    const f = (le, B) => {
      const pe = B == null ? void 0 : B.getBoundingClientRect();
      return !!pe && le.clientX >= pe.left && le.clientX <= pe.right && le.clientY >= pe.top && le.clientY <= pe.bottom;
    };
    Tt(() => {
      const le = (B) => {
        L(d, f(B, i(l)) || i(y) !== null, true);
      };
      return addEventListener("pointermove", le, {
        passive: true
      }), () => removeEventListener("pointermove", le);
    });
    const m = (...le) => Ww(`hud-${le.join("+")}`, le), g = 240;
    let y = ee(null);
    const _ = (le) => le === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: wr.length - 1
    }, M = (le) => le === "tax" ? ue.cityTax : Math.max(0, wr.findIndex((B) => B.id === ue.speedId));
    function v(le, B) {
      if (le === "tax") B !== ue.cityTax && $c(B);
      else {
        const pe = wr[B];
        pe && pe.id !== ue.speedId && an.dispatch(`sim.speed.${pe.id}`, {
          source: "panel"
        });
      }
    }
    const A = he(() => i(y) ? M(i(y).kind) : 0), I = he(() => {
      var _a;
      return i(y) ? i(y).kind === "tax" ? `${i(A)}%` : ((_a = wr[i(A)]) == null ? void 0 : _a.label) ?? "" : "";
    });
    function T(le, B) {
      if (le.button !== 0) return;
      le.preventDefault();
      const pe = le.currentTarget;
      pe.setPointerCapture(le.pointerId);
      const { min: J, max: Ne } = _(B), De = M(B), bt = pe.getBoundingClientRect(), ce = Math.max(4, Math.min(innerWidth - g - 4, le.clientX - (De - J) / (Ne - J) * g));
      L(y, {
        kind: B,
        left: ce,
        top: bt.bottom + 6,
        startX: le.clientX,
        start: De,
        dragging: true,
        moved: false
      }, true);
    }
    function C(le) {
      var _a;
      if (!((_a = i(y)) == null ? void 0 : _a.dragging)) return;
      const { min: B, max: pe } = _(i(y).kind);
      Math.abs(le.clientX - i(y).startX) > 3 && (i(y).moved = true);
      const J = Math.max(B, Math.min(pe, Math.round(i(y).start + (le.clientX - i(y).startX) / g * (pe - B))));
      v(i(y).kind, J);
    }
    function E() {
      if (!i(y)) return;
      const { kind: le, moved: B } = i(y);
      L(y, null), B || m(le === "tax" ? "budget" : "speed");
    }
    function R(le) {
      var _a;
      !i(y) || i(y).dragging || ((_a = le.target) == null ? void 0 : _a.closest(".scrub, .hud-tax, .hud-speed")) || L(y, null);
    }
    function F(le) {
      if (!i(y)) return;
      if (le.key === "Escape") {
        L(y, null);
        return;
      }
      const B = le.key === "ArrowRight" || le.key === "ArrowUp" ? 1 : le.key === "ArrowLeft" || le.key === "ArrowDown" ? -1 : 0;
      if (!B) return;
      le.preventDefault(), le.stopPropagation();
      const { min: pe, max: J } = _(i(y).kind);
      v(i(y).kind, Math.max(pe, Math.min(J, M(i(y).kind) + B)));
    }
    var $ = t0();
    Cn("pointerdown", Jr, R), Cn("keydown", Jr, F, true);
    let z;
    var Y = S($), ye = S(Y), ke = S(ye);
    {
      let le = he(() => `$${i(t).toLocaleString()}`);
      Kl(ke, {
        get value() {
          return i(le);
        }
      });
    }
    k(ye), tr(ye, (le, B) => lr == null ? void 0 : lr(le, B), () => "Money: click to see the Budget; click again to put it away");
    var re = x(ye, 2), oe = S(re), K = S(oe);
    Fw(K, {
      get month() {
        return ue.cityMonth;
      },
      get year() {
        return ue.cityYear;
      }
    }), k(oe), tr(oe, (le, B) => lr == null ? void 0 : lr(le, B), () => "The date: click to see the Graphs; click again to put them away");
    var se = x(oe, 2), ve = S(se, true);
    k(se), tr(se, (le, B) => lr == null ? void 0 : lr(le, B), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), k(re), k(Y);
    var Z = x(Y, 2), ge = S(Z), _e3 = S(ge);
    Wh(_e3, {
      compact: true
    }), k(ge), tr(ge, (le, B) => lr == null ? void 0 : lr(le, B), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Ce = x(ge, 2), Se = S(Ce, true);
    k(Ce), tr(Ce, (le, B) => lr == null ? void 0 : lr(le, B), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var X = x(Ce, 2);
    let me;
    var Te = S(X, true);
    k(X), tr(X, (le, B) => lr == null ? void 0 : lr(le, B), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var G = x(X, 2);
    _n(G, (le) => L(u, le), () => i(u)), tr(G, (le, B) => lr == null ? void 0 : lr(le, B), () => "Keys and help (or press ?)"), k(Z);
    var H = x(Z, 2);
    {
      var Ee = (le) => {
        const B = he(() => _(i(y).kind));
        var pe = Zw();
        let J;
        var Ne = S(pe), De = S(Ne), bt = S(De, true);
        k(De);
        var ce = x(De), we = S(ce, true);
        k(ce), k(Ne);
        var ne = x(Ne, 2);
        zt(ne);
        var Ve = x(ne, 2), Ue = S(Ve), We = S(Ue, true);
        k(Ue);
        var lt = x(Ue), at = S(lt, true);
        k(lt), k(Ve), k(pe), de(() => {
          ie(pe, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), J = Wt(pe, "", J, {
            left: `${i(y).left ?? ""}px`,
            top: `${i(y).top ?? ""}px`,
            width: "240px"
          }), Q(bt, i(y).kind === "tax" ? "Tax" : "Speed"), Q(we, i(I)), ie(ne, "min", i(B).min), ie(ne, "max", i(B).max), Hn(ne, i(A)), ie(ne, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), Q(We, i(y).kind === "tax" ? "lower" : "slower"), Q(at, i(y).kind === "tax" ? "higher" : "faster");
        }), te("input", ne, (ae) => i(y) && v(i(y).kind, Number(ae.currentTarget.value))), U(le, pe);
      };
      Ae(H, (le) => {
        i(y) && le(Ee);
      });
    }
    var He = x(H, 2);
    {
      var et = (le) => {
        var B = e0(), pe = S(B, true);
        k(B), de(() => Q(pe, Gt.lastToolFeedback)), U(le, B);
      };
      Ae(He, (le) => {
        Gt.lastToolFeedback && le(et);
      });
    }
    k($), _n($, (le) => L(l, le), () => i(l)), de(() => {
      z = rt($, 1, "game-hud svelte-15fxgtu", null, z, {
        "beside-toggle": !An.shown,
        "see-through": i(d)
      }), ie(re, "title", i(r)), Q(ve, ue.cityName || "Micropolis"), Q(Se, i(o)), me = rt(X, 1, "hot hud-speed svelte-15fxgtu", null, me, {
        paused: ue.simPaused
      }), Q(Te, i(s));
    }), te("click", ye, () => m("budget")), te("click", oe, () => m("graph")), te("click", se, () => m("evaluation")), te("click", ge, () => m("demand")), te("pointerdown", Ce, (le) => T(le, "tax")), te("pointermove", Ce, C), te("pointerup", Ce, E), Cn("pointercancel", Ce, E), te("pointerdown", X, (le) => T(le, "speed")), te("pointermove", X, C), te("pointerup", X, E), Cn("pointercancel", X, E), te("click", G, function(...le) {
      zh == null ? void 0 : zh.apply(this, le);
    }), U(n, $), At();
  }
  Sn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const r0 = [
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
  var s0 = q('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), i0 = q('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), o0 = q('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function a0(n, e) {
    Et(e, true);
    const t = he(() => Ho.open);
    function r() {
      Ho.open = false;
    }
    const s = zh;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    _r(() => {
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
    var l = er(), u = _t(l);
    {
      var d = (f) => {
        var m = o0(), g = _t(m), y = x(g, 2), _ = S(y), M = x(S(_), 2);
        k(_);
        var v = x(_, 2);
        nt(v, 21, () => r0, (K) => K.title, (K, se) => {
          var ve = i0(), Z = S(ve), ge = S(Z, true);
          k(Z);
          var _e3 = x(Z, 2);
          nt(_e3, 21, () => i(se).rows, (Ce) => Ce.keys + Ce.action, (Ce, Se) => {
            var X = s0(), me = S(X), Te = S(me), G = S(Te, true);
            k(Te), k(me);
            var H = x(me, 2), Ee = S(H, true);
            k(H), k(X), de(() => {
              Q(G, i(Se).keys), Q(Ee, i(Se).action);
            }), U(Ce, X);
          }), k(_e3), k(ve), de(() => Q(ge, i(se).title)), U(K, ve);
        }), k(v);
        var A = x(v, 2), I = x(S(A), 2), T = S(I), C = S(T);
        cn(), k(T);
        var E = x(T, 2), R = S(E);
        cn(), k(E);
        var F = x(E, 2), $ = S(F);
        cn(), k(F);
        var z = x(F, 2), Y = S(z);
        cn(), k(z);
        var ye = x(z, 2), ke = S(ye);
        k(ye);
        var re = x(ye, 2), oe = S(re);
        k(re), k(I), k(A), cn(2), k(y), de((K, se, ve, Z, ge, _e3) => {
          ie(C, "href", K), ie(R, "href", se), ie($, "href", ve), ie(Y, "href", Z), ie(ke, "href", ge), ie(oe, "href", _e3);
        }, [
          () => nr("/guide.html"),
          () => nr("/manual/tutorial.html"),
          () => nr("/manual/reference.html"),
          () => nr("/manual/inside.html"),
          () => nr("/manual/index.html"),
          () => nr("/about.html")
        ]), te("click", g, r), te("click", M, r), U(f, m);
      };
      Ae(u, (f) => {
        i(t) && f(d);
      });
    }
    U(n, l), At();
  }
  Sn([
    "click"
  ]);
  const Dn = "center", Zn = (n) => (n % 360 + 360) % 360, Bc = (n, e) => Zn(Math.atan2(n, -e) * 180 / Math.PI), Uc = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, us = (n, e) => {
    const t = Math.abs(Zn(n) - Zn(e));
    return t > 180 ? 360 - t : t;
  }, tc = 1e-9, Zh = (n, e) => n.subtend >= 360 || us(e, n.direction) <= n.subtend / 2 + tc, ef = (n, e) => e.inner ?? n.center.radius, l0 = (n, e, t) => t >= ef(n, e) && (e.outer == null || t < e.outer);
  function c0(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? Dn : null;
    const s = Bc(e, t);
    let o = null;
    for (const l of n.slices) l.enabled === false || !l0(n, l, r) || !Zh(l, s) || (!o || us(s, l.direction) < us(s, o.direction) - tc || Math.abs(us(s, l.direction) - us(s, o.direction)) <= tc && (l.ring ?? 0) < (o.ring ?? 0)) && (o = l);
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
        direction: Zn(t + (r ? 1 : -1) * g * d),
        subtend: Math.max(0, d - s)
      };
      return o !== void 0 && (y.inner = o), l !== void 0 && (y.outer = l), u !== void 0 && (y.ring = u), y;
    });
  }
  function u0(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: Zn(o.direction)
    })).sort((o, l) => o.direction - l.direction), r = t.length, s = e.gap ?? 0;
    return t.map((o, l) => {
      const u = t[(l + r - 1) % r].direction, d = t[(l + 1) % r].direction, f = r === 1 ? 180 : Zn(o.direction - u) / 2, m = r === 1 ? 180 : Zn(d - o.direction) / 2, g = {
        id: o.id,
        direction: Zn(o.direction + (m - f) / 2),
        subtend: Math.max(0, f + m - s)
      };
      return e.inner !== void 0 && (g.inner = e.inner), e.outer !== void 0 && (g.outer = e.outer), e.ring !== void 0 && (g.ring = e.ring), g;
    });
  }
  const Za = 10;
  function d0(n, e, t = false, r = {}) {
    const s = Zn(n), o = Uc(s), l = s <= Za || s >= 360 - Za, u = Math.abs(s - 180) <= Za;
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
    const f = s < 180, m = Math.abs(s - 90) <= 22.5 || Math.abs(s - 270) <= 22.5, g = s < 90 || s > 270, y = r.justify === "away" ? m ? "middle" : g ? "bottom" : "top" : "first", _ = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...d,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: _
    };
  }
  function h0(n, e, t = {}) {
    if (!n.length) return tf({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((M) => ({
      ...M,
      direction: Zn(M.direction)
    })).sort((M, v) => M.direction - v.direction), s = r.map((M, v) => {
      const A = r[(v + 1) % r.length], I = r.length === 1 ? 360 : Zn(A.direction - M.direction) || 360;
      return {
        from: M.direction,
        size: I,
        count: 0,
        share: 0
      };
    }), o = s.reduce((M, v) => M + v.size, 0);
    for (const M of s) M.share = e.length * M.size / o, M.count = Math.floor(M.share);
    let l = e.length - s.reduce((M, v) => M + v.count, 0);
    for (const M of [
      ...s
    ].sort((v, A) => A.share - A.count - (v.share - v.count))) {
      if (l-- <= 0) break;
      M.count++;
    }
    const u = r.map((M) => ({
      ...M,
      pinned: true
    }));
    let d = 0;
    for (const M of s) for (let v = 1; v <= M.count; v++) u.push({
      id: e[d++],
      direction: Zn(M.from + M.size * v / (M.count + 1)),
      pinned: false
    });
    u.sort((M, v) => M.direction - v.direction);
    const f = u.length;
    if (f === 1) return u0(u, t);
    const m = (M) => Zn(u[(M + 1) % f].direction - u[M].direction) || 360, g = u.map((M, v) => m(v) / 2), y = u.map((M, v) => m((v + f - 1) % f) / 2);
    u.forEach((M, v) => {
      if (!M.pinned) return;
      const A = Math.min(y[v], g[v]);
      y[v] = g[v] = A, g[(v + f - 1) % f] = m((v + f - 1) % f) - A, y[(v + 1) % f] = m(v) - A;
    });
    const _ = t.gap ?? 0;
    return u.map((M, v) => {
      const A = M.direction - y[v], I = M.direction + g[v], T = {
        id: M.id,
        direction: Zn((A + I) / 2),
        subtend: Math.max(0, I - A - _)
      };
      return t.inner !== void 0 && (T.inner = t.inner), t.outer !== void 0 && (T.outer = t.outer), t.ring !== void 0 && (T.ring = t.ring), T;
    });
  }
  function f0(n, e, t, r = {}) {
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
  const p0 = 12;
  function vs(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === "always" ? 1 / 0 : n.evenify === true || n.evenify === void 0 ? p0 : n.evenify, s = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = tf({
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
  function qn(n, e) {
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
  function m0(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((u) => n.items[u.id]).filter((u) => !!u), s = r.map((u, d) => `i${d}`), o = h0([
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
  const v0 = {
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
  class g0 {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...v0,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a, _b2;
      const e = this.current;
      if (e === null || e === Dn) return 0;
      const t = (_a = qn(this.pie, e)) == null ? void 0 : _a.pull;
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? Dn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
        Dn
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
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? nc(e, Bc(this.sx, this.sy)) : this.current;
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
      return fd(this.targets, this.x, this.y) ?? c0(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === Dn) return !!this.pie.shape.center.target;
      const t = qn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== Dn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      if (this.readable(r)) return this.stayToRead(r);
      const s = r !== null && r !== Dn ? qn(this.pie, r) : void 0;
      return (s == null ? void 0 : s.tap) && !s.disabled && this.pulled <= 1 ? (s.tap(e), this.phase = "clicked", this.visible = true, {
        tapped: r
      }) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === Dn) return false;
      const t = qn(this.pie, e);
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
  var y0 = q('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), b0 = q('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), w0 = q('<span tabindex="-1"><!> <!></span>'), k0 = rr('<circle class="shadow svelte-aa7qmt"></circle>'), _0 = rr("<path></path>"), S0 = rr('<path class="lit svelte-aa7qmt"></path>'), x0 = rr('<line class="edge svelte-aa7qmt"></line>'), T0 = rr("<line></line>"), E0 = rr('<line class="notch passed svelte-aa7qmt"></line>'), A0 = q("<div><!> <!></div>"), M0 = q('<span class="title svelte-aa7qmt"> </span>'), P0 = q("<span> </span>"), C0 = q('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), L0 = rr('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), R0 = q("<!>  <!>", 1);
  function qo(n, e) {
    Et(e, true);
    const t = (W, fe = Ma, Ie = Ma, Xe = Ma) => {
      const Ke = he(() => fe().radio ? "menuitemradio" : fe().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Je = w0(), ct = S(Je);
      {
        var ut = (Ye) => {
          var pt = y0(), yn = S(pt, true);
          k(pt), de(() => Q(yn, fe().radio ? fe().checked ? "\u25C9" : "\u25CB" : fe().checked ? "\u2611" : "\u2610")), U(Ye, pt);
        };
        Ae(ct, (Ye) => {
          i(Ke) !== "menuitem" && Ye(ut);
        });
      }
      var Pt = x(ct, 1, true), wt = x(Pt);
      {
        var Qe = (Ye) => {
          var pt = b0(), yn = S(pt, true);
          k(pt), de((bn) => Q(yn, bn), [
            () => A(fe())
          ]), U(Ye, pt);
        }, b = he(() => A(fe()));
        Ae(wt, (Ye) => {
          i(b) && Ye(Qe);
        });
      }
      k(Je), de((Ye, pt) => {
        rt(Je, 1, Er([
          "label",
          {
            entry: Xe(),
            current: i(R) === Ie(),
            off: fe().disabled,
            readout: fe().readout,
            info: fe().info || fe().readout,
            wrap: fe().wrap
          }
        ]), "svelte-aa7qmt"), ie(Je, "role", i(Ke)), ie(Je, "aria-checked", i(Ke) === "menuitem" ? void 0 : !!fe().checked), Wt(Je, Ye), ie(Je, "aria-disabled", fe().disabled || void 0), ie(Je, "aria-haspopup", fe().submenu ? "menu" : void 0), ie(Je, "aria-roledescription", fe().info || fe().readout ? "information" : void 0), ie(Je, "title", fe().about), ie(Je, "data-target", Ie()), Q(Pt, pt);
      }, [
        () => gd(fe().colors),
        () => xn(fe(), Ie())
      ]), te("click", Je, () => Un(Ie())), U(W, Je);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let s = Nt(e, "pressed", 3, true), o = Nt(e, "pinned", 3, false), l = Nt(e, "policy", 19, () => ({})), u = Nt(e, "shadow", 19, () => ({})), d = Nt(e, "lock", 3, false), f = Nt(e, "backSlice", 3, false), m = Nt(e, "title", 3, true), g = Nt(e, "describe", 3, true), y = Nt(e, "edgeSlide", 3, false), _ = Nt(e, "marks", 3, r), M = Nt(e, "layout", 19, () => ({})), v = null;
    const A = (W) => {
      if (!_()) return "";
      const fe = {
        ...r,
        ..._()
      };
      return W.submenu ? md(W.submenu) ? fe.pie : fe.menu : W.info || W.readout || W.disabled ? "" : fe.command;
    };
    let I = ee(Ht([]));
    const T = he(() => i(I).length ? i(I)[i(I).length - 1].pie : e.pie), C = he(() => i(I).length ? i(I)[i(I).length - 1].at : e.at);
    let E = {
      x: 0,
      y: 0
    }, R = ee(null), F = ee(false), $ = ee(0), z = ee(0), Y = 0, ye = ee(void 0), ke = ee(null);
    const re = he(() => {
      var _a;
      return ((_a = i(T).labels) == null ? void 0 : _a.radius) ?? 60;
    }), oe = he(() => i(ke) && i(ke).pie === i(T) ? i(ke).radius : i(re)), K = he(() => e.radius ?? i(oe) + 44), se = he(() => i(T).shape.center.radius), ve = he(() => e.edge ?? i(se) + Math.max(12, (i(oe) - i(se)) * 0.55)), Z = he(() => u().radius ?? i(oe) + 64), ge = he(() => i(Z) + 96), _e3 = he(() => u().opacity ?? 0.72), Ce = he(() => i(_e3) * 0.55), Se = he(() => i(T).linear ? 4 : 10), X = he(() => !!i(T).linear), me = 96;
    let Te = ee(Ht({
      top: -(i(oe) + 24),
      bottom: i(oe) + 24
    }));
    const G = (W, fe) => {
      const Ie = W * Math.PI / 180;
      return {
        x: +(Math.sin(Ie) * fe).toFixed(3),
        y: +(-Math.cos(Ie) * fe).toFixed(3)
      };
    }, H = he(() => i(T).shape.slices.length < 2 ? [] : i(T).shape.slices.map((W) => W.direction - W.subtend / 2)), Ee = he(() => i(R) && i(R) !== Dn ? i(T).shape.slices.find((W) => (W.id === i(R) || i(R).startsWith(`${W.id}.`)) && !!i(T).items[W.id]) : void 0), He = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, et = {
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
    let le = null;
    function B(W, fe) {
      le && le.item !== W && pe(), !(!(W == null ? void 0 : W.preview) || W.disabled || (le == null ? void 0 : le.n) === fe) && (le = {
        item: W,
        n: fe
      }, W.preview(fe));
    }
    function pe() {
      var _a, _b2;
      const W = le;
      le = null, (_b2 = W == null ? void 0 : (_a = W.item).preview) == null ? void 0 : _b2.call(_a, null);
    }
    function J() {
      var _a;
      if (v) {
        if (L($, v.pulled, true), v.open) {
          const W = v.current && v.current !== Dn ? qn(i(T), v.current) : void 0;
          (W == null ? void 0 : W.pull) && L(z, v.pullFrom(v.current), true), B(W, i($));
        }
        v.current !== i(R) && (L(R, v.current, true), (_a = e.onhighlight) == null ? void 0 : _a.call(e, i(R), i(R) ? qn(i(T), i(R)) : void 0)), L(F, o() || v.visible, true);
      }
    }
    function Ne(W, fe = false) {
      var _a, _b2;
      if (J(), !!W) {
        if ("read" in W) {
          pn(W.read);
          return;
        }
        if (!("tapped" in W)) {
          if ("cancelled" in W && !fe && i(I).length && (W = {
            chosen: bi
          }), "chosen" in W) {
            const Ie = W.chosen, Xe = Ie === Dn ? void 0 : qn(i(T), Ie);
            if ((Xe == null ? void 0 : Xe.preview) && ((le == null ? void 0 : le.item) !== Xe && B(Xe, 1), le = null), Ie === bi && i(I).length) {
              L(I, i(I).slice(0, -1).map((Ke, Je, ct) => Je === ct.length - 1 ? {
                ...Ke,
                at: {
                  ...E
                }
              } : Ke), true), i(I).length || L(De, {
                ...E
              }, true), dn(false);
              return;
            }
            if (Xe && md(Xe.submenu)) {
              const Ke = i(T).shape.slices.find((Je) => Je.id === Ie.split(".")[0]);
              L(I, [
                ...i(I),
                {
                  pie: f() ? m0(Xe.submenu, (Ke == null ? void 0 : Ke.direction) ?? 0) : Xe.submenu,
                  at: {
                    ...E
                  }
                }
              ], true), dn(false);
              return;
            }
            $t(), L(I, [], true), at(), (_a = e.onchoose) == null ? void 0 : _a.call(e, Ie, Xe);
            return;
          }
          $t(), L(I, [], true), at(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
        }
      }
    }
    let De = ee(null);
    const bt = he(() => i(De) ?? e.at);
    let ce = ee(Ht({
      x: 0,
      y: 0
    }));
    const we = he(() => {
      const W = (i(I).length ? i(C) : i(bt)) ?? e.at;
      return W ? {
        x: W.x + i(ce).x,
        y: W.y + i(ce).y
      } : null;
    });
    let ne = ee(null), Ve = false, Ue = false;
    const We = () => typeof document < "u" && !!document.pointerLockElement;
    function lt() {
      var _a, _b2;
      if (We() || typeof document > "u") return;
      const W = document.documentElement;
      try {
        const fe = (_a = W.requestPointerLock) == null ? void 0 : _a.call(W);
        Ue = true, (_b2 = fe == null ? void 0 : fe.catch) == null ? void 0 : _b2.call(fe, () => Ue = false);
      } catch {
        Ue = false;
      }
    }
    function at() {
      Ue && (Ue = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function ae() {
      const W = i(we);
      v && W && We() && L(ne, {
        x: W.x + v.x,
        y: W.y + v.y
      }, true);
    }
    Tt(() => (i(we), kr(ae), document.addEventListener("pointerlockchange", ae), () => document.removeEventListener("pointerlockchange", ae)));
    function Pe(W) {
      E = {
        x: W.clientX,
        y: W.clientY
      };
      const fe = i(we);
      if (W.clientX, W.clientY, !v || !fe) return;
      const Ie = !!document.pointerLockElement;
      Ie ? v.motion(W.movementX, W.movementY, W.timeStamp) : v.pointer(W.clientX - fe.x, W.clientY - fe.y, W.timeStamp), L(ne, Ie ? {
        x: fe.x + v.x,
        y: fe.y + v.y
      } : null, true), J();
    }
    function Ge(W) {
      !v || o() || (W.preventDefault(), W.stopPropagation());
    }
    function tt() {
      const W = (Xe) => {
        Xe.preventDefault(), Xe.stopPropagation(), fe();
      }, fe = () => {
        window.removeEventListener("click", W, true), clearTimeout(Ie);
      };
      window.addEventListener("click", W, true);
      const Ie = setTimeout(fe, 400);
    }
    function st(W) {
      !v || o() || (W.preventDefault(), W.stopPropagation(), v.press(W.timeStamp), J());
    }
    function Ft(W) {
      !v || o() || (W.preventDefault(), W.stopPropagation(), Ve = false, We() || L(ne, null), Ne(v.release(W.timeStamp)), v || tt());
    }
    const Fe = /* @__PURE__ */ new Set(), Re = {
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
    function vt(W) {
      Fe.delete(W.key);
    }
    function qt(W) {
      var _a, _b2;
      if (!v) return;
      if (W.key === "Escape") {
        W.preventDefault(), Ne(v.cancel(), true);
        return;
      }
      if (Re[W.key] && i(X)) {
        W.preventDefault(), W.stopPropagation(), v.step(W.key === "ArrowDown" || W.key === "ArrowRight" ? 1 : -1, W.timeStamp), J();
        return;
      }
      if (Re[W.key]) {
        W.preventDefault(), W.stopPropagation(), Fe.add(W.key);
        let Xe = 0, Ke = 0;
        for (const Je of Fe) Xe += Re[Je][0], Ke += Re[Je][1];
        (Xe || Ke) && v.aim(Bc(Xe, Ke), W.timeStamp), J();
        return;
      }
      if (W.key === "Tab") {
        W.preventDefault(), W.stopPropagation(), v.step(W.shiftKey ? -1 : 1, W.timeStamp), J();
        return;
      }
      if (W.key === "Enter" || W.key === " ") {
        W.preventDefault(), W.stopPropagation(), Ne(v.choose(W.timeStamp), true);
        return;
      }
      if ((W.key === "+" || W.key === "=" || W.key === "-") && i(R) && ((_a = qn(i(T), i(R))) == null ? void 0 : _a.pull)) {
        W.preventDefault(), W.stopPropagation(), v.nudge(W.key === "-" ? -1 : 1), J();
        return;
      }
      const fe = et[W.code];
      if (fe === void 0) return;
      W.preventDefault();
      const Ie = fe === "center" ? i(T).shape.center.target ? Dn : null : nc(i(T).shape, fe);
      Ie && (Ie === Dn || i(T).items[Ie] && !((_b2 = i(T).items[Ie]) == null ? void 0 : _b2.disabled)) && Ne({
        chosen: Ie
      });
    }
    function Lt() {
      v && (v.tick(performance.now()), J(), i(F) || (Y = requestAnimationFrame(Lt)));
    }
    function dn(W = s()) {
      if ($t(), !e.at) return;
      L(ce, {
        x: 0,
        y: 0
      }, true), L(ne, null), i(I).length || i(De) ? {
        ...E
      } : {
        ...e.at
      }, v = new g0(i(T), l());
      const fe = performance.now();
      Ve = W && !o(), Ve && !i(I).length && !i(De) && ({
        ...e.at
      }, d() && lt()), W && !o() ? v.press(fe) : v.openClicked(fe), J(), ae(), window.addEventListener("pointermove", Pe, true), window.addEventListener("pointerdown", st, true), window.addEventListener("pointerup", Ft, true), window.addEventListener("keydown", qt, true), window.addEventListener("keyup", vt, true);
      for (const Ie of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Ie, Ge, true);
      i(F) || (Y = requestAnimationFrame(Lt));
    }
    function $t() {
      if (pe(), v = null, L(R, null), L($, 0), L(F, false), !(typeof window > "u")) {
        cancelAnimationFrame(Y), window.removeEventListener("pointermove", Pe, true), window.removeEventListener("pointerdown", st, true), window.removeEventListener("pointerup", Ft, true), window.removeEventListener("keydown", qt, true), window.removeEventListener("keyup", vt, true);
        for (const W of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(W, Ge, true);
        Fe.clear();
      }
    }
    Tt(() => (e.at, e.pie, o(), kr(() => {
      L(I, [], true), L(De, null), dn();
    }), () => kr($t))), vc(() => {
      $t(), at();
    }), Tt(() => {
      if (!i(F) || !i(ye) || !e.at) return;
      const W = i(ye), fe = i(we) ?? e.at, Ie = i(oe), Xe = requestAnimationFrame(() => {
        var _a, _b2;
        if (!v) return;
        const Ke = (_a = i(T).labels) == null ? void 0 : _a.fit;
        if (Ke && !i(X)) {
          const ct = [
            ...W.querySelectorAll(".group[data-dir]")
          ].map((wt) => {
            const Qe = wt.getBoundingClientRect(), b = Uc(Number(wt.dataset.dir));
            return {
              left: Qe.left - fe.x,
              right: Qe.right - fe.x,
              top: Qe.top - fe.y,
              bottom: Qe.bottom - fe.y,
              dx: b.x,
              dy: b.y
            };
          }), ut = typeof Ke == "object" ? Ke : {}, Pt = f0(ct, Ie, i(re), ut);
          if (Pt !== Ie) {
            L(ke, {
              pie: i(T),
              radius: Pt
            });
            return;
          }
        }
        const Je = [
          ...W.querySelectorAll(".group")
        ].map((ct) => ct.getBoundingClientRect());
        if (Je.length) {
          const ct = i(X) ? -1 / 0 : i(ve), ut = Math.round(Math.min(-ct, ...Je.map((wt) => wt.top - fe.y))), Pt = Math.round(Math.max(ct, ...Je.map((wt) => wt.bottom - fe.y)));
          (ut !== i(Te).top || Pt !== i(Te).bottom) && L(Te, {
            top: ut,
            bottom: Pt
          }, true);
        }
        if (Je.length && !i(ce).x && !i(ce).y && !nn && typeof innerWidth == "number") {
          const ut = (_b2 = W.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), wt = g() && (!!i(T).note || Object.values(i(T).items).some((Xt) => Xt == null ? void 0 : Xt.about)) ? [
            ...Je,
            {
              left: fe.x,
              right: fe.x,
              top: fe.y + i(Te).bottom + i(Se),
              bottom: fe.y + i(Te).bottom + i(Se) + me
            }
          ] : [
            ...Je
          ];
          ut && wt.push({
            left: fe.x - ut.width / 2,
            right: fe.x + ut.width / 2,
            top: fe.y + i(Te).top - i(Se) - ut.height,
            bottom: fe.y + i(Te).top - i(Se)
          });
          const Qe = Math.min(...wt.map((Xt) => Xt.left)), b = Math.max(...wt.map((Xt) => Xt.right)), Ye = Math.min(...wt.map((Xt) => Xt.top)), pt = Math.max(...wt.map((Xt) => Xt.bottom)), yn = Qe < 4 ? 4 - Qe : b > innerWidth - 4 ? innerWidth - 4 - b : 0, bn = Ye < 4 ? 4 - Ye : pt > innerHeight - 4 ? innerHeight - 4 - pt : 0;
          if (yn || bn) {
            const Xt = {
              x: Math.round(yn),
              y: Math.round(bn)
            };
            y() ? ht(Xt) : L(ce, Xt, true);
            return;
          }
        }
        v.targets = [
          ...W.querySelectorAll("[data-target]")
        ].map((ct) => {
          const ut = ct.getBoundingClientRect();
          return {
            id: ct.dataset.target ?? "",
            x: ut.left - fe.x,
            y: ut.top - fe.y,
            w: ut.width,
            h: ut.height
          };
        });
      });
      return () => cancelAnimationFrame(Xe);
    });
    let nn = false;
    function ht(W) {
      nn = true;
      const fe = performance.now(), Ie = 180, Xe = (Ke) => {
        const Je = Math.min(1, (Ke - fe) / Ie), ct = 1 - (1 - Je) ** 3;
        L(ce, {
          x: Math.round(W.x * ct),
          y: Math.round(W.y * ct)
        }, true);
        const ut = i(we);
        v && ut && We() && L(ne, {
          x: ut.x + v.x,
          y: ut.y + v.y
        }, true), Je < 1 && v ? requestAnimationFrame(Xe) : nn = false;
      };
      requestAnimationFrame(Xe);
    }
    const xn = (W, fe) => {
      var _a;
      return ((_a = W == null ? void 0 : W.pull) == null ? void 0 : _a.text) && i(R) === fe && i($) ? W.pull.text(i($)) : W == null ? void 0 : W.label;
    }, hn = he(() => {
      const W = i(R) && i(R) !== Dn ? qn(i(T), i(R)) : void 0, fe = (W == null ? void 0 : W.pull) && i(T).shape.slices.find((Ke) => {
        var _a;
        return Ke.id === ((_a = i(R)) == null ? void 0 : _a.split(".")[0]);
      });
      if (!(W == null ? void 0 : W.pull) || !fe) return [];
      const { step: Ie, most: Xe = 1 / 0 } = W.pull;
      return Array.from({
        length: Math.max(0, Math.min(Xe, Math.floor(i($)) + Math.ceil(120 / Ie), 400) - 1)
      }, (Ke, Je) => {
        const ct = G(fe.direction, i(z) + (Je + 1) * Ie), [ut, Pt] = [
          G(fe.direction + 90, 1).x,
          G(fe.direction + 90, 1).y
        ], wt = (Je + 2) % 10 && Ie < 10 ? 4 : 9;
        return {
          x1: ct.x - ut * wt,
          y1: ct.y - Pt * wt,
          x2: ct.x + ut * wt,
          y2: ct.y + Pt * wt,
          passed: Je + 2 <= i($)
        };
      });
    }), Tn = he(() => {
      var _a;
      const W = i(R) && i(R) !== Dn ? qn(i(T), i(R)) : void 0, fe = ((_a = W == null ? void 0 : W.pull) == null ? void 0 : _a.smooth) && i(T).shape.slices.find((Ie) => {
        var _a2;
        return Ie.id === ((_a2 = i(R)) == null ? void 0 : _a2.split(".")[0]);
      });
      return !(W == null ? void 0 : W.pull) || !fe ? null : {
        a: G(fe.direction, i(se)),
        b: G(fe.direction, i($) <= 1 ? i(se) + (i(z) - i(se)) * i($) : i(z) + (i($) - 1) * W.pull.step)
      };
    });
    let ft = ee(null), fn = ee(0);
    Tt(() => {
      i(En), i(we), i(ce);
      const W = i(ft);
      if (!W || typeof innerWidth != "number") return;
      const fe = requestAnimationFrame(() => {
        const Ie = W.getBoundingClientRect(), Xe = 4, Ke = Ie.left - i(fn), Je = Ie.right - i(fn);
        L(fn, Ke < Xe ? Xe - Ke : Je > innerWidth - Xe ? innerWidth - Xe - Je : 0, true);
      });
      return () => cancelAnimationFrame(fe);
    });
    const Mn = he(() => {
      var _a;
      return i(R) && i(R) !== Dn ? ((_a = qn(i(T), i(R))) == null ? void 0 : _a.about) ?? "" : "";
    }), En = he(() => i(Mn) || (i(R) ? "" : i(T).note ?? ""));
    function Un(W) {
      var _a;
      const fe = qn(i(T), W);
      !o() || !fe || fe.disabled || ((fe.info || fe.readout) && !fe.submenu ? pn(W) : (_a = e.onchoose) == null ? void 0 : _a.call(e, W, fe));
    }
    function gn(W) {
      const fe = {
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
      }[W.anchor], Ie = {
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
      }[W.justify], Ke = W.flow === "up" || W.flow === "down" ? {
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
        translate: `${fe[0]} ${Ie[0]}`,
        origin: `${fe[1]} ${Ie[1]}`,
        align: Ke
      };
    }
    const Rt = (W) => (W ?? "").replace(/\s*\n\s*/g, " "), $e = (W) => W ? W.submenu ? ", submenu" : W.info || W.readout ? ", information" : W.disabled ? ", unavailable" : W.radio || W.checked !== void 0 ? W.checked ? ", checked" : ", not checked" : "" : "";
    let Ut = ee("");
    function pn(W) {
      var _a;
      const fe = qn(i(T), W), Ie = [
        Rt(fe == null ? void 0 : fe.label),
        fe == null ? void 0 : fe.about
      ].filter(Boolean).join(". ");
      L(Ut, i(Ut) === Ie ? `${Ie} ` : Ie, true), (_a = e.onread) == null ? void 0 : _a.call(e, W, fe);
    }
    var St = R0(), Wn = _t(St);
    {
      var qe = (W) => {
        const fe = he(() => i(we) ?? e.at);
        var Ie = C0();
        let Xe;
        var Ke = S(Ie), Je = S(Ke), ct = S(Je), ut = S(ct);
        Wt(ut, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Pt = x(ut);
        Wt(Pt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var wt = x(Pt);
        Wt(wt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Qe = x(wt);
        Wt(Qe, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), k(ct), k(Je);
        var b = x(Je);
        {
          var Ye = (V) => {
            var be = k0();
            de(() => {
              ie(be, "r", i(ge)), ie(be, "fill", `url(#${He})`);
            }), U(V, be);
          };
          Ae(b, (V) => {
            i(X) || V(Ye);
          });
        }
        var pt = x(b);
        {
          var yn = (V) => {
            var be = er(), Me = _t(be);
            nt(Me, 17, () => i(T).shape.slices, (mt) => mt.id, (mt, it) => {
              const Jt = he(() => i(T).items[i(it).id]);
              var Dt = _0();
              de((Qt) => {
                var _a;
                ie(Dt, "d", Qt), ie(Dt, "data-slot", i(it).id), rt(Dt, 0, Er([
                  "hit",
                  {
                    off: !i(Jt) || i(it).enabled === false || ((_a = i(Jt)) == null ? void 0 : _a.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => pd(i(T).shape, i(it), i(K))
              ]), te("click", Dt, () => Un(i(it).id)), U(mt, Dt);
            }), U(V, be);
          };
          Ae(pt, (V) => {
            o() && !i(X) && V(yn);
          });
        }
        var bn = x(pt);
        {
          var Xt = (V) => {
            var be = S0();
            de((Me) => ie(be, "d", Me), [
              () => pd(i(T).shape, i(Ee), i(ve))
            ]), U(V, be);
          };
          Ae(bn, (V) => {
            i(Ee) && !i(X) && V(Xt);
          });
        }
        var Bt = x(bn);
        nt(Bt, 17, () => i(X) ? [] : i(H), hi, (V, be) => {
          const Me = he(() => G(i(be), i(se))), mt = he(() => G(i(be), i(ve)));
          var it = x0();
          de(() => {
            ie(it, "x1", i(Me).x), ie(it, "y1", i(Me).y), ie(it, "x2", i(mt).x), ie(it, "y2", i(mt).y);
          }), U(V, it);
        });
        var dt = x(Bt);
        nt(dt, 17, () => i(hn), hi, (V, be) => {
          var Me = T0();
          de(() => {
            ie(Me, "x1", i(be).x1), ie(Me, "y1", i(be).y1), ie(Me, "x2", i(be).x2), ie(Me, "y2", i(be).y2), rt(Me, 0, Er([
              "notch",
              {
                passed: i(be).passed
              }
            ]), "svelte-aa7qmt");
          }), U(V, Me);
        });
        var Mt = x(dt);
        {
          var It = (V) => {
            var be = E0();
            de(() => {
              ie(be, "x1", i(Tn).a.x), ie(be, "y1", i(Tn).a.y), ie(be, "x2", i(Tn).b.x), ie(be, "y2", i(Tn).b.y);
            }), U(V, be);
          };
          Ae(Mt, (V) => {
            i(Tn) && V(It);
          });
        }
        var rn = x(Mt);
        k(Ke);
        var Ze = x(Ke, 2);
        nt(Ze, 17, () => i(T).shape.slices, (V) => V.id, (V, be) => {
          const Me = he(() => i(T).items[i(be).id]);
          var mt = er(), it = _t(mt);
          {
            var Jt = (Dt) => {
              const Qt = he(() => {
                var _a;
                return d0(i(be).direction, i(oe), (_a = i(T).labels) == null ? void 0 : _a.rotate, {
                  ...M(),
                  ...i(T).labels,
                  ...i(Me).layout
                });
              }), Zt = he(() => gn(i(Qt)));
              var zn = A0();
              let wn;
              var $n = S(zn);
              {
                var ir = (pr) => {
                  t(pr, () => i(Me), () => i(be).id, () => false);
                };
                Ae($n, (pr) => {
                  i(Me).label && pr(ir);
                });
              }
              var Hi = x($n, 2);
              nt(Hi, 17, () => i(Me).list ?? [], hi, (pr, va, ys) => {
                t(pr, () => i(va), () => `${i(be).id}.${ys}`, () => true);
              }), k(zn), de(() => {
                rt(zn, 1, Er([
                  "group",
                  `flow-${i(Qt).flow}`
                ]), "svelte-aa7qmt"), ie(zn, "data-dir", i(be).direction), wn = Wt(zn, "", wn, {
                  left: `${i(Qt).x ?? ""}px`,
                  top: `${i(Qt).y ?? ""}px`,
                  translate: i(Zt).translate,
                  "transform-origin": i(Zt).origin,
                  "align-items": i(X) ? "stretch" : i(Zt).align,
                  transform: i(Qt).rotate ? `rotate(${i(Qt).rotate}deg)` : void 0
                });
              }), U(Dt, zn);
            };
            Ae(it, (Dt) => {
              var _a;
              i(Me) && (i(Me).label || ((_a = i(Me).list) == null ? void 0 : _a.length)) && Dt(Jt);
            });
          }
          U(V, mt);
        });
        var mn = x(Ze, 2);
        {
          var gt = (V) => {
            var be = M0();
            let Me;
            var mt = S(be, true);
            k(be), de(() => {
              Me = Wt(be, "", Me, {
                "--t": `${i(Te).top - i(Se)}px`
              }), Q(mt, i(T).label);
            }), U(V, be);
          };
          Ae(mn, (V) => {
            m() && i(T).label && V(gt);
          });
        }
        var Kt = x(mn, 2);
        {
          var On = (V) => {
            var be = P0();
            let Me;
            var mt = S(be, true);
            k(be), _n(be, (it) => L(ft, it), () => i(ft)), de(() => {
              rt(be, 1, Er([
                "about",
                {
                  note: !i(Mn)
                }
              ]), "svelte-aa7qmt"), Me = Wt(be, "", Me, {
                "--d": `${i(Te).bottom + i(Se)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${i(fn) ?? ""}px`
              }), Q(mt, i(En));
            }), U(V, be);
          };
          Ae(Kt, (V) => {
            g() && i(En) && V(On);
          });
        }
        var fr = x(Kt, 2), xr = S(fr, true);
        k(fr);
        var sr = x(fr, 2), N = S(sr, true);
        k(sr), k(Ie), _n(Ie, (V) => L(ye, V), () => i(ye)), de((V, be) => {
          rt(Ie, 1, Er([
            "pie",
            {
              pinned: o(),
              linear: i(X)
            }
          ]), "svelte-aa7qmt"), Xe = Wt(Ie, V, Xe, {
            left: `${i(fe).x ?? ""}px`,
            top: `${i(fe).y ?? ""}px`
          }), ie(Ie, "aria-label", i(T).label ?? "Pie menu"), ie(ct, "id", He), ie(ct, "r", i(ge)), ie(ut, "stop-opacity", i(Ce)), ie(Pt, "offset", 0.55 * i(oe) / i(ge)), ie(Pt, "stop-opacity", i(Ce)), ie(wt, "offset", i(Z) / i(ge)), ie(wt, "stop-opacity", i(_e3)), ie(rn, "r", i(X) ? 0 : i(se)), rt(rn, 0, Er([
            "center",
            {
              current: i(R) === Dn,
              target: i(T).shape.center.target
            }
          ]), "svelte-aa7qmt"), Q(xr, be), Q(N, i(Ut));
        }, [
          () => gd({
            ...e.colors,
            ...i(T).colors
          }),
          () => i(R) === Dn ? "Centre" : i(R) ? `${Rt(xn(qn(i(T), i(R)), i(R)))}${$e(qn(i(T), i(R)))}${i(Mn) ? `. ${i(Mn)}` : ""}` : ""
        ]), U(W, Ie);
      };
      Ae(Wn, (W) => {
        e.at && i(F) && W(qe);
      });
    }
    var Be = x(Wn, 2);
    {
      var xt = (W) => {
        var fe = L0();
        let Ie;
        de(() => Ie = Wt(fe, "", Ie, {
          left: `${i(ne).x ?? ""}px`,
          top: `${i(ne).y ?? ""}px`
        })), U(W, fe);
      };
      Ae(Be, (W) => {
        i(ne) && W(xt);
      });
    }
    U(n, St), At();
  }
  Sn([
    "click"
  ]);
  var I0 = rr('<rect height="1"></rect>'), O0 = rr('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function F0(n, e) {
    Et(e, true);
    let t = Nt(e, "hotX", 3, 0), r = Nt(e, "hotY", 3, 0), s = Nt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Nt(e, "scale", 3, 1), l = Nt(e, "dark", 3, "#000"), u = Nt(e, "light", 3, "#fff"), d = ee(Ht(s().x)), f = ee(Ht(s().y));
    const m = he(() => {
      const v = [];
      return e.rows.forEach((A, I) => {
        let T = 0;
        for (; T < A.length; ) {
          const C = A[T];
          if (C !== "X" && C !== ".") {
            T++;
            continue;
          }
          let E = T;
          for (; E < A.length && A[E] === C; ) E++;
          v.push({
            x: T,
            y: I,
            w: E - T,
            dark: C === "X"
          }), T = E;
        }
      }), v;
    }), g = he(() => Math.max(...e.rows.map((v) => v.length)));
    function y(v) {
      L(d, v.clientX, true), L(f, v.clientY, true);
    }
    var _ = O0();
    Cn("pointermove", Jr, y), Cn("pointerdown", Jr, y);
    let M;
    nt(_, 21, () => i(m), hi, (v, A) => {
      var I = I0();
      de(() => {
        ie(I, "x", i(A).x), ie(I, "y", i(A).y), ie(I, "width", i(A).w), ie(I, "fill", i(A).dark ? l() : u());
      }), U(v, I);
    }), k(_), de(() => {
      ie(_, "width", i(g) * o()), ie(_, "height", e.rows.length * o()), ie(_, "viewBox", `0 0 ${i(g) ?? ""} ${e.rows.length ?? ""}`), M = Wt(_, "", M, {
        left: `${i(d) - t() * o()}px`,
        top: `${i(f) - r() * o()}px`
      });
    }), U(n, _), At();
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
  function N0() {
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
  var D0 = q('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function $0(n, e) {
    Et(e, true);
    let t = ee(null), r = ee(0), s = ee(0);
    Tt(() => {
      if (jn.text, jn.x, jn.y, !i(t) || !jn.text) return;
      const d = i(t).getBoundingClientRect();
      L(r, Math.max(6, Math.min(innerWidth - d.width - 6, jn.x - d.width / 2)), true), L(s, jn.y + d.height > innerHeight - 6 ? Math.max(6, jn.below - d.height - 6) : jn.y, true);
    });
    var o = er(), l = _t(o);
    {
      var u = (d) => {
        var f = D0();
        let m;
        var g = S(f, true);
        k(f), _n(f, (y) => L(t, y), () => i(t)), de(() => {
          m = Wt(f, "", m, {
            left: `${i(r) ?? ""}px`,
            top: `${i(s) ?? ""}px`
          }), Q(g, jn.text);
        }), U(d, f);
      };
      Ae(l, (d) => {
        jn.text && d(u);
      });
    }
    U(n, o), At();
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
  function Yo() {
    return kr(() => Xr.open++), () => {
      kr(() => Xr.open = Math.max(0, Xr.open - 1));
    };
  }
  const Go = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", B0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), nf = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Ar = (n) => (n < 0 ? "-$" : "$") + B0.format(Math.abs(n)), wi = (n) => nf.format(n), bd = (n) => (n > 0 ? "+" : "") + nf.format(n), U0 = [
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
  ], Wc = (n, e) => `${U0[n] ?? ""} ${e}`;
  var W0 = q('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), z0 = q('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), j0 = q('<button type="button" class="svelte-16u5g1o">Cancel</button>'), H0 = q('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function V0(n, e) {
    Et(e, true);
    const t = he(Kh), r = he(() => ue.simPaused), s = () => void an.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      i(t).waiting && Qh(), ue.simPaused && s();
    }
    var l = H0(), u = S(l);
    {
      var d = (Se) => {
        var X = W0();
        U(Se, X);
      };
      Ae(u, (Se) => {
        i(t).waiting && Se(d);
      });
    }
    var f = x(u, 2), m = x(S(f), 2), g = x(S(m), 2);
    zt(g);
    var y = x(g, 2), _ = S(y);
    k(y), k(m), k(f);
    var M = x(f, 2), v = x(S(M), 2);
    nt(v, 16, () => Xh, (Se) => Se, (Se, X) => {
      const me = he(() => i(t)[X]);
      var Te = z0(), G = S(Te), H = S(G), Ee = S(H);
      k(H);
      var He = x(H, 2);
      zt(He);
      var et = x(He, 2), le = S(et);
      k(et), k(G);
      var B = x(G, 2), pe = S(B);
      k(B), k(Te), de((J, Ne, De, bt) => {
        Q(Ee, `${qw[X] ?? ""}:`), Hn(He, J), Q(le, `${Ne ?? ""}%`), Q(pe, `${De ?? ""} of ${bt ?? ""} requested`);
      }, [
        () => Math.round(i(me).percent * 100),
        () => Math.round(i(me).percent * 100),
        () => Ar(i(me).granted),
        () => Ar(i(me).requested)
      ]), te("input", He, (J) => Jh(X, Number(J.currentTarget.value) / 100)), U(Se, Te);
    }), k(M);
    var A = x(M, 2), I = x(S(A), 2), T = x(S(I), 2), C = S(T, true);
    k(T);
    var E = x(T, 4);
    let R;
    var F = S(E, true);
    k(E);
    var $ = x(E, 4), z = S($, true);
    k($);
    var Y = x($, 4), ye = S(Y, true);
    k(Y), k(I), k(A);
    var ke = x(A, 2), re = S(ke), oe = S(re);
    zt(oe), cn(), k(re);
    var K = x(re, 2), se = S(K);
    zt(se), cn(), k(K), k(ke);
    var ve = x(ke, 2), Z = S(ve);
    {
      var ge = (Se) => {
        var X = j0();
        te("click", X, function(...me) {
          Xw == null ? void 0 : Xw.apply(this, me);
        }), U(Se, X);
      };
      Ae(Z, (Se) => {
        i(t).waiting && Se(ge);
      });
    }
    var _e3 = x(Z, 2), Ce = S(_e3, true);
    k(_e3), k(ve), k(l), de((Se, X, me, Te) => {
      Hn(g, i(t).tax), Q(_, `${i(t).tax ?? ""}%`), Q(C, Se), R = rt(E, 1, "", null, R, {
        negative: i(t).cashFlow < 0,
        positive: i(t).cashFlow > 0
      }), Q(F, X), Q(z, me), Q(ye, Te), Vn(oe, i(t).auto), Vn(se, i(r)), _e3.disabled = !i(r) && !i(t).waiting, Q(Ce, i(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ar(i(t).collected),
      () => Ar(i(t).cashFlow),
      () => Ar(i(t).previous),
      () => Ar(i(t).current)
    ]), te("input", g, (Se) => $c(Number(Se.currentTarget.value))), te("change", oe, (Se) => Yw(Se.currentTarget.checked)), te("change", se, s), te("click", _e3, o), U(n, l), At();
  }
  Sn([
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
  function xo(n, e) {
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
  const q0 = "micropolis", Xo = "cities";
  function Y0() {
    return new Promise((n, e) => {
      const t = indexedDB.open(q0, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(Xo) || t.result.createObjectStore(Xo, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function ia(n, e) {
    const t = await Y0();
    try {
      return await new Promise((r, s) => {
        const o = e(t.transaction(Xo, n).objectStore(Xo));
        o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function G0() {
    return (await ia("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function X0(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await ia("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...s } = e;
    return s;
  }
  async function tl(n) {
    return ia("readonly", (e) => e.get(n));
  }
  async function K0(n) {
    await ia("readwrite", (e) => e.delete(n));
  }
  function oo(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const J0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, zc = Symbol.for("yaml.alias"), sc = Symbol.for("yaml.document"), Kr = Symbol.for("yaml.map"), sf = Symbol.for("yaml.pair"), Pr = Symbol.for("yaml.scalar"), qs = Symbol.for("yaml.seq"), hr = Symbol.for("yaml.node.type"), Ys = (n) => !!n && typeof n == "object" && n[hr] === zc, $i = (n) => !!n && typeof n == "object" && n[hr] === sc, Bi = (n) => !!n && typeof n == "object" && n[hr] === Kr, Rn = (n) => !!n && typeof n == "object" && n[hr] === sf, un = (n) => !!n && typeof n == "object" && n[hr] === Pr, Ui = (n) => !!n && typeof n == "object" && n[hr] === qs;
  function Pn(n) {
    if (n && typeof n == "object") switch (n[hr]) {
      case Kr:
      case qs:
        return true;
    }
    return false;
  }
  function Ln(n) {
    if (n && typeof n == "object") switch (n[hr]) {
      case zc:
      case Kr:
      case Pr:
      case qs:
        return true;
    }
    return false;
  }
  const of = (n) => (un(n) || Pn(n)) && !!n.anchor, os = Symbol("break visit"), Q0 = Symbol("skip children"), ki = Symbol("remove node");
  function Gs(n, e) {
    const t = Z0(e);
    $i(n) ? Cs(null, n.contents, t, Object.freeze([
      n
    ])) === ki && (n.contents = null) : Cs(null, n, t, Object.freeze([]));
  }
  Gs.BREAK = os;
  Gs.SKIP = Q0;
  Gs.REMOVE = ki;
  function Cs(n, e, t, r) {
    const s = e1(n, e, t, r);
    if (Ln(s) || Rn(s)) return t1(n, r, s), Cs(n, s, t, r);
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
      } else if (Rn(e)) {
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
  function Z0(n) {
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
  function e1(n, e, t, r) {
    var _a, _b2, _c2, _d2, _e3;
    if (typeof t == "function") return t(n, e, r);
    if (Bi(e)) return (_a = t.Map) == null ? void 0 : _a.call(t, n, e, r);
    if (Ui(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Rn(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (un(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Ys(e)) return (_e3 = t.Alias) == null ? void 0 : _e3.call(t, n, e, r);
  }
  function t1(n, e, t) {
    const r = e[e.length - 1];
    if (Pn(r)) r.items[n] = t;
    else if (Rn(r)) n === "key" ? r.key = t : r.value = t;
    else if ($i(r)) r.contents = t;
    else {
      const s = Ys(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${s} parent`);
    }
  }
  const n1 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, r1 = (n) => n.replace(/[!,[\]{}]/g, (e) => n1[e]);
  class Yn {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, Yn.defaultYaml, e), this.tags = Object.assign({}, Yn.defaultTags, t);
    }
    clone() {
      const e = new Yn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new Yn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: Yn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, Yn.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: Yn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, Yn.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + r1(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let s;
      if (e && r.length > 0 && Ln(e.contents)) {
        const o = {};
        Gs(e.contents, (l, u) => {
          Ln(u) && u.tag && (o[u.tag] = true);
        }), s = Object.keys(o);
      } else s = [];
      for (const [o, l] of r) o === "!!" && l === "tag:yaml.org,2002:" || (!e || s.some((u) => u.startsWith(l))) && t.push(`%TAG ${o} ${l}`);
      return t.join(`
`);
    }
  }
  Yn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  Yn.defaultTags = {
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
  function s1(n, e) {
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
  function ur(n, e, t) {
    if (Array.isArray(n)) return n.map((r, s) => ur(r, String(s), t));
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
      Object.defineProperty(this, hr, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: s, reviver: o } = {}) {
      if (!$i(e)) throw new TypeError("A document argument is required");
      const l = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = ur(this, "", l);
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
      if (u || (ur(l, null, t), u = r.get(l)), (u == null ? void 0 : u.res) === void 0) {
        const d = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(d);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = To(s, l, r)), u.count * u.aliasCount > o)) {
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
  function To(n, e, t) {
    if (Ys(e)) {
      const r = e.resolve(n), s = t && r && t.get(r);
      return s ? s.count * s.aliasCount : 0;
    } else if (Pn(e)) {
      let r = 0;
      for (const s of e.items) {
        const o = To(n, s, t);
        o > r && (r = o);
      }
      return r;
    } else if (Rn(e)) {
      const r = To(n, e.key, t), s = To(n, e.value, t);
      return Math.max(r, s);
    }
    return 1;
  }
  const uf = (n) => !n || typeof n != "function" && typeof n != "object";
  class yt extends jc {
    constructor(e) {
      super(Pr), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : ur(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  yt.BLOCK_FOLDED = "BLOCK_FOLDED";
  yt.BLOCK_LITERAL = "BLOCK_LITERAL";
  yt.PLAIN = "PLAIN";
  yt.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  yt.QUOTE_SINGLE = "QUOTE_SINGLE";
  const i1 = "tag:yaml.org,2002:";
  function o1(n, e, t) {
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
    if ($i(n) && (n = n.contents), Ln(n)) return n;
    if (Rn(n)) {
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
    (e == null ? void 0 : e.startsWith("!!")) && (e = i1 + e.slice(2));
    let f = o1(n, e, l.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const g = new yt(n);
        return d && (d.node = g), g;
      }
      f = n instanceof Map ? l[Kr] : Symbol.iterator in Object(n) ? l[qs] : l[Kr];
    }
    o && (o(f), delete t.onTagObj);
    const m = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new yt(n);
    return e ? m.tag = e : f.default || (m.tag = f.tag), d && (d.node = m), m;
  }
  function Ko(n, e, t) {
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
      return e && (t.schema = e), t.items = t.items.map((r) => Ln(r) || Rn(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (ci(e)) this.add(t);
      else {
        const [r, ...s] = e, o = this.get(r, true);
        if (Pn(o)) o.addIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, Ko(this.schema, s, t));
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
        if (!Rn(t)) return false;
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
        else if (o === void 0 && this.schema) this.set(r, Ko(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
  }
  const a1 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function Ir(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const ds = (n, e, t) => n.endsWith(`
`) ? Ir(t, e) : t.includes(`
`) ? `
` + Ir(t, e) : (n.endsWith(" ") ? "" : " ") + t, hf = "flow", ic = "block", Eo = "quoted";
  function oa(n, e, t = "flow", { indentAtStart: r, lineWidth: s = 80, minContentWidth: o = 20, onFold: l, onOverflow: u } = {}) {
    if (!s || s < 0) return n;
    s < o && (o = 0);
    const d = Math.max(1 + o, 1 + s - e.length);
    if (n.length <= d) return n;
    const f = [], m = {};
    let g = s - e.length;
    typeof r == "number" && (r > s - Math.max(2, o) ? f.push(0) : g = s - r);
    let y, _, M = false, v = -1, A = -1, I = -1;
    t === ic && (v = wd(n, v, e.length), v !== -1 && (g = v + d));
    for (let C; C = n[v += 1]; ) {
      if (t === Eo && C === "\\") {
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
        I = v;
      }
      if (C === `
`) t === ic && (v = wd(n, v, e.length)), g = v + e.length + d, y = void 0;
      else {
        if (C === " " && _ && _ !== " " && _ !== `
` && _ !== "	") {
          const E = n[v + 1];
          E && E !== " " && E !== `
` && E !== "	" && (y = v);
        }
        if (v >= g) if (y) f.push(y), g = y + d, y = void 0;
        else if (t === Eo) {
          for (; _ === " " || _ === "	"; ) _ = C, C = n[v += 1], M = true;
          const E = v > I + 1 ? v - 2 : A - 1;
          if (m[E]) return n;
          f.push(E), m[E] = true, g = E + d, y = void 0;
        } else M = true;
      }
      _ = C;
    }
    if (M && u && u(), f.length === 0) return n;
    l && l();
    let T = n.slice(0, f[0]);
    for (let C = 0; C < f.length; ++C) {
      const E = f[C], R = f[C + 1] || n.length;
      E === 0 ? T = `
${e}${n.slice(0, R)}` : (t === Eo && m[E] && (T += `${n[E]}\\`), T += `
${e}${n.slice(E + 1, R)}`);
    }
    return T;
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
  const aa = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), la = (n) => /^(%|---|\.\.\.)/m.test(n);
  function l1(n, e, t) {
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
    const { implicitKey: r } = e, s = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (la(n) ? "  " : "");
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
    return l = u ? l + t.slice(u) : t, r ? l : oa(l, o, Eo, aa(e, false));
  }
  function oc(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return _i(n, e);
    const t = e.indent || (la(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : oa(r, t, hf, aa(e, false));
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
  function Ao({ comment: n, type: e, value: t }, r, s, o) {
    const { blockQuote: l, commentString: u, lineWidth: d } = r.options;
    if (!l || /\n[\t ]+$/.test(t)) return Rs(t, r);
    const f = r.indent || (r.forceBlockIndent || la(t) ? "  " : ""), m = l === "literal" ? true : l === "folded" || e === yt.BLOCK_FOLDED ? false : e === yt.BLOCK_LITERAL ? true : !l1(t, d, f.length);
    if (!t) return m ? `|
` : `>
`;
    let g, y;
    for (y = t.length; y > 0; --y) {
      const R = t[y - 1];
      if (R !== `
` && R !== "	" && R !== " ") break;
    }
    let _ = t.substring(y);
    const M = _.indexOf(`
`);
    M === -1 ? g = "-" : t === _ || M !== _.length - 1 ? (g = "+", o && o()) : g = "", _ && (t = t.slice(0, -_.length), _[_.length - 1] === `
` && (_ = _.slice(0, -1)), _ = _.replace(ac, `$&${f}`));
    let v = false, A, I = -1;
    for (A = 0; A < t.length; ++A) {
      const R = t[A];
      if (R === " ") v = true;
      else if (R === `
`) I = A;
      else break;
    }
    let T = t.substring(0, I < A ? I + 1 : A);
    T && (t = t.substring(T.length), T = T.replace(/\n+/g, `$&${f}`));
    let E = (v ? f ? "2" : "1" : "") + g;
    if (n && (E += " " + u(n.replace(/ ?[\r\n]+/g, " ")), s && s()), !m) {
      const R = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let F = false;
      const $ = aa(r, true);
      l !== "folded" && e !== yt.BLOCK_FOLDED && ($.onOverflow = () => {
        F = true;
      });
      const z = oa(`${T}${R}${_}`, f, ic, $);
      if (!F) return `>${E}
${f}${z}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${E}
${f}${T}${t}${_}`;
  }
  function c1(n, e, t, r) {
    const { type: s, value: o } = n, { actualString: l, implicitKey: u, indent: d, indentStep: f, inFlow: m } = e;
    if (u && o.includes(`
`) || m && /[[\]{},]/.test(o)) return Rs(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || m || !o.includes(`
`) ? Rs(o, e) : Ao(n, e, t, r);
    if (!u && !m && s !== yt.PLAIN && o.includes(`
`)) return Ao(n, e, t, r);
    if (la(o)) {
      if (d === "") return e.forceBlockIndent = true, Ao(n, e, t, r);
      if (u && d === f) return Rs(o, e);
    }
    const g = o.replace(/\n+/g, `$&
${d}`);
    if (l) {
      const y = (v) => {
        var _a;
        return v.default && v.tag !== "tag:yaml.org,2002:str" && ((_a = v.test) == null ? void 0 : _a.test(g));
      }, { compat: _, tags: M } = e.doc.schema;
      if (M.some(y) || (_ == null ? void 0 : _.some(y))) return Rs(o, e);
    }
    return u ? g : oa(g, d, hf, aa(e, false));
  }
  function Vc(n, e, t, r) {
    const { implicitKey: s, inFlow: o } = e, l = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: u } = n;
    u !== yt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(l.value) && (u = yt.QUOTE_DOUBLE);
    const d = (m) => {
      switch (m) {
        case yt.BLOCK_FOLDED:
        case yt.BLOCK_LITERAL:
          return s || o ? Rs(l.value, e) : Ao(l, e, t, r);
        case yt.QUOTE_DOUBLE:
          return _i(l.value, e);
        case yt.QUOTE_SINGLE:
          return oc(l.value, e);
        case yt.PLAIN:
          return c1(l, e, t, r);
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
      commentString: a1,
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
  function u1(n, e) {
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
  function d1(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const s = [], o = (un(n) || Pn(n)) && n.anchor;
    o && af(o) && (t.add(o), s.push(`&${o}`));
    const l = n.tag ?? (e.default ? null : e.tag);
    return l && s.push(r.directives.tagString(l)), s.join(" ");
  }
  function zs(n, e, t, r) {
    var _a;
    if (Rn(n)) return n.toString(e, t, r);
    if (Ys(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a = e.resolvedAliases) == null ? void 0 : _a.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let s;
    const o = Ln(n) ? n : e.doc.createNode(n, {
      onTagObj: (d) => s = d
    });
    s ?? (s = u1(e.doc.schema.tags, o));
    const l = d1(o, s, e);
    l.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + l.length + 1);
    const u = typeof s.stringify == "function" ? s.stringify(o, e, t, r) : un(o) ? Vc(o, e, t, r) : o.toString(e, t, r);
    return l ? un(o) || u[0] === "{" || u[0] === "[" ? `${l} ${u}` : `${l}
${e.indent}${u}` : u;
  }
  function h1({ key: n, value: e }, t, r, s) {
    const { allNullValues: o, doc: l, indent: u, indentStep: d, options: { commentString: f, indentSeq: m, simpleKeys: g } } = t;
    let y = Ln(n) && n.comment || null;
    if (g) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (Pn(n) || !Ln(n) && typeof n == "object") {
        const $ = "With simple keys, collection cannot be used as a key value";
        throw new Error($);
      }
    }
    let _ = !g && (!n || y && e == null && !t.inFlow || Pn(n) || (un(n) ? n.type === yt.BLOCK_FOLDED || n.type === yt.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !_ && (g || !o),
      indent: u + d
    });
    let M = false, v = false, A = zs(n, t, () => M = true, () => v = true);
    if (!_ && !t.inFlow && A.length > 1024) {
      if (g) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      _ = true;
    }
    if (t.inFlow) {
      if (o || e == null) return M && r && r(), A === "" ? "?" : _ ? `? ${A}` : A;
    } else if (o && !g || e == null && _) return A = `? ${A}`, y && !M ? A += ds(A, t.indent, f(y)) : v && s && s(), A;
    M && (y = null), _ ? (y && (A += ds(A, t.indent, f(y))), A = `? ${A}
${u}:`) : (A = `${A}:`, y && (A += ds(A, t.indent, f(y))));
    let I, T, C;
    Ln(e) ? (I = !!e.spaceBefore, T = e.commentBefore, C = e.comment) : (I = false, T = null, C = null, e && typeof e == "object" && (e = l.createNode(e))), t.implicitKey = false, !_ && !y && un(e) && (t.indentAtStart = A.length + 1), v = false, !m && d.length >= 2 && !t.inFlow && !_ && Ui(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let E = false;
    const R = zs(e, t, () => E = true, () => v = true);
    let F = " ";
    if (y || I || T) {
      if (F = I ? `
` : "", T) {
        const $ = f(T);
        F += `
${Ir($, t.indent)}`;
      }
      R === "" && !t.inFlow ? F === `
` && C && (F = `

`) : F += `
${t.indent}`;
    } else if (!_ && Pn(e)) {
      const $ = R[0], z = R.indexOf(`
`), Y = z !== -1, ye = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (Y || !ye) {
        let ke = false;
        if (Y && ($ === "&" || $ === "!")) {
          let re = R.indexOf(" ");
          $ === "&" && re !== -1 && re < z && R[re + 1] === "!" && (re = R.indexOf(" ", re + 1)), (re === -1 || z < re) && (ke = true);
        }
        ke || (F = `
${t.indent}`);
      }
    } else (R === "" || R[0] === `
`) && (F = "");
    return A += F + R, t.inFlow ? E && r && r() : C && !E ? A += ds(A, t.indent, f(C)) : v && s && s(), A;
  }
  function pf(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const ao = "<<", Br = {
    identify: (n) => n === ao || typeof n == "symbol" && n.description === ao,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new yt(Symbol(ao)), {
      addToJSMap: mf
    }),
    stringify: () => ao
  }, f1 = (n, e) => (Br.identify(e) || un(e) && (!e.type || e.type === yt.PLAIN) && Br.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === Br.tag && t.default));
  function mf(n, e, t) {
    const r = vf(n, t);
    if (Ui(r)) for (const s of r.items) nl(n, e, s);
    else if (Array.isArray(r)) for (const s of r) nl(n, e, s);
    else nl(n, e, r);
  }
  function nl(n, e, t) {
    const r = vf(n, t);
    if (!Bi(r)) throw new Error("Merge sources must be maps or map aliases");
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
    if (Ln(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (f1(n, t)) mf(n, e, r);
    else {
      const s = ur(t, "", n);
      if (e instanceof Map) e.set(s, ur(r, s, n));
      else if (e instanceof Set) e.add(s);
      else {
        const o = p1(t, s, n), l = ur(r, o, n);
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
  function p1(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (Ln(n) && (t == null ? void 0 : t.doc)) {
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
    return new Xn(r, s);
  }
  class Xn {
    constructor(e, t = null) {
      Object.defineProperty(this, hr, {
        value: sf
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Ln(t) && (t = t.clone(e)), Ln(r) && (r = r.clone(e)), new Xn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return gf(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? h1(this, e, t, r) : JSON.stringify(this);
    }
  }
  function yf(n, e, t) {
    return (e.inFlow ?? n.flow ? v1 : m1)(n, e, t);
  }
  function m1({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: s, itemIndent: o, onChompKeep: l, onComment: u }) {
    const { indent: d, options: { commentString: f } } = t, m = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let g = false;
    const y = [];
    for (let M = 0; M < e.length; ++M) {
      const v = e[M];
      let A = null;
      if (Ln(v)) !g && v.spaceBefore && y.push(""), Jo(t, y, v.commentBefore, g), v.comment && (A = v.comment);
      else if (Rn(v)) {
        const T = Ln(v.key) ? v.key : null;
        T && (!g && T.spaceBefore && y.push(""), Jo(t, y, T.commentBefore, g));
      }
      g = false;
      let I = zs(v, m, () => A = null, () => g = true);
      A && (I += ds(I, o, f(A))), g && A && (g = false), y.push(r + I);
    }
    let _;
    if (y.length === 0) _ = s.start + s.end;
    else {
      _ = y[0];
      for (let M = 1; M < y.length; ++M) {
        const v = y[M];
        _ += v ? `
${d}${v}` : `
`;
      }
    }
    return n ? (_ += `
` + Ir(f(n), d), u && u()) : g && l && l(), _;
  }
  function v1({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: s, indentStep: o, flowCollectionPadding: l, options: { commentString: u } } = e;
    r += o;
    const d = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, m = 0;
    const g = [];
    for (let M = 0; M < n.length; ++M) {
      const v = n[M];
      let A = null;
      if (Ln(v)) v.spaceBefore && g.push(""), Jo(e, g, v.commentBefore, false), v.comment && (A = v.comment);
      else if (Rn(v)) {
        const T = Ln(v.key) ? v.key : null;
        T && (T.spaceBefore && g.push(""), Jo(e, g, T.commentBefore, false), T.comment && (f = true));
        const C = Ln(v.value) ? v.value : null;
        C ? (C.comment && (A = C.comment), C.commentBefore && (f = true)) : v.value == null && (T == null ? void 0 : T.comment) && (A = T.comment);
      }
      A && (f = true);
      let I = zs(v, d, () => A = null);
      f || (f = g.length > m || I.includes(`
`)), M < n.length - 1 ? I += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = g.reduce((T, C) => T + C.length + 2, 2) + (I.length + 2) > e.options.lineWidth)), f && (I += ",")), A && (I += ds(I, r, u(A))), g.push(I), m = g.length;
    }
    const { start: y, end: _ } = t;
    if (g.length === 0) return y + _;
    if (!f) {
      const M = g.reduce((v, A) => v + A.length + 2, 2);
      f = e.options.lineWidth > 0 && M > e.options.lineWidth;
    }
    if (f) {
      let M = y;
      for (const v of g) M += v ? `
${o}${s}${v}` : `
`;
      return `${M}
${s}${_}`;
    } else return `${y}${l}${g.join(" ")}${l}${_}`;
  }
  function Jo({ indent: n, options: { commentString: e } }, t, r, s) {
    if (r && s && (r = r.replace(/^\n+/, "")), r) {
      const o = Ir(e(r), n);
      t.push(o.trimStart());
    }
  }
  function hs(n, e) {
    const t = un(e) ? e.value : e;
    for (const r of n) if (Rn(r) && (r.key === e || r.key === t || un(r.key) && r.key.value === t)) return r;
  }
  class cr extends df {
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
      Rn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Xn(e, e == null ? void 0 : e.value) : r = new Xn(e.key, e.value);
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
      this.add(new Xn(e, t), true);
    }
    toJSON(e, t, r) {
      const s = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(s);
      for (const o of this.items) gf(t, s, o);
      return s;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const s of this.items) if (!Rn(s)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);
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
    nodeClass: cr,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return Bi(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => cr.from(n, e, t)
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
      for (const o of this.items) r.push(ur(o, String(s++), t));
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
  }, ca = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Vc(n, e, t, r);
    }
  }, ua = {
    identify: (n) => n == null,
    createNode: () => new yt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new yt(null),
    stringify: ({ source: n }, e) => typeof n == "string" && ua.test.test(n) ? n : e.options.nullStr
  }, Yc = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new yt(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Yc.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function Sr({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
    stringify: Sr
  }, wf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Sr(n);
    }
  }, kf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new yt(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: Sr
  }, da = (n) => typeof n == "bigint" || Number.isInteger(n), Gc = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function _f(n, e, t) {
    const { value: r } = n;
    return da(r) && r >= 0 ? t + r.toString(e) : Sr(n);
  }
  const Sf = {
    identify: (n) => da(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Gc(n, 2, 8, t),
    stringify: (n) => _f(n, 8, "0o")
  }, xf = {
    identify: da,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Gc(n, 0, 10, t),
    stringify: Sr
  }, Tf = {
    identify: (n) => da(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Gc(n, 2, 16, t),
    stringify: (n) => _f(n, 16, "0x")
  }, g1 = [
    Xs,
    Ks,
    ca,
    ua,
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
  const co = ({ value: n }) => JSON.stringify(n), y1 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: co
    },
    {
      identify: (n) => n == null,
      createNode: () => new yt(null),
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
  ], b1 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, w1 = [
    Xs,
    Ks
  ].concat(y1, b1), Xc = {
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
      if (e ?? (e = yt.BLOCK_LITERAL), e !== yt.QUOTE_DOUBLE) {
        const d = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / d), m = new Array(f);
        for (let g = 0, y = 0; g < f; ++g, y += d) m[g] = u.substr(y, d);
        u = m.join(e === yt.BLOCK_LITERAL ? `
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
      if (!Rn(r)) {
        if (Bi(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const s = r.items[0] || new Xn(new yt(null));
          if (r.commentBefore && (s.key.commentBefore = s.key.commentBefore ? `${r.commentBefore}
${s.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = s.value ?? s.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = s;
        }
        n.items[t] = Rn(r) ? r : new Xn(r);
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
      super(), this.add = cr.prototype.add.bind(this), this.delete = cr.prototype.delete.bind(this), this.get = cr.prototype.get.bind(this), this.has = cr.prototype.has.bind(this), this.set = cr.prototype.set.bind(this), this.tag = Fs.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const s of this.items) {
        let o, l;
        if (Rn(s) ? (o = ur(s.key, "", t), l = ur(s.value, o, t)) : o = ur(s, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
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
    resolve: () => new yt(true),
    stringify: Mf
  }, Cf = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new yt(false),
    stringify: Mf
  }, k1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Sr
  }, _1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Sr(n);
    }
  }, S1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new yt(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: Sr
  }, Wi = (n) => typeof n == "bigint" || Number.isInteger(n);
  function ha(n, e, t, { intAsBigInt: r }) {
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
    return Sr(n);
  }
  const x1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => ha(n, 2, 2, t),
    stringify: (n) => Qc(n, 2, "0b")
  }, T1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => ha(n, 1, 8, t),
    stringify: (n) => Qc(n, 8, "0")
  }, E1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => ha(n, 0, 10, t),
    stringify: Sr
  }, A1 = {
    identify: Wi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => ha(n, 2, 16, t),
    stringify: (n) => Qc(n, 16, "0x")
  };
  class Ns extends cr {
    constructor(e) {
      super(e), this.tag = Ns.tag;
    }
    add(e) {
      let t;
      Rn(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Xn(e.key, null) : t = new Xn(e, null), hs(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = hs(this.items, e);
      return !t && Rn(r) ? un(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = hs(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new Xn(e));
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
      if (Bi(n)) {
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
    else if (isNaN(e) || !isFinite(e)) return Sr(n);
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
  }, fa = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(fa.test);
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
    ca,
    ua,
    Pf,
    Cf,
    x1,
    T1,
    E1,
    A1,
    k1,
    _1,
    S1,
    Xc,
    Br,
    Jc,
    Kc,
    Zc,
    Rf,
    If,
    fa
  ], Sd = /* @__PURE__ */ new Map([
    [
      "core",
      g1
    ],
    [
      "failsafe",
      [
        Xs,
        Ks,
        ca
      ]
    ],
    [
      "json",
      w1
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
    merge: Br,
    null: ua,
    omap: Jc,
    pairs: Kc,
    seq: Ks,
    set: Zc,
    timestamp: fa
  }, M1 = {
    "tag:yaml.org,2002:binary": Xc,
    "tag:yaml.org,2002:merge": Br,
    "tag:yaml.org,2002:omap": Jc,
    "tag:yaml.org,2002:pairs": Kc,
    "tag:yaml.org,2002:set": Zc,
    "tag:yaml.org,2002:timestamp": fa
  };
  function rl(n, e, t) {
    const r = Sd.get(e);
    if (r && !n) return t && !r.includes(Br) ? r.concat(Br) : r.slice();
    let s = r;
    if (!s) if (Array.isArray(n)) s = [];
    else {
      const o = Array.from(Sd.keys()).filter((l) => l !== "yaml11").map((l) => JSON.stringify(l)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) s = s.concat(o);
    else typeof n == "function" && (s = n(s.slice()));
    return t && (s = s.concat(Br)), s.reduce((o, l) => {
      const u = typeof l == "string" ? xd[l] : l;
      if (!u) {
        const d = JSON.stringify(l), f = Object.keys(xd).map((m) => JSON.stringify(m)).join(", ");
        throw new Error(`Unknown custom tag ${d}; use one of ${f}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const P1 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class tu {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: s, schema: o, sortMapEntries: l, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? rl(e, "compat") : e ? rl(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = s ? M1 : {}, this.tags = rl(t, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, Kr, {
        value: Xs
      }), Object.defineProperty(this, Pr, {
        value: ca
      }), Object.defineProperty(this, qs, {
        value: Ks
      }), this.sortMapEntries = typeof l == "function" ? l : l === true ? P1 : null;
    }
    clone() {
      const e = Object.create(tu.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function C1(n, e) {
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
      if (Ln(n.contents)) {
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
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, hr, {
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (l = this.directives.yaml.version)) : this.directives = new Yn({
        version: l
      }), this.setSchema(l, r), this.contents = e === void 0 ? null : this.createNode(e, s, r);
    }
    clone() {
      const e = Object.create(zi.prototype, {
        [hr]: {
          value: sc
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Ln(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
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
        const A = (T) => typeof T == "number" || T instanceof String || T instanceof Number, I = t.filter(A).map(String);
        I.length > 0 && (t = t.concat(I)), s = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: l, flow: u, keepUndefined: d, onTagObj: f, tag: m } = r ?? {}, { onAnchor: g, setAnchors: y, sourceObjects: _ } = s1(this, l || "a"), M = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: d ?? false,
        onAnchor: g,
        onTagObj: f,
        replacer: s,
        schema: this.schema,
        sourceObjects: _
      }, v = Li(e, m, M);
      return u && Pn(v) && (v.flow = true), y(), v;
    }
    createPair(e, t, r = {}) {
      const s = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new Xn(s, o);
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
      this.contents == null ? this.contents = Ko(this.schema, [
        e
      ], t) : xs(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      ci(e) ? this.contents = t : this.contents == null ? this.contents = Ko(this.schema, Array.from(e), t) : xs(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new Yn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new Yn({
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
      }, d = ur(this.contents, t ?? "", u);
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
      return C1(this, e);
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
  class L1 extends Of {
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
    let d = false, f = u, m = u, g = "", y = "", _ = false, M = false, v = null, A = null, I = null, T = null, C = null, E = null, R = null;
    for (const z of n) switch (M && (z.type !== "space" && z.type !== "newline" && z.type !== "comma" && o(z.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), M = false), v && (f && z.type !== "comment" && z.type !== "newline" && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), v = null), z.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && z.source.includes("	") && (v = z), m = true;
        break;
      case "comment": {
        m || o(z, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const Y = z.source.substring(1) || " ";
        g ? g += y + Y : g = Y, y = "", f = false;
        break;
      }
      case "newline":
        f ? g ? g += z.source : (!E || t !== "seq-item-ind") && (d = true) : y += z.source, f = true, _ = true, (A || I) && (T = z), m = true;
        break;
      case "anchor":
        A && o(z, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), z.source.endsWith(":") && o(z.offset + z.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), A = z, R ?? (R = z.offset), f = false, m = false, M = true;
        break;
      case "tag": {
        I && o(z, "MULTIPLE_TAGS", "A node can have at most one tag"), I = z, R ?? (R = z.offset), f = false, m = false, M = true;
        break;
      }
      case t:
        (A || I) && o(z, "BAD_PROP_ORDER", `Anchors and tags must be after the ${z.source} indicator`), E && o(z, "UNEXPECTED_TOKEN", `Unexpected ${z.source} in ${e ?? "collection"}`), E = z, f = t === "seq-item-ind" || t === "explicit-key-ind", m = false;
        break;
      case "comma":
        if (e) {
          C && o(z, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), C = z, f = false, m = false;
          break;
        }
      default:
        o(z, "UNEXPECTED_TOKEN", `Unexpected ${z.type} token`), f = false, m = false;
    }
    const F = n[n.length - 1], $ = F ? F.offset + F.source.length : s;
    return M && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), v && (f && v.indent <= l || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: C,
      found: E,
      spaceBefore: d,
      comment: g,
      hasNewline: _,
      anchor: A,
      tag: I,
      newlineAfterProp: T,
      end: $,
      start: R ?? $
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
  function R1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a;
    const l = (o == null ? void 0 : o.nodeClass) ?? cr, u = new l(t.schema);
    t.atRoot && (t.atRoot = false);
    let d = r.offset, f = null;
    for (const m of r.items) {
      const { start: g, key: y, sep: _, value: M } = m, v = js(g, {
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
      const I = v.end, T = y ? n(t, y, v, s) : e(t, I, g, null, v, s);
      t.schema.compat && lc(r.indent, y, s), t.atKey = false, Ff(t, u.items, T) && s(I, "DUPLICATE_KEY", "Map keys must be unique");
      const C = js(_ ?? [], {
        indicator: "map-value-ind",
        next: M,
        offset: T.range[2],
        onError: s,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (d = C.end, C.found) {
        A && ((M == null ? void 0 : M.type) === "block-map" && !C.hasNewline && s(d, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && v.start < C.found.offset - 1024 && s(T.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const E = M ? n(t, M, C, s) : e(t, d, _, null, C, s);
        t.schema.compat && lc(r.indent, M, s), d = E.range[2];
        const R = new Xn(T, E);
        t.options.keepSourceTokens && (R.srcToken = m), u.items.push(R);
      } else {
        A && s(T.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), C.comment && (T.comment ? T.comment += `
` + C.comment : T.comment = C.comment);
        const E = new Xn(T);
        t.options.keepSourceTokens && (E.srcToken = m), u.items.push(E);
      }
    }
    return f && f < d && s(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      d,
      f ?? d
    ], u;
  }
  function I1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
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
  function O1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a;
    const l = r.start.source === "{", u = l ? "flow map" : "flow sequence", d = (o == null ? void 0 : o.nodeClass) ?? (l ? cr : gs), f = new d(t.schema);
    f.flow = true;
    const m = t.atRoot;
    m && (t.atRoot = false), t.atKey && (t.atKey = false);
    let g = r.offset + r.start.source.length;
    for (let A = 0; A < r.items.length; ++A) {
      const I = r.items[A], { start: T, key: C, sep: E, value: R } = I, F = js(T, {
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
        !l && t.options.strict && Ri(C) && s(C, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (A === 0) F.comma && s(F.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (F.comma || s(F.start, "MISSING_CHAR", `Missing , between ${u} items`), F.comment) {
        let $ = "";
        e: for (const z of T) switch (z.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            $ = z.source.substring(1);
            break e;
          default:
            break e;
        }
        if ($) {
          let z = f.items[f.items.length - 1];
          Rn(z) && (z = z.value ?? z.key), z.comment ? z.comment += `
` + $ : z.comment = $, F.comment = F.comment.substring($.length + 1);
        }
      }
      if (!l && !E && !F.found) {
        const $ = R ? n(t, R, F, s) : e(t, F.end, E, null, F, s);
        f.items.push($), g = $.range[2], il(R) && s($.range, "BLOCK_IN_FLOW", sl);
      } else {
        t.atKey = true;
        const $ = F.end, z = C ? n(t, C, F, s) : e(t, $, T, null, F, s);
        il(C) && s(z.range, "BLOCK_IN_FLOW", sl), t.atKey = false;
        const Y = js(E ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: R,
          offset: z.range[2],
          onError: s,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (Y.found) {
          if (!l && !F.found && t.options.strict) {
            if (E) for (const re of E) {
              if (re === Y.found) break;
              if (re.type === "newline") {
                s(re, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            F.start < Y.found.offset - 1024 && s(Y.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else R && ("source" in R && ((_a = R.source) == null ? void 0 : _a[0]) === ":" ? s(R, "MISSING_CHAR", `Missing space after : in ${u}`) : s(Y.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const ye = R ? n(t, R, Y, s) : Y.found ? e(t, Y.end, E, null, Y, s) : null;
        ye ? il(R) && s(ye.range, "BLOCK_IN_FLOW", sl) : Y.comment && (z.comment ? z.comment += `
` + Y.comment : z.comment = Y.comment);
        const ke = new Xn(z, ye);
        if (t.options.keepSourceTokens && (ke.srcToken = I), l) {
          const re = f;
          Ff(t, re.items, z) && s($, "DUPLICATE_KEY", "Map keys must be unique"), re.items.push(ke);
        } else {
          const re = new cr(t.schema);
          re.flow = true, re.items.push(ke);
          const oe = (ye ?? z).range;
          re.range = [
            z.range[0],
            oe[1],
            oe[2]
          ], f.items.push(re);
        }
        g = ye ? ye.range[2] : Y.end;
      }
    }
    const y = l ? "}" : "]", [_, ...M] = r.end;
    let v = g;
    if ((_ == null ? void 0 : _.source) === y) v = _.offset + _.source.length;
    else {
      const A = u[0].toUpperCase() + u.substring(1), I = m ? `${A} must end with a ${y}` : `${A} in block collection must be sufficiently indented and end with a ${y}`;
      s(g, m ? "MISSING_CHAR" : "BAD_INDENT", I), _ && _.source.length !== 1 && M.unshift(_);
    }
    if (M.length > 0) {
      const A = ji(M, v, t.options.strict, s);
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
    const l = t.type === "block-map" ? R1(n, e, t, r, o) : t.type === "block-seq" ? I1(n, e, t, r, o) : O1(n, e, t, r, o), u = l.constructor;
    return s === "!" || s === u.tagName ? (l.tag = u.tagName, l) : (s && (l.tag = s), l);
  }
  function F1(n, e, t, r, s) {
    var _a;
    const o = r.tag, l = o ? e.directives.tagName(o.source, (y) => s(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: _ } = r, M = y && o ? y.offset > o.offset ? y : o : y ?? o;
      M && (!_ || _.offset < M.offset) && s(M, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !l || l === "!" || l === cr.tagName && u === "map" || l === gs.tagName && u === "seq") return ol(n, e, t, s, l);
    let d = e.schema.tags.find((y) => y.tag === l && y.collection === u);
    if (!d) {
      const y = e.schema.knownTags[l];
      if ((y == null ? void 0 : y.collection) === u) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), d = y;
      else return y ? s(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${u} collection, but expects ${y.collection ?? "scalar"}`, true) : s(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${l}`, true), ol(n, e, t, s, l);
    }
    const f = ol(n, e, t, s, l, d), m = ((_a = d.resolve) == null ? void 0 : _a.call(d, f, (y) => s(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, g = Ln(m) ? m : new yt(m);
    return g.range = f.range, g.tag = l, (d == null ? void 0 : d.format) && (g.format = d.format), g;
  }
  function N1(n, e, t) {
    const r = e.offset, s = D1(e, n.options.strict, t);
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
    const o = s.mode === ">" ? yt.BLOCK_FOLDED : yt.BLOCK_LITERAL, l = e.source ? $1(e.source) : [];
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
      const [A, I] = l[v];
      if (I === "" || I === "\r") s.indent === 0 && A.length > d && (d = A.length);
      else {
        A.length < d && t(f + A.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), s.indent === 0 && (d = A.length), m = v, d === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += A.length + I.length + 1;
    }
    for (let v = l.length - 1; v >= u; --v) l[v][0].length > d && (u = v + 1);
    let g = "", y = "", _ = false;
    for (let v = 0; v < m; ++v) g += l[v][0].slice(d) + `
`;
    for (let v = m; v < u; ++v) {
      let [A, I] = l[v];
      f += A.length + I.length + 1;
      const T = I[I.length - 1] === "\r";
      if (T && (I = I.slice(0, -1)), I && A.length < d) {
        const E = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - I.length - (T ? 2 : 1), "BAD_INDENT", E), A = "";
      }
      o === yt.BLOCK_LITERAL ? (g += y + A.slice(d) + I, y = `
`) : A.length > d || I[0] === "	" ? (y === " " ? y = `
` : !_ && y === `
` && (y = `

`), g += y + A.slice(d) + I, y = `
`, _ = true) : I === "" ? y === `
` ? g += `
` : y = `
` : (g += y + I, y = " ", _ = false);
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
  function D1({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: s } = e[0], o = s[0];
    let l = 0, u = "", d = -1;
    for (let y = 1; y < s.length; ++y) {
      const _ = s[y];
      if (!u && (_ === "-" || _ === "+")) u = _;
      else {
        const M = Number(_);
        !l && M ? l = M : d === -1 && (d = n + y);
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
          const M = `Unexpected token in block scalar header: ${_.type}`;
          r(_, "UNEXPECTED_TOKEN", M);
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
  function B1(n, e, t) {
    const { offset: r, type: s, source: o, end: l } = n;
    let u, d;
    const f = (y, _, M) => t(r + y, _, M);
    switch (s) {
      case "scalar":
        u = yt.PLAIN, d = U1(o, f);
        break;
      case "single-quoted-scalar":
        u = yt.QUOTE_SINGLE, d = W1(o, f);
        break;
      case "double-quoted-scalar":
        u = yt.QUOTE_DOUBLE, d = z1(o, f);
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
  function U1(n, e) {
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
  function W1(n, e) {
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
  function z1(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const s = n[r];
      if (!(s === "\r" && n[r + 1] === `
`)) if (s === `
`) {
        const { fold: o, offset: l } = j1(n, r);
        t += o, r = l;
      } else if (s === "\\") {
        let o = n[++r];
        const l = H1[o];
        if (l) t += l;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += V1(n, r + 1, u, e), r += u;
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
  function j1(n, e) {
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
  const H1 = {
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
  function V1(n, e, t, r) {
    const s = n.substr(e, t), l = s.length === t && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
    try {
      return String.fromCodePoint(l);
    } catch {
      const u = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function Df(n, e, t, r) {
    const { value: s, type: o, comment: l, range: u } = e.type === "block-scalar" ? N1(n, e, r) : B1(e, n.options.strict, r), d = t ? n.directives.tagName(t.source, (g) => r(t, "TAG_RESOLVE_FAILED", g)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[Pr] : d ? f = q1(n.schema, s, d, t, r) : e.type === "scalar" ? f = Y1(n, s, e, r) : f = n.schema[Pr];
    let m;
    try {
      const g = f.resolve(s, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      m = un(g) ? g : new yt(g);
    } catch (g) {
      const y = g instanceof Error ? g.message : String(g);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), m = new yt(s);
    }
    return m.range = u, m.source = s, o && (m.type = o), d && (m.tag = d), f.format && (m.format = f.format), l && (m.comment = l), m;
  }
  function q1(n, e, t, r, s) {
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
  function Y1({ atKey: n, directives: e, schema: t }, r, s, o) {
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
  function G1(n, e, t) {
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
  const X1 = {
    composeNode: $f,
    composeEmptyNode: nu
  };
  function $f(n, e, t, r) {
    const s = n.atKey, { spaceBefore: o, comment: l, anchor: u, tag: d } = t;
    let f, m = true;
    switch (e.type) {
      case "alias":
        f = K1(n, e, r), (u || d) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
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
          f = F1(X1, n, e, t, r), u && (f.anchor = u.source.substring(1));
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
      offset: G1(e, t, r),
      indent: -1,
      source: ""
    }, g = Df(n, m, u, f);
    return l && (g.anchor = l.source.substring(1), g.anchor === "" && f(l, "BAD_ALIAS", "Anchor cannot be an empty string")), s && (g.spaceBefore = true), o && (g.comment = o, g.range[2] = d), g;
  }
  function K1({ options: n }, { offset: e, source: t, end: r }, s) {
    const o = new Hc(t.substring(1));
    o.source === "" && s(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && s(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const l = e + t.length, u = ji(r, l, n.strict, s);
    return o.range = [
      e,
      l,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function J1(n, e, { offset: t, start: r, value: s, end: o }, l) {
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
    m.found && (d.directives.docStart = true, s && (s.type === "block-map" || s.type === "block-seq") && !m.hasNewline && l(m.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), d.contents = s ? $f(f, s, m, l) : nu(f, m.end, r, null, m, l);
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
  class Q1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, s, o) => {
        const l = ri(t);
        o ? this.warnings.push(new L1(l, r, s)) : this.errors.push(new ui(l, r, s));
      }, this.directives = new Yn({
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
          Rn(l) && (l = l.key);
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
          const t = J1(this.options, this.directives, e, this.onError);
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
  const Bf = "\uFEFF", Uf = "", Wf = "", cc = "";
  function Z1(n) {
    switch (n) {
      case Bf:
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
  function gr(n) {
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
  const Md = new Set("0123456789ABCDEFabcdef"), ek = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), uo = new Set(",[]{}"), tk = new Set(` ,[]{}
\r	`), al = (n) => !n || tk.has(n);
  class nk {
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
        if ((r === "---" || r === "...") && gr(this.buffer[e + 3])) return -1;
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
      if (e[0] === Bf && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
        if ((t === "---" || t === "...") && gr(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !gr(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && gr(t)) {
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
      if ((r !== -1 && r < this.indentNext && s[0] !== "#" || r === 0 && (s.startsWith("---") || s.startsWith("...")) && gr(s[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (s[0] === "]" || s[0] === "}"))) return this.flowLevel = 0, yield Wf, yield* this.parseLineStart();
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
          if (this.flowKey || gr(l) || l === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => gr(t) || t === "#");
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
        if (gr(o) || e && uo.has(o)) break;
        t = r;
      } else if (gr(s)) {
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
          if (gr(t) || e && uo.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !gr(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (ek.has(t)) t = this.buffer[++e];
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
  class rk {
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
  class sk {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new nk(), this.onNewLine = e;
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
      const t = Z1(e);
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
  function ik(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new rk() || null,
      prettyErrors: e
    };
  }
  function ok(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = ik(e), s = new sk(t == null ? void 0 : t.addNewLine), o = new Q1(e);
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
    const s = ok(n, t);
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
    return $i(n) && !r ? n.toString(t) : new zi(n, r, t).toString(t);
  }
  const ak = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function lk(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = ak[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function ck(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function uk(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, s] = ck(e), o = [], l = [];
    let u = 0;
    for (const [_, M] of n) {
      const v = t.encode(_), A = lk(M), I = new Uint8Array(30 + v.length), T = new DataView(I.buffer);
      T.setUint32(0, 67324752, true), T.setUint16(4, 20, true), T.setUint16(6, 2048, true), T.setUint16(8, 0, true), T.setUint16(10, r, true), T.setUint16(12, s, true), T.setUint32(14, A, true), T.setUint32(18, M.length, true), T.setUint32(22, M.length, true), T.setUint16(26, v.length, true), I.set(v, 30);
      const C = new Uint8Array(46 + v.length), E = new DataView(C.buffer);
      E.setUint32(0, 33639248, true), E.setUint16(4, 20, true), E.setUint16(6, 20, true), E.setUint16(8, 2048, true), E.setUint16(10, 0, true), E.setUint16(12, r, true), E.setUint16(14, s, true), E.setUint32(16, A, true), E.setUint32(20, M.length, true), E.setUint32(24, M.length, true), E.setUint16(28, v.length, true), E.setUint32(42, u, true), C.set(v, 46), o.push(I, M), l.push(C), u += I.length + M.length;
    }
    const d = l.reduce((_, M) => _ + M.length, 0), f = new Uint8Array(22), m = new DataView(f.buffer);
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
  async function dk(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function hk(n) {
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
      const d = e.getUint16(s + 10, true), f = e.getUint32(s + 20, true), m = e.getUint16(s + 28, true), g = e.getUint16(s + 30, true), y = e.getUint16(s + 32, true), _ = e.getUint32(s + 42, true), M = o.decode(n.subarray(s + 46, s + 46 + m)), v = _ + 30 + e.getUint16(_ + 26, true) + e.getUint16(_ + 28, true), A = n.subarray(v, v + f);
      M.endsWith("/") || (d === 0 ? l.set(M, A.slice()) : d === 8 && l.set(M, await dk(A))), s += 46 + m + g + y;
    }
    return l;
  }
  const Hf = "MICROPOLIS-GAME.yml", Vf = "city.cty", qf = "city.mop", Yf = 27120, fk = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, pk = (n) => fk + uc(n, {
    lineWidth: 100
  });
  function mk(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        Hf,
        r.encode(pk(n))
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
  const ll = (n, e, t = []) => uk(mk(n, e, t));
  async function cl(n) {
    var _a, _b2;
    if (!jf(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await hk(n), t = e.get(Hf), r = t ? Ds(new TextDecoder().decode(t)) : null, s = e.get(((_a = r == null ? void 0 : r.city) == null ? void 0 : _a.tiles) ?? qf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Vf) ?? null;
    return {
      game: r,
      city: s,
      files: e
    };
  }
  const ul = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, Mo = [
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
  ], pa = (n) => Mo.find((e) => e.id === n) ?? null;
  function vk(n, e) {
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
  const gk = 0.5;
  function Ld(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, s = e & 255;
    return (255 << 24 | s << 16 | r << 8 | t) >>> 0;
  }
  const dc = "micropolis-map-overlay";
  function yk() {
    var _a, _b2;
    try {
      return ((_b2 = pa((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(dc))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const yr = Ht({
    id: yk()
  });
  function di(n) {
    var _a;
    yr.id = ((_a = pa(n)) == null ? void 0 : _a.id) ?? "";
    try {
      yr.id ? localStorage.setItem(dc, yr.id) : localStorage.removeItem(dc);
    } catch {
    }
  }
  const bk = "Micropolis City - Don Hopkins' Web Edition";
  function hc(n, e = crypto.randomUUID(), t) {
    var _a;
    const r = ue, s = (_a = r.simulator) == null ? void 0 : _a.micropolis, o = r.mapCamera, l = {
      ...o ? {
        view: {
          panX: dl(o.panX),
          panY: dl(o.panY),
          zoom: dl(o.zoom, 4)
        }
      } : {},
      tool: Gt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: yr.id || void 0,
      panels: JSON.parse(jw()),
      tool_palette: {
        shown: An.shown,
        width: An.width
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
      saved_by: bk,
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
    const e = n.ui ?? {}, t = ue.simulator;
    if (e.panels) try {
      Hw(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== An.shown && _o(), As(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), _c(e.tile_set)), e.overlay !== void 0 && di(e.overlay ?? ""), e.tool && Gt.setActiveTool(e.tool), e.speed && Vs(e.speed).id === e.speed && an.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && ue.setMapCamera(e.view);
  }
  var wk = q('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), kk = q("<dt>Score</dt><dd> </dd>", 1), _k = q("<dt>Level</dt><dd> </dd>", 1), Sk = q("<dt>Speed</dt><dd> </dd>", 1), xk = q("<dt>Tile set</dt><dd> </dd>", 1), Tk = q("<dt>Overlay</dt><dd> </dd>", 1), Ek = q("<dt>Messages</dt><dd> </dd>", 1), Ak = q("<!> <!> <!> <!> <!> <!>", 1), Mk = q('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Pk = q('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Ck = q('<p class="none">No games saved yet.</p>'), Lk = q("<option> </option>"), Rk = q("<option> </option>"), Ik = q('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Ok = q('<p class="note svelte-1m9rd6u" role="status"> </p>'), Fk = q('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Nk(n, e) {
    Et(e, true);
    let t = ee(Ht([])), r = ee(""), s = ee(null), o = ee(null), l = ee("");
    const u = () => ue.attachedSimulator, d = he(() => {
      var _a;
      return (((_a = u()) == null ? void 0 : _a.cityFileNames) ?? []).map((ce) => {
        const we = ce.split("/").pop().replace(/\.cty$/, ""), ne = we.startsWith("scenario_"), Ve = we.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ue) => Ue.toUpperCase());
        return {
          path: ce,
          name: Ve,
          scenario: ne
        };
      }).sort((ce, we) => Number(we.scenario) - Number(ce.scenario) || ce.name.localeCompare(we.name));
    }), f = he(() => i(d).filter((ce) => ce.scenario)), m = he(() => i(d).filter((ce) => !ce.scenario));
    async function g() {
      try {
        L(t, await G0(), true);
      } catch {
        L(s, "This browser will not keep cities.");
      }
    }
    _r(() => {
      g(), L(r, ue.cityName || "", true);
    });
    function y(ce, we) {
      const ne = u();
      ne && (we && ne.micropolis && ne.micropolis.setCityName(we), ne.syncMapViews(), ne.render(), ue.syncFromEngine(), ue.poke.bumpMap(), L(r, ue.cityName || i(r), true), L(s, `Loaded ${ce}.`));
    }
    let _ = null;
    const M = () => i(r).trim() || ue.cityName || "My City";
    function v() {
      const ce = M(), we = hc(ce, _ == null ? void 0 : _.id, _);
      return _ = we, we;
    }
    function A(ce, we) {
      const ne = new Set(i(t).filter((We) => We.id !== we).map((We) => We.name.toLowerCase()));
      if (!ne.has(ce.toLowerCase())) return ce;
      const Ve = ce.replace(/\s+\d+$/, "");
      let Ue = 2;
      for (; ne.has(`${Ve} ${Ue}`.toLowerCase()); ) Ue++;
      return `${Ve} ${Ue}`;
    }
    async function I(ce) {
      const we = u();
      if (!(we == null ? void 0 : we.micropolis) || !we.micropolisengine) return;
      const ne = we.micropolis, Ve = ce ? ce.name : A(M()), Ue = {
        ...v(),
        name: Ve
      }, We = await X0({
        ...ce ? {
          id: ce.id
        } : {},
        name: Ve,
        year: ue.cityYear,
        month: ue.cityMonth,
        population: Number(ne.cityPop),
        funds: Number(ne.totalFunds),
        bytes: ll(Ue, xo(we.micropolisengine, ne))
      });
      L(s, ce ? `Saved over ${Ve}.` : `Saved ${Ve} in this browser.`, true), await g(), await F(We.id);
    }
    const T = () => I();
    let C = ee(null), E = ee(null);
    const R = he(() => i(t).find((ce) => ce.id === i(C)) ?? null);
    async function F(ce) {
      L(C, ce, true), L(E, null);
      const we = await tl(ce);
      !we || i(C) !== ce || L(E, we.game ? Ds(we.game) : (await cl(we.bytes)).game, true);
    }
    async function $() {
      var _a;
      if (!i(C)) return;
      const ce = (_a = i(R)) == null ? void 0 : _a.name;
      await K0(i(C)), L(C, null), L(E, null), await g(), L(s, `Deleted ${ce}.`);
    }
    async function z(ce) {
      const we = u(), ne = await tl(ce);
      if (!(we == null ? void 0 : we.micropolis) || !we.micropolisengine || !ne) return;
      const Ve = await cl(ne.bytes), Ue = Ve.game ?? (ne.game ? Ds(ne.game) : null);
      if (!Ve.city || !rc(we.micropolisengine, we.micropolis, Ve.city)) {
        L(s, `Could not load ${ne.name}.`);
        return;
      }
      y(ne.name, ne.name), Y(Ue);
    }
    function Y(ce) {
      _ = ce, ce && Gf(ce);
    }
    async function ye(ce) {
      const we = await tl(ce);
      we && (jf(we.bytes) ? oo(we.bytes, ul(we.name)) : oo(ll(we.game ? Ds(we.game) : hc(we.name), we.bytes), ul(we.name)));
    }
    function ke() {
      const ce = u();
      !(ce == null ? void 0 : ce.micropolis) || !ce.micropolisengine || oo(xo(ce.micropolisengine, ce.micropolis).slice(0, Yf), J0(M()));
    }
    function re() {
      const ce = u();
      !(ce == null ? void 0 : ce.micropolis) || !ce.micropolisengine || oo(ll(v(), xo(ce.micropolisengine, ce.micropolis)), ul(M()));
    }
    async function oe(ce) {
      var _a;
      const we = u();
      if (!ce || !(we == null ? void 0 : we.micropolis) || !we.micropolisengine) return;
      let ne;
      try {
        ne = await cl(new Uint8Array(await ce.arrayBuffer()));
      } catch {
        L(s, `${ce.name} is not a city or a game.`);
        return;
      }
      const Ve = ((_a = ne.game) == null ? void 0 : _a.name) ?? ce.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!ne.city || !rc(we.micropolisengine, we.micropolis, ne.city)) {
        L(s, `${ce.name} is not a city or a game.`);
        return;
      }
      y(ce.name, Ve), Y(ne.game);
    }
    function K(ce) {
      const we = u();
      if (!(we == null ? void 0 : we.micropolis) || !ce) return;
      const ne = i(d).find((Ue) => Ue.path === ce), Ve = ne ? ne.scenario ? `the ${ne.name} scenario` : ne.name : ce;
      _ = null, we.micropolis.loadCity(ce) ? y(Ve, ne == null ? void 0 : ne.name) : L(s, `Could not load ${ce}.`), L(l, "");
    }
    async function se() {
      _ = null, await an.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var ve = Fk(), Z = S(ve), ge = x(S(Z), 2), _e3 = S(ge), Ce = x(S(_e3), 2);
    zt(Ce), k(_e3);
    var Se = x(_e3, 2), X = S(Se), me = x(X, 2), Te = x(me, 2), G = x(Te, 2);
    k(Se);
    var H = x(Se, 2);
    _n(H, (ce) => L(o, ce), () => i(o)), k(ge), k(Z);
    var Ee = x(Z, 2), He = x(S(Ee), 2);
    {
      var et = (ce) => {
        var we = Pk(), ne = _t(we);
        nt(ne, 21, () => i(t), (We) => We.id, (We, lt) => {
          var at = wk(), ae = S(at);
          let Pe;
          var Ge = S(ae), tt = S(Ge, true);
          k(Ge);
          var st = x(Ge, 2), Ft = S(st);
          k(st), k(ae), k(at), de((Fe, Re, vt) => {
            Pe = rt(ae, 1, "open svelte-1m9rd6u", null, Pe, {
              selected: i(C) === i(lt).id
            }), ie(ae, "aria-selected", i(C) === i(lt).id), Q(tt, i(lt).name), Q(Ft, `${Fe ?? ""} \xB7 pop. ${Re ?? ""} \xB7 ${vt ?? ""}`);
          }, [
            () => Wc(i(lt).month, i(lt).year),
            () => wi(i(lt).population),
            () => Ar(i(lt).funds)
          ]), te("click", ae, () => F(i(lt).id)), te("dblclick", ae, () => z(i(lt).id)), U(We, at);
        }), k(ne);
        var Ve = x(ne, 2);
        {
          var Ue = (We) => {
            var lt = Mk(), at = S(lt), ae = x(S(at), 2), Pe = S(ae, true);
            k(ae);
            var Ge = x(ae, 2);
            {
              var tt = (qt) => {
                const Lt = he(() => i(E));
                var dn = Ak(), $t = _t(dn);
                {
                  var nn = (Rt) => {
                    var $e = kk(), Ut = x(_t($e)), pn = S(Ut, true);
                    k(Ut), de((St) => Q(pn, St), [
                      () => wi(i(Lt).city.score)
                    ]), U(Rt, $e);
                  };
                  Ae($t, (Rt) => {
                    i(Lt).city.score !== void 0 && Rt(nn);
                  });
                }
                var ht = x($t, 2);
                {
                  var xn = (Rt) => {
                    var $e = _k(), Ut = x(_t($e)), pn = S(Ut, true);
                    k(Ut), de((St) => Q(pn, St), [
                      () => {
                        var _a;
                        return ((_a = zo.find((St) => St.value === i(Lt).city.level)) == null ? void 0 : _a.label) ?? i(Lt).city.level;
                      }
                    ]), U(Rt, $e);
                  };
                  Ae(ht, (Rt) => {
                    i(Lt).city.level !== void 0 && Rt(xn);
                  });
                }
                var hn = x(ht, 2);
                {
                  var Tn = (Rt) => {
                    var $e = Sk(), Ut = x(_t($e)), pn = S(Ut);
                    k(Ut), de((St) => Q(pn, `${St ?? ""}${i(Lt).ui.paused ? ", paused" : ""}`), [
                      () => Vs(i(Lt).ui.speed).label
                    ]), U(Rt, $e);
                  };
                  Ae(hn, (Rt) => {
                    var _a;
                    ((_a = i(Lt).ui) == null ? void 0 : _a.speed) && Rt(Tn);
                  });
                }
                var ft = x(hn, 2);
                {
                  var fn = (Rt) => {
                    var $e = xk(), Ut = x(_t($e)), pn = S(Ut, true);
                    k(Ut), de(() => {
                      var _a;
                      return Q(pn, ((_a = br[i(Lt).ui.tile_set]) == null ? void 0 : _a.label) ?? i(Lt).ui.tile_set);
                    }), U(Rt, $e);
                  };
                  Ae(ft, (Rt) => {
                    var _a;
                    ((_a = i(Lt).ui) == null ? void 0 : _a.tile_set) !== void 0 && Rt(fn);
                  });
                }
                var Mn = x(ft, 2);
                {
                  var En = (Rt) => {
                    var $e = Tk(), Ut = x(_t($e)), pn = S(Ut, true);
                    k(Ut), de((St) => Q(pn, St), [
                      () => {
                        var _a;
                        return ((_a = pa(i(Lt).ui.overlay)) == null ? void 0 : _a.label) ?? i(Lt).ui.overlay;
                      }
                    ]), U(Rt, $e);
                  };
                  Ae(Mn, (Rt) => {
                    var _a;
                    ((_a = i(Lt).ui) == null ? void 0 : _a.overlay) && Rt(En);
                  });
                }
                var Un = x(Mn, 2);
                {
                  var gn = (Rt) => {
                    var $e = Ek(), Ut = x(_t($e)), pn = S(Ut, true);
                    k(Ut), de((St) => Q(pn, St), [
                      () => wi(i(Lt).messages.length)
                    ]), U(Rt, $e);
                  };
                  Ae(Un, (Rt) => {
                    var _a;
                    ((_a = i(Lt).messages) == null ? void 0 : _a.length) && Rt(gn);
                  });
                }
                U(qt, dn);
              };
              Ae(Ge, (qt) => {
                i(E) && qt(tt);
              });
            }
            k(at);
            var st = x(at, 2), Ft = S(st), Fe = x(Ft, 2), Re = x(Fe, 2), vt = x(Re, 2);
            k(st), k(lt), de((qt) => {
              Q(Pe, qt), ie(Fe, "title", `Save the game as it is now over ${i(R).name ?? ""}`);
            }, [
              () => new Date(i(R).savedAt).toLocaleString()
            ]), te("click", Ft, () => z(i(R).id)), te("click", Fe, () => I(i(R))), te("click", Re, () => ye(i(R).id)), te("click", vt, $), U(We, lt);
          };
          Ae(Ve, (We) => {
            i(R) && We(Ue);
          });
        }
        U(ce, we);
      }, le = (ce) => {
        var we = Ck();
        U(ce, we);
      };
      Ae(He, (ce) => {
        i(t).length ? ce(et) : ce(le, -1);
      });
    }
    k(Ee);
    var B = x(Ee, 2), pe = x(S(B), 2), J = S(pe);
    lv(J, () => {
      var ce = S(J), we = Ik(), ne = _t(we);
      ne.value = ne.__value = "";
      var Ve = x(ne);
      nt(Ve, 21, () => i(f), (We) => We.path, (We, lt) => {
        var at = Lk(), ae = S(at, true);
        k(at);
        var Pe = {};
        de(() => {
          Q(ae, i(lt).name), Pe !== (Pe = i(lt).path) && (at.value = (at.__value = i(lt).path) ?? "");
        }), U(We, at);
      }), k(Ve);
      var Ue = x(Ve, 2);
      nt(Ue, 21, () => i(m), (We) => We.path, (We, lt) => {
        var at = Rk(), ae = S(at, true);
        k(at);
        var Pe = {};
        de(() => {
          Q(ae, i(lt).name), Pe !== (Pe = i(lt).path) && (at.value = (at.__value = i(lt).path) ?? "");
        }), U(We, at);
      }), k(Ue), U(ce, we);
    });
    var Ne = x(J, 2);
    k(pe), k(B);
    var De = x(B, 2);
    {
      var bt = (ce) => {
        var we = Ok(), ne = S(we, true);
        k(we), de(() => Q(ne, i(s))), U(ce, we);
      };
      Ae(De, (ce) => {
        i(s) && ce(bt);
      });
    }
    k(ve), de(() => ie(Ce, "placeholder", ue.cityName || "My City")), Qd(Ce, () => i(r), (ce) => L(r, ce)), te("click", X, T), te("click", me, ke), te("click", Te, re), te("click", G, () => {
      var _a;
      return (_a = i(o)) == null ? void 0 : _a.click();
    }), te("change", H, (ce) => {
      var _a;
      return oe((_a = ce.currentTarget.files) == null ? void 0 : _a[0]);
    }), te("change", J, () => K(i(l))), ov(J, () => i(l), (ce) => L(l, ce)), te("click", Ne, se), U(n, ve), At();
  }
  Sn([
    "click",
    "change",
    "dblclick"
  ]);
  const $s = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Dk = {
    21: $s.monster,
    22: $s.tornado,
    41: $s.helicopter
  }, $k = (n) => Dk[n.index] ?? null, Xf = (n) => n.important || yv.has(n.index), Bk = (n) => rh.has(n.index), si = () => ue.messageLog.filter(Xf), zr = Ht({
    at: null
  }), ar = {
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
  var Uk = q('<button type="button" class="svelte-1dqtq2z"> </button>'), Wk = q('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function zk(n, e) {
    Et(e, true);
    const t = he(() => {
      var _a;
      ue.optionsRevision;
      const g = (_a = ue.attachedSimulator) == null ? void 0 : _a.micropolis;
      return g ? Eh.disasters.get(g) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function s(g) {
      var _a;
      const y = await an.dispatch(`disaster.${g}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const _ = ue.messageX, M = ue.messageY;
        _ >= 0 && M >= 0 && ue.panMapTo(_, M, true), Ws("notice");
        return;
      }
      if ((_a = y.data) == null ? void 0 : _a.busy) {
        Yg(), r[g] !== void 0 && ar.show(r[g]) && Ws("notice"), Gt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (kh(), Gt.setLastToolFeedback(y.message));
    }
    async function o(g) {
      await an.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: g
        }
      }), ue.bumpOptions();
    }
    var l = Wk(), u = S(l), d = x(S(u), 2);
    nt(d, 21, () => Vl, (g) => g.id, (g, y) => {
      var _ = Uk(), M = S(_, true);
      k(_), de(() => Q(M, i(y).label)), te("click", _, () => s(i(y).id)), U(g, _);
    }), k(d), k(u);
    var f = x(u, 2), m = S(f);
    zt(m), cn(), k(f), k(l), de(() => Vn(m, i(t))), te("change", m, (g) => o(g.currentTarget.checked)), U(n, l), At();
  }
  Sn([
    "click",
    "change"
  ]);
  const jk = [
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
  function Hk() {
    try {
      for (const n of jk) localStorage.removeItem(n);
    } catch {
    }
    location.reload();
  }
  function Vk(n) {
    for (const e of Pi) e.set(n, e.normal);
  }
  var qk = q('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), Yk = q("<option> </option>"), Gk = q('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), Xk = q('<a target="_blank" rel="noopener" class="svelte-1kbrrw1"> </a>'), Kk = q('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Map drawing</h3> <div class="indent"><p class="renderer-now svelte-1kbrrw1"><!></p> <p class="renderer-try svelte-1kbrrw1">Try another in a new tab; this city stays here.</p> <div class="renderer-links svelte-1kbrrw1"><a target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D" class="svelte-1kbrrw1">Best</a> <!></div></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function Jk(n, e) {
    Et(e, true);
    function t(K) {
      const se = new URL(location.href);
      return K ? se.searchParams.set("renderer", Yu[K]) : se.searchParams.delete("renderer"), se.toString();
    }
    function r() {
      const K = ue.attachedSimulator;
      (K == null ? void 0 : K.micropolis) && (Vk(K.micropolis), K.setTileSet(0), _c(0), ue.bumpOptions());
    }
    function s() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && Hk();
    }
    const o = he(() => {
      var _a;
      ue.optionsRevision, ue.gameLevel;
      const K = (_a = ue.attachedSimulator) == null ? void 0 : _a.micropolis;
      return {
        on: Object.fromEntries(Pi.map((se) => [
          se.id,
          K ? se.get(K) : false
        ])),
        level: ue.gameLevel
      };
    });
    async function l(K, se) {
      await an.dispatch("options.set", {
        source: "panel",
        args: {
          option: K,
          on: se
        }
      }), ue.bumpOptions();
    }
    async function u(K) {
      await an.dispatch("options.level", {
        source: "panel",
        args: {
          level: K.toLowerCase()
        }
      }), ue.syncFromEngine();
    }
    var d = Kk(), f = S(d), m = x(S(f), 2);
    nt(m, 21, () => Pi, (K) => K.id, (K, se) => {
      var ve = qk(), Z = S(ve);
      zt(Z);
      var ge = x(Z, 2), _e3 = S(ge, true);
      k(ge), k(ve), de(() => {
        ie(ve, "title", i(se).about), Vn(Z, i(o).on[i(se).id]), Q(_e3, i(se).label);
      }), te("change", Z, (Ce) => l(i(se).id, Ce.currentTarget.checked)), U(K, ve);
    }), k(m), k(f);
    var g = x(f, 2), y = x(S(g), 2), _ = S(y);
    nt(_, 21, () => br, (K) => K.id, (K, se) => {
      var ve = Yk(), Z = S(ve, true);
      k(ve);
      var ge = {};
      de(() => {
        Q(Z, i(se).label), ge !== (ge = i(se).id) && (ve.value = (ve.__value = i(se).id) ?? "");
      }), U(K, ve);
    }), k(_);
    var M;
    fs(_), k(y), k(g);
    var v = x(g, 2), A = x(S(v), 2);
    nt(A, 21, () => zo, (K) => K.value, (K, se) => {
      var ve = Gk(), Z = S(ve);
      zt(Z);
      var ge = x(Z);
      k(ve), de(() => {
        Vn(Z, i(o).level === i(se).value), Q(ge, ` ${i(se).label ?? ""}`);
      }), te("change", Z, () => u(i(se).label)), U(K, ve);
    }), k(A), k(v);
    var I = x(v, 2), T = x(S(I), 2), C = S(T), E = S(C);
    {
      var R = (K) => {
        var se = Po();
        de(() => Q(se, `Drawn with ${to[mi.backend] ?? ""}${mi.forced ? ", as the address asks" : ", the best this browser offers"}.`)), U(K, se);
      }, F = (K) => {
        var se = Po("Not drawn yet.");
        U(K, se);
      };
      Ae(E, (K) => {
        mi.backend ? K(R) : K(F, -1);
      });
    }
    k(C);
    var $ = x(C, 4), z = S($), Y = x(z, 2);
    nt(Y, 16, () => Object.keys(to), (K) => K, (K, se) => {
      var ve = Xk(), Z = S(ve, true);
      k(ve), de((ge) => {
        ie(ve, "href", ge), ie(ve, "title", `?renderer=${Yu[se]}: ${to[se]} only, no fallback`), Q(Z, to[se]);
      }, [
        () => t(se)
      ]), U(K, ve);
    }), k($), k(T), k(I);
    var ye = x(I, 2), ke = x(S(ye), 2), re = S(ke), oe = x(re, 2);
    k(ke), k(ye), k(d), de((K) => {
      var _a, _b2, _c2;
      M !== (M = (_a = br[ue.tileSet]) == null ? void 0 : _a.id) && (_.value = (_.__value = (_b2 = br[ue.tileSet]) == null ? void 0 : _b2.id) ?? "", Gr(_, (_c2 = br[ue.tileSet]) == null ? void 0 : _c2.id)), ie(z, "href", K);
    }, [
      () => t(null)
    ]), te("change", _, (K) => void an.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: K.currentTarget.value
      }
    })), te("click", re, r), te("click", oe, s), U(n, d), At();
  }
  Sn([
    "change",
    "click"
  ]);
  var Qk = q("<span> </span>"), Zk = q('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function e_(n, e) {
    Et(e, true);
    const t = he(() => Vs(ue.speedId)), r = he(() => wr.indexOf(i(t))), s = (C) => {
      const E = wr[C];
      E && E.id !== ue.speedId && an.dispatch(`sim.speed.${E.id}`, {
        source: "panel"
      });
    }, o = () => void an.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var l = Zk(), u = S(l), d = x(S(u), 2), f = S(d), m = S(f, true);
    k(f);
    var g = x(f, 2), y = S(g);
    k(g);
    var _ = x(g, 2), M = S(_, true);
    k(_);
    var v = x(_, 2);
    zt(v);
    var A = x(v, 2);
    nt(A, 23, () => wr, (C) => C.id, (C, E, R) => {
      var F = Qk();
      let $;
      var z = S(F, true);
      k(F), de(() => {
        ie(F, "title", i(E).label), $ = rt(F, 1, "svelte-pp38xc", null, $, {
          on: i(R) === i(r)
        }), Q(z, i(E).key);
      }), U(C, F);
    }), k(A), k(d), k(u);
    var I = x(u, 2), T = S(I);
    zt(T), cn(2), k(I), k(l), de((C) => {
      Q(m, i(t).label), Q(y, `${C ?? ""} steps/s`), Q(M, i(t).key), ie(v, "max", wr.length - 1), Hn(v, i(r)), ie(v, "aria-valuetext", i(t).label), Vn(T, ue.simPaused);
    }, [
      () => Math.round(Zd(i(t)))
    ]), te("input", v, (C) => s(Number(C.currentTarget.value))), te("change", T, o), U(n, l), At();
  }
  Sn([
    "input",
    "change"
  ]);
  const t_ = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], n_ = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], r_ = [
    "Easy",
    "Medium",
    "Hard"
  ], Rd = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function Kf() {
    var _a;
    ue.evaluationRevision, ue.cityPop, ue.cityScore;
    const n = ((_a = ue.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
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
        name: t_[o] ?? `Problem ${o}`,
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
      cityClass: n_[Rd(n.cityClass)] ?? "",
      gameLevel: r_[Rd(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var s_ = q("<dt> </dt> <dd> </dd>", 1), i_ = q('<dl class="rows"></dl>'), o_ = q('<p class="none">No complaints yet.</p>'), a_ = q('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function l_(n, e) {
    Et(e, true);
    const t = he(Kf);
    var r = a_(), s = S(r), o = x(S(s), 4), l = x(S(o), 2), u = S(l);
    k(l);
    var d = x(l, 4), f = S(d);
    k(d), k(o), k(s);
    var m = x(s, 2), g = x(S(m), 2);
    {
      var y = (ge) => {
        var _e3 = i_();
        nt(_e3, 21, () => i(t).problems, (Ce) => Ce.name, (Ce, Se) => {
          var X = s_(), me = _t(X), Te = S(me, true);
          k(me);
          var G = x(me, 2), H = S(G);
          k(G), de(() => {
            Q(Te, i(Se).name), Q(H, `${i(Se).percent ?? ""}%`);
          }), U(Ce, X);
        }), k(_e3), U(ge, _e3);
      }, _ = (ge) => {
        var _e3 = o_();
        U(ge, _e3);
      };
      Ae(g, (ge) => {
        i(t).problems.length ? ge(y) : ge(_, -1);
      });
    }
    k(m);
    var M = x(m, 2), v = x(S(M), 2), A = x(S(v), 2), I = S(A, true);
    k(A);
    var T = x(A, 4);
    let C;
    var E = S(T, true);
    k(T);
    var R = x(T, 4), F = S(R, true);
    k(R);
    var $ = x(R, 4), z = S($, true);
    k($);
    var Y = x($, 4), ye = S(Y, true);
    k(Y), k(v), k(M);
    var ke = x(M, 2), re = x(S(ke), 2), oe = x(S(re), 2), K = S(oe, true);
    k(oe);
    var se = x(oe, 4);
    let ve;
    var Z = S(se, true);
    k(se), k(re), k(ke), k(r), de((ge, _e3, Ce, Se, X) => {
      Q(u, `${i(t).yes ?? ""}%`), Q(f, `${i(t).no ?? ""}%`), Q(I, ge), C = rt(T, 1, "", null, C, {
        positive: i(t).migration > 0,
        negative: i(t).migration < 0
      }), Q(E, _e3), Q(F, Ce), Q(z, i(t).cityClass), Q(ye, i(t).gameLevel), Q(K, Se), ve = rt(se, 1, "", null, ve, {
        positive: i(t).scoreChange > 0,
        negative: i(t).scoreChange < 0
      }), Q(Z, X);
    }, [
      () => wi(i(t).population),
      () => bd(i(t).migration),
      () => Ar(i(t).assessedValue),
      () => wi(i(t).score),
      () => bd(i(t).scoreChange)
    ]), U(n, r), At();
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
  ], c_ = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, u_ = {
    ten: 0,
    "hundred-twenty": 1
  }, Id = [
    "res",
    "com",
    "ind"
  ];
  function d_(n) {
    var _a;
    ue.historyRevision, ue.cityTime;
    const e = ((_a = ue.attachedSimulator) == null ? void 0 : _a.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of Si) {
      const l = e.getHistorySeries(o.type, u_[n]);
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
  var h_ = rr('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), f_ = rr('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), p_ = q('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), m_ = q('<span class="shown-count svelte-13wj123"> </span>'), v_ = q('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), g_ = q('<div class="legend svelte-13wj123"></div>'), y_ = q('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function b_(n, e) {
    var _a;
    Et(e, true);
    let t = ee(false);
    const r = "micropolis-graph-histories-folded";
    let s = ee(((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(r)) === "1");
    function o() {
      L(s, !i(s));
      try {
        i(s) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function l(re) {
      if (re.button !== 0) return;
      const oe = re.currentTarget, K = oe.closest(".body");
      if (!K) return;
      re.preventDefault(), oe.setPointerCapture(re.pointerId), L(t, true);
      const se = re.clientY, ve = K.getBoundingClientRect().height, Z = (_e3) => as("graph", ve + (_e3.clientY - se)), ge = () => {
        L(t, false), oe.removeEventListener("pointermove", Z), oe.removeEventListener("pointerup", ge), oe.removeEventListener("pointercancel", ge);
      };
      oe.addEventListener("pointermove", Z), oe.addEventListener("pointerup", ge), oe.addEventListener("pointercancel", ge);
    }
    let u = ee("ten"), d = Ht({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = he(() => d_(i(u))), m = 240, g = 128;
    function y(re) {
      const oe = re.length > 1 ? m / (re.length - 1) : m;
      return re.map((K, se) => `${(se * oe).toFixed(1)},${(g - K * g).toFixed(1)}`).join(" ");
    }
    var _ = y_(), M = S(_);
    ie(M, "viewBox", "0 0 240 128");
    var v = S(M);
    ie(v, "width", m), ie(v, "height", g);
    var A = x(v);
    nt(A, 16, () => [
      0.25,
      0.5,
      0.75
    ], (re) => re, (re, oe) => {
      var K = h_();
      ie(K, "x2", m), de(() => {
        ie(K, "y1", g * oe), ie(K, "y2", g * oe);
      }), U(re, K);
    });
    var I = x(A);
    nt(I, 17, () => i(f), (re) => re.info.id, (re, oe) => {
      var K = er(), se = _t(K);
      {
        var ve = (Z) => {
          var ge = f_();
          de((_e3) => {
            ie(ge, "points", _e3), ie(ge, "stroke", i(oe).info.colour);
          }, [
            () => y(i(oe).values)
          ]), U(Z, ge);
        };
        Ae(se, (Z) => {
          d[i(oe).info.id] && Z(ve);
        });
      }
      U(re, K);
    }), k(M);
    var T = x(M, 2);
    let C;
    var E = x(T, 2);
    nt(E, 21, () => Object.entries(c_), ([re, oe]) => re, (re, oe) => {
      var K = he(() => gl(i(oe), 2));
      let se = () => i(K)[0], ve = () => i(K)[1];
      var Z = p_(), ge = S(Z);
      zt(ge);
      var _e3 = x(ge);
      k(Z), de(() => {
        Hn(ge, se()), Vn(ge, i(u) === se()), Q(_e3, ` ${ve() ?? ""}`);
      }), te("change", ge, () => L(u, se(), true)), U(re, Z);
    }), k(E);
    var R = x(E, 2), F = S(R);
    let $;
    var z = x(F, 2);
    {
      var Y = (re) => {
        var oe = m_(), K = S(oe);
        k(oe), de((se) => Q(K, `${se ?? ""} of ${Si.length ?? ""} shown`), [
          () => Si.filter((se) => d[se.id]).length
        ]), U(re, oe);
      };
      Ae(z, (re) => {
        i(s) && re(Y);
      });
    }
    k(R);
    var ye = x(R, 2);
    {
      var ke = (re) => {
        var oe = g_();
        nt(oe, 21, () => Si, (K) => K.id, (K, se) => {
          var ve = v_(), Z = S(ve);
          zt(Z);
          var ge = x(Z, 2);
          let _e3;
          var Ce = x(ge);
          k(ve), de(() => {
            Vn(Z, d[i(se).id]), _e3 = Wt(ge, "", _e3, {
              background: i(se).colour
            }), Q(Ce, ` ${i(se).label ?? ""}`);
          }), te("change", Z, (Se) => d[i(se).id] = Se.currentTarget.checked), U(K, ve);
        }), k(oe), U(re, oe);
      };
      Ae(ye, (re) => {
        i(s) || re(ke);
      });
    }
    k(_), de(() => {
      C = rt(T, 1, "split svelte-13wj123", null, C, {
        active: i(t)
      }), ie(R, "aria-expanded", !i(s)), ie(R, "title", i(s) ? "Show the histories to choose from" : "Fold the histories away"), $ = rt(F, 1, "chevron svelte-13wj123", null, $, {
        open: !i(s)
      });
    }), te("pointerdown", T, l), te("dblclick", T, () => as("graph", null)), te("click", R, o), U(n, _), At();
  }
  Sn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var w_ = q('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), k_ = q('<span class="text svelte-61lacj"> </span>'), __ = q('<li><span class="when svelte-61lacj"> </span> <!></li>'), S_ = q('<ol class="svelte-61lacj"></ol>'), x_ = q('<p class="none svelte-61lacj">No messages yet.</p>'), T_ = q('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function E_(n, e) {
    Et(e, true);
    const t = he(() => [
      ...ue.messageLog
    ].reverse());
    var r = T_(), s = S(r);
    {
      var o = (u) => {
        var d = S_();
        nt(d, 23, () => i(t), (f, m) => i(t).length - m, (f, m) => {
          var g = __();
          let y;
          var _ = S(g), M = S(_, true);
          k(_);
          var v = x(_, 2);
          {
            var A = (T) => {
              var C = w_(), E = S(C, true);
              k(C), de((R) => Q(E, R), [
                () => Us(i(m).index)
              ]), te("click", C, () => ue.panMapTo(i(m).x, i(m).y, true)), U(T, C);
            }, I = (T) => {
              var C = k_(), E = S(C, true);
              k(C), de((R) => Q(E, R), [
                () => Us(i(m).index)
              ]), U(T, C);
            };
            Ae(v, (T) => {
              i(m).x >= 0 && i(m).y >= 0 ? T(A) : T(I, -1);
            });
          }
          k(g), de((T) => {
            y = rt(g, 1, "svelte-61lacj", null, y, {
              important: i(m).important
            }), Q(M, T);
          }, [
            () => Wc(i(m).month, i(m).year)
          ]), U(f, g);
        }), k(d), U(u, d);
      }, l = (u) => {
        var d = x_();
        U(u, d);
      };
      Ae(s, (u) => {
        i(t).length ? u(o) : u(l, -1);
      });
    }
    k(r), U(n, r), At();
  }
  Sn([
    "click"
  ]);
  const A_ = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var M_ = q("<option> </option>"), P_ = q('<span class="swatch svelte-6tafd5" title="Falling"></span>'), C_ = q('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), L_ = q('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function R_(n, e) {
    Et(e, true);
    const t = vs({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...Mo.slice(0, 5).map((ae) => ({
        label: ae.label,
        about: ae.about,
        action: `overlay:${ae.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...Mo.slice(5).map((ae) => ({
        label: ae.label,
        about: ae.about,
        action: `overlay:${ae.id}`
      }))
    ]);
    let r = ee(null);
    Tt(() => {
      if (i(r)) return Yo();
    });
    let s = ee(true), o = "";
    function l(ae) {
      Bo(ae), di(typeof (ae == null ? void 0 : ae.action) == "string" ? ae.action.replace(/^overlay:/, "") : o);
    }
    function u(ae) {
      o = yr.id, ae.preventDefault(), ae.currentTarget.setPointerCapture(ae.pointerId), L(s, true), L(r, {
        x: ae.clientX,
        y: ae.clientY
      }, true);
    }
    function d(ae) {
      if (ae.key !== "Enter" && ae.key !== " ") return;
      ae.preventDefault();
      const Pe = ae.currentTarget.getBoundingClientRect();
      o = yr.id, L(s, false), L(r, {
        x: Pe.left + Pe.width / 2,
        y: Pe.top + Pe.height / 2
      }, true);
    }
    function f(ae, Pe) {
      L(r, null), Uo(), typeof (Pe == null ? void 0 : Pe.action) == "string" && di(Pe.action.replace(/^overlay:/, ""));
    }
    function m() {
      L(r, null), di(o), Wo();
    }
    const g = 3, y = 1023, _ = 250, M = 100;
    let v = ee(null), A = ee(null), I = ee(null), T = ee(120), C = ee(100), E = ee(Ht({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const R = he(() => pa(yr.id));
    let F = null, $ = 0, z = null;
    async function Y() {
      const ae = new Image();
      ae.crossOrigin = "anonymous", ae.src = A_, await ae.decode();
      const Pe = document.createElement("canvas");
      Pe.width = ae.width, Pe.height = ae.height;
      const Ge = Pe.getContext("2d");
      Ge.drawImage(ae, 0, 0);
      const tt = new Uint32Array(Ge.getImageData(0, 0, ae.width, ae.height).data.buffer);
      $ = Math.floor(ae.height / g), F = new Uint32Array($ * g * g);
      for (let st = 0; st < $; st++) for (let Ft = 0; Ft < g; Ft++) for (let Fe = 0; Fe < g; Fe++) F[st * 9 + Ft * g + Fe] = tt[(st * g + Ft) * ae.width + Fe];
    }
    function ye() {
      const ae = ue.memory.mapU16, Pe = ue.memory.bounds();
      if (!ae || !Pe || !F || !i(A)) return;
      (Pe.w !== i(T) || Pe.h !== i(C)) && (L(T, Pe.w, true), L(C, Pe.h, true));
      const Ge = i(T) * g, tt = i(C) * g;
      (!z || z.width !== Ge || z.height !== tt) && (z = new ImageData(Ge, tt));
      const st = new Uint32Array(z.data.buffer);
      for (let Ft = 0; Ft < i(T); Ft++) for (let Fe = 0; Fe < i(C); Fe++) {
        let Re = ae[Ft * i(C) + Fe] & y;
        Re >= $ && (Re = 0);
        const vt = Re * 9, qt = Fe * g * Ge + Ft * g;
        for (let Lt = 0; Lt < g; Lt++) for (let dn = 0; dn < g; dn++) st[qt + Lt * Ge + dn] = F[vt + Lt * g + dn];
      }
      (i(A).width !== Ge || i(A).height !== tt) && (i(A).width = Ge, i(A).height = tt, ke()), i(A).getContext("2d").putImageData(z, 0, 0);
    }
    function ke() {
      if (!i(v) || !i(A) || !i(I) || !i(A).width) return;
      const ae = i(v).getBoundingClientRect(), Pe = Math.min(ae.width / i(A).width, ae.height / i(A).height), Ge = i(A).width * Pe, tt = i(A).height * Pe;
      L(E, {
        left: (ae.width - Ge) / 2,
        top: (ae.height - tt) / 2,
        width: Ge,
        height: tt
      }, true), L(_e3, Pe < 1);
      const st = window.devicePixelRatio || 1, Ft = Math.max(1, Math.round(Ge * st)), Fe = Math.max(1, Math.round(tt * st));
      (i(I).width !== Ft || i(I).height !== Fe) && (i(I).width = Ft, i(I).height = Fe), ge();
    }
    let re = null, oe = null, K = null, se = 2654435769;
    function ve() {
      return se ^= se << 13, se ^= se >>> 17, se ^= se << 5, (se >>> 0) / 4294967296;
    }
    function Z() {
      var _a;
      const ae = (_a = ue.simulator) == null ? void 0 : _a.micropolis;
      if (!i(R) || !(ae == null ? void 0 : ae.getDataMap)) {
        re = null;
        return;
      }
      const Pe = ae.getDataMap(i(R).which);
      (Pe == null ? void 0 : Pe.data) && (oe = {
        data: [],
        blockSize: Pe.blockSize,
        width: Pe.width,
        height: Pe.height
      }, re = vk(i(R), Pe));
    }
    function ge() {
      if (!i(I) || !i(I).width) return;
      const ae = i(I).getContext("2d"), Pe = i(I).width, Ge = i(I).height;
      if (ae.clearRect(0, 0, Pe, Ge), i(R) && re && oe) {
        (!K || K.width !== Pe || K.height !== Ge) && (K = new ImageData(Pe, Ge));
        const qt = new Uint32Array(K.data.buffer);
        qt.fill(0);
        const Lt = Ld(i(R).color), dn = Ld(i(R).negative ?? i(R).color), $t = oe.blockSize, nn = oe.height, ht = i(T) / Pe, xn = i(C) / Ge;
        for (let hn = 0; hn < Ge; hn++) {
          const Tn = Math.floor((hn + 0.5) * xn / $t), ft = hn * Pe;
          for (let fn = 0; fn < Pe; fn++) {
            const Mn = Math.floor((fn + 0.5) * ht / $t), En = re[Mn * nn + Tn];
            En !== 0 && ve() < Math.abs(En) * gk && (qt[ft + fn] = En > 0 ? Lt : dn);
          }
        }
        ae.putImageData(K, 0, 0);
      }
      const tt = ue.mapView;
      if (tt.w <= 0) return;
      const st = Pe / i(T), Ft = Ge / i(C), Fe = window.devicePixelRatio || 1, Re = (tt.x - tt.w / 2) * st, vt = (tt.y - tt.h / 2) * Ft;
      ae.lineWidth = 2 * Fe, ae.strokeStyle = "rgba(0, 0, 0, 0.7)", ae.strokeRect(Re + Fe, vt + Fe, tt.w * st, tt.h * Ft), ae.lineWidth = 1.5 * Fe, ae.strokeStyle = "#ffffff", ae.strokeRect(Re, vt, tt.w * st, tt.h * Ft);
    }
    Tt(() => {
      ue.mapView, ge();
    }), Tt(() => {
      ue.mapRevision, ye(), Z();
    }), Tt(() => {
      yr.id, Z(), ge();
    });
    let _e3 = ee(false);
    Tt(() => {
      const ae = ue.quake;
      if (!(!ae.strength || !i(v))) return Dc(i(v), ae.strength, ae.at);
    }), _r(() => {
      const ae = new ResizeObserver(ke);
      i(v) && ae.observe(i(v));
      let Pe = 0, Ge = 0;
      return Y().then(() => {
        ye(), Z(), ke(), Pe = window.setInterval(() => {
          ye(), Z();
        }, _), Ge = window.setInterval(() => {
          i(R) && ge();
        }, M);
      }), () => {
        clearInterval(Pe), clearInterval(Ge), ae.disconnect();
      };
    });
    function Ce(ae) {
      if (!i(v) || i(E).width <= 0) return null;
      const Pe = i(v).getBoundingClientRect(), Ge = (ae.clientX - Pe.left - i(E).left) / i(E).width * i(T), tt = (ae.clientY - Pe.top - i(E).top) / i(E).height * i(C);
      return [
        Math.max(0, Math.min(i(T), Ge)),
        Math.max(0, Math.min(i(C), tt))
      ];
    }
    function Se(ae) {
      ae.preventDefault();
      const Pe = Math.exp(-ae.deltaY * (ae.deltaMode === 1 ? 0.05 : 15e-4)), Ge = Math.max(0.8, Math.min(1.25, Pe));
      an.dispatch(Ge > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Ge
        }
      });
    }
    let X = false;
    function me(ae) {
      const Pe = Ce(ae);
      Pe && ue.panMapTo(Pe[0], Pe[1]);
    }
    function Te(ae) {
      var _a;
      ae.button === 0 && (X = true, (_a = i(v)) == null ? void 0 : _a.setPointerCapture(ae.pointerId), me(ae));
    }
    function G(ae) {
      X && me(ae);
    }
    function H(ae) {
      var _a;
      X = false, (_a = i(v)) == null ? void 0 : _a.releasePointerCapture(ae.pointerId);
    }
    var Ee = L_(), He = _t(Ee), et = S(He), le = x(S(et), 2), B = x(le, 2), pe = S(B);
    pe.value = pe.__value = "";
    var J = x(pe);
    nt(J, 17, () => Mo, (ae) => ae.id, (ae, Pe) => {
      var Ge = M_(), tt = S(Ge, true);
      k(Ge);
      var st = {};
      de(() => {
        Q(tt, i(Pe).label), st !== (st = i(Pe).id) && (Ge.value = (Ge.__value = i(Pe).id) ?? "");
      }), U(ae, Ge);
    }), k(B);
    var Ne;
    fs(B);
    var De = x(B, 2);
    {
      var bt = (ae) => {
        var Pe = C_(), Ge = _t(Pe);
        let tt;
        var st = x(Ge, 2);
        {
          var Ft = (Fe) => {
            var Re = P_();
            let vt;
            de(() => vt = Wt(Re, "", vt, {
              background: i(R).negative
            })), U(Fe, Re);
          };
          Ae(st, (Fe) => {
            i(R).negative && Fe(Ft);
          });
        }
        de(() => tt = Wt(Ge, "", tt, {
          background: i(R).color
        })), U(ae, Pe);
      };
      Ae(De, (ae) => {
        i(R) && ae(bt);
      });
    }
    k(et);
    var ce = x(et, 2);
    let we;
    var ne = S(ce);
    let Ve;
    _n(ne, (ae) => L(A, ae), () => i(A));
    var Ue = x(ne, 2);
    let We;
    _n(Ue, (ae) => L(I, ae), () => i(I)), k(ce), _n(ce, (ae) => L(v, ae), () => i(v)), k(He);
    var lt = x(He, 2);
    {
      var at = (ae) => {
        {
          let Pe = he(() => Go && i(s));
          qo(ae, {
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
              return i(Pe);
            },
            onchoose: f,
            oncancel: m,
            onhighlight: (Ge, tt) => l(tt)
          });
        }
      };
      Ae(lt, (ae) => {
        i(r) && ae(at);
      });
    }
    de(() => {
      Ne !== (Ne = yr.id) && (B.value = (B.__value = yr.id) ?? "", Gr(B, yr.id)), we = Wt(ce, "", we, {
        "aspect-ratio": `${i(T) ?? ""} / ${i(C) ?? ""}`
      }), Ve = rt(ne, 1, "city svelte-6tafd5", null, Ve, {
        shrunk: i(_e3)
      }), We = Wt(Ue, "", We, {
        left: `${i(E).left ?? ""}px`,
        top: `${i(E).top ?? ""}px`,
        width: `${i(E).width ?? ""}px`,
        height: `${i(E).height ?? ""}px`
      });
    }), te("pointerdown", le, u), te("contextmenu", le, (ae) => ae.preventDefault()), te("keydown", le, d), te("change", B, (ae) => di(ae.currentTarget.value)), te("pointerdown", ce, Te), te("pointermove", ce, G), te("pointerup", ce, H), Cn("pointercancel", ce, H), Cn("wheel", ce, Se), U(n, Ee), At();
  }
  Sn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var I_ = q('<div class="sprite-smoke svelte-1mg280h"></div>'), O_ = q('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Jf(n, e) {
    Et(e, true);
    const t = he(() => Sb(e.viewport, e.instance)), r = he(() => ta(e.instance.packId, e.instance.manifestId)), s = he(() => {
      var _a, _b2;
      return ((_a = i(r)) == null ? void 0 : _a.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = i(r)) == null ? void 0 : _b2.frames[0]);
    }), o = he(() => e.instance.manifestId === Nc);
    var l = er(), u = _t(l);
    {
      var d = (f) => {
        var m = er(), g = _t(m);
        {
          var y = (M) => {
            var v = I_();
            let A;
            de(() => A = Wt(v, "", A, {
              left: `${i(t).bounds.x + i(t).bounds.w * 0.25}px`,
              top: `${i(t).bounds.y + i(t).bounds.h * 0.25}px`,
              width: `${i(t).bounds.w * 0.5}px`,
              height: `${i(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), U(M, v);
          }, _ = (M) => {
            var v = O_();
            let A;
            de(() => {
              var _a, _b2;
              return A = Wt(v, "", A, {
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
            }), U(M, v);
          };
          Ae(g, (M) => {
            i(o) ? M(y) : M(_, -1);
          });
        }
        U(f, m);
      };
      Ae(u, (f) => {
        i(t) && i(r) && f(d);
      });
    }
    U(n, l), At();
  }
  var F_ = q('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), N_ = q('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), D_ = q('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), $_ = q('<span class="follow svelte-1qhr7s7"> </span>'), B_ = q('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function U_(n, e) {
    Et(e, true);
    const t = 16, r = 0, s = {
      23: r,
      [kc]: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, l = he(() => ar.current), u = he(() => ar.list.length), d = he(() => ar.index), f = he(() => i(l) !== null && i(l).x >= 0 && i(l).y >= 0), m = he(() => i(l) ? $k(i(l)) : null), g = he(() => i(m) === $s.monster ? "the monster" : i(m) === $s.tornado ? "the tornado" : i(m) === $s.helicopter ? "the helicopter" : null);
    let y = ee(null), _ = ee(null), M = null, v = o, A = ee(false);
    Tt(() => {
      const X = i(l) ? s[i(l).index] ?? o : o;
      L(A, X === r), i(A) || (v = X), F(), $();
    });
    let I = {
      x: 0,
      y: 0
    }, T = ee(false), C = ee(null);
    const E = he(() => i(C) ? Ei() : []);
    function R() {
      if (i(m) === null) return null;
      const X = Ei().find((H) => H.id.startsWith(`engine-${i(m)}-`));
      if (!X) return null;
      const me = ta(X.packId, X.manifestId), Te = (me == null ? void 0 : me.frameWidth) ?? 0, G = (me == null ? void 0 : me.frameHeight) ?? 0;
      return [
        (X.worldX - (X.xHot ?? 0) + Te / 2) / t,
        (X.worldY - (X.yHot ?? 0) + G / 2) / t
      ];
    }
    function F() {
      var _a;
      if (!M || !i(_)) return;
      const X = i(_).getBoundingClientRect();
      if (X.width <= 0 || X.height <= 0) return;
      const me = window.devicePixelRatio || 1;
      if (i(A)) {
        const H = (_a = ue.simulator) == null ? void 0 : _a.micropolisengine, Ee = (H == null ? void 0 : H.WORLD_W) ?? 120, He = (H == null ? void 0 : H.WORLD_H) ?? 100;
        v = Math.min(X.width / Ee, X.height / He);
      }
      const Te = Math.round(X.width * me), G = Math.round(X.height * me);
      (i(_).width !== Te || i(_).height !== G) && (i(_).width = Te, i(_).height = G), M.setScreenSize(X.width, X.height, me, false), M.zoomTo(v * me / (M.atlasTileWidth * 4)), jr(M, false);
    }
    function $() {
      const X = ue.simulator;
      if (!M || !X || !i(f) || !i(l) || !X.syncMapViews()) return;
      M.mapData = X.mapData, M.mopData = X.mopData;
      const me = R();
      L(T, me !== null);
      const Te = X.micropolisengine;
      I = me ? {
        x: me[0],
        y: me[1]
      } : i(A) && Te ? {
        x: Te.WORLD_W / 2,
        y: Te.WORLD_H / 2
      } : {
        x: i(l).x + 0.5,
        y: i(l).y + 0.5
      }, M.panTo(I.x, I.y), M.render();
      const G = i(_).getBoundingClientRect(), H = v / t, Ee = I.x * t, He = I.y * t;
      L(C, {
        zoom: H,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([et, le]) => [
          (et - Ee) * H + G.width / 2,
          (le - He) * H + G.height / 2
        ]
      }, true);
    }
    let z = ar.list.length;
    Tt(() => {
      const X = ar.list;
      X.length > z && X.slice(z).some(Bk) ? ar.newest() : X.length > z && ar.following && ar.hold(z - 1), z = X.length;
    }), Tt(() => {
      const X = ue.quake;
      if (!(!X.strength || !i(y))) return Dc(i(y), X.strength, X.at);
    }), _r(() => {
      let X = 0, me = 0, Te = false;
      const G = new ResizeObserver(() => {
        F(), $();
      });
      i(y) && G.observe(i(y));
      let H = false;
      async function Ee() {
        const et = ue.simulator, le = et == null ? void 0 : et.micropolisengine;
        if (!i(_) || !et || !le || !et.syncMapViews()) return;
        H = true;
        const B = uh(i(_), {
          prefer: [
            "canvas"
          ]
        });
        B && (await B.renderer.initialize(i(_), B.context, et.mapData, et.mopData, le.WORLD_W, le.WORLD_H, t, t, [
          {
            url: $h,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !Te && (M = B.renderer, F()));
      }
      const He = (et) => {
        !M && !H && Ee(), M && et - me > 50 && (me = et, $()), X = requestAnimationFrame(He);
      };
      return X = requestAnimationFrame(He), () => {
        Te = true, cancelAnimationFrame(X), G.disconnect();
      };
    });
    function Y() {
      ue.panMapTo(I.x, I.y, true);
    }
    function ye(X) {
      X.preventDefault(), L(A, false), v = Math.max(2, Math.min(64, v * (X.deltaY > 0 ? 0.9 : 1.1))), F(), $();
    }
    var ke = B_(), re = S(ke);
    {
      var oe = (X) => {
        var me = F_(), Te = _t(me), G = S(Te), H = x(G, 2), Ee = S(H);
        k(H);
        var He = x(H, 2), et = x(He, 2), le = S(et, true);
        k(et), k(Te);
        var B = x(Te, 2), pe = S(B, true);
        k(B), de((J, Ne) => {
          G.disabled = i(d) <= 0, Q(Ee, `${i(d) + 1} of ${i(u) ?? ""}`), He.disabled = i(d) >= i(u) - 1, Q(le, J), Q(pe, Ne);
        }, [
          () => Wc(i(l).month, i(l).year),
          () => Us(i(l).index)
        ]), te("click", G, () => ar.previous()), te("click", He, () => ar.next()), U(X, me);
      }, K = (X) => {
        var me = N_();
        U(X, me);
      };
      Ae(re, (X) => {
        i(l) ? X(oe) : X(K, -1);
      });
    }
    var se = x(re, 2);
    let ve;
    var Z = S(se);
    _n(Z, (X) => L(_, X), () => i(_));
    var ge = x(Z, 2);
    {
      var _e3 = (X) => {
        var me = D_();
        nt(me, 21, () => i(E), (Te) => Te.id, (Te, G) => {
          Jf(Te, {
            get instance() {
              return i(G);
            },
            get viewport() {
              return i(C);
            }
          });
        }), k(me), U(X, me);
      };
      Ae(ge, (X) => {
        i(C) && X(_e3);
      });
    }
    var Ce = x(ge, 2);
    {
      var Se = (X) => {
        var me = $_(), Te = S(me, true);
        k(me), de((G) => Q(Te, G), [
          () => i(T) ? `Following ${i(g)}` : `${i(g)[0].toUpperCase()}${i(g).slice(1)} is gone`
        ]), U(X, me);
      };
      Ae(Ce, (X) => {
        i(g) && X(Se);
      });
    }
    k(se), _n(se, (X) => L(y, X), () => i(y)), k(ke), de(() => ve = rt(se, 1, "view svelte-1qhr7s7", null, ve, {
      hidden: !i(f)
    })), te("pointerdown", Z, Y), Cn("wheel", Z, ye), U(n, ke), At();
  }
  Sn([
    "click",
    "pointerdown"
  ]);
  var W_ = q("<option> </option>"), z_ = q('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function j_(n, e) {
    Et(e, true);
    let t = Nt(e, "sample", 3, ""), r = Nt(e, "yours", 3, false);
    _r(Qr);
    function s(d) {
      r() ? Tg(d) : _g(d), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Ag(f) : Ai(f));
    }
    var o = er(), l = _t(o);
    {
      var u = (d) => {
        var f = z_(), m = S(f), g = S(m);
        k(m), m.value = m.__value = "";
        var y = x(m);
        nt(y, 17, () => Vt.voices, (M) => M.voiceURI, (M, v) => {
          var A = W_(), I = S(A);
          k(A);
          var T = {};
          de(() => {
            Q(I, `${i(v).name ?? ""}${i(v).localService ? "" : " (online)"}`), T !== (T = i(v).name) && (A.value = (A.__value = i(v).name) ?? "");
          }), U(M, A);
        }), k(f);
        var _;
        fs(f), de((M) => {
          ie(f, "aria-label", r() ? "Your voice" : "Voice"), ie(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), Q(g, `Default (${M ?? ""})`), _ !== (_ = r() ? Vt.you : Vt.name) && (f.value = (f.__value = r() ? Vt.you : Vt.name) ?? "", Gr(f, r() ? Vt.you : Vt.name));
        }, [
          () => r() ? xg() : Sg()
        ]), te("change", f, (M) => s(M.currentTarget.value)), U(d, f);
      };
      Ae(l, (d) => {
        Vt.voices.length && d(u);
      });
    }
    U(n, o), At();
  }
  Sn([
    "change"
  ]);
  var H_ = q('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), V_ = q('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function q_(n, e) {
    Et(e, false), _r(Qr);
    const t = Object.keys(ps);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const l = () => speechSynthesis.speak(Ai("This is how the Machine Room will sound."));
      o ? setTimeout(l, 30) : l();
    }
    yc();
    var s = V_();
    nt(s, 5, () => t, (o) => o, (o, l) => {
      const u = Gm(() => ps[i(l)]);
      var d = H_(), f = S(d), m = x(f);
      zt(m);
      var g = x(m, 2), y = S(g, true);
      k(g), k(d), de((_) => {
        ie(d, "title", `${i(u).label ?? ""} of every voice, ${i(u).min ?? ""} to ${i(u).max ?? ""}; ${i(u).normal ?? ""} is normal. Double-click to set it back.`), Q(f, `${i(u).label ?? ""} `), ie(m, "min", i(u).min), ie(m, "max", i(u).max), ie(m, "step", i(u).step), Hn(m, Vt[i(l)]), Q(y, _);
      }, [
        () => Vt[i(l)].toFixed(2)
      ]), te("input", m, (_) => Hu(i(l), Number(_.currentTarget.value))), te("change", m, r), te("dblclick", m, () => {
        Hu(i(l), i(u).normal), r();
      }), U(o, d);
    }), k(s), U(n, s), At();
  }
  Sn([
    "input",
    "change",
    "dblclick"
  ]);
  var Y_ = q('<span class="status svelte-2nsgm5"> </span>'), G_ = q(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function X_(n, e) {
    Et(e, false), yc();
    var t = G_(), r = S(t), s = x(S(r), 2), o = S(s), l = S(o);
    zt(l), cn(), k(o);
    var u = x(o, 2);
    let d;
    var f = S(u);
    zt(f), cn(), k(u);
    var m = x(u, 2);
    let g;
    var y = x(S(m), 2);
    zt(y), k(m), k(s), k(r);
    var _ = x(r, 2), M = x(S(_), 2), v = S(M), A = S(v);
    zt(A), cn(), k(v);
    var I = x(v, 2);
    let T;
    var C = x(S(I), 2);
    zt(C), k(I);
    var E = x(I, 2), R = x(S(E), 2), F = S(R);
    zt(F), cn(), k(R);
    var $ = x(R, 2), z = S($);
    zt(z), cn(), k($), k(E);
    var Y = x(E, 2), ye = S(Y), ke = x(ye, 2);
    {
      var re = (Z) => {
        var ge = Y_(), _e3 = S(ge, true);
        k(ge), de(() => Q(_e3, Mr.last)), U(Z, ge);
      };
      Ae(ke, (Z) => {
        Mr.last && Z(re);
      });
    }
    k(Y), k(M), k(_);
    var oe = x(_, 2), K = x(S(oe), 2), se = S(K);
    j_(se, {
      sample: "Residential"
    });
    var ve = x(se, 2);
    q_(ve, {}), k(K), k(oe), k(t), de(() => {
      Vn(l, on.effects), d = rt(u, 1, "check svelte-2nsgm5", null, d, {
        off: !on.effects
      }), Vn(f, on.sorry), f.disabled = !on.effects, g = rt(m, 1, "slider svelte-2nsgm5", null, g, {
        off: !on.effects
      }), Hn(y, on.volume), y.disabled = !on.effects, Vn(A, on.speech), T = rt(I, 1, "slider svelte-2nsgm5", null, T, {
        off: !on.speech
      }), Hn(C, on.disabledVolume), C.disabled = !on.speech, E.disabled = !on.speech, Vn(F, on.speechSource === "custom"), Vn(z, on.speechSource === "synth"), ye.disabled = !on.speech;
    }), te("change", l, (Z) => es({
      effects: Z.currentTarget.checked
    })), te("change", f, (Z) => es({
      sorry: Z.currentTarget.checked
    })), te("input", y, (Z) => es({
      volume: Number(Z.currentTarget.value)
    })), te("change", A, (Z) => es({
      speech: Z.currentTarget.checked
    })), te("input", C, (Z) => es({
      disabledVolume: Number(Z.currentTarget.value)
    })), te("change", F, () => es({
      speechSource: "custom"
    })), te("change", z, () => es({
      speechSource: "synth"
    })), te("click", ye, function(...Z) {
      Ug == null ? void 0 : Ug.apply(this, Z);
    }), U(n, t), At();
  }
  Sn([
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
  function K_(n, e) {
    var _a, _b2;
    const t = fo(n.beats, e), r = n.beats[t] ?? 0, s = n.beats[t + 1] ?? r + 60 / (n.tempo.bpm || 120), o = Math.max(1e-3, s - r), l = n.beats.slice(Math.max(0, t - 4), Math.max(0, t - 4) + 9), u = l.slice(1).map((A, I) => A - l[I]).sort((A, I) => A - I), d = u.length ? 60 / u[u.length >> 1] : n.tempo.bpm, f = fo(n.downbeats, r + 1e-3), m = f >= 0 && Math.abs(n.downbeats[f] - r) < 1e-3, g = n.downbeats[f] ?? 0, y = f >= 0 ? Math.max(0, t - fo(n.beats, g + 1e-3)) % 4 : t % 4, _ = Math.min(n.curves.energy.length - 1, Math.max(0, Math.floor(e * n.curves.hz))), M = Math.min(n.curves.onset_density.length - 1, Math.max(0, Math.floor(e * n.curves.onset_density_hz))), v = fo(n.sections, e);
    return {
      t: e,
      beat: Math.max(0, t),
      beatPhase: t < 0 ? 0 : Math.min(1, (e - r) / o),
      bpm: d,
      downbeat: m,
      barBeat: y,
      energy: n.curves.energy[_] ?? 0,
      brightness: n.curves.brightness[_] ?? 0,
      density: n.curves.onset_density[M] ?? 0,
      danceability: ((_b2 = n.curves.danceability) == null ? void 0 : _b2[Math.min((((_a = n.curves.danceability) == null ? void 0 : _a.length) ?? 1) - 1, Math.max(0, Math.floor((e - 4) * (n.curves.danceability_hz ?? 0.5))))]) ?? n.danceability,
      loudnessDb: n.curves.loudness_db[_] ?? -60,
      section: v + 1,
      sectionTime: e - (n.sections[v] ?? 0),
      analysis: n
    };
  }
  function J_(n, e) {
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
  const Q_ = "hyperties-jukebox", fc = "local";
  function Z_() {
    return new Promise((n, e) => {
      const t = indexedDB.open(Q_, 1);
      t.onupgradeneeded = () => t.result.createObjectStore(fc, {
        keyPath: "id"
      }), t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function po(n, e) {
    const t = await Z_();
    return new Promise((r, s) => {
      const o = e(t.transaction(fc, n).objectStore(fc));
      o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
    });
  }
  const e2 = (n) => `${n.name}|${n.size}|${n.lastModified}`, t2 = (n) => n.replace(/\.[^.]+$/, "").replace(/[_]+/g, " "), Zf = (n) => n.type.startsWith("video/") || /\.(mp4|m4v|mov|webm|mkv|ogv)$/i.test(n.name), n2 = (n) => n.type.startsWith("audio/") || Zf(n) || /\.(mp3|m4a|aac|wav|flac|ogg|oga|opus|aiff?)$/i.test(n.name), mo = (n, e = false) => {
    var _a, _b2;
    const t = n;
    return (e ? (_a = t.requestPermission) == null ? void 0 : _a.call(t, {
      mode: "read"
    }) : (_b2 = t.queryPermission) == null ? void 0 : _b2.call(t, {
      mode: "read"
    })) ?? Promise.resolve("granted");
  }, ts = /* @__PURE__ */ new Map();
  class r2 {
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
        if (!n2(r)) continue;
        const o = e2(r), u = await this.get(o) ?? {
          id: o,
          name: r.name,
          size: r.size,
          lastModified: r.lastModified,
          type: r.type,
          video: Zf(r),
          title: t2(r.name),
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
    return Od ?? (Od = new r2());
  }
  async function s2() {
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
  async function i2(n) {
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
  async function o2(n) {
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
  class ma {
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
  class a2 extends ma {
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
  function l2() {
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
  class hl extends ma {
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
      }), this.ready = l2().then(() => new Promise((s) => {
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
  class c2 extends ma {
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
  class u2 extends ma {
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
  }, d2 = 2.5, h2 = 100, fl = 8e-3, Nd = 16;
  let pl = null;
  function f2() {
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
      }, this.voice = null, this.voices = [], this.anchors = [], this.next = -1, this.nextAt = 0, this.since = 0, this.recent = [], this.jumpCount = 0, this.jumpLog = [], this.playedBefore = 0, this.startedAt = 0, this.playing = false, this.pausedAt = 0, this.timer = null, this.volume = 0.8, this.forced = null, this.loadId = 0, this.follower = null, this.followUrl = "", this.followTimer = null;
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
      this.halt(), this.emit({
        type: "waiting"
      }), this.ctx = f2(), this.out || (this.out = this.ctx.createGain(), this.out.connect(this.ctx.destination)), this.out.gain.value = this.volume;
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
      }), this.startFrom(this.pausedAt), this.playing = true, this.timer = setInterval(() => this.schedule(), h2), this.emit({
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
      for (; this.next >= 0 && this.nextAt < this.ctx.currentTime + d2 && r++ < 64; ) {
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
        const I = this.recentness(v);
        let T = t.jumpiness * (0.4 + 0.6 * A) * (0.5 + d);
        T += t.novelty * (0.5 - I), T += t.guide * (f - this.moodGap(v, Nd)) * 2, m.push([
          v,
          T
        ]);
      }
      if (!m.length) return e;
      for (const v of m) v[1] = v[1] * (1 + t.noise * (Math.random() * 2 - 1)) + t.noise * 0.3 * Math.random();
      m.sort((v, A) => A[1] - v[1]);
      const g = m.slice(0, Math.max(1, Math.round(t.dither))), y = Math.min(...g.map((v) => v[1])), _ = g.map((v) => v[1] - y + 0.05);
      let M = Math.random() * _.reduce((v, A) => v + A, 0);
      for (let v = 0; v < g.length; v++) if (M -= _[v], M <= 0) return g[v][0];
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
      this.halt(), this.follow(null), this.buffer = null, this.fns.clear();
    }
  }
  const Dd = /* @__PURE__ */ new Map();
  function p2(n) {
    let e = Dd.get(n);
    return e || (e = fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${n}`)}`).then((t) => t.ok ? t.json() : null).then((t) => (t == null ? void 0 : t.title) ?? null).catch(() => null), Dd.set(n, e)), e;
  }
  const $d = 15, m2 = 0.15;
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
  class v2 {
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
      for (const d of e.videos ?? []) d.title || p2(d.id).then((f) => {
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
      const r = Qf(e), s = J_(e, r);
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
      return !this.analysis || this.state !== "playing" ? null : K_(this.analysis, ((_a = this.source) == null ? void 0 : _a.position()) ?? 0);
    }
    sourceFor(e) {
      if (this.infiniteOn && (e.kind === "track" && e.track.analysis || e.kind === "local" && e.analyzed)) return this.infiniteSource();
      const t = e.kind === "track" || e.kind === "audio" ? "audio" : e.kind === "bandcamp" ? "bandcamp" : e.kind === "local" ? "local" : "youtube";
      let r = this.sources[t];
      if (!r) {
        const s = this.host ?? document.createElement("div");
        r = t === "audio" ? new a2() : t === "bandcamp" ? new u2(s) : t === "local" ? new c2(s) : new hl(s), this.sources[t] = r;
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
      Math.abs(e - this.lastPos) < 0.05 ? this.stillFor++ : this.stillFor = 0, this.lastPos = e, this.stillFor >= $d && (this.stillFor = 0, this.recover(`stuck for ${$d} s`, this.retries >= 2)), this.changed();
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
      (_a = this.source) == null ? void 0 : _a.setVolume(e ? this.volume * m2 : this.volume);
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
    return vo || (vo = new v2(), vo.setItems(n())), vo;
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
  var g2 = q(`<div class="infinite-room svelte-eean8a"><canvas class="infinite-map svelte-eean8a" title="The Infinite Jukebox's map: the piece's beats round the circle, colored by their sound, and the jumps between beats that sound alike. Click a beat to go there."></canvas></div>`);
  function y2(n, e) {
    Et(e, true);
    let t = Nt(e, "size", 3, 260), r = ee(null), s = ee(0);
    const o = he(() => Math.max(80, Math.floor(i(s) ? Math.min(t(), i(s)) : t())));
    let l = null, u = "", d = 0;
    const f = (C, E) => {
      const R = E / 2, F = E / 2 - 2, $ = F - Math.max(8, E * 0.06);
      return {
        c: R,
        rOut: F,
        rIn: $,
        ang: (Y) => -Math.PI / 2 + 2 * Math.PI * (Y + 0.5) / C
      };
    };
    function m(C, E) {
      const R = parseInt(C.slice(1), 16);
      return `rgba(${R >> 16 & 255},${R >> 8 & 255},${R & 255},${E})`;
    }
    function g(C, E, R, F) {
      const $ = E.rIn - 1, z = E.ang(R), Y = E.ang(F), ye = E.c + $ * Math.cos(z), ke = E.c + $ * Math.sin(z), re = E.c + $ * Math.cos(Y), oe = E.c + $ * Math.sin(Y);
      let K = Math.abs(z - Y);
      K > Math.PI && (K = 2 * Math.PI - K);
      const se = 0.15 + 0.5 * (1 - K / Math.PI), ve = E.c + ((ye + re) / 2 - E.c) * se, Z = E.c + ((ke + oe) / 2 - E.c) * se;
      C.beginPath(), C.moveTo(ye, ke), C.quadraticCurveTo(ve, Z, re, oe), C.stroke();
    }
    function y(C, E, R) {
      var _a, _b2, _c2;
      const F = C.graph;
      l = document.createElement("canvas"), l.width = l.height = E * R;
      const $ = l.getContext("2d");
      $.scale(R, R);
      const z = F.beats, Y = f(z, E);
      $.lineWidth = 1;
      const ye = /* @__PURE__ */ new Map();
      for (const oe of F.jumps) {
        const K = ye.get(oe[0]);
        (!K || oe[2] > K[2]) && ye.set(oe[0], oe);
      }
      const ke = /* @__PURE__ */ new Set();
      for (const [oe, K, se] of ye.values()) {
        const ve = oe < K ? `${oe}:${K}` : `${K}:${oe}`;
        if (ke.has(ve)) continue;
        ke.add(ve);
        const Z = $.createLinearGradient(Y.c + Y.rIn * Math.cos(Y.ang(oe)), Y.c + Y.rIn * Math.sin(Y.ang(oe)), Y.c + Y.rIn * Math.cos(Y.ang(K)), Y.c + Y.rIn * Math.sin(Y.ang(K)));
        Z.addColorStop(0, m(((_a = F.colors) == null ? void 0 : _a[oe]) ?? "#888888", 0.25 + 0.45 * se)), Z.addColorStop(1, m(((_b2 = F.colors) == null ? void 0 : _b2[K]) ?? "#888888", 0.25 + 0.45 * se)), $.strokeStyle = Z, g($, Y, oe, K);
      }
      const re = 2 * Math.PI / z;
      for (let oe = 0; oe < z; oe++) {
        const K = Y.ang(oe);
        $.beginPath(), $.arc(Y.c, Y.c, Y.rOut, K - re / 2, K + re / 2 + 2e-3), $.arc(Y.c, Y.c, Y.rIn, K + re / 2 + 2e-3, K - re / 2, true), $.closePath(), $.fillStyle = ((_c2 = F.colors) == null ? void 0 : _c2[oe]) ?? "#888", $.fill();
      }
    }
    let _ = "";
    function M() {
      d = requestAnimationFrame(M);
      try {
        v();
      } catch (C) {
        const E = C.message;
        E !== _ && (_ = E, console.error("Infinite Jukebox map:", C));
      }
    }
    function v() {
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
      const z = F.graph.beats, Y = f(z, R);
      C.lineWidth = 1.6;
      for (const [ve, Z] of F.graph.jumps) ve === F.beat + 1 && (C.strokeStyle = "rgba(255,255,255,0.55)", g(C, Y, ve, Z));
      if (F.lastJump) {
        const ve = F.played - F.lastJump.played, Z = Math.max(0.25, 1 - ve / 4);
        C.lineWidth = 4, C.strokeStyle = `rgba(60,255,40,${Z})`, g(C, Y, F.lastJump.from, F.lastJump.to);
      }
      if (F.beat >= 0 && F.beat < z) {
        const ve = Y.ang(F.beat);
        C.lineWidth = 2, C.strokeStyle = "rgba(255,255,255,0.9)", C.beginPath(), C.moveTo(Y.c + Y.rIn * 0.35 * Math.cos(ve), Y.c + Y.rIn * 0.35 * Math.sin(ve)), C.lineTo(Y.c + (Y.rIn - 2) * Math.cos(ve), Y.c + (Y.rIn - 2) * Math.sin(ve)), C.stroke(), C.beginPath(), C.arc(Y.c + (Y.rOut + Y.rIn) / 2 * Math.cos(ve), Y.c + (Y.rOut + Y.rIn) / 2 * Math.sin(ve), Math.max(3.5, (Y.rOut - Y.rIn) * 0.5 + 1), 0, 2 * Math.PI), C.fillStyle = "#ffffff", C.fill(), C.strokeStyle = "#000", C.lineWidth = 1.5, C.stroke();
      }
      const ye = (ve) => `${Math.floor(ve / 60)}:${String(Math.floor(ve % 60)).padStart(2, "0")}`, ke = `${F.jumps} jump${F.jumps === 1 ? "" : "s"} \xB7 ${ye(F.played)} played`, re = F.ending ? "heading for the ending" : `beat ${F.beat + 1} of ${z}`, oe = Math.max(11, Math.round(R / 20));
      C.font = `600 ${oe}px system-ui, sans-serif`, C.textAlign = "center", C.textBaseline = "middle";
      const K = Math.max(C.measureText(ke).width, C.measureText(re).width) + oe * 1.4, se = oe * 3;
      C.fillStyle = "rgba(0,0,0,0.78)", C.beginPath(), C.roundRect(R / 2 - K / 2, R / 2 - se / 2, K, se, oe * 0.6), C.fill(), C.fillStyle = "#ffffff", C.fillText(ke, R / 2, R / 2 - oe * 0.6), C.font = `${oe}px system-ui, sans-serif`, C.fillStyle = "rgba(255,255,255,0.75)", C.fillText(re, R / 2, R / 2 + oe * 0.65);
    }
    Tt(() => (d = requestAnimationFrame(M), () => cancelAnimationFrame(d)));
    function A(C) {
      var _a, _b2;
      const E = (_a = e.source) == null ? void 0 : _a.state();
      if (!(E == null ? void 0 : E.graph) || !i(r)) return;
      const R = i(r).getBoundingClientRect(), F = C.clientX - R.left - R.width / 2, $ = C.clientY - R.top - R.height / 2, z = Math.hypot(F, $) / (R.width / i(o)), Y = f(E.graph.beats, i(o));
      if (z < Y.rIn - 12 || z > Y.rOut + 6) return;
      let ye = Math.atan2($, F) + Math.PI / 2;
      ye < 0 && (ye += 2 * Math.PI), (_b2 = e.source) == null ? void 0 : _b2.goTo(Math.floor(ye / (2 * Math.PI) * E.graph.beats));
    }
    var I = g2(), T = S(I);
    _n(T, (C) => L(r, C), () => i(r)), k(I), de(() => Wt(T, `width: ${i(o) ?? ""}px; height: ${i(o) ?? ""}px`)), te("click", T, A), uv(I, "clientWidth", (C) => L(s, C)), U(n, I), At();
  }
  Sn([
    "click"
  ]);
  var b2 = q('<img class="cover svelte-197vs7s"/>'), w2 = q('<div class="by svelte-197vs7s"> </div>'), k2 = q('<div class="by svelte-197vs7s"> <i> </i> </div>'), _2 = q('<p class="note svelte-197vs7s"> </p>'), S2 = q('<p class="inf-hint svelte-197vs7s">Press <b>\u221E Infinite</b> to play our pieces on as long as you like, jumping between beats that sound alike, and see the map.</p>'), x2 = q(`<p class="inf-hint svelte-197vs7s">YouTube videos can't be analyzed: a page can't hear them, so they play straight through. To infinitize your own music or videos, <button type="button" class="linkish svelte-197vs7s">open your files</button> or drop them here.</p>`), T2 = q('<p class="inf-hint svelte-197vs7s"> </p>'), E2 = q('<p class="inf-hint svelte-197vs7s">The Infinite Jukebox plays our own pieces and your own files: pick one from the list below to see its map.</p>'), A2 = q("<option> </option>"), M2 = q("<option> </option>"), P2 = q("<option> </option>"), C2 = q('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), L2 = q('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"><input type="checkbox"/> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), R2 = q(`<div class="inf-row svelte-197vs7s"><label title="How long to play before heading for the piece's own ending" class="svelte-197vs7s">Length <select></select></label> <label title="Pick at random among the best this many choices, weighted by score (1: always the best)" class="svelte-197vs7s">Best of <select></select></label> <label title="Beats to play after a jump before the next" class="svelte-197vs7s">Gap <select></select></label></div> <details class="inf-more svelte-197vs7s"><summary class="svelte-197vs7s">How it chooses</summary> <p class="inf-gloss svelte-197vs7s">At every beat each choice, carrying on or one of the jumps from here, gets a score from these rules, each as strong as its slider. Noise is added, and one of the best is picked.</p> <!> <p class="inf-gloss svelte-197vs7s">The mood to head for (Essentia's measures of the piece, low to high):</p> <!></details>`, 1), I2 = q('<div class="infinite svelte-197vs7s"><!> <!></div>'), O2 = q("<span><b> </b> </span>"), F2 = q('<p class="tnote svelte-197vs7s"> </p>'), N2 = q('<a target="_blank" rel="noopener" class="svelte-197vs7s"> </a>'), D2 = q('<div class="credits"><div class="musicians svelte-197vs7s"></div> <!> <div class="links svelte-197vs7s"></div> <details class="svelte-197vs7s"><summary> </summary> <p class="svelte-197vs7s"> </p> <p class="perm svelte-197vs7s"> </p></details></div>'), $2 = q('<span class="chip svelte-197vs7s">analyzing\u2026</span>'), B2 = q('<button type="button" class="chip svelte-197vs7s" title="Let this page read the file again">reconnect</button>'), U2 = q('<span class="chip svelte-197vs7s"> </span>'), W2 = q('<span class="chip on svelte-197vs7s" title="Analyzed: the Infinite Jukebox can play it">\u221E</span>'), z2 = q('<button type="button" class="chip svelte-197vs7s" title="Analyze it for the Infinite Jukebox">\u221E?</button>'), j2 = q('<!> <button type="button" class="x svelte-197vs7s" title="Take it off the list (the file stays where it is)">\xD7</button>', 1), H2 = q('<button type="button" class="x svelte-197vs7s" title="Take it off the list">\xD7</button>'), V2 = q('<li><button type="button" class="pick svelte-197vs7s" title="Play this video, and the playlist on from it"> </button></li>'), q2 = q(`<li class="sub svelte-197vs7s"><ol class="videos svelte-197vs7s" title="The playlist's videos, as YouTube lists them"></ol></li>`), Y2 = q('<li><input type="checkbox" class="svelte-197vs7s"/> <button type="button" class="pick svelte-197vs7s"> </button> <!></li> <!>', 1), G2 = q('<button type="button" title="Let this page read your files again: the browser asks once" class="svelte-197vs7s">Reconnect all</button>'), X2 = q('<button type="button" title="Moved them? Pick the folder they are in now" class="svelte-197vs7s">Find in a folder\u2026</button>'), K2 = q('<p class="note svelte-197vs7s"> </p>'), J2 = q('<div class="local-row svelte-197vs7s"><button type="button" title="Your own music and videos: they stay on your disk; this browser keeps a link to each, and its analysis" class="svelte-197vs7s">Open files\u2026</button> <!> <!> <span class="drop-hint svelte-197vs7s">or drop them here</span></div> <!>', 1), Q2 = q(`<div class="now svelte-197vs7s"><!> <div class="what svelte-197vs7s"><div class="title svelte-197vs7s"> </div> <!> <!> <div class="state svelte-197vs7s"><span class="clock svelte-197vs7s"> </span> </div></div></div> <div class="controls svelte-197vs7s"><button type="button" title="Back: the start of this piece, or the one before. Paused, it waits there: cued to begin on the first note." class="svelte-197vs7s">\u23EE</button> <button type="button" class="big svelte-197vs7s"> </button> <button type="button" title="Next piece. Paused, it waits at its start: cued to begin on the first note." class="svelte-197vs7s">\u23ED</button> <button type="button"> </button> <button type="button"><span class="inf-sign svelte-197vs7s">\u221E</span> Infinite</button> <button type="button">\u{1F500}</button> <input type="range" min="0" max="1" step="0.01" aria-label="Volume" title="Volume" class="svelte-197vs7s"/></div> <!> <!> <!> <!> <ol class="list svelte-197vs7s"></ol> <!> <form class="add svelte-197vs7s"><input type="url" placeholder="A YouTube video or playlist, a Bandcamp embed, an MP3\u2026" aria-label="Add music by its address" class="svelte-197vs7s"/> <button type="submit">Add</button></form> <p class="tribute svelte-197vs7s">The Infinite Jukebox is based on the work of <a href="https://musicmachinery.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Paul Lamere</a> at <a href="https://en.wikipedia.org/wiki/The_Echo_Nest" target="_blank" rel="noopener" class="svelte-197vs7s">The Echo Nest</a>: his <a href="https://musicmachinery.com/2012/11/12/the-infinite-jukebox/" target="_blank" rel="noopener" class="svelte-197vs7s">Infinite Jukebox</a>,
			made at the Boston Music Hack Day in November 2012
			(<a href="https://musicmachinery.substack.com/p/the-infinite-jukebox-10-years-later" target="_blank" rel="noopener" class="svelte-197vs7s">ten years later</a>),
			which played a song forever by jumping between beats that sound alike, using The Echo Nest's analysis of music by <a href="https://www.media.mit.edu/people/tristan/overview/" target="_blank" rel="noopener" class="svelte-197vs7s">Tristan Jehan</a>, <a href="https://variogram.com/" target="_blank" rel="noopener" class="svelte-197vs7s">Brian Whitman</a> and their colleagues.
			Izzy Dahanela's <a href="https://github.com/UnderMybrella/EternalJukebox" target="_blank" rel="noopener" class="svelte-197vs7s">Eternal Jukebox</a> carried it on. This one makes its own analysis from the audio with <a href="https://essentia.upf.edu/" target="_blank" rel="noopener" class="svelte-197vs7s">Essentia</a>.</p>`, 1), Z2 = q('<div role="region" aria-label="The Jukebox: drop music or video files here"><div></div> <!></div>');
  function eS(n, e) {
    Et(e, true);
    let t = Nt(e, "jukebox", 3, null), r = Nt(e, "compact", 3, false), s = ee(void 0), o = ee(null), l = ee(""), u = null;
    const d = typeof indexedDB < "u" ? Ii() : null;
    let f = ee(Ht({})), m = Ht({}), g = ee(false), y = ee("");
    const _ = typeof window < "u" && "showDirectoryPicker" in window;
    async function M() {
      if (!d) return;
      const G = await d.list();
      L(f, Object.fromEntries(G.map((H) => [
        H.id,
        H
      ])), true);
      for (const H of G) m[H.id] !== "analyzing" && (m[H.id] = await d.state(H));
    }
    _r(() => {
      u = t() ?? tp(() => ep(rp, np)), u.setHost(i(s) ?? null);
      const G = u.subscribe((Ee) => L(o, Ee, true));
      let H = () => {
      };
      return d && (H = d.onChange(() => void M()), d.list().then((Ee) => {
        u == null ? void 0 : u.addLocal(Ee), M();
      })), () => {
        G(), H(), u == null ? void 0 : u.setHost(null);
      };
    });
    async function v(G) {
      var _a;
      if (!d || !u) return;
      const H = await d.add(G), Ee = G.length - H.length;
      if (L(y, Ee ? `${Ee} of them ${Ee === 1 ? "is" : "are"} not music or video, and ${Ee === 1 ? "was" : "were"} left out.` : "", true), !!H.length) {
        u.addLocal(H, true);
        for (const He of H) ((_a = He.analysis) == null ? void 0 : _a.infinite) || await T(He);
      }
    }
    async function A() {
      try {
        await v(await s2());
      } catch (G) {
        G.name !== "AbortError" && L(y, G.message, true);
      }
    }
    async function I(G) {
      G.preventDefault(), L(g, false), G.dataTransfer && await v(await i2(G.dataTransfer));
    }
    async function T(G) {
      if (!d || !u) return;
      const H = await d.file(G.id);
      if (H) {
        m[G.id] = "analyzing";
        try {
          const Ee = await o2(H);
          await d.saveAnalysis(G.id, Ee), u.markAnalyzed(G.id), L(y, Ee.infinite ? "" : `${G.title} is too short to jump in: it plays straight through.`, true);
        } catch (Ee) {
          L(y, `${G.title} could not be analyzed: ${Ee.message}`);
        }
        m[G.id] = await d.state(G) ?? "ready";
      }
    }
    const C = (G) => G === "needs-permission", E = (G) => G === "missing" || G === "closed";
    async function R() {
      if (!d) return;
      const G = await d.reconnect(Object.values(i(f)).filter((H) => C(m[H.id])));
      L(y, G ? `${G} file${G === 1 ? "" : "s"} reconnected.` : "None reconnected.", true);
    }
    async function F() {
      if (d) try {
        const G = await d.findInFolder(Object.values(i(f)).filter((H) => m[H.id] !== "ready" && m[H.id] !== "analyzing"));
        L(y, G ? `Found ${G} there.` : "None of them are in that folder.", true);
      } catch (G) {
        G.name !== "AbortError" && L(y, G.message, true);
      }
    }
    async function $(G, H) {
      u == null ? void 0 : u.remove(G), await (d == null ? void 0 : d.remove(H));
    }
    const z = (G) => (G == null ? void 0 : G.kind) === "track" || (G == null ? void 0 : G.kind) === "local" && G.analyzed, Y = (G) => Number.isFinite(G) && G > 0 ? `${Math.floor(G / 60)}:${String(Math.floor(G % 60)).padStart(2, "0")}` : "0:00", ye = (G) => G.state === "playing" || G.state === "loading" || G.state === "waiting";
    function ke(G) {
      return (G == null ? void 0 : G.kind) === "track" ? G : null;
    }
    function re() {
      !i(l).trim() || !u || (u.addUrl(i(l).trim(), true), L(l, ""));
    }
    let oe = ee(null);
    function K(G) {
      u && L(oe, structuredClone(u.infiniteSettings(G)), true);
    }
    function se(G, H) {
      K({
        target: {
          [G]: H ? 0.5 : null
        }
      });
    }
    const ve = [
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
    ], Z = [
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
    ], ge = {
      stopped: "Stopped",
      loading: "Loading\u2026",
      playing: "Playing",
      paused: "Paused",
      waiting: "Buffering\u2026",
      offline: "Offline",
      failed: "Nothing would play"
    };
    var _e3 = Z2();
    let Ce;
    var Se = S(_e3);
    let X;
    _n(Se, (G) => L(s, G), () => i(s));
    var me = x(Se, 2);
    {
      var Te = (G) => {
        const H = he(() => ke(i(o).current)), Ee = he(() => {
          var _a, _b2;
          return ((_a = i(o).current) == null ? void 0 : _a.kind) === "youtube-list" && ((_b2 = i(o).current.videos) == null ? void 0 : _b2.length) ? i(o).current : null;
        }), He = he(() => {
          var _a, _b2, _c2, _d2;
          return i(o).current ? i(H) ? i(H).track.title : i(Ee) ? ((_b2 = (_a = i(Ee).videos) == null ? void 0 : _a[i(Ee).at ?? 0]) == null ? void 0 : _b2.title) ?? ((_c2 = i(o).items[i(o).index]) == null ? void 0 : _c2.label) : (_d2 = i(o).items[i(o).index]) == null ? void 0 : _d2.label : "Nothing playing";
        });
        var et = Q2(), le = _t(et), B = S(le);
        {
          var pe = (qe) => {
            var Be = b2();
            de(() => {
              ie(Be, "src", i(H).album.cover), ie(Be, "alt", `${i(H).album.title ?? ""} cover`);
            }), U(qe, Be);
          };
          Ae(B, (qe) => {
            var _a;
            ((_a = i(H)) == null ? void 0 : _a.album.cover) && qe(pe);
          });
        }
        var J = x(B, 2), Ne = S(J), De = S(Ne, true);
        k(Ne);
        var bt = x(Ne, 2);
        {
          var ce = (qe) => {
            var Be = w2(), xt = S(Be);
            k(Be), de(() => {
              var _a;
              ie(Be, "title", i(Ee).title), Q(xt, `${i(Ee).title ?? ""} \xB7 video ${(i(Ee).at ?? 0) + 1} of ${((_a = i(Ee).videos) == null ? void 0 : _a.length) ?? ""}`);
            }), U(qe, Be);
          };
          Ae(bt, (qe) => {
            i(Ee) && qe(ce);
          });
        }
        var we = x(bt, 2);
        {
          var ne = (qe) => {
            var Be = k2(), xt = S(Be), W = x(xt), fe = S(W, true);
            k(W);
            var Ie = x(W);
            k(Be), de(() => {
              ie(Be, "title", `${i(H).track.artist ?? ""}, ${i(H).album.title ?? ""} (${i(H).album.year ?? ""}), track ${i(H).track.track ?? ""}`), Q(xt, `${i(H).track.artist ?? ""} \xB7 `), Q(fe, i(H).album.title), Q(Ie, ` (${i(H).album.year ?? ""}) \xB7 track ${i(H).track.track ?? ""}`);
            }), U(qe, Be);
          };
          Ae(we, (qe) => {
            i(H) && qe(ne);
          });
        }
        var Ve = x(we, 2), Ue = S(Ve), We = S(Ue);
        k(Ue);
        var lt = x(Ue);
        k(Ve), k(J), k(le);
        var at = x(le, 2), ae = S(at), Pe = x(ae, 2), Ge = S(Pe, true);
        k(Pe);
        var tt = x(Pe, 2), st = x(tt, 2);
        let Ft;
        var Fe = S(st, true);
        k(st);
        var Re = x(st, 2);
        let vt;
        var qt = x(Re, 2);
        let Lt;
        var dn = x(qt, 2);
        zt(dn), k(at);
        var $t = x(at, 2);
        {
          var nn = (qe) => {
            var Be = _2(), xt = S(Be, true);
            k(Be), de(() => Q(xt, i(o).note)), U(qe, Be);
          };
          Ae($t, (qe) => {
            i(o).note && qe(nn);
          });
        }
        var ht = x($t, 2);
        {
          var xn = (qe) => {
            var Be = S2();
            U(qe, Be);
          }, hn = (qe) => {
            var Be = x2(), xt = x(S(Be));
            cn(), k(Be), te("click", xt, () => void A()), U(qe, Be);
          }, Tn = (qe) => {
            var Be = T2(), xt = S(Be, true);
            k(Be), de(() => Q(xt, m[i(o).current.id] === "analyzing" ? "Analyzing this file for the Infinite Jukebox\u2026" : "This file has no analysis yet: press \u221E beside it in the list.")), U(qe, Be);
          }, ft = (qe) => {
            var Be = E2();
            U(qe, Be);
          }, fn = he(() => !z(i(o).current));
          Ae(ht, (qe) => {
            var _a, _b2, _c2;
            i(o).infinite ? ((_a = i(o).current) == null ? void 0 : _a.kind) === "youtube" || ((_b2 = i(o).current) == null ? void 0 : _b2.kind) === "youtube-list" ? qe(hn, 1) : ((_c2 = i(o).current) == null ? void 0 : _c2.kind) === "local" && !i(o).current.analyzed ? qe(Tn, 2) : i(fn) && qe(ft, 3) : qe(xn);
          });
        }
        var Mn = x(ht, 2);
        {
          var En = (qe) => {
            const Be = he(() => i(oe) ?? (u == null ? void 0 : u.infiniteSettings()) ?? null);
            var xt = I2(), W = S(xt);
            {
              let Xe = he(() => (u == null ? void 0 : u.infinite()) ?? null), Ke = he(() => r() ? 180 : 250);
              y2(W, {
                get source() {
                  return i(Xe);
                },
                get size() {
                  return i(Ke);
                }
              });
            }
            var fe = x(W, 2);
            {
              var Ie = (Xe) => {
                var Ke = R2(), Je = _t(Ke), ct = S(Je), ut = x(S(ct));
                nt(ut, 21, () => Z, ([dt, Mt]) => dt, (dt, Mt) => {
                  var It = he(() => gl(i(Mt), 2));
                  let rn = () => i(It)[0], Ze = () => i(It)[1];
                  var mn = A2(), gt = S(mn, true);
                  k(mn);
                  var Kt = {};
                  de(() => {
                    Q(gt, Ze()), Kt !== (Kt = rn()) && (mn.value = (mn.__value = rn()) ?? "");
                  }), U(dt, mn);
                }), k(ut);
                var Pt;
                fs(ut), k(ct);
                var wt = x(ct, 2), Qe = x(S(wt));
                nt(Qe, 20, () => [
                  1,
                  2,
                  3,
                  4,
                  5
                ], (dt) => dt, (dt, Mt) => {
                  var It = M2(), rn = S(It, true);
                  k(It);
                  var Ze = {};
                  de(() => {
                    Q(rn, Mt), Ze !== (Ze = Mt) && (It.value = (It.__value = Mt) ?? "");
                  }), U(dt, It);
                }), k(Qe);
                var b;
                fs(Qe), k(wt);
                var Ye = x(wt, 2), pt = x(S(Ye));
                nt(pt, 20, () => [
                  4,
                  8,
                  16,
                  32,
                  64
                ], (dt) => dt, (dt, Mt) => {
                  var It = P2(), rn = S(It, true);
                  k(It);
                  var Ze = {};
                  de(() => {
                    Q(rn, Mt), Ze !== (Ze = Mt) && (It.value = (It.__value = Mt) ?? "");
                  }), U(dt, It);
                }), k(pt);
                var yn;
                fs(pt), k(Ye), k(Je);
                var bn = x(Je, 2), Xt = x(S(bn), 4);
                nt(Xt, 17, () => ve, (dt) => dt.key, (dt, Mt) => {
                  var It = C2(), rn = S(It), Ze = S(rn, true);
                  k(rn);
                  var mn = x(rn, 2);
                  zt(mn), k(It), de(() => {
                    ie(It, "title", i(Mt).about), Q(Ze, i(Mt).label), Hn(mn, i(Be)[i(Mt).key]);
                  }), te("input", mn, (gt) => K({
                    [i(Mt).key]: gt.currentTarget.valueAsNumber
                  })), U(dt, It);
                });
                var Bt = x(Xt, 4);
                nt(Bt, 16, () => [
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
                ], ([dt, Mt]) => dt, (dt, Mt) => {
                  var It = he(() => gl(Mt, 2));
                  let rn = () => i(It)[0], Ze = () => i(It)[1];
                  const mn = he(rn);
                  var gt = L2(), Kt = S(gt), On = S(Kt);
                  zt(On);
                  var fr = x(On);
                  k(Kt);
                  var xr = x(Kt, 2);
                  zt(xr), k(gt), de((sr) => {
                    ie(gt, "title", `Head for ${sr ?? ""} this high; unchecked, any`), Vn(On, i(Be).target[i(mn)] !== null), Q(fr, ` ${Ze() ?? ""}`), xr.disabled = i(Be).target[i(mn)] === null, Hn(xr, i(Be).target[i(mn)] ?? 0.5);
                  }, [
                    () => Ze().toLowerCase()
                  ]), te("change", On, (sr) => se(i(mn), sr.currentTarget.checked)), te("input", xr, (sr) => K({
                    target: {
                      [i(mn)]: sr.currentTarget.valueAsNumber
                    }
                  })), U(dt, gt);
                }), k(bn), de(() => {
                  Pt !== (Pt = i(Be).length) && (ut.value = (ut.__value = i(Be).length) ?? "", Gr(ut, i(Be).length)), b !== (b = i(Be).dither) && (Qe.value = (Qe.__value = i(Be).dither) ?? "", Gr(Qe, i(Be).dither)), yn !== (yn = i(Be).minBeats) && (pt.value = (pt.__value = i(Be).minBeats) ?? "", Gr(pt, i(Be).minBeats));
                }), te("change", ut, (dt) => K({
                  length: Number(dt.currentTarget.value)
                })), te("change", Qe, (dt) => K({
                  dither: Number(dt.currentTarget.value)
                })), te("change", pt, (dt) => K({
                  minBeats: Number(dt.currentTarget.value)
                })), U(Xe, Ke);
              };
              Ae(fe, (Xe) => {
                i(Be) && Xe(Ie);
              });
            }
            k(xt), U(qe, xt);
          }, Un = he(() => i(o).infinite && z(i(o).current));
          Ae(Mn, (qe) => {
            i(Un) && qe(En);
          });
        }
        var gn = x(Mn, 2);
        {
          var Rt = (qe) => {
            var Be = D2(), xt = S(Be);
            nt(xt, 21, () => i(H).track.musicians, (Qe) => Qe.name + Qe.plays, (Qe, b) => {
              var Ye = O2(), pt = S(Ye), yn = S(pt, true);
              k(pt);
              var bn = x(pt);
              k(Ye), de(() => {
                Q(yn, i(b).name), Q(bn, ` ${i(b).plays ?? ""}`);
              }), U(Qe, Ye);
            }), k(xt);
            var W = x(xt, 2);
            {
              var fe = (Qe) => {
                var b = F2(), Ye = S(b, true);
                k(b), de(() => Q(Ye, i(H).track.note)), U(Qe, b);
              };
              Ae(W, (Qe) => {
                i(H).track.note && Qe(fe);
              });
            }
            var Ie = x(W, 2);
            nt(Ie, 21, () => i(H).track.links, (Qe) => Qe.url, (Qe, b) => {
              var Ye = N2(), pt = S(Ye, true);
              k(Ye), de(() => {
                ie(Ye, "href", i(b).url), Q(pt, i(b).title);
              }), U(Qe, Ye);
            }), k(Ie);
            var Xe = x(Ie, 2), Ke = S(Xe), Je = S(Ke);
            k(Ke);
            var ct = x(Ke, 2), ut = S(ct, true);
            k(ct);
            var Pt = x(ct, 2), wt = S(Pt, true);
            k(Pt), k(Xe), k(Be), de(() => {
              Q(Je, `About ${i(H).album.artist ?? ""} and ${i(H).album.title ?? ""}`), Q(ut, i(H).album.about), Q(wt, i(H).album.permission);
            }), U(qe, Be);
          };
          Ae(gn, (qe) => {
            i(H) && !r() && qe(Rt);
          });
        }
        var $e = x(gn, 2);
        nt($e, 21, () => i(o).items, hi, (qe, Be, xt) => {
          var W = Y2(), fe = _t(W);
          let Ie;
          var Xe = S(fe);
          zt(Xe);
          var Ke = x(Xe, 2), Je = S(Ke, true);
          k(Ke);
          var ct = x(Ke, 2);
          {
            var ut = (b) => {
              const Ye = he(() => i(Be).item.id), pt = he(() => m[i(Ye)]);
              var yn = j2(), bn = _t(yn);
              {
                var Xt = (gt) => {
                  var Kt = $2();
                  U(gt, Kt);
                }, Bt = (gt) => {
                  var Kt = B2();
                  te("click", Kt, () => i(f)[i(Ye)] && void (d == null ? void 0 : d.reconnect([
                    i(f)[i(Ye)]
                  ]))), U(gt, Kt);
                }, dt = he(() => C(i(pt))), Mt = (gt) => {
                  var Kt = U2(), On = S(Kt, true);
                  k(Kt), de(() => {
                    ie(Kt, "title", i(pt) === "missing" ? "Moved or gone: Find in a folder looks for it" : "This browser keeps no link to it: open it again, and its analysis is still here"), Q(On, i(pt) === "missing" ? "missing" : "open it again");
                  }), U(gt, Kt);
                }, It = he(() => E(i(pt))), rn = (gt) => {
                  var Kt = W2();
                  U(gt, Kt);
                }, Ze = (gt) => {
                  var Kt = z2();
                  te("click", Kt, () => i(f)[i(Ye)] && void T(i(f)[i(Ye)])), U(gt, Kt);
                };
                Ae(bn, (gt) => {
                  i(pt) === "analyzing" ? gt(Xt) : i(dt) ? gt(Bt, 1) : i(It) ? gt(Mt, 2) : i(Be).item.analyzed ? gt(rn, 3) : gt(Ze, -1);
                });
              }
              var mn = x(bn, 2);
              te("click", mn, () => void $(xt, i(Ye))), U(b, yn);
            }, Pt = (b) => {
              var Ye = H2();
              te("click", Ye, () => u == null ? void 0 : u.remove(xt)), U(b, Ye);
            };
            Ae(ct, (b) => {
              i(Be).item.kind === "local" ? b(ut) : i(Be).item.kind !== "track" && b(Pt, 1);
            });
          }
          k(fe);
          var wt = x(fe, 2);
          {
            var Qe = (b) => {
              const Ye = he(() => i(Be).item);
              var pt = q2(), yn = S(pt);
              nt(yn, 23, () => i(Ye).videos ?? [], (bn, Xt) => bn.id + ":" + Xt, (bn, Xt, Bt) => {
                var dt = V2();
                let Mt;
                var It = S(dt), rn = S(It);
                k(It), k(dt), de(() => {
                  Mt = rt(dt, 1, "svelte-197vs7s", null, Mt, {
                    current: xt === i(o).index && i(Bt) === i(Ye).at
                  }), Q(rn, `${i(Bt) + 1}. ${i(Xt).title ?? i(Xt).id ?? ""}`);
                }), te("click", It, () => u == null ? void 0 : u.playInList(xt, i(Bt))), U(bn, dt);
              }), k(yn), k(pt), U(b, pt);
            };
            Ae(wt, (b) => {
              var _a;
              i(Be).item.kind === "youtube-list" && ((_a = i(Be).item.videos) == null ? void 0 : _a.length) && b(Qe);
            });
          }
          de(() => {
            Ie = rt(fe, 1, "svelte-197vs7s", null, Ie, {
              current: xt === i(o).index
            }), Vn(Xe, i(Be).on), ie(Xe, "aria-label", `Play ${i(Be).label ?? ""}`), ie(Ke, "title", `Play ${i(Be).label ?? ""} (paused: cue it at its start)`), Q(Je, i(Be).label);
          }), te("change", Xe, (b) => u == null ? void 0 : u.setOn(xt, b.currentTarget.checked)), te("click", Ke, () => void (u == null ? void 0 : u.choose(xt))), U(qe, W);
        }), k($e);
        var Ut = x($e, 2);
        {
          var pn = (qe) => {
            const Be = he(() => Object.keys(i(f)));
            var xt = J2(), W = _t(xt), fe = S(W), Ie = x(fe, 2);
            {
              var Xe = (Qe) => {
                var b = G2();
                te("click", b, () => void R()), U(Qe, b);
              }, Ke = he(() => i(Be).some((Qe) => C(m[Qe])));
              Ae(Ie, (Qe) => {
                i(Ke) && Qe(Xe);
              });
            }
            var Je = x(Ie, 2);
            {
              var ct = (Qe) => {
                var b = X2();
                te("click", b, () => void F()), U(Qe, b);
              }, ut = he(() => _ && i(Be).some((Qe) => E(m[Qe]) || C(m[Qe])));
              Ae(Je, (Qe) => {
                i(ut) && Qe(ct);
              });
            }
            cn(2), k(W);
            var Pt = x(W, 2);
            {
              var wt = (Qe) => {
                var b = K2(), Ye = S(b, true);
                k(b), de(() => Q(Ye, i(y))), U(Qe, b);
              };
              Ae(Pt, (Qe) => {
                i(y) && Qe(wt);
              });
            }
            te("click", fe, () => void A()), U(qe, xt);
          };
          Ae(Ut, (qe) => {
            d && qe(pn);
          });
        }
        var St = x(Ut, 2), Wn = S(St);
        zt(Wn), cn(2), k(St), cn(2), de((qe, Be, xt, W) => {
          ie(Ne, "title", i(He)), Q(De, i(He)), ie(Ve, "title", `${ge[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? ", held by the game" : i(o).interrupted === "duck" ? ", quieted by the game" : ""}`), Q(We, `${qe ?? ""} / ${Be ?? ""}`), Q(lt, ` \xB7 ${ge[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? " (held)" : i(o).interrupted === "duck" ? " (quiet)" : ""}`), ie(Pe, "title", xt), Q(Ge, W), ie(st, "aria-pressed", i(o).automatic), ie(st, "title", i(o).automatic ? "Automatic: on to the next piece by itself. Press for manual." : "Manual: stops at the end of each piece. Press for automatic."), Ft = rt(st, 1, "svelte-197vs7s", null, Ft, {
            on: i(o).automatic
          }), Q(Fe, i(o).automatic ? "Auto" : "Manual"), ie(Re, "aria-pressed", i(o).infinite), ie(Re, "title", i(o).infinite ? "Infinite: our pieces play on as long as you like, jumping between beats that sound alike. Press to play them straight through." : "Press for the Infinite Jukebox: our pieces play on as long as you like, jumping between beats that sound alike"), vt = rt(Re, 1, "svelte-197vs7s", null, vt, {
            on: i(o).infinite
          }), ie(qt, "aria-pressed", i(o).shuffle), ie(qt, "title", i(o).shuffle ? "At random. Press for in turn." : "In turn. Press for at random."), Lt = rt(qt, 1, "svelte-197vs7s", null, Lt, {
            on: i(o).shuffle
          }), Hn(dn, i(o).volume);
        }, [
          () => Y(i(o).position),
          () => Y(i(o).duration),
          () => ye(i(o)) ? "Pause" : "Play",
          () => ye(i(o)) ? "\u23F8" : "\u25B6"
        ]), te("click", ae, () => void (u == null ? void 0 : u.prev())), te("click", Pe, () => u == null ? void 0 : u.toggle()), te("click", tt, () => void (u == null ? void 0 : u.next())), te("click", st, () => {
          var _a;
          return u == null ? void 0 : u.setAutomatic(!((_a = i(o)) == null ? void 0 : _a.automatic));
        }), te("click", Re, () => {
          var _a;
          u == null ? void 0 : u.setInfinite(!((_a = i(o)) == null ? void 0 : _a.infinite)), !i(oe) && u && L(oe, structuredClone(u.infiniteSettings()), true);
        }), te("click", qt, () => {
          var _a;
          return u == null ? void 0 : u.setShuffle(!((_a = i(o)) == null ? void 0 : _a.shuffle));
        }), te("input", dn, (qe) => u == null ? void 0 : u.setVolume(qe.currentTarget.valueAsNumber)), Cn("submit", St, (qe) => {
          qe.preventDefault(), re();
        }), Qd(Wn, () => i(l), (qe) => L(l, qe)), U(G, et);
      };
      Ae(me, (G) => {
        i(o) && G(Te);
      });
    }
    k(_e3), de(() => {
      var _a;
      Ce = rt(_e3, 1, "jukebox svelte-197vs7s", null, Ce, {
        compact: r(),
        dropping: i(g)
      }), X = rt(Se, 1, "player svelte-197vs7s", null, X, {
        shown: !!((_a = i(o)) == null ? void 0 : _a.current) && (i(o).current.kind === "youtube" || i(o).current.kind === "youtube-list" || i(o).current.kind === "bandcamp" || i(o).current.kind === "local")
      });
    }), Cn("dragover", _e3, (G) => {
      var _a;
      ((_a = G.dataTransfer) == null ? void 0 : _a.types.includes("Files")) && (G.preventDefault(), L(g, true));
    }), Cn("dragleave", _e3, () => L(g, false)), Cn("drop", _e3, (G) => void I(G)), U(n, _e3), At();
  }
  Sn([
    "click",
    "input",
    "change"
  ]);
  var tS = q('<div class="panel-body"><!></div>');
  function nS(n) {
    var e = tS(), t = S(e);
    eS(t, {}), k(e), U(n, e);
  }
  var rS = q('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), sS = q('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), iS = q(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function oS(n, e) {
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
    yc();
    var s = iS(), o = x(S(s), 2), l = x(S(o), 10);
    cn(), k(o);
    var u = x(o, 2);
    nt(u, 1, () => r, (d) => d.title, (d, f) => {
      var m = sS(), g = S(m), y = S(g, true);
      k(g);
      var _ = x(g, 2), M = S(_, true);
      k(_);
      var v = x(_, 2);
      nt(v, 5, () => i(f).links, (A) => A.href, (A, I) => {
        var T = rS(), C = S(T), E = S(C, true);
        k(C);
        var R = x(C, 2), F = S(R, true);
        k(R), k(T), de(($) => {
          ie(C, "href", $), Q(E, i(I).label), Q(F, i(I).about);
        }, [
          () => i(I).href.startsWith("/") ? nr(i(I).href) : i(I).href
        ]), U(A, T);
      }), k(v), k(m), de(() => {
        Q(y, i(f).title), Q(M, i(f).for);
      }), U(d, m);
    }), cn(2), k(s), de((d) => ie(l, "href", d), [
      () => nr("/manual/credits.html")
    ]), U(n, s), At();
  }
  var aS = q('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), lS = q('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), cS = q('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), uS = q('<button type="button" class="svelte-176qx86"> </button>'), dS = q('<p class="said svelte-176qx86" role="status"> </p>'), hS = q(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function fS(n, e) {
    Et(e, true);
    const t = (Z) => {
      var ge = lS(), _e3 = S(ge), Ce = x(S(_e3), 2), Se = S(Ce);
      k(Ce);
      var X = x(Ce, 2);
      tr(X, (Ue, We) => lr == null ? void 0 : lr(Ue, We), () => "A random flow");
      var me = x(X, 2);
      zt(me);
      var Te = x(me, 2), G = S(Te), H = S(G);
      k(G);
      var Ee = x(G), He = x(Ee), et = S(He);
      k(He), k(Te), k(_e3);
      var le = x(_e3, 2), B = x(S(le), 2), pe = S(B, true);
      k(B);
      var J = x(B, 2);
      tr(J, (Ue, We) => lr == null ? void 0 : lr(Ue, We), () => "A random offset");
      var Ne = x(J, 2);
      zt(Ne), k(le);
      var De = x(le, 2), bt = x(S(De), 2), ce = S(bt, true);
      k(bt);
      var we = x(bt, 4);
      zt(we), k(De);
      var ne = x(De, 2), Ve = x(S(ne), 2);
      nt(Ve, 17, () => Fi, (Ue) => Ue.id, (Ue, We) => {
        var lt = aS(), at = S(lt);
        zt(at);
        var ae = x(at, 2), Pe = S(ae, true), Ge = x(Pe), tt = S(Ge, true);
        k(Ge), k(ae), k(lt), de(() => {
          Vn(at, i(r).edges === i(We).id), Q(Pe, i(We).label), Q(tt, i(We).about);
        }), te("change", at, () => l("egg.edges", {
          edges: i(We).id
        })), U(Ue, lt);
      }), k(ne), k(ge), de(() => {
        Q(Se, `${i(r).flow > 0 ? "+" : ""}${i(r).flow ?? ""}`), ie(me, "min", -Ps), ie(me, "max", Ps), Hn(me, i(r).flow), Q(H, `\u2212${Ps}`), Q(et, `+${Ps}`), Q(pe, i(r).offset), ie(Ne, "max", vi - 1), Hn(Ne, i(r).offset), Q(ce, i(r).steps), ie(we, "max", Fh), Hn(we, i(r).steps);
      }), te("click", X, d), te("input", me, (Ue) => l("egg.flow", {
        flow: Number(Ue.currentTarget.value)
      })), te("click", Ee, () => l("egg.flow", {
        flow: 0
      })), te("click", J, f), te("input", Ne, (Ue) => l("egg.offset", {
        offset: Number(Ue.currentTarget.value)
      })), te("input", we, (Ue) => l("egg.steps", {
        steps: Number(Ue.currentTarget.value)
      })), U(Z, ge);
    };
    let r = ee(Ht({
      ...Ot
    }));
    Tt(() => ew((Z) => L(r, Z, true))), Tt(() => tw(ue.simulator));
    let s = ee("");
    const o = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), l = async (Z, ge = {}) => {
      const _e3 = await an.dispatch(Z, {
        source: "panel",
        args: ge
      });
      L(s, _e3.message ?? "", true);
    }, u = (Z) => l("egg.zap", {
      rule: Z
    }), d = () => l("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), f = () => l("egg.offset", {
      offset: Math.floor(Math.random() * vi)
    });
    var m = hS(), g = x(S(m), 2), y = x(S(g), 2);
    nt(y, 17, () => Oh, (Z) => Z.id, (Z, ge) => {
      const _e3 = he(() => i(r).melting && i(r).rule === i(ge).id);
      var Ce = cS(), Se = S(Ce), X = S(Se), me = S(X, true);
      k(X);
      var Te = x(X, 2), G = S(Te, true);
      k(Te), k(Se);
      var H = x(Se, 2);
      {
        var Ee = (He) => {
          t(He);
        };
        Ae(H, (He) => {
          i(_e3) && He(Ee);
        });
      }
      k(Ce), de(() => {
        rt(Ce, 1, Er([
          "rule",
          {
            on: i(_e3)
          }
        ]), "svelte-176qx86"), rt(X, 1, Er([
          "go",
          {
            stop: i(_e3)
          }
        ]), "svelte-176qx86"), ie(X, "aria-label", i(_e3) ? "Stop the zap and go back to simulating the city" : i(ge).label), Q(me, i(_e3) ? "Stop" : i(ge).label), Q(G, i(ge).about);
      }), te("click", X, () => i(_e3) ? l("egg.stop") : u(i(ge).id)), U(Z, Ce);
    }), k(g);
    var _ = x(g, 2), M = x(S(_), 2), v = S(M);
    cn(2), k(M);
    var A = x(M, 2);
    nt(A, 20, () => cw, (Z) => Z, (Z, ge) => {
      var _e3 = uS(), Ce = S(_e3);
      k(_e3), tr(_e3, (Se, X) => lr == null ? void 0 : lr(Se, X), () => "No strings attached"), de((Se) => Q(Ce, `+$${Se ?? ""}`), [
        () => ge.toLocaleString()
      ]), te("click", _e3, () => l("egg.money", {
        amount: ge
      })), U(Z, _e3);
    }), k(A), k(_);
    var I = x(_, 2), T = x(S(I), 2), C = S(T);
    cn(2), k(T);
    var E = x(T, 2), R = S(E);
    cn(2), k(E);
    var F = x(E, 2), $ = S(F), z = x(S($), 2), Y = S(z, true);
    k(z);
    var ye = x(z, 4);
    zt(ye), k($);
    var ke = x($, 2), re = x(S(ke), 2), oe = S(re);
    k(re);
    var K = x(re, 4);
    zt(K), k(ke), k(F), k(I);
    var se = x(I, 2);
    {
      var ve = (Z) => {
        var ge = dS(), _e3 = S(ge, true);
        k(ge), de(() => Q(_e3, i(s))), U(Z, ge);
      };
      Ae(se, (Z) => {
        i(s) && Z(ve);
      });
    }
    k(m), de(() => {
      rt(R, 1, Er([
        "mega",
        {
          quaking: i(r).quaking
        }
      ]), "svelte-176qx86"), ie(R, "title", o), Q(Y, i(r).quakeEnergy), Hn(ye, i(r).quakeEnergy), Q(oe, `${i(r).quakeSeconds ?? ""} s`), Hn(K, i(r).quakeSeconds);
    }), te("click", v, () => l("egg.fund")), te("click", C, () => l("egg.all-disasters")), te("click", R, () => l(i(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), te("input", ye, (Z) => l("egg.quake-energy", {
      energy: Number(Z.currentTarget.value)
    })), te("input", K, (Z) => l("egg.quake-duration", {
      seconds: Number(Z.currentTarget.value)
    })), U(n, m), At();
  }
  Sn([
    "click",
    "input",
    "change"
  ]);
  var pS = q('<span class="summary-text"><!></span>');
  function mS(n, e) {
    Et(e, true);
    let t = ee(null);
    _r(() => tp(() => ep(rp, np)).subscribe((m) => L(t, m, true)));
    const r = (m) => Number.isFinite(m) && m > 0 ? `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}` : "", s = he(() => {
      var _a, _b2;
      return ((_a = i(t)) == null ? void 0 : _a.current) ? ((_b2 = i(t).items[i(t).index]) == null ? void 0 : _b2.label) ?? "" : "";
    }), o = he(() => {
      var _a, _b2, _c2, _d2;
      return ((_a = i(t)) == null ? void 0 : _a.state) === "playing" ? "\u25B6" : ((_b2 = i(t)) == null ? void 0 : _b2.state) === "paused" ? "\u275A\u275A" : ((_c2 = i(t)) == null ? void 0 : _c2.state) === "loading" || ((_d2 = i(t)) == null ? void 0 : _d2.state) === "waiting" ? "\u2026" : "\u25A0";
    });
    var l = pS(), u = S(l);
    {
      var d = (m) => {
        var g = Po();
        de((y) => Q(g, `${i(o) ?? ""} ${i(s) ?? ""} ${y ?? ""}`), [
          () => {
            var _a;
            return r(((_a = i(t)) == null ? void 0 : _a.position) ?? 0);
          }
        ]), U(m, g);
      }, f = (m) => {
        var g = Po("Nothing playing");
        U(m, g);
      };
      Ae(u, (m) => {
        i(s) ? m(d) : m(f, -1);
      });
    }
    k(l), de(() => ie(l, "title", i(s))), U(n, l), At();
  }
  var vS = q('<span class="summary-text"> </span>');
  function gS(n, e) {
    Et(e, true);
    const t = he(Kh);
    var r = vS(), s = S(r);
    k(r), de((o, l) => Q(s, `${o ?? ""} \xB7 ${i(t).cashFlow >= 0 ? "+" : ""}${l ?? ""} a year \xB7 tax ${i(t).tax ?? ""}%`), [
      () => Ar(i(t).current),
      () => Ar(i(t).cashFlow)
    ]), U(n, r), At();
  }
  var yS = q('<span class="summary-text"> </span>');
  function bS(n, e) {
    Et(e, true);
    const t = he(Kf);
    var r = yS(), s = S(r);
    k(r), de(() => Q(s, `${i(t).yes ?? ""}% approve \xB7 score ${i(t).score ?? ""} \xB7 ${i(t).cityClass ?? ""}`)), U(n, r), At();
  }
  var wS = rr('<rect width="8"></rect>'), kS = rr('<svg class="summary-graphic" width="30" height="14" role="img"><line x1="0" x2="30" stroke="currentColor" stroke-opacity="0.4" stroke-width="0.5"></line><!></svg>');
  function _S(n, e) {
    Et(e, true);
    const t = he(() => {
      var _a, _b2;
      ue.demandR, ue.demandC, ue.demandI, ue.cityTime;
      const d = ((_b2 = (_a = ue.attachedSimulator) == null ? void 0 : _a.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = kS();
    ie(s, "viewBox", "0 0 30 14");
    var o = S(s);
    ie(o, "y1", r), ie(o, "y2", r);
    var l = x(o);
    nt(l, 19, () => i(t), (u) => u.key, (u, d, f) => {
      const m = he(() => Math.min(1, Math.abs(i(d).value)) * r);
      var g = wS();
      de((y) => {
        ie(g, "x", 1 + i(f) * 10), ie(g, "y", i(d).value >= 0 ? r - i(m) : r), ie(g, "height", y), ie(g, "fill", i(d).color);
      }, [
        () => Math.max(0.5, i(m))
      ]), U(u, g);
    }), k(s), de((u) => ie(s, "aria-label", `Demand: ${u ?? ""}`), [
      () => i(t).map((u) => `${u.key} ${Math.round(u.value * 100)}`).join(", ")
    ]), U(n, s), At();
  }
  var SS = q('<canvas class="summary-graphic" aria-hidden="true"></canvas>');
  function sp(n, e) {
    Et(e, true);
    let t = Nt(e, "selector", 3, "canvas"), r = Nt(e, "width", 3, 44), s = Nt(e, "height", 3, 14), o = ee(void 0);
    _r(() => {
      const d = () => {
        var _a;
        const m = document.querySelector(`[data-stack-panel="${e.panel}"] .body ${t()}`), g = (_a = i(o)) == null ? void 0 : _a.getContext("2d");
        if (!m || !g || !m.width || !m.height) return;
        const y = Math.min(i(o).width / m.width, i(o).height / m.height), _ = m.width * y, M = m.height * y;
        g.clearRect(0, 0, i(o).width, i(o).height), g.imageSmoothingEnabled = true, g.drawImage(m, (i(o).width - _) / 2, (i(o).height - M) / 2, _, M);
      };
      d();
      const f = setInterval(d, 500);
      return () => clearInterval(f);
    });
    var l = SS();
    let u;
    _n(l, (d) => L(o, d), () => i(o)), de(() => {
      ie(l, "width", r() * 2), ie(l, "height", s() * 2), u = Wt(l, "", u, {
        width: `${r() ?? ""}px`,
        height: `${s() ?? ""}px`
      });
    }), U(n, l), At();
  }
  function xS(n) {
    sp(n, {
      panel: "map",
      selector: "canvas.city",
      width: 20,
      height: 17
    });
  }
  function TS(n) {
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
      body: R_,
      summary: xS
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: Nk
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: e_
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Wh,
      summary: _S
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: V0,
      summary: gS
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: l_,
      summary: bS
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: b_
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: U_,
      summary: TS
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: E_
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: Jk
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: zk
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: X_
    },
    jukebox: {
      id: "jukebox",
      title: "Infinite Jukebox",
      about: "Recorded music: Jerry Martin's Be Tonal, and any YouTube or Bandcamp link",
      body: nS,
      summary: mS
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: fS
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: oS
    }
  };
  var ES = q('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), AS = q('<button type="button" class="chip svelte-f6d2vr"> </button>'), MS = q('<div role="status"> </div>'), PS = q('<span class="summary svelte-f6d2vr"><!></span>'), CS = q(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><button type="button" class="fold svelte-f6d2vr"> </button> <h2 class="svelte-f6d2vr"> </h2> <!> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), LS = q('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), RS = q('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function IS(n, e) {
    Et(e, true);
    let t = ee(null);
    Tt(() => {
      Qw() && kr(() => Ws("budget"));
    });
    let r = ee(null);
    Tt(() => {
      const B = Vo.panel;
      Vo.at, B && xi().then(() => {
        var _a;
        const pe = (_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${B}"]`);
        pe == null ? void 0 : pe.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), pe == null ? void 0 : pe.animate([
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
        }), L(r, B, true), setTimeout(() => L(r, null), 1200);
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
    let l = ee(Ht(o())), u = ee(null), d = ee(false);
    function f(B) {
      L(l, B === null ? null : Math.max(0, Math.round(B)), true);
      try {
        i(l) === null ? localStorage.removeItem(s) : localStorage.setItem(s, String(i(l)));
      } catch {
      }
    }
    let m = ee(null);
    function g(B) {
      if (B.button !== 0 || !i(u)) return;
      B.preventDefault();
      const pe = B.currentTarget;
      pe.setPointerCapture(B.pointerId), L(d, true);
      const J = B.clientY, Ne = i(u).getBoundingClientRect().height, De = i(u).scrollHeight;
      L(m, i(l) === 0 ? "open" : "close", true);
      let bt = false;
      const ce = (ne) => {
        if (!bt && Math.abs(ne.clientY - J) < 4) return;
        bt = true, L(m, null);
        const Ve = Ne + (ne.clientY - J);
        f(Ve >= De ? null : Ve);
      }, we = () => {
        i(m) === "close" ? f(0) : i(m) === "open" && f(null), L(m, null), L(d, false), pe.removeEventListener("pointermove", ce), pe.removeEventListener("pointerup", we), pe.removeEventListener("pointercancel", we);
      };
      pe.addEventListener("pointermove", ce), pe.addEventListener("pointerup", we), pe.addEventListener("pointercancel", we);
    }
    const y = he(() => i(l) !== null && i(l) < 30);
    let _ = ee(null);
    Tt(() => (dd({
      get: () => {
        var _a;
        return ((_a = i(_)) == null ? void 0 : _a.scrollTop) ?? 0;
      },
      set: (B) => {
        var _a;
        return (_a = i(_)) == null ? void 0 : _a.scrollTo({
          top: B,
          behavior: "smooth"
        });
      }
    }), () => dd(null)));
    let M = ee(null);
    function v(B) {
      var _a, _b2;
      const pe = Zl(B, -1) < 0, J = Zl(B, 1) < 0, Ne = kt.entries.findIndex((We) => We.panel === B), De = (We, lt, at, ae) => ({
        label: We,
        action: lt,
        about: at ? `${ae}
${at}` : ae,
        ...at ? {
          disabled: true
        } : {}
      }), bt = pe && `Already at the top;
move a panel above it first`, ce = J && `Already at the bottom;
move a panel below it first`, we = T(B), ne = (_a = kt.entries[Ne]) == null ? void 0 : _a.height, Ve = (We) => ne !== void 0 && Math.abs(ne - We) <= 2, Ue = vs({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        De("Big", "big", Ve(we.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        De("Own size", "fit", ne === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        De("Small", "small", Ve(we.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return vs({
        count: 8,
        first: 0,
        clockwise: true,
        label: ns[B].title,
        note: `${ns[B].about}
Move it, size it, or close it`
      }, [
        De("Up", "up", bt, "Up past the panel above"),
        De("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: Ue
        },
        ((_b2 = kt.entries.find((We) => We.panel === B)) == null ? void 0 : _b2.folded) ? De("Unfold", "fold", false, "Show the panel again") : De("Fold", "fold", false, "Down to its header: hidden, but still working, so music plays on"),
        De("Down", "down", ce, "Down past the panel below"),
        De("Bottom", "bottom", ce, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: i(ve)
        },
        De("Top", "top", bt, "To the top of the stack")
      ]);
    }
    const A = {};
    function I(B) {
      var _a;
      return ((_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${B}"] .body`)) ?? null;
    }
    function T(B) {
      const pe = I(B), J = kt.entries.find((De) => De.panel === B);
      pe && (J == null ? void 0 : J.height) === void 0 && (A[B] = pe.getBoundingClientRect().height);
      const Ne = A[B] ?? (J == null ? void 0 : J.height) ?? 200;
      return {
        own: Ne,
        big: Math.round(Math.min(Yh, Ne * 1.75)),
        small: Math.round(Math.max(qh + 20, Ne * 0.5))
      };
    }
    function C(B) {
      xi().then(() => {
        var _a, _b2;
        return (_b2 = (_a = i(t)) == null ? void 0 : _a.querySelector(`[data-stack-panel="${B}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    Tt(() => {
      if (i(M)) return Yo();
    });
    function E(B, pe) {
      B.button !== 0 && B.button !== 2 || B.target.closest("button") || (B.preventDefault(), B.currentTarget.setPointerCapture(B.pointerId), L(M, {
        id: pe,
        pie: v(pe),
        at: {
          x: B.clientX,
          y: B.clientY
        },
        pressed: true
      }, true));
    }
    function R(B, pe) {
      if (B.key !== "Enter" && B.key !== " " || B.target !== B.currentTarget) return;
      B.preventDefault();
      const J = B.currentTarget.getBoundingClientRect();
      L(M, {
        id: pe,
        pie: v(pe),
        at: {
          x: J.left + J.width / 2,
          y: J.top + J.height / 2
        },
        pressed: false
      }, true);
    }
    function F(B, pe) {
      var _a, _b2;
      const J = (_a = i(M)) == null ? void 0 : _a.id;
      if (L(M, null), !(!J || typeof (pe == null ? void 0 : pe.action) != "string")) switch (Uo(), pe.action) {
        case "up":
          cd(J, -1);
          break;
        case "down":
          cd(J, 1);
          break;
        case "top":
          ud(J, "top");
          break;
        case "bottom":
          ud(J, "bottom");
          break;
        case "fit":
          as(J, null), C(J);
          break;
        case "big":
          as(J, T(J).big), C(J);
          break;
        case "small":
          as(J, T(J).small), C(J);
          break;
        default:
          pe.action.startsWith("toggle:") && Qa(pe.action.slice(7));
          break;
        case "fold":
          ld(J, !((_b2 = kt.entries.find((Ne) => Ne.panel === J)) == null ? void 0 : _b2.folded));
          break;
        case "close":
          Ci(J, false);
          break;
      }
    }
    function $() {
      L(M, null), Wo();
    }
    function z(B, pe) {
      var _a;
      const J = B.currentTarget, Ne = (_a = J.parentElement) == null ? void 0 : _a.querySelector(".body");
      if (!Ne) return;
      B.preventDefault(), J.setPointerCapture(B.pointerId);
      const De = B.clientY, bt = Ne.getBoundingClientRect().height, ce = (ne) => as(pe, bt + (ne.clientY - De)), we = () => {
        J.removeEventListener("pointermove", ce), J.removeEventListener("pointerup", we);
      };
      J.addEventListener("pointermove", ce), J.addEventListener("pointerup", we);
    }
    const Y = 60, ye = 6;
    let ke = ee(null), re = ee(false);
    function oe(B, pe = false) {
      L(re, true);
      const J = B.currentTarget;
      J.setPointerCapture(B.pointerId);
      const Ne = B.clientX, De = B.clientY, bt = kt.width, ce = bt <= Ms && !pe;
      L(ke, ce ? "close" : null, true);
      let we = false;
      const ne = (Ue) => {
        if (!we && Math.abs(Ue.clientX - Ne) < 4) return;
        we = true;
        const We = bt + (Ne - Ue.clientX);
        L(ke, ce ? We > Ms + ye ? null : "close" : We < Ms - Y ? "close" : null, true), io(We);
      }, Ve = () => {
        J.removeEventListener("pointermove", ne), J.removeEventListener("pointerup", Ve), J.removeEventListener("pointercancel", Ve), i(ke) === "close" && (io(bt), So(false)), L(ke, null), L(re, false), pe && !we && L(se, {
          at: {
            x: Ne,
            y: De
          },
          pressed: false
        }, true);
      };
      J.addEventListener("pointermove", ne), J.addEventListener("pointerup", Ve), J.addEventListener("pointercancel", Ve);
    }
    function K(B) {
      const pe = B.target;
      if (!(pe !== B.currentTarget && !pe.classList.contains("panels") && !pe.closest(".panels-space"))) {
        if (B.preventDefault(), B.button === 2) {
          B.currentTarget.setPointerCapture(B.pointerId), L(se, {
            at: {
              x: B.clientX,
              y: B.clientY
            },
            pressed: true
          }, true);
          return;
        }
        B.button === 0 && oe(B, true);
      }
    }
    let se = ee(null);
    const ve = he(() => vs({
      count: kt.entries.length,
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
    }, kt.entries.map((B) => ({
      label: ns[B.panel].title,
      action: `toggle:${B.panel}`,
      checked: B.open,
      about: `${B.open ? "Close" : "Open"} ${ns[B.panel].title}
${ns[B.panel].about}`
    }))));
    function Z(B, pe) {
      L(se, null), Uo();
      const J = typeof (pe == null ? void 0 : pe.action) == "string" ? pe.action.replace(/^toggle:/, "") : "";
      J && Qa(J);
    }
    function ge() {
      L(se, null), Wo();
    }
    Tt(() => {
      if (i(se)) return Yo();
    });
    function _e3(B) {
      if (kt.shown) return;
      L(re, true);
      const pe = B.currentTarget;
      pe.setPointerCapture(B.pointerId);
      const J = B.clientX;
      io(Ms), So(true), L(ke, "open");
      const Ne = (bt) => {
        io(Math.max(Ms, J - bt.clientX));
      }, De = () => {
        pe.removeEventListener("pointermove", Ne), pe.removeEventListener("pointerup", De), pe.removeEventListener("pointercancel", De), L(ke, null), L(re, false);
      };
      pe.addEventListener("pointermove", Ne), pe.addEventListener("pointerup", De), pe.addEventListener("pointercancel", De);
    }
    var Ce = RS(), Se = _t(Ce);
    let X;
    var me = x(Se, 2);
    {
      var Te = (B) => {
        var pe = LS();
        let J, Ne;
        var De = S(pe);
        {
          var bt = (Fe) => {
            var Re = ES(), vt = x(S(Re), 4, true);
            k(Re), de(() => Q(vt, i(ke) === "open" ? "Open" : "Close")), U(Fe, Re);
          };
          Ae(De, (Fe) => {
            i(ke) && Fe(bt);
          });
        }
        var ce = x(De, 2);
        let we;
        var ne = x(ce, 2);
        let Ve, Ue;
        var We = x(S(ne), 2);
        tr(We, (Fe, Re) => lr == null ? void 0 : lr(Fe, Re), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var lt = x(We, 2);
        nt(lt, 17, () => kt.entries, (Fe) => Fe.panel, (Fe, Re) => {
          var vt = AS(), qt = S(vt, true);
          k(vt), de(() => {
            ie(vt, "aria-pressed", i(Re).open), Q(qt, ns[i(Re).panel].title);
          }), te("click", vt, () => Qa(i(Re).panel)), U(Fe, vt);
        }), k(ne), _n(ne, (Fe) => L(u, Fe), () => i(u));
        var at = x(ne, 2);
        {
          var ae = (Fe) => {
            var Re = MS();
            let vt;
            var qt = S(Re);
            k(Re), de(() => {
              vt = rt(Re, 1, "strip-release svelte-f6d2vr", null, vt, {
                opening: i(m) === "open"
              }), Q(qt, `Release to ${i(m) === "open" ? "Open" : "Close"}`);
            }), U(Fe, Re);
          };
          Ae(at, (Fe) => {
            i(m) && Fe(ae);
          });
        }
        var Pe = x(at, 2);
        let Ge;
        var tt = x(Pe, 2);
        let st;
        var Ft = S(tt);
        nt(Ft, 19, () => kt.entries, (Fe) => Fe.panel, (Fe, Re) => {
          var vt = er(), qt = _t(vt);
          {
            var Lt = (dn) => {
              const $t = he(() => ns[i(Re).panel]);
              var nn = CS();
              let ht;
              var xn = S(nn), hn = S(xn), Tn = S(hn, true);
              k(hn);
              var ft = x(hn, 2), fn = S(ft, true);
              k(ft);
              var Mn = x(ft, 2);
              {
                var En = (St) => {
                  var Wn = PS(), qe = S(Wn);
                  Tu(qe, () => i($t).summary, (Be, xt) => {
                    xt(Be, {});
                  }), k(Wn), U(St, Wn);
                };
                Ae(Mn, (St) => {
                  i(Re).folded && i($t).summary && St(En);
                });
              }
              var Un = x(Mn, 2);
              k(xn);
              var gn = x(xn, 2);
              let Rt, $e;
              var Ut = S(gn);
              Tu(Ut, () => i($t).body, (St, Wn) => {
                Wn(St, {});
              }), k(gn);
              var pn = x(gn, 2);
              k(nn), de(() => {
                ht = rt(nn, 1, "panel svelte-f6d2vr", null, ht, {
                  flash: i(r) === i(Re).panel
                }), ie(nn, "data-shake", i(Re).panel !== "egg" || void 0), ie(nn, "data-stack-panel", i(Re).panel), ie(nn, "aria-label", i($t).title), ie(xn, "aria-label", `${i($t).title ?? ""}: panel menu`), ie(hn, "title", i(Re).folded ? "Unfold" : "Fold to the header: hidden, but still working, so music plays on"), ie(hn, "aria-label", `${i(Re).folded ? "Unfold" : "Fold"} ${i($t).title ?? ""}`), ie(hn, "aria-expanded", !i(Re).folded), Q(Tn, i(Re).folded ? "\u25B8" : "\u25BE"), Q(fn, i($t).title), ie(Un, "aria-label", `Close ${i($t).title ?? ""}`), Rt = rt(gn, 1, "body svelte-f6d2vr", null, Rt, {
                  sized: i(Re).height !== void 0,
                  folded: i(Re).folded
                }), $e = Wt(gn, "", $e, {
                  height: i(Re).height !== void 0 && !i(Re).folded ? `${i(Re).height}px` : null
                }), ie(pn, "aria-label", `Resize ${i($t).title ?? ""}`);
              }), te("pointerdown", xn, (St) => E(St, i(Re).panel)), te("keydown", xn, (St) => R(St, i(Re).panel)), te("contextmenu", xn, (St) => St.preventDefault()), te("click", hn, () => ld(i(Re).panel, !i(Re).folded)), te("click", Un, () => Ci(i(Re).panel, false)), te("pointerdown", pn, (St) => z(St, i(Re).panel)), te("dblclick", pn, () => as(i(Re).panel, null)), U(dn, nn);
            };
            Ae(qt, (dn) => {
              i(Re).open && dn(Lt);
            });
          }
          U(Fe, vt);
        }), cn(2), k(tt), _n(tt, (Fe) => L(_, Fe), () => i(_)), k(pe), _n(pe, (Fe) => L(t, Fe), () => i(t)), de(() => {
          J = rt(pe, 1, "stack svelte-f6d2vr", null, J, {
            closing: i(ke) === "close",
            opening: i(ke) === "open"
          }), ie(pe, "aria-label", `${kt.name ?? ""} panels`), Ne = Wt(pe, "", Ne, {
            width: `${kt.width ?? ""}px`
          }), we = rt(ce, 1, "resize svelte-f6d2vr", null, we, {
            active: i(re)
          }), Ve = rt(ne, 1, "strip svelte-f6d2vr", null, Ve, {
            hidden: i(l) === 0,
            releasing: i(m) === "close"
          }), Ue = Wt(ne, "", Ue, {
            height: i(l) !== null ? `${i(l)}px` : null
          }), Ge = rt(Pe, 1, "strip-edge svelte-f6d2vr", null, Ge, {
            active: i(d)
          }), st = rt(tt, 1, "panels svelte-f6d2vr", null, st, {
            "strip-low": i(y)
          });
        }), te("pointerdown", pe, K), te("pointerdown", ce, oe), te("pointerdown", We, (Fe) => {
          Fe.preventDefault(), Fe.currentTarget.setPointerCapture(Fe.pointerId), L(se, {
            at: {
              x: Fe.clientX,
              y: Fe.clientY
            },
            pressed: true
          }, true);
        }), te("contextmenu", We, (Fe) => Fe.preventDefault()), te("keydown", We, (Fe) => {
          if (Fe.key !== "Enter" && Fe.key !== " ") return;
          Fe.preventDefault();
          const Re = Fe.currentTarget.getBoundingClientRect();
          L(se, {
            at: {
              x: Re.left + Re.width / 2,
              y: Re.top + Re.height / 2
            },
            pressed: false
          }, true);
        }), te("pointerdown", Pe, g), Cn("wheel", tt, function(...Fe) {
          zw == null ? void 0 : zw.apply(this, Fe);
        }), U(B, pe);
      };
      Ae(me, (B) => {
        kt.shown && B(Te);
      });
    }
    var G = x(me, 2), H = S(G, true);
    k(G);
    var Ee = x(G, 2);
    {
      var He = (B) => {
        {
          let pe = he(() => Go && i(se).pressed);
          qo(B, {
            get pie() {
              return i(ve);
            },
            get at() {
              return i(se).at;
            },
            get pressed() {
              return i(se).pressed;
            },
            get lock() {
              return i(pe);
            },
            onchoose: Z,
            oncancel: ge,
            onhighlight: (J, Ne) => Bo(Ne)
          });
        }
      };
      Ae(Ee, (B) => {
        i(se) && B(He);
      });
    }
    var et = x(Ee, 2);
    {
      var le = (B) => {
        {
          let pe = he(() => Go && i(M).pressed);
          qo(B, {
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
              return i(pe);
            },
            onchoose: F,
            oncancel: $,
            onhighlight: (J, Ne) => Bo(Ne)
          });
        }
      };
      Ae(et, (B) => {
        i(M) && B(le);
      });
    }
    de(() => {
      X = rt(Se, 1, "grip svelte-f6d2vr", null, X, {
        active: i(re),
        open: kt.shown
      }), ie(G, "aria-expanded", kt.shown), ie(G, "title", kt.shown ? "Hide the panels" : "Show the panels"), ie(G, "aria-label", kt.shown ? "Hide the panels" : "Show the panels"), Q(H, kt.shown ? "\xBB" : "\xAB");
    }), te("pointerdown", Se, _e3), te("click", G, () => So(!kt.shown)), U(n, Ce), At();
  }
  Sn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var OS = q('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), FS = q('<div class="tool-group-label svelte-1dqac8y"> </div>'), NS = q('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), DS = q("<!> <!>", 1), $S = q('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), BS = q('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function US(n, e) {
    Et(e, true);
    function t(F) {
      Gt.setActiveTool(F);
    }
    const r = 4, s = 6;
    let o = ee(null), l = ee(false), u = ee(null), d = ee(null), f = ee(null), m = ee(false), g = ee(false);
    Tt(() => {
      const F = i(d);
      if (!F) return;
      const $ = () => {
        const Y = F.offsetWidth - F.clientWidth;
        if (L(m, Y <= 0 && F.scrollHeight > F.clientHeight, true), Y <= 0) {
          L(f, null);
          return;
        }
        const ye = F.style.width;
        F.style.width = "max-content";
        const ke = F.getBoundingClientRect().width;
        F.style.width = ye, L(f, Math.ceil(ke + Y), true);
      }, z = new ResizeObserver($);
      return z.observe(F), $(), () => z.disconnect();
    });
    function y(F) {
      var _a;
      L(l, true);
      const $ = F.currentTarget;
      $.setPointerCapture(F.pointerId);
      const z = F.clientX, Y = An.width, ye = ((_a = i(u)) == null ? void 0 : _a.getBoundingClientRect().width) ?? Hr, ke = ye <= Hr + 1;
      L(o, ke ? "close" : null, true);
      const re = (K) => {
        const se = ye + (K.clientX - z);
        L(o, ke ? se > Hr + s ? null : "close" : se < Hr - r ? "close" : null, true), As(se);
      }, oe = () => {
        $.removeEventListener("pointermove", re), $.removeEventListener("pointerup", oe), $.removeEventListener("pointercancel", oe), i(o) === "close" && (As(Y), _o()), L(o, null), L(l, false);
      };
      $.addEventListener("pointermove", re), $.addEventListener("pointerup", oe), $.addEventListener("pointercancel", oe);
    }
    function _(F) {
      const $ = F.target;
      F.button !== 0 || $ !== F.currentTarget && !$.classList.contains("tools") || (F.preventDefault(), y(F));
    }
    function M(F) {
      if (An.shown) return;
      L(l, true);
      const $ = F.currentTarget;
      $.setPointerCapture(F.pointerId);
      const z = F.clientX;
      As(Hr), _o(), L(o, "open");
      const Y = (ke) => {
        As(Math.max(Hr, ke.clientX - z));
      }, ye = () => {
        $.removeEventListener("pointermove", Y), $.removeEventListener("pointerup", ye), $.removeEventListener("pointercancel", ye), L(o, null), L(l, false);
      };
      $.addEventListener("pointermove", Y), $.addEventListener("pointerup", ye), $.addEventListener("pointercancel", ye);
    }
    var v = BS(), A = _t(v);
    let I;
    var T = x(A, 2), C = S(T, true);
    k(T);
    var E = x(T, 2);
    {
      var R = (F) => {
        var $ = $S();
        let z, Y;
        var ye = S($);
        {
          var ke = (me) => {
            var Te = OS(), G = x(S(Te), 4, true);
            k(Te), de(() => Q(G, i(o) === "open" ? "Open" : "Close")), U(me, Te);
          };
          Ae(ye, (me) => {
            i(o) && me(ke);
          });
        }
        var re = x(ye, 2);
        let oe;
        var K = x(re, 2);
        let se;
        var ve = S(K);
        tr(ve, (me, Te) => lr == null ? void 0 : lr(me, Te), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), cn(), k(K);
        var Z = x(K, 2);
        let ge;
        nt(Z, 21, () => Lc, (me) => me.id, (me, Te) => {
          var G = DS(), H = _t(G);
          {
            var Ee = (et) => {
              var le = FS(), B = S(le, true);
              k(le), de(() => Q(B, i(Te).label)), U(et, le);
            };
            Ae(H, (et) => {
              i(Te).label && et(Ee);
            });
          }
          var He = x(H, 2);
          nt(He, 17, () => i(Te).tools, (et) => et.id, (et, le) => {
            var B = NS();
            let pe;
            var J = S(B), Ne = S(J, true);
            k(J);
            var De = x(J, 2), bt = S(De, true);
            k(De);
            var ce = x(De, 2), we = S(ce, true);
            k(ce), k(B), de((ne, Ve) => {
              pe = rt(B, 1, "tool-item svelte-1dqac8y", null, pe, {
                active: Gt.activeToolId === i(le).id
              }), B.disabled = i(le).disabled, ie(B, "title", ne), Q(Ne, i(le).shortcut ? `${i(le).shortcut}:` : ""), Q(bt, i(le).label), Q(we, Ve);
            }, [
              () => i(le).disabled ? `${i(le).label}: not yet` : `${i(le).shortcut}: ${vh(i(le))}`,
              () => Ic(i(le))
            ]), te("click", B, () => t(i(le).id)), U(et, B);
          }), U(me, G);
        }), k(Z), _n(Z, (me) => L(d, me), () => i(d));
        var _e3 = x(Z, 2), Ce = x(_e3, 2), Se = S(Ce), X = x(Se, 2);
        k(Ce), k($), _n($, (me) => L(u, me), () => i(u)), de((me, Te) => {
          z = rt($, 1, "toolbar svelte-1dqac8y", null, z, {
            closing: i(o) === "close",
            opening: i(o) === "open",
            sized: An.width !== null
          }), Y = Wt($, "", Y, {
            width: An.width !== null ? `${An.width}px` : null,
            "min-width": An.width === null && i(f) ? `${i(f)}px` : null
          }), oe = rt(re, 1, "resize svelte-1dqac8y", null, oe, {
            active: i(l)
          }), se = rt(K, 1, "title svelte-1dqac8y", null, se, {
            under: i(g)
          }), ge = rt(Z, 1, "tools svelte-1dqac8y", null, ge, {
            "overlay-bar": i(m)
          }), ie(Se, "href", me), ie(X, "href", Te);
        }, [
          () => nr("/about.html"),
          () => nr("/license.html")
        ]), te("pointerdown", $, _), te("pointerdown", re, y), te("dblclick", re, () => As(null)), te("pointerdown", ve, (me) => {
          me.preventDefault(), me.currentTarget.setPointerCapture(me.pointerId), ad(me.clientX, me.clientY);
        }), te("contextmenu", ve, (me) => me.preventDefault()), te("keydown", ve, (me) => {
          if (me.key !== "Enter" && me.key !== " ") return;
          me.preventDefault();
          const Te = me.currentTarget.getBoundingClientRect();
          ad(Te.left + Te.width / 2, Te.top + Te.height / 2);
        }), Cn("scroll", Z, (me) => L(g, me.currentTarget.scrollTop > 0)), te("click", _e3, function(...me) {
          qg == null ? void 0 : qg.apply(this, me);
        }), U(F, $);
      };
      Ae(E, (F) => {
        An.shown && F(R);
      });
    }
    de(() => {
      I = rt(A, 1, "grip svelte-1dqac8y", null, I, {
        active: i(l),
        open: An.shown
      }), ie(T, "aria-expanded", An.shown), ie(T, "title", An.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ie(T, "aria-label", An.shown ? "Hide the tools" : "Show the tools"), Q(C, An.shown ? "\xAB" : "\xBB");
    }), te("pointerdown", A, M), te("click", T, function(...F) {
      _o == null ? void 0 : _o.apply(this, F);
    }), U(n, v), At();
  }
  Sn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var WS = q('<span class="coords svelte-zc36ri"> </span>'), zS = q('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function jS(n, e) {
    Et(e, true);
    function t() {
      const _ = ue.messageIndex;
      _ < 0 || (Xf({
        index: _,
        important: ue.messageImportant
      }) && ar.show(_) ? Ws("notice") : Ws("messages"));
    }
    const r = "Welcome to Micropolis.", s = he(() => ue.messageIndex >= 0 ? Us(ue.messageIndex) : r), o = he(() => ue.messageIndex >= 0 && ue.messageX >= 0);
    var l = zS();
    let u;
    var d = S(l), f = S(d), m = S(f, true);
    k(f);
    var g = x(f, 2);
    {
      var y = (_) => {
        var M = WS(), v = S(M);
        k(M), de(() => Q(v, `(${ue.messageX ?? ""}, ${ue.messageY ?? ""})`)), U(_, M);
      };
      Ae(g, (_) => {
        i(o) && _(y);
      });
    }
    k(d), k(l), de(() => {
      u = rt(l, 1, "message-bar svelte-zc36ri", null, u, {
        important: ue.messageImportant
      }), d.disabled = ue.messageIndex < 0, Q(m, i(s));
    }), te("click", d, t), U(n, l), At();
  }
  Sn([
    "click"
  ]);
  const Bd = [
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
  ], HS = [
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
  ], Ud = (n) => Bd[n - 1] ?? Bd[0], oi = (n) => HS[n - 1] ?? String(n);
  var VS = q('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function qS(n, e) {
    Et(e, true);
    const t = he(() => ue.zoneStatus);
    function r() {
      ue.clearZoneStatus();
    }
    var s = er(), o = _t(s);
    {
      var l = (u) => {
        var d = VS(), f = S(d), m = S(f), g = S(m, true);
        k(m);
        var y = x(m, 2), _ = S(y);
        k(y);
        var M = x(y, 2);
        k(f);
        var v = x(f, 2), A = S(v), I = x(S(A), 2), T = S(I, true);
        k(I), k(A);
        var C = x(A, 2), E = x(S(C), 2), R = S(E, true);
        k(E), k(C);
        var F = x(C, 2), $ = x(S(F), 2), z = S($, true);
        k($), k(F);
        var Y = x(F, 2), ye = x(S(Y), 2), ke = S(ye, true);
        k(ye), k(Y);
        var re = x(Y, 2), oe = x(S(re), 2), K = S(oe, true);
        k(oe), k(re), k(v), k(d), de((se, ve, Z, ge, _e3, Ce, Se) => {
          ie(d, "aria-label", `Zone query: ${se ?? ""}`), Q(g, ve), Q(_, `Tile ${i(t).x ?? ""}, ${i(t).y ?? ""}`), Q(T, Z), Q(R, ge), Q(z, _e3), Q(ke, Ce), Q(K, Se);
        }, [
          () => Ud(i(t).tileCategory),
          () => Ud(i(t).tileCategory),
          () => oi(i(t).populationDensity),
          () => oi(i(t).landValue),
          () => oi(i(t).crimeRate),
          () => oi(i(t).pollution),
          () => oi(i(t).growthRate)
        ]), te("click", M, r), U(u, d);
      };
      Ae(o, (u) => {
        i(t).visible && Gt.activeToolId === "query" && u(l);
      });
    }
    U(n, s), At();
  }
  Sn([
    "click"
  ]);
  class YS {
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
      const [d, f] = this.worldToLayer(e, t), m = Math.max(1, u / this.scale), g = m * m, y = Math.max(0, Math.floor(d - m)), _ = Math.min(this.width - 1, Math.ceil(d + m)), M = Math.max(0, Math.floor(f - m)), v = Math.min(this.height - 1, Math.ceil(f + m));
      for (let A = M; A <= v; A++) for (let I = y; I <= _; I++) {
        const T = I - d, C = A - f;
        if (T * T + C * C > g) continue;
        const E = 1 - Math.sqrt(T * T + C * C) / m, R = (A * this.width + I) * 4, F = l * E;
        this.data[R] = Math.min(255, this.data[R] + r * F), this.data[R + 1] = Math.min(255, this.data[R + 1] + s * F), this.data[R + 2] = Math.min(255, this.data[R + 2] + o * F), this.data[R + 3] = Math.min(255, this.data[R + 3] + F * 255);
      }
    }
    depositHex(e, t, r, s, o) {
      const l = GS(r);
      this.deposit(e, t, l[0], l[1], l[2], s, o);
    }
    fillFromTileGrid(e, t, r, s, o = 16, l = 16) {
      const u = XS(e, t * r);
      for (let d = 0; d < this.height; d++) for (let f = 0; f < this.width; f++) {
        const m = (f + 0.5) * this.scale / o, g = (d + 0.5) * this.scale / l, y = Math.min(t - 1, Math.max(0, Math.floor(m))), _ = Math.min(r - 1, Math.max(0, Math.floor(g))), M = e[_ * t + y] ?? 0, v = u > 0 ? M / u : 0, [A, I, T, C] = s(v), E = (d * this.width + f) * 4;
        this.data[E] = A, this.data[E + 1] = I, this.data[E + 2] = T, this.data[E + 3] = C;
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
  function GS(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function XS(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const s = n[r] ?? 0;
      s > t && (t = s);
    }
    return t;
  }
  const Hs = /* @__PURE__ */ new Map();
  function KS(n, e, t, r) {
    let s = Hs.get(n);
    return s || (s = {
      layer: new YS(n, {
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
  function JS(n) {
    var _a;
    return (_a = Hs.get(n)) == null ? void 0 : _a.layer;
  }
  function QS(n, e, t, r = "source-over") {
    const s = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), l = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), u = Math.max(0, Math.min(o[0], l[0])), d = Math.max(0, Math.min(o[1], l[1])), f = Math.min(e.worldWidth, Math.max(o[0], l[0])), m = Math.min(e.worldHeight, Math.max(o[1], l[1])), g = Math.floor(u / e.scale), y = Math.floor(d / e.scale), _ = Math.max(1, Math.ceil((f - u) / e.scale)), M = Math.max(1, Math.ceil((m - d) / e.scale)), [v, A] = t.worldPixelToScreen([
      u,
      d
    ]), [I, T] = t.worldPixelToScreen([
      f,
      m
    ]), C = I - v, E = T - A;
    n.save(), n.globalCompositeOperation = r, n.drawImage(s, g, y, _, M, v, A, C, E), n.restore();
  }
  function ZS() {
    for (const n of Hs.values()) n.animate && n.layer.step();
  }
  function ex() {
    return [
      ...Hs.keys()
    ];
  }
  function tx(n) {
    var _a;
    return ((_a = Hs.get(n)) == null ? void 0 : _a.blend) ?? "source-over";
  }
  var nx = q('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function rx(n, e) {
    Et(e, true);
    let t = ee(null);
    function r() {
      if (!i(t)) return;
      const l = i(t).getContext("2d");
      if (l) {
        l.clearRect(0, 0, i(t).width, i(t).height);
        for (const u of ex()) {
          const d = JS(u);
          d && QS(l, d, e.viewport, tx(u));
        }
      }
    }
    Tt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), Tt(() => {
      i(t) && (i(t).width = e.viewport.screenWidth, i(t).height = e.viewport.screenHeight, r());
    });
    var s = {
      refresh: r
    }, o = nx();
    return _n(o, (l) => L(t, l), () => i(t)), U(n, o), At(s);
  }
  function sx(n, e) {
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
      const u = yb(e, l.type);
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
  }, ix = 6, ox = 2;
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
      o += (ix + ox) * r;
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
  const ax = [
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
  ], lx = "skywriting-smoke", go = 14, cx = 0.55, ux = 8, dx = 2;
  let Or = ee(false), Fr = ee(960), Nr = ee(320), Is = ee(0), ru = ee("#ff6688"), Yr = ee(false), Qn = ee(null);
  const zd = /* @__PURE__ */ new Set();
  function ap() {
    const n = ue.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function hx() {
    const { w: n, h: e } = ap();
    return KS(lx, n, e, {
      animate: true
    });
  }
  function jd(n, e, t) {
    hx().depositHex(n, e, t, cx, ux);
  }
  function lp() {
    return L(Or, !i(Or)), i(Or) && L(Qn, null), i(Or);
  }
  function Hd() {
    return i(Or);
  }
  function fx(n) {
    if (!i(Or) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (L(Fr, i(Fr) - go), L(Is, Math.PI, true), L(Yr, true), n.preventDefault(), true) : e === "ArrowRight" ? (L(Fr, i(Fr) + go), L(Is, 0), L(Yr, true), n.preventDefault(), true) : e === "ArrowUp" ? (L(Nr, i(Nr) - go), L(Is, -Math.PI / 2), L(Yr, true), n.preventDefault(), true) : e === "ArrowDown" ? (L(Nr, i(Nr) + go), L(Is, Math.PI / 2), L(Yr, true), n.preventDefault(), true) : e === " " ? (L(Yr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (mx(e), n.preventDefault(), true) : false;
  }
  function px(n) {
    return i(Or) ? n.key === " " ? (L(Yr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (L(Yr, false), true) : false : false;
  }
  function mx(n) {
    const t = ip(n, i(Fr), i(Nr), 12), r = op(t, 4);
    r.length !== 0 && L(Qn, {
      text: n,
      color: i(ru),
      path: r,
      index: 0
    }, true);
  }
  function cp(n, e = {}) {
    const { w: t, h: r } = ap(), s = e.pixelScale ?? 12, o = ip(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, s), l = op(o, 4);
    l.length !== 0 && (L(Fr, l[0].x, true), L(Nr, l[0].y, true), L(Qn, {
      text: n,
      color: e.color ?? i(ru),
      path: l,
      index: 0
    }, true), up());
  }
  function vx() {
    if (ZS(), i(Or) && i(Yr) && jd(i(Fr), i(Nr), i(ru)), i(Qn)) {
      for (let n = 0; n < dx && i(Qn).index < i(Qn).path.length; n++) {
        const e = i(Qn).path[i(Qn).index];
        i(Qn).index += 1, L(Fr, e.x, true), L(Nr, e.y, true), L(Is, e.heading, true), jd(e.x, e.y, i(Qn).color);
      }
      i(Qn).index >= i(Qn).path.length && L(Qn, null);
    }
    up();
  }
  function up() {
    const n = [];
    (i(Or) || i(Qn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: i(Fr),
      worldY: i(Nr),
      heading: i(Is),
      zIndex: 100
    }), ag(n);
  }
  function gx() {
    const n = ue.cityPop;
    for (const e of ax) n >= e.pop && !zd.has(e.pop) && (zd.add(e.pop), cp(e.message, {
      color: e.color
    }));
  }
  var yx = q("<!> <!>", 1), bx = q('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function wx(n, e) {
    Et(e, true);
    let t = Nt(e, "simulator", 3, null), r = Nt(e, "draw", 3, true), s = ee(null);
    const o = he(Ei), l = he(() => e.getViewport() ?? null);
    function u() {
      var _a, _b2;
      const _ = ((_a = t()) == null ? void 0 : _a.micropolis) ?? null;
      _ && og(sx(_, "classic")), gx(), vx(), (_b2 = i(s)) == null ? void 0 : _b2.refresh();
    }
    function d(_) {
      if (_.key === "`" || _.key === "F9") {
        const M = lp();
        console.info(`Skywriting pilot: ${M ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), _.preventDefault();
        return;
      }
      Hd() && fx(_);
    }
    function f(_) {
      Hd() && px(_);
    }
    Tt(() => {
      ue.cityPop, ue.mapRevision, u();
    }), Tt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let _ = 0;
      const M = () => {
        u(), _ = requestAnimationFrame(M);
      };
      return _ = requestAnimationFrame(M), () => cancelAnimationFrame(_);
    });
    var m = bx();
    Cn("keydown", Jr, d), Cn("keyup", Jr, f);
    var g = S(m);
    {
      var y = (_) => {
        var M = yx(), v = _t(M);
        _n(rx(v, {
          get viewport() {
            return i(l);
          }
        }), (T) => L(s, T, true), () => i(s));
        var A = x(v, 2);
        {
          var I = (T) => {
            var C = er(), E = _t(C);
            nt(E, 17, () => i(o), (R) => R.id, (R, F) => {
              Jf(R, {
                get instance() {
                  return i(F);
                },
                get viewport() {
                  return i(l);
                }
              });
            }), U(T, C);
          };
          Ae(A, (T) => {
            r() && T(I);
          });
        }
        U(_, M);
      };
      Ae(g, (_) => {
        i(l) && _(y);
      });
    }
    k(m), U(n, m), At();
  }
  var kx = q("<div></div>"), _x = q('<div class="cursor-label svelte-fhhs4o"> </div>'), Sx = q('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), xx = q("<!> <!> <!>", 1), Tx = q('<div class="cursor-layer-root" aria-hidden="true"></div>'), Ex = q('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), Ax = q("<!> <!>", 1);
  function Mx(n, e) {
    Et(e, true);
    let t = Nt(e, "backend", 3, "dom"), r = Nt(e, "presences", 19, () => []), s = Nt(e, "dev", 3, false), o = Nt(e, "domFrameRects", 19, () => ({}));
    const l = he(() => t() === "webgpu" || t() === "both"), u = he(() => t() === "dom" || t() === "svg" || t() === "both");
    Tt(() => {
      i(l) && e.sink && e.sink.setPresences(r());
    });
    const d = Ht(Lv()), f = he(() => r().filter((R) => {
      var _a;
      return R.visible ? (((_a = R.representations.dom) == null ? void 0 : _a.length) ?? 0) > 0 ? true : i(u) && R.anchorSpace === "world-tile" : false;
    }));
    function m(R) {
      var _a;
      const F = R.playerId, $ = [];
      return R.anchorSpace === "world-tile" && $.push(`editing-tool-cursor/${F}/inner/bounds`, `editing-tool-cursor/${F}/outer/bounds`), (R.anchorSpace === "screen" || ((_a = R.avatar) == null ? void 0 : _a.attachTo) === "pointer") && $.push(`pointer-cursors/${F}/hotspot/point`), R.avatar && $.push(`player-avatars/${F}/icon/bounds`), $;
    }
    function g() {
      return [
        ...new Set(r().flatMap((R) => m(R)))
      ];
    }
    function y(R) {
      return R.representations.dom ?? [];
    }
    function _() {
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
      const R = _();
      Object.keys(R).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: R
      }), e.stage.render();
      const F = g();
      if (F.length > 0) {
        const $ = e.stage.measurePatch(F, d.frame);
        Cv(d, $);
      }
    }
    function v(R) {
      return d.values[R];
    }
    Tt(() => {
      r(), e.localPointer, M();
    });
    var A = Ax(), I = _t(A);
    {
      var T = (R) => {
        var F = Tx();
        nt(F, 21, () => i(f), ($) => $.playerId, ($, z) => {
          var Y = xx(), ye = _t(Y);
          {
            var ke = (_e3) => {
              const Ce = he(() => o()[i(z).playerId]), Se = he(() => v(`editing-tool-cursor/${i(z).playerId}/outer/bounds`));
              var X = er(), me = _t(X);
              {
                var Te = (G) => {
                  const H = he(() => i(Ce) ?? i(Se).bounds);
                  var Ee = kx();
                  let He;
                  de(() => {
                    He = rt(Ee, 1, "cursor-tool-frame svelte-fhhs4o", null, He, {
                      local: i(z).local
                    }), Wt(Ee, `left:${i(H).x ?? ""}px; top:${i(H).y ?? ""}px; width:${i(H).w ?? ""}px; height:${i(H).h ?? ""}px;`);
                  }), U(G, Ee);
                };
                Ae(me, (G) => {
                  var _a;
                  (i(Ce) || ((_a = i(Se)) == null ? void 0 : _a.bounds)) && G(Te);
                });
              }
              U(_e3, X);
            }, re = he(() => y(i(z)).includes("label") || y(i(z)).length === 0 && i(z).anchorSpace === "world-tile");
            Ae(ye, (_e3) => {
              i(re) && _e3(ke);
            });
          }
          var oe = x(ye, 2);
          {
            var K = (_e3) => {
              const Ce = he(() => v(`editing-tool-cursor/${i(z).playerId}/outer/bounds`));
              var Se = er(), X = _t(Se);
              {
                var me = (Te) => {
                  var G = _x(), H = S(G, true);
                  k(G), de(() => {
                    Wt(G, `left:${i(Ce).bounds.x ?? ""}px; top:${i(Ce).bounds.y + i(Ce).bounds.h}px;`), Q(H, i(z).toolId);
                  }), U(Te, G);
                };
                Ae(X, (Te) => {
                  var _a;
                  ((_a = i(Ce)) == null ? void 0 : _a.bounds) && Te(me);
                });
              }
              U(_e3, Se);
            }, se = he(() => y(i(z)).includes("label"));
            Ae(oe, (_e3) => {
              i(se) && _e3(K);
            });
          }
          var ve = x(oe, 2);
          {
            var Z = (_e3) => {
              const Ce = he(() => v(`player-avatars/${i(z).playerId}/icon/bounds`));
              var Se = er(), X = _t(Se);
              {
                var me = (Te) => {
                  var G = Sx();
                  de(() => Wt(G, `left:${i(Ce).bounds.x ?? ""}px; top:${i(Ce).bounds.y ?? ""}px; width:${i(Ce).bounds.w ?? ""}px; height:${i(Ce).bounds.h ?? ""}px;`)), U(Te, G);
                };
                Ae(X, (Te) => {
                  var _a;
                  ((_a = i(Ce)) == null ? void 0 : _a.bounds) && Te(me);
                });
              }
              U(_e3, Se);
            }, ge = he(() => y(i(z)).includes("avatar") && i(z).avatar);
            Ae(ve, (_e3) => {
              i(ge) && _e3(Z);
            });
          }
          U($, Y);
        }), k(F), U(R, F);
      };
      Ae(I, (R) => {
        i(u) && R(T);
      });
    }
    var C = x(I, 2);
    {
      var E = (R) => {
        var F = Ex();
        de(() => Wt(F, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), U(R, F);
      };
      Ae(C, (R) => {
        s() && e.localPointer && !e.stage && R(E);
      });
    }
    U(n, A), At();
  }
  const pc = "SNAPSHOT.yml", mc = "programs/micropolis/city.mop", dp = "programs/micropolis/city.yml", Vd = new TextEncoder(), qd = new TextDecoder();
  function Px(n, e, t, r = {}, s = "micropolis") {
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
          xo(n, e)
        ],
        [
          dp,
          Vd.encode(uc(l))
        ]
      ]
    };
  }
  function Cx(n, e, t) {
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
  function Lx(n, e, t, r) {
    const s = {
      take() {
        const o = r.get();
        return Px(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused,
          ...Rx()
        });
      },
      put(o) {
        const l = o instanceof Map ? [
          ...o
        ] : o, { header: u, sidecar: d } = Cx(n.micropolisengine, n.micropolis, l);
        return n.ticks = u.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Vs(d.speed)), d.ui && Gf({
          ui: d.ui
        }), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks,
      onMessage(o) {
        return ue.onCityMessage((l) => o({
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
    return globalThis.micropolisPort = s, Ox(s), s;
  }
  function Rx() {
    const { ui: n, messages: e } = hc("", "snapshot");
    return {
      ui: n,
      messages: e
    };
  }
  function Ix(n) {
    try {
      const { hostname: e, protocol: t } = new URL(n);
      return e === "localhost" || e === "127.0.0.1" ? true : t === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Yd = false, Gd = false;
  function Ox(n) {
    typeof window > "u" || Yd || (Yd = true, window.addEventListener("message", async (e) => {
      const t = e.data;
      if (!t || t.micropolis !== "call" || !Ix(e.origin) || !e.source) return;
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
  var Fx = q('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  Kx = function(n, e) {
    Et(e, true);
    let t = null, r = ee(null), s = null, o = ee(false);
    const l = N0();
    let u = ee(null), d = ee(false);
    Tt(() => {
      const H = () => L(d, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", H), () => document.removeEventListener("pointerlockchange", H);
    });
    const f = he(() => {
      var _a;
      return Xr.open > 0 && (((_a = i(r)) == null ? void 0 : _a.drawsPointer()) ?? false);
    });
    Tt(() => {
      if (i(u)) return Yo();
    }), Tt(() => {
      var _a;
      (_a = i(r)) == null ? void 0 : _a.liftPointer(i(f)), document.body.classList.toggle("pointer-lifted", i(f));
    });
    function m(H, Ee) {
      L(u, {
        x: H,
        y: Ee
      }, true);
    }
    od(m);
    function g(H, Ee) {
      Uo(), typeof (Ee == null ? void 0 : Ee.action) == "string" && Gt.setActiveTool(Ee.action), L(u, null);
    }
    function y() {
      Wo(), L(u, null);
    }
    function _(H) {
      const Ee = H.target;
      if (!Ee || Ee.tagName === "CANVAS" || Ee.isContentEditable || Ee.tagName === "TEXTAREA" || Ee.tagName === "SELECT") return true;
      if (Ee.tagName === "INPUT") {
        const He = Ee.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(He) || He === "range" && /^(Arrow|Page|Home|End)/.test(H.key)) return true;
      }
      return !!((H.key === " " || H.key === "Enter") && Ee.closest('input, button, [role="button"], a'));
    }
    function M(H) {
      var _a;
      H.defaultPrevented || _(H) || !yl() || ((_a = i(r)) == null ? void 0 : _a.onkeydown(H));
    }
    function v(H) {
      var _a, _b2;
      ((_a = H.target) == null ? void 0 : _a.tagName) === "CANVAS" || !yl() || ((_b2 = i(r)) == null ? void 0 : _b2.onkeyup(H));
    }
    Tt(() => pw((H) => {
      ue.shakeFor(H), H <= 0 && Xg();
    })), Tt(() => fw(Gg)), Tt(() => ue.onCityReplaced(() => ow(ue.simulator)));
    let A = ee(null);
    Tt(() => {
      const H = ue.quake;
      if (!(!H.strength || !i(A))) return Zb(i(A), H.strength, H.at);
    });
    function I(H) {
      var _a;
      ((_a = H.target) == null ? void 0 : _a.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || H.preventDefault();
    }
    function T() {
      var _a;
      return ((_a = i(r)) == null ? void 0 : _a.getMapViewport()) ?? null;
    }
    const C = "local", E = he(() => {
      Gt.toolRevision, Gt.hoverRevision;
      const H = Gt.hoverTile, Ee = Gt.activeToolId;
      if (!H) return [];
      const He = $o(H[0], H[1], Ee);
      return [
        {
          playerId: C,
          local: true,
          toolId: Ee,
          anchorSpace: "world-tile",
          visible: true,
          tile: He,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), R = he(() => {
      var _a, _b2;
      ue.mapCameraRevision, Gt.toolRevision, Gt.hoverRevision;
      const H = Gt.hoverTile, Ee = Gt.activeToolId, He = (_b2 = (_a = i(r)) == null ? void 0 : _a.getMapViewport) == null ? void 0 : _b2.call(_a);
      if (!H || !He || He.screenWidth <= 0 || He.screenHeight <= 0) return {};
      const et = $o(H[0], H[1], Ee), le = mg(He, et.x, et.y, et.w, et.h);
      return le.w <= 0 || le.h <= 0 ? {} : {
        [C]: le
      };
    });
    let F = null, $ = null;
    _r(async () => {
      var _a;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), F = zg(), $ = Jw(), s = () => {
        var _a2, _b2;
        (_b2 = (_a2 = i(r)) == null ? void 0 : _a2.render) == null ? void 0 : _b2.call(_a2);
      }, t = await mv(ue.engineCallback, s), ue.attach(t), t.setPaused(true), t.syncMapViews(), await i(r).initialize(t), L(o, ((_a = i(r)) == null ? void 0 : _a.drawsOverlays()) ?? false, true), Lx(t, an, $b, {
        get: () => {
          var _a2;
          return ((_a2 = i(r)) == null ? void 0 : _a2.getView()) ?? null;
        },
        set: (H) => {
          var _a2;
          return (_a2 = i(r)) == null ? void 0 : _a2.setView(H);
        },
        tool: () => Gt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const H = window;
        H.micropolisSkywrite = cp, H.micropolisSkyPilot = lp;
      }
    }), vc(() => {
      console.log("MicropolisView: onDestroy"), F == null ? void 0 : F(), $ == null ? void 0 : $(), ue.registerMapPan(null), ue.registerMapCamera(null), od(null), ue.registerEarthquake(null), ue.detach(), vv(s || void 0);
    });
    var z = Fx();
    Cn("keydown", Jr, M), Cn("keyup", Jr, v);
    var Y = S(z);
    US(Y, {});
    var ye = x(Y, 2), ke = S(ye), re = S(ke);
    _n(Pw(re, {
      onpie: m
    }), (H) => L(r, H, true), () => i(r));
    var oe = x(re, 2);
    {
      let H = he(() => !i(o));
      wx(oe, {
        getViewport: T,
        get simulator() {
          return t;
        },
        get draw() {
          return i(H);
        }
      });
    }
    var K = x(oe, 2);
    {
      var se = (H) => {
        Mx(H, {
          backend: "dom",
          get presences() {
            return i(E);
          },
          get domFrameRects() {
            return i(R);
          }
        });
      };
      Ae(K, (H) => {
        i(o) || H(se);
      });
    }
    var ve = x(K, 2);
    n0(ve, {});
    var Z = x(ve, 2);
    qS(Z, {});
    var ge = x(Z, 2);
    a0(ge, {});
    var _e3 = x(ge, 2);
    {
      var Ce = (H) => {
        qo(H, {
          get pie() {
            return l;
          },
          get at() {
            return i(u);
          },
          pressed: true,
          get lock() {
            return Go;
          },
          onchoose: g,
          oncancel: y,
          onhighlight: (Ee, He) => Bo(He)
        });
      };
      Ae(_e3, (H) => {
        i(u) && H(Ce);
      });
    }
    k(ke);
    var Se = x(ke, 2);
    jS(Se, {}), k(ye);
    var X = x(ye, 2);
    IS(X, {});
    var me = x(X, 2);
    $0(me, {});
    var Te = x(me, 2);
    {
      var G = (H) => {
        {
          let Ee = he(() => ({
            x: Xr.x,
            y: Xr.y
          }));
          F0(H, {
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
              return i(Ee);
            }
          });
        }
      };
      Ae(Te, (H) => {
        i(f) && !i(d) && H(G);
      });
    }
    k(z), _n(z, (H) => L(A, H), () => i(A)), Cn("dragstart", z, (H) => H.preventDefault()), te("contextmenu", z, I), U(n, z), At();
  };
  Sn([
    "contextmenu"
  ]);
})();
export {
  Kx as M,
  __tla
};
