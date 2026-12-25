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
import { d as Vp, a as V, f as oe, c as Wn, e as ur, t as Zc } from "./B2n41Y6H.js";
import { o as zr, a as Xl } from "./BDiDAp2H.js";
import { aX as Yp, U as jp, h as Os, d as Gp, q as gd, v as gr, u as vd, G as Xp, aY as Kp, aP as Jp, aZ as Qp, a_ as Zp, a$ as em, b0 as yd, Q as Dr, Y as eu, b1 as tm, r as k, b as nm, m as rm, aw as yo, a8 as X, ae as Ot, w as o, a9 as C, b2 as Dt, p as St, B as ht, f as yt, a as xt, t as ve, s as A, c as P, x as ye, aL as rn, b3 as Wr, b4 as ga, y as sm, ak as im } from "./CA2ViqGK.js";
import { d as sn, a as re, e as Cn, s as ie } from "./nlfkhrBh.js";
import { B as om, i as Le } from "./qttXzvwW.js";
import { b as dn } from "./CWS0aOqh.js";
import { _ as am, p as Lt, c as lm } from "./wQEP9J7G.js";
import { t as cm, s as nt, c as pr } from "./B0Vp23SB.js";
import { D as um, C as tu, c as dm, t as qi, p as fm, a as hm, d as pm, r as mm, b as gm, P as va } from "./BtSAfBMJ.js";
import { s as fe, r as Wt, a as qn, b as Bn } from "./D-ZxpiCb.js";
import { e as ct, i as oo } from "./98dOq9ol.js";
import { i as Kl } from "./PcqeKypV.js";
let zS;
let __tla = (async () => {
  var _e, _t;
  const vm = Symbol("NaN");
  function ym(t, e, n) {
    Os && Gp();
    var r = new om(t), s = !Yp();
    jp(() => {
      var a = e();
      a !== a && (a = vm), s && a !== null && typeof a == "object" && (a = {}), r.ensure(a, n);
    });
  }
  function Kn(t, e, n) {
    gd(() => {
      var r = gr(() => e(t, n == null ? void 0 : n()) || {});
      if (n && (r == null ? void 0 : r.update)) {
        var s = false, a = {};
        vd(() => {
          var c = n();
          Xp(c), s && Kp(a, c) && (a = c, r.update(c));
        }), s = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function ya(t, e = {}, n, r) {
    for (var s in n) {
      var a = n[s];
      e[s] !== a && (n[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, a, r));
    }
  }
  function Pt(t, e, n, r) {
    var s = t.__style;
    if (Os || s !== e) {
      var a = cm(e, r);
      (!Os || a !== t.getAttribute("style")) && (a == null ? t.removeAttribute("style") : t.style.cssText = a), t.__style = e;
    } else r && (Array.isArray(r) ? (ya(t, n == null ? void 0 : n[0], r[0]), ya(t, n == null ? void 0 : n[1], r[1], "important")) : ya(t, n, r));
    return r;
  }
  function Ti(t, e, n = false) {
    if (t.multiple) {
      if (e == null) return;
      if (!Qp(e)) return Zp();
      for (var r of t.options) r.selected = e.includes(li(r));
      return;
    }
    for (r of t.options) {
      var s = li(r);
      if (em(s, e)) {
        r.selected = true;
        return;
      }
    }
    (!n || e !== void 0) && (t.selectedIndex = -1);
  }
  function Wo(t) {
    var e = new MutationObserver(() => {
      Ti(t, t.__value);
    });
    e.observe(t, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), Jp(() => {
      e.disconnect();
    });
  }
  function bm(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet(), s = true;
    yd(t, "change", (a) => {
      var c = a ? "[selected]" : ":checked", u;
      if (t.multiple) u = [].map.call(t.querySelectorAll(c), li);
      else {
        var f = t.querySelector(c) ?? t.querySelector("option:not([disabled])");
        u = f && li(f);
      }
      n(u), t.__value = u, Dr !== null && r.add(Dr);
    }), gd(() => {
      var a = e();
      if (t === document.activeElement) {
        var c = Dr;
        if (r.has(c)) return;
      }
      if (Ti(t, a, s), s && a === void 0) {
        var u = t.querySelector(":checked");
        u !== null && (a = li(u), n(a));
      }
      t.__value = a, s = false;
    }), Wo(t);
  }
  function li(t) {
    return "__value" in t ? t.__value : t.value;
  }
  let ba = null;
  function wm() {
    var _a2, _b2;
    if (ba === null) {
      var t = rm("select");
      t.innerHTML = Vp("<option><span>t</span></option>"), ba = ((_b2 = (_a2 = t.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return ba;
  }
  function _m(t, e) {
    var n = Os;
    wm() || (eu(false), t.textContent = "", t.append(tm("")));
    try {
      e();
    } finally {
      n && (Os ? k(t) : (eu(true), nm(t)));
    }
  }
  function km(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet();
    yd(t, "input", async (s) => {
      var a = s ? t.defaultValue : t.value;
      if (a = wa(t) ? _a(a) : a, n(a), Dr !== null && r.add(Dr), await yo(), a !== (a = e())) {
        var c = t.selectionStart, u = t.selectionEnd, f = t.value.length;
        if (t.value = a ?? "", u !== null) {
          var h = t.value.length;
          c === u && u === f && h > f ? (t.selectionStart = h, t.selectionEnd = h) : (t.selectionStart = c, t.selectionEnd = Math.min(u, h));
        }
      }
    }), (Os && t.defaultValue !== t.value || gr(e) == null && t.value) && (n(wa(t) ? _a(t.value) : t.value), Dr !== null && r.add(Dr)), vd(() => {
      var s = e();
      if (t === document.activeElement) {
        var a = Dr;
        if (r.has(a)) return;
      }
      wa(t) && s === _a(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
    });
  }
  function wa(t) {
    var e = t.type;
    return e === "number" || e === "range";
  }
  function _a(t) {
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
  ], zo = "normal";
  function Ws(t) {
    return cr.find((e) => e.id === t) ?? cr.find((e) => e.id === zo);
  }
  function bd(t) {
    const e = t.engineSpeed === 3 ? 1 : t.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return t.ticksPerSecond * t.passes * e / (t.every ?? 1);
  }
  async function Sm(t = {}) {
    var _a2, _b2, _c2, _d2, _e3, _f2;
    var e;
    (function() {
      var _a3;
      function i(B) {
        B = B.split("-")[0];
        for (var ge = B.split(".").slice(0, 3); ge.length < 3; ) ge.push("00");
        return ge = ge.map((Te, We, De) => Te.padStart(2, "0")), ge.join("");
      }
      var l = (B) => [
        B / 1e4 | 0,
        (B / 100 | 0) % 100,
        B % 100
      ].join("."), d = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? i(process.versions.node) : d;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var T = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? i(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : d;
        if (T < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${T})`);
        var R = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (R < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${R})`);
        var O = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (O < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${O})`);
      }
    })();
    var n = t, r = !!globalThis.window, s = !!globalThis.WorkerGlobalScope, a = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !a && !s;
    if (a) {
      const { createRequire: i } = await am(async () => {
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
        var T = "build/micropolisengine.data", R = "micropolisengine.data", O = n.locateFile ? n.locateFile(R, "") : R, B = w.remote_package_size;
        async function ge(Ae, Ke) {
          if (d) {
            var pt = u("fs").readFileSync(Ae);
            return new Uint8Array(pt).buffer;
          }
          n.dataFileDownloads || (n.dataFileDownloads = {});
          try {
            var Rt = await fetch(Ae);
          } catch (ir) {
            throw new Error(`Network Error: ${Ae}`, {
              e: ir
            });
          }
          if (!Rt.ok) throw new Error(`${Rt.status}: ${Rt.url}`);
          const Et = [], Nt = Rt.headers, Kt = Number(Nt.get("Content-Length") || Ke);
          let kn = 0;
          n.setStatus && n.setStatus("Downloading data...");
          const Fn = Rt.body.getReader();
          for (; ; ) {
            var { done: Zt, value: gs } = await Fn.read();
            if (Zt) break;
            Et.push(gs), kn += gs.length, n.dataFileDownloads[Ae] = {
              loaded: kn,
              total: Kt
            };
            let ir = 0, Hi = 0;
            for (const Qc of Object.values(n.dataFileDownloads)) ir += Qc.loaded, Hi += Qc.total;
            n.setStatus && n.setStatus(`Downloading data... (${ir}/${Hi})`);
          }
          const Xs = new Uint8Array(Et.map((ir) => ir.length).reduce((ir, Hi) => ir + Hi, 0));
          let Jc = 0;
          for (const ir of Et) Xs.set(ir, Jc), Jc += ir.length;
          return Xs.buffer;
        }
        var Te, We = n.getPreloadedPackage && n.getPreloadedPackage(O, B);
        We || (Te = ge(O, B));
        async function De(Ae) {
          function Ke(Nt, Kt) {
            if (!Nt) throw new Error(Kt);
          }
          Ae.FS_createPath("/", "cities", true, true);
          for (var pt of w.files) {
            var Rt = pt.filename;
            Ae.addRunDependency(`fp ${Rt}`);
          }
          async function Et(Nt) {
            Ke(Nt, "Loading data file failed."), Ke(Nt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Nt.constructor.name);
            var Kt = new Uint8Array(Nt);
            for (var kn of w.files) {
              var Fn = kn.filename, Zt = Kt.subarray(kn.start, kn.end);
              Ae.FS_createDataFile(Fn, null, Zt, true, true, true), Ae.removeRunDependency(`fp ${Fn}`);
            }
            Ae.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Ae.addRunDependency("datafile_build/micropolisengine.data"), Ae.preloadResults || (Ae.preloadResults = {}), Ae.preloadResults[T] = {
            fromCache: false
          }, We || (We = await Te), Et(We);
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
    var f = n.preRun.slice();
    if (!n.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    f.forEach((i) => {
      if (n.preRun.indexOf(i) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var h = (i, l) => {
      throw l;
    }, g = import.meta.url, v = "";
    function m(i) {
      return n.locateFile ? n.locateFile(i, v) : v + i;
    }
    var _, x;
    if (a) {
      if (!(((_e3 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e3.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var b = u("node:fs");
      g.startsWith("file:") && (v = u("node:path").dirname(u("node:url").fileURLToPath(g)) + "/"), x = (l) => {
        l = I(l) ? new URL(l) : l;
        var d = b.readFileSync(l);
        return M(Buffer.isBuffer(d)), d;
      }, _ = async (l, d = true) => {
        l = I(l) ? new URL(l) : l;
        var p = b.readFileSync(l, d ? void 0 : "utf8");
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
    var E = console.log.bind(console), L = console.error.bind(console);
    M(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var S;
    globalThis.WebAssembly || L("no native wasm support detected");
    var F = false;
    function M(i, l) {
      i || be("Assertion failed" + (l ? ": " + l : ""));
    }
    var I = (i) => i.startsWith("file://");
    function N() {
      var i = ha();
      M((i & 3) == 0), i == 0 && (i += 4), j[i >> 2] = 34821223, j[i + 4 >> 2] = 2310721022, j[0] = 1668509029;
    }
    function z() {
      if (!F) {
        var i = ha();
        i == 0 && (i += 4);
        var l = j[i >> 2], d = j[i + 4 >> 2];
        (l != 34821223 || d != 2310721022) && be(`Stack overflow! Stack cookie has been overwritten at ${Ge(i)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ge(d)} ${Ge(l)}`), j[0] != 1668509029 && be("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var i = new Int16Array(1), l = new Int8Array(i.buffer);
      i[0] = 25459, (l[0] !== 115 || l[1] !== 99) && be("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function $(i) {
      Object.getOwnPropertyDescriptor(n, i) || Object.defineProperty(n, i, {
        configurable: true,
        set() {
          be(`Attempt to set \`Module.${i}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function ue(i) {
      return () => M(false, `call to '${i}' via reference taken before Wasm module initialization`);
    }
    function me(i) {
      Object.getOwnPropertyDescriptor(n, i) && be(`\`Module.${i}\` was supplied but \`${i}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Se(i) {
      return i === "FS_createPath" || i === "FS_createDataFile" || i === "FS_createPreloadedFile" || i === "FS_preloadFile" || i === "FS_unlink" || i === "addRunDependency" || i === "FS_createLazyFile" || i === "FS_createDevice" || i === "removeRunDependency";
    }
    function ee(i) {
      de(i);
    }
    function de(i) {
      Object.getOwnPropertyDescriptor(n, i) || Object.defineProperty(n, i, {
        configurable: true,
        get() {
          var l = `'${i}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          Se(i) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), be(l);
        }
      });
    }
    var J, Y, we = false;
    function Z() {
      var i = zi.buffer;
      Re = new Int8Array(i), le = new Int16Array(i), Ue = new Uint8Array(i), n.HEAPU16 = pe = new Uint16Array(i), ce = new Int32Array(i), j = new Uint32Array(i), ut = new Float32Array(i), K = new Float64Array(i), Oe = new BigInt64Array(i), He = new BigUint64Array(i);
    }
    M(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function he() {
      if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [
        n.preRun
      ]); n.preRun.length; ) xe(n.preRun.shift());
      $("preRun"), $e(G);
    }
    function _e2() {
      M(!we), we = true, z(), !n.noFSInit && !y.initialized && y.init(), ms.__wasm_call_ctors(), y.ignorePermissions = false;
    }
    function Pe() {
      if (z(), n.postRun) for (typeof n.postRun == "function" && (n.postRun = [
        n.postRun
      ]); n.postRun.length; ) et(n.postRun.shift());
      $("postRun"), $e(st);
    }
    function be(i) {
      var _a3;
      (_a3 = n.onAbort) == null ? void 0 : _a3.call(n, i), i = `Aborted(${i})`, L(i), F = true;
      var l = new WebAssembly.RuntimeError(i);
      throw Y == null ? void 0 : Y(l), l;
    }
    function q(i, l) {
      return (...d) => {
        M(we, `native function \`${i}\` called before runtime initialization`);
        var p = ms[i];
        return M(p, `exported native function \`${i}\` not found`), M(d.length <= l, `native function \`${i}\` called with ${d.length} args but expects ${l}`), p(...d);
      };
    }
    var ae;
    function ke() {
      return n.locateFile ? m("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Ee(i) {
      if (i == ae && S) return new Uint8Array(S);
      if (x) return x(i);
      throw "both async and sync fetching of the wasm failed";
    }
    async function te(i) {
      if (!S) try {
        var l = await _(i);
        return new Uint8Array(l);
      } catch {
      }
      return Ee(i);
    }
    async function Ie(i, l) {
      try {
        var d = await te(i), p = await WebAssembly.instantiate(d, l);
        return p;
      } catch (w) {
        L(`failed to asynchronously prepare wasm: ${w}`), I(i) && L(`warning: Loading from a file URI (${i}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), be(w);
      }
    }
    async function ze(i, l, d) {
      if (!i && !a) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, d);
        return w;
      } catch (T) {
        L(`wasm streaming compile failed: ${T}`), L("falling back to ArrayBuffer instantiation");
      }
      return Ie(l, d);
    }
    function je() {
      var i = {
        env: Xc,
        wasi_snapshot_preview1: Xc
      };
      return i;
    }
    async function H() {
      function i(R, O) {
        return ms = R.exports, zp(ms), Z(), ms;
      }
      var l = n;
      function d(R) {
        return M(n === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, i(R.instance);
      }
      var p = je();
      if (n.instantiateWasm) return new Promise((R, O) => {
        try {
          n.instantiateWasm(p, (B, ge) => {
            R(i(B, ge));
          });
        } catch (B) {
          L(`Module.instantiateWasm callback failed with error: ${B}`), O(B);
        }
      });
      ae ?? (ae = ke());
      var w = await ze(S, ae, p), T = d(w);
      return T;
    }
    class U {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var le, ce, Oe, Re, ut, K, pe, j, He, Ue, $e = (i) => {
      for (; i.length > 0; ) i.shift()(n);
    }, st = [], et = (i) => st.push(i), G = [], xe = (i) => G.push(i), Ve = true;
    function Ge(i) {
      return M(typeof i == "number", `ptrToString expects a number, got ${typeof i}`), i >>>= 0, "0x" + i.toString(16).padStart(8, "0");
    }
    var it = (i) => {
      it.shown || (it.shown = {}), it.shown[i] || (it.shown[i] = 1, a && (i = "warning: " + i), L(i));
    }, vt = globalThis.TextDecoder && new TextDecoder(), Me = (i, l, d, p) => {
      var w = l + d;
      if (p) return w;
      for (; i[l] && !(l >= w); ) ++l;
      return l;
    }, Be = (i, l = 0, d, p) => {
      var w = Me(i, l, d, p);
      if (w - l > 16 && i.buffer && vt) return vt.decode(i.subarray(l, w));
      for (var T = ""; l < w; ) {
        var R = i[l++];
        if (!(R & 128)) {
          T += String.fromCharCode(R);
          continue;
        }
        var O = i[l++] & 63;
        if ((R & 224) == 192) {
          T += String.fromCharCode((R & 31) << 6 | O);
          continue;
        }
        var B = i[l++] & 63;
        if ((R & 240) == 224 ? R = (R & 15) << 12 | O << 6 | B : ((R & 248) != 240 && it(`Invalid UTF-8 leading byte ${Ge(R)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), R = (R & 7) << 18 | O << 12 | B << 6 | i[l++] & 63), R < 65536) T += String.fromCharCode(R);
        else {
          var ge = R - 65536;
          T += String.fromCharCode(55296 | ge >> 10, 56320 | ge & 1023);
        }
      }
      return T;
    }, mt = (i, l, d) => (M(typeof i == "number", `UTF8ToString expects a number (got ${typeof i})`), i ? Be(Ue, i, l, d) : ""), zt = (i, l, d, p) => be(`Assertion failed: ${mt(i)}, at: ` + [
      l ? mt(l) : "unknown filename",
      d,
      p ? mt(p) : "unknown function"
    ]);
    class Tt {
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
        l = l ? 1 : 0, Re[this.ptr + 12] = l;
      }
      get_caught() {
        return Re[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Re[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Re[this.ptr + 13] != 0;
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
    var Qe = (i, l, d) => {
      var p = new Tt(i);
      p.init(l, d), M(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Ct = () => {
      M(wt.varargs != null);
      var i = ce[+wt.varargs >> 2];
      return wt.varargs += 4, i;
    }, jt = Ct, tt = {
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
        var l = tt.isAbs(i), d = i.slice(-1) === "/";
        return i = tt.normalizeArray(i.split("/").filter((p) => !!p), !l).join("/"), !i && !l && (i = "."), i && d && (i += "/"), (l ? "/" : "") + i;
      },
      dirname: (i) => {
        var l = tt.splitPath(i), d = l[0], p = l[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (i) => i && i.match(/([^\/]+|\/)\/*$/)[1],
      join: (...i) => tt.normalize(i.join("/")),
      join2: (i, l) => tt.normalize(i + "/" + l)
    }, on = () => {
      if (a) {
        var i = u("node:crypto");
        return (l) => i.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, bn = (i) => (bn = on())(i), an = {
      resolve: (...i) => {
        for (var l = "", d = false, p = i.length - 1; p >= -1 && !d; p--) {
          var w = p >= 0 ? i[p] : y.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          l = w + "/" + l, d = tt.isAbs(w);
        }
        return l = tt.normalizeArray(l.split("/").filter((T) => !!T), !d).join("/"), (d ? "/" : "") + l || ".";
      },
      relative: (i, l) => {
        i = an.resolve(i).slice(1), l = an.resolve(l).slice(1);
        function d(ge) {
          for (var Te = 0; Te < ge.length && ge[Te] === ""; Te++) ;
          for (var We = ge.length - 1; We >= 0 && ge[We] === ""; We--) ;
          return Te > We ? [] : ge.slice(Te, We - Te + 1);
        }
        for (var p = d(i.split("/")), w = d(l.split("/")), T = Math.min(p.length, w.length), R = T, O = 0; O < T; O++) if (p[O] !== w[O]) {
          R = O;
          break;
        }
        for (var B = [], O = R; O < p.length; O++) B.push("..");
        return B = B.concat(w.slice(R)), B.join("/");
      }
    }, ln = [], Gt = (i) => {
      for (var l = 0, d = 0; d < i.length; ++d) {
        var p = i.charCodeAt(d);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++d) : l += 3;
      }
      return l;
    }, En = (i, l, d, p) => {
      if (M(typeof i == "string", `stringToUTF8Array expects a string (got ${typeof i})`), !(p > 0)) return 0;
      for (var w = d, T = d + p - 1, R = 0; R < i.length; ++R) {
        var O = i.codePointAt(R);
        if (O <= 127) {
          if (d >= T) break;
          l[d++] = O;
        } else if (O <= 2047) {
          if (d + 1 >= T) break;
          l[d++] = 192 | O >> 6, l[d++] = 128 | O & 63;
        } else if (O <= 65535) {
          if (d + 2 >= T) break;
          l[d++] = 224 | O >> 12, l[d++] = 128 | O >> 6 & 63, l[d++] = 128 | O & 63;
        } else {
          if (d + 3 >= T) break;
          O > 1114111 && it(`Invalid Unicode code point ${Ge(O)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[d++] = 240 | O >> 18, l[d++] = 128 | O >> 12 & 63, l[d++] = 128 | O >> 6 & 63, l[d++] = 128 | O & 63, R++;
        }
      }
      return l[d] = 0, d - w;
    }, pn = (i, l, d) => {
      var p = Gt(i) + 1, w = new Array(p), T = En(i, w, 0, w.length);
      return w.length = T, w;
    }, tr = () => {
      var _a3;
      if (!ln.length) {
        var i = null;
        if (a) {
          var l = 256, d = Buffer.alloc(l), p = 0, w = process.stdin.fd;
          try {
            p = b.readSync(w, d, 0, l);
          } catch (T) {
            if (T.toString().includes("EOF")) p = 0;
            else throw T;
          }
          p > 0 && (i = d.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (i = window.prompt("Input: "), i !== null && (i += `
`));
        if (!i) return null;
        ln = pn(i);
      }
      return ln.shift();
    }, mn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(i, l) {
        mn.ttys[i] = {
          input: [],
          output: [],
          ops: l
        }, y.registerDevice(i, mn.stream_ops);
      },
      stream_ops: {
        open(i) {
          var l = mn.ttys[i.node.rdev];
          if (!l) throw new y.ErrnoError(43);
          i.tty = l, i.seekable = false;
        },
        close(i) {
          i.tty.ops.fsync(i.tty);
        },
        fsync(i) {
          i.tty.ops.fsync(i.tty);
        },
        read(i, l, d, p, w) {
          if (!i.tty || !i.tty.ops.get_char) throw new y.ErrnoError(60);
          for (var T = 0, R = 0; R < p; R++) {
            var O;
            try {
              O = i.tty.ops.get_char(i.tty);
            } catch {
              throw new y.ErrnoError(29);
            }
            if (O === void 0 && T === 0) throw new y.ErrnoError(6);
            if (O == null) break;
            T++, l[d + R] = O;
          }
          return T && (i.node.atime = Date.now()), T;
        },
        write(i, l, d, p, w) {
          if (!i.tty || !i.tty.ops.put_char) throw new y.ErrnoError(60);
          try {
            for (var T = 0; T < p; T++) i.tty.ops.put_char(i.tty, l[d + T]);
          } catch {
            throw new y.ErrnoError(29);
          }
          return p && (i.node.mtime = i.node.ctime = Date.now()), T;
        }
      },
      default_tty_ops: {
        get_char(i) {
          return tr();
        },
        put_char(i, l) {
          l === null || l === 10 ? (E(Be(i.output)), i.output = []) : l != 0 && i.output.push(l);
        },
        fsync(i) {
          var _a3;
          ((_a3 = i.output) == null ? void 0 : _a3.length) > 0 && (E(Be(i.output)), i.output = []);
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
          l === null || l === 10 ? (L(Be(i.output)), i.output = []) : l != 0 && i.output.push(l);
        },
        fsync(i) {
          var _a3;
          ((_a3 = i.output) == null ? void 0 : _a3.length) > 0 && (L(Be(i.output)), i.output = []);
        }
      }
    }, ot = (i) => {
      be("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ne = {
      ops_table: null,
      mount(i) {
        return Ne.createNode(null, "/", 16895, 0);
      },
      createNode(i, l, d, p) {
        if (y.isBlkdev(d) || y.isFIFO(d)) throw new y.ErrnoError(63);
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
            stream: y.chrdev_stream_ops
          }
        });
        var w = y.createNode(i, l, d, p);
        return y.isDir(w.mode) ? (w.node_ops = Ne.ops_table.dir.node, w.stream_ops = Ne.ops_table.dir.stream, w.contents = {}) : y.isFile(w.mode) ? (w.node_ops = Ne.ops_table.file.node, w.stream_ops = Ne.ops_table.file.stream, w.usedBytes = 0, w.contents = Ne.emptyFileContents ?? (Ne.emptyFileContents = new Uint8Array(0))) : y.isLink(w.mode) ? (w.node_ops = Ne.ops_table.link.node, w.stream_ops = Ne.ops_table.link.stream) : y.isChrdev(w.mode) && (w.node_ops = Ne.ops_table.chrdev.node, w.stream_ops = Ne.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), i && (i.contents[l] = w, i.atime = i.mtime = i.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(i) {
        return M(y.isFile(i.mode), "getFileDataAsTypedArray called on non-file"), i.contents.subarray(0, i.usedBytes);
      },
      expandFileStorage(i, l) {
        var d = i.contents.length;
        if (!(d >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, d * (d < p ? 2 : 1.125) >>> 0), d && (l = Math.max(l, 256));
          var w = Ne.getFileDataAsTypedArray(i);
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
          return l.dev = y.isChrdev(i.mode) ? i.id : 1, l.ino = i.id, l.mode = i.mode, l.nlink = 1, l.uid = 0, l.gid = 0, l.rdev = i.rdev, y.isDir(i.mode) ? l.size = 4096 : y.isFile(i.mode) ? l.size = i.usedBytes : y.isLink(i.mode) ? l.size = i.link.length : l.size = 0, l.atime = new Date(i.atime), l.mtime = new Date(i.mtime), l.ctime = new Date(i.ctime), l.blksize = 4096, l.blocks = Math.ceil(l.size / l.blksize), l;
        },
        setattr(i, l) {
          for (const d of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) l[d] != null && (i[d] = l[d]);
          l.size !== void 0 && Ne.resizeFileStorage(i, l.size);
        },
        lookup(i, l) {
          throw new y.ErrnoError(44);
        },
        mknod(i, l, d, p) {
          return Ne.createNode(i, l, d, p);
        },
        rename(i, l, d) {
          var p;
          try {
            p = y.lookupNode(l, d);
          } catch {
          }
          if (p) {
            if (y.isDir(i.mode)) for (var w in p.contents) throw new y.ErrnoError(55);
            y.hashRemoveNode(p);
          }
          delete i.parent.contents[i.name], l.contents[d] = i, i.name = d, l.ctime = l.mtime = i.parent.ctime = i.parent.mtime = Date.now();
        },
        unlink(i, l) {
          delete i.contents[l], i.ctime = i.mtime = Date.now();
        },
        rmdir(i, l) {
          var d = y.lookupNode(i, l);
          for (var p in d.contents) throw new y.ErrnoError(55);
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
          var p = Ne.createNode(i, l, 41471, 0);
          return p.link = d, p;
        },
        readlink(i) {
          if (!y.isLink(i.mode)) throw new y.ErrnoError(28);
          return i.link;
        }
      },
      stream_ops: {
        read(i, l, d, p, w) {
          var T = i.node.contents;
          if (w >= i.node.usedBytes) return 0;
          var R = Math.min(i.node.usedBytes - w, p);
          return M(R >= 0), l.set(T.subarray(w, w + R), d), R;
        },
        write(i, l, d, p, w, T) {
          if (M(l.subarray, "FS.write expects a TypedArray"), l.buffer === Re.buffer && (T = false), !p) return 0;
          var R = i.node;
          return R.mtime = R.ctime = Date.now(), T ? (M(w === 0, "canOwn must imply no weird position inside the file"), R.contents = l.subarray(d, d + p), R.usedBytes = p) : R.usedBytes === 0 && w === 0 ? (R.contents = l.slice(d, d + p), R.usedBytes = p) : (Ne.expandFileStorage(R, w + p), R.contents.set(l.subarray(d, d + p), w), R.usedBytes = Math.max(R.usedBytes, w + p)), p;
        },
        llseek(i, l, d) {
          var p = l;
          if (d === 1 ? p += i.position : d === 2 && y.isFile(i.node.mode) && (p += i.node.usedBytes), p < 0) throw new y.ErrnoError(28);
          return p;
        },
        mmap(i, l, d, p, w) {
          if (!y.isFile(i.node.mode)) throw new y.ErrnoError(43);
          var T, R, O = i.node.contents;
          if (!(w & 2) && O.buffer === Re.buffer) R = false, T = O.byteOffset;
          else {
            if (R = true, T = ot(), !T) throw new y.ErrnoError(48);
            O && ((d > 0 || d + l < O.length) && (O.subarray ? O = O.subarray(d, d + l) : O = Array.prototype.slice.call(O, d, d + l)), Re.set(O, T));
          }
          return {
            ptr: T,
            allocated: R
          };
        },
        msync(i, l, d, p, w) {
          return Ne.stream_ops.write(i, l, 0, p, d, false), 0;
        }
      }
    }, Xt = (i) => {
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
    }, gn = (i) => (typeof i == "string" && (i = pn(i)), i.subarray || (i = new Uint8Array(i)), i), vn = (i, l) => {
      var d = 0;
      return i && (d |= 365), l && (d |= 146), d;
    }, cs = (i) => mt(jc(i)), us = {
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
    }, qr = (...i) => y.createDataFile(...i), W = (i) => {
      for (var l = i; ; ) {
        if (!Ze[i]) return i;
        i = l + Math.random();
      }
    }, se = 0, Fe = null, Ze = {}, at = null, Je = (i) => {
      var _a3;
      if (se--, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, se), M(i, "removeRunDependency requires an ID"), M(Ze[i]), delete Ze[i], se == 0 && (at !== null && (clearInterval(at), at = null), Fe)) {
        var l = Fe;
        Fe = null, l();
      }
    }, bt = (i) => {
      var _a3, _b3;
      se++, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, se), M(i, "addRunDependency requires an ID"), M(!Ze[i]), Ze[i] = 1, at === null && globalThis.setInterval && (at = setInterval(() => {
        if (F) {
          clearInterval(at), at = null;
          return;
        }
        var l = false;
        for (var d in Ze) l || (l = true, L("still waiting on run dependencies:")), L(`dependency: ${d}`);
        l && L("(end of list)");
      }, 1e4), (_b3 = at.unref) == null ? void 0 : _b3.call(at));
    }, _t2 = [], en = async (i, l) => {
      typeof Browser < "u" && Browser.init();
      for (var d of _t2) if (d.canHandle(l)) return M(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(i, l);
      return i;
    }, At = async (i, l, d, p, w, T, R, O) => {
      var B = l ? an.resolve(tt.join2(i, l)) : i, ge = W(`cp ${B}`);
      bt(ge);
      try {
        var Te = d;
        typeof d == "string" && (Te = await ds(d)), Te = await en(Te, B), O == null ? void 0 : O(), T || qr(i, l, Te, p, w, R);
      } finally {
        Je(ge);
      }
    }, Sn = (i, l, d, p, w, T, R, O, B, ge) => {
      At(i, l, d, p, w, O, B, ge).then(T).catch(R);
    }, y = {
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
          super(we ? cs(i) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = i;
          for (var l in us) if (us[l] === i) {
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
          i || (i = this), this.parent = i, this.mount = i.mount, this.id = y.nextInode++, this.name = l, this.mode = d, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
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
          return y.isDir(this.mode);
        }
        get isDevice() {
          return y.isChrdev(this.mode);
        }
      },
      lookupPath(i, l = {}) {
        if (!i) throw new y.ErrnoError(44);
        l.follow_mount ?? (l.follow_mount = true), tt.isAbs(i) || (i = y.cwd() + "/" + i);
        e: for (var d = 0; d < 40; d++) {
          for (var p = i.split("/").filter((ge) => !!ge), w = y.root, T = "/", R = 0; R < p.length; R++) {
            var O = R === p.length - 1;
            if (O && l.parent) break;
            if (p[R] !== ".") {
              if (p[R] === "..") {
                if (T = tt.dirname(T), y.isRoot(w)) {
                  i = T + "/" + p.slice(R + 1).join("/"), d--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              T = tt.join2(T, p[R]);
              try {
                w = y.lookupNode(w, p[R]);
              } catch (ge) {
                if ((ge == null ? void 0 : ge.errno) === 44 && O && l.noent_okay) return {
                  path: T
                };
                throw ge;
              }
              if (y.isMountpoint(w) && (!O || l.follow_mount) && (w = w.mounted.root), y.isLink(w.mode) && (!O || l.follow)) {
                if (!w.node_ops.readlink) throw new y.ErrnoError(52);
                var B = w.node_ops.readlink(w);
                tt.isAbs(B) || (B = tt.dirname(T) + "/" + B), i = B + "/" + p.slice(R + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: T,
            node: w
          };
        }
        throw new y.ErrnoError(32);
      },
      getPath(i) {
        for (var l; ; ) {
          if (y.isRoot(i)) {
            var d = i.mount.mountpoint;
            return l ? d[d.length - 1] !== "/" ? `${d}/${l}` : d + l : d;
          }
          l = l ? `${i.name}/${l}` : i.name, i = i.parent;
        }
      },
      hashName(i, l) {
        for (var d = 0, p = 0; p < l.length; p++) d = (d << 5) - d + l.charCodeAt(p) | 0;
        return (i + d >>> 0) % y.nameTable.length;
      },
      hashAddNode(i) {
        var l = y.hashName(i.parent.id, i.name);
        i.name_next = y.nameTable[l], y.nameTable[l] = i;
      },
      hashRemoveNode(i) {
        var l = y.hashName(i.parent.id, i.name);
        if (y.nameTable[l] === i) y.nameTable[l] = i.name_next;
        else for (var d = y.nameTable[l]; d; ) {
          if (d.name_next === i) {
            d.name_next = i.name_next;
            break;
          }
          d = d.name_next;
        }
      },
      lookupNode(i, l) {
        var d = y.mayLookup(i);
        if (d) throw new y.ErrnoError(d);
        for (var p = y.hashName(i.id, l), w = y.nameTable[p]; w; w = w.name_next) {
          var T = w.name;
          if (w.parent.id === i.id && T === l) return w;
        }
        return y.lookup(i, l);
      },
      createNode(i, l, d, p) {
        M(typeof i == "object");
        var w = new y.FSNode(i, l, d, p);
        return y.hashAddNode(w), w;
      },
      destroyNode(i) {
        y.hashRemoveNode(i);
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
        return y.ignorePermissions ? 0 : l.includes("r") && !(i.mode & 292) || l.includes("w") && !(i.mode & 146) || l.includes("x") && !(i.mode & 73) ? 2 : 0;
      },
      mayLookup(i) {
        if (!y.isDir(i.mode)) return 54;
        var l = y.nodePermissions(i, "x");
        return l || (i.node_ops.lookup ? 0 : 2);
      },
      mayCreate(i, l) {
        if (!y.isDir(i.mode)) return 54;
        try {
          var d = y.lookupNode(i, l);
          return 20;
        } catch {
        }
        return y.nodePermissions(i, "wx");
      },
      mayDelete(i, l, d) {
        var p;
        try {
          p = y.lookupNode(i, l);
        } catch (T) {
          return T.errno;
        }
        var w = y.nodePermissions(i, "wx");
        if (w) return w;
        if (d) {
          if (!y.isDir(p.mode)) return 54;
          if (y.isRoot(p) || y.getPath(p) === y.cwd()) return 10;
        } else if (y.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(i, l) {
        if (!i) return 44;
        if (y.isLink(i.mode)) return 32;
        var d = y.flagsToPermissionString(l);
        return y.isDir(i.mode) && (d !== "r" || l & 576) ? 31 : y.nodePermissions(i, d);
      },
      checkOpExists(i, l) {
        if (!i) throw new y.ErrnoError(l);
        return i;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var i = 0; i <= y.MAX_OPEN_FDS; i++) if (!y.streams[i]) return i;
        throw new y.ErrnoError(33);
      },
      getStreamChecked(i) {
        var l = y.getStream(i);
        if (!l) throw new y.ErrnoError(8);
        return l;
      },
      getStream: (i) => y.streams[i],
      createStream(i, l = -1) {
        return M(l >= -1), i = Object.assign(new y.FSStream(), i), l == -1 && (l = y.nextfd()), i.fd = l, y.streams[l] = i, i;
      },
      closeStream(i) {
        y.streams[i] = null;
      },
      dupStream(i, l = -1) {
        var _a3, _b3;
        var d = y.createStream(i, l);
        return (_b3 = (_a3 = d.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, d), d;
      },
      doSetAttr(i, l, d) {
        var p = i == null ? void 0 : i.stream_ops.setattr, w = p ? i : l;
        p ?? (p = l.node_ops.setattr), y.checkOpExists(p, 63), p(w, d);
      },
      chrdev_stream_ops: {
        open(i) {
          var _a3, _b3;
          var l = y.getDevice(i.node.rdev);
          i.stream_ops = l.stream_ops, (_b3 = (_a3 = i.stream_ops).open) == null ? void 0 : _b3.call(_a3, i);
        },
        llseek() {
          throw new y.ErrnoError(70);
        }
      },
      major: (i) => i >> 8,
      minor: (i) => i & 255,
      makedev: (i, l) => i << 8 | l,
      registerDevice(i, l) {
        y.devices[i] = {
          stream_ops: l
        };
      },
      getDevice: (i) => y.devices[i],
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
        typeof i == "function" && (l = i, i = false), y.syncFSRequests++, y.syncFSRequests > 1 && L(`warning: ${y.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var d = y.getMounts(y.root.mount), p = 0;
        function w(O) {
          return M(y.syncFSRequests > 0), y.syncFSRequests--, l(O);
        }
        function T(O) {
          if (O) return T.errored ? void 0 : (T.errored = true, w(O));
          ++p >= d.length && w(null);
        }
        for (var R of d) R.type.syncfs ? R.type.syncfs(R, i, T) : T(null);
      },
      mount(i, l, d) {
        if (typeof i == "string") throw i;
        var p = d === "/", w = !d, T;
        if (p && y.root) throw new y.ErrnoError(10);
        if (!p && !w) {
          var R = y.lookupPath(d, {
            follow_mount: false
          });
          if (d = R.path, T = R.node, y.isMountpoint(T)) throw new y.ErrnoError(10);
          if (!y.isDir(T.mode)) throw new y.ErrnoError(54);
        }
        var O = {
          type: i,
          opts: l,
          mountpoint: d,
          mounts: []
        }, B = i.mount(O);
        return B.mount = O, O.root = B, p ? y.root = B : T && (T.mounted = O, T.mount && T.mount.mounts.push(O)), B;
      },
      unmount(i) {
        var l = y.lookupPath(i, {
          follow_mount: false
        });
        if (!y.isMountpoint(l.node)) throw new y.ErrnoError(28);
        var d = l.node, p = d.mounted, w = y.getMounts(p);
        for (var [T, R] of Object.entries(y.nameTable)) for (; R; ) {
          var O = R.name_next;
          w.includes(R.mount) && y.destroyNode(R), R = O;
        }
        d.mounted = null;
        var B = d.mount.mounts.indexOf(p);
        M(B !== -1), d.mount.mounts.splice(B, 1);
      },
      lookup(i, l) {
        return i.node_ops.lookup(i, l);
      },
      mknod(i, l, d) {
        var p = y.lookupPath(i, {
          parent: true
        }), w = p.node, T = tt.basename(i);
        if (!T) throw new y.ErrnoError(28);
        if (T === "." || T === "..") throw new y.ErrnoError(20);
        var R = y.mayCreate(w, T);
        if (R) throw new y.ErrnoError(R);
        if (!w.node_ops.mknod) throw new y.ErrnoError(63);
        return w.node_ops.mknod(w, T, l, d);
      },
      statfs(i) {
        return y.statfsNode(y.lookupPath(i, {
          follow: true
        }).node);
      },
      statfsStream(i) {
        return y.statfsNode(i.node);
      },
      statfsNode(i) {
        var l = {
          bsize: 4096,
          frsize: 4096,
          blocks: 1e6,
          bfree: 5e5,
          bavail: 5e5,
          files: y.nextInode,
          ffree: y.nextInode - 1,
          fsid: 42,
          flags: 2,
          namelen: 255
        };
        return i.node_ops.statfs && Object.assign(l, i.node_ops.statfs(i.mount.opts.root)), l;
      },
      create(i, l = 438) {
        return l &= 4095, l |= 32768, y.mknod(i, l, 0);
      },
      mkdir(i, l = 511) {
        return l &= 1023, l |= 16384, y.mknod(i, l, 0);
      },
      mkdirTree(i, l) {
        var d = i.split("/"), p = "";
        for (var w of d) if (w) {
          (p || tt.isAbs(i)) && (p += "/"), p += w;
          try {
            y.mkdir(p, l);
          } catch (T) {
            if (T.errno != 20) throw T;
          }
        }
      },
      mkdev(i, l, d) {
        return typeof d > "u" && (d = l, l = 438), l |= 8192, y.mknod(i, l, d);
      },
      symlink(i, l) {
        if (!an.resolve(i)) throw new y.ErrnoError(44);
        var d = y.lookupPath(l, {
          parent: true
        }), p = d.node;
        if (!p) throw new y.ErrnoError(44);
        var w = tt.basename(l), T = y.mayCreate(p, w);
        if (T) throw new y.ErrnoError(T);
        if (!p.node_ops.symlink) throw new y.ErrnoError(63);
        return p.node_ops.symlink(p, w, i);
      },
      rename(i, l) {
        var d = tt.dirname(i), p = tt.dirname(l), w = tt.basename(i), T = tt.basename(l), R, O, B;
        if (R = y.lookupPath(i, {
          parent: true
        }), O = R.node, R = y.lookupPath(l, {
          parent: true
        }), B = R.node, !O || !B) throw new y.ErrnoError(44);
        if (O.mount !== B.mount) throw new y.ErrnoError(75);
        var ge = y.lookupNode(O, w), Te = an.relative(i, p);
        if (Te.charAt(0) !== ".") throw new y.ErrnoError(28);
        if (Te = an.relative(l, d), Te.charAt(0) !== ".") throw new y.ErrnoError(55);
        var We;
        try {
          We = y.lookupNode(B, T);
        } catch {
        }
        if (ge !== We) {
          var De = y.isDir(ge.mode), Ae = y.mayDelete(O, w, De);
          if (Ae) throw new y.ErrnoError(Ae);
          if (Ae = We ? y.mayDelete(B, T, De) : y.mayCreate(B, T), Ae) throw new y.ErrnoError(Ae);
          if (!O.node_ops.rename) throw new y.ErrnoError(63);
          if (y.isMountpoint(ge) || We && y.isMountpoint(We)) throw new y.ErrnoError(10);
          if (B !== O && (Ae = y.nodePermissions(O, "w"), Ae)) throw new y.ErrnoError(Ae);
          y.hashRemoveNode(ge);
          try {
            O.node_ops.rename(ge, B, T), ge.parent = B;
          } catch (Ke) {
            throw Ke;
          } finally {
            y.hashAddNode(ge);
          }
        }
      },
      rmdir(i) {
        var l = y.lookupPath(i, {
          parent: true
        }), d = l.node, p = tt.basename(i), w = y.lookupNode(d, p), T = y.mayDelete(d, p, true);
        if (T) throw new y.ErrnoError(T);
        if (!d.node_ops.rmdir) throw new y.ErrnoError(63);
        if (y.isMountpoint(w)) throw new y.ErrnoError(10);
        d.node_ops.rmdir(d, p), y.destroyNode(w);
      },
      readdir(i) {
        var l = y.lookupPath(i, {
          follow: true
        }), d = l.node, p = y.checkOpExists(d.node_ops.readdir, 54);
        return p(d);
      },
      unlink(i) {
        var l = y.lookupPath(i, {
          parent: true
        }), d = l.node;
        if (!d) throw new y.ErrnoError(44);
        var p = tt.basename(i), w = y.lookupNode(d, p), T = y.mayDelete(d, p, false);
        if (T) throw new y.ErrnoError(T);
        if (!d.node_ops.unlink) throw new y.ErrnoError(63);
        if (y.isMountpoint(w)) throw new y.ErrnoError(10);
        d.node_ops.unlink(d, p), y.destroyNode(w);
      },
      readlink(i) {
        var l = y.lookupPath(i), d = l.node;
        if (!d) throw new y.ErrnoError(44);
        if (!d.node_ops.readlink) throw new y.ErrnoError(28);
        return d.node_ops.readlink(d);
      },
      stat(i, l) {
        var d = y.lookupPath(i, {
          follow: !l
        }), p = d.node, w = y.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(i) {
        var l = y.getStreamChecked(i), d = l.node, p = l.stream_ops.getattr, w = p ? l : d;
        return p ?? (p = d.node_ops.getattr), y.checkOpExists(p, 63), p(w);
      },
      lstat(i) {
        return y.stat(i, true);
      },
      doChmod(i, l, d, p) {
        y.doSetAttr(i, l, {
          mode: d & 4095 | l.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(i, l, d) {
        var p;
        if (typeof i == "string") {
          var w = y.lookupPath(i, {
            follow: !d
          });
          p = w.node;
        } else p = i;
        y.doChmod(null, p, l, d);
      },
      lchmod(i, l) {
        y.chmod(i, l, true);
      },
      fchmod(i, l) {
        var d = y.getStreamChecked(i);
        y.doChmod(d, d.node, l, false);
      },
      doChown(i, l, d) {
        y.doSetAttr(i, l, {
          timestamp: Date.now(),
          dontFollow: d
        });
      },
      chown(i, l, d, p) {
        var w;
        if (typeof i == "string") {
          var T = y.lookupPath(i, {
            follow: !p
          });
          w = T.node;
        } else w = i;
        y.doChown(null, w, p);
      },
      lchown(i, l, d) {
        y.chown(i, l, d, true);
      },
      fchown(i, l, d) {
        var p = y.getStreamChecked(i);
        y.doChown(p, p.node, false);
      },
      doTruncate(i, l, d) {
        if (y.isDir(l.mode)) throw new y.ErrnoError(31);
        if (!y.isFile(l.mode)) throw new y.ErrnoError(28);
        var p = y.nodePermissions(l, "w");
        if (p) throw new y.ErrnoError(p);
        y.doSetAttr(i, l, {
          size: d,
          timestamp: Date.now()
        });
      },
      truncate(i, l) {
        if (l < 0) throw new y.ErrnoError(28);
        var d;
        if (typeof i == "string") {
          var p = y.lookupPath(i, {
            follow: true
          });
          d = p.node;
        } else d = i;
        y.doTruncate(null, d, l);
      },
      ftruncate(i, l) {
        var d = y.getStreamChecked(i);
        if (l < 0 || !(d.flags & 2097155)) throw new y.ErrnoError(28);
        y.doTruncate(d, d.node, l);
      },
      utime(i, l, d) {
        var p = y.lookupPath(i, {
          follow: true
        }), w = p.node, T = y.checkOpExists(w.node_ops.setattr, 63);
        T(w, {
          atime: l,
          mtime: d
        });
      },
      open(i, l, d = 438) {
        if (i === "") throw new y.ErrnoError(44);
        l = Xt(l), l & 64 ? d = d & 4095 | 32768 : d = 0;
        var p, w;
        if (typeof i == "object") p = i;
        else {
          w = i.endsWith("/");
          var T = y.lookupPath(i, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = T.node, i = T.path;
        }
        var R = false;
        if (l & 64) if (p) {
          if (l & 128) throw new y.ErrnoError(20);
        } else {
          if (w) throw new y.ErrnoError(31);
          p = y.mknod(i, d | 511, 0), R = true;
        }
        if (!p) throw new y.ErrnoError(44);
        if (y.isChrdev(p.mode) && (l &= -513), l & 65536 && !y.isDir(p.mode)) throw new y.ErrnoError(54);
        if (!R) {
          var O = y.mayOpen(p, l);
          if (O) throw new y.ErrnoError(O);
        }
        l & 512 && !R && y.truncate(p, 0), l &= -131713;
        var B = y.createStream({
          node: p,
          path: y.getPath(p),
          flags: l,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return B.stream_ops.open && B.stream_ops.open(B), R && y.chmod(p, d & 511), B;
      },
      close(i) {
        if (y.isClosed(i)) throw new y.ErrnoError(8);
        i.getdents && (i.getdents = null);
        try {
          i.stream_ops.close && i.stream_ops.close(i);
        } catch (l) {
          throw l;
        } finally {
          y.closeStream(i.fd);
        }
        i.fd = null;
      },
      isClosed(i) {
        return i.fd === null;
      },
      llseek(i, l, d) {
        if (y.isClosed(i)) throw new y.ErrnoError(8);
        if (!i.seekable || !i.stream_ops.llseek) throw new y.ErrnoError(70);
        if (d != 0 && d != 1 && d != 2) throw new y.ErrnoError(28);
        return i.position = i.stream_ops.llseek(i, l, d), i.ungotten = [], i.position;
      },
      read(i, l, d, p, w) {
        if (M(d >= 0), p < 0 || w < 0) throw new y.ErrnoError(28);
        if (y.isClosed(i)) throw new y.ErrnoError(8);
        if ((i.flags & 2097155) === 1) throw new y.ErrnoError(8);
        if (y.isDir(i.node.mode)) throw new y.ErrnoError(31);
        if (!i.stream_ops.read) throw new y.ErrnoError(28);
        var T = typeof w < "u";
        if (!T) w = i.position;
        else if (!i.seekable) throw new y.ErrnoError(70);
        var R = i.stream_ops.read(i, l, d, p, w);
        return T || (i.position += R), R;
      },
      write(i, l, d, p, w, T) {
        if (M(d >= 0), M(l.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new y.ErrnoError(28);
        if (y.isClosed(i)) throw new y.ErrnoError(8);
        if (!(i.flags & 2097155)) throw new y.ErrnoError(8);
        if (y.isDir(i.node.mode)) throw new y.ErrnoError(31);
        if (!i.stream_ops.write) throw new y.ErrnoError(28);
        i.seekable && i.flags & 1024 && y.llseek(i, 0, 2);
        var R = typeof w < "u";
        if (!R) w = i.position;
        else if (!i.seekable) throw new y.ErrnoError(70);
        var O = i.stream_ops.write(i, l, d, p, w, T);
        return R || (i.position += O), O;
      },
      mmap(i, l, d, p, w) {
        if (p & 2 && !(w & 2) && (i.flags & 2097155) !== 2) throw new y.ErrnoError(2);
        if ((i.flags & 2097155) === 1) throw new y.ErrnoError(2);
        if (!i.stream_ops.mmap) throw new y.ErrnoError(43);
        if (!l) throw new y.ErrnoError(28);
        return i.stream_ops.mmap(i, l, d, p, w);
      },
      msync(i, l, d, p, w) {
        return M(d >= 0), i.stream_ops.msync ? i.stream_ops.msync(i, l, d, p, w) : 0;
      },
      ioctl(i, l, d) {
        if (!i.stream_ops.ioctl) throw new y.ErrnoError(59);
        return i.stream_ops.ioctl(i, l, d);
      },
      readFile(i, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && be(`Invalid encoding type "${l.encoding}"`);
        var d = y.open(i, l.flags), p = y.stat(i), w = p.size, T = new Uint8Array(w);
        return y.read(d, T, 0, w, 0), l.encoding === "utf8" && (T = Be(T)), y.close(d), T;
      },
      writeFile(i, l, d = {}) {
        d.flags = d.flags || 577;
        var p = y.open(i, d.flags, d.mode);
        l = gn(l), y.write(p, l, 0, l.byteLength, void 0, d.canOwn), y.close(p);
      },
      cwd: () => y.currentPath,
      chdir(i) {
        var l = y.lookupPath(i, {
          follow: true
        });
        if (l.node === null) throw new y.ErrnoError(44);
        if (!y.isDir(l.node.mode)) throw new y.ErrnoError(54);
        var d = y.nodePermissions(l.node, "x");
        if (d) throw new y.ErrnoError(d);
        y.currentPath = l.path;
      },
      createDefaultDirectories() {
        y.mkdir("/tmp"), y.mkdir("/home"), y.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        y.mkdir("/dev"), y.registerDevice(y.makedev(1, 3), {
          read: () => 0,
          write: (p, w, T, R, O) => R,
          llseek: () => 0
        }), y.mkdev("/dev/null", y.makedev(1, 3)), mn.register(y.makedev(5, 0), mn.default_tty_ops), mn.register(y.makedev(6, 0), mn.default_tty1_ops), y.mkdev("/dev/tty", y.makedev(5, 0)), y.mkdev("/dev/tty1", y.makedev(6, 0));
        var i = new Uint8Array(1024), l = 0, d = () => (l === 0 && (bn(i), l = i.byteLength), i[--l]);
        y.createDevice("/dev", "random", d), y.createDevice("/dev", "urandom", d), y.mkdir("/dev/shm"), y.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        y.mkdir("/proc");
        var i = y.mkdir("/proc/self");
        y.mkdir("/proc/self/fd"), y.mount({
          mount() {
            var l = y.createNode(i, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Ne.stream_ops.llseek
            }, l.node_ops = {
              lookup(d, p) {
                var w = +p, T = y.getStreamChecked(w), R = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => T.path
                  },
                  id: w + 1
                };
                return R.parent = R, R;
              },
              readdir() {
                return Array.from(y.streams.entries()).filter(([d, p]) => p).map(([d, p]) => d.toString());
              }
            }, l;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(i, l, d) {
        i ? y.createDevice("/dev", "stdin", i) : y.symlink("/dev/tty", "/dev/stdin"), l ? y.createDevice("/dev", "stdout", null, l) : y.symlink("/dev/tty", "/dev/stdout"), d ? y.createDevice("/dev", "stderr", null, d) : y.symlink("/dev/tty1", "/dev/stderr");
        var p = y.open("/dev/stdin", 0), w = y.open("/dev/stdout", 1), T = y.open("/dev/stderr", 1);
        M(p.fd === 0, `invalid handle for stdin (${p.fd})`), M(w.fd === 1, `invalid handle for stdout (${w.fd})`), M(T.fd === 2, `invalid handle for stderr (${T.fd})`);
      },
      staticInit() {
        y.nameTable = new Array(4096), y.mount(Ne, {}, "/"), y.createDefaultDirectories(), y.createDefaultDevices(), y.createSpecialDirectories(), y.filesystems = {
          MEMFS: Ne
        };
      },
      init(i, l, d) {
        M(!y.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), y.initialized = true, i ?? (i = n.stdin), l ?? (l = n.stdout), d ?? (d = n.stderr), y.createStandardStreams(i, l, d);
      },
      quit() {
        y.initialized = false, fa(0);
        for (var i of y.streams) i && y.close(i);
      },
      findObject(i, l) {
        var d = y.analyzePath(i, l);
        return d.exists ? d.object : null;
      },
      analyzePath(i, l) {
        try {
          var d = y.lookupPath(i, {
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
          var d = y.lookupPath(i, {
            parent: true
          });
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = tt.basename(i), d = y.lookupPath(i, {
            follow: !l
          }), p.exists = true, p.path = d.path, p.object = d.node, p.name = d.node.name, p.isRoot = d.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(i, l, d, p) {
        i = typeof i == "string" ? i : y.getPath(i);
        for (var w = l.split("/").reverse(); w.length; ) {
          var T = w.pop();
          if (T) {
            var R = tt.join2(i, T);
            try {
              y.mkdir(R);
            } catch (O) {
              if (O.errno != 20) throw O;
            }
            i = R;
          }
        }
        return R;
      },
      createFile(i, l, d, p, w) {
        var T = tt.join2(typeof i == "string" ? i : y.getPath(i), l), R = vn(p, w);
        return y.create(T, R);
      },
      createDataFile(i, l, d, p, w, T) {
        var R = l;
        i && (i = typeof i == "string" ? i : y.getPath(i), R = l ? tt.join2(i, l) : i);
        var O = vn(p, w), B = y.create(R, O);
        if (d) {
          d = gn(d), y.chmod(B, O | 146);
          var ge = y.open(B, 577);
          y.write(ge, d, 0, d.length, 0, T), y.close(ge), y.chmod(B, O);
        }
      },
      createDevice(i, l, d, p) {
        var _a3;
        var w = tt.join2(typeof i == "string" ? i : y.getPath(i), l), T = vn(!!d, !!p);
        (_a3 = y.createDevice).major ?? (_a3.major = 64);
        var R = y.makedev(y.createDevice.major++, 0);
        return y.registerDevice(R, {
          open(O) {
            O.seekable = false;
          },
          close(O) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(O, B, ge, Te, We) {
            for (var De = 0, Ae = 0; Ae < Te; Ae++) {
              var Ke;
              try {
                Ke = d();
              } catch {
                throw new y.ErrnoError(29);
              }
              if (Ke === void 0 && De === 0) throw new y.ErrnoError(6);
              if (Ke == null) break;
              De++, B[ge + Ae] = Ke;
            }
            return De && (O.node.atime = Date.now()), De;
          },
          write(O, B, ge, Te, We) {
            for (var De = 0; De < Te; De++) try {
              p(B[ge + De]);
            } catch {
              throw new y.ErrnoError(29);
            }
            return Te && (O.node.mtime = O.node.ctime = Date.now()), De;
          }
        }), y.mkdev(w, T, R);
      },
      forceLoadFile(i) {
        if (i.isDevice || i.isFolder || i.link || i.contents) return true;
        if (globalThis.XMLHttpRequest) be("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          i.contents = x(i.url);
        } catch {
          throw new y.ErrnoError(29);
        }
      },
      createLazyFile(i, l, d, p, w) {
        class T {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(De) {
            if (!(De > this.length - 1 || De < 0)) {
              var Ae = De % this.chunkSize, Ke = De / this.chunkSize | 0;
              return this.getter(Ke)[Ae];
            }
          }
          setDataGetter(De) {
            this.getter = De;
          }
          cacheLength() {
            var De = new XMLHttpRequest();
            De.open("HEAD", d, false), De.send(null), De.status >= 200 && De.status < 300 || De.status === 304 || be("Couldn't load " + d + ". Status: " + De.status);
            var Ae = Number(De.getResponseHeader("Content-length")), Ke, pt = (Ke = De.getResponseHeader("Accept-Ranges")) && Ke === "bytes", Rt = (Ke = De.getResponseHeader("Content-Encoding")) && Ke === "gzip", Et = 1024 * 1024;
            pt || (Et = Ae);
            var Nt = (kn, Fn) => {
              kn > Fn && be("invalid range (" + kn + ", " + Fn + ") or no bytes requested!"), Fn > Ae - 1 && be("only " + Ae + " bytes available! programmer error!");
              var Zt = new XMLHttpRequest();
              return Zt.open("GET", d, false), Ae !== Et && Zt.setRequestHeader("Range", "bytes=" + kn + "-" + Fn), Zt.responseType = "arraybuffer", Zt.overrideMimeType && Zt.overrideMimeType("text/plain; charset=x-user-defined"), Zt.send(null), Zt.status >= 200 && Zt.status < 300 || Zt.status === 304 || be("Couldn't load " + d + ". Status: " + Zt.status), Zt.response !== void 0 ? new Uint8Array(Zt.response || []) : pn(Zt.responseText || "");
            }, Kt = this;
            Kt.setDataGetter((kn) => {
              var Fn = kn * Et, Zt = (kn + 1) * Et - 1;
              return Zt = Math.min(Zt, Ae - 1), typeof Kt.chunks[kn] > "u" && (Kt.chunks[kn] = Nt(Fn, Zt)), typeof Kt.chunks[kn] > "u" && be("doXHR failed!"), Kt.chunks[kn];
            }), (Rt || !Ae) && (Et = Ae = 1, Ae = this.getter(0).length, Et = Ae, E("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Ae, this._chunkSize = Et, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          s || be("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var R = new T(), O = {
            isDevice: false,
            contents: R
          };
        } else var O = {
          isDevice: false,
          url: d
        };
        var B = y.createFile(i, l, O, p, w);
        O.contents ? B.contents = O.contents : O.url && (B.contents = null, B.url = O.url), Object.defineProperties(B, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ge = {};
        for (const [We, De] of Object.entries(B.stream_ops)) ge[We] = (...Ae) => (y.forceLoadFile(B), De(...Ae));
        function Te(We, De, Ae, Ke, pt) {
          var Rt = We.node.contents;
          if (pt >= Rt.length) return 0;
          var Et = Math.min(Rt.length - pt, Ke);
          if (M(Et >= 0), Rt.slice) for (var Nt = 0; Nt < Et; Nt++) De[Ae + Nt] = Rt[pt + Nt];
          else for (var Nt = 0; Nt < Et; Nt++) De[Ae + Nt] = Rt.get(pt + Nt);
          return Et;
        }
        return ge.read = (We, De, Ae, Ke, pt) => (y.forceLoadFile(B), Te(We, De, Ae, Ke, pt)), ge.mmap = (We, De, Ae, Ke, pt) => {
          y.forceLoadFile(B);
          var Rt = ot();
          if (!Rt) throw new y.ErrnoError(48);
          return Te(We, Re, Rt, De, Ae), {
            ptr: Rt,
            allocated: true
          };
        }, B.stream_ops = ge, B;
      }
    }, wt = {
      calculateAt(i, l, d) {
        if (tt.isAbs(l)) return l;
        var p;
        if (i === -100) p = y.cwd();
        else {
          var w = wt.getStreamFromFD(i);
          p = w.path;
        }
        if (l.length == 0) {
          if (!d) throw new y.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(i, l) {
        j[i >> 2] = l.dev, j[i + 4 >> 2] = l.mode, j[i + 8 >> 2] = l.nlink, j[i + 12 >> 2] = l.uid, j[i + 16 >> 2] = l.gid, j[i + 20 >> 2] = l.rdev, Oe[i + 24 >> 3] = BigInt(l.size), ce[i + 32 >> 2] = 4096, ce[i + 36 >> 2] = l.blocks;
        var d = l.atime.getTime(), p = l.mtime.getTime(), w = l.ctime.getTime();
        return Oe[i + 40 >> 3] = BigInt(Math.floor(d / 1e3)), j[i + 48 >> 2] = d % 1e3 * 1e3 * 1e3, Oe[i + 56 >> 3] = BigInt(Math.floor(p / 1e3)), j[i + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Oe[i + 72 >> 3] = BigInt(Math.floor(w / 1e3)), j[i + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Oe[i + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(i, l) {
        j[i + 4 >> 2] = l.bsize, j[i + 60 >> 2] = l.bsize, Oe[i + 8 >> 3] = BigInt(l.blocks), Oe[i + 16 >> 3] = BigInt(l.bfree), Oe[i + 24 >> 3] = BigInt(l.bavail), Oe[i + 32 >> 3] = BigInt(l.files), Oe[i + 40 >> 3] = BigInt(l.ffree), j[i + 48 >> 2] = l.fsid, j[i + 64 >> 2] = l.flags, j[i + 56 >> 2] = l.namelen;
      },
      doMsync(i, l, d, p, w) {
        if (!y.isFile(l.node.mode)) throw new y.ErrnoError(43);
        if (p & 2) return 0;
        var T = Ue.slice(i, i + d);
        y.msync(l, T, w, d, p);
      },
      getStreamFromFD(i) {
        var l = y.getStreamChecked(i);
        return l;
      },
      varargs: void 0,
      getStr(i) {
        var l = mt(i);
        return l;
      }
    };
    function wn(i, l, d) {
      wt.varargs = d;
      try {
        var p = wt.getStreamFromFD(i);
        switch (l) {
          case 0: {
            var w = Ct();
            if (w < 0) return -28;
            for (; y.streams[w]; ) w++;
            var T;
            return T = y.dupStream(p, w), T.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var w = Ct();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = jt(), R = 0;
            return le[w + R >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (O) {
        if (typeof y > "u" || O.name !== "ErrnoError") throw O;
        return -O.errno;
      }
    }
    function Yn(i, l, d) {
      wt.varargs = d;
      try {
        var p = wt.getStreamFromFD(i);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), T = jt();
              ce[T >> 2] = w.c_iflag || 0, ce[T + 4 >> 2] = w.c_oflag || 0, ce[T + 8 >> 2] = w.c_cflag || 0, ce[T + 12 >> 2] = w.c_lflag || 0;
              for (var R = 0; R < 32; R++) Re[T + R + 17] = w.c_cc[R] || 0;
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
              for (var T = jt(), O = ce[T >> 2], B = ce[T + 4 >> 2], ge = ce[T + 8 >> 2], Te = ce[T + 12 >> 2], We = [], R = 0; R < 32; R++) We.push(Re[T + R + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: O,
                c_oflag: B,
                c_cflag: ge,
                c_lflag: Te,
                c_cc: We
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var T = jt();
            return ce[T >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var T = jt();
            return y.ioctl(p, l, T);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var De = p.tty.ops.ioctl_tiocgwinsz(p.tty), T = jt();
              le[T >> 1] = De[0], le[T + 2 >> 1] = De[1];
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
        if (typeof y > "u" || Ae.name !== "ErrnoError") throw Ae;
        return -Ae.errno;
      }
    }
    function jn(i, l, d, p) {
      wt.varargs = p;
      try {
        l = wt.getStr(l), l = wt.calculateAt(i, l);
        var w = p ? Ct() : 0;
        return y.open(l, d, w).fd;
      } catch (T) {
        if (typeof y > "u" || T.name !== "ErrnoError") throw T;
        return -T.errno;
      }
    }
    var _n = () => be("native code called abort()"), Jt = (i) => {
      for (var l = ""; ; ) {
        var d = Ue[i++];
        if (!d) return l;
        l += String.fromCharCode(d);
      }
    }, nr = {}, zn = {}, yr = {}, fr = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, dt = (i) => {
      throw new fr(i);
    };
    function D(i, l, d = {}) {
      var p = l.name;
      if (i || dt(`type "${p}" must have a positive integer typeid pointer`), zn.hasOwnProperty(i)) {
        if (d.ignoreDuplicateRegistrations) return;
        dt(`Cannot register type '${p}' twice`);
      }
      if (zn[i] = l, delete yr[i], nr.hasOwnProperty(i)) {
        var w = nr[i];
        delete nr[i], w.forEach((T) => T());
      }
    }
    function ne(i, l, d = {}) {
      return D(i, l, d);
    }
    var Ye = (i, l, d) => {
      switch (l) {
        case 1:
          return d ? (p) => Re[p] : (p) => Ue[p];
        case 2:
          return d ? (p) => le[p >> 1] : (p) => pe[p >> 1];
        case 4:
          return d ? (p) => ce[p >> 2] : (p) => j[p >> 2];
        case 8:
          return d ? (p) => Oe[p >> 3] : (p) => He[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${i}`);
      }
    }, Xe = (i) => {
      if (i === null) return "null";
      var l = typeof i;
      return l === "object" || l === "array" || l === "function" ? i.toString() : "" + i;
    }, Ft = (i, l, d, p) => {
      if (l < d || l > p) throw new TypeError(`Passing a number "${Xe(l)}" from JS side to C/C++ side to an argument of type "${i}", which is outside the valid range [${d}, ${p}]!`);
    }, Qt = (i, l, d, p, w) => {
      l = Jt(l);
      const T = p === 0n;
      let R = (O) => O;
      if (T) {
        const O = d * 8;
        R = (B) => BigInt.asUintN(O, B), w = R(w);
      }
      ne(i, {
        name: l,
        fromWireType: R,
        toWireType: (O, B) => {
          if (typeof B == "number") B = BigInt(B);
          else if (typeof B != "bigint") throw new TypeError(`Cannot convert "${Xe(B)}" to ${l}`);
          return Ft(l, B, p, w), B;
        },
        readValueFromPointer: Ye(l, d, !T),
        destructorFunction: null
      });
    }, An = (i, l, d, p) => {
      l = Jt(l), ne(i, {
        name: l,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, T) {
          return T ? d : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(Ue[w]);
        },
        destructorFunction: null
      });
    }, Ht = (i) => ({
      count: i.count,
      deleteScheduled: i.deleteScheduled,
      preservePointerOnDelete: i.preservePointerOnDelete,
      ptr: i.ptr,
      ptrType: i.ptrType,
      smartPtr: i.smartPtr,
      smartPtrType: i.smartPtrType
    }), qe = (i) => {
      function l(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      dt(l(i) + " instance already deleted");
    }, Ce = false, lt = (i) => {
    }, tn = (i) => {
      i.smartPtr ? i.smartPtrType.rawDestructor(i.smartPtr) : i.ptrType.registeredClass.rawDestructor(i.ptr);
    }, cn = (i) => {
      i.count.value -= 1;
      var l = i.count.value === 0;
      l && tn(i);
    }, kt = (i, l, d) => {
      if (l === d) return i;
      if (d.baseClass === void 0) return null;
      var p = kt(i, l, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, qt = {}, xn = {}, js = (i, l) => {
      for (l === void 0 && dt("ptr should not be undefined"); i.baseClass; ) l = i.upcast(l), i = i.baseClass;
      return l;
    }, Mr = (i, l) => (l = js(i, l), xn[l]), Ni = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, Vr = (i) => {
      throw new Ni(i);
    }, fs = (i, l) => {
      (!l.ptrType || !l.ptr) && Vr("makeClassHandle requires ptr and ptrType");
      var d = !!l.smartPtrType, p = !!l.smartPtr;
      return d !== p && Vr("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, rr(Object.create(i, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function Di(i) {
      var l = this.getPointee(i);
      if (!l) return this.destructor(i), null;
      var d = Mr(this.registeredClass, l);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = l, d.$$.smartPtr = i, d.clone();
        var p = d.clone();
        return this.destructor(i), p;
      }
      function w() {
        return this.isSmartPointer ? fs(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: i
        }) : fs(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: i
        });
      }
      var T = this.registeredClass.getActualType(l), R = qt[T];
      if (!R) return w.call(this);
      var O;
      this.isConst ? O = R.constPointerType : O = R.pointerType;
      var B = kt(l, this.registeredClass, O.registeredClass);
      return B === null ? w.call(this) : this.isSmartPointer ? fs(O.registeredClass.instancePrototype, {
        ptrType: O,
        ptr: B,
        smartPtrType: this,
        smartPtr: i
      }) : fs(O.registeredClass.instancePrototype, {
        ptrType: O,
        ptr: B
      });
    }
    var rr = (i) => globalThis.FinalizationRegistry ? (Ce = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), cn(l.$$);
    }), rr = (l) => {
      var d = l.$$, p = !!d.smartPtr;
      if (p) {
        var w = {
          $$: d
        }, T = d.ptrType.registeredClass, R = new Error(`Embind found a leaked C++ instance ${T.name} <${Ge(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(R, Di), w.leakWarning = R.stack.replace(/^Error: /, ""), Ce.register(l, w, l);
      }
      return l;
    }, lt = (l) => Ce.unregister(l), rr(i)) : (rr = (l) => l, i), sa = () => {
      let i = hs.prototype;
      Object.assign(i, {
        isAliasOf(d) {
          if (!(this instanceof hs) || !(d instanceof hs)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          d.$$ = d.$$;
          for (var T = d.$$.ptrType.registeredClass, R = d.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; T.baseClass; ) R = T.upcast(R), T = T.baseClass;
          return p === T && w === R;
        },
        clone() {
          if (this.$$.ptr || qe(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = rr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: Ht(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || qe(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && dt("Object already scheduled for deletion"), lt(this), cn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || qe(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && dt("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (i[l] = i.delete);
    };
    function hs() {
    }
    var Ui = (i, l) => Object.defineProperty(l, "name", {
      value: i
    }), Ic = (i, l, d) => {
      if (i[l].overloadTable === void 0) {
        var p = i[l];
        i[l] = function(...w) {
          return i[l].overloadTable.hasOwnProperty(w.length) || dt(`Function '${d}' called with an invalid number of arguments (${w.length}) - expects one of (${i[l].overloadTable})!`), i[l].overloadTable[w.length].apply(this, w);
        }, i[l].overloadTable = [], i[l].overloadTable[p.argCount] = p;
      }
    }, Gs = (i, l, d) => {
      n.hasOwnProperty(i) ? ((d === void 0 || n[i].overloadTable !== void 0 && n[i].overloadTable[d] !== void 0) && dt(`Cannot register public name '${i}' twice`), Ic(n, i, i), n[i].overloadTable.hasOwnProperty(d) && dt(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), n[i].overloadTable[d] = l) : (n[i] = l, n[i].argCount = d);
    }, kh = 48, Sh = 57, xh = (i) => {
      M(typeof i == "string"), i = i.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = i.charCodeAt(0);
      return l >= kh && l <= Sh ? `_${i}` : i;
    };
    function Th(i, l, d, p, w, T, R, O) {
      this.name = i, this.constructor = l, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = w, this.getActualType = T, this.upcast = R, this.downcast = O, this.pureVirtualFunctions = [];
    }
    var Bi = (i, l, d) => {
      for (; l !== d; ) l.upcast || dt(`Expected null or instance of ${d.name}, got an instance of ${l.name}`), i = l.upcast(i), l = l.baseClass;
      return i;
    };
    function Eh(i, l) {
      if (l === null) return this.isReference && dt(`null is not a valid ${this.name}`), 0;
      l.$$ || dt(`Cannot pass "${Xe(l)}" as a ${this.name}`), l.$$.ptr || dt(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Bi(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Ah(i, l) {
      var d;
      if (l === null) return this.isReference && dt(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), i !== null && i.push(this.rawDestructor, d), d) : 0;
      (!l || !l.$$) && dt(`Cannot pass "${Xe(l)}" as a ${this.name}`), l.$$.ptr || dt(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && dt(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (d = Bi(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && dt("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? d = l.$$.smartPtr : dt(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          d = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) d = l.$$.smartPtr;
          else {
            var w = l.clone();
            d = this.rawShare(d, Gn.toHandle(() => w.delete())), i !== null && i.push(this.rawDestructor, d);
          }
          break;
        default:
          dt("Unsupported sharing policy");
      }
      return d;
    }
    function Ph(i, l) {
      if (l === null) return this.isReference && dt(`null is not a valid ${this.name}`), 0;
      l.$$ || dt(`Cannot pass "${Xe(l)}" as a ${this.name}`), l.$$.ptr || dt(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && dt(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Bi(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function $i(i) {
      return this.fromWireType(j[i >> 2]);
    }
    var Mh = () => {
      Object.assign(Wi.prototype, {
        getPointee(i) {
          return this.rawGetPointee && (i = this.rawGetPointee(i)), i;
        },
        destructor(i) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, i);
        },
        readValueFromPointer: $i,
        fromWireType: Di
      });
    };
    function Wi(i, l, d, p, w, T, R, O, B, ge, Te) {
      this.name = i, this.registeredClass = l, this.isReference = d, this.isConst = p, this.isSmartPointer = w, this.pointeeType = T, this.sharingPolicy = R, this.rawGetPointee = O, this.rawConstructor = B, this.rawShare = ge, this.rawDestructor = Te, !w && l.baseClass === void 0 ? p ? (this.toWireType = Eh, this.destructorFunction = null) : (this.toWireType = Ph, this.destructorFunction = null) : this.toWireType = Ah;
    }
    var Oc = (i, l, d) => {
      n.hasOwnProperty(i) || Vr("Replacing nonexistent public symbol"), n[i].overloadTable !== void 0 && d !== void 0 ? n[i].overloadTable[d] = l : (n[i] = l, n[i].argCount = d);
    }, Fc = [], Ch = (i) => {
      var l = Fc[i];
      return l || (Fc[i] = l = pa.get(i)), M(pa.get(i) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, br = (i, l, d = false) => {
      M(!d, "Async bindings are only supported with JSPI."), i = Jt(i);
      function p() {
        var T = Ch(l);
        return T;
      }
      var w = p();
      return typeof w != "function" && dt(`unknown function pointer with signature ${i}: ${l}`), w;
    };
    class Rh extends Error {
    }
    var Nc = (i) => {
      var l = Yc(i), d = Jt(l);
      return Cr(l), d;
    }, ps = (i, l) => {
      var d = [], p = {};
      function w(T) {
        if (!p[T] && !zn[T]) {
          if (yr[T]) {
            yr[T].forEach(w);
            return;
          }
          d.push(T), p[T] = true;
        }
      }
      throw l.forEach(w), new Rh(`${i}: ` + d.map(Nc).join([
        ", "
      ]));
    }, wr = (i, l, d) => {
      i.forEach((O) => yr[O] = l);
      function p(O) {
        var B = d(O);
        B.length !== i.length && Vr("Mismatched type converter count");
        for (var ge = 0; ge < i.length; ++ge) ne(i[ge], B[ge]);
      }
      var w = new Array(l.length), T = [], R = 0;
      for (let [O, B] of l.entries()) zn.hasOwnProperty(B) ? w[O] = zn[B] : (T.push(B), nr.hasOwnProperty(B) || (nr[B] = []), nr[B].push(() => {
        w[O] = zn[B], ++R, R === T.length && p(w);
      }));
      T.length === 0 && p(w);
    }, Lh = (i, l, d, p, w, T, R, O, B, ge, Te, We, De) => {
      Te = Jt(Te), T = br(w, T), O && (O = br(R, O)), ge && (ge = br(B, ge)), De = br(We, De);
      var Ae = xh(Te);
      Gs(Ae, function() {
        ps(`Cannot construct ${Te} due to unbound types`, [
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
        var pt, Rt;
        p ? (pt = Ke.registeredClass, Rt = pt.instancePrototype) : Rt = hs.prototype;
        var Et = Ui(Te, function(...gs) {
          if (Object.getPrototypeOf(this) !== Nt) throw new fr(`Use 'new' to construct ${Te}`);
          if (Kt.constructor_body === void 0) throw new fr(`${Te} has no accessible constructor`);
          var Xs = Kt.constructor_body[gs.length];
          if (Xs === void 0) throw new fr(`Tried to invoke ctor of ${Te} with invalid number of parameters (${gs.length}) - expected (${Object.keys(Kt.constructor_body).toString()}) parameters instead!`);
          return Xs.apply(this, gs);
        }), Nt = Object.create(Rt, {
          constructor: {
            value: Et
          }
        });
        Et.prototype = Nt;
        var Kt = new Th(Te, Et, Nt, De, pt, T, O, ge);
        Kt.baseClass && ((_a3 = Kt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Kt.baseClass.__derivedClasses.push(Kt));
        var kn = new Wi(Te, Kt, true, false, false), Fn = new Wi(Te + "*", Kt, false, false, false), Zt = new Wi(Te + " const*", Kt, false, true, false);
        return qt[i] = {
          pointerType: Fn,
          constPointerType: Zt
        }, Oc(Ae, Et), [
          kn,
          Fn,
          Zt
        ];
      });
    }, ia = (i, l) => {
      for (var d = [], p = 0; p < i; p++) d.push(j[l + p * 4 >> 2]);
      return d;
    }, oa = (i) => {
      for (; i.length; ) {
        var l = i.pop(), d = i.pop();
        d(l);
      }
    };
    function Dc(i) {
      for (var l = 1; l < i.length; ++l) if (i[l] !== null && i[l].destructorFunction === void 0) return true;
      return false;
    }
    function Ih(i, l, d, p, w) {
      if (i < l || i > d) {
        var T = l == d ? l : `${l} to ${d}`;
        w(`function ${p} called with ${i} arguments, expected ${T}`);
      }
    }
    function Oh(i, l, d, p) {
      var w = Dc(i), T = i.length - 2, R = [], O = [
        "fn"
      ];
      l && O.push("thisWired");
      for (var B = 0; B < T; ++B) R.push(`arg${B}`), O.push(`arg${B}Wired`);
      R = R.join(","), O = O.join(",");
      var ge = `return function (${R}) {
`;
      ge += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (ge += `var destructors = [];
`);
      var Te = w ? "destructors" : "null", We = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (ge += `var thisWired = toClassParamWire(${Te}, this);
`);
      for (var B = 0; B < T; ++B) {
        var De = `toArg${B}Wire`;
        ge += `var arg${B}Wired = ${De}(${Te}, arg${B});
`, We.push(De);
      }
      if (ge += (d || p ? "var rv = " : "") + `invoker(${O});
`, w) ge += `runDestructors(destructors);
`;
      else for (var B = l ? 1 : 2; B < i.length; ++B) {
        var Ae = B === 1 ? "thisWired" : "arg" + (B - 2) + "Wired";
        i[B].destructorFunction !== null && (ge += `${Ae}_dtor(${Ae});
`, We.push(`${Ae}_dtor`));
      }
      return d && (ge += `var ret = fromRetWire(rv);
return ret;
`), ge += `}
`, We.push("checkArgCount", "minArgs", "maxArgs"), ge = `if (arguments.length !== ${We.length}){ throw new Error(humanName + "Expected ${We.length} closure arguments " + arguments.length + " given."); }
${ge}`, new Function(We, ge);
    }
    function Fh(i) {
      for (var l = i.length - 2, d = i.length - 1; d >= 2 && i[d].optional; --d) l--;
      return l;
    }
    function aa(i, l, d, p, w, T) {
      var R = l.length;
      R < 2 && dt("argTypes array size mismatch! Must at least get return value and 'this' types!"), M(!T, "Async bindings are only supported with JSPI.");
      for (var O = l[1] !== null && d !== null, B = Dc(l), ge = !l[0].isVoid, Te = R - 2, We = Fh(l), De = l[0], Ae = l[1], Ke = [
        i,
        dt,
        p,
        w,
        oa,
        De.fromWireType.bind(De),
        Ae == null ? void 0 : Ae.toWireType.bind(Ae)
      ], pt = 2; pt < R; ++pt) {
        var Rt = l[pt];
        Ke.push(Rt.toWireType.bind(Rt));
      }
      if (!B) for (var pt = O ? 1 : 2; pt < l.length; ++pt) l[pt].destructorFunction !== null && Ke.push(l[pt].destructorFunction);
      Ke.push(Ih, We, Te);
      var Nt = Oh(l, O, ge, T)(...Ke);
      return Ui(i, Nt);
    }
    var Nh = (i, l, d, p, w, T) => {
      M(l > 0);
      var R = ia(l, d);
      w = br(p, w), wr([], [
        i
      ], (O) => {
        O = O[0];
        var B = `constructor ${O.name}`;
        if (O.registeredClass.constructor_body === void 0 && (O.registeredClass.constructor_body = []), O.registeredClass.constructor_body[l - 1] !== void 0) throw new fr(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${O.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return O.registeredClass.constructor_body[l - 1] = () => {
          ps(`Cannot construct ${O.name} due to unbound types`, R);
        }, wr([], R, (ge) => (ge.splice(1, 0, null), O.registeredClass.constructor_body[l - 1] = aa(B, ge, null, w, T), [])), [];
      });
    }, Uc = (i) => {
      i = i.trim();
      const l = i.indexOf("(");
      return l === -1 ? i : (M(i.endsWith(")"), "Parentheses for argument names should match."), i.slice(0, l));
    }, Dh = (i, l, d, p, w, T, R, O, B, ge) => {
      var Te = ia(d, p);
      l = Jt(l), l = Uc(l), T = br(w, T, B), wr([], [
        i
      ], (We) => {
        We = We[0];
        var De = `${We.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), O && We.registeredClass.pureVirtualFunctions.push(l);
        function Ae() {
          ps(`Cannot call ${De} due to unbound types`, Te);
        }
        var Ke = We.registeredClass.instancePrototype, pt = Ke[l];
        return pt === void 0 || pt.overloadTable === void 0 && pt.className !== We.name && pt.argCount === d - 2 ? (Ae.argCount = d - 2, Ae.className = We.name, Ke[l] = Ae) : (Ic(Ke, l, De), Ke[l].overloadTable[d - 2] = Ae), wr([], Te, (Rt) => {
          var Et = aa(De, Rt, We, T, R, B);
          return Ke[l].overloadTable === void 0 ? (Et.argCount = d - 2, Ke[l] = Et) : Ke[l].overloadTable[d - 2] = Et, [];
        }), [];
      });
    }, Bc = (i, l, d) => (i instanceof Object || dt(`${d} with invalid "this": ${i}`), i instanceof l.registeredClass.constructor || dt(`${d} incompatible with "this" of type ${i.constructor.name}`), i.$$.ptr || dt(`cannot call emscripten binding method ${d} on deleted object`), Bi(i.$$.ptr, i.$$.ptrType.registeredClass, l.registeredClass)), Uh = (i, l, d, p, w, T, R, O, B, ge) => {
      l = Jt(l), w = br(p, w), wr([], [
        i
      ], (Te) => {
        Te = Te[0];
        var We = `${Te.name}.${l}`, De = {
          get() {
            ps(`Cannot access ${We} due to unbound types`, [
              d,
              R
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return B ? De.set = () => ps(`Cannot access ${We} due to unbound types`, [
          d,
          R
        ]) : De.set = (Ae) => dt(We + " is a read-only property"), Object.defineProperty(Te.registeredClass.instancePrototype, l, De), wr([], B ? [
          d,
          R
        ] : [
          d
        ], (Ae) => {
          var Ke = Ae[0], pt = {
            get() {
              var Et = Bc(this, Te, We + " getter");
              return Ke.fromWireType(w(T, Et));
            },
            enumerable: true
          };
          if (B) {
            B = br(O, B);
            var Rt = Ae[1];
            pt.set = function(Et) {
              var Nt = Bc(this, Te, We + " setter"), Kt = [];
              B(ge, Nt, Rt.toWireType(Kt, Et)), oa(Kt);
            };
          }
          return Object.defineProperty(Te.registeredClass.instancePrototype, l, pt), [];
        }), [];
      });
    }, Bh = (i, l, d) => {
      i = Jt(i), wr([], [
        l
      ], (p) => (p = p[0], n[i] = p.fromWireType(d), []));
    }, $c = [], sr = [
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
    ], la = (i) => {
      i > 9 && --sr[i + 1] === 0 && (M(sr[i] !== void 0, "Decref for unallocated handle."), sr[i], sr[i] = void 0, $c.push(i));
    }, Gn = {
      toValue: (i) => (i || dt(`Cannot use deleted val. handle = ${i}`), M(i === 2 || sr[i] !== void 0 && i % 2 === 0, `invalid handle: ${i}`), sr[i]),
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
            const l = $c.pop() || sr.length;
            return sr[l] = i, sr[l + 1] = 1, l;
          }
        }
      }
    }, $h = {
      name: "emscripten::val",
      fromWireType: (i) => {
        var l = Gn.toValue(i);
        return la(i), l;
      },
      toWireType: (i, l) => Gn.toHandle(l),
      readValueFromPointer: $i,
      destructorFunction: null
    }, Wh = (i) => ne(i, $h), ca = (i, l, d) => {
      switch (l) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(Re[p]);
          } : function(p) {
            return this.fromWireType(Ue[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(le[p >> 1]);
          } : function(p) {
            return this.fromWireType(pe[p >> 1]);
          };
        case 4:
          return d ? function(p) {
            return this.fromWireType(ce[p >> 2]);
          } : function(p) {
            return this.fromWireType(j[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${i}`);
      }
    };
    function zh(i) {
      return i === 0 ? "object" : i === 1 ? "number" : "string";
    }
    var Hh = (i, l, d, p, w) => {
      l = Jt(l);
      const T = zh(w);
      switch (T) {
        case "object": {
          let ge = function() {
          };
          ge.values = {}, ne(i, {
            name: l,
            constructor: ge,
            valueType: T,
            fromWireType: function(Te) {
              return this.constructor.values[Te];
            },
            toWireType: (Te, We) => We.value,
            readValueFromPointer: ca(l, d, p),
            destructorFunction: null
          }), Gs(l, ge);
          break;
        }
        case "number": {
          var R = {};
          ne(i, {
            name: l,
            keysMap: R,
            valueType: T,
            fromWireType: (ge) => ge,
            toWireType: (ge, Te) => Te,
            readValueFromPointer: ca(l, d, p),
            destructorFunction: null
          }), Gs(l, R), delete n[l].argCount;
          break;
        }
        case "string": {
          var O = {}, B = {}, R = {};
          ne(i, {
            name: l,
            valuesMap: O,
            reverseMap: B,
            keysMap: R,
            valueType: T,
            fromWireType: function(Te) {
              return this.reverseMap[Te];
            },
            toWireType: function(Te, We) {
              return this.valuesMap[We];
            },
            readValueFromPointer: ca(l, d, p),
            destructorFunction: null
          }), Gs(l, R), delete n[l].argCount;
          break;
        }
      }
    }, Wc = (i, l) => {
      var d = zn[i];
      return d === void 0 && dt(`${l} has unknown type ${Nc(i)}`), d;
    }, qh = (i, l, d) => {
      var p = Wc(i, "enum");
      switch (l = Jt(l), p.valueType) {
        case "object": {
          var w = p.constructor, T = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: Ui(`${p.name}_${l}`, function() {
              })
            }
          });
          w.values[d] = T, w[l] = T;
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
    }, Vh = (i, l) => {
      switch (l) {
        case 4:
          return function(d) {
            return this.fromWireType(ut[d >> 2]);
          };
        case 8:
          return function(d) {
            return this.fromWireType(K[d >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${i}`);
      }
    }, Yh = (i, l, d) => {
      l = Jt(l), ne(i, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Xe(w)} to ${l}`);
          return w;
        },
        readValueFromPointer: Vh(l, d),
        destructorFunction: null
      });
    }, jh = (i, l, d, p, w, T, R, O) => {
      var B = ia(l, d);
      i = Jt(i), i = Uc(i), w = br(p, w, R), Gs(i, function() {
        ps(`Cannot call ${i} due to unbound types`, B);
      }, l - 1), wr([], B, (ge) => {
        var Te = [
          ge[0],
          null
        ].concat(ge.slice(1));
        return Oc(i, aa(i, Te, null, w, T, R), l - 1), [];
      });
    }, Gh = (i, l, d, p, w) => {
      l = Jt(l);
      const T = p === 0;
      let R = (B) => B;
      if (T) {
        var O = 32 - 8 * d;
        R = (B) => B << O >>> O, w = R(w);
      }
      ne(i, {
        name: l,
        fromWireType: R,
        toWireType: (B, ge) => {
          if (typeof ge != "number" && typeof ge != "boolean") throw new TypeError(`Cannot convert "${Xe(ge)}" to ${l}`);
          return Ft(l, ge, p, w), ge;
        },
        readValueFromPointer: Ye(l, d, p !== 0),
        destructorFunction: null
      });
    }, Xh = (i, l, d) => {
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
      function T(R) {
        var O = j[R >> 2], B = j[R + 4 >> 2];
        return new w(Re.buffer, B, O);
      }
      d = Jt(d), ne(i, {
        name: d,
        fromWireType: T,
        readValueFromPointer: T
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Kh = (i, l, d) => (M(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), En(i, Ue, l, d)), Jh = (i, l) => {
      l = Jt(l), ne(i, {
        name: l,
        fromWireType(d) {
          var p = j[d >> 2], w = d + 4, T;
          return T = mt(w, p, true), Cr(d), T;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, T = typeof p == "string";
          T || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || dt("Cannot pass non-string to std::string"), T ? w = Gt(p) : w = p.length;
          var R = da(4 + w + 1), O = R + 4;
          return j[R >> 2] = w, T ? Kh(p, O, w + 1) : Ue.set(p, O), d !== null && d.push(Cr, R), R;
        },
        readValueFromPointer: $i,
        destructorFunction(d) {
          Cr(d);
        }
      });
    }, zc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Qh = (i, l, d) => {
      M(i % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = i >> 1, w = Me(pe, p, l / 2, d);
      if (w - p > 16 && zc) return zc.decode(pe.subarray(p, w));
      for (var T = "", R = p; R < w; ++R) {
        var O = pe[R];
        T += String.fromCharCode(O);
      }
      return T;
    }, Zh = (i, l, d) => {
      if (M(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), M(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = l, w = d < i.length * 2 ? d / 2 : i.length, T = 0; T < w; ++T) {
        var R = i.charCodeAt(T);
        le[l >> 1] = R, l += 2;
      }
      return le[l >> 1] = 0, l - p;
    }, ep = (i) => i.length * 2, tp = (i, l, d) => {
      M(i % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = i >> 2, T = 0; !(T >= l / 4); T++) {
        var R = j[w + T];
        if (!R && !d) break;
        p += String.fromCodePoint(R);
      }
      return p;
    }, np = (i, l, d) => {
      if (M(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), M(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = l, w = p + d - 4, T = 0; T < i.length; ++T) {
        var R = i.codePointAt(T);
        if (R > 65535 && T++, ce[l >> 2] = R, l += 4, l + 4 > w) break;
      }
      return ce[l >> 2] = 0, l - p;
    }, rp = (i) => {
      for (var l = 0, d = 0; d < i.length; ++d) {
        var p = i.codePointAt(d);
        p > 65535 && d++, l += 4;
      }
      return l;
    }, sp = (i, l, d) => {
      d = Jt(d);
      var p, w, T;
      l === 2 ? (p = Qh, w = Zh, T = ep) : (M(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = tp, w = np, T = rp), ne(i, {
        name: d,
        fromWireType: (R) => {
          var O = j[R >> 2], B = p(R + 4, O * l, true);
          return Cr(R), B;
        },
        toWireType: (R, O) => {
          typeof O != "string" && dt(`Cannot pass non-string to C++ string type ${d}`);
          var B = T(O), ge = da(4 + B + l);
          return j[ge >> 2] = B / l, w(O, ge + 4, B + l), R !== null && R.push(Cr, ge), ge;
        },
        readValueFromPointer: $i,
        destructorFunction(R) {
          Cr(R);
        }
      });
    }, ip = (i, l) => {
      l = Jt(l), ne(i, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, ua = [], op = (i) => {
      var l = ua.length;
      return ua.push(i), l;
    }, ap = (i, l) => {
      for (var d = new Array(i), p = 0; p < i; ++p) d[p] = Wc(j[l + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, lp = (i, l, d) => {
      var p = [], w = i(p, d);
      return p.length && (j[l >> 2] = Gn.toHandle(p)), w;
    }, cp = {}, Hc = (i) => {
      var l = cp[i];
      return l === void 0 ? Jt(i) : l;
    }, up = (i, l, d) => {
      var p = 8, [w, ...T] = ap(i, l), R = w.toWireType.bind(w), O = T.map((Ae) => Ae.readValueFromPointer.bind(Ae));
      i--;
      var B = {
        toValue: Gn.toValue
      }, ge = O.map((Ae, Ke) => {
        var pt = `argFromPtr${Ke}`;
        return B[pt] = Ae, `${pt}(args${Ke ? "+" + Ke * p : ""})`;
      }), Te;
      switch (d) {
        case 0:
          Te = "toValue(handle)";
          break;
        case 2:
          Te = "new (toValue(handle))";
          break;
        case 3:
          Te = "";
          break;
        case 1:
          B.getStringOrSymbol = Hc, Te = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Te += `(${ge})`, w.isVoid || (B.toReturnWire = R, B.emval_returnValue = lp, Te = `return emval_returnValue(toReturnWire, destructorsRef, ${Te})`), Te = `return function (handle, methodName, destructorsRef, args) {
${Te}
}`;
      var We = new Function(Object.keys(B), Te)(...Object.values(B)), De = `methodCaller<(${T.map((Ae) => Ae.name)}) => ${w.name}>`;
      return op(Ui(De, We));
    }, dp = (i) => {
      i > 9 && (sr[i + 1] += 1);
    }, fp = (i, l, d, p, w) => ua[i](l, d, p, w), hp = () => Gn.toHandle([]), pp = (i) => Gn.toHandle(Hc(i)), mp = () => Gn.toHandle({}), gp = (i) => {
      var l = Gn.toValue(i);
      oa(l), la(i);
    }, vp = (i, l, d) => {
      i = Gn.toValue(i), l = Gn.toValue(l), d = Gn.toValue(d), i[l] = d;
    }, yp = () => Date.now(), bp = () => 2147483648, wp = (i, l) => (M(l, "alignment argument is required"), Math.ceil(i / l) * l), _p = (i) => {
      var l = zi.buffer.byteLength, d = (i - l + 65535) / 65536 | 0;
      try {
        return zi.grow(d), Z(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${l} bytes to ${i} bytes, but got error: ${p}`);
      }
    }, kp = (i) => {
      var l = Ue.length;
      i >>>= 0, M(i > l);
      var d = bp();
      if (i > d) return L(`Cannot enlarge memory, requested ${i} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = l * (1 + 0.2 / p);
        w = Math.min(w, i + 100663296);
        var T = Math.min(d, wp(Math.max(i, w), 65536)), R = _p(T);
        if (R) return true;
      }
      return L(`Failed to grow the heap from ${l} bytes to ${T} bytes, not enough memory!`), false;
    }, qc = 0, Vc = () => Ve || qc > 0, Sp = (i) => {
      var _a3;
      Vc() || ((_a3 = n.onExit) == null ? void 0 : _a3.call(n, i), F = true), h(i, new U(i));
    }, xp = (i, l) => {
      if (qp(), Vc() && !l) {
        var d = `program exited (with status: ${i}), but keepRuntimeAlive() is set (counter=${qc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        Y == null ? void 0 : Y(d), L(d);
      }
      Sp(i);
    }, Tp = xp;
    function Ep(i) {
      try {
        var l = wt.getStreamFromFD(i);
        return y.close(l), 0;
      } catch (d) {
        if (typeof y > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var Ap = (i, l, d, p) => {
      for (var w = 0, T = 0; T < d; T++) {
        var R = j[l >> 2], O = j[l + 4 >> 2];
        l += 8;
        var B = y.read(i, Re, R, O, p);
        if (B < 0) return -1;
        if (w += B, B < O) break;
      }
      return w;
    };
    function Pp(i, l, d, p) {
      try {
        var w = wt.getStreamFromFD(i), T = Ap(w, l, d);
        return j[p >> 2] = T, 0;
      } catch (R) {
        if (typeof y > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var Mp = 9007199254740992, Cp = -9007199254740992, Rp = (i) => i < Cp || i > Mp ? NaN : Number(i);
    function Lp(i, l, d, p) {
      l = Rp(l);
      try {
        if (isNaN(l)) return 61;
        var w = wt.getStreamFromFD(i);
        return y.llseek(w, l, d), Oe[p >> 3] = BigInt(w.position), w.getdents && l === 0 && d === 0 && (w.getdents = null), 0;
      } catch (T) {
        if (typeof y > "u" || T.name !== "ErrnoError") throw T;
        return T.errno;
      }
    }
    var Ip = (i, l, d, p) => {
      for (var w = 0, T = 0; T < d; T++) {
        var R = j[l >> 2], O = j[l + 4 >> 2];
        l += 8;
        var B = y.write(i, Re, R, O, p);
        if (B < 0) return -1;
        if (w += B, B < O) break;
      }
      return w;
    };
    function Op(i, l, d, p) {
      try {
        var w = wt.getStreamFromFD(i), T = Ip(w, l, d);
        return j[p >> 2] = T, 0;
      } catch (R) {
        if (typeof y > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var Fp = (...i) => y.createPath(...i), Np = (...i) => y.unlink(...i), Dp = (...i) => y.createLazyFile(...i), Up = (...i) => y.createDevice(...i);
    y.createPreloadedFile = Sn, y.preloadFile = At, y.staticInit(), sa(), Mh(), M(sr.length === 5 * 2);
    {
      if (n.noExitRuntime && (Ve = n.noExitRuntime), n.preloadPlugins && (_t2 = n.preloadPlugins), n.print && (E = n.print), n.printErr && (L = n.printErr), n.wasmBinary && (S = n.wasmBinary), Wp(), n.arguments && n.arguments, n.thisProgram && n.thisProgram, M(typeof n.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), M(typeof n.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), M(typeof n.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), M(typeof n.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), M(typeof n.read > "u", "Module.read option was removed"), M(typeof n.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), M(typeof n.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), M(typeof n.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), M(typeof n.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), M(typeof n.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), M(typeof n.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), M(typeof n.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), M(typeof n.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), n.preInit) for (typeof n.preInit == "function" && (n.preInit = [
        n.preInit
      ]); n.preInit.length > 0; ) n.preInit.shift()();
      $("preInit");
    }
    n.addRunDependency = bt, n.removeRunDependency = Je, n.FS_preloadFile = At, n.FS_unlink = Np, n.FS_createPath = Fp, n.FS_createDevice = Up, n.FS = y, n.FS_createDataFile = qr, n.FS_createLazyFile = Dp;
    var Bp = [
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
    Bp.forEach(ee);
    var $p = [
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
    $p.forEach(de);
    function Wp() {
      me("fetchSettings"), me("logReadFiles"), me("loadSplitModule"), me("onMalloc"), me("onRealloc"), me("onFree"), me("onSbrkGrow");
    }
    var Yc = ue("___getTypeName"), da = ue("_malloc"), Cr = ue("_free"), fa = ue("_fflush"), ha = ue("_emscripten_stack_get_end"), jc = ue("_strerror"), Gc = ue("_emscripten_stack_init"), zi = ue("wasmMemory"), pa = ue("wasmTable");
    function zp(i) {
      M(typeof i.__getTypeName < "u", "missing Wasm export: __getTypeName"), M(typeof i.malloc < "u", "missing Wasm export: malloc"), M(typeof i.free < "u", "missing Wasm export: free"), M(typeof i.fflush < "u", "missing Wasm export: fflush"), M(typeof i.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), M(typeof i.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), M(typeof i.strerror < "u", "missing Wasm export: strerror"), M(typeof i.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), M(typeof i.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), M(typeof i._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), M(typeof i._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), M(typeof i.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), M(typeof i.memory < "u", "missing Wasm export: memory"), M(typeof i.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Yc = q("__getTypeName", 1), da = q("malloc", 1), Cr = q("free", 1), fa = q("fflush", 1), ha = i.emscripten_stack_get_end, i.emscripten_stack_get_base, jc = q("strerror", 1), Gc = i.emscripten_stack_init, i.emscripten_stack_get_free, i._emscripten_stack_restore, i._emscripten_stack_alloc, i.emscripten_stack_get_current, zi = n.wasmMemory = i.memory, pa = i.__indirect_function_table;
    }
    var Xc = {
      __assert_fail: zt,
      __cxa_throw: Qe,
      __syscall_fcntl64: wn,
      __syscall_ioctl: Yn,
      __syscall_openat: jn,
      _abort_js: _n,
      _embind_register_bigint: Qt,
      _embind_register_bool: An,
      _embind_register_class: Lh,
      _embind_register_class_constructor: Nh,
      _embind_register_class_function: Dh,
      _embind_register_class_property: Uh,
      _embind_register_constant: Bh,
      _embind_register_emval: Wh,
      _embind_register_enum: Hh,
      _embind_register_enum_value: qh,
      _embind_register_float: Yh,
      _embind_register_function: jh,
      _embind_register_integer: Gh,
      _embind_register_memory_view: Xh,
      _embind_register_std_string: Jh,
      _embind_register_std_wstring: sp,
      _embind_register_void: ip,
      _emval_create_invoker: up,
      _emval_decref: la,
      _emval_incref: dp,
      _emval_invoke: fp,
      _emval_new_array: hp,
      _emval_new_cstring: pp,
      _emval_new_object: mp,
      _emval_run_destructors: gp,
      _emval_set_property: vp,
      emscripten_date_now: yp,
      emscripten_resize_heap: kp,
      exit: Tp,
      fd_close: Ep,
      fd_read: Pp,
      fd_seek: Lp,
      fd_write: Op
    }, Kc;
    function Hp() {
      Gc(), N();
    }
    function ma() {
      if (se > 0) {
        Fe = ma;
        return;
      }
      if (Hp(), he(), se > 0) {
        Fe = ma;
        return;
      }
      function i() {
        var _a3;
        M(!Kc), Kc = true, n.calledRun = true, !F && (_e2(), J == null ? void 0 : J(n), (_a3 = n.onRuntimeInitialized) == null ? void 0 : _a3.call(n), $("onRuntimeInitialized"), M(!n._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Pe());
      }
      n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => n.setStatus(""), 1), i();
      }, 1)) : i(), z();
    }
    function qp() {
      var _a3;
      var i = E, l = L, d = false;
      E = L = (B) => {
        d = true;
      };
      try {
        fa(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = y.analyzePath("/dev/" + p);
          if (!w) return;
          var T = w.object, R = T.rdev, O = mn.ttys[R];
          ((_a3 = O == null ? void 0 : O.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      E = i, L = l, d && it("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ms;
    ms = await H(), ma(), we ? e = n : e = new Promise((i, l) => {
      J = i, Y = l;
    });
    for (const i of Object.keys(n)) i in t || Object.defineProperty(t, i, {
      configurable: true,
      get() {
        be(`Access to module property ('${i}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const Hn = (t) => t;
  function el(t) {
    return true;
  }
  let Vi = null;
  function xm() {
    return Vi || (Vi = Sm({
      print: (t) => console.log("micropolisengine:", t),
      printErr: (t) => console.error("micropolisengine: ERROR:", t),
      setStatus: (t) => console.log("micropolisengine: status:", t),
      locateFile: (t) => Hn(t.startsWith("/") ? t : `/${t}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Vi);
  }
  function wd(t) {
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
  function nu(t, e) {
    const n = wd(t);
    if (!n) return null;
    const r = e.getMapAddress() / 2, s = r + e.getMapSize() / 2, a = n.subarray(r, s), c = e.getMopAddress() / 2, u = c + e.getMopSize() / 2, f = n.subarray(c, u);
    return {
      mapData: a,
      mopData: f
    };
  }
  let _r = null, Nn = null;
  const ka = "__MICROPOLIS_SINGLETON__";
  function Jl() {
    const t = globalThis;
    return t[ka] || (t[ka] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), t[ka];
  }
  async function Tm() {
    const t = Jl();
    return t.engine ? (_r = t.engine, _r) : _r ? (t.engine = _r, _r) : (_r = await xm(), t.engine = _r, _r);
  }
  class Em {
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
      __publicField(this, "speed", Ws(zo));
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
      if (this.disposed = false, this.micropolisengine = await Tm(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new _r.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = n || (() => {
      });
      const r = nu(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = nu(this.micropolisengine, this.micropolis);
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
  async function Am(t, e) {
    const n = Jl();
    if (n.simulator && (Nn = n.simulator), Nn ? Nn.registerRenderCallback(e || (() => {
    })) : (Nn = new Em(), await Nn.initialize(t, e), Nn.registerRenderCallback(e || (() => {
    })), Nn.loadDefaultCityOnce(), Nn.micropolis.enableDisasters = true, Nn.setSpeed(Nn.speed), Nn.setPaused(false), n.simulator = Nn), n.viewCount = (n.viewCount || 0) + 1, n.viewCount === 1) try {
      Nn.setPaused(false);
    } catch {
    }
    return Nn;
  }
  function Pm(t) {
    const e = Jl();
    if (e.simulator && (t && e.simulator.unregisterRenderCallback(t), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const Mm = {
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
  function Fs(t) {
    return t < 0 ? "" : Mm[t] ?? `City message #${t}`;
  }
  const _d = /* @__PURE__ */ new Set([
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
  ]), Cm = /* @__PURE__ */ new Set([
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
  ], kd = "micropolis-tile-set";
  function Rm() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(kd));
      return Number.isInteger(t) && t >= 0 && t < lr.length ? t : 0;
    } catch {
      return 0;
    }
  }
  function Ql(t) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(kd, String(t));
    } catch {
    }
  }
  let Vt = X(null);
  function Tn() {
    var _a2;
    const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis;
    if (!t) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return t;
  }
  let bo = X(0), Zr = X(0), es = X(0), wo = X(""), tl = X(""), nl = X(0), rl = X(0), sl = X(0), _o = X(0), ko = X(0), So = X(1), ci = X(false), Sa = X(Ot(zo)), il = X(0), xa = X(0), xo = X(0), Pn = X(0), ru = X(0), su = X(Ot({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), To = X(0), ao = X(0), ol = X(0), al = X(-1), ll = X(0), cl = X(0), ul = X(false), dl = X(false), ri = X(false), lo = X(Ot({
    visible: false
  })), fl = X(0), hl = X(0), pl = X(0);
  function Ut() {
    var _a2, _b2;
    const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis;
    t && (C(bo, t.totalFunds, true), C(Zr, t.cityYear, true), C(es, t.cityMonth, true), C(wo, t.cityName, true), C(tl, t.cityFileName, true), C(_o, ((_b2 = t.gameLevel) == null ? void 0 : _b2.value) ?? Number(t.gameLevel), true), C(ko, t.simSpeed, true), C(So, t.simPasses, true), C(ci, t.simPaused, true), C(xo, t.cityTax, true), C(fl, t.cityPop, true), C(hl, t.cityScore, true), C(pl, t.cityTime, true));
  }
  let Ta = null, Eo = X(null), Sd = null, xd = null, ml = null;
  const gl = /* @__PURE__ */ new Set();
  function Ea() {
    for (const t of gl) try {
      t();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const vl = /* @__PURE__ */ new Set();
  let yl = X(Ot({
    strength: 0,
    at: 0
  }));
  const iu = 2e3;
  let Gr = Ot([]);
  class Lm {
    autoGoto(e, n, r, s, a) {
      var _a2;
      (_a2 = o(Eo)) == null ? void 0 : _a2(r, s, true);
    }
    didGenerateMap(e, n, r) {
      Ut(), Dt(Pn), Ea();
    }
    didLoadCity(e, n, r) {
      Ut(), Dt(Pn), Ea();
    }
    didLoadScenario(e, n, r, s) {
      Ut(), Ea();
    }
    didLoseGame(e, n) {
      Ut();
    }
    didSaveCity(e, n, r) {
      Ut();
    }
    didTool(e, n, r, s, a) {
      Dt(Pn);
    }
    didWinGame(e, n) {
      Ut();
    }
    didntLoadCity(e, n, r) {
    }
    didntSaveCity(e, n, r) {
    }
    makeSound(e, n, r, s, a, c) {
      Sd == null ? void 0 : Sd(r, s, a, c);
    }
    newGame(e, n) {
      Ut(), Dt(Pn);
    }
    saveCityAs(e, n, r) {
      Ut();
    }
    sendMessage(e, n, r, s, a, c, u) {
      var _a2, _b2, _c2;
      C(al, r, true), C(ll, s, true), C(cl, a, true), C(ul, c, true), C(dl, u, true);
      const f = Gr[Gr.length - 1];
      if (r > 0 && !(f && f.index === r && f.year === o(Zr) && f.month === o(es))) {
        Gr.push({
          index: r,
          x: s,
          y: a,
          picture: c,
          important: u,
          year: o(Zr),
          month: o(es)
        });
        for (const h of vl) try {
          h({
            index: r,
            x: s,
            y: a,
            important: u,
            year: o(Zr),
            month: o(es)
          });
        } catch (g) {
          console.warn("a city message listener failed:", g);
        }
        s >= 0 && a >= 0 && _d.has(r) && ((_b2 = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = o(Eo)) == null ? void 0 : _c2(s, a, true)), Gr.length > iu && Gr.splice(0, Gr.length - iu);
      }
    }
    showBudgetAndWait(e, n) {
      C(ri, true), Dt(To), xd == null ? void 0 : xd();
    }
    showZoneStatus(e, n, r, s, a, c, u, f, h, g) {
      C(lo, {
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
      Dt(Pn), C(yl, {
        strength: r,
        at: performance.now()
      }, true), ml == null ? void 0 : ml(r);
    }
    startGame(e, n) {
      Ut();
    }
    startScenario(e, n, r) {
      Ut();
    }
    updateBudget(e, n) {
      Dt(To);
    }
    updateCityName(e, n, r) {
      C(wo, r, true);
    }
    updateDate(e, n, r, s) {
      C(Zr, r, true), C(es, s, true);
    }
    updateDemand(e, n, r, s, a) {
      C(nl, r, true), C(rl, s, true), C(sl, a, true);
    }
    updateEvaluation(e, n) {
      Dt(ao);
    }
    updateFunds(e, n, r) {
      C(bo, r, true);
    }
    updateGameLevel(e, n, r) {
      C(_o, r, true);
    }
    updateHistory(e, n) {
      Dt(ol);
    }
    updateMap(e, n) {
      Dt(Pn);
    }
    updateOptions(e, n) {
      Dt(il), Ut();
    }
    updatePasses(e, n, r) {
      C(So, r, true);
    }
    updatePaused(e, n, r) {
      C(ci, r, true);
    }
    updateSpeed(e, n, r) {
      C(ko, r, true);
    }
    updateTaxRate(e, n, r) {
      C(xo, r, true);
    }
    delete() {
    }
  }
  const Im = new Lm();
  function Om() {
    var _a2, _b2, _c2;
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
  function Td() {
    var _a2;
    const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolisengine;
    return t ? {
      w: t.WORLD_W,
      h: t.WORLD_H
    } : null;
  }
  function Aa(t, e) {
    const n = Td();
    return !n || t < 0 || e < 0 || t >= n.w || e >= n.h ? null : e * n.w + t;
  }
  const Q = {
    get engineCallback() {
      return Im;
    },
    attach(t) {
      var _a2;
      C(Vt, t, true), t.onPausedChange = (e) => {
        C(ci, e, true);
      }, t.onSpeedChange = (e) => {
        C(Sa, e.id, true);
      }, t.onTileSetChange = (e) => {
        C(xa, e, true), Ql(e);
      }, C(xa, t.tileSet ?? 0, true), C(Sa, ((_a2 = t.speed) == null ? void 0 : _a2.id) ?? zo, true), Ut();
    },
    detach() {
      o(Vt) && (o(Vt).onPausedChange = null, o(Vt).onSpeedChange = null, o(Vt).onTileSetChange = null), C(Vt, null);
    },
    syncFromEngine: Ut,
    get quake() {
      return o(yl);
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
        return t ? wd(t) : null;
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
      bounds: Td,
      tileLinearIndex: Aa,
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
      scalars: Om,
      tile(t, e) {
        var _a2;
        const n = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis;
        return !n || Aa(t, e) === null ? null : n.getTile(t, e);
      }
    },
    poke: {
      setTile(t, e, n) {
        const r = Tn();
        Aa(t, e) !== null && (r.setTile(t, e, n), Dt(Pn));
      },
      setFunds(t) {
        Tn().setFunds(t), Ut();
      },
      setCityTax(t) {
        Tn().setCityTax(t), Ut();
      },
      setPasses(t) {
        Tn().setPasses(t), Ut();
      },
      setSpeed(t) {
        Tn().setSpeed(t), Ut();
      },
      setGameLevel(t) {
        Tn().setGameLevel(t), Ut();
      },
      pause() {
        Tn().pause(), Ut();
      },
      resume() {
        Tn().resume(), Ut();
      },
      doTool(t, e, n) {
        const r = Tn().doTool(t, e, n);
        return Dt(Pn), r;
      },
      loadCity(t) {
        const e = Tn().loadCity(t);
        return Ut(), Dt(Pn), e;
      },
      generateSomeRandomCity() {
        Tn().generateSomeRandomCity(), Ut(), Dt(Pn);
      },
      clearMap() {
        Tn().clearMap(), Ut(), Dt(Pn);
      },
      generateMap(t) {
        Tn().generateMap(t), Ut(), Dt(Pn);
      },
      updateMaps() {
        Tn().updateMaps(), Dt(Pn);
      },
      updateEvaluation() {
        Tn().updateEvaluation(), Dt(ao);
      },
      updateFundsFromEngine() {
        Tn().updateFunds(), Ut();
      },
      doBudget() {
        Tn().doBudget(), Ut(), C(ri, false);
      },
      setAutoBudget(t) {
        Tn().setAutoBudget(t), Ut();
      },
      bumpMap() {
        Dt(Pn);
      }
    },
    registerMapPan(t) {
      C(Eo, t, true);
    },
    registerEarthquake(t) {
      ml = t;
    },
    onCityReplaced(t) {
      return gl.add(t), () => void gl.delete(t);
    },
    onCityMessage(t) {
      return vl.add(t), () => void vl.delete(t);
    },
    shakeFor(t) {
      Dt(Pn), C(yl, {
        strength: t,
        at: performance.now()
      }, true), ml == null ? void 0 : ml(t);
    },
    registerBudgetWait(t) {
      xd = t;
    },
    get messageLog() {
      return Gr;
    },
    registerMapCamera(t) {
      Ta = t;
    },
    get mapCamera() {
      return (Ta == null ? void 0 : Ta.get()) ?? null;
    },
    setMapCamera(t) {
      Ta == null ? void 0 : Ta.set(t);
    },
    panMapTo(t, e, n = false) {
      var _a2;
      (_a2 = o(Eo)) == null ? void 0 : _a2(t, e, n);
    },
    registerSound(t) {
      Sd = t;
    },
    clearBudgetModalRequest() {
      C(ri, false);
    },
    clearZoneStatus() {
      C(lo, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return o(Vt);
    },
    get totalFunds() {
      return o(bo);
    },
    get cityYear() {
      return o(Zr);
    },
    get cityMonth() {
      return o(es);
    },
    get cityName() {
      return o(wo);
    },
    get cityFileName() {
      return o(tl);
    },
    get demandR() {
      return o(nl);
    },
    get demandC() {
      return o(rl);
    },
    get demandI() {
      return o(sl);
    },
    get gameLevel() {
      return o(_o);
    },
    get simSpeed() {
      return o(ko);
    },
    get simPasses() {
      return o(So);
    },
    get simPaused() {
      return o(ci);
    },
    get speedId() {
      return o(Sa);
    },
    get tileSet() {
      return o(xa);
    },
    get optionsRevision() {
      return o(il);
    },
    bumpOptions() {
      Dt(il);
    },
    get cityTax() {
      return o(xo);
    },
    get mapRevision() {
      return o(Pn);
    },
    get mapCameraRevision() {
      return o(ru);
    },
    bumpMapCameraRevision() {
      Dt(ru);
    },
    get mapView() {
      return o(su);
    },
    setMapView(t, e, n, r) {
      C(su, {
        x: t,
        y: e,
        w: n,
        h: r
      }, true);
    },
    get budgetRevision() {
      return o(To);
    },
    get evaluationRevision() {
      return o(ao);
    },
    get historyRevision() {
      return o(ol);
    },
    get messageIndex() {
      return o(al);
    },
    get messageX() {
      return o(ll);
    },
    get messageY() {
      return o(cl);
    },
    get messagePicture() {
      return o(ul);
    },
    get messageImportant() {
      return o(dl);
    },
    get budgetModalRequested() {
      return o(ri);
    },
    get zoneStatus() {
      return o(lo);
    },
    get cityPop() {
      return o(fl);
    },
    get cityScore() {
      return o(hl);
    },
    get cityTime() {
      return o(pl);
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
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: o(bo),
        cityYear: o(Zr),
        cityMonth: o(es),
        cityName: o(wo),
        cityFileName: o(tl),
        demandR: o(nl),
        demandC: o(rl),
        demandI: o(sl),
        gameLevel: o(_o),
        simSpeed: o(ko),
        simPasses: o(So),
        simPaused: o(ci),
        cityTax: o(xo),
        mapRevision: o(Pn),
        budgetRevision: o(To),
        evaluationRevision: o(ao),
        historyRevision: o(ol),
        messageIndex: o(al),
        messageX: o(ll),
        messageY: o(cl),
        messagePicture: o(ul),
        messageImportant: o(dl),
        budgetModalRequested: o(ri),
        zoneStatus: o(lo),
        cityPop: o(fl),
        cityScore: o(hl),
        cityTime: o(pl),
        worldWidth: ((_b2 = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = o(Vt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, vs = 1e-6;
  function Pa(t, e, n) {
    return Math.max(e, Math.min(n, t));
  }
  class Fm {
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
      this.panX = Pa(e, this.panXMin, this.panXMax), this.panY = Pa(n, this.panYMin, this.panYMax);
    }
    panBy(e, n) {
      this.panTo(this.panX + e, this.panY + n);
    }
    panToKeepWorldAtScreen(e, n) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < vs || Math.abs(this.tileWidth) < vs || Math.abs(this.tileHeight) < vs) return;
      const [s, a] = e, [c, u] = n, f = s - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), h = a - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(f, h);
    }
    zoomTo(e) {
      this.zoom = Pa(e, this.zoomMin, this.zoomMax);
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
      if (Math.abs(r) < vs || Math.abs(s) < vs || Math.abs(a) < vs) return n.fill(0), n[8] = 1, n;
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
  const Nm = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Dm(t) {
    return Nm.includes(t);
  }
  function Um(t) {
    return t ? Object.keys(t).filter((e) => !Dm(e)) : [];
  }
  function Bm(t) {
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
  function $m(t, e) {
    return Bm({
      ok: (t == null ? void 0 : t.ok) ?? true,
      space: (t == null ? void 0 : t.space) ?? "screen",
      bounds: t == null ? void 0 : t.bounds,
      points: t == null ? void 0 : t.points,
      _constraints: t == null ? void 0 : t._constraints,
      _meta: t == null ? void 0 : t._meta,
      ...Wm(t),
      ...e
    });
  }
  function Wm(t) {
    if (!t) return {};
    const e = {};
    for (const n of Um(t)) e[n] = t[n];
    return e;
  }
  function zm(t, e) {
    let n = false;
    e.frame > t.frame && (t.frame = e.frame);
    for (const r of e.removed ?? []) r in t.values && (delete t.values[r], n = true);
    for (const [r, s] of Object.entries(e.updates ?? {})) {
      const a = t.values[r];
      (!a || JSON.stringify(a) !== JSON.stringify(s)) && (t.values[r] = s, n = true);
    }
    for (const [r, s] of Object.entries(e.propUpdates ?? {})) {
      const a = $m(t.values[r], s), c = t.values[r];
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
  function Hm(t) {
    return {
      frame: 0,
      values: {}
    };
  }
  function qm(t, e, n) {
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
  class Zl {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Fm());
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
      this.canvas = e, this.context = n, this.mapData = r, this.mopData = s, this.mapWidth = a, this.mapHeight = c, this.atlasTileWidth = u, this.atlasTileHeight = f, this.tileLayers = h.map((g) => qm(g, u, f)), this.tileTextureURLs = this.tileLayers.map((g) => g.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  const Ks = 24, Vm = [
    1,
    1,
    1,
    1
  ], Ma = "", Ym = `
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
  class jm {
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
        code: Ym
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
      }), this.upload(Ma, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, n, r, s, a = 0) {
      const c = s.flatMap((m) => m.quads);
      if (!c.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        n,
        r,
        0,
        0
      ]));
      const u = new Float32Array(c.length * Ks), f = [];
      let h = 0;
      for (const m of c) {
        const _ = m.sheetUrl ?? Ma, x = this.sheet(_);
        if (typeof x == "string") continue;
        const b = _ !== Ma;
        let E = b ? m.srcX ?? 0 : 0, L = b ? m.srcY ?? 0 : 0, S = b ? m.srcW ?? x.width : 1, F = b ? m.srcH ?? x.height : 1;
        m.flipX && ([E, S] = [
          E + S,
          -S
        ]), m.flipY && ([L, F] = [
          L + F,
          -F
        ]);
        const M = m.color ?? Vm, I = h * Ks;
        u.set([
          m.x,
          m.y,
          m.w,
          m.h,
          E,
          L,
          S,
          F
        ], I), u.set(M, I + 8), u.set(m.color2 ?? M, I + 12), u.set([
          m.dash ?? 0,
          m.axis === "y" ? 1 : 0,
          m.origin ?? 0,
          m.offset ?? 0
        ], I + 16), u.set([
          m.opacity ?? 1,
          m.rotation ?? 0,
          m.pivotX ?? m.x + m.w / 2,
          m.pivotY ?? m.y + m.h / 2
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
      for (const m of f) e.setBindGroup(0, m.bindGroup), e.draw(6, m.count, 0, m.first);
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
      return n || (this.sheets.set(e, "loading"), ec(e).then(({ width: r, height: s, data: a }) => {
        var _a2;
        this.upload(e, r, s, a), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function ec(t) {
    const e = await fetch(t);
    if (!e.ok) throw new Error(`sprite sheet ${t}: ${e.status}`);
    const n = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), s = new OffscreenCanvas(n.width, n.height).getContext("2d");
    s.drawImage(n, 0, 0);
    const a = s.getImageData(0, 0, n.width, n.height);
    return Gm(a.data), {
      width: a.width,
      height: a.height,
      data: a.data
    };
  }
  function Gm(t) {
    for (let s = 3; s < t.length; s += 4) if (t[s] < 255) return;
    const [e, n, r] = [
      t[0],
      t[1],
      t[2]
    ];
    for (let s = 0; s < t.length; s += 4) t[s] === e && t[s + 1] === n && t[s + 2] === r && (t[s + 3] = 0);
  }
  function co(t) {
    return `rgba(${Math.round(t[0] * 255)},${Math.round(t[1] * 255)},${Math.round(t[2] * 255)},${t[3]})`;
  }
  function Xm(t) {
    return !t || t[0] >= 1 && t[1] >= 1 && t[2] >= 1;
  }
  class Km {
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
        e.globalAlpha = s, r.sheetUrl ? this.drawSheetQuad(e, r) : r.dash && r.color2 ? this.drawDashedQuad(e, r) : (e.fillStyle = co(r.color ?? [
          1,
          1,
          1,
          1
        ]), e.fillRect(r.x, r.y, r.w, r.h)), e.restore();
      }
    }
    drawFrames(e, n, r) {
      for (const s of n) Qm(e, s, r);
    }
    drawSheetQuad(e, n) {
      const r = this.sheet(n.sheetUrl);
      if (typeof r == "string") return;
      const s = n.srcX ?? 0, a = n.srcY ?? 0, c = n.srcW ?? r.width, u = n.srcH ?? r.height;
      let f = r, h = s, g = a;
      const v = n.color;
      if (!Xm(v)) {
        const m = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (m.width < c || m.height < u) && (m.width = Math.max(m.width, c), m.height = Math.max(m.height, u));
        const _ = m.getContext("2d");
        _.globalCompositeOperation = "copy", _.drawImage(r, s, a, c, u, 0, 0, c, u), _.globalCompositeOperation = "multiply", _.fillStyle = co([
          v[0],
          v[1],
          v[2],
          1
        ]), _.fillRect(0, 0, c, u), _.globalCompositeOperation = "destination-in", _.drawImage(r, s, a, c, u, 0, 0, c, u), _.globalCompositeOperation = "source-over", f = m, h = 0, g = 0;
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
      Jm(Math.ceil(a), h, (g, v, m) => {
        e.fillStyle = co(m), r ? e.fillRect(n.x, n.y + g, n.w, v) : e.fillRect(n.x + g, n.y, v, n.h);
      });
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), ec(e).then(({ width: r, height: s, data: a }) => {
        var _a2;
        const c = document.createElement("canvas");
        c.width = r, c.height = s, c.getContext("2d").putImageData(new ImageData(a, r, s), 0, 0), this.sheets.set(e, c), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  function Jm(t, e, n) {
    let r = 0;
    for (; r < t; ) {
      const s = e(r);
      let a = r + 1;
      for (; a < t && e(a) === s; ) a++;
      n(r, a - r, s), r = a;
    }
  }
  function Qm(t, e, n) {
    const { l: r, t: s, r: a, b: c } = e, u = e.inner, f = e.code, h = e.outer, g = u + f + h;
    if (g <= 0) return;
    const v = u + f, m = r - v, _ = s - v, x = a + v, b = c + v, E = x - m, L = b - _, S = (e.march ?? 0) * n, F = (z, $) => {
      const ue = z + 0.5, me = $ + 0.5, Se = Math.floor(Math.max(r - ue, ue - a, s - me, me - c));
      if (Se < 0 || Se >= g) return null;
      const ee = me < s, de = me > c, J = !ee && !de && ue < r, Y = ee || J;
      if (Se < u) return Y ? e.innerTL : e.innerBR;
      if (Se < v) {
        if (e.dash <= 0) return e.code1;
        let we;
        ee ? we = ue - m : !J && !de ? we = E + (me - _) : de ? we = E + L + (x - ue) : we = 2 * E + L + (b - me);
        const Z = Math.floor((we - S) / e.dash);
        return Z - 2 * Math.floor(Z / 2) > 0.5 ? e.code2 : e.code1;
      }
      return Y ? e.outerTL : e.outerBR;
    }, M = (z, $, ue, me, Se) => {
      !me || me[3] <= 0 || (t.fillStyle = co(me), Se ? t.fillRect(z, $, 1, ue) : t.fillRect(z, $, ue, 1));
    }, I = (z) => {
      const $ = r - g;
      let ue = 0;
      const me = a - r + 2 * g;
      for (; ue < me; ) {
        const Se = F($ + ue, z);
        let ee = ue + 1;
        for (; ee < me && F($ + ee, z) === Se; ) ee++;
        M($ + ue, z, ee - ue, Se, false), ue = ee;
      }
    };
    for (let z = s - g; z < s; z++) I(z);
    for (let z = c; z < c + g; z++) I(z);
    const N = (z) => {
      let $ = 0;
      const ue = c - s;
      for (; $ < ue; ) {
        const me = F(z, s + $);
        let Se = $ + 1;
        for (; Se < ue && F(z, s + Se) === me; ) Se++;
        M(z, s + $, Se - $, me, true), $ = Se;
      }
    };
    for (let z = r - g; z < r; z++) N(z);
    for (let z = a; z < a + g; z++) N(z);
  }
  function tc() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: um,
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
  const Zm = 0.6;
  function Ho(t, e) {
    return t.cursorScale !== "auto" ? Math.max(1, Math.round(t.cursorScale)) : hm(e.devicePixelsPerTile(), t.cursorSteps);
  }
  function nc(t) {
    return t.show.tileCursors && t.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function rc(t, e, n) {
    if (!t.show.tileCursors) return [];
    const r = tu[t.palette] ?? tu.x11, s = Ho(t, e), a = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * n / Zm);
    return t.tileCursors.map((u) => {
      const [f, h] = e.worldTileToDevice(u.tileX, u.tileY), [g, v] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), m = s + Math.round((u.throb ?? 0) * s * c), _ = dm(u, r, a.look ?? "bevel");
      return {
        l: qi(f),
        t: qi(h),
        r: qi(g),
        b: qi(v),
        inner: (a.inner ?? 1) * m,
        code: (a.color ?? 1) * m,
        outer: (a.outer ?? 1) * m,
        dash: _.dashed ? (a.dash ?? 4) * s : 0,
        march: (u.march ?? 0) * s,
        ..._
      };
    });
  }
  function sc(t, e) {
    if (!t.show.pointers) return [];
    const n = t.pointerScale === "auto" ? Math.max(1, Math.round(e.backingStoreScale())) : t.pointerScale;
    return t.pointers.flatMap((r) => fm(r, n));
  }
  class Ed extends Zl {
    constructor() {
      super();
      __publicField(this, "atlases", []);
      __publicField(this, "overlayCanvas", new Km());
      __publicField(this, "drawnTiles", null);
      __publicField(this, "drawnKey", "");
      __publicField(this, "drawnAtlas", null);
      __publicField(this, "drawnMap", null);
      __publicField(this, "drawnMop", null);
      __publicField(this, "overlays", tc());
      __publicField(this, "onNeedsRender", null);
      this.overlayCanvas.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      };
    }
    cursorUnit() {
      return Ho(this.overlays, this);
    }
    animating() {
      return nc(this.overlays);
    }
    async initialize(e, n, r, s, a, c, u, f, h) {
      await super.initialize(e, n, r, s, a, c, u, f, h), this.context = n, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((g) => g.url ? eg(g) : null));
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
      ].join(","), r = !ou(this.drawnMap, this.mapData) || !ou(this.drawnMop, this.mopData);
      if (!this.drawnTiles || n !== this.drawnKey || e !== this.drawnAtlas || r) {
        const s = pm({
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
        const a = mm(s, this.mapData, e, this.mopData), c = new Uint8ClampedArray(a.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
        u.width = a.width, u.height = a.height, u.getContext("2d").putImageData(new ImageData(c, a.width, a.height), 0, 0), this.drawnKey = n, this.drawnAtlas = e, this.drawnMap = au(this.drawnMap, this.mapData), this.drawnMop = au(this.drawnMop, this.mopData);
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
      this.overlayCanvas.drawFrames(e, rc(n, this, r), r), this.overlayCanvas.drawQuads(e, sc(n, this)), e.restore();
    }
  }
  function ou(t, e) {
    if (!t || !e || t.length !== e.length) return false;
    for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return false;
    return true;
  }
  function au(t, e) {
    return e ? ((!t || t.length !== e.length) && (t = new Uint16Array(e.length)), t.set(e), t) : null;
  }
  async function eg(t) {
    const e = await tg(t.url), n = document.createElement("canvas");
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
  function tg(t) {
    return new Promise((e, n) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => n(new Error(`Failed to load tile atlas: ${t}`)), r.src = t;
    });
  }
  const ng = `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`, rg = `#version 300 es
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
}`, sg = `#version 300 es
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
${ng}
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
}`, ig = `#version 300 es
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
}`, og = `#version 300 es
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
}`, ag = `#version 300 es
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
}`, lg = `#version 300 es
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
}`, Js = 24, Yi = 36, cg = [
    1,
    1,
    1,
    1
  ], Ca = "";
  function ug(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, s = t.atlasHeight ?? n - t.atlasY, a = Math.max(1, Math.floor(r / t.strideX)), c = Math.max(1, Math.floor(s / t.strideY)), u = a * c, f = t.tileCount ?? u, h = t.tilesPerSet ?? f, g = t.rowsPerSet ?? Math.max(1, Math.ceil(h / a)), v = Math.max(1, Math.floor(s / (g * t.strideY)));
    return {
      tilesPerRow: a,
      tilesPerSet: h,
      rowsPerSet: g,
      setsPerTexture: v,
      tileCount: f
    };
  }
  const dg = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  };
  class Ad extends Zl {
    constructor() {
      super(...arguments);
      __publicField(this, "dither", true);
      __publicField(this, "ditherFrame", 0);
      __publicField(this, "overlays", tc());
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
    }
    async initialize(e, n, r, s, a, c, u, f, h) {
      await super.initialize(e, n, r, s, a, c, u, f, h), this.context = n, this.gl = n, this.zoom = 1, this.tileImages = await Promise.all(this.tileLayers.map((g) => g.url ? fg(g.url) : null)), this.createResources(), e.addEventListener("webglcontextlost", (g) => {
        g.preventDefault(), this.lost = true;
      }), e.addEventListener("webglcontextrestored", () => {
        var _a2;
        this.lost = false, this.sheets = /* @__PURE__ */ new Map(), this.createResources(), (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      });
    }
    cursorUnit() {
      return Ho(this.overlays, this);
    }
    animating() {
      return nc(this.overlays);
    }
    render() {
      const e = this.gl;
      if (!e || !this.canvas || !this.tileProgram || !this.mapTexture || !this.mopTexture) throw new Error("WebGLTileRenderer is not initialized.");
      if (this.lost || e.isContextLost()) return;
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
      this.drawFrames(rc(h, this, g), r, s, g), this.drawQuads(sc(h, this), r, s), e.bindVertexArray(null);
    }
    createResources() {
      const e = this.gl;
      e.pixelStorei(e.UNPACK_ALIGNMENT, 1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.tileProgram = Ra(e, rg, sg), this.quadProgram = Ra(e, ig, og), this.frameProgram = Ra(e, ag, lg), this.vao = e.createVertexArray(), [this.quadVao, this.quadBuffer] = cu(e, Js / 4), [this.frameVao, this.frameBuffer] = cu(e, Yi / 4), this.mapTexture = this.createMapTexture(), this.mopTexture = this.createMapTexture(), this.tileLayersGl = this.tileLayers.map((n, r) => {
        const s = this.tileImages[r];
        return s ? {
          layer: n,
          texture: La(e, s),
          width: s.width,
          height: s.height,
          info: ug(n, s.width, s.height)
        } : null;
      }), this.sheets.set(Ca, {
        texture: La(e, new Uint8Array([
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
        const g = h.sheetUrl ?? Ca, v = this.sheet(g);
        if (typeof v == "string") continue;
        const m = g !== Ca;
        let _ = m ? h.srcX ?? 0 : 0, x = m ? h.srcY ?? 0 : 0, b = m ? h.srcW ?? v.width : 1, E = m ? h.srcH ?? v.height : 1;
        h.flipX && ([_, b] = [
          _ + b,
          -b
        ]), h.flipY && ([x, E] = [
          x + E,
          -E
        ]);
        const L = h.color ?? cg, S = f * Js;
        c.set([
          h.x,
          h.y,
          h.w,
          h.h,
          _,
          x,
          b,
          E
        ], S), c.set(L, S + 8), c.set(h.color2 ?? L, S + 12), c.set([
          h.dash ?? 0,
          h.axis === "y" ? 1 : 0,
          h.origin ?? 0,
          h.offset ?? 0
        ], S + 16), c.set([
          h.opacity ?? 1,
          h.rotation ?? 0,
          h.pivotX ?? h.x + h.w / 2,
          h.pivotY ?? h.y + h.h / 2
        ], S + 20);
        const F = u[u.length - 1];
        F && F.texture === v.texture ? F.count++ : u.push({
          texture: v.texture,
          first: f,
          count: 1
        }), f++;
      }
      if (f) {
        s.useProgram(a.program), s.uniform4f(a.uniforms.u_size, n, r, 0, 0), s.uniform1i(a.uniforms.u_sheet, 0), s.bindVertexArray(this.quadVao), s.bindBuffer(s.ARRAY_BUFFER, this.quadBuffer), s.bufferData(s.ARRAY_BUFFER, c.subarray(0, f * Js), s.STREAM_DRAW), s.activeTexture(s.TEXTURE0);
        for (const h of u) s.bindTexture(s.TEXTURE_2D, h.texture), uu(s, Js / 4, h.first), s.drawArraysInstanced(s.TRIANGLES, 0, 6, h.count);
      }
    }
    drawFrames(e, n, r, s) {
      if (!e.length) return;
      const a = this.gl, c = this.frameProgram, u = new Float32Array(e.length * Yi);
      e.forEach((f, h) => {
        const g = h * Yi;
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
      }), a.useProgram(c.program), a.uniform4f(c.uniforms.u_size, n, r, s, 0), a.bindVertexArray(this.frameVao), a.bindBuffer(a.ARRAY_BUFFER, this.frameBuffer), a.bufferData(a.ARRAY_BUFFER, u, a.STREAM_DRAW), uu(a, Yi / 4, 0), a.drawArraysInstanced(a.TRIANGLES, 0, 6, e.length);
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), ec(e).then(({ width: r, height: s, data: a }) => {
        var _a2;
        !this.gl || this.gl.isContextLost() || (this.sheets.set(e, {
          texture: La(this.gl, new Uint8Array(a.buffer, a.byteOffset, a.byteLength), r, s),
          width: r,
          height: s
        }), (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this));
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  function lu(t, e, n) {
    const r = t.createShader(e);
    if (t.shaderSource(r, n), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS) && !t.isContextLost()) throw new Error(`WebGLTileRenderer: shader: ${t.getShaderInfoLog(r)}`);
    return r;
  }
  function Ra(t, e, n) {
    const r = t.createProgram();
    if (t.attachShader(r, lu(t, t.VERTEX_SHADER, e)), t.attachShader(r, lu(t, t.FRAGMENT_SHADER, n)), t.linkProgram(r), !t.getProgramParameter(r, t.LINK_STATUS) && !t.isContextLost()) throw new Error(`WebGLTileRenderer: program: ${t.getProgramInfoLog(r)}`);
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
  function cu(t, e) {
    const n = t.createVertexArray(), r = t.createBuffer();
    t.bindVertexArray(n), t.bindBuffer(t.ARRAY_BUFFER, r);
    for (let s = 0; s < e; s++) t.enableVertexAttribArray(s), t.vertexAttribPointer(s, 4, t.FLOAT, false, e * 16, s * 16), t.vertexAttribDivisor(s, 1);
    return t.bindVertexArray(null), [
      n,
      r
    ];
  }
  function uu(t, e, n) {
    const r = e * 16;
    for (let s = 0; s < e; s++) t.vertexAttribPointer(s, 4, t.FLOAT, false, r, n * r + s * 16);
  }
  function La(t, e, n, r) {
    const s = t.createTexture();
    return t.bindTexture(t.TEXTURE_2D, s), e instanceof Uint8Array ? t.texImage2D(t.TEXTURE_2D, 0, t.RGBA8, n, r, 0, t.RGBA, t.UNSIGNED_BYTE, e) : t.texImage2D(t.TEXTURE_2D, 0, t.RGBA8, t.RGBA, t.UNSIGNED_BYTE, e), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), s;
  }
  async function fg(t) {
    const e = await new Promise((n, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => n(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), s.src = t;
    });
    return createImageBitmap(e, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    });
  }
  const Pd = 9, Ia = Pd * 4, hg = `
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
  class pg {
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
        code: hg
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Ia * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Pd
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
      const c = new Float32Array(a.length * Ia);
      a.forEach((f, h) => {
        const g = h * Ia;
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
  function mg(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, s = t.atlasHeight ?? n - t.atlasY, a = Math.max(1, Math.floor(r / t.strideX)), c = Math.max(1, Math.floor(s / t.strideY)), u = a * c, f = t.tileCount ?? u, h = t.tilesPerSet ?? f, g = t.rowsPerSet ?? Math.max(1, Math.ceil(h / a)), v = Math.max(1, Math.floor(s / (g * t.strideY)));
    return {
      tilesPerRow: a,
      tilesPerSet: h,
      rowsPerSet: g,
      setsPerTexture: v,
      tileCount: f
    };
  }
  class bl extends Zl {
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
      __publicField(this, "overlays", tc());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
    }
    async initialize(e, n, r, s, a, c, u, f, h) {
      await super.initialize(e, n, r, s, a, c, u, f, h), this.zoom = 1;
      const g = navigator.gpu;
      if (!g) throw new Error("WebGPU is not available in this browser.");
      const v = await g.requestAdapter();
      if (!v) throw new Error("WebGPU adapter unavailable.");
      this.device = await v.requestDevice(), this.device.addEventListener("uncapturederror", (m) => {
        var _a2;
        this.failure === null && (this.failure = m.error.message || "WebGPU error", (_a2 = this.onFailure) == null ? void 0 : _a2.call(this, this.failure));
      }), this.presentationFormat = g.getPreferredCanvasFormat(), this.context = n, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new jm(this.device, this.presentationFormat), this.frameGpu = new pg(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((m) => m.url ? this.loadTileLayer(m) : null));
    }
    render() {
      var _a2, _b2, _c2;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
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
      (_b2 = this.frameGpu) == null ? void 0 : _b2.encode(a, u, f, h, rc(c, this, h)), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(a, u, f, [
        {
          name: "pointers",
          quads: sc(c, this)
        }
      ], 1), a.end(), this.device.queue.submit([
        s.finish()
      ]);
    }
    cursorUnit() {
      return Ho(this.overlays, this);
    }
    animating() {
      return nc(this.overlays);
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
      const a = gg(r * 2, 256), c = new Uint8Array(a * s), u = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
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
      const n = await vg(e.url), r = this.device.createTexture({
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
        info: mg(e, n.width, n.height)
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
  function gg(t, e) {
    return Math.ceil(t / e) * e;
  }
  async function vg(t) {
    const e = await new Promise((n, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => n(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), s.src = t;
    });
    return createImageBitmap(e);
  }
  const Md = [
    "webgpu",
    "webgl",
    "canvas"
  ];
  function Cd(t, e = {}) {
    const n = e.prefer ?? Md;
    for (const r of n) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const s = t.getContext("webgpu");
        if (s) return {
          backend: "webgpu",
          renderer: new bl(),
          context: s,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const s = t.getContext("webgl2", dg);
        if (s) return {
          backend: "webgl",
          renderer: new Ad(),
          context: s,
          webglContext: s
        };
      }
      if (r === "canvas") {
        const s = t.getContext("2d");
        if (s) return {
          backend: "canvas",
          renderer: new Ed(),
          context: s,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Rd = X(Ot([])), Ld = X(Ot([]));
  function yg(t) {
    C(Ld, t, true);
  }
  function bg(t) {
    C(Rd, t, true);
  }
  function bi() {
    return [
      ...o(Ld),
      ...o(Rd)
    ].sort((t, e) => (t.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const wg = [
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
  function _g(t, e) {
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
  const qo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function kg(t, e) {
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
  function Sg(t, e = qo) {
    if (e.rampMs <= 0) return 1;
    const n = kg(t / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * n;
  }
  const xg = {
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
  function Tg(t, e, n, r = qo) {
    const s = Sg(e, r), a = r.fullSpeedScreenPxPerSec * s, [c, u] = xg[t];
    return {
      screenDx: c * a * n,
      screenDy: u * a * n
    };
  }
  function Eg(t, e, n = qo) {
    let r = 0, s = 0;
    for (const a of Object.keys(t)) {
      const c = t[a];
      if (c == null) continue;
      const u = Tg(a, c, e, n);
      r += u.screenDx, s += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: s
    };
  }
  function Ag(t, e, n, r = 1, s = 1) {
    const a = t.worldTileToScreenRect(e, n, r, s);
    return {
      x: a.x,
      y: a.y,
      w: a.w,
      h: a.h
    };
  }
  const Pg = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (t) => t * t
  };
  function ji(t, e) {
    return t >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - t) / e.edgePx)));
  }
  function Mg(t, e, n, r, s = Pg) {
    const a = (ji(n - t, s) - ji(t, s)) * s.maxVelocityPxPerSec, c = (ji(r - e, s) - ji(e, s)) * s.maxVelocityPxPerSec;
    return {
      vx: a,
      vy: c
    };
  }
  class Id {
    constructor(e) {
      this.urlOf = e, this.context = null, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0, this.sounding = /* @__PURE__ */ new Set(), this.hushes = 0;
    }
    unlock() {
      typeof AudioContext > "u" || (this.context ?? (this.context = new AudioContext()), this.context.state === "suspended" && this.context.resume());
    }
    buffer(e) {
      let n = this.buffers.get(e);
      if (!n) {
        const r = this.context;
        n = fetch(this.urlOf(e)).then((s) => s.ok ? s.arrayBuffer() : Promise.reject(new Error(String(s.status)))).then((s) => r.decodeAudioData(s)).catch(() => null), this.buffers.set(e, n);
      }
      return n;
    }
    play(e, n = {}) {
      if (!this.enabled || !this.context || this.context.state !== "running") return Promise.resolve(false);
      const r = this.context, s = n.cut ? ++this.cutAsked : 0, a = this.hushes;
      return n.cut && this.stopCut(), this.buffer(e).then((c) => {
        if (!c || n.cut && s !== this.cutAsked || a !== this.hushes) return false;
        const u = r.createBufferSource();
        u.buffer = c, u.playbackRate.value = n.speed ?? 1;
        const f = r.createGain();
        return f.gain.value = Math.max(0, Math.min(1, (n.volume ?? 1) * this.volume)), u.connect(f).connect(r.destination), u.start(), this.sounding.add(u), u.onended = () => this.sounding.delete(u), n.cut && (this.cutSource = u), true;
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
  const wl = "cabinet-voice", du = [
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
  ], fu = [
    ...du.map((t) => new RegExp(`^${t} \\((Premium|Enhanced)\\)`)),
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
    ...du.map((t) => new RegExp(`^${t}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Cg = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, hu = (t) => {
    const e = fu.findIndex((r) => r.test(t.name)), n = e < 0 ? fu.length + (Cg.test(t.name) ? 1 : 0) : e;
    return (t.localService === false ? 1e3 : 0) + n;
  }, pu = [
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
  ], _l = "cabinet-voice-you", ss = {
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
  }, Mt = Ot({
    name: "",
    you: "",
    voices: [],
    volume: ss.volume.normal,
    rate: ss.rate.normal,
    pitch: ss.pitch.normal
  });
  let mu = false;
  function gu() {
    var _a2;
    const t = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Mt.voices = t.filter((e) => /^en\b/i.test(e.lang)).sort((e, n) => hu(e) - hu(n) || e.name.localeCompare(n.name));
  }
  function Hr() {
    if (!(mu || typeof window > "u" || !globalThis.speechSynthesis)) {
      mu = true, Mt.name = localStorage.getItem(wl) ?? "", Mt.you = localStorage.getItem(_l) ?? "";
      for (const [t, e] of Object.entries(ss)) {
        const n = Number(localStorage.getItem(e.key) ?? NaN);
        Mt[t] = Number.isFinite(n) ? Math.min(e.max, Math.max(e.min, n)) : e.normal;
      }
      gu(), speechSynthesis.addEventListener("voiceschanged", gu);
    }
  }
  function vu(t, e) {
    const n = ss[t];
    Mt[t] = Math.min(n.max, Math.max(n.min, e)), Mt[t] === n.normal ? localStorage.removeItem(n.key) : localStorage.setItem(n.key, String(Mt[t]));
  }
  function Rg() {
    return Hr(), {
      volume: Mt.volume,
      rate: Mt.rate,
      pitch: Mt.pitch
    };
  }
  function Lg(t) {
    Mt.name = t, t ? localStorage.setItem(wl, t) : localStorage.removeItem(wl);
  }
  function kl() {
    return Hr(), Mt.voices.find((t) => t.name === Mt.name) ?? Mt.voices[0] ?? null;
  }
  function yu() {
    return Hr(), Mt.voices.find((t) => t.localService !== false) ?? null;
  }
  const Ig = () => {
    var _a2;
    return ((_a2 = Mt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, Og = () => {
    var _a2;
    return ((_a2 = Od()) == null ? void 0 : _a2.name) ?? "";
  };
  function Fg(t) {
    Mt.you = t, t ? localStorage.setItem(_l, t) : localStorage.removeItem(_l);
  }
  function Od() {
    var _a2;
    Hr();
    const t = (_a2 = kl()) == null ? void 0 : _a2.name, e = Mt.voices.filter((r) => r.name !== t), n = (r) => {
      const s = pu.findIndex((a) => a.test(r.name));
      return s < 0 ? pu.length : s;
    };
    return [
      ...e
    ].sort((r, s) => n(r) - n(s))[0] ?? kl();
  }
  function Ng() {
    return Hr(), Mt.voices.find((t) => t.name === Mt.you) ?? Od();
  }
  function wi(t, e = kl()) {
    const n = new SpeechSynthesisUtterance(t);
    return e && (n.voice = e, n.lang = e.lang), Object.assign(n, Rg()), n;
  }
  const Dg = (t) => wi(t, Ng()), ic = [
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
  ], oc = ic.flatMap((t) => t.tools), Ei = Object.fromEntries(oc.map((t) => [
    t.id,
    t
  ])), Ug = Object.fromEntries(oc.filter((t) => t.shortcut && !t.disabled).map((t) => [
    t.shortcut.toLowerCase(),
    t.id
  ]));
  function ac(t) {
    return "$" + t.cost.toLocaleString("en-US");
  }
  function Fd(t) {
    return `${t.label} ${ac(t)}`;
  }
  function Bg(t, e) {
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
  const Nd = {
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
  }, $g = {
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
  function Wg(t, e, n, r) {
    const s = $g[t];
    if (!s) return false;
    const a = Ao(e, n, t);
    for (let c = a.y; c < a.y + a.h; c++) for (let u = a.x; u < a.x + a.w; u++) {
      const f = r(u, c);
      if (f !== null && f >= s[0] && f <= s[1]) return true;
    }
    return false;
  }
  const zg = (t) => Nd[t] ?? 1;
  function Ao(t, e, n) {
    const r = Nd[n];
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
  function Hg(t, e, n = false) {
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
  function qg(t, e, n, r, s = false) {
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
  const Dd = "micropolis-sound";
  function Vg() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Dd)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...t,
        ...e
      };
    } catch {
      return t;
    }
  }
  const Bt = Ot(Vg()), Vn = new Id((t) => Hn(`/sounds/${t}.mp3`)), Ns = new Id((t) => Hn(`/sounds/${t}.mp3`)), Yg = {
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
  }, jg = {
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
  function Gg(t) {
    return jg[t] ?? null;
  }
  const lc = (t) => `tools.${t}.label`;
  function Xg(t) {
    return typeof t.action == "string" && t.action in Ei ? lc(t.action) : t.submenu && t.label ? `pies.${t.label.toLowerCase()}.label` : null;
  }
  const mr = Ot({
    last: ""
  });
  function Kg() {
    if (!Bt.speech) {
      mr.last = "Speech is off";
      return;
    }
    if (Bt.speechSource === "synth" && !globalThis.speechSynthesis) {
      mr.last = "This browser has no speech synthesizer";
      return;
    }
    mr.last = "Trying\u2026", Er = {
      token: "",
      at: 0,
      heard: false
    }, cc(lc("road"), "Road"), setTimeout(() => {
      mr.last === "Trying\u2026" && (mr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Er = {
    token: "",
    at: 0,
    heard: false
  };
  const Jg = 2e3;
  function cc(t, e, n = 1) {
    if (!Bt.speech || !e) return;
    Ns.stopCut();
    const r = {
      token: t ?? e,
      at: performance.now(),
      heard: false
    };
    Er = r;
    const s = Bt.speechSource === "custom" && t ? Gg(t) : null;
    if (!s) return Sl(e, n, r);
    Ud(), Ns.play(s, {
      cut: true,
      volume: Mt.volume * n
    }).then((a) => {
      Er === r && (a ? (r.heard = true, mr.last = `Recording said "${e}"`) : Sl(e, n, r));
    });
  }
  function Ud() {
    const t = globalThis.speechSynthesis;
    return !t || !(t.speaking || t.pending) ? false : (t.cancel(), true);
  }
  function Sl(t, e, n) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const s = (a = false) => {
      if (Er !== n) return;
      const c = a ? wi(t, yu() ?? void 0) : wi(t);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        n.heard = true, mr.last = `Synthesizer said "${t}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (mr.last = `Synthesizer could not say "${t}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(c), !a && c.voice && c.voice.localService === false && yu() && setTimeout(() => {
        Er !== n || n.heard || (r.cancel(), setTimeout(() => s(true), 30));
      }, 1e3);
    };
    Ud() ? setTimeout(() => s(), 30) : s();
  }
  function Bd() {
    var _a2;
    Vn.enabled = Bt.effects, Vn.volume = Bt.volume, Ns.enabled = Bt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Dd, JSON.stringify(Bt));
    } catch {
    }
  }
  function Yr(t) {
    var _a2;
    Object.assign(Bt, t), Bd(), (t.speech === false || t.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Ns.stopCut());
  }
  function Qg() {
    Bd(), Hr();
    const t = () => {
      Vn.unlock(), Ns.unlock();
    };
    return addEventListener("pointerdown", t, {
      capture: true
    }), addEventListener("keydown", t, {
      capture: true
    }), Q.registerSound((e, n) => {
      Vn.play(n.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", t, {
        capture: true
      }), removeEventListener("keydown", t, {
        capture: true
      }), Q.registerSound(null);
    };
  }
  function Zg(t) {
    const e = Yg[t];
    e && Vn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function ev(t) {
    var _a2;
    const e = lc(t);
    Er.token === e && Er.heard && performance.now() - Er.at < Jg || cc(e, ((_a2 = Ei[t]) == null ? void 0 : _a2.label) ?? t);
  }
  const bu = 0.6, tv = 1.8;
  function $d() {
    if (!Bt.sorry) {
      Vn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const t = bu * (tv / bu) ** Math.random();
    Vn.play("Sorry", {
      speed: t
    });
  }
  function Po(t) {
    if (!t) return;
    if (!Bt.speech) {
      Vn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = t.label ?? "";
    cc(Xg(t), t.submenu && e ? `${e}?` : e, t.disabled ? Bt.disabledVolume : 1);
  }
  function nv() {
    const t = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Er = t, Ns.stopCut(), Sl("Thank you!", 1, t);
  }
  function rv() {
    Vn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function Mo() {
    Vn.play("bop", {
      volume: 0.6
    });
  }
  function Co() {
    Vn.play("oop", {
      volume: 0.8
    });
  }
  function sv(t) {
    t <= 0.02 || Vn.play("ExplosionLow", {
      volume: Math.min(1, t),
      speed: 0.55 + 0.25 * t
    });
  }
  function iv() {
    Vn.stopAll();
  }
  function ov(t, e, n = 1) {
    const [r, s] = t, [a, c] = e, u = a - r, f = c - s;
    if (u === 0 && f === 0) return [];
    const h = [];
    if (n <= 1) {
      let v = r, m = s;
      const _ = Math.sign(u), x = Math.sign(f), b = Math.abs(u), E = Math.abs(f);
      let L = 0, S = 0;
      for (; L < b || S < E; ) S >= E || L < b && (L + 0.5) / b < (S + 0.5) / E ? (v += _, L++) : (m += x, S++), h.push([
        v,
        m
      ]);
      return h;
    }
    const g = Math.ceil(Math.max(Math.abs(u), Math.abs(f)) / n);
    for (let v = 1; v <= g; v++) {
      const m = v / g, _ = [
        Math.round(r + u * m),
        Math.round(s + f * m)
      ], x = h[h.length - 1];
      (!x || x[0] !== _[0] || x[1] !== _[1]) && h.push(_);
    }
    return h;
  }
  const Gi = {
    webgpu: "WebGPU",
    webgl: "WebGL 2",
    canvas: "Canvas 2D"
  }, wu = {
    webgpu: "webgpu",
    webgl: "webgl",
    canvas: "canvas2d"
  };
  class av {
    constructor() {
      __privateAdd(this, _e, X(null));
      __privateAdd(this, _t, X(false));
    }
    get backend() {
      return o(__privateGet(this, _e));
    }
    set backend(e) {
      C(__privateGet(this, _e), e, true);
    }
    get forced() {
      return o(__privateGet(this, _t));
    }
    set forced(e) {
      C(__privateGet(this, _t), e, true);
    }
  }
  _e = new WeakMap();
  _t = new WeakMap();
  const ui = new av(), uc = "smoke-puff", lv = 1, cv = "airplane", uv = 3, dv = "x11-sprite-plane.png", fv = 48, hv = 48, pv = {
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
  }, mv = [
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
  ], gv = {
    schema_version: lv,
    id: cv,
    engineType: uv,
    sheet: dv,
    frameWidth: fv,
    frameHeight: hv,
    defaultMeasurements: pv,
    frames: mv
  }, vv = 1, yv = "helicopter", bv = 2, wv = "x11-sprite-chopper.png", _v = 32, kv = 32, Sv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, xv = [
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
  ], Tv = {
    schema_version: vv,
    id: yv,
    engineType: bv,
    sheet: wv,
    frameWidth: _v,
    frameHeight: kv,
    defaultMeasurements: Sv,
    frames: xv
  }, Ev = 1, Av = "train", Pv = 1, Mv = "x11-sprite-train.png", Cv = 32, Rv = 32, Lv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Iv = [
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
  ], Ov = {
    schema_version: Ev,
    id: Av,
    engineType: Pv,
    sheet: Mv,
    frameWidth: Cv,
    frameHeight: Rv,
    defaultMeasurements: Lv,
    frames: Iv
  }, Fv = 1, Nv = "ship", Dv = 4, Uv = "x11-sprite-ship.png", Bv = 48, $v = 48, Wv = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, zv = [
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
  ], Hv = {
    schema_version: Fv,
    id: Nv,
    engineType: Dv,
    sheet: Uv,
    frameWidth: Bv,
    frameHeight: $v,
    defaultMeasurements: Wv,
    frames: zv
  }, qv = 1, Vv = "monster", Yv = 5, jv = "x11-sprite-monster.png", Gv = 48, Xv = 48, Kv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Jv = [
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
  ], Qv = {
    schema_version: qv,
    id: Vv,
    engineType: Yv,
    sheet: jv,
    frameWidth: Gv,
    frameHeight: Xv,
    defaultMeasurements: Kv,
    frames: Jv
  }, Zv = 1, ey = "tornado", ty = 6, ny = "x11-sprite-tornado.png", ry = 48, sy = 48, iy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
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
    }
  ], ay = {
    schema_version: Zv,
    id: ey,
    engineType: ty,
    sheet: ny,
    frameWidth: ry,
    frameHeight: sy,
    defaultMeasurements: iy,
    frames: oy
  }, ly = 1, cy = "explosion", uy = 7, dy = "x11-sprite-explode.png", fy = 48, hy = 48, py = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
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
  ], gy = {
    schema_version: ly,
    id: cy,
    engineType: uy,
    sheet: dy,
    frameWidth: fy,
    frameHeight: hy,
    defaultMeasurements: py,
    frames: my
  }, vy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", yy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", by = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", wy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", _y = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, ky = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Sy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", xy = {
    "x11-sprite-plane.png": vy,
    "x11-sprite-chopper.png": yy,
    "x11-sprite-train.png": by,
    "x11-sprite-ship.png": wy,
    "x11-sprite-monster.png": _y,
    "x11-sprite-tornado.png": ky,
    "x11-sprite-explode.png": Sy
  }, Wd = [
    gv,
    Tv,
    Ov,
    Hv,
    Qv,
    ay,
    gy
  ];
  function Ty(t) {
    const e = t.sheet ? xy[t.sheet] ?? t.sheet : "";
    return {
      ...t,
      sheetUrl: e
    };
  }
  const Ey = Wd.map(Ty), Ay = Object.fromEntries(Wd.filter((t) => t.engineType != null).map((t) => [
    t.engineType,
    t.id
  ]));
  function zd(t, e) {
    return t !== "classic" ? null : Ey.find((n) => n.id === e) ?? null;
  }
  function Py(t, e) {
    const n = Ay[e];
    return n ? zd(t, n) : null;
  }
  function My() {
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
  function Cy(t) {
    return t.zoom * t.tileWidth;
  }
  function Ry(t) {
    return t.zoom * t.tileHeight;
  }
  function Ly(t, e) {
    return t.frames.find((n) => n.index === e) ?? t.frames[0];
  }
  function Oa(t, e) {
    const n = Ly(t, e);
    return {
      ...t.defaultMeasurements,
      ...n == null ? void 0 : n.measurements
    };
  }
  function Vo(t, e) {
    return e === uc ? My() : zd(t, e);
  }
  function Iy(t, e) {
    var _a2, _b2;
    const n = Vo(e.packId, e.manifestId);
    if (!n) return null;
    const r = Cy(t), s = Ry(t), a = e.xHot ?? ((_a2 = Oa(n, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = Oa(n, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, f = n.frameWidth * r * u, h = n.frameHeight * s * u, [g, v] = t.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), m = {
      x: g - a * r * u,
      y: v - c * s * u,
      w: f,
      h
    }, _ = Oa(n, e.frame), x = Object.entries(_).map(([b, E]) => ({
      id: b,
      x: m.x + E.x * r * u,
      y: m.y + E.y * s * u
    }));
    return {
      bounds: m,
      attachments: x
    };
  }
  function Oy(t, e) {
    const n = /^#([0-9a-f]{6})$/i.exec(t ?? "#ffffff"), r = n ? parseInt(n[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Fy(t, e) {
    var _a2, _b2;
    const n = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const s of t) {
      const a = Vo(s.packId, s.manifestId);
      if (!a) continue;
      const c = a.frames.find((L) => L.index === s.frame) ?? a.frames[0], u = {
        ...a.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, f = s.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, h = s.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, g = n * (s.scale ?? 1), [v, m] = e.worldPixelToDevice(s.worldX, s.worldY), _ = v - f * g, x = m - h * g, b = a.frameWidth * g, E = a.frameHeight * g;
      if (s.manifestId === uc) {
        r.push({
          x: Math.round(_ + b / 4),
          y: Math.round(x + E / 4),
          w: Math.round(b / 2),
          h: Math.round(E / 2),
          color: Oy(s.tint, s.opacity ?? 0.7)
        });
        continue;
      }
      !a.sheetUrl || !c || r.push({
        sheetUrl: a.sheetUrl,
        x: Math.round(_),
        y: Math.round(x),
        w: Math.round(b),
        h: Math.round(E),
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
  const Ny = (t) => t.flag === true || t.type === "boolean";
  function Dy(t, e = []) {
    const n = (r) => {
      const s = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), a = Ny(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${s}` : s;
      return r.optional ? `[${a}]` : a;
    };
    return [
      t,
      ...e.map(n)
    ].join(" ");
  }
  function Uy(t) {
    const e = t.startsWith("$") ? /^\$[0-9a-f]+$/i.test(t) ? parseInt(t.slice(1), 16) : NaN : t.trim() === "" ? NaN : Number(t);
    if (!Number.isFinite(e)) throw new Error(`${t} is not a number`);
    return e;
  }
  function By(t, e, n = {}) {
    const r = {};
    for (const s of Object.keys(n)) if (!e.some((a) => a.name === s)) throw new Error(`${t} has no ${s}`);
    for (const s of e) {
      const a = n[s.name];
      if (a == null) {
        if (!s.optional) throw new Error(`${s.name} is missing: ${Dy(t, e)}`);
        continue;
      }
      if (s.type === "boolean") {
        if (typeof a != "boolean") throw new Error(`${s.name} is true or false`);
        r[s.name] = a;
      } else if (s.type === "number" || s.type === "integer") {
        const c = typeof a == "number" ? a : Uy(String(a));
        if (s.type === "integer" && !Number.isInteger(c)) throw new Error(`${s.name} is a whole number`);
        r[s.name] = c;
      } else r[s.name] = String(a);
      if (s.oneOf && !s.oneOf.includes(String(a))) throw new Error(`${s.name} is one of ${s.oneOf.join(", ")}`);
    }
    return r;
  }
  function Fa(t, e) {
    return `commands.${t}.${e}`;
  }
  class $y {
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
      const n = Wy(e);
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
        s = By(e, r.args, n.args ?? {});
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
      const r = this.shortcuts.get(xl(e));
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
        id: zy(e),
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
      for (const r of n) this.shortcuts.set(xl(r), e.id);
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
  function xl(t) {
    return t === " " ? "space" : t === "+" ? "plus" : t.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const n = e.toLowerCase();
      return n === "cmd" || n === "command" ? "meta" : n === "ctrl" ? "control" : n === "esc" ? "escape" : n === "space" ? "space" : n === "plus" ? "plus" : e.length === 1 ? e : n;
    }).sort((e, n) => ku(e) - ku(n) || e.localeCompare(n)).join("+");
  }
  function Wy(t) {
    return {
      ...t,
      labelKey: t.labelKey ?? Fa(t.id, "label"),
      descriptionKey: t.descriptionKey ?? (t.description ? Fa(t.id, "description") : void 0),
      groupKey: t.groupKey ?? (t.group ? Fa(t.id, "group") : void 0)
    };
  }
  function _u(t) {
    const e = [];
    return t.altKey && e.push("alt"), t.ctrlKey && e.push("control"), t.metaKey && e.push("meta"), t.shiftKey && e.push("shift"), t.key === " " ? e.push("space") : t.key === "+" ? e.push("plus") : e.push(t.key.length === 1 ? t.key : t.key.toLowerCase()), xl(e.join("+"));
  }
  function ku(t) {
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
  function zy(t) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${t}:${Date.now().toString(36)}:${e}`;
  }
  function Hy(t, e, n = {}) {
    return {
      stream: t,
      timebase: e,
      devices: n,
      events: []
    };
  }
  const qy = /* @__PURE__ */ new Map();
  function Yo(t) {
    return qy.set(t.name, t), t;
  }
  Yo({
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
  Yo({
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
  Yo({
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
  const Hd = "command";
  Yo({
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
  function Vy(t, e) {
    return t.subscribe(({ command: n, context: r, result: s }) => {
      r.source === "replay" || (s == null ? void 0 : s.handled) === false || e(Hd, "do", n.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Yy {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = Vy(e, (n, r, ...s) => {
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
      const n = Hy(e, this.timebase, {
        [Hd]: {
          dialect: "command"
        }
      });
      return n.events = [
        ...this.events
      ], n;
    }
  }
  const $t = new $y();
  let qd = () => 0;
  function jy(t) {
    qd = t;
  }
  const Gy = new Yy(() => qd(), 1).attach($t), _i = [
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
  ], Vd = Object.fromEntries(_i.map((t) => [
    t.id,
    t
  ])), Yd = 1023, Xy = 816, Ky = 0, Jy = 2, Qy = 20, Zy = 48, Su = 4096, xu = 8192, eb = 42;
  function tb(t, e, n) {
    const r = Math.floor(e.length / n), s = (v) => v === Ky || (v & (Su | xu)) === (Su | xu), a = (v, m) => {
      if (v < 0 || m < 0 || v >= r || m >= n) return false;
      const _ = e[v * n + m] & Yd;
      return _ >= Jy && _ <= Qy;
    }, c = [], u = [];
    for (let v = 0; v < r; v++) for (let m = 0; m < n; m++) s(e[v * n + m]) && (u.push([
      v,
      m
    ]), (a(v - 1, m) || a(v + 1, m) || a(v, m - 1) || a(v, m + 1)) && c.push([
      v,
      m
    ]));
    const f = c.length ? c : u;
    if (!f.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [h, g] = f[Math.floor(Math.random() * f.length)];
    return t.setTile(h, g, Zy), t.floodCount = 30, t.sendMessage(eb, h, g, true, true), {
      ok: true
    };
  }
  const nb = 5, rb = 6, Tu = (t, e) => {
    try {
      return (t.getActiveSprites() ?? []).some((n) => n.type === e && n.frame !== 0);
    } catch {
      return false;
    }
  }, Eu = (t) => {
    if (!t) return 0;
    let e = 0;
    for (let n = 0; n < t.length; n++) e = e * 31 + t[n] | 0;
    return e;
  };
  function Au(t, e, n, r) {
    if (!t) return n(), {
      ok: true
    };
    const s = Eu(t);
    for (let a = 0; a < e; a++) if (n(), Eu(t) !== s) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Xi = {
    ok: true
  }, Tl = [
    {
      id: "monster",
      label: "Monster",
      make: (t) => Tu(t, nb) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (t.makeMonster(), Xi)
    },
    {
      id: "fire",
      label: "Fire",
      make: (t, e) => Au(e, 40, () => t.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (t, e, n) => {
        const r = Au(e, 20, () => t.makeFlood(), "");
        return r.ok || !e ? r : tb(t, e, n);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (t, e) => e && !e.some((n) => (n & Yd) === Xy) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (t.makeMeltdown(), Xi)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (t) => Tu(t, rb) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (t.makeTornado(), Xi)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (t) => (t.makeEarthquake(), Xi)
    }
  ], Ro = [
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
  function _s(t) {
    if (typeof t.cssPixelsPerTile == "function") return t.cssPixelsPerTile();
    const e = t.canvas;
    if (!e) return 0;
    const n = e.getBoundingClientRect(), r = n.width > 0 ? n.width : e.clientWidth;
    return r <= 0 ? 0 : t.atlasTileWidth * 4 * t.zoom / (e.width / r);
  }
  function sb(t, e, n) {
    if (typeof t.panToKeepWorldAtScreen == "function") {
      t.panToKeepWorldAtScreen(e, n);
      return;
    }
    t.viewport.panToKeepWorldAtScreen(e, n);
  }
  const Lo = 3, ib = 9, jd = 2e3, Gd = (t) => t >= jd ? Math.min(10, t / 600) : Math.max(0.4, Math.min(1.5, t / 600)), Xd = 10, ob = 4, ab = 2;
  let Kd = Xd;
  function lb(t) {
    Kd = Math.max(3, Math.min(30, t));
  }
  const Jd = (t) => t >= jd ? Kd : Lo, Pu = (t) => {
    const e = Math.max(0, Math.min(1, t));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function si(t, e = Lo) {
    if (t < 0 || t >= e) return 0;
    if (e <= Lo) return Math.sin(Math.PI * t / e);
    const n = Math.min(ob, e * 0.4), r = Math.min(ab, e * 0.25);
    return Math.min(Pu(t / n) ** 2, Pu((e - t) / r));
  }
  function Qd(t, e, n = 0, r = Lo) {
    if (t < 0 || t >= r) return null;
    const s = ib * e * si(t, r), a = 1 + 0.25 * Math.sin(n * 2.399), c = n * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * a * t + c) + 0.4 * Math.sin(2 * Math.PI * 21 * t + 1.3 + 2 * c), f = 0.6 * Math.sin(2 * Math.PI * 11 * a * t + 0.7 + 3 * c) + 0.4 * Math.sin(2 * Math.PI * 17 * t + 2.1 + c);
    return [
      s * u,
      s * f
    ];
  }
  function dc(t, e, n = performance.now(), r = 0) {
    const s = Gd(e), a = Jd(e);
    let c = 0;
    const u = () => {
      const f = Qd((performance.now() - n) / 1e3, s, r, a);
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
  function cb(t, e, n) {
    const r = [
      ...t.querySelectorAll("[data-shake]")
    ].map((s, a) => dc(s, e, n, a + 1));
    return () => r.forEach((s) => s());
  }
  const Zd = [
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
  ], Ai = [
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
  ], xs = 128, di = 960, ef = 10, gt = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: Xd,
    quaking: false
  }, El = /* @__PURE__ */ new Set();
  function ub(t) {
    return El.add(t), t({
      ...gt
    }), () => void El.delete(t);
  }
  const In = () => El.forEach((t) => t({
    ...gt
  }));
  function db(t, e) {
    var _a2;
    const n = t == null ? void 0 : t.micropolis;
    n && (gt.melting = n.heatSteps > 0, gt.rule = n.heatRule === 1 ? "eco" : "melt", gt.flow = n.heatFlow, gt.edges = ((_a2 = Ai.find((r) => r.wrap === n.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", n.heatSteps > 0 && (gt.steps = n.heatSteps), In());
  }
  const jo = (t, e, n) => Math.max(e, Math.min(n, Math.round(t)));
  function fb(t, e) {
    gt.flow = jo(e, -xs, xs), t.micropolis.heatFlow = gt.flow, In();
  }
  function hb(t, e) {
    gt.edges = e, t.micropolis.heatWrap = Ai.find((n) => n.id === e).wrap, In();
  }
  function pb(t, e) {
    gt.steps = jo(e, 1, ef), gt.melting && (t.micropolis.heatSteps = gt.steps), In();
  }
  function mb(t, e, n) {
    gt.offset = (Math.round(n) % di + di) % di, gt.melting && e && tf(t, e, gt.offset), In();
  }
  function tf(t, e, n) {
    e.tileRotate && t.rotateMapTiles(e.tileRotate), e.tileRotate = n, fi = n ? e : null, n && t.rotateMapTiles(-n), t.render();
  }
  let fi = null;
  function gb(t) {
    fi && (fi.tileRotate = 0), fi = null;
    const e = t == null ? void 0 : t.micropolis;
    e && (e.heatSteps = 0), gt.melting && (gt.melting = false, In());
  }
  function vb(t, e, n) {
    const r = t.micropolis;
    gt.rule = e, !gt.melting && n && tf(t, n, gt.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = gt.flow, r.heatWrap = Ai.find((s) => s.id === gt.edges).wrap, r.heatSteps = gt.steps, gt.melting = true, t.render(), In();
  }
  function yb(t, e) {
    const n = t.micropolis;
    (e == null ? void 0 : e.tileRotate) && (t.rotateMapTiles(e.tileRotate), e.tileRotate = 0), fi = null, n.heatSteps = 0, gt.melting = false, t.render(), In();
  }
  const bb = [
    1e4,
    1e5,
    1e6
  ], wb = 2e9;
  function nf(t, e) {
    const n = t.micropolis, r = Math.max(0, Math.min(wb, Number(n.totalFunds) + Math.round(e)));
    return n.setFunds(r), t.render(), r;
  }
  const _b = 1e4;
  function kb(t, e = Math.random) {
    const n = nf(t, _b), r = e() < 0.25;
    return r && t.micropolis.makeEarthquake(), {
      funds: n,
      quake: r
    };
  }
  const hi = /* @__PURE__ */ new Set(), Al = /* @__PURE__ */ new Set();
  function Sb(t) {
    return Al.add(t), () => void Al.delete(t);
  }
  function xb(t) {
    return hi.add(t), () => void hi.delete(t);
  }
  function Tb(t) {
    gt.quakeEnergy = jo(t, 1, 10), In();
  }
  function Eb(t) {
    gt.quakeSeconds = jo(t, 3, 30), In();
  }
  let Xr = null;
  function Ab() {
    Xr == null ? void 0 : Xr();
  }
  const Pb = (t) => 2e3 + 400 * t, Mu = 1023, Cu = 20, Mb = 44, Cb = 56, Rb = 2048, Lb = 4096;
  function Ib(t, e = Math.random, n = setInterval, r = clearInterval, s = () => Date.now()) {
    const a = t.micropolis, c = t.mapData, u = gt.quakeSeconds, f = 0.3 + 0.7 * (gt.quakeEnergy - 1) / 9;
    if (lb(u), gt.quaking = true, In(), a.makeEarthquake(), hi.forEach((S) => S(Pb(gt.quakeEnergy))), !c) {
      const S = setTimeout(() => {
        Xr = null, gt.quaking = false, In();
      }, u * 1e3);
      return Xr = () => {
        clearTimeout(S), Xr = null, gt.quaking = false, hi.forEach((F) => F(0)), In();
      }, 0;
    }
    const h = [];
    for (let S = 0; S < c.length; S++) (c[S] & Mu) > Cu && h.push(S);
    for (let S = h.length - 1; S > 0; S--) {
      const F = Math.floor(e() * (S + 1));
      [h[S], h[F]] = [
        h[F],
        h[S]
      ];
    }
    const g = 0.05, v = Array.from({
      length: Math.ceil(u / g)
    }, (S, F) => si(F * g, u)).reduce((S, F) => S + F, 0), m = (S) => {
      let F = 0;
      for (let M = 0; M * g < Math.min(S, u); M++) F += si(M * g, u);
      return f * (S >= u ? 1 : F / v);
    }, _ = s();
    let x = 0, b = -1, E;
    return Xr = () => {
      r(E), Xr = null, gt.quaking = false, hi.forEach((S) => S(0)), In();
    }, E = n(() => {
      const S = (s() - _) / 1e3;
      if (S - b >= 0.8 && S < u) {
        b = S;
        const M = si(S, u);
        Al.forEach((I) => I(M));
      }
      const F = Math.floor(h.length * m(S));
      for (; x < F; x++) {
        const M = h[x];
        if ((c[M] & Mu) <= Cu) continue;
        const I = e() < 0.15 + 0.3 * si(S, u);
        c[M] = I ? Cb + Math.floor(e() * 8) | Rb : Mb + Math.floor(e() * 4) | Lb;
      }
      t.syncMapViews(), t.render(), S >= u && (r(E), Xr = null, gt.quaking = false, In());
    }, 100), Math.floor(h.length * f);
  }
  let Na = false;
  function Ob() {
    if (!Na) {
      if ($t.get("sim.toggle-pause")) {
        Na = true;
        return;
      }
      $t.registerAll(Fb()), Na = true;
    }
  }
  function Fb() {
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
            oneOf: oc.filter((t) => !t.disabled).map((t) => t.id)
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
        enabled: yn,
        run: (t) => {
          const e = t.simulator.micropolis, n = t.simulator.micropolisengine, r = t.args, s = e.getTile(r.x, r.y) & 1023, a = n.WORLD_W, c = n.WORLD_H, u = Wg(r.tool, r.x, r.y, (v, m) => v < 0 || m < 0 || v >= a || m >= c ? null : e.getTile(v, m) & 1023), f = e.doTool(Bg(n, r.tool), r.x, r.y);
          t.simulator.render();
          const h = qg(n, f, r.tool, s, u);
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
        enabled: Da,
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
        description: `Run the city at ${t.label}: about ${Math.round(bd(t))} steps a second`,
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
        enabled: Da,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(t), e.setPaused(false));
        }
      })),
      ...Tl.map((t) => ({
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
        enabled: yn,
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
            oneOf: _i.map((t) => t.id)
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
        enabled: yn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = Vd[n.option];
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
            oneOf: Ro.map((t) => t.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: yn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = Ro.find((s) => s.label.toLowerCase() === n.level);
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
        enabled: yn,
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
        enabled: Da,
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
            oneOf: Zd.map((t) => t.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: yn,
        run: (t) => vb(t.simulator, t.args.rule, t.tileRenderer)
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
        enabled: yn,
        run: (t) => yb(t.simulator, t.tileRenderer)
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
        enabled: yn,
        run: (t) => mb(t.simulator, t.tileRenderer, t.args.offset)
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
        enabled: yn,
        run: (t) => ({
          handled: true,
          message: `Funds: $${nf(t.simulator, t.args.amount).toLocaleString()}`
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
        enabled: yn,
        run: (t) => {
          const e = kb(t.simulator);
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
        enabled: yn,
        run: ({ simulator: t }) => {
          var _a2;
          const e = t.micropolis, n = ((_a2 = t.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = Tl.map((s) => [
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
        enabled: yn,
        run: (t) => ({
          handled: true,
          message: `${Ib(t.simulator).toLocaleString()} tiles going`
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
        enabled: yn,
        run: () => (Ab(), {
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
        enabled: yn,
        run: (t) => Tb(t.args.energy)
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
        enabled: yn,
        run: (t) => Eb(t.args.seconds)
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
        enabled: yn,
        run: (t) => fb(t.simulator, t.args.flow)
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
            oneOf: Ai.map((t) => t.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: yn,
        run: (t) => hb(t.simulator, t.args.edges)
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
        enabled: yn,
        run: (t) => pb(t.simulator, t.args.steps)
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
        run: (t) => Ki(t, -1, 0)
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
        run: (t) => Ki(t, 1, 0)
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
        run: (t) => Ki(t, 0, -1)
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
        run: (t) => Ki(t, 0, 1)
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
        run: (t) => Lu(t, Ru(t, 1.025))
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
        run: (t) => Lu(t, Ru(t, 0.975))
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
        enabled: yn,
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
        enabled: yn,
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
  function Da(t) {
    return !!t.simulator;
  }
  function yn(t) {
    var _a2;
    return !!((_a2 = t.simulator) == null ? void 0 : _a2.micropolis);
  }
  function hr(t) {
    return !!t.simulator && !!t.tileRenderer;
  }
  function Ki(t, e, n) {
    var _a2;
    const { simulator: r, tileRenderer: s } = t;
    if (!r || !s) return;
    Ir(s, false);
    const a = _s(s);
    if (a <= 0) return;
    const c = 48 * Number(((_a2 = t.args) == null ? void 0 : _a2.scale) ?? 1);
    s.panBy(e * c / a, n * c / a), r.render();
  }
  function Ru(t, e) {
    var _a2;
    const n = Number((_a2 = t.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(n) && n > 0.5 && n < 2 ? n : e;
  }
  function Lu(t, e) {
    const { simulator: n, tileRenderer: r } = t;
    !n || !r || (r.zoomBy(e), n.render());
  }
  let Ji = X("road"), ys = X(null), Ua = X(null), Ba = X(0), Qs = X(0);
  const It = {
    get activeToolId() {
      return o(Ji);
    },
    get toolRevision() {
      return o(Ba);
    },
    setActiveTool(t) {
      var _a2;
      ((_a2 = Ei[t]) == null ? void 0 : _a2.disabled) || o(Ji) !== t && (o(Ji) === "query" && Q.clearZoneStatus(), C(Ji, t, true), C(Ua, null), C(Ba, o(Ba) + 1), ev(t));
    },
    get hoverTile() {
      return o(ys);
    },
    get hoverRevision() {
      return o(Qs);
    },
    setHoverTile(t) {
      var _a2, _b2;
      if (t === null) {
        o(ys) !== null && (C(ys, null), C(Qs, o(Qs) + 1));
        return;
      }
      const e = Math.floor(t[0]), n = Math.floor(t[1]);
      ((_a2 = o(ys)) == null ? void 0 : _a2[0]) === e && ((_b2 = o(ys)) == null ? void 0 : _b2[1]) === n || (C(ys, [
        e,
        n
      ], true), C(Qs, o(Qs) + 1));
    },
    get lastToolFeedback() {
      return o(Ua);
    },
    setLastToolFeedback(t) {
      C(Ua, t, true);
    }
  }, rf = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var Nb = oe('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>'), Db = oe('<div class="renderer-problem svelte-1ogsnyu" role="alert"> </div>'), Ub = oe("<!> <!>", 1);
  function Bb(t, e) {
    St(e, true);
    const n = {
      ...qo
    }, r = [
      {
        url: rf,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], s = 16, a = 16;
    let c = X(null), u = X(null);
    function f(D) {
      switch ((D ?? "").toLowerCase()) {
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
    let h = X(0), g = null, v = null, m = null, _ = false, x = false, b = X(false), E = X(null), L = null, S = false, F = false, M = X(false);
    function I(D) {
      return D instanceof bl || D instanceof Ad || D instanceof Ed ? D : null;
    }
    let N = true, z = 0, $ = null, ue = false, me = null;
    function Se(D, ne) {
      if (!ue || !me) return [
        D,
        ne
      ];
      const Ye = D - me[0], Xe = ne - me[1];
      return Math.abs(Ye) >= Math.abs(Xe) ? [
        D,
        me[1]
      ] : [
        me[0],
        ne
      ];
    }
    function ee(D) {
      if (!ue || !we) return D;
      const ne = D[0] - we[0], Ye = D[1] - we[1];
      return Math.abs(ne) >= Math.abs(Ye) ? [
        D[0],
        we[1]
      ] : [
        we[0],
        D[1]
      ];
    }
    let de = X(false), J = [
      0,
      0
    ], Y = [
      0,
      0
    ], we = [
      0,
      0
    ], Z = false, he = false, _e2 = false, Pe = false, be = false, q = false, ae = 0.05, ke = null, Ee = 1e3 / 60, te = [], Ie = null, ze = 0;
    const je = {};
    let H = null, U = null, le = "";
    function ce(D) {
      if (!o(c)) return [
        0,
        0
      ];
      const ne = o(c).getBoundingClientRect();
      return [
        D.clientX - ne.left,
        D.clientY - ne.top
      ];
    }
    function Oe(D) {
      !m || !o(b) || !L || (Ir(m, false), J = ce(D), ue = D.ctrlKey, D.shiftKey !== o(de) && C(de, D.shiftKey, true), sb(m, L, ee(J)), zt(), Qe(), pe());
    }
    let Re = 0, ut = 0;
    function K() {
      if (!o(c)) return {
        vx: 0,
        vy: 0
      };
      const D = o(c).getBoundingClientRect();
      return Mg(J[0], J[1], D.width, D.height);
    }
    function pe() {
      if (Re || !(S || o(b)) || !m) return;
      const D = K();
      !D.vx && !D.vy || (ut = performance.now(), Re = requestAnimationFrame(j));
    }
    function j(D) {
      if (Re = 0, !(S || o(b)) || !m) return;
      const ne = K();
      if (ue && o(b) && we && (Math.abs(J[0] - we[0]) >= Math.abs(J[1] - we[1]) ? ne.vy = 0 : ne.vx = 0), !ne.vx && !ne.vy) return;
      const Ye = Math.min(0.05, Math.max(0, (D - ut) / 1e3));
      ut = D, Ir(m, false);
      const Xe = _s(m);
      if (Xe > 0) {
        const Ft = o(b) ? -1 : 1;
        m.panBy(Ft * ne.vx * Ye / Xe, Ft * ne.vy * Ye / Xe), o(b) ? L = m.viewport.screenToWorldTile(J) : (Y = pn(), It.setHoverTile(Y), Ze(Y[0], Y[1])), zt(), Qe();
      }
      Re = requestAnimationFrame(j);
    }
    function He(D) {
      o(b) && (D && o(E) !== null && D.button !== o(E) || (C(b, false), C(E, null), L = null, window.removeEventListener("mousemove", Oe), window.removeEventListener("mouseup", He), Qe()));
    }
    function Ue() {
      window.addEventListener("mousemove", Oe), window.addEventListener("mouseup", He);
    }
    function $e() {
      return {
        source: "keyboard",
        simulator: H,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function st() {
      return Z || he || _e2 || Pe;
    }
    function et(D) {
      const ne = {};
      return Z && je.left != null && (ne.left = D - je.left), he && je.right != null && (ne.right = D - je.right), _e2 && je.up != null && (ne.up = D - je.up), Pe && je.down != null && (ne.down = D - je.down), ne;
    }
    function G(D, ne = performance.now()) {
      if (!m || !H || D <= 0) return false;
      const Ye = et(ne);
      if (Object.keys(Ye).length === 0) return false;
      Ir(m, false);
      const Xe = _s(m);
      if (Xe <= 0) return false;
      const { screenDx: Ft, screenDy: Qt } = Eg(Ye, D, n);
      return Ft === 0 && Qt === 0 ? false : (m.panBy(Ft / Xe, Qt / Xe), zt(), Qe(), true);
    }
    function xe(D) {
      if (!st() || !m || !H) {
        Ie = null, ze = 0;
        return;
      }
      Ie = requestAnimationFrame(xe);
      const ne = ze;
      ze = D, !(ne <= 0) && G(Math.min((D - ne) / 1e3, 0.05), D);
    }
    function Ve() {
      typeof window > "u" || Ie === null && (ze = 0, Ie = requestAnimationFrame(xe));
    }
    function Ge() {
      Ie !== null && typeof window < "u" && (cancelAnimationFrame(Ie), Ie = null), ze = 0;
    }
    function it(D) {
      Gt();
      const ne = performance.now();
      je[D] = ne, G(1 / 60, ne), Ve();
    }
    function vt(D) {
      delete je[D], st() || Ge();
    }
    function Me(D) {
      te.indexOf(D) < 0 && te.push(D), ke === null && (ke = setInterval(mt, Ee));
    }
    function Be(D) {
      D === null ? te = [] : te.indexOf(D) >= 0 && te.splice(te.indexOf(D), 1), te.length === 0 && ke !== null && (clearInterval(ke), ke = null);
    }
    function mt() {
      if (!m || !H) return;
      const D = $e();
      be && $t.dispatch("view.zoom-in", D), q && $t.dispatch("view.zoom-out", D);
    }
    function zt() {
      const D = m == null ? void 0 : m.viewport;
      if (!D) return;
      const ne = `${D.panX},${D.panY},${D.zoom},${D.screenWidth},${D.screenHeight},${D.screenZoomFactor}`;
      if (ne === le) return;
      le = ne;
      const Ye = m ? _s(m) : 0;
      Ye > 0 && Q.setMapView(D.panX, D.panY, D.screenWidth / Ye, D.screenHeight / Ye), Q.bumpMapCameraRevision();
    }
    Ob(), ht(() => {
      Q.mapRevision, x && m && Qe();
    });
    async function Tt(D) {
      var _a2;
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", D), H = D;
      const ne = D;
      if (jy(() => ne.ticks), !H || !o(c)) return;
      if (_ && m) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), se();
        return;
      }
      if (o(c) == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Ye = f(new URLSearchParams(location.search).get("renderer")), Xe = Ye ? [
        Ye
      ] : Md, Ft = new URLSearchParams(location.search), Qt = (kt, qt) => {
        if (!Ft.has(kt)) return qt;
        const xn = Ft.get(kt);
        return xn !== "0" && xn !== "off" && xn !== "false";
      }, An = Qt("pointer", true), Ht = Qt("ghost", false);
      N = Qt("ants", true);
      const qe = H.micropolisengine;
      if (!qe) return;
      let Ce = null, lt = [
        ...Xe
      ];
      for (; lt.length && o(c); ) {
        const kt = Cd(o(c), {
          prefer: lt
        });
        if (kt == null) break;
        try {
          await kt.renderer.initialize(o(c), kt.context, H.mapData, H.mopData, qe.WORLD_W, qe.WORLD_H, s, a, r), Ce = kt.renderer, v = kt.backend, g = kt.webglContext;
          break;
        } catch (qt) {
          console.warn(`TileView.svelte: the ${kt.backend} renderer did not start, trying the next:`, qt), lt = lt.slice(lt.indexOf(kt.backend) + 1), C(h, o(h) + 1), await yo();
        }
      }
      if (!Ce || !o(c)) {
        const kt = Ye ? `?renderer=${Ye} was asked for, and this browser can't run it.` : "This browser offers none of WebGPU, WebGL 2 or a 2D canvas.";
        console.error(`TileView.svelte: no map renderer: ${kt}`), C(u, kt, true);
        return;
      }
      console.log(`TileView.svelte: using ${v} tile renderer`), ui.backend = v, ui.forced = Ye !== null, m = Ce, Ce.zoomMin = 1 / 64, C(M, An && I(Ce) !== null, true);
      const tn = I(Ce);
      if (tn && (tn.onNeedsRender = () => Qe()), $t.setDefaultContext({
        simulator: H,
        tileRenderer: Ce
      }), Ce instanceof bl) {
        const kt = (qt) => {
          console.warn(`TileView.svelte: WebGPU failed, showing the system pointer: ${qt}`), C(M, false), Qe();
        };
        if (Ce.onFailure = kt, Ce.failure !== null && kt(Ce.failure), Ht) {
          const qt = Math.floor(qe.WORLD_W / 2), xn = Math.floor(qe.WORLD_H / 2);
          mn = [
            {
              tileX: qt + 3,
              tileY: xn - 1,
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
      }
      if (x = true, m.panTo(qe.WORLD_W * 0.5, qe.WORLD_H * 0.5), m.zoomTo(1), m.tileLayer = 0, H.setTileSet(Rm()), Q.registerEarthquake((kt) => bn(kt)), Q.registerMapCamera({
        get: ds,
        set: qr
      }), Q.registerMapPan((kt, qt, xn) => {
        xn ? En(kt, qt) : (Gt(), m == null ? void 0 : m.panTo(kt, qt), Qe());
      }), typeof window < "u" && o(c).addEventListener("wheel", wt, {
        passive: false
      }), _ = true, se(), jn(), typeof document < "u") {
        const kt = () => {
          const qt = document.hidden;
          H && H.setPaused(qt), qt || requestAnimationFrame(() => {
            se(), Qe();
          });
        };
        document.addEventListener("visibilitychange", kt);
      }
      const cn = (_a2 = o(c)) == null ? void 0 : _a2.parentElement;
      cn && typeof ResizeObserver < "u" ? (U = new ResizeObserver((kt) => {
        requestAnimationFrame(se);
      }), U.observe(cn), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(se)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Jt), requestAnimationFrame(se));
    }
    function Qe() {
      if (!x || !m || !H || !H.syncMapViews()) return;
      m.mapData = H.mapData, m.mopData = H.mopData;
      const D = I(m);
      D && us(D);
      try {
        const ne = tr();
        ne && (m.panX += ne[0], m.panY += ne[1]), m.render(), ne && (m.panX -= ne[0], m.panY -= ne[1]), zt(), D && D.animating() && !z && (z = requestAnimationFrame(() => {
          z = 0, Qe();
        }));
      } catch (ne) {
        console.warn("TileView.svelte: render failed:", ne);
      }
    }
    let Ct = 0, jt = 0, tt = 0, on = 0;
    function bn(D = 600) {
      if (D <= 0) {
        Ct = 0;
        return;
      }
      Ct = performance.now(), jt = Gd(D), tt = Jd(D), on || (on = requestAnimationFrame(an));
    }
    function an() {
      on = 0, m && It.hoverTile !== null && !o(b) && (Y = pn(), It.setHoverTile(Y), S && Ze(Y[0], Y[1])), Qe(), performance.now() - Ct < tt * 1e3 && (on = requestAnimationFrame(an));
    }
    let ln = 0;
    function Gt() {
      ln && cancelAnimationFrame(ln), ln = 0;
    }
    function En(D, ne) {
      if (!m) return;
      Gt();
      const Ye = m.panX, Xe = m.panY, Ft = _s(m) || 1, Qt = Math.hypot(D - Ye, ne - Xe) * Ft / Math.max(1, Math.min(m.viewport.screenWidth, m.viewport.screenHeight)), An = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Qt))), Ht = performance.now(), qe = () => {
        if (!m) return;
        const Ce = Math.min(1, (performance.now() - Ht) / An), lt = Ce < 0.5 ? 4 * Ce * Ce * Ce : 1 - (-2 * Ce + 2) ** 3 / 2;
        m.panTo(Ye + (D - Ye) * lt, Xe + (ne - Xe) * lt), Qe(), ln = Ce < 1 ? requestAnimationFrame(qe) : 0;
      };
      ln = requestAnimationFrame(qe);
    }
    function pn() {
      const D = m.viewport.screenToWorldTile(J), ne = tr();
      return ne ? [
        D[0] + ne[0],
        D[1] + ne[1]
      ] : D;
    }
    function tr() {
      if (!Ct || !m) return null;
      const D = (performance.now() - Ct) / 1e3;
      if (D >= tt) return Ct = 0, null;
      const ne = _s(m), Ye = Qd(D, jt, 0, tt);
      return ne <= 0 || !Ye ? null : [
        Ye[0] / ne,
        Ye[1] / ne
      ];
    }
    let mn = [], ot = [];
    function Ne(D, ne = []) {
      mn = D, ot = ne, Qe();
    }
    function Xt() {
      return o(M);
    }
    let gn = false;
    function vn(D) {
      gn = D, Qe();
    }
    function cs() {
      return I(m) !== null;
    }
    function us(D) {
      var _a2;
      const ne = D.overlays;
      ne.sprites = Fy(bi(), {
        worldPixelToDevice: (Ht, qe) => D.worldPixelToDevice(Ht, qe),
        devicePixelsPerTile: () => D.devicePixelsPerTile(),
        tileWidth: s
      });
      const Ye = mn.map((Ht) => ({
        march: 8,
        ...Ht
      })), Xe = It.hoverTile, Ft = It.activeToolId;
      if (Xe && !o(b) && !o(de)) {
        const Ht = Ao(Xe[0], Xe[1], Ft), Ce = (((_a2 = Ei[Ft]) == null ? void 0 : _a2.cost) ?? 0) > Q.totalFunds ? gm : {};
        ne.tileCursors = [
          ...Ye,
          {
            tileX: Ht.x,
            tileY: Ht.y,
            tilesW: Ht.w,
            tilesH: Ht.h,
            tool: Ft,
            pressed: F,
            ...F ? {
              throb: 1
            } : {},
            ...N ? {
              march: 8
            } : {},
            ...Ce
          }
        ];
      } else ne.tileCursors = Ye;
      const Qt = D.backingStoreScale(), An = ot.map((Ht) => ({
        ...Ht,
        x: Ht.x * Qt,
        y: Ht.y * Qt
      }));
      ne.pointers = o(M) && Xe && !gn ? [
        ...An,
        {
          x: J[0] * Qt,
          y: J[1] * Qt,
          shape: o(b) ? "hand" : o(de) ? "open-hand" : "arrow"
        }
      ] : An;
    }
    ht(() => {
      bi(), gr(() => {
        I(m) && Qe();
      });
    });
    function ds() {
      return m ? {
        panX: m.panX,
        panY: m.panY,
        zoom: m.zoom
      } : null;
    }
    function qr(D) {
      m && (m.zoomTo(D.zoom), m.panTo(D.panX, D.panY), Qe());
    }
    function W() {
      return m && Ir(m, false), (m == null ? void 0 : m.viewport) ?? null;
    }
    function se() {
      if (!o(c) || !m) return;
      const D = o(c).getBoundingClientRect(), ne = D.width, Ye = D.height, Xe = window.devicePixelRatio || 1, Ft = Math.round(ne * Xe), Qt = Math.round(Ye * Xe);
      if (o(c).width !== Ft || o(c).height !== Qt || Ft < 100 || Qt < 100) {
        const An = Math.max(Ft, 100), Ht = Math.max(Qt, 100);
        if (o(c).width = An, o(c).height = Ht, console.log(`TileView.svelte: Resized canvas drawing buffer to ${o(c).width}x${o(c).height}`), g && g.viewport(0, 0, o(c).width, o(c).height), v === "canvas") {
          const Ce = o(c).getContext("2d");
          Ce && (m.context = Ce);
        }
        const qe = ne > 0 ? o(c).width / ne : Xe;
        m.setScreenSize(ne, Ye, qe, true), Qe();
      } else {
        const An = ne > 0 ? o(c).width / ne : Xe;
        m.setScreenSize(ne, Ye, An, true), Qe();
      }
    }
    function Fe(D) {
      J = ce(D), ue = D.ctrlKey, D.shiftKey !== o(de) && C(de, D.shiftKey, true), m != null && (Ir(m, false), Y = pn(), It.setHoverTile(Y));
    }
    function Ze(D, ne) {
      if (!(H == null ? void 0 : H.micropolis)) return;
      $ || (me = [
        Math.floor(D),
        Math.floor(ne)
      ]);
      const [Ye, Xe] = Se(Math.floor(D), Math.floor(ne));
      if (($ == null ? void 0 : $[0]) === Ye && $[1] === Xe) return;
      const Ft = It.activeToolId, Qt = $ ? ov($, [
        Ye,
        Xe
      ], zg(Ft)) : [
        [
          Ye,
          Xe
        ]
      ];
      if ($ = [
        Ye,
        Xe
      ], !Qt.length) return;
      const An = H;
      (async () => {
        let Ht = false, qe = null;
        for (const [Ce, lt] of Qt) {
          const tn = await $t.dispatch("tool.apply", {
            source: "pointer",
            simulator: An,
            tileRenderer: m,
            args: {
              tool: Ft,
              x: Ce,
              y: lt
            }
          });
          tn.message ? qe = tn.message : tn.handled !== false && (Ht = true);
        }
        It.setLastToolFeedback(Ht ? null : qe), Ht ? Zg(Ft) : qe && $d(), Q.poke.bumpMap();
      })();
    }
    function at(D) {
      return D === 1 || D === 2 && !e.onpie;
    }
    function Je(D) {
      return o(de) || at(D.button) || D.button === 0 && D.shiftKey;
    }
    function bt(D) {
      if (m) {
        if (Gt(), Fe(D), D.button === 2 && e.onpie && !D.shiftKey) {
          D.preventDefault(), e.onpie(D.clientX, D.clientY);
          return;
        }
        if (Je(D)) {
          D.preventDefault(), Ir(m, false), C(b, true), C(E, D.button, true), we = J, m.panX, m.panY, L = m.viewport.screenToWorldTile(J), Ue();
          return;
        }
        D.button === 0 && ($ = null, S = true, F = true, Ze(Y[0], Y[1]), Qe());
      }
    }
    function _t2(D) {
      m && (Fe(D), !o(b) && (S && D.buttons & 1 && (Ze(Y[0], Y[1]), pe()), I(m) && Qe()));
    }
    function en(D) {
      o(b) && He(D), D.button === 0 && (S = false, F = false, $ = null, Qe());
    }
    function At(D) {
      if (!H || !H.micropolis || !m || !H) return;
      const ne = D.key;
      if (ne === "Shift" && (C(de, true), Qe()), ne === "Control" && (ue = true), ne.length === 1 && !D.ctrlKey && !D.metaKey && !D.altKey) {
        const Ye = Ug[ne.toLowerCase()];
        if (Ye) {
          It.setActiveTool(Ye);
          return;
        }
      }
      switch (ne) {
        case " ":
          D.preventDefault(), $t.dispatchShortcut(_u(D), Sn(D));
          break;
        case "ArrowLeft":
          Z || (Z = true, it("left"));
          break;
        case "ArrowRight":
          he || (he = true, it("right"));
          break;
        case "ArrowUp":
          _e2 || (_e2 = true, it("up"));
          break;
        case "ArrowDown":
          Pe || (Pe = true, it("down"));
          break;
        case ",":
          be || (be = true, $t.dispatch("view.zoom-in", $e()), Me(ne));
          break;
        case ".":
          q || (q = true, $t.dispatch("view.zoom-out", $e()), Me(ne));
          break;
        case "+":
          D.preventDefault(), $t.dispatch("tile-layer.next", Sn(D));
          break;
        case "_":
          D.preventDefault(), $t.dispatch("tile-layer.previous", Sn(D));
          break;
        default:
          $t.dispatchShortcut(_u(D), Sn(D));
          break;
      }
    }
    function Sn(D, ne = {}) {
      return {
        source: "keyboard",
        event: D,
        target: D.target,
        simulator: H,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: ne
      };
    }
    function y(D) {
      const ne = D.key;
      switch (ne === "Shift" && (C(de, false), Qe()), ne === "Control" && (ue = false), ne) {
        case "ArrowLeft":
          Z = false, vt("left");
          break;
        case "ArrowRight":
          he = false, vt("right");
          break;
        case "ArrowDown":
          Pe = false, vt("down");
          break;
        case "ArrowUp":
          _e2 = false, vt("up");
          break;
        case ",":
          be = false, Be(ne);
          break;
        case ".":
          q = false, Be(ne);
          break;
      }
    }
    function wt(D) {
      if (!m || !H) return;
      D.preventDefault(), D.stopPropagation();
      const Ye = 1 + (D.deltaY > 0 ? -ae : ae);
      m.zoomBy(Ye), H.render();
    }
    function wn(D) {
      H && H.setTileSet(D);
    }
    function Yn(D) {
      !m || !H || (m.tileLayer = D, H.render());
    }
    function jn() {
      o(c) && document.activeElement !== o(c) && o(c).focus();
    }
    function _n(D) {
      if (D.rotationRate) {
        const { alpha: ne, beta: Ye, gamma: Xe } = D.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${D} alpha: ${ne} beta: ${Ye} gamma: ${Xe}`);
      }
    }
    zr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", _n, false), o(c))) {
        const D = o(c);
        D.addEventListener("mouseenter", () => {
          D.focus();
        });
      }
    }), Xl(() => {
      if (console.log("TileView.svelte: onDestroy"), Be(null), Ge(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Oe), window.removeEventListener("mouseup", He), window.removeEventListener("devicemotion", _n), o(c)) {
          const D = o(c);
          D.removeEventListener("wheel", wt), D.removeEventListener("mouseenter", () => {
            D.focus();
          });
        }
        window.removeEventListener("resize", Jt);
      }
      _ = false, x = false, m = null, U && (U.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Jt() {
      requestAnimationFrame(se);
    }
    var nr = {
      initialize: Tt,
      render: Qe,
      shake: bn,
      setRemoteCursors: Ne,
      drawsPointer: Xt,
      liftPointer: vn,
      drawsOverlays: cs,
      getView: ds,
      setView: qr,
      getMapViewport: W,
      trackMouse: Fe,
      onmousedown: bt,
      onmousemove: _t2,
      onmouseup: en,
      onkeydown: At,
      onkeyup: y,
      onwheel: wt,
      setTileSet: wn,
      setTileLayer: Yn,
      refocusCanvas: jn
    }, zn = Ub(), yr = yt(zn);
    ym(yr, () => o(h), (D) => {
      var ne = Nb();
      let Ye;
      dn(ne, (Xe) => C(c, Xe), () => o(c)), ve((Xe) => Ye = Pt(ne, "", Ye, Xe), [
        () => ({
          cursor: o(M) ? "none" : Hg(It.activeToolId, o(b), o(de))
        })
      ]), re("mousedown", ne, bt), re("mousemove", ne, _t2), re("mouseup", ne, en), re("keydown", ne, At), re("keyup", ne, y), Cn("mouseleave", ne, () => {
        o(b) || (S = false, F = false, $ = null, It.setHoverTile(null), Qe());
      }), re("contextmenu", ne, (Xe) => Xe.preventDefault()), V(D, ne);
    });
    var fr = A(yr, 2);
    {
      var dt = (D) => {
        var ne = Db(), Ye = P(ne, true);
        k(ne), ve(() => ie(Ye, o(u))), V(D, ne);
      };
      Le(fr, (D) => {
        o(u) && D(dt);
      });
    }
    return V(t, zn), xt(nr);
  }
  sn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Pl = "micropolis-tools-shown", Ml = "micropolis-tools-width", Or = 110, sf = 360;
  function $b() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Pl)) !== "0";
    } catch {
      return true;
    }
  }
  function Wb() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ml));
      return Number.isFinite(t) && t > 0 ? Math.max(Or, Math.min(sf, t)) : null;
    } catch {
      return null;
    }
  }
  const nn = Ot({
    shown: $b(),
    width: Wb()
  });
  function ks(t) {
    nn.width = t === null ? null : Math.round(Math.max(Or, Math.min(sf, t)));
    try {
      nn.width === null ? localStorage.removeItem(Ml) : localStorage.setItem(Ml, String(nn.width));
    } catch {
    }
  }
  function uo() {
    nn.shown = !nn.shown;
    try {
      nn.shown ? localStorage.removeItem(Pl) : localStorage.setItem(Pl, "0");
    } catch {
    }
  }
  let of = null;
  function Iu(t) {
    of = t;
  }
  function Ou(t, e) {
    of == null ? void 0 : of(t, e);
  }
  var zb = oe('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Hb = oe('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Cl(t, e) {
    St(e, true);
    let n = Lt(e, "ghosts", 19, () => []), r = Lt(e, "linger", 3, 240), s = X(Ot([])), a = X(0), c = null, u = 0;
    ht(() => {
      const _ = e.value, x = n();
      if (c !== null && c !== _) {
        const b = performance.now(), E = [
          c,
          ...x
        ].filter((S) => S !== _), L = gr(() => o(s).filter((S) => b - S.at < r()));
        C(s, [
          ...L,
          ...E.map((S) => ({
            text: S,
            at: b,
            id: u++
          }))
        ], true);
      }
      c = _;
    }), ht(() => {
      if (!o(s).length) return;
      let _ = requestAnimationFrame(function x(b) {
        C(a, b, true), o(s).some((E) => b - E.at < r()) ? _ = requestAnimationFrame(x) : C(s, [], true);
      });
      return () => cancelAnimationFrame(_);
    });
    const f = (_) => Math.max(0, 1 - (o(a) - _.at) / r());
    var h = Hb(), g = P(h);
    ct(g, 17, () => o(s), (_) => _.id, (_, x) => {
      var b = zb();
      let E;
      var L = P(b, true);
      k(b), ve((S) => {
        E = Pt(b, "", E, S), ie(L, o(x).text);
      }, [
        () => ({
          "--fade": f(o(x))
        })
      ]), V(_, b);
    });
    var v = A(g, 2), m = P(v, true);
    k(v), k(h), ve(() => ie(m, e.value)), V(t, h), xt();
  }
  var qb = oe('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Vb(t, e) {
    St(e, true);
    let n = Lt(e, "monthNames", 3, wg), r = Lt(e, "linger", 3, 240), s = null;
    const a = ye(() => {
      const g = {
        month: e.month,
        year: e.year
      }, v = s ? _g(s, g) : {
        months: [],
        years: []
      };
      return s = g, v;
    }), c = (g) => n()[(g % 12 + 12) % 12] ?? "";
    var u = qb(), f = P(u);
    {
      let g = ye(() => c(e.month)), v = ye(() => o(a).months.map(c));
      Cl(f, {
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
      Cl(h, {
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
    k(u), V(t, u), xt();
  }
  var Yb = oe('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), jb = oe('<div data-panel-body="demand"></div>');
  function af(t, e) {
    St(e, true);
    let n = Lt(e, "compact", 3, false);
    const r = ye(() => {
      var _a2, _b2;
      Q.demandR, Q.demandC, Q.demandI, Q.cityTime;
      const u = ((_b2 = (_a2 = Q.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = jb();
    let a;
    ct(s, 21, () => o(r), (c) => c.key, (c, u) => {
      var f = Yb();
      fe(f, "aria-valuemin", -100), fe(f, "aria-valuemax", 100);
      var h = P(f), g = P(h);
      let v;
      rn(2), k(h);
      var m = A(h, 2), _ = P(m, true);
      k(m), k(f), ve((x, b) => {
        fe(f, "aria-label", `${o(u).name ?? ""} demand`), fe(f, "aria-valuenow", x), v = Pt(g, "", v, b), ie(_, o(u).key);
      }, [
        () => Math.round(o(u).value * 100),
        () => ({
          background: o(u).colour,
          height: `${Math.abs(o(u).value) * 50}%`,
          bottom: o(u).value >= 0 ? "50%" : `${50 - Math.abs(o(u).value) * 50}%`
        })
      ]), V(c, f);
    }), k(s), ve(() => a = nt(s, 1, "demand svelte-14mg002", null, a, {
      compact: n()
    })), V(t, s), xt();
  }
  const Io = Ot({
    open: false
  });
  function lf() {
    Io.open = !Io.open;
  }
  const Rn = Ot({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Zs() {
    Rn.text = "";
  }
  function Jn(t, e) {
    let n = e;
    const r = () => {
      const s = t.getBoundingClientRect();
      Rn.text = n, Rn.x = s.left + s.width / 2, Rn.y = s.bottom + 6, Rn.below = s.top;
    };
    return t.addEventListener("pointerenter", r), t.addEventListener("pointerleave", Zs), t.addEventListener("pointerdown", Zs), {
      update(s) {
        n = s, Rn.text && r();
      },
      destroy() {
        t.removeEventListener("pointerenter", r), t.removeEventListener("pointerleave", Zs), t.removeEventListener("pointerdown", Zs), Zs();
      }
    };
  }
  const Rl = [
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
  ], Gb = (t) => typeof t == "string" && Rl.includes(t), cf = "micropolis-stack", Ss = 220, Xb = 640;
  function Ll() {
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
  function uf(t) {
    const e = Ll();
    if (!t || typeof t != "object") return e;
    const n = t;
    if (n.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), s = [];
    for (const a of Array.isArray(n.entries) ? n.entries : []) {
      if (!a || !Gb(a.panel) || r.has(a.panel)) continue;
      r.add(a.panel);
      const c = typeof a.height == "number" ? pf(a.height) : void 0;
      s.push(c === void 0 ? {
        panel: a.panel,
        open: !!a.open
      } : {
        panel: a.panel,
        open: !!a.open,
        height: c
      });
    }
    return Rl.forEach((a, c) => {
      if (r.has(a)) return;
      const u = Rl.slice(0, c).reverse().find((h) => r.has(h)), f = u ? s.findIndex((h) => h.panel === u) + 1 : s.length;
      s.splice(f, 0, {
        panel: a,
        open: false
      }), r.add(a);
    }), {
      ...e,
      name: typeof n.name == "string" ? n.name : e.name,
      shown: typeof n.shown == "boolean" ? n.shown : e.shown,
      width: typeof n.width == "number" ? df(n.width) : e.width,
      entries: s
    };
  }
  const df = (t) => Math.round(Math.max(Ss, Math.min(Xb, t))), ff = 40, hf = 2e3, pf = (t) => Math.round(Math.max(ff, Math.min(hf, t)));
  function Kb() {
    var _a2;
    try {
      const t = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(cf);
      return t ? uf(JSON.parse(t)) : Ll();
    } catch {
      return Ll();
    }
  }
  const ft = Ot(Kb()), Oo = Ot({
    panel: null,
    at: 0
  });
  function ls() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(cf, JSON.stringify(ft));
    } catch {
    }
  }
  function fc(t) {
    return ft.entries.find((e) => e.panel === t);
  }
  function ki(t, e) {
    const n = fc(t);
    n && (n.open = e, ls());
  }
  function $a(t) {
    const e = fc(t);
    e && ki(t, !e.open);
  }
  function Il(t, e) {
    const n = ft.entries.findIndex((r) => r.panel === t);
    if (n < 0) return -1;
    for (let r = n + e; r >= 0 && r < ft.entries.length; r += e) if (ft.entries[r].open) return r;
    return -1;
  }
  function Fu(t, e) {
    const n = ft.entries.findIndex((a) => a.panel === t), r = Il(t, e);
    if (n < 0 || r < 0) return;
    const [s] = ft.entries.splice(n, 1);
    ft.entries.splice(r, 0, s), ls();
  }
  function Qr(t, e) {
    const n = fc(t);
    n && (e === null ? delete n.height : n.height = pf(e), ls());
  }
  function Nu(t, e) {
    const n = ft.entries.findIndex((s) => s.panel === t);
    if (n < 0) return;
    const [r] = ft.entries.splice(n, 1);
    e === "top" ? ft.entries.unshift(r) : ft.entries.push(r), ls();
  }
  function fo(t) {
    ft.shown = t, ls();
  }
  function Qi(t) {
    ft.width = df(t), ls();
  }
  function Ds(t) {
    ft.shown = true, ki(t, true), Oo.panel = t, Oo.at = Date.now();
  }
  let Ol = null;
  function Du(t) {
    Ol = t;
  }
  let Kr = null;
  const Uu = () => JSON.stringify({
    shown: ft.shown,
    entries: ft.entries
  });
  function Jb(t, e) {
    if (Kr && Kr.key === t && Kr.after === Uu()) {
      const a = Kr;
      if (Kr = null, !a.shown) fo(false);
      else if (a.opened.length) for (const c of a.opened) ki(c, false);
      else Ol == null ? void 0 : Ol.set(a.scroll);
      return;
    }
    const n = ft.shown, r = (Ol == null ? void 0 : Ol.get()) ?? 0, s = e.filter((a) => {
      var _a2;
      return !((_a2 = ft.entries.find((c) => c.panel === a)) == null ? void 0 : _a2.open);
    });
    for (const a of e) Ds(a);
    Kr = {
      key: t,
      shown: n,
      opened: s,
      scroll: r,
      after: Uu()
    };
  }
  function Qb() {
    Kr = null;
  }
  const Zb = () => JSON.stringify(ft, null, 2);
  function ew(t) {
    const e = uf(JSON.parse(t));
    Object.assign(ft, e), ls();
  }
  const mf = [
    "road",
    "police",
    "fire"
  ], tw = {
    road: 0,
    police: 1,
    fire: 2
  }, nw = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let is = null, Ar = X(false), Pi = X(0);
  function Mi() {
    var _a2;
    return ((_a2 = Q.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function rw() {
    Q.budgetRevision, Q.totalFunds, Q.cityTax;
    const t = Mi(), e = (f) => {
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
  function hc(t) {
    Mi() && (Q.poke.setCityTax(Math.max(0, Math.min(20, Math.round(t)))), Dt(Pi));
  }
  function gf(t, e) {
    const n = Mi();
    n && (n.setFundingPercent(tw[t], Math.max(0, Math.min(1, e))), Dt(Pi));
  }
  function sw(t) {
    Mi() && (Q.poke.setAutoBudget(t), Dt(Pi));
  }
  function iw() {
    const t = Q.attachedSimulator;
    t && is && !is.wasPaused && t.setPaused(false), Q.syncFromEngine();
  }
  function vf() {
    o(Ar) && (C(Ar, false), Q.clearBudgetModalRequest(), iw(), is = null, Dt(Pi));
  }
  function ow() {
    if (!(!o(Ar) || !is)) {
      hc(is.tax);
      for (const t of mf) gf(t, is.percents[t]);
      vf();
    }
  }
  function aw() {
    const t = Mi(), e = Q.attachedSimulator;
    !t || !e || (o(Ar) || (is = {
      tax: t.cityTax,
      percents: {
        road: t.roadPercent,
        police: t.policePercent,
        fire: t.firePercent
      },
      wasPaused: e.paused
    }), C(Ar, true), queueMicrotask(() => {
      o(Ar) && (e.setPaused(true), Q.syncFromEngine());
    }), Dt(Pi));
  }
  function lw() {
    return Q.registerBudgetWait(aw), () => Q.registerBudgetWait(null);
  }
  function cw() {
    return o(Ar);
  }
  var uw = oe('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), dw = oe('<div class="hud-feedback svelte-15fxgtu"> </div>'), fw = oe('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function hw(t, e) {
    St(e, true);
    const n = ye(() => Q.totalFunds), r = ye(() => `${Q.cityMonth}/${Q.cityYear} \xB7 ${Q.cityName || "Micropolis"}`), s = ye(() => Q.simPaused ? "Paused" : Ws(Q.speedId).label), a = ye(() => `Tax: ${Q.cityTax}%`);
    let c = X(null), u = X(null), f = X(false);
    const h = (H, U) => {
      const le = U == null ? void 0 : U.getBoundingClientRect();
      return !!le && H.clientX >= le.left && H.clientX <= le.right && H.clientY >= le.top && H.clientY <= le.bottom;
    };
    ht(() => {
      const H = (U) => {
        C(f, h(U, o(c)) || o(m) !== null, true);
      };
      return addEventListener("pointermove", H, {
        passive: true
      }), () => removeEventListener("pointermove", H);
    });
    const g = (...H) => Jb(`hud-${H.join("+")}`, H), v = 240;
    let m = X(null);
    const _ = (H) => H === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: cr.length - 1
    }, x = (H) => H === "tax" ? Q.cityTax : Math.max(0, cr.findIndex((U) => U.id === Q.speedId));
    function b(H, U) {
      if (H === "tax") U !== Q.cityTax && hc(U);
      else {
        const le = cr[U];
        le && le.id !== Q.speedId && $t.dispatch(`sim.speed.${le.id}`, {
          source: "panel"
        });
      }
    }
    const E = ye(() => o(m) ? x(o(m).kind) : 0), L = ye(() => {
      var _a2;
      return o(m) ? o(m).kind === "tax" ? `${o(E)}%` : ((_a2 = cr[o(E)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function S(H, U) {
      if (H.button !== 0) return;
      H.preventDefault();
      const le = H.currentTarget;
      le.setPointerCapture(H.pointerId);
      const { min: ce, max: Oe } = _(U), Re = x(U), ut = le.getBoundingClientRect(), K = Math.max(4, Math.min(innerWidth - v - 4, H.clientX - (Re - ce) / (Oe - ce) * v));
      C(m, {
        kind: U,
        left: K,
        top: ut.bottom + 6,
        startX: H.clientX,
        start: Re,
        dragging: true,
        moved: false
      }, true);
    }
    function F(H) {
      var _a2;
      if (!((_a2 = o(m)) == null ? void 0 : _a2.dragging)) return;
      const { min: U, max: le } = _(o(m).kind);
      Math.abs(H.clientX - o(m).startX) > 3 && (o(m).moved = true);
      const ce = Math.max(U, Math.min(le, Math.round(o(m).start + (H.clientX - o(m).startX) / v * (le - U))));
      b(o(m).kind, ce);
    }
    function M() {
      if (!o(m)) return;
      const { kind: H, moved: U } = o(m);
      C(m, null), U || g(H === "tax" ? "budget" : "speed");
    }
    function I(H) {
      var _a2;
      !o(m) || o(m).dragging || ((_a2 = H.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || C(m, null);
    }
    function N(H) {
      if (!o(m)) return;
      if (H.key === "Escape") {
        C(m, null);
        return;
      }
      const U = H.key === "ArrowRight" || H.key === "ArrowUp" ? 1 : H.key === "ArrowLeft" || H.key === "ArrowDown" ? -1 : 0;
      if (!U) return;
      H.preventDefault(), H.stopPropagation();
      const { min: le, max: ce } = _(o(m).kind);
      b(o(m).kind, Math.max(le, Math.min(ce, x(o(m).kind) + U)));
    }
    var z = fw();
    Cn("pointerdown", Wr, I), Cn("keydown", Wr, N, true);
    let $;
    var ue = P(z), me = P(ue), Se = P(me);
    {
      let H = ye(() => `$${o(n).toLocaleString()}`);
      Cl(Se, {
        get value() {
          return o(H);
        }
      });
    }
    k(me), Kn(me, (H, U) => Jn == null ? void 0 : Jn(H, U), () => "Money: click to see the Budget; click again to put it away");
    var ee = A(me, 2), de = P(ee), J = P(de);
    Vb(J, {
      get month() {
        return Q.cityMonth;
      },
      get year() {
        return Q.cityYear;
      }
    }), k(de), Kn(de, (H, U) => Jn == null ? void 0 : Jn(H, U), () => "The date: click to see the Graphs; click again to put them away");
    var Y = A(de, 2), we = P(Y, true);
    k(Y), Kn(Y, (H, U) => Jn == null ? void 0 : Jn(H, U), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), k(ee), k(ue);
    var Z = A(ue, 2), he = P(Z), _e2 = P(he);
    af(_e2, {
      compact: true
    }), k(he), Kn(he, (H, U) => Jn == null ? void 0 : Jn(H, U), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Pe = A(he, 2), be = P(Pe, true);
    k(Pe), Kn(Pe, (H, U) => Jn == null ? void 0 : Jn(H, U), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var q = A(Pe, 2);
    let ae;
    var ke = P(q, true);
    k(q), Kn(q, (H, U) => Jn == null ? void 0 : Jn(H, U), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Ee = A(q, 2);
    dn(Ee, (H) => C(u, H), () => o(u)), Kn(Ee, (H, U) => Jn == null ? void 0 : Jn(H, U), () => "Keys and help (or press ?)"), k(Z);
    var te = A(Z, 2);
    {
      var Ie = (H) => {
        const U = ye(() => _(o(m).kind));
        var le = uw();
        let ce;
        var Oe = P(le), Re = P(Oe), ut = P(Re, true);
        k(Re);
        var K = A(Re), pe = P(K, true);
        k(K), k(Oe);
        var j = A(Oe, 2);
        Wt(j);
        var He = A(j, 2), Ue = P(He), $e = P(Ue, true);
        k(Ue);
        var st = A(Ue), et = P(st, true);
        k(st), k(He), k(le), ve(() => {
          fe(le, "aria-label", o(m).kind === "tax" ? "Tax rate" : "Speed"), ce = Pt(le, "", ce, {
            left: `${o(m).left ?? ""}px`,
            top: `${o(m).top ?? ""}px`,
            width: "240px"
          }), ie(ut, o(m).kind === "tax" ? "Tax" : "Speed"), ie(pe, o(L)), fe(j, "min", o(U).min), fe(j, "max", o(U).max), qn(j, o(E)), fe(j, "aria-label", o(m).kind === "tax" ? "Tax rate" : "Speed"), ie($e, o(m).kind === "tax" ? "lower" : "slower"), ie(et, o(m).kind === "tax" ? "higher" : "faster");
        }), re("input", j, (G) => o(m) && b(o(m).kind, Number(G.currentTarget.value))), V(H, le);
      };
      Le(te, (H) => {
        o(m) && H(Ie);
      });
    }
    var ze = A(te, 2);
    {
      var je = (H) => {
        var U = dw(), le = P(U, true);
        k(U), ve(() => ie(le, It.lastToolFeedback)), V(H, U);
      };
      Le(ze, (H) => {
        It.lastToolFeedback && H(je);
      });
    }
    k(z), dn(z, (H) => C(c, H), () => o(c)), ve(() => {
      $ = nt(z, 1, "game-hud svelte-15fxgtu", null, $, {
        "beside-toggle": !nn.shown,
        "see-through": o(f)
      }), fe(ee, "title", o(r)), ie(we, Q.cityName || "Micropolis"), ie(be, o(a)), ae = nt(q, 1, "hot hud-speed svelte-15fxgtu", null, ae, {
        paused: Q.simPaused
      }), ie(ke, o(s));
    }), re("click", me, () => g("budget")), re("click", de, () => g("graph")), re("click", Y, () => g("evaluation")), re("click", he, () => g("demand")), re("pointerdown", Pe, (H) => S(H, "tax")), re("pointermove", Pe, F), re("pointerup", Pe, M), Cn("pointercancel", Pe, M), re("pointerdown", q, (H) => S(H, "speed")), re("pointermove", q, F), re("pointerup", q, M), Cn("pointercancel", q, M), re("click", Ee, function(...H) {
      lf == null ? void 0 : lf.apply(this, H);
    }), V(t, z), xt();
  }
  sn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const pw = [
    {
      title: "Tools",
      rows: ic.flatMap((t) => t.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: Fd(e)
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
  var mw = oe('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), gw = oe('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), vw = oe('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function yw(t, e) {
    St(e, true);
    const n = ye(() => Io.open);
    function r() {
      Io.open = false;
    }
    const s = lf;
    function a(h) {
      return h.key === "?" || h.key === "/" && h.shiftKey;
    }
    zr(() => {
      const h = (g) => {
        if (!(!o(n) && !el())) {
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
    var c = Wn(), u = yt(c);
    {
      var f = (h) => {
        var g = vw(), v = yt(g), m = A(v, 2), _ = P(m), x = A(P(_), 2);
        k(_);
        var b = A(_, 2);
        ct(b, 21, () => pw, (J) => J.title, (J, Y) => {
          var we = gw(), Z = P(we), he = P(Z, true);
          k(Z);
          var _e2 = A(Z, 2);
          ct(_e2, 21, () => o(Y).rows, (Pe) => Pe.keys + Pe.action, (Pe, be) => {
            var q = mw(), ae = P(q), ke = P(ae), Ee = P(ke, true);
            k(ke), k(ae);
            var te = A(ae, 2), Ie = P(te, true);
            k(te), k(q), ve(() => {
              ie(Ee, o(be).keys), ie(Ie, o(be).action);
            }), V(Pe, q);
          }), k(_e2), k(we), ve(() => ie(he, o(Y).title)), V(J, we);
        }), k(b);
        var E = A(b, 2), L = A(P(E), 2), S = P(L), F = P(S);
        rn(), k(S);
        var M = A(S, 2), I = P(M);
        rn(), k(M);
        var N = A(M, 2), z = P(N);
        rn(), k(N);
        var $ = A(N, 2), ue = P($);
        rn(), k($);
        var me = A($, 2), Se = P(me);
        k(me);
        var ee = A(me, 2), de = P(ee);
        k(ee), k(L), k(E), rn(2), k(m), ve((J, Y, we, Z, he, _e2) => {
          fe(F, "href", J), fe(I, "href", Y), fe(z, "href", we), fe(ue, "href", Z), fe(Se, "href", he), fe(de, "href", _e2);
        }, [
          () => Hn("/guide.html"),
          () => Hn("/manual/tutorial.html"),
          () => Hn("/manual/reference.html"),
          () => Hn("/manual/inside.html"),
          () => Hn("/manual/index.html"),
          () => Hn("/about.html")
        ]), re("click", v, r), re("click", x, r), V(h, g);
      };
      Le(u, (h) => {
        o(n) && h(f);
      });
    }
    V(t, c), xt();
  }
  sn([
    "click"
  ]);
  const Mn = "center", $n = (t) => (t % 360 + 360) % 360, pc = (t, e) => $n(Math.atan2(t, -e) * 180 / Math.PI), mc = (t) => {
    const e = t * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, ts = (t, e) => {
    const n = Math.abs($n(t) - $n(e));
    return n > 180 ? 360 - n : n;
  }, Fl = 1e-9, yf = (t, e) => t.subtend >= 360 || ts(e, t.direction) <= t.subtend / 2 + Fl, bf = (t, e) => e.inner ?? t.center.radius, bw = (t, e, n) => n >= bf(t, e) && (e.outer == null || n < e.outer);
  function ww(t, e, n) {
    const r = Math.hypot(e, n);
    if (r < t.center.radius) return t.center.target ? Mn : null;
    const s = pc(e, n);
    let a = null;
    for (const c of t.slices) c.enabled === false || !bw(t, c, r) || !yf(c, s) || (!a || ts(s, c.direction) < ts(s, a.direction) - Fl || Math.abs(ts(s, c.direction) - ts(s, a.direction)) <= Fl && (c.ring ?? 0) < (a.ring ?? 0)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function Bu(t, e, n) {
    for (let r = t.length - 1; r >= 0; r--) {
      const s = t[r];
      if (e >= s.x && e < s.x + s.w && n >= s.y && n < s.y + s.h) return s.id;
    }
    return null;
  }
  function Nl(t, e, n) {
    const r = t.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const s = Math.min(...r.map((c) => c.ring ?? 0));
    let a = null;
    for (const c of r) (c.ring ?? 0) !== s || !yf(c, e) || (!a || ts(e, c.direction) < ts(e, a.direction)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function $u(t, e, n) {
    const r = bf(t, e), s = e.outer ?? n, a = (v) => +v.toFixed(3);
    if (e.subtend >= 360) {
      const v = (m) => `M ${a(m)} 0 A ${a(m)} ${a(m)} 0 1 1 ${a(-m)} 0 A ${a(m)} ${a(m)} 0 1 1 ${a(m)} 0 Z`;
      return r > 0 ? `${v(s)} ${v(r)}` : v(s);
    }
    const c = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, f = (v, m) => {
      const _ = mc(v);
      return `${a(_.x * m)} ${a(_.y * m)}`;
    }, h = e.subtend > 180 ? 1 : 0, g = r > 0 ? `L ${f(u, r)} A ${a(r)} ${a(r)} 0 ${h} 0 ${f(c, r)}` : "L 0 0";
    return `M ${f(c, s)} A ${a(s)} ${a(s)} 0 ${h} 1 ${f(u, s)} ${g} Z`;
  }
  function wf(t) {
    const { count: e, first: n = 0, clockwise: r = true, gap: s = 0, inner: a, outer: c, ring: u } = t;
    if (!(e >= 1)) return [];
    const f = 360 / e, h = t.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (g, v) => {
      var _a2;
      const m = {
        id: ((_a2 = t.ids) == null ? void 0 : _a2[v]) ?? `${h}${v}`,
        direction: $n(n + (r ? 1 : -1) * v * f),
        subtend: Math.max(0, f - s)
      };
      return a !== void 0 && (m.inner = a), c !== void 0 && (m.outer = c), u !== void 0 && (m.ring = u), m;
    });
  }
  function _w(t, e = {}) {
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
  const Wa = 10;
  function kw(t, e, n = false, r = {}) {
    const s = $n(t), a = mc(s), c = s <= Wa || s >= 360 - Wa, u = Math.abs(s - 180) <= Wa;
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
    const h = s < 180, g = Math.abs(s - 90) <= 22.5 || Math.abs(s - 270) <= 22.5, v = s < 90 || s > 270, m = r.justify === "away" ? g ? "middle" : v ? "bottom" : "top" : "first", _ = r.flow === "away" ? h ? "right" : "left" : m === "bottom" ? "up" : "down";
    return {
      ...f,
      anchor: h ? "start" : "end",
      baseline: "middle",
      justify: m,
      flow: _
    };
  }
  function Sw(t, e, n = {}) {
    if (!t.length) return wf({
      ...n,
      count: e.length,
      ids: e
    });
    const r = [
      ...t
    ].map((x) => ({
      ...x,
      direction: $n(x.direction)
    })).sort((x, b) => x.direction - b.direction), s = r.map((x, b) => {
      const E = r[(b + 1) % r.length], L = r.length === 1 ? 360 : $n(E.direction - x.direction) || 360;
      return {
        from: x.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), a = s.reduce((x, b) => x + b.size, 0);
    for (const x of s) x.share = e.length * x.size / a, x.count = Math.floor(x.share);
    let c = e.length - s.reduce((x, b) => x + b.count, 0);
    for (const x of [
      ...s
    ].sort((b, E) => E.share - E.count - (b.share - b.count))) {
      if (c-- <= 0) break;
      x.count++;
    }
    const u = r.map((x) => ({
      ...x,
      pinned: true
    }));
    let f = 0;
    for (const x of s) for (let b = 1; b <= x.count; b++) u.push({
      id: e[f++],
      direction: $n(x.from + x.size * b / (x.count + 1)),
      pinned: false
    });
    u.sort((x, b) => x.direction - b.direction);
    const h = u.length;
    if (h === 1) return _w(u, n);
    const g = (x) => $n(u[(x + 1) % h].direction - u[x].direction) || 360, v = u.map((x, b) => g(b) / 2), m = u.map((x, b) => g((b + h - 1) % h) / 2);
    u.forEach((x, b) => {
      if (!x.pinned) return;
      const E = Math.min(m[b], v[b]);
      m[b] = v[b] = E, v[(b + h - 1) % h] = g((b + h - 1) % h) - E, m[(b + 1) % h] = g(b) - E;
    });
    const _ = n.gap ?? 0;
    return u.map((x, b) => {
      const E = x.direction - m[b], L = x.direction + v[b], S = {
        id: x.id,
        direction: $n((E + L) / 2),
        subtend: Math.max(0, L - E - _)
      };
      return n.inner !== void 0 && (S.inner = n.inner), n.outer !== void 0 && (S.outer = n.outer), n.ring !== void 0 && (S.ring = n.ring), S;
    });
  }
  function xw(t, e, n, r = {}) {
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
        const m = h[g], _ = h[v];
        if (m.left < _.right + s && _.left < m.right + s && m.top < _.bottom + s && _.top < m.bottom + s) return true;
      }
      return false;
    };
    for (let f = n; f < c; f += a) if (!u(f)) return f;
    return c;
  }
  const Tw = 12;
  function os(t, e = []) {
    const n = t.count ?? e.length, r = t.evenify === false ? 0 : t.evenify === "always" ? 1 / 0 : t.evenify === true || t.evenify === void 0 ? Tw : t.evenify, s = n % 2 === 1 && n + 1 <= r ? n + 1 : n, a = wf({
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
  const Wu = (t) => !!t && t.kind !== "linear";
  function Dn(t, e) {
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
  function Ew(t, e, n = "Back") {
    if (t.keepShape) return t;
    const r = t.shape.slices.map((u) => t.items[u.id]).filter((u) => !!u), s = r.map((u, f) => `i${f}`), a = Sw([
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
  const zu = {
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
  function Hu(t) {
    return t ? Object.keys(zu).filter((e) => t[e]).map((e) => `${zu[e]}:${t[e]}`).join(";") : "";
  }
  const Aw = {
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
  class Pw {
    constructor(e, n = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Aw,
        ...n
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === Mn) return 0;
      const n = (_a2 = Dn(this.pie, e)) == null ? void 0 : _a2.pull;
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? Mn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = Nl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(n);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        Mn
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
      if (this.pie.linear) return Bu(this.targets, this.x, this.y);
      const e = this.pie.shape, n = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Nl(e, pc(this.sx, this.sy)) : this.current;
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
      return Bu(this.targets, this.x, this.y) ?? ww(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === Mn) return !!this.pie.shape.center.target;
      const n = Dn(this.pie, e);
      return n && n.list && !n.label ? false : n ? !n.disabled && (!(n.readout || n.info) || !!n.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== Mn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === Mn) return false;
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
  var Mw = oe('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Cw = oe('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Rw = oe('<span tabindex="-1"><!> <!></span>'), Lw = ur('<circle class="shadow svelte-aa7qmt"></circle>'), Iw = ur("<path></path>"), Ow = ur('<path class="lit svelte-aa7qmt"></path>'), Fw = ur('<line class="edge svelte-aa7qmt"></line>'), Nw = ur("<line></line>"), Dw = ur('<line class="notch passed svelte-aa7qmt"></line>'), Uw = oe("<div><!> <!></div>"), Bw = oe('<span class="title svelte-aa7qmt"> </span>'), $w = oe("<span> </span>"), Ww = oe('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), zw = ur('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), Hw = oe("<!>  <!>", 1);
  function Fo(t, e) {
    St(e, true);
    const n = (W, se = ga, Fe = ga, Ze = ga) => {
      const at = ye(() => se().radio ? "menuitemradio" : se().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Je = Rw(), bt = P(Je);
      {
        var _t2 = (wt) => {
          var wn = Mw(), Yn = P(wn, true);
          k(wn), ve(() => ie(Yn, se().radio ? se().checked ? "\u25C9" : "\u25CB" : se().checked ? "\u2611" : "\u2610")), V(wt, wn);
        };
        Le(bt, (wt) => {
          o(at) !== "menuitem" && wt(_t2);
        });
      }
      var en = A(bt, 1, true), At = A(en);
      {
        var Sn = (wt) => {
          var wn = Cw(), Yn = P(wn, true);
          k(wn), ve((jn) => ie(Yn, jn), [
            () => E(se())
          ]), V(wt, wn);
        }, y = ye(() => E(se()));
        Le(At, (wt) => {
          o(y) && wt(Sn);
        });
      }
      k(Je), ve((wt, wn) => {
        nt(Je, 1, pr([
          "label",
          {
            entry: Ze(),
            current: o(I) === Fe(),
            off: se().disabled,
            readout: se().readout,
            info: se().info || se().readout,
            wrap: se().wrap
          }
        ]), "svelte-aa7qmt"), fe(Je, "role", o(at)), fe(Je, "aria-checked", o(at) === "menuitem" ? void 0 : !!se().checked), Pt(Je, wt), fe(Je, "aria-disabled", se().disabled || void 0), fe(Je, "aria-haspopup", se().submenu ? "menu" : void 0), fe(Je, "aria-roledescription", se().info || se().readout ? "information" : void 0), fe(Je, "title", se().about), fe(Je, "data-target", Fe()), ie(en, wn);
      }, [
        () => Hu(se().colors),
        () => on(se(), Fe())
      ]), re("click", Je, () => tr(Fe())), V(W, Je);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let s = Lt(e, "pressed", 3, true), a = Lt(e, "pinned", 3, false), c = Lt(e, "policy", 19, () => ({})), u = Lt(e, "shadow", 19, () => ({})), f = Lt(e, "lock", 3, false), h = Lt(e, "backSlice", 3, false), g = Lt(e, "title", 3, true), v = Lt(e, "describe", 3, true), m = Lt(e, "edgeSlide", 3, false), _ = Lt(e, "marks", 3, r), x = Lt(e, "layout", 19, () => ({})), b = null;
    const E = (W) => {
      if (!_()) return "";
      const se = {
        ...r,
        ..._()
      };
      return W.submenu ? Wu(W.submenu) ? se.pie : se.menu : W.info || W.readout || W.disabled ? "" : se.command;
    };
    let L = X(Ot([]));
    const S = ye(() => o(L).length ? o(L)[o(L).length - 1].pie : e.pie), F = ye(() => o(L).length ? o(L)[o(L).length - 1].at : e.at);
    let M = {
      x: 0,
      y: 0
    }, I = X(null), N = X(false), z = X(0), $ = X(0), ue = 0, me = X(void 0), Se = X(null);
    const ee = ye(() => {
      var _a2;
      return ((_a2 = o(S).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), de = ye(() => o(Se) && o(Se).pie === o(S) ? o(Se).radius : o(ee)), J = ye(() => e.radius ?? o(de) + 44), Y = ye(() => o(S).shape.center.radius), we = ye(() => e.edge ?? o(Y) + Math.max(12, (o(de) - o(Y)) * 0.55)), Z = ye(() => u().radius ?? o(de) + 64), he = ye(() => o(Z) + 96), _e2 = ye(() => u().opacity ?? 0.72), Pe = ye(() => o(_e2) * 0.55), be = ye(() => o(S).linear ? 4 : 10), q = ye(() => !!o(S).linear), ae = 96;
    let ke = X(Ot({
      top: -(o(de) + 24),
      bottom: o(de) + 24
    }));
    const Ee = (W, se) => {
      const Fe = W * Math.PI / 180;
      return {
        x: +(Math.sin(Fe) * se).toFixed(3),
        y: +(-Math.cos(Fe) * se).toFixed(3)
      };
    }, te = ye(() => o(S).shape.slices.length < 2 ? [] : o(S).shape.slices.map((W) => W.direction - W.subtend / 2)), Ie = ye(() => o(I) && o(I) !== Mn ? o(S).shape.slices.find((W) => (W.id === o(I) || o(I).startsWith(`${W.id}.`)) && !!o(S).items[W.id]) : void 0), ze = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, je = {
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
    let H = null;
    function U(W, se) {
      H && H.item !== W && le(), !(!(W == null ? void 0 : W.preview) || W.disabled || (H == null ? void 0 : H.n) === se) && (H = {
        item: W,
        n: se
      }, W.preview(se));
    }
    function le() {
      var _a2, _b2;
      const W = H;
      H = null, (_b2 = W == null ? void 0 : (_a2 = W.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function ce() {
      var _a2;
      if (b) {
        if (C(z, b.pulled, true), b.open) {
          const W = b.current && b.current !== Mn ? Dn(o(S), b.current) : void 0;
          (W == null ? void 0 : W.pull) && C($, b.pullFrom(b.current), true), U(W, o(z));
        }
        b.current !== o(I) && (C(I, b.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, o(I), o(I) ? Dn(o(S), o(I)) : void 0)), C(N, a() || b.visible, true);
      }
    }
    function Oe(W, se = false) {
      var _a2, _b2;
      if (ce(), !!W) {
        if ("read" in W) {
          gn(W.read);
          return;
        }
        if ("cancelled" in W && !se && o(L).length && (W = {
          chosen: pi
        }), "chosen" in W) {
          const Fe = W.chosen, Ze = Fe === Mn ? void 0 : Dn(o(S), Fe);
          if ((Ze == null ? void 0 : Ze.preview) && ((H == null ? void 0 : H.item) !== Ze && U(Ze, 1), H = null), Fe === pi && o(L).length) {
            C(L, o(L).slice(0, -1).map((at, Je, bt) => Je === bt.length - 1 ? {
              ...at,
              at: {
                ...M
              }
            } : at), true), o(L).length || C(Re, {
              ...M
            }, true), Qe(false);
            return;
          }
          if (Ze && Wu(Ze.submenu)) {
            const at = o(S).shape.slices.find((Je) => Je.id === Fe.split(".")[0]);
            C(L, [
              ...o(L),
              {
                pie: h() ? Ew(Ze.submenu, (at == null ? void 0 : at.direction) ?? 0) : Ze.submenu,
                at: {
                  ...M
                }
              }
            ], true), Qe(false);
            return;
          }
          Ct(), C(L, [], true), et(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Fe, Ze);
          return;
        }
        Ct(), C(L, [], true), et(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Re = X(null);
    const ut = ye(() => o(Re) ?? e.at);
    let K = X(Ot({
      x: 0,
      y: 0
    }));
    const pe = ye(() => {
      const W = (o(L).length ? o(F) : o(ut)) ?? e.at;
      return W ? {
        x: W.x + o(K).x,
        y: W.y + o(K).y
      } : null;
    });
    let j = X(null), He = false, Ue = false;
    const $e = () => typeof document < "u" && !!document.pointerLockElement;
    function st() {
      var _a2, _b2;
      if ($e() || typeof document > "u") return;
      const W = document.documentElement;
      try {
        const se = (_a2 = W.requestPointerLock) == null ? void 0 : _a2.call(W);
        Ue = true, (_b2 = se == null ? void 0 : se.catch) == null ? void 0 : _b2.call(se, () => Ue = false);
      } catch {
        Ue = false;
      }
    }
    function et() {
      Ue && (Ue = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function G() {
      const W = o(pe);
      b && W && $e() && C(j, {
        x: W.x + b.x,
        y: W.y + b.y
      }, true);
    }
    ht(() => (o(pe), gr(G), document.addEventListener("pointerlockchange", G), () => document.removeEventListener("pointerlockchange", G)));
    function xe(W) {
      M = {
        x: W.clientX,
        y: W.clientY
      };
      const se = o(pe);
      if (W.clientX, W.clientY, !b || !se) return;
      const Fe = !!document.pointerLockElement;
      Fe ? b.motion(W.movementX, W.movementY, W.timeStamp) : b.pointer(W.clientX - se.x, W.clientY - se.y, W.timeStamp), C(j, Fe ? {
        x: se.x + b.x,
        y: se.y + b.y
      } : null, true), ce();
    }
    function Ve(W) {
      !b || a() || (W.preventDefault(), W.stopPropagation());
    }
    function Ge() {
      const W = (Ze) => {
        Ze.preventDefault(), Ze.stopPropagation(), se();
      }, se = () => {
        window.removeEventListener("click", W, true), clearTimeout(Fe);
      };
      window.addEventListener("click", W, true);
      const Fe = setTimeout(se, 400);
    }
    function it(W) {
      !b || a() || (W.preventDefault(), W.stopPropagation(), b.press(W.timeStamp), ce());
    }
    function vt(W) {
      !b || a() || (W.preventDefault(), W.stopPropagation(), He = false, $e() || C(j, null), Oe(b.release(W.timeStamp)), b || Ge());
    }
    const Me = /* @__PURE__ */ new Set(), Be = {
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
    function mt(W) {
      Me.delete(W.key);
    }
    function zt(W) {
      var _a2, _b2;
      if (!b) return;
      if (W.key === "Escape") {
        W.preventDefault(), Oe(b.cancel(), true);
        return;
      }
      if (Be[W.key] && o(q)) {
        W.preventDefault(), W.stopPropagation(), b.step(W.key === "ArrowDown" || W.key === "ArrowRight" ? 1 : -1, W.timeStamp), ce();
        return;
      }
      if (Be[W.key]) {
        W.preventDefault(), W.stopPropagation(), Me.add(W.key);
        let Ze = 0, at = 0;
        for (const Je of Me) Ze += Be[Je][0], at += Be[Je][1];
        (Ze || at) && b.aim(pc(Ze, at), W.timeStamp), ce();
        return;
      }
      if (W.key === "Tab") {
        W.preventDefault(), W.stopPropagation(), b.step(W.shiftKey ? -1 : 1, W.timeStamp), ce();
        return;
      }
      if (W.key === "Enter" || W.key === " ") {
        W.preventDefault(), W.stopPropagation(), Oe(b.choose(W.timeStamp), true);
        return;
      }
      if ((W.key === "+" || W.key === "=" || W.key === "-") && o(I) && ((_a2 = Dn(o(S), o(I))) == null ? void 0 : _a2.pull)) {
        W.preventDefault(), W.stopPropagation(), b.nudge(W.key === "-" ? -1 : 1), ce();
        return;
      }
      const se = je[W.code];
      if (se === void 0) return;
      W.preventDefault();
      const Fe = se === "center" ? o(S).shape.center.target ? Mn : null : Nl(o(S).shape, se);
      Fe && (Fe === Mn || o(S).items[Fe] && !((_b2 = o(S).items[Fe]) == null ? void 0 : _b2.disabled)) && Oe({
        chosen: Fe
      });
    }
    function Tt() {
      b && (b.tick(performance.now()), ce(), o(N) || (ue = requestAnimationFrame(Tt)));
    }
    function Qe(W = s()) {
      if (Ct(), !e.at) return;
      C(K, {
        x: 0,
        y: 0
      }, true), C(j, null), o(L).length || o(Re) ? {
        ...M
      } : {
        ...e.at
      }, b = new Pw(o(S), c());
      const se = performance.now();
      He = W && !a(), He && !o(L).length && !o(Re) && ({
        ...e.at
      }, f() && st()), W && !a() ? b.press(se) : b.openClicked(se), ce(), G(), window.addEventListener("pointermove", xe, true), window.addEventListener("pointerdown", it, true), window.addEventListener("pointerup", vt, true), window.addEventListener("keydown", zt, true), window.addEventListener("keyup", mt, true);
      for (const Fe of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Fe, Ve, true);
      o(N) || (ue = requestAnimationFrame(Tt));
    }
    function Ct() {
      if (le(), b = null, C(I, null), C(z, 0), C(N, false), !(typeof window > "u")) {
        cancelAnimationFrame(ue), window.removeEventListener("pointermove", xe, true), window.removeEventListener("pointerdown", it, true), window.removeEventListener("pointerup", vt, true), window.removeEventListener("keydown", zt, true), window.removeEventListener("keyup", mt, true);
        for (const W of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(W, Ve, true);
        Me.clear();
      }
    }
    ht(() => (e.at, e.pie, a(), gr(() => {
      C(L, [], true), C(Re, null), Qe();
    }), () => gr(Ct))), Xl(() => {
      Ct(), et();
    }), ht(() => {
      if (!o(N) || !o(me) || !e.at) return;
      const W = o(me), se = o(pe) ?? e.at, Fe = o(de), Ze = requestAnimationFrame(() => {
        var _a2, _b2;
        if (!b) return;
        const at = (_a2 = o(S).labels) == null ? void 0 : _a2.fit;
        if (at && !o(q)) {
          const bt = [
            ...W.querySelectorAll(".group[data-dir]")
          ].map((At) => {
            const Sn = At.getBoundingClientRect(), y = mc(Number(At.dataset.dir));
            return {
              left: Sn.left - se.x,
              right: Sn.right - se.x,
              top: Sn.top - se.y,
              bottom: Sn.bottom - se.y,
              dx: y.x,
              dy: y.y
            };
          }), _t2 = typeof at == "object" ? at : {}, en = xw(bt, Fe, o(ee), _t2);
          if (en !== Fe) {
            C(Se, {
              pie: o(S),
              radius: en
            });
            return;
          }
        }
        const Je = [
          ...W.querySelectorAll(".group")
        ].map((bt) => bt.getBoundingClientRect());
        if (Je.length) {
          const bt = o(q) ? -1 / 0 : o(we), _t2 = Math.round(Math.min(-bt, ...Je.map((At) => At.top - se.y))), en = Math.round(Math.max(bt, ...Je.map((At) => At.bottom - se.y)));
          (_t2 !== o(ke).top || en !== o(ke).bottom) && C(ke, {
            top: _t2,
            bottom: en
          }, true);
        }
        if (Je.length && !o(K).x && !o(K).y && !jt && typeof innerWidth == "number") {
          const _t2 = (_b2 = W.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), At = v() && (!!o(S).note || Object.values(o(S).items).some((_n) => _n == null ? void 0 : _n.about)) ? [
            ...Je,
            {
              left: se.x,
              right: se.x,
              top: se.y + o(ke).bottom + o(be),
              bottom: se.y + o(ke).bottom + o(be) + ae
            }
          ] : [
            ...Je
          ];
          _t2 && At.push({
            left: se.x - _t2.width / 2,
            right: se.x + _t2.width / 2,
            top: se.y + o(ke).top - o(be) - _t2.height,
            bottom: se.y + o(ke).top - o(be)
          });
          const Sn = Math.min(...At.map((_n) => _n.left)), y = Math.max(...At.map((_n) => _n.right)), wt = Math.min(...At.map((_n) => _n.top)), wn = Math.max(...At.map((_n) => _n.bottom)), Yn = Sn < 4 ? 4 - Sn : y > innerWidth - 4 ? innerWidth - 4 - y : 0, jn = wt < 4 ? 4 - wt : wn > innerHeight - 4 ? innerHeight - 4 - wn : 0;
          if (Yn || jn) {
            const _n = {
              x: Math.round(Yn),
              y: Math.round(jn)
            };
            m() ? tt(_n) : C(K, _n, true);
            return;
          }
        }
        b.targets = [
          ...W.querySelectorAll("[data-target]")
        ].map((bt) => {
          const _t2 = bt.getBoundingClientRect();
          return {
            id: bt.dataset.target ?? "",
            x: _t2.left - se.x,
            y: _t2.top - se.y,
            w: _t2.width,
            h: _t2.height
          };
        });
      });
      return () => cancelAnimationFrame(Ze);
    });
    let jt = false;
    function tt(W) {
      jt = true;
      const se = performance.now(), Fe = 180, Ze = (at) => {
        const Je = Math.min(1, (at - se) / Fe), bt = 1 - (1 - Je) ** 3;
        C(K, {
          x: Math.round(W.x * bt),
          y: Math.round(W.y * bt)
        }, true);
        const _t2 = o(pe);
        b && _t2 && $e() && C(j, {
          x: _t2.x + b.x,
          y: _t2.y + b.y
        }, true), Je < 1 && b ? requestAnimationFrame(Ze) : jt = false;
      };
      requestAnimationFrame(Ze);
    }
    const on = (W, se) => {
      var _a2;
      return ((_a2 = W == null ? void 0 : W.pull) == null ? void 0 : _a2.text) && o(I) === se && o(z) ? W.pull.text(o(z)) : W == null ? void 0 : W.label;
    }, bn = ye(() => {
      const W = o(I) && o(I) !== Mn ? Dn(o(S), o(I)) : void 0, se = (W == null ? void 0 : W.pull) && o(S).shape.slices.find((at) => {
        var _a2;
        return at.id === ((_a2 = o(I)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(W == null ? void 0 : W.pull) || !se) return [];
      const { step: Fe, most: Ze = 1 / 0 } = W.pull;
      return Array.from({
        length: Math.max(0, Math.min(Ze, Math.floor(o(z)) + Math.ceil(120 / Fe), 400) - 1)
      }, (at, Je) => {
        const bt = Ee(se.direction, o($) + (Je + 1) * Fe), [_t2, en] = [
          Ee(se.direction + 90, 1).x,
          Ee(se.direction + 90, 1).y
        ], At = (Je + 2) % 10 && Fe < 10 ? 4 : 9;
        return {
          x1: bt.x - _t2 * At,
          y1: bt.y - en * At,
          x2: bt.x + _t2 * At,
          y2: bt.y + en * At,
          passed: Je + 2 <= o(z)
        };
      });
    }), an = ye(() => {
      var _a2;
      const W = o(I) && o(I) !== Mn ? Dn(o(S), o(I)) : void 0, se = ((_a2 = W == null ? void 0 : W.pull) == null ? void 0 : _a2.smooth) && o(S).shape.slices.find((Fe) => {
        var _a3;
        return Fe.id === ((_a3 = o(I)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(W == null ? void 0 : W.pull) || !se ? null : {
        a: Ee(se.direction, o(Y)),
        b: Ee(se.direction, o(z) <= 1 ? o(Y) + (o($) - o(Y)) * o(z) : o($) + (o(z) - 1) * W.pull.step)
      };
    });
    let ln = X(null), Gt = X(0);
    ht(() => {
      o(pn), o(pe), o(K);
      const W = o(ln);
      if (!W || typeof innerWidth != "number") return;
      const se = requestAnimationFrame(() => {
        const Fe = W.getBoundingClientRect(), Ze = 4, at = Fe.left - o(Gt), Je = Fe.right - o(Gt);
        C(Gt, at < Ze ? Ze - at : Je > innerWidth - Ze ? innerWidth - Ze - Je : 0, true);
      });
      return () => cancelAnimationFrame(se);
    });
    const En = ye(() => {
      var _a2;
      return o(I) && o(I) !== Mn ? ((_a2 = Dn(o(S), o(I))) == null ? void 0 : _a2.about) ?? "" : "";
    }), pn = ye(() => o(En) || (o(I) ? "" : o(S).note ?? ""));
    function tr(W) {
      var _a2;
      const se = Dn(o(S), W);
      !a() || !se || se.disabled || ((se.info || se.readout) && !se.submenu ? gn(W) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, W, se));
    }
    function mn(W) {
      const se = {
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
      }[W.anchor], Fe = {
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
        translate: `${se[0]} ${Fe[0]}`,
        origin: `${se[1]} ${Fe[1]}`,
        align: at
      };
    }
    const ot = (W) => (W ?? "").replace(/\s*\n\s*/g, " "), Ne = (W) => W ? W.submenu ? ", submenu" : W.info || W.readout ? ", information" : W.disabled ? ", unavailable" : W.radio || W.checked !== void 0 ? W.checked ? ", checked" : ", not checked" : "" : "";
    let Xt = X("");
    function gn(W) {
      var _a2;
      const se = Dn(o(S), W), Fe = [
        ot(se == null ? void 0 : se.label),
        se == null ? void 0 : se.about
      ].filter(Boolean).join(". ");
      C(Xt, o(Xt) === Fe ? `${Fe} ` : Fe, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, W, se);
    }
    var vn = Hw(), cs = yt(vn);
    {
      var us = (W) => {
        const se = ye(() => o(pe) ?? e.at);
        var Fe = Ww();
        let Ze;
        var at = P(Fe), Je = P(at), bt = P(Je), _t2 = P(bt);
        Pt(_t2, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var en = A(_t2);
        Pt(en, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var At = A(en);
        Pt(At, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Sn = A(At);
        Pt(Sn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), k(bt), k(Je);
        var y = A(Je);
        {
          var wt = (qe) => {
            var Ce = Lw();
            ve(() => {
              fe(Ce, "r", o(he)), fe(Ce, "fill", `url(#${ze})`);
            }), V(qe, Ce);
          };
          Le(y, (qe) => {
            o(q) || qe(wt);
          });
        }
        var wn = A(y);
        {
          var Yn = (qe) => {
            var Ce = Wn(), lt = yt(Ce);
            ct(lt, 17, () => o(S).shape.slices, (tn) => tn.id, (tn, cn) => {
              const kt = ye(() => o(S).items[o(cn).id]);
              var qt = Iw();
              ve((xn) => {
                var _a2;
                fe(qt, "d", xn), fe(qt, "data-slot", o(cn).id), nt(qt, 0, pr([
                  "hit",
                  {
                    off: !o(kt) || o(cn).enabled === false || ((_a2 = o(kt)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => $u(o(S).shape, o(cn), o(J))
              ]), re("click", qt, () => tr(o(cn).id)), V(tn, qt);
            }), V(qe, Ce);
          };
          Le(wn, (qe) => {
            a() && !o(q) && qe(Yn);
          });
        }
        var jn = A(wn);
        {
          var _n = (qe) => {
            var Ce = Ow();
            ve((lt) => fe(Ce, "d", lt), [
              () => $u(o(S).shape, o(Ie), o(we))
            ]), V(qe, Ce);
          };
          Le(jn, (qe) => {
            o(Ie) && !o(q) && qe(_n);
          });
        }
        var Jt = A(jn);
        ct(Jt, 17, () => o(q) ? [] : o(te), oo, (qe, Ce) => {
          const lt = ye(() => Ee(o(Ce), o(Y))), tn = ye(() => Ee(o(Ce), o(we)));
          var cn = Fw();
          ve(() => {
            fe(cn, "x1", o(lt).x), fe(cn, "y1", o(lt).y), fe(cn, "x2", o(tn).x), fe(cn, "y2", o(tn).y);
          }), V(qe, cn);
        });
        var nr = A(Jt);
        ct(nr, 17, () => o(bn), oo, (qe, Ce) => {
          var lt = Nw();
          ve(() => {
            fe(lt, "x1", o(Ce).x1), fe(lt, "y1", o(Ce).y1), fe(lt, "x2", o(Ce).x2), fe(lt, "y2", o(Ce).y2), nt(lt, 0, pr([
              "notch",
              {
                passed: o(Ce).passed
              }
            ]), "svelte-aa7qmt");
          }), V(qe, lt);
        });
        var zn = A(nr);
        {
          var yr = (qe) => {
            var Ce = Dw();
            ve(() => {
              fe(Ce, "x1", o(an).a.x), fe(Ce, "y1", o(an).a.y), fe(Ce, "x2", o(an).b.x), fe(Ce, "y2", o(an).b.y);
            }), V(qe, Ce);
          };
          Le(zn, (qe) => {
            o(an) && qe(yr);
          });
        }
        var fr = A(zn);
        k(at);
        var dt = A(at, 2);
        ct(dt, 17, () => o(S).shape.slices, (qe) => qe.id, (qe, Ce) => {
          const lt = ye(() => o(S).items[o(Ce).id]);
          var tn = Wn(), cn = yt(tn);
          {
            var kt = (qt) => {
              const xn = ye(() => {
                var _a2;
                return kw(o(Ce).direction, o(de), (_a2 = o(S).labels) == null ? void 0 : _a2.rotate, {
                  ...x(),
                  ...o(S).labels,
                  ...o(lt).layout
                });
              }), js = ye(() => mn(o(xn)));
              var Mr = Uw();
              let Ni;
              var Vr = P(Mr);
              {
                var fs = (rr) => {
                  n(rr, () => o(lt), () => o(Ce).id, () => false);
                };
                Le(Vr, (rr) => {
                  o(lt).label && rr(fs);
                });
              }
              var Di = A(Vr, 2);
              ct(Di, 17, () => o(lt).list ?? [], oo, (rr, sa, hs) => {
                n(rr, () => o(sa), () => `${o(Ce).id}.${hs}`, () => true);
              }), k(Mr), ve(() => {
                nt(Mr, 1, pr([
                  "group",
                  `flow-${o(xn).flow}`
                ]), "svelte-aa7qmt"), fe(Mr, "data-dir", o(Ce).direction), Ni = Pt(Mr, "", Ni, {
                  left: `${o(xn).x ?? ""}px`,
                  top: `${o(xn).y ?? ""}px`,
                  translate: o(js).translate,
                  "transform-origin": o(js).origin,
                  "align-items": o(q) ? "stretch" : o(js).align,
                  transform: o(xn).rotate ? `rotate(${o(xn).rotate}deg)` : void 0
                });
              }), V(qt, Mr);
            };
            Le(cn, (qt) => {
              var _a2;
              o(lt) && (o(lt).label || ((_a2 = o(lt).list) == null ? void 0 : _a2.length)) && qt(kt);
            });
          }
          V(qe, tn);
        });
        var D = A(dt, 2);
        {
          var ne = (qe) => {
            var Ce = Bw();
            let lt;
            var tn = P(Ce, true);
            k(Ce), ve(() => {
              lt = Pt(Ce, "", lt, {
                "--t": `${o(ke).top - o(be)}px`
              }), ie(tn, o(S).label);
            }), V(qe, Ce);
          };
          Le(D, (qe) => {
            g() && o(S).label && qe(ne);
          });
        }
        var Ye = A(D, 2);
        {
          var Xe = (qe) => {
            var Ce = $w();
            let lt;
            var tn = P(Ce, true);
            k(Ce), dn(Ce, (cn) => C(ln, cn), () => o(ln)), ve(() => {
              nt(Ce, 1, pr([
                "about",
                {
                  note: !o(En)
                }
              ]), "svelte-aa7qmt"), lt = Pt(Ce, "", lt, {
                "--d": `${o(ke).bottom + o(be)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${o(Gt) ?? ""}px`
              }), ie(tn, o(pn));
            }), V(qe, Ce);
          };
          Le(Ye, (qe) => {
            v() && o(pn) && qe(Xe);
          });
        }
        var Ft = A(Ye, 2), Qt = P(Ft, true);
        k(Ft);
        var An = A(Ft, 2), Ht = P(An, true);
        k(An), k(Fe), dn(Fe, (qe) => C(me, qe), () => o(me)), ve((qe, Ce) => {
          nt(Fe, 1, pr([
            "pie",
            {
              pinned: a(),
              linear: o(q)
            }
          ]), "svelte-aa7qmt"), Ze = Pt(Fe, qe, Ze, {
            left: `${o(se).x ?? ""}px`,
            top: `${o(se).y ?? ""}px`
          }), fe(Fe, "aria-label", o(S).label ?? "Pie menu"), fe(bt, "id", ze), fe(bt, "r", o(he)), fe(_t2, "stop-opacity", o(Pe)), fe(en, "offset", 0.55 * o(de) / o(he)), fe(en, "stop-opacity", o(Pe)), fe(At, "offset", o(Z) / o(he)), fe(At, "stop-opacity", o(_e2)), fe(fr, "r", o(q) ? 0 : o(Y)), nt(fr, 0, pr([
            "center",
            {
              current: o(I) === Mn,
              target: o(S).shape.center.target
            }
          ]), "svelte-aa7qmt"), ie(Qt, Ce), ie(Ht, o(Xt));
        }, [
          () => Hu({
            ...e.colors,
            ...o(S).colors
          }),
          () => o(I) === Mn ? "Centre" : o(I) ? `${ot(on(Dn(o(S), o(I)), o(I)))}${Ne(Dn(o(S), o(I)))}${o(En) ? `. ${o(En)}` : ""}` : ""
        ]), V(W, Fe);
      };
      Le(cs, (W) => {
        e.at && o(N) && W(us);
      });
    }
    var ds = A(cs, 2);
    {
      var qr = (W) => {
        var se = zw();
        let Fe;
        ve(() => Fe = Pt(se, "", Fe, {
          left: `${o(j).x ?? ""}px`,
          top: `${o(j).y ?? ""}px`
        })), V(W, se);
      };
      Le(ds, (W) => {
        o(j) && W(qr);
      });
    }
    V(t, vn), xt();
  }
  sn([
    "click"
  ]);
  var qw = ur('<rect height="1"></rect>'), Vw = ur('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Yw(t, e) {
    St(e, true);
    let n = Lt(e, "hotX", 3, 0), r = Lt(e, "hotY", 3, 0), s = Lt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), a = Lt(e, "scale", 3, 1), c = Lt(e, "dark", 3, "#000"), u = Lt(e, "light", 3, "#fff"), f = X(Ot(s().x)), h = X(Ot(s().y));
    const g = ye(() => {
      const b = [];
      return e.rows.forEach((E, L) => {
        let S = 0;
        for (; S < E.length; ) {
          const F = E[S];
          if (F !== "X" && F !== ".") {
            S++;
            continue;
          }
          let M = S;
          for (; M < E.length && E[M] === F; ) M++;
          b.push({
            x: S,
            y: L,
            w: M - S,
            dark: F === "X"
          }), S = M;
        }
      }), b;
    }), v = ye(() => Math.max(...e.rows.map((b) => b.length)));
    function m(b) {
      C(f, b.clientX, true), C(h, b.clientY, true);
    }
    var _ = Vw();
    Cn("pointermove", Wr, m), Cn("pointerdown", Wr, m);
    let x;
    ct(_, 21, () => o(g), oo, (b, E) => {
      var L = qw();
      ve(() => {
        fe(L, "x", o(E).x), fe(L, "y", o(E).y), fe(L, "width", o(E).w), fe(L, "fill", o(E).dark ? c() : u());
      }), V(b, L);
    }), k(_), ve(() => {
      fe(_, "width", o(v) * a()), fe(_, "height", e.rows.length * a()), fe(_, "viewBox", `0 0 ${o(v) ?? ""} ${e.rows.length ?? ""}`), x = Pt(_, "", x, {
        left: `${o(f) - n() * a()}px`,
        top: `${o(h) - r() * a()}px`
      });
    }), V(t, _), xt();
  }
  const qu = {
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
    const e = Ei[t];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        qu[t]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${ac(e)}`,
        qu[t]
      ].filter(Boolean).join(`
`),
      action: t,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const za = (t) => ((90 - t) % 360 + 360) % 360;
  function jw() {
    const t = os({
      count: 6,
      first: za(270),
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
    ].map(Rr)), e = os({
      count: 6,
      first: za(270),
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
    return os({
      count: 8,
      first: za(0),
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
  var Gw = oe('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function Xw(t, e) {
    St(e, true);
    let n = X(null), r = X(0), s = X(0);
    ht(() => {
      if (Rn.text, Rn.x, Rn.y, !o(n) || !Rn.text) return;
      const f = o(n).getBoundingClientRect();
      C(r, Math.max(6, Math.min(innerWidth - f.width - 6, Rn.x - f.width / 2)), true), C(s, Rn.y + f.height > innerHeight - 6 ? Math.max(6, Rn.below - f.height - 6) : Rn.y, true);
    });
    var a = Wn(), c = yt(a);
    {
      var u = (f) => {
        var h = Gw();
        let g;
        var v = P(h, true);
        k(h), dn(h, (m) => C(n, m), () => o(n)), ve(() => {
          g = Pt(h, "", g, {
            left: `${o(r) ?? ""}px`,
            top: `${o(s) ?? ""}px`
          }), ie(v, Rn.text);
        }), V(f, h);
      };
      Le(c, (f) => {
        Rn.text && f(u);
      });
    }
    V(t, a), xt();
  }
  const Br = Ot({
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
  function No() {
    return gr(() => Br.open++), () => {
      gr(() => Br.open = Math.max(0, Br.open - 1));
    };
  }
  const Do = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", Kw = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), _f = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Fr = (t) => (t < 0 ? "-$" : "$") + Kw.format(Math.abs(t)), mi = (t) => _f.format(t), Vu = (t) => (t > 0 ? "+" : "") + _f.format(t), Jw = [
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
  ], gc = (t, e) => `${Jw[t] ?? ""} ${e}`;
  var Qw = oe('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), Zw = oe('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), e0 = oe('<button type="button" class="svelte-16u5g1o">Cancel</button>'), t0 = oe('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function n0(t, e) {
    St(e, true);
    const n = ye(rw), r = ye(() => Q.simPaused), s = () => void $t.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function a() {
      o(n).waiting && vf(), Q.simPaused && s();
    }
    var c = t0(), u = P(c);
    {
      var f = (be) => {
        var q = Qw();
        V(be, q);
      };
      Le(u, (be) => {
        o(n).waiting && be(f);
      });
    }
    var h = A(u, 2), g = A(P(h), 2), v = A(P(g), 2);
    Wt(v);
    var m = A(v, 2), _ = P(m);
    k(m), k(g), k(h);
    var x = A(h, 2), b = A(P(x), 2);
    ct(b, 16, () => mf, (be) => be, (be, q) => {
      const ae = ye(() => o(n)[q]);
      var ke = Zw(), Ee = P(ke), te = P(Ee), Ie = P(te);
      k(te);
      var ze = A(te, 2);
      Wt(ze);
      var je = A(ze, 2), H = P(je);
      k(je), k(Ee);
      var U = A(Ee, 2), le = P(U);
      k(U), k(ke), ve((ce, Oe, Re, ut) => {
        ie(Ie, `${nw[q] ?? ""}:`), qn(ze, ce), ie(H, `${Oe ?? ""}%`), ie(le, `${Re ?? ""} of ${ut ?? ""} requested`);
      }, [
        () => Math.round(o(ae).percent * 100),
        () => Math.round(o(ae).percent * 100),
        () => Fr(o(ae).granted),
        () => Fr(o(ae).requested)
      ]), re("input", ze, (ce) => gf(q, Number(ce.currentTarget.value) / 100)), V(be, ke);
    }), k(x);
    var E = A(x, 2), L = A(P(E), 2), S = A(P(L), 2), F = P(S, true);
    k(S);
    var M = A(S, 4);
    let I;
    var N = P(M, true);
    k(M);
    var z = A(M, 4), $ = P(z, true);
    k(z);
    var ue = A(z, 4), me = P(ue, true);
    k(ue), k(L), k(E);
    var Se = A(E, 2), ee = P(Se), de = P(ee);
    Wt(de), rn(), k(ee);
    var J = A(ee, 2), Y = P(J);
    Wt(Y), rn(), k(J), k(Se);
    var we = A(Se, 2), Z = P(we);
    {
      var he = (be) => {
        var q = e0();
        re("click", q, function(...ae) {
          ow == null ? void 0 : ow.apply(this, ae);
        }), V(be, q);
      };
      Le(Z, (be) => {
        o(n).waiting && be(he);
      });
    }
    var _e2 = A(Z, 2), Pe = P(_e2, true);
    k(_e2), k(we), k(c), ve((be, q, ae, ke) => {
      qn(v, o(n).tax), ie(_, `${o(n).tax ?? ""}%`), ie(F, be), I = nt(M, 1, "", null, I, {
        negative: o(n).cashFlow < 0,
        positive: o(n).cashFlow > 0
      }), ie(N, q), ie($, ae), ie(me, ke), Bn(de, o(n).auto), Bn(Y, o(r)), _e2.disabled = !o(r) && !o(n).waiting, ie(Pe, o(n).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Fr(o(n).collected),
      () => Fr(o(n).cashFlow),
      () => Fr(o(n).previous),
      () => Fr(o(n).current)
    ]), re("input", v, (be) => hc(Number(be.currentTarget.value))), re("change", de, (be) => sw(be.currentTarget.checked)), re("change", Y, s), re("click", _e2, a), V(t, c), xt();
  }
  sn([
    "input",
    "change",
    "click"
  ]);
  const Ms = "/tmp/micropolis-scratch.cty";
  function kf(t) {
    const e = t.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function ho(t, e) {
    const n = kf(t);
    if (!e.saveFile(Ms)) throw new Error("the engine could not save the city");
    const r = n.readFile(Ms).slice();
    return n.unlink(Ms), r;
  }
  function Dl(t, e, n) {
    const r = kf(t);
    r.writeFile(Ms, n);
    const s = e.loadCity(Ms);
    return r.unlink(Ms), s;
  }
  const r0 = "micropolis", Uo = "cities";
  function s0() {
    return new Promise((t, e) => {
      const n = indexedDB.open(r0, 1);
      n.onupgradeneeded = () => {
        n.result.objectStoreNames.contains(Uo) || n.result.createObjectStore(Uo, {
          keyPath: "id"
        });
      }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
    });
  }
  async function Go(t, e) {
    const n = await s0();
    try {
      return await new Promise((r, s) => {
        const a = e(n.transaction(Uo, t).objectStore(Uo));
        a.onsuccess = () => r(a.result), a.onerror = () => s(a.error);
      });
    } finally {
      n.close();
    }
  }
  async function i0() {
    return (await Go("readonly", (e) => e.getAll())).map(({ bytes: e, game: n, ...r }) => r).sort((e, n) => n.savedAt - e.savedAt);
  }
  async function o0(t) {
    const e = {
      ...t,
      id: t.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await Go("readwrite", (a) => a.put(e));
    const { bytes: n, game: r, ...s } = e;
    return s;
  }
  async function Ha(t) {
    return Go("readonly", (e) => e.get(t));
  }
  async function a0(t) {
    await Go("readwrite", (e) => e.delete(t));
  }
  function Zi(t, e) {
    const n = URL.createObjectURL(new Blob([
      t
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = n, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
  }
  const l0 = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, vc = Symbol.for("yaml.alias"), Ul = Symbol.for("yaml.document"), $r = Symbol.for("yaml.map"), Sf = Symbol.for("yaml.pair"), vr = Symbol.for("yaml.scalar"), zs = Symbol.for("yaml.seq"), er = Symbol.for("yaml.node.type"), Hs = (t) => !!t && typeof t == "object" && t[er] === vc, Ci = (t) => !!t && typeof t == "object" && t[er] === Ul, Ri = (t) => !!t && typeof t == "object" && t[er] === $r, hn = (t) => !!t && typeof t == "object" && t[er] === Sf, Yt = (t) => !!t && typeof t == "object" && t[er] === vr, Li = (t) => !!t && typeof t == "object" && t[er] === zs;
  function un(t) {
    if (t && typeof t == "object") switch (t[er]) {
      case $r:
      case zs:
        return true;
    }
    return false;
  }
  function fn(t) {
    if (t && typeof t == "object") switch (t[er]) {
      case vc:
      case $r:
      case vr:
      case zs:
        return true;
    }
    return false;
  }
  const xf = (t) => (Yt(t) || un(t)) && !!t.anchor, Jr = Symbol("break visit"), c0 = Symbol("skip children"), gi = Symbol("remove node");
  function qs(t, e) {
    const n = u0(e);
    Ci(t) ? Ts(null, t.contents, n, Object.freeze([
      t
    ])) === gi && (t.contents = null) : Ts(null, t, n, Object.freeze([]));
  }
  qs.BREAK = Jr;
  qs.SKIP = c0;
  qs.REMOVE = gi;
  function Ts(t, e, n, r) {
    const s = d0(t, e, n, r);
    if (fn(s) || hn(s)) return f0(t, r, s), Ts(t, s, n, r);
    if (typeof s != "symbol") {
      if (un(e)) {
        r = Object.freeze(r.concat(e));
        for (let a = 0; a < e.items.length; ++a) {
          const c = Ts(a, e.items[a], n, r);
          if (typeof c == "number") a = c - 1;
          else {
            if (c === Jr) return Jr;
            c === gi && (e.items.splice(a, 1), a -= 1);
          }
        }
      } else if (hn(e)) {
        r = Object.freeze(r.concat(e));
        const a = Ts("key", e.key, n, r);
        if (a === Jr) return Jr;
        a === gi && (e.key = null);
        const c = Ts("value", e.value, n, r);
        if (c === Jr) return Jr;
        c === gi && (e.value = null);
      }
    }
    return s;
  }
  function u0(t) {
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
  function d0(t, e, n, r) {
    var _a2, _b2, _c2, _d2, _e2;
    if (typeof n == "function") return n(t, e, r);
    if (Ri(e)) return (_a2 = n.Map) == null ? void 0 : _a2.call(n, t, e, r);
    if (Li(e)) return (_b2 = n.Seq) == null ? void 0 : _b2.call(n, t, e, r);
    if (hn(e)) return (_c2 = n.Pair) == null ? void 0 : _c2.call(n, t, e, r);
    if (Yt(e)) return (_d2 = n.Scalar) == null ? void 0 : _d2.call(n, t, e, r);
    if (Hs(e)) return (_e2 = n.Alias) == null ? void 0 : _e2.call(n, t, e, r);
  }
  function f0(t, e, n) {
    const r = e[e.length - 1];
    if (un(r)) r.items[t] = n;
    else if (hn(r)) t === "key" ? r.key = n : r.value = n;
    else if (Ci(r)) r.contents = n;
    else {
      const s = Hs(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${s} parent`);
    }
  }
  const h0 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, p0 = (t) => t.replace(/[!,[\]{}]/g, (e) => h0[e]);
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
      for (const [n, r] of Object.entries(this.tags)) if (e.startsWith(r)) return n + p0(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const n = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let s;
      if (e && r.length > 0 && fn(e.contents)) {
        const a = {};
        qs(e.contents, (c, u) => {
          fn(u) && u.tag && (a[u.tag] = true);
        }), s = Object.keys(a);
      } else s = [];
      for (const [a, c] of r) a === "!!" && c === "tag:yaml.org,2002:" || (!e || s.some((u) => u.startsWith(c))) && n.push(`%TAG ${a} ${c}`);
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
  function Tf(t) {
    if (/[\x00-\x19\s,[\]{}]/.test(t)) {
      const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
      throw new Error(n);
    }
    return true;
  }
  function Ef(t) {
    const e = /* @__PURE__ */ new Set();
    return qs(t, {
      Value(n, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function Af(t, e) {
    for (let n = 1; ; ++n) {
      const r = `${t}${n}`;
      if (!e.has(r)) return r;
    }
  }
  function m0(t, e) {
    const n = [], r = /* @__PURE__ */ new Map();
    let s = null;
    return {
      onAnchor: (a) => {
        n.push(a), s ?? (s = Ef(t));
        const c = Af(e, s);
        return s.add(c), c;
      },
      setAnchors: () => {
        for (const a of n) {
          const c = r.get(a);
          if (typeof c == "object" && c.anchor && (Yt(c.node) || un(c.node))) c.node.anchor = c.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = a, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function Es(t, e, n, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let s = 0, a = r.length; s < a; ++s) {
      const c = r[s], u = Es(t, r, String(s), c);
      u === void 0 ? delete r[s] : u !== c && (r[s] = u);
    }
    else if (r instanceof Map) for (const s of Array.from(r.keys())) {
      const a = r.get(s), c = Es(t, r, s, a);
      c === void 0 ? r.delete(s) : c !== a && r.set(s, c);
    }
    else if (r instanceof Set) for (const s of Array.from(r)) {
      const a = Es(t, r, s, s);
      a === void 0 ? r.delete(s) : a !== s && (r.delete(s), r.add(a));
    }
    else for (const [s, a] of Object.entries(r)) {
      const c = Es(t, r, s, a);
      c === void 0 ? delete r[s] : c !== a && (r[s] = c);
    }
    return t.call(e, n, r);
  }
  function Zn(t, e, n) {
    if (Array.isArray(t)) return t.map((r, s) => Zn(r, String(s), n));
    if (t && typeof t.toJSON == "function") {
      if (!n || !xf(t)) return t.toJSON(e, n);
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
  class yc {
    constructor(e) {
      Object.defineProperty(this, er, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: n, maxAliasCount: r, onAnchor: s, reviver: a } = {}) {
      if (!Ci(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: n === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = Zn(this, "", c);
      if (typeof s == "function") for (const { count: f, res: h } of c.anchors.values()) s(h, f);
      return typeof a == "function" ? Es(a, {
        "": u
      }, "", u) : u;
    }
  }
  class bc extends yc {
    constructor(e) {
      super(vc), this.source = e, Object.defineProperty(this, "tag", {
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
          (Hs(c) || xf(c)) && r.push(c);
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
      if (u || (Zn(c, null, n), u = r.get(c)), (u == null ? void 0 : u.res) === void 0) {
        const f = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(f);
      }
      if (a >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = po(s, c, r)), u.count * u.aliasCount > a)) {
        const f = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(f);
      }
      return u.res;
    }
    toString(e, n, r) {
      const s = `*${this.source}`;
      if (e) {
        if (Tf(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const a = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(a);
        }
        if (e.implicitKey) return `${s} `;
      }
      return s;
    }
  }
  function po(t, e, n) {
    if (Hs(e)) {
      const r = e.resolve(t), s = n && r && n.get(r);
      return s ? s.count * s.aliasCount : 0;
    } else if (un(e)) {
      let r = 0;
      for (const s of e.items) {
        const a = po(t, s, n);
        a > r && (r = a);
      }
      return r;
    } else if (hn(e)) {
      const r = po(t, e.key, n), s = po(t, e.value, n);
      return Math.max(r, s);
    }
    return 1;
  }
  const Pf = (t) => !t || typeof t != "function" && typeof t != "object";
  class rt extends yc {
    constructor(e) {
      super(vr), this.value = e;
    }
    toJSON(e, n) {
      return (n == null ? void 0 : n.keep) ? this.value : Zn(this.value, e, n);
    }
    toString() {
      return String(this.value);
    }
  }
  rt.BLOCK_FOLDED = "BLOCK_FOLDED";
  rt.BLOCK_LITERAL = "BLOCK_LITERAL";
  rt.PLAIN = "PLAIN";
  rt.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  rt.QUOTE_SINGLE = "QUOTE_SINGLE";
  const g0 = "tag:yaml.org,2002:";
  function v0(t, e, n) {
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
  function Si(t, e, n) {
    var _a2, _b2, _c2;
    if (Ci(t) && (t = t.contents), fn(t)) return t;
    if (hn(t)) {
      const v = (_b2 = (_a2 = n.schema[$r]).createNode) == null ? void 0 : _b2.call(_a2, n.schema, null, n);
      return v.items.push(t), v;
    }
    (t instanceof String || t instanceof Number || t instanceof Boolean || typeof BigInt < "u" && t instanceof BigInt) && (t = t.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: s, onTagObj: a, schema: c, sourceObjects: u } = n;
    let f;
    if (r && t && typeof t == "object") {
      if (f = u.get(t), f) return f.anchor ?? (f.anchor = s(t)), new bc(f.anchor);
      f = {
        anchor: null,
        node: null
      }, u.set(t, f);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = g0 + e.slice(2));
    let h = v0(t, e, c.tags);
    if (!h) {
      if (t && typeof t.toJSON == "function" && (t = t.toJSON()), !t || typeof t != "object") {
        const v = new rt(t);
        return f && (f.node = v), v;
      }
      h = t instanceof Map ? c[$r] : Symbol.iterator in Object(t) ? c[zs] : c[$r];
    }
    a && (a(h), delete n.onTagObj);
    const g = (h == null ? void 0 : h.createNode) ? h.createNode(n.schema, t, n) : typeof ((_c2 = h == null ? void 0 : h.nodeClass) == null ? void 0 : _c2.from) == "function" ? h.nodeClass.from(n.schema, t, n) : new rt(t);
    return e ? g.tag = e : h.default || (g.tag = h.tag), f && (f.node = g), g;
  }
  function Bo(t, e, n) {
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
    return Si(r, void 0, {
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
  class Mf extends yc {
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
      return e && (n.schema = e), n.items = n.items.map((r) => fn(r) || hn(r) ? r.clone(e) : r), this.range && (n.range = this.range.slice()), n;
    }
    addIn(e, n) {
      if (ii(e)) this.add(n);
      else {
        const [r, ...s] = e, a = this.get(r, true);
        if (un(a)) a.addIn(s, n);
        else if (a === void 0 && this.schema) this.set(r, Bo(this.schema, s, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
    deleteIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.delete(n);
      const s = this.get(n, true);
      if (un(s)) return s.deleteIn(r);
      throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
    }
    getIn(e, n) {
      const [r, ...s] = e, a = this.get(r, true);
      return s.length === 0 ? !n && Yt(a) ? a.value : a : un(a) ? a.getIn(s, n) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((n) => {
        if (!hn(n)) return false;
        const r = n.value;
        return r == null || e && Yt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.has(n);
      const s = this.get(n, true);
      return un(s) ? s.hasIn(r) : false;
    }
    setIn(e, n) {
      const [r, ...s] = e;
      if (s.length === 0) this.set(r, n);
      else {
        const a = this.get(r, true);
        if (un(a)) a.setIn(s, n);
        else if (a === void 0 && this.schema) this.set(r, Bo(this.schema, s, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
  }
  const y0 = (t) => t.replace(/^(?!$)(?: $)?/gm, "#");
  function kr(t, e) {
    return /^\n+$/.test(t) ? t.substring(1) : e ? t.replace(/^(?! *$)/gm, e) : t;
  }
  const ns = (t, e, n) => t.endsWith(`
`) ? kr(n, e) : n.includes(`
`) ? `
` + kr(n, e) : (t.endsWith(" ") ? "" : " ") + n, Cf = "flow", Bl = "block", mo = "quoted";
  function Xo(t, e, n = "flow", { indentAtStart: r, lineWidth: s = 80, minContentWidth: a = 20, onFold: c, onOverflow: u } = {}) {
    if (!s || s < 0) return t;
    s < a && (a = 0);
    const f = Math.max(1 + a, 1 + s - e.length);
    if (t.length <= f) return t;
    const h = [], g = {};
    let v = s - e.length;
    typeof r == "number" && (r > s - Math.max(2, a) ? h.push(0) : v = s - r);
    let m, _, x = false, b = -1, E = -1, L = -1;
    n === Bl && (b = Yu(t, b, e.length), b !== -1 && (v = b + f));
    for (let F; F = t[b += 1]; ) {
      if (n === mo && F === "\\") {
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
        L = b;
      }
      if (F === `
`) n === Bl && (b = Yu(t, b, e.length)), v = b + e.length + f, m = void 0;
      else {
        if (F === " " && _ && _ !== " " && _ !== `
` && _ !== "	") {
          const M = t[b + 1];
          M && M !== " " && M !== `
` && M !== "	" && (m = b);
        }
        if (b >= v) if (m) h.push(m), v = m + f, m = void 0;
        else if (n === mo) {
          for (; _ === " " || _ === "	"; ) _ = F, F = t[b += 1], x = true;
          const M = b > L + 1 ? b - 2 : E - 1;
          if (g[M]) return t;
          h.push(M), g[M] = true, v = M + f, m = void 0;
        } else x = true;
      }
      _ = F;
    }
    if (x && u && u(), h.length === 0) return t;
    c && c();
    let S = t.slice(0, h[0]);
    for (let F = 0; F < h.length; ++F) {
      const M = h[F], I = h[F + 1] || t.length;
      M === 0 ? S = `
${e}${t.slice(0, I)}` : (n === mo && g[M] && (S += `${t[M]}\\`), S += `
${e}${t.slice(M + 1, I)}`);
    }
    return S;
  }
  function Yu(t, e, n) {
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
  const Ko = (t, e) => ({
    indentAtStart: e ? t.indent.length : t.indentAtStart,
    lineWidth: t.options.lineWidth,
    minContentWidth: t.options.minContentWidth
  }), Jo = (t) => /^(%|---|\.\.\.)/m.test(t);
  function b0(t, e, n) {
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
    const { implicitKey: r } = e, s = e.options.doubleQuotedMinMultiLineLength, a = e.indent || (Jo(t) ? "  " : "");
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
    return c = u ? c + n.slice(u) : n, r ? c : Xo(c, a, mo, Ko(e, false));
  }
  function $l(t, e) {
    if (e.options.singleQuote === false || e.implicitKey && t.includes(`
`) || /[ \t]\n|\n[ \t]/.test(t)) return vi(t, e);
    const n = e.indent || (Jo(t) ? "  " : ""), r = "'" + t.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
    return e.implicitKey ? r : Xo(r, n, Cf, Ko(e, false));
  }
  function As(t, e) {
    const { singleQuote: n } = e.options;
    let r;
    if (n === false) r = vi;
    else {
      const s = t.includes('"'), a = t.includes("'");
      s && !a ? r = $l : a && !s ? r = vi : r = n ? $l : vi;
    }
    return r(t, e);
  }
  let Wl;
  try {
    Wl = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Wl = /\n+(?!\n|$)/g;
  }
  function go({ comment: t, type: e, value: n }, r, s, a) {
    const { blockQuote: c, commentString: u, lineWidth: f } = r.options;
    if (!c || /\n[\t ]+$/.test(n)) return As(n, r);
    const h = r.indent || (r.forceBlockIndent || Jo(n) ? "  " : ""), g = c === "literal" ? true : c === "folded" || e === rt.BLOCK_FOLDED ? false : e === rt.BLOCK_LITERAL ? true : !b0(n, f, h.length);
    if (!n) return g ? `|
` : `>
`;
    let v, m;
    for (m = n.length; m > 0; --m) {
      const I = n[m - 1];
      if (I !== `
` && I !== "	" && I !== " ") break;
    }
    let _ = n.substring(m);
    const x = _.indexOf(`
`);
    x === -1 ? v = "-" : n === _ || x !== _.length - 1 ? (v = "+", a && a()) : v = "", _ && (n = n.slice(0, -_.length), _[_.length - 1] === `
` && (_ = _.slice(0, -1)), _ = _.replace(Wl, `$&${h}`));
    let b = false, E, L = -1;
    for (E = 0; E < n.length; ++E) {
      const I = n[E];
      if (I === " ") b = true;
      else if (I === `
`) L = E;
      else break;
    }
    let S = n.substring(0, L < E ? L + 1 : E);
    S && (n = n.substring(S.length), S = S.replace(/\n+/g, `$&${h}`));
    let M = (b ? h ? "2" : "1" : "") + v;
    if (t && (M += " " + u(t.replace(/ ?[\r\n]+/g, " ")), s && s()), !g) {
      const I = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${h}`);
      let N = false;
      const z = Ko(r, true);
      c !== "folded" && e !== rt.BLOCK_FOLDED && (z.onOverflow = () => {
        N = true;
      });
      const $ = Xo(`${S}${I}${_}`, h, Bl, z);
      if (!N) return `>${M}
${h}${$}`;
    }
    return n = n.replace(/\n+/g, `$&${h}`), `|${M}
${h}${S}${n}${_}`;
  }
  function w0(t, e, n, r) {
    const { type: s, value: a } = t, { actualString: c, implicitKey: u, indent: f, indentStep: h, inFlow: g } = e;
    if (u && a.includes(`
`) || g && /[[\]{},]/.test(a)) return As(a, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a)) return u || g || !a.includes(`
`) ? As(a, e) : go(t, e, n, r);
    if (!u && !g && s !== rt.PLAIN && a.includes(`
`)) return go(t, e, n, r);
    if (Jo(a)) {
      if (f === "") return e.forceBlockIndent = true, go(t, e, n, r);
      if (u && f === h) return As(a, e);
    }
    const v = a.replace(/\n+/g, `$&
${f}`);
    if (c) {
      const m = (b) => {
        var _a2;
        return b.default && b.tag !== "tag:yaml.org,2002:str" && ((_a2 = b.test) == null ? void 0 : _a2.test(v));
      }, { compat: _, tags: x } = e.doc.schema;
      if (x.some(m) || (_ == null ? void 0 : _.some(m))) return As(a, e);
    }
    return u ? v : Xo(v, f, Cf, Ko(e, false));
  }
  function wc(t, e, n, r) {
    const { implicitKey: s, inFlow: a } = e, c = typeof t.value == "string" ? t : Object.assign({}, t, {
      value: String(t.value)
    });
    let { type: u } = t;
    u !== rt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (u = rt.QUOTE_DOUBLE);
    const f = (g) => {
      switch (g) {
        case rt.BLOCK_FOLDED:
        case rt.BLOCK_LITERAL:
          return s || a ? As(c.value, e) : go(c, e, n, r);
        case rt.QUOTE_DOUBLE:
          return vi(c.value, e);
        case rt.QUOTE_SINGLE:
          return $l(c.value, e);
        case rt.PLAIN:
          return w0(c, e, n, r);
        default:
          return null;
      }
    };
    let h = f(u);
    if (h === null) {
      const { defaultKeyType: g, defaultStringType: v } = e.options, m = s && g || v;
      if (h = f(m), h === null) throw new Error(`Unsupported default string type ${m}`);
    }
    return h;
  }
  function Rf(t, e) {
    const n = Object.assign({
      blockQuote: true,
      commentString: y0,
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
  function _0(t, e) {
    var _a2;
    if (e.tag) {
      const s = t.filter((a) => a.tag === e.tag);
      if (s.length > 0) return s.find((a) => a.format === e.format) ?? s[0];
    }
    let n, r;
    if (Yt(e)) {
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
  function k0(t, e, { anchors: n, doc: r }) {
    if (!r.directives) return "";
    const s = [], a = (Yt(t) || un(t)) && t.anchor;
    a && Tf(a) && (n.add(a), s.push(`&${a}`));
    const c = t.tag ?? (e.default ? null : e.tag);
    return c && s.push(r.directives.tagString(c)), s.join(" ");
  }
  function Us(t, e, n, r) {
    var _a2;
    if (hn(t)) return t.toString(e, n, r);
    if (Hs(t)) {
      if (e.doc.directives) return t.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(t)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(t) : e.resolvedAliases = /* @__PURE__ */ new Set([
        t
      ]), t = t.resolve(e.doc);
    }
    let s;
    const a = fn(t) ? t : e.doc.createNode(t, {
      onTagObj: (f) => s = f
    });
    s ?? (s = _0(e.doc.schema.tags, a));
    const c = k0(a, s, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const u = typeof s.stringify == "function" ? s.stringify(a, e, n, r) : Yt(a) ? wc(a, e, n, r) : a.toString(e, n, r);
    return c ? Yt(a) || u[0] === "{" || u[0] === "[" ? `${c} ${u}` : `${c}
${e.indent}${u}` : u;
  }
  function S0({ key: t, value: e }, n, r, s) {
    const { allNullValues: a, doc: c, indent: u, indentStep: f, options: { commentString: h, indentSeq: g, simpleKeys: v } } = n;
    let m = fn(t) && t.comment || null;
    if (v) {
      if (m) throw new Error("With simple keys, key nodes cannot have comments");
      if (un(t) || !fn(t) && typeof t == "object") {
        const z = "With simple keys, collection cannot be used as a key value";
        throw new Error(z);
      }
    }
    let _ = !v && (!t || m && e == null && !n.inFlow || un(t) || (Yt(t) ? t.type === rt.BLOCK_FOLDED || t.type === rt.BLOCK_LITERAL : typeof t == "object"));
    n = Object.assign({}, n, {
      allNullValues: false,
      implicitKey: !_ && (v || !a),
      indent: u + f
    });
    let x = false, b = false, E = Us(t, n, () => x = true, () => b = true);
    if (!_ && !n.inFlow && E.length > 1024) {
      if (v) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      _ = true;
    }
    if (n.inFlow) {
      if (a || e == null) return x && r && r(), E === "" ? "?" : _ ? `? ${E}` : E;
    } else if (a && !v || e == null && _) return E = `? ${E}`, m && !x ? E += ns(E, n.indent, h(m)) : b && s && s(), E;
    x && (m = null), _ ? (m && (E += ns(E, n.indent, h(m))), E = `? ${E}
${u}:`) : (E = `${E}:`, m && (E += ns(E, n.indent, h(m))));
    let L, S, F;
    fn(e) ? (L = !!e.spaceBefore, S = e.commentBefore, F = e.comment) : (L = false, S = null, F = null, e && typeof e == "object" && (e = c.createNode(e))), n.implicitKey = false, !_ && !m && Yt(e) && (n.indentAtStart = E.length + 1), b = false, !g && f.length >= 2 && !n.inFlow && !_ && Li(e) && !e.flow && !e.tag && !e.anchor && (n.indent = n.indent.substring(2));
    let M = false;
    const I = Us(e, n, () => M = true, () => b = true);
    let N = " ";
    if (m || L || S) {
      if (N = L ? `
` : "", S) {
        const z = h(S);
        N += `
${kr(z, n.indent)}`;
      }
      I === "" && !n.inFlow ? N === `
` && F && (N = `

`) : N += `
${n.indent}`;
    } else if (!_ && un(e)) {
      const z = I[0], $ = I.indexOf(`
`), ue = $ !== -1, me = n.inFlow ?? e.flow ?? e.items.length === 0;
      if (ue || !me) {
        let Se = false;
        if (ue && (z === "&" || z === "!")) {
          let ee = I.indexOf(" ");
          z === "&" && ee !== -1 && ee < $ && I[ee + 1] === "!" && (ee = I.indexOf(" ", ee + 1)), (ee === -1 || $ < ee) && (Se = true);
        }
        Se || (N = `
${n.indent}`);
      }
    } else (I === "" || I[0] === `
`) && (N = "");
    return E += N + I, n.inFlow ? M && r && r() : F && !M ? E += ns(E, n.indent, h(F)) : b && s && s(), E;
  }
  function Lf(t, e) {
    (t === "debug" || t === "warn") && console.warn(e);
  }
  const eo = "<<", Pr = {
    identify: (t) => t === eo || typeof t == "symbol" && t.description === eo,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new rt(Symbol(eo)), {
      addToJSMap: If
    }),
    stringify: () => eo
  }, x0 = (t, e) => (Pr.identify(e) || Yt(e) && (!e.type || e.type === rt.PLAIN) && Pr.identify(e.value)) && (t == null ? void 0 : t.doc.schema.tags.some((n) => n.tag === Pr.tag && n.default));
  function If(t, e, n) {
    const r = Of(t, n);
    if (Li(r)) for (const s of r.items) qa(t, e, s);
    else if (Array.isArray(r)) for (const s of r) qa(t, e, s);
    else qa(t, e, r);
  }
  function qa(t, e, n) {
    const r = Of(t, n);
    if (!Ri(r)) throw new Error("Merge sources must be maps or map aliases");
    const s = r.toJSON(null, t, Map);
    for (const [a, c] of s) e instanceof Map ? e.has(a) || e.set(a, c) : e instanceof Set ? e.add(a) : Object.prototype.hasOwnProperty.call(e, a) || Object.defineProperty(e, a, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function Of(t, e) {
    return t && Hs(e) ? e.resolve(t.doc, t) : e;
  }
  function Ff(t, e, { key: n, value: r }) {
    if (fn(n) && n.addToJSMap) n.addToJSMap(t, e, r);
    else if (x0(t, n)) If(t, e, r);
    else {
      const s = Zn(n, "", t);
      if (e instanceof Map) e.set(s, Zn(r, s, t));
      else if (e instanceof Set) e.add(s);
      else {
        const a = T0(n, s, t), c = Zn(r, a, t);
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
  function T0(t, e, n) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (fn(t) && (n == null ? void 0 : n.doc)) {
      const r = Rf(n.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const a of n.anchors.keys()) r.anchors.add(a.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const s = t.toString(r);
      if (!n.mapKeyWarned) {
        let a = JSON.stringify(s);
        a.length > 40 && (a = a.substring(0, 36) + '..."'), Lf(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${a}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = true;
      }
      return s;
    }
    return JSON.stringify(e);
  }
  function _c(t, e, n) {
    const r = Si(t, void 0, n), s = Si(e, void 0, n);
    return new On(r, s);
  }
  class On {
    constructor(e, n = null) {
      Object.defineProperty(this, er, {
        value: Sf
      }), this.key = e, this.value = n;
    }
    clone(e) {
      let { key: n, value: r } = this;
      return fn(n) && (n = n.clone(e)), fn(r) && (r = r.clone(e)), new On(n, r);
    }
    toJSON(e, n) {
      const r = (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return Ff(n, r, this);
    }
    toString(e, n, r) {
      return (e == null ? void 0 : e.doc) ? S0(this, e, n, r) : JSON.stringify(this);
    }
  }
  function Nf(t, e, n) {
    return (e.inFlow ?? t.flow ? A0 : E0)(t, e, n);
  }
  function E0({ comment: t, items: e }, n, { blockItemPrefix: r, flowChars: s, itemIndent: a, onChompKeep: c, onComment: u }) {
    const { indent: f, options: { commentString: h } } = n, g = Object.assign({}, n, {
      indent: a,
      type: null
    });
    let v = false;
    const m = [];
    for (let x = 0; x < e.length; ++x) {
      const b = e[x];
      let E = null;
      if (fn(b)) !v && b.spaceBefore && m.push(""), $o(n, m, b.commentBefore, v), b.comment && (E = b.comment);
      else if (hn(b)) {
        const S = fn(b.key) ? b.key : null;
        S && (!v && S.spaceBefore && m.push(""), $o(n, m, S.commentBefore, v));
      }
      v = false;
      let L = Us(b, g, () => E = null, () => v = true);
      E && (L += ns(L, a, h(E))), v && E && (v = false), m.push(r + L);
    }
    let _;
    if (m.length === 0) _ = s.start + s.end;
    else {
      _ = m[0];
      for (let x = 1; x < m.length; ++x) {
        const b = m[x];
        _ += b ? `
${f}${b}` : `
`;
      }
    }
    return t ? (_ += `
` + kr(h(t), f), u && u()) : v && c && c(), _;
  }
  function A0({ items: t }, e, { flowChars: n, itemIndent: r }) {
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
      const b = t[x];
      let E = null;
      if (fn(b)) b.spaceBefore && v.push(""), $o(e, v, b.commentBefore, false), b.comment && (E = b.comment);
      else if (hn(b)) {
        const S = fn(b.key) ? b.key : null;
        S && (S.spaceBefore && v.push(""), $o(e, v, S.commentBefore, false), S.comment && (h = true));
        const F = fn(b.value) ? b.value : null;
        F ? (F.comment && (E = F.comment), F.commentBefore && (h = true)) : b.value == null && (S == null ? void 0 : S.comment) && (E = S.comment);
      }
      E && (h = true);
      let L = Us(b, f, () => E = null);
      h || (h = v.length > g || L.includes(`
`)), x < t.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (h || (h = v.reduce((S, F) => S + F.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), h && (L += ",")), E && (L += ns(L, r, u(E))), v.push(L), g = v.length;
    }
    const { start: m, end: _ } = n;
    if (v.length === 0) return m + _;
    if (!h) {
      const x = v.reduce((b, E) => b + E.length + 2, 2);
      h = e.options.lineWidth > 0 && x > e.options.lineWidth;
    }
    if (h) {
      let x = m;
      for (const b of v) x += b ? `
${a}${s}${b}` : `
`;
      return `${x}
${s}${_}`;
    } else return `${m}${c}${v.join(" ")}${c}${_}`;
  }
  function $o({ indent: t, options: { commentString: e } }, n, r, s) {
    if (r && s && (r = r.replace(/^\n+/, "")), r) {
      const a = kr(e(r), t);
      n.push(a.trimStart());
    }
  }
  function rs(t, e) {
    const n = Yt(e) ? e.value : e;
    for (const r of t) if (hn(r) && (r.key === e || r.key === n || Yt(r.key) && r.key.value === n)) return r;
  }
  class Qn extends Mf {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super($r, e), this.items = [];
    }
    static from(e, n, r) {
      const { keepUndefined: s, replacer: a } = r, c = new this(e), u = (f, h) => {
        if (typeof a == "function") h = a.call(n, f, h);
        else if (Array.isArray(a) && !a.includes(f)) return;
        (h !== void 0 || s) && c.items.push(_c(f, h, r));
      };
      if (n instanceof Map) for (const [f, h] of n) u(f, h);
      else if (n && typeof n == "object") for (const f of Object.keys(n)) u(f, n[f]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, n) {
      var _a2;
      let r;
      hn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new On(e, e == null ? void 0 : e.value) : r = new On(e.key, e.value);
      const s = rs(this.items, r.key), a = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (s) {
        if (!n) throw new Error(`Key ${r.key} already set`);
        Yt(s.value) && Pf(r.value) ? s.value.value = r.value : s.value = r.value;
      } else if (a) {
        const c = this.items.findIndex((u) => a(r, u) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const n = rs(this.items, e);
      return n ? this.items.splice(this.items.indexOf(n), 1).length > 0 : false;
    }
    get(e, n) {
      var _a2;
      const s = (_a2 = rs(this.items, e)) == null ? void 0 : _a2.value;
      return (!n && Yt(s) ? s.value : s) ?? void 0;
    }
    has(e) {
      return !!rs(this.items, e);
    }
    set(e, n) {
      this.add(new On(e, n), true);
    }
    toJSON(e, n, r) {
      const s = r ? new r() : (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (n == null ? void 0 : n.onCreate) && n.onCreate(s);
      for (const a of this.items) Ff(n, s, a);
      return s;
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      for (const s of this.items) if (!hn(s)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), Nf(this, e, {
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
    nodeClass: Qn,
    tag: "tag:yaml.org,2002:map",
    resolve(t, e) {
      return Ri(t) || e("Expected a mapping for this tag"), t;
    },
    createNode: (t, e, n) => Qn.from(t, e, n)
  };
  class as extends Mf {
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
      const n = to(e);
      return typeof n != "number" ? false : this.items.splice(n, 1).length > 0;
    }
    get(e, n) {
      const r = to(e);
      if (typeof r != "number") return;
      const s = this.items[r];
      return !n && Yt(s) ? s.value : s;
    }
    has(e) {
      const n = to(e);
      return typeof n == "number" && n < this.items.length;
    }
    set(e, n) {
      const r = to(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const s = this.items[r];
      Yt(s) && Pf(n) ? s.value = n : this.items[r] = n;
    }
    toJSON(e, n) {
      const r = [];
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      let s = 0;
      for (const a of this.items) r.push(Zn(a, String(s++), n));
      return r;
    }
    toString(e, n, r) {
      return e ? Nf(this, e, {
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
          a.items.push(Si(u, void 0, r));
        }
      }
      return a;
    }
  }
  function to(t) {
    let e = Yt(t) ? t.value : t;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Ys = {
    collection: "seq",
    default: true,
    nodeClass: as,
    tag: "tag:yaml.org,2002:seq",
    resolve(t, e) {
      return Li(t) || e("Expected a sequence for this tag"), t;
    },
    createNode: (t, e, n) => as.from(t, e, n)
  }, Qo = {
    identify: (t) => typeof t == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (t) => t,
    stringify(t, e, n, r) {
      return e = Object.assign({
        actualString: true
      }, e), wc(t, e, n, r);
    }
  }, Zo = {
    identify: (t) => t == null,
    createNode: () => new rt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new rt(null),
    stringify: ({ source: t }, e) => typeof t == "string" && Zo.test.test(t) ? t : e.options.nullStr
  }, kc = {
    identify: (t) => typeof t == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (t) => new rt(t[0] === "t" || t[0] === "T"),
    stringify({ source: t, value: e }, n) {
      if (t && kc.test.test(t)) {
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
  const Df = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: dr
  }, Uf = {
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
  }, Bf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(t) {
      const e = new rt(parseFloat(t)), n = t.indexOf(".");
      return n !== -1 && t[t.length - 1] === "0" && (e.minFractionDigits = t.length - n - 1), e;
    },
    stringify: dr
  }, ea = (t) => typeof t == "bigint" || Number.isInteger(t), Sc = (t, e, n, { intAsBigInt: r }) => r ? BigInt(t) : parseInt(t.substring(e), n);
  function $f(t, e, n) {
    const { value: r } = t;
    return ea(r) && r >= 0 ? n + r.toString(e) : dr(t);
  }
  const Wf = {
    identify: (t) => ea(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (t, e, n) => Sc(t, 2, 8, n),
    stringify: (t) => $f(t, 8, "0o")
  }, zf = {
    identify: ea,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (t, e, n) => Sc(t, 0, 10, n),
    stringify: dr
  }, Hf = {
    identify: (t) => ea(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (t, e, n) => Sc(t, 2, 16, n),
    stringify: (t) => $f(t, 16, "0x")
  }, P0 = [
    Vs,
    Ys,
    Qo,
    Zo,
    kc,
    Wf,
    zf,
    Hf,
    Df,
    Uf,
    Bf
  ];
  function ju(t) {
    return typeof t == "bigint" || Number.isInteger(t);
  }
  const no = ({ value: t }) => JSON.stringify(t), M0 = [
    {
      identify: (t) => typeof t == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (t) => t,
      stringify: no
    },
    {
      identify: (t) => t == null,
      createNode: () => new rt(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: no
    },
    {
      identify: (t) => typeof t == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (t) => t === "true",
      stringify: no
    },
    {
      identify: ju,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (t, e, { intAsBigInt: n }) => n ? BigInt(t) : parseInt(t, 10),
      stringify: ({ value: t }) => ju(t) ? t.toString() : JSON.stringify(t)
    },
    {
      identify: (t) => typeof t == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (t) => parseFloat(t),
      stringify: no
    }
  ], C0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(t, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(t)}`), t;
    }
  }, R0 = [
    Vs,
    Ys
  ].concat(M0, C0), xc = {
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
      if (e ?? (e = rt.BLOCK_LITERAL), e !== rt.QUOTE_DOUBLE) {
        const f = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), h = Math.ceil(u.length / f), g = new Array(h);
        for (let v = 0, m = 0; v < h; ++v, m += f) g[v] = u.substr(m, f);
        u = g.join(e === rt.BLOCK_LITERAL ? `
` : " ");
      }
      return wc({
        comment: t,
        type: e,
        value: u
      }, r, s, a);
    }
  };
  function qf(t, e) {
    if (Li(t)) for (let n = 0; n < t.items.length; ++n) {
      let r = t.items[n];
      if (!hn(r)) {
        if (Ri(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const s = r.items[0] || new On(new rt(null));
          if (r.commentBefore && (s.key.commentBefore = s.key.commentBefore ? `${r.commentBefore}
${s.key.commentBefore}` : r.commentBefore), r.comment) {
            const a = s.value ?? s.key;
            a.comment = a.comment ? `${r.comment}
${a.comment}` : r.comment;
          }
          r = s;
        }
        t.items[n] = hn(r) ? r : new On(r);
      }
    }
    else e("Expected a sequence for this tag");
    return t;
  }
  function Vf(t, e, n) {
    const { replacer: r } = n, s = new as(t);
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
      s.items.push(_c(u, f, n));
    }
    return s;
  }
  const Tc = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: qf,
    createNode: Vf
  };
  class Cs extends as {
    constructor() {
      super(), this.add = Qn.prototype.add.bind(this), this.delete = Qn.prototype.delete.bind(this), this.get = Qn.prototype.get.bind(this), this.has = Qn.prototype.has.bind(this), this.set = Qn.prototype.set.bind(this), this.tag = Cs.tag;
    }
    toJSON(e, n) {
      if (!n) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      for (const s of this.items) {
        let a, c;
        if (hn(s) ? (a = Zn(s.key, "", n), c = Zn(s.value, a, n)) : a = Zn(s, "", n), r.has(a)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(a, c);
      }
      return r;
    }
    static from(e, n, r) {
      const s = Vf(e, n, r), a = new this();
      return a.items = s.items, a;
    }
  }
  Cs.tag = "tag:yaml.org,2002:omap";
  const Ec = {
    collection: "seq",
    identify: (t) => t instanceof Map,
    nodeClass: Cs,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(t, e) {
      const n = qf(t, e), r = [];
      for (const { key: s } of n.items) Yt(s) && (r.includes(s.value) ? e(`Ordered maps must not include duplicate keys: ${s.value}`) : r.push(s.value));
      return Object.assign(new Cs(), n);
    },
    createNode: (t, e, n) => Cs.from(t, e, n)
  };
  function Yf({ value: t, source: e }, n) {
    return e && (t ? jf : Gf).test.test(e) ? e : t ? n.options.trueStr : n.options.falseStr;
  }
  const jf = {
    identify: (t) => t === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new rt(true),
    stringify: Yf
  }, Gf = {
    identify: (t) => t === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new rt(false),
    stringify: Yf
  }, L0 = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: dr
  }, I0 = {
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
  }, O0 = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(t) {
      const e = new rt(parseFloat(t.replace(/_/g, ""))), n = t.indexOf(".");
      if (n !== -1) {
        const r = t.substring(n + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: dr
  }, Ii = (t) => typeof t == "bigint" || Number.isInteger(t);
  function ta(t, e, n, { intAsBigInt: r }) {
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
  function Ac(t, e, n) {
    const { value: r } = t;
    if (Ii(r)) {
      const s = r.toString(e);
      return r < 0 ? "-" + n + s.substr(1) : n + s;
    }
    return dr(t);
  }
  const F0 = {
    identify: Ii,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (t, e, n) => ta(t, 2, 2, n),
    stringify: (t) => Ac(t, 2, "0b")
  }, N0 = {
    identify: Ii,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (t, e, n) => ta(t, 1, 8, n),
    stringify: (t) => Ac(t, 8, "0")
  }, D0 = {
    identify: Ii,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (t, e, n) => ta(t, 0, 10, n),
    stringify: dr
  }, U0 = {
    identify: Ii,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (t, e, n) => ta(t, 2, 16, n),
    stringify: (t) => Ac(t, 16, "0x")
  };
  class Rs extends Qn {
    constructor(e) {
      super(e), this.tag = Rs.tag;
    }
    add(e) {
      let n;
      hn(e) ? n = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? n = new On(e.key, null) : n = new On(e, null), rs(this.items, n.key) || this.items.push(n);
    }
    get(e, n) {
      const r = rs(this.items, e);
      return !n && hn(r) ? Yt(r.key) ? r.key.value : r.key : r;
    }
    set(e, n) {
      if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
      const r = rs(this.items, e);
      r && !n ? this.items.splice(this.items.indexOf(r), 1) : !r && n && this.items.push(new On(e));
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
      if (n && Symbol.iterator in Object(n)) for (let c of n) typeof s == "function" && (c = s.call(n, c, c)), a.items.push(_c(c, null, r));
      return a;
    }
  }
  Rs.tag = "tag:yaml.org,2002:set";
  const Pc = {
    collection: "map",
    identify: (t) => t instanceof Set,
    nodeClass: Rs,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (t, e, n) => Rs.from(t, e, n),
    resolve(t, e) {
      if (Ri(t)) {
        if (t.hasAllNullValues(true)) return Object.assign(new Rs(), t);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return t;
    }
  };
  function Mc(t, e) {
    const n = t[0], r = n === "-" || n === "+" ? t.substring(1) : t, s = (c) => e ? BigInt(c) : Number(c), a = r.replace(/_/g, "").split(":").reduce((c, u) => c * s(60) + s(u), s(0));
    return n === "-" ? s(-1) * a : a;
  }
  function Xf(t) {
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
  const Kf = {
    identify: (t) => typeof t == "bigint" || Number.isInteger(t),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (t, e, { intAsBigInt: n }) => Mc(t, n),
    stringify: Xf
  }, Jf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (t) => Mc(t, false),
    stringify: Xf
  }, na = {
    identify: (t) => t instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(t) {
      const e = t.match(na.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, n, r, s, a, c, u] = e.map(Number), f = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let h = Date.UTC(n, r - 1, s, a || 0, c || 0, u || 0, f);
      const g = e[8];
      if (g && g !== "Z") {
        let v = Mc(g, false);
        Math.abs(v) < 30 && (v *= 60), h -= 6e4 * v;
      }
      return new Date(h);
    },
    stringify: ({ value: t }) => (t == null ? void 0 : t.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Gu = [
    Vs,
    Ys,
    Qo,
    Zo,
    jf,
    Gf,
    F0,
    N0,
    D0,
    U0,
    L0,
    I0,
    O0,
    xc,
    Pr,
    Ec,
    Tc,
    Pc,
    Kf,
    Jf,
    na
  ], Xu = /* @__PURE__ */ new Map([
    [
      "core",
      P0
    ],
    [
      "failsafe",
      [
        Vs,
        Ys,
        Qo
      ]
    ],
    [
      "json",
      R0
    ],
    [
      "yaml11",
      Gu
    ],
    [
      "yaml-1.1",
      Gu
    ]
  ]), Ku = {
    binary: xc,
    bool: kc,
    float: Bf,
    floatExp: Uf,
    floatNaN: Df,
    floatTime: Jf,
    int: zf,
    intHex: Hf,
    intOct: Wf,
    intTime: Kf,
    map: Vs,
    merge: Pr,
    null: Zo,
    omap: Ec,
    pairs: Tc,
    seq: Ys,
    set: Pc,
    timestamp: na
  }, B0 = {
    "tag:yaml.org,2002:binary": xc,
    "tag:yaml.org,2002:merge": Pr,
    "tag:yaml.org,2002:omap": Ec,
    "tag:yaml.org,2002:pairs": Tc,
    "tag:yaml.org,2002:set": Pc,
    "tag:yaml.org,2002:timestamp": na
  };
  function Va(t, e, n) {
    const r = Xu.get(e);
    if (r && !t) return n && !r.includes(Pr) ? r.concat(Pr) : r.slice();
    let s = r;
    if (!s) if (Array.isArray(t)) s = [];
    else {
      const a = Array.from(Xu.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${a} or define customTags array`);
    }
    if (Array.isArray(t)) for (const a of t) s = s.concat(a);
    else typeof t == "function" && (s = t(s.slice()));
    return n && (s = s.concat(Pr)), s.reduce((a, c) => {
      const u = typeof c == "string" ? Ku[c] : c;
      if (!u) {
        const f = JSON.stringify(c), h = Object.keys(Ku).map((g) => JSON.stringify(g)).join(", ");
        throw new Error(`Unknown custom tag ${f}; use one of ${h}`);
      }
      return a.includes(u) || a.push(u), a;
    }, []);
  }
  const $0 = (t, e) => t.key < e.key ? -1 : t.key > e.key ? 1 : 0;
  class Cc {
    constructor({ compat: e, customTags: n, merge: r, resolveKnownTags: s, schema: a, sortMapEntries: c, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? Va(e, "compat") : e ? Va(null, e) : null, this.name = typeof a == "string" && a || "core", this.knownTags = s ? B0 : {}, this.tags = Va(n, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, $r, {
        value: Vs
      }), Object.defineProperty(this, vr, {
        value: Qo
      }), Object.defineProperty(this, zs, {
        value: Ys
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? $0 : null;
    }
    clone() {
      const e = Object.create(Cc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function W0(t, e) {
    var _a2;
    const n = [];
    let r = e.directives === true;
    if (e.directives !== false && t.directives) {
      const f = t.directives.toString(t);
      f ? (n.push(f), r = true) : t.directives.docStart && (r = true);
    }
    r && n.push("---");
    const s = Rf(t, e), { commentString: a } = s.options;
    if (t.commentBefore) {
      n.length !== 1 && n.unshift("");
      const f = a(t.commentBefore);
      n.unshift(kr(f, ""));
    }
    let c = false, u = null;
    if (t.contents) {
      if (fn(t.contents)) {
        if (t.contents.spaceBefore && r && n.push(""), t.contents.commentBefore) {
          const g = a(t.contents.commentBefore);
          n.push(kr(g, ""));
        }
        s.forceBlockIndent = !!t.comment, u = t.contents.comment;
      }
      const f = u ? void 0 : () => c = true;
      let h = Us(t.contents, s, () => u = null, f);
      u && (h += ns(h, "", a(u))), (h[0] === "|" || h[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${h}` : n.push(h);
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
  class Oi {
    constructor(e, n, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, er, {
        value: Ul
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new Ln({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, s, r);
    }
    clone() {
      const e = Object.create(Oi.prototype, {
        [er]: {
          value: Ul
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = fn(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      bs(this.contents) && this.contents.add(e);
    }
    addIn(e, n) {
      bs(this.contents) && this.contents.addIn(e, n);
    }
    createAlias(e, n) {
      if (!e.anchor) {
        const r = Ef(this);
        e.anchor = !n || r.has(n) ? Af(n || "a", r) : n;
      }
      return new bc(e.anchor);
    }
    createNode(e, n, r) {
      let s;
      if (typeof n == "function") e = n.call({
        "": e
      }, "", e), s = n;
      else if (Array.isArray(n)) {
        const E = (S) => typeof S == "number" || S instanceof String || S instanceof Number, L = n.filter(E).map(String);
        L.length > 0 && (n = n.concat(L)), s = n;
      } else r === void 0 && n && (r = n, n = void 0);
      const { aliasDuplicateObjects: a, anchorPrefix: c, flow: u, keepUndefined: f, onTagObj: h, tag: g } = r ?? {}, { onAnchor: v, setAnchors: m, sourceObjects: _ } = m0(this, c || "a"), x = {
        aliasDuplicateObjects: a ?? true,
        keepUndefined: f ?? false,
        onAnchor: v,
        onTagObj: h,
        replacer: s,
        schema: this.schema,
        sourceObjects: _
      }, b = Si(e, g, x);
      return u && un(b) && (b.flow = true), m(), b;
    }
    createPair(e, n, r = {}) {
      const s = this.createNode(e, null, r), a = this.createNode(n, null, r);
      return new On(s, a);
    }
    delete(e) {
      return bs(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return ii(e) ? this.contents == null ? false : (this.contents = null, true) : bs(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, n) {
      return un(this.contents) ? this.contents.get(e, n) : void 0;
    }
    getIn(e, n) {
      return ii(e) ? !n && Yt(this.contents) ? this.contents.value : this.contents : un(this.contents) ? this.contents.getIn(e, n) : void 0;
    }
    has(e) {
      return un(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return ii(e) ? this.contents !== void 0 : un(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, n) {
      this.contents == null ? this.contents = Bo(this.schema, [
        e
      ], n) : bs(this.contents) && this.contents.set(e, n);
    }
    setIn(e, n) {
      ii(e) ? this.contents = n : this.contents == null ? this.contents = Bo(this.schema, Array.from(e), n) : bs(this.contents) && this.contents.setIn(e, n);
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
      else if (r) this.schema = new Cc(Object.assign(r, n));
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
      }, f = Zn(this.contents, n ?? "", u);
      if (typeof a == "function") for (const { count: h, res: g } of u.anchors.values()) a(g, h);
      return typeof c == "function" ? Es(c, {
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
      return W0(this, e);
    }
  }
  function bs(t) {
    if (un(t)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Qf extends Error {
    constructor(e, n, r, s) {
      super(), this.name = e, this.code = r, this.message = s, this.pos = n;
    }
  }
  class oi extends Qf {
    constructor(e, n, r) {
      super("YAMLParseError", e, n, r);
    }
  }
  class z0 extends Qf {
    constructor(e, n, r) {
      super("YAMLWarning", e, n, r);
    }
  }
  const Ju = (t, e) => (n) => {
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
  function Bs(t, { flow: e, indicator: n, next: r, offset: s, onError: a, parentIndent: c, startOnNewline: u }) {
    let f = false, h = u, g = u, v = "", m = "", _ = false, x = false, b = null, E = null, L = null, S = null, F = null, M = null, I = null;
    for (const $ of t) switch (x && ($.type !== "space" && $.type !== "newline" && $.type !== "comma" && a($.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), x = false), b && (h && $.type !== "comment" && $.type !== "newline" && a(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), b = null), $.type) {
      case "space":
        !e && (n !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && $.source.includes("	") && (b = $), g = true;
        break;
      case "comment": {
        g || a($, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const ue = $.source.substring(1) || " ";
        v ? v += m + ue : v = ue, m = "", h = false;
        break;
      }
      case "newline":
        h ? v ? v += $.source : (!M || n !== "seq-item-ind") && (f = true) : m += $.source, h = true, _ = true, (E || L) && (S = $), g = true;
        break;
      case "anchor":
        E && a($, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), $.source.endsWith(":") && a($.offset + $.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), E = $, I ?? (I = $.offset), h = false, g = false, x = true;
        break;
      case "tag": {
        L && a($, "MULTIPLE_TAGS", "A node can have at most one tag"), L = $, I ?? (I = $.offset), h = false, g = false, x = true;
        break;
      }
      case n:
        (E || L) && a($, "BAD_PROP_ORDER", `Anchors and tags must be after the ${$.source} indicator`), M && a($, "UNEXPECTED_TOKEN", `Unexpected ${$.source} in ${e ?? "collection"}`), M = $, h = n === "seq-item-ind" || n === "explicit-key-ind", g = false;
        break;
      case "comma":
        if (e) {
          F && a($, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), F = $, h = false, g = false;
          break;
        }
      default:
        a($, "UNEXPECTED_TOKEN", `Unexpected ${$.type} token`), h = false, g = false;
    }
    const N = t[t.length - 1], z = N ? N.offset + N.source.length : s;
    return x && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && a(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), b && (h && b.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && a(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: F,
      found: M,
      spaceBefore: f,
      comment: v,
      hasNewline: _,
      anchor: E,
      tag: L,
      newlineAfterProp: S,
      end: z,
      start: I ?? z
    };
  }
  function xi(t) {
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
          if (xi(e.key) || xi(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function zl(t, e, n) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === t && (r.source === "]" || r.source === "}") && xi(e) && n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Zf(t, e, n) {
    const { uniqueKeys: r } = t.options;
    if (r === false) return false;
    const s = typeof r == "function" ? r : (a, c) => a === c || Yt(a) && Yt(c) && a.value === c.value;
    return e.some((a) => s(a.key, n));
  }
  const Qu = "All mapping items must start at the same column";
  function H0({ composeNode: t, composeEmptyNode: e }, n, r, s, a) {
    var _a2;
    const c = (a == null ? void 0 : a.nodeClass) ?? Qn, u = new c(n.schema);
    n.atRoot && (n.atRoot = false);
    let f = r.offset, h = null;
    for (const g of r.items) {
      const { start: v, key: m, sep: _, value: x } = g, b = Bs(v, {
        indicator: "explicit-key-ind",
        next: m ?? (_ == null ? void 0 : _[0]),
        offset: f,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      }), E = !b.found;
      if (E) {
        if (m && (m.type === "block-seq" ? s(f, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in m && m.indent !== r.indent && s(f, "BAD_INDENT", Qu)), !b.anchor && !b.tag && !_) {
          h = b.end, b.comment && (u.comment ? u.comment += `
` + b.comment : u.comment = b.comment);
          continue;
        }
        (b.newlineAfterProp || xi(m)) && s(m ?? v[v.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = b.found) == null ? void 0 : _a2.indent) !== r.indent && s(f, "BAD_INDENT", Qu);
      n.atKey = true;
      const L = b.end, S = m ? t(n, m, b, s) : e(n, L, v, null, b, s);
      n.schema.compat && zl(r.indent, m, s), n.atKey = false, Zf(n, u.items, S) && s(L, "DUPLICATE_KEY", "Map keys must be unique");
      const F = Bs(_ ?? [], {
        indicator: "map-value-ind",
        next: x,
        offset: S.range[2],
        onError: s,
        parentIndent: r.indent,
        startOnNewline: !m || m.type === "block-scalar"
      });
      if (f = F.end, F.found) {
        E && ((x == null ? void 0 : x.type) === "block-map" && !F.hasNewline && s(f, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && b.start < F.found.offset - 1024 && s(S.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const M = x ? t(n, x, F, s) : e(n, f, _, null, F, s);
        n.schema.compat && zl(r.indent, x, s), f = M.range[2];
        const I = new On(S, M);
        n.options.keepSourceTokens && (I.srcToken = g), u.items.push(I);
      } else {
        E && s(S.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), F.comment && (S.comment ? S.comment += `
` + F.comment : S.comment = F.comment);
        const M = new On(S);
        n.options.keepSourceTokens && (M.srcToken = g), u.items.push(M);
      }
    }
    return h && h < f && s(h, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function q0({ composeNode: t, composeEmptyNode: e }, n, r, s, a) {
    const c = (a == null ? void 0 : a.nodeClass) ?? as, u = new c(n.schema);
    n.atRoot && (n.atRoot = false), n.atKey && (n.atKey = false);
    let f = r.offset, h = null;
    for (const { start: g, value: v } of r.items) {
      const m = Bs(g, {
        indicator: "seq-item-ind",
        next: v,
        offset: f,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!m.found) if (m.anchor || m.tag || v) (v == null ? void 0 : v.type) === "block-seq" ? s(m.end, "BAD_INDENT", "All sequence items must start at the same column") : s(f, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        h = m.end, m.comment && (u.comment = m.comment);
        continue;
      }
      const _ = v ? t(n, v, m, s) : e(n, m.end, g, null, m, s);
      n.schema.compat && zl(r.indent, v, s), f = _.range[2], u.items.push(_);
    }
    return u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function Fi(t, e, n, r) {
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
  const Ya = "Block collections are not allowed within flow collections", ja = (t) => t && (t.type === "block-map" || t.type === "block-seq");
  function V0({ composeNode: t, composeEmptyNode: e }, n, r, s, a) {
    var _a2;
    const c = r.start.source === "{", u = c ? "flow map" : "flow sequence", f = (a == null ? void 0 : a.nodeClass) ?? (c ? Qn : as), h = new f(n.schema);
    h.flow = true;
    const g = n.atRoot;
    g && (n.atRoot = false), n.atKey && (n.atKey = false);
    let v = r.offset + r.start.source.length;
    for (let E = 0; E < r.items.length; ++E) {
      const L = r.items[E], { start: S, key: F, sep: M, value: I } = L, N = Bs(S, {
        flow: u,
        indicator: "explicit-key-ind",
        next: F ?? (M == null ? void 0 : M[0]),
        offset: v,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!N.found) {
        if (!N.anchor && !N.tag && !M && !I) {
          E === 0 && N.comma ? s(N.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : E < r.items.length - 1 && s(N.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), N.comment && (h.comment ? h.comment += `
` + N.comment : h.comment = N.comment), v = N.end;
          continue;
        }
        !c && n.options.strict && xi(F) && s(F, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (E === 0) N.comma && s(N.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (N.comma || s(N.start, "MISSING_CHAR", `Missing , between ${u} items`), N.comment) {
        let z = "";
        e: for (const $ of S) switch ($.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            z = $.source.substring(1);
            break e;
          default:
            break e;
        }
        if (z) {
          let $ = h.items[h.items.length - 1];
          hn($) && ($ = $.value ?? $.key), $.comment ? $.comment += `
` + z : $.comment = z, N.comment = N.comment.substring(z.length + 1);
        }
      }
      if (!c && !M && !N.found) {
        const z = I ? t(n, I, N, s) : e(n, N.end, M, null, N, s);
        h.items.push(z), v = z.range[2], ja(I) && s(z.range, "BLOCK_IN_FLOW", Ya);
      } else {
        n.atKey = true;
        const z = N.end, $ = F ? t(n, F, N, s) : e(n, z, S, null, N, s);
        ja(F) && s($.range, "BLOCK_IN_FLOW", Ya), n.atKey = false;
        const ue = Bs(M ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: I,
          offset: $.range[2],
          onError: s,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (ue.found) {
          if (!c && !N.found && n.options.strict) {
            if (M) for (const ee of M) {
              if (ee === ue.found) break;
              if (ee.type === "newline") {
                s(ee, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            N.start < ue.found.offset - 1024 && s(ue.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else I && ("source" in I && ((_a2 = I.source) == null ? void 0 : _a2[0]) === ":" ? s(I, "MISSING_CHAR", `Missing space after : in ${u}`) : s(ue.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const me = I ? t(n, I, ue, s) : ue.found ? e(n, ue.end, M, null, ue, s) : null;
        me ? ja(I) && s(me.range, "BLOCK_IN_FLOW", Ya) : ue.comment && ($.comment ? $.comment += `
` + ue.comment : $.comment = ue.comment);
        const Se = new On($, me);
        if (n.options.keepSourceTokens && (Se.srcToken = L), c) {
          const ee = h;
          Zf(n, ee.items, $) && s(z, "DUPLICATE_KEY", "Map keys must be unique"), ee.items.push(Se);
        } else {
          const ee = new Qn(n.schema);
          ee.flow = true, ee.items.push(Se);
          const de = (me ?? $).range;
          ee.range = [
            $.range[0],
            de[1],
            de[2]
          ], h.items.push(ee);
        }
        v = me ? me.range[2] : ue.end;
      }
    }
    const m = c ? "}" : "]", [_, ...x] = r.end;
    let b = v;
    if ((_ == null ? void 0 : _.source) === m) b = _.offset + _.source.length;
    else {
      const E = u[0].toUpperCase() + u.substring(1), L = g ? `${E} must end with a ${m}` : `${E} in block collection must be sufficiently indented and end with a ${m}`;
      s(v, g ? "MISSING_CHAR" : "BAD_INDENT", L), _ && _.source.length !== 1 && x.unshift(_);
    }
    if (x.length > 0) {
      const E = Fi(x, b, n.options.strict, s);
      E.comment && (h.comment ? h.comment += `
` + E.comment : h.comment = E.comment), h.range = [
        r.offset,
        b,
        E.offset
      ];
    } else h.range = [
      r.offset,
      b,
      b
    ];
    return h;
  }
  function Ga(t, e, n, r, s, a) {
    const c = n.type === "block-map" ? H0(t, e, n, r, a) : n.type === "block-seq" ? q0(t, e, n, r, a) : V0(t, e, n, r, a), u = c.constructor;
    return s === "!" || s === u.tagName ? (c.tag = u.tagName, c) : (s && (c.tag = s), c);
  }
  function Y0(t, e, n, r, s) {
    var _a2;
    const a = r.tag, c = a ? e.directives.tagName(a.source, (m) => s(a, "TAG_RESOLVE_FAILED", m)) : null;
    if (n.type === "block-seq") {
      const { anchor: m, newlineAfterProp: _ } = r, x = m && a ? m.offset > a.offset ? m : a : m ?? a;
      x && (!_ || _.offset < x.offset) && s(x, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
    if (!a || !c || c === "!" || c === Qn.tagName && u === "map" || c === as.tagName && u === "seq") return Ga(t, e, n, s, c);
    let f = e.schema.tags.find((m) => m.tag === c && m.collection === u);
    if (!f) {
      const m = e.schema.knownTags[c];
      if ((m == null ? void 0 : m.collection) === u) e.schema.tags.push(Object.assign({}, m, {
        default: false
      })), f = m;
      else return m ? s(a, "BAD_COLLECTION_TYPE", `${m.tag} used for ${u} collection, but expects ${m.collection ?? "scalar"}`, true) : s(a, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Ga(t, e, n, s, c);
    }
    const h = Ga(t, e, n, s, c, f), g = ((_a2 = f.resolve) == null ? void 0 : _a2.call(f, h, (m) => s(a, "TAG_RESOLVE_FAILED", m), e.options)) ?? h, v = fn(g) ? g : new rt(g);
    return v.range = h.range, v.tag = c, (f == null ? void 0 : f.format) && (v.format = f.format), v;
  }
  function j0(t, e, n) {
    const r = e.offset, s = G0(e, t.options.strict, n);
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
    const a = s.mode === ">" ? rt.BLOCK_FOLDED : rt.BLOCK_LITERAL, c = e.source ? X0(e.source) : [];
    let u = c.length;
    for (let b = c.length - 1; b >= 0; --b) {
      const E = c[b][1];
      if (E === "" || E === "\r") u = b;
      else break;
    }
    if (u === 0) {
      const b = s.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let E = r + s.length;
      return e.source && (E += e.source.length), {
        value: b,
        type: a,
        comment: s.comment,
        range: [
          r,
          E,
          E
        ]
      };
    }
    let f = e.indent + s.indent, h = e.offset + s.length, g = 0;
    for (let b = 0; b < u; ++b) {
      const [E, L] = c[b];
      if (L === "" || L === "\r") s.indent === 0 && E.length > f && (f = E.length);
      else {
        E.length < f && n(h + E.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), s.indent === 0 && (f = E.length), g = b, f === 0 && !t.atRoot && n(h, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      h += E.length + L.length + 1;
    }
    for (let b = c.length - 1; b >= u; --b) c[b][0].length > f && (u = b + 1);
    let v = "", m = "", _ = false;
    for (let b = 0; b < g; ++b) v += c[b][0].slice(f) + `
`;
    for (let b = g; b < u; ++b) {
      let [E, L] = c[b];
      h += E.length + L.length + 1;
      const S = L[L.length - 1] === "\r";
      if (S && (L = L.slice(0, -1)), L && E.length < f) {
        const M = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
        n(h - L.length - (S ? 2 : 1), "BAD_INDENT", M), E = "";
      }
      a === rt.BLOCK_LITERAL ? (v += m + E.slice(f) + L, m = `
`) : E.length > f || L[0] === "	" ? (m === " " ? m = `
` : !_ && m === `
` && (m = `

`), v += m + E.slice(f) + L, m = `
`, _ = true) : L === "" ? m === `
` ? v += `
` : m = `
` : (v += m + L, m = " ", _ = false);
    }
    switch (s.chomp) {
      case "-":
        break;
      case "+":
        for (let b = u; b < c.length; ++b) v += `
` + c[b][0].slice(f);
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
  function G0({ offset: t, props: e }, n, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: s } = e[0], a = s[0];
    let c = 0, u = "", f = -1;
    for (let m = 1; m < s.length; ++m) {
      const _ = s[m];
      if (!u && (_ === "-" || _ === "+")) u = _;
      else {
        const x = Number(_);
        !c && x ? c = x : f === -1 && (f = t + m);
      }
    }
    f !== -1 && r(f, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${s}`);
    let h = false, g = "", v = s.length;
    for (let m = 1; m < e.length; ++m) {
      const _ = e[m];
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
          const b = _.source;
          b && typeof b == "string" && (v += b.length);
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
  function X0(t) {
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
  function K0(t, e, n) {
    const { offset: r, type: s, source: a, end: c } = t;
    let u, f;
    const h = (m, _, x) => n(r + m, _, x);
    switch (s) {
      case "scalar":
        u = rt.PLAIN, f = J0(a, h);
        break;
      case "single-quoted-scalar":
        u = rt.QUOTE_SINGLE, f = Q0(a, h);
        break;
      case "double-quoted-scalar":
        u = rt.QUOTE_DOUBLE, f = Z0(a, h);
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
    const g = r + a.length, v = Fi(c, g, e, n);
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
  function J0(t, e) {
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
    return n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), eh(t);
  }
  function Q0(t, e) {
    return (t[t.length - 1] !== "'" || t.length === 1) && e(t.length, "MISSING_CHAR", "Missing closing 'quote"), eh(t.slice(1, -1)).replace(/''/g, "'");
  }
  function eh(t) {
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
  function Z0(t, e) {
    let n = "";
    for (let r = 1; r < t.length - 1; ++r) {
      const s = t[r];
      if (!(s === "\r" && t[r + 1] === `
`)) if (s === `
`) {
        const { fold: a, offset: c } = e1(t, r);
        n += a, r = c;
      } else if (s === "\\") {
        let a = t[++r];
        const c = t1[a];
        if (c) n += c;
        else if (a === `
`) for (a = t[r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "\r" && t[r + 1] === `
`) for (a = t[++r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "x" || a === "u" || a === "U") {
          const u = a === "x" ? 2 : a === "u" ? 4 : 8;
          n += n1(t, r + 1, u, e), r += u;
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
  function e1(t, e) {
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
  const t1 = {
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
  function n1(t, e, n, r) {
    const s = t.substr(e, n), c = s.length === n && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const u = t.substr(e - 2, n + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function th(t, e, n, r) {
    const { value: s, type: a, comment: c, range: u } = e.type === "block-scalar" ? j0(t, e, r) : K0(e, t.options.strict, r), f = n ? t.directives.tagName(n.source, (v) => r(n, "TAG_RESOLVE_FAILED", v)) : null;
    let h;
    t.options.stringKeys && t.atKey ? h = t.schema[vr] : f ? h = r1(t.schema, s, f, n, r) : e.type === "scalar" ? h = s1(t, s, e, r) : h = t.schema[vr];
    let g;
    try {
      const v = h.resolve(s, (m) => r(n ?? e, "TAG_RESOLVE_FAILED", m), t.options);
      g = Yt(v) ? v : new rt(v);
    } catch (v) {
      const m = v instanceof Error ? v.message : String(v);
      r(n ?? e, "TAG_RESOLVE_FAILED", m), g = new rt(s);
    }
    return g.range = u, g.source = s, a && (g.type = a), f && (g.tag = f), h.format && (g.format = h.format), c && (g.comment = c), g;
  }
  function r1(t, e, n, r, s) {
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
  function s1({ atKey: t, directives: e, schema: n }, r, s, a) {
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
  function i1(t, e, n) {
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
  const o1 = {
    composeNode: nh,
    composeEmptyNode: Rc
  };
  function nh(t, e, n, r) {
    const s = t.atKey, { spaceBefore: a, comment: c, anchor: u, tag: f } = n;
    let h, g = true;
    switch (e.type) {
      case "alias":
        h = a1(t, e, r), (u || f) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        h = th(t, e, f, r), u && (h.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          h = Y0(o1, t, e, n, r), u && (h.anchor = u.source.substring(1));
        } catch (v) {
          const m = v instanceof Error ? v.message : String(v);
          r(e, "RESOURCE_EXHAUSTION", m);
        }
        break;
      default: {
        const v = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", v), g = false;
      }
    }
    return h ?? (h = Rc(t, e.offset, void 0, null, n, r)), u && h.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), s && t.options.stringKeys && (!Yt(h) || typeof h.value != "string" || h.tag && h.tag !== "tag:yaml.org,2002:str") && r(f ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), a && (h.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? h.comment = c : h.commentBefore = c), t.options.keepSourceTokens && g && (h.srcToken = e), h;
  }
  function Rc(t, e, n, r, { spaceBefore: s, comment: a, anchor: c, tag: u, end: f }, h) {
    const g = {
      type: "scalar",
      offset: i1(e, n, r),
      indent: -1,
      source: ""
    }, v = th(t, g, u, h);
    return c && (v.anchor = c.source.substring(1), v.anchor === "" && h(c, "BAD_ALIAS", "Anchor cannot be an empty string")), s && (v.spaceBefore = true), a && (v.comment = a, v.range[2] = f), v;
  }
  function a1({ options: t }, { offset: e, source: n, end: r }, s) {
    const a = new bc(n.substring(1));
    a.source === "" && s(e, "BAD_ALIAS", "Alias cannot be an empty string"), a.source.endsWith(":") && s(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + n.length, u = Fi(r, c, t.strict, s);
    return a.range = [
      e,
      c,
      u.offset
    ], u.comment && (a.comment = u.comment), a;
  }
  function l1(t, e, { offset: n, start: r, value: s, end: a }, c) {
    const u = Object.assign({
      _directives: e
    }, t), f = new Oi(void 0, u), h = {
      atKey: false,
      atRoot: true,
      directives: f.directives,
      options: f.options,
      schema: f.schema
    }, g = Bs(r, {
      indicator: "doc-start",
      next: s ?? (a == null ? void 0 : a[0]),
      offset: n,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    g.found && (f.directives.docStart = true, s && (s.type === "block-map" || s.type === "block-seq") && !g.hasNewline && c(g.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), f.contents = s ? nh(h, s, g, c) : Rc(h, g.end, r, null, g, c);
    const v = f.contents.range[2], m = Fi(a, v, false, c);
    return m.comment && (f.comment = m.comment), f.range = [
      n,
      v,
      m.offset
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
  function Zu(t) {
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
  class c1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (n, r, s, a) => {
        const c = ei(n);
        a ? this.warnings.push(new z0(c, r, s)) : this.errors.push(new oi(c, r, s));
      }, this.directives = new Ln({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, n) {
      const { comment: r, afterEmptyLine: s } = Zu(this.prelude);
      if (r) {
        const a = e.contents;
        if (n) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (s || e.directives.docStart || !a) e.commentBefore = r;
        else if (un(a) && !a.flow && a.items.length > 0) {
          let c = a.items[0];
          hn(c) && (c = c.key);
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
        comment: Zu(this.prelude).comment,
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
          const n = l1(this.options, this.directives, e, this.onError);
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
          const n = Fi(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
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
        }, this.options), s = new Oi(void 0, r);
        this.atDirectives && this.onError(n, "MISSING_CHAR", "Missing directives-end indicator line"), s.range = [
          0,
          n,
          n
        ], this.decorate(s, false), yield s;
      }
    }
  }
  const rh = "\uFEFF", sh = "", ih = "", Hl = "";
  function u1(t) {
    switch (t) {
      case rh:
        return "byte-order-mark";
      case sh:
        return "doc-mode";
      case ih:
        return "flow-error-end";
      case Hl:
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
  const ed = new Set("0123456789ABCDEFabcdef"), d1 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), ro = new Set(",[]{}"), f1 = new Set(` ,[]{}
\r	`), Xa = (t) => !t || f1.has(t);
  class h1 {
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
      if (e[0] === rh && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield sh, yield* this.parseLineStart();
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
          return yield* this.pushUntil(Xa), "doc";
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
      if ((r !== -1 && r < this.indentNext && s[0] !== "#" || r === 0 && (s.startsWith("---") || s.startsWith("...")) && or(s[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (s[0] === "]" || s[0] === "}"))) return this.flowLevel = 0, yield ih, yield* this.parseLineStart();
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
          return yield* this.pushUntil(Xa), "flow";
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
      return yield Hl, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let n = this.pos - 1, r = this.pos - 1, s;
      for (; s = this.buffer[++r]; ) if (s === ":") {
        const a = this.buffer[r + 1];
        if (or(a) || e && ro.has(a)) break;
        n = r;
      } else if (or(s)) {
        let a = this.buffer[r + 1];
        if (s === "\r" && (a === `
` ? (r += 1, s = `
`, a = this.buffer[r + 1]) : n = r), a === "#" || e && ro.has(a)) break;
        if (s === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && ro.has(s)) break;
        n = r;
      }
      return !s && !this.atEnd ? this.setNext("plain-scalar") : (yield Hl, yield* this.pushToIndex(n + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(Xa)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, n = this.charAt(1);
          if (or(n) || e && ro.has(n)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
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
        for (; n; ) if (d1.has(n)) n = this.buffer[++e];
        else if (n === "%" && ed.has(this.buffer[e + 1]) && ed.has(this.buffer[e + 2])) n = this.buffer[e += 3];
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
  class p1 {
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
  function Nr(t, e) {
    for (let n = 0; n < t.length; ++n) if (t[n].type === e) return true;
    return false;
  }
  function td(t) {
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
  function oh(t) {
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
  function so(t) {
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
  function ws(t) {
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
  function nd(t) {
    if (t.start.type === "flow-seq-start") for (const e of t.items) e.sep && !e.value && !Nr(e.start, "explicit-key-ind") && !Nr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, oh(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class m1 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new h1(), this.onNewLine = e;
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
      const n = u1(e);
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
        switch (n.type === "block-scalar" ? n.indent = "indent" in r ? r.indent : 0 : n.type === "flow-collection" && r.type === "document" && (n.indent = 0), n.type === "flow-collection" && nd(n), r.type) {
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
          s && !s.sep && !s.value && s.start.length > 0 && td(s.start) === -1 && (n.indent === 0 || s.start.every((a) => a.type !== "comment" || a.indent < n.indent)) && (r.type === "document" ? r.end = s.start : r.items.push({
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
          td(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const n = so(this.peek(2)), r = ws(n);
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
            else if (oh(n.key) && !Nr(n.sep, "newline")) {
              const c = ws(n.start), u = n.key, f = n.sep;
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
            else if (Nr(n.start, "newline")) Object.assign(n, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = ws(n.start);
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
          const s = so(r), a = ws(s);
          nd(e);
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
          const n = so(e), r = ws(n);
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
          const n = so(e), r = ws(n);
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
  function g1(t) {
    const e = t.prettyErrors !== false;
    return {
      lineCounter: t.lineCounter || e && new p1() || null,
      prettyErrors: e
    };
  }
  function v1(t, e = {}) {
    const { lineCounter: n, prettyErrors: r } = g1(e), s = new m1(n == null ? void 0 : n.addNewLine), a = new c1(e);
    let c = null;
    for (const u of a.compose(s.parse(t), true, t.length)) if (!c) c = u;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new oi(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && n && (c.errors.forEach(Ju(t, n)), c.warnings.forEach(Ju(t, n))), c;
  }
  function Ls(t, e, n) {
    let r;
    const s = v1(t, n);
    if (!s) return null;
    if (s.warnings.forEach((a) => Lf(s.options.logLevel, a)), s.errors.length > 0) {
      if (s.options.logLevel !== "silent") throw s.errors[0];
      s.errors = [];
    }
    return s.toJS(Object.assign({
      reviver: r
    }, n));
  }
  function ql(t, e, n) {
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
    return Ci(t) && !r ? t.toString(n) : new Oi(t, r, n).toString(n);
  }
  const y1 = (() => {
    const t = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let n = e;
      for (let r = 0; r < 8; r++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
      t[e] = n >>> 0;
    }
    return t;
  })();
  function b1(t) {
    let e = 4294967295;
    for (let n = 0; n < t.length; n++) e = y1[(e ^ t[n]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function w1(t) {
    const e = t.getHours() << 11 | t.getMinutes() << 5 | Math.floor(t.getSeconds() / 2), n = Math.max(1980, t.getFullYear()) - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
    return [
      e,
      n
    ];
  }
  function _1(t, e = /* @__PURE__ */ new Date()) {
    const n = new TextEncoder(), [r, s] = w1(e), a = [], c = [];
    let u = 0;
    for (const [_, x] of t) {
      const b = n.encode(_), E = b1(x), L = new Uint8Array(30 + b.length), S = new DataView(L.buffer);
      S.setUint32(0, 67324752, true), S.setUint16(4, 20, true), S.setUint16(6, 2048, true), S.setUint16(8, 0, true), S.setUint16(10, r, true), S.setUint16(12, s, true), S.setUint32(14, E, true), S.setUint32(18, x.length, true), S.setUint32(22, x.length, true), S.setUint16(26, b.length, true), L.set(b, 30);
      const F = new Uint8Array(46 + b.length), M = new DataView(F.buffer);
      M.setUint32(0, 33639248, true), M.setUint16(4, 20, true), M.setUint16(6, 20, true), M.setUint16(8, 2048, true), M.setUint16(10, 0, true), M.setUint16(12, r, true), M.setUint16(14, s, true), M.setUint32(16, E, true), M.setUint32(20, x.length, true), M.setUint32(24, x.length, true), M.setUint16(28, b.length, true), M.setUint32(42, u, true), F.set(b, 46), a.push(L, x), c.push(F), u += L.length + x.length;
    }
    const f = c.reduce((_, x) => _ + x.length, 0), h = new Uint8Array(22), g = new DataView(h.buffer);
    g.setUint32(0, 101010256, true), g.setUint16(8, t.length, true), g.setUint16(10, t.length, true), g.setUint32(12, f, true), g.setUint32(16, u, true);
    const v = new Uint8Array(u + f + h.length);
    let m = 0;
    for (const _ of [
      ...a,
      ...c,
      h
    ]) v.set(_, m), m += _.length;
    return v;
  }
  const ah = (t) => t.length > 4 && t[0] === 80 && t[1] === 75 && t[2] === 3 && t[3] === 4;
  async function k1(t) {
    const e = new Blob([
      t
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function S1(t) {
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
      const f = e.getUint16(s + 10, true), h = e.getUint32(s + 20, true), g = e.getUint16(s + 28, true), v = e.getUint16(s + 30, true), m = e.getUint16(s + 32, true), _ = e.getUint32(s + 42, true), x = a.decode(t.subarray(s + 46, s + 46 + g)), b = _ + 30 + e.getUint16(_ + 26, true) + e.getUint16(_ + 28, true), E = t.subarray(b, b + h);
      x.endsWith("/") || (f === 0 ? c.set(x, E.slice()) : f === 8 && c.set(x, await k1(E))), s += 46 + g + v + m;
    }
    return c;
  }
  const lh = "MICROPOLIS-GAME.yml", ch = "city.cty", uh = "city.mop", dh = 27120, x1 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, T1 = (t) => x1 + ql(t, {
    lineWidth: 100
  });
  function E1(t, e, n = []) {
    const r = new TextEncoder();
    return [
      [
        lh,
        r.encode(T1(t))
      ],
      [
        ch,
        e.slice(0, dh)
      ],
      [
        uh,
        e
      ],
      ...n
    ];
  }
  const Ka = (t, e, n = []) => _1(E1(t, e, n));
  async function Ja(t) {
    var _a2, _b2;
    if (!ah(t)) return {
      game: null,
      city: t,
      files: /* @__PURE__ */ new Map()
    };
    const e = await S1(t), n = e.get(lh), r = n ? Ls(new TextDecoder().decode(n)) : null, s = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? uh) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? ch) ?? null;
    return {
      game: r,
      city: s,
      files: e
    };
  }
  const Qa = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, vo = [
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
  ], ra = (t) => vo.find((e) => e.id === t) ?? null;
  function A1(t, e) {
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
  const P1 = 0.5;
  function rd(t) {
    const e = parseInt(t.slice(1), 16), n = e >> 16 & 255, r = e >> 8 & 255, s = e & 255;
    return (255 << 24 | s << 16 | r << 8 | n) >>> 0;
  }
  const Vl = "micropolis-map-overlay";
  function M1() {
    var _a2, _b2;
    try {
      return ((_b2 = ra((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Vl))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const ar = Ot({
    id: M1()
  });
  function ai(t) {
    var _a2;
    ar.id = ((_a2 = ra(t)) == null ? void 0 : _a2.id) ?? "";
    try {
      ar.id ? localStorage.setItem(Vl, ar.id) : localStorage.removeItem(Vl);
    } catch {
    }
  }
  const C1 = "Micropolis City - Don Hopkins' Web Edition";
  function Yl(t, e = crypto.randomUUID(), n) {
    var _a2;
    const r = Q, s = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, a = r.mapCamera, c = {
      ...a ? {
        view: {
          panX: Za(a.panX),
          panY: Za(a.panY),
          zoom: Za(a.zoom, 4)
        }
      } : {},
      tool: It.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: ar.id || void 0,
      panels: JSON.parse(Zb()),
      tool_palette: {
        shown: nn.shown,
        width: nn.width
      }
    }, u = r.messageLog.slice(-500).map((f) => ({
      year: f.year,
      month: f.month,
      index: f.index,
      text: Fs(f.index),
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
      saved_by: C1,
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
  const Za = (t, e = 2) => Math.round(t * 10 ** e) / 10 ** e;
  function fh(t) {
    const e = t.ui ?? {}, n = Q.simulator;
    if (e.panels) try {
      ew(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== nn.shown && uo(), ks(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && n && (n.setTileSet(e.tile_set), Ql(e.tile_set)), e.overlay !== void 0 && ai(e.overlay ?? ""), e.tool && It.setActiveTool(e.tool), e.speed && Ws(e.speed).id === e.speed && $t.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && n && n.setPaused(e.paused), e.view && Q.setMapCamera(e.view);
  }
  var R1 = oe('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), L1 = oe("<dt>Score</dt><dd> </dd>", 1), I1 = oe("<dt>Level</dt><dd> </dd>", 1), O1 = oe("<dt>Speed</dt><dd> </dd>", 1), F1 = oe("<dt>Tile set</dt><dd> </dd>", 1), N1 = oe("<dt>Overlay</dt><dd> </dd>", 1), D1 = oe("<dt>Messages</dt><dd> </dd>", 1), U1 = oe("<!> <!> <!> <!> <!> <!>", 1), B1 = oe('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), $1 = oe('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), W1 = oe('<p class="none">No games saved yet.</p>'), z1 = oe("<option> </option>"), H1 = oe("<option> </option>"), q1 = oe('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), V1 = oe('<p class="note svelte-1m9rd6u" role="status"> </p>'), Y1 = oe('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function j1(t, e) {
    St(e, true);
    let n = X(Ot([])), r = X(""), s = X(null), a = X(null), c = X("");
    const u = () => Q.attachedSimulator, f = ye(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((K) => {
        const pe = K.split("/").pop().replace(/\.cty$/, ""), j = pe.startsWith("scenario_"), He = pe.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ue) => Ue.toUpperCase());
        return {
          path: K,
          name: He,
          scenario: j
        };
      }).sort((K, pe) => Number(pe.scenario) - Number(K.scenario) || K.name.localeCompare(pe.name));
    }), h = ye(() => o(f).filter((K) => K.scenario)), g = ye(() => o(f).filter((K) => !K.scenario));
    async function v() {
      try {
        C(n, await i0(), true);
      } catch {
        C(s, "This browser will not keep cities.");
      }
    }
    zr(() => {
      v(), C(r, Q.cityName || "", true);
    });
    function m(K, pe) {
      const j = u();
      j && (pe && j.micropolis && j.micropolis.setCityName(pe), j.syncMapViews(), j.render(), Q.syncFromEngine(), Q.poke.bumpMap(), C(r, Q.cityName || o(r), true), C(s, `Loaded ${K}.`));
    }
    let _ = null;
    const x = () => o(r).trim() || Q.cityName || "My City";
    function b() {
      const K = x(), pe = Yl(K, _ == null ? void 0 : _.id, _);
      return _ = pe, pe;
    }
    function E(K, pe) {
      const j = new Set(o(n).filter(($e) => $e.id !== pe).map(($e) => $e.name.toLowerCase()));
      if (!j.has(K.toLowerCase())) return K;
      const He = K.replace(/\s+\d+$/, "");
      let Ue = 2;
      for (; j.has(`${He} ${Ue}`.toLowerCase()); ) Ue++;
      return `${He} ${Ue}`;
    }
    async function L(K) {
      const pe = u();
      if (!(pe == null ? void 0 : pe.micropolis) || !pe.micropolisengine) return;
      const j = pe.micropolis, He = K ? K.name : E(x()), Ue = {
        ...b(),
        name: He
      }, $e = await o0({
        ...K ? {
          id: K.id
        } : {},
        name: He,
        year: Q.cityYear,
        month: Q.cityMonth,
        population: Number(j.cityPop),
        funds: Number(j.totalFunds),
        bytes: Ka(Ue, ho(pe.micropolisengine, j))
      });
      C(s, K ? `Saved over ${He}.` : `Saved ${He} in this browser.`, true), await v(), await N($e.id);
    }
    const S = () => L();
    let F = X(null), M = X(null);
    const I = ye(() => o(n).find((K) => K.id === o(F)) ?? null);
    async function N(K) {
      C(F, K, true), C(M, null);
      const pe = await Ha(K);
      !pe || o(F) !== K || C(M, pe.game ? Ls(pe.game) : (await Ja(pe.bytes)).game, true);
    }
    async function z() {
      var _a2;
      if (!o(F)) return;
      const K = (_a2 = o(I)) == null ? void 0 : _a2.name;
      await a0(o(F)), C(F, null), C(M, null), await v(), C(s, `Deleted ${K}.`);
    }
    async function $(K) {
      const pe = u(), j = await Ha(K);
      if (!(pe == null ? void 0 : pe.micropolis) || !pe.micropolisengine || !j) return;
      const He = await Ja(j.bytes), Ue = He.game ?? (j.game ? Ls(j.game) : null);
      if (!He.city || !Dl(pe.micropolisengine, pe.micropolis, He.city)) {
        C(s, `Could not load ${j.name}.`);
        return;
      }
      m(j.name, j.name), ue(Ue);
    }
    function ue(K) {
      _ = K, K && fh(K);
    }
    async function me(K) {
      const pe = await Ha(K);
      pe && (ah(pe.bytes) ? Zi(pe.bytes, Qa(pe.name)) : Zi(Ka(pe.game ? Ls(pe.game) : Yl(pe.name), pe.bytes), Qa(pe.name)));
    }
    function Se() {
      const K = u();
      !(K == null ? void 0 : K.micropolis) || !K.micropolisengine || Zi(ho(K.micropolisengine, K.micropolis).slice(0, dh), l0(x()));
    }
    function ee() {
      const K = u();
      !(K == null ? void 0 : K.micropolis) || !K.micropolisengine || Zi(Ka(b(), ho(K.micropolisengine, K.micropolis)), Qa(x()));
    }
    async function de(K) {
      var _a2;
      const pe = u();
      if (!K || !(pe == null ? void 0 : pe.micropolis) || !pe.micropolisengine) return;
      let j;
      try {
        j = await Ja(new Uint8Array(await K.arrayBuffer()));
      } catch {
        C(s, `${K.name} is not a city or a game.`);
        return;
      }
      const He = ((_a2 = j.game) == null ? void 0 : _a2.name) ?? K.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!j.city || !Dl(pe.micropolisengine, pe.micropolis, j.city)) {
        C(s, `${K.name} is not a city or a game.`);
        return;
      }
      m(K.name, He), ue(j.game);
    }
    function J(K) {
      const pe = u();
      if (!(pe == null ? void 0 : pe.micropolis) || !K) return;
      const j = o(f).find((Ue) => Ue.path === K), He = j ? j.scenario ? `the ${j.name} scenario` : j.name : K;
      _ = null, pe.micropolis.loadCity(K) ? m(He, j == null ? void 0 : j.name) : C(s, `Could not load ${K}.`), C(c, "");
    }
    async function Y() {
      _ = null, await $t.dispatch("city.generate-random", {
        source: "panel"
      }), m("a new random city");
    }
    var we = Y1(), Z = P(we), he = A(P(Z), 2), _e2 = P(he), Pe = A(P(_e2), 2);
    Wt(Pe), k(_e2);
    var be = A(_e2, 2), q = P(be), ae = A(q, 2), ke = A(ae, 2), Ee = A(ke, 2);
    k(be);
    var te = A(be, 2);
    dn(te, (K) => C(a, K), () => o(a)), k(he), k(Z);
    var Ie = A(Z, 2), ze = A(P(Ie), 2);
    {
      var je = (K) => {
        var pe = $1(), j = yt(pe);
        ct(j, 21, () => o(n), ($e) => $e.id, ($e, st) => {
          var et = R1(), G = P(et);
          let xe;
          var Ve = P(G), Ge = P(Ve, true);
          k(Ve);
          var it = A(Ve, 2), vt = P(it);
          k(it), k(G), k(et), ve((Me, Be, mt) => {
            xe = nt(G, 1, "open svelte-1m9rd6u", null, xe, {
              selected: o(F) === o(st).id
            }), fe(G, "aria-selected", o(F) === o(st).id), ie(Ge, o(st).name), ie(vt, `${Me ?? ""} \xB7 pop. ${Be ?? ""} \xB7 ${mt ?? ""}`);
          }, [
            () => gc(o(st).month, o(st).year),
            () => mi(o(st).population),
            () => Fr(o(st).funds)
          ]), re("click", G, () => N(o(st).id)), re("dblclick", G, () => $(o(st).id)), V($e, et);
        }), k(j);
        var He = A(j, 2);
        {
          var Ue = ($e) => {
            var st = B1(), et = P(st), G = A(P(et), 2), xe = P(G, true);
            k(G);
            var Ve = A(G, 2);
            {
              var Ge = (zt) => {
                const Tt = ye(() => o(M));
                var Qe = U1(), Ct = yt(Qe);
                {
                  var jt = (ot) => {
                    var Ne = L1(), Xt = A(yt(Ne)), gn = P(Xt, true);
                    k(Xt), ve((vn) => ie(gn, vn), [
                      () => mi(o(Tt).city.score)
                    ]), V(ot, Ne);
                  };
                  Le(Ct, (ot) => {
                    o(Tt).city.score !== void 0 && ot(jt);
                  });
                }
                var tt = A(Ct, 2);
                {
                  var on = (ot) => {
                    var Ne = I1(), Xt = A(yt(Ne)), gn = P(Xt, true);
                    k(Xt), ve((vn) => ie(gn, vn), [
                      () => {
                        var _a2;
                        return ((_a2 = Ro.find((vn) => vn.value === o(Tt).city.level)) == null ? void 0 : _a2.label) ?? o(Tt).city.level;
                      }
                    ]), V(ot, Ne);
                  };
                  Le(tt, (ot) => {
                    o(Tt).city.level !== void 0 && ot(on);
                  });
                }
                var bn = A(tt, 2);
                {
                  var an = (ot) => {
                    var Ne = O1(), Xt = A(yt(Ne)), gn = P(Xt);
                    k(Xt), ve((vn) => ie(gn, `${vn ?? ""}${o(Tt).ui.paused ? ", paused" : ""}`), [
                      () => Ws(o(Tt).ui.speed).label
                    ]), V(ot, Ne);
                  };
                  Le(bn, (ot) => {
                    var _a2;
                    ((_a2 = o(Tt).ui) == null ? void 0 : _a2.speed) && ot(an);
                  });
                }
                var ln = A(bn, 2);
                {
                  var Gt = (ot) => {
                    var Ne = F1(), Xt = A(yt(Ne)), gn = P(Xt, true);
                    k(Xt), ve(() => {
                      var _a2;
                      return ie(gn, ((_a2 = lr[o(Tt).ui.tile_set]) == null ? void 0 : _a2.label) ?? o(Tt).ui.tile_set);
                    }), V(ot, Ne);
                  };
                  Le(ln, (ot) => {
                    var _a2;
                    ((_a2 = o(Tt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && ot(Gt);
                  });
                }
                var En = A(ln, 2);
                {
                  var pn = (ot) => {
                    var Ne = N1(), Xt = A(yt(Ne)), gn = P(Xt, true);
                    k(Xt), ve((vn) => ie(gn, vn), [
                      () => {
                        var _a2;
                        return ((_a2 = ra(o(Tt).ui.overlay)) == null ? void 0 : _a2.label) ?? o(Tt).ui.overlay;
                      }
                    ]), V(ot, Ne);
                  };
                  Le(En, (ot) => {
                    var _a2;
                    ((_a2 = o(Tt).ui) == null ? void 0 : _a2.overlay) && ot(pn);
                  });
                }
                var tr = A(En, 2);
                {
                  var mn = (ot) => {
                    var Ne = D1(), Xt = A(yt(Ne)), gn = P(Xt, true);
                    k(Xt), ve((vn) => ie(gn, vn), [
                      () => mi(o(Tt).messages.length)
                    ]), V(ot, Ne);
                  };
                  Le(tr, (ot) => {
                    var _a2;
                    ((_a2 = o(Tt).messages) == null ? void 0 : _a2.length) && ot(mn);
                  });
                }
                V(zt, Qe);
              };
              Le(Ve, (zt) => {
                o(M) && zt(Ge);
              });
            }
            k(et);
            var it = A(et, 2), vt = P(it), Me = A(vt, 2), Be = A(Me, 2), mt = A(Be, 2);
            k(it), k(st), ve((zt) => {
              ie(xe, zt), fe(Me, "title", `Save the game as it is now over ${o(I).name ?? ""}`);
            }, [
              () => new Date(o(I).savedAt).toLocaleString()
            ]), re("click", vt, () => $(o(I).id)), re("click", Me, () => L(o(I))), re("click", Be, () => me(o(I).id)), re("click", mt, z), V($e, st);
          };
          Le(He, ($e) => {
            o(I) && $e(Ue);
          });
        }
        V(K, pe);
      }, H = (K) => {
        var pe = W1();
        V(K, pe);
      };
      Le(ze, (K) => {
        o(n).length ? K(je) : K(H, -1);
      });
    }
    k(Ie);
    var U = A(Ie, 2), le = A(P(U), 2), ce = P(le);
    _m(ce, () => {
      var K = P(ce), pe = q1(), j = yt(pe);
      j.value = j.__value = "";
      var He = A(j);
      ct(He, 21, () => o(h), ($e) => $e.path, ($e, st) => {
        var et = z1(), G = P(et, true);
        k(et);
        var xe = {};
        ve(() => {
          ie(G, o(st).name), xe !== (xe = o(st).path) && (et.value = (et.__value = o(st).path) ?? "");
        }), V($e, et);
      }), k(He);
      var Ue = A(He, 2);
      ct(Ue, 21, () => o(g), ($e) => $e.path, ($e, st) => {
        var et = H1(), G = P(et, true);
        k(et);
        var xe = {};
        ve(() => {
          ie(G, o(st).name), xe !== (xe = o(st).path) && (et.value = (et.__value = o(st).path) ?? "");
        }), V($e, et);
      }), k(Ue), V(K, pe);
    });
    var Oe = A(ce, 2);
    k(le), k(U);
    var Re = A(U, 2);
    {
      var ut = (K) => {
        var pe = V1(), j = P(pe, true);
        k(pe), ve(() => ie(j, o(s))), V(K, pe);
      };
      Le(Re, (K) => {
        o(s) && K(ut);
      });
    }
    k(we), ve(() => fe(Pe, "placeholder", Q.cityName || "My City")), km(Pe, () => o(r), (K) => C(r, K)), re("click", q, S), re("click", ae, Se), re("click", ke, ee), re("click", Ee, () => {
      var _a2;
      return (_a2 = o(a)) == null ? void 0 : _a2.click();
    }), re("change", te, (K) => {
      var _a2;
      return de((_a2 = K.currentTarget.files) == null ? void 0 : _a2[0]);
    }), re("change", ce, () => J(o(c))), bm(ce, () => o(c), (K) => C(c, K)), re("click", Oe, Y), V(t, we), xt();
  }
  sn([
    "click",
    "change",
    "dblclick"
  ]);
  const Is = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, G1 = {
    21: Is.monster,
    22: Is.tornado,
    41: Is.helicopter
  }, X1 = (t) => G1[t.index] ?? null, hh = (t) => t.important || Cm.has(t.index), K1 = (t) => _d.has(t.index), ti = () => Q.messageLog.filter(hh), Lr = Ot({
    at: null
  }), Xn = {
    get list() {
      return ti();
    },
    get index() {
      const t = ti().length;
      return Lr.at === null ? t - 1 : Math.min(Lr.at, t - 1);
    },
    get current() {
      return ti()[this.index] ?? null;
    },
    get following() {
      return Lr.at === null;
    },
    previous() {
      const t = this.index;
      t > 0 && (Lr.at = t - 1);
    },
    next() {
      const t = this.index, e = ti().length;
      Lr.at = t + 1 >= e - 1 ? null : t + 1;
    },
    newest() {
      Lr.at = null;
    },
    hold(t) {
      t >= 0 && (Lr.at = t);
    },
    show(t) {
      const e = ti();
      for (let n = e.length - 1; n >= 0; n--) if (e[n].index === t) return Lr.at = n === e.length - 1 ? null : n, true;
      return false;
    }
  };
  var J1 = oe('<button type="button" class="svelte-1dqtq2z"> </button>'), Q1 = oe('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function Z1(t, e) {
    St(e, true);
    const n = ye(() => {
      var _a2;
      Q.optionsRevision;
      const v = (_a2 = Q.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return v ? Vd.disasters.get(v) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function s(v) {
      var _a2;
      const m = await $t.dispatch(`disaster.${v}`, {
        source: "panel"
      });
      if (m.handled !== false) {
        const _ = Q.messageX, x = Q.messageY;
        _ >= 0 && x >= 0 && Q.panMapTo(_, x, true), Ds("notice");
        return;
      }
      if ((_a2 = m.data) == null ? void 0 : _a2.busy) {
        rv(), r[v] !== void 0 && Xn.show(r[v]) && Ds("notice"), It.setLastToolFeedback(m.message ?? null);
        return;
      }
      m.message && ($d(), It.setLastToolFeedback(m.message));
    }
    async function a(v) {
      await $t.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: v
        }
      }), Q.bumpOptions();
    }
    var c = Q1(), u = P(c), f = A(P(u), 2);
    ct(f, 21, () => Tl, (v) => v.id, (v, m) => {
      var _ = J1(), x = P(_, true);
      k(_), ve(() => ie(x, o(m).label)), re("click", _, () => s(o(m).id)), V(v, _);
    }), k(f), k(u);
    var h = A(u, 2), g = P(h);
    Wt(g), rn(), k(h), k(c), ve(() => Bn(g, o(n))), re("change", g, (v) => a(v.currentTarget.checked)), V(t, c), xt();
  }
  sn([
    "click",
    "change"
  ]);
  const e_ = [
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
  function t_() {
    try {
      for (const t of e_) localStorage.removeItem(t);
    } catch {
    }
    location.reload();
  }
  function n_(t) {
    for (const e of _i) e.set(t, e.normal);
  }
  var r_ = oe('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), s_ = oe("<option> </option>"), i_ = oe('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), o_ = oe('<a target="_blank" rel="noopener" class="svelte-1kbrrw1"> </a>'), a_ = oe('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Map drawing</h3> <div class="indent"><p class="renderer-now svelte-1kbrrw1"><!></p> <p class="renderer-try svelte-1kbrrw1">Try another in a new tab; this city stays here.</p> <div class="renderer-links svelte-1kbrrw1"><a target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D" class="svelte-1kbrrw1">Best</a> <!></div></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function l_(t, e) {
    St(e, true);
    function n(J) {
      const Y = new URL(location.href);
      return J ? Y.searchParams.set("renderer", wu[J]) : Y.searchParams.delete("renderer"), Y.toString();
    }
    function r() {
      const J = Q.attachedSimulator;
      (J == null ? void 0 : J.micropolis) && (n_(J.micropolis), J.setTileSet(0), Ql(0), Q.bumpOptions());
    }
    function s() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && t_();
    }
    const a = ye(() => {
      var _a2;
      Q.optionsRevision, Q.gameLevel;
      const J = (_a2 = Q.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(_i.map((Y) => [
          Y.id,
          J ? Y.get(J) : false
        ])),
        level: Q.gameLevel
      };
    });
    async function c(J, Y) {
      await $t.dispatch("options.set", {
        source: "panel",
        args: {
          option: J,
          on: Y
        }
      }), Q.bumpOptions();
    }
    async function u(J) {
      await $t.dispatch("options.level", {
        source: "panel",
        args: {
          level: J.toLowerCase()
        }
      }), Q.syncFromEngine();
    }
    var f = a_(), h = P(f), g = A(P(h), 2);
    ct(g, 21, () => _i, (J) => J.id, (J, Y) => {
      var we = r_(), Z = P(we);
      Wt(Z);
      var he = A(Z, 2), _e2 = P(he, true);
      k(he), k(we), ve(() => {
        fe(we, "title", o(Y).about), Bn(Z, o(a).on[o(Y).id]), ie(_e2, o(Y).label);
      }), re("change", Z, (Pe) => c(o(Y).id, Pe.currentTarget.checked)), V(J, we);
    }), k(g), k(h);
    var v = A(h, 2), m = A(P(v), 2), _ = P(m);
    ct(_, 21, () => lr, (J) => J.id, (J, Y) => {
      var we = s_(), Z = P(we, true);
      k(we);
      var he = {};
      ve(() => {
        ie(Z, o(Y).label), he !== (he = o(Y).id) && (we.value = (we.__value = o(Y).id) ?? "");
      }), V(J, we);
    }), k(_);
    var x;
    Wo(_), k(m), k(v);
    var b = A(v, 2), E = A(P(b), 2);
    ct(E, 21, () => Ro, (J) => J.value, (J, Y) => {
      var we = i_(), Z = P(we);
      Wt(Z);
      var he = A(Z);
      k(we), ve(() => {
        Bn(Z, o(a).level === o(Y).value), ie(he, ` ${o(Y).label ?? ""}`);
      }), re("change", Z, () => u(o(Y).label)), V(J, we);
    }), k(E), k(b);
    var L = A(b, 2), S = A(P(L), 2), F = P(S), M = P(F);
    {
      var I = (J) => {
        var Y = Zc();
        ve(() => ie(Y, `Drawn with ${Gi[ui.backend] ?? ""}${ui.forced ? ", as the address asks" : ", the best this browser offers"}.`)), V(J, Y);
      }, N = (J) => {
        var Y = Zc("Not drawn yet.");
        V(J, Y);
      };
      Le(M, (J) => {
        ui.backend ? J(I) : J(N, -1);
      });
    }
    k(F);
    var z = A(F, 4), $ = P(z), ue = A($, 2);
    ct(ue, 16, () => Object.keys(Gi), (J) => J, (J, Y) => {
      var we = o_(), Z = P(we, true);
      k(we), ve((he) => {
        fe(we, "href", he), fe(we, "title", `?renderer=${wu[Y]}: ${Gi[Y]} only, no fallback`), ie(Z, Gi[Y]);
      }, [
        () => n(Y)
      ]), V(J, we);
    }), k(z), k(S), k(L);
    var me = A(L, 2), Se = A(P(me), 2), ee = P(Se), de = A(ee, 2);
    k(Se), k(me), k(f), ve((J) => {
      var _a2, _b2, _c2;
      x !== (x = (_a2 = lr[Q.tileSet]) == null ? void 0 : _a2.id) && (_.value = (_.__value = (_b2 = lr[Q.tileSet]) == null ? void 0 : _b2.id) ?? "", Ti(_, (_c2 = lr[Q.tileSet]) == null ? void 0 : _c2.id)), fe($, "href", J);
    }, [
      () => n(null)
    ]), re("change", _, (J) => void $t.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: J.currentTarget.value
      }
    })), re("click", ee, r), re("click", de, s), V(t, f), xt();
  }
  sn([
    "change",
    "click"
  ]);
  var c_ = oe("<span> </span>"), u_ = oe('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function d_(t, e) {
    St(e, true);
    const n = ye(() => Ws(Q.speedId)), r = ye(() => cr.indexOf(o(n))), s = (F) => {
      const M = cr[F];
      M && M.id !== Q.speedId && $t.dispatch(`sim.speed.${M.id}`, {
        source: "panel"
      });
    }, a = () => void $t.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = u_(), u = P(c), f = A(P(u), 2), h = P(f), g = P(h, true);
    k(h);
    var v = A(h, 2), m = P(v);
    k(v);
    var _ = A(v, 2), x = P(_, true);
    k(_);
    var b = A(_, 2);
    Wt(b);
    var E = A(b, 2);
    ct(E, 23, () => cr, (F) => F.id, (F, M, I) => {
      var N = c_();
      let z;
      var $ = P(N, true);
      k(N), ve(() => {
        fe(N, "title", o(M).label), z = nt(N, 1, "svelte-pp38xc", null, z, {
          on: o(I) === o(r)
        }), ie($, o(M).key);
      }), V(F, N);
    }), k(E), k(f), k(u);
    var L = A(u, 2), S = P(L);
    Wt(S), rn(2), k(L), k(c), ve((F) => {
      ie(g, o(n).label), ie(m, `${F ?? ""} steps/s`), ie(x, o(n).key), fe(b, "max", cr.length - 1), qn(b, o(r)), fe(b, "aria-valuetext", o(n).label), Bn(S, Q.simPaused);
    }, [
      () => Math.round(bd(o(n)))
    ]), re("input", b, (F) => s(Number(F.currentTarget.value))), re("change", S, a), V(t, c), xt();
  }
  sn([
    "input",
    "change"
  ]);
  const f_ = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], h_ = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], p_ = [
    "Easy",
    "Medium",
    "Hard"
  ], sd = (t) => (t == null ? void 0 : t.value) ?? Number(t);
  function m_() {
    var _a2;
    Q.evaluationRevision, Q.cityPop, Q.cityScore;
    const t = ((_a2 = Q.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
        name: f_[a] ?? `Problem ${a}`,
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
      cityClass: h_[sd(t.cityClass)] ?? "",
      gameLevel: p_[sd(t.gameLevel)] ?? "",
      score: t.cityScore,
      scoreChange: t.cityScoreDelta
    };
  }
  var g_ = oe("<dt> </dt> <dd> </dd>", 1), v_ = oe('<dl class="rows"></dl>'), y_ = oe('<p class="none">No complaints yet.</p>'), b_ = oe('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function w_(t, e) {
    St(e, true);
    const n = ye(m_);
    var r = b_(), s = P(r), a = A(P(s), 4), c = A(P(a), 2), u = P(c);
    k(c);
    var f = A(c, 4), h = P(f);
    k(f), k(a), k(s);
    var g = A(s, 2), v = A(P(g), 2);
    {
      var m = (he) => {
        var _e2 = v_();
        ct(_e2, 21, () => o(n).problems, (Pe) => Pe.name, (Pe, be) => {
          var q = g_(), ae = yt(q), ke = P(ae, true);
          k(ae);
          var Ee = A(ae, 2), te = P(Ee);
          k(Ee), ve(() => {
            ie(ke, o(be).name), ie(te, `${o(be).percent ?? ""}%`);
          }), V(Pe, q);
        }), k(_e2), V(he, _e2);
      }, _ = (he) => {
        var _e2 = y_();
        V(he, _e2);
      };
      Le(v, (he) => {
        o(n).problems.length ? he(m) : he(_, -1);
      });
    }
    k(g);
    var x = A(g, 2), b = A(P(x), 2), E = A(P(b), 2), L = P(E, true);
    k(E);
    var S = A(E, 4);
    let F;
    var M = P(S, true);
    k(S);
    var I = A(S, 4), N = P(I, true);
    k(I);
    var z = A(I, 4), $ = P(z, true);
    k(z);
    var ue = A(z, 4), me = P(ue, true);
    k(ue), k(b), k(x);
    var Se = A(x, 2), ee = A(P(Se), 2), de = A(P(ee), 2), J = P(de, true);
    k(de);
    var Y = A(de, 4);
    let we;
    var Z = P(Y, true);
    k(Y), k(ee), k(Se), k(r), ve((he, _e2, Pe, be, q) => {
      ie(u, `${o(n).yes ?? ""}%`), ie(h, `${o(n).no ?? ""}%`), ie(L, he), F = nt(S, 1, "", null, F, {
        positive: o(n).migration > 0,
        negative: o(n).migration < 0
      }), ie(M, _e2), ie(N, Pe), ie($, o(n).cityClass), ie(me, o(n).gameLevel), ie(J, be), we = nt(Y, 1, "", null, we, {
        positive: o(n).scoreChange > 0,
        negative: o(n).scoreChange < 0
      }), ie(Z, q);
    }, [
      () => mi(o(n).population),
      () => Vu(o(n).migration),
      () => Fr(o(n).assessedValue),
      () => mi(o(n).score),
      () => Vu(o(n).scoreChange)
    ]), V(t, r), xt();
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
  ], __ = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, k_ = {
    ten: 0,
    "hundred-twenty": 1
  }, id = [
    "res",
    "com",
    "ind"
  ];
  function S_(t) {
    var _a2;
    Q.historyRevision, Q.cityTime;
    const e = ((_a2 = Q.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const n = /* @__PURE__ */ new Map();
    for (const a of yi) {
      const c = e.getHistorySeries(a.type, k_[t]);
      n.set(a.id, c.slice().reverse());
    }
    const r = Math.max(...id.flatMap((a) => n.get(a))), s = r > 128 ? 128 / r : 1;
    return yi.map((a) => {
      const c = id.includes(a.id) ? s : 1;
      return {
        info: a,
        values: n.get(a.id).map((u) => Math.max(0, Math.min(255, u * c)) / 256)
      };
    });
  }
  var x_ = ur('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), T_ = ur('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), E_ = oe('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), A_ = oe('<span class="shown-count svelte-13wj123"> </span>'), P_ = oe('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), M_ = oe('<div class="legend svelte-13wj123"></div>'), C_ = oe('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function R_(t, e) {
    var _a2;
    St(e, true);
    let n = X(false);
    const r = "micropolis-graph-histories-folded";
    let s = X(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function a() {
      C(s, !o(s));
      try {
        o(s) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function c(ee) {
      if (ee.button !== 0) return;
      const de = ee.currentTarget, J = de.closest(".body");
      if (!J) return;
      ee.preventDefault(), de.setPointerCapture(ee.pointerId), C(n, true);
      const Y = ee.clientY, we = J.getBoundingClientRect().height, Z = (_e2) => Qr("graph", we + (_e2.clientY - Y)), he = () => {
        C(n, false), de.removeEventListener("pointermove", Z), de.removeEventListener("pointerup", he), de.removeEventListener("pointercancel", he);
      };
      de.addEventListener("pointermove", Z), de.addEventListener("pointerup", he), de.addEventListener("pointercancel", he);
    }
    let u = X("ten"), f = Ot({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const h = ye(() => S_(o(u))), g = 240, v = 128;
    function m(ee) {
      const de = ee.length > 1 ? g / (ee.length - 1) : g;
      return ee.map((J, Y) => `${(Y * de).toFixed(1)},${(v - J * v).toFixed(1)}`).join(" ");
    }
    var _ = C_(), x = P(_);
    fe(x, "viewBox", "0 0 240 128");
    var b = P(x);
    fe(b, "width", g), fe(b, "height", v);
    var E = A(b);
    ct(E, 16, () => [
      0.25,
      0.5,
      0.75
    ], (ee) => ee, (ee, de) => {
      var J = x_();
      fe(J, "x2", g), ve(() => {
        fe(J, "y1", v * de), fe(J, "y2", v * de);
      }), V(ee, J);
    });
    var L = A(E);
    ct(L, 17, () => o(h), (ee) => ee.info.id, (ee, de) => {
      var J = Wn(), Y = yt(J);
      {
        var we = (Z) => {
          var he = T_();
          ve((_e2) => {
            fe(he, "points", _e2), fe(he, "stroke", o(de).info.colour);
          }, [
            () => m(o(de).values)
          ]), V(Z, he);
        };
        Le(Y, (Z) => {
          f[o(de).info.id] && Z(we);
        });
      }
      V(ee, J);
    }), k(x);
    var S = A(x, 2);
    let F;
    var M = A(S, 2);
    ct(M, 21, () => Object.entries(__), ([ee, de]) => ee, (ee, de) => {
      var J = ye(() => sm(o(de), 2));
      let Y = () => o(J)[0], we = () => o(J)[1];
      var Z = E_(), he = P(Z);
      Wt(he);
      var _e2 = A(he);
      k(Z), ve(() => {
        qn(he, Y()), Bn(he, o(u) === Y()), ie(_e2, ` ${we() ?? ""}`);
      }), re("change", he, () => C(u, Y(), true)), V(ee, Z);
    }), k(M);
    var I = A(M, 2), N = P(I);
    let z;
    var $ = A(N, 2);
    {
      var ue = (ee) => {
        var de = A_(), J = P(de);
        k(de), ve((Y) => ie(J, `${Y ?? ""} of ${yi.length ?? ""} shown`), [
          () => yi.filter((Y) => f[Y.id]).length
        ]), V(ee, de);
      };
      Le($, (ee) => {
        o(s) && ee(ue);
      });
    }
    k(I);
    var me = A(I, 2);
    {
      var Se = (ee) => {
        var de = M_();
        ct(de, 21, () => yi, (J) => J.id, (J, Y) => {
          var we = P_(), Z = P(we);
          Wt(Z);
          var he = A(Z, 2);
          let _e2;
          var Pe = A(he);
          k(we), ve(() => {
            Bn(Z, f[o(Y).id]), _e2 = Pt(he, "", _e2, {
              background: o(Y).colour
            }), ie(Pe, ` ${o(Y).label ?? ""}`);
          }), re("change", Z, (be) => f[o(Y).id] = be.currentTarget.checked), V(J, we);
        }), k(de), V(ee, de);
      };
      Le(me, (ee) => {
        o(s) || ee(Se);
      });
    }
    k(_), ve(() => {
      F = nt(S, 1, "split svelte-13wj123", null, F, {
        active: o(n)
      }), fe(I, "aria-expanded", !o(s)), fe(I, "title", o(s) ? "Show the histories to choose from" : "Fold the histories away"), z = nt(N, 1, "chevron svelte-13wj123", null, z, {
        open: !o(s)
      });
    }), re("pointerdown", S, c), re("dblclick", S, () => Qr("graph", null)), re("click", I, a), V(t, _), xt();
  }
  sn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var L_ = oe('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), I_ = oe('<span class="text svelte-61lacj"> </span>'), O_ = oe('<li><span class="when svelte-61lacj"> </span> <!></li>'), F_ = oe('<ol class="svelte-61lacj"></ol>'), N_ = oe('<p class="none svelte-61lacj">No messages yet.</p>'), D_ = oe('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function U_(t, e) {
    St(e, true);
    const n = ye(() => [
      ...Q.messageLog
    ].reverse());
    var r = D_(), s = P(r);
    {
      var a = (u) => {
        var f = F_();
        ct(f, 23, () => o(n), (h, g) => o(n).length - g, (h, g) => {
          var v = O_();
          let m;
          var _ = P(v), x = P(_, true);
          k(_);
          var b = A(_, 2);
          {
            var E = (S) => {
              var F = L_(), M = P(F, true);
              k(F), ve((I) => ie(M, I), [
                () => Fs(o(g).index)
              ]), re("click", F, () => Q.panMapTo(o(g).x, o(g).y, true)), V(S, F);
            }, L = (S) => {
              var F = I_(), M = P(F, true);
              k(F), ve((I) => ie(M, I), [
                () => Fs(o(g).index)
              ]), V(S, F);
            };
            Le(b, (S) => {
              o(g).x >= 0 && o(g).y >= 0 ? S(E) : S(L, -1);
            });
          }
          k(v), ve((S) => {
            m = nt(v, 1, "svelte-61lacj", null, m, {
              important: o(g).important
            }), ie(x, S);
          }, [
            () => gc(o(g).month, o(g).year)
          ]), V(h, v);
        }), k(f), V(u, f);
      }, c = (u) => {
        var f = N_();
        V(u, f);
      };
      Le(s, (u) => {
        o(n).length ? u(a) : u(c, -1);
      });
    }
    k(r), V(t, r), xt();
  }
  sn([
    "click"
  ]);
  const B_ = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var $_ = oe("<option> </option>"), W_ = oe('<span class="swatch svelte-6tafd5" title="Falling"></span>'), z_ = oe('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), H_ = oe('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function q_(t, e) {
    St(e, true);
    const n = os({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...vo.slice(0, 5).map((G) => ({
        label: G.label,
        about: G.about,
        action: `overlay:${G.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...vo.slice(5).map((G) => ({
        label: G.label,
        about: G.about,
        action: `overlay:${G.id}`
      }))
    ]);
    let r = X(null);
    ht(() => {
      if (o(r)) return No();
    });
    let s = X(true), a = "";
    function c(G) {
      Po(G), ai(typeof (G == null ? void 0 : G.action) == "string" ? G.action.replace(/^overlay:/, "") : a);
    }
    function u(G) {
      a = ar.id, G.preventDefault(), G.currentTarget.setPointerCapture(G.pointerId), C(s, true), C(r, {
        x: G.clientX,
        y: G.clientY
      }, true);
    }
    function f(G) {
      if (G.key !== "Enter" && G.key !== " ") return;
      G.preventDefault();
      const xe = G.currentTarget.getBoundingClientRect();
      a = ar.id, C(s, false), C(r, {
        x: xe.left + xe.width / 2,
        y: xe.top + xe.height / 2
      }, true);
    }
    function h(G, xe) {
      C(r, null), Mo(), typeof (xe == null ? void 0 : xe.action) == "string" && ai(xe.action.replace(/^overlay:/, ""));
    }
    function g() {
      C(r, null), ai(a), Co();
    }
    const v = 3, m = 1023, _ = 250, x = 100;
    let b = X(null), E = X(null), L = X(null), S = X(120), F = X(100), M = X(Ot({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const I = ye(() => ra(ar.id));
    let N = null, z = 0, $ = null;
    async function ue() {
      const G = new Image();
      G.crossOrigin = "anonymous", G.src = B_, await G.decode();
      const xe = document.createElement("canvas");
      xe.width = G.width, xe.height = G.height;
      const Ve = xe.getContext("2d");
      Ve.drawImage(G, 0, 0);
      const Ge = new Uint32Array(Ve.getImageData(0, 0, G.width, G.height).data.buffer);
      z = Math.floor(G.height / v), N = new Uint32Array(z * v * v);
      for (let it = 0; it < z; it++) for (let vt = 0; vt < v; vt++) for (let Me = 0; Me < v; Me++) N[it * 9 + vt * v + Me] = Ge[(it * v + vt) * G.width + Me];
    }
    function me() {
      const G = Q.memory.mapU16, xe = Q.memory.bounds();
      if (!G || !xe || !N || !o(E)) return;
      (xe.w !== o(S) || xe.h !== o(F)) && (C(S, xe.w, true), C(F, xe.h, true));
      const Ve = o(S) * v, Ge = o(F) * v;
      (!$ || $.width !== Ve || $.height !== Ge) && ($ = new ImageData(Ve, Ge));
      const it = new Uint32Array($.data.buffer);
      for (let vt = 0; vt < o(S); vt++) for (let Me = 0; Me < o(F); Me++) {
        let Be = G[vt * o(F) + Me] & m;
        Be >= z && (Be = 0);
        const mt = Be * 9, zt = Me * v * Ve + vt * v;
        for (let Tt = 0; Tt < v; Tt++) for (let Qe = 0; Qe < v; Qe++) it[zt + Tt * Ve + Qe] = N[mt + Tt * v + Qe];
      }
      (o(E).width !== Ve || o(E).height !== Ge) && (o(E).width = Ve, o(E).height = Ge, Se()), o(E).getContext("2d").putImageData($, 0, 0);
    }
    function Se() {
      if (!o(b) || !o(E) || !o(L) || !o(E).width) return;
      const G = o(b).getBoundingClientRect(), xe = Math.min(G.width / o(E).width, G.height / o(E).height), Ve = o(E).width * xe, Ge = o(E).height * xe;
      C(M, {
        left: (G.width - Ve) / 2,
        top: (G.height - Ge) / 2,
        width: Ve,
        height: Ge
      }, true), C(_e2, xe < 1);
      const it = window.devicePixelRatio || 1, vt = Math.max(1, Math.round(Ve * it)), Me = Math.max(1, Math.round(Ge * it));
      (o(L).width !== vt || o(L).height !== Me) && (o(L).width = vt, o(L).height = Me), he();
    }
    let ee = null, de = null, J = null, Y = 2654435769;
    function we() {
      return Y ^= Y << 13, Y ^= Y >>> 17, Y ^= Y << 5, (Y >>> 0) / 4294967296;
    }
    function Z() {
      var _a2;
      const G = (_a2 = Q.simulator) == null ? void 0 : _a2.micropolis;
      if (!o(I) || !(G == null ? void 0 : G.getDataMap)) {
        ee = null;
        return;
      }
      const xe = G.getDataMap(o(I).which);
      (xe == null ? void 0 : xe.data) && (de = {
        data: [],
        blockSize: xe.blockSize,
        width: xe.width,
        height: xe.height
      }, ee = A1(o(I), xe));
    }
    function he() {
      if (!o(L) || !o(L).width) return;
      const G = o(L).getContext("2d"), xe = o(L).width, Ve = o(L).height;
      if (G.clearRect(0, 0, xe, Ve), o(I) && ee && de) {
        (!J || J.width !== xe || J.height !== Ve) && (J = new ImageData(xe, Ve));
        const zt = new Uint32Array(J.data.buffer);
        zt.fill(0);
        const Tt = rd(o(I).color), Qe = rd(o(I).negative ?? o(I).color), Ct = de.blockSize, jt = de.height, tt = o(S) / xe, on = o(F) / Ve;
        for (let bn = 0; bn < Ve; bn++) {
          const an = Math.floor((bn + 0.5) * on / Ct), ln = bn * xe;
          for (let Gt = 0; Gt < xe; Gt++) {
            const En = Math.floor((Gt + 0.5) * tt / Ct), pn = ee[En * jt + an];
            pn !== 0 && we() < Math.abs(pn) * P1 && (zt[ln + Gt] = pn > 0 ? Tt : Qe);
          }
        }
        G.putImageData(J, 0, 0);
      }
      const Ge = Q.mapView;
      if (Ge.w <= 0) return;
      const it = xe / o(S), vt = Ve / o(F), Me = window.devicePixelRatio || 1, Be = (Ge.x - Ge.w / 2) * it, mt = (Ge.y - Ge.h / 2) * vt;
      G.lineWidth = 2 * Me, G.strokeStyle = "rgba(0, 0, 0, 0.7)", G.strokeRect(Be + Me, mt + Me, Ge.w * it, Ge.h * vt), G.lineWidth = 1.5 * Me, G.strokeStyle = "#ffffff", G.strokeRect(Be, mt, Ge.w * it, Ge.h * vt);
    }
    ht(() => {
      Q.mapView, he();
    }), ht(() => {
      Q.mapRevision, me(), Z();
    }), ht(() => {
      ar.id, Z(), he();
    });
    let _e2 = X(false);
    ht(() => {
      const G = Q.quake;
      if (!(!G.strength || !o(b))) return dc(o(b), G.strength, G.at);
    }), zr(() => {
      const G = new ResizeObserver(Se);
      o(b) && G.observe(o(b));
      let xe = 0, Ve = 0;
      return ue().then(() => {
        me(), Z(), Se(), xe = window.setInterval(() => {
          me(), Z();
        }, _), Ve = window.setInterval(() => {
          o(I) && he();
        }, x);
      }), () => {
        clearInterval(xe), clearInterval(Ve), G.disconnect();
      };
    });
    function Pe(G) {
      if (!o(b) || o(M).width <= 0) return null;
      const xe = o(b).getBoundingClientRect(), Ve = (G.clientX - xe.left - o(M).left) / o(M).width * o(S), Ge = (G.clientY - xe.top - o(M).top) / o(M).height * o(F);
      return [
        Math.max(0, Math.min(o(S), Ve)),
        Math.max(0, Math.min(o(F), Ge))
      ];
    }
    function be(G) {
      G.preventDefault();
      const xe = Math.exp(-G.deltaY * (G.deltaMode === 1 ? 0.05 : 15e-4)), Ve = Math.max(0.8, Math.min(1.25, xe));
      $t.dispatch(Ve > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Ve
        }
      });
    }
    let q = false;
    function ae(G) {
      const xe = Pe(G);
      xe && Q.panMapTo(xe[0], xe[1]);
    }
    function ke(G) {
      var _a2;
      G.button === 0 && (q = true, (_a2 = o(b)) == null ? void 0 : _a2.setPointerCapture(G.pointerId), ae(G));
    }
    function Ee(G) {
      q && ae(G);
    }
    function te(G) {
      var _a2;
      q = false, (_a2 = o(b)) == null ? void 0 : _a2.releasePointerCapture(G.pointerId);
    }
    var Ie = H_(), ze = yt(Ie), je = P(ze), H = A(P(je), 2), U = A(H, 2), le = P(U);
    le.value = le.__value = "";
    var ce = A(le);
    ct(ce, 17, () => vo, (G) => G.id, (G, xe) => {
      var Ve = $_(), Ge = P(Ve, true);
      k(Ve);
      var it = {};
      ve(() => {
        ie(Ge, o(xe).label), it !== (it = o(xe).id) && (Ve.value = (Ve.__value = o(xe).id) ?? "");
      }), V(G, Ve);
    }), k(U);
    var Oe;
    Wo(U);
    var Re = A(U, 2);
    {
      var ut = (G) => {
        var xe = z_(), Ve = yt(xe);
        let Ge;
        var it = A(Ve, 2);
        {
          var vt = (Me) => {
            var Be = W_();
            let mt;
            ve(() => mt = Pt(Be, "", mt, {
              background: o(I).negative
            })), V(Me, Be);
          };
          Le(it, (Me) => {
            o(I).negative && Me(vt);
          });
        }
        ve(() => Ge = Pt(Ve, "", Ge, {
          background: o(I).color
        })), V(G, xe);
      };
      Le(Re, (G) => {
        o(I) && G(ut);
      });
    }
    k(je);
    var K = A(je, 2);
    let pe;
    var j = P(K);
    let He;
    dn(j, (G) => C(E, G), () => o(E));
    var Ue = A(j, 2);
    let $e;
    dn(Ue, (G) => C(L, G), () => o(L)), k(K), dn(K, (G) => C(b, G), () => o(b)), k(ze);
    var st = A(ze, 2);
    {
      var et = (G) => {
        {
          let xe = ye(() => Do && o(s));
          Fo(G, {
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
              return o(xe);
            },
            onchoose: h,
            oncancel: g,
            onhighlight: (Ve, Ge) => c(Ge)
          });
        }
      };
      Le(st, (G) => {
        o(r) && G(et);
      });
    }
    ve(() => {
      Oe !== (Oe = ar.id) && (U.value = (U.__value = ar.id) ?? "", Ti(U, ar.id)), pe = Pt(K, "", pe, {
        "aspect-ratio": `${o(S) ?? ""} / ${o(F) ?? ""}`
      }), He = nt(j, 1, "city svelte-6tafd5", null, He, {
        shrunk: o(_e2)
      }), $e = Pt(Ue, "", $e, {
        left: `${o(M).left ?? ""}px`,
        top: `${o(M).top ?? ""}px`,
        width: `${o(M).width ?? ""}px`,
        height: `${o(M).height ?? ""}px`
      });
    }), re("pointerdown", H, u), re("contextmenu", H, (G) => G.preventDefault()), re("keydown", H, f), re("change", U, (G) => ai(G.currentTarget.value)), re("pointerdown", K, ke), re("pointermove", K, Ee), re("pointerup", K, te), Cn("pointercancel", K, te), Cn("wheel", K, be), V(t, Ie), xt();
  }
  sn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var V_ = oe('<div class="sprite-smoke svelte-1mg280h"></div>'), Y_ = oe('<div class="sprite-sheet svelte-1mg280h"></div>');
  function ph(t, e) {
    St(e, true);
    const n = ye(() => Iy(e.viewport, e.instance)), r = ye(() => Vo(e.instance.packId, e.instance.manifestId)), s = ye(() => {
      var _a2, _b2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.frames.find((h) => h.index === e.instance.frame)) ?? ((_b2 = o(r)) == null ? void 0 : _b2.frames[0]);
    }), a = ye(() => e.instance.manifestId === uc);
    var c = Wn(), u = yt(c);
    {
      var f = (h) => {
        var g = Wn(), v = yt(g);
        {
          var m = (x) => {
            var b = V_();
            let E;
            ve(() => E = Pt(b, "", E, {
              left: `${o(n).bounds.x + o(n).bounds.w * 0.25}px`,
              top: `${o(n).bounds.y + o(n).bounds.h * 0.25}px`,
              width: `${o(n).bounds.w * 0.5}px`,
              height: `${o(n).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), V(x, b);
          }, _ = (x) => {
            var b = Y_();
            let E;
            ve(() => {
              var _a2, _b2;
              return E = Pt(b, "", E, {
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
            }), V(x, b);
          };
          Le(v, (x) => {
            o(a) ? x(m) : x(_, -1);
          });
        }
        V(h, g);
      };
      Le(u, (h) => {
        o(n) && o(r) && h(f);
      });
    }
    V(t, c), xt();
  }
  var j_ = oe('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), G_ = oe('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), X_ = oe('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), K_ = oe('<span class="follow svelte-1qhr7s7"> </span>'), J_ = oe('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function Q_(t, e) {
    St(e, true);
    const n = 16, r = 0, s = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, a = 24, c = ye(() => Xn.current), u = ye(() => Xn.list.length), f = ye(() => Xn.index), h = ye(() => o(c) !== null && o(c).x >= 0 && o(c).y >= 0), g = ye(() => o(c) ? X1(o(c)) : null), v = ye(() => o(g) === Is.monster ? "the monster" : o(g) === Is.tornado ? "the tornado" : o(g) === Is.helicopter ? "the helicopter" : null);
    let m = X(null), _ = X(null), x = null, b = a, E = X(false);
    ht(() => {
      const q = o(c) ? s[o(c).index] ?? a : a;
      C(E, q === r), o(E) || (b = q), N(), z();
    });
    let L = {
      x: 0,
      y: 0
    }, S = X(false), F = X(null);
    const M = ye(() => o(F) ? bi() : []);
    function I() {
      if (o(g) === null) return null;
      const q = bi().find((te) => te.id.startsWith(`engine-${o(g)}-`));
      if (!q) return null;
      const ae = Vo(q.packId, q.manifestId), ke = (ae == null ? void 0 : ae.frameWidth) ?? 0, Ee = (ae == null ? void 0 : ae.frameHeight) ?? 0;
      return [
        (q.worldX - (q.xHot ?? 0) + ke / 2) / n,
        (q.worldY - (q.yHot ?? 0) + Ee / 2) / n
      ];
    }
    function N() {
      var _a2;
      if (!x || !o(_)) return;
      const q = o(_).getBoundingClientRect();
      if (q.width <= 0 || q.height <= 0) return;
      const ae = window.devicePixelRatio || 1;
      if (o(E)) {
        const te = (_a2 = Q.simulator) == null ? void 0 : _a2.micropolisengine, Ie = (te == null ? void 0 : te.WORLD_W) ?? 120, ze = (te == null ? void 0 : te.WORLD_H) ?? 100;
        b = Math.min(q.width / Ie, q.height / ze);
      }
      const ke = Math.round(q.width * ae), Ee = Math.round(q.height * ae);
      (o(_).width !== ke || o(_).height !== Ee) && (o(_).width = ke, o(_).height = Ee), x.setScreenSize(q.width, q.height, ae, false), x.zoomTo(b * ae / (x.atlasTileWidth * 4)), Ir(x, false);
    }
    function z() {
      const q = Q.simulator;
      if (!x || !q || !o(h) || !o(c) || !q.syncMapViews()) return;
      x.mapData = q.mapData, x.mopData = q.mopData;
      const ae = I();
      C(S, ae !== null);
      const ke = q.micropolisengine;
      L = ae ? {
        x: ae[0],
        y: ae[1]
      } : o(E) && ke ? {
        x: ke.WORLD_W / 2,
        y: ke.WORLD_H / 2
      } : {
        x: o(c).x + 0.5,
        y: o(c).y + 0.5
      }, x.panTo(L.x, L.y), x.render();
      const Ee = o(_).getBoundingClientRect(), te = b / n, Ie = L.x * n, ze = L.y * n;
      C(F, {
        zoom: te,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([je, H]) => [
          (je - Ie) * te + Ee.width / 2,
          (H - ze) * te + Ee.height / 2
        ]
      }, true);
    }
    let $ = Xn.list.length;
    ht(() => {
      const q = Xn.list;
      q.length > $ && q.slice($).some(K1) ? Xn.newest() : q.length > $ && Xn.following && Xn.hold($ - 1), $ = q.length;
    }), ht(() => {
      const q = Q.quake;
      if (!(!q.strength || !o(m))) return dc(o(m), q.strength, q.at);
    }), zr(() => {
      let q = 0, ae = 0, ke = false;
      const Ee = new ResizeObserver(() => {
        N(), z();
      });
      o(m) && Ee.observe(o(m));
      let te = false;
      async function Ie() {
        const je = Q.simulator, H = je == null ? void 0 : je.micropolisengine;
        if (!o(_) || !je || !H || !je.syncMapViews()) return;
        te = true;
        const U = Cd(o(_), {
          prefer: [
            "canvas"
          ]
        });
        U && (await U.renderer.initialize(o(_), U.context, je.mapData, je.mopData, H.WORLD_W, H.WORLD_H, n, n, [
          {
            url: rf,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !ke && (x = U.renderer, N()));
      }
      const ze = (je) => {
        !x && !te && Ie(), x && je - ae > 50 && (ae = je, z()), q = requestAnimationFrame(ze);
      };
      return q = requestAnimationFrame(ze), () => {
        ke = true, cancelAnimationFrame(q), Ee.disconnect();
      };
    });
    function ue() {
      Q.panMapTo(L.x, L.y, true);
    }
    function me(q) {
      q.preventDefault(), C(E, false), b = Math.max(2, Math.min(64, b * (q.deltaY > 0 ? 0.9 : 1.1))), N(), z();
    }
    var Se = J_(), ee = P(Se);
    {
      var de = (q) => {
        var ae = j_(), ke = yt(ae), Ee = P(ke), te = A(Ee, 2), Ie = P(te);
        k(te);
        var ze = A(te, 2), je = A(ze, 2), H = P(je, true);
        k(je), k(ke);
        var U = A(ke, 2), le = P(U, true);
        k(U), ve((ce, Oe) => {
          Ee.disabled = o(f) <= 0, ie(Ie, `${o(f) + 1} of ${o(u) ?? ""}`), ze.disabled = o(f) >= o(u) - 1, ie(H, ce), ie(le, Oe);
        }, [
          () => gc(o(c).month, o(c).year),
          () => Fs(o(c).index)
        ]), re("click", Ee, () => Xn.previous()), re("click", ze, () => Xn.next()), V(q, ae);
      }, J = (q) => {
        var ae = G_();
        V(q, ae);
      };
      Le(ee, (q) => {
        o(c) ? q(de) : q(J, -1);
      });
    }
    var Y = A(ee, 2);
    let we;
    var Z = P(Y);
    dn(Z, (q) => C(_, q), () => o(_));
    var he = A(Z, 2);
    {
      var _e2 = (q) => {
        var ae = X_();
        ct(ae, 21, () => o(M), (ke) => ke.id, (ke, Ee) => {
          ph(ke, {
            get instance() {
              return o(Ee);
            },
            get viewport() {
              return o(F);
            }
          });
        }), k(ae), V(q, ae);
      };
      Le(he, (q) => {
        o(F) && q(_e2);
      });
    }
    var Pe = A(he, 2);
    {
      var be = (q) => {
        var ae = K_(), ke = P(ae, true);
        k(ae), ve((Ee) => ie(ke, Ee), [
          () => o(S) ? `Following ${o(v)}` : `${o(v)[0].toUpperCase()}${o(v).slice(1)} is gone`
        ]), V(q, ae);
      };
      Le(Pe, (q) => {
        o(v) && q(be);
      });
    }
    k(Y), dn(Y, (q) => C(m, q), () => o(m)), k(Se), ve(() => we = nt(Y, 1, "view svelte-1qhr7s7", null, we, {
      hidden: !o(h)
    })), re("pointerdown", Z, ue), Cn("wheel", Z, me), V(t, Se), xt();
  }
  sn([
    "click",
    "pointerdown"
  ]);
  var Z_ = oe("<option> </option>"), ek = oe('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function tk(t, e) {
    St(e, true);
    let n = Lt(e, "sample", 3, ""), r = Lt(e, "yours", 3, false);
    zr(Hr);
    function s(f) {
      r() ? Fg(f) : Lg(f), speechSynthesis.cancel();
      const h = n() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Dg(h) : wi(h));
    }
    var a = Wn(), c = yt(a);
    {
      var u = (f) => {
        var h = ek(), g = P(h), v = P(g);
        k(g), g.value = g.__value = "";
        var m = A(g);
        ct(m, 17, () => Mt.voices, (x) => x.voiceURI, (x, b) => {
          var E = Z_(), L = P(E);
          k(E);
          var S = {};
          ve(() => {
            ie(L, `${o(b).name ?? ""}${o(b).localService ? "" : " (online)"}`), S !== (S = o(b).name) && (E.value = (E.__value = o(b).name) ?? "");
          }), V(x, E);
        }), k(h);
        var _;
        Wo(h), ve((x) => {
          fe(h, "aria-label", r() ? "Your voice" : "Voice"), fe(h, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ie(v, `Default (${x ?? ""})`), _ !== (_ = r() ? Mt.you : Mt.name) && (h.value = (h.__value = r() ? Mt.you : Mt.name) ?? "", Ti(h, r() ? Mt.you : Mt.name));
        }, [
          () => r() ? Og() : Ig()
        ]), re("change", h, (x) => s(x.currentTarget.value)), V(f, h);
      };
      Le(c, (f) => {
        Mt.voices.length && f(u);
      });
    }
    V(t, a), xt();
  }
  sn([
    "change"
  ]);
  var nk = oe('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), rk = oe('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function sk(t, e) {
    St(e, false), zr(Hr);
    const n = Object.keys(ss);
    function r() {
      const a = speechSynthesis.speaking || speechSynthesis.pending;
      a && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(wi("This is how the Machine Room will sound."));
      a ? setTimeout(c, 30) : c();
    }
    Kl();
    var s = rk();
    ct(s, 5, () => n, (a) => a, (a, c) => {
      const u = im(() => ss[o(c)]);
      var f = nk(), h = P(f), g = A(h);
      Wt(g);
      var v = A(g, 2), m = P(v, true);
      k(v), k(f), ve((_) => {
        fe(f, "title", `${o(u).label ?? ""} of every voice, ${o(u).min ?? ""} to ${o(u).max ?? ""}; ${o(u).normal ?? ""} is normal. Double-click to set it back.`), ie(h, `${o(u).label ?? ""} `), fe(g, "min", o(u).min), fe(g, "max", o(u).max), fe(g, "step", o(u).step), qn(g, Mt[o(c)]), ie(m, _);
      }, [
        () => Mt[o(c)].toFixed(2)
      ]), re("input", g, (_) => vu(o(c), Number(_.currentTarget.value))), re("change", g, r), re("dblclick", g, () => {
        vu(o(c), o(u).normal), r();
      }), V(a, f);
    }), k(s), V(t, s), xt();
  }
  sn([
    "input",
    "change",
    "dblclick"
  ]);
  var ik = oe('<span class="status svelte-2nsgm5"> </span>'), ok = oe(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function ak(t, e) {
    St(e, false), Kl();
    var n = ok(), r = P(n), s = A(P(r), 2), a = P(s), c = P(a);
    Wt(c), rn(), k(a);
    var u = A(a, 2);
    let f;
    var h = P(u);
    Wt(h), rn(), k(u);
    var g = A(u, 2);
    let v;
    var m = A(P(g), 2);
    Wt(m), k(g), k(s), k(r);
    var _ = A(r, 2), x = A(P(_), 2), b = P(x), E = P(b);
    Wt(E), rn(), k(b);
    var L = A(b, 2);
    let S;
    var F = A(P(L), 2);
    Wt(F), k(L);
    var M = A(L, 2), I = A(P(M), 2), N = P(I);
    Wt(N), rn(), k(I);
    var z = A(I, 2), $ = P(z);
    Wt($), rn(), k(z), k(M);
    var ue = A(M, 2), me = P(ue), Se = A(me, 2);
    {
      var ee = (Z) => {
        var he = ik(), _e2 = P(he, true);
        k(he), ve(() => ie(_e2, mr.last)), V(Z, he);
      };
      Le(Se, (Z) => {
        mr.last && Z(ee);
      });
    }
    k(ue), k(x), k(_);
    var de = A(_, 2), J = A(P(de), 2), Y = P(J);
    tk(Y, {
      sample: "Residential"
    });
    var we = A(Y, 2);
    sk(we, {}), k(J), k(de), k(n), ve(() => {
      Bn(c, Bt.effects), f = nt(u, 1, "check svelte-2nsgm5", null, f, {
        off: !Bt.effects
      }), Bn(h, Bt.sorry), h.disabled = !Bt.effects, v = nt(g, 1, "slider svelte-2nsgm5", null, v, {
        off: !Bt.effects
      }), qn(m, Bt.volume), m.disabled = !Bt.effects, Bn(E, Bt.speech), S = nt(L, 1, "slider svelte-2nsgm5", null, S, {
        off: !Bt.speech
      }), qn(F, Bt.disabledVolume), F.disabled = !Bt.speech, M.disabled = !Bt.speech, Bn(N, Bt.speechSource === "custom"), Bn($, Bt.speechSource === "synth"), me.disabled = !Bt.speech;
    }), re("change", c, (Z) => Yr({
      effects: Z.currentTarget.checked
    })), re("change", h, (Z) => Yr({
      sorry: Z.currentTarget.checked
    })), re("input", m, (Z) => Yr({
      volume: Number(Z.currentTarget.value)
    })), re("change", E, (Z) => Yr({
      speech: Z.currentTarget.checked
    })), re("input", F, (Z) => Yr({
      disabledVolume: Number(Z.currentTarget.value)
    })), re("change", N, () => Yr({
      speechSource: "custom"
    })), re("change", $, () => Yr({
      speechSource: "synth"
    })), re("click", me, function(...Z) {
      Kg == null ? void 0 : Kg.apply(this, Z);
    }), V(t, n), xt();
  }
  sn([
    "change",
    "input",
    "click"
  ]);
  var lk = oe('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), ck = oe('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), uk = oe(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function dk(t, e) {
    St(e, false);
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
    Kl();
    var s = uk(), a = A(P(s), 2), c = A(P(a), 10);
    rn(), k(a);
    var u = A(a, 2);
    ct(u, 1, () => r, (f) => f.title, (f, h) => {
      var g = ck(), v = P(g), m = P(v, true);
      k(v);
      var _ = A(v, 2), x = P(_, true);
      k(_);
      var b = A(_, 2);
      ct(b, 5, () => o(h).links, (E) => E.href, (E, L) => {
        var S = lk(), F = P(S), M = P(F, true);
        k(F);
        var I = A(F, 2), N = P(I, true);
        k(I), k(S), ve((z) => {
          fe(F, "href", z), ie(M, o(L).label), ie(N, o(L).about);
        }, [
          () => o(L).href.startsWith("/") ? Hn(o(L).href) : o(L).href
        ]), V(E, S);
      }), k(b), k(g), ve(() => {
        ie(m, o(h).title), ie(x, o(h).for);
      }), V(f, g);
    }), rn(2), k(s), ve((f) => fe(c, "href", f), [
      () => Hn("/manual/credits.html")
    ]), V(t, s), xt();
  }
  var fk = oe('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), hk = oe('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), pk = oe('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), mk = oe('<button type="button" class="svelte-176qx86"> </button>'), gk = oe('<p class="said svelte-176qx86" role="status"> </p>'), vk = oe(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function yk(t, e) {
    St(e, true);
    const n = (Z) => {
      var he = hk(), _e2 = P(he), Pe = A(P(_e2), 2), be = P(Pe);
      k(Pe);
      var q = A(Pe, 2);
      Kn(q, (Ue, $e) => Jn == null ? void 0 : Jn(Ue, $e), () => "A random flow");
      var ae = A(q, 2);
      Wt(ae);
      var ke = A(ae, 2), Ee = P(ke), te = P(Ee);
      k(Ee);
      var Ie = A(Ee), ze = A(Ie), je = P(ze);
      k(ze), k(ke), k(_e2);
      var H = A(_e2, 2), U = A(P(H), 2), le = P(U, true);
      k(U);
      var ce = A(U, 2);
      Kn(ce, (Ue, $e) => Jn == null ? void 0 : Jn(Ue, $e), () => "A random offset");
      var Oe = A(ce, 2);
      Wt(Oe), k(H);
      var Re = A(H, 2), ut = A(P(Re), 2), K = P(ut, true);
      k(ut);
      var pe = A(ut, 4);
      Wt(pe), k(Re);
      var j = A(Re, 2), He = A(P(j), 2);
      ct(He, 17, () => Ai, (Ue) => Ue.id, (Ue, $e) => {
        var st = fk(), et = P(st);
        Wt(et);
        var G = A(et, 2), xe = P(G, true), Ve = A(xe), Ge = P(Ve, true);
        k(Ve), k(G), k(st), ve(() => {
          Bn(et, o(r).edges === o($e).id), ie(xe, o($e).label), ie(Ge, o($e).about);
        }), re("change", et, () => c("egg.edges", {
          edges: o($e).id
        })), V(Ue, st);
      }), k(j), k(he), ve(() => {
        ie(be, `${o(r).flow > 0 ? "+" : ""}${o(r).flow ?? ""}`), fe(ae, "min", -xs), fe(ae, "max", xs), qn(ae, o(r).flow), ie(te, `\u2212${xs}`), ie(je, `+${xs}`), ie(le, o(r).offset), fe(Oe, "max", di - 1), qn(Oe, o(r).offset), ie(K, o(r).steps), fe(pe, "max", ef), qn(pe, o(r).steps);
      }), re("click", q, f), re("input", ae, (Ue) => c("egg.flow", {
        flow: Number(Ue.currentTarget.value)
      })), re("click", Ie, () => c("egg.flow", {
        flow: 0
      })), re("click", ce, h), re("input", Oe, (Ue) => c("egg.offset", {
        offset: Number(Ue.currentTarget.value)
      })), re("input", pe, (Ue) => c("egg.steps", {
        steps: Number(Ue.currentTarget.value)
      })), V(Z, he);
    };
    let r = X(Ot({
      ...gt
    }));
    ht(() => ub((Z) => C(r, Z, true))), ht(() => db(Q.simulator));
    let s = X("");
    const a = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), c = async (Z, he = {}) => {
      const _e2 = await $t.dispatch(Z, {
        source: "panel",
        args: he
      });
      C(s, _e2.message ?? "", true);
    }, u = (Z) => c("egg.zap", {
      rule: Z
    }), f = () => c("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), h = () => c("egg.offset", {
      offset: Math.floor(Math.random() * di)
    });
    var g = vk(), v = A(P(g), 2), m = A(P(v), 2);
    ct(m, 17, () => Zd, (Z) => Z.id, (Z, he) => {
      const _e2 = ye(() => o(r).melting && o(r).rule === o(he).id);
      var Pe = pk(), be = P(Pe), q = P(be), ae = P(q, true);
      k(q);
      var ke = A(q, 2), Ee = P(ke, true);
      k(ke), k(be);
      var te = A(be, 2);
      {
        var Ie = (ze) => {
          n(ze);
        };
        Le(te, (ze) => {
          o(_e2) && ze(Ie);
        });
      }
      k(Pe), ve(() => {
        nt(Pe, 1, pr([
          "rule",
          {
            on: o(_e2)
          }
        ]), "svelte-176qx86"), nt(q, 1, pr([
          "go",
          {
            stop: o(_e2)
          }
        ]), "svelte-176qx86"), fe(q, "aria-label", o(_e2) ? "Stop the zap and go back to simulating the city" : o(he).label), ie(ae, o(_e2) ? "Stop" : o(he).label), ie(Ee, o(he).about);
      }), re("click", q, () => o(_e2) ? c("egg.stop") : u(o(he).id)), V(Z, Pe);
    }), k(v);
    var _ = A(v, 2), x = A(P(_), 2), b = P(x);
    rn(2), k(x);
    var E = A(x, 2);
    ct(E, 20, () => bb, (Z) => Z, (Z, he) => {
      var _e2 = mk(), Pe = P(_e2);
      k(_e2), Kn(_e2, (be, q) => Jn == null ? void 0 : Jn(be, q), () => "No strings attached"), ve((be) => ie(Pe, `+$${be ?? ""}`), [
        () => he.toLocaleString()
      ]), re("click", _e2, () => c("egg.money", {
        amount: he
      })), V(Z, _e2);
    }), k(E), k(_);
    var L = A(_, 2), S = A(P(L), 2), F = P(S);
    rn(2), k(S);
    var M = A(S, 2), I = P(M);
    rn(2), k(M);
    var N = A(M, 2), z = P(N), $ = A(P(z), 2), ue = P($, true);
    k($);
    var me = A($, 4);
    Wt(me), k(z);
    var Se = A(z, 2), ee = A(P(Se), 2), de = P(ee);
    k(ee);
    var J = A(ee, 4);
    Wt(J), k(Se), k(N), k(L);
    var Y = A(L, 2);
    {
      var we = (Z) => {
        var he = gk(), _e2 = P(he, true);
        k(he), ve(() => ie(_e2, o(s))), V(Z, he);
      };
      Le(Y, (Z) => {
        o(s) && Z(we);
      });
    }
    k(g), ve(() => {
      nt(I, 1, pr([
        "mega",
        {
          quaking: o(r).quaking
        }
      ]), "svelte-176qx86"), fe(I, "title", a), ie(ue, o(r).quakeEnergy), qn(me, o(r).quakeEnergy), ie(de, `${o(r).quakeSeconds ?? ""} s`), qn(J, o(r).quakeSeconds);
    }), re("click", b, () => c("egg.fund")), re("click", F, () => c("egg.all-disasters")), re("click", I, () => c(o(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), re("input", me, (Z) => c("egg.quake-energy", {
      energy: Number(Z.currentTarget.value)
    })), re("input", J, (Z) => c("egg.quake-duration", {
      seconds: Number(Z.currentTarget.value)
    })), V(t, g), xt();
  }
  sn([
    "click",
    "input",
    "change"
  ]);
  const jr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: q_
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: j1
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: d_
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: af
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: n0
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: w_
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: R_
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: Q_
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: U_
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: l_
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: Z1
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: ak
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: yk
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: dk
    }
  };
  var bk = oe('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), wk = oe('<button type="button" class="chip svelte-f6d2vr"> </button>'), _k = oe('<div role="status"> </div>'), kk = oe(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), Sk = oe('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), xk = oe('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function Tk(t, e) {
    St(e, true);
    let n = X(null);
    ht(() => {
      cw() && gr(() => Ds("budget"));
    });
    let r = X(null);
    ht(() => {
      const U = Oo.panel;
      Oo.at, U && yo().then(() => {
        var _a2;
        const le = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`);
        le == null ? void 0 : le.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), le == null ? void 0 : le.animate([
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
    let c = X(Ot(a())), u = X(null), f = X(false);
    function h(U) {
      C(c, U === null ? null : Math.max(0, Math.round(U)), true);
      try {
        o(c) === null ? localStorage.removeItem(s) : localStorage.setItem(s, String(o(c)));
      } catch {
      }
    }
    let g = X(null);
    function v(U) {
      if (U.button !== 0 || !o(u)) return;
      U.preventDefault();
      const le = U.currentTarget;
      le.setPointerCapture(U.pointerId), C(f, true);
      const ce = U.clientY, Oe = o(u).getBoundingClientRect().height, Re = o(u).scrollHeight;
      C(g, o(c) === 0 ? "open" : "close", true);
      let ut = false;
      const K = (j) => {
        if (!ut && Math.abs(j.clientY - ce) < 4) return;
        ut = true, C(g, null);
        const He = Oe + (j.clientY - ce);
        h(He >= Re ? null : He);
      }, pe = () => {
        o(g) === "close" ? h(0) : o(g) === "open" && h(null), C(g, null), C(f, false), le.removeEventListener("pointermove", K), le.removeEventListener("pointerup", pe), le.removeEventListener("pointercancel", pe);
      };
      le.addEventListener("pointermove", K), le.addEventListener("pointerup", pe), le.addEventListener("pointercancel", pe);
    }
    const m = ye(() => o(c) !== null && o(c) < 30);
    let _ = X(null);
    ht(() => (Du({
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
    }), () => Du(null)));
    let x = X(null);
    function b(U) {
      var _a2;
      const le = Il(U, -1) < 0, ce = Il(U, 1) < 0, Oe = ft.entries.findIndex(($e) => $e.panel === U), Re = ($e, st, et, G) => ({
        label: $e,
        action: st,
        about: et ? `${G}
${et}` : G,
        ...et ? {
          disabled: true
        } : {}
      }), ut = le && `Already at the top;
move a panel above it first`, K = ce && `Already at the bottom;
move a panel below it first`, pe = S(U), j = (_a2 = ft.entries[Oe]) == null ? void 0 : _a2.height, He = ($e) => j !== void 0 && Math.abs(j - $e) <= 2, Ue = os({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Re("Big", "big", He(pe.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Re("Own size", "fit", j === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Re("Small", "small", He(pe.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return os({
        count: 8,
        first: 0,
        clockwise: true,
        label: jr[U].title,
        note: `${jr[U].about}
Move it, size it, or close it`
      }, [
        Re("Up", "up", ut, "Up past the panel above"),
        Re("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: Ue
        },
        void 0,
        Re("Down", "down", K, "Down past the panel below"),
        Re("Bottom", "bottom", K, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: o(we)
        },
        Re("Top", "top", ut, "To the top of the stack")
      ]);
    }
    const E = {};
    function L(U) {
      var _a2;
      return ((_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"] .body`)) ?? null;
    }
    function S(U) {
      const le = L(U), ce = ft.entries.find((Re) => Re.panel === U);
      le && (ce == null ? void 0 : ce.height) === void 0 && (E[U] = le.getBoundingClientRect().height);
      const Oe = E[U] ?? (ce == null ? void 0 : ce.height) ?? 200;
      return {
        own: Oe,
        big: Math.round(Math.min(hf, Oe * 1.75)),
        small: Math.round(Math.max(ff + 20, Oe * 0.5))
      };
    }
    function F(U) {
      yo().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    ht(() => {
      if (o(x)) return No();
    });
    function M(U, le) {
      U.button !== 0 && U.button !== 2 || U.target.closest("button") || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), C(x, {
        id: le,
        pie: b(le),
        at: {
          x: U.clientX,
          y: U.clientY
        },
        pressed: true
      }, true));
    }
    function I(U, le) {
      if (U.key !== "Enter" && U.key !== " " || U.target !== U.currentTarget) return;
      U.preventDefault();
      const ce = U.currentTarget.getBoundingClientRect();
      C(x, {
        id: le,
        pie: b(le),
        at: {
          x: ce.left + ce.width / 2,
          y: ce.top + ce.height / 2
        },
        pressed: false
      }, true);
    }
    function N(U, le) {
      var _a2;
      const ce = (_a2 = o(x)) == null ? void 0 : _a2.id;
      if (C(x, null), !(!ce || typeof (le == null ? void 0 : le.action) != "string")) switch (Mo(), le.action) {
        case "up":
          Fu(ce, -1);
          break;
        case "down":
          Fu(ce, 1);
          break;
        case "top":
          Nu(ce, "top");
          break;
        case "bottom":
          Nu(ce, "bottom");
          break;
        case "fit":
          Qr(ce, null), F(ce);
          break;
        case "big":
          Qr(ce, S(ce).big), F(ce);
          break;
        case "small":
          Qr(ce, S(ce).small), F(ce);
          break;
        default:
          le.action.startsWith("toggle:") && $a(le.action.slice(7));
        case "close":
          ki(ce, false);
          break;
      }
    }
    function z() {
      C(x, null), Co();
    }
    function $(U, le) {
      var _a2;
      const ce = U.currentTarget, Oe = (_a2 = ce.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!Oe) return;
      U.preventDefault(), ce.setPointerCapture(U.pointerId);
      const Re = U.clientY, ut = Oe.getBoundingClientRect().height, K = (j) => Qr(le, ut + (j.clientY - Re)), pe = () => {
        ce.removeEventListener("pointermove", K), ce.removeEventListener("pointerup", pe);
      };
      ce.addEventListener("pointermove", K), ce.addEventListener("pointerup", pe);
    }
    const ue = 60, me = 6;
    let Se = X(null), ee = X(false);
    function de(U, le = false) {
      C(ee, true);
      const ce = U.currentTarget;
      ce.setPointerCapture(U.pointerId);
      const Oe = U.clientX, Re = U.clientY, ut = ft.width, K = ut <= Ss && !le;
      C(Se, K ? "close" : null, true);
      let pe = false;
      const j = (Ue) => {
        if (!pe && Math.abs(Ue.clientX - Oe) < 4) return;
        pe = true;
        const $e = ut + (Oe - Ue.clientX);
        C(Se, K ? $e > Ss + me ? null : "close" : $e < Ss - ue ? "close" : null, true), Qi($e);
      }, He = () => {
        ce.removeEventListener("pointermove", j), ce.removeEventListener("pointerup", He), ce.removeEventListener("pointercancel", He), o(Se) === "close" && (Qi(ut), fo(false)), C(Se, null), C(ee, false), le && !pe && C(Y, {
          at: {
            x: Oe,
            y: Re
          },
          pressed: false
        }, true);
      };
      ce.addEventListener("pointermove", j), ce.addEventListener("pointerup", He), ce.addEventListener("pointercancel", He);
    }
    function J(U) {
      const le = U.target;
      if (!(le !== U.currentTarget && !le.classList.contains("panels") && !le.closest(".panels-space"))) {
        if (U.preventDefault(), U.button === 2) {
          U.currentTarget.setPointerCapture(U.pointerId), C(Y, {
            at: {
              x: U.clientX,
              y: U.clientY
            },
            pressed: true
          }, true);
          return;
        }
        U.button === 0 && de(U, true);
      }
    }
    let Y = X(null);
    const we = ye(() => os({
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
      label: jr[U.panel].title,
      action: `toggle:${U.panel}`,
      checked: U.open,
      about: `${U.open ? "Close" : "Open"} ${jr[U.panel].title}
${jr[U.panel].about}`
    }))));
    function Z(U, le) {
      C(Y, null), Mo();
      const ce = typeof (le == null ? void 0 : le.action) == "string" ? le.action.replace(/^toggle:/, "") : "";
      ce && $a(ce);
    }
    function he() {
      C(Y, null), Co();
    }
    ht(() => {
      if (o(Y)) return No();
    });
    function _e2(U) {
      if (ft.shown) return;
      C(ee, true);
      const le = U.currentTarget;
      le.setPointerCapture(U.pointerId);
      const ce = U.clientX;
      Qi(Ss), fo(true), C(Se, "open");
      const Oe = (ut) => {
        Qi(Math.max(Ss, ce - ut.clientX));
      }, Re = () => {
        le.removeEventListener("pointermove", Oe), le.removeEventListener("pointerup", Re), le.removeEventListener("pointercancel", Re), C(Se, null), C(ee, false);
      };
      le.addEventListener("pointermove", Oe), le.addEventListener("pointerup", Re), le.addEventListener("pointercancel", Re);
    }
    var Pe = xk(), be = yt(Pe);
    let q;
    var ae = A(be, 2);
    {
      var ke = (U) => {
        var le = Sk();
        let ce, Oe;
        var Re = P(le);
        {
          var ut = (Me) => {
            var Be = bk(), mt = A(P(Be), 4, true);
            k(Be), ve(() => ie(mt, o(Se) === "open" ? "Open" : "Close")), V(Me, Be);
          };
          Le(Re, (Me) => {
            o(Se) && Me(ut);
          });
        }
        var K = A(Re, 2);
        let pe;
        var j = A(K, 2);
        let He, Ue;
        var $e = A(P(j), 2);
        Kn($e, (Me, Be) => Jn == null ? void 0 : Jn(Me, Be), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var st = A($e, 2);
        ct(st, 17, () => ft.entries, (Me) => Me.panel, (Me, Be) => {
          var mt = wk(), zt = P(mt, true);
          k(mt), ve(() => {
            fe(mt, "aria-pressed", o(Be).open), ie(zt, jr[o(Be).panel].title);
          }), re("click", mt, () => $a(o(Be).panel)), V(Me, mt);
        }), k(j), dn(j, (Me) => C(u, Me), () => o(u));
        var et = A(j, 2);
        {
          var G = (Me) => {
            var Be = _k();
            let mt;
            var zt = P(Be);
            k(Be), ve(() => {
              mt = nt(Be, 1, "strip-release svelte-f6d2vr", null, mt, {
                opening: o(g) === "open"
              }), ie(zt, `Release to ${o(g) === "open" ? "Open" : "Close"}`);
            }), V(Me, Be);
          };
          Le(et, (Me) => {
            o(g) && Me(G);
          });
        }
        var xe = A(et, 2);
        let Ve;
        var Ge = A(xe, 2);
        let it;
        var vt = P(Ge);
        ct(vt, 19, () => ft.entries, (Me) => Me.panel, (Me, Be) => {
          var mt = Wn(), zt = yt(mt);
          {
            var Tt = (Qe) => {
              const Ct = ye(() => jr[o(Be).panel]);
              var jt = kk();
              let tt;
              var on = P(jt), bn = P(on), an = P(bn, true);
              k(bn);
              var ln = A(bn, 2);
              k(on);
              var Gt = A(on, 2);
              let En, pn;
              var tr = P(Gt);
              lm(tr, () => o(Ct).body, (ot, Ne) => {
                Ne(ot, {});
              }), k(Gt);
              var mn = A(Gt, 2);
              k(jt), ve(() => {
                tt = nt(jt, 1, "panel svelte-f6d2vr", null, tt, {
                  flash: o(r) === o(Be).panel
                }), fe(jt, "data-shake", o(Be).panel !== "egg" || void 0), fe(jt, "data-stack-panel", o(Be).panel), fe(jt, "aria-label", o(Ct).title), fe(on, "aria-label", `${o(Ct).title ?? ""}: panel menu`), ie(an, o(Ct).title), fe(ln, "aria-label", `Close ${o(Ct).title ?? ""}`), En = nt(Gt, 1, "body svelte-f6d2vr", null, En, {
                  sized: o(Be).height !== void 0
                }), pn = Pt(Gt, "", pn, {
                  height: o(Be).height !== void 0 ? `${o(Be).height}px` : null
                }), fe(mn, "aria-label", `Resize ${o(Ct).title ?? ""}`);
              }), re("pointerdown", on, (ot) => M(ot, o(Be).panel)), re("keydown", on, (ot) => I(ot, o(Be).panel)), re("contextmenu", on, (ot) => ot.preventDefault()), re("click", ln, () => ki(o(Be).panel, false)), re("pointerdown", mn, (ot) => $(ot, o(Be).panel)), re("dblclick", mn, () => Qr(o(Be).panel, null)), V(Qe, jt);
            };
            Le(zt, (Qe) => {
              o(Be).open && Qe(Tt);
            });
          }
          V(Me, mt);
        }), rn(2), k(Ge), dn(Ge, (Me) => C(_, Me), () => o(_)), k(le), dn(le, (Me) => C(n, Me), () => o(n)), ve(() => {
          ce = nt(le, 1, "stack svelte-f6d2vr", null, ce, {
            closing: o(Se) === "close",
            opening: o(Se) === "open"
          }), fe(le, "aria-label", `${ft.name ?? ""} panels`), Oe = Pt(le, "", Oe, {
            width: `${ft.width ?? ""}px`
          }), pe = nt(K, 1, "resize svelte-f6d2vr", null, pe, {
            active: o(ee)
          }), He = nt(j, 1, "strip svelte-f6d2vr", null, He, {
            hidden: o(c) === 0,
            releasing: o(g) === "close"
          }), Ue = Pt(j, "", Ue, {
            height: o(c) !== null ? `${o(c)}px` : null
          }), Ve = nt(xe, 1, "strip-edge svelte-f6d2vr", null, Ve, {
            active: o(f)
          }), it = nt(Ge, 1, "panels svelte-f6d2vr", null, it, {
            "strip-low": o(m)
          });
        }), re("pointerdown", le, J), re("pointerdown", K, de), re("pointerdown", $e, (Me) => {
          Me.preventDefault(), Me.currentTarget.setPointerCapture(Me.pointerId), C(Y, {
            at: {
              x: Me.clientX,
              y: Me.clientY
            },
            pressed: true
          }, true);
        }), re("contextmenu", $e, (Me) => Me.preventDefault()), re("keydown", $e, (Me) => {
          if (Me.key !== "Enter" && Me.key !== " ") return;
          Me.preventDefault();
          const Be = Me.currentTarget.getBoundingClientRect();
          C(Y, {
            at: {
              x: Be.left + Be.width / 2,
              y: Be.top + Be.height / 2
            },
            pressed: false
          }, true);
        }), re("pointerdown", xe, v), Cn("wheel", Ge, function(...Me) {
          Qb == null ? void 0 : Qb.apply(this, Me);
        }), V(U, le);
      };
      Le(ae, (U) => {
        ft.shown && U(ke);
      });
    }
    var Ee = A(ae, 2), te = P(Ee, true);
    k(Ee);
    var Ie = A(Ee, 2);
    {
      var ze = (U) => {
        {
          let le = ye(() => Do && o(Y).pressed);
          Fo(U, {
            get pie() {
              return o(we);
            },
            get at() {
              return o(Y).at;
            },
            get pressed() {
              return o(Y).pressed;
            },
            get lock() {
              return o(le);
            },
            onchoose: Z,
            oncancel: he,
            onhighlight: (ce, Oe) => Po(Oe)
          });
        }
      };
      Le(Ie, (U) => {
        o(Y) && U(ze);
      });
    }
    var je = A(Ie, 2);
    {
      var H = (U) => {
        {
          let le = ye(() => Do && o(x).pressed);
          Fo(U, {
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
              return o(le);
            },
            onchoose: N,
            oncancel: z,
            onhighlight: (ce, Oe) => Po(Oe)
          });
        }
      };
      Le(je, (U) => {
        o(x) && U(H);
      });
    }
    ve(() => {
      q = nt(be, 1, "grip svelte-f6d2vr", null, q, {
        active: o(ee),
        open: ft.shown
      }), fe(Ee, "aria-expanded", ft.shown), fe(Ee, "title", ft.shown ? "Hide the panels" : "Show the panels"), fe(Ee, "aria-label", ft.shown ? "Hide the panels" : "Show the panels"), ie(te, ft.shown ? "\xBB" : "\xAB");
    }), re("pointerdown", be, _e2), re("click", Ee, () => fo(!ft.shown)), V(t, Pe), xt();
  }
  sn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var Ek = oe('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), Ak = oe('<div class="tool-group-label svelte-1dqac8y"> </div>'), Pk = oe('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), Mk = oe("<!> <!>", 1), Ck = oe('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), Rk = oe('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function Lk(t, e) {
    St(e, true);
    function n(N) {
      It.setActiveTool(N);
    }
    const r = 4, s = 6;
    let a = X(null), c = X(false), u = X(null), f = X(null), h = X(null), g = X(false), v = X(false);
    ht(() => {
      const N = o(f);
      if (!N) return;
      const z = () => {
        const ue = N.offsetWidth - N.clientWidth;
        if (C(g, ue <= 0 && N.scrollHeight > N.clientHeight, true), ue <= 0) {
          C(h, null);
          return;
        }
        const me = N.style.width;
        N.style.width = "max-content";
        const Se = N.getBoundingClientRect().width;
        N.style.width = me, C(h, Math.ceil(Se + ue), true);
      }, $ = new ResizeObserver(z);
      return $.observe(N), z(), () => $.disconnect();
    });
    function m(N) {
      var _a2;
      C(c, true);
      const z = N.currentTarget;
      z.setPointerCapture(N.pointerId);
      const $ = N.clientX, ue = nn.width, me = ((_a2 = o(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Or, Se = me <= Or + 1;
      C(a, Se ? "close" : null, true);
      const ee = (J) => {
        const Y = me + (J.clientX - $);
        C(a, Se ? Y > Or + s ? null : "close" : Y < Or - r ? "close" : null, true), ks(Y);
      }, de = () => {
        z.removeEventListener("pointermove", ee), z.removeEventListener("pointerup", de), z.removeEventListener("pointercancel", de), o(a) === "close" && (ks(ue), uo()), C(a, null), C(c, false);
      };
      z.addEventListener("pointermove", ee), z.addEventListener("pointerup", de), z.addEventListener("pointercancel", de);
    }
    function _(N) {
      const z = N.target;
      N.button !== 0 || z !== N.currentTarget && !z.classList.contains("tools") || (N.preventDefault(), m(N));
    }
    function x(N) {
      if (nn.shown) return;
      C(c, true);
      const z = N.currentTarget;
      z.setPointerCapture(N.pointerId);
      const $ = N.clientX;
      ks(Or), uo(), C(a, "open");
      const ue = (Se) => {
        ks(Math.max(Or, Se.clientX - $));
      }, me = () => {
        z.removeEventListener("pointermove", ue), z.removeEventListener("pointerup", me), z.removeEventListener("pointercancel", me), C(a, null), C(c, false);
      };
      z.addEventListener("pointermove", ue), z.addEventListener("pointerup", me), z.addEventListener("pointercancel", me);
    }
    var b = Rk(), E = yt(b);
    let L;
    var S = A(E, 2), F = P(S, true);
    k(S);
    var M = A(S, 2);
    {
      var I = (N) => {
        var z = Ck();
        let $, ue;
        var me = P(z);
        {
          var Se = (ae) => {
            var ke = Ek(), Ee = A(P(ke), 4, true);
            k(ke), ve(() => ie(Ee, o(a) === "open" ? "Open" : "Close")), V(ae, ke);
          };
          Le(me, (ae) => {
            o(a) && ae(Se);
          });
        }
        var ee = A(me, 2);
        let de;
        var J = A(ee, 2);
        let Y;
        var we = P(J);
        Kn(we, (ae, ke) => Jn == null ? void 0 : Jn(ae, ke), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), rn(), k(J);
        var Z = A(J, 2);
        let he;
        ct(Z, 21, () => ic, (ae) => ae.id, (ae, ke) => {
          var Ee = Mk(), te = yt(Ee);
          {
            var Ie = (je) => {
              var H = Ak(), U = P(H, true);
              k(H), ve(() => ie(U, o(ke).label)), V(je, H);
            };
            Le(te, (je) => {
              o(ke).label && je(Ie);
            });
          }
          var ze = A(te, 2);
          ct(ze, 17, () => o(ke).tools, (je) => je.id, (je, H) => {
            var U = Pk();
            let le;
            var ce = P(U), Oe = P(ce, true);
            k(ce);
            var Re = A(ce, 2), ut = P(Re, true);
            k(Re);
            var K = A(Re, 2), pe = P(K, true);
            k(K), k(U), ve((j, He) => {
              le = nt(U, 1, "tool-item svelte-1dqac8y", null, le, {
                active: It.activeToolId === o(H).id
              }), U.disabled = o(H).disabled, fe(U, "title", j), ie(Oe, o(H).shortcut ? `${o(H).shortcut}:` : ""), ie(ut, o(H).label), ie(pe, He);
            }, [
              () => o(H).disabled ? `${o(H).label}: not yet` : `${o(H).shortcut}: ${Fd(o(H))}`,
              () => ac(o(H))
            ]), re("click", U, () => n(o(H).id)), V(je, U);
          }), V(ae, Ee);
        }), k(Z), dn(Z, (ae) => C(f, ae), () => o(f));
        var _e2 = A(Z, 2), Pe = A(_e2, 2), be = P(Pe), q = A(be, 2);
        k(Pe), k(z), dn(z, (ae) => C(u, ae), () => o(u)), ve((ae, ke) => {
          $ = nt(z, 1, "toolbar svelte-1dqac8y", null, $, {
            closing: o(a) === "close",
            opening: o(a) === "open",
            sized: nn.width !== null
          }), ue = Pt(z, "", ue, {
            width: nn.width !== null ? `${nn.width}px` : null,
            "min-width": nn.width === null && o(h) ? `${o(h)}px` : null
          }), de = nt(ee, 1, "resize svelte-1dqac8y", null, de, {
            active: o(c)
          }), Y = nt(J, 1, "title svelte-1dqac8y", null, Y, {
            under: o(v)
          }), he = nt(Z, 1, "tools svelte-1dqac8y", null, he, {
            "overlay-bar": o(g)
          }), fe(be, "href", ae), fe(q, "href", ke);
        }, [
          () => Hn("/about.html"),
          () => Hn("/license.html")
        ]), re("pointerdown", z, _), re("pointerdown", ee, m), re("dblclick", ee, () => ks(null)), re("pointerdown", we, (ae) => {
          ae.preventDefault(), ae.currentTarget.setPointerCapture(ae.pointerId), Ou(ae.clientX, ae.clientY);
        }), re("contextmenu", we, (ae) => ae.preventDefault()), re("keydown", we, (ae) => {
          if (ae.key !== "Enter" && ae.key !== " ") return;
          ae.preventDefault();
          const ke = ae.currentTarget.getBoundingClientRect();
          Ou(ke.left + ke.width / 2, ke.top + ke.height / 2);
        }), Cn("scroll", Z, (ae) => C(v, ae.currentTarget.scrollTop > 0)), re("click", _e2, function(...ae) {
          nv == null ? void 0 : nv.apply(this, ae);
        }), V(N, z);
      };
      Le(M, (N) => {
        nn.shown && N(I);
      });
    }
    ve(() => {
      L = nt(E, 1, "grip svelte-1dqac8y", null, L, {
        active: o(c),
        open: nn.shown
      }), fe(S, "aria-expanded", nn.shown), fe(S, "title", nn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), fe(S, "aria-label", nn.shown ? "Hide the tools" : "Show the tools"), ie(F, nn.shown ? "\xAB" : "\xBB");
    }), re("pointerdown", E, x), re("click", S, function(...N) {
      uo == null ? void 0 : uo.apply(this, N);
    }), V(t, b), xt();
  }
  sn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var Ik = oe('<span class="coords svelte-zc36ri"> </span>'), Ok = oe('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function Fk(t, e) {
    St(e, true);
    function n() {
      const _ = Q.messageIndex;
      _ < 0 || (hh({
        index: _,
        important: Q.messageImportant
      }) && Xn.show(_) ? Ds("notice") : Ds("messages"));
    }
    const r = "Welcome to Micropolis.", s = ye(() => Q.messageIndex >= 0 ? Fs(Q.messageIndex) : r), a = ye(() => Q.messageIndex >= 0 && Q.messageX >= 0);
    var c = Ok();
    let u;
    var f = P(c), h = P(f), g = P(h, true);
    k(h);
    var v = A(h, 2);
    {
      var m = (_) => {
        var x = Ik(), b = P(x);
        k(x), ve(() => ie(b, `(${Q.messageX ?? ""}, ${Q.messageY ?? ""})`)), V(_, x);
      };
      Le(v, (_) => {
        o(a) && _(m);
      });
    }
    k(f), k(c), ve(() => {
      u = nt(c, 1, "message-bar svelte-zc36ri", null, u, {
        important: Q.messageImportant
      }), f.disabled = Q.messageIndex < 0, ie(g, o(s));
    }), re("click", f, n), V(t, c), xt();
  }
  sn([
    "click"
  ]);
  const od = [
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
  ], Nk = [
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
  ], ad = (t) => od[t - 1] ?? od[0], ni = (t) => Nk[t - 1] ?? String(t);
  var Dk = oe('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function Uk(t, e) {
    St(e, true);
    const n = ye(() => Q.zoneStatus);
    function r() {
      Q.clearZoneStatus();
    }
    var s = Wn(), a = yt(s);
    {
      var c = (u) => {
        var f = Dk(), h = P(f), g = P(h), v = P(g, true);
        k(g);
        var m = A(g, 2), _ = P(m);
        k(m);
        var x = A(m, 2);
        k(h);
        var b = A(h, 2), E = P(b), L = A(P(E), 2), S = P(L, true);
        k(L), k(E);
        var F = A(E, 2), M = A(P(F), 2), I = P(M, true);
        k(M), k(F);
        var N = A(F, 2), z = A(P(N), 2), $ = P(z, true);
        k(z), k(N);
        var ue = A(N, 2), me = A(P(ue), 2), Se = P(me, true);
        k(me), k(ue);
        var ee = A(ue, 2), de = A(P(ee), 2), J = P(de, true);
        k(de), k(ee), k(b), k(f), ve((Y, we, Z, he, _e2, Pe, be) => {
          fe(f, "aria-label", `Zone query: ${Y ?? ""}`), ie(v, we), ie(_, `Tile ${o(n).x ?? ""}, ${o(n).y ?? ""}`), ie(S, Z), ie(I, he), ie($, _e2), ie(Se, Pe), ie(J, be);
        }, [
          () => ad(o(n).tileCategory),
          () => ad(o(n).tileCategory),
          () => ni(o(n).populationDensity),
          () => ni(o(n).landValue),
          () => ni(o(n).crimeRate),
          () => ni(o(n).pollution),
          () => ni(o(n).growthRate)
        ]), re("click", x, r), V(u, f);
      };
      Le(a, (u) => {
        o(n).visible && It.activeToolId === "query" && u(c);
      });
    }
    V(t, s), xt();
  }
  sn([
    "click"
  ]);
  class Bk {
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
      const [f, h] = this.worldToLayer(e, n), g = Math.max(1, u / this.scale), v = g * g, m = Math.max(0, Math.floor(f - g)), _ = Math.min(this.width - 1, Math.ceil(f + g)), x = Math.max(0, Math.floor(h - g)), b = Math.min(this.height - 1, Math.ceil(h + g));
      for (let E = x; E <= b; E++) for (let L = m; L <= _; L++) {
        const S = L - f, F = E - h;
        if (S * S + F * F > v) continue;
        const M = 1 - Math.sqrt(S * S + F * F) / g, I = (E * this.width + L) * 4, N = c * M;
        this.data[I] = Math.min(255, this.data[I] + r * N), this.data[I + 1] = Math.min(255, this.data[I + 1] + s * N), this.data[I + 2] = Math.min(255, this.data[I + 2] + a * N), this.data[I + 3] = Math.min(255, this.data[I + 3] + N * 255);
      }
    }
    depositHex(e, n, r, s, a) {
      const c = $k(r);
      this.deposit(e, n, c[0], c[1], c[2], s, a);
    }
    fillFromTileGrid(e, n, r, s, a = 16, c = 16) {
      const u = Wk(e, n * r);
      for (let f = 0; f < this.height; f++) for (let h = 0; h < this.width; h++) {
        const g = (h + 0.5) * this.scale / a, v = (f + 0.5) * this.scale / c, m = Math.min(n - 1, Math.max(0, Math.floor(g))), _ = Math.min(r - 1, Math.max(0, Math.floor(v))), x = e[_ * n + m] ?? 0, b = u > 0 ? x / u : 0, [E, L, S, F] = s(b), M = (f * this.width + h) * 4;
        this.data[M] = E, this.data[M + 1] = L, this.data[M + 2] = S, this.data[M + 3] = F;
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
          const v = h + g, m = (n[v - 4] + n[v + 4] + n[v - s * 4] + n[v + s * 4] + n[v]) / 5;
          r[v] = Math.min(255, m * c + n[v] * (1 - c) * e);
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
  function $k(t) {
    const e = t.replace("#", ""), n = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      n >> 16 & 255,
      n >> 8 & 255,
      n & 255
    ];
  }
  function Wk(t, e) {
    let n = 0;
    for (let r = 0; r < e; r++) {
      const s = t[r] ?? 0;
      s > n && (n = s);
    }
    return n;
  }
  const $s = /* @__PURE__ */ new Map();
  function zk(t, e, n, r) {
    let s = $s.get(t);
    return s || (s = {
      layer: new Bk(t, {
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
  function Hk(t) {
    var _a2;
    return (_a2 = $s.get(t)) == null ? void 0 : _a2.layer;
  }
  function qk(t, e, n, r = "source-over") {
    const s = e.getCanvas(), a = n.screenToWorldPixel([
      0,
      0
    ]), c = n.screenToWorldPixel([
      n.screenWidth,
      n.screenHeight
    ]), u = Math.max(0, Math.min(a[0], c[0])), f = Math.max(0, Math.min(a[1], c[1])), h = Math.min(e.worldWidth, Math.max(a[0], c[0])), g = Math.min(e.worldHeight, Math.max(a[1], c[1])), v = Math.floor(u / e.scale), m = Math.floor(f / e.scale), _ = Math.max(1, Math.ceil((h - u) / e.scale)), x = Math.max(1, Math.ceil((g - f) / e.scale)), [b, E] = n.worldPixelToScreen([
      u,
      f
    ]), [L, S] = n.worldPixelToScreen([
      h,
      g
    ]), F = L - b, M = S - E;
    t.save(), t.globalCompositeOperation = r, t.drawImage(s, v, m, _, x, b, E, F, M), t.restore();
  }
  function Vk() {
    for (const t of $s.values()) t.animate && t.layer.step();
  }
  function Yk() {
    return [
      ...$s.keys()
    ];
  }
  function jk(t) {
    var _a2;
    return ((_a2 = $s.get(t)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var Gk = oe('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function Xk(t, e) {
    St(e, true);
    let n = X(null);
    function r() {
      if (!o(n)) return;
      const c = o(n).getContext("2d");
      if (c) {
        c.clearRect(0, 0, o(n).width, o(n).height);
        for (const u of Yk()) {
          const f = Hk(u);
          f && qk(c, f, e.viewport, jk(u));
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
    }, a = Gk();
    return dn(a, (c) => C(n, c), () => o(n)), V(t, a), xt(s);
  }
  function Kk(t, e) {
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
      const u = Py(e, c.type);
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
  const ld = {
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
  }, Jk = 6, Qk = 2;
  function mh(t, e, n, r) {
    const s = [];
    let a = e;
    const c = t.toUpperCase();
    for (const u of c) {
      const f = ld[u] ?? ld[" "];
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
      a += (Jk + Qk) * r;
    }
    return s;
  }
  function gh(t, e) {
    const n = [];
    for (let r = 0; r < t.length - 1; r++) {
      const s = t[r], a = t[r + 1], c = a.x - s.x, u = a.y - s.y, f = Math.hypot(c, u);
      if (f < 0.5) continue;
      const h = Math.atan2(u, c), g = Math.max(1, Math.ceil(f / e));
      for (let v = 0; v < g; v++) {
        const m = v / g;
        n.push({
          x: s.x + c * m,
          y: s.y + u * m,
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
  const Zk = [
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
  ], eS = "skywriting-smoke", io = 14, tS = 0.55, nS = 8, rS = 2;
  let Sr = X(false), xr = X(960), Tr = X(320), Ps = X(0), Lc = X("#ff6688"), Ur = X(false), Un = X(null);
  const cd = /* @__PURE__ */ new Set();
  function vh() {
    const t = Q.wasmModule, e = 16;
    return {
      w: ((t == null ? void 0 : t.WORLD_W) ?? 120) * e,
      h: ((t == null ? void 0 : t.WORLD_H) ?? 100) * e
    };
  }
  function sS() {
    const { w: t, h: e } = vh();
    return zk(eS, t, e, {
      animate: true
    });
  }
  function ud(t, e, n) {
    sS().depositHex(t, e, n, tS, nS);
  }
  function yh() {
    return C(Sr, !o(Sr)), o(Sr) && C(Un, null), o(Sr);
  }
  function dd() {
    return o(Sr);
  }
  function iS(t) {
    if (!o(Sr) || t.target instanceof HTMLInputElement || t.target instanceof HTMLTextAreaElement) return false;
    const e = t.key;
    return e === "ArrowLeft" ? (C(xr, o(xr) - io), C(Ps, Math.PI, true), C(Ur, true), t.preventDefault(), true) : e === "ArrowRight" ? (C(xr, o(xr) + io), C(Ps, 0), C(Ur, true), t.preventDefault(), true) : e === "ArrowUp" ? (C(Tr, o(Tr) - io), C(Ps, -Math.PI / 2), C(Ur, true), t.preventDefault(), true) : e === "ArrowDown" ? (C(Tr, o(Tr) + io), C(Ps, Math.PI / 2), C(Ur, true), t.preventDefault(), true) : e === " " ? (C(Ur, true), t.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (aS(e), t.preventDefault(), true) : false;
  }
  function oS(t) {
    return o(Sr) ? t.key === " " ? (C(Ur, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(t.key) ? (C(Ur, false), true) : false : false;
  }
  function aS(t) {
    const n = mh(t, o(xr), o(Tr), 12), r = gh(n, 4);
    r.length !== 0 && C(Un, {
      text: t,
      color: o(Lc),
      path: r,
      index: 0
    }, true);
  }
  function bh(t, e = {}) {
    const { w: n, h: r } = vh(), s = e.pixelScale ?? 12, a = mh(t, e.centerWorldX ?? n * 0.15, e.centerWorldY ?? r * 0.2, s), c = gh(a, 4);
    c.length !== 0 && (C(xr, c[0].x, true), C(Tr, c[0].y, true), C(Un, {
      text: t,
      color: e.color ?? o(Lc),
      path: c,
      index: 0
    }, true), wh());
  }
  function lS() {
    if (Vk(), o(Sr) && o(Ur) && ud(o(xr), o(Tr), o(Lc)), o(Un)) {
      for (let t = 0; t < rS && o(Un).index < o(Un).path.length; t++) {
        const e = o(Un).path[o(Un).index];
        o(Un).index += 1, C(xr, e.x, true), C(Tr, e.y, true), C(Ps, e.heading, true), ud(e.x, e.y, o(Un).color);
      }
      o(Un).index >= o(Un).path.length && C(Un, null);
    }
    wh();
  }
  function wh() {
    const t = [];
    (o(Sr) || o(Un)) && t.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: o(xr),
      worldY: o(Tr),
      heading: o(Ps),
      zIndex: 100
    }), bg(t);
  }
  function cS() {
    const t = Q.cityPop;
    for (const e of Zk) t >= e.pop && !cd.has(e.pop) && (cd.add(e.pop), bh(e.message, {
      color: e.color
    }));
  }
  var uS = oe("<!> <!>", 1), dS = oe('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function fS(t, e) {
    St(e, true);
    let n = Lt(e, "simulator", 3, null), r = Lt(e, "draw", 3, true), s = X(null);
    const a = ye(bi), c = ye(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const _ = ((_a2 = n()) == null ? void 0 : _a2.micropolis) ?? null;
      _ && yg(Kk(_, "classic")), cS(), lS(), (_b2 = o(s)) == null ? void 0 : _b2.refresh();
    }
    function f(_) {
      if (_.key === "`" || _.key === "F9") {
        const x = yh();
        console.info(`Skywriting pilot: ${x ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), _.preventDefault();
        return;
      }
      dd() && iS(_);
    }
    function h(_) {
      dd() && oS(_);
    }
    ht(() => {
      Q.cityPop, Q.mapRevision, u();
    }), ht(() => {
      if (typeof requestAnimationFrame > "u") return;
      let _ = 0;
      const x = () => {
        u(), _ = requestAnimationFrame(x);
      };
      return _ = requestAnimationFrame(x), () => cancelAnimationFrame(_);
    });
    var g = dS();
    Cn("keydown", Wr, f), Cn("keyup", Wr, h);
    var v = P(g);
    {
      var m = (_) => {
        var x = uS(), b = yt(x);
        dn(Xk(b, {
          get viewport() {
            return o(c);
          }
        }), (S) => C(s, S, true), () => o(s));
        var E = A(b, 2);
        {
          var L = (S) => {
            var F = Wn(), M = yt(F);
            ct(M, 17, () => o(a), (I) => I.id, (I, N) => {
              ph(I, {
                get instance() {
                  return o(N);
                },
                get viewport() {
                  return o(c);
                }
              });
            }), V(S, F);
          };
          Le(E, (S) => {
            r() && S(L);
          });
        }
        V(_, x);
      };
      Le(v, (_) => {
        o(c) && _(m);
      });
    }
    k(g), V(t, g), xt();
  }
  var hS = oe("<div></div>"), pS = oe('<div class="cursor-label svelte-fhhs4o"> </div>'), mS = oe('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), gS = oe("<!> <!> <!>", 1), vS = oe('<div class="cursor-layer-root" aria-hidden="true"></div>'), yS = oe('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), bS = oe("<!> <!>", 1);
  function wS(t, e) {
    St(e, true);
    let n = Lt(e, "backend", 3, "dom"), r = Lt(e, "presences", 19, () => []), s = Lt(e, "dev", 3, false), a = Lt(e, "domFrameRects", 19, () => ({}));
    const c = ye(() => n() === "webgpu" || n() === "both"), u = ye(() => n() === "dom" || n() === "svg" || n() === "both");
    ht(() => {
      o(c) && e.sink && e.sink.setPresences(r());
    });
    const f = Ot(Hm()), h = ye(() => r().filter((I) => {
      var _a2;
      return I.visible ? (((_a2 = I.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : o(u) && I.anchorSpace === "world-tile" : false;
    }));
    function g(I) {
      var _a2;
      const N = I.playerId, z = [];
      return I.anchorSpace === "world-tile" && z.push(`editing-tool-cursor/${N}/inner/bounds`, `editing-tool-cursor/${N}/outer/bounds`), (I.anchorSpace === "screen" || ((_a2 = I.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && z.push(`pointer-cursors/${N}/hotspot/point`), I.avatar && z.push(`player-avatars/${N}/icon/bounds`), z;
    }
    function v() {
      return [
        ...new Set(r().flatMap((I) => g(I)))
      ];
    }
    function m(I) {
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
        const z = e.stage.measurePatch(N, f.frame);
        zm(f, z);
      }
    }
    function b(I) {
      return f.values[I];
    }
    ht(() => {
      r(), e.localPointer, x();
    });
    var E = bS(), L = yt(E);
    {
      var S = (I) => {
        var N = vS();
        ct(N, 21, () => o(h), (z) => z.playerId, (z, $) => {
          var ue = gS(), me = yt(ue);
          {
            var Se = (_e2) => {
              const Pe = ye(() => a()[o($).playerId]), be = ye(() => b(`editing-tool-cursor/${o($).playerId}/outer/bounds`));
              var q = Wn(), ae = yt(q);
              {
                var ke = (Ee) => {
                  const te = ye(() => o(Pe) ?? o(be).bounds);
                  var Ie = hS();
                  let ze;
                  ve(() => {
                    ze = nt(Ie, 1, "cursor-tool-frame svelte-fhhs4o", null, ze, {
                      local: o($).local
                    }), Pt(Ie, `left:${o(te).x ?? ""}px; top:${o(te).y ?? ""}px; width:${o(te).w ?? ""}px; height:${o(te).h ?? ""}px;`);
                  }), V(Ee, Ie);
                };
                Le(ae, (Ee) => {
                  var _a2;
                  (o(Pe) || ((_a2 = o(be)) == null ? void 0 : _a2.bounds)) && Ee(ke);
                });
              }
              V(_e2, q);
            }, ee = ye(() => m(o($)).includes("label") || m(o($)).length === 0 && o($).anchorSpace === "world-tile");
            Le(me, (_e2) => {
              o(ee) && _e2(Se);
            });
          }
          var de = A(me, 2);
          {
            var J = (_e2) => {
              const Pe = ye(() => b(`editing-tool-cursor/${o($).playerId}/outer/bounds`));
              var be = Wn(), q = yt(be);
              {
                var ae = (ke) => {
                  var Ee = pS(), te = P(Ee, true);
                  k(Ee), ve(() => {
                    Pt(Ee, `left:${o(Pe).bounds.x ?? ""}px; top:${o(Pe).bounds.y + o(Pe).bounds.h}px;`), ie(te, o($).toolId);
                  }), V(ke, Ee);
                };
                Le(q, (ke) => {
                  var _a2;
                  ((_a2 = o(Pe)) == null ? void 0 : _a2.bounds) && ke(ae);
                });
              }
              V(_e2, be);
            }, Y = ye(() => m(o($)).includes("label"));
            Le(de, (_e2) => {
              o(Y) && _e2(J);
            });
          }
          var we = A(de, 2);
          {
            var Z = (_e2) => {
              const Pe = ye(() => b(`player-avatars/${o($).playerId}/icon/bounds`));
              var be = Wn(), q = yt(be);
              {
                var ae = (ke) => {
                  var Ee = mS();
                  ve(() => Pt(Ee, `left:${o(Pe).bounds.x ?? ""}px; top:${o(Pe).bounds.y ?? ""}px; width:${o(Pe).bounds.w ?? ""}px; height:${o(Pe).bounds.h ?? ""}px;`)), V(ke, Ee);
                };
                Le(q, (ke) => {
                  var _a2;
                  ((_a2 = o(Pe)) == null ? void 0 : _a2.bounds) && ke(ae);
                });
              }
              V(_e2, be);
            }, he = ye(() => m(o($)).includes("avatar") && o($).avatar);
            Le(we, (_e2) => {
              o(he) && _e2(Z);
            });
          }
          V(z, ue);
        }), k(N), V(I, N);
      };
      Le(L, (I) => {
        o(u) && I(S);
      });
    }
    var F = A(L, 2);
    {
      var M = (I) => {
        var N = yS();
        ve(() => Pt(N, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), V(I, N);
      };
      Le(F, (I) => {
        s() && e.localPointer && !e.stage && I(M);
      });
    }
    V(t, E), xt();
  }
  const jl = "SNAPSHOT.yml", Gl = "programs/micropolis/city.mop", _h = "programs/micropolis/city.yml", fd = new TextEncoder(), hd = new TextDecoder();
  function _S(t, e, n, r = {}, s = "micropolis") {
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
          jl,
          fd.encode(ql(a))
        ],
        [
          Gl,
          ho(t, e)
        ],
        [
          _h,
          fd.encode(ql(c))
        ]
      ]
    };
  }
  function kS(t, e, n) {
    var _a2;
    const r = (h) => {
      var _a3;
      return (_a3 = n.find(([g]) => g === h)) == null ? void 0 : _a3[1];
    }, s = r(jl);
    if (!s) throw new Error(`a snapshot has ${jl}`);
    const a = Ls(hd.decode(s));
    if ((a == null ? void 0 : a.format) !== "snapshot" || a.version !== 1 || ((_a2 = a.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(Gl);
    if (!c) throw new Error(`the snapshot has no ${Gl}`);
    if (!Dl(t, e, c)) throw new Error("the engine could not load the snapshot's city");
    const u = r(_h), f = u ? Ls(hd.decode(u)) : {};
    return f.name && e.setCityName(f.name), {
      header: a,
      sidecar: f
    };
  }
  function SS(t, e, n, r) {
    const s = {
      take() {
        const a = r.get();
        return _S(t.micropolisengine, t.micropolis, t.ticks, {
          ...a ? {
            view: a
          } : {},
          tool: r.tool(),
          speed: t.speed.id,
          paused: t.paused,
          ...xS()
        });
      },
      put(a) {
        const c = a instanceof Map ? [
          ...a
        ] : a, { header: u, sidecar: f } = kS(t.micropolisengine, t.micropolis, c);
        return t.ticks = u.cycles, f.view && r.set(f.view), f.speed && t.setSpeed(Ws(f.speed)), f.ui && fh({
          ui: f.ui
        }), t.syncMapViews(), t.render(), f;
      },
      commands: e,
      log: n,
      ticks: () => t.ticks,
      onMessage(a) {
        return Q.onCityMessage((c) => a({
          ...c,
          month: c.month + 1,
          text: Fs(c.index)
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
    return globalThis.micropolisPort = s, ES(s), s;
  }
  function xS() {
    const { ui: t, messages: e } = Yl("", "snapshot");
    return {
      ui: t,
      messages: e
    };
  }
  function TS(t) {
    try {
      const { hostname: e, protocol: n } = new URL(t);
      return e === "localhost" || e === "127.0.0.1" ? true : n === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let pd = false, md = false;
  function ES(t) {
    typeof window > "u" || pd || (pd = true, window.addEventListener("message", async (e) => {
      const n = e.data;
      if (!n || n.micropolis !== "call" || !TS(e.origin) || !e.source) return;
      const r = (s) => e.source.postMessage({
        micropolis: "reply",
        id: n.id,
        ...s
      }, e.origin);
      !md && e.source === window.parent && (md = true, t.onMessage((s) => window.parent.postMessage({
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
  var AS = oe('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  zS = function(t, e) {
    St(e, true);
    let n = null, r = X(null), s = null, a = X(false);
    const c = jw();
    let u = X(null), f = X(false);
    ht(() => {
      const te = () => C(f, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", te), () => document.removeEventListener("pointerlockchange", te);
    });
    const h = ye(() => {
      var _a2;
      return Br.open > 0 && (((_a2 = o(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    ht(() => {
      if (o(u)) return No();
    }), ht(() => {
      var _a2;
      (_a2 = o(r)) == null ? void 0 : _a2.liftPointer(o(h)), document.body.classList.toggle("pointer-lifted", o(h));
    });
    function g(te, Ie) {
      C(u, {
        x: te,
        y: Ie
      }, true);
    }
    Iu(g);
    function v(te, Ie) {
      Mo(), typeof (Ie == null ? void 0 : Ie.action) == "string" && It.setActiveTool(Ie.action), C(u, null);
    }
    function m() {
      Co(), C(u, null);
    }
    function _(te) {
      const Ie = te.target;
      if (!Ie || Ie.tagName === "CANVAS" || Ie.isContentEditable || Ie.tagName === "TEXTAREA" || Ie.tagName === "SELECT") return true;
      if (Ie.tagName === "INPUT") {
        const ze = Ie.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(ze) || ze === "range" && /^(Arrow|Page|Home|End)/.test(te.key)) return true;
      }
      return !!((te.key === " " || te.key === "Enter") && Ie.closest('input, button, [role="button"], a'));
    }
    function x(te) {
      var _a2;
      te.defaultPrevented || _(te) || !el() || ((_a2 = o(r)) == null ? void 0 : _a2.onkeydown(te));
    }
    function b(te) {
      var _a2, _b2;
      ((_a2 = te.target) == null ? void 0 : _a2.tagName) === "CANVAS" || !el() || ((_b2 = o(r)) == null ? void 0 : _b2.onkeyup(te));
    }
    ht(() => xb((te) => {
      Q.shakeFor(te), te <= 0 && iv();
    })), ht(() => Sb(sv)), ht(() => Q.onCityReplaced(() => gb(Q.simulator)));
    let E = X(null);
    ht(() => {
      const te = Q.quake;
      if (!(!te.strength || !o(E))) return cb(o(E), te.strength, te.at);
    });
    function L(te) {
      var _a2;
      ((_a2 = te.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || te.preventDefault();
    }
    function S() {
      var _a2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const F = "local", M = ye(() => {
      It.toolRevision, It.hoverRevision;
      const te = It.hoverTile, Ie = It.activeToolId;
      if (!te) return [];
      const ze = Ao(te[0], te[1], Ie);
      return [
        {
          playerId: F,
          local: true,
          toolId: Ie,
          anchorSpace: "world-tile",
          visible: true,
          tile: ze,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), I = ye(() => {
      var _a2, _b2;
      Q.mapCameraRevision, It.toolRevision, It.hoverRevision;
      const te = It.hoverTile, Ie = It.activeToolId, ze = (_b2 = (_a2 = o(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!te || !ze || ze.screenWidth <= 0 || ze.screenHeight <= 0) return {};
      const je = Ao(te[0], te[1], Ie), H = Ag(ze, je.x, je.y, je.w, je.h);
      return H.w <= 0 || H.h <= 0 ? {} : {
        [F]: H
      };
    });
    let N = null, z = null;
    zr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), N = Qg(), z = lw(), s = () => {
        var _a3, _b2;
        (_b2 = (_a3 = o(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, n = await Am(Q.engineCallback, s), Q.attach(n), n.setPaused(true), n.syncMapViews(), await o(r).initialize(n), C(a, ((_a2 = o(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), SS(n, $t, Gy, {
        get: () => {
          var _a3;
          return ((_a3 = o(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (te) => {
          var _a3;
          return (_a3 = o(r)) == null ? void 0 : _a3.setView(te);
        },
        tool: () => It.activeToolId
      }), n.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", n), typeof window < "u") {
        const te = window;
        te.micropolisSkywrite = bh, te.micropolisSkyPilot = yh;
      }
    }), Xl(() => {
      console.log("MicropolisView: onDestroy"), N == null ? void 0 : N(), z == null ? void 0 : z(), Q.registerMapPan(null), Q.registerMapCamera(null), Iu(null), Q.registerEarthquake(null), Q.detach(), Pm(s || void 0);
    });
    var $ = AS();
    Cn("keydown", Wr, x), Cn("keyup", Wr, b);
    var ue = P($);
    Lk(ue, {});
    var me = A(ue, 2), Se = P(me), ee = P(Se);
    dn(Bb(ee, {
      onpie: g
    }), (te) => C(r, te, true), () => o(r));
    var de = A(ee, 2);
    {
      let te = ye(() => !o(a));
      fS(de, {
        getViewport: S,
        get simulator() {
          return n;
        },
        get draw() {
          return o(te);
        }
      });
    }
    var J = A(de, 2);
    {
      var Y = (te) => {
        wS(te, {
          backend: "dom",
          get presences() {
            return o(M);
          },
          get domFrameRects() {
            return o(I);
          }
        });
      };
      Le(J, (te) => {
        o(a) || te(Y);
      });
    }
    var we = A(J, 2);
    hw(we, {});
    var Z = A(we, 2);
    Uk(Z, {});
    var he = A(Z, 2);
    yw(he, {});
    var _e2 = A(he, 2);
    {
      var Pe = (te) => {
        Fo(te, {
          get pie() {
            return c;
          },
          get at() {
            return o(u);
          },
          pressed: true,
          get lock() {
            return Do;
          },
          onchoose: v,
          oncancel: m,
          onhighlight: (Ie, ze) => Po(ze)
        });
      };
      Le(_e2, (te) => {
        o(u) && te(Pe);
      });
    }
    k(Se);
    var be = A(Se, 2);
    Fk(be, {}), k(me);
    var q = A(me, 2);
    Tk(q, {});
    var ae = A(q, 2);
    Xw(ae, {});
    var ke = A(ae, 2);
    {
      var Ee = (te) => {
        {
          let Ie = ye(() => ({
            x: Br.x,
            y: Br.y
          }));
          Yw(te, {
            get rows() {
              return va.rows;
            },
            get hotX() {
              return va.hotX;
            },
            get hotY() {
              return va.hotY;
            },
            get at() {
              return o(Ie);
            }
          });
        }
      };
      Le(ke, (te) => {
        o(h) && !o(f) && te(Ee);
      });
    }
    k($), dn($, (te) => C(E, te), () => o(E)), Cn("dragstart", $, (te) => te.preventDefault()), re("contextmenu", $, L), V(t, $), xt();
  };
  sn([
    "contextmenu"
  ]);
})();
export {
  zS as M,
  __tla
};
