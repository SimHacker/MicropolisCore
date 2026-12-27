function K(n, e) {
  const a = n.length;
  for (let t = 1, l = 0; t < a; t++) {
    let h = a >> 1;
    for (; l & h; h >>= 1) l ^= h;
    l ^= h, t < l && ([n[t], n[l]] = [n[l], n[t]], [e[t], e[l]] = [e[l], e[t]]);
  }
  for (let t = 2; t <= a; t <<= 1) {
    const l = -2 * Math.PI / t, h = Math.cos(l), o = Math.sin(l);
    for (let c = 0; c < a; c += t) {
      let m = 1, r = 0;
      for (let i = 0; i < t / 2; i++) {
        const s = c + i, g = s + t / 2, M = n[g] * m - e[g] * r, p = n[g] * r + e[g] * m;
        n[g] = n[s] - M, e[g] = e[s] - p, n[s] = n[s] + M, e[s] = e[s] + p;
        const f = m * h - r * o;
        r = m * o + r * h, m = f;
      }
    }
  }
}
function O(n, e, a, t) {
  const l = [], h = new Float64Array(e), o = new Float64Array(e);
  for (let c = 0; c + e <= n.length || c === 0 && n.length > 0; c += a) {
    for (let r = 0; r < e; r++) h[r] = (n[c + r] ?? 0) * t[r], o[r] = 0;
    K(h, o);
    const m = new Float64Array(e / 2 + 1);
    for (let r = 0; r <= e / 2; r++) m[r] = Math.hypot(h[r], o[r]);
    if (l.push(m), c + e > n.length) break;
  }
  return l;
}
const Z = (n) => Float64Array.from({ length: n }, (e, a) => 0.5 - 0.5 * Math.cos(2 * Math.PI * a / (n - 1))), T = (n) => Float64Array.from({ length: n }, (e, a) => {
  const t = 2 * Math.PI * a / (n - 1);
  return 0.35875 - 0.48829 * Math.cos(t) + 0.14128 * Math.cos(2 * t) - 0.01168 * Math.cos(3 * t);
});
function N(n, e, a, t, l) {
  const h = (r) => 2595 * Math.log10(1 + r / 700), o = (r) => 700 * (10 ** (r / 2595) - 1), c = Array.from({ length: n + 2 }, (r, i) => o(h(t) + (h(l) - h(t)) * i / (n + 1))), m = (r) => r * e / a;
  return Array.from({ length: n }, (r, i) => {
    const s = new Float64Array(e / 2 + 1), [g, M, p] = [m(c[i]), m(c[i + 1]), m(c[i + 2])];
    for (let f = Math.floor(g); f <= Math.ceil(p) && f <= e / 2; f++) f < 0 || (s[f] = f < M ? Math.max(0, (f - g) / (M - g || 1)) : Math.max(0, (p - f) / (p - M || 1)));
    return s;
  });
}
const v = (n, e) => {
  let a = 0;
  for (let t = 0; t < n.length; t++) a += n[t] * e[t];
  return a;
};
function D(n, e) {
  const a = e.map((l) => {
    let h = 0;
    for (let o = 0; o < l.length; o++) h += l[o] * n[o] * n[o];
    return Math.log10(h + 1e-10);
  }), t = a.length;
  return Array.from({ length: 13 }, (l, h) => {
    let o = 0;
    for (let c = 0; c < t; c++) o += a[c] * Math.cos(Math.PI * h * (c + 0.5) / t);
    return o * Math.sqrt((h === 0 ? 1 : 2) / t);
  });
}
function J(n, e, a) {
  const t = new Array(12).fill(0);
  for (let h = 1; h < n.length; h++) {
    const o = h * a / e;
    if (o < 250 || o > 5e3) continue;
    const c = ((Math.round(12 * Math.log2(o / 440)) + 9) % 12 + 12) % 12;
    t[c] += n[h] * n[h];
  }
  const l = Math.max(...t);
  return l > 0 ? t.map((h) => h / l) : t;
}
function Q(n, e, a) {
  const l = O(n, 2048, a, Z(2048)), h = N(40, 2048, e, 30, Math.min(8e3, e / 2));
  let o = null;
  const c = new Float64Array(l.length);
  l.forEach((f, d) => {
    const k = h.map((E) => Math.log10(1 + 1e3 * v(E, f)));
    if (o) {
      let E = 0;
      for (let w = 0; w < k.length; w++) E += Math.max(0, k[w] - o[w]);
      c[d] = E;
    }
    o = k;
  });
  const m = Math.max(1, Math.round(e / a / 2)), r = new Float64Array(c.length);
  let i = 0;
  for (let f = 0; f < c.length; f++) {
    i += c[f] - (f - 2 * m - 1 >= 0 ? c[f - 2 * m - 1] : 0);
    const d = Math.min(f + 1, 2 * m + 1);
    r[f] = Math.max(0, c[Math.max(0, f - m)] - i / d);
  }
  const s = new Float64Array(c.length);
  for (let f = 0; f < c.length; f++) s[f] = r[Math.min(c.length - 1, f + m)];
  let g = 0, M = 0;
  for (const f of s) g += f;
  g /= s.length || 1;
  for (const f of s) M += (f - g) ** 2;
  const p = Math.sqrt(M / (s.length || 1)) || 1;
  return s.map((f) => f / p);
}
function W(n, e) {
  const a = Math.floor(e * 60 / 220), t = Math.ceil(e * 60 / 40);
  let l = 0, h = Math.round(e * 60 / 120);
  for (let s = a; s <= t && s < n.length; s++) {
    let g = 0;
    for (let d = s; d < n.length; d++) g += n[d] * n[d - s];
    const M = e * 60 / s, f = Math.exp(-0.5 * (Math.log2(M / 120) / 0.9) ** 2) * g / (n.length - s);
    f > l && (l = f, h = s);
  }
  const o = (s) => {
    let g = 0;
    for (let M = s; M < n.length; M++) g += n[M] * n[M - s];
    return g / (n.length - s);
  }, [c, m, r] = [o(h - 1), o(h), o(h + 1)], i = c - 2 * m + r;
  return h + (i < 0 ? 0.5 * (c - r) / i : 0);
}
function G(n, e, a = 100) {
  const t = n.length, l = new Float64Array(t), h = new Int32Array(t).fill(-1);
  for (let r = 0; r < t; r++) {
    let i = -1 / 0, s = -1;
    const g = Math.max(0, Math.round(r - 2 * e)), M = Math.round(r - e / 2);
    for (let p = g; p <= M; p++) {
      const f = l[p] - a * Math.log((r - p) / e) ** 2;
      f > i && (i = f, s = p);
    }
    l[r] = n[r] + (s >= 0 ? i : 0), h[r] = s;
  }
  let o = t - 1, c = -1 / 0;
  for (let r = Math.max(0, Math.floor(t - e)); r < t; r++) l[r] > c && (c = l[r], o = r);
  const m = [];
  for (; o >= 0; o = h[o]) m.push(o);
  return m.reverse();
}
function X(n, e) {
  const a = [], t = Math.round(e * 0.1), l = Math.round(e * 0.05);
  let h = -1 / 0;
  for (let o = 1; o < n.length - 1; o++) {
    if (n[o] < n[o - 1] || n[o] < n[o + 1]) continue;
    let c = 0, m = 0;
    for (let r = Math.max(0, o - t); r <= Math.min(n.length - 1, o + t); r++, m++) c += n[r];
    n[o] > c / m + 0.6 && o - h >= l && (a.push(o / e), h = o);
  }
  return a;
}
const F = (n) => n.reduce((e, a) => e + a, 0) / (n.length || 1), H = (n, e) => {
  const a = [...n].sort((o, c) => o - c);
  if (!a.length) return 0;
  const t = e / 100 * (a.length - 1), l = Math.floor(t), h = Math.ceil(t);
  return a[l] + (a[h] - a[l]) * (t - l);
};
function Y(n, e) {
  const l = O(n.samples, 2048, 1024, T(2048)), h = N(40, 2048, n.rate, 0, Math.min(11e3, n.rate / 2)), o = l.map((M, p) => (p * 1024 + 2048 / 2) / n.rate), c = l.map((M) => D(M, h).slice(1)), m = l.map((M) => J(M, 2048, n.rate)), r = l.map((M, p) => {
    let f = 0;
    for (let d = 0; d < 2048; d++) f += (n.samples[p * 1024 + d] ?? 0) ** 2;
    return Math.sqrt(f / 2048);
  }), i = [], s = [], g = [];
  for (let M = 0; M + 1 < e.length; M++) {
    let p = o.map((d, k) => d >= e[M] && d < e[M + 1] ? k : -1).filter((d) => d >= 0);
    if (!p.length) {
      let d = 0;
      o.forEach((k, E) => Math.abs(k - e[M]) < Math.abs(o[d] - e[M]) && (d = E)), p = [d];
    }
    const f = (d) => d[0].map((k, E) => F(d.map((w) => w[E])));
    i.push(f(p.map((d) => c[d]))), s.push(f(p.map((d) => m[d]))), g.push(20 * Math.log10(F(p.map((d) => r[d])) + 1e-9));
  }
  return { timbre: i, chroma: s, loud: g };
}
function $(n, e, a) {
  const t = e.length - 1;
  if (t < 16) return null;
  const l = Y(n, e), h = (y) => {
    const u = y[0].length, b = Array.from({ length: u }, (I, z) => F(y.map((_) => _[z]))), A = Array.from({ length: u }, (I, z) => Math.sqrt(F(y.map((_) => (_[z] - b[z]) ** 2))) || 1);
    return y.map((I) => I.map((z, _) => (z - b[_]) / A[_]));
  }, o = h(l.timbre), c = h(l.loud.map((y) => [y])).map((y) => y[0]), m = l.chroma.map((y) => {
    const u = Math.hypot(...y) + 1e-9;
    return y.map((b) => b / u);
  }), r = Array.from({ length: t }, (y, u) => Array.from({ length: t }, (b, A) => {
    let I = 0, z = 0;
    for (let _ = 0; _ < o[u].length; _++) I += (o[u][_] - o[A][_]) ** 2;
    for (let _ = 0; _ < 12; _++) z += m[u][_] * m[A][_];
    return Math.sqrt(I / o[u].length) + 2 * (1 - z) + 0.5 * Math.abs(c[u] - c[A]);
  })), i = r.map((y, u) => y.map((b, A) => u === 0 || A === 0 ? 1 / 0 : 0.6 * b + 0.4 * r[u - 1][A - 1])), s = a.length && e.includes(a[0]) ? e.indexOf(a[0]) : 0, g = Array.from({ length: t }, (y, u) => ((u - s) % 4 + 4) % 4), M = 8, p = 4, f = (y, u) => Math.abs(y - u) >= M && g[y] === g[u] && Number.isFinite(i[y][u]), d = [];
  for (let y = 1; y < t; y++) for (let u = 1; u < t; u++) f(y, u) && d.push(i[y][u]);
  if (!d.length) return null;
  const k = H(d, 6), E = [];
  for (let y = 1; y < t; y++) {
    const u = [];
    for (let b = 1; b < t; b++) f(y, b) && i[y][b] <= k && u.push(b);
    u.sort((b, A) => i[y][b] - i[y][A]);
    for (const b of u.slice(0, p)) E.push([y, b, x(k ? 1 - i[y][b] / k : 0, 3)]);
  }
  const w = E.filter(([y, u]) => u < y).map(([y]) => y), V = w.length ? Math.max(...w) : null, R = tt(o, 3), C = [0, 1, 2].map((y) => H(R.map((u) => u[y]), 3)), j = [0, 1, 2].map((y) => H(R.map((u) => u[y]), 97)), S = R.map((y) => "#" + y.map((u, b) => Math.round(60 + 195 * Math.min(1, Math.max(0, (u - C[b]) / (j[b] > C[b] ? j[b] - C[b] : 1)))).toString(16).padStart(2, "0")).join(""));
  return { beats: t, bar: g, loudness_db: l.loud.map((y) => x(y, 1)), colors: S, jumps: E, threshold: x(k, 4), last_jump_back: V };
}
function tt(n, e) {
  const a = n[0].length, t = Array.from({ length: a }, (c, m) => F(n.map((r) => r[m]))), l = n.map((c) => c.map((m, r) => m - t[r])), h = Array.from({ length: a }, (c, m) => Array.from({ length: a }, (r, i) => F(l.map((s) => s[m] * s[i])))), o = [];
  for (let c = 0; c < e; c++) {
    let m = Array.from({ length: a }, (r, i) => Math.sin(i + c + 1));
    for (let r = 0; r < 100; r++) {
      let i = h.map((g) => g.reduce((M, p, f) => M + p * m[f], 0));
      for (const g of o) {
        const M = i.reduce((p, f, d) => p + f * g[d], 0);
        i = i.map((p, f) => p - M * g[f]);
      }
      const s = Math.hypot(...i) || 1;
      m = i.map((g) => g / s);
    }
    o.push(m);
  }
  return l.map((c) => o.map((m) => c.reduce((r, i, s) => r + i * m[s], 0)));
}
const x = (n, e) => Math.round(n * 10 ** e) / 10 ** e, L = (n) => {
  const e = H(n, 2), a = H(n, 98);
  return a <= e ? n.map(() => 0) : n.map((t) => x(Math.min(1, Math.max(0, (t - e) / (a - e))), 3));
}, nt = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], ot = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17], et = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
function st(n) {
  const e = (t, l) => {
    const h = F(t), o = F(l);
    let c = 0, m = 0, r = 0;
    for (let i = 0; i < 12; i++) c += (t[i] - h) * (l[i] - o), m += (t[i] - h) ** 2, r += (l[i] - o) ** 2;
    return c / Math.sqrt(m * r || 1);
  };
  let a = { key: "C", scale: "major", strength: -1 };
  for (let t = 0; t < 12; t++) for (const [l, h] of [["major", nt], ["minor", ot]]) {
    const o = e(n, h.map((c, m) => h[(m - t + 12) % 12]));
    o > a.strength && (a = { key: et[t], scale: l, strength: o });
  }
  return { ...a, strength: x(a.strength, 3) };
}
function rt(n, e) {
  const a = n.length, t = 16, l = n.map((s) => {
    const g = Math.hypot(...s) || 1;
    return s.map((M) => M / g);
  }), h = (s, g) => l[s].reduce((M, p, f) => M + p * l[g][f], 0), o = new Array(a).fill(0);
  for (let s = t; s < a - t; s++) {
    let g = 0;
    for (let M = -t; M < t; M++) for (let p = -t; p < t; p++) g += (M < 0 == p < 0 ? 1 : -1) * h(s + M, s + p);
    o[s] = g;
  }
  const c = o.slice(t, a - t), m = F(c), r = m + 2 * Math.sqrt(F(c.map((s) => (s - m) ** 2))), i = [];
  for (let s = 1; s < a - 1; s++) {
    const g = s / 2;
    if (!(o[s] < r || o[s] < o[s - 1] || o[s] < o[s + 1] || g < 5 || g > e - 5)) {
      if (i.length && g - i[i.length - 1] < 20) {
        o[s] > o[Math.round(i[i.length - 1] * 2)] && (i[i.length - 1] = g);
        continue;
      }
      i.push(g);
    }
  }
  return i.map((s) => x(s, 2));
}
function at(n, e) {
  const { samples: a, rate: t } = n, l = a.length / t, h = 512, o = t / h, c = Q(a, t, h);
  let m = W(c, o);
  const r = G(c, m, 60);
  if (r.length > 8) {
    const u = r.slice(1).map((b, A) => b - r[A]).filter((b) => Math.abs(b - m) / m < 0.1);
    u.length > 8 && (m = F(u));
  }
  const i = 1024 / t, s = G(c, m, 60).map((u) => x(u / o + i, 3)).filter((u) => u <= l), g = o * 60 / m;
  let M = [];
  const p = 2048;
  if (s.length >= 8) {
    const u = O(a, p, p / 2, Z(p)), b = Math.round(150 * p / t), A = (q) => {
      const P = u[Math.min(u.length - 1, Math.max(0, Math.round(q * t / (p / 2))))];
      let U = 0;
      for (let B = 1; B <= b; B++) U += P[B] ** 2;
      return U;
    }, I = s.map(A);
    let z = 0, _ = -1;
    for (let q = 0; q < 4; q++) {
      const P = F(I.filter((U, B) => B % 4 === q));
      P > _ && (_ = P, z = q);
    }
    M = s.filter((q, P) => P % 4 === z);
  }
  const f = Math.floor(t / 2), d = [], k = [], E = [], w = [], V = Z(p), R = N(40, p, t, 0, Math.min(11e3, t / 2)), C = new Array(12).fill(0);
  for (let u = 0; u < Math.max(1, a.length - f); u += f) {
    let b = 0;
    for (let _ = 0; _ < f; _++) b += (a[u + _] ?? 0) ** 2;
    d.push(Math.sqrt(b / f)), k.push(x(10 * Math.log10(b ** 0.67 + 1e-12), 2));
    const [A] = O(a.subarray(u, u + p), p, p, V);
    let I = 0, z = 0;
    A.forEach((_, q) => {
      I += _ * (q * t / p), z += _;
    }), E.push(z ? I / z / (t / 2) : 0), w.push(D(A, R)), J(A, p, t).forEach((_, q) => C[q] += _);
  }
  const j = X(c, o).map((u) => x(u + i, 3)), S = Math.ceil(l / 2), y = Array.from({ length: S }, (u, b) => j.filter((A) => A >= b * 2 && A < b * 2 + 2).length / 2);
  return { format: "music-analysis", version: 1, piece: e, made_by: "the browser, packages/jukebox/src/analyze.ts", seconds: x(l, 2), tempo: { bpm: x(g, 2), confidence: 0 }, beats: s, downbeats: M, curves: { hz: 2, energy: L(d), loudness_db: k, brightness: L(E), onset_density: y.map((u) => x(u, 2)), onset_density_hz: 0.5 }, onsets: j, sections: rt(w, l), danceability: 0, key: st(C), infinite: $(n, s, M) };
}
export {
  at as analyzePcm,
  $ as infiniteGraph
};
