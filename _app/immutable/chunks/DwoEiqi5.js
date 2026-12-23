function y(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function s(t) {
  return typeof t == "number" && Number.isFinite(t) && t > 0;
}
function f(t) {
  return typeof t == "number" && Number.isFinite(t) && t >= 0;
}
function yt(t = {}) {
  const i = t.output ?? { format: "png", width: 512, height: 512 }, e = t.map ?? { width: 120, height: 100, tile_width: 16, tile_height: 16 }, o = t.viewport ?? { width: i.width, height: i.height, centerX: e.width / 2, centerY: e.height / 2, zoom: 1 };
  return { schema_version: 1, render_type: "micropolis.map", renderer: "auto", source: { kind: "city-file" }, layers: ["map"], ...t, output: i, map: e, viewport: o };
}
function vt(t) {
  const i = [];
  return y(t) ? (t.schema_version !== 1 && i.push("schema_version must be 1"), t.render_type !== "micropolis.map" && i.push("render_type must be micropolis.map"), y(t.output) ? (["png", "webp", "rgba8"].includes(String(t.output.format)) || i.push("output.format must be png, webp, or rgba8"), s(t.output.width) || i.push("output.width must be a positive number"), s(t.output.height) || i.push("output.height must be a positive number")) : i.push("output must be an object"), y(t.source) ? ["city-file", "wasm-snapshot", "inline"].includes(String(t.source.kind)) || i.push("source.kind must be city-file, wasm-snapshot, or inline") : i.push("source must be an object"), y(t.map) ? (s(t.map.width) || i.push("map.width must be a positive number"), s(t.map.height) || i.push("map.height must be a positive number"), s(t.map.tile_width) || i.push("map.tile_width must be a positive number"), s(t.map.tile_height) || i.push("map.tile_height must be a positive number")) : i.push("map must be an object"), t.tile_layers !== void 0 && (Array.isArray(t.tile_layers) ? t.tile_layers.forEach((e, o) => {
    if (!y(e)) {
      i.push(`tile_layers[${o}] must be an object`);
      return;
    }
    s(e.tile_width) || i.push(`tile_layers[${o}].tile_width must be a positive number`), s(e.tile_height) || i.push(`tile_layers[${o}].tile_height must be a positive number`), s(e.stride_x) || i.push(`tile_layers[${o}].stride_x must be a positive number`), s(e.stride_y) || i.push(`tile_layers[${o}].stride_y must be a positive number`), e.atlas_x !== void 0 && !f(e.atlas_x) && i.push(`tile_layers[${o}].atlas_x must be non-negative`), e.atlas_y !== void 0 && !f(e.atlas_y) && i.push(`tile_layers[${o}].atlas_y must be non-negative`), e.atlas_width !== void 0 && !s(e.atlas_width) && i.push(`tile_layers[${o}].atlas_width must be a positive number`), e.atlas_height !== void 0 && !s(e.atlas_height) && i.push(`tile_layers[${o}].atlas_height must be a positive number`), e.tile_count !== void 0 && !s(e.tile_count) && i.push(`tile_layers[${o}].tile_count must be a positive number`), e.tiles_per_set !== void 0 && !s(e.tiles_per_set) && i.push(`tile_layers[${o}].tiles_per_set must be a positive number`), e.pixel_aspect_x !== void 0 && !s(e.pixel_aspect_x) && i.push(`tile_layers[${o}].pixel_aspect_x must be a positive number`), e.pixel_aspect_y !== void 0 && !s(e.pixel_aspect_y) && i.push(`tile_layers[${o}].pixel_aspect_y must be a positive number`), e.wrap !== void 0 && !["repeat", "clamp"].includes(String(e.wrap)) && i.push(`tile_layers[${o}].wrap must be repeat or clamp`), e.sampling !== void 0 && !["pixel", "nearest", "linear", "area", "mipmap"].includes(String(e.sampling)) && i.push(`tile_layers[${o}].sampling must be pixel, nearest, linear, area, or mipmap`), e.mipmaps !== void 0 && ![false, "gpu", "tile-aware"].includes(e.mipmaps) && i.push(`tile_layers[${o}].mipmaps must be false, gpu, or tile-aware`), e.gutter_x !== void 0 && !f(e.gutter_x) && i.push(`tile_layers[${o}].gutter_x must be non-negative`), e.gutter_y !== void 0 && !f(e.gutter_y) && i.push(`tile_layers[${o}].gutter_y must be non-negative`), e.blend !== void 0 && !["replace", "alpha", "multiply", "screen", "add", "tint"].includes(String(e.blend)) && i.push(`tile_layers[${o}].blend must be replace, alpha, multiply, screen, add, or tint`), e.opacity !== void 0 && !f(e.opacity) && i.push(`tile_layers[${o}].opacity must be non-negative`), e.color_space !== void 0 && !["srgb", "linear"].includes(String(e.color_space)) && i.push(`tile_layers[${o}].color_space must be srgb or linear`);
  }) : i.push("tile_layers must be an array")), y(t.viewport) ? (s(t.viewport.width) || i.push("viewport.width must be a positive number"), s(t.viewport.height) || i.push("viewport.height must be a positive number"), f(t.viewport.centerX) || i.push("viewport.centerX must be a non-negative number"), f(t.viewport.centerY) || i.push("viewport.centerY must be a non-negative number"), s(t.viewport.zoom) || i.push("viewport.zoom must be a positive number")) : i.push("viewport must be an object"), i.length > 0 ? { ok: false, errors: i } : { ok: true, value: t }) : { ok: false, errors: ["description must be an object"] };
}
const ut = 1023;
function v(t, i, e) {
  return Math.max(i, Math.min(e, Math.floor(t)));
}
function gt(t, i, e) {
  return t * e + i;
}
function kt(t, i, e, o) {
  const n = t.output.width, g = t.output.height, a = new Uint8ClampedArray(n * g * 4), w = t.map.width, u = t.map.height, l = t.map.tile_width, h = t.map.tile_height, p = e.atlasX ?? 0, c = e.atlasY ?? 0, _ = e.atlasWidth ?? e.width - p, X = e.atlasHeight ?? e.height - c, C = e.strideX ?? e.tileWidth, R = e.strideY ?? e.tileHeight, k = Math.max(1, Math.floor(_ / C)), B = Math.max(1, Math.floor(X / R)), F = k * B, A = e.tileCount ?? F, V = e.tilesPerSet ?? A, I = Math.max(1, Math.ceil(V / k)), q = Math.max(1, Math.floor(X / (I * R))), K = (e.wrap ?? "repeat") === "repeat", G = e.pixelAspectX ?? 1, J = e.pixelAspectY ?? 1, O = t.viewport.zoom, Q = t.viewport.centerX, Z = t.viewport.centerY, P = (v(c + e.tileHeight / 2, 0, e.height - 1) * e.width + v(p + e.tileWidth / 2, 0, e.width - 1)) * 4, E = [e.data[P] ?? 0, e.data[P + 1] ?? 0, e.data[P + 2] ?? 0];
  for (let x = 0; x < g; x += 1) {
    const L = (x - g / 2) / O + Z * h, T = Math.floor(L / h), tt = (Math.floor(L) % h + h) % h;
    for (let M = 0; M < n; M += 1) {
      const m = (x * n + M) * 4, W = (M - n / 2) / O + Q * l, Y = Math.floor(W / l);
      if (Y < 0 || Y >= w || T < 0 || T >= u) {
        a[m] = E[0], a[m + 1] = E[1], a[m + 2] = E[2], a[m + 3] = 255;
        continue;
      }
      const et = (Math.floor(W) % l + l) % l, H = gt(Y, T, u), N = (i[H] ?? 0) & ut, it = ((o == null ? void 0 : o[H]) ?? 0) & 255, D = K ? N % A : v(N, 0, A - 1), ot = D % k, rt = Math.floor(D / k) + it % q * I, st = J / G, lt = et / l, at = Math.min(1, tt / h * st), ht = Math.floor(lt * e.tileWidth), nt = Math.floor(at * e.tileHeight), ct = v(p + ot * C + ht, 0, e.width - 1), S = (v(c + rt * R + nt, 0, e.height - 1) * e.width + ct) * 4;
      a[m] = e.data[S] ?? 0, a[m + 1] = e.data[S + 1] ?? 0, a[m + 2] = e.data[S + 2] ?? 0, a[m + 3] = e.data[S + 3] ?? 255;
    }
  }
  return { width: n, height: g, data: a };
}
function r(t, i = 1) {
  const e = parseInt(t.slice(1), 16);
  return [(e >> 16 & 255) / 255, (e >> 8 & 255) / 255, (e & 255) / 255, i];
}
const b = { white: r("#ffffff"), yellow: r("#ffff00"), orange: r("#ff7f00"), red: r("#ff0000"), darkred: r("#bf0000"), darkblue: r("#0000e6"), lightblue: r("#6666e6"), brown: r("#cc4c4c"), lightgreen: r("#00e600"), darkgreen: r("#007f00"), olive: r("#997f4c"), lightbrown: r("#cc7f66"), lightgray: r("#bfbfbf"), mediumgray: r("#7f7f7f"), darkgray: r("#3f3f3f"), black: r("#000000") }, pt = { lightgreen: r("#008a00"), lightblue: r("#33338a"), yellow: r("#a8a800"), orange: r("#a35200"), lightbrown: r("#80503f"), lightgray: r("#7f7f7f"), darkgray: r("#1c1c1c") };
function $(t) {
  return t.startsWith("teeth-") ? pt[t.slice(6)] : b[t];
}
const j = { blocked: { light: [1, 0.72, 0.78, 1], dark: [0.45, 0, 0.04, 1] }, dim: { light: [0.62, 0.62, 0.62, 1], dark: [0.18, 0.18, 0.18, 1] } }, z = { id: "x11", light: b.white, dark: b.black, moods: j, tools: { res: ["lightgreen", "lightgreen", "teeth-lightgreen"], com: ["lightblue", "lightblue", "teeth-lightblue"], ind: ["yellow", "yellow", "teeth-yellow"], fire: ["lightgreen", "red"], query: ["orange", "orange", "teeth-orange"], police: ["lightgreen", "lightblue"], wire: ["darkgray", "yellow"], bulldoze: ["lightbrown", "lightbrown", "teeth-lightbrown"], rail: ["darkgray", "olive"], road: ["darkgray", "white"], chalk: ["lightgray", "lightgray", "teeth-lightgray"], eraser: ["darkgray", "darkgray", "teeth-darkgray"], stadium: ["lightgray", "lightgreen"], park: ["lightbrown", "lightgreen"], seaport: ["lightgray", "lightblue"], coal: ["lightgray", "yellow"], nuclear: ["lightgray", "yellow"], airport: ["lightgray", "lightbrown"], network: ["lightgray", "red"] } }, Xt = { id: "news", light: b.white, dark: b.black, moods: j, tools: { query: ["lightgray", "lightgray", "teeth-lightgray"], bulldoze: ["brown", "brown"], road: ["black", "white"], wire: ["black", "yellow"], rail: ["black", "brown"], park: ["brown", "lightgreen"], res: ["lightgreen", "lightgreen", "teeth-lightgreen"], com: ["lightblue", "lightblue", "teeth-lightblue"], ind: ["yellow", "yellow", "teeth-yellow"], police: ["brown", "lightblue"], fire: ["brown", "red"], stadium: ["lightgray", "lightgreen"], coal: ["lightgray", "yellow"], seaport: ["lightgray", "lightblue"], airport: ["lightgray", "white"], nuclear: ["lightgray", "yellow"], chalk: ["lightgray", "lightgray", "teeth-lightgray"], eraser: ["darkgray", "darkgray", "teeth-darkgray"], network: ["lightgray", "red"] } }, xt = { x11: z, news: Xt }, mt = { steps: [[24, 1], [40, 2], [72, 3], [112, 4]], perPixelAfter: 28, max: 16 };
function Mt(t, i = mt) {
  for (const [e, o] of i.steps) if (t <= e) return o;
  return Math.min(i.max, Math.max(1, Math.floor(t / i.perPixelAfter)));
}
const St = { mood: "blocked" };
function Rt(t, i = z, e = "bevel") {
  var _a, _b;
  const o = t.opacity ?? 1, [n, g, a] = i.tools[t.tool] ?? i.tools.query, w = t.mood ? i.moods[t.mood] : i;
  let u = ((_a = t.bevel) == null ? void 0 : _a.light) ?? w.light, l = ((_b = t.bevel) == null ? void 0 : _b.dark) ?? w.dark;
  t.pressed && ([u, l] = [l, u]);
  const h = e === "flat", p = n !== g;
  return { innerTL: d(l, o), innerBR: d(h ? l : u, o), code1: d($(n), o), code2: d(p || !t.march ? $(g) : a ? $(a) : l, o), outerTL: d(t.playerColor ?? u, o), outerBR: d(t.playerColor ?? (h ? u : l), o), dashed: p || !!t.march };
}
function d(t, i) {
  return i >= 1 ? t : [t[0], t[1], t[2], t[3] * i];
}
function At(t) {
  return Math.ceil(t - 0.5);
}
const U = { id: "arrow", hotX: 0, hotY: 0, rows: ["X", "XX", "X.X", "X..X", "X...X", "X....X", "X.....X", "X......X", "X.......X", "X........X", "X.....XXXXX", "X..X..X", "X.X X..X", "XX  X..X", "X    X..X", "     X..X", "      XX"] }, dt = { id: "crosshair", hotX: 7, hotY: 7, rows: ["      XXX", "      X.X", "      X.X", "      X.X", "      X.X", "      X.X", "XXXXXXX.XXXXXXX", "X.............X", "XXXXXXX.XXXXXXX", "      X.X", "      X.X", "      X.X", "      X.X", "      X.X", "      XXX"] }, ft = { id: "hand", hotX: 7, hotY: 7, rows: ["    XX XX XX", "   X..X..X..XX", "   X..X..X..X.X", "  XX..........X", " X.X..........X", " X............X", "  X...........X", "  X..........X", "   X.........X", "    X.......X", "     X......X", "     X......X", "     XXXXXXXX"] }, bt = { arrow: U, crosshair: dt, hand: ft };
function Pt(t, i) {
  const e = bt[t.shape ?? "arrow"] ?? U, o = Math.max(1, Math.round(i)), n = t.opacity ?? 1, g = d(t.dark ?? b.black, n), a = d(t.light ?? b.white, n), w = Math.round(t.x) - e.hotX * o, u = Math.round(t.y) - e.hotY * o, l = [];
  return e.rows.forEach((h, p) => {
    let c = 0;
    for (; c < h.length; ) {
      const _ = h[c];
      if (_ !== "X" && _ !== ".") {
        c++;
        continue;
      }
      let X = c;
      for (; X < h.length && h[X] === _; ) X++;
      l.push({ x: w + c * o, y: u + p * o, w: (X - c) * o, h: o, color: _ === "X" ? g : a }), c = X;
    }
  }), l;
}
export {
  xt as C,
  mt as D,
  U as P,
  Rt as a,
  St as b,
  Mt as c,
  yt as d,
  Pt as p,
  kt as r,
  At as t,
  vt as v
};
