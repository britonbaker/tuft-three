// Fiber / landscapes · Three.js r188 + WebGPU
// Includes the Tuft renderer, dye and yarn recipe. Keep your camera, lights and render loop.
// import attach from './landscapes.mjs'
// 
// await renderer.init()
// const rug = await attach(scene, { renderer })
// 
// // When removing the material
// // rug.dispose()
export const selection = {
  "id": "landscapes",
  "format": "rug",
  "fiber": "wool"
};
/*
MIT License

Copyright (c) 2026 Briton Baker

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

The library in src/ is our own work under the MIT License (LICENSE). It needs
three.js (MIT), which you install yourself.

The demo and the examples also carry these, each under its own terms:

examples/head/bust-mesh.mjs
  Baked from the GNM Body template, Copyright Google LLC, Apache License 2.0.
  https://github.com/google/GNM
  Changed: cropped to a bust, cuts closed. Licence: examples/head/bust-mesh.LICENSE

demo/assets/AlloVariable.woff2, demo/assets/AlloUI.woff2
  AlloUI is a Latin subset for the gallery with a reduced weight range.
  Allo, SIL Open Font License 1.1. Licence: demo/assets/OFL.txt

demo/assets/park-2.bin
  Drawn from map data (c) OpenStreetMap contributors, made available under the
  Open Database License 1.0, and shared under the same licence.
  https://www.openstreetmap.org/copyright
  https://opendatacommons.org/licenses/odbl/1-0/

demo/assets/carpet-landscapes.bin, carpet-fame.bin
  Knot charts made from photographs by The Metropolitan Museum of Art, public
  domain. The carpets are in the Louvre.

demo/assets/carpet-ardabil.bin
  Knot chart made from the Google Art Project photograph of the Ardabil carpet,
  public domain, by way of Wikimedia Commons.

The rug designs Squares, Grid and the heart in demo/ are Baker Hill Design's.
The MIT License covers the code that draws them, not the designs.

*/

// demo/floor.mjs
import { Color as Color10, DataTexture as DataTexture2, MeshStandardNodeMaterial as MeshStandardNodeMaterial2, LinearMipmapLinearFilter, LinearFilter as LinearFilter5, RepeatWrapping } from "three/webgpu";
import { positionWorld as positionWorld2, texture as texture2, vec2 as vec23 } from "three/tsl";

// src/carpet.mjs
import * as THREE12 from "three/webgpu";

// src/gpu/strands.mjs
import * as THREE9 from "three/webgpu";

// src/strand-groom.mjs
import * as THREE2 from "three/webgpu";

// src/fibres.mjs
var yarnFibres = Object.freeze({
  acrylic: { color: "#6689ad", plies: 2, fuzz: 1, packing: 1, sheen: 1, twist: 0.105 },
  cotton: { color: "#bc5033", plies: 3, fuzz: 0.32, packing: 0.89, sheen: 1.28, twist: 0.132 },
  wool: { color: "#789064", plies: 2, fuzz: 1.68, packing: 1.035, sheen: 0.24, twist: 0.091 }
});

// src/rope-styles.mjs
var ropeStyles = Object.freeze({
  loc: { plies: 0, twist: 0.2, lump: 0.2, kink: 0.3, root: 0.74, tip: 0.5, comb: 0.34, hairs: [7, 30, 92], relief: 0.85, shells: 0.42, fuzz: 640, loft: 0.7, frizz: 1, gloss: 0.62, wrap: 0.08, bleach: 0.55, slope: 0.3, cut: 0 },
  // braid: lateral travel, rise, half width and half depth of a ply, in radii.
  braid: { braid: [0.66, 0.315, 0.458, 0.32], plies: 3, twist: 1.04, lump: 0, kink: 0.04, root: 0.72, tip: 0.23, comb: 0.92, hairs: [6, 18, 48], relief: 0.85, shells: 0, fuzz: 360, loft: 0.31, frizz: 0.55, gloss: 0.55, wrap: 0, bleach: 0.22, slope: 0.025, cut: 0 },
  twist: { plies: 2, twist: 1.02, lump: 0.09, kink: 0.12, root: 0.8, tip: 0.62, comb: 0.5, hairs: [10, 30, 80], relief: 0.8, shells: 0.45, fuzz: 300, loft: 0.5, frizz: 0.8, gloss: 0.55, wrap: 0.05, bleach: 0.3, slope: 0.3, cut: 0 },
  chunky: { plies: 0, twist: 0.3, lump: 0.12, kink: 0.12, root: 0.6, tip: 0.3, comb: 0.82, hairs: [5, 17, 60], relief: 1.25, shells: 0.2, fuzz: 120, loft: 0.35, frizz: 0.5, gloss: 0.7, wrap: 0.16, bleach: 0.75, slope: 0.75, cut: 0 },
  yarn: { plies: 2, tpi: 3, lump: 0.13, kink: 0.3, root: 0.86, tip: 0.24, comb: 0.66, hairs: [8, 24, 56], relief: 1, shells: 0.6, fuzz: 230, loft: 0.75, frizz: 0.7, gloss: 0.3, wrap: 0, bleach: 0, slope: -0.4, cut: 1 },
  pile: { plies: 2, tpi: 3.8, lump: 0.12, kink: 0.04, root: 0.8, tip: 1.1, comb: 0.8, hairs: [8, 22, 44], relief: 1, shells: 0.55, fuzz: 130, loft: 0.6, frizz: 0.45, gloss: 0.34, wrap: 0, bleach: 0, slope: -0.4, cut: 1 }
});

// src/passes.mjs
import * as THREE from "three/webgpu";
var clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
var ease = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var mix = (a, b, t) => a + (b - a) * t;
var V = (a) => new THREE.Vector3(...a);
var passDefaults = Object.freeze({
  vacuum: Object.freeze({ amount: 0, width: 0.16, angle: 90, wander: 1 }),
  traffic: Object.freeze({ amount: 0, width: 0.42, across: 0, map: null }),
  wear: Object.freeze({ amount: 0, scale: 0.28, dirt: 0.5, fade: 0.5 })
});
function resolvePasses(o = {}) {
  const out = {};
  for (const k in passDefaults) {
    const v = o[k] ?? 0, given = typeof v === "number" ? { amount: v } : v === true ? { amount: 1 } : v || {};
    if (typeof given !== "object") throw TypeError("Give " + k + " a share from 0 to 1 or an object");
    for (const n in given) if (!(n in passDefaults[k])) throw RangeError("Unknown " + k + " setting " + n + ". Use " + Object.keys(passDefaults[k]).join(", "));
    out[k] = { ...passDefaults[k], ...Object.keys(given).length && given.amount === void 0 ? { amount: 1 } : {}, ...given };
    for (const n in out[k]) if (n !== "map" && !Number.isFinite(out[k][n])) throw RangeError("Expected a finite " + k + " " + n);
    out[k].amount = clamp(out[k].amount);
    for (const n of ["width", "scale"]) if (out[k][n] !== void 0 && !(out[k][n] > 0)) throw RangeError("Expected a positive " + k + " " + n);
  }
  return out;
}
var hash = (i, j, k) => {
  let h = Math.imul(i, 73856093) ^ Math.imul(j, 19349663) ^ Math.imul(k, 83492791);
  h = Math.imul(h ^ h >>> 13, 1540483477);
  return ((h ^ h >>> 15) >>> 0) / 4294967296;
};
function noise(x, y, seed) {
  const i = Math.floor(x), j = Math.floor(y);
  let u = x - i, v = y - j;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  return mix(mix(hash(i, j, seed), hash(i + 1, j, seed), u), mix(hash(i, j + 1, seed), hash(i + 1, j + 1, seed), u), v);
}
var patches = (x, y, seed) => clamp((0.45 * noise(x, y, seed) + 0.32 * noise(2 * x, 2 * y, seed + 1) + 0.16 * noise(4 * x, 4 * y, seed + 2) + 0.07 * noise(16 * x, 16 * y, seed + 3) - 0.29) * 2.3);
function surveyRoots(roots, down) {
  const up = down.clone().negate().normalize(), n = roots.length;
  const e1 = Math.abs(up.x) < 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1);
  e1.addScaledVector(up, -e1.dot(up)).normalize();
  const e2 = new THREE.Vector3().crossVectors(e1, up).normalize();
  let aa = 0, bb = 0, ab = 0;
  const lo = [1e9, 1e9], hi = [-1e9, -1e9], P = roots.map((r) => V(r.p)), N2 = roots.map((r) => V(r.n));
  for (let i = 0; i < n; i++) {
    const a = N2[i].dot(e1), b = N2[i].dot(e2), x = P[i].dot(e1), y = P[i].dot(e2);
    aa += a * a;
    bb += b * b;
    ab += a * b;
    lo[0] = Math.min(lo[0], x);
    hi[0] = Math.max(hi[0], x);
    lo[1] = Math.min(lo[1], y);
    hi[1] = Math.max(hi[1], y);
  }
  let walk;
  if ((aa + bb) / n > 0.02) {
    const t = 0.5 * Math.atan2(2 * ab, aa - bb);
    walk = e1.clone().multiplyScalar(Math.cos(t)).addScaledVector(e2, Math.sin(t));
  } else walk = (hi[0] - lo[0] >= hi[1] - lo[1] ? e1 : e2).clone();
  const side = new THREE.Vector3().crossVectors(up, walk).normalize();
  let s0 = 1e9, s1 = -1e9;
  for (const p of P) {
    const s = p.dot(side);
    s0 = Math.min(s0, s);
    s1 = Math.max(s1, s);
  }
  const cell = 0.03, cells = /* @__PURE__ */ new Map(), key = (x, y, z) => x + "," + y + "," + z;
  const steps = (aa + bb) / n > 0.02;
  if (steps) for (let i = 0; i < n; i++) {
    if (N2[i].dot(up) > 0.5) continue;
    const k = key(...P[i].toArray().map((v) => Math.floor(v / cell)));
    if (!cells.has(k)) cells.set(k, []);
    const c = cells.get(k);
    if (c.length < 6) c.push(P[i]);
  }
  const crease = (i) => {
    if (!steps) return 1;
    const c = P[i].toArray().map((v) => Math.floor(v / cell));
    let near = 0.06;
    for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) for (let z = -2; z <= 2; z++) {
      const l = cells.get(key(c[0] + x, c[1] + y, c[2] + z));
      if (l) {
        for (const q of l) if ((q.x - P[i].x) * up.x + (q.y - P[i].y) * up.y + (q.z - P[i].z) * up.z > 4e-3) near = Math.min(near, q.distanceTo(P[i]));
      }
    }
    return ease(0.012, 0.055, near);
  };
  const at2 = roots.map((r, i) => {
    const level = N2[i].dot(up);
    return {
      x: P[i].dot(e1),
      y: P[i].dot(e2),
      s: P[i].dot(side) - (s0 + s1) / 2,
      w: P[i].dot(walk),
      h: P[i].dot(up),
      level,
      // The rounded nose of a step takes the whole weight on its edge.
      nose: steps && level > 0.12 && level < 0.985 ? 1 : 0,
      crease: level > 0.12 ? crease(i) : 0
    };
  });
  return { at: at2, e1, e2, walk, side, up, steps, half: (s1 - s0) / 2 };
}
function passAt(survey, passes, root, i, seed) {
  const out = { comb: null, lay: 0, length: 1, stiffness: 1, clump: 0, press: 0, wear: 0, dirt: 0, fade: 0 };
  if (!survey) return out;
  const { vacuum: v, traffic: t, wear: w } = passes, a = survey.at[i];
  const push = (dir, by) => {
    (out.comb ??= new THREE.Vector3()).addScaledVector(dir, by);
  };
  if (v.amount > 0) {
    const r = v.angle * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), x = (a.x * -s + a.y * c) / v.width, y = (a.x * c + a.y * s) / v.width;
    const row = x + v.wander * (0.055 * Math.sin(y * 0.9 + 1) + 0.035 * Math.sin(y * 2.3 + x * 0.4)), seam = Math.sin(row * Math.PI);
    const even = 1 - v.wander * (0.16 - 0.1 * Math.sin(y * 0.87 + row) - 0.06 * Math.sin(x * 4.2 - y * 2.1));
    const by = v.amount * ease(0.6, 0.95, a.level) * ease(0, 0.3, Math.abs(seam)) * even;
    push(survey.e1.clone().multiplyScalar(c).addScaledVector(survey.e2, s), Math.sign(seam) * by);
    out.lay = by * 0.52;
  }
  if (t.amount > 0) {
    let f;
    if (t.map) f = clamp(+t.map(root, i) || 0);
    else {
      const s = a.s - t.across, half = Math.min(t.width / 2, survey.half * 0.7), foot = half * 0.42;
      const lane = Math.max(Math.exp(-(((s - foot) / (half * 0.62)) ** 2)), Math.exp(-(((s + foot) / (half * 0.62)) ** 2)));
      const falls = 0.72 + 0.6 * noise(a.w / 0.11 + 7, s / 0.09, seed + 31) - 0.24 * noise(a.w / 0.035, s / 0.035, seed + 37);
      f = clamp(lane * falls * ease(0.1, 0.6, a.level) * a.crease * (1 + 0.45 * a.nose));
    }
    f *= t.amount;
    const h = 6.2832 * noise(a.w / 0.07, a.s / 0.07, seed + 41);
    if (out.comb) out.comb.multiplyScalar(1 - f);
    push(survey.walk, (survey.steps ? 1 : 0.55) * f);
    push(survey.walk, 0.6 * f * Math.cos(h));
    push(survey.side, 0.7 * f * Math.sin(h));
    out.lay = mix(out.lay, 0.97, f);
    out.length *= 1 - 0.4 * f;
    out.stiffness *= 1 - 0.35 * f;
    out.clump = 0.5 * f;
    out.press = f;
    out.wear = 0.7 * f;
    out.dirt = 0.32 * f;
    out.fade = 0.62 * f;
  }
  if (w.amount > 0) {
    const g = a.level * 0.5 + 0.5, x = a.x / w.scale + 3.1, y = (a.y + a.h) / w.scale + 1.7;
    const f = w.amount * clamp(patches(x, y, seed + 51) * 0.85 * (0.6 + 0.4 * g) + 0.15 + 0.5 * out.press), own = hash(i, seed, 59);
    out.length *= 1 - 0.61 * f * (0.55 + 0.6 * own);
    out.stiffness *= 1 - 0.4 * f;
    out.clump = Math.max(out.clump, 0.5 * f);
    const h = 6.2832 * own;
    push(survey.walk, 0.35 * f * Math.cos(h));
    push(survey.side, 0.35 * f * Math.sin(h));
    out.lay = Math.max(out.lay, 0.42 * f * own);
    out.wear = Math.max(out.wear, f);
    out.fade = Math.max(out.fade, w.fade * f);
    out.dirt = Math.max(out.dirt, w.dirt * w.amount * ease(0.25, 0.75, patches(x * 0.8 + 9, y * 0.8, seed + 61)));
  }
  return out;
}
var DIRT = new THREE.Color("#5a4a3a");
function ageDye(dye, change) {
  if (change.fade > 0) {
    const g = 0.3 * dye.r + 0.55 * dye.g + 0.15 * dye.b, k = 0.6 * change.fade;
    dye.setRGB(mix(dye.r, g * 1.12 + 0.03, k), mix(dye.g, g * 1.08 + 0.028, k), mix(dye.b, g + 0.02, k));
  }
  if (change.dirt > 0) {
    const k = 0.95 * change.dirt;
    dye.setRGB(dye.r * mix(1, 0.35 + DIRT.r, k), dye.g * mix(1, 0.35 + DIRT.g, k), dye.b * mix(1, 0.3 + DIRT.b, k)).lerp(DIRT, 0.34 * change.dirt);
  }
  return dye;
}

// src/strand-groom.mjs
var SPHERES = 16;
var BOXES = 32;
var CONTACTS = 1024;
var TAU = 2 * Math.PI;
var clamp2 = (v, a, b) => Math.max(a, Math.min(b, v));
var strandPresets = Object.freeze({
  // A folded blade on the same physical centrelines as pile and hair.
  grass: {
    look: "blade",
    layout: "rows",
    length: 0.052,
    radius: 152e-5,
    spacing: 47e-4,
    wander: 0.7,
    segments: 5,
    stiffness: 0.91,
    lift: 0.71,
    clump: 0.28,
    clumpSize: 0.019,
    lean: 0.28,
    gravity: 0,
    vary: 0.31,
    girth: 0.12,
    color: "#60862d",
    wind: 0,
    inertia: 0,
    collide: false,
    rod: false,
    sleep: 0.05
  },
  // Cut pile, two legs a stitch in rows, short, dense and upright, sheared flat.
  plush: { look: "rope", style: "pile", layout: "rows", length: 0.013, spacing: 31e-4, legs: 1, radius: 16e-4, segments: 6, stiffness: 0.9, lift: 1, clump: 0.05, fibre: "acrylic", damping: 0.08, vary: 0.03, girth: 0.2 },
  // Long pile that falls over on itself.
  shag: { look: "rope", style: "yarn", layout: "rows", length: 0.04, spacing: 47e-4, legs: 2, radius: 145e-5, segments: 8, stiffness: 0.8, lift: 0.76, clump: 0.5, fibre: "wool", damping: 0.05, friction: 0.9, pressure: 0.2, contact: 0, vary: 0.12, curl: 16e-4, curlLength: 0.02, girth: 0.14 },
  // Locs: matted, each with its own lumps, turns and wraps. They touch.
  locs: { look: "rope", style: "loc", layout: "scatter", length: 0.25, density: 7e3, radius: 46e-4, segments: 20, stiffness: 0.25, lift: 0.42, clump: 0, damping: 0.012, rate: 240, steps: 8, vary: 0.2, root: 0.014, curl: 4e-3, curlLength: 0.12, girth: 0.24, color: "#3b2d26" },
  // Box braids. For parted hair give one root per scalp section.
  braids: { look: "rope", style: "braid", layout: "scatter", length: 0.26, density: 3900, radius: 56e-4, segments: 24, stiffness: 0.21, lift: 0.38, clump: 0, damping: 0.012, rate: 240, steps: 8, vary: 0.12, root: 0.012, curl: 2e-3, curlLength: 0.12, girth: 0.08, color: "#40261c" },
  // Two-strand twists.
  twists: { look: "rope", style: "twist", layout: "scatter", length: 0.21, density: 7600, radius: 44e-4, segments: 20, stiffness: 0.18, lift: 0.38, clump: 0, damping: 0.012, rate: 240, steps: 8, vary: 0.14, root: 0.012, curl: 3e-3, curlLength: 0.1, girth: 0.12, color: "#2b1d17" },
  // Big sculpted locs, for a drawn character.
  chunky: { look: "rope", style: "chunky", layout: "scatter", length: 0.25, density: 2100, radius: 98e-4, segments: 18, stiffness: 0.28, lift: 0.55, clump: 0, damping: 0.012, rate: 240, steps: 8, vary: 0.2, root: 0.02, curl: 8e-3, curlLength: 0.16, girth: 0.2, color: "#8a1f3a" },
  fur: { look: "hair", layout: "scatter", length: 0.022, density: 22e4, radius: 9e-5, segments: 8, stiffness: 0.55, lift: 0.45, clump: 0.35, damping: 0.04, vary: 0.12, root: 4e-3 },
  hair: { look: "hair", layout: "scatter", length: 0.2, density: 45e4, radius: 8e-5, segments: 16, stiffness: 0.14, lift: 0.3, clump: 0.4, damping: 0.025, vary: 0.1, root: 0.012, crowd: 2.5, pressure: 0.6, contact: 4, memory: 0 }
});
function mulberry(seed) {
  return () => {
    seed = seed + 1831565813 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var hashOf = (i, j, k) => {
  let h = Math.imul(i, 73856093) ^ Math.imul(j, 19349663) ^ Math.imul(k, 83492791);
  h = Math.imul(h ^ h >>> 13, 1540483477);
  return ((h ^ h >>> 15) >>> 0) / 4294967296;
};
var hash2 = hashOf;
function triangles(geometry2, toGroom) {
  const g = geometry2.index ? geometry2.toNonIndexed() : geometry2.clone();
  if (!g.attributes.normal) g.computeVertexNormals();
  const P = g.attributes.position, N2 = g.attributes.normal, U2 = g.attributes.uv;
  const nm = new THREE2.Matrix3().getNormalMatrix(toGroom), tris = [], v = new THREE2.Vector3();
  for (let i = 0; i + 2 < P.count; i += 3) {
    const t = { p: [], n: [], uv: U2 ? [] : null };
    for (let k = 0; k < 3; k++) {
      t.p.push(v.fromBufferAttribute(P, i + k).applyMatrix4(toGroom).toArray());
      t.n.push(v.fromBufferAttribute(N2, i + k).applyMatrix3(nm).normalize().toArray());
      if (U2) t.uv.push([U2.getX(i + k), U2.getY(i + k)]);
    }
    const [a, b, c] = t.p, e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    t.area = 0.5 * Math.hypot(...cr);
    if (!(t.area > 1e-14)) continue;
    t.e1 = e1;
    t.e2 = e2;
    if (U2) {
      const [u0, u1, u2] = t.uv, du1 = u1[0] - u0[0], dv1 = u1[1] - u0[1], du2 = u2[0] - u0[0], dv2 = u2[1] - u0[1], det = du1 * dv2 - du2 * dv1;
      if (Math.abs(det) > 1e-14) {
        t.det = det;
        t.du = [0, 1, 2].map((k) => (e1[k] * dv2 - e2[k] * dv1) / det);
        t.dv = [0, 1, 2].map((k) => (e2[k] * du1 - e1[k] * du2) / det);
      }
    }
    tris.push(t);
  }
  g.dispose();
  return tris;
}
function blend([a, b, c], l1, l2) {
  const l0 = 1 - l1 - l2;
  return [l0 * a[0] + l1 * b[0] + l2 * c[0], l0 * a[1] + l1 * b[1] + l2 * c[1], l0 * a[2] + l1 * b[2] + l2 * c[2]];
}
function at(t, l1, l2) {
  const l0 = 1 - l1 - l2, n = blend(t.n, l1, l2), nl = Math.hypot(n[0], n[1], n[2]) || 1;
  return {
    p: blend(t.p, l1, l2),
    n: [n[0] / nl, n[1] / nl, n[2] / nl],
    uv: t.uv ? [l0 * t.uv[0][0] + l1 * t.uv[1][0] + l2 * t.uv[2][0], l0 * t.uv[0][1] + l1 * t.uv[1][1] + l2 * t.uv[2][1]] : null,
    tan: t.du ? t.du.slice() : t.e1.slice()
  };
}
function rowRoots(tris, spacing, legs, rnd3, across = spacing, wander = 0, abreast = 1, lot = 0) {
  const hash22 = lot ? (i, j, k) => hashOf(i + 1009 * lot, j - 613 * lot, k) : hashOf;
  let su = 0, sv = 0, w = 0;
  for (const t of tris) if (t.du) {
    su += Math.hypot(...t.du) * t.area;
    sv += Math.hypot(...t.dv) * t.area;
    w += t.area;
  }
  if (!w) throw RangeError("Rows need a surface with uv coordinates. Use layout scatter");
  su /= w;
  sv /= w;
  const ease4 = (t) => t * t * (3 - 2 * t), weave2 = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), u = ease4(x - i), v = ease4(y - j);
    return 2 * ((hash22(i, j, 3) * (1 - u) + hash22(i + 1, j, 3) * u) * (1 - v) + (hash22(i, j + 1, 3) * (1 - u) + hash22(i + 1, j + 1, 3) * u) * v) - 1;
  };
  const Du = spacing / su, Dv = across / sv, roots = [], seen = /* @__PURE__ */ new Set();
  for (const t of tris) {
    if (!t.du) continue;
    const us = t.uv.map((q) => q[0]), vs = t.uv.map((q) => q[1]);
    const i0 = Math.ceil(Math.min(...us) / Du - 1), i1 = Math.floor(Math.max(...us) / Du), j0 = Math.ceil(Math.min(...vs) / Dv - 1), j1 = Math.floor(Math.max(...vs) / Dv);
    const [u0, v0] = t.uv[0], du1 = t.uv[1][0] - u0, dv1 = t.uv[1][1] - v0, du2 = t.uv[2][0] - u0, dv2 = t.uv[2][1] - v0;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const key = i + "," + j;
      if (seen.has(key)) continue;
      const u = (i + 0.5 + 0.22 * (hash22(i, j, 1) - 0.5)) * Du, v = (j + 0.5 + 0.3 * spacing / across * (hash22(i, j, 2) - 0.5) + (wander ? wander * (weave2(i / 6, j / 2.2) + 0.5 * weave2(i / 2.6 + 40, j * 0.7)) : 0)) * Dv;
      const a = u - u0, b = v - v0, l1 = (a * dv2 - du2 * b) / t.det, l2 = (du1 * b - a * dv1) / t.det;
      if (l1 < -1e-9 || l2 < -1e-9 || l1 + l2 > 1 + 1e-9) continue;
      seen.add(key);
      const r = at(t, l1, l2);
      if (legs === 2) for (const side of [-1, 1]) {
        const tl = Math.hypot(...r.tan) || 1;
        roots.push({ ...r, p: r.p.map((x, k) => x + side * 0.24 * spacing * r.tan[k] / tl), side, stitch: [i, j] });
      }
      else if (abreast > 1) {
        const tl = Math.hypot(...r.tan) || 1, T = r.tan.map((x) => x / tl), B2 = [r.n[1] * T[2] - r.n[2] * T[1], r.n[2] * T[0] - r.n[0] * T[2], r.n[0] * T[1] - r.n[1] * T[0]], a2 = 1.3 + 1.3 * (hash22(i, j, 5) - 0.5), c = Math.cos(a2), s = Math.sin(a2);
        for (let q = 0; q < abreast; q++) {
          const o = ((q + 0.5) / abreast - 0.5) * across * (0.88 + 0.14 * hash22(i, j, 6 + q)), g = 0.24 * spacing * (hash22(i, j, 16 + q) - 0.5);
          roots.push({ ...r, p: r.p.map((x, k) => x + (o * c + g) * T[k] + o * s * B2[k]), uv: [r.uv[0] + (o * c + g) / su, r.uv[1] + o * s / sv], side: 0, stitch: [i * abreast + q, j] });
        }
      } else roots.push({ ...r, side: 0, stitch: [i, j] });
    }
  }
  return roots;
}
function linedRoots(tris, places2, rows2, spacing) {
  const cell = spacing, kept = /* @__PURE__ */ new Map(), key = (x, y, z) => ((x + 65536) * 131072 + y + 65536) * 131072 + z + 65536, out = [];
  const near = (p, r) => {
    const c = p.map((x) => Math.floor(x / cell));
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) for (const q of kept.get(key(c[0] + x, c[1] + y, c[2] + z)) ?? []) if ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2 < r * r) return true;
    return false;
  };
  const keep = (r) => {
    const k = key(...r.p.map((x) => Math.floor(x / cell)));
    if (!kept.has(k)) kept.set(k, []);
    kept.get(k).push(r.p);
    out.push(r);
  };
  for (const r of givenRoots(tris, places2)) if (!near(r.p, 0.72 * spacing)) {
    r.stitch = [Math.round(r.p[0] / spacing), Math.round(r.p[1] / spacing)];
    r.side = 0;
    keep(r);
  }
  return out.concat(rows2.filter((r) => !near(r.p, 0.66 * spacing)));
}
function scatterRoots(tris, count, rnd3) {
  let total = 0;
  const cum = tris.map((t) => total += t.area);
  const r = 0.72 * Math.sqrt(total / count), cell = r, roots = [];
  const mask = (1 << Math.min(22, Math.max(8, Math.ceil(Math.log2(count)) + 1))) - 1, head = new Int32Array(mask + 1).fill(-1), next = [], placed = [];
  const slot = (x, y, z) => {
    const h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791);
    return (h ^ h >>> 15) & mask;
  };
  const near = (p) => {
    const cx = Math.floor(p[0] / cell), cy = Math.floor(p[1] / cell), cz = Math.floor(p[2] / cell);
    for (let x = cx - 1; x <= cx + 1; x++) for (let y = cy - 1; y <= cy + 1; y++) for (let z = cz - 1; z <= cz + 1; z++) {
      for (let e = head[slot(x, y, z)]; e >= 0; e = next[e]) {
        const a = placed[3 * e] - p[0], b = placed[3 * e + 1] - p[1], c = placed[3 * e + 2] - p[2];
        if (a ** 2 + b ** 2 + c ** 2 < r * r) return true;
      }
    }
    return false;
  };
  const dart = count <= 4e5;
  for (let tries = 0; roots.length < count && tries < 30 * count; tries++) {
    const x = rnd3() * total;
    let lo = 0, hi = cum.length - 1;
    while (lo < hi) {
      const m = lo + hi >> 1;
      if (cum[m] < x) lo = m + 1;
      else hi = m;
    }
    const t = tris[lo];
    let a = rnd3(), b = rnd3();
    if (a + b > 1) {
      a = 1 - a;
      b = 1 - b;
    }
    const w = blend(t.p, a, b);
    if (dart && near(w)) continue;
    const q = at(t, a, b), k = slot(Math.floor(w[0] / cell), Math.floor(w[1] / cell), Math.floor(w[2] / cell));
    next.push(head[k]);
    head[k] = roots.length;
    placed.push(w[0], w[1], w[2]);
    roots.push({ ...q, side: 0 });
  }
  return roots;
}
var V2 = (a) => new THREE2.Vector3(...a);
function givenRoots(tris, places2) {
  if (places2[0]?.n) return places2.map((r, from) => ({ uv: null, tan: [r.n[1], r.n[2], r.n[0]], ...r, side: 0, from }));
  const T = new THREE2.Triangle(), q = new THREE2.Vector3(), w = new THREE2.Vector3(), ball = tris.map((t) => {
    const c = [0, 1, 2].map((k) => (t.p[0][k] + t.p[1][k] + t.p[2][k]) / 3);
    return [c, Math.max(...t.p.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])))];
  });
  return places2.map((place2, from) => {
    const p = place2.toArray ? place2.clone() : V2(place2);
    let far = Infinity, best = null;
    tris.forEach((t, i) => {
      const [c, r] = ball[i];
      if (Math.hypot(p.x - c[0], p.y - c[1], p.z - c[2]) - r > far) return;
      T.set(V2(t.p[0]), V2(t.p[1]), V2(t.p[2]));
      T.closestPointToPoint(p, q);
      const d = q.distanceTo(p);
      if (d < far) {
        far = d;
        T.getBarycoord(q, w);
        best = [t, w.y, w.z];
      }
    });
    return { ...at(...best), side: 0, from };
  });
}
function groomStrand(root, o, down, rnd3, clumpAt, change) {
  const n = V2(root.n), S = o.segments, lift = o.lift * (1 - change.lay), clump = Math.min(1, o.clump + change.clump);
  let t = V2(root.tan);
  t.addScaledVector(n, -t.dot(n));
  if (t.lengthSq() < 1e-12) t.set(n.y, n.z, n.x).addScaledVector(n, -(n.y * n.x + n.z * n.y + n.x * n.z));
  t.normalize();
  const b = new THREE2.Vector3().crossVectors(n, t);
  let comb;
  if (typeof o.comb === "function") {
    comb = V2(o.comb(root));
    comb.addScaledVector(n, -comb.dot(n));
  } else if (o.comb === "down" || o.comb === void 0 && o.look !== "yarn" && o.layout !== "rows") comb = down.clone().addScaledVector(n, -down.dot(n));
  else if (o.comb && o.comb !== "random") comb = V2(Array.isArray(o.comb) ? o.comb : [o.comb.x, o.comb.y, o.comb.z]).addScaledVector(n, -V2(Array.isArray(o.comb) ? o.comb : [o.comb.x, o.comb.y, o.comb.z]).dot(n));
  if (!comb || comb.lengthSq() < 0.04) {
    const a2 = TAU * rnd3();
    comb = t.clone().multiplyScalar(Math.cos(a2)).addScaledVector(b, Math.sin(a2));
  }
  comb.normalize();
  if (change.comb) {
    const by = change.comb.clone().addScaledVector(n, -change.comb.dot(n)), k = Math.min(1, by.length() * 1.6);
    if (k > 1e-4) comb.lerp(by.normalize(), k).normalize();
  }
  const len = o.length * (1 + o.vary * (2 * rnd3() - 1)) * change.length, L = len / S;
  const a = TAU * rnd3(), wander = t.clone().multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a));
  const lean = root.side ? t.clone().multiplyScalar(root.side * (0.02 + 0.1 * rnd3()) * o.spacing / len).addScaledVector(b, (root.side * 0.25 + (rnd3() - 0.5) * 0.24) * o.spacing / len) : wander.multiplyScalar((o.lean ?? 0.12) * rnd3());
  const pts = [V2(root.p)], dir = new THREE2.Vector3(), held = new Float32Array(S + 1);
  const curlPhase = TAU * rnd3(), curlTurns = o.curl > 0 ? o.curlTurns ?? len / (o.curlLength ?? 0.03) : 0;
  for (let k = 1; k <= S; k++) {
    const way = change.path?.(pts[k - 1], (k - 1) * L, L);
    if (way) {
      dir.set(way[0], way[1], way[2]).normalize();
      held[k] = way[3] ?? 1;
      pts.push(pts[k - 1].clone().addScaledVector(dir, L));
      continue;
    }
    const u = (k - 0.5) / S, th = (1 - lift) * 0.5 * Math.PI * (0.28 + 0.72 * Math.sqrt(u));
    dir.copy(n).multiplyScalar(Math.cos(th)).addScaledVector(comb, Math.sin(th)).addScaledVector(lean, 1.5 * Math.sqrt(u)).normalize();
    pts.push(pts[k - 1].clone().addScaledVector(dir, L));
  }
  if (curlTurns > 0 || clump > 0) {
    const cc = clump > 0 ? clumpAt(root.p) : null;
    for (let k = 1; k <= S; k++) {
      const u = k / S, p = pts[k];
      if (curlTurns > 0) {
        const ph = curlPhase + TAU * curlTurns * u, r = o.curl * Math.min(1, 4 * u) * (1 - 0.75 * held[k]);
        const e1 = t, e2 = b;
        p.addScaledVector(e1, r * Math.cos(ph)).addScaledVector(e2, r * Math.sin(ph));
      }
      if (cc) {
        const toward = cc.clone().sub(V2(root.p));
        toward.addScaledVector(n, -toward.dot(n));
        p.addScaledVector(toward, 0.8 * clump * u ** 1.5);
      }
    }
    for (let k = 1; k <= S; k++) {
      const d = pts[k].clone().sub(pts[k - 1]).normalize();
      pts[k].copy(pts[k - 1]).addScaledVector(d, L);
    }
  }
  return { pts, L, len, tan: t, held };
}
function clumps(size, seed) {
  return (p) => {
    const cx = Math.floor(p[0] / size), cy = Math.floor(p[1] / size), cz = Math.floor(p[2] / size);
    let best = null, bd = Infinity;
    for (let x = cx - 1; x <= cx + 1; x++) for (let y = cy - 1; y <= cy + 1; y++) for (let z = cz - 1; z <= cz + 1; z++) {
      const c = [(x + 0.1 + 0.8 * hash2(x, y, z + seed)) * size, (y + 0.1 + 0.8 * hash2(x + seed, y, z)) * size, (z + 0.1 + 0.8 * hash2(x, y + seed, z)) * size];
      const d = (c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 + (c[2] - p[2]) ** 2;
      if (d < bd) {
        bd = d;
        best = c;
      }
    }
    return V2(best);
  };
}
var empty;
var noField = () => {
  if (!empty) {
    empty = new THREE2.Data3DTexture(new Float32Array([1]), 1, 1, 1);
    empty.format = THREE2.RedFormat;
    empty.type = THREE2.FloatType;
    empty.needsUpdate = true;
  }
  return empty;
};
function prepare(options = {}, wide = 0, packedOnly = false) {
  const preset = strandPresets[options.preset ?? "plush"];
  if (!preset) throw RangeError("Unknown preset. Use " + Object.keys(strandPresets).join(", "));
  const o = {
    collide: true,
    gravity: 9.81,
    rate: 120,
    steps: 4,
    colliders: [],
    floor: null,
    seed: 1,
    inertia: 1,
    pressure: 0.3,
    memory: 0.9,
    drag: 0.06,
    contact: 1,
    sleep: 3,
    ftl: 0.9,
    friction: 0.55,
    clumpSize: 85e-4,
    unit: 1,
    auto: true,
    shadows: true,
    maxStrands: 4e5,
    ...preset,
    ...options
  };
  const surface = o.surface;
  if (!surface?.isMesh || !surface.geometry?.attributes?.position) throw TypeError("Pass the mesh to grow strands on as surface");
  for (const k of ["length", "radius", "segments", "stiffness", "lift"]) if (!Number.isFinite(o[k])) throw RangeError("Expected a finite " + k);
  if (o.length <= 0 || o.radius <= 0 || !Number.isInteger(o.segments) || o.segments < 2 || o.segments > 48) throw RangeError("Use a positive length and radius and 2 to 48 segments");
  if (!["yarn", "rope", "hair", "blade"].includes(o.look)) throw RangeError("Use the yarn, rope, hair or blade look");
  if (o.look === "rope" && !ropeStyles[o.style ??= "loc"]) throw RangeError("Unknown style. Use " + Object.keys(ropeStyles).join(", "));
  if ((o.fibre || o.look === "yarn") && !yarnFibres[o.fibre]) throw RangeError("Unknown fibre");
  if (!(o.unit > 0)) throw RangeError("unit is how many scene units a metre is");
  if (o.unit !== 1 && o.look === "yarn") throw RangeError("The yarn look needs a scene in metres. Use the rope look");
  const U1 = o.unit, rnd3 = mulberry(o.seed * 7919 + 13);
  surface.updateWorldMatrix(true, false);
  const pos0 = new THREE2.Vector3(), quat0 = new THREE2.Quaternion(), scl0 = new THREE2.Vector3();
  surface.matrixWorld.decompose(pos0, quat0, scl0);
  const frame = new THREE2.Matrix4().compose(pos0, quat0, new THREE2.Vector3(U1, U1, U1));
  const toGroom = frame.clone().invert().multiply(surface.matrixWorld);
  if (o.grown) return lay(o.grown);
  const tris = triangles(surface.geometry, toGroom);
  const area = tris.reduce((a, t) => a + t.area, 0);
  let roots;
  if (o.layout === "rows") {
    if (!(o.spacing > 0)) throw RangeError("Rows need a positive spacing");
    roots = rowRoots(tris, o.spacing, o.legs === 2 ? 2 : 1, rnd3, o.across, o.wander, o.abreast, o.lot);
    const lines = typeof o.lines === "function" ? o.lines() : o.lines;
    if (lines?.length) roots = linedRoots(tris, lines, roots, o.spacing);
  } else if (o.roots) {
    roots = givenRoots(tris, o.roots);
    o.spacing = o.spacing ?? Math.sqrt(area / Math.max(1, roots.length));
  } else {
    const count = Math.round(o.count ?? (o.density ?? 1e5) * area);
    if (!(count >= 1)) throw RangeError("Expected at least one strand");
    o.spacing = o.spacing ?? Math.sqrt(area / count);
    roots = scatterRoots(tris, Math.min(count, o.maxStrands), rnd3);
  }
  if (o.where) roots = roots.filter(o.where);
  if (!roots.length) throw RangeError("No strands fit on this surface");
  if (roots.length > o.maxStrands) throw RangeError(roots.length + " strands is over maxStrands (" + o.maxStrands + "). Widen the spacing or raise maxStrands");
  for (let i = roots.length - 1; i > 0; i--) {
    const k = Math.floor(rnd3() * (i + 1));
    [roots[i], roots[k]] = [roots[k], roots[i]];
  }
  const N2 = roots.length, S = o.segments, P = S + 1, K2 = wide ? Math.floor(wide / P) : N2, W = K2 * P, H = Math.ceil(N2 / K2);
  if (wide && H > 16384) throw RangeError("Too many strands for one texture");
  const down = new THREE2.Vector3(0, -1, 0).applyQuaternion(quat0.clone().invert());
  const clumpAt = clumps(o.clumpSize, o.seed);
  const touch = o.look === "rope" && N2 <= CONTACTS && o.touch !== false, rod = o.rod ?? touch;
  const rest = new Float32Array(W * H * 4), aux = new Float32Array(W * H * 4), tint = new THREE2.Color();
  const shapes = [], widths = new Float32Array(N2), bound = new THREE2.Box3();
  const sag = (L) => Math.max(1e-6, o.gravity) / (o.rate * o.rate) / L, dyeOf = typeof o.color === "function" ? o.color : null;
  const groomSeed = o.seed * 104729 + 7;
  let survey;
  let passes = resolvePasses(o), longest = 0;
  function comb() {
    if (!survey && Object.values(passes).some((p) => p.amount > 0)) survey = surveyRoots(roots, down);
    const rnd4 = mulberry(groomSeed), pack = (x) => Math.round(255 * Math.sqrt(clamp2(x, 0, 1)));
    for (let s = 0; s < N2; s++) {
      const r = roots[s], change = passAt(survey, passes, r, s, o.seed);
      const own = o.shape?.(r, s);
      if (own) {
        change.length *= own.length ?? 1;
        change.stiffness *= own.stiffness ?? 1;
        change.lay = 1 - (1 - change.lay) * (1 - clamp2(own.lay ?? 0, 0, 1));
        change.path = own.path;
        change.bare = own.bare;
      }
      const g = groomStrand(r, o, down, rnd4, clumpAt, change), base = 4 * (Math.floor(s / K2) * W + s % K2 * P);
      const droop = 0.05 * 600 ** (1 - clamp2(o.stiffness * change.stiffness, 0, 1));
      longest = Math.max(longest, g.len / change.length);
      tint.set(dyeOf ? dyeOf(r, s) : o.color ?? (o.fibre ? yarnFibres[o.fibre].color : "#4a3426"));
      ageDye(tint, change);
      for (let k = 0; k < P; k++) {
        const p = g.pts[k], i = base + 4 * k, u = k / S;
        rest[i] = p.x;
        rest[i + 1] = p.y;
        rest[i + 2] = p.z;
        rest[i + 3] = k ? g.L : pack(tint.r) + 256 * pack(tint.g) + 65536 * pack(tint.b);
        bound.expandByPoint(p);
        if (k === 0) {
          aux[i] = g.tan.x;
          aux[i + 1] = g.tan.y;
          aux[i + 2] = g.tan.z;
          aux[i + 3] = 1 + (o.girth ? o.girth * (rnd4() + rnd4() + rnd4() - 1.5) / 0.75 : 0);
          widths[s] = o.radius * aux[i + 3];
          continue;
        }
        const give = droop / (S * sag(g.L)) * 3 * (1 - u + 0.5 / S) ** 2;
        aux[i] = Math.max(0.97 * g.held[k], k * g.L <= (o.root ?? 0) + 1e-9 ? Math.max(0.92, 1 / (1 + give)) : 1 / (1 + give));
        aux[i + 1] = clamp2(0.2 * o.stiffness ** 2 * (1 - u) ** 2, 0, 0.5);
        if (rod) {
          const bend2 = droop / S * (3 * (1 - u + 0.5 / S) ** 2 + (o.limp ?? 0.4)), load = (S - k + 1) * Math.max(1e-6, o.gravity) / (o.rate * o.rate);
          aux[i] = load / g.L / Math.max(1e-4, bend2) * Math.max(1 + 40 * g.held[k], k * g.L <= (o.root ?? 0) + 1e-9 ? 12 : 1);
          if (touch) aux[i + 1] = 0;
        }
        if (k === 3) aux[i + 3] = Math.min(1, change.wear) + (wide ? 0 : 2 * Math.round(31 * clamp2(change.bare ?? 0, 0, 1)));
      }
      if (!packedOnly) shapes[s] = g.pts.map((p) => [p.x, p.y, p.z]);
    }
  }
  comb();
  const reach = longest + o.radius * 2;
  const rootBox = new THREE2.Box3(), point = new THREE2.Vector3();
  for (const r of roots) rootBox.expandByPoint(point.fromArray(r.p));
  const rootSphere = rootBox.getBoundingSphere(new THREE2.Sphere());
  bound.expandByScalar(reach);
  return {
    o,
    U1,
    surface,
    frame,
    roots,
    N: N2,
    S,
    P,
    K: K2,
    W,
    H,
    touch,
    rod,
    rest,
    aux,
    shapes,
    widths,
    bound,
    reach,
    rootSphere,
    ...cells(bound),
    get longest() {
      return longest;
    },
    get passes() {
      return passes;
    },
    dial(change = {}) {
      for (const k in change) if (!(k in passes)) throw RangeError("Unknown pass " + k + ". Use " + Object.keys(passes).join(", "));
      const next = { ...passes };
      for (const k in change) next[k] = typeof change[k] === "object" && change[k] ? { ...passes[k], ...change[k] } : { ...passes[k], amount: +change[k] };
      passes = resolvePasses(next);
      comb();
    }
  };
  function lay(g) {
    const { N: N3, rest: rest2, aux: aux2, widths: widths2, longest: longest2, reach: reach2 } = g, S2 = o.segments, P2 = S2 + 1, bound2 = new THREE2.Box3(V2(g.bound.slice(0, 3)), V2(g.bound.slice(3))), roots2 = Array.from({ length: N3 }, (_, i) => ({ p: [g.roots[3 * i], g.roots[3 * i + 1], g.roots[3 * i + 2]], from: g.from[i] }));
    let own = null;
    return {
      o,
      U1,
      surface,
      frame,
      roots: roots2,
      N: N3,
      S: S2,
      P: P2,
      K: N3,
      W: N3 * P2,
      H: 1,
      touch: false,
      rod: !!g.rod,
      rest: rest2,
      aux: aux2,
      shapes: [],
      widths: widths2,
      bound: bound2,
      reach: reach2,
      longest: longest2,
      level: g.level,
      rootSphere: new THREE2.Sphere(V2(g.sphere), g.sphere[3]),
      ...cells(bound2),
      get passes() {
        return own?.passes ?? resolvePasses(o);
      },
      dial(change = {}) {
        const fresh = !own;
        own ??= prepare({ ...options, grown: null }, wide);
        if (!fresh || Object.keys(change).length) own.dial(change);
        rest2.set(own.rest);
        aux2.set(own.aux);
      }
    };
  }
  function cells(bound2) {
    const size = bound2.getSize(new THREE2.Vector3()), budget = o.voxels ?? 1 << 21;
    const voxel = Math.max(o.voxel ?? (o.look === "yarn" ? 1.2 * o.radius : o.look === "rope" ? Math.max(1.6 * o.radius, 0.9 * o.length / o.segments) : Math.max(25e-4, Math.min(o.length / 14, 0.015))), Math.cbrt(size.x * size.y * size.z / budget));
    const dim = new THREE2.Vector3(Math.max(2, Math.ceil(size.x / voxel)), Math.max(2, Math.ceil(size.y / voxel)), Math.max(2, Math.ceil(size.z / voxel)));
    const origin = bound2.min.clone().sub(dim.clone().multiplyScalar(voxel).sub(size).multiplyScalar(0.5));
    return { voxel, dim, origin };
  }
}
function crowdOf({ N: N2, P, dim, origin, voxel }, points, stride = 4) {
  const cells = dim.x * dim.y * dim.z, g = new Float32Array(cells), X2 = dim.x, XY = dim.x * dim.y, inv = 1 / voxel, out = new Float32Array(N2 * P);
  const visit = (i, f) => {
    const x = (points[i * stride] - origin.x) * inv - 0.5, y = (points[i * stride + 1] - origin.y) * inv - 0.5, z = (points[i * stride + 2] - origin.z) * inv - 0.5, bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
    for (let k = 0; k < 8; k++) {
      const a = k & 1, b = k >> 1 & 1, c = k >> 2, ix = bx + a, iy = by + b, iz = bz + c;
      f(ix, iy, iz, (a ? x - bx : 1 - x + bx) * (b ? y - by : 1 - y + by) * (c ? z - bz : 1 - z + bz));
    }
  };
  for (let i = 0; i < N2 * P; i++) if (i % P) visit(i, (x, y, z, w) => {
    if (x >= 0 && y >= 0 && z >= 0 && x < dim.x && y < dim.y && z < dim.z) g[x + X2 * y + XY * z] += w;
  });
  for (let i = 0; i < N2 * P; i++) {
    let d = 0;
    if (i % P) visit(i, (x, y, z, w) => {
      d += w * g[clamp2(x, 0, dim.x - 1) + X2 * clamp2(y, 0, dim.y - 1) + XY * clamp2(z, 0, dim.z - 1)];
    });
    out[i] = i % P ? d : -1;
  }
  return out;
}
function crowdLevel(G) {
  const d = crowdOf(G, G.rest);
  let n = 0;
  for (let i = 0; i < d.length; i++) if (d[i] > 0) d[n++] = d[i];
  if (!n) return 1;
  const k = Math.floor(0.7 * (n - 1));
  let lo = 0, hi = n - 1;
  for (let pass = 0; lo < hi; pass++) {
    if (pass === 32) {
      d.subarray(lo, hi + 1).sort();
      break;
    }
    const pivot = d[lo + hi >>> 1];
    let a = lo, b = hi;
    while (a <= b) {
      while (d[a] < pivot) a++;
      while (d[b] > pivot) b--;
      if (a <= b) {
        const t = d[a];
        d[a++] = d[b];
        d[b--] = t;
      }
    }
    if (k <= b) hi = b;
    else if (k >= a) lo = a;
    else break;
  }
  return Math.max(0.05, d[k]);
}
function grownElsewhere(options) {
  const G = prepare(options, 0, true);
  if (G.touch) throw RangeError("Capsule contact needs a local groom. Set touch to false for worker growth");
  const roots = new Float32Array(3 * G.N), from = new Int32Array(G.N);
  G.roots.forEach((r, i) => {
    roots.set(r.p, 3 * i);
    from[i] = r.from ?? -1;
  });
  return { N: G.N, rod: G.rod, rest: G.rest, aux: G.aux, widths: G.widths, roots, from, longest: G.longest, reach: G.reach, bound: [...G.bound.min.toArray(), ...G.bound.max.toArray()], sphere: [...G.rootSphere.center.toArray(), G.rootSphere.radius], level: crowdLevel(G) };
}
var localBounds = /* @__PURE__ */ new WeakMap();
function colliderBounds(g) {
  if (g.boundingBox) return g.boundingBox;
  const p = g.attributes.position, version = p.isInterleavedBufferAttribute ? p.data.version : p.version;
  const saved = localBounds.get(g);
  if (saved?.p === p && saved.version === version) return saved.box;
  const box = new THREE2.Box3().setFromBufferAttribute(p);
  localBounds.set(g, { box, p, version });
  return box;
}
function worldColliders(colliders) {
  const tmpP = new THREE2.Vector3(), tmpQ = new THREE2.Quaternion(), tmpS = new THREE2.Vector3(), scale = new THREE2.Vector3();
  const sp = [], bx = [], fields = [];
  for (const c of colliders) {
    if (c.isObject3D) {
      let parent = c;
      while (parent?.visible) parent = parent.parent;
      if (parent) continue;
      c.updateWorldMatrix(true, false);
      c.matrixWorld.decompose(tmpP, tmpQ, tmpS);
      scale.set(Math.abs(tmpS.x), Math.abs(tmpS.y), Math.abs(tmpS.z));
      const g = c.geometry, p = g?.parameters ?? {};
      if (g?.type === "SphereGeometry") sp.push({ object: c, c: tmpP.clone(), q: tmpQ.clone(), r: p.radius * Math.max(scale.x, scale.y, scale.z) });
      else if (g?.type === "BoxGeometry" || g?.type === "RoundedBoxGeometry") bx.push({
        object: c,
        c: tmpP.clone(),
        q: tmpQ.clone(),
        h: new THREE2.Vector3(p.width * scale.x / 2, p.height * scale.y / 2, p.depth * scale.z / 2),
        round: c.userData.round ?? (p.radius ?? 0) * Math.min(scale.x, scale.y, scale.z)
      });
      else if (g?.attributes.position) {
        const b = colliderBounds(g), ctr = b.getCenter(new THREE2.Vector3()).multiply(tmpS).applyQuaternion(tmpQ).add(tmpP);
        bx.push({ object: c, c: ctr, q: tmpQ.clone(), h: b.getSize(new THREE2.Vector3()).multiply(scale).multiplyScalar(0.5), round: c.userData.round ?? 0 });
      }
    } else if (c.type === "field") {
      c.object.updateWorldMatrix(true, false);
      fields.push({ texture: c.texture, unit: c.unit, to: c.object.matrixWorld.clone() });
    } else if (c.type === "sphere") sp.push({ object: c, c: V2(c.center.toArray ? c.center.toArray() : c.center), q: c.quaternion?.clone(), r: c.radius });
    else if (c.type === "box") bx.push({
      c: V2(c.center.toArray ? c.center.toArray() : c.center),
      q: c.quaternion?.clone?.() ?? new THREE2.Quaternion(),
      h: c.half ? V2(c.half.toArray ? c.half.toArray() : c.half) : V2(c.size.toArray ? c.size.toArray() : c.size).multiplyScalar(0.5),
      round: c.round ?? 0
    });
  }
  if (sp.length > SPHERES || bx.length > BOXES) throw RangeError("Use at most " + SPHERES + " spheres and " + BOXES + " boxes");
  if (fields.length > 2) throw RangeError("Use at most 2 fields");
  return { sp, bx, fields };
}
function surroundings(scene, { o, U1, surface, frame, bound }, group) {
  const U2 = {
    uSphere: { value: Array.from({ length: SPHERES }, () => new THREE2.Vector4()) },
    uSphereVel: { value: Array.from({ length: SPHERES }, () => new THREE2.Vector3()) },
    uSpheres: { value: 0 },
    uSphereSpin: { value: Array.from({ length: SPHERES }, () => new THREE2.Vector3()) },
    uBoxC: { value: Array.from({ length: BOXES }, () => new THREE2.Vector3()) },
    uBoxVel: { value: Array.from({ length: BOXES }, () => new THREE2.Vector3()) },
    uBoxR: { value: Array.from({ length: BOXES }, () => new THREE2.Matrix3()) },
    uBoxH: { value: Array.from({ length: BOXES }, () => new THREE2.Vector4()) },
    uBoxes: { value: 0 },
    uFields: { value: 0 },
    tFieldA: { value: noField() },
    tFieldB: { value: noField() },
    uFieldIn: { value: [new THREE2.Matrix4(), new THREE2.Matrix4()] },
    uFieldWas: { value: [new THREE2.Matrix4(), new THREE2.Matrix4()] },
    uPlane: { value: new THREE2.Vector4() },
    uThick: { value: o.thick ?? (o.look === "yarn" ? 0.7 * o.radius : o.look === "rope" ? 0.85 * o.radius : Math.max(3 * o.radius, 4e-4)) }
  };
  const now = { spheres: [], boxes: [], fields: [] }, then = { spheres: [], boxes: [], fields: [] };
  const tmpP = new THREE2.Vector3(), tmpQ = new THREE2.Quaternion(), tmpS = new THREE2.Vector3(), inv = new THREE2.Matrix4(), invQ = new THREE2.Quaternion();
  const groomFrame = new THREE2.Matrix4(), lastFrame = new THREE2.Matrix4().copy(frame), delta = new THREE2.Matrix4();
  function gather2() {
    const { sp, bx, fields } = worldColliders(o.colliders);
    for (const f of fields) f.to.premultiply(inv);
    for (const s of sp) {
      s.c.applyMatrix4(inv);
      s.q?.premultiply(invQ);
      s.r /= U1;
    }
    for (const b of bx) {
      b.c.applyMatrix4(inv);
      b.q.premultiply(invQ);
      b.h.divideScalar(U1);
      b.round /= U1;
    }
    return { spheres: sp, boxes: bx, fields };
  }
  const m3 = new THREE2.Matrix3(), m4 = new THREE2.Matrix4();
  function setColliders(f, n) {
    U2.uSpheres.value = now.spheres.length;
    U2.uBoxes.value = now.boxes.length;
    now.spheres.forEach((s, i) => {
      const prior = then.spheres[i], was = prior && prior.object === s.object ? prior : s, c = tmpP.copy(was.c).lerp(s.c, f);
      U2.uSphere.value[i].set(c.x, c.y, c.z, s.r);
      U2.uSphereVel.value[i].copy(s.c).sub(was.c).multiplyScalar(1 / n);
      const spin = U2.uSphereSpin.value[i].set(0, 0, 0);
      if (was.q && s.q && was !== s) {
        const dq = tmpQ.copy(was.q).invert().premultiply(s.q).normalize();
        spin.set(dq.x, dq.y, dq.z);
        const sn = spin.length();
        if (sn > 1e-9) spin.multiplyScalar((dq.w < 0 ? -2 : 2) * Math.atan2(sn, Math.abs(dq.w)) * s.r / (sn * n));
        else spin.set(0, 0, 0);
      }
    });
    now.boxes.forEach((b, i) => {
      const was = then.boxes[i] ?? b;
      U2.uBoxC.value[i].copy(was.c).lerp(b.c, f);
      U2.uBoxVel.value[i].copy(b.c).sub(was.c).multiplyScalar(1 / n);
      U2.uBoxR.value[i].setFromMatrix4(m4.makeRotationFromQuaternion(tmpQ.copy(was.q).slerp(b.q, f)));
      U2.uBoxH.value[i].set(b.h.x, b.h.y, b.h.z, Math.min(b.round, b.h.x, b.h.y, b.h.z));
    });
    U2.uFields.value = now.fields.length;
    now.fields.forEach((v, i) => {
      const was = then.fields[i] ?? v, mid = (a) => {
        const x = was.to.elements, y = v.to.elements, m = new THREE2.Matrix4();
        for (let k = 0; k < 16; k++) m.elements[k] = x[k] + (y[k] - x[k]) * a;
        return m;
      };
      const here = mid(f), out = here.clone().invert();
      U2[i ? "tFieldB" : "tFieldA"].value = v.texture;
      U2.uFieldIn.value[i].multiplyMatrices(v.unit, out);
      U2.uFieldWas.value[i].multiplyMatrices(mid(f - 1 / n), out);
    });
    const fl = o.floor;
    if (fl === null || fl === void 0) U2.uPlane.value.set(0, 0, 0, 0);
    else {
      const nrm = new THREE2.Vector3(0, 1, 0).applyQuaternion(invQ), pt = new THREE2.Vector3(0, fl, 0).applyMatrix4(inv);
      U2.uPlane.value.set(nrm.x, nrm.y, nrm.z, -nrm.dot(pt));
    }
  }
  let idle = 0, scene_ = "";
  const near_ = bound.clone().expandByScalar(0.01), ballAt = new THREE2.Sphere();
  function calm(f) {
    const at2 = [...o.inertia === 0 ? [] : groomFrame.elements, o.gravity, o.floor ?? "", o.collide, o.colliders.length], r4 = (v) => Math.round(v * 2e4);
    for (const s of f.spheres) if (near_.intersectsSphere(ballAt.set(s.c, s.r))) {
      at2.push(s.c.x, s.c.y, s.c.z, s.r);
      if (s.q) at2.push(s.q.x, s.q.y, s.q.z, s.q.w);
    }
    for (const b of f.boxes) if (near_.intersectsSphere(ballAt.set(b.c, b.h.length()))) at2.push(b.c.x, b.c.y, b.c.z, b.q.x, b.q.y, b.q.z, b.q.w, b.h.x, b.h.y, b.h.z);
    for (const v of f.fields) at2.push(...v.to.elements);
    const key = at2.map((v) => typeof v === "number" ? r4(v) : v).join();
    const same = key === scene_;
    scene_ = key;
    return same;
  }
  let acc = 0, rebase = false;
  return {
    U: U2,
    delta,
    invQ,
    setColliders,
    wake() {
      idle = 0;
    },
    // A layout jump is a change of coordinates. The material carries its
    // present shape and velocity with it, with no impulse from the jump.
    rebase() {
      rebase = true;
    },
    // Move on by dt. How many steps to take, and whether the strands sleep.
    advance(dt) {
      surface.updateWorldMatrix(true, false);
      surface.matrixWorld.decompose(tmpP, tmpQ, tmpS);
      groomFrame.compose(tmpP, tmpQ, new THREE2.Vector3(U1, U1, U1));
      inv.copy(groomFrame).invert();
      invQ.copy(tmpQ).invert();
      if (rebase) {
        lastFrame.copy(groomFrame);
        now.spheres = [];
        now.boxes = [];
        now.fields = [];
        scene_ = "";
        idle = 0;
        rebase = false;
      }
      delta.copy(inv).multiply(lastFrame);
      if (o.inertia < 1) {
        const e = delta.elements, id = new THREE2.Matrix4().elements;
        for (let i = 0; i < 16; i++) e[i] = id[i] + (e[i] - id[i]) * o.inertia;
      }
      group.matrix.copy(scene.matrixWorld).invert().multiply(groomFrame);
      group.updateMatrixWorld(true);
      const fresh = gather2(), still = calm(fresh);
      idle = still ? idle + dt : 0;
      const asleep = o.sleep > 0 && idle > o.sleep;
      acc += dt;
      let n = asleep ? 0 : Math.min(o.steps, Math.floor(acc * o.rate + 1e-6));
      acc = asleep ? 0 : n < o.steps ? acc - n / o.rate : 0;
      if (n > 0) {
        then.spheres = now.spheres;
        then.boxes = now.boxes;
        then.fields = now.fields;
        const back2 = lastFrame.clone().premultiply(inv);
        const turn = new THREE2.Quaternion().setFromRotationMatrix(back2);
        then.spheres = then.spheres.map((s) => ({ ...s, c: s.c.clone().applyMatrix4(back2), q: s.q?.clone().premultiply(turn) }));
        then.boxes = then.boxes.map((b) => ({ ...b, c: b.c.clone().applyMatrix4(back2), q: b.q.clone().premultiply(turn) }));
        then.fields = then.fields.map((v) => ({ ...v, to: v.to.clone().premultiply(back2) }));
        now.spheres = fresh.spheres;
        now.boxes = fresh.boxes;
        now.fields = fresh.fields;
        lastFrame.copy(groomFrame);
      }
      return { n, asleep };
    }
  };
}

// src/gpu/strand-sim.mjs
import * as THREE3 from "three/webgpu";

// src/gpu/release.mjs
function release(backend, attribute4) {
  if (!attribute4) return;
  attribute4.dispose?.();
  if (backend.has(attribute4) && backend.get(attribute4).buffer) backend.destroyAttribute(attribute4);
}

// src/gpu/guide-rod-wgsl.mjs
var guideRodWGSL = (segments) => (
  /* wgsl */
  `
struct Block {
 col0:vec4f, col1:vec4f, col2:vec4f, axis:vec4f,
};
var<workgroup> blocks:array<Block,${segments * 16}>;
struct Edge {
 force:vec3f, dir:vec3f, restDir:vec3f, axial:f32, lateral:f32,
};
fn guideEdge(i:u32,x:vec3f,prior:vec3f,before:vec3f,oldDir:vec3f,restDir:vec3f,first:bool)->Edge{
 let diff=x-prior;
 let h=max(length(diff),1.e-7);
 let d=diff/h;
 let r=normalize(rest[i].xyz-rest[i-1u].xyz);
 var want=r;
 if(!first){want=turn(restDir,oldDir,r);}
 let len=rest[i].w;
 let bend=aux[i].x;
 let firm=u.rod.x;
 let inner=u.rod.y;
 let f=firm*(h-len)*d+bend*(h*d-len*want)+inner*(h*d-old[i].xyz+before);
 return Edge(f,d,r,firm+bend+inner,firm*max(0.,1.-len/h)+bend+inner);
}
@compute @workgroup_size(16) fn guide(@builtin(global_invocation_id) id:vec3u){
 let s=id.x;
 if(s>=u.size.x){return;}
 let b=s*P;
 let anchor=rest[b].xyz;
 pos[b]=vec4f(anchor,0.);prev[b]=pos[b];
 let lane=s%16u;
 for(var it=0;it<SOLVES;it++){
  var x=select(pos[b+1u].xyz,pred[b+1u].xyz,it==0);
  var edge=guideEdge(b+1u,x,anchor,anchor,vec3f(0.),vec3f(0.),true);
  var inverse=eye3(1.);
  var rhs=vec3f(0.);
  for(var k=1u;k<P;k++){
   let i=b+k;
   let B=stiff(edge.dir,edge.axial,edge.lateral);
   var A=eye3(1.)+B;
   var g=pred[i].xyz-x-edge.force;
   let axis=vec4f(edge.dir,edge.lateral);
   var nextX=vec3f(0.);
   if(k+1u<P){
    nextX=select(pos[i+1u].xyz,pred[i+1u].xyz,it==0);
    edge=guideEdge(i+1u,nextX,x,old[i].xyz,edge.dir,edge.restDir,false);
    A+=stiff(edge.dir,edge.axial,edge.lateral);g+=edge.force;
   }
   var hit=vec4f(0.);
   let y=collide(x,&hit,k+1u==P)-x;
   if(hit.w>0.){
    let a=length(y);
    if(a>1.e-7){A+=outer(y/a,80.);g+=80.*y;}
   }
   if(k>1u){
    let m=B*inverse;A-=m*B;g+=m*rhs;
   }
   inverse=invert(A);rhs=g;
   blocks[16u*(k-1u)+lane]=Block(vec4f(inverse[0],g.x),vec4f(inverse[1],g.y),vec4f(inverse[2],g.z),axis);
   x=nextX;
  }
  var dx=vec3f(0.);
  var contribution=vec3f(0.);
  for(var k=P-1u;k>0u;k--){
   let i=b+k;
   let rec=blocks[16u*(k-1u)+lane];
   let g=vec3f(rec.col0.w,rec.col1.w,rec.col2.w)+contribution;
   dx=mat3x3f(rec.col0.xyz,rec.col1.xyz,rec.col2.xyz)*g;
   contribution=stiff(rec.axis.xyz,u.rod.x+aux[i].x+u.rod.y,rec.axis.w)*dx;
   let p=select(pos[i].xyz,pred[i].xyz,it==0)+dx;
   if(it+1==SOLVES){
    var hit=vec4f(0.);
    let q=collide(p,&hit,k+1u==P);
    var was=old[i].xyz;
    if(hit.w>0.){was=mix(was,q-hit.xyz,u.hold.y);}
    let v=q-was;
    pos[i]=vec4f(q,hit.w);
    prev[i]=vec4f(q-v*smoothstep(0.,u.wear.y,length(v)),0.);
   }else{pos[i]=vec4f(p,0.);}
  }
 }
}
`
);

// src/gpu/sim-wgsl.mjs
var PRESSES = 8;
var CHUNK = 4;
var FLOW = 1048576;
var CROWD = 4096;
var JOLT = 0.05;
var LAYOUT = (() => {
  const o = {};
  let n = 0;
  for (const [k, l] of [
    ["size", 1],
    ["count", 1],
    ["origin", 1],
    ["dim", 1],
    ["gravity", 1],
    ["crowd", 1],
    ["hold", 1],
    ["rod", 1],
    ["wear", 1],
    ["misc", 1],
    ["plane", 1],
    ["delta", 4],
    ["sphere", SPHERES],
    ["sphereVel", SPHERES],
    ["sphereSpin", SPHERES],
    ["boxC", BOXES],
    ["boxVel", BOXES],
    ["boxH", BOXES],
    ["boxR", 3 * BOXES],
    ["fieldIn", 8],
    ["fieldWas", 8]
  ]) {
    o[k] = n;
    n += l;
  }
  o.total = n;
  return o;
})();
var simWGSL = (P, solves = 3, guide = false) => (
  /*wgsl*/
  `
const P=${P}u;const M=${P};const SOLVES=${solves};
struct Sim{
 size:vec4u,    // strands, points a strand, chunks a strand, words a chunk
 count:vec4u,   // spheres, boxes, fields, grid on
 origin:vec4f,  // of the grid; w: cells a metre
 dim:vec4f,     // of the grid; w: how much of the last crowd is kept
 gravity:vec4f, // a step; w: air drag
 crowd:vec4f,   // rest level, pressure, drag, contact
 hold:vec4f,    // follow the leader, friction, thickness, touch on
 rod:vec4f,     // firm, inner, push, rub
 wear:vec4f,    // brake, still, width of a touch, reach of a touch
 misc:vec4f,    // steps a second, the time of the static, static on, how much of a jolt stays
 plane:vec4f,
 delta:mat4x4f,
 sphere:array<vec4f,${SPHERES}>,sphereVel:array<vec4f,${SPHERES}>,sphereSpin:array<vec4f,${SPHERES}>,
 boxC:array<vec4f,${BOXES}>,boxVel:array<vec4f,${BOXES}>,boxH:array<vec4f,${BOXES}>,boxR:array<mat3x3f,${BOXES}>,
 fieldIn:array<mat4x4f,2>,fieldWas:array<mat4x4f,2>
}
@group(0) @binding(0) var<uniform> u:Sim;
@group(0) @binding(1) var<storage,read> rest:array<vec4f>;
@group(0) @binding(2) var<storage,read> aux:array<vec4f>;
@group(0) @binding(3) var<storage,read_write> pos:array<vec4f>;
@group(0) @binding(4) var<storage,read_write> prev:array<vec4f>;
@group(0) @binding(5) var<storage,read_write> pred:array<vec4f>;
@group(0) @binding(6) var<storage,read_write> old:array<vec4f>;
@group(0) @binding(7) var<storage,read_write> cells:array<atomic<i32>>;
@group(0) @binding(8) var<storage,read_write> felt:array<vec4f>;
@group(0) @binding(9) var grid:texture_3d<f32>;
@group(0) @binding(10) var smooth_:sampler;
@group(0) @binding(11) var gridOut:texture_storage_3d<rgba16float,write>;
@group(0) @binding(12) var fieldA:texture_3d<f32>;
@group(0) @binding(13) var fieldB:texture_3d<f32>;
@group(0) @binding(14) var<storage,read_write> bounds:array<vec4f>;
@group(0) @binding(15) var<storage,read_write> near:array<u32>;
@group(0) @binding(16) var<storage,read_write> touch:array<vec4f>;
@group(0) @binding(17) var<storage,read_write> path:array<vec4f>;
@group(0) @binding(18) var<storage,read_write> last:array<vec4f>;
@group(0) @binding(19) var<storage,read> charge:array<vec4f>;  // a strand: how hard, when, which way, swings a second

@group(0) @binding(20) var<storage,read_write> trod:array<vec4f>; // a strand: how far down, how far for a while yet, which way
@group(0) @binding(21) var<uniform> w:Feet;
@group(0) @binding(22) var<storage,read> soles:array<f32>;
// into: from the pile to what stands on it; ball: where that is and how big; way: where it goes; map: corner of its underside, cells a metre, first cell; size: cells
struct Press{into:mat4x4f,ball:vec4f,way:vec4f,map:vec4f,size:vec4f}
struct Feet{up:vec4f,time:vec4f,press:array<Press,${PRESSES}>} // up, how many; time: share left of what springs back, of what stays, how much stays, least height
fn index(g:vec3u)->u32{return g.x+g.y*4194240u;}
fn gridAt(p:vec3f)->vec4f{
 let g=(p-u.origin.xyz)*u.origin.w;
 if(any(g<vec3f(0.))||any(g>u.dim.xyz)){return vec4f(0.);}
 return textureSampleLevel(grid,smooth_,g/u.dim.xyz,0.);
}
fn field(i:u32,q:vec3f)->f32{
 let v=(u.fieldIn[i]*vec4f(q,1.)).xyz;
 if(any(v<vec3f(0.))||any(v>vec3f(1.))){return 1.;}
 if(i==0u){return textureSampleLevel(fieldA,smooth_,v,0.).r;}
 return textureSampleLevel(fieldB,smooth_,v,0.).r;
}
// Signed distance to the nearest collider: below 0 inside one.
fn solid(q:vec3f)->f32{
 var d=1.e9;
 for(var i=0u;i<u.count.x;i++){d=min(d,length(q-u.sphere[i].xyz)-u.sphere[i].w);}
 for(var i=0u;i<u.count.y;i++){
  let h=u.boxH[i];let e=abs((q-u.boxC[i].xyz)*u.boxR[i])-(h.xyz-h.w);
  d=min(d,length(max(e,vec3f(0.)))+min(max(e.x,max(e.y,e.z)),0.)-h.w);
 }
 for(var i=0u;i<u.count.z;i++){d=min(d,field(i,q));}
 if(dot(u.plane.xyz,u.plane.xyz)>.5){d=min(d,dot(u.plane.xyz,q)+u.plane.w);}
 return d;
}
// Push a point out of every collider. hit is the velocity of what it touched
// (per step) and 1 when it touched anything.
fn collide(at:vec3f,hit:ptr<function,vec4f>,tip:bool)->vec3f{
 var q=at;let thick=u.hold.z;
 for(var i=0u;i<u.count.x;i++){
  let d=q-u.sphere[i].xyz;let r=u.sphere[i].w+select(thick,u.sphereSpin[i].w,tip);let l=length(d);
  if(l<r){
   let n=select(vec3f(0.,1.,0.),d/max(l,1.e-7),l>1.e-7);
   q=u.sphere[i].xyz+n*r;
   // Friction follows the tangent at the contact, never the receding
   // normal. The position projection already resolves penetration.
   let v=u.sphereVel[i].xyz;
   *hit=vec4f(v-n*dot(n,v)+cross(u.sphereSpin[i].xyz,n),1.);
  }
 }
 // Twice through the boxes: out of one may be into the next where they meet.
 for(var turn_=0u;turn_<2u;turn_++){
  if(turn_==1u&&u.count.y<2u){break;}
  for(var i=0u;i<u.count.y;i++){
   let R=u.boxR[i];let lp=(q-u.boxC[i].xyz)*R;let rr=u.boxH[i].w;let e=abs(lp)-(u.boxH[i].xyz-rr);
   let far=length(max(e,vec3f(0.)));let sd=far+min(max(e.x,max(e.y,e.z)),0.)-rr;
   if(sd<thick){
    let sg=select(vec3f(1.),vec3f(-1.),lp<vec3f(0.));var g=vec3f(0.);
    if(far>0.){g=sg*max(e,vec3f(0.))/far;}
    else if(e.x>e.y&&e.x>e.z){g=vec3f(sg.x,0.,0.);}else if(e.y>e.z){g=vec3f(0.,sg.y,0.);}else{g=vec3f(0.,0.,sg.z);}
    q+=R*(g*(thick-sd));*hit=vec4f(u.boxVel[i].xyz,1.);
   }
  }
 }
 for(var i=0u;i<u.count.z;i++){
  let d=field(i,q);
  if(d<thick){
   let e=vec2f(.003,0.);
   let g=vec3f(field(i,q+e.xyy)-field(i,q-e.xyy),field(i,q+e.yxy)-field(i,q-e.yxy),field(i,q+e.yyx)-field(i,q-e.yyx));
   q+=normalize(g+vec3f(1.e-9))*(thick-d);
   *hit=vec4f(q-(u.fieldWas[i]*vec4f(q,1.)).xyz,1.);
  }
 }
 if(dot(u.plane.xyz,u.plane.xyz)>.5){
  let sd=dot(u.plane.xyz,q)+u.plane.w;
  if(sd<thick){q+=u.plane.xyz*(thick-sd);*hit=vec4f(0.,0.,0.,1.);}
 }
 return q;
}

@compute @workgroup_size(64) fn start(@builtin(global_invocation_id) g:vec3u){
 let i=index(g);if(i>=u.size.x*P){return;}
 let r=vec4f(rest[i].xyz,0.);pos[i]=r;prev[i]=r;
}

// ---- the crowd: every point adds itself to the eight cells round it, in
// whole numbers, since threads may only add those at the same time.
@compute @workgroup_size(64) fn splat(@builtin(global_invocation_id) id:vec3u){
 let i=index(id);if(i>=u.size.x*P||i%P==0u){return;}
 let x=pos[i].xyz;let v=x-prev[i].xyz;
 let g=(x-u.origin.xyz)*u.origin.w-.5;let b=floor(g);let f=g-b;let d=vec3i(u.dim.xyz);
 for(var k=0;k<8;k++){
  let o=vec3i(k&1,(k>>1)&1,k>>2);let c=vec3i(b)+o;
  if(any(c<vec3i(0))||any(c>=d)){continue;}
  let w3=select(1.-f,f,o==vec3i(1));let w=w3.x*w3.y*w3.z;let at=4*(c.x+d.x*(c.y+d.y*c.z));
  atomicAdd(&cells[at],i32(round(v.x*w*${FLOW}.)));atomicAdd(&cells[at+1],i32(round(v.y*w*${FLOW}.)));atomicAdd(&cells[at+2],i32(round(v.z*w*${FLOW}.)));
  atomicAdd(&cells[at+3],i32(round(w*${CROWD}.)));
 }
}
// The crowd is felt as its average over the last few frames, or every strand
// answers at once and the pile boils.
@compute @workgroup_size(64) fn settle(@builtin(global_invocation_id) g:vec3u){
 let i=index(g);let d=vec3u(u.dim.xyz);if(i>=d.x*d.y*d.z){return;}
 let now=vec4f(vec3f(f32(atomicExchange(&cells[4u*i],0)),f32(atomicExchange(&cells[4u*i+1u],0)),f32(atomicExchange(&cells[4u*i+2u],0)))/${FLOW}.,f32(atomicExchange(&cells[4u*i+3u],0))/${CROWD}.);
 let v=mix(now,felt[i],u.dim.w);felt[i]=v;
 textureStore(gridOut,vec3u(i%d.x,(i/d.x)%d.y,i/(d.x*d.y)),v);
}

// ---- inertia, air drag, gravity, the crowd and the groomed shape
fn crowdAt(p:vec3f,here:f32,close:bool)->f32{
 // Inside a collider there are no strands, but it is no room to move into.
 if(close&&solid(p)<0.){return here;}
 return max(0.,gridAt(p).w-u.crowd.x);
}
@compute @workgroup_size(64) fn predict(@builtin(global_invocation_id) id:vec3u){
 let i=index(id);if(i>=u.size.x*P){return;}
 let r=rest[i].xyz;
 if(i%P==0u){pred[i]=vec4f(r,0.);old[i]=vec4f(r,0.);return;}
 var x=(u.delta*vec4f(pos[i].xyz,1.)).xyz;let xp=(u.delta*vec4f(prev[i].xyz,1.)).xyz;
 var v=(x-xp)*(1.-u.gravity.w);var pr=0.;
 if(u.count.w==1u){
  let g=gridAt(x);let rho=u.crowd.x;
  // Strands in a crowd move with it: friction between them.
  if(g.w>1.e-4){v=mix(v,g.xyz/g.w,u.crowd.z*clamp(g.w/rho,0.,1.));}
  let e=1./u.origin.w;let h=max(0.,g.w-rho);
  // Only a point within a cell of a collider has samples inside it.
  let n=solid(x)<1.01*e;let a=vec2f(e,0.);
  let grad=.5*vec3f(crowdAt(x+a.xyy,h,n)-crowdAt(x-a.xyy,h,n),crowdAt(x+a.yxy,h,n)-crowdAt(x-a.yxy,h,n),crowdAt(x+a.yyx,h,n)-crowdAt(x-a.yyx,h,n));
  pr=h/rho;
  // Out of the crowd, as a move of position: it adds no speed.
  var push=-grad/rho*u.crowd.y*e;let pl=length(push);
  if(pl>.35*e){push*=.35*e/pl;}
  x+=push;v+=u.gravity.xyz;
  // A crowd is something to rest on: speed into it is lost.
  let gl=length(grad);
  if(gl>1.e-9){let q=grad/gl;let vn=dot(v,q);if(vn>0.){v-=q*vn*clamp(pr*u.crowd.w,0.,1.);}}
 }else{v+=u.gravity.xyz;}
 pred[i]=vec4f(mix(x+v,r,aux[i].y),pr);old[i]=vec4f(x,0.);
}

// ---- thick strands touching each other, capsule against capsule
@compute @workgroup_size(64) fn spheres(@builtin(global_invocation_id) g:vec3u){
 let i=index(g);let C=u.size.z;if(i>=u.size.x*C){return;}
 let s=i/C;let k=(i%C)*${CHUNK}u;var lo=vec3f(1.e9);var hi=vec3f(-1.e9);
 for(var j=0u;j<=${CHUNK}u;j++){let p=pred[s*P+min(P-1u,k+j)].xyz;lo=min(lo,p);hi=max(hi,p);}
 bounds[i]=vec4f(.5*(lo+hi),.5*length(hi-lo));
}
// Which stretches come near each stretch: a bit for each.
@compute @workgroup_size(64) fn neighbours(@builtin(global_invocation_id) g:vec3u){
 let i=index(g);let C=u.size.z;let W=u.size.w;let all=u.size.x*C;if(i>=all*W){return;}
 let me=i/W;let s=me/C;let A=bounds[me];let mine=aux[s*P].w;var m=0u;
 for(var b=0u;b<32u;b++){
  let o=(i%W)*32u+b;if(o>=all){break;}let t=o/C;if(t==s){continue;}
  let B=bounds[o];let f=A.w+B.w+u.wear.w+u.wear.z*(mine+aux[t*P].w);let d=A.xyz-B.xyz;
  if(dot(d,d)<f*f){m|=1u<<b;}
 }
 near[i]=m;
}
// Nearest points of two segments, as shares of each.
fn nearest(p1:vec3f,d1:vec3f,p2:vec3f,d2:vec3f)->vec2f{
 let r=p1-p2;let a=dot(d1,d1)+1.e-12;let e=dot(d2,d2)+1.e-12;let f=dot(d2,r);let c=dot(d1,r);let b=dot(d1,d2);let den=a*e-b*b;
 var s=.5;if(den>1.e-4*a*e){s=clamp((b*f-c*e)/den,0.,1.);}
 var t=(b*s+f)/e;
 if(t<0.){t=0.;s=clamp(-c/a,0.,1.);}else if(t>1.){t=1.;s=clamp((b-c)/a,0.,1.);}
 return vec2f(s,t);
}
@compute @workgroup_size(64) fn contact(@builtin(global_invocation_id) id:vec3u){
 let i=index(id);let C=u.size.z;let W=u.size.w;if(i>=u.size.x*P){return;}
 touch[2u*i]=vec4f(0.);touch[2u*i+1u]=vec4f(0.);
 let s=i/P;let j=i%P;if(j==0u){return;}
 let wide=u.wear.z;let x=pred[i].xyz;let a=pred[i-1u].xyz;var b=x;if(j<P-1u){b=pred[i+1u].xyz;}
 let mine=aux[s*P].w;let own=max(length(a-x),length(b-x));let vx=x-old[i].xyz;
 var push=vec3f(0.);var flow=vec3f(0.);var sum=0.;
 let part=s*C+min((j-1u)/${CHUNK}u,C-1u);
 for(var word=0u;word<W;word++){
  var bits=near[part*W+word];
  while(bits!=0u){
   let o_=word*32u+firstTrailingBit(bits);bits&=bits-1u;
   let t=o_/C;let k=o_%C;let D=wide*(mine+aux[t*P].w);
   let B=bounds[o_];let g=x-B.xyz;let far=B.w+own+D;
   if(dot(g,g)>far*far){continue;}
   var p=pred[t*P+k*${CHUNK}u].xyz;
   for(var c=1u;c<=${CHUNK}u;c++){
    let q=k*${CHUNK}u+c;if(q>=P){break;}
    let n=pred[t*P+q].xyz;let e=n-p;let mid=x-.5*(n+p);let clear_=own+.5*length(e)+D;
    if(dot(mid,mid)<=clear_*clear_){
     for(var side=0;side<2;side++){
      if(side==1&&j==P-1u){break;}
      let o=select(b,a,side==0);let d=x-o;let w=nearest(o,d,p,e);
      let gap=o+d*w.x-p-e*w.y;let l=length(gap);
      // Near the scalp strands are thinner and may sit closer.
      let room=D*min(1.,.55+.15*f32(min(j,q)));
      if(l<room&&w.x>.02){
       var n_=normalize(cross(d,e)+vec3f(1.e-9,0.,0.));if(l>1.e-7){n_=gap/l;}
       push+=n_*(room-l)*.5*w.x;sum+=w.x;
       // Speeds where they touch, not at the ends of the segments.
       let vn=n-old[t*P+q].xyz;let vp=p-old[t*P+q-1u].xyz;let ve=o-select(old[min(i+1u,s*P+P-1u)].xyz,old[i-1u].xyz,side==0);
       flow+=w.x*(vx-mix(ve,vx,w.x)+mix(vp,vn,w.y));
      }
     }
    }
    p=n;
   }
  }
 }
 if(sum<=0.){return;}
 push/=max(1.,.6*sum);flow/=sum;
 let pl=length(push);let cap=.35*wide;if(pl>cap){push*=cap/pl;}
 touch[2u*i]=vec4f(push,min(3.,sum));touch[2u*i+1u]=vec4f(flow,min(3.,sum));
}

fn turn(a:vec3f,b:vec3f,v:vec3f)->vec3f{
 let k=cross(a,b);let c=dot(a,b);
 if(c<-.99){return normalize(v-2.*a*dot(a,v));}
 return v*c+cross(k,v)+k*(dot(k,v)/(1.+c));
}
// ---- thin strands: follow the leader from the root. Each segment keeps its
// length, turns toward its groomed direction and is pushed out of colliders.
@compute @workgroup_size(64) fn chain(@builtin(global_invocation_id) id:vec3u){
 let s=index(id);if(s>=u.size.x){return;}
 let b=s*P;var q:array<vec3f,M>;var hits:array<vec4f,M>;
 q[0]=rest[b].xyz;var rLast=q[0];var rDirLast=vec3f(0.);var cDirLast=vec3f(0.);
 for(var k=1;k<M;k++){
  let t=b+u32(k);let rk=rest[t];let L=rk.w;let kl=aux[t].x;
  let rDir=normalize(rk.xyz-rLast);rLast=rk.xyz;
  var want=rDir;if(k>1){want=turn(rDirLast,cDirLast,rDir);}
  let root=q[k-1];var d=pred[t].xyz-root;let dl=length(d);
  if(dl>1.e-9){d/=dl;}else{d=want;}
  d=normalize(mix(d,want,kl)+1.e-7*want);
  var qk=root+L*d;var hit=vec4f(0.);
  for(var n=0;n<2;n++){let pc=collide(qk,&hit,k==M-1);qk=root+L*normalize(pc-root+1.e-9*d);}
  qk=collide(qk,&hit,k==M-1);q[k]=qk;hits[k]=hit;
  cDirLast=normalize(qk-root+1.e-9*d);rDirLast=rDir;
 }
 pos[b]=vec4f(q[0],0.);prev[b]=vec4f(q[0],0.);
 for(var k=1;k<M;k++){
  let t=b+u32(k);var was=old[t].xyz;
  // Follow the leader drags a point by the correction of the one after it.
  if(k<M-1){was+=u.hold.x*(q[k+1]-pred[t+1u].xyz);}
  // Contact takes most of the slide away, relative to what was touched.
  if(hits[k].w>0.){was=mix(was,q[k]-hits[k].xyz,u.hold.y);}
  pos[t]=vec4f(q[k],hits[k].w);prev[t]=vec4f(was,0.);
 }
}

// ---- thick strands: one implicit step of an elastic rod. Stretch, bend, the
// strand's own damping and what it lies on are solved together for the whole
// strand by Newton's method (block tridiagonal: one walk out and one back).
fn stiff(d:vec3f,along:f32,across:f32)->mat3x3f{let k=(along-across)*d;return mat3x3f(k*d.x+vec3f(across,0.,0.),k*d.y+vec3f(0.,across,0.),k*d.z+vec3f(0.,0.,across));}
fn eye3(k:f32)->mat3x3f{return mat3x3f(k,0.,0.,0.,k,0.,0.,0.,k);}
fn outer(a:vec3f,k:f32)->mat3x3f{return mat3x3f(a*(a.x*k),a*(a.y*k),a*(a.z*k));}
fn invert(m:mat3x3f)->mat3x3f{
 let a=cross(m[1],m[2]);let b=cross(m[2],m[0]);let c=cross(m[0],m[1]);let k=1./dot(m[0],a);
 return transpose(mat3x3f(a*k,b*k,c*k));
}
${guide ? guideRodWGSL(P - 1) : ""}
@compute @workgroup_size(16) fn rod(@builtin(global_invocation_id) id:vec3u){
 let s=id.x;if(s>=u.size.x){return;}
 let b=s*P;let touching=u.hold.w>0.;
 var p:array<vec3f,M>;var x:array<vec3f,M>;var o:array<vec3f,M>;var way:array<vec3f,M>;var r:array<vec3f,M>;var dir:array<vec3f,M>;var f:array<vec3f,M>;
 var out_:array<vec4f,M>;var flow:array<vec4f,M>;var I:array<mat3x3f,M>;var L:array<f32,M>;var w:array<f32,M>;var kx:array<f32,M>;var ky:array<f32,M>;
 p[0]=rest[b].xyz;x[0]=p[0];o[0]=p[0];var was=p[0];
 for(var k=1;k<M;k++){
  let t=b+u32(k);let q=rest[t];p[k]=pred[t].xyz;x[k]=p[k];o[k]=old[t].xyz;way[k]=normalize(q.xyz-was);was=q.xyz;L[k]=q.w;w[k]=aux[t].x;
  if(touching){out_[k]=touch[2u*t];flow[k]=touch[2u*t+1u];}
 }
 let firm=u.rod.x;let inner=u.rod.y;
 for(var it=0;it<SOLVES;it++){
  for(var k=1;k<M;k++){
   var d=x[k]-x[k-1];let l=max(length(d),1.e-7);d/=l;dir[k]=d;
   var want=way[k];if(k>1){want=turn(way[k-1],dir[k-1],way[k]);}
   f[k]=firm*(l-L[k])*d+w[k]*(l*d-L[k]*want)+inner*(l*d-o[k]+o[k-1]);
   ky[k]=firm*max(0.,1.-L[k]/l)+w[k]+inner;kx[k]=firm+w[k]+inner;
  }
  for(var k=1;k<M;k++){
   var A=eye3(1.)+stiff(dir[k],kx[k],ky[k]);var g=p[k]-x[k]-f[k];
   if(k<M-1){A+=stiff(dir[k+1],kx[k+1],ky[k+1]);g+=f[k+1];}
   // Against other strands: a soft push apart, and friction toward their speed.
   if(out_[k].w>0.){
    var n=out_[k].xyz;let sl=length(n);let a=u.rod.z*out_[k].w;let q=u.rod.w*out_[k].w;
    if(sl>1.e-7){n/=sl;A+=outer(n,a);g+=a*n*max(-sl,dot(n,p[k]-x[k])+sl);}
    let go=.5*(p[k]+o[k]+flow[k].xyz)-u.gravity.xyz-x[k];
    A+=eye3(q);g+=q*go;
    // A touch does not bounce.
    if(sl>1.e-7){A+=outer(n,u.wear.x*out_[k].w);g+=u.wear.x*out_[k].w*n*dot(n,go);}
   }
   // On a head or a shoulder: held out of it, free to slide along it.
   var hit=vec4f(0.);let y=collide(x[k],&hit,k==M-1)-x[k];
   if(hit.w>0.){let sl=length(y);if(sl>1.e-7){A+=outer(y/sl,80.);g+=80.*y;}}
   if(k>1){let B=stiff(dir[k],kx[k],ky[k]);let m=B*I[k-1];A-=m*B;g+=m*r[k-1];}
   I[k]=invert(A);r[k]=g;
  }
  var dx=vec3f(0.);
  for(var k=M-1;k>=1;k--){
   var g=r[k];if(k<M-1){g+=stiff(dir[k+1],kx[k+1],ky[k+1])*dx;}
   dx=I[k]*g;x[k]+=dx;
  }
 }
 pos[b]=vec4f(p[0],0.);prev[b]=vec4f(p[0],0.);
 for(var k=1;k<M;k++){
  var hit=vec4f(0.);let q=collide(x[k],&hit,k==M-1);var was_=o[k];
  if(hit.w>0.){was_=mix(was_,q-hit.xyz,u.hold.y);}
  // Strands that lean on each other stick when they barely slide.
  if(out_[k].w>0.||!touching){let v=q-was_;was_=q-v*smoothstep(0.,u.wear.y,length(v));}
  pos[b+u32(k)]=vec4f(q,hit.w);prev[b+u32(k)]=vec4f(was_,0.);
 }
}

// ---- what is drawn: place and roll of every point, a normal carried along
// the strand from its root, and what is known of the strand beside it.
@compute @workgroup_size(64) fn frames(@builtin(global_invocation_id) id:vec3u){
 let s=index(id);if(s>=u.size.x){return;}
 let b=s*P;var n=aux[b].xyz;let roll=6.2831853*fract(f32(s)*.618034);
 var q:array<vec3f,M>;for(var j=0u;j<P;j++){q[j]=pos[b+j].xyz;}
 // Static: a charged strand is up straight from its root at once, flicks and drops back, all the way or to a pose near where it lay. It is
 // laid over what the simulation found, segment by segment so that none gets longer, and costs nothing when it is over.
 if(u.misc.z>0.){
  let c=charge[s];let age=u.misc.y-c.y;let fresh=1.-smoothstep(0.,${JOLT},age);let e=c.x*select(0.,mix(fresh,1.,u.misc.w),age>=0.);
  if(e>0.){
   let up=normalize(rest[b+1u].xyz-rest[b].xyz);let side=normalize(n-up*dot(n,up)+vec3f(1.e-6,0.,0.));
   let way=(side*cos(c.z)+cross(up,side)*sin(c.z))*mix(1.,cos(6.2831853*c.w*age),fresh);
   for(var j=1u;j<P;j++){
    let g=pos[b+j].xyz-pos[b+j-1u].xyz;let l=length(g);
    q[j]=q[j-1u]+l*normalize(mix(g/max(l,1.e-9),up,.85*e)+way*(e*(.35+1.25*f32(j)/f32(P-1u)))+1.e-6*up);
   }
  }
 }
 for(var j=0u;j<P;j++){
  let t=normalize(q[min(P-1u,j+1u)]-q[max(1u,j)-1u]+vec3f(1.e-9));
  n-=t*dot(n,t);let nl=length(n);
  if(nl>1.e-6){n/=nl;}else{n=normalize(cross(t,select(vec3f(1.,0.,0.),vec3f(0.,1.,0.),abs(t.y)<.9)));}
  var x=0.;
  switch(j){
   case 0u:{x=rest[b].w;}case 1u:{x=aux[b].w;}case 2u:{x=rest[b+1u].w*f32(P-1u);}case 3u:{x=aux[b+3u].w;}
   default:{let v=floor(clamp((pos[b+j].xyz-prev[b+j].xyz)*u.misc.x/4.,vec3f(-1.),vec3f(1.))*127.+128.5);x=v.x+256.*v.y+65536.*v.z;}
  }
  last[b+j]=path[2u*(b+j)];
  path[2u*(b+j)]=vec4f(q[j],roll);path[2u*(b+j)+1u]=vec4f(n,x);
 }
}

// ---- trodden on. Laid over what the simulation found, like static, so a pile that is asleep stays asleep. Each strand
// knows for itself how far down it is and which way it was pushed, so a print is as fine as the pile and there is no map of
// the floor. A strand nobody stands on or has stood on costs one look.
fn under(k:u32,p:vec3f)->f32{
 // How high over p, along up, the underside of thing k is. 9 where it is not over p.
 let q=(w.press[k].into*vec4f(p,1.)).xyz;let d=(w.press[k].into*vec4f(w.up.xyz,0.)).xyz;if(d.y<.35){return 9.;}
 var t=0.;let m=w.press[k].map;let n=w.press[k].size.xy;var h=9.;
 for(var i=0;i<3;i++){let r=q+d*t;let c=floor((r.xz-m.xy)*m.z);if(any(c<vec2f(0.))||any(c>=n)){return 9.;}h=soles[u32(m.w)+u32(c.x)+u32(c.y)*u32(n.x)];if(h>8.){return 9.;}t=(h-q.y)/d.y;}
 return t;
}
// Contact profiles in body-local, normalised half-widths / half-lengths.
// Stamps share the same compression history as sampled collider soles.
// A swept wheel is one continuous capsule so dropped frames leave no gaps.
var<private> tyreShade:f32;
fn treadProfile(k:u32,root:vec3f)->f32{
 let f=w.press[k];
 let q=(f.into*vec4f(root,1.)).xyz;
 let x=q.x/f.map.x;
 let z=max(0.,abs(q.z)-f.map.w)/f.map.y;
 if(f.size.w>2.5){return 1.-smoothstep(.12,1.,length(vec2f(x,z)));}
 if(f.size.w>1.5){
  if(f.map.z>0.){
   // Cylindrical tread. Subtract the rise at z relative to the
   // centre. Rationalise both sags to keep tiny wheel loads smooth.
   // Only the current wheel blocks light. q.z - sweep is the
   // distance from its axle, including when it has come to rest.
   let r=f.map.y/f.map.z;
   let gap=length(vec2f(q.z-f.map.w,r))-r;
   let edge=max(0.,abs(q.x)-f.map.x);
   tyreShade=max(tyreShade,1.-smoothstep(0.,.01,length(vec2f(gap,edge))));
   let a2=f.map.z*f.map.z;let z2=min(1.,z*z);
   let rise=z2*(1.+sqrt(1.-a2))/(1.+sqrt(1.-z2*a2));
   return (1.-rise)*(1.-smoothstep(.84,1.,abs(x)));
  }
  let d=length(vec2f(max(abs(x)-.69,0.)/.31,z));
  let groove=1.-smoothstep(.04,.14,abs(abs(x)-.46));
  return (1.-smoothstep(.28,1.,d))*(1.-.40*groove);
 }
 // The toe is broader than the heel. Mirror the arch across the shoe.
 let p=vec2f(x*f.map.z,q.z/f.map.y);
 let toe=length((p-vec2f(-.035,.422))/vec2f(.986,.575));
 let heel=length((p-vec2f(.074,-.661))/vec2f(.742,.338));
 let mid=length((p-vec2f(.29,-.125))/vec2f(.54,.59));
 let d=min(toe,min(heel,mid));
 let edge=1.-smoothstep(.826,1.045,d);
 let sole=1.-.68*(1.-smoothstep(.36,.82,length((p-vec2f(-.68,-.247))/vec2f(.97,.49))));
 let rib=smoothstep(.75,.98,cos(34.*(p.y+.094*abs(p.x))));
 return edge*sole*(1.-.36*rib);
}
@compute @workgroup_size(64) fn tread(@builtin(global_invocation_id) id:vec3u){
 let s=index(id);if(s>=u.size.x){return;}
 let b=s*P;let root=rest[b].xyz;let up=w.up.xyz;var t=trod[s];let before=t;
 var far=0.;var mark=0.;var way=vec3f(0.);var tall=-1.;var rolling=false;
 for(var k=0u;k<u32(w.up.w);k++){
  let B=w.press[k].ball;let r=root-B.xyz;if(dot(r,r)>B.w*B.w){continue;}
  var c=0.;
  if(w.press[k].size.w>0.){
   // Never pull a strand up towards a moving contact. Pressure is a
   // fraction of the available height above the residual layer.
   c=(1.-w.time.w)*treadProfile(k,root)*w.press[k].size.z;
   mark=max(mark,c);
  }else{
   let high=under(k,root);if(high>8.){continue;}let give=high-w.press[k].way.w;
   if(tall<0.){for(var j=1u;j<P;j++){tall=max(tall,dot(pos[b+j].xyz-root,up));}}
   c=1.-clamp(give/max(tall,1.e-6),w.time.w,1.);
   // Sampled soles distinguish contact from weight.
   mark=max(mark,c*w.press[k].size.z);
  }
  // Out from under it and along with it.
  if(c>far){
   far=c;let o=r-up*dot(r,up);let f=w.press[k];
   rolling=f.size.w==2.&&f.map.z>0.&&f.map.w>0.;
   // In a sweep the longitudinal offset depends on the frame rate.
   // Only the offset across the wheel should spread its tracks sideways.
   if(rolling){
    let across=o-f.way.xyz*dot(o,f.way.xyz);
    way=f.way.xyz+.55*across/f.map.x;
   }else{way=o/max(length(o),1.e-6)*.55+f.way.xyz;}
  }
 }
 // The third point has a spare copy of the roll. A negative value
 // there is live occlusion only. Clear it when the tyre moves on.
 if(t.x<=0.&&t.y<=0.&&far<=0.){
  if(P>2u){
   let i=2u*b+4u;
   if(tyreShade>0.||path[i].w<0.){path[i].w=select(path[2u*b].w,-tyreShade,tyreShade>0.);}
  }
  return;
 }
 let e1=normalize(cross(up,select(vec3f(1.,0.,0.),vec3f(0.,1.,0.),abs(up.x)>.7)));let e2=cross(up,e1);
 let lot=fract(f32(s)*.754877666);let own=6.2831853*fract(f32(s)*.569840291);
 if(far>t.x){
  let a=vec2f(dot(way,e1),dot(way,e2))+.45*vec2f(cos(own),sin(own));
  let dir=a/max(length(a),1.e-6);
  var z=mix(t.zw,dir,clamp((far-t.x)*3.+.15,0.,1.));
  if(rolling){
   // A small loss of height still lets a tip turn. Use the available
   // lateral reach of a bent strand to set its lay, never add a dent.
   let reach=sqrt(far*(2.-far));
   z=dir*clamp(reach/(1.6*far),1.,5.);
  }
  t.z=z.x;t.w=z.y;
 }
 t.y=max(t.y*w.time.y,min(mark,mark*w.time.z*(.8+.4*lot)));
 t.x=max(far,t.y+(max(t.x,t.y)-t.y)*w.time.x);
 // A light wheel leaves sub-millimetre marks. Retire them only below
 // 0.3% of pile height, within the six decay times scheduled by tread().
 if(t.x<.003){t=vec4f(0.);}
 trod[s]=t;let c=t.x;let push=e1*t.z+e2*t.w;
 var q=root;var was=root;let kept=1.-c;
 var n=aux[b].xyz;var list:array<vec3f,M>;list[0]=root;
 for(var j=1u;j<P;j++){
  let g=pos[b+j].xyz-pos[b+j-1u].xyz;let l=length(g);var d=g/max(l,1.e-9);
  if(c>0.){
   // It gives near the foot of the tuft first, and the ends lie down.
   let v=dot(d,up);let v2=v*clamp(kept*(1.+.7*c*(1.-2.*(f32(j)-.5)/f32(P-1u))),0.,1.);let flat_=d-up*v+push*(1.6*c)+e1*1.e-5;
   d=up*v2+normalize(flat_)*sqrt(max(0.,1.-v2*v2));
  }
  list[j]=list[j-1u]+d*l;
 }
 for(var j=0u;j<P;j++){
  let a=normalize(list[min(P-1u,j+1u)]-list[max(1u,j)-1u]+vec3f(1.e-9));
  n-=a*dot(n,a);let nl=length(n);
  if(nl>1.e-6){n/=nl;}else{n=normalize(cross(a,select(vec3f(1.,0.,0.),vec3f(0.,1.,0.),abs(a.y)<.9)));}
  let i=2u*(b+j);let old_=path[i];last[b+j]=old_;
  // The second point carries how far down the strand is, below 0, for the light.
  let roll=select(6.2831853*fract(f32(s)*.618034),-c,j==1u&&c>0.);
  path[i]=vec4f(list[j],select(roll,-tyreShade,j==2u&&tyreShade>0.));path[i+1u]=vec4f(n,path[i+1u].w);
 }
}
`
);

// src/gpu/strand-sim.mjs
var USES = {
  start: [1, 3, 4],
  splat: [3, 4, 7],
  settle: [7, 8, 11],
  predict: [1, 2, 3, 4, 5, 6, 9, 10, 12, 13],
  spheres: [5, 14],
  neighbours: [2, 14, 15],
  contact: [2, 5, 6, 14, 15, 16],
  chain: [1, 2, 3, 4, 5, 6, 10, 12, 13],
  guide: [1, 2, 3, 4, 5, 6, 10, 12, 13],
  rod: [1, 2, 3, 4, 5, 6, 10, 12, 13, 16],
  frames: [1, 2, 3, 4, 17, 18, 19],
  tread: [1, 2, 3, 17, 18, 20, 21, 22]
};
function strandSim(G, around) {
  const { o, N: N2, S, P, rest, aux, touch, rod, voxel, dim, origin, reach } = G, longest = G.longest, cells = dim.x * dim.y * dim.z, U2 = around.U;
  const solve = !rod ? "chain" : !touch && S <= 16 ? "guide" : "rod";
  const chunks = Math.ceil(S / CHUNK), words = Math.ceil(N2 * chunks / 32);
  const attr = (array, name) => {
    const a = new THREE3.StorageBufferAttribute(array, 4);
    a.name = name;
    return a;
  };
  const shared = { rest: attr(rest, "strand rest"), path: attr(new Float32Array(N2 * P * 8), "strand path"), last: attr(new Float32Array(N2 * P * 4), "strand path before") };
  const grid2 = new THREE3.Storage3DTexture(dim.x, dim.y, dim.z);
  grid2.type = THREE3.HalfFloatType;
  grid2.format = THREE3.RGBAFormat;
  grid2.minFilter = grid2.magFilter = THREE3.LinearFilter;
  grid2.generateMipmaps = false;
  grid2.name = "strand crowd";
  const densities = (points, stride = 4) => crowdOf(G, points, stride), level = () => crowdLevel(G);
  const stats = { rest: G.level ?? level(), rho0: 1, steps: 0, gpuMs: 0 };
  stats.rho0 = stats.rest * (o.crowd ?? 1);
  let spark = 0, sparks = false, stays = 0;
  const f32 = new Float32Array(LAYOUT.total * 4), u32 = new Uint32Array(f32.buffer);
  const put = (at2, ...v) => f32.set(v, at2 * 4);
  function settings2() {
    u32.set([N2, P, chunks, words], LAYOUT.size * 4);
    put(LAYOUT.origin, origin.x, origin.y, origin.z, 1 / voxel);
    put(LAYOUT.crowd, stats.rho0, o.pressure, o.drag, o.contact);
    put(LAYOUT.hold, o.ftl, o.friction, U2.uThick.value, touch && o.collide ? 1 : 0);
    put(LAYOUT.rod, o.firm ?? 1500, (o.inner ?? 1.2) * o.rate / 120, (o.push ?? 1.5) * (120 / o.rate) ** 2, (o.rubs ?? 0.06) * o.rate / 120);
    put(LAYOUT.wear, (o.brake ?? 0.3) * o.rate / 120, (o.still ?? 0.02) / o.rate, (o.contactWidth ?? 0.92) * o.radius, 1.1 * longest * (1 + o.vary) / S + 8e-3);
    put(LAYOUT.misc, o.rate, spark, sparks ? 1 : 0, stays);
  }
  const g = new THREE3.Vector3(), I = new THREE3.Matrix4();
  function surroundings2(first, keep) {
    u32.set([U2.uSpheres.value, U2.uBoxes.value, U2.uFields.value, o.collide && !touch ? 1 : 0], LAYOUT.count * 4);
    g.set(0, -1, 0).applyQuaternion(around.invQ).multiplyScalar(o.gravity / (o.rate * o.rate));
    put(LAYOUT.gravity, g.x, g.y, g.z, 1 - (1 - o.damping) ** (120 / o.rate));
    put(LAYOUT.dim, dim.x, dim.y, dim.z, keep);
    put(LAYOUT.plane, ...U2.uPlane.value.toArray());
    f32.set((first ? around.delta : I).elements, LAYOUT.delta * 4);
    for (let i = 0; i < U2.uSpheres.value; i++) {
      put(LAYOUT.sphere + i, ...U2.uSphere.value[i].toArray());
      put(LAYOUT.sphereVel + i, ...U2.uSphereVel.value[i].toArray());
      const tip = U2.uThick.value * (o.style === "pile" && o.thick == null ? 0.3 : 1);
      put(LAYOUT.sphereSpin + i, ...U2.uSphereSpin.value[i].toArray(), tip);
    }
    for (let i = 0; i < U2.uBoxes.value; i++) {
      put(LAYOUT.boxC + i, ...U2.uBoxC.value[i].toArray());
      put(LAYOUT.boxVel + i, ...U2.uBoxVel.value[i].toArray());
      put(LAYOUT.boxH + i, ...U2.uBoxH.value[i].toArray());
      const e = U2.uBoxR.value[i].elements;
      for (let c = 0; c < 3; c++) put(LAYOUT.boxR + 3 * i + c, e[3 * c], e[3 * c + 1], e[3 * c + 2]);
    }
    for (let i = 0; i < U2.uFields.value; i++) {
      f32.set(U2.uFieldIn.value[i].elements, (LAYOUT.fieldIn + 4 * i) * 4);
      f32.set(U2.uFieldWas.value[i].elements, (LAYOUT.fieldWas + 4 * i) * 4);
    }
  }
  const feet = new Float32Array(8 + PRESSES * 32);
  let module = null, trodden = null, relaid = false;
  let device = null, home = null, pipes = null, buffers = null, views = null, groups = {}, fieldKey = "", felt = false, ready = false, disposed = false, moving = 0, clock = null, encoder = null;
  function open(renderer) {
    const backend = renderer.backend;
    if (!backend?.device) throw Error("Call await renderer.init() first. The WebGPU strands need a WebGPU renderer");
    device = backend.device;
    home = backend;
    const own = (size, extra = 0) => device.createBuffer({ size: Math.max(16, size), usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST | extra });
    const share = (a) => {
      backend.createStorageAttribute(a);
      return backend.get(a).buffer;
    }, pts = N2 * P * 16;
    buffers = [device.createBuffer({ size: f32.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }), share(shared.rest), own(pts), own(pts), own(pts), own(pts), own(pts), own(cells * 16), own(cells * 16)];
    buffers[14] = own(touch ? N2 * chunks * 16 : 16);
    buffers[15] = own(touch ? N2 * chunks * words * 4 : 16);
    buffers[16] = own(touch ? pts * 2 : 16);
    buffers[17] = share(shared.path);
    buffers[18] = share(shared.last);
    buffers[19] = own(16);
    device.queue.writeBuffer(buffers[2], 0, aux);
    renderer.initTexture(grid2);
    const texture5 = backend.get(grid2).texture;
    const none = device.createTexture({ size: [1, 1, 1], dimension: "3d", format: "r16float", usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST });
    device.queue.writeTexture({ texture: none }, new Uint16Array([15360]), { bytesPerRow: 2 }, [1, 1, 1]);
    views = {
      blank: none,
      grid: texture5.createView({ dimension: "3d" }),
      none: none.createView({ dimension: "3d" }),
      smooth: device.createSampler({ magFilter: "linear", minFilter: "linear" }),
      field(t) {
        if (!t || t.image.width === 1) return views.none;
        renderer.initTexture(t);
        return backend.get(t).texture.createView({ dimension: "3d" });
      }
    };
    module = device.createShaderModule({ code: simWGSL(P, touch ? 3 : o.solves ?? 2, solve === "guide"), label: "strand simulation" });
    const wanted = ["start", "splat", "settle", "predict", ...touch ? ["spheres", "neighbours", "contact"] : [], solve, "frames"];
    pipes = Object.fromEntries(wanted.map((k) => [k, device.createComputePipeline({ label: "strands " + k, layout: "auto", compute: { module, entryPoint: k } })]));
    if (device.features.has("timestamp-query")) {
      clock = { set: device.createQuerySet({ type: "timestamp", count: 2 }), out: device.createBuffer({ size: 16, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC }), read: device.createBuffer({ size: 16, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }), busy: false, ms: [] };
    }
    settings2();
  }
  function bind(name) {
    const key = U2.tFieldA.value.uuid + U2.tFieldB.value.uuid;
    if (key !== fieldKey) {
      fieldKey = key;
      groups = {};
      views.a = views.field(U2.tFieldA.value);
      views.b = views.field(U2.tFieldB.value);
    }
    return groups[name] ??= device.createBindGroup({ layout: pipes[name].getBindGroupLayout(0), entries: [0, ...USES[name]].map((b) => ({
      binding: b,
      resource: b === 9 || b === 11 ? views.grid : b === 10 ? views.smooth : b === 12 ? views.a : b === 13 ? views.b : { buffer: buffers[b] }
    })) });
  }
  function run(pass, name, count, size = 64) {
    const n = Math.ceil(count / size);
    pass.setPipeline(pipes[name]);
    pass.setBindGroup(0, bind(name));
    pass.dispatchWorkgroups(Math.min(65535, n), Math.ceil(n / 65535));
  }
  let revision = 0;
  function submit(jobs, times) {
    device.queue.writeBuffer(buffers[0], 0, f32);
    encoder = device.createCommandEncoder();
    const pass = encoder.beginComputePass(times ? { timestampWrites: { querySet: clock.set, ...times } } : void 0);
    for (const j of jobs) run(pass, ...j);
    pass.end();
    return () => {
      device.queue.submit([encoder.finish()]);
      revision++;
    };
  }
  const crowd = () => [["splat", N2 * P], ["settle", cells]];
  function step4(renderer, dt) {
    if (disposed) return 0;
    if (!device) open(renderer);
    if (!ready) {
      surroundings2(true, 0);
      submit([["start", N2 * P]])();
      dt = Math.max(dt, 1 / o.rate);
    }
    const { n, asleep } = around.advance(dt);
    stats.asleep = asleep;
    if (!n && ready) {
      if (moving || sparks) {
        moving = sparks ? 2 : moving - 1;
        submit([["frames", N2]])();
        relaid = true;
      }
      return 0;
    }
    moving = sparks ? 2 : 1;
    const timing = clock && !clock.busy && n > 0;
    for (let i = 0; i < n; i++) {
      around.setColliders((i + 1) / n, n);
      const averaged = o.collide && !touch && i === 0;
      surroundings2(i === 0, averaged && felt ? o.memory : 0);
      const jobs = [];
      if (averaged) {
        jobs.push(...crowd());
        felt = true;
      }
      jobs.push(["predict", N2 * P]);
      if (touch && o.collide) {
        jobs.push(["spheres", N2 * chunks]);
        if (i === 0) jobs.push(["neighbours", N2 * chunks * words]);
        jobs.push(["contact", N2 * P]);
      }
      jobs.push([solve, N2, rod ? 16 : 64]);
      submit(jobs, timing && i === 0 ? { beginningOfPassWriteIndex: 0 } : void 0)();
      stats.steps++;
    }
    const shade = !o.collide || touch || !felt;
    surroundings2(false, 0);
    const send = submit([...shade ? crowd() : [], ["frames", N2]], timing ? { endOfPassWriteIndex: 1 } : void 0);
    if (timing) {
      encoder.resolveQuerySet(clock.set, 0, 2, clock.out, 0);
      encoder.copyBufferToBuffer(clock.out, 0, clock.read, 0, 16);
    }
    send();
    relaid = true;
    if (timing) {
      clock.busy = true;
      clock.read.mapAsync(GPUMapMode.READ).then(() => {
        const t = new BigInt64Array(clock.read.getMappedRange()), ms = Number(t[1] - t[0]) / 1e6;
        clock.read.unmap();
        clock.busy = false;
        if (ms >= 0) {
          clock.ms.push(ms);
          if (clock.ms.length > 30) clock.ms.shift();
          stats.gpuMs = [...clock.ms].sort((a, b) => a - b)[clock.ms.length >> 1];
        }
      }, () => {
      });
    }
    if (!ready) {
      ready = true;
      submit([["frames", N2]])();
    }
    return n;
  }
  async function copy(b, bytes) {
    const to = device.createBuffer({ size: bytes, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }), e = device.createCommandEncoder();
    e.copyBufferToBuffer(buffers[b], 0, to, 0, bytes);
    device.queue.submit([e.finish()]);
    await to.mapAsync(GPUMapMode.READ);
    const out = new Float32Array(to.getMappedRange().slice(0));
    to.destroy();
    return out;
  }
  return {
    shared,
    grid: grid2,
    stats,
    densities,
    settings: settings2,
    // An optional viewer pass bends the display path after simulation, before
    // strand selection. Leave the particle state and sleeping piles alone.
    step(renderer, dt) {
      const n = step4(renderer, dt);
      if (ready && !disposed && this?.deform && this.deform({ device, aux: buffers[2], pos: buffers[3], path: buffers[17], last: buffers[18] }, dt)) revision++;
      return n;
    },
    get revision() {
      return revision;
    },
    get device() {
      return device;
    },
    get buffers() {
      return buffers;
    },
    // Static. t: the time now, by any clock; hits: four numbers a strand, how hard (0 to 1), when by that clock, which way
    // (an angle) and how many swings a second. Hits are only sent when they change. null ends it.
    // stay: the share of a jolt that is kept, as a pose, until the next one.
    jolt(t, hits, stay = 0) {
      if (!device) return false;
      if (hits) {
        if (buffers[19].size < N2 * 16) {
          buffers[19].destroy();
          buffers[19] = device.createBuffer({ size: N2 * 16, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
          delete groups.frames;
        }
        device.queue.writeBuffer(buffers[19], 0, hits);
      }
      sparks = t != null && buffers[19].size >= N2 * 16;
      if (sparks) spark = t;
      stays = stay;
      put(LAYOUT.misc, o.rate, spark, sparks ? 1 : 0, stays);
      return sparks;
    },
    // Something stands on the pile, or stood on it. presses: up to eight of {into: Matrix4 from the pile's own space to that of
    // the thing, metres, y up; ball: Vector3 in the pile's space and radius r; way: where it is going, up to 1 long; load: 1 if it bears weight, 0 if it only brushes by; map: {x, z,
    // per: cells a metre, w, h, at}: its underside as heights, a grid that starts at cell `at` of soles, 9 where there is none}.
    // soles: Float32Array, the same one every time. spring: seconds to come up again; stay: share that lasts; fade: seconds of that. weight: how much further down than the underside the strands go, metres.
    tread(dt, { presses = [], soles, up = [0, 0, 1], spring: spring2 = 0.28, stay = 0.7, fade = 75, least = 0.16, weight = 4e-3 }) {
      if (!ready || disposed) return false;
      const t = trodden ??= { soles: null, rest: 1e9, due: 0, still: 0, key: "" };
      if (!presses.length && t.rest > Math.max(8 * spring2, 6 * fade) && !t.due) return false;
      t.due += dt;
      if (presses.length) t.rest = 0;
      else t.rest += dt;
      const key = presses.map((p) => [
        p.profile,
        p.load,
        p.map.x,
        p.map.z,
        p.map.per,
        p.map.at,
        least,
        ...p.into.elements.map((v) => v.toFixed(4))
      ].join()).join("|");
      t.still = key === t.key && key ? t.still + dt : 0;
      t.key = key;
      const busy = presses.length ? t.still < 1.5 : t.rest < 8 * spring2;
      if (!busy && t.due < Math.min(0.35, 0.09 * fade) && !relaid && t.rest < Math.max(8 * spring2, 6 * fade)) return false;
      relaid = false;
      if (t.soles !== soles) {
        t.soles = soles;
        pipes.tread ??= device.createComputePipeline({ label: "strands tread", layout: "auto", compute: { module, entryPoint: "tread" } });
        buffers[20] ??= device.createBuffer({ size: N2 * 16, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST });
        buffers[21] ??= device.createBuffer({ size: feet.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
        buffers[22]?.destroy();
        buffers[22] = device.createBuffer({ size: soles.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
        device.queue.writeBuffer(buffers[22], 0, soles);
        delete groups.tread;
      }
      const m = Math.min(PRESSES, presses.length);
      feet.set([...up, m, Math.exp(-t.due / spring2), Math.exp(-t.due / fade), stay, least]);
      t.due = 0;
      for (let i = 0; i < m; i++) {
        const p = presses[i], o2 = 8 + 32 * i, q = p.map;
        feet.set(p.into.elements, o2);
        feet.set([p.ball.x, p.ball.y, p.ball.z, p.r, p.way.x, p.way.y, p.way.z, weight * (p.load ?? 1), q.x, q.z, q.per, q.at, q.w, q.h, p.load ?? 1, p.profile ?? 0], o2 + 16);
      }
      device.queue.writeBuffer(buffers[21], 0, feet);
      submit([["tread", N2]])();
      return true;
    },
    clearTread() {
      if (!ready || disposed || !trodden || !buffers[20]) return;
      const cmd = device.createCommandEncoder();
      cmd.clearBuffer(buffers[20]);
      device.queue.submit([cmd.finish()]);
      trodden = null;
      submit([["frames", N2]])();
    },
    // The strands stand still in their paths: nothing has moved since the last frame.
    still() {
      if (ready) submit([["frames", N2]])();
    },
    regroom() {
      if (device) {
        device.queue.writeBuffer(buffers[1], 0, rest);
        device.queue.writeBuffer(buffers[2], 0, aux);
      }
    },
    relevel() {
      stats.rest = level();
      stats.rho0 = stats.rest * (o.crowd ?? 1);
      settings2();
    },
    read: () => copy(3, N2 * P * 16),
    copy,
    dispose() {
      disposed = true;
      if (home) for (const a of Object.values(shared)) release(home, a);
      views?.blank.destroy();
      if (buffers) buffers.forEach((b, i) => {
        if (![1, 17, 18].includes(i)) b?.destroy();
      });
      grid2.dispose();
      clock?.set.destroy();
    }
  };
}

// src/gpu/strand-draw.mjs
import * as THREE6 from "three/webgpu";
import { Fn, pow as pow2, uniformArray, uniform as uniform2, storage as storage2, wgsl, wgslFn as wgslFn3, texture3D, sampler, positionGeometry, positionPrevious, attribute, instanceIndex, varying, transformNormalToView, normalize as normalize2, length, floor, fwidth, max, float as float2, uint, select, vec2, vec3 as vec32, vec4 as vec42, int, interleavedGradientNoise, screenCoordinate, positionViewDirection as positionViewDirection2, normalGeometry, abs, mix as mix3, smoothstep as smoothstep2, dot as dot2 } from "three/tsl";

// src/gpu/strand-material.mjs
import * as THREE4 from "three/webgpu";
import { positionViewDirection, vec3, vec4, mix as mix2, pow, clamp as clamp3, dot, diffuseColor, uniform, cameraViewMatrix, smoothstep, normalize, sqrt, float } from "three/tsl";
var relief = uniform(0.4);
var StrandLighting = class extends THREE4.PhysicalLightingModel {
  constructor(strand) {
    super();
    this.strand = strand;
  }
  direct({ lightDirection, lightColor, lightNode, reflectedLight }) {
    const { room } = this.strand;
    let lit = this.strand.lit(lightDirection, positionViewDirection);
    const cut = this.strand.carving;
    if (cut) {
      const broad = dot(cut.face, lightDirection).max(0).mul(0.174).add(0.032);
      lit = mix2(lit, this.strand.mean.rgb.mul(this.strand.light).mul(broad), cut.far);
    }
    const flux = room?.resolve ? room.resolve.direct(lit, lightDirection) : lit;
    let incoming = room ? room.light({ lightNode, lightColor }) : lightColor;
    if (cut) {
      const turn = dot(cut.edge.xyz, lightDirection).mul(1.55).add(1).clamp(0.22, 1.85);
      incoming = incoming.mul(turn).mul(cut.edge.w.oneMinus());
    }
    reflectedLight.directDiffuse.addAssign(incoming.mul(room?.objects ? flux.add(room.objects.direct(lightDirection)) : flux));
  }
  indirect(builder) {
    const c = builder.context, found = c.indirectDiffuse, { hands } = this.strand;
    if (found && hands) {
      const f = found.toVar(), seen = pow(clamp3(f.a.oneMinus(), 1e-3, 1), hands.mul(dot(clamp3(diffuseColor.rgb, 0, 1), vec3(0.21, 0.72, 0.07))).add(1).reciprocal());
      c.indirectDiffuse = vec4(f.rgb, seen.oneMinus());
    }
    super.indirect(builder);
    if (found) c.indirectDiffuse = found;
    const { reflectedLight } = builder.context, { open, gloss, light, bounce, halo } = this.strand;
    if (bounce) {
      const lets = clamp3(open, 1e-3, 1).toVar();
      reflectedLight.indirectDiffuse.mulAssign(mix2(vec3(lets), pow(vec3(lets), clamp3(diffuseColor.rgb, 0, 1).mul(-0.55).add(1)), 0.7).mul(light));
      reflectedLight.indirectSpecular.mulAssign(lets.mul(lets).mul(0.5).mul(gloss).mul(light));
    } else {
      reflectedLight.indirectDiffuse.mulAssign(open.mul(light));
      reflectedLight.indirectSpecular.mulAssign(gloss);
    }
    const toward = builder.context.strandToward ?? this.strand.room?.toward, { face, along } = this.strand;
    if (toward && face) {
      const L = cameraViewMatrix.transformDirection(toward.xyz).toVar(), part = toward.w.mul(relief).mul(1.5).min(1).toVar(), turn = smoothstep(-0.75, 1, dot(normalize(face), L));
      reflectedLight.indirectDiffuse.mulAssign(mix2(float(1), turn.mul(1.2).add(0.3), part));
      const h = dot(normalize(along), normalize(L.add(positionViewDirection))), shine2 = pow(sqrt(h.mul(h).oneMinus().max(0)), 18).mul(turn).mul(clamp3(open, 0, 1)).mul(part);
      reflectedLight.indirectDiffuse.addAssign(builder.context.irradiance.mul(mix2(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)).add(0.03)), 0.3)).mul(shine2).mul(light).mul(0.08));
    }
    if (halo) reflectedLight.indirectDiffuse.addAssign(builder.context.irradiance.mul(halo).mul(light).mul(0.25));
    const { room, pile: pile2 } = this.strand, lift = room?.lift?.() ?? (pile2 && room?.pile ? mix2(vec3(1), room.pile(clamp3(diffuseColor.rgb, 0, 1)), pile2) : null);
    if (this.strand.carving) {
      const average = c.irradiance.mul(this.strand.mean.rgb).mul(light).mul(0.15);
      reflectedLight.indirectDiffuse.assign(mix2(reflectedLight.indirectDiffuse, average, this.strand.carving.far));
    }
    if (room?.resolve) reflectedLight.indirectDiffuse.assign(room.resolve.indirect(reflectedLight.indirectDiffuse, c.irradiance));
    if (room?.ambient) {
      reflectedLight.indirectDiffuse.mulAssign(room.ambient);
      reflectedLight.indirectSpecular.mulAssign(room.ambient);
    }
    const { scatter: scatter2, mean } = this.strand;
    if (scatter2) {
      const albedo = dot(mean.rgb, vec3(0.21, 0.72, 0.07)).mul(2.6).clamp();
      const tint = mix2(diffuseColor.rgb.clamp(0, 1), mean.rgb, 0.45);
      const hidden = smoothstep(0.12, 0.58, open).oneMinus().mul(smoothstep(1.8, 8.6, mean.w));
      const fill = c.irradiance.mul(tint).mul(light).mul(albedo).mul(hidden).mul(scatter2 / Math.PI);
      const incoming = room?.ambient ? fill.mul(mix2(float(1), room.ambient, 0.5)) : fill;
      reflectedLight.indirectDiffuse.addAssign(incoming.sub(reflectedLight.indirectDiffuse.mul(0.4)).max(0));
    }
    if (room?.objects) reflectedLight.indirectDiffuse.addAssign(room.objects.indirect(c.irradiance));
    const down = this.strand.compression;
    if (down && !room?.lift && this.strand.pile) {
      const nap2 = down.mul(-1.55).exp().mul(0.82).add(0.18);
      reflectedLight.directDiffuse.mulAssign(nap2);
      reflectedLight.indirectDiffuse.mulAssign(nap2);
    }
    if (this.strand.carving) {
      const sky2 = this.strand.carving.edge.w.oneMinus();
      reflectedLight.indirectDiffuse.mulAssign(sky2);
      reflectedLight.indirectSpecular.mulAssign(sky2);
    }
    if (lift) {
      reflectedLight.directDiffuse.mulAssign(lift);
      reflectedLight.indirectDiffuse.mulAssign(lift);
    }
  }
};
function coverSamples(m, alpha) {
  Object.assign(m, { alphaToCoverage: true, opacityNode: alpha, maskNode: alpha.greaterThan(2e-3), blending: THREE4.CustomBlending, blendSrc: THREE4.OneFactor, blendDst: THREE4.ZeroFactor, blendSrcAlpha: THREE4.ZeroFactor, blendDstAlpha: THREE4.OneFactor });
}
var StrandMaterial = class extends THREE4.MeshStandardNodeMaterial {
  static get type() {
    return "StrandMaterial";
  }
  constructor(options) {
    super(options);
    this.strand = null;
  }
  setupLightingModel() {
    return new StrandLighting(this.strand);
  }
};

// src/gpu/fibre-table.mjs
import * as THREE5 from "three/webgpu";
var A = [
  [[0.6239578, -0.0466973, 0.0908104, -0.5824277], [0.0533282, -0.4003268, -1.9842436, 0.4271701], [0.7795888, -0.616173, 0.1804656, 0.9627748], [1.2964034, -0.2986278, 1.291254, 0.7431719]],
  [[-1.9691954, -0.2663802, -1.5429352, 2.388058], [-0.1525605, 0.6866495, 0.8525189, -0.146573], [-0.075153, -0.4553477, 0.0197255, 0.0397753], [-0.0290971, 0.5923193, -0.6646243, -0.9235281]],
  [[0.902748, 1.0842186, -1.7455196, -0.4393232], [-0.5003219, 0.6518271, -0.3412625, -0.8318378], [0.5319563, 0.5179703, 1.1622475, 0.5083273], [-0.888865, -0.2603319, 0.2458447, -0.2322318]],
  [[-0.5034857, -1.0997461, 0.8014243, -1.7137415], [-0.5047454, 0.3454505, -2.5083383, -0.2698487], [3.6582756, -2.3665311, -80351e-7, -0.2466192], [-2.1258933, -3.1630803, 3.0277261, 1.1056204]]
];
var B = [
  [[0.5051452, 1.074151, -0.1080026, 0.4214798], [0.6725339, 1.4495499, -0.0942254, 0.2741196], [1.1368718, 0.3043256, 0.1340642, 0.2179099], [-0.0149735, -0.1718628, -0.1592835, 0.3414082]],
  [[0.6549112, 1.3993062, 18113e-7, 0.4549075], [0.2518775, 1.3120277, -0.2032326, -0.3077476], [0.5876819, 0.3749723, 0.0373542, 0.7121562], [-0.0133649, -6092e-7, -0.1817324, -0.3924135]],
  [[1.4025867, 0.9413159, 0.1139312, 0.4328801], [-0.1142182, 0.2251524, 0.1019865, -0.3685553], [-0.1909733, 0.0213491, 0.1373575, 0.3060552], [-0.2265249, 0.2349312, -0.3598279, -0.5531003]]
];
var C = [-0.035411, -0.0709758, -0.1844269];
var energy = [0.18, 2.9, 0.93];
function evaluate(m, az, d, hidden, out) {
  const x = 2 * m / (m + 0.38) - 1, y = 2 * az - 1, z = 2 * d / (d + 0.39) - 1;
  for (let i = 0; i < 4; i++) {
    const row = A[i];
    for (let j = 0; j < 4; j++) {
      const k = row[0][j] * x + row[1][j] * y + row[2][j] * z + row[3][j];
      hidden[4 * i + j] = k / Math.sqrt(1 + k * k);
    }
  }
  for (let k = 0; k < 3; k++) {
    let sum = C[k];
    for (let i = 0; i < 4; i++) {
      const row = B[k][i], b = 4 * i;
      sum += row[0] * hidden[b] + row[1] * hidden[b + 1] + row[2] * hidden[b + 2] + row[3] * hidden[b + 3];
    }
    const v = Math.min(1, Math.max(0, sum));
    out[k] = energy[k] * v * v;
  }
  return out;
}
var N = 32;
var table = null;
function fibreTable() {
  if (table) return table;
  const data = new Uint16Array(4 * N ** 3), half = THREE5.DataUtils.toHalfFloat, back2 = (u, k) => {
    const v = u / (1 + k);
    return k * v / (1 - v);
  };
  const hidden = new Float64Array(16), f = new Float64Array(3);
  for (let c = 0, n = 0; c < N; c++) for (let b = 0; b < N; b++) for (let a = 0; a < N; a++) {
    evaluate(back2(a / (N - 1), 0.38), b / (N - 1), back2(c / (N - 1), 0.39), hidden, f);
    data[n++] = half(f[0]);
    data[n++] = half(f[1]);
    data[n++] = half(f[2]);
    data[n++] = half(1);
  }
  table = new THREE5.Data3DTexture(data, N, N, N);
  table.type = THREE5.HalfFloatType;
  table.format = THREE5.RGBAFormat;
  table.minFilter = table.magFilter = THREE5.LinearFilter;
  table.unpackAlignment = 1;
  table.needsUpdate = true;
  table.name = "Fibre light";
  return table;
}
var lookWGSL = (
  /*wgsl*/
  `
fn fibreFlux(m:f32,az:f32,d:f32,q:texture_3d<f32>,s:sampler)->vec3f{
 let u=vec3f(1.38*m/(m+.38),az,1.39*d/(d+.39));
 return textureSampleLevel(q,s,(u*${N - 1}.+.5)/${N}.,0.).rgb;
}
`
);

// src/gpu/projected-detail.mjs
import { cameraProjectionMatrix, modelViewMatrix, wgslFn } from "three/tsl";
var broadEnd = 4.5 / 800;
var fineStart = 9 / 800;
var project = wgslFn(
  /*wgsl*/
  `
fn projectedDetail(root:vec3f,radius:f32,mv:mat4x4f,proj:mat4x4f,mode:f32)->f32{
 if(mode>=0.){return mode;}
 let origin=mv*vec4f(root,1.);
 // Clip W carries view depth for perspective and stays one for orthographic.
 let w=(proj*origin).w;
 let width=radius*length(mv[0].xyz)*abs(proj[1].y)/max(w,1.e-8);
 return smoothstep(${broadEnd},${fineStart},width);
}`
);
var detailAtRoot = (root, radius, mode) => project(root, radius, modelViewMatrix, cameraProjectionMatrix, mode);

// src/gpu/once.mjs
import { wgslFn as wgslFn2 } from "three/tsl";
function once(code, name, head, run) {
  const start = wgslFn2(`fn ${name}_run(${head})->f32{${run}return 1.;}`, [code]), ran = /* @__PURE__ */ new WeakMap();
  return (out, type) => (a) => {
    if (!ran.has(a)) ran.set(a, start(a).toVar());
    return wgslFn2(`fn ${name}_${out}(ran:f32)->${type}{return ${out};}`, [code])({ ran: ran.get(a) });
  };
}

// src/gpu/yarn-profile.mjs
import { StorageBufferAttribute as StorageBufferAttribute2 } from "three/webgpu";
import { storage } from "three/tsl";

// src/gpu/fibre-light-wgsl.mjs
var fibreWGSL = lookWGSL + /*wgsl*/
`
// Unit directions in one common space, pointing out from the surface.
// The projected width goes to zero for light along the fibre.
fn fibreLight(axis:vec3f,L:vec3f,V:vec3f,packedDepth:f32,t:texture_3d<f32>,s:sampler)->vec3f{
 let p=dot(axis,L);let q=dot(axis,V);
 let width2=max(0.,1.-p*p);
 let cosPhi=(dot(L,V)-p*q)*inverseSqrt(width2*max(0.,1.-q*q)+.0005);
 let az=sqrt(clamp(.5+.5*cosPhi,0.,1.));
 return sqrt(width2)*fibreFlux(abs(p+q),az,clamp(packedDepth,0.,1.),t,s);
}

fn diffuseYarn(dye:vec3f,flux:vec3f,facing:f32,rim:f32,exposed:f32)->vec3f{
 let pigment=max(vec3f(0.),dye);
 let wrap=1.-smoothstep(-.85,.95,facing);
 let escape=mix(.31,1.,clamp(exposed,0.,1.));
 let path=mix(.17,.69,wrap)+.15*rim;
 // Saturate the forward lobe. Power stays dye filtered in the shadows.
 let through=flux.g/(1.+.8*flux.g);
 let shortPath=mix(pigment,sqrt(pigment),vec3f(.21+.31*rim));
 return pigment*(.32*flux.b+.066*wrap)
       +shortPath*escape*(path*(.105+.84*through)+.105*rim);
}
`;

// src/gpu/pile-lod.mjs
var FEW = 0.34;
var FAR = 0.3;
var NEAR = 1.15;
var PROTECT = 0.75;
var DISTANT = 1.5;
var RESOLVED = 0.8;
var floors = { cinematic: FEW, balanced: 0.3, lightweight: 0.22 };
function pileQuality(quality = "balanced") {
  if (typeof quality !== "string" || !Object.hasOwn(floors, quality)) throw RangeError('Use quality "cinematic", "balanced" or "lightweight"');
  return quality;
}
var pileFloor = (quality) => floors[quality];
function pileLighting(value = "auto") {
  if (value !== "auto" && value !== "tuft" && value !== "fibre") throw RangeError('Use pileLighting "auto", "tuft" or "fibre"');
  return value;
}
var shareWGSL = (
  /*wgsl*/
  `
fn rPileShare(px:f32,metres:f32,limit:f32)->f32{
 var base=max(limit,${FEW});
 if(limit<${FEW} && px<${RESOLVED} && metres>${PROTECT}){
  let far=smoothstep(${PROTECT},${DISTANT},metres)*(1.-smoothstep(${FAR},${RESOLVED},px));
  base=mix(base,limit,far);
 }
 return mix(base,1.,smoothstep(${FAR},${NEAR},px));
}
`
);
function pickCount(n, limit2, nearest, radius, lens) {
  if (limit2 === 1 || nearest <= DISTANT || nearest * FAR <= 0.5 * radius * lens) return n;
  return Math.min(n, Math.ceil(n * limit2 / 0.94) + 1);
}

// src/gpu/rope-wgsl.mjs
var BENDS = 11;
var SEG = (n) => n ? 8 : 11;
var SET = { form: 0, ends: 1, grown: 2, look: 3, hair: 4, body: 5, kind: 6, origin: 7, dim: 8, eye: 9, thread: 10, loose: 11, brush: 12, nub: 13, ply: 14, lock: 15, tress: 16, pass: 17, up: 18, braid: 19, sewn: 20, profile: 21, total: 22 };
var U = (k) => `ropeSet.value[${SET[k]}]`;
var fixedCut = { "kind.x": 1, "brush.x": 1, "sewn.x": 0, "braid.x": 0, "lock.x": 0, "pass.w": 0, "nub.z": 0, "kind.w": 0 };
function cutProgram(code) {
  for (const [key, value] of Object.entries(fixedCut)) {
    const [field, channel] = key.split(".");
    code = code.replaceAll(U(field) + "." + channel, value.toFixed(1));
  }
  return code;
}
var NOISE = (
  /*wgsl*/
  `
fn rHash3(v0:vec3u)->vec3u{var v=v0*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>vec3u(16u);v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
fn rRnd(a:i32,b:i32,c:i32)->f32{let v=rHash3(bitcast<vec3u>(vec3i(a,b,c)));return f32((v.x^v.z)>>8u)/16777216.;}
// Value noise in -1..1. x repeats every n cells, so it closes round a strand.
fn rNoise(p:vec2f,n:i32,seed:i32)->f32{
 let q=floor(p);let i=vec2i(q);var g=p-q;g=g*g*(3.-2.*g);
 let raw=i.x%n;let a=select(raw,raw+n,raw<0);let b=select(a+1,0,a+1==n);
 return 2.*mix(mix(rRnd(a,i.y,seed),rRnd(b,i.y,seed),g.x),mix(rRnd(a,i.y+1,seed),rRnd(b,i.y+1,seed),g.x),g.y)-1.;
}
// Noise along a strand repeats once around it. The two horizontal
// neighbours are identical there, so only sample along the length.
fn rLine(y:f32,seed:i32)->f32{
 let row=floor(y);let i=i32(row);let g=y-row;
 return 2.*mix(rRnd(0,i,seed),rRnd(0,i+1,seed),g*g*(3.-2.*g))-1.;
}
fn rMod(x:f32,y:f32)->f32{return x-y*floor(x/y);}
`
);
var SHAPE = shareWGSL + /*wgsl*/
`
var<private> sId:i32;var<private> sP:i32;var<private> sR:f32;var<private> sLen:f32;var<private> sRoll:f32;var<private> sTwist:f32;var<private> sWear:f32;var<private> sTip:f32;var<private> sWrap:vec2f;var<private> sPx:f32;var<private> sWisp:f32;var<private> sBare:f32;var<private> sKeep:f32;var<private> sDown:f32;
fn rFetch(x:i32)->vec4f{return ropePath.value[sId*2*sP+x];}
fn rDensity(g:texture_3d<f32>,s:sampler,p_:vec3f)->f32{
 // Trodden down, a tuft has as much light as it had: its neighbours went down with it.
 var p=p_;if(sDown>0.){let up=${U("up")}.xyz;p+=up*max(0.,dot(p-rFetch(0).xyz,up))*sDown/(1.-sDown);}
 let q=(p-${U("origin")}.xyz)*${U("origin")}.w;let d=${U("dim")}.xyz;
 if(any(q<vec3f(0.))||any(q>d)){return 0.;}
 return textureSampleLevel(g,s,q/d,0.).w;
}
fn rPixel(p:vec3f)->f32{return length(${U("eye")}.xyz-p)/${U("eye")}.w;}
fn rHeld(t:f32)->f32{if(${U("kind")}.w<.5){return 0.;}let b=ropeBeads.value[sId];return step(b.x,t)*step(t,b.y);}
fn rSpeed(t:f32)->vec3f{
 if(sP<7){return vec3f(0.);}
 let s=clamp(t*sKeep*f32(sP-1),4.,f32(sP-1)-.001);let i=i32(s);let a=rFetch(2*i+1).w;let b=rFetch(2*i+3).w;
 let u=vec3f(rMod(a,256.),rMod(floor(a/256.),256.),floor(a/65536.));let v=vec3f(rMod(b,256.),rMod(floor(b/256.),256.),floor(b/65536.));
 return (mix(u,v,s-f32(i))-128.)*4./127.*smoothstep(0.,.25,t);
}
var<private> sMean:vec4f;var<private> sRoot:vec3f;var<private> sNap:vec4f;var<private> sAxis:vec3f;
var<private> sUnit:f32;
fn rStrand(id:u32){
 sId=i32(id);sP=i32(${U("kind")}.z);let R=${U("body")}.x;let cut=${U("kind")}.x;
 sRoot=rFetch(0).xyz;sR=R*rFetch(3).w;sRoll=rFetch(0).w;sDown=min(.9,max(0.,-rFetch(2).w));
 // Cut shorter by the caller: everything below runs over the part that is left, 0 to 1.
 // As the brush opens, measure the cut in physical yarn radii. Using
 // the grouped footprint here can push the cut right through the root.
 let tip=rFetch(2*sP-2).xyz;
 sPx=.5*R/rPixel(tip);
 sUnit=mix(1.,${U("sewn")}.w,smoothstep(7.,17.,sPx));
 sKeep=1.;if(${U("nub")}.y>.5){sKeep=clamp(ropeBeads.value[sId].z,0.,1.);}sLen=rFetch(5).w*max(sKeep,.02)/(sR*sUnit);
 // Far away a pile's strands are finer than a pixel. Some shrink out of the
 // way, each at its own distance, and the rest widen to cover for them.
 if(cut>.5&&${U("nub")}.z<.5){
  let dist=length(${U("eye")}.xyz-rFetch(0).xyz);
  let few=rPileShare(.5*R/(dist/${U("eye")}.w),dist,${U("pass")}.y);
  let rank=(f32(sId)+.5)/${U("dim")}.w;sR*=pow(few,-.6)*max(.001,1.-smoothstep(few-.06,few,rank*(1.-.06)));
  // At very small sizes more of the remaining tufts are partway through
  // the taper. Recover the lost coverage over the backing.
  sR*=1.+1.25*max(0.,${FEW}-few);
 }
 // Below one pixel the loose ends disappear. Give their coverage to
 // the surviving tuft instead of exposing the dark cloth through gaps.
 if(${U("pass")}.w>0.){sR*=1.+.36*(1.-smoothstep(.45,1.28,.5*R/rPixel(rFetch(0).xyz)));}
 let form=${U("form")};
 sTwist=form.y*sUnit*(.72+.6*rRnd(sId,1,7))*select(1.,-1.,form.x<.5&&rRnd(sId,2,7)<.5);
 sWear=0.;sBare=0.;if(sP>3){sWear=rFetch(7).w;sBare=floor(.5*sWear+.01)/31.;sWear-=62.*sBare;}
 sNap=vec4f(0.);sAxis=tip-sRoot;
 if(sP>2){sNap.w=max(0.,-rFetch(4).w);}
 if(sDown>.003&&sDown<.18){
  let seen=smoothstep(.003,.01,sDown)*(1.-smoothstep(.05,.18,sDown));
  sNap=vec4f((tip-sRoot)*(seen/max(1.e-6,rFetch(5).w)),sNap.w);
 }
 sMean=vec4f(rDyeAt(1.),sPx);
 // Too small for its fibres and big enough to see, a cut end is a few wisps of them.
 sWisp=min(1.,${U("brush")}.w)*smoothstep(1.1,2.6,sPx)*(1.-smoothstep(5.,15.,sPx))*(1.-.5*min(1.,1.6*${U("nub")}.x));
 // A cut end opens into a brush once its hairs are wide enough to draw.
 let ends=${U("ends")};
 if(cut>.5){sTip=mix(1.,ends.y,smoothstep(1.5,select(7.,3.,${U("brush")}.x>0.),sPx));}else{sTip=ends.y*(.55+.9*rRnd(sId,8,7));}
 // A length of thread wound round some strands.
 let at=.22+.5*rRnd(sId,4,7);let wide=(2.5+5.*rRnd(sId,5,7))/sLen;
 sWrap=select(vec2f(-2.),vec2f(at,at+wide),rRnd(sId,3,7)<ends.z);
}
struct Spine{at:vec3f,along:vec3f,lat:vec3f,vert:vec3f}
fn rSpine(t:f32)->Spine{
 let n=sP-1;var s=clamp(t*sKeep,0.,1.)*f32(n);if(${U("sewn")}.x>0.){s=1.+clamp(t,0.,1.)*f32(n-2);}let i=min(n-1,i32(s));let g=s-f32(i);
 // A long sewn piece spans more than one pad. A negative roll on the
 // spare end control denotes contact sampled per point along the braid.
 if(${U("sewn")}.x>0.&&rFetch(2*n).w<0.){
  sDown=mix(max(0.,-rFetch(2*i).w),max(0.,-rFetch(2*i+2).w),g);
 }
 let b=rFetch(2*i).xyz;let c=rFetch(2*i+2).xyz;
 var a=2.*b-c;if(i>0){a=rFetch(2*i-2).xyz;}var d=2.*c-b;if(i+2<=n){d=rFetch(2*i+4).xyz;}
 var o:Spine;
 o.at=.5*(2.*b+(c-a)*g+(2.*a-5.*b+4.*c-d)*g*g+(3.*b-a-3.*c+d)*g*g*g);
 o.along=normalize((c-a)+2.*(2.*a-5.*b+4.*c-d)*g+3.*(3.*b-a-3.*c+d)*g*g+vec3f(1.e-9));
 let l=mix(rFetch(2*i+1).xyz,rFetch(2*i+3).xyz,g);
 o.lat=normalize(l-o.along*dot(l,o.along)+vec3f(1.e-9));o.vert=cross(o.along,o.lat);
 // No strand is wound dead straight: its middle wanders.
 let x=t*sLen;let k=${U("form")}.w*sR*smoothstep(0.,3.,x);
 o.at+=k*(o.lat*rLine(x*.22,sId+11)+o.vert*rLine(x*.22,sId+23));
 o.at+=o.along*max(0.,t-1.)*sLen*sR*sUnit;
 // A loc draws together where it leaves the scalp, and starts under the skin.
 if(${U("kind")}.x<.5&&${U("sewn")}.x==0.){o.at-=o.along*sR*1.1*(1.-smoothstep(0.,1.6,x));}
 return o;
}
// How far the strand's middle has moved since the last picture.
fn rMoved(t:f32)->vec3f{
 let n=sP-1;let s=clamp(t*sKeep,0.,1.)*f32(n);let i=min(n-1,i32(s));let k=sId*sP+i;
 return mix(rFetch(2*i).xyz-ropeLast.value[k].xyz,rFetch(2*i+2).xyz-ropeLast.value[k+1].xyz,s-f32(i));
}
// In a section across the braid the three centres trace the same figure eight.
// Keep rings in that section so the tight bends cannot turn a tube inside out.
fn rBraid(c:Spine,t:f32,j:f32,th:f32)->Spine{
 let b=${U("braid")};let repeats=${U("sewn")}.x;let sewn=repeats>0.;
 let k=select(${U("form")}.y*(.95+.1*rRnd(sId,1,7)),6.2831853*repeats/sLen,sewn);
 let a=k*t*sLen+j*2.0943951+select(sRoll,0.,sewn);
 var v=c.vert;var l=c.lat;
 if(sewn){l=normalize(cross(c.at,c.along));v=cross(c.along,l);}
 let w=select(mix(${U("ends")}.x,1.,smoothstep(0.,.08,t))*mix(1.,sTip,smoothstep(.57,1.,t))*(1.-smoothstep(.977,1.,t)),1.,sewn);
 let dx=b.x*cos(a);let dy=2.*b.y*cos(2.*a);
 let centre=l*b.x*sin(a)+v*b.y*sin(2.*a);
 let offset=l*b.z*cos(th)+v*b.w*sin(th);
 let tangent=normalize(c.along+k*w*(l*dx+v*dy));
 let radial=l*cos(th)/b.z+v*sin(th)/b.w;
 let normal=normalize(radial-c.along*dot(radial,tangent)/dot(c.along,tangent));
 return Spine(c.at+sR*w*(centre+offset),tangent,l,normal);
}
fn rBound(t:f32)->f32{return smoothstep(sWrap.x-.12/sLen,sWrap.x+.12/sLen,t)*(1.-smoothstep(sWrap.y-.12/sLen,sWrap.y+.12/sLen,t));}
// Radius of the body at an angle and a share of the length, in strand radii.
// y: how deep in the groove between two plies the point is.
// In plies: 0 for a strand whose end is one even brush.
fn rPlied()->f32{return ${U("ply")}.y*step(1.5,${U("ply")}.x);}
// Keep the untapered radius and the local width available separately.
// A paired guide can reuse the former while its tip opens with distance.
fn rRadius(th:f32,t:f32)->vec4f{
 let cut=${U("kind")}.x;let form=${U("form")};let x=t*sLen;let left=max(0.,(1.-t)*sLen);
 // The shoulder still spans the grouped stitches. Restore their overlap
 // as fine fibres replace the solid tip. Single stitches have sUnit=1.
 var w=mix(${U("ends")}.x,1.,smoothstep(0.,.14,t))*mix(1.,sTip,select(smoothstep(.62,1.,t),smoothstep(-2.4,-.4,-left*sUnit),cut>.5));
 w*=1.+.4*(1.-sUnit);
 if(cut<.5){w*=.52+.48*smoothstep(-.2,2.2,x);}
 w*=1.+form.z*(rLine(x*.31,sId+31)+.6*rLine(x*.83,sId+37));
 // Knots of matted hair, and pile crushed by wear.
 if(sWear>0.){w*=1.+.3*sWear*rLine(x*.5,sId+39);}
 var ring=1.+form.z*(.6*rNoise(vec2f(th/6.2831853*3.,x*.55),3,sId+41)+rNoise(vec2f((th+.5*sTwist*x)/6.2831853*5.,x*1.15),5,sId+43));
 // Between two knots light is lost.
 var groove=.85*smoothstep(-.02,.95,(1.-ring)/max(.02,form.z));
 if(form.x>1.5){
  let a=rMod(th+sTwist*x,6.2831853/form.x)-3.14159265/form.x;
  // The outline of plies lying against each other.
  let o=select(.52,.47,cut>.5);let q=select(.5,.56,cut>.5);let s=o*sin(a);
  ring*=o*cos(a)+sqrt(max(0.,q*q-s*s));
  groove=smoothstep(.55,1.,abs(a)*form.x/3.14159265);
 }
 // A shorn nub is no ball: pressed by its neighbours, each its own way.
 if(${U("nub")}.x>0.){let own=6.2831853*rRnd(sId,3,83);ring*=1.+min(1.,${U("nub")}.x)*(.17*cos(2.*th+own)+.1*cos(3.*th+2.3*own)+.05*cos(5.*th+4.1*own));}
 let bound=rBound(t);ring=mix(ring,.93,bound);groove*=1.-bound;
 // A closed, rounded tip.
 let bare=${U("brush")}.x*smoothstep(7.,24.,sPx);w*=1.-.1*bare-.16*sWisp*${U("loose")}.w;
 let e=clamp((left-(.4+${U("brush")}.x*rPlied()*1.1+1.5*rNear())*bare-.5*sWisp*(.4+.6*${U("loose")}.w))/((mix(.95,.55,${U("brush")}.x*smoothstep(4.,12.,sPx))+.55*${U("nub")}.x)*w),0.,1.);
 return vec4f(w*ring,groove,w,sqrt(max(0.,1.-(1.-e)*(1.-e))));
}
fn rBody(th:f32,t:f32)->vec2f{
 let g=rRadius(th,t);return vec2f(g.x*g.w,g.y);
}
fn rDyeAt(t:f32)->vec3f{
 var d=rFetch(1).w;if(${U("nub")}.y>.5){let own=ropeBeads.value[sId].w;if(own>=0.){d=own;}}var c=vec3f(rMod(d,256.),rMod(floor(d/256.),256.),floor(d/65536.))/255.;
 if(${U("sewn")}.x>0.){return c*c;}
 c*=c*mix(vec3f(.55+.95*rRnd(sId,9,7)),vec3f(1.),.6*${U("kind")}.x);
 // Undyed new growth next to the scalp.
 let g=${U("grown")};if(g.w<=0.){return c;}
 return mix(g.rgb,c,smoothstep(.35,1.25,t*sLen*sR/(g.w*(.6+.8*rRnd(sId,10,7)))));
}
// Little light gets far down between tufts. Real pile is dark a few millimetres in.
// Light passes through a thin loose end and comes out paler; deep between tufts
// it has been through many fibres and is darker and richer. Same dye, longer path.
fn rPath(dye:vec3f,open:f32)->vec3f{return pow(max(dye,vec3f(.0004)),vec3f(mix(1.32,.74,clamp(open,0.,1.))));}
// No yarn sends back more light than it gets: past .48 the brightest colour
// eases toward .78, about what pale yarn reflects, and keeps its hue.
fn rCap(d:vec3f)->vec3f{let m=max(d.x,max(d.y,d.z));if(m<=.48){return d;}return d*((.48+.3*(1.-exp((.48-m)/.3)))/m);}
// Light that gets between tufts bounces from yarn to yarn. Pale yarn hands most of
// it on, so its gaps stay bright; dark yarn keeps it, so its gaps go black. pass: more of that for locks.
fn rBounce(o:f32,dye:vec3f)->f32{return pow(clamp(o,0.,1.),1./(1.+mix(5.5,1.6+${U("pass")}.x,${U("lock")}.x)*${U("brush")}.x*dot(dye,vec3f(.21,.72,.07))));}
// How much loose hair has worked out of this tuft: some have none, some a cap of
// it, and neighbours are alike, as whatever brushed one brushed the next.
// How far a lock is drawn hair by hair: 0 from where its yarn is a few pixels wide. Until then it is as soft as other yarn.
fn rNear()->f32{return ${U("lock")}.x*smoothstep(5.,22.,sPx);}
fn rFuzz()->f32{if(${U("nub")}.w<=0.){return 0.;}let p=rFetch(0).xyz/(sR*5.);return (1.-rNear())*max(0.,.16+2.*pow(rRnd(sId,5,83),2.5)+.9*rNoise(vec2f(p.x+.37*p.y+9000.,p.z+.61*p.y+9000.),1<<20,89));}
// Splice the three colours at different crossings, never across a whole row.
fn rPlyDye(t:f32,j:f32)->vec3f{
 let dye=rDyeAt(t);
 if(${U("sewn")}.x==0.){return dye;}
 let d=ropeBeads.value[sId].w;
 let next=vec3f(rMod(d,256.),rMod(floor(d/256.),256.),floor(d/65536.))/255.;
 return mix(dye,next*next,smoothstep(.14,.52,t-.22*j));
}
fn rRise(t:f32)->f32{if(${U("nub")}.z>.5){return 1.;}return mix(1.,mix(.08+.92*smoothstep(0.,.95,t),.08+.92*pow(smoothstep(.4,1.,t),1.5),${U("brush")}.x),${U("kind")}.x);}
`;
var shapeWGSL = NOISE + SHAPE;
function bodyProgram(profile = "") {
  return shapeWGSL + /*wgsl*/
  `
fn rSection(th:f32,t:f32)->vec4f{
 let body=rBody(th,t);
 let dT=.04;let dX=.15/sLen;let hi=min(1.,t+dX);let lo=max(0.,t-dX);
 let Ra=(rBody(th+dT,t).x-rBody(th-dT,t).x)/(2.*dT);let Rs=(rBody(th,hi).x-rBody(th,lo).x)/((hi-lo)*sLen);
 return vec4f(body,Ra,Rs);
}
${profile}
var<private> oDone:bool;var<private> oP:vec3f;var<private> oWas:vec3f;var<private> oN:vec3f;var<private> oX:vec3f;var<private> oLat:vec3f;var<private> oFlat:vec2f;var<private> oDye:vec3f;var<private> oAt:vec4f;var<private> oLight:vec4f;var<private> oFuzz:f32;
// z runs along the strand, its last tenth over the tip.
fn ropeRun(p:vec3f,id:u32,shell:f32,g:texture_3d<f32>,s:sampler){
 if(oDone){return;}oDone=true;
 rStrand(id);
 if(${U("braid")}.x>0.){
  let j=floor(p.x/8.);let a=p.x-j*8.;let u=p.z;let line=rSpine(u);let q=rBraid(line,u,j,a);
  oP=q.at;oWas=oP-rMoved(u);oX=q.along;oN=q.vert;oLat=q.lat;
  let outside=dot(oN,oP-line.at)/sR;
  let gap=1.-smoothstep(.06,.52,outside);
  // Sewn pieces are one long braid: fibres and fuzz run on past the joins, so neither may depend on which piece this is.
   let sewn=select(0.,1.,${U("sewn")}.x>0.);let run=(u+sewn*max(0.,ropeBeads.value[sId*i32(sewn)].z))*sLen+1000.*j*sewn;
   oAt=vec4f(a,run,u,gap);oFlat=vec2f(cos(a),sin(a));oFuzz=rFuzz();
   if(sewn>0.){let w=oP/(sR*5.);oFuzz=max(0.,.6+.5*rNoise(vec2f(w.x+.37*w.y+9000.,w.z+.61*w.y+9000.),1<<20,89));}
  let e=1./${U("origin")}.w;
  let lit=exp(-${U("body")}.y*rDensity(g,s,oP+oN*e));
  oLight=vec4f(lit*select(rRise(u),1.,${U("sewn")}.x>0.),0.,0.,sWear);
  oDye=rPlyDye(u,j)*(.83+.17*j);return;
 }
 let cap=min(.4,1./sLen);let z=p.z;let th=p.x;let v=1.-(z-.9)*10.;
 let t=select(1.-cap*v*v,z/.9*(1.-cap),z<.9);
 let c=rSpine(t);let section=${profile ? "yarnSection(p,id,shell,t)" : "rSection(th,t)"};
 let R=section.x;let Ra=section.z;let Rs=section.w;
 let cs=cos(th+sRoll);let sn=sin(th+sRoll);
 let er=c.lat*cs+c.vert*sn;let et=c.vert*cs-c.lat*sn;
 oN=normalize(er-et*Ra/max(R,.05)-c.along*clamp(Rs,-6.,6.));
 // Hair stands off the sides; over a cut end it stands up.
 let top=${U("brush")}.x*smoothstep(.35,.8,dot(oN,c.along));
 oP=c.at+(er*(R+(1.-top)*shell*${U("ends")}.w*min(1.,R))+(c.along*1.15+er*.6*min(1.,R))*top*shell)*sR;
 oWas=oP-rMoved(t);
 oX=c.along;oLat=c.lat;oFlat=vec2f(cs,sn)*R;
 oAt=vec4f(th,t*sLen,t,section.y);oFuzz=rFuzz();
 // How open this side is, from the strands around it.
 let e=1./${U("origin")}.w;let o=exp(-${U("body")}.y*(.65*rDensity(g,s,oP+oN*e*.8)+.35*rDensity(g,s,oP+oN*e*1.9)));
 oLight=vec4f(o*mix(rRise(t),1.,.18*sBare),select(rBound(t),max(rBound(t),rHeld(t)),shell>0.),sTwist,sWear);
 // Down between the fibres of an open end there is little light, so they stand out against it.
 oLight.x*=1.-.85*rPlied()*smoothstep(7.,24.,sPx)*smoothstep(-4.,-1.4,(t-1.)*sLen);
 oLight.x*=1.-.8*rNear();
 oDye=rDyeAt(t);if(${U("brush")}.x>0.){oLight.x=mix(rBounce(oLight.x,oDye)*(1.-.3*sWisp),1.,.02*${U("nub")}.w);oDye=rCap(rPath(oDye,(.1+.75*smoothstep(.55,1.,t)*(.5+.5*top))*(1.-.35*sWisp)));}
}
`;
}
var bodyWGSL = bodyProgram();
function looseProgram(paired) {
  return shapeWGSL + /*wgsl*/
  `
const pairedCut=${paired};
var<private> fLay:vec2f;
var<private> fFringe:f32;
// Normalise against the original open wool brush (frizz = .8). The
// existing yarn uniform keeps geometry and lighting on the same recipe.
fn rPairFrizz()->f32{return clamp(1.25*${U("thread")}.w,0.,1.);}
var<private> oDone:bool;var<private> oP:vec3f;var<private> oWas:vec3f;var<private> oN:vec3f;var<private> oS:vec3f;var<private> oX:vec3f;var<private> oDye:vec3f;var<private> oCover:vec2f;var<private> oFuzz:f32;
var<private> lRad:vec3f;var<private> sTrail:vec3f;
// What one loose hair is like, the same all along it.
var<private> hA:f32;var<private> hB:f32;var<private> hC:f32;var<private> hTh:f32;var<private> hE:f32;var<private> hSpan:f32;var<private> hStart:f32;var<private> hWild:f32;
var<private> hBrush:bool;var<private> hEnd:bool;var<private> hLoop:bool;
fn rHair(k:i32){
 let cut=${U("kind")}.x>.5;hA=rRnd(sId,k,101);hB=rRnd(sId,k,103);hC=rRnd(sId,k,107);hTh=6.2831853*rRnd(sId,k,109);hE=rRnd(sId,k,113);hWild=1.+.7*sWear;
 // Some hairs open from the tip; the rest arch off the body or stray.
 hBrush=cut&&hA<.7&&${U("nub")}.z<.5;hEnd=!hBrush&&hA<.3;hLoop=!hBrush&&!hEnd&&hC<.66;
 hSpan=(1.2+2.6*hB)/sLen;hStart=.01+.95*rRnd(sId,k,127);
 if(hBrush){hStart=1.-(1.3+1.2*hC)/sLen;hSpan=1.+(.8*hB*hB-.4*hC)/sLen-hStart;}
 else if(hEnd){hSpan=(2.2+3.6*hB*hB)/sLen;hStart=1.-(.4+4.2*hC*hC)/sLen;}
 else if(hLoop){hSpan=(.9+3.*hB*hB)/sLen;}
}
fn rTurn(w:f32)->f32{
 let th=hTh+w*select(2.8,.5,hBrush)*((hE-.5)*1.4+select(.5,1.1,hLoop)*(hC-.5));
 // Hair of a yarn lies along its twist, and the cut end keeps its turn.
 return th-select(0.,select(.6,.85,hBrush)*sTwist*w*hSpan*sLen,${U("kind")}.x>.5);
}
// The hair at w, from the strand's middle q and its radius R0 there.
fn rLoose(w:f32,q:Spine,R0:f32)->vec3f{
 let loft=${U("ends")}.w;let th=rTurn(w);var R=R0;var up=0.;
 if(hBrush){
  // From the yarn's side to an even spread over its open end.
  R=mix(R0*.98,(.06+1.02*sqrt(hE))*mix(1.,R0,.7),smoothstep(0.,.8,w));up=.14*(hC-.5)*w;
 }else if(hEnd){R*=mix(.97,.25+.7*sqrt(hE),w);up=(.04+.4*hE)*w;}
 else{R*=.97;up=loft*select((.12+1.1*hE*hE)*w*w,(.1+.8*hE*hE)*sin(3.14159*w),hLoop);}
 up*=hWild;
 // Crimp: every hair is its own small, uneven coil.
 let ph=6.2831853*(w*hSpan*sLen*select(.42+.4*hB,.14+.16*hB,hEnd)+hA*7.);let grow=${U("thread")}.w*hWild*smoothstep(0.,.3,w)*select(select(.11,.3*(.3+w),hEnd),.05,hBrush);
 lRad=q.lat*cos(th+sRoll)+q.vert*sin(th+sRoll);let ring=cross(q.along,lRad);
 // Loose hair trails when the strand moves.
 return q.at+sTrail*w*w+lRad*sR*(R+up+grow*(.5+.5*sin(ph)))+ring*sR*grow*cos(ph)*1.2+q.along*sR*grow*sin(ph*.63+hA*9.)*.6;
}
// ---- a cut end as the fibres it is made of, as the lab's fibre lens drew it.
// Every fibre has its place in the yarn's section, runs up through the end and
// stops at the shears. Neighbours bend together; one in thirteen goes its own way.
var<private> fR:f32;var<private> fA:f32;var<private> fU:vec3f;var<private> fV:vec3f;var<private> fDeep:f32;var<private> fLift:f32;var<private> fStray:bool;var<private> fC:vec2f;var<private> fEdge:f32;
fn rStaple(k:i32){
 fU=vec3f(rHash3(bitcast<vec3u>(vec3i(sId,k,211)))>>vec3u(8u))/16777216.;fV=vec3f(rHash3(bitcast<vec3u>(vec3i(sId,k,223)))>>vec3u(8u))/16777216.;
 // An even spread over the section, however many of them are drawn.
 fR=.97*sqrt(fract(.5+f32(k)*.7548777+rRnd(sId,3,229)));fA=6.2831853*fract(f32(k)*.5698403+rRnd(sId,4,229));fStray=k%13==0;
 // A tuft is several plies side by side, and each opens into a brush of its own: x plies in a tuft, y how far they stay
 // apart, z how dark it is between them, w how unlevel they end.
 let ply=${U("ply")};fEdge=0.;fC=vec2f(0.);var high=0.;
 // A close-cut tuft has two legs on the same guide. Alternate them
 // even on the smallest brush. The cut, lean and parting belong to the
 // leg. The crimp and a few stray ends belong to individual fibres.
 if(pairedCut){
  let j=k%2;let side=select(-1.,1.,j==0);
  let a=6.2831853*rRnd(sId,7,229);
  fC=side*vec2f(cos(a),sin(a));
  let rnd=vec3f(rHash3(bitcast<vec3u>(vec3i(sId,j,241)))>>vec3u(8u))/16777216.;
  let lay=6.2831853*rRnd(sId,5,229)+1.65*(rnd.x-.5);
  fLay=${U("loose")}.w*(.22+.78*rnd.y)*vec2f(cos(lay),sin(lay));
  // A close-spun yarn keeps little groups of fibres together at the
  // shears. Cycle through each ply on BOTH legs before repeating, so
  // the first few wisps carry the same twist as a full brush.
  let gather=1.-rPairFrizz();
  if(gather>0.){
   let count=max(1,i32(${U("form")}.x));
   let plyId=(k/2)%count;
   let phase=6.2831853*rnd.x+2.399963*f32(plyId);
   let reach=(f32(plyId)+.5)/f32(count);
   let core=gather*(1.-smoothstep(.57,.82,fR));
   fA=phase+(fU.x-.5)*(6.2831853-8.4*core);
   fR=mix(fR,.31+.47*reach,core);
   fLay+=.22*core*fC;
  }
  fEdge=ply.z*smoothstep(.37,1.,fR);
  fStray=k%13==7;
  fDeep=min(.92*sLen,2.14+.92*fU.x);
  // On the rim, shorter fibres fan out over the shoulder and cover
  // the sides of the lower tufts revealed by a deep cut.
  fFringe=smoothstep(.65-.09*gather,.95,fR);
  let top=.10+ply.w*(rnd.z-.5)+.26*(fU.y-.5)-.24*fR*fR+select(0.,.09+.26*fV.z,fStray);
  fLift=max(-.57*fDeep,top+fFringe*(.16*(fV.z-.5)-1.13*fV.x));
  hStart=1.-fDeep/sLen;hSpan=(fDeep+fLift)/sLen;
  return;
 }
 if(ply.x>1.){
  let j=k%i32(ply.x);let at=.93*sqrt((f32(j)+.5)/ply.x);let an=2.399963*f32(j)+6.2831853*rRnd(sId,7,229);let wide=.98/sqrt(ply.x);
  let r=vec3f(rHash3(bitcast<vec3u>(vec3i(sId,j,241)))>>vec3u(8u))/16777216.;let c=at*vec2f(cos(an),sin(an))+wide*.5*(r.xy-.5);
  // Some have run together, others stand clear.
  let split=clamp(ply.y*(.88+.3*rRnd(sId,8,229)),0.,1.);let l=fR/.97;let la=fA;let near=wide*mix(1.25,.6,split)*l*(1.-sWisp);
  let g=mix(fR*vec2f(cos(fA),sin(fA)),c+near*vec2f(cos(la),sin(la)),split);
  fR=min(1.12,length(g));fA=atan2(g.y,g.x);fC=c;fEdge=split*ply.z*smoothstep(.45,1.,l)*(1.-.7*smoothstep(.7,1.,fR))*(1.-sWisp);high=ply.w*split*(r.z-.5);
 }
 let dome=${U("nub")}.x;fLift=(.05+.24*fU.x+.16*pow(fU.y,7.))*(1.-.45*min(1.,dome))-(.16+dome)*fR*fR;
 // The outer ones show down the side of the tuft too.
 fDeep=1.+dome+.5*fU.z+3.4*fV.z*smoothstep(.62,.95,fR);
 fLift+=high-.16*fEdge;fDeep=mix(fDeep,2.1+.3*fU.z+1.5*fV.z*smoothstep(.75,1.,fR),min(1.,rPlied()));
 // Wisps end at more heights than the fibres in them.
 fLift+=sWisp*(.4*fV.x-.32)*(.3+.7*${U("loose")}.w);
 hStart=1.-fDeep/sLen;hSpan=(fDeep+fLift)/sLen;
}
fn rStapleAt(w:f32,q:Spine,R0:f32)->vec3f{
 let free=smoothstep(.5,1.,w);let bow=sin(3.14159*free);let own=6.2831853*rRnd(sId,5,229);
 var g=fR*vec2f(cos(fA),sin(fA));if(${U("ply")}.x>1.){g=mix(g,fC,.75*${U("ply")}.y);}let hook=pow(fV.x,4.);let hand=select(-1.,1.,fV.y<.5);
 let curl=sin(7.*g.x+4.*g.y+own)+.62*sin(11.*g.y-2.*g.x+own);let sweep=cos(8.*g.y-3.*g.x+own)+.46*cos(12.*g.x+3.*g.y);
 let reach=mix(select(.033+.135*fU.y,.24+.43*fU.y,fStray),(.3+.75*fU.y)*${U("loose")}.w,sWisp)*free*(1.-.75*rPlied()*(1.-sWisp));let arch=select(.018+.089*fV.x,.18+.21*fV.x,fStray)*(1.-.6*rPlied());
 let kink=(.64+.45*free+.49*hook)*(1.-.65*rPlied());let wave=(6.5+6.2*fU.z)*w*fDeep*.7+6.2831853*fV.z;let drift=6.2831853*fU.x+hand*(.3+(.78+hook)*free);
 let lean=(.04+.3*rRnd(sId,6,229))*w*w;
 // A cut end untwists: the turn dies out toward the shears.
 let th=fA+sRoll+.62*sTwist*(1.-w)*(1.-w)*(fDeep+fLift)*(1.-.75*min(1.,rPlied()));var R=fR*mix(R0,${U("ends")}.y*(1.+.08*sWisp),smoothstep(0.,.8,w));
 // Shorn round, the outer fibres lean out as well as stopping sooner.
 R*=1.+.2*${U("nub")}.x*fR*free*free;
 lRad=q.lat*cos(th)+q.vert*sin(th);
 let off=vec2f(lean*cos(own)+.085*kink*cos(wave)+.12*curl*w*w*(1.-.8*rPlied())+reach*cos(drift),lean*sin(own)+.08*kink*sin(wave*.83+fU.x*6.)+.13*sweep*w*w*(1.-.8*rPlied())+reach*sin(drift));
 return q.at+sTrail*w*w+sR*(lRad*R+q.lat*off.x+q.vert*off.y+q.along*arch*bow);
}
// ---- a cut end as a lock, as spun wool is when shears have been through it: no fibre runs straight. Each winds with the
// yarn but strays from it, in and out and across its neighbours; it is crimped; it stops at a height of its own, and
// the last of it curls whichever way it likes.
// lock: x on, y how far down they start and z how far the whole end leans, both in radii, w how wide it is.
// tress: x share that gets away, y how broad the inner ones are, z light left at their foot, w how much paler the tips are.
var<private> fIn:f32;
var<private> lLeg:vec2f;var<private> lWind:vec2f;var<private> lOffset:vec2f;
fn rCutPlies()->f32{return ${U("pass")}.w;}
fn rLock(k:i32){
 fU=vec3f(rHash3(bitcast<vec3u>(vec3i(sId,k,211)))>>vec3u(8u))/16777216.;fV=vec3f(rHash3(bitcast<vec3u>(vec3i(sId,k,223)))>>vec3u(8u))/16777216.;
 fStray=fract(f32(k)*.6180340+.5)<${U("tress")}.x;
 let r=.62*sqrt(fract(.5+f32(k)*.7548777+rRnd(sId,3,229)));let a=6.2831853*fract(f32(k)*.5698403+rRnd(sId,4,229));let own=6.2831853*rRnd(sId,7,229);
 let side=select(-1.,1.,k%2==0);
 let axis=side*vec2f(cos(own),sin(own));
 let radialDirection=vec2f(cos(a),sin(a));
 var c=.38*axis;var radial=r;
 let plies=i32(rCutPlies());
 let legs=select(1,2,i32(${U("ply")}.x)>plies);
 if(plies>0){
  // Alternate the two cut legs even at the coarsest level. On a sparse
  // stitch the legs already have separate spines, so centre each winding.
  let angle=own+6.2831853*f32((k/legs)%plies)/f32(plies)+select(0.,.42*side,legs==2);
  let split=select(0.,.47,legs==2);
  lLeg=side*split*vec2f(cos(sRoll+own),sin(sRoll+own));
  c=select(.455,.251,legs==2)*vec2f(cos(angle),sin(angle));
  radial*=select(1.14,.814,legs==2)/sqrt(f32(plies));
  lWind=c+radial*radialDirection;
  c+=split*axis;
 }
 lOffset=c+radial*radialDirection;
 fR=length(lOffset);fC=c;fEdge=0.;
 // Broad ones fill the middle, fine ones lie over them.
 fIn=(1.-smoothstep(.45,.8,fR))*select(1.,0.,fStray||k%4==0);
 fDeep=min(.9*sLen,${U("lock")}.y*(.55+.75*fU.z));
 // One ply stands a little prouder than the other. Few fibres are as long as the longest.
 if(plies>0){
  let cut=rRnd(sId,k%(legs*plies),229)*2.-1.;
  fLift=.35-.51*fU.x*fU.x-.19*fR*fR+.22*cut+select(0.,.42+.63*fV.y,fStray)-.15*fIn;
 }else{
  fA=atan2(lOffset.y,lOffset.x);
  fLift=.3-1.25*fU.x*fU.x-.5*fR*fR+.14*side*(rRnd(sId,8,229)*2.-1.)+select(0.,.35*fV.y,fStray)-.3*fIn;
 }
 hStart=1.-fDeep/sLen;hSpan=(fDeep+fLift)/sLen;
}
// In a spun cut leg, the twist is shared by its fibres at the same
// height up the yarn. Only the last fraction of a turn comes loose.
// Approximate the tangent analytically from the winding and lean.
// This keeps a ribbon to one curve evaluation per vertex.
var<private> lAlong:vec3f;
fn rSpunAt(w:f32,q:Spine)->vec3f{
 let depth=(1.-w)*(fDeep+fLift);
 let u=clamp(1.-depth*.28,0.,1.);
 let crown=u*u;
 let tip=1.-smoothstep(0.,1.,depth);
 // Neighbouring locks share a nap along the surface. Include both
 // in-plane coordinates so a flat XY patch doesn't form stripes.
 let at=(sRoot.xy+sRoot.z*vec2f(.37,-.61))/(${U("body")}.x*10.);
 let nap=.16+.52*rNoise(at+vec2f(9000.),1<<20,91)+.66*(rRnd(sId,5,229)-.5);
 let n=vec2f(cos(nap),sin(nap));
 let frame=normalize(vec2f(q.lat.x,q.vert.x)+vec2f(1.e-6,0.));
 let comb=q.lat*dot(vec2f(n.x,-n.y),frame)+q.vert*dot(n.yx,frame);
 let lean=${U("lock")}.z*(.63+.70*rRnd(sId,6,229));
 let loose=select(.15,.91,fStray);
 let arc=depth-fLift;
 let phase=arc*(3.5+1.8*fV.z)+6.2831853*fV.x;
 // Each leg winds about its own centre. Measure height from the cut
 // plane so early cuts and long flyaways keep the same twist below it.
 let twist=.59*sTwist;
 let angle=sRoll+twist*arc+loose*(.4*sin(1.4*arc+6.2831853*fV.y)+.30*sin(phase));
 let x=q.lat*cos(angle)+q.vert*sin(angle);
 let y=cross(q.along,x);
 let winding=x*lWind.x+y*lWind.y;
 let leg=q.lat*lLeg.x+q.vert*lLeg.y;
 let dir=normalize(winding+.46*leg+vec3f(1.e-6));
 let crossway=cross(q.along,dir);
 let r=(.95+.13*fU.z)*${U("lock")}.w*(1.+.08*crown);
 let hook=select(.14+.25*fV.y*fV.y,.53+.48*fV.y,fStray);
 let bent=hook*tip;
 let side=r*(winding+leg*(.83+.17*crown))+dir*(.14*bent)+crossway*bent;
 let ripple=.057*(.6+fU.y)*crown;
 lRad=dir;
 lAlong=normalize(q.along+comb*(lean*.56*u)+crossway*(1.25*bent)-twist*r*cross(q.along,winding)+dir*(ripple*4.*sin(phase)));
 return q.at+sTrail*w*w+sR*(side+comb*(lean*crown)+ripple*(q.lat*cos(phase)+q.vert*sin(phase))-q.along*(.20*lean*crown+.30*bent));
}
fn rLockAt(w:f32,q:Spine,R0:f32)->vec3f{
 // Neighbours mostly lean the same way, as a hand or a foot left them.
 let at=sRoot.xz/(sR*9.);
 let own=2.6*rNoise(at+vec2f(9000.),1<<20,91)*3.1416+2.4*(rRnd(sId,5,229)-.5)-atan2(q.vert.x,q.lat.x);
 let D=fDeep+fLift;let below=(1.-w)*D;let f=smoothstep(3.4,-.2,below);
 // Its own way through the yarn: round it and in and out, a few radii to a turn.
 let ph=6.2831853*fV;let a=w*D*(.55+.5*fV.x);let b=w*D*(1.25+.8*fV.y);
 let th=fA+sRoll+.5*sTwist*below+(.36*sin(a+ph.x)+.17*sin(b+ph.y))*(.55+.6*fR);
 let R=R0*${U("lock")}.w*clamp(fR+(.16*sin(a*1.3+ph.z)+.07*sin(b+ph.x)),0.,1.08)*(1.+.1*f);
 let lean=${U("lock")}.z*(.35+1.1*rRnd(sId,6,229))*f*f;
 // Crimp, and the free end's own curl: most hardly, some right over.
 let crimp=(.03+.055*fU.y)*smoothstep(4.5,1.,below);let c1=below*(3.4+1.8*fV.z)+ph.x;let c2=below*(3.+2.*fU.y)+ph.y;
 let far=select(1.,1.9,fStray);let e=clamp(1.-below/far,0.,1.);
 let hook=select(.3+2.6*fV.y*fV.y,1.3+2.6*fV.y,fStray);
 let turn=hook*e*e;let round=far*.6/max(.6,hook)*select(1.,1.25,fStray);
 let way=6.2831853*fU.y;
 let out=round*(1.-cos(turn));let drop=round*(sin(turn)-turn)*.75;
 lRad=q.lat*cos(th)+q.vert*sin(th);
 return q.at+sTrail*w*w+sR*(lRad*R+q.lat*(lean*cos(own)+out*cos(way)+crimp*cos(c1))+q.vert*(lean*sin(own)+out*sin(way)+crimp*sin(c2))+q.along*(drop-.18*lean)*sUnit);
}
// Only the last bend opens out. Keep the twist in phase below the
// shears, even on a fibre whose cut falls a little above its neighbours.
// The derivative of the shared arc gives a smooth ribbon tangent.
fn rPairedAt(w:f32,q:Spine)->vec3f{
 let d=(1.-w)*(fDeep+fLift);
 let v=clamp(1.-d*.54,0.,1.);
 let curl=v*v;
 let rate=.72*sTwist;
 let a=fA+rate*(d-fLift)+(.066+.32*fV.x*fV.x*fFringe)*sin(5.*d+6.2831853*fV.z);
 let r=vec2f(cos(a),sin(a));
 let crimp=rPairFrizz()*select(.035+.105*fV.y*fFringe,.19,fStray)*sin(2.8*d+6.2831853*fU.z);
 let split=${U("ply")}.y;
 let wind=fR*(.56+.67*fFringe*(.53+1.88*w*(1.-w))+.37*v+crimp);
 let drop=min(.24*sLen,.3*dot(fLay,fLay)+.12*fR);
 let pos=fC*(.43+.4*v)*split+r*wind+fLay*curl;
 let dx=(fC*(.4*split)+r*(fR*.37)+2.*v*fLay)*(.54*sign(v))+vec2f(r.y,-r.x)*(rate*wind);
 let cs=cos(sRoll);let sn=sin(sRoll);
 let x=q.lat*cs+q.vert*sn;let y=q.vert*cs-q.lat*sn;
 lAlong=normalize(q.along*(1.-1.08*drop*v)+x*dx.x+y*dx.y);
 lRad=x*r.x+y*r.y;
 // Follow the shears across the width of the tuft. Only fibres
 // reaching downhill lose length. Keep the sides in the channel,
 // even when one short, broad guide stands for several stitches.
 let spread=x*pos.x+y*pos.y;
 let downhill=dot(ropeBeads.value[sId].xyz,spread);
 let trim=clamp(downhill,0.,min(1.12,.39*sLen-drop))*(1.-sDown);
 return q.at+sTrail*w*w+sR*(spread*(1.-.38*trim*v)-q.along*(drop+.94*trim)*curl);
}
// How many of a tuft's fibres are drawn at a size on screen.
fn rShare(px:f32)->f32{return max(min(1.,px/${U("loose")}.z)*smoothstep(1.6,22.,px),${U("brush")}.w/${U("loose")}.y*smoothstep(1.1,2.8,px)*clamp(.4*px-.2,1.,4.));}
fn stapleRun(p:vec3f,k:i32,g:texture_3d<f32>,s:sampler){
 if(f32(k)>=rShare(sPx)*(1.+1.5*sBare)*${U("loose")}.y){return;}
 let lock=${U("lock")}.x>.5;if(lock){rLock(k);}else{rStaple(k);}
 // At the edge of a rug the whole side of a tuft shows, and fibres stand off it all the way down.
 let onSide=rRnd(sId,k,251)<.45*sBare;
 if(onSide){
  hB=fU.x;hC=fU.y;hE=fV.x;hA=fV.z;hTh=6.2831853*rRnd(sId,k,109);hWild=1.5;hBrush=false;hEnd=hC<.45;hLoop=!hEnd;
  hSpan=(1.6+2.8*hB)/sLen;hStart=(1.-hSpan)*rRnd(sId,k,127);
 }sTrail=rSpeed(min(1.,hStart+.1));sTrail*=-1.3*sR/(.9+length(sTrail));
 // A lock's bends are at its end, so that is where most of its joints go.
 let py=select(p.y,1.-pow(1.-p.y,1.4),lock&&!onSide);let lt=hStart+py*hSpan;
 var spine=rSpine(lt);let up=spine.along;
 var q:vec3f;var T:vec3f;var rad:vec3f;
 let spun=lock&&!onSide&&rCutPlies()>0.;
 if(pairedCut&&!onSide){
  q=rPairedAt(py,spine);rad=lRad;T=lAlong;
 }else if(spun){
  q=rSpunAt(py,spine);rad=lRad;T=lAlong;
 }else{
  var R0=0.;
  if(!onSide){R0=rBody(fA+.62*sTwist*(fDeep+fLift),min(hStart,1.-.6/sLen)).x*.99;}
  if(onSide){q=rLoose(p.y,spine,rBody(rTurn(p.y),min(lt,1.-.6/sLen)).x);}else if(lock){q=rLockAt(py,spine,R0);}else{q=rStapleAt(p.y,spine,R0);}
  rad=lRad;
  spine.at+=up*.04*hSpan*sLen*sR*sUnit;var q2:vec3f;
  if(onSide){q2=rLoose(p.y+.04,spine,rBody(rTurn(p.y),min(lt,1.-.6/sLen)).x);}else if(lock){q2=rLockAt(py+.04,spine,R0);}else{q2=rStapleAt(p.y+.04,spine,R0);}
  T=normalize(q2-q+vec3f(1.e-9));
 }
 let E=normalize(${U("eye")}.xyz-q);let side=normalize(cross(T,E)+vec3f(1.e-9,0.,0.));let pixel=rPixel(q);
 // Its real width, or the least a picture can show without blur.
 var half_=max(max(${U("brush")}.y*(.73+.4*fV.y),select(.62,.47,spun)*pixel),sWisp*min(sR*(.13+.13*fV.y),1.1*pixel));
 // The fewer are drawn, the more of the lock each inner one stands for.
 if(lock&&!onSide){half_=max(half_*(1.-.45*p.y*select(0.,1.,half_>.8*pixel)),fIn*(1.-.8*p.y*p.y)*${U("tress")}.y*sR/sqrt(max(24.,rShare(sPx)*${U("loose")}.y)));}
 // Bundled interior fibres fill the cut face. Let the hairs around
 // its rim retain their own thin, slightly uneven silhouette.
 if(pairedCut&&!onSide&&!fStray){
  let inside=1.-.83*smoothstep(.47,.99,fR);
  let tipWidth=1.-.52*(1.-rPairFrizz())*py*py;
  half_=max(half_,tipWidth*min(pixel*2.24,sR*(.14+.056*fV.y)*(1.-.24*py*py)*inside));
 }
 oS=T;oX=side*p.x*select(1.5,1.19,pairedCut)*smoothstep(.62,1.6,half_/pixel);
 oFuzz=rFuzz();
 let base=rDyeAt(min(1.,lt));
 let exposure=exp(-${U("body")}.y*.75*rDensity(g,s,q+rad/${U("origin")}.w*.9));
 if(lock&&!onSide){
  // Dark at the foot, light and a little paler where the lock turns over.
  let rise=smoothstep(.3,1.,py);
  if(spun){
   oFuzz+=rNear()*rise*select(.11,.89,fStray);
   oN=normalize(rad*(.32+.44*fR)+up*(.3+.61*rise)+.22*E);
  }else{
   oN=normalize(rad*(.35+fR)+up*(.05+.55*rise*rise)+.12*E);
  }
  let foot=${U("tress")}.z;
  oCover=vec2f(1.,exposure*mix(foot,1.,rise)*mix(1.,.8,fIn)*mix(foot,1.,smoothstep(.35,1.02,lt)));
  // The groove between its plies, until they open.
  oCover.y*=mix(.55,1.,max(smoothstep(.0,.42,abs(dot(lOffset,normalize(fC+vec2f(1.e-5,0.))))),smoothstep(.55,1.,py)));
  // Side by side the fibres of a ply shine as one.
  if(!fStray){oS=normalize(mix(T,normalize(up+select(.16,-.35,spun)*sTwist*cross(up,rad)),.55));}
  // What has turned down past the lock's shoulder is in the shade of it.
  oCover.y*=mix(.35,1.,smoothstep(-1.6,-.1,dot(q-spine.at,up)/sR));
  oCover.y=mix(rBounce(oCover.y,base),1.,.02*${U("nub")}.w);
  // Paler, but a pure dye keeps its hue.
  let most=max(.001,max(base.x,max(base.y,base.z)));let thinned=mix(base*(.45+.55/sqrt(most)),sqrt(max(base,vec3f(0.)))*.55+base*.45,smoothstep(.1,.45,min(base.x,min(base.y,base.z))/most));
  let pale=mix(base,thinned*vec3f(1.1,1.,.9),${U("tress")}.w*rise*rise*(1.-fIn)*select(.35+.65*fV.z,1.6,fStray));
  // Light that has been through many fibres has taken on more of their dye.
  let rich=pow(max(base,vec3f(.001))/max(.001,max(base.x,max(base.y,base.z))),vec3f(.7));
  // Down between the tufts there is no black: light only gets there by way of the wool, so it is the dye again, deeper.
  let deep=1.-smoothstep(.05,.6,oCover.y);oCover.y=max(oCover.y,.2);
  oDye=rCap(pale*(.9+.2*fU.z)*mix(.86,1.1,rise)*mix(rich*mix(vec3f(1.),rich,deep),vec3f(1.),.2+.6*rise*(1.-deep)));
 }else{
  // How near the open top or the open side this piece is.
  let z=(lt-1.)*sLen;var free=smoothstep(-1.25,.3,z+.75*(fR*fR-.55)+1.1*(fU.x-.55))*(1.-.75*fEdge);if(!onSide){free*=mix(1.,smoothstep(-1.5,.25,z-fLift),min(1.,rPlied()));}if(onSide){free=max(free,.15+.6*p.y*lt);fR=1.;}
  let face=select(.15+.75*free,.24+.83*free,pairedCut);
  oN=normalize(rad*fR*(1.-.45*p.y+.8*${U("nub")}.x)+up*face+.35*E);
  oCover=vec2f(1.,exposure*mix(rRise(min(1.,lt)),1.,.22*sBare)*select(.16+free,.36+.68*free,pairedCut));
  oCover.y=mix(rBounce(oCover.y,base),1.,.02*${U("nub")}.w);
  let gain=select(mix(.52+.92*fU.z,.6+1.8*fU.z*fU.z+.3*fV.z,sWisp),.78+.44*fU.z+.16*sWisp*fV.z,pairedCut);
  let path=select(free*(.55+.45*fU.x),.18+free*(.38+.39*fU.x),pairedCut);
  oDye=rCap(rPath(base,path)*gain);
 }
 oP=q+side*p.x*half_;oWas=oP-rMoved(lt);
}
// job: which strand, and which four of its hairs. p.z picks one of them.
fn looseRun(p:vec3f,job:u32,g:texture_3d<f32>,s:sampler){
 if(oDone){return;}oDone=true;
 rStrand(job>>10u);let k=i32((job&1023u)*4u)+i32(p.z);let cut=${U("kind")}.x;
 oP=rFetch(2*(sP/2)).xyz;oWas=oP;oN=vec3f(0.,1.,0.);oS=oN;
 if(${U("brush")}.x>0.){stapleRun(p,k,g,s);return;}
 var share=smoothstep(1.6,${U("loose")}.z,sPx);let start=.01+.95*rRnd(sId,k,127);
 // Nothing grows out of a bead or a wrap.
 if(rHeld(start)+rHeld(start+.05)>0.){share=0.;}
 if(f32(k)>=share*${U("loose")}.y){return;}
 sTrail=rSpeed(min(1.,start+.1));sTrail*=-1.3*sR/(.9+length(sTrail));
 let tied=max(rBound(start),max(rBound(start+.03),rBound(start+.08)));
 // The strand is worked out once, and the hair's direction from a step along it.
 rHair(k);let lt=hStart+p.y*hSpan;let R0=rBody(rTurn(select(p.y,0.,hBrush)),select(min(lt,1.-.6/sLen),hStart,hBrush)).x;
 var spine=rSpine(lt);var q=rLoose(p.y,spine,R0);var rad=lRad;
 spine.at+=spine.along*.04*hSpan*sLen*sR;var q2=rLoose(p.y+.04,spine,R0);
 if(${U("braid")}.x>0.){
  let u=select(lt,hA*.81+.18*p.y,${U("sewn")}.x>0.);
  let strand=rBraid(rSpine(u),u,f32(k%3),rTurn(p.y)+sRoll);
  rad=strand.vert;q=strand.at+strand.along*sR*max(0.,lt-1.)*sLen*select(.6,0.,${U("sewn")}.x>0.)+rad*sR*(sin(3.14159*p.y)*hE*hE*${U("ends")}.w+.035*sin(16.*p.y+hA*31.));
  q2=q+sR*strand.along;
 }
 let T=normalize(q2-q+vec3f(1.e-9));let E=normalize(${U("eye")}.xyz-q);
 let side=normalize(cross(T,E)+vec3f(1.e-9,0.,0.));let pixel=rPixel(q);
 // Where only some of the hairs are drawn, each stands for more of them.
 let each=clamp(1./max(.02,share),1.,3.6);
 let w=min(sR*select(.011,.021,cut>.5),.000045)*(1.-.55*p.y)*each*select(1.,1.7,cut<.5&&rRnd(sId,k,101)<.3);let half_=max(w,.62*pixel);
 oN=normalize(rad+.5*E);oS=T;
 // A hair wide enough to see is round, not a flat ribbon.
 oX=side*p.x*1.5*smoothstep(.8,2.2,half_/pixel);
 oCover=vec2f(clamp(w/half_*1.15,0.,1.)*(1.-tied),exp(-${U("body")}.y*.75*rDensity(g,s,q+rad/${U("origin")}.w*.9))*rRise(min(1.,lt)));
 let dye=rPlyDye(select(lt,hA*.81+.18*p.y,${U("sewn")}.x>0.),f32(k%3))*(.8+.55*rRnd(sId,k,131));
 oDye=mix(dye,sqrt(dye)*vec3f(.6,.46,.33)+dye*.35,vec3f(.6*${U("look")}.z*smoothstep(.35,1.,lt)));
 oP=q+side*p.x*half_;oWas=oP-rMoved(lt);
}
`;
}
var looseWGSL = looseProgram(false);
var pairedWGSL = looseProgram(true);
var beadWGSL = shapeWGSL + /*wgsl*/
`
var<private> bDone:bool;var<private> bP:vec3f;var<private> bN:vec3f;var<private> bWas:vec3f;
fn beadRun(p:vec3f,n:vec3f,id:u32,t:f32){
 if(bDone){return;}bDone=true;rStrand(id);
 let q=rSpine(t);let turn=mat3x3f(q.lat,-q.along,cross(q.lat,-q.along));
 let size=sR*max(.8,1.1*max(max(rBody(0.,t).x,rBody(1.6,t).x),max(rBody(3.1,t).x,rBody(4.7,t).x)));
 bP=q.at+turn*p*size;bN=turn*n;bWas=bP-rMoved(t);
}
`;
var litWGSL = fibreWGSL + /*wgsl*/
`
fn rLit(N:vec3f,T:vec3f,V:vec3f,L:vec3f,dye:vec3f,open:f32,gloss:f32,t:texture_3d<f32>,s:sampler)->vec3f{
 let nl=dot(N,L);let rim=1.-abs(dot(V,N));let wrap=smoothstep(-.5,.45,nl);
 let flux=fibreLight(T,L,V,1.-.85*open,t,s);
 let fill=diffuseYarn(dye,flux,nl,open*open,rim);
 let sheen=mix(dye,vec3f(1.),.34)*flux.r*gloss;
 // The mass itself: light on the crossed hairs a pixel cannot separate.
 let across=sqrt(max(0.,1.-dot(T,L)*dot(T,L)));
 let mass=dye*max(0.,(nl+.18)/1.18)*mix(.62,1.,across)*(.34+.66*open);
 return mass*.31831*2.1+(.3*fill+(.12+.4*open)*sheen)*(.2+.8*wrap)*1.5;
}
`;
var thresholdWGSL = (
  /*wgsl*/
  `
fn hairThreshold(shell:f32,density:f32,wear:f32,facing:f32,px:f32)->f32{
 return .3+.42*shell+.4*(1.-density*(1.+.5*wear))+(.1+1.5*shell)*smoothstep(.45,.9,facing)+.5*(1.-smoothstep(3.2,6.+8.*shell,px));
}
`
);
var woolPair = (i) => (
  /*wgsl*/
  `{let i=${i};
  let t=middle+i;let x=select(select(t,t+n,t<0),0,t==n);let h=rHash3(bitcast<vec3u>(vec3i(x,c.y+j,seed)));
  let sh=vec4u(0u,8u,16u,24u);
  let hx=vec4f((h.xxxx>>sh)&vec4u(255u))/256.;
  let hy=vec4f((h.yyyy>>sh)&vec4u(255u))/256.;
  let hz=vec4f((h.zzzz>>sh)&vec4u(255u))/256.;
  let dx=q0.x-f32(i)-hx.xz;let dy=q0.y-f32(j)-hy.xz;
  let a=(hz.xz-.5)*spread;let ca=cos(a);let sa=sin(a);let along=dx*sa+dy*ca;
  let end=1.-along*along*1.1;
  let qx=hx.yw;let qy=hy.yw;let qz=hz.yw;
  let bend=curl*(qx-.5)*2.;let w=width*(.55+.9*qy)*min(vec2f(1.),end*2.2);
  let d=dx*ca-dy*sa-bend*(along*along-.22);
  let s=d/max(w,vec2f(1.e-12));
  let height=(.2+.62*qz)*(.45+.55*end)+.2*sqrt(max(vec2f(0.),1.-s*s));
  let z=select(vec2f(-1.),height,abs(d)<w);
  let chosen=z.y>z.x;let score=max(z.x,z.y);
  let better=score>best.x;
  let pick=select(vec4f(a.x,s.x,qy.x,qz.x),vec4f(a.y,s.y,qy.y,qz.y),chosen);
  best=select(best,vec4f(score,pick.xy,fract(pick.z*7.+pick.w*13.)),better);
  bendAtTop=select(bendAtTop,select(2.*bend.x*along.x,2.*bend.y*along.y,chosen),better);
 }`
);
var woolRow = [-1, 0, 1].map(woolPair).join("\n ");
function hairsProgram(wool3 = false) {
  return NOISE + thresholdWGSL + /*wgsl*/
  `
var<private> hDone:bool;var<private> hDye:vec3f;var<private> hN:vec3f;var<private> hT:vec3f;var<private> hOpen:f32;var<private> hAlpha:f32;var<private> hTwist:f32;
fn rLayer(p:vec2f,n:i32,slope:f32,stretch:f32,seed:i32)->f32{return rNoise(vec2f((p.x+slope*p.y)*f32(n)/6.2831853,p.y*stretch),n,seed);}
// The topmost of the short curved hairs that cross a point. n cells lie round
// the strand, two hairs in each. x: height, below 0 where there is none;
// y: its turn from the winding; z: place across it, -1..1; w: which hair.
fn rHairs(p:vec2f,n:i32,slope:f32,stretch:f32,spread:f32,width:f32,curl:f32,seed:i32)->vec4f{
 let cell=f32(n)/6.2831853;let g=vec2f((p.x+slope*p.y)*cell,p.y*cell/stretch);
 let c=vec2i(floor(g));let q0=g-vec2f(c);var best=vec4f(-1.,0.,0.,.5);
 // Wrap once per neighbourhood, reusing the same three columns in all rows.
 let m0=c.x%n;let middle=select(m0,m0+n,m0<0);
 var bendAtTop=0.;
 ${wool3 ? `for(var j=-1;j<=1;j++){${woolRow}}` : `for(var j=-1;j<=1;j++){for(var i=-1;i<=1;i++){
  let t=middle+i;let x=select(select(t,t+n,t<0),0,t==n);let h=rHash3(bitcast<vec3u>(vec3i(x,c.y+j,seed)));
  // Evaluate the same two hairs together. Mask invalid widths before
  // division, keep ties in hash order and bend only the winning hair.
  let bits=vec2u(0u,16u);let mx=h.xx>>bits;let my=h.yy>>bits;let mz=h.zz>>bits;
  let dx=q0.x-f32(i)-vec2f(mx&vec2u(255u))/256.;
  let dy=q0.y-f32(j)-vec2f(my&vec2u(255u))/256.;
  let a=(vec2f(mz&vec2u(255u))/256.-.5)*spread;
  let ca=cos(a);let sa=sin(a);let along=dx*sa+dy*ca;
  let end=1.-along*along*1.1;
  let qx=vec2f((mx>>vec2u(8u))&vec2u(255u))/256.;
  let qy=vec2f((my>>vec2u(8u))&vec2u(255u))/256.;
  let qz=vec2f((mz>>vec2u(8u))&vec2u(255u))/256.;
  let bend=curl*(qx-.5)*2.;let w=width*(.55+.9*qy)*min(vec2f(1.),end*2.2);
  let s=(dx*ca-dy*sa-bend*(along*along-.22))/select(vec2f(1.),w,end>vec2f(0.));
  let height=(.2+.62*qz)*(.45+.55*end)+.2*sqrt(max(vec2f(0.),1.-s*s));
  let z=select(vec2f(-1.),height,(end>vec2f(0.))&(abs(s)<vec2f(1.)));
  if(z.x>best.x){best=vec4f(z.x,a.x,s.x,fract(qy.x*7.+qz.x*13.));bendAtTop=2.*bend.x*along.x;}
  if(z.y>best.x){best=vec4f(z.y,a.y,s.y,fract(qy.y*7.+qz.y*13.));bendAtTop=2.*bend.y*along.y;}
 }}`}
 best.y+=atan(bendAtTop);
 return best;
}
// Cut fibre ends seen from above: the tallest of those near q, n of them to a
// strand's radius. x: its height, yz: which way from its middle, w: which one.
fn rCut(q:vec2f,n:f32,seed:i32)->vec4f{
 let g=q*n;let c=floor(g);var best=vec4f(0.,0.,0.,.5);
 for(var j=-1;j<=1;j++){for(var i=-1;i<=1;i++){
  let o=vec2f(f32(i),f32(j));let r=vec3f(rHash3(bitcast<vec3u>(vec3i(vec2i(c+o),seed)))>>vec3u(8u))/16777216.;
  let d=g-c-o-(.1+.8*r.xy);let z=(.4+.6*r.z)*(1.-1.05*dot(d,d));
  if(z>best.x){best=vec4f(z,d,fract(r.z*7.+r.x*3.));}
 }}
 return best;
}
fn rSeen(foot:f32,w:f32)->f32{return 1.-smoothstep(.45,1.5,foot/w);}
fn rOpenness(light:vec4f,px:f32,look:vec4f,at:vec4f,top:f32,height:f32)->f32{
 return light.x*(1.-.35*${U("brush")}.x*smoothstep(4.,18.,px))*mix(1.,mix(.3,1.15,smoothstep(.1,.86,height)),min(1.,look.x))*mix(1.,.4,at.w*at.w*(1.-top));
}
fn hairsRun(N:vec3f,X:vec3f,Lat:vec3f,dye0:vec3f,at:vec4f,light:vec4f,seedPx:vec4f,V:vec3f,foot:f32,shell:f32,detail:f32){
 if(hDone){return;}hDone=true;
 let look=${U("look")};let hair=${U("hair")};let cutF=${U("kind")}.x;let rSlope=${U("body")}.z;let seed=i32(round(seedPx.x));
 let N0=normalize(N);let rX=normalize(X);let rA=normalize(cross(rX,N0)+vec3f(1.e-6,0.,0.));let rS=cross(N0,rA);
 let q=seedPx.zw;let l1=${wool3 ? "vec3f(0.)" : "normalize(Lat-rX*dot(Lat,rX))"};let l2=cross(rX,l1);
 // How far this is the cut end and not the side.
 let top=${U("brush")}.x*smoothstep(.35,.8,dot(N0,rX))*(1.-light.y);var ends=vec4f(0.);
 var p=at.xy;let wind=light.z+rSlope;let comb=look.w*(1.-.6*light.w);
 var height=.5;var turn=0.;var tilt=0.;var id=.5;var slope=wind;var stretch=1.;hAlpha=1.;
 let soft=${U("brush")}.x*(1.-smoothstep(5.,14.,seedPx.y));
 // At zero weight, unbound, unbleached cut pile reduces exactly to
 // one nap direction and the tuft's own dye and cavity shading.
 if(detail<=0.&&shell==0.&&light.y==0.&&cutF==1.&&look.z==0.){
  hN=normalize(mix(N0,rX,.55*soft));hT=rX;hDye=dye0;
  hOpen=clamp(rOpenness(light,seedPx.y,look,at,top,.5),0.,1.);return;
 }
 // Check coverage before doing the winding noise on an invisible shell.
 var cut=0.;
 if(shell>0.&&top<=.5){
  cut=hairThreshold(shell,hair.w,light.w,dot(N0,V),seedPx.y);
  if(light.y>.5||cut>.96){hAlpha=0.;return;}
 }
 // Winding wanders, so no two turns match.
 if(top!=1.){p.x+=.4*rNoise(vec2f(p.x/6.2831853*3.,p.y*.4),3,seed+43);}
 let facing=abs(dot(N0,V));
 if(shell>0.&&top>.5){
  // Fibres of all heights stand up from the end, leaning with their wisp.
  let at0=q/(1.+.6*shell);let wisp=rCut(at0,2.6,seed*5+11);let lean=at0-wisp.yz*.45*shell;
  // Single fibres close by; further off, only their wisps can be told apart.
  let fine=smoothstep(18.,34.,seedPx.y);var a=vec4f(0.);
  if(fine>0.){a=rCut(lean,.62*${U("brush")}.z,seed*5+13);}
  if(fine<1.){let b=rCut(lean,7.,seed*5+12);a=vec4f(mix(b.x,a.x,fine),mix(b.yz,a.yz,fine),select(b.w,a.w,fine>.5));}
  let need=.34+.75*shell+.3*(1.-wisp.x)*(.4+shell)+.6*(1.-smoothstep(5.,11.,seedPx.y));
  if(a.x<need){hAlpha=0.;return;}
  height=.42+.75*shell;id=a.w;ends=vec4f(wisp.yz*.35+a.yz*.3,height,1.);
 }else if(shell>0.){
  // Hair stands clear of the body only toward its outline, and thins out
  // with distance.
  let w2=.085*6.2831853/hair.y;let wide=clamp(foot*.55/w2,1.,3.4);
  var a=rHairs(p,i32(hair.y),wind*.6,mix(1.,2.4,comb),mix(3.1,1.5,comb),.085*wide,.8,seed*7+i32(shell*97.)+3);
  if(foot<.03){let b=rHairs(p,i32(hair.z),-wind*.5,mix(1.,2.4,comb),3.1,.1,.9,seed*7+i32(shell*97.)+5);if(b.x>cut+.12&&b.x>a.x){a=b;}}
  if(a.x<cut){hAlpha=0.;return;}
  turn=a.y;tilt=a.z*.8;id=a.w;height=.62+.38*a.x;stretch=mix(1.,2.4,comb);slope=wind*.6;hAlpha=1./wide;
 }else if(light.y>.5){
  // Thread: tight rings, each a little out of line.
  let ring=(p.y+at.x*.024+.02*rNoise(vec2f(at.x/6.2831853*5.,p.y*2.),5,seed+71))*6.2;let g=fract(ring)*2.-1.;let near=1.-smoothstep(.05,.16,foot);
  id=rRnd(i32(floor(ring)),seed,73);height=mix(.8,.35+.65*sqrt(max(0.,1.-g*g)),near);tilt=g*near;turn=1.5708;slope=0.;
 }else if(top!=1.){
  // At a fully exposed cut end, the end fibres below replace all the
  // side's dye, height, tilt and direction. Skip the three side searches.
  let w1=.15*6.2831853/hair.x;let w2=.15*6.2831853/hair.y;let w3=.16*6.2831853/hair.z;
  let seen=detail*vec3f(rSeen(foot,2.*w1),rSeen(foot,2.*w2),rSeen(foot,2.*w3));
  // As each level resolves, vary the strength without moving the pattern.
  // Felted locks, wisps, single hairs: each lies over the last.
  if(seen.x>0.){
   let st=mix(1.3,4.2,comb);let a=rHairs(p,i32(hair.x),wind,st,mix(2.1,.55,comb),.2,.5,seed*5+1);
   let on=step(0.,a.x)*seen.x;height+=(max(a.x,.12)-.5)*.62*seen.x;
   turn=a.y*on;stretch=mix(1.,st,seen.x);tilt+=a.z*on*.55;id+=(a.w-.5)*.35*on;
  }
  if(seen.y>0.){
   let st=mix(1.,4.6,comb);let a=rHairs(p,i32(hair.y),wind*.9,st,mix(3.1,.75,comb),.15,mix(.85,.3,comb),seed*5+2);
   let on=step(0.,a.x)*seen.y;height+=(max(a.x,.05)-.5)*.5*seen.y;
   turn=mix(turn,a.y,on*.85);stretch=mix(stretch,st,on);tilt=mix(tilt,a.z*.8,on*.7);id=mix(id,a.w,.6*on);
  }
  if(seen.z>0.){
   let st=mix(1.,5.,comb);let a=rHairs(p,i32(hair.z),wind*.8,st,mix(3.1,.9,comb),.16,mix(.9,.3,comb),seed*5+3);
   let on=step(0.,a.x)*seen.z;height+=(max(a.x,.08)-.5)*.34*seen.z;
   turn=mix(turn,a.y,on*.9);stretch=mix(stretch,st,on);tilt=mix(tilt,a.z*.85,on*.8);id=mix(id,a.w,.7*on);
  }
 }
 if(top>0.&&shell<=0.){
  // Looking down on the end: ply, wisp and single fibre, none of them wound.
  let f=1./(seedPx.y*max(.3,facing));let n=${U("brush")}.z;let n3=vec3f(1.9,6.5,n);let see=detail*vec3f(rSeen(f*n3.x,1.),rSeen(f*n3.y,1.),rSeen(f*n3.z,1.));
  // Do not search nine cells for a layer whose contribution is zero.
  var a=vec4f(0.);var b=vec4f(0.);var c=vec4f(0.);
  if(see.x>0.||see.y>0.){a=rCut(q+.13,n3.x,seed*5+11);}
  if(see.y>0.){b=rCut(q+a.yz*.05,n3.y,seed*5+12);}
  if(see.z>0.){c=rCut(q,n3.z,seed*5+13);}
  ends=vec4f(a.yz*.3*see.x+b.yz*.5*see.y+c.yz*.12*see.z,.5+(a.x-.6)*.35*see.x+(b.x-.62)*.6*see.y+(c.x-.62)*.35*see.z,1.);
  height=mix(height,ends.z,top);id=mix(id,.5+(b.w-.5)*.5*see.y+(c.w-.5)*.6*see.z,top);tilt*=1.-top;
 }
 var open=rOpenness(light,seedPx.y,look,at,top,height);
 // Where strands lie side by side little light gets down between them.
 open*=mix(1.,.16+.84*smoothstep(.02,.72,facing),(1.-cutF)*smoothstep(0.,.45,1.-light.x));
 // Hairs differ, locks differ, tips bleach in the sun, wear greys them.
 var lock=0.;
 if(detail>0.&&top!=1.){lock=rLayer(p,5,light.z+rSlope,.35,seed+81)*(1.-top)*detail;}
 var dye=dye0*(1.+.42*(id-.5)+.16*lock);
 if(${U("sewn")}.x>0.){dye*=1.+.65*(id-.5)+.26*lock;}
 if(look.z!=0.){
  let sunned=look.z*smoothstep(.3,1.,at.z+.16*rLine(p.y*.4,seed+83)+.12*lock);
  dye=mix(dye,sqrt(max(dye,vec3f(0.)))*vec3f(.6,.46,.33)+dye*.35,vec3f(sunned*.6));
 }
 if(light.y>.5){
  let pick=rRnd(seed,6,7);
  dye=select(select(vec3f(.5,.42,.29),vec3f(.55,.3,.06),pick<.7),${U("thread")}.rgb,pick<.4)*(.7+.45*id);
 }
 let ca=cos(turn);let sa=sin(turn);
 hT=normalize(rS*ca*stretch+rA*(sa-slope*ca*stretch));
 var across=normalize(cross(hT,N0));if(dot(across,rA)<0.){across=-across;}
 hN=normalize(mix(N0,rX,.55*soft)+across*tilt*look.x+(l1*ends.x+l2*ends.y)*top);
 // Fibres point out of a cut end, spread a little and leaning as they fell.
 if(top>0.){hT=normalize(mix(hT*sign(dot(hT,rX)+1.e-4),normalize(rX+l1*(q.x*.55+ends.x*1.2)+l2*(q.y*.55+ends.y*1.2)),top));}
 // The mass has one nap direction. The resolved highlights follow
 // the windings, and either sign of a fibre axis scatters identically.
 if(detail<1.){hT=normalize(mix(select(-rX,rX,dot(hT,rX)>=0.),hT,detail));}
 hDye=dye;hOpen=clamp(open,0.,1.);
}
`;
}
var hairsWGSL = hairsProgram();
var cullWGSL = (P, LEVELS, copies, cuts = false, plain = false, drape2 = 0, outer = []) => shareWGSL + (outer.length ? thresholdWGSL : "") + /*wgsl*/
`
struct View{clip:mat4x4f,eye:vec4f,body:vec4f,fuzz:vec4f,cull:vec4f,room:vec4f}
// eye.w: pixels a radian. body: radius, strands, reach, nearest. fuzz: cut,
// pixels at which every loose hair is drawn, reach on screen, fours of hairs.
@group(0) @binding(0) var<uniform> v:View;
@group(0) @binding(1) var<storage,read> path:array<vec4f>;
@group(0) @binding(2) var<storage,read_write> lists:array<u32>;
@group(0) @binding(3) var<storage,read_write> args:array<atomic<u32>>;
@group(0) @binding(4) var<storage,read_write> jobs:array<u32>;
${cuts ? "@group(0) @binding(5) var<storage,read> cut:array<vec4f>;" : ""}
${drape2 ? `// Estimate the front of a hanging coat from the simulated centrelines.
// Reversed positive float bits let atomicMax keep the nearest depth and
// leave zero for empty cells. A single exposed joint keeps the full lock.
@group(0) @binding(6) var<storage,read_write> front:array<atomic<u32>>;
const EDGE=i32(${drape2});
fn tile(c:vec4f)->vec2i{return vec2i((c.xy/c.w*.5+.5)*f32(EDGE));}
@compute @workgroup_size(64) fn depth(@builtin(global_invocation_id) g:vec3u){
 let id=g.x; if(id>=u32(v.body.y)){return;}
 let b=id*${2 * P}u;
 let root=path[b].xyz;
 if(dot(normalize(root),v.eye.xyz)<v.cull.w-.26*length(v.eye.xyz)){return;}
 var a=v.clip*vec4f(root,1.);
 ${outer.length ? `let aim=normalize(v.eye.xyz);var frontmost=dot(aim,root);var prior=frontmost;var stepZ=0.;` : ""}
 for(var j=1u;j<${P}u;j++){
  let d=v.clip*vec4f(path[b+j*2u].xyz,1.);
  ${outer.length ? `let z=dot(aim,path[b+j*2u].xyz);stepZ=max(stepZ,abs(z-prior));frontmost=max(frontmost,z);prior=z;` : ""}
  for(var k=0u;k<4u;k++){
   let c=mix(a,d,f32(k)*.25);
   let p=tile(c);
   if(c.w>0.&&all(p>=vec2i(0))&&all(p<vec2i(EDGE))){
    atomicMax(&front[p.y*EDGE+p.x],~bitcast<u32>(c.w));
   }
  }
  a=d;
 }
 ${outer.length ? `// Bound the largest projected width of this strand. A Catmull-Rom
 // interval can overshoot by an eighth of the largest projected step.
 // For the stock wool, the most lumpy body, outer shell and wandering
 // centreline together reach less than 2.35 radii. Keep the layer if
 // even one strand could pass the same cutoff used by hairsRun.
 let width=.5*v.body.x*v.room.z;let rad=path[b+3u].w*v.body.x;
 let bound=frontmost+.125*stepZ+2.35*rad;
 let px=width/max(.00001,length(v.eye.xyz)-bound);
 let cut=hairThreshold(.38,v.room.w,0.,0.,px);
 if(cut<=.9601||path[b+7u].w!=0.||width/length(v.eye.xyz-root)<1.16){
  atomicStore(&front[EDGE*EDGE],1u);
 }` : ""}
}
fn exposed(b:u32)->bool{
 for(var j=0u;j<${P}u;j++){
  let c=v.clip*vec4f(path[b+2u*j].xyz,1.);
  let p=tile(c);
  if(any(p<vec2i(-3))||any(p>=vec2i(EDGE+3))){continue;}
  let q=clamp(p,vec2i(0),vec2i(EDGE-1));
  let z=atomicLoad(&front[q.y*EDGE+q.x]);
  if(z==0u||c.w<bitcast<f32>(~z)+v.room.y){return true;}
 }
 return false;
}` : ""}
const FROM=array<f32,${LEVELS.length}>(${LEVELS.map((l) => l.from.toFixed(2)).join()});
@compute @workgroup_size(64) fn pick(@builtin(global_invocation_id) g:vec3u){
 let s=g.x+g.y*4194240u;let N=u32(v.body.y);if(s>=N){return;}
 ${cuts ? "if(cut[s].z<=0.){return;}" : ""}
 let b=s*${2 * P}u;let root=path[b].xyz;let mid=path[b+${2 * (P >> 1)}u].xyz;let tip=path[b+${2 * P - 2}u].xyz;
 
 // Round the far side of a ball: only tips a little past its horizon still show.
 if(v.cull.w>0.&&dot(normalize(root),v.eye.xyz)<v.cull.w-.26*length(v.eye.xyz)){return;}
 let dRoot=length(v.eye.xyz-root);let dTip=length(v.eye.xyz-tip);
 let px=.5*v.body.x*v.eye.w/max(v.body.w,min(dRoot,min(length(v.eye.xyz-mid),dTip)));
 let c=v.clip*vec4f(mid,1.);let m=c.w+v.fuzz.z;let seen=c.w>-v.body.z&&abs(c.x)<m&&abs(c.y)<m${drape2 ? "&&exposed(b)" : ""};
 if(!seen&&v.cull.x>.5){return;}
 if(v.fuzz.x>.5){let few=rPileShare(.5*v.body.x*v.eye.w/dRoot,dRoot,v.cull.z);if((f32(s)+.5)/f32(N)*.94>few){return;}}
 var l=0u;while(l<${LEVELS.length - 1}u&&px<FROM[l]){l++;}
 ${drape2 ? `if(!seen){l=${LEVELS.length - 1}u;}` : ""}
 let i=atomicAdd(&args[5u*l+1u],1u);lists[l*N+i]=s;
 if(!seen){return;}
 // Loose hairs arrive as they become wide enough to see, four at a time.
 let wide=.5*v.body.x*v.eye.w/dTip;let part=select(smoothstep(1.6,v.fuzz.y,wide),min(1.,max(min(1.,wide/v.fuzz.y)*smoothstep(1.6,22.,wide),v.cull.y*smoothstep(1.1,2.8,wide)*clamp(.4*wide-.2,1.,4.))),v.fuzz.x>1.5);let bare=floor(.5*path[b+7u].w+.01)/31.;let n=min(1024u,u32(ceil(part*(1.+select(0.,1.5*bare,v.fuzz.x>1.5))*v.fuzz.w)));
 if(part*v.fuzz.w<.1){return;}
 // Hairs a few pixels long need half the bends; they fill the second list.
 var far=select(select(0u,1u,wide<select(${BENDS}.,26.,v.fuzz.x>1.5)),2u,v.fuzz.x>1.5&&wide<8.);
 ${plain ? "if(far==0u&&wide<46.){far=3u;}" : ""}
 let j=atomicAdd(&args[5u*(${LEVELS.length}u+far)+1u],n);
 let room=u32(v.room.x);for(var k=0u;k<n;k++){if(j+k<room){jobs[far*room+j+k]=s*1024u+k;}}
}
@compute @workgroup_size(1) fn share(){
 let room=u32(v.room.x);
 ${Array.from({ length: plain ? 4 : 3 }, (_, i) => `atomicMin(&args[${5 * (LEVELS.length + i) + 1}u],room);`).join(" ")}
 ${copies.map(([to, from]) => `atomicStore(&args[${5 * to + 1}u],${outer.some(([j]) => j === to) ? "atomicLoad(&front[EDGE*EDGE])*" : ""}atomicLoad(&args[${5 * from + 1}u]));`).join("\n ")}
}
`;

// src/gpu/yarn-profile.mjs
var wool = ropeStyles.yarn;
function isSampleYarn(f, style, coverage, beads, cuts) {
  return !!(f.sampleProfile && f.guideTwist && f.ball && style === "yarn" && coverage === "samples" && !beads && !cuts && !f.brush && !f.lock && !f.braid && !f.repeats && !f.lie && !f.soft && !f.dome && !f.wrap && !f.grown && !f.bleach && !f.wisps && f.cut === 1 && f.plies === 2 && Math.abs(f.kink) <= 0.3 && f.root <= 1 && f.tip <= 1 && f.loft <= 0.75 && Math.abs(f.lump) <= 0.13 && f.hairs === wool.hairs && f.relief === wool.relief && f.comb === wool.comb && f.shells === wool.shells);
}
var fixed = {
  "kind.x": 1,
  "kind.w": 0,
  "brush.x": 0,
  "brush.w": 0,
  "sewn.x": 0,
  "braid.x": 0,
  "lock.x": 0,
  "pass.w": 0,
  "nub.x": 0,
  "nub.y": 0,
  "nub.z": 0,
  "nub.w": 0,
  "ends.z": 0,
  "grown.w": 0,
  "look.z": 0
};
function yarnProgram(code) {
  for (const [key, value] of Object.entries(fixed)) {
    const [field, channel] = key.split(".");
    code = code.replaceAll(`ropeSet.value[${SET[field]}].${channel}`, value.toFixed(1));
  }
  return code.replaceAll(`let form=ropeSet.value[${SET.form}];`, `let form=vec4f(2.,ropeSet.value[${SET.form}].yzw);`);
}
function yarnHairs(code, shell) {
  return yarnProgram(code).replaceAll(`let hair=ropeSet.value[${SET.hair}];`, `let hair=vec4f(${wool.hairs.map((x) => x.toFixed(1))},${wool.shells});`).replaceAll("light.y", "0.").replaceAll("look.z", "0.").replaceAll("look.w", String(wool.comb)).replaceAll("look.x", wool.relief.toFixed(1)).replaceAll("shell>0.", shell ? "true" : "false").replaceAll("shell<=0.", shell ? "false" : "true");
}
function profileLayout(sides, rings) {
  const cols = sides + 1, first = Math.floor(4 * rings / 5);
  return [rings, cols, first * cols, first * cols * 3 + (rings + 1 - first) * (4 * cols + 3)];
}
var fillWGSL = (
  /*wgsl*/
  `
 struct Set {value:array<vec4f,${SET.total}>}
 struct Coords{value:array<vec4f>}
 struct Scalars{value:array<f32>}
 @group(0) @binding(0) var<uniform> ropeSet:Set;
 @group(0) @binding(1) var<storage,read> ropePath:Coords;
 @group(0) @binding(2) var<storage,read_write> result:Scalars;
 var<private> ropeLast:Set;
 var<private> ropeBeads:Set;
` + yarnProgram(shapeWGSL) + /*wgsl*/
  `
 @group(0) @binding(3) var<storage,read> knots:Scalars;
 @compute @workgroup_size(64) fn fill(@builtin(global_invocation_id) g:vec3u){
  let id=g.y;let vertex=g.x;
  let layout0=vec4u(ropeSet.value[${SET.profile}]);let width=layout0.y;
  if(vertex>=(layout0.x+1u)*width){return;}
  rStrand(id);sTip=1.;
  let z=knots.value[3u*vertex+2u];let th=knots.value[3u*vertex];
  let cap=min(.4,1./sLen);let v=1.-(z-.9)*10.;
  let t=select(1.-cap*v*v,z/.9*(1.-cap),z<.9);
  let dT=.04;let dX=.15/sLen;let hi=min(1.,t+dX);let lo=max(0.,t-dX);
  let body=rRadius(th,t);let upper=rRadius(th,hi);let lower=rRadius(th,lo);
  let Ra=(rRadius(th+dT,t).x-rRadius(th-dT,t).x)/(2.*dT);
  let idx=layout0.w*id;
  if(vertex<layout0.z){
   let q=idx+vertex*3u;
   result.value[q]=body.x;result.value[q+1u]=Ra;result.value[q+2u]=(upper.x-lower.x)/((hi-lo)*sLen);
  }else{
   let group=idx+layout0.z*3u+(vertex-layout0.z)/width*(width*4u+3u);let col=vertex%width;
   if(col==0u){result.value[group]=body.z;result.value[group+1u]=upper.z;result.value[group+2u]=lower.z;}
   let q=group+3u+col*4u;
   result.value[q]=body.x;result.value[q+1u]=Ra;result.value[q+2u]=upper.x;result.value[q+3u]=lower.x;
  }
 }
`
);
function lookup(name, swizzle, sides) {
  const cols = sides + 1;
  return (
    /*wgsl*/
    `
  let cfg=ropeSet.value[${SET.profile}].${swizzle};
  let row=u32(round(p.z*cfg.x));let col=u32(round(p.x*(${sides}./6.2831853)));
  let tail=4u*u32(cfg.x)/5u;let idx=id*u32(cfg.y);
  if(row<tail){
   let q=idx+(row*${cols}u+col)*3u;
   return vec4f(${name}.value[q],groove,${name}.value[q+1u],${name}.value[q+2u]);
  }
  let base=idx+tail*${cols * 3}u+(row-tail)*${cols * 4 + 3}u;
  let q=base+3u+col*4u;
  let scale=tipWidth(t,${name}.value[base]);
  let d=.15/sLen;let hi=min(1.,t+d);let lo=max(0.,t-d);
  let upper=${name}.value[q+2u]*tipWidth(hi,${name}.value[base+1u]);
  let lower=${name}.value[q+3u]*tipWidth(lo,${name}.value[base+2u]);
  return vec4f(${name}.value[q]*scale,groove,${name}.value[q+1u]*scale,(upper-lower)/((hi-lo)*sLen));`
  );
}
var profiledBody = bodyProgram(
  /*wgsl*/
  `
fn tipWidth(t:f32,w:f32)->f32{
 let left=max(0.,(1.-t)*sLen);let f=mix(1.,sTip,smoothstep(-2.4,-.4,-left));
 let e=clamp(left/(.95*w*f),0.,1.);
 return f*sqrt(max(0.,1.-(1.-e)*(1.-e)));
}
fn yarnSection(p:vec3f,id:u32,shell:f32,t:f32)->vec4f{
 // Very short ends can taper earlier. The two closest body meshes have
 // more angular samples, so evaluate their original surface directly.
 let tier=i32(p.y+.5)&15;
 if(sLen<25.||(shell==0.&&tier<2)){return rSection(p.x,t);}
 let turn=abs(rMod(p.x+sTwist*(t*sLen),6.2831853/2.)-3.14159265/2.);
 let groove=smoothstep(.55,1.,turn*2./3.14159265);
 if(select(tier>=3,tier>=2,shell>0.)){
  ${lookup("ropeProfiles", "xy", 7)}
 }else{
  ${lookup("ropeFine", "zw", 14)}
 }
}
`
);
var pipelines = /* @__PURE__ */ new WeakMap();
function profilePipeline(device) {
  if (!pipelines.has(device)) {
    const module = device.createShaderModule({ label: "Paired yarn profile", code: fillWGSL });
    pipelines.set(device, device.createComputePipeline({ layout: "auto", compute: { module, entryPoint: "fill" } }));
  }
  return pipelines.get(device);
}
function createYarnProfile(backend, N2, tubes, parts, set) {
  const device = backend?.device;
  if (!device || !N2 || device.limits.maxStorageBuffersPerShaderStage < 6 || tubes[3][0] !== 7 || tubes[2][0] !== 14 || N2 > device.limits.maxComputeWorkgroupsPerDimension) return null;
  const profiles = [3, 2].map((i, k) => ({
    layout: profileLayout(...tubes[i]),
    position: parts[i].geometry.attributes.position,
    name: k ? "ropeFine" : "ropeProfiles"
  }));
  const bytes = profiles.map((p) => 4 * N2 * p.layout[3]);
  const limit2 = Math.min(device.limits.maxStorageBufferBindingSize, device.limits.maxBufferSize);
  if (Math.max(...bytes) > limit2 || bytes[0] + bytes[1] > 168 * 1024 * 1024) return null;
  set[SET.profile].set(...profiles.flatMap(({ layout: l }) => [l[0], l[3]]));
  const inputs = profiles.map((p, i) => {
    p.attribute = new StorageBufferAttribute2(0, 1);
    p.buffer = device.createBuffer({ label: p.name, size: bytes[i], usage: GPUBufferUsage.STORAGE });
    backend.get(p.attribute).buffer = p.buffer;
    return storage(p.attribute, "float").toReadOnly().setName(p.name);
  });
  let dirty = true;
  function bake(path) {
    if (!dirty) return;
    const pipe = profilePipeline(device);
    const e = device.createCommandEncoder(), pass = e.beginComputePass(), tmp = [];
    const upload = (data, usage) => {
      const buffer = device.createBuffer({ size: data.byteLength, usage: usage | GPUBufferUsage.COPY_DST });
      device.queue.writeBuffer(buffer, 0, data);
      tmp.push(buffer);
      return buffer;
    };
    pass.setPipeline(pipe);
    for (const { layout, buffer, position } of profiles) {
      const props = Float32Array.from(set.flatMap((v) => v.toArray()));
      props.set(layout, SET.profile * 4);
      const resources = [upload(props, GPUBufferUsage.UNIFORM), path, buffer, upload(position.array, GPUBufferUsage.STORAGE)];
      const entries = resources.map((buffer2, binding) => ({ binding, resource: { buffer: buffer2 } }));
      pass.setBindGroup(0, device.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries }));
      pass.dispatchWorkgroups(Math.ceil(position.count / 64), N2);
    }
    pass.end();
    device.queue.submit([e.finish()]);
    for (const b of tmp) b.destroy();
    dirty = false;
  }
  return { inputs, bake, invalidate() {
    dirty = true;
  }, dispose() {
    for (const p of profiles) backend.destroyAttribute(p.attribute);
  } };
}

// src/gpu/strand-draw.mjs
var TAU2 = 2 * Math.PI;
var SHELLS = [0.1, 0.22, 0.38];
var TOPS = [0.06, 0.12, 0.19, 0.27, 0.36, 0.46];
var BUNDLE = 4;
function ropeDraw({ G, sim, backend, style, form = {}, thread = "#b5452e", beads = 0, seed = 1, shadows = true, coverage, cuts = null, tints = null }) {
  const { N: N2, P, reach, voxel, dim, origin } = G, { radius, length: len } = G.o, base = ropeStyles[style], f = { ...base, ...form, ...form.gpu }, short = len / radius < 40;
  if (f.tpi !== void 0 && form.twist === void 0) f.twist = TAU2 * radius * f.tpi / 0.0254;
  const bumps = f.cut ? f.plies * f.twist * len / radius / TAU2 : 0, FUZZ = Math.max(1, Math.round(f.fuzz)), FULL = f.full ?? (short ? 17 : 15);
  const layers = f.cut && f.brush ? TOPS : SHELLS, nearest = f.cut && f.brush ? [5, 5, 5, 5, 15, 15] : [3.2, 4.5, 5];
  const group = new THREE6.Group();
  group.name = "Tuft ropes";
  const set = Array.from({ length: SET.total }, () => new THREE6.Vector4()), put = (k, ...v) => set[SET[k]].set(...v);
  put("braid", ...f.braid ?? [0, 0, 0, 0]);
  put("sewn", f.repeats ?? 0, f.sheen ?? 0, f.sheenTight ?? 8, f.lock?.unit ?? 1);
  put("form", f.plies, f.twist, f.lump, f.kink);
  put("ends", f.root, f.tip, f.wrap, f.loft);
  put("grown", ...new THREE6.Color(f.natural ?? "#1a110c").toArray(), f.grown ?? 0);
  put("look", f.relief, f.gloss, f.bleach, f.comb);
  put("hair", ...f.hairs, f.shells);
  put("body", radius, 0, f.slope, f.light ?? 1);
  put("kind", f.cut, short ? 1 : 0, P, beads > 0 ? 1 : 0);
  put("origin", origin.x, origin.y, origin.z, 1 / voxel);
  put("dim", dim.x, dim.y, dim.z, N2);
  put("eye", 0, 0, 1, 720);
  put("thread", ...new THREE6.Color(thread).toArray(), f.frizz);
  put("loose", 0, FUZZ, FULL, f.splay ?? 1);
  put("brush", f.cut ? f.brush ?? 0 : 0, (f.fibre ?? 0) / 2, Math.min(48, f.ends ?? 24), f.cut && f.brush ? f.wisps ?? 0 : 0);
  put("nub", f.cut && f.brush ? f.dome ?? 0 : 0, cuts ? 1 : 0, f.lie ? 1 : 0, f.soft ?? 0);
  put("ply", f.cut && f.brush && f.bunches || 0, f.split ?? 1.1, f.groove ?? 0.8, f.uneven ?? 0.5);
  put("lock", f.cut && f.brush && f.lock ? 1 : 0, f.lock?.deep ?? 5, f.lock?.turn ?? 1.1, f.lock?.wide ?? 1.05);
  const pile2 = G.o.layout === "rows" && f.cut > 0.5 && !f.lie && !f.braid && !beads && G.o.lod !== false;
  const normal = f.every ? 1 : FEW;
  put("pass", f.lock?.pass ?? 0, normal, 0, f.lock?.plies ?? 0);
  put("tress", f.lock?.stray ?? 0.08, f.lock?.fill ?? 2.4, f.lock?.foot ?? 0.3, f.lock?.pale ?? 0.35);
  const rnd3 = (i, k) => {
    const x = Math.sin(i * 127.1 + k * 311.7 + seed * 17.3) * 43758.5453;
    return x - Math.floor(x);
  };
  const kinds = [
    // A wooden bead, a brass cuff, a glazed bead.
    { pts: [[0.98, -0.75], [1.22, -0.74], [1.5, -0.45], [1.62, 0], [1.5, 0.45], [1.22, 0.74], [0.98, 0.75]], mat: { color: "#8a5a33", roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 } },
    { pts: [[1.02, -0.8], [1.2, -0.82], [1.25, -0.7], [1.17, -0.6], [1.17, 0.6], [1.25, 0.7], [1.2, 0.82], [1.02, 0.8]], mat: { color: "#e0ac55", roughness: 0.24, metalness: 1 } },
    { pts: [[0.98, -0.5], [1.3, -0.5], [1.44, -0.3], [1.48, 0], [1.44, 0.3], [1.3, 0.5], [0.98, 0.5]], mat: { color: "#1f7f86", roughness: 0.12, clearcoat: 1 } }
  ], strung = kinds.map(() => []);
  const carving = beads > 0 || cuts || f.repeats ? null : G.o.grown?.carving ?? G.o.carving;
  const held = carving ?? new Float32Array(beads > 0 || cuts || f.repeats ? N2 * 4 : 4).fill(-2), half = 1.1 * radius / len;
  if (f.repeats) {
    const dyes = new Float32Array(N2);
    G.roots.forEach((r, i) => dyes[r.from] = G.rest[4 * i * P + 3]);
    G.roots.forEach((r, i) => {
      held[4 * i + 2] = r.from;
      held[4 * i + 3] = dyes[Math.min(N2 - 1, r.from + 1)];
    });
  }
  if (cuts) for (let s = 0; s < N2; s++) {
    held[4 * s + 2] = cuts[s];
    held[4 * s + 3] = tints?.[s] ?? -2;
  }
  for (let s = 0; beads > 0 && s < N2; s++) if (rnd3(s, 1) < beads) {
    const n = 1 + Math.floor(rnd3(s, 2) * 2.4), kind = Math.floor(rnd3(s, 3) * 3), at2 = 0.5 + 0.38 * rnd3(s, 4);
    for (let k = 0; k < n; k++) {
      const p = at2 + k * 1.75 * radius / len;
      strung[(kind + (rnd3(s, 9 + k) < 0.25 ? 1 : 0)) % 3].push([s, p]);
      held[4 * s] = held[4 * s] < -1 ? p - half : Math.min(held[4 * s], p - half);
      held[4 * s + 1] = Math.max(held[4 * s + 1], p + half);
    }
  }
  const tubes = (short ? [[16, 24], [11, 14], [7, 8], f.brush ? [5, 4] : [4, 5], [3, 3]] : [[30, 190], [22, 130], [14, 80], [7, 28]]).map(([sides, rings], i) => [sides, Math.min(120, Math.max(rings, Math.ceil(bumps * [4.5, 2.6, 1.6, 0, 0][i])))]);
  if (f.guideTwist) tubes[3][1] = Math.min(114, Math.max(tubes[3][1], Math.ceil(bumps * 1.8)));
  if (f.braid) {
    const turns = f.repeats ?? len * f.twist / radius / TAU2;
    tubes.forEach((_, i) => tubes[i] = [[12, 9, 7, 5, 4][i], Math.min(1500, Math.ceil(turns * [36, 28, 20, 16, 12][i]))]);
  }
  const LEVELS = (short ? [[0, 45], [1, 15], [2, 5], [3, 3.2], [3, 1.1], [4, 0]] : [[0, 45], [1, 15], [2, 5], [3, 3.2], [3, 0]]).map(([shape, from]) => ({ shape, from }));
  const LOOSE = Math.min(1 << 20, Math.max(1024, N2 * Math.ceil(FUZZ / BUNDLE))), records = [], copies = [];
  set[SET.pass].z = LOOSE;
  const blunt = f.cut && f.brush;
  const tube = ([sides, rings], list2, shell) => {
    const count = f.braid ? 3 : 1, stride = (sides + 1) * (rings + 1);
    const p = new Float32Array(count * (sides + 1) * (rings + 1) * 3), ix = [];
    for (let j = 0; j < count; j++) {
      for (let r = 0, n = j * stride * 3; r <= rings; r++) for (let s = 0; s <= sides; s++) {
        p[n++] = 8 * j + TAU2 * s / sides;
        p[n++] = list2 + 16 * shell;
        p[n++] = !blunt || rings > 14 ? r / rings : r === rings ? 1 : r === rings - 1 ? 0.955 : 0.9 * r / (rings - 2);
      }
      const cap = pile2 && !shell && sides === 3 && rings === 3 && !f.braid;
      for (let r = 0; r < rings; r++) for (let s = 0; s < sides; s++) {
        const v = j * stride + r * (sides + 1) + s;
        ix.push(v, v + 1, v + sides + 1);
        if (!cap || r < rings - 1) ix.push(v + 1, v + sides + 2, v + sides + 1);
      }
    }
    const g = new THREE6.BufferGeometry();
    g.setAttribute("position", new THREE6.BufferAttribute(p, 3));
    g.setIndex(new THREE6.BufferAttribute(new Uint16Array(ix), 1));
    return g;
  };
  const parts = LEVELS.map((l, i) => ({ geometry: tube(tubes[l.shape], i, 0), kind: "body" }));
  const cutPile2 = f.cut > 0.5 && !f.lie && !f.braid, sleek = cutPile2 && f.sheen > 0, spun = cutPile2 && f.lock?.plies > 0;
  const plain = f.ball && f.cut === 1 && f.brush === 1 && !f.lock && !f.braid && !beads && !f.repeats && !f.lie;
  const spans = blunt ? [f.lock ? 20 : 13, f.lock ? 6 : 4, spun ? 3 : 2] : [SEG(f.cut), SEG(f.cut) >> 1, 1];
  if (plain) spans.push(7);
  for (const [far, seg] of spans.entries()) {
    const fp = [], fi = [];
    for (let h = 0; h < BUNDLE; h++) {
      const b = fp.length / 3;
      for (let k = 0; k <= seg; k++) fp.push(-1, k / seg, h + BUNDLE * far, 1, k / seg, h + BUNDLE * far);
      for (let k = 0; k < seg; k++) {
        const v = b + 2 * k;
        fi.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
      }
    }
    const g = new THREE6.BufferGeometry();
    g.setAttribute("position", new THREE6.Float32BufferAttribute(fp, 3));
    g.setIndex(new THREE6.BufferAttribute(new Uint16Array(fi), 1));
    parts.push({ geometry: g, kind: "loose", dense: blunt && far !== 2 });
  }
  if (f.shells > 0) layers.forEach((shell, k) => LEVELS.forEach((l, i) => {
    if (l.from < nearest[k]) return;
    copies.push([parts.length, i]);
    parts.push({ geometry: tube(tubes[Math.min(3, Math.max(l.shape + 1, short ? 1 : 2))], i, k + 1), kind: "shell", k });
  }));
  for (const p of parts) records.push(p.geometry.index.count, 0, 0, 0, 0);
  const template = new Uint32Array(records), args = new THREE6.IndirectStorageBufferAttribute(template.slice(), 1);
  parts.forEach((p, i) => p.geometry.setIndirect(args, 20 * i));
  const lists = new THREE6.StorageBufferAttribute(new Uint32Array(N2 * LEVELS.length), 1), jobs = new THREE6.StorageBufferAttribute(new Uint32Array(spans.length * LOOSE), 1);
  const heldAt = new THREE6.StorageBufferAttribute(held, 4);
  let lo = N2, hi = -1;
  const ropeSet = uniformArray(set, "vec4").setName("ropeSet");
  const own = [
    ropeSet,
    storage2(sim.shared.path, "vec4", N2 * P * 2).toReadOnly().setName("ropePath"),
    storage2(sim.shared.last, "vec4", N2 * P).toReadOnly().setName("ropeLast"),
    storage2(heldAt, "vec4", held.length / 4).toReadOnly().setName("ropeBeads")
  ];
  const crowd = texture3D(sim.grid), crowdS = sampler(crowd), tick2 = uniform2(0), setting = (k) => ropeSet.element(int(SET[k]));
  const list$ = storage2(lists, "uint", lists.count).toReadOnly(), job$ = storage2(jobs, "uint", jobs.count).toReadOnly();
  const yarn = isSampleYarn(f, style, coverage, beads, cuts);
  const profile = yarn && !short ? createYarnProfile(backend, N2, tubes, parts, set) : null;
  const code = plain ? cutProgram : yarn ? yarnProgram : (s) => s;
  const bodyCode = wgsl(code(profile ? profiledBody : bodyWGSL), profile ? [...own, ...profile.inputs] : own);
  const paired = f.pairedCut && !!carving;
  const looseCode = wgsl(code(paired ? pairedWGSL : looseWGSL), own), beadCode = wgsl(beadWGSL, own), litCode = wgsl(litWGSL);
  const surface = yarn ? hairsProgram(true) : code(hairsWGSL);
  const hairsCode = wgsl(yarn ? yarnHairs(surface, false) : surface, [ropeSet]);
  const shellCode = yarn ? wgsl(yarnHairs(surface, true), [ropeSet]) : hairsCode;
  const ofBody = once(bodyCode, "rope", "p:vec3f,id:u32,shell:f32,g:texture_3d<f32>,s:sampler", "ropeRun(p,id,shell,g,s);");
  const ofLoose = once(looseCode, "fuzz", "p:vec3f,id:u32,g:texture_3d<f32>,s:sampler", "looseRun(p,id,g,s);");
  const ofBead = once(beadCode, "bead", "p:vec3f,n:vec3f,id:u32,t:f32", "beadRun(p,n,id,t);");
  const fibre2 = texture3D(fibreTable()), fibreS = sampler(fibre2);
  const mode = uniform2(-1);
  function lighting(value) {
    mode.value = value === "auto" ? -1 : value === "tuft" ? 0 : 1;
  }
  lighting(G.o.pileLighting);
  const light_ = (name) => {
    const run = wgslFn3(`fn ${name}(N:vec3f,T:vec3f,V:vec3f,L:vec3f,dye:vec3f,open:f32,gloss:f32,t:texture_3d<f32>,s:sampler)->vec3f{return rLit(N,T,V,L,dye,open,gloss,t,s)*mix(.3,1.,open)*.31831;}`, [litCode]);
    const rein = (c) => c.div(dot2(c, vec32(0.3, 0.59, 0.11)).div(0.075).pow(2).mul(setting("lock").x).add(1).sqrt());
    if (yarn) return (o) => run({ ...o, t: fibre2, s: fibreS });
    return (o) => rein(run({ ...o, t: fibre2, s: fibreS }).mul(mix3(float2(1), smoothstep2(0.12, 0.95, o.open).mul(0.94).add(0.06).mul(smoothstep2(-0.35, 0.75, dot2(normalize2(o.N), o.L)).mul(0.8).add(0.2)).mul(1.5), setting("lock").x)));
  };
  const halo = (V3, N3, dye, open2, much, stray) => {
    const rim = abs(dot2(normalize2(N3), V3)).oneMinus(), m = max(dye.x, max(dye.y, dye.z)), pale = mix3(dye, vec32(m.mul(0.8).add(smoothstep2(0.01, 0.1, m).mul(0.15)).add(0.05)), smoothstep2(0.02, 0.6, m).mul(-0.64).add(0.8));
    return pale.mul(rim.mul(rim).mul(0.25).add(0.1)).mul(open2.mul(open2).mul(open2).mul(1.3)).mul(setting("nub").w).mul(much).mul(stray ? 0.45 : 1);
  };
  const bloom = (L, V3, N3, ...o) => yarn ? vec32(0) : halo(V3, N3, ...o).mul(smoothstep2(-0.1, 1, dot2(normalize2(N3), L)).pow(1.6));
  const luster = (L, V3, axis, dye, open2) => {
    const t = normalize2(axis), h = dot2(t, normalize2(L.add(V3))), up = dot2(t, L);
    const band = pow2(h.mul(h).oneMinus().max(0), setting("sewn").z.mul(0.5));
    return mix3(dye, vec32(dot2(dye, vec32(0.3, 0.59, 0.11)).add(0.02)), 0.3).mul(band).mul(smoothstep2(-0.2, 0.55, up)).mul(open2.mul(0.7).add(0.3)).mul(setting("sewn").y).min(0.55);
  };
  const polish = (strand, way, dye, open2) => {
    const axis = varying(transformNormalToView(way.add(vec32(0, 0, 1e-7)))), lit = strand.lit;
    strand.lit = (L, V3) => lit(L, V3).add(luster(L, V3, axis, dye, open2).mul(strand.light));
  };
  const place2 = (at2, was) => Fn(() => {
    const q = at2.toVar();
    positionPrevious.assign(was);
    return q;
  })();
  const cover2 = (m, alpha) => {
    if (coverage === "samples") coverSamples(m, alpha);
    else m.maskNode = alpha.greaterThan(interleavedGradientNoise(screenCoordinate.xy.add(tick2.mul(5.588238))).mul(0.98).add(0.01));
  };
  const plane = (id, down, root, mean) => {
    const cut = own[3].element(id);
    const steep = length(cut.xyz);
    const slope = transformNormalToView(cut.xyz.add(vec32(0, 0, 1e-7))).mul(steep);
    const cover3 = paired ? cut.w.mul(1.2).add(steep.clamp().mul(0.26)).min(0.7) : cut.w;
    const face = varying(transformNormalToView(f.ball ? normalize2(root) : vec32(0, 0, 1)));
    const blend2 = paired ? f.ball ? 0.32 : 0.56 : f.ball ? 0.52 : 0.74;
    const far = smoothstep2(1.25, 5.5, mean.w).oneMinus().mul(mode.negate().max(0)).mul(blend2);
    return { edge: varying(vec42(slope, cover3).mul(down.oneMinus())), face, far };
  };
  const surfaceOf = (k) => {
    const m = new StrandMaterial({ roughness: 0.95, metalness: 0 }), list2 = k ? positionGeometry.y.sub(uniform2(16 * k)) : positionGeometry.y, shell = k ? uniform2(layers[k - 1]) : float2(0);
    const id = list$.element(instanceIndex.add(uint(list2.add(0.5)).mul(uint(setting("dim").w.add(0.5))))), a = { p: positionGeometry, id, shell, g: crowd, s: crowdS };
    m.name = k ? "Tuft rope shell" : "Tuft rope";
    const at2 = ofBody("oP", "vec3f")(a);
    m.positionNode = place2(at2, ofBody("oWas", "vec3f")(a));
    m.castShadowPositionNode = at2;
    const px = setting("body").x.mul(0.5).mul(setting("eye").w).div(length(setting("eye").xyz.sub(at2)));
    const N_ = varying(transformNormalToView(ofBody("oN", "vec3f")(a))), X2 = varying(transformNormalToView(ofBody("oX", "vec3f")(a)));
    const dye = varying(ofBody("oDye", "vec3f")(a)).clamp(0, 1);
    const coord = ofBody("oAt", "vec4f")(a), illum = ofBody("oLight", "vec4f")(a);
    const root = cutPile2 && !k || carving ? ofBody("sRoot", "vec3f")(a) : null;
    const detail = cutPile2 && !k ? detailAtRoot(root, setting("body").x, mode) : float2(1);
    let much, q;
    if (yarn) {
      const v = varying(vec42(coord.xy, coord.w, px)), l = varying(vec42(illum.x, illum.zw, float2(id)));
      const foot = max(fwidth(v.x), fwidth(v.y));
      much = float2(0);
      q = {
        N: N_,
        X: X2,
        Lat: vec32(0),
        dye0: dye,
        at: vec42(v.xy, 0, v.z),
        light: vec42(l.x, 0, l.yz),
        seedPx: vec42(l.w, v.w, 0, 0),
        V: positionViewDirection2,
        foot,
        shell,
        detail: k ? detail : varying(detail)
      };
    } else {
      const Lat = varying(transformNormalToView(ofBody("oLat", "vec3f")(a)));
      const where = varying(coord), light = varying(illum);
      const who = varying(vec42(float2(id).mul(select(setting("sewn").x.greaterThan(0), 0, 1)), px, ofBody("oFlat", "vec2f")(a)));
      const lamp = varying(vec2(ofBody("oFuzz", "f32")(a), detail)), foot = max(fwidth(where.x), fwidth(where.y));
      much = lamp.x;
      q = { N: N_, X: X2, Lat, dye0: dye, at: where, light, seedPx: who, V: positionViewDirection2, foot, shell, detail: lamp.y };
    }
    const ofHairs = once(k ? shellCode : hairsCode, "hairs", "N:vec3f,X:vec3f,Lat:vec3f,dye0:vec3f,at:vec4f,light:vec4f,seedPx:vec4f,V:vec3f,foot:f32,shell:f32,detail:f32", "hairsRun(N,X,Lat,dye0,at,light,seedPx,V,foot,shell,detail);");
    const n = ofHairs("hN", "vec3f")(q), T = ofHairs("hT", "vec3f")(q), open2 = ofHairs("hOpen", "f32")(q), tint = ofHairs("hDye", "vec3f")(q);
    m.colorNode = tint;
    m.normalNode = n;
    const lit = light_("ropeLit"), gloss = setting("look").y, shine2 = setting("body").w;
    m.strand = { face: n, along: T, lit: (L, V3) => lit({ N: n, T, V: V3, L, dye: tint, open: open2, gloss }).add(bloom(L, V3, N_, tint, open2, much)).mul(shine2), halo: yarn ? null : halo(positionViewDirection2, N_, tint, open2, much), open: open2, gloss, light: shine2, bounce: true, hands: setting("pass").x, pile: yarn ? float2(0) : setting("brush").x, out: yarn ? n : normalize2(mix3(n, normalize2(X2), setting("brush").x.mul(0.8))) };
    const down = ofBody("sDown", "f32")(a);
    m.strand.compression = varying(down);
    if (cutPile2) m.strand.contact = { down, nap: ofBody("sNap", "vec4f")(a) };
    if (sleek) polish(m.strand, ofBody("sAxis", "vec3f")(a), tint, open2);
    m.strand.mean = yarn ? vec42(0) : varying(ofBody("sMean", "vec4f")(a));
    if (carving) m.strand.carving = plane(id, down, root, m.strand.mean);
    if ((spun || paired) && !k) m.strand.scatter = paired ? 1.17 : 0.95;
    if (k) cover2(m, ofHairs("hAlpha", "f32")(q));
    return m;
  };
  const body = surfaceOf(0), shells = f.shells > 0 ? layers.map((_, k) => surfaceOf(k + 1)) : [];
  const loose = new StrandMaterial({ roughness: 1, metalness: 0, side: THREE6.DoubleSide });
  {
    loose.name = "Tuft rope fuzz";
    const far = floor(positionGeometry.z.add(0.5).div(BUNDLE)), a = { p: vec32(positionGeometry.xy, positionGeometry.z.sub(far.mul(BUNDLE))), id: job$.element(instanceIndex.add(uint(far.add(0.5)).mul(uint(setting("pass").z.add(0.5))))), g: crowd, s: crowdS }, X2 = ofLoose("oX", "vec3f")(a);
    loose.positionNode = place2(ofLoose("oP", "vec3f")(a), ofLoose("oWas", "vec3f")(a));
    const N_ = varying(transformNormalToView(ofLoose("oN", "vec3f")(a))), T = normalize2(varying(transformNormalToView(ofLoose("oS", "vec3f")(a)))), bow = varying(transformNormalToView(X2.add(vec32(1e-7, 0, 0))).mul(length(X2)));
    const cov = varying(ofLoose("oCover", "vec2f")(a)).clamp(0, 1), n = normalize2(normalize2(N_).add(bow)), dye = varying(ofLoose("oDye", "vec3f")(a)).clamp(0, 1).mul(bow.dot(bow).mul(0.45).min(1).mul(-0.55).add(1));
    loose.colorNode = dye;
    loose.normalNode = n;
    const much = varying(ofLoose("oFuzz", "f32")(a)), lit = light_("fuzzLit"), gloss = setting("look").y, shine2 = setting("body").w;
    loose.strand = { face: n, along: T, lit: (L, V3) => lit({ N: n, T, V: V3, L, dye, open: cov.y, gloss }).add(bloom(L, V3, N_, dye, cov.y, much, true)).mul(shine2), open: cov.y, gloss: float2(0), halo: yarn ? null : halo(positionViewDirection2, N_, dye, cov.y, much, true), light: shine2, bounce: false, hands: setting("pass").x, pile: yarn ? float2(0) : setting("brush").x };
    const down = ofLoose("sDown", "f32")(a);
    loose.strand.compression = varying(down);
    if (cutPile2) loose.strand.contact = { down, nap: ofLoose("sNap", "vec4f")(a) };
    if (sleek) polish(loose.strand, ofLoose("sAxis", "vec3f")(a), dye, cov.y);
    loose.strand.mean = yarn ? vec42(0) : varying(ofLoose("sMean", "vec4f")(a));
    if (carving) loose.strand.carving = plane(a.id, down, ofLoose("sRoot", "vec3f")(a), loose.strand.mean);
    if (spun || paired) loose.strand.scatter = paired ? 0.74 : 0.65;
    if (!(f.cut && f.brush > 0)) cover2(loose, cov.x);
  }
  const prime = coverage === "samples" && (plain || f.ball && f.guideTwist);
  const looseOrder = prime && loose.alphaToCoverage ? -2 : 0;
  const meshes = parts.map((p) => {
    const m = new THREE6.Mesh(p.geometry, p.kind === "body" ? body : p.kind === "loose" ? loose : shells[p.k]);
    m.frustumCulled = false;
    m.castShadow = shadows && p.kind === "body";
    m.receiveShadow = true;
    m.userData.dense = !!(p.dense && f.bunches);
    m.renderOrder = p.kind === "shell" ? 1 + p.k : p.kind === "loose" ? looseOrder : 0;
    m.name = m.material.name;
    group.add(m);
    return m;
  });
  let depth;
  if (prime) {
    depth = new THREE6.MeshBasicNodeMaterial({ colorWrite: false, depthWrite: true, depthTest: true, polygonOffset: true, polygonOffsetUnits: 2 });
    depth.name = "Tuft depth";
    depth.positionNode = body.positionNode;
    for (const p of parts) if (p.kind === "body") {
      const m = new THREE6.Mesh(p.geometry, depth);
      m.name = depth.name;
      m.renderOrder = -1;
      m.frustumCulled = false;
      group.add(m);
    }
  }
  const trinkets = strung.map((l, i) => {
    if (!l.length) return null;
    const g = new THREE6.InstancedBufferGeometry(), lathe = new THREE6.LatheGeometry(kinds[i].pts.map((p) => new THREE6.Vector2(...p)), 36);
    g.setIndex(lathe.index);
    g.setAttribute("position", lathe.attributes.position);
    g.setAttribute("normal", lathe.attributes.normal);
    g.setAttribute("bead", new THREE6.InstancedBufferAttribute(Float32Array.from(l.flat()), 2));
    g.instanceCount = l.length;
    const m = new THREE6.MeshPhysicalNodeMaterial({ ...kinds[i].mat, side: THREE6.DoubleSide }), b = attribute("bead", "vec2"), a = { p: positionGeometry, n: normalGeometry, id: uint(b.x.add(0.5)), t: b.y };
    m.positionNode = place2(ofBead("bP", "vec3f")(a), ofBead("bWas", "vec3f")(a));
    m.normalNode = normalize2(varying(transformNormalToView(ofBead("bN", "vec3f")(a))));
    const mesh = new THREE6.Mesh(g, m);
    mesh.frustumCulled = false;
    mesh.castShadow = shadows;
    mesh.receiveShadow = true;
    mesh.name = "Tuft beads";
    group.add(mesh);
    return mesh;
  }).filter(Boolean);
  const drape2 = f.guideTwist && f.ball && N2 <= 65535 * 64 ? 80 : 0;
  const outer = yarn && drape2 && f.shells ? copies.filter(([to]) => parts[to].k === 2) : [];
  const view = new Float32Array(36), inv = new THREE6.Matrix4(), m4 = new THREE6.Matrix4(), eye = new THREE6.Vector3(), size = new THREE6.Vector2(), stats = { triangles: 0, counts: [], culled: false, selections: 0 };
  const frustum = pile2 && !shadows ? new THREE6.Frustum() : null, box = new THREE6.Box3();
  const lastView = pile2 ? new Float32Array(view.length) : null;
  let gpu = null, read3 = null, looks2 = 0, selected = -1, sampled = -1, stable = 0;
  let featureLimit = Infinity;
  function canReuse() {
    if (!lastView || selected !== sim.revision || hi >= lo) return false;
    for (let i = 0; i < view.length; i++) if (view[i] !== lastView[i]) return false;
    return true;
  }
  function open(renderer) {
    const backend2 = renderer.backend, device = backend2.device, share = (a) => backend2.get(a).buffer;
    backend2.createStorageAttribute(lists);
    backend2.createStorageAttribute(jobs);
    if (cuts) backend2.createStorageAttribute(heldAt);
    backend2.createIndirectStorageAttribute(args);
    const settings2 = device.createBuffer({ size: view.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }), module = device.createShaderModule({ code: cullWGSL(P, LEVELS, copies, !!cuts, plain, drape2, outer), label: "strand picking" });
    const make = (entryPoint, use) => {
      const pipe = device.createComputePipeline({ layout: "auto", compute: { module, entryPoint } });
      return [pipe, device.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: use.map(([binding, buffer]) => ({ binding, resource: { buffer } })) })];
    };
    const front = drape2 ? device.createBuffer({ size: 4 * (drape2 * drape2 + Number(outer.length > 0)), usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST }) : null;
    const path = share(sim.shared.path), pick2 = [[0, settings2], [1, path], [2, share(lists)], [3, share(args)], [4, share(jobs)]];
    if (cuts) pick2.push([5, share(heldAt)]);
    if (front) pick2.push([6, front]);
    gpu = {
      device,
      settings: settings2,
      front,
      path,
      free: () => {
        for (const a of [lists, jobs, heldAt, args]) release(backend2, a);
      },
      args: share(args),
      held: cuts ? share(heldAt) : null,
      depth: front ? make("depth", [[0, settings2], [1, path], [6, front]]) : null,
      pick: make("pick", pick2),
      share: make("share", [[0, settings2], [3, share(args)], ...outer.length ? [[6, front]] : []])
    };
  }
  return {
    group,
    stats,
    meshes,
    body,
    levels: LEVELS,
    set,
    lighting,
    // Optional viewer budget for moving guides. Only changes selection of
    // ring, shell and wisp detail. The shading lens and guide count stay put.
    detailLimit(pixels = Infinity) {
      featureLimit = pixels;
    },
    invalidateProfile() {
      profile?.invalidate();
    },
    shade(v) {
      set[SET.body].y = v;
    },
    // Which way is up for strands that can be trodden on.
    up(v) {
      put("up", ...v, 1);
    },
    // Keep this share of strand s, from the root. 0 takes it away.
    keep(s, v) {
      held[4 * s + 2] = v;
      lo = Math.min(lo, s);
      hi = Math.max(hi, s);
    },
    // Another dye for strand s, packed; below 0 its own again.
    // Every strand at once: how much of each is left, and its dye already packed.
    dress(z, w) {
      for (let s = 0, k = 2; s < N2; s++, k += 4) {
        held[k] = z[s];
        held[k + 1] = w[s];
      }
      lo = 0;
      hi = N2 - 1;
    },
    tint(s, v) {
      held[4 * s + 3] = v;
      lo = Math.min(lo, s);
      hi = Math.max(hi, s);
    },
    view(camera, renderer) {
      group.updateWorldMatrix(true, false);
      const world = group.matrixWorld;
      m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(world);
      tick2.value = (tick2.value + 1) % 64;
      if (frustum) {
        const outside = !camera.isArrayCamera && !frustum.setFromProjectionMatrix(m4, camera.coordinateSystem, camera.reversedDepth).intersectsBox(box.copy(G.bound).expandByScalar(reach));
        if (stats.culled !== outside) {
          stats.culled = outside;
          group.visible = !outside;
          stats.triangles = 0;
          stats.counts = [];
          looks2 = 0;
          selected = sampled = -1;
        }
        if (outside) return;
      }
      if (!gpu) open(renderer);
      profile?.bake(gpu.path);
      const scale = world.getMaxScaleOnAxis(), target = renderer.getRenderTarget(), h = target ? target.height : renderer.getDrawingBufferSize(size).y, lens = h * camera.projectionMatrix.elements[5];
      eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(inv.copy(world).invert());
      put("eye", eye.x, eye.y, eye.z, lens);
      const limit2 = pile2 && !f.every && camera.isPerspectiveCamera && !camera.isArrayCamera ? pileFloor(G.o.quality) : normal;
      set[SET.pass].y = limit2;
      view.set(m4.elements, 0);
      const selectLens = Math.min(lens, 2 * featureLimit * Math.max(eye.length() - reach - (f.ball ?? 0), camera.near / scale) / radius);
      view.set([eye.x, eye.y, eye.z, selectLens, radius, N2, reach * scale, camera.near / scale, f.lie ? 0 : f.cut && f.brush ? 2 : f.cut, FULL, reach * scale * camera.projectionMatrix.elements[5], FUZZ / BUNDLE, shadows ? 0 : 1, set[SET.brush].w / FUZZ, limit2, f.ball ?? 0, LOOSE, 7 * radius * scale, lens, yarn ? f.shells : 0], 16);
      const { device } = gpu, reuse = canReuse();
      if (!reuse) {
        device.queue.writeBuffer(gpu.settings, 0, view);
        if (hi >= lo) {
          device.queue.writeBuffer(gpu.held, 16 * lo, held, 4 * lo, 4 * (hi - lo + 1));
          lo = N2;
          hi = -1;
        }
        device.queue.writeBuffer(gpu.args, 0, template);
        const picks = pile2 ? pickCount(N2, limit2, G.bound.distanceToPoint(eye), radius, lens) : N2;
        const e = device.createCommandEncoder(), n = Math.ceil(picks / 64);
        if (gpu.front) e.clearBuffer(gpu.front);
        const pass = e.beginComputePass();
        if (gpu.depth) {
          pass.setPipeline(gpu.depth[0]);
          pass.setBindGroup(0, gpu.depth[1]);
          pass.dispatchWorkgroups(n);
        }
        pass.setPipeline(gpu.pick[0]);
        pass.setBindGroup(0, gpu.pick[1]);
        pass.dispatchWorkgroups(Math.min(65535, n), Math.ceil(n / 65535));
        pass.setPipeline(gpu.share[0]);
        pass.setBindGroup(0, gpu.share[1]);
        pass.dispatchWorkgroups(1);
        pass.end();
        device.queue.submit([e.finish()]);
        lastView?.set(view);
        selected = sim.revision;
        stats.selections++;
      }
      stable = reuse ? stable + 1 : 0;
      if (!read3 && (reuse ? stable >= 3 && sampled !== stats.selections : looks2++ % 30 === 0)) {
        sampled = stats.selections;
        const to = read3 = device.createBuffer({ size: template.byteLength, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }), c = device.createCommandEncoder();
        c.copyBufferToBuffer(gpu.args, 0, to, 0, template.byteLength);
        device.queue.submit([c.finish()]);
        to.mapAsync(GPUMapMode.READ).then(() => {
          if (sampled >= 0) {
            const a = new Uint32Array(to.getMappedRange());
            stats.triangles = 0;
            stats.counts = [];
            for (let i = 0; i < a.length; i += 5) {
              stats.triangles += a[i] / 3 * a[i + 1];
              stats.counts.push(a[i + 1]);
            }
          }
          to.destroy();
          read3 = null;
        }, () => {
          read3 = null;
        });
      }
    },
    dispose() {
      group.removeFromParent();
      for (const p of parts) p.geometry.dispose();
      for (const m of [body, loose, ...shells]) m.dispose();
      depth?.dispose();
      for (const m of trinkets) {
        m.geometry.dispose();
        m.material.dispose();
      }
      profile?.dispose();
      gpu?.front?.destroy();
      gpu?.settings.destroy();
      gpu?.free();
    }
  };
}

// src/gpu/blade-draw.mjs
import * as THREE7 from "three/webgpu";
import { Fn as Fn2, uniform as uniform3, storage as storage3, wgsl as wgsl2, wgslFn as wgslFn4, positionGeometry as positionGeometry2, positionPrevious as positionPrevious2, instanceIndex as instanceIndex2, varying as varying2, transformNormalToView as transformNormalToView2, normalize as normalize3, float as float3 } from "three/tsl";
var bladeSource = (P) => (
  /*wgsl*/
  `
var<private> bladeDone:bool;
var<private> bPoint:vec3f;
var<private> bPrev:vec3f;
var<private> bNormal:vec3f;
var<private> bDye:vec3f;
var<private> bLeaf:vec3f;
var<private> bRoot:vec3f;
var<private> bAxis:vec3f;
var<private> bHeight:vec3f;
fn bladeAt(i:i32)->vec3f{return bladePath.value[2*i].xyz;}
fn bladeRun(p:vec3f,id:u32,form:vec4f,time:vec2f){
 if(bladeDone){return;}bladeDone=true;
 let b=i32(id)*${P};let k=i32(p.y);
 let j=b+k;let pt=bladeAt(j);
 let T=normalize(bladeAt(min(b+${P - 1},j+1))-bladeAt(max(b,j-1))+vec3f(1.e-10));
 let root=bladeAt(b);
 let roll=bladePath.value[2*b].w;
 let t=p.z;
 let down=clamp(-bladePath.value[2*b+2].w,0.,1.);
 // The transported simulation frame is shared with cut pile.
 let R=normalize(bladePath.value[2*j+1].xyz);
 let B=normalize(cross(T,R)+vec3f(1.e-10));
 let twist=roll*3.19+.43*(sin(roll*19.)+.26)*t*t;
 let S=R*cos(twist)+B*sin(twist);
 let F=normalize(cross(S,T));
 let fold=.27+.17*sin(roll*13.+t);
 let w=form.x*(.90+.22*cos(roll*17.))*(.75+.25*smoothstep(0.,.27,t))*(1.-.96*pow(t,3.5));
 let gust=dot(root.xy,vec2f(6.,13.));
 let gain=form.y*t*t*(1.-down)*(1.-down);
 let sway=sin(time.x*1.9+gust)+.29*sin(4.8*time.x+roll+gust*2.7);
 let was=sin(time.y*1.9+gust)+.29*sin(4.8*time.y+roll+gust*2.7);
 let wind=vec3f(.91,.37,0.)*gain;
 bPoint=pt+(S*p.x+F*(1.-abs(p.x))*fold)*w+wind*sway;
 bPrev=bPoint+bladeLast.value[j].xyz-pt+wind*(was-sway);
 bNormal=normalize(F+S*(p.x*fold*1.9));
 let v=u32(bladePath.value[2*b+1].w);
 let rgb=vec3f(f32(v&255u),f32((v>>8u)&255u),f32((v>>16u)&255u))/255.;
 let sunburn=smoothstep(.51,1.,t)*(.48+.46*sin(roll*13.));
 let tone=mix(vec3f(.47,.62,.42),vec3f(1.08,1.,.97),smoothstep(.02,.77,t));
 let tint=mix(tone,vec3f(1.58,1.19,1.05),sunburn);
 bDye=rgb*rgb*tint*(.88+.28*fract(roll*19.));
 bLeaf=vec3f(p.x,t,down);
 bRoot=root;bAxis=T;
 bHeight=vec3f((pt.z-root.z)/form.z,fract(roll*31.71),0.);
}`
);
var scatter = wgslFn4(
  /*wgsl*/
  `
fn bladeLit(n:vec3f,v:vec3f,l:vec3f,dye:vec3f,h:vec3f)->vec3f{
 let facing=select(-n,n,dot(n,v)>0.);
 let mu=dot(facing,l);
 let wrap=.21+.79*max(0.,mu);
 let along=clamp(-dot(v,l),0.,1.);
 let through=(.23+1.06*along*along)*max(0.,-mu);
 let glint=pow(max(0.,dot(facing,normalize(v+l+vec3f(1.e-6)))),20.);
 let bright=.86+.14*h.y;
 let edge=.68+.32*h.x*h.x;
 return ((dye*wrap+dye*vec3f(1.25,1.,.48)*through)*.31831+
   vec3f(.053,.061,.043)*glint*edge)*bright;
}`
);
function bladeDraw({ G, sim }) {
  const { N: N2, P, o, rootSphere } = G;
  const geo = new THREE7.InstancedBufferGeometry(), pos = [], index = [];
  for (let i = 0; i < P; i++) for (const side of [-1, 0, 1]) pos.push(side, i, i / (P - 1));
  for (let i = 0; i < P - 1; i++) for (let j = 0; j < 2; j++) {
    const u = 3 * i + j;
    index.push(u, u + 1, u + 3, u + 3, u + 1, u + 4);
  }
  geo.setAttribute("position", new THREE7.Float32BufferAttribute(pos, 3));
  geo.setIndex(index);
  geo.instanceCount = N2;
  const wind = o.wind ?? 0;
  const form = uniform3(new THREE7.Vector4(o.radius, wind, o.length, 0)), time = uniform3(new THREE7.Vector2());
  const code = wgsl2(bladeSource(P), [
    storage3(sim.shared.path, "vec4", N2 * P * 2).toReadOnly().setName("bladePath"),
    storage3(sim.shared.last, "vec4", N2 * P).toReadOnly().setName("bladeLast")
  ]);
  const run = once(code, "blade", "p:vec3f,id:u32,form:vec4f,time:vec2f", "bladeRun(p,id,form,time);");
  const inputs = { p: positionGeometry2, id: instanceIndex2, form, time };
  const at2 = (name) => run(name, "vec3f")(inputs);
  const m = new StrandMaterial({ roughness: 0.81, metalness: 0, side: THREE7.DoubleSide });
  m.name = "Tuft grass";
  m.positionNode = Fn2(() => {
    const p = at2("bPoint").toVar();
    positionPrevious2.assign(at2("bPrev"));
    return p;
  })();
  const normal = normalize3(varying2(transformNormalToView2(at2("bNormal")))), leaf2 = varying2(at2("bLeaf"));
  const dye = varying2(at2("bDye")).mul(leaf2.x.abs().oneMinus().pow(10).mul(0.13).add(1));
  const open = leaf2.y.smoothstep(0.03, 0.98).mul(0.81).add(0.19).mul(leaf2.z.mul(-1.27).exp());
  m.colorNode = dye;
  m.normalNode = normal;
  m.strand = {
    open,
    gloss: float3(0.14),
    light: float3(1),
    bounce: false,
    compression: leaf2.z,
    lit: o.bladeLight?.bind(at2, form, normal, dye, leaf2, open) ?? ((L, V3) => scatter(normal, V3, L, dye, leaf2).mul(open))
  };
  geo.boundingSphere = rootSphere.clone();
  geo.boundingSphere.radius += o.length * 1.55 + wind * 1.4;
  const mesh = new THREE7.Mesh(geo, m);
  mesh.name = "Tuft \u2022 folded grass";
  mesh.receiveShadow = true;
  mesh.castShadow = !!o.shadows;
  return {
    mesh,
    view(dt) {
      const v = time.value;
      v.y = v.x;
      v.x += dt;
    },
    dispose() {
      mesh.removeFromParent();
      geo.dispose();
      m.dispose();
    }
  };
}

// src/gpu/hair-draw.mjs
import * as THREE8 from "three/webgpu";
import { Fn as Fn3, uniform as uniform4, storage as storage4, wgsl as wgsl3, wgslFn as wgslFn5, texture3D as texture3D2, sampler as sampler2, positionGeometry as positionGeometry3, positionPrevious as positionPrevious3, instanceIndex as instanceIndex3, varying as varying3, transformNormalToView as transformNormalToView3, normalize as normalize4, float as float4, interleavedGradientNoise as interleavedGradientNoise2, screenCoordinate as screenCoordinate2 } from "three/tsl";
var SUB = 2;
var HAIR = (P, samples) => (
  /*wgsl*/
  `
var<private> hDone:bool;var<private> hP:vec3f;var<private> hWas:vec3f;var<private> hN:vec3f;var<private> hT:vec3f;var<private> hDye:vec3f;var<private> hKnown:vec3f;
fn hAt(s:i32,k:i32)->vec3f{return hairPath.value[2*(s*${P}+clamp(k,0,${P - 1}))].xyz;}
fn hDensity(g:texture_3d<f32>,s:sampler,o:vec4f,d:vec3f,p:vec3f)->f32{
 let q=(p-o.xyz)*o.w;if(any(q<vec3f(0.))||any(q>d)){return 0.;}return textureSampleLevel(g,s,q/d,0.).w;
}
// eye.w: pixels a radian; shape: radius, widening; shade: sun, all round, roots.
fn hairRun(p:vec3f,id:u32,g:texture_3d<f32>,s:sampler,origin:vec4f,dim:vec3f,eye:vec4f,sun:vec3f,shade:vec3f,shape:vec2f){
 if(hDone){return;}hDone=true;
 let S=i32(id);let t=p.y*${(P - 1).toFixed(1)};let i=min(i32(t),${P - 2});let f=t-f32(i);
 let b=hAt(S,i);let c=hAt(S,i+1);var a=2.*b-c;if(i>0){a=hAt(S,i-1);}var d=2.*c-b;if(i+2<${P}){d=hAt(S,i+2);}
 let at=.5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-a-3.*c+d)*f*f*f);
 hT=normalize(.5*((c-a)+2.*(2.*a-5.*b+4.*c-d)*f+3.*(3.*b-a-3.*c+d)*f*f)+vec3f(1.e-9));
 var E=eye.xyz-at;let far=max(length(E),1.e-6);E/=far;let side=normalize(cross(hT,E)+vec3f(1.e-9,0.,0.));
 // Real ribbon edges cover independent MSAA samples, even for overlapping
 // tips. Widening every hair and using the same alpha-to-coverage mask
 // left the background showing through many layers at the same pixel.
 let w=shape.x*shape.y*(1.-.8*p.y*p.y);
 let half_=${samples ? "w" : "max(w,.62*far/eye.w)"};
 hN=normalize(E-hT*dot(E,hT));let step_=1./origin.w;var depth=0.;
 // Light reaching this point through the hair between it and the sun, and
 // how buried it is for light from everywhere.
 for(var k=0;k<6;k++){depth+=hDensity(g,s,origin,dim,at+sun*step_*(f32(k)+.5));}
 hKnown=vec3f(${samples ? "1." : "w/half_"},exp(-shade.x*depth),exp(-shade.y*hDensity(g,s,origin,dim,at+hN*step_*.5)));
 let own=fract(sin(f32(S)*12.9898)*43758.5453);let v=hairPath.value[2*S*${P}+1].w;
 let dye=vec3f(v-256.*floor(v/256.),floor(v/256.)-256.*floor(v/65536.),floor(v/65536.))/255.;
 hDye=dye*dye*(.86+.28*own)*mix(vec3f(shade.z),vec3f(1.),smoothstep(0.,.35,p.y));
 hP=at+side*p.x*half_;let k=S*${P}+i;hWas=hP-mix(b-hairLast.value[k].xyz,c-hairLast.value[k+1].xyz,f);
}
`
);
var LOBES = (
  /*wgsl*/
  `
fn hGauss(b:f32,x:f32)->f32{return exp(-.5*x*x/(b*b))/(2.5066283*b);}
fn hFresnel(c:f32)->f32{return .0465+(1.-.0465)*pow(1.-clamp(c,0.,1.),5.);}
// Reflection, transmission and the second reflection of one hair.
fn hLobes(T:vec3f,V:vec3f,L:vec3f,base:vec3f,spec:f32,through:f32)->vec3f{
 let sinL=clamp(dot(T,L),-1.,1.);let sinV=clamp(dot(T,V),-1.,1.);let cosD=cos(.5*abs(asin(sinV)-asin(sinL)));
 let Lp=L-sinL*T;let Vp=V-sinV*T;let cosPhi=dot(Lp,Vp)*inverseSqrt(dot(Lp,Lp)*dot(Vp,Vp)+1.e-4);let cosHalf=sqrt(clamp(.5+.5*cosPhi,0.,1.));
 let rough=.32;let shift=.035;let bR=rough*rough+.02;var S=vec3f(0.);
 S+=vec3f(hGauss(bR,sinL+sinV+2.*shift)*.25*cosHalf*hFresnel(sqrt(clamp(.5+.5*dot(L,V),0.,1.))))*spec;
 let a=1./(1.19/cosD+.36*cosD);let h=cosHalf*(1.+a*(.6-.8*cosPhi));var f=hFresnel(cosD*sqrt(clamp(1.-h*h,0.,1.)));
 S+=through*hGauss(.5*bR,sinL+sinV-shift)*exp(-3.65*cosPhi-3.98)*(1.-f)*(1.-f)*pow(base,vec3f(.5*sqrt(clamp(1.-h*h*a*a,0.,1.))/cosD));
 f=hFresnel(.5*cosD);
 S+=hGauss(2.*bR,sinL+sinV-4.*shift)*exp(17.*cosPhi-16.78)*(1.-f)*(1.-f)*f*pow(base,vec3f(.8/cosD));
 // Light scattered through many hairs, softly wrapped.
 let N=normalize(V-T*sinV);
 return S+sqrt(base)*base*.318*mix(clamp((dot(N,L)+1.)*.25,0.,1.),1.-abs(sinL),.33);
}
`
);
function hairDraw({ G, sim, specular = 1, through = 1, root = 0.55, coverage }) {
  const { N: N2, P, voxel, dim, origin } = G, rings = (P - 1) * SUB + 1, position = [], index = [];
  for (let r = 0; r < rings; r++) for (const e of [-1, 1]) position.push(e, r / (rings - 1), 0);
  for (let r = 0; r < rings - 1; r++) {
    const v = 2 * r;
    index.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
  }
  const geometry2 = new THREE8.InstancedBufferGeometry();
  geometry2.setAttribute("position", new THREE8.Float32BufferAttribute(position, 3));
  geometry2.setIndex(index);
  geometry2.instanceCount = N2;
  const eye = uniform4(new THREE8.Vector4(0, 0, 1, 720)), sun = uniform4(new THREE8.Vector3(0, 1, 0)), shade = uniform4(new THREE8.Vector3(1, 1, root)), shape = uniform4(new THREE8.Vector2(G.o.radius, 1)), tick2 = uniform4(0);
  const crowd = texture3D2(sim.grid), code = wgsl3(HAIR(P, coverage === "samples"), [storage4(sim.shared.path, "vec4", N2 * P * 2).toReadOnly().setName("hairPath"), storage4(sim.shared.last, "vec4", N2 * P).toReadOnly().setName("hairLast")]);
  const a = { p: positionGeometry3, id: instanceIndex3, g: crowd, s: sampler2(crowd), origin: uniform4(new THREE8.Vector4(origin.x, origin.y, origin.z, 1 / voxel)), dim: uniform4(dim), eye, sun, shade, shape };
  const hair = once(code, "hair", "p:vec3f,id:u32,g:texture_3d<f32>,s:sampler,origin:vec4f,dim:vec3f,eye:vec4f,sun:vec3f,shade:vec3f,shape:vec2f", "hairRun(p,id,g,s,origin,dim,eye,sun,shade,shape);"), get2 = (out, type) => hair(out, type)(a);
  const m = new StrandMaterial({ roughness: 1, metalness: 0, side: THREE8.DoubleSide });
  m.name = "Tuft hair";
  m.positionNode = Fn3(() => {
    const q = get2("hP", "vec3f").toVar();
    positionPrevious3.assign(get2("hWas", "vec3f"));
    return q;
  })();
  const T = normalize4(varying3(transformNormalToView3(get2("hT", "vec3f")))), known = varying3(get2("hKnown", "vec3f")), dye = varying3(get2("hDye", "vec3f"));
  m.colorNode = dye;
  m.normalNode = normalize4(varying3(transformNormalToView3(get2("hN", "vec3f"))));
  const lobes = wgslFn5("fn hairLit(T:vec3f,V:vec3f,L:vec3f,base:vec3f,spec:f32,through:f32)->vec3f{return hLobes(T,V,L,base,spec,through)*3.14159;}", [wgsl3(LOBES)]);
  m.strand = { lit: (L, V3) => lobes({ T, V: V3, L, base: dye, spec: float4(specular), through: float4(through) }).mul(known.y), open: known.z, gloss: float4(1), light: float4(1), bounce: false };
  if (coverage === "samples") coverSamples(m, known.x.clamp(0, 1));
  else m.maskNode = known.x.greaterThan(interleavedGradientNoise2(screenCoordinate2.xy.add(tick2.mul(5.588238))).mul(0.98).add(0.01));
  const mesh = new THREE8.Mesh(geometry2, m);
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  mesh.name = "Tuft hair";
  const at2 = new THREE8.Vector3(), to = new THREE8.Vector3(), inv = new THREE8.Matrix4(), size = new THREE8.Vector2();
  let light = null, scene = null;
  return {
    mesh,
    shade: shade.value,
    view(camera, renderer) {
      mesh.updateWorldMatrix(true, false);
      inv.copy(mesh.matrixWorld).invert();
      tick2.value = (tick2.value + 1) % 64;
      const target = renderer.getRenderTarget(), h = target ? target.height : renderer.getDrawingBufferSize(size).y;
      at2.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(inv);
      eye.value.set(at2.x, at2.y, at2.z, h * camera.projectionMatrix.elements[5]);
      let top = mesh;
      while (top.parent) top = top.parent;
      if (top !== scene) {
        scene = top;
        light = null;
      }
      if (!light?.parent) {
        let best = 0;
        scene.traverse((o) => {
          if (o.isDirectionalLight && o.intensity > best) {
            best = o.intensity;
            light = o;
          }
        });
      }
      if (light) {
        light.updateWorldMatrix(true, false);
        light.target.updateWorldMatrix(true, false);
        sun.value.copy(at2.setFromMatrixPosition(light.matrixWorld).sub(to.setFromMatrixPosition(light.target.matrixWorld)).normalize()).transformDirection(inv);
      }
    },
    // Draw part of the strands, wider, when each is far under a pixel.
    lod(fraction) {
      const k = Math.min(1, Math.max(0.05, fraction));
      geometry2.instanceCount = Math.ceil(N2 * k);
      shape.value.y = 1 / k;
    },
    dispose() {
      mesh.removeFromParent();
      geometry2.dispose();
      m.dispose();
    }
  };
}

// src/gpu/strands.mjs
var watchers = /* @__PURE__ */ Symbol.for("tuft-three.sceneUpdates.v1");
function attach(scene, fn) {
  let list2 = scene.onBeforeRender?.[watchers];
  if (!list2) {
    const own = Object.hasOwn(scene, "onBeforeRender"), before = scene.onBeforeRender;
    list2 = /* @__PURE__ */ new Set();
    const render = function(renderer, s, camera, ...rest) {
      before.call(this, renderer, s, camera, ...rest);
      if (!scene.overrideMaterial) for (const f of list2) f(renderer, camera);
    };
    Object.defineProperty(render, watchers, { value: list2 });
    scene.onBeforeRender = render;
    list2.restore = () => {
      if (scene.onBeforeRender !== render) return;
      if (own) scene.onBeforeRender = before;
      else delete scene.onBeforeRender;
    };
  }
  list2.add(fn);
  return () => {
    if (list2.delete(fn) && !list2.size) list2.restore();
  };
}
function addStrands(scene, options = {}) {
  if (!scene?.isScene) throw TypeError("Expected a Three.js Scene");
  const quality = pileQuality(options.quality), lighting = pileLighting(options.pileLighting);
  const G = prepare(options, 0), { o, U1, N: N2, S, P, touch, bound, roots, rootSphere, voxel, dim, shapes, widths } = G;
  o.quality = quality;
  o.pileLighting = lighting;
  if (o.look === "yarn") throw RangeError("Use the rope look");
  const group = new THREE9.Group();
  group.name = "Tuft \u2022 strands";
  group.matrixAutoUpdate = false;
  group.userData.tuft = false;
  scene.add(group);
  scene.updateMatrixWorld();
  group.matrix.copy(scene.matrixWorld).invert().multiply(G.frame);
  group.updateMatrixWorld(true);
  const around = surroundings(scene, G, group), sim = strandSim(G, around);
  const stats = { strands: N2, points: N2 * P, segments: S, voxel, grid: dim.toArray(), triangles: 0, get culled() {
    return rope?.stats.culled ?? false;
  }, get gpuMs() {
    return sim.stats.gpuMs;
  }, get steps() {
    return sim.stats.steps;
  }, get rho0() {
    return sim.stats.rho0;
  }, get rest() {
    return sim.stats.rest;
  }, get asleep() {
    return sim.stats.asleep;
  } };
  let press = null, rope = null, hair = null, blades = null, then = performance.now(), fixed2 = null, disposed = false;
  const kept = o.cuts ? new Float32Array(N2).fill(o.cuts === "none" ? 0 : 1) : null;
  const tints = kept ? new Float32Array(N2).fill(-2) : null, packed = (c) => [c.r, c.g, c.b].reduce((a, v, k) => a + Math.round(255 * Math.sqrt(Math.min(1, Math.max(0, v)))) * 256 ** k, 0);
  if (kept && o.look !== "rope") throw RangeError("Only rope strands can be cut");
  function dress2(renderer) {
    const coverage = o.coverage ?? (renderer.samples > 0 ? "samples" : "noise"), k = (o.shade ?? 1) / sim.stats.rest;
    if (o.look === "rope") {
      rope = ropeDraw({ G, sim, backend: renderer.backend, style: o.style, form: o.form, thread: o.thread, beads: o.beads, seed: o.seed, shadows: o.shadows, coverage, cuts: kept, tints });
      rope.shade(k * 0.62);
      group.add(rope.group);
      groom.rope = rope;
    } else if (o.look === "blade") {
      blades = bladeDraw({ G, sim });
      group.add(blades.mesh);
      stats.drawn = N2;
      stats.triangles = N2 * S * 4;
    } else {
      hair = hairDraw({ G, sim, specular: o.specular, through: o.through, coverage });
      hair.shade.set(k * 0.4, k * 0.25, o.rootShade ?? 0.55);
      group.add(hair.mesh);
      groom.hair = hair.mesh;
    }
    group.updateMatrixWorld(true);
    if (o.thinLayer != null) group.traverse((m) => {
      if (m.isMesh && (m === groom.hair || /fuzz|shell/.test(m.name))) m.layers.set(o.thinLayer);
    });
    if (o.thinLayer != null && rope) {
      for (const m of rope.meshes) if (m.userData.dense) m.layers.enable(0);
    }
    if (o.room) group.traverse((m) => {
      if (m.material?.strand) m.material.strand.room = o.room(m.material);
    });
  }
  const spot2 = new THREE9.Vector3(), size = new THREE9.Vector2();
  function prepareDraw(renderer) {
    if (!disposed && !rope && !hair && !blades) dress2(renderer);
  }
  function update(renderer, camera, dt) {
    if (disposed || !group.visible) return;
    if (!renderer?.backend?.isWebGPUBackend) throw Error("These strands need THREE.WebGPURenderer on a browser with WebGPU");
    const t = performance.now();
    dt = dt ?? fixed2 ?? Math.min(0.1, (t - then) / 1e3);
    then = t;
    sim.step(renderer, dt);
    prepareDraw(renderer);
    if (blades) blades.view(dt);
    if (press) {
      if (rope && !rope.floor) {
        rope.floor = true;
        rope.up(press.up ?? [0, 0, 1]);
      }
      sim.tread(press.time ?? dt, press);
      press.time = 0;
    }
    if (rope) {
      rope.view(camera, renderer);
      stats.triangles = rope.stats.triangles;
    }
    if (hair) {
      hair.view(camera, renderer);
      const c = rootSphere.center.clone().applyMatrix4(group.matrixWorld), far = Math.max(camera.near, spot2.setFromMatrixPosition(camera.matrixWorld).distanceTo(c) - rootSphere.radius * U1);
      const target = renderer.getRenderTarget(), h = target ? target.height : renderer.getDrawingBufferSize(size).y;
      hair.lod(o.lod === false ? 1 : 2 * o.radius * U1 * camera.projectionMatrix.elements[5] * h / (2 * far) / 0.9);
      stats.drawn = hair.mesh.geometry.instanceCount;
    }
  }
  const groom = {
    group,
    stats,
    options: o,
    bounds: bound,
    roots,
    rest: shapes,
    widths,
    touching: touch,
    sim,
    rope: null,
    hair: null,
    engine: "webgpu",
    get pileLighting() {
      return o.pileLighting;
    },
    set pileLighting(v) {
      o.pileLighting = pileLighting(v);
      rope?.lighting(o.pileLighting);
    },
    get quality() {
      return o.quality;
    },
    set quality(v) {
      o.quality = pileQuality(v);
    },
    dial(change = {}) {
      G.dial(change);
      around.wake();
      sim.regroom();
      rope?.invalidateProfile();
      return groom;
    },
    get passes() {
      return G.passes;
    },
    // Manual scheduling: call before rendering when auto is off.
    prepareDraw,
    update,
    // Cut strand i, leaving this share of it from the root: 1 all of it, 0 none. Needs the option cuts.
    keep(i, share) {
      if (!kept) throw Error("Make the strands with cuts: true to cut them");
      share = Math.min(1, Math.max(0, share));
      if (kept[i] !== share) {
        kept[i] = share;
        rope?.keep(i, share);
      }
    },
    get kept() {
      return kept;
    },
    get tints() {
      return tints;
    },
    // Dye strand i another colour, or with null give it back its own. A number is taken as already packed: the square
    // root of each channel in 8 bits, red lowest. Needs the option cuts.
    tint(i, color2) {
      if (!tints) throw Error("Make the strands with cuts: true to dye them");
      const v = typeof color2 === "number" ? color2 : color2 ? packed(color2) : -2;
      if (tints[i] !== v) {
        tints[i] = v;
        rope?.tint(i, v);
      }
    },
    // Update a whole cut at once. Omitting dyes preserves the existing paint.
    dress(shares, dyes) {
      if (!kept) throw Error("Make the strands with cuts: true to dress them");
      kept.set(shares);
      if (dyes !== void 0) tints.set(dyes);
      rope?.dress(kept, tints);
    },
    // Things that stand on the pile: feet, for one. {presses, soles, ...}, see sim.tread; time: seconds since the last one. Say so before every update.
    tread(p) {
      p.time = (press?.time ?? 0) + (p.time ?? 0);
      press = p;
    },
    clearTread() {
      press = null;
      sim.clearTread();
    },
    // Jolts of static, over whatever the strands are doing, asleep or not. See strand-sim.mjs.
    jolt(t, hits, stay) {
      return sim.jolt(t, hits, stay);
    },
    get dt() {
      return fixed2;
    },
    set dt(v) {
      fixed2 = v ?? null;
    },
    // Run without drawing, e.g. to let strands settle.
    settle(renderer, seconds = 1) {
      around.wake();
      const frame = 1 / 60;
      for (let t = 0; t < seconds - 1e-9; t += frame) sim.step(renderer, frame);
      sim.still();
    },
    rebase: () => around.rebase(),
    read: () => sim.read(),
    async crowd() {
      return sim.densities(await sim.read()).map((v) => v / sim.stats.rho0);
    },
    async crowding() {
      const d = (await groom.crowd()).filter((v) => v > 0).sort(), q = (f) => +d[Math.floor(f * (d.length - 1))].toFixed(3);
      return { p50: q(0.5), p90: q(0.9), p99: q(0.99), p999: q(0.999), max: q(1) };
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      detach();
      rope?.dispose();
      hair?.dispose();
      blades?.dispose();
      group.removeFromParent();
      sim.dispose();
    }
  };
  Object.defineProperties(groom, {
    collide: { get: () => o.collide, set(v) {
      o.collide = !!v;
      sim.settings();
      around.wake();
    } },
    visible: { get: () => group.visible, set(v) {
      group.visible = !!v;
    } },
    gravity: { get: () => o.gravity, set(v) {
      o.gravity = +v || 0;
    } }
  });
  const detach = o.auto ? attach(scene, (r, c) => update(r, c)) : () => {
  };
  return groom;
}

// src/gpu/carpet-light.mjs
import * as THREE10 from "three/webgpu";
import {
  Fn as Fn4,
  If,
  Loop,
  struct,
  modelWorldMatrix,
  varying as varying4,
  uniform as uniform5,
  uniformArray as uniformArray2,
  texture,
  vec2 as vec22,
  vec3 as vec34,
  vec4 as vec44,
  positionWorld,
  cameraViewMatrix as cameraViewMatrix3,
  abs as abs2,
  dot as dot4,
  float as float6,
  length as length2,
  max as max2,
  min,
  mix as mix4,
  normalize as normalize5,
  smoothstep as smoothstep4,
  step
} from "three/tsl";

// src/floor-light.mjs
import { Box3 as Box33, Vector3 as Vector37 } from "three/webgpu";

// src/reflectance.mjs
import { Color as Color4, RGBAFormat as RGBAFormat3, UnsignedByteType, SRGBColorSpace } from "three/webgpu";
var averages = /* @__PURE__ */ new WeakMap();
function swatch(map) {
  const { data, width, height } = map.image ?? {};
  if (!map.isDataTexture || map.type !== UnsignedByteType || map.format !== RGBAFormat3 || !data || !width || !height || data.length !== 4 * width * height) return null;
  const prior = averages.get(map);
  if (prior?.version === map.version && prior.space === map.colorSpace) return prior.value;
  const value = new Color4(0), c = new Color4(), nx = Math.min(width, 12), ny = Math.min(height, 12);
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const i = 4 * (Math.floor((y + 0.5) * height / ny) * width + Math.floor((x + 0.5) * width / nx));
    c.setRGB(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
    if (map.colorSpace === SRGBColorSpace) c.convertSRGBToLinear();
    value.add(c);
  }
  value.multiplyScalar(1 / (nx * ny));
  averages.set(map, { version: map.version, space: map.colorSpace, value });
  return value;
}
var opaque = (m) => m?.visible && m.colorWrite && !m.isShadowMaterial && !m.strand && !m.transparent && !m.transmission && !m.alphaTest;
var saturate = (x) => Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0;
function diffuseOf(m, out = new Color4()) {
  if (!opaque(m) || !m.color?.isColor || m.isMeshBasicMaterial || m.isMeshBasicNodeMaterial) return out.setRGB(0, 0, 0);
  const { r, g, b } = m.color;
  out.setRGB(saturate(r), saturate(g), saturate(b)).multiplyScalar(1 - saturate(m.metalness ?? 0));
  const sample2 = m.map && swatch(m.map);
  return sample2 ? out.multiply(sample2) : out;
}

// src/floor-light.mjs
var limit = 2e5;
var contactRange = 0.78;
var localRange = 0.32;
var threshold = 1 / (1 + (localRange / contactRange) ** 2);
function obstacles(scene, { surface, unit, y, colliders }, notes) {
  const moving = new Set(colliders.map((c2) => c2.type === "field" ? c2.object : c2)), meshes = [];
  const box = new Box33();
  let count = 0, skipped = 0;
  scene.traverseVisible((m) => {
    if (!m.isMesh || m === surface || moving.has(m) || m.isInstancedMesh || m.isSkinnedMesh || m.isBatchedMesh || m.morphTargetInfluences || !m.layers.test(surface.layers)) return;
    for (let parent = m; parent; parent = parent.parent) if (parent.userData?.tuft === false) return;
    const { position: p } = m.geometry.attributes, { index, drawRange, groups, boundingBox } = m.geometry;
    if (!p || p.itemSize < 3 || p.isGLBufferAttribute) return;
    if (!Array.isArray(m.material) && !opaque(m.material)) return;
    if (boundingBox) box.copy(boundingBox);
    else box.setFromBufferAttribute(p);
    const flat2 = Math.min(box.max.x - box.min.x, box.max.y - box.min.y, box.max.z - box.min.z) < 1e-6;
    box.applyMatrix4(m.matrixWorld);
    if (box.max.y <= y * unit || box.min.y > (y + 6) * unit) return;
    const overhead = box.max.y > (y + 0.35) * unit && Math.max(box.max.x - box.min.x, box.max.y - box.min.y, box.max.z - box.min.z) > 0.45 * unit;
    const add = (start, n2, material) => {
      const first = Math.max(drawRange.start, start), end = Math.min(start + n2, drawRange.start + drawRange.count, (index ?? p).count);
      if (end - first < 3) return;
      if (count + (end - first) / 3 > limit) {
        skipped++;
        return;
      }
      const sky2 = overhead && !(flat2 && material.isMeshBasicMaterial && !m.castShadow);
      meshes.push({ m, p, index, first, end, sky: sky2, dye: diffuseOf(material) });
      count += Math.floor((end - first) / 3);
    };
    if (Array.isArray(m.material)) {
      for (const g of groups) if (opaque(m.material[g.materialIndex])) add(g.start, g.count, m.material[g.materialIndex]);
    } else add(0, Infinity, m.material);
  });
  const note = "Automatic lighting skipped dense meshes above its " + limit + " triangle budget.";
  if (skipped && !notes.includes(note)) notes.push(note);
  const tris = new Float32Array(9 * count), a = new Vector37(), b = new Vector37(), c = new Vector37();
  const faces = new Float32Array(6 * count), normal = new Vector37(), edge = new Vector37();
  const upper = new Float32Array(9 * meshes.reduce((n2, m) => n2 + (m.sky ? Math.floor((m.end - m.first) / 3) : 0), 0));
  let n = 0, k = 0;
  for (const { m, p, index, first, end, sky: sky2, dye } of meshes) {
    const read3 = (v, i) => {
      v.fromBufferAttribute(p, index ? index.getX(i) : i).applyMatrix4(m.matrixWorld).divideScalar(unit);
      v.y -= y;
    };
    for (let i = first; i + 2 < end; i += 3) {
      read3(a, i);
      read3(b, i + 1);
      read3(c, i + 2);
      if (Math.max(a.y, b.y, c.y) <= 0) continue;
      if (Math.min(a.y, b.y, c.y) < 1.6) {
        const at2 = n / 9 * 6;
        dye.toArray(faces, at2);
        normal.subVectors(b, a).cross(edge.subVectors(c, a)).normalize().toArray(faces, at2 + 3);
        a.toArray(tris, n);
        b.toArray(tris, n + 3);
        c.toArray(tris, n + 6);
        n += 9;
      }
      if (sky2) {
        a.toArray(upper, k);
        b.toArray(upper, k + 3);
        c.toArray(upper, k + 6);
        k += 9;
      }
    }
  }
  return { near: tris.subarray(0, n), faces, upper: upper.subarray(0, k) };
}
function project2(grid2, dx, dz, mode) {
  const { tris, depth, w, h, x0, z0, sx, sz, hit } = grid2;
  depth.fill(0);
  const falloff = (1 + dx * dx + dz * dz) / (contactRange * contactRange);
  for (let i = 0; i < tris.length; i += 9) {
    const y = tris[i + 1], y1 = tris[i + 4], y2 = tris[i + 7];
    const x = (tris[i] - x0 - dx * y) * sx, z = (tris[i + 2] - z0 - dz * y) * sz;
    const b = (tris[i + 3] - x0 - dx * y1) * sx, d = (tris[i + 5] - z0 - dz * y1) * sz;
    const c = (tris[i + 6] - x0 - dx * y2) * sx, e = (tris[i + 8] - z0 - dz * y2) * sz;
    const l = Math.max(0, Math.ceil(Math.min(x, b, c))), r = Math.min(w - 1, Math.floor(Math.max(x, b, c)));
    const t = Math.max(0, Math.ceil(Math.min(z, d, e))), u = Math.min(h - 1, Math.floor(Math.max(z, d, e)));
    if (l > r || t > u) continue;
    const det = (b - x) * (e - z) - (c - x) * (d - z);
    if (Math.abs(det) < 1e-8) continue;
    const du = (e - z) / det, dv = (z - d) / det, eu = (x - c) / det, ev = (b - x) / det;
    for (let j = t; j <= u; j++) {
      let s = (l - x) * du + (j - z) * eu, v = (l - x) * dv + (j - z) * ev;
      for (let k = j * w + l, end = j * w + r; k <= end; k++, s += du, v += dv) {
        if (s < -1e-6 || v < -1e-6 || s + v > 1.000001) continue;
        const height = y + (y1 - y) * s + (y2 - y) * v;
        if (height < 0) continue;
        const weight = mode === "sky" ? 1 : Math.min(1, (1.6 - height) / 0.8);
        const a = mode === "contact" ? weight / (1 + height * height * falloff) : weight;
        if (depth[k] < a) {
          depth[k] = a;
          if (mode === "contact") hit[k] = i / 9 * 6;
        }
      }
    }
  }
}
var skySize = 49;
function daylight(bounds, tris, gain) {
  gain.fill(85);
  if (!tris.length) return;
  const { x0, x1, z0, z1 } = bounds, w = skySize, h = w, n = w * h, depth = new Float32Array(n);
  const grid2 = { w, h, x0, z0, sx: (w - 1) / (x1 - x0), sz: (h - 1) / (z1 - z0), depth, tris };
  project2(grid2, 0, 0, "sky");
  if (depth.reduce((a, b) => a + b, 0) < 0.65 * n) return;
  const seen = new Float32Array(n), samples = 128;
  for (let i = 0; i < samples; i++) {
    const a = i * 2.39996323, q = (i + 0.5) / samples, slope = Math.sqrt(q / (1 - q));
    project2(grid2, slope * Math.cos(a), slope * Math.sin(a), "sky");
    for (let k = 0; k < n; k++) seen[k] += (1 - depth[k]) / samples;
  }
  const mean = seen.reduce((a, b) => a + b, 0) / n;
  const mix7 = Math.min(1, Math.max(0, (0.32 - mean) / 0.15));
  for (let i = 0; i < 5; i++) soften(seen, w, h);
  for (let i = 0; i < n; i++) gain[i] = Math.round(85 * (1 + mix7 * (Math.min(3, 0.55 + 15 * seen[i]) - 1)));
}
function soften(values, w, h, tmp = new Float32Array(values.length)) {
  for (let i = 0; i < values.length; i++) {
    tmp[i] = i % w === 0 || i % w === w - 1 ? values[i] : (values[i - 1] + 2 * values[i] + values[i + 1]) * 0.25;
  }
  for (let i = 0; i < values.length; i++) {
    values[i] = i < w || i >= values.length - w ? tmp[i] : (tmp[i - w] + 2 * tmp[i] + tmp[i + w]) * 0.25;
  }
}
function floorLight(scene, bounds, notes) {
  const { x0, x1, z0, z1 } = bounds, width = x1 - x0, length4 = z1 - z0;
  const pitch = Math.max(4e-3, Math.max(width, length4) / 288);
  const w = Math.ceil(width / pitch) + 1, h = Math.ceil(length4 / pitch) + 1, n = w * h;
  const depth = new Float32Array(n), pixels = new Uint8Array(n * 4), gain = new Uint8Array(skySize ** 2);
  const returned = new Uint8Array(n * 4), facing = new Uint8Array(n * 4);
  const grid2 = { w, h, x0, z0, sx: (w - 1) / width, sz: (h - 1) / length4, depth, pixels };
  function refresh() {
    scene.updateMatrixWorld();
    const { near, upper, faces } = obstacles(scene, bounds, notes);
    grid2.tris = near;
    daylight(bounds, upper, gain);
    if (!near.length) {
      pixels.fill(128);
      returned.fill(0);
      facing.fill(128);
      for (let i = 0; i < n; i++) pixels[i * 4] = pixels[i * 4 + 3] = 255;
      return;
    }
    const blocked = new Float32Array(n), bx = new Float32Array(n), bz = new Float32Array(n);
    const [red, green2, blue, nx, ny, nz, weight] = Array.from({ length: 7 }, () => new Float32Array(n));
    grid2.hit = new Int32Array(n);
    const pairs2 = 16;
    for (let i = 0; i < pairs2; i++) {
      const a = i * 2.39996323, q = (i + 0.5) / pairs2, x = Math.sqrt(q) * Math.cos(a), z = Math.sqrt(q) * Math.sin(a);
      for (const sign of [-1, 1]) {
        const slope = sign / Math.sqrt(1 - q);
        project2(grid2, x * slope, z * slope, "contact");
        for (let j = 0; j < n; j++) {
          const f = depth[j] / (2 * pairs2);
          blocked[j] += f;
          bx[j] -= sign * x * f;
          bz[j] -= sign * z * f;
          if (depth[j] < threshold) continue;
          const d2 = contactRange ** 2 * (1 / depth[j] - 1), t = 1 - d2 / localRange ** 2;
          const a2 = t * t / (2 * pairs2 * (1 + d2 / (0.15 * 0.15))), k = grid2.hit[j];
          const r = faces[k], g = faces[k + 1], b = faces[k + 2];
          red[j] += a2 * r;
          green2[j] += a2 * g;
          blue[j] += a2 * b;
          const u = faces[k + 3], v = faces[k + 4], wz = faces[k + 5];
          const power = a2 * Math.max(r, g, b), s = x * slope * u + v + z * slope * wz > 0 ? -power : power;
          nx[j] += s * u;
          ny[j] += s * v;
          nz[j] += s * wz;
          weight[j] += power;
        }
      }
    }
    grid2.hit = null;
    for (const v of [blocked, bx, bz, red, green2, blue, nx, ny, nz, weight]) {
      soften(v, w, h, depth);
      soften(v, w, h, depth);
    }
    for (let i = 0; i < n; i++) {
      pixels[4 * i] = Math.round(255 * (1 - blocked[i]));
      pixels[4 * i + 1] = 128 + Math.round(240 * bx[i]);
      pixels[4 * i + 2] = 128 + Math.round(240 * bz[i]);
      pixels[4 * i + 3] = 255;
      const k = 4 * i, scale = 127 / Math.max(1e-6, weight[i]);
      returned[k] = Math.round(255 * Math.sqrt(red[i]));
      returned[k + 1] = Math.round(255 * Math.sqrt(green2[i]));
      returned[k + 2] = Math.round(255 * Math.sqrt(blue[i]));
      returned[k + 3] = 255;
      facing[k] = 128 + Math.round(scale * nx[i]);
      facing[k + 1] = 128 + Math.round(scale * ny[i]);
      facing[k + 2] = 128 + Math.round(scale * nz[i]);
      facing[k + 3] = 255;
    }
  }
  function sunlight(dir) {
    if (dir && dir.y > 0.04) {
      project2(grid2, dir.x / dir.y, dir.z / dir.y, "sun");
      soften(depth, w, h);
    } else depth.fill(0);
    for (let i = 0; i < n; i++) pixels[4 * i + 3] = Math.round(255 * (1 - depth[i]));
  }
  refresh();
  return { w, h, pixels, gain, returned, facing, skySize, refresh, sunlight };
}

// src/gpu/object-bounce.mjs
import { cameraViewMatrix as cameraViewMatrix2, diffuseColor as diffuseColor2, dot as dot3, float as float5, smoothstep as smoothstep3, vec3 as vec33, vec4 as vec43 } from "three/tsl";
function sphereReturn(offset, distance, radius) {
  const dir = offset.div(distance), gap = distance.sub(radius);
  const share = float5(radius).div(distance).pow2().mul(dir.y.clamp()).mul(smoothstep3(5e-4, 0.012, gap)).mul(smoothstep3(0.1, 0.32, gap).oneMinus());
  return { normal: dir.negate(), share };
}
function objectBounce(strand, amount, sources) {
  const receive = diffuseColor2.rgb.clamp().mul(strand.open.clamp()).mul(strand.light).mul(amount).mul(1 / Math.PI);
  const terms = sources.map(({ color: color2, normal }) => {
    const n = cameraViewMatrix2.mul(vec43(normal, 0)).xyz;
    const turn = strand.face ? dot3(strand.face, n).clamp(-1, 1).mul(-0.32).add(0.76) : float5(0.76);
    const response = color2.mul(receive).mul(turn);
    return { response, n, sky: normal.y.mul(0.35).add(0.55).clamp() };
  });
  return {
    direct: (L) => terms.reduce((sum, t) => sum.add(t.response.mul(dot3(t.n, L).clamp())), vec33(0)),
    indirect: (irradiance) => terms.reduce((sum, t) => sum.add(t.response.mul(t.sky)), vec33(0)).mul(irradiance)
  };
}

// src/gpu/carpet-light.mjs
var temporalTargets = /* @__PURE__ */ new WeakSet();
var contactResult = struct({ visible: "vec2", color: "vec3", normal: "vec3" });
function contacts(scene, colliders, unit, ray) {
  const paint = SPHERES + 4 * BOXES;
  const entries = Array.from({ length: paint + SPHERES + BOXES }, () => new THREE10.Vector4());
  const data = uniformArray2(entries, "vec4"), spheres = uniform5(0, "int"), boxes = uniform5(0, "int");
  const matrix = new THREE10.Matrix4(), dye = new THREE10.Color();
  function sample2(object, i, camera) {
    const entry = entries[paint + i];
    let parent = object;
    while (parent && parent !== scene) parent = parent.parent;
    if (!parent || !object.layers.test(camera.layers)) {
      entry.set(0, 0, 0, 0);
      return;
    }
    diffuseOf(object.material, dye);
    entry.set(dye.r, dye.g, dye.b, Math.max(dye.r, dye.g, dye.b));
  }
  function update(camera) {
    const { sp, bx } = worldColliders(colliders);
    spheres.value = sp.length;
    boxes.value = bx.length;
    sp.forEach(({ c, r, object }, i) => {
      entries[i].set(c.x, c.y, c.z, r).divideScalar(unit);
      sample2(object, i, camera);
    });
    bx.forEach(({ c, q, h, round, object }, i) => {
      const j = SPHERES + 4 * i, m = matrix.makeRotationFromQuaternion(q).elements;
      entries[j].set(c.x, c.y, c.z, Math.min(round, h.x, h.y, h.z)).divideScalar(unit);
      for (let k = 0; k < 3; k++) entries[j + 1 + k].set(m[4 * k], m[4 * k + 1], m[4 * k + 2], h.getComponent(k) / unit);
      sample2(object, SPHERES + i, camera);
    });
  }
  const value = Fn4(() => {
    const p = positionWorld.div(unit).toVar(), ao = float6(0).toVar(), cast = float6(0).toVar();
    const rgb = vec34(0).toVar(), moment = vec44(0).toVar();
    const collect = (i, share, n) => {
      const color2 = data.element(i.add(paint)).mul(share).toVar();
      rgb.addAssign(color2.rgb);
      moment.addAssign(vec44(n, 1).mul(color2.a));
    };
    Loop(spheres, ({ i }) => {
      const s = data.element(i), v = s.xyz.sub(p).toVar(), r = s.w.max(1e-4), d = max2(length2(v), r).toVar();
      const blocked = r.div(d).pow2().mul(v.y.div(d).clamp());
      const contact = smoothstep4(0, 0.023, d.sub(r)).oneMinus().mul(0.89);
      ao.assign(max2(ao, max2(contact, blocked)));
      const along = max2(0, dot4(v, ray)), edge = length2(v.sub(ray.mul(along))).sub(r);
      cast.assign(max2(cast, smoothstep4(-2e-3, along.mul(0.035).add(2e-3), edge).oneMinus()));
      If(d.lessThan(r.add(0.32)), () => {
        const { share, normal } = sphereReturn(v, d, r);
        collect(i, share, normal);
      });
    });
    Loop(boxes, ({ i }) => {
      const j = i.mul(4).add(SPHERES), b = data.element(j);
      const x = data.element(j.add(1)), y = data.element(j.add(2)), z = data.element(j.add(3));
      const local = (v2) => vec34(dot4(x.xyz, v2), dot4(y.xyz, v2), dot4(z.xyz, v2));
      const v = local(b.xyz.sub(p)).toVar(), half = vec34(x.w, y.w, z.w);
      const edge = max2(abs2(v).sub(half).add(b.w), vec34(0)).toVar();
      const d = max2(0, length2(edge).sub(b.w)).toVar();
      const span2 = min(0.55, max2(0.026, length2(half).mul(0.77)));
      ao.assign(max2(ao, span2.div(span2.add(d)).pow2().mul(0.94)));
      const dir = local(ray), inv = step(0, dir).mul(2).sub(1).div(max2(abs2(dir), vec34(1e-5)));
      const a = v.sub(half).mul(inv), c = v.add(half).mul(inv), near = min(a, c), far = max2(a, c);
      const enter = max2(0, max2(near.x, max2(near.y, near.z))), exit = min(far.x, min(far.y, far.z));
      cast.assign(max2(cast, smoothstep4(-3e-3, enter.mul(0.035).add(3e-3), exit.sub(enter))));
      If(d.lessThan(0.32), () => {
        const n = edge.mul(v.sign().negate()).div(length2(edge).max(1e-5)).toVar();
        const normal = x.xyz.mul(n.x).add(y.xyz.mul(n.y)).add(z.xyz.mul(n.z));
        const aN = abs2(n), sides = vec34(aN.y.add(aN.z), aN.z.add(aN.x), aN.x.add(aN.y));
        const radius = float6(2).div(dot4(sides, max2(half, vec34(1e-4)).reciprocal()).max(2));
        const height = b.y.sub(p.y).add(dot4(half, abs2(vec34(x.y, y.y, z.y))));
        const share = d.div(length2(vec22(d, radius))).oneMinus().mul(0.46).mul(smoothstep4(5e-4, 7e-3, d)).mul(smoothstep4(0.1, 0.32, d).oneMinus()).mul(height.div(d.add(6e-3)).clamp());
        collect(i.add(SPHERES), share, normal);
      });
    });
    return contactResult(vec22(ao, cast).clamp().oneMinus(), rgb.div(moment.w.max(1)), moment.xyz.div(moment.w.max(1e-4)));
  })();
  return { update, value: value.get("visible"), color: value.get("color"), normal: value.get("normal") };
}
var luminance = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
function keyLight(scene, centre, camera) {
  let key = null, best = 0, fill = 0;
  const v = new THREE10.Vector3(), target = new THREE10.Vector3(), direction = new THREE10.Vector3(0, 1, 0);
  scene.traverseVisible((l) => {
    if (!l.isLight || camera && !l.layers.test(camera.layers)) return;
    if (l.isAmbientLight || l.isHemisphereLight) {
      fill += l.intensity * luminance(l.color);
      return;
    }
    if (l.isLightProbe && l.intensity > 0) {
      fill = Infinity;
      return;
    }
    if (!(l.isDirectionalLight || l.isPointLight || l.isSpotLight)) return;
    l.getWorldPosition(v);
    let power = l.intensity * luminance(l.color);
    if (l.isDirectionalLight) v.sub(l.target.getWorldPosition(target));
    else {
      if (l.isSpotLight) l.target.getWorldPosition(target).sub(v).normalize();
      v.sub(centre);
      if (l.distance && l.distance < v.length()) return;
      if (l.isSpotLight && -v.dot(target) < Math.cos(l.angle) * v.length()) return;
      power /= Math.max(0.01, v.length() ** l.decay);
    }
    if (v.y > 0 && power > best) {
      best = power;
      key = l;
      direction.copy(v).normalize();
    }
  });
  const bounce = new THREE10.Color(0);
  if (key?.isDirectionalLight && !scene.environmentNode && !(scene.environment && scene.environmentIntensity > 0)) {
    const missing = Math.max(0, best * (0.1 + 0.12 * direction.y) - fill);
    bounce.copy(key.color).multiplyScalar(key.intensity / best).lerp(new THREE10.Color(1, 1, 1), 0.73).multiplyScalar(missing);
  }
  return { key, direction, bounce };
}
function carpetLight(scene, bounds, notes) {
  const { x0, x1, z0, z1, y, unit, colliders } = bounds, field = floorLight(scene, bounds, notes);
  const centre = new THREE10.Vector3((x0 + x1) / 2, y, (z0 + z1) / 2).multiplyScalar(unit);
  const { w, h, pixels, skySize: skySize2, gain, returned, facing } = field, tex = new THREE10.DataTexture(pixels, w, h);
  const lightMap = new THREE10.DataTexture(gain, skySize2, skySize2, THREE10.RedFormat);
  const dyeMap = new THREE10.DataTexture(returned, w, h), normalMap = new THREE10.DataTexture(facing, w, h);
  const maps = [tex, lightMap, dyeMap, normalMap];
  for (const map of maps) {
    map.magFilter = map.minFilter = THREE10.LinearFilter;
    map.needsUpdate = true;
  }
  const uv3 = (nx, nz) => positionWorld.xz.div(unit).sub(vec22(x0, z0)).mul(vec22((nx - 1) / (nx * (x1 - x0)), (nz - 1) / (nz * (z1 - z0)))).add(vec22(0.5 / nx, 0.5 / nz));
  const sky2 = texture(tex, uv3(w, h)), strength = uniform5(1), ray = uniform5(new THREE10.Vector3(0, 1, 0)), weight = uniform5(0), bounce = uniform5(new THREE10.Color(0));
  const daylight2 = texture(lightMap, uv3(skySize2, skySize2)).r.mul(3);
  const filter = uniform5(0.8), live = contacts(scene, colliders, unit, ray), open = live.value.x.mul(sky2.r);
  const amount = uniform5(0.6), fixed2 = {
    color: texture(dyeMap, uv3(w, h)).rgb.pow2().mul(live.value.x),
    normal: texture(normalMap, uv3(w, h)).rgb.sub(128 / 255).mul(255 / 127)
  };
  const moving = { color: live.color.mul(sky2.r), normal: live.normal };
  const bent = sky2.gb.sub(128 / 255).mul(2.75);
  const toward = normalize5(vec34(bent.x, 0.5, bent.y).add(ray.mul(weight)));
  const share = weight.add(0.38).add(length2(bent)).min(1).mul(strength);
  const visibility = sky2.a.mul(live.value.y);
  const shadow = mix4(float6(1), visibility.mul(0.89).add(0.11), strength);
  const last = new THREE10.Vector3();
  let fallback = null, dirty = true, disposed = false;
  function update(renderer, camera) {
    if (!strength.value) return;
    const { key, direction, bounce: fill } = keyLight(scene, centre, camera);
    filter.value = temporalTargets.has(renderer.getMRT()) ? 0.17 : 0.8;
    bounce.value.copy(fill);
    ray.value.copy(direction);
    weight.value = key?.isDirectionalLight ? 0.8 : key ? 0.45 : 0;
    const sun = key?.isDirectionalLight && !(key.castShadow && renderer.shadowMap.enabled) ? key : null;
    if (dirty || sun !== fallback || sun && last.distanceToSquared(direction) > 1e-8) {
      field.sunlight(sun ? direction : null);
      tex.needsUpdate = true;
      last.copy(direction);
      fallback = sun;
      dirty = false;
    }
    live.update(camera);
  }
  function room(material) {
    material.lightMapNode = bounce.mul(daylight2).mul(strength);
    const { mean, light } = material.strand;
    const far = mean ? smoothstep4(0.6, 4.35, mean.w).oneMinus().mul(strength).mul(filter) : float6(0);
    const depth = mix4(material.strand.open.clamp(), float6(0.72), far);
    const ambient = mix4(float6(1), open.mul(0.85).add(0.15).mul(depth.mul(0.29).add(0.55)), strength);
    const up = cameraViewMatrix3.transformDirection(vec34(0, 1, 0));
    const base = mean?.rgb.clamp().mul(light).mul(0.62 / Math.PI);
    const { contact, compression } = material.strand;
    const burial = (c) => c?.mul(-1.55).exp().mul(0.82).add(0.18) ?? float6(1);
    const nap2 = contact?.nap;
    const lay = nap2 ? varying4(dot4(modelWorldMatrix.mul(vec44(nap2.xyz, 0)).xz.div(unit), ray.xz).mul(1.25).clamp(-0.25, 0.25).sub(nap2.w.mul(0.46)).mul(strength).add(1).mul(burial(contact.down))) : burial(compression);
    const resolve = mean ? {
      direct: (value, L) => mix4(value, base.mul(dot4(up, L).mul(0.61).add(0.096).max(0)), far),
      indirect: (value, sky3) => mix4(value, sky3.mul(base).mul(0.78), far.mul(0.78))
    } : null;
    return {
      toward: vec44(toward, share),
      ambient,
      resolve,
      objects: objectBounce(material.strand, amount.mul(strength), [fixed2, moving]),
      light({ lightNode, lightColor }) {
        const l = lightNode.light;
        if (!l?.isDirectionalLight) return lightColor;
        const use = uniform5(0).onRenderUpdate(() => l === fallback ? 1 : 0);
        return lightColor.mul(mix4(float6(1), shadow, use));
      },
      lift: () => lay.mul(mix4(float6(1), live.value.x.mul(0.44).add(0.56), strength))
    };
  }
  const controls2 = {
    get strength() {
      return strength.value;
    },
    set strength(v) {
      if (!Number.isFinite(v) || v < 0 || v > 1) throw RangeError("Use a lighting strength from 0 to 1");
      strength.value = v;
    },
    get bounce() {
      return amount.value;
    },
    set bounce(v) {
      if (!Number.isFinite(v) || v < 0 || v > 1) throw RangeError("Use a bounce from 0 to 1");
      amount.value = v;
    },
    refresh() {
      if (!disposed) {
        field.refresh();
        for (const map of maps) map.needsUpdate = true;
        dirty = true;
      }
    }
  };
  return { room, controls: controls2, update, dispose() {
    disposed = true;
    for (const map of maps) map.dispose();
  } };
}

// src/yarn-spec.mjs
var fibres = Object.freeze({
  cotton: {
    name: "Cotton",
    um: 16,
    dtex: 1.65,
    density: 1.54,
    modulus: 5,
    shape: "flat twisted ribbon",
    crimp: 0.25,
    open: 0.2,
    springs: null,
    range: { um: [12, 20], modulus: [3.9, 7.3] },
    from: { um: "Wikipedia, Cotton", dtex: "micronaire 4.2, middling upland, handbook. Lighter than its width says: it is a collapsed tube", density: "Wikipedia, Cotton", modulus: "published range, middle" }
  },
  wool: {
    name: "Carpet wool",
    um: 38,
    density: 1.31,
    modulus: 2.3,
    shape: "round, scaled",
    crimp: 0.6,
    open: 0.11,
    springs: 0.71,
    range: { um: [35, 45], modulus: [2.1, 3] },
    from: { um: "IJFTR 45 (2020) 305: 13.3 denier", density: "handbook, not re-checked", modulus: "published range, low middle" }
  },
  acrylic: {
    name: "Acrylic, hand-knitting",
    um: 19,
    density: 1.17,
    modulus: 6.2,
    shape: "round to bean",
    crimp: 0.5,
    open: 0.12,
    springs: 0.6,
    range: { um: [19, 30] },
    from: { um: "Aksa 3.3 dtex grade; which grade a brand uses is assumed", density: "MiniFibers data sheet", modulus: "Morton & Hearle, quoted" }
  },
  nylon: {
    name: "Carpet nylon",
    um: 48,
    density: 1.14,
    modulus: 2.6,
    shape: "three-lobed",
    crimp: 0.4,
    open: 0.14,
    springs: null,
    range: { um: [45, 62], modulus: [0.6, 2.6] },
    from: { um: "15 to 28 denier a filament, patent range", density: "handbook, not re-checked", modulus: "published range, top" }
  },
  polyester: {
    name: "Carpet polyester",
    um: 39,
    density: 1.38,
    modulus: 4.05,
    shape: "three-lobed",
    crimp: 0.4,
    open: 0.14,
    springs: null,
    range: { um: [38, 45], modulus: [4, 11] },
    from: { um: "US 5662980: 15 denier a filament", density: "Swicofil yarn manual", modulus: "US 5662980: 45.9 g/denier, bulked carpet yarn. Clothing polyester is nearer 10.6" }
  },
  silk: {
    name: "Silk",
    um: 10,
    density: 1.34,
    modulus: 5.2,
    shape: "rounded triangle",
    crimp: 0.1,
    open: 0.22,
    springs: null,
    range: { um: [10, 14], modulus: [3, 6.4] },
    from: { um: "Caltech, ChemSusChem 2024: one degummed filament, about 10", density: "Swicofil yarn manual", modulus: "same paper: 7.0 GPa degummed, over 1.34 g/cm3" }
  }
});
var dtexOf = (f) => f.dtex ?? Math.PI / 4 * f.um ** 2 * f.density / 100;
var roundOf = (f) => 20 * Math.sqrt(dtexOf(f) / f.density / Math.PI);
var gpaOf = (f) => f.modulus * f.density;
var cone = (g, m) => 1e3 * g / m;
var yarns = Object.freeze({
  "red-heart-super-saver": { name: "Red Heart Super Saver", fibre: "acrylic", tex: cone(198, 333), plies: 4, tpi: 2.5, pack: 0.3, from: "maker: 198 g, 333 m. twist and pack assumed" },
  "tuft-supplies-acrylic": { name: "Tuft Supplies acrylic 400 g", fibre: "acrylic", tex: cone(400, 400), plies: 4, tpi: 2.5, pack: 0.3, from: "maker: about 400 g, 400 m. plies, twist and pack assumed" },
  "reflect-wool": { name: "Tuft the World Reflect Wool", fibre: "wool", tex: cone(453.6, 594), plies: 3, tpi: 3, pack: 0.3, from: "maker: 1 lb, 650 yd, 3 ply (the same page also says 31 yd/oz, which would be 31% heavier). twist and pack assumed" },
  "reflect-eco-cotton": { name: "Tuft the World Eco-Cotton", fibre: "cotton", tex: 1e3 / 0.8, plies: 6, tpi: 3, pack: 0.42, from: "maker: 0.8 m/g, 6 ply. twist and pack assumed" },
  "maysville-8-4": { name: "Maysville 8/4 cotton warp", fibre: "cotton", tex: cone(226.8, 731.5), plies: 4, tpi: 6, pack: 0.55, from: "maker: 8 oz, 800 yd, 4 ply. twist and pack assumed" },
  "lab-wool-4nm": { name: "Lab carpet yarn, 80/20 wool and nylon", fibre: "wool", tex: 250, plies: 2, tpi: 2.4, pack: 0.3, from: "IJFTR 44 (2019) 51: 4 Nm, 95 turns a metre" }
});
var yarnOf = (y) => {
  const it = typeof y === "string" ? yarns[y] : y;
  if (!it) throw RangeError("Unknown yarn. Use " + Object.keys(yarns).join(", "));
  const f = typeof it.fibre === "string" ? fibres[it.fibre] : it.fibre, solid = it.tex / 1e3 / f.density;
  return { ...it, fibre: f, fibres: Math.round(it.tex * 10 / dtexOf(f)), solid, mm: 2 * Math.sqrt(solid / it.pack / Math.PI) };
};
var K = { value: 52e-4, column: 1.6, backing: 3.5 };
var leastPile = 0.12;
var full = (p, v0, E, hold) => Math.cbrt(Math.max(0, p - hold) * 1e3 / (K.value * E * 1e9) + v0 ** 3);
function pileOf({ yarn, stitch, row = stitch, tufts = 1 / (stitch * row), mm, strands = 1, cut = true, wear = 0, apart: apart2 = false }) {
  if (!(tufts >= 0) || !(mm > 0) || !(strands >= 1) || !(wear >= 0 && wear <= 1)) throw RangeError("Expected tufts a square metre, a pile height in mm, one strand or more and wear from 0 to 1");
  const y = yarnOf(yarn), legs = 2 * tufts * strands, E = gpaOf(y.fibre), grams = legs * mm / 1e3 * y.tex / 1e3, v0 = legs * y.solid * 1e-6;
  const hold = K.column * legs * y.fibres * Math.PI ** 2 * E * 1e9 * Math.PI / 64 * (roundOf(y.fibre) * 1e-6) ** 4 / (mm / 1e3) ** 2 / 1e3;
  const height = (p) => v0 ? mm * v0 / Math.max(v0, full(p, v0, E, hold)) : 0;
  function sphereSink({ kg, radius }) {
    if (!Number.isFinite(kg) || kg < 0 || !Number.isFinite(radius) || radius <= 0) throw RangeError("Use a nonnegative mass in kg and a positive radius in metres");
    if (!kg) return 0;
    const h = mm / 1e3, bulk = K.value * E * 1e9 * v0 ** 3;
    let lo = 0, hi = Math.min(1, radius / h);
    if (!legs) return mm * hi;
    for (let i = 0; i < 40; i++) {
      const x = (lo + hi) / 2, gap = 1 - x;
      const column2 = hold * 1e3 * x * (radius - h * x / 2);
      const crush = bulk * x * x * (radius * (3 - 2 * x) - h * x * gap) / (2 * gap * gap);
      if (2 * Math.PI * h * (column2 + crush) < kg * 9.81) lo = x;
      else hi = x;
    }
    return mm * (lo + hi) / 2;
  }
  function wheelContact({ kg, radius, width, least = leastPile }) {
    if (!Number.isFinite(kg) || kg < 0 || !Number.isFinite(radius) || radius <= 0 || !Number.isFinite(width) || width <= 0)
      throw RangeError("Use a nonnegative mass per wheel in kg and a positive radius and tread width in metres");
    if (!Number.isFinite(least) || least < 0.01 || least > 1) throw RangeError("least must be between 0.01 and 1");
    const h = mm / 1e3, travel = h * (1 - least), bulk = K.value * E * 1e9 * v0 ** 3;
    const half = (d2) => Math.sqrt(d2 * (2 * radius - d2));
    let lo = 0, hi = Math.min(radius, travel);
    if (!kg) hi = 0;
    if (legs && hi > 0) {
      for (let i = 0; i < 36; i++) {
        const d2 = (lo + hi) / 2, a = half(d2), n = 32;
        let sum = 0;
        for (let j = 0; j < n; j++) {
          const x = a * (j + 0.5) / n;
          const rise = x * x / (radius + Math.sqrt(Math.max(0, radius * radius - x * x)));
          const gap = 1 - (d2 - rise) / h;
          sum += hold * 1e3 + bulk * (1 / (gap * gap * gap) - 1);
        }
        if (2 * width * a * sum / n < kg * 9.81) lo = d2;
        else hi = d2;
      }
    } else lo = hi;
    const d = (lo + hi) / 2;
    return { type: "wheel", width, radius, length: 2 * half(d), pressure: travel ? d / travel : 0, sink: d * 1e3 };
  }
  return {
    yarn: y,
    tufts,
    stitch,
    row,
    apart: apart2,
    mm,
    strands,
    cut,
    wear,
    legs,
    grams,
    filled: v0,
    // share that is fibre
    covered: Math.min(1, legs * Math.PI / 4 * (y.mm / 1e3) ** 2),
    // share of the backing under yarn
    fibresPerCm2: Math.round(legs * y.fibres / 1e4),
    hold,
    height,
    sink: (p) => mm - height(p),
    thickness: (p) => height(p) + K.backing,
    // Force on a footprint, in kg and cm2: what lands on the pile sinks this far.
    under: ({ kg, cm2 }) => mm - height(kg * 9.81 / (cm2 / 1e4) / 1e3),
    sphereSink,
    wheelContact,
    // How firm this is beside a middling wool rug, for the simulation's crowd.
    firmness: v0 ? E * v0 ** 3 / (gpaOf(fibres.wool) * 0.06 ** 3) : 0
  };
}
var standsTo = (f) => 1e3 * Math.cbrt(7.84 * gpaOf(f) * 1e9 * (roundOf(f) * 1e-6) ** 2 / 16 / (1e3 * f.density * 9.81));
var looks = { cotton: { gloss: 0.16, fuzz: 70, loft: 0.35, frizz: 0.35, comb: 0.85 }, wool: { gloss: 0.22, fuzz: 190, loft: 0.8, frizz: 0.8, comb: 0.7 }, acrylic: { gloss: 0.36, fuzz: 130, loft: 0.6, frizz: 0.5, comb: 0.8 }, nylon: { gloss: 0.6, fuzz: 60, loft: 0.4, frizz: 0.4, comb: 0.88 }, polyester: { gloss: 0.66, fuzz: 60, loft: 0.4, frizz: 0.4, comb: 0.88 }, silk: { gloss: 0.84, fuzz: 45, loft: 0.32, frizz: 0.2, comb: 0.93 } };
function strandsOf(pile2) {
  const { yarn: y, legs, mm, covered, wear, stitch, row } = pile2, strands = pile2.apart ? 1 : pile2.strands;
  if (!legs) throw RangeError("No tufts, no strands: draw the backing alone");
  const id = Object.keys(fibres).find((k) => fibres[k] === y.fibre) ?? "acrylic", apart2 = 1e3 * Math.sqrt(2 * strands / legs);
  const opened = 2 * Math.sqrt(y.solid / y.fibre.open / Math.PI), one = opened > 0.48 * apart2, wide = (one ? opened * Math.SQRT2 : y.mm) * Math.sqrt(strands);
  const ends2 = wide / 2 / (y.fibre.um / 1e3 * Math.sqrt(Math.PI / 4 / y.fibre.open));
  const tip = one ? 1.16 : Math.max(1, Math.min(opened / y.mm, Math.sqrt(0.9 / covered))), round = Math.PI * wide * 1e3 / y.fibre.um;
  return {
    preset: "plush",
    length: mm / 1e3 * (1 - 0.12 * wear),
    spacing: stitch ?? apart2 / 1e3,
    ...row > 0 && row !== stitch ? { across: row } : null,
    ...pile2.apart && pile2.strands > 1 ? { abreast: pile2.strands } : null,
    legs: one ? 1 : 2,
    radius: Math.min(wide, 1.06 * apart2) / 2e3,
    touch: false,
    pressure: Math.max(0.02, Math.min(0.8, 0.3 * Math.cbrt(pile2.firmness))),
    shade: one ? 1 : Math.min(1.25, covered / 0.42),
    gravity: 9.81 * Math.min(1, (mm / standsTo(y.fibre)) ** 3),
    // the weight left over once the fibres have held up their share
    lift: Math.min(1, 0.8 + 0.5 * covered),
    clump: 0.05 + 0.2 * wear,
    vary: 0.03 + 0.1 * wear,
    // hairs: the finest layer has as many side by side round the tuft as there are fibres that
    // wide, or 120, the most a close-up can tell apart. Loose fibres are their real width.
    form: {
      plies: y.plies,
      tpi: y.tpi,
      root: one ? 0.8 : 0.85,
      tip,
      hairs: [8, Math.min(26, round / 5), round],
      ...looks[id],
      // WebGPU only: the cut end drawn as fibre ends, then as every fibre in it (at most 1600, which hides the rest).
      // bunches: the plies that open side by side in one tuft. Nubs shorn round and apart are one brush each: none.
      gpu: { hairs: [9, Math.min(42, round / 4), Math.min(120, round)], comb: looks[id].comb * 0.45, relief: 1.4, gloss: looks[id].gloss * 0.5, shells: 0, bunches: pile2.apart ? 0 : Math.min(24, y.plies * strands * (one ? 2 : 1)), fuzz: Math.min(1600, y.fibres * strands * (one ? 2 : 1)), full: 110, brush: 1, wisps: 20, fibre: y.fibre.um * 1e-6, ends: ends2 }
    }
  };
}

// src/floor-outline.mjs
import * as THREE11 from "three/webgpu";
function outline(surface, unit) {
  surface.updateWorldMatrix(true, false);
  const g = surface.geometry, P = g.attributes.position, I = g.index, n = I ? I.count : P.count, edges = /* @__PURE__ */ new Map(), a = new THREE11.Vector3(), b = new THREE11.Vector3(), c = new THREE11.Vector3(), u = new THREE11.Vector3(), v = new THREE11.Vector3();
  const name = (p) => Math.round(p.x / unit * 2e3) + "," + Math.round(p.z / unit * 2e3);
  let low = Infinity, high = -Infinity;
  const flat2 = [];
  for (let i = 0; i + 2 < n; i += 3) {
    [a, b, c].forEach((p, k) => p.fromBufferAttribute(P, I ? I.getX(i + k) : i + k).applyMatrix4(surface.matrixWorld));
    const up = u.subVectors(b, a).cross(v.subVectors(c, a));
    if (!(up.length() > 1e-12) || up.normalize().y < 0.999) continue;
    flat2.push([a.clone(), b.clone(), c.clone()]);
    for (const p of [a, b, c]) {
      low = Math.min(low, p.y);
      high = Math.max(high, p.y);
    }
  }
  if (!flat2.length) throw RangeError("Nothing on this mesh faces up. Pass the floor as surface");
  if ((high - low) / unit > 0.01) throw RangeError("This floor is not level. Pass one storey at a time, or use addStrands");
  for (const t of flat2) for (let k = 0; k < 3; k++) {
    const p = t[k], q = t[(k + 1) % 3], there = name(p) + " " + name(q), back2 = name(q) + " " + name(p);
    if (edges.has(back2)) edges.delete(back2);
    else edges.set(there, [p.x / unit, -p.z / unit, q.x / unit, -q.z / unit]);
  }
  return { edges: [...edges.values()], height: high };
}
var inside = (edges, x, y) => {
  let i = false;
  for (const [ax, ay, bx, by] of edges) if (ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) i = !i;
  return i;
};

// src/carpet.mjs
function meets([ax, ay, bx, by], x0, y0, x1, y1) {
  let from = 0, to = 1;
  const dx = bx - ax, dy = by - ay;
  for (const [d, lo, hi] of [[dx, x0 - ax, x1 - ax], [dy, y0 - ay, y1 - ay]]) {
    if (Math.abs(d) < 1e-12) {
      if (lo > 0 || hi < 0) return false;
      continue;
    }
    const p = lo / d, q = hi / d;
    from = Math.max(from, Math.min(p, q));
    to = Math.min(to, Math.max(p, q));
  }
  return from <= to;
}
var hash3 = (i, j, k) => {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483629) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var drift = (x, y, k) => {
  const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), u = e(x - i), v = e(y - j);
  return 2 * ((hash3(i, j, k) * (1 - u) + hash3(i + 1, j, k) * u) * (1 - v) + (hash3(i, j + 1, k) * (1 - u) + hash3(i + 1, j + 1, k) * u) * v) - 1;
};
function carpetLayer(scene, options, { where, trim, carve, backing = true, group, holder } = {}) {
  const { surface, yarn = "reflect-wool", stitch = 32e-4, mm = 13, color: color2 = "#b9ab94", most = 2e6, uneven = 1, under = "#2b2623", lighting = "scene", lightingObjects = [], ...rest } = options;
  if (!scene?.isScene) throw TypeError("Expected a Three.js Scene");
  if (!surface?.isMesh) throw TypeError("Pass the floor mesh as surface");
  rest.quality = pileQuality(rest.quality);
  rest.pileLighting = pileLighting(rest.pileLighting);
  if (lighting !== "scene" && lighting !== "auto") throw RangeError('Use lighting "scene" or "auto"');
  if (!Array.isArray(lightingObjects) || !lightingObjects.every((m) => m?.isMesh)) throw TypeError("Pass moving meshes in lightingObjects");
  if (lighting !== "auto" && lightingObjects.length) throw RangeError('lightingObjects needs lighting "auto"');
  if (lighting === "auto" && rest.room) throw RangeError('Choose lighting "auto" or your own room lighting callback');
  if (!(most > 0)) throw RangeError("Use a positive strand budget for most");
  if (rest.unit !== void 0 && (!Number.isFinite(rest.unit) || rest.unit <= 0)) throw RangeError("unit is how many scene units a metre is");
  const unit = rest.unit ?? 1, { edges, height } = outline(surface, unit), notes = [];
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const [ax, ay, bx, by] of edges) {
    x0 = Math.min(x0, ax, bx);
    x1 = Math.max(x1, ax, bx);
    y0 = Math.min(y0, ay, by);
    y1 = Math.max(y1, ay, by);
  }
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const area = Math.abs(edges.reduce((s, [ax, ay, bx, by]) => s + ax * by - bx * ay, 0)) / 2;
  if (!Number.isFinite(area) || !area || x1 <= x0 || y1 <= y0) throw RangeError("Expected a floor with a non-empty outline");
  const pile2 = { segments: 4, shadows: false, inertia: 0, touch: false, rod: false, seed: 3, colliders: [], ...rest.preset ? {} : strandsOf(pileOf({ yarn, stitch, mm })), ...rest };
  if (rest.preset) pile2.spacing ??= rest.preset === "shag" ? 47e-4 : rest.preset === "plush" ? 31e-4 : 6e-3;
  if (![pile2.spacing, pile2.across ?? pile2.spacing].every((n) => Number.isFinite(n) && n > 0)) throw RangeError("Use a positive stitch and row spacing");
  const need = area / pile2.spacing / (pile2.across ?? pile2.spacing) * (pile2.legs ?? (rest.preset === "shag" ? 2 : 1)), wider = Math.max(1, Math.sqrt(need / most));
  if (wider > 1) {
    pile2.radius = (pile2.radius ?? 15e-4) * wider;
    pile2.spacing *= wider;
    if (pile2.across) pile2.across *= wider;
    const n = (v) => (Math.round(v / 1e3) * 1e3).toLocaleString("en-US");
    notes.push(`${n(need)} strands would cover this floor. The stitch is ${wider.toFixed(2)} times as wide to target about ${n(most)}`);
  }
  if (wider > 1) group?.(pile2, wider);
  const across = pile2.across ?? pile2.spacing;
  const span2 = (length4, step4) => {
    const steps = Math.max(1, Math.round(0.9 * wider / step4));
    const pairs2 = Math.max(0, Math.floor((steps - length4 / step4 - 2) / 2));
    return (steps - 2 * pairs2) * step4;
  };
  const wide = span2(x1 - x0, pile2.spacing), tall = span2(y1 - y0, across);
  const light = lighting === "auto" ? carpetLight(scene, {
    surface,
    unit,
    x0,
    x1,
    z0: -y1,
    z1: -y0,
    y: height / unit + 8e-4 + (pile2.length ?? strandPresets[pile2.preset]?.length ?? 0.013),
    colliders: lightingObjects.length ? [.../* @__PURE__ */ new Set([...pile2.colliders, ...lightingObjects])] : pile2.colliders
  }, notes) : null;
  if (light) pile2.room = light.room;
  const detach = light ? attach(scene, light.update) : null;
  const patch2 = new THREE12.Mesh(new THREE12.PlaneGeometry(wide * unit, tall * unit));
  patch2.rotation.x = -Math.PI / 2;
  const tiles = [], todo = [];
  for (let i = Math.floor((x0 - mx) / wide - 0.5); i <= (x1 - mx) / wide + 0.5; i++) for (let j = Math.floor((y0 - my) / tall - 0.5); j <= (y1 - my) / tall + 0.5; j++) {
    const x = mx + i * wide, y = my + j * tall, box = [x - wide / 2, y - tall / 2, x + wide / 2, y + tall / 2], cut = edges.filter((e) => meets(e, ...box)).length > 0;
    if (cut || inside(edges, x, y)) todo.push({ x, y, cut });
  }
  todo.sort((a, b) => Math.hypot(a.x - mx, a.y - my) - Math.hypot(b.x - mx, b.y - my));
  const { material, stamp } = typeof backing === "function" ? backing(mx, my, unit, { width: x1 - x0, depth: y1 - y0, stitch: pile2.spacing, row: across, base: typeof color2 === "function" ? color2(0, 0) : color2 }) : { material: new THREE12.MeshStandardMaterial({ color: under, roughness: 1 }) };
  const cloth2 = new THREE12.Mesh(surface.geometry, material);
  cloth2.name = "Tuft \u2022 backing";
  cloth2.receiveShadow = true;
  cloth2.matrixAutoUpdate = false;
  scene.updateMatrixWorld();
  cloth2.matrix.copy(scene.matrixWorld).invert().multiply(new THREE12.Matrix4().makeTranslation(0, 8e-4 * unit, 0)).multiply(surface.matrixWorld);
  cloth2.visible = false;
  if (backing) (holder ?? scene).add(cloth2);
  let grown = null, gone = false, shown = true, complete = false, strands = 0;
  const dye = new THREE12.Color(), pack = (c) => [c.r, c.g, c.b].reduce((a, v, k) => a + Math.round(255 * Math.sqrt(Math.min(1, Math.max(0, v)))) * 256 ** k, 0);
  function lay({ x, y, cut }) {
    grown ??= grownElsewhere({ ...pile2, surface: patch2, colliders: [], maxStrands: 1e6, color: "#fff" });
    const P = pile2.segments + 1, R = grown.roots, keep = [];
    for (let i = 0; i < grown.N; i++) {
      const px = x + R[3 * i], py = y + R[3 * i + 1];
      if ((!cut || inside(edges, px, py)) && (!where || where(px - mx, py - my))) keep.push(i);
    }
    if (!keep.length) return;
    const N2 = keep.length, all2 = N2 === grown.N, take = (from, n) => {
      if (all2) return from.slice();
      const out = new from.constructor(N2 * n);
      keep.forEach((i, k) => out.set(from.subarray(i * n, (i + 1) * n), k * n));
      return out;
    };
    const g = { ...grown, N: N2, rest: take(grown.rest, 4 * P), aux: take(grown.aux, 4 * P), widths: take(grown.widths, 1), roots: take(R, 3), from: take(grown.from, 1) };
    if (carve) g.carving = new Float32Array(4 * N2);
    for (let k = 0; k < N2; k++) {
      const u = x - mx + g.roots[3 * k], v = y - my + g.roots[3 * k + 1], a = Math.round(u * 2e4), b = Math.round(v * 2e4);
      dye.set(typeof color2 === "function" ? color2(u, v) : color2);
      if (uneven) dye.multiplyScalar(Math.exp(uneven * (0.2 * (hash3(a, b, 1) - 0.5) + 0.09 * drift(u / 0.012, v / 0.012, 2) + 0.05 * drift(u / 0.16, v / 0.16, 3))));
      const base = 4 * P * k;
      g.rest[base + 3] = pack(dye);
      if (trim || carve) {
        const scale = carve ? carve(u, v, g.carving, 4 * k) : trim(u, v);
        stamp?.(u, v, dye, g.carving[4 * k + 3]);
        for (let j = base + 4; j < base + 4 * P; j += 4) {
          for (let d = 0; d < 3; d++) g.rest[j + d] = g.rest[base + d] + (g.rest[j + d] - g.rest[base + d]) * scale;
          g.rest[j + 3] *= scale;
        }
      }
    }
    const spot2 = new THREE12.Mesh(patch2.geometry);
    spot2.rotation.x = -Math.PI / 2;
    spot2.position.set(x * unit, height + 8e-4 * unit, -y * unit);
    if (holder) {
      spot2.layers.disableAll();
      holder.add(spot2);
      spot2.updateMatrixWorld(true);
    }
    const tile = addStrands(scene, { ...pile2, surface: spot2, grown: g, maxStrands: 1e6 });
    tile.visible = shown;
    tiles.push(tile);
    strands += N2;
  }
  const carpet = {
    tiles,
    cloth: cloth2,
    notes,
    area,
    lighting: light?.controls,
    get strands() {
      return strands;
    },
    // Keep the choice for patches still waiting to be laid, too.
    get pileLighting() {
      return pile2.pileLighting;
    },
    set pileLighting(v) {
      pile2.pileLighting = pileLighting(v);
      for (const tile of tiles) tile.pileLighting = pile2.pileLighting;
    },
    get quality() {
      return pile2.quality;
    },
    set quality(v) {
      pile2.quality = pileQuality(v);
      for (const t of tiles) t.quality = pile2.quality;
    },
    get complete() {
      return complete && !gone;
    },
    get visible() {
      return shown;
    },
    set visible(v) {
      shown = v;
      cloth2.visible = v;
      for (const t of tiles) t.visible = v;
    },
    dispose() {
      if (gone) return;
      gone = true;
      detach?.();
      light?.dispose();
      for (const t of tiles.splice(0)) t.dispose();
      cloth2.removeFromParent();
      cloth2.material.dispose();
      patch2.geometry.dispose();
    }
  };
  carpet.ready = (async () => {
    try {
      for (const t of todo) {
        if (gone) return carpet;
        lay(t);
        await new Promise((r) => setTimeout(r));
      }
      if (!gone) {
        cloth2.visible = shown;
        complete = true;
      }
      return carpet;
    } catch (error) {
      carpet.dispose();
      throw error;
    }
  })();
  return carpet;
}

// demo/cut-pile.mjs
var shearedGrid = { light: 1.55, dome: 0.13, full: 1.72, even: 0.8, shear: true };
var pairs = {
  wool: { splay: 1.04, soft: 1, split: 0.92, groove: 0.24, uneven: 0.45 },
  cotton: { splay: 0.52, soft: 0.54, split: 0.83, groove: 0.2, uneven: 0.24, fuzz: 1024 },
  acrylic: { splay: 0.9, soft: 0.9, split: 0.9, groove: 0.23, uneven: 0.4, fuzz: 1024 },
  nylon: { splay: 0.6, soft: 0.5, split: 0.98, groove: 0.3, uneven: 0.3 },
  polyester: { splay: 0.68, soft: 0.5, split: 0.94, groove: 0.27, uneven: 0.3 },
  silk: { splay: 0.44, soft: 0.3, split: 0.7, groove: 0.16, uneven: 0.18, fuzz: 1024 }
};
function cutPile({ yarn, stitch, mm, strands = 1, fine, dome, full: full2, shear = false, pairedCut = false, ends: ends2, light = 1 }, ball = 0, exposure = 1) {
  const pile2 = pileOf({ yarn, stitch, mm, strands }), made = strandsOf(pile2);
  if (pairedCut) made.radius *= 1.1;
  const lock = { deep: 7, turn: 1.1, wide: 1.42, stray: 0.05, fill: 1.2, foot: 0.33, pale: 0.55 };
  const cut = {
    ...made,
    ...fine || dome ? { clump: 0, vary: 0.01, girth: shear ? 0.115 : dome ? 0.2 : 0.05, lean: shear ? 0.1 : 0.03 } : {},
    form: {
      light: exposure * light,
      ...made.form,
      tip: full2 ?? (fine ? 1.12 : 1.7),
      gpu: {
        ...made.form.gpu,
        ball,
        every: !!ball || !!fine,
        splay: dome ? 0 : fine ? 0.35 : 1,
        dome: dome ?? 0,
        soft: fine ? 0.3 : 1,
        split: 0.95,
        groove: 0.45,
        uneven: fine ? 0.08 : 0.3,
        // A short sheared acrylic bundle still splays a little at the cut edge.
        ...shear ? { splay: 0.66, split: 0.32, groove: 0.22, uneven: 0.145, soft: 1, full: 84, wisps: 31, fibre: made.form.gpu.fibre * 1.15 } : {},
        ...pairedCut ? { pairedCut, bunches: 2, wisps: 14, fibre: made.form.gpu.fibre * 1.2, ...pairs[Object.keys(pairs).find((k) => fibres[k] === pile2.yarn.fibre)] } : {},
        ...fine || dome || pairedCut ? {} : { lock }
      }
    }
  };
  if (ends2?.gloss) cut.form.gpu.gloss *= ends2.gloss;
  if (ends2?.sheen) Object.assign(cut.form.gpu, { sheen: ends2.sheen[0], sheenTight: ends2.sheen[1] });
  if (ends2 && !pairedCut) {
    const { form } = cut, g = form.gpu;
    form.tip *= ends2.bloom;
    g.split *= ends2.split;
    g.uneven *= ends2.uneven;
    if (ends2.nap) {
      cut.lean = (cut.lean ?? 0) + ends2.nap;
      cut.comb = [1, 0.18, 0];
    }
  }
  return cut;
}

// demo/orb-plan.mjs
import * as THREE13 from "three/webgpu";

// src/knot-field.mjs
import { Color as Color7 } from "three/webgpu";
var fibres2 = {
  wool: { microns: 29, tip: 1.43, gloss: 0.095, halo: 142, split: 0.63, comb: 0.44, twist: 6, base: 0.41, lift: 0.172 },
  cotton: { microns: 18, tip: 1.29, gloss: 0.061, halo: 78, split: 0.38, comb: 0.58, twist: 8, base: 0.4, lift: 0.135 },
  silk: { microns: 12, tip: 1.21, gloss: 0.49, halo: 48, split: 0.19, comb: 0.81, twist: 10, base: 0.389, lift: 0.3, sheen: [0.8, 5] },
  // Machine-made rugs in the same designs use these. The knot stays the same.
  acrylic: { microns: 19, tip: 1.4, gloss: 0.15, halo: 104, split: 0.55, comb: 0.5, twist: 6, base: 0.41, lift: 0.165 },
  nylon: { microns: 48, tip: 1.27, gloss: 0.27, halo: 52, split: 0.42, comb: 0.62, twist: 9, base: 0.4, lift: 0.15, sheen: [0.3, 9] },
  polyester: { microns: 39, tip: 1.31, gloss: 0.33, halo: 50, split: 0.38, comb: 0.66, twist: 9, base: 0.4, lift: 0.19, sheen: [0.42, 8] }
};
function pick(i, j, k) {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483629) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
function knotSpec({ fiber = "wool", kpsi = 225, mm = 4.5, variation = 0.65, seed = 27 } = {}) {
  if (!Object.hasOwn(fibres2, fiber)) throw RangeError("Choose " + Object.keys(fibres2).join(", ") + " for the fiber");
  if (!Number.isFinite(kpsi) || kpsi < 25 || kpsi > 1600) throw RangeError("Choose 25 to 1600 knots per square inch");
  if (!Number.isFinite(mm) || mm < 1 || mm > 20) throw RangeError("Use 1 to 20 mm of pile");
  if (!Number.isFinite(variation) || variation < 0 || variation > 1) throw RangeError("Use a hand variation from 0 to 1");
  if (!Number.isSafeInteger(seed)) throw RangeError("Expected an integer seed");
  return { fiber, kpsi, mm, variation, seed, stitch: 0.0254 / Math.sqrt(kpsi) };
}
function knotField(spec, { width, depth, pitch, ball = 0, sample: sample2, clip, light = 1, grown = false, zoom = 1, region }) {
  const { fiber, mm, variation: v, seed } = spec, F = fibres2[fiber], length4 = mm / 1e3;
  const roots = [], dyes = [], tensions = [], slopes = [];
  const rows2 = Math.max(1, Math.round((ball ? Math.PI * ball : depth) / pitch));
  const random = (i, j, k) => pick(i, j, seed + 47 * k) - 0.5;
  const color2 = new Color7();
  if (!grown) for (let j = 0; j < rows2; j++) {
    const shift = v * (0.25 * random(j, 4, 1) + 0.073 * Math.sin(j * 0.196));
    const pull = v * (0.054 * random(j, 7, 2) + 0.025 * Math.sin(j * 0.27));
    const abrash = v * (0.08 * random(j, 6, 3) + 0.039 * Math.sin(j * 0.092));
    const w = ball ? 2 * Math.PI * ball * Math.sin(Math.PI * (j + 0.5) / rows2) : width;
    const cols = Math.max(1, Math.round(w / pitch));
    if (region && Math.abs(ball * Math.cos(Math.PI * (j + 0.5) / rows2)) > region[1] + pitch) continue;
    const extent = region ? Math.ceil(cols * Math.asin(Math.min(1, 2 * Math.PI * region[0] / w)) / (2 * Math.PI)) + 2 : cols;
    for (let i = 0; i < cols; i++) {
      if (region && extent < cols / 4) {
        if (i === extent) i = Math.floor(cols / 2) - extent;
        else if (i === Math.ceil(cols / 2) + extent) i = cols - extent;
      }
      const u = i + 0.5 + shift + v * 0.19 * random(i, j, 4);
      const t = j + 0.5 + v * (0.097 * Math.sin(i * 0.156 + j * 0.37) + 0.133 * random(i, j, 5)) + (spec.ground ? 0.62 * random(i, j, 12) : 0);
      const sep = 0.235 + v * 0.04 * random(i, j, 6);
      let x = (u / cols - 0.5) * width, y = (0.5 - t / rows2) * depth;
      if (ball) {
        const a = (u / cols - 0.5) * 2 * Math.PI, b = t / rows2 * Math.PI;
        const p = Math.sin(a) * Math.sin(b), q = Math.cos(b), z = Math.cos(a) * Math.sin(b);
        const r = ball * Math.acos(Math.min(1, Math.abs(z))) / (Math.hypot(p, q) || 1);
        x = p * r;
        y = q * r;
        if (clip && !clip(x, y)) continue;
        for (const d of [-sep, sep]) {
          const theta = a + d * 2 * Math.PI / cols;
          const n = [Math.sin(theta) * Math.sin(b), q, Math.cos(theta) * Math.sin(b)];
          roots.push({ p: n.map((s) => s * ball), n, tan: [Math.cos(theta), 0, -Math.sin(theta)] });
        }
      } else {
        const dx = sep * width / cols;
        if (clip && (!clip(x - dx, y) || !clip(x + dx, y))) continue;
        for (const d of [-dx, dx]) roots.push({ p: [x + d, 0, -y], n: [0, 1, 0], tan: [1, 0, 0] });
      }
      const id = dyes.length;
      dyes.push(color2.set(sample2(x * zoom, y * zoom, id, zoom)).clone().multiplyScalar(
        Math.exp(abrash + v * (0.205 * random(i, j, 9) + 0.034 * Math.sin(0.15 * i + 0.4 * j)))
      ));
      tensions.push(1 + pull + v * (0.158 * random(i, j, 7) + 0.029 * Math.cos(i * 0.265 + j * 0.14)));
      slopes.push(F.lift + v * (0.14 * random(i, j, 8) + 0.029 * Math.sin(0.17 * i + 0.37 * j)));
    }
  }
  const thickness = pitch * F.base;
  return {
    preset: "plush",
    style: "pile",
    layout: "given",
    roots,
    seed,
    segments: 4,
    spacing: pitch,
    radius: thickness,
    length: length4,
    gravity: 0,
    inertia: 0,
    collide: false,
    rod: false,
    touch: false,
    stiffness: 0.97,
    clump: 0,
    lean: 0,
    lift: 1,
    vary: 0.015 * v,
    girth: 0.106 * v,
    shade: 0.92,
    sleep: 0.15,
    color: (r) => dyes[r.from >> 1],
    shape: (r) => {
      const i = r.from >> 1, side = r.from & 1 ? 1 : -1, [x, y, z] = r.n, [a, b, c] = r.tan;
      const rise = slopes[i], spread2 = side * 0.056 + v * 0.09 * random(i, side, 10);
      return { length: tensions[i] + side * v * 0.024 * random(i, 2, 11), path: (_, d, h) => {
        const u = (d / h + 0.5) / 4;
        const nap2 = rise * (0.32 + 0.9 * u) + (0.105 * side + 0.12 * v * random(i, side, 12)) * pitch / length4;
        const off = spread2 * u + (side === 1 ? 0.235 : -0.094) * (1 - u) ** 4;
        return [x + off * a - nap2 * (y * c - z * b), y + off * b - nap2 * (z * a - x * c), z + off * c - nap2 * (x * b - y * a), 1];
      } };
    },
    form: {
      plies: 2,
      tpi: F.twist,
      root: 0.78,
      tip: F.tip,
      light,
      gloss: F.gloss,
      comb: F.comb,
      hairs: [8, 23, 62],
      fuzz: F.halo,
      loft: 0.46,
      frizz: F.split,
      gpu: {
        ball,
        every: true,
        comb: F.comb,
        gloss: F.gloss,
        shells: 0,
        bunches: 2,
        brush: 1,
        relief: 1.34,
        hairs: [8, 26, 82],
        full: 93,
        wisps: 22,
        ends: 14,
        fuzz: F.halo,
        fibre: F.microns * 1e-6,
        ...F.sheen ? { sheen: F.sheen[0], sheenTight: F.sheen[1] } : {},
        splay: 0.47,
        soft: 0.7,
        split: F.split,
        groove: 0.31,
        uneven: 0.06 + 0.18 * v
      }
    }
  };
}

// demo/knotted-yarn.mjs
import { Vector3 as Vector310, Color as Color8 } from "three/webgpu";
var tau = 2 * Math.PI;
function yarnPairs(centres, { ball = 0, spacing, seed = 3, layer, radius = layer.fat }) {
  const roots = [], dyes = [], turns = [], length4 = layer.mm * 1e-3;
  const rand = (i, j) => pick(i, j, seed + 377);
  const across = new Vector310(), n = new Vector310(), p = new Vector310(), normal = new Vector310(), root = new Vector310();
  for (const [i, c] of centres.entries()) {
    n.fromArray(c.n).normalize();
    p.fromArray(c.p);
    across.set(n.z, 0, -n.x);
    if (across.lengthSq() < 25e-4) across.set(1, 0, 0).addScaledVector(n, -n.x);
    across.normalize().applyAxisAngle(n, (rand(i, 1) - 0.5) * (Math.abs(n.y) > 0.95 ? tau : 1.04));
    const gap = spacing * (0.205 + 0.032 * (rand(i, 2) - 0.5));
    for (const side of [-1, 1]) {
      root.copy(p).addScaledVector(across, gap * side);
      if (ball) {
        root.setLength(ball);
        normal.copy(root).normalize();
      } else normal.copy(n);
      roots.push({ p: root.toArray(), n: normal.toArray(), tan: across.toArray() });
    }
    const dye = new Color8(layer.at(p.x, -p.z, i)).multiplyScalar(0.93 + 0.14 * rand(i, 3));
    dyes.push(dye);
    turns.push({
      length: 0.895 + 0.21 * rand(i, 4),
      offset: 4e-3 + 0.018 * rand(i, 5),
      tension: 0.89 + 0.22 * rand(i, 6),
      lean: 0.32 + 0.25 * rand(i, 7),
      phase: tau * rand(i, 8),
      yaw: (rand(i, 9) - 0.5) * 0.45,
      frequency: tau * length4 / (0.064 + 0.027 * rand(i, 10)) * (rand(i, 11) < 0.5 ? 1 : -1),
      crimp: layer.curl * (0.41 + 0.42 * rand(i, 12))
    });
  }
  return {
    layout: "given",
    roots,
    spacing,
    radius,
    seed,
    length: length4,
    // Guide width can represent several sub-pixel yarns. Using it as
    // contact thickness would stretch the short segments on a large ball.
    thick: layer.fat * 0.85,
    vary: 6e-3,
    girth: 0.087,
    curl: 0,
    clump: 0.045,
    color: (root2) => dyes[root2.from >> 1],
    shape: (r) => {
      const t = turns[r.from >> 1], side = r.from & 1 ? 1 : -1;
      const n2 = new Vector310(...r.n), a = new Vector310(...r.tan);
      a.addScaledVector(n2, -a.dot(n2)).normalize();
      const b = new Vector310().crossVectors(n2, a);
      return {
        length: t.length + side * t.offset,
        stiffness: t.tension,
        path: (_, s, h) => {
          const u = (s + 0.5 * h) / length4, theta = t.lean + 0.86 * Math.sqrt(u);
          const amp = t.crimp * Math.min(1, 4 * u);
          const phase = t.phase + t.frequency * u + side * (0.056 + u * u * 0.85);
          const x = t.yaw + amp * Math.cos(phase) + side * (0.036 + 0.051 * u);
          const y = -Math.sin(theta) + amp * Math.sin(phase), z = Math.cos(theta);
          return [x * a.x + y * b.x + z * n2.x, x * a.y + y * b.y + z * n2.y, x * a.z + y * b.z + z * n2.z, s === 0 ? 0.019 : 0];
        }
      };
    }
  };
}

// demo/orb-plan.mjs
var rnd = (i, j, k) => {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483629) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var drift2 = (x, y, k) => {
  const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), u = e(x - i), v = e(y - j), q = (a, b) => rnd(a, b, k);
  return 2 * ((q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v) - 1;
};
var spread = (R, gap, loose) => {
  const n = Math.round(4 * Math.PI * R * R / (gap * gap)), turn = Math.PI * (3 - Math.sqrt(5)), g = loose * gap / R;
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * turn, q = [r * Math.cos(a) + g * (rnd(i, 1, 91) - 0.5), y + g * (rnd(i, 2, 91) - 0.5), r * Math.sin(a) + g * (rnd(i, 3, 91) - 0.5)], l = Math.hypot(...q);
    return q.map((v) => v / l);
  });
};
var rows = (R, gap, row) => {
  const out = [], m = Math.round(Math.PI * R / row);
  for (let j = 0; j < m; j++) {
    const t = (j + 0.5) / m * Math.PI, r = Math.sin(t), n = Math.max(1, Math.round(2 * Math.PI * R * r / gap)), o = rnd(j, 1, 5);
    for (let i = 0; i < n; i++) {
      const a = (i + o + 0.18 * (rnd(i, j, 6) - 0.5)) / n * 2 * Math.PI;
      out.push([r * Math.cos(a), Math.cos(t), r * Math.sin(a)]);
    }
  }
  return out;
};
var flat = ([x, y, z], R) => {
  const a = Math.acos(Math.max(-1, Math.min(1, z))), l = Math.hypot(x, y) || 1;
  return [x / l * a * R, y / l * a * R];
};
var mapDye = (p, R, layer) => flat(layer.mirrored ? [p[0], p[1], Math.abs(p[2])] : p, R);
function turnSlope(a, k, [x, y, z]) {
  const d = Math.sqrt(x * x + y * y);
  if (d < 1e-7) return;
  const u = x / d, v = y / d, b = a[k] * u + a[k + 1] * v, t = a[k + 1] * u - a[k] * v;
  a[k] = b * u * Math.abs(z) - t * v;
  a[k + 1] = b * v * Math.abs(z) + t * u;
  a[k + 2] = -b * d * Math.sign(z);
}
var color = new THREE13.Color();
var MOST = (L) => L.budget ?? (L.fine ? 15e4 : L.kind === "loop" ? 45e3 : L.kind === "shag" ? 5e4 : 7e4);
var hanging = (L) => L.kind === "hair" || !!L.swing?.rod;
var grouping = (L, R) => L.groupBy ?? (L.kind === "braid" ? 1 : Math.max(1, Math.sqrt(4 * Math.PI * R * R / (L.stitch * (L.row ?? L.stitch)) / MOST(L))));
function layersOf(carpet, R) {
  const L = carpet.layers[0];
  if (!L.chartSize || grouping(L, R) === 1) return carpet.layers;
  const [w, h] = L.chartSize;
  const span2 = Math.PI * R * 0.5;
  const field = Math.max(1, Math.sqrt(4 * Math.PI * R * R / (L.stitch ** 2 * 43e3)));
  const groupBy = Math.max(1, Math.sqrt(2 * w * h / (L.stitch ** 2 * 126e3)));
  if (span2 <= Math.max(w, h) * 0.5 + 0.015) return [{ ...L, groupBy }];
  const margin = Math.min(6e-3, field * L.stitch * 0.43);
  const region = [w * 0.5 + margin, h * 0.5 + margin];
  const chart2 = (x, y) => Math.abs(x) < region[0] && Math.abs(y) < region[1];
  return [{ ...L, groupBy, region, clip: chart2 }, { ...L, ground: R / L.stitch, groupBy: field, clip: (x, y) => !chart2(x, y) }];
}
function braided(L, R, light, grown) {
  const radius = L.stitch / 1.79, r = R + 0.48 * radius, turn = 2 * Math.PI * r / L.stitch;
  const repeats = 3, n = 36, step4 = radius * 6 * repeats / n, roots = [], points = [], colors = [];
  const point = (a) => [Math.sin(a) * Math.cos(turn * a), Math.cos(a), Math.sin(a) * Math.sin(turn * a)].map((x) => x * r);
  if (!grown) {
    let a = 0, p = point(a);
    points.push(p);
    while (a < Math.PI) {
      let da = step4 / r / Math.hypot(1, turn * Math.sin(a));
      for (let k = 0; k < 6; k++) {
        const q = point(a + da);
        da *= step4 / Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
      }
      a += da;
      p = point(a);
      points.push(p);
    }
    const count = Math.round((points.length - 1) / n), scale = (points.length - 1) / (count * n);
    const raw = points.splice(0);
    for (let i = 0; i <= count * n; i++) {
      const u = i * scale, j = Math.min(raw.length - 2, Math.floor(u));
      points.push(raw[j].map((v, k) => v + (raw[j + 1][k] - v) * (u - j)));
    }
    points.unshift(points[0].map((v, k) => 2 * v - points[1][k]));
    points.push(points.at(-1).map((v, k) => 2 * v - points.at(-2)[k]));
    for (let i = 0; i < count; i++) {
      const p2 = points[i * n];
      roots.push({ p: p2, n: p2.map((v) => v / r) });
      const band = Math.acos(Math.max(-1, Math.min(1, points[i * n + n / 2][1] / r))) * r / L.stitch;
      colors.push(L.wool[Math.floor(band * 0.8) % L.wool.length]);
    }
  }
  const pitch = points.length ? points.slice(2, -1).reduce((sum, p, i) => sum + Math.hypot(...p.map((v, k) => v - points[i + 1][k])), 0) / (points.length - 3) : step4;
  return [R, {
    preset: "braids",
    layout: "given",
    roots,
    segments: n + 2,
    length: pitch * (n + 2),
    radius,
    girth: 0,
    vary: 0,
    curl: 0,
    stiffness: 1,
    gravity: 0,
    inertia: 0,
    collide: false,
    touch: false,
    rod: false,
    auto: false,
    shadows: false,
    sleep: 0.2,
    shade: 0.28,
    color: (r2) => colors[r2.from],
    shape: (r2) => ({ path: (p, d, h) => {
      const q = points[n * r2.from + Math.round(d / h) + 1];
      return [q[0] - p.x, q[1] - p.y, q[2] - p.z, 1];
    } }),
    form: { repeats, kink: 0, lie: true, gloss: 0.09, comb: 0.68, bleach: 0, fuzz: 220, loft: 0.46, ...L.look, soft: 0.5, light, ball: R > 5 * step4 * (n + 2) ? R : 0 }
  }];
}
function plan(L0, real, fit2, light, grown) {
  if (L0.kind === "braid") return braided(L0, real, light, grown);
  const density = grouping(L0, real), R = real, zoom = fit2 ? fit2 / R : 1;
  if (L0.kind === "knot") {
    const knot = knotField(L0, {
      ball: R,
      pitch: L0.stitch * density,
      clip: L0.clip,
      region: L0.region,
      sample: (x, y, i) => L0.at(x, y, i, zoom * density),
      zoom,
      grown,
      light: light * (L0.light ?? 1)
    });
    if (L0.ground) {
      knot.radius = knot.spacing * 0.584;
      Object.assign(knot.form.gpu, { fuzz: 12, wisps: 2, ends: 3, bunches: 1, uneven: 0.062 });
    }
    return [R, { ...knot, auto: false, shadows: false }];
  }
  const L = { ...L0, at: (x, y, i) => L0.at(x * zoom, y * zoom, i, zoom * density, real), where: L0.where && ((x, y) => L0.where(x * zoom, y * zoom)), cut: L0.cut && ((x, y) => L0.cut(x * zoom, y * zoom, real)) };
  const loop2 = L.kind === "loop", long = L.kind === "shag", gap = L.stitch * density;
  if (L.paired) {
    const centres = grown ? [] : spread(R, gap, 0.34).map((n) => ({ n, p: n.map((v) => v * R) }));
    const pair = yarnPairs(centres, { ball: R, spacing: gap, layer: L, radius: L.fat * density });
    return [R, {
      preset: "shag",
      shadows: true,
      touch: false,
      shade: 1,
      auto: false,
      ...L.swing,
      ...pair,
      form: { light: light * (L.light ?? 1), ...L.look, gpu: { ball: R, guideTwist: true } }
    }];
  }
  let dots = grown ? [] : loop2 ? rows(R, gap, (L.row ?? L.stitch) * density) : spread(R, gap, L.fine ? 0.2 : L.shear ? 0.55 : 0.42), at2 = dots.map((p) => mapDye(p, R, L));
  if (L.where) {
    const keep = dots.map((_, i) => L.where(...at2[i]));
    dots = dots.filter((_, i) => keep[i]);
    at2 = at2.filter((_, i) => keep[i]);
  }
  const V3 = (L.fine ? 0.35 : L.even ?? 1) / density, dye = (r) => {
    const i = r.from, [x, y] = at2[i];
    return color.set(L.at(x, y, i)).clone().multiplyScalar(Math.exp(V3 * (0.13 * (rnd(i, 3, 1) - 0.5) + 0.11 * (rnd(i, 5, 33) - 0.5) + 0.12 * drift2(x / gap / 3.3, y / gap / 3.3, 34) + 0.08 * drift2(x / gap / 9, y / gap / 9, 35))));
  };
  const base = { layout: "given", roots: dots.map((p) => ({ p: p.map((v) => v * R), n: p })), colliders: [], shadows: !!L.sew, touch: false, rod: false, ...L.sew ? { cuts: "none" } : {}, maxStrands: 4e5, seed: 3, color: dye, auto: false };
  if (loop2) {
    const y = yarnOf(L.yarn), fat = (L.fat ?? 1.1) * y.mm / 1e3 * density, len = L.loop;
    const wide = 0.39 * len, ways = dots.map((p) => {
      const l = Math.hypot(p[0], p[2]) || 1, tw = (rnd(Math.round(p[0] * 9e3), Math.round(p[1] * 9e3), 8) - 0.5) * 1.9, e = [-p[2] / l, 0, p[0] / l], n = p, b = [n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0]];
      return e.map((v, k) => v * Math.cos(tw) + b[k] * Math.sin(tw));
    });
    return [R, {
      ...base,
      preset: "plush",
      style: "yarn",
      roots: dots.map((p, i) => ({ p: p.map((v, k) => v * R - 0.5 * wide * ways[i][k]), n: p, tan: ways[i] })),
      length: len,
      spacing: gap,
      radius: fat / 2,
      segments: 10,
      vary: 0,
      girth: 0.1,
      lean: 0,
      clump: 0,
      curl: 0,
      stiffness: 1,
      gravity: 0,
      lift: 1,
      touch: false,
      collide: false,
      inertia: 0,
      sleep: 0.2,
      shade: 0.9,
      form: { plies: y.plies, tpi: y.tpi, root: 1, tip: 1, cut: 0, lump: 0.12, kink: 0.08, hairs: [9, 26, 64], comb: 0.72, relief: 1.1, gloss: 0.07, fuzz: 110, loft: 0.5, frizz: 0.6, ...L.look, shells: 0.55, light: light * (L.light ?? 1), gpu: { ball: R } },
      shape: (r) => {
        const i = r.from, n = dots[i], e = ways[i], tall = 1 + 0.12 * (rnd(i, 4, 77) - 0.5);
        return { length: tall, path: (p, along) => {
          const t = along / (len * tall) + 0.05, a = 1.42 * (t < 0.3 ? 1 : t > 0.7 ? -1 : 1 - (t - 0.3) / 0.2);
          return [0, 1, 2].map((k) => e[k] * Math.cos(a) + n[k] * Math.sin(a)).concat(1);
        } };
      }
    }];
  }
  if (L.kind === "hair") return [R, { ...base, preset: "hair", spacing: gap, length: L.mm / 1e3, shade: 1, sleep: 2, ...L.swing, radius: L.swing.radius * density, thick: Math.max(4e-4, 3 * L.swing.radius) }];
  if (long) return [R, { ...base, shadows: true, preset: "shag", length: L.mm / 1e3, spacing: gap, radius: (L.fat ?? 145e-5) * density, lift: 0.62, clump: 0.35, shade: 1, sleep: 4, ...L.swing, form: { light: light * (L.light ?? 1), ...L.look, gpu: { ball: R } } }];
  const carving = L.carve && !grown ? new Float32Array(4 * dots.length) : null;
  const cut = cutPile(L.shear ? { ...L, full: L.full + 0.26 * Math.min(1, L.mm / 1e3 / R) } : L, R, light);
  if (cut.form.gpu.lock) cut.form.gpu.lock.unit = 1 / density;
  return [R, {
    ...base,
    ...cut,
    carving,
    spacing: gap,
    radius: cut.radius * density,
    layout: "given",
    roots: base.roots,
    shadows: base.shadows,
    touch: false,
    rod: false,
    inertia: 0,
    sleep: 0.4,
    ...L.finish,
    shape: (r, s) => {
      const i = r.from, [x, y] = at2[i], u = x / gap, v = y / gap;
      const scale = carving ? L.carve(x * zoom, y * zoom, carving, s * 4) : L.cut?.(x, y) ?? 1;
      if (carving) turnSlope(carving, s * 4, dots[i]);
      return { lay: (L.fine ? 0.18 + 0.08 * drift2(u / 9, v / 7, 61) : L.shear ? 0.042 + 0.031 * drift2(u / 3, v / 3, 61) : 0.012) + (L.fine ? 0.02 : 0.1) * rnd(i, 9, 22) ** 6, length: scale * (1 + (L.fine ? 0.2 : L.pairedCut ? 0.61 : carving ? 0.38 : 1) * (0.06 * drift2(u / 2.1, v / 2.1, 23) + 0.05 * drift2(u / 3.9, v / 3.4, 24) + 0.035 * (rnd(i, 7, 24) - 0.7))) };
    }
  }];
}
var OUTER = 1.1;
var tallest = (carpet, R) => Math.max(...carpet.layers.map((L) => hanging(L) ? L.mm / 1e3 * (L.kind === "hair" ? 1.05 : 0.95) : L.kind === "braid" ? L.mm / 1e3 : L.kind === "loop" ? 0.62 * L.loop : L.mm / 1e3 * (L.kind === "shag" ? 0.95 : 1.05)));
var sizeOf = (carpet, R) => {
  const h = 1 + tallest(carpet, R) / R;
  return { size: carpet.layers.some(hanging) ? 0.98 : OUTER / (carpet.layers[0].sew ? (1 + h) / 2 : h), pile: h };
};

// demo/floor.mjs
function loop(L) {
  const yarn = yarnOf(L.yarn), length4 = L.loop;
  return {
    preset: "plush",
    style: "yarn",
    spacing: L.stitch,
    across: L.row,
    length: length4,
    radius: L.fat * yarn.mm / 2e3,
    segments: 10,
    vary: 0,
    girth: 0.1,
    lean: 0,
    clump: 0,
    curl: 0,
    stiffness: 1,
    gravity: 0,
    lift: 1,
    collide: false,
    shade: 0.9,
    form: {
      plies: yarn.plies,
      tpi: yarn.tpi,
      root: 1,
      tip: 1,
      cut: 0,
      lump: 0.12,
      kink: 0.08,
      hairs: [9, 26, 64],
      comb: 0.72,
      relief: 1.1,
      gloss: 0.07,
      fuzz: 110,
      loft: 0.5,
      frizz: 0.6,
      ...L.look,
      shells: 0.55,
      light: L.light ?? 1,
      gpu: { ball: 0 }
    },
    shape: (root, i) => {
      const angle = (rnd(i, 3, 8) - 0.5) * 1.9, tall = 1 + 0.12 * (rnd(i, 4, 77) - 0.5);
      const x = Math.cos(angle), y = Math.sin(angle);
      return { length: tall, path: (_, along) => {
        const t = along / (length4 * tall) + 0.05, a = 1.42 * (t < 0.3 ? 1 : t > 0.7 ? -1 : 1 - (t - 0.3) / 0.2);
        return [x * Math.cos(a), y * Math.cos(a), Math.sin(a), 1];
      } };
    }
  };
}
function pile(L) {
  if (L.kind === "loop") return loop(L);
  if (L.kind === "shag") return {
    preset: "shag",
    length: L.mm / 1e3,
    spacing: L.stitch,
    radius: L.fat ?? 145e-5,
    segments: 8,
    lift: 0.62,
    clump: 0.35,
    shade: 1,
    ...L.swing,
    form: { light: L.light ?? 1, ...L.look, gpu: { ball: 0 } }
  };
  return { ...cutPile(L), ...L.finish };
}
function groupedCut(pile2, wider) {
  const g = pile2.form?.gpu;
  if (!g?.lock || !g.brush || !g.fibre) return;
  const scale = Math.min(4, wider);
  pile2.form = { ...pile2.form, gpu: {
    ...g,
    fibre: g.fibre * scale,
    brush: g.brush / scale,
    split: g.split / Math.sqrt(scale),
    lock: { ...g.lock, turn: g.lock.turn / scale, deep: g.lock.deep / scale }
  } };
}
function wovenBacking({ layers, backingRepeat: repeat }, mx, my, unit) {
  const n = 256, bytes = new Uint8Array(n * n * 4), c = new Color10();
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = i + n * j, x = ((i + 0.5) / n - 0.5) * repeat, y = ((j + 0.5) / n - 0.5) * repeat;
    const layer = layers.find((l) => l.where(x, y));
    c.set(layer.at(x, y, k)).multiplyScalar((layer.kind === "loop" ? 0.3 : 0.34) * (0.45 + 1.1 * rnd(k, 3, 7)));
    bytes[4 * k] = 255 * c.r;
    bytes[4 * k + 1] = 255 * c.g;
    bytes[4 * k + 2] = 255 * c.b;
    bytes[4 * k + 3] = 255;
  }
  const map = new DataTexture2(bytes, n, n);
  map.generateMipmaps = true;
  map.minFilter = LinearMipmapLinearFilter;
  map.magFilter = LinearFilter5;
  map.wrapS = map.wrapT = RepeatWrapping;
  map.needsUpdate = true;
  const cloth2 = new MeshStandardNodeMaterial2({ roughness: 1, polygonOffset: true, polygonOffsetUnits: -2 });
  const xy = vec23(positionWorld2.x, positionWorld2.z.negate()).div(unit).sub(vec23(mx, my));
  cloth2.colorNode = texture2(map, xy.div(repeat).add(0.5)).rgb;
  cloth2.addEventListener("dispose", () => map.dispose());
  return { material: cloth2 };
}
function carvedBacking(mx, my, unit, { width, depth, stitch, row, base }) {
  const count = (span2, pitch) => Math.min(1024, Math.max(1, Math.ceil(span2 / pitch)));
  const nx = count(width, stitch), ny = count(depth, row);
  const bytes = new Uint8ClampedArray(nx * ny * 4), gain = 0.68 * 255;
  const fill = new Color10(base);
  for (let i = 0; i < bytes.length; i += 4) {
    bytes[i] = gain * fill.r;
    bytes[i + 1] = gain * fill.g;
    bytes[i + 2] = gain * fill.b;
    bytes[i + 3] = 255;
  }
  const map = new DataTexture2(new Uint8Array(bytes.buffer), nx, ny);
  map.generateMipmaps = true;
  map.minFilter = LinearMipmapLinearFilter;
  map.magFilter = LinearFilter5;
  map.needsUpdate = true;
  const material = new MeshStandardNodeMaterial2({ roughness: 1, polygonOffset: true, polygonOffsetUnits: -1 });
  const xy = vec23(positionWorld2.x, positionWorld2.z.negate()).div(unit).sub(vec23(mx, my));
  material.colorNode = texture2(map, xy.div(vec23(width, depth)).add(0.5)).rgb;
  material.addEventListener("dispose", () => map.dispose());
  function stamp(x, y, color2, cover2) {
    const col = Math.min(nx - 1, Math.floor((x / width + 0.5) * nx)), row2 = Math.min(ny - 1, Math.floor((y / depth + 0.5) * ny));
    const i = 4 * (col + row2 * nx), light = gain * (1 - cover2);
    bytes[i] = light * color2.r;
    bytes[i + 1] = light * color2.g;
    bytes[i + 2] = light * color2.b;
  }
  return { material, stamp };
}
function materialFloor(scene, carpet, options, holder) {
  const parts = [];
  const backing = options.under != null ? true : carpet.backingRepeat ? (x, y, unit) => wovenBacking(carpet, x, y, unit) : carpet.layers[0].carve ? carvedBacking : true;
  function dispose() {
    for (const part of parts) part.dispose();
  }
  try {
    for (const L of carpet.layers) {
      const color2 = (x, y) => L.at(x, y, Math.imul(Math.round(2e4 * x), 7919) ^ Math.round(2e4 * y));
      parts.push(carpetLayer(
        scene,
        {
          ...pile(L),
          most: Math.floor(36e4 / carpet.layers.length),
          color: color2,
          ...L.under != null ? { under: L.under } : {},
          ...options
        },
        { where: L.where, trim: L.cut, carve: L.carve, backing: !parts.length && backing, group: groupedCut, holder }
      ));
    }
  } catch (error) {
    dispose();
    throw error;
  }
  if (parts.length === 1) return parts[0];
  const result = {
    parts,
    dispose,
    get complete() {
      return parts.every((p) => p.complete);
    },
    get notes() {
      return parts.flatMap((p, i) => p.notes.map((n) => "Layer " + (i + 1) + " \xB7 " + n));
    },
    get tiles() {
      return parts.flatMap((p) => p.tiles);
    },
    get strands() {
      return parts.reduce((n, p) => n + p.strands, 0);
    },
    get pileLighting() {
      return parts[0].pileLighting;
    },
    set pileLighting(v) {
      for (const p of parts) p.pileLighting = v;
    },
    get quality() {
      return parts[0].quality;
    },
    set quality(v) {
      for (const p of parts) p.quality = v;
    },
    get visible() {
      return parts[0].visible;
    },
    set visible(v) {
      for (const p of parts) p.visible = v;
    }
  };
  result.ready = Promise.all(parts.map((p) => p.ready)).then(() => result, (error) => {
    dispose();
    throw error;
  });
  return result;
}

// demo/portable.mjs
import { Vector3 as Vector313 } from "three/webgpu";

// src/persian.mjs
import * as THREE15 from "three/webgpu";

// src/persian-plan.mjs
import * as THREE14 from "three/webgpu";

// src/garden.mjs
var indigo = 1385542;
var madder = 11218984;
var wine = 7740970;
var ivory = 16769697;
var turquoise = 2525317;
var leaf = 6794640;
var ochre = 14914615;
var sky = 7978442;
var rose = 15759959;
var wrap = (x, w) => x - w * Math.floor(x / w + 0.5);
var circle = (x, y) => x * x + y * y;
var flower = (x, y, c, b, petals = 8) => {
  const q = circle(x, y);
  if (q > 1.08) return;
  if (q < 0.045) return ivory;
  if (q < 0.13) return indigo;
  const a = Math.atan2(y, x), r = 0.8 + 0.2 * Math.cos(a * petals);
  if (q < r * r) return q < 0.35 ? b : c;
};
function lattice(x, y, scale) {
  x /= scale;
  y /= scale;
  const i = Math.floor(x + 0.5), j = Math.floor(y + 0.5);
  x = Math.abs(x - i);
  y = Math.abs(y - j);
  const alt = i + j & 1;
  const small = flower(x * 4.35, y * 4.35, alt ? ivory : sky, alt ? rose : ochre, 6);
  if (small) return small;
  const ring = flower((x - 0.5) * 3.55, (y - 0.5) * 3.55, ochre, alt ? ivory : turquoise);
  if (ring) return ring;
  const arc = Math.hypot(x - 0.5, y), other = Math.hypot(x, y - 0.5);
  if (Math.abs(arc - 0.5) < 0.025 || Math.abs(other - 0.5) < 0.025) return ochre;
  const u = Math.min(x, y), v = Math.max(x, y);
  if (circle((u + v - 0.56) * 3.6, (u - v + 0.15) * 10) < 1) return alt ? turquoise : leaf;
  if (circle((u - 0.05) * 12, (v - 0.43) * 7) < 1) return alt ? ivory : rose;
  if (Math.abs(x - y) < 0.029 && x > 0.16) return wine;
  if (circle(x - 0.263, y - 0.263) < 43e-4) return ivory;
  return madder;
}
function rosette(x, y) {
  const r = Math.hypot(x, y), a = Math.atan2(y, x), p = Math.cos(a * 8), fine = Math.cos(a * 16);
  const edge = 0.86 + 0.106 * p + 0.03 * fine;
  if (r > edge + 0.055) return;
  if (r > edge + 0.024) return ivory;
  if (r > edge - 0.025) return indigo;
  if (r > edge - 0.068) return ochre;
  if (r < 0.34) return flower(x * 3.1, y * 3.1, rose, ivory) ?? indigo;
  if (r < 0.37) return sky;
  const t = wrap(a, Math.PI / 4), u = Math.cos(t) * r, v = Math.abs(Math.sin(t) * r);
  if (circle((u - 0.6) * 4.2, v * 7.7) < 1) return v < 0.022 ? indigo : u > 0.69 ? ivory : turquoise;
  if (Math.abs(v - 0.17 * Math.sin((u - 0.36) * 8.3)) < 0.028) return ivory;
  if (v > 0.15 && Math.abs(u - 0.54) < 0.055) return rose;
  return indigo;
}
function border(x, y, w, h) {
  const dx = w - Math.abs(x), dy = h - Math.abs(y), d = Math.min(dx, dy) / w;
  const along = dx < dy ? y : x, half = dx < dy ? h : w;
  if (d < 0.025) return indigo;
  if (d < 0.044 || d > 0.239) return ochre;
  if (d < 0.078 || d > 0.204) return Math.abs(wrap(along / w, 0.076)) < 0.021 ? indigo : ivory;
  if (d < 0.093 || d > 0.188) return wine;
  const a = wrap((along / half + 1) * Math.round(half / w * 5.4), 1);
  if (Math.abs(a) < 0.31) return flower(a * 3.35, (d - 0.14) * 21, ivory, rose, 6) ?? indigo;
  if (Math.abs(d - 0.14 - 0.017 * Math.cos(12.57 * a)) < 0.012) return turquoise;
  return indigo;
}
function garden({ width = 0.4, depth = 0.6, format = "rug", repeat = 0.23 } = {}) {
  if (format === "carpet") return (x, y) => lattice(x, y, repeat * 0.5);
  const w = width / 2, h = depth / 2;
  return (x, y) => {
    if (Math.abs(x) > 0.745 * w || Math.abs(y) > h - 0.255 * w) return border(x, y, w, h);
    x = Math.abs(x) / w;
    y = Math.abs(y) / w;
    const corner = rosette((x - 0.746) / 0.585, (y - h / w + 0.255) / 0.585);
    if (corner) return corner;
    const center = rosette(x / 0.558, y / 0.677);
    if (center) return center;
    if (x < 0.029 && y < 0.77) return ivory;
    const drop = flower(x / 0.156, (y - 0.82) / 0.18, indigo, turquoise);
    if (drop) return drop;
    return lattice(x, y, 0.442);
  };
}

// src/persian-plan.mjs
function plan2(o, grown = false) {
  const spec = knotSpec(o);
  const { surface, format = surface ? "carpet" : "rug", unit = 1, repeat = 0.23, most = 18e4 } = o;
  if (!["rug", "carpet"].includes(format)) throw RangeError("Choose rug or carpet");
  if (![unit, repeat].every((n) => Number.isFinite(n) && n > 0)) throw RangeError("Use a positive unit and repeat");
  if (!Number.isSafeInteger(most) || most < 2 || most > 4e5) throw RangeError("Use a budget of 2 to 400000 strand ends");
  let { width = 0.4, depth = 0.6 } = o, clip, center = [0, 0, 0];
  if (surface) {
    if (format !== "carpet" || !surface.isMesh) throw TypeError("Use carpet and a level floor mesh for surface");
    const { edges, height } = outline(surface, unit);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const [x, y] of edges) {
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    width = x1 - x0;
    depth = y1 - y0;
    center = [mx * unit, height + 8e-4 * unit, -my * unit];
    clip = (x, y) => inside(edges, x + mx, y + my);
  }
  if (![width, depth].every((n) => Number.isFinite(n) && n > 0 && n <= 1e3)) throw RangeError("Use positive dimensions in metres up to 1000 m");
  const columns2 = (p) => Math.max(1, Math.round(width / p)), rows2 = (p) => Math.max(1, Math.round(depth / p));
  const knots2 = columns2(spec.stitch) * rows2(spec.stitch);
  let pitch = Math.max(spec.stitch, Math.sqrt(2 * width * depth / most), 2 * Math.max(width, depth) / most);
  while (2 * columns2(pitch) * rows2(pitch) > most) pitch *= 1.005;
  const sample2 = o.dye ?? garden({ width, depth, format, repeat });
  const field = knotField(spec, { width, depth, pitch, sample: sample2, clip, grown, light: o.light });
  return { width, depth, center, knots: knots2, pitch, unit, format, field, spec };
}

// src/persian.mjs
function fringe(w, d, pitch, seed, silk) {
  const p = [], ink2 = [], tri = [], color2 = new THREE15.Color(silk ? 15322257 : 15062455);
  const turns = 8, sides = 5, n = Math.min(1600, Math.max(2, Math.round(w / pitch)));
  const gap = w / n, radius = gap * 0.174, len = Math.min(0.023, d * 0.055), dy = -6e-4;
  for (const sign of [-1, 1]) for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * gap - w / 2, phase = pick(i, sign, seed) * 6.28;
    const lean = len * (0.08 * Math.sin(i * 0.23) + 0.23 * (pick(i, sign, seed + 1) - 0.5));
    const l = len * (0.96 + 0.102 * Math.sin(i * 0.45) + 0.16 * (pick(i, sign, seed + 2) - 0.5));
    for (const side of [-1, 1]) {
      const start = p.length / 3, shade = 0.76 + 0.27 * pick(i, side, seed + 3);
      for (let j = 0; j <= turns; j++) {
        const t = j / turns, r = radius * (1 + 0.32 * t * t), a = 4 * Math.PI * t + phase;
        const mid = x + side * gap * (0.18 * Math.cos(a) + 0.135 * t) + lean * t * t;
        const h = dy + side * radius * Math.sin(a) + 65e-5 * Math.sin(Math.PI * t) - 125e-5 * t;
        for (let k = 0; k < sides; k++) {
          const theta = 2 * Math.PI * k / sides;
          p.push(mid + r * Math.cos(theta), h + r * Math.sin(theta), sign * (d / 2 + l * t - 5e-4));
          ink2.push(color2.r * shade, color2.g * shade, color2.b * shade);
          if (!j) continue;
          const b = start + j * sides + k, c = start + j * sides + (k + 1) % sides;
          if (sign > 0) tri.push(b - sides, c - sides, b, b, c - sides, c);
          else tri.push(b - sides, b, c - sides, b, c, c - sides);
        }
      }
    }
  }
  const g = new THREE15.BufferGeometry();
  g.userData.tuftWarp = { sides, count: turns + 1 };
  g.setAttribute("position", new THREE15.Float32BufferAttribute(p, 3));
  g.setAttribute("color", new THREE15.Float32BufferAttribute(ink2, 3));
  g.setIndex(tri);
  g.computeVertexNormals();
  const mesh = new THREE15.Mesh(g, new THREE15.MeshStandardMaterial({ vertexColors: true, roughness: silk ? 0.53 : 0.92 }));
  mesh.name = "Tuft \u2022 free warp ends";
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
function addPersian(scene, options = {}) {
  if (!scene?.isScene) throw TypeError("Expected a Three.js Scene");
  const { width, depth, center, pitch, unit, format, knots: knots2, field, spec } = plan2(options, !!options.grown);
  const { auto = true, shadows = true, room, quality, coverage, grown, surface, foundation = "cotton" } = options;
  if (!["cotton", "silk"].includes(foundation)) throw RangeError("Choose a cotton or silk foundation");
  const group = new THREE15.Group();
  group.name = "Tuft \u2022 Persian " + format;
  group.position.set(...center);
  group.scale.setScalar(unit);
  const base = new THREE15.Mesh(
    new THREE15.BoxGeometry(width, 25e-4, depth).translate(0, -125e-5, 0),
    new THREE15.MeshStandardMaterial({ color: 2627626, roughness: 1 })
  );
  base.receiveShadow = true;
  base.visible = !surface;
  group.add(base);
  let cloth2 = base;
  if (surface) {
    cloth2 = new THREE15.Mesh(surface.geometry, base.material);
    cloth2.matrixAutoUpdate = false;
    cloth2.receiveShadow = true;
    scene.updateMatrixWorld(true);
    cloth2.matrix.copy(scene.matrixWorld).invert().multiply(new THREE15.Matrix4().makeTranslation(0, unit * 8e-4, 0)).multiply(surface.matrixWorld);
    scene.add(cloth2);
  }
  const tassels = format === "rug" ? fringe(width, depth, spec.stitch, spec.seed, foundation === "silk") : null;
  if (tassels) group.add(tassels);
  scene.add(group);
  let strands, disposed = false;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    strands?.dispose();
    group.removeFromParent();
    cloth2.removeFromParent();
    base.geometry.dispose();
    base.material.dispose();
    tassels?.geometry.dispose();
    tassels?.material.dispose();
  };
  try {
    strands = addStrands(scene, { ...field, unit, auto, shadows, room, quality, pileLighting: options.pileLighting, coverage, grown, surface: base });
  } catch (err) {
    dispose();
    throw err;
  }
  const drawn = strands.stats.strands / 2;
  return {
    group,
    cloth: cloth2,
    strands,
    fringe: tassels,
    format,
    foundation,
    width,
    depth,
    drawn,
    get pileLighting() {
      return strands.pileLighting;
    },
    set pileLighting(v) {
      strands.pileLighting = v;
    },
    pitch,
    requestedPitch: spec.stitch,
    grouped: pitch > spec.stitch,
    knots: surface ? null : knots2,
    dispose
  };
}

// demo/orb.mjs
import * as THREE17 from "three/webgpu";
import { normalView, float as float8, vec4 as vec45, positionGeometry as positionGeometry4, attribute as attribute3, uv as uv2, texture as texture4, vec2 as vec24, vec3 as vec36, atan, asin, acos, length as length3, max as max3, mix as mix6, step as step2, smoothstep as smoothstep6 } from "three/tsl";

// demo/needle.mjs
import * as THREE16 from "three/webgpu";
import { attribute as attribute2, vec3 as vec35, float as float7, mix as mix5, smoothstep as smoothstep5, dot as dot5, reflectVector, modelWorldMatrix as modelWorldMatrix2, texture as texture3, uv, uniform as uniform6, roughness } from "three/tsl";

// demo/stitches.mjs
var clamp4 = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
var ease2 = (a, b, x) => {
  const t = clamp4((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var sewOrder = (key) => Array.from(key, (_, i) => i).sort((a, b) => key[a] - key[b] || a - b);
var MOVE = 0.12;
var OUT = 0.44;
var SNIP = 0.6;
var LEFT = 0.8;
var HOLD = 0.5;
function stroke(t) {
  const back2 = ease2(SNIP, 1, t);
  return {
    along: ease2(0, MOVE, t),
    // Share of the way out, needle and scissors.
    needle: ease2(MOVE * 0.8, OUT, t) * (1 - back2),
    blades: ease2(MOVE * 0.8 + 0.05, OUT + 0.03, t) * (1 - back2),
    open: ease2(0.26, 0.44, t) * (1 - ease2(HOLD + 0.02, SNIP, t)),
    // Until the snip the yarn rides out with the needle. After it, it stays where it is.
    yarn: t < SNIP ? ease2(MOVE * 0.8, OUT, t) : 1,
    // The cloth goes out with the needle, and settles as it is drawn back.
    push: ease2(MOVE, 0.3, t) * (1 - 0.3 * ease2(0.36, OUT, t)) * (1 - ease2(SNIP, 0.92, t)),
    left: t >= LEFT
  };
}
var pace = (facing) => 7 + 393 * (1 - ease2(-0.12, 0.12, facing));
var pickUp = (s) => 0.3 + 0.7 * ease2(1.5, 5, s);
var hop = (metres, stitch, facing) => metres < 3 * stitch ? 0 : Math.min(0.5, 0.12 + metres / 0.5) * ease2(-0.12, 0.12, facing);
function heading(spot2, order, k, n = 4) {
  const at2 = spot2[order[Math.min(k, order.length - 1)]], to = [0, 0, 0];
  for (let j = Math.max(1, k - n); j <= Math.min(order.length - 1, k + n); j++) {
    const a = spot2[order[j - 1]], b = spot2[order[j]], d = b.map((v, i) => v - a[i]);
    if (Math.hypot(...d) < 0.12) d.forEach((v, i) => {
      to[i] += v;
    });
  }
  const out = to.reduce((s, v, i) => s + v * at2[i], 0), flat2 = to.map((v, i) => v - out * at2[i]), l = Math.hypot(...flat2);
  return l > 1e-6 ? flat2.map((v) => v / l) : [at2[2], 0, -at2[0]];
}
function opening(spot2, order, good, stitch = 0.027, { to = [-0.46, 0.2, 0.865], way: going = [1, 0, 0] } = {}, eye = [0, 0, 1]) {
  const dot7 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], near = order.map((i, k) => [k, spot2[i]]).filter(([, p]) => dot7(p, to) > 0.9);
  let best = -1, least = 1e9;
  for (const [k, p] of near) {
    const d = Math.hypot(p[0] - to[0], p[1] - to[1], p[2] - to[2]);
    if (d > 0.14 || good && !good(order[k]) || dot7(heading(spot2, order, k), going) < 0.5) continue;
    const up = dot7(p, eye), way = eye.map((v, i) => v - up * p[i]), l = Math.hypot(...way) || 1;
    let hidden = 0;
    for (const [j, q] of near) if (j < k) {
      const o = q.map((v, i) => v - p[i]), along = dot7(o, way) / l, off = Math.sqrt(Math.max(0, dot7(o, o) - along * along));
      if (along > -0.2 * stitch && along < 5 * stitch) hidden += Math.max(0, 1 - off / (2.6 * stitch));
    }
    const cost = 4 * d + hidden;
    if (cost < least) {
      least = cost;
      best = k;
    }
  }
  return best >= 0 ? best : good ? opening(spot2, order, null, stitch, { to, way: going }, eye) : Math.round(order.length * 0.4);
}

// demo/needle.mjs
var TIP = 25;
var EYE = 18.6;
var MOUTH = 19.6;
var IN = TIP + 4;
var WIDE = 2.3;
var WALL = 0.42;
var PIVOT = 11;
var clamp5 = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
var ease3 = (a, b, x) => {
  const t = clamp5((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var geometry = (P, N2, S, I, U2) => {
  const g = new THREE16.BufferGeometry();
  g.setAttribute("position", new THREE16.Float32BufferAttribute(P, 3));
  g.setAttribute("shade", new THREE16.Float32BufferAttribute(S, 1));
  if (U2) g.setAttribute("uv", new THREE16.Float32BufferAttribute(U2, 2));
  g.setIndex(I);
  if (N2) g.setAttribute("normal", new THREE16.Float32BufferAttribute(N2, 3));
  else g.computeVertexNormals();
  return g;
};
var Lighting = class extends THREE16.PhysicalLightingModel {
  constructor(m) {
    super();
    this.m = m;
  }
  direct(input, builder) {
    const { room } = this.m.strand, lightColor = room ? room.light(input) : input.lightColor;
    super.direct({ ...input, lightColor: lightColor.mul(this.m.shade) }, builder);
  }
  indirect(builder) {
    super.indirect(builder);
    const { reflectedLight } = builder.context, { room } = this.m.strand, dim = room ? this.m.shade.mul(room.ambient) : this.m.shade;
    reflectedLight.indirectDiffuse.mulAssign(dim);
    reflectedLight.indirectSpecular.mulAssign(dim);
  }
  // An even sky, as in the gallery, has nothing in it to mirror, and steel is nothing but its reflections. Give the sky some shape:
  // a large soft light up on the left, pale walls with dark gaps between, and the ball the needle stands in.
  indirectRadiance(sky2, builder) {
    const { steel } = this.m;
    if (!steel) return super.indirectRadiance(sky2, builder);
    const out = modelWorldMatrix2.mul(vec35(0, 0, 1).toVec4(0)).xyz.normalize(), down = dot5(reflectVector, out), r = reflectVector.sub(out.mul(down.mul(0.82))).normalize();
    const bands = r.x.mul(3.7).add(r.y.mul(3.1)).add(r.z.mul(1.4)).add(0.9).sin(), wall = mix5(float7(0.13), float7(1), smoothstep5(-0.25, 0.85, bands));
    const box = smoothstep5(0.7, 0.93, dot5(r, vec35(-0.62, 0.62, 0.48))).mul(2.2).add(smoothstep5(0.85, 0.97, dot5(r, vec35(0.72, -0.42, 0.56))).mul(1.7));
    const ball = mix5(steel.cloth, steel.pile, smoothstep5(-0.1, 0.45, r.y)).mul(smoothstep5(-0.7, 0.6, bands).mul(0.8).add(0.2));
    const seen = mix5(vec35(wall.add(box)), ball, smoothstep5(-0.35, 0.15, down).oneMinus().mul(0.5));
    builder.context.radiance.addAssign(sky2(r, roughness).mul(seen).mul(1.9));
  }
};
var Lit = class extends THREE16.MeshStandardNodeMaterial {
  static get type() {
    return "TuftGunMaterial";
  }
  constructor(o, room, steel) {
    super(o);
    this.strand = {};
    this.shade = attribute2("shade", "float");
    this.steel = steel;
    if (room) this.strand.room = room(this);
  }
  setupLightingModel() {
    return new Lighting(this);
  }
};
function quill() {
  const P = [], S = [], U2 = [], I = [], rings = 64, arc = 22, mm = (j) => 28 * (j / rings) ** 1.6, side = [];
  for (const inner of [0, 1]) {
    const first = P.length / 3;
    for (let j = 0; j <= rings; j++) {
      const s = mm(j), R = WIDE * (0.5 + 0.5 * ease3(-3, 9.5, s)), cut = R * (-1 + 1.74 * clamp5(s / 10.5) ** 0.86), A2 = Math.acos(clamp5(-cut / R, -1, 1)), r = R - inner * Math.min(WALL, 0.12 + s * 0.12);
      for (let i = 0; i <= arc; i++) {
        const a = (2 * i / arc - 1) * A2;
        P.push(-WIDE + R - r * Math.cos(a), r * Math.sin(a), TIP - s);
        U2.push(r * a, s);
        S.push(inner ? 0.2 + 0.42 * Math.min(1, Math.abs(a) / 2.3) ** 2 + 0.38 * (1 - ease3(1, 9, s)) : 1);
      }
    }
    side.push(first);
    for (let j = 0; j < rings; j++) for (let i = 0; i < arc; i++) {
      const a = first + j * (arc + 1) + i, b = a + arc + 1;
      inner ? I.push(a, a + 1, b, a + 1, b + 1, b) : I.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  for (const i of [0, arc]) for (let j = 0; j < rings; j++) {
    const c = [side[0] + j * (arc + 1) + i, side[1] + j * (arc + 1) + i, side[0] + (j + 1) * (arc + 1) + i, side[1] + (j + 1) * (arc + 1) + i], n = P.length / 3;
    for (const k of c) {
      P.push(P[3 * k], P[3 * k + 1], P[3 * k + 2]);
      U2.push(9, U2[2 * k + 1]);
      S.push(1);
    }
    i ? I.push(n, n + 2, n + 1, n + 1, n + 2, n + 3) : I.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
  }
  return geometry(P, null, S, I, U2);
}
function plate(outline2, x, thick, shade = 1) {
  const P = [], S = [], I = [], tri = THREE16.ShapeUtils.triangulateShape(outline2.map((p) => new THREE16.Vector2(...p)), []), n = outline2.length;
  for (const h of [0, 1]) {
    for (const [y, z] of outline2) {
      P.push(x + h * thick, y, z);
      S.push(shade);
    }
    for (const [a, b, c] of tri) h ? I.push(a + n, b + n, c + n) : I.push(a, c, b);
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, k = P.length / 3;
    for (const [q, h] of [[i, 0], [j, 0], [i, 1], [j, 1]]) {
      P.push(x + h * thick, ...outline2[q]);
      S.push(shade);
    }
    I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
  }
  const g = geometry(P, null, S, I), N2 = g.attributes.normal;
  for (let i = 0; i < 2 * n; i++) {
    const v = new THREE16.Vector3(i < n ? -1 : 1, 0.42 * P[3 * i + 1], 0.03 * (P[3 * i + 2] - 4)).normalize();
    N2.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
function plied(path, { radius, plies, pitch, fuzz }) {
  const P = [], S = [], U2 = [], I = [], curve = new THREE16.CatmullRomCurve3(path.map((p) => new THREE16.Vector3(...p)), false, "centripetal"), long = curve.getLength(), n = Math.ceil(long / 0.32), round = 9;
  const frames = [];
  let e = new THREE16.Vector3(0, 1, 0);
  for (let j = 0; j <= n; j++) {
    const t = curve.getTangentAt(j / n);
    e = e.clone().addScaledVector(t, -e.dot(t)).normalize();
    frames.push([curve.getPointAt(j / n), e, new THREE16.Vector3().crossVectors(t, e), t]);
  }
  const put = (j, x, y) => {
    const [p, a, b] = frames[j];
    return [p.x + a.x * x + b.x * y, p.y + a.y * x + b.y * y, p.z + a.z * x + b.z * y];
  }, ply = radius * 0.53, off = radius * 0.5;
  for (let k = 0; k < plies; k++) {
    const first = P.length / 3;
    for (let j = 0; j <= n; j++) {
      const w = 2 * Math.PI * (k / plies + j / n * long / pitch), end = Math.min(j, n - j), r = ply * (1 + 0.07 * Math.sin(j * 0.9 + k * 2) + 0.05 * Math.sin(j * 0.37 + k));
      for (let i = 0; i <= round; i++) {
        const a = 2 * Math.PI * i / round + w, q = [off * Math.cos(w) + r * Math.cos(a), off * Math.sin(w) + r * Math.sin(a)];
        P.push(...put(j, ...q));
        S.push(0.3 + 0.7 * ease3(0.45, 1, Math.hypot(...q) / radius));
        U2.push(i / round + j / n * long * 0.22, j / n * long / 9 + k * 0.37);
      }
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < round; i++) {
      const a = first + j * (round + 1) + i, b = a + round + 1;
      I.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  let seed = 7;
  const rnd3 = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let f = 0; f < long * fuzz; f++) {
    let j = Math.floor(rnd3() * (n - 6)), a = 2 * Math.PI * rnd3(), r = radius * 0.85;
    const first = P.length / 3, turn = (rnd3() - 0.5) * 1.6, rise = 0.35 + 1.5 * rnd3() ** 2, run = 1 + Math.floor(4 * rnd3());
    for (let s = 0; s < 4; s++) {
      for (const w of [-0.018, 0.018]) P.push(...put(j, r * Math.cos(a + w / r), r * Math.sin(a + w / r))), S.push(1), U2.push(0.3, 0.3);
      if (s) {
        const q = first + 2 * s;
        I.push(q - 2, q - 1, q, q - 1, q + 1, q, q - 2, q, q - 1, q - 1, q, q + 1);
      }
      j = Math.min(n, j + run);
      a += turn * 0.3;
      r += radius * rise * 0.24;
    }
  }
  return geometry(P, null, S, I, U2);
}
function streaks() {
  const w = 64, h = 128, d = new Uint8Array(4 * w * h);
  for (let x = 0; x < w; x++) {
    let v = 0.8;
    for (let y = 0; y < h; y++) {
      v += 0.35 * (Math.abs(Math.sin(x * 127.1 + Math.floor(y / 9) * 311.7) * 43758.5) % 1 - 0.5);
      v += (0.82 - v) * 0.3;
      d.set([255 * clamp5(v), 255 * clamp5(v), 255 * clamp5(v), 255], 4 * ((x + y) % w + y * w));
    }
  }
  const t = new THREE16.DataTexture(d, w, h);
  t.wrapS = t.wrapT = THREE16.RepeatWrapping;
  t.magFilter = THREE16.LinearFilter;
  t.minFilter = THREE16.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}
var FACES = [[2, 1, -1, -1], [2, 1, 1, -1], [0, 2, 1, 1], [0, 2, 1, -1], [0, 1, 1, -1], [0, 1, -1, -1]];
function weaveAt(p, face, turns) {
  const major = Math.abs(p[face >> 1]), [u, v, du, dv] = FACES[face], even = (x) => Math.atan(x / major) * 4 / Math.PI;
  return [(even(p[u]) * du + 1) / 2 * turns, (1 - even(p[v]) * dv) / 2 * turns];
}
var faceOf = (p) => {
  const a = p.map(Math.abs), k = a[0] >= a[1] && a[0] >= a[2] ? 0 : a[1] >= a[2] ? 1 : 2;
  return 2 * k + (p[k] < 0 ? 1 : 0);
};
var egg = (a) => 1 + 0.42 * Math.max(0, Math.cos(a)) ** 6;
var RINGS = 26;
var ROUND = 48;
var REACH = 11;
function tuftingNeedle({ group, cloth: cloth2, size, R, spot: spot2, order, color: color2, yarn, room }) {
  const frame = new THREE16.Group(), rig = new THREE16.Group(), mm = size / R / 1e3, dye = uniform6(new THREE16.Color()), under = uniform6(new THREE16.Color("#a9a49a"));
  frame.name = "Tufting needle";
  frame.scale.setScalar(mm);
  frame.add(rig);
  group.add(frame);
  const metal = (color3, roughness2) => new Lit({ color: color3, metalness: 1, roughness: roughness2, side: THREE16.DoubleSide }, room, { cloth: under, pile: dye.mul(0.45) });
  const steel = metal("#dcdddd", 0.2), ground = metal("#c3c8cc", 0.26);
  const at2 = uv();
  steel.maskNode = at2.x.div(0.95).pow(2).add(at2.y.sub(TIP - EYE).div(1.7).pow(2)).greaterThan(1);
  const grain2 = streaks(), wool3 = new Lit({ roughness: 1, metalness: 0, side: THREE16.DoubleSide }, room);
  wool3.colorNode = dye.mul(texture3(grain2, uv()).r.mul(0.8).add(0.12));
  const meshes = [], add = (g, m, parent) => {
    const o = new THREE16.Mesh(g, m);
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    parent.add(o);
    meshes.push(o);
    return o;
  };
  add(quill(), steel, rig);
  const scissors = new THREE16.Group(), jaws = [];
  frame.add(scissors);
  for (const k of [-1, 1]) {
    const x = k < 0 ? 1.28 : 1.62;
    add(plate([[-1.25 * k, -32], [1.05 * k, -32], [1.05 * k, PIVOT + 0.6], [-0.9 * k, PIVOT + 0.6]].map(([y, z]) => [y, z]), x, 0.3, 0.8), ground, scissors);
    const jaw = new THREE16.Group();
    jaw.position.z = PIVOT;
    scissors.add(jaw);
    jaws.push(jaw);
    const h = MOUTH - PIVOT;
    add(plate([[-0.35 * k, -1], [1.15 * k, -1], [1.2 * k, h * 0.35], [0.75 * k, h * 0.8], [0.05 * k, h], [-0.32 * k, h * 0.93]], x, 0.3), ground, jaw);
  }
  const r = yarn.radius, strand = add(plied([[-WIDE - r, 0, -6], [-WIDE - r, 0, 4], [-WIDE - r - 0.15, 0, 12], [-WIDE - r + 0.1, 0, EYE - 1.6], [-1.4, 0, EYE + 0.15], [0.6, 0, EYE + 0.35], [2.4, 0, EYE - 0.9], [3.25, 0.1, EYE - 4], [3.35, 0.2, 10], [3.1, 0.1, 4], [2.95, 0, 1.2], [2.7, 0, -6]], { radius: r, plies: yarn.plies, pitch: 25.4 / yarn.tpi, fuzz: 7 }), wool3, frame);
  const bump = new THREE16.BufferGeometry(), count = RINGS * (ROUND + 1), place2 = {};
  for (const [name, n] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3], ["shade", 1]]) bump.setAttribute(name, place2[name] = new THREE16.BufferAttribute(new Float32Array(count * n), n).setUsage(THREE16.DynamicDrawUsage));
  const I = [];
  for (let j = 0; j < RINGS - 1; j++) for (let i = 0; i < ROUND; i++) {
    const a = j * (ROUND + 1) + i, b = a + ROUND + 1;
    I.push(a, b, a + 1, a + 1, b, b + 1);
  }
  bump.setIndex(I);
  const raised = add(bump, cloth2, group), dark = new THREE16.MeshBasicNodeMaterial({ color: "#0d0a09" }), hole = new THREE16.Mesh(new THREE16.CircleGeometry(1, 48), dark), rim = hole.geometry.attributes.position;
  frame.add(hole);
  for (let i = 1; i < rim.count; i++) {
    const a = Math.atan2(rim.getY(i), rim.getX(i));
    rim.setXY(i, egg(a) * Math.cos(a), egg(a) * Math.sin(a));
  }
  const X2 = new THREE16.Vector3(), Y2 = new THREE16.Vector3(), Z = new THREE16.Vector3(), T = new THREE16.Vector3(), M = new THREE16.Matrix4(), turns = Math.PI / 2 * R / 11e-4 / 8, shade = new THREE16.Color();
  const from = new THREE16.Vector3(), facing = new THREE16.Vector3();
  function stand(k, along) {
    const i = order[k], before = order[Math.max(0, k - 1)];
    Z.fromArray(spot2[i]);
    from.fromArray(spot2[before]);
    Z.lerpVectors(from, Z.clone(), along).normalize();
    const way = (v) => {
      T.fromArray(v);
      T.y -= 1.5;
      return T.addScaledVector(Z, -T.dot(Z)).normalize();
    };
    facing.copy(way(heading(spot2, order, k)));
    if (k) facing.lerp(way(heading(spot2, order, k - 1)), 1 - along);
    X2.copy(facing).addScaledVector(Z, -facing.dot(Z)).normalize();
    Y2.crossVectors(Z, X2);
    frame.quaternion.setFromRotationMatrix(M.makeBasis(X2, Y2, Z));
    frame.position.copy(Z).multiplyScalar(size);
    color2(i, shade);
    dye.value.copy(shade);
  }
  function lift(high, wide) {
    const P = place2.position.array, N2 = place2.normal.array, U2 = place2.uv.array, C2 = place2.color.array, S = place2.shade.array, face = faceOf(Z.toArray()), q = [0, 0, 0], d = R * 1e3;
    for (let j = 0; j < RINGS; j++) {
      const t = j / (RINGS - 1), r0 = (j ? 0 : -0.12) + (REACH - wide) * t ** 1.7, w = Math.max(0, r0) / (REACH - wide), f = (1 - w) ** 4 * (1 + 2.4 * w), slope = -high / (REACH - wide) * (4 * (1 - w) ** 3 * (1 + 2.4 * w) - 2.4 * (1 - w) ** 4), h = j ? high * f : high - 1.2;
      const lit = j ? 0.3 + 0.7 * ease3(-0.3, 4.2, r0) : 0.12, held = 1 - (1 - lit) * Math.min(1, high / 1.2);
      for (let i = 0; i <= ROUND; i++) {
        const a = 2 * Math.PI * i / ROUND, x = Math.cos(a), y = Math.sin(a), k = j * (ROUND + 1) + i, r2 = wide + r0 + wide * (egg(a) - 1) * (1 - w) ** 3, c = Math.cos(r2 / d), s = Math.sin(r2 / d);
        for (let e = 0; e < 3; e++) {
          const o = X2.getComponent(e) * x + Y2.getComponent(e) * y;
          q[e] = Z.getComponent(e) * c + o * s;
          P[3 * k + e] = q[e] * (size + h * mm);
          N2[3 * k + e] = q[e] - slope * o;
        }
        const l = Math.hypot(N2[3 * k], N2[3 * k + 1], N2[3 * k + 2]);
        N2[3 * k] /= l;
        N2[3 * k + 1] /= l;
        N2[3 * k + 2] /= l;
        const [u, v] = weaveAt(q, face, turns);
        U2[2 * k] = u;
        U2[2 * k + 1] = v;
        C2[3 * k] = 0.2 * shade.r;
        C2[3 * k + 1] = 0.2 * shade.g;
        C2[3 * k + 2] = 0.2 * shade.b;
        S[k] = held;
      }
    }
    for (const k in place2) place2[k].needsUpdate = true;
  }
  return {
    frame,
    // Stitch k, this far through it.
    pose(k, t) {
      const on = frame.visible = raised.visible = k < order.length;
      if (!on) return;
      const s = stroke(t), out = (v) => -IN * (1 - v);
      stand(k, s.along);
      rig.position.z = out(s.needle);
      scissors.position.z = out(s.blades);
      strand.position.z = out(s.yarn);
      strand.visible = !s.left;
      jaws[0].rotation.x = 0.2 * s.open;
      jaws[1].rotation.x = -0.2 * s.open;
      const wide = 2.5 * ease3(IN - TIP, IN + 3 - 10, IN * s.needle) + 0.02;
      hole.visible = wide > 0.1;
      hole.scale.setScalar(wide);
      hole.position.z = 0.12;
      raised.visible = s.push > 4e-3;
      if (raised.visible) lift(2.7 * s.push, wide);
    },
    dispose() {
      for (const m of meshes) m.geometry.dispose();
      hole.geometry.dispose();
      for (const m of [steel, ground, wool3, dark]) m.dispose();
      grain2.dispose();
      frame.removeFromParent();
      raised.removeFromParent();
    }
  };
}

// demo/orb.mjs
var woven = null;
function weave() {
  if (woven) return woven;
  const n = 256, k = n / 8, make = (f) => {
    const pixels = new Uint8ClampedArray(n * n * 4);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = Math.floor(x / k), j = Math.floor(y / k), u = (x + 0.5) / k - i - 0.5, v = (y + 0.5) / k - j - 0.5, up = (i + j) % 2, [across, along] = up ? [u, v] : [v, u], edge = Math.max(0, 1 - (across / 0.47) ** 2), high = Math.sqrt(edge) * (0.55 + 0.45 * Math.cos(along * Math.PI)), id = up ? i : j + 31, tone = 0.93 + 0.1 * rnd(id, up, 3) + 0.07 * (rnd(Math.floor((along + 4) * 9 + across * 5), id, 4) - 0.5);
      pixels.set(f(high, tone), 4 * ((n - 1 - y) * n + x));
    }
    const t = new THREE17.DataTexture(new Uint8Array(pixels.buffer), n, n);
    t.generateMipmaps = true;
    t.minFilter = THREE17.LinearMipmapLinearFilter;
    t.magFilter = THREE17.LinearFilter;
    t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE17.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  };
  const map = make((h, t) => {
    const v = Math.min(1, (0.3 + 0.7 * h) * t) * 255;
    return [v, v * 0.985, v * 0.95, 255];
  });
  map.colorSpace = THREE17.SRGBColorSpace;
  return woven = { map, bumpMap: make((h) => [255 * h, 255 * h, 255 * h, 255]) };
}
function cloth(size, R, carpet) {
  const g = new THREE17.BoxGeometry(2, 2, 2, 28, 28, 28), P = g.attributes.position, U2 = g.attributes.uv, N2 = g.attributes.normal, tint = new Float32Array(3 * P.count), turns = Math.PI / 2 * R / 11e-4 / 8, v = new THREE17.Vector3(), q = new THREE17.Color(), even = (x) => Math.tan(x * Math.PI / 4), zoom = carpet.fit ? carpet.R / R : 1;
  for (let i = 0; i < P.count; i++) {
    v.fromBufferAttribute(P, i);
    const n = [N2.getX(i), N2.getY(i), N2.getZ(i)];
    v.set(n[0] ? v.x : even(v.x), n[1] ? v.y : even(v.y), n[2] ? v.z : even(v.z)).normalize();
    P.setXYZ(i, v.x * size, v.y * size, v.z * size);
    N2.setXYZ(i, v.x, v.y, v.z);
    U2.setXY(i, U2.getX(i) * turns, U2.getY(i) * turns);
    const at2 = mapDye(v.toArray(), R, carpet.layers[0]).map((q2) => q2 * zoom), L = carpet.layers.find((l) => !l.where || l.where(...at2)) ?? carpet.layers[0];
    q.set(L.at(...at2, 0, zoom, R));
    const dim = carpet.under ?? (L.fine ? 0.06 : L.kind === "loop" ? 0.55 : 0.2), bare = L.kind === "loop" || L.kind === "shag" ? 0.2 : 0;
    tint.set([q.r, q.g, q.b].map((c) => dim * (bare + (1 - bare) * c) + 4e-3), 3 * i);
  }
  g.setAttribute("color", new THREE17.BufferAttribute(tint, 3));
  if (carpet.layers[0].sew) g.setAttribute("shade", new THREE17.BufferAttribute(new Float32Array(P.count).fill(1), 1));
  return g;
}
var WIDE2 = 512;
var TALL = 256;
function bareCloth(material, L, R) {
  const done = new THREE17.DataTexture(new Uint8Array(WIDE2 * TALL), WIDE2, TALL, THREE17.RedFormat);
  done.wrapS = THREE17.RepeatWrapping;
  done.minFilter = done.magFilter = THREE17.LinearFilter;
  done.needsUpdate = true;
  const n = 512, ink2 = new Uint8Array(n * n), far = 0.5 * Math.PI * R, px = 2 * far / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * px - far, y = (j + 0.5) * px - far, e = px, v = L.edge(x, y), g = Math.hypot(L.edge(x + e, y) - v, L.edge(x, y + e) - v) / e || 1, d = Math.abs(v) / g, w = 11e-4 * (1 + 0.25 * drift2(x / 6e-3, y / 6e-3, 12));
    ink2[j * n + i] = 255 * Math.max(0, Math.min(1, (w - d) / px + 0.5)) * (0.86 + 0.14 * drift2(x / 11e-4, y / 11e-4, 13));
  }
  const line2 = new THREE17.DataTexture(ink2, n, n, THREE17.RedFormat);
  line2.minFilter = line2.magFilter = THREE17.LinearFilter;
  line2.needsUpdate = true;
  const p = positionGeometry4.normalize(), round = vec24(atan(p.x, p.z).div(2 * Math.PI).add(0.5), asin(p.y.clamp(-1, 1)).div(Math.PI).add(0.5)), a = acos(p.z.clamp(-1, 1)), across = p.xy.div(max3(length3(p.xy), 1e-4)).mul(a.div(Math.PI)).add(0.5);
  const sewn = smoothstep6(0.25, 0.75, texture4(done, round).r), pen = texture4(line2, across).r.mul(step2(0, p.z));
  material.vertexColors = false;
  material.envMapIntensity = 0.8;
  material.colorNode = texture4(material.map, uv2()).rgb.mul(mix6(mix6(vec36(0.86, 0.85, 0.82), vec36(0.035, 0.035, 0.05), pen), attribute3("color", "vec3"), sewn));
  return { done, dispose() {
    done.dispose();
    line2.dispose();
  } };
}
function sewing(groom, material, L, R, { group, size, room }) {
  const cloth2 = bareCloth(material, L, R), spot2 = groom.roots.map((r) => r.p.map((v) => v / R)), order = sewOrder(spot2.map((p) => L.sew(...flat(p, R), Math.asin(Math.max(-1, Math.min(1, p[1]))) * R, Math.atan2(p[0], p[2]) / 2 / Math.PI))), data = cloth2.done.image.data;
  const y = yarnOf(L.yarn), needle = tuftingNeedle({ group, cloth: material, size, R, spot: spot2, order, room, color: (i, c) => c.set(L.at(...flat(spot2[i], R), i, 1, R)), yarn: { radius: Math.min(1.15, y.mm / 2), plies: y.plies, tpi: y.tpi } });
  let at2 = 0, k = 0, t = HOLD, rest = 0, run = 0;
  const eye = new THREE17.Vector3();
  const mark = (i, v) => {
    const [x, y2, z] = spot2[i], u = (Math.atan2(x, z) / 2 / Math.PI + 0.5) * WIDE2, w = (Math.asin(Math.max(-1, Math.min(1, y2))) / Math.PI + 0.5) * TALL, r = Math.max(2.2, 1.35 * L.stitch * TALL / Math.PI / R), flat_ = Math.max(0.02, Math.sqrt(1 - y2 * y2)), wide = Math.min(WIDE2 / 2, r / flat_);
    for (let b = Math.max(0, Math.ceil(w - r - 0.5)); b <= Math.min(TALL - 1, Math.floor(w + r - 0.5)); b++) for (let a = Math.ceil(u - wide - 0.5); a <= Math.floor(u + wide - 0.5); a++) {
      const k2 = b * WIDE2 + (a + WIDE2) % WIDE2, d = Math.hypot((a + 0.5 - u) * flat_, b + 0.5 - w) / r;
      data[k2] = Math.max(data[k2], v * Math.min(1, Math.max(0, 3.2 * (1 - d))));
    }
  };
  const fill = (n) => {
    if (n === at2) return;
    if (n < at2) {
      data.fill(0);
      for (let k2 = n; k2 < at2; k2++) groom.keep(order[k2], 0);
      for (let k2 = 0; k2 < n; k2++) mark(order[k2], 255);
    } else for (let k2 = at2; k2 < n; k2++) {
      groom.keep(order[k2], 1);
      mark(order[k2], 255);
    }
    at2 = n;
    cloth2.done.needsUpdate = true;
  };
  const start = opening(spot2, order, (i) => L.edge(...flat(spot2[i], R)) < 0, groom.options.spacing / R, L.begin) / order.length;
  const to = (share) => {
    fill(Math.round(order.length * Math.max(0, Math.min(1, share))));
    k = at2;
    t = HOLD;
    rest = run = 0;
    needle.pose(k, t);
  };
  needle.pose(k, t);
  return {
    get at() {
      return at2;
    },
    get of() {
      return order.length;
    },
    get share() {
      return at2 / order.length;
    },
    start,
    to,
    // Go on sewing for dt seconds. camera: what is out of its sight goes in quickly.
    advance(dt, camera) {
      if (k >= order.length) {
        rest += dt;
        if (rest > 6) to(0);
        return;
      }
      if (camera) {
        group.updateMatrixWorld();
        group.worldToLocal(eye.copy(camera.position)).normalize();
      } else eye.set(0, 0, 1);
      run += dt;
      const quick = pickUp(run);
      while (dt > 0 && k < order.length) {
        const p = spot2[order[k]], q = spot2[order[Math.max(0, k - 1)]], see = p[0] * eye.x + p[1] * eye.y + p[2] * eye.z, far = Math.hypot(...p.map((v, i) => v - q[i])) * R;
        const wait = hop(far, L.stitch, see), beat = 1 / pace(see) / quick, moving = t < MOVE, speed = 1 / (beat + (moving ? wait / MOVE : 0)), room2 = (moving ? MOVE : 1) - t, go = Math.min(room2, dt * speed);
        t += go;
        dt -= go / speed;
        if (go === room2) t = moving ? MOVE : 1;
        if (t >= LEFT && at2 === k) fill(k + 1);
        if (t >= 1) {
          t = 0;
          k++;
        }
      }
      needle.pose(k, t);
    },
    needle,
    dispose() {
      needle.dispose();
      cloth2.dispose();
    }
  };
}
function orb(scene, carpet, { R = carpet.R ?? 0.12, light = 1, grown, room, cacheYarn = false, auto = false, coverage = "samples", position, orientation, unit, precompile = false } = {}) {
  const { size: framed, pile: pile2 } = sizeOf(carpet, R), size = unit === void 0 ? framed : R * unit, group = new THREE17.Group();
  if (position) group.position.copy(position);
  if (orientation) group.quaternion.copy(orientation);
  scene.add(group);
  const layers = layersOf(carpet, R);
  const ground = layers.find((l) => l.ground);
  const clothMaterial = ground && room ? new StrandMaterial({ roughness: 1 }) : carpet.layers[0].sew ? new Lit({ ...weave(), bumpScale: 2.5, vertexColors: true, roughness: 0.95, envMapIntensity: 0.45 }, room) : new THREE17.MeshBasicNodeMaterial({ map: weave().map, vertexColors: true });
  if (ground && room) {
    const col = vec36(new THREE17.Color(ground.at(Math.PI * R, 0, 0, 1)));
    const dim = float8(light * (ground.light ?? 1));
    const m = clothMaterial;
    m.colorNode = col;
    m.strand = {
      face: normalView,
      along: normalView,
      lit: (L2) => col.mul(0.036),
      open: float8(0.4),
      gloss: float8(0),
      light: dim,
      bounce: false,
      pile: float8(1),
      mean: vec45(col, 1),
      compression: float8(0)
    };
    m.strand.room = room(m, ground.ground, col);
  }
  const ball = new THREE17.Mesh(cloth(size, R, carpet), clothMaterial);
  ball.castShadow = ball.receiveShadow = true;
  group.add(ball);
  const solid = new THREE17.Mesh(new THREE17.SphereGeometry(size, 16, 12));
  solid.layers.disableAll();
  ball.add(solid);
  group.updateMatrixWorld(true);
  const grooms = layers.map((L2, i) => {
    const [r, o] = plan(L2, R, carpet.fit && carpet.R, light, !!grown);
    if (precompile) o.voxels = 4096;
    if (cacheYarn && L2.paired) o.form.gpu.sampleProfile = true;
    return addStrands(scene, { ...o, auto, coverage, room: room && L2.ground ? (m) => room(m, L2.ground, vec36(new THREE17.Color(L2.at(Math.PI * R, 0, 0, 1)))) : room, surface: ball, unit: size / r, colliders: ["shag", "hair"].includes(L2.kind) ? [solid] : [], grown: grown?.[i] });
  });
  const L = carpet.layers[0], sew2 = L.sew && sewing(grooms[0], ball.material, L, R, { group, size, room });
  return { group, ball, grooms, carpet: layers === carpet.layers ? carpet : { ...carpet, layers }, R, size, pile: pile2, sew: sew2, strands: grooms.reduce((a, g) => a + g.stats.strands, 0), dispose() {
    for (const g of grooms) g.dispose();
    sew2?.dispose();
    ball.geometry.dispose();
    ball.material.dispose();
    solid.geometry.dispose();
    solid.material.dispose();
    group.removeFromParent();
  } };
}

// demo/dye.mjs
var wheel = (v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
var back = (v) => v <= 31308e-7 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
var hexOf = (c) => typeof c === "number" ? c.toString(16).padStart(6, "0") : String(c).replace("#", "").toLowerCase();
function lab(c) {
  const n = parseInt(hexOf(c), 16), r = wheel((n >> 16) / 255), g = wheel((n >> 8 & 255) / 255), b = wheel((n & 255) / 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function unlab([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((v) => Math.round(255 * Math.min(1, Math.max(0, back(Math.max(0, v))))).toString(16).padStart(2, "0")).join("");
}
var apart = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
function gather(colours, { most = 10, near = 0.06 } = {}) {
  let list2 = [...colours].map(([hex2, n]) => ({ n, at: lab(hex2), top: n, hex: hex2 }));
  if (list2.length > 160) {
    const bins = /* @__PURE__ */ new Map();
    for (const c of list2) {
      const k = c.at.map((v) => Math.round(v / 0.035)).join(), b = bins.get(k);
      if (b) join(b, c);
      else bins.set(k, { ...c });
    }
    list2 = [...bins.values()];
  }
  function join(a, b) {
    const n = a.n + b.n;
    a.at = a.at.map((v, k) => (v * a.n + b.at[k] * b.n) / n);
    a.n = n;
    if (b.top > a.top) {
      a.top = b.top;
      a.hex = b.hex;
    }
  }
  const total = list2.reduce((s, c) => s + c.n, 0);
  while (list2.length > 1) {
    let best = Infinity, pair;
    for (let i = 0; i < list2.length; i++) for (let j = 0; j < i; j++) {
      const small = Math.min(list2[i].n, list2[j].n) / total, d = apart(list2[i].at, list2[j].at) * (small < 4e-3 ? 0.35 : 1);
      if (d < best) {
        best = d;
        pair = [i, j];
      }
    }
    if (best >= near && list2.length <= most) break;
    join(list2[pair[1]], list2[pair[0]]);
    list2.splice(pair[0], 1);
  }
  return list2.sort((a, b) => b.n - a.n || (a.hex < b.hex ? -1 : 1)).map((c) => {
    const hex2 = unlab(c.at);
    return { hex: hex2, at: lab(hex2), share: c.n / total };
  });
}
var read = /* @__PURE__ */ new WeakMap();
function paletteOf(carpet) {
  const key = carpet.layers[0].at ?? carpet.layers[0];
  if (read.has(key)) return read.get(key);
  const seen = /* @__PURE__ */ new Map(), add = (c, n) => {
    const h = hexOf(c);
    seen.set(h, (seen.get(h) ?? 0) + n);
  };
  for (const L of carpet.layers) {
    if (L.wool) {
      for (const c of L.wool) add(c, 1);
      continue;
    }
    if (!L.at) continue;
    const [w, h] = carpet.chart ? [carpet.chart.w * carpet.chart.size, carpet.chart.h * carpet.chart.size] : L.chartSize ?? [Math.PI * carpet.R * 0.9, Math.PI * carpet.R * 0.9];
    const n = 110, weight = 1 / (L.stitch * (L.row ?? L.stitch));
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * w, y = ((j + 0.5) / n - 0.5) * h, k = j * n + i;
      if (L.where && !L.where(x, y)) continue;
      add(L.at(x, y, k, 1, carpet.R), weight);
    }
  }
  const list2 = seen.size ? gather(seen) : [];
  read.set(key, list2);
  return list2;
}
var dyeText = /^[0-9a-f]{6}-[0-9a-f]{6}(?:\.[0-9a-f]{6}-[0-9a-f]{6}){0,11}$/;
var readDyes = (text) => dyeText.test(text ?? "") ? text.split(".").map((p) => p.split("-")) : [];
var writeDyes = (pairs2) => pairs2.filter(([a, b]) => a !== b).map((p) => p.join("-")).join(".");
function redye(list2, text) {
  const pairs2 = readDyes(text);
  if (!pairs2.length || !list2.length) return null;
  const nearest = (at2) => {
    let k = 0, d = Infinity;
    list2.forEach((e, i) => {
      const q = apart(e.at, at2);
      if (q < d) {
        d = q;
        k = i;
      }
    });
    return k;
  };
  const move = /* @__PURE__ */ new Map();
  for (const [from, to] of pairs2) {
    const k = nearest(lab(from)), a = list2[k].at;
    move.set(k, lab(to).map((v, i) => v - a[i]));
  }
  const done = /* @__PURE__ */ new Map();
  return (c) => {
    const hex2 = hexOf(c);
    let out = done.get(hex2);
    if (out === void 0) {
      const at2 = lab(hex2), d = move.get(nearest(at2));
      out = d ? "#" + unlab(at2.map((v, k) => v + d[k])) : c;
      if (done.size < 2e4) done.set(hex2, out);
    }
    return out;
  };
}
function recolor(carpet, text) {
  if (!text || carpet.pendingChart) return carpet;
  const change = redye(paletteOf(carpet), text);
  if (!change) return carpet;
  return { ...carpet, plain: carpet, layers: carpet.layers.map((L) => ({
    ...L,
    ...L.at ? { at: (...a) => change(L.at(...a)) } : {},
    ...L.wool ? { wool: L.wool.map(change) } : {},
    ...L.under != null ? { under: change(L.under) } : {}
  })) };
}
var names = "Black 17151a,Charcoal 3b3b40,Slate 5e6873,Silver a9acb0,Snow f7f5f0,Ivory f1e4c8,Oatmeal d8c7a8,Sand c4a67c,Camel b5834e,Tobacco 7d5232,Chocolate 4a2d22,Plum 5a2746,Aubergine 35203f,Violet 6d4a9c,Lavender a98fce,Mauve a5788f,Blush e8b9b0,Pink ef86a8,Rose d35a72,Raspberry b1284f,Wine 721d30,Madder a8322c,Scarlet d92b2b,Rust b9512c,Coral ee7a5c,Orange f07a28,Apricot f3b27a,Ochre d99a34,Gold f0be4a,Straw e6d58a,Lemon f5e04e,Chartreuse b5c23c,Olive 82923c,Moss 55662d,Forest 25452e,Emerald 1f7f55,Leaf 5fa05c,Sage 9db191,Mint a8dcc2,Teal 1f8a8a,Petrol 17505c,Turquoise 3fbab8,Sky 86c3df,Cornflower 5a8bd0,Cobalt 1f4aa8,Navy 1c2850,Denim 3d5f86,Ice d3e4ea".split(",").map((s) => {
  const [name, hex2] = s.split(" ");
  return { name, hex: hex2, at: lab(hex2) };
});
var cones = ["Snow", "Ivory", "Oatmeal", "Camel", "Chocolate", "Charcoal", "Black", "Blush", "Rose", "Madder", "Wine", "Rust", "Orange", "Ochre", "Gold", "Olive", "Forest", "Sage", "Teal", "Turquoise", "Sky", "Cobalt", "Navy", "Violet"].map((n) => names.find((c) => c.name === n));

// demo/parameters.mjs
var fibers = ["wool", "cotton", "acrylic", "nylon", "polyester", "silk"];
var acrylics = ["overlook", "squares", "grid", "heart"];
var rewindIds = ["lodge", "budapest", "clouds", "monica", "arcade", "daisy", "diner", "beni", "pazyryk", "tianjin"];
var carpets = [
  ...rewindIds,
  "pdx",
  "persian",
  "overlook",
  "long",
  "sid",
  "sunset",
  "marquis",
  "dude",
  "jungle",
  "shag",
  "loop",
  "chunky",
  "squares",
  "grid",
  "cutloop",
  "carved",
  "heart",
  "park",
  "landscapes",
  "fame",
  "ardabil",
  "braided",
  "picture"
];
var nativeFiber = (id) => carpets.includes(id) ? acrylics.includes(id) ? "acrylic" : "wool" : void 0;
var sliders = {
  persian: { kpsi: [80, 520, 225, 5], mm: [2, 9, 4.5, 0.25], variation: [0, 1, 0.65, 0.05] },
  long: { mm: [60, 320, 180, 5], curl: [0, 1, 0.54, 0.01] },
  hair: { mm: [25, 210, 110, 5], curl: [0, 1, 0.26, 0.01] }
};
var controls = { hair: sliders.hair, ...Object.fromEntries(carpets.map((id) => {
  const first = nativeFiber(id);
  return [id, { fiber: [first, ...fibers.filter((f) => f !== first)], ...sliders[id] }];
})) };
var read2 = (input, k) => input instanceof URLSearchParams ? input.get(k) : input[k];
function settings(id, input = {}) {
  const result = {};
  for (const [k, def] of Object.entries(controls[id] ?? {})) {
    const value = read2(input, k);
    if (typeof def[0] === "string") result[k] = def.includes(value) ? value : def[0];
    else {
      const [min2, max4, initial, step4] = def;
      result[k] = value != null && value !== "" && Number.isFinite(+value) ? +Math.min(max4, Math.max(min2, min2 + step4 * Math.round((+value - min2) / step4))).toFixed(3) : initial;
    }
  }
  const dyes = read2(input, "dyes");
  if (dyeText.test(dyes ?? "")) {
    const text = writeDyes(readDyes(dyes));
    if (text) result.dyes = text;
  }
  return result;
}

// demo/captions.mjs
var bedroomLabel = (fiber) => "Toy Story \xB7 5\u20139 mm tufted " + fiber;

// demo/constructions.mjs
var woven2 = {
  id: "persian",
  name: "Persian garden",
  about: "Hand-knotted wool \xB7 225 knots/in\xB2",
  woven: true,
  make: async (input) => {
    const spec = knotSpec(settings("persian", input));
    return { R: 0.111, layers: [{
      ...spec,
      kind: "knot",
      budget: 76e3,
      fine: true,
      mirrored: true,
      light: 1.33,
      chartSize: [0.305, 0.387],
      at: garden({ width: 0.305, depth: 0.387 })
    }] };
  }
};
var flowing = [
  {
    id: "long",
    name: "Extra-long yarn",
    about: "Knotted wool \xB7 two ends \xB7 180 mm",
    shag: true,
    groom: true,
    make: async (input) => {
      const { mm, curl } = settings("long", input);
      const segments = Math.max(8, Math.min(16, Math.round(mm / 11)));
      return { R: 0.132, under: 0.17, layers: [{
        kind: "shag",
        paired: true,
        stitch: 79e-4,
        mm,
        curl,
        budget: Math.floor(13e4 / segments),
        fat: 215e-5,
        light: 1.13,
        at: (x, y, i) => [15711370, 14118978, 15113570, 14052161, 16172674, 11093036][Math.floor(pick(i, 6, 19) * 6)],
        swing: {
          segments,
          rod: true,
          solves: 2,
          firm: 1180,
          still: 1e-3,
          lift: 0.33,
          stiffness: Math.max(0.018, Math.min(0.31, 0.15 + 0.22 * Math.log(180 / mm))),
          root: 2e-3,
          gravity: 9.81,
          pressure: 0.22,
          crowd: 0.95,
          drag: 0.09,
          memory: 0.51,
          friction: 0.51,
          damping: 0.056,
          inner: 0.96,
          limp: 0.6,
          steps: 6,
          sleep: 2.35
        }
      }] };
    }
  },
  {
    id: "hair",
    name: "Chestnut hair",
    about: "Combed strands \xB7 110 mm",
    groom: true,
    make: async (input) => {
      const { mm, curl } = settings("hair", input);
      return { R: 0.109, under: 0.75, layers: [{
        kind: "hair",
        stitch: 205e-5,
        mm,
        budget: 39e3,
        at: (x, y, i) => [4332823, 7814438, 10444855, 6171161, 3610904, 7486756, 4464409, 12416322][Math.floor(8 * pick(i, 3, 51))],
        swing: {
          segments: 14,
          radius: 15e-5,
          lift: 0.27,
          clump: 0.56,
          clumpSize: 0.011,
          curl: curl * 6e-3,
          curlLength: 0.068,
          stiffness: 0.32,
          vary: 0.12,
          lean: 0.042,
          damping: 0.06,
          comb: ({ n: [x, y, z] }) => [0.52 * z + 0.12 * y, -1 - 0.1 * x, -0.52 * x + 0.17],
          root: 6e-3,
          rootShade: 0.66,
          specular: 0.28,
          through: 0.34
        }
      }] };
    }
  }
];

// demo/park-rug.mjs
var KINDS = [
  ["#cfc3aa", 0.86],
  // border
  ["#8d9277", 0.86],
  // open ground
  ["#5b6650", 0.98],
  // wood
  ["#aeb094", 0.74],
  // lawn
  ["#e9e1cf", 0.76],
  // path
  ["#e2d6bd", 0.78],
  // drive
  ["#647d94", 0.52],
  // water
  ["#9c958a", 1],
  // rock
  ["#c9bb9f", 0.68],
  // sand
  ["#f1ebdf", 0.94],
  // building
  ["#a88a72", 0.86],
  // garden
  ["#5b6650", 0.86],
  // line in the border
  ["#6c7760", 1]
  // a tree by itself
];
var STEP = 0.021;
var LOOKS = {
  natural: { name: "Central Park", dyes: KINDS.map((k) => k[0]) },
  summer: { name: "Central Park, summer", dyes: ["#1d3a4c", "#6f8a45", "#24523a", "#a3b368", "#f3e4c2", "#e6b56c", "#1f6a9c", "#8b7f8f", "#e6b777", "#f7efdf", "#d8523f", "#e6b56c", "#3a6e45"] },
  fall: { name: "Central Park, fall", dyes: ["#6a1f27", "#cf9132", "#a53a1c", "#dfb64c", "#f3e5c8", "#efd3a0", "#24607a", "#75625c", "#e3b988", "#f6ecd8", "#7d2648", "#efd3a0", "#dd651d"] },
  night: { name: "Central Park, night", dyes: ["#141a33", "#20406f", "#152750", "#2f679c", "#f2c56f", "#f28f35", "#0c8090", "#4a4a6e", "#c98a5a", "#ffe9b8", "#b2447a", "#f28f35", "#1c3a5e"] },
  squares: { name: "Central Park, Squares yarns", dyes: ["#4a1a33", "#0b3ea8", "#2c4569", "#4eabd3", "#f4e8dc", "#e8202a", "#8e69c8", "#5f3a5a", "#f0a13c", "#f4e8dc", "#e8202a", "#e8202a", "#1c2f63"] }
};
async function parkMap(bytes) {
  const raw = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()), w = raw[0] | raw[1] << 8, h = raw[2] | raw[3] << 8, at2 = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) at2.set(raw.subarray(4 + (h - 1 - y) * w, 4 + (h - y) * w), y * w);
  const rest = new Int16Array(raw.slice(4 + w * h, 4 + w * h + (raw.length - 4 - w * h & ~1)).buffer), runs = [];
  for (let i = 0; i < rest.length; ) {
    const n = rest[i + 2];
    runs.push({ kind: rest[i], wide: rest[i + 1] / 1e3, points: Float32Array.from(rest.subarray(i + 3, i + 3 + 2 * n), (v) => v / 300) });
    i += 3 + 2 * n;
  }
  return { w, h, at: at2, runs };
}

// demo/grid.json
var grid_default = { W: 358, H: 220, mean: [[15, 27, 60, 24790], [37, 81, 165, 17827], [66, 52, 108, 14606], [114, 33, 97, 12152], [200, 52, 70, 9385]], rows: ["0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011000000000003300000000001000000000000000000000000111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000220000000000000000000000000000000000000000000000000000000000022000000020000000000020000002333222200000022232233333333222011022223333333333333332001102223333333333333220000111000022232222222200001100000000000000000000000000000000000000000001000000000000000000000000000000000000000000000000000010000000000000000000000", "0000000000000000000000000000000001111111100222200000000000000000000000000000000000000022202200000000002222222222222200000000223333333333333320000223333333333333333301022033333333333333332201102233333333333333320022112023333333333333220001110202000222222020000000000200000000000000002000000000000220000000000000000000000000000000000000000000000000000000000000", "0000000000111111111111200000000111111111112222200000000022222200220000000000002222222222222222000000022222222222222220000110333333333333333320000233333333333333333301102133333333333333332001110233333333333333332220111233333333333333330011112222222222222222200000002220220222222220000000002222222222220000000000022221111111111000000000001111111112000000000000", "0000000000111111111111110000000011111111112202200000000022222220222200000000002222222222222222002000022222222222222220000010333333333333333322110033333333333333333201001133333333334333332000002233333333333333330220111333333333333333330011111222222222222222200000000222222222222222001000002222222222222000000000022221111111111000000001111111111111100000000000", "0000000000111111111111110000000011111111110002200000000022222222222200000000002222222222222222000000022222222222222222000100333333333333333320110133433343333333333220001133333333334333332200000033333333333333332220112333333333333333330011111222222222222222200000002222222232222222000100002222222222222000000000222002111111110000000011111111111111100000000000", "0000000000111111111111110000000011111111000222000000000222222222222000000000002222222222222222011000022222222222222220011100333333333334333320110134444444333333333220001133343333333333332220002233333443333333330000122333333333333333330100111223322222222222200000022222222222222220000000002200222222222200000000220111111111110000000011111111111111100000000000", "0000000000111111111111111000000000111111000222000000000022002222222222000000002222222222222220010000022222222222222220011111333333333333333300000234444444333333333221120023333333333333330000220033333343333333330001002333333333333333331100111223322222222222000000022222222222222220000000022222211122220200000000221111111111110000000011111111111111100000000000", "0000000000111111111111111000000002111111110000000000000021111200222220000000003332222222222222000000022222222222222221111111233333333333333320000233344443333333332211100023333333333333332000000233333333333333331111002333333333333333331100211222222222222222200000002222233332222220000000002222211122220000000000001111111111110000000011111111111111100000000000", "0000000000111111111111111000000011111111111022200000000221111222222220000000002332222222233222000000022222332222222221111111233333333333333320011223333333333344444211111123333333333333321111000233333333333333331111002333333333333333331100211122233322222222200000002223333332222220000000000222211222222000000002200111111111100000000011111111111111100000000000", "0000000000111111111111111000000011111111111002200000000022111222222222000000002222222222223333000000022223333322222221111111233333333333333320011023333333343344444211111123333333333343321111111333333333333333441111102333333333333333331110111223333333222333300000022223333333222222000000002222001220022200000002221111111111100000000011111111111111000000000000", "0000000000111111111111111000000001000111111110200000000000110022222222000000002222222222222333300000222233333332222211110111333333334433443200011023333333444444444411111123344333333333331111111444333333333333441111112333333333333333331110111223333333223333320000002223333333222222000000000222202200022200000002011111111111110000000011111111111111000000000000", "0000000000111111111111111000000000020221000111000000000220222222222222000000002222222233222333300000023333333333322220000111333343334433333200011023333333444444444411111123344433333333331111113444433333333333442111112333333333433333321110111333333333333333320000123333333332222222000000002222222222222000000002001111111111111000000011111111111111100000000000", "0000000000111111111111111000000022222221000111000000000222222222222220000000002222222333333333300000023333333333332222000111333343333333333200111033333333344444444311111123444433333333321111111444444443333334442111102333333333333333321100113333333333333333320001113333333322223222000000002222222222222000000022201111111000111000000011111111111111100000000000", "0000000000111111111111111000000021002011110220000000000222222222222222001000002222222233333333320000023333333333332222000110333333333333333221111023333333344444444311111113344433333333321111111444444443344334433111122333333333333333321100113333223333333333300001123333322232222222000011102222222222222001000021001111110220010000000011111111111111100000000000", "0000000000211111111111111000000011000001112222000000000222220002222222000000000222222233333333320110023333333333333223000100333333333333333211111123333333344444444311111113344433443333331111111444444443444334433111102333333344333333331000123333333333333333320011123333222332222222000011002222222222222000000001111110110022000000000011111111111111100000000000", "0000000000111111111111111000000010000222000222000000000000200000000222000000000222222222333333320011003333332233333333000210233333333333331111111133333333344444444411111113333333443333331111111444444443344333333111111233333344333333330001123333333333333333321011123333222333222222000111002222222222222000000000121101100022000000000011111111111111100000000000", "0000000000011111111101111000000000000020000220000000000001000000000000000110000022220022333333320000003333333323333332111111233333333222211111111113111122111133344431111111222233222222211111111444444443344333331111111133333333333333321111113332333333333333311111123333323332222200000011022222220222222000000001100010000020000000000011111111111111100000000000", "0000000000011111100000000000000000022000000000000000000000000111110000000110000000000002222223320000012233333122110220111111111111111111111111111111111111111111122311111111111111111111111111111132222222233222211111111111122222111112221111111322333333333333111111102223321110200000000000000000000000000000000000000000000000000000000000000000011111100000000000", "0000000000000000000000000000000000000000000000000000000000000100110000000010000000000000001111110000111100001111110200111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000011111111001111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000010000000000000011111111002101110111111110011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100011111111001111111000001110000000000000000100000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000011000000000100011111111000000111111110001011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110001111110000011111000000000000000000000000000000000000000000000000000000000000010000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000211000000111111111100011111111100001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111011002111111111111200000001111000211110000000000000000000000000010000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000020000000000000222200000011111111112201111111100001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111202222222222211111000000001111110011111000110000000000000000000111000000000000000000000000000000000000010000000000000", "0000000000000000000000000000000000000000000000000000000000022220033222220000000333333333333333111111113333333311100001111111111223223332231111111113322222221222111111111111111111222122211111111111111221111111111111111111111111111111111111112233333333333332111000022333111111321111000110000000000000000000110000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000022223322223332222000000233333333333333300001133333333333343331111111133333333333333211111113333333443333333111111111333333333333331111111133333333223333331111111112333332221111111111113333443333333333311000223333333333332220000000022020022220000000110000000022000002220000000000211111001000000000000000", "0000000000011111111111111000000000020000000022000000000222233322222333220000000233333332333333300001133333333333443331111111333333333333333211111123333333443333333111111112344333333333332111111233333333333333331111111133333333333333311111133333443333334433311100044433333333333330000000022222222223002200000002200022211100222000000001111111111111000000000000", "0000000000011111111111111100000000022001000002000000000222233332222333320000100233333322233333300001133333333344444331111111333333333443433411111124433333443344333111111112344333333344332111111233333333333333331111111133333333333333311111133333333333334443311100044433333332222330112000002223322223002200000002200022011120222000000001111111111111100000000000", "0000000000111111111111111100000010022211020000000000000222223332222233330000000333333322333333320011133333333344444331111111333333333444444421111133344433333344433111111112344333333444333111111133334433333343331111111233333333334433311111133334433334434443331111133333333332222331111100022222222223222000000000022022011122022000000001111111111111000000000000", "0000000000011111111111111000000010000011020020001100001222222332222233332000002333333323333332221111133333333333443331111111333333333444444421111133334433334444444111111112344333333444433111111133334333333333331111111233333333334433311111133443333344444433331111133333333443223331111110022222222022022200000000000222211002211100000001111111111111000000000000", "0000000000011111111111111000000011000010022022201110000222222233222233332000003333223323333322211111133333333333333332111112333333333344444422111123333443334434444111111113443334444444333111111133344334434433321111111133333333333333311111133433333344344433331111033333333443333331111111122332222022222200000000001120011222211000000011111111111111200000000000", "0000000000011111111111111100000011100112222222201100002222222233332223330000003332233333333322111111233333333333344332111112333333333344444421111123333344334433444111111113443344444433343111111133444444444433321122111133333333333433311111133433333344344433331111103333333444333331111111133332233222222200000000001122011222010000000011111111111111100000000000", "0000000000111111111111111100000001120112222222001100002222222233333223330000100332233333333322211110233333443333344431111111333333333344444421111123333334444333344411111111444444444444444111111133444444444433321122111133443333334443311111134443444444344333331111003333333443333332111111333332233222222000000000021102211220100001000011111111111111100000000000", "0000000000111111111111111100000000002200202222200000000022222223333333330001100333333333333322211110233333444333344442111111344333334444444411111113333333444443344421111111444444444444444111111144444444444433321111111344444433344433321111144444444444344333330111003333333443333332111111333333333222222000000000222220011020110000000021111111111111000000000000", "0000000000111111111111111000000000002200011002000000000222222223333333332000002333333333333333211110233333344333344442111111344333334444444411111113333333444444444421111111444444444444443111111444444444444433331111111444444433443333321111144444444443333333301111003333333443333222111111333333333222222200000000222222211020110000000011111111111111100000000000", "0000000000111111111111111000000001122222011002000000000332222223333333332000022333333333333333210110233333333344444443111111333433334444444411111113344334444444444431111114444444444444443111111444444444444433331111111444444334433333311111134444444443333333301111003443333333333222110011333333333322222200000000022220011122110000000011111111111111000000000000", "0000000000111111111111111000000000202200000222200000000332222233333333332200002333333333333333310110033333333444444443111111333444344444444311111113444334444444444331111114444444444444443111111444444444444333331111111444443344333333311111133444444443333333301111003443333333333333110011333333323322220000000000222200001222000000000011111111111111100000000000", "0000000000011111111111111000000000200222222222200000000222222223333333330000112333333333333333300111113333344444444441111111344444334444444411111113443333444444444311111114444444444444444111111344444334444433331111111444443344333333311111113444444443333333311100003333333333333332110011333332223322221100000000000110220000000000000011111111111111110000000000", "0000000000011111111111111000000000002220020000000000000002222233333333332201111333333333333333320011111333344444444441111111333333334444444411111113333333444444444411111114444444444444441111111344443344444333321111111444444444333333311111114444444433333333111100023333333333333332110011333332233322222000020000001112222201000000000011111111111111100000000000", "0000000000011111111111111000000000000000000000000000000011000002233333332201111111111122221112221111112333344444444441111111133332223334444411111111133333344444444311111133444444444444441111111344443344444333321211111444444444333333311111114444444433333332111100023333333333333332111111333330333322200000110000001110000020000000000011111111111111100000000000", "0000000000011111100000000000000000000000000100000000011100000000111113220011111111111111111111111111112222234444444411111111111111111122244111111111111111124433333221111122222222222222221111211343333223333222221211111444333332221122311111111444444433333332111100123221122222211221111111333333333200000000000000000000000020000000000000000000111110000000000000", "0000000000000000000000000000000000000000000110100000001100000000111102111001111111111111111111111111111111111111111111111111111111111111111111111111111111112222222221111122222222222222221111222222222222221111111111111111111111111111111111111111112212222221111111111111111111111111111111111333311000000000100000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000110000000000000000000001101100101110000111111111111111111111111111111111111111111111111111111111111111111111111122222222221122222222222222222222111222222222222222111111111111111111111111111111111111111111111111111111111111111111111111111111111111000111111000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000001111100111111000100111111111111111111111111111111111111111111111111111111111111111111111122222222221222222222222222222222222222222222222221111111111111111111111111111111111111111111111111111111111111111111111111111111111111000011111000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000020200000000000000111100111111111000011111111111111111111111111111111111111111111111111111111111111111111122222222221222222222222222222222222222222222222221111111111211111111111111111111111111111111111111111111111111111111111111111111111111111101100000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000011200000000002003011000110011111000011111111111111111111111111111111111111111111111111111111111111111111222222222222222222222222222222222222222222222221111111111111211111111111111111111111111111111111111111111111111111111110111111111111111111100000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000022020222223322301110111333333331111111111111111111122111111111111111111111111111111111111111222223333333422222222222222222222222222222222222222221111111111112211111111111111111111111111111111112211111111111111111111110000011111111111111000000000000011000000000000000000000000000000000000000000000000000", "0000000000001111111110000000000000000000000222000000000122222222222332321111103332333333333331111111113333333332233211111111333344444333333112211111224444444444443222222222333333333333322222222222233342222333111111211111111332233333311111111133333333333333111111111111112223322211111111112111110000000000011000000000000000000000000200000000200000000000000000", "0000000000111111111110201000000002200022222222000000100222223322222232221111003322233333333333111111123333443333333331111111333444443333344111211112234444444444443222222222444444344444422222222224444444444444311112111133334433333333321111112333333333333333211111111333333333333331111111122232222002220000000000022220000000000000000000000011111111110000000000", "0000000000111111111110000000000000001102000222200010000222223322222232231111102332233333333333111111123333443333333331111111334444443333334111122112234444444444443221222224444444444444442222222224444444444444421222112333334433333344321111112333333333334433211111113333333333333333111111102233222220000000000000220000000000000000000000000111101111110000000000", "0000000000111111111111000100000000011022010022200000000222223333322233331111102333333333334433111111123443443333443331111111334444443344334311122112234444444444443111122223444444444444432222222244444444444444442222222443334433433444421111111333333333333333211111123333334433332233111111133333223222222000010000000000000000000000000000000111111111100000000000", "0000000001111111111111001000000002201022111022000000002222222233332233330111102233333333334433111111123443343333333321111113333334443444444321122112244444444444443221122223444444444444432222222234444444444444442222223443344334443444311111111333443333333333211111123433334433332233110111133333223222222200010000000222200220000000000000110011111111100000000000", "0000000001111111111110010000000002200122211100000000000222222223333333330111102333333333333333111111113333333333333321111113333333433444444422222222244444444444443221121123444444444444442222222234444444444444432222223444444334443444311111111333443333333333211111133333334433332332101111233333223222002000000000021100000022200000000000120110111111100000000000", "0000000001111111111110000000000000201122001220000000002222222223333333330111002333333333333333111111113333333333333321111113343333334444444422222222444444444444442222221123444444444444442212222244444444444444432222223444443344444433311111113334443333333333311111123333333333333332111111233333222222022000000000201110222002200000000000020211111111100000000000", "0000000001111111111110000000000000221022222222000000002222222233333333300111002333344333333333311111133333333333344331111111343333344444444422222222444444444444442222211123444444444444432212222244444444444444432222223444443444444433311111113444433333333333311111123334333333333331111111333333222222022000000000201110000002000000000000220011111111110000000000", "0000000001111111111112011000000000200222022222001000002222222233333333300111002333344433343344311111133333333334444441111111333444444444444432222222444444444444443222221224444444444444432222222234444444444444432222223444444444443333311111113444333333334433311111123334433333333331111110333333323322233300000000001112220102000010000000220011111111110000000000", "0000000001111111111110001100000002201122222220000000002333222233333333321110002333344433333344311111133333433444444443111111334444444444444432222223444444444444443222222224444444444444432222222234444444444444432212223444444444443333311111114444444333333443311111123344433433333330111110332333333322233300000000000122221000000000000000222211111111100000000000", "0000000001111111111100001100000002211102222222200000003333332333333333301111002333334433333334311111133333433444444443111111334444444444444432222223444444444444444222222224444444444444432222222234444444444444442222223444444444433334411111113344444444333344311111123344434433333330111110222333333333333300011100221022201110000000000000002011111111000000000000", "0000000001211111000011001000000002201100222222202000000333333333333333321110002333334433333344311111133333433444444443111111344444444444444432222223444444444444444222222234444444444444432222222234444444444444432222223444444444433344411111113344444444333344311111134334434433333232011110223333333333333311111100220000001120200000000011000011200020000000000000", "0000000002222100000000000000000002221100222222002000200333333333333333201111003333333333333333311111133333333444444443111111444444444444444432222222444444444444443222222234444444444444432222222234444444444444432222223344444444443344411111113344444443333343311111344434434433333332011110233333333332333311111102222220011100200000000111020011000202000000000000", "0000000002221100000001000000000000001102222002200001110333333333333333001111112333333333333333311111133344333344444443111111444444444444444432222222444444444444443222222234444444444444442211222234444444444444432222223344444444444444411111114444444433333333311111344434434433333332011110233332233222333311111112222220211000200000000211200000001122000000000000", "0000000000202222202002000000000000221102222022200001100333333333322333201111112333333333331111111111133444333344444442111111444444444444444432222222444444444444443222222234444444444444442211222234444444444444422212224444444444444444311111114444444433333333111111244433333333333330011110333332233233333311111110223200000000000000000211100002011122000000000000", "0000000002222222022200021100000000022000100002000000100333333333322333211111112212222221111111111111111344333344444442111111444443344444444432222222234444444433422222222222444444444444422222222223333333344444222212224444444444444444311111114444444433333333111111224333333333333330011111333332233233333111111100022000000000000000000111000222001100000000000000", "0000000000222022000000201000000000000000100000000001000032233333322333211001111111111111111111111111111111111133333221111111222222223332333322222222222222222222222222222222222222222332222222222222222222222222222212224444444433344334311112211444444432223333111111122221122211111110011111113332332233331111111112000000111100000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000001011200020001111122010111111111111111111111111111111111111111111111111111111222222222222222222222222222222222222222222222222222222222222222222222222222222222222222212222222222222222222211112111334441111111111111111111111111111111110011111111221111000011111111110000000001110000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000001111200000011111111111111111111111111111111111111111111111111111111111111111222211122222222222222222222222222222222222222222222222222222222222222222222222222222222222222222211122222222211122111111111111111111111111111111111111111111021111111111111000111111100110000000000111000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000111000000001111111111111110111111111111111111111111111111111111111111111111222111122222222222222222222222222222222222221122222222222222222222222222222222222222222222222222211112211222211111111111111111111111111111111111111111111111200111111111111101111111100110000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000111000000001111111111111100011111111111111111111111111111111111111111111111221112222222222222222222222222222222222222221122222222222222222222222222222222222222222222222222222222211222211111111111111111111111111111111111111111111111200111111111111111111111101110000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000011000000000000121111112000011111111111111111111111111111111111111111111111222122222222222222211222222222222222222222221122222222222222222222222222222222222222222222222222222222211222211111111111111111111111111111111111111131111111000111001111111111111111111110000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000111000000000000001100000001113333311132222221111111113333223333322211111111222222222222222222211222222222223322222222211122222222222222222222222222222222222222222222222222222222212222211111111111122222212211111111111333333333333311100111002111222222211111111111000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000022000220110000333333333333333001111112333333333334433111111123333333333444431111111224332222222222222221222244444444444332222211222433322222444422222222233333433333444422222222233332222113344311111111144333443443333111111133333333333443332111111123333333333333201111111000000000000000000000000000000000000000000000000", "0000000000000000220000000000000000020223222202222110000333333333333333321111112333333333334433311111123333333333444431111222244444444444444222212222444444444444444222222223444444444444432222222234444444444444442222222244444444444444422111112444444433443344211111134333333333444332111111103333333333333300011111222202200220000000000000000000022200000000000000", "0000000000000002200002200000000000222223222222222111100333333333333333331111113334333343334433311111133333333344444432111222244444444444444322222224444444444444444222222223444444444444432222222234444444444444432222222444444444444444432222112444444433343344211111344433333333444332111111103333333333333300011010222202002222000000000000002221100220000000000000", "0000000000012000000020000000000000022222222222220011100333333333333333331111113333333343333333311111133443333344444442211222244444444444444322222224444444444444444222222223444444444444442222222244444444444444432222222444444444444444332221122444444333343344111111344433334433444333111111123223333223333300011000002320002220220000000022020221100220000000000000", "0000000000022200210000022000000000222000223322222011000332333333333333331111113333334433334433311111133443333344444442222222244444444444444322222224444444444444444222222224444444444444442222222244444444444444432222222444444444444444332221123444333333333333211111343333334433444333111111132223333223333300011100223320022200000000000022110001100000000000000000", "0000000000222200010000000000000000222200223322220001000332233333333333331111113433334433334443211111033444333344444442222222244444444444444422222224444444444444444222222224444444444444442222222244444444444444432222222444444444444444332221113443333333443333211111443344444433333333111111133233333333333300011002223300022000000000000000110001100200000000000000", "0000000000020020110000100000000000000020023333322011100332233333333333331111113333333333334444211111233444433344444442222222244444444444444422222224444444444444444222222224444444444444442222222244444444444444432222222444444434444444332221123443333344443333311111443344444433333332111111133344333333333300011122333332222000200000000000010011002000000000000000", "0000000000000022110000000000001000000220223333333211110232223333433333311111113333333333334444411111233334443334444442222222244444444444444422222224444444444444444222222224444444444444442222222244444444444444422222222444444444444444322222223433334444444433311111444444444333333332111111133344333333333300011123333333332222200000000002110001002111000000000000", "0000000000000000022000220000011000002222223333333211111233233333333333311111113333333333334444411111133333433334444442221122244444444444444422222223444444444444444222222224444444444444442222222234444444444444422222222444444444444444422222223443334444434433311111444444444433333332111111233333333333333200001113333333332222200000000000110000002111000000000000", "0000000000020002200000200000011000000022223333333211111233333333333333411111113333333444444444411111133443333334444442221112244444444444444432222223444444444444444222222224444444444444442222222234444444444444432222222444444444444444422222223444344444434433211111244444444433333332111111333333333333332200000113333333332222000000000002200022200111000000000000", "0000000000020222222220000000000002200023333333333311111233333222333334431111113344333444444444211111133443344444444443221122344444444444444432222224444444444444444222222224444444444444442222222244444444444444432211222344444444444444422222224444444444334443211111244444444433333332111111443333333233332200000113333333332222000000000002202222220110000000000000", "0000000000000020200220120000000002200223333333333311111233333223333334431111113443334444444444211111133333444444444443222222344444444444444432222224444444444444444222222224444444444444442222222244444444444444432221222344444444444444422222223444444444433443211111144444444444333332111112443333333233333302001113333333332220000000000022000222200000000000000000", "0000000000000200200022220000000002222223333332333311111233333233333334431111113443334444444444311111133333444444444443222222344444444444444422222224444444444444444322222224444444444444442222222244444444444444432221222444444444444444432222223444444444433333211111144444444443333331111112433333333233333311001112333333332222220000000020001022200220000000000000", "0000000000022222200222220000000000200222233333333311111233333333333334431111114443333444444444311111133333344444444443222222344444444444444422222224444444444444444322222224444444444444442222222244444444444444442222222444444444444444432221123444444444443333221111144444444433333331111112333333333333333311111112333333332222320000000000111102200220000000000000", "0000000000022020000022000000000000000222223333333300111233333333333333331111113443333444444444411111133333344444444443222222344433444444444422222224444444444444444322222224444444444444442222222244444444444444422222222444444444444444422221134444444334443333211111114444444433333311111111333333333333333311111113333333332222300000000000001122222000000000000000", "0000000000000000000000000000000000000002022333333300001113333333333333311111113333333344444444311111112223334444433442222222233222222222333222222222334433323333444222222223344443322233322222222233333333333334222222222233443334433333222222223332222233433331111111113334444431122211111111122211122222232211111113333333322222000000000000000122222200000000000000", "0000000000000000000000000000000000000000011113333200001111103311111111111111111222223344443344111111111111112222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221111111111111111111122111111111111111111111111100000111111111322200320000000000000000000000022000000000000000", "0000000000000000000000000000000000000000111111111110011111110111111111111111111111111111111111111111111111112222222222221122222111122222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222212222222222211111111111111111111111111111111111111111111111111100000111111111111100000000000000000000000000000000000000000000", "0000000000000000000000000000000001000000111111111111111111000111111111111111111111111111111111111111111111122222211112211122222111222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222212222222211111111111111111111111111111111111111111111111111111100111111111100000011100000000000000000000000000000000000000000", "0000000000000000000000000000000001100000011111001111111100000011111111111111111111111111111111111111111111122222211112221122222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222211222111111111111111111111111111111111111111111111111111111111111100000011100000000111000000000000000000000000000000", "0000000000000000000000000000000010000000001100111111111100001011111111111111111111111111111111111111111111112222221222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222211111111111111111111111111111111111111111111111111111111111100000000000000002111000000000000000200000000000000", "0000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111112222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222223322222222222222112222222222221111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000200002111111111111112211111111111111111112222211122111111111111333333333233332222222222222222233332222222222333322222222222222222222222222233334422222222223343333333332222222222223432333322222222112222222222221111111111111112223332232222221111111111111111111111111111111100000000000000000000000000000000000000000000000", "0000000000000000000202200000000000220000222200233111111233333332233223221111113333344333344441111111113333333344444443222222222224444444444222222222444444444444444222222222334444444444443222222244444444444444422222222244444444444444222222222443333333333331111111114444444444333431111111111223322233333111111111232230222200000000000002220011000000000000000000", "0000000000000220022222222000000000220000002202332111110233333333333333321111113333344333444444111111133333333444444443222222224444444444444422222224444444444444444422222224444444444444443222222344444444444444432222222444444444444444222222224444333334443333111111144444444444334433111111133333333333333211111113333333332220000000000002220011022200000000000000", "0000000000020222222222022000000000022200000202332111110233333332333333311111123333333333444444311111133333333444444443222222234444444444444422222223444444444444444322222224444444444444443222222344444444444444432222222444444444444444322222223444444444444333111111144444444443343333111111133333333333332211100113333322232222000000000000000001200000000000000000", "0000000000020000102222222211000000222002200002333111111133333333333333311111123343333333344444311111133333333444444444222222244444444444444422222223444444444444444322222224444444444444443222222344444444444444432222222444444444444444322222223444444444444443111111244444444443344333111111123333333333322211100113333322222022000000000000000211122220000000000000", "0000000000022220222222222001000000022222222222233111111133333233333333311111123344433334444444311111123333333444444444222222244444444444444422222224444444444444444222222224444444444444443222222244444444444444432222222444444444444444322222223444444444444443211111244444444443334443111111123333333333323211100113333322200022000000000000022211102220000000000000", "0000000000002222222222220000002000222222222222233111111133333233333333311111123333443334444444311111123333333444444443222222244444444444444422222223444444444444444322222224444444444444443222222244444444444444422222222444444444444443322222223444444443333433211111344444444333334443311111133333333333333311111113333332010022200000000022222011122220000000000000", "0000000000002222222222222211101100222222222222233111011133332233333333331111123333443334444444211111123333333333344443222222244444444444444422222223444444444444444322222234444444444444443222222244444444444444422222222444444444444443322222223444444444333333112111344444443333333333311111133333333333333211111112223322100223200000000222222011222220000000000000", "0000000000002222222222222000001100022222222222233110011133332333333333331111124333443334444444211111133344333333344443222222244444444444444422112223444444444444444222222234444444444444443222222244444444444444422222222444444444444443322222223444444444433333112111344444443333333333411111133333333333332201111112222002002222220000000222000002202200000000000000", "0000000000022222222222222000001100222233232222333110011133333333333333331111123333333344444444211111133343333344444443222222244444444444444422112223444444444444444222222234444444444444443222222244444444444444432222222244444444444444332222223444444444433333112111244444443333333334431111133344333333332200111110222332002222220000000220200200000200000000000000", "0000000000022212222222222000000100222232332222333111111133333333333343321111123333333344444444211111133443333444444443222222244444444444444422222223444444444444444222222234444444444444443222222244444444444444432222222444444444444444432222223344333334333332111111244444444443334433411111133344333333332220111113223332000022220000000000222220000000000000000000", "0000000000022201122222222000000100222222222222233111111233333333333333321111113333333334444444111111233333333444444443222222244444444444444422222223444444444444444222222234444444444444443222222244444444444444432222222444444444444444432222223444444333333332111111244444444444334444311111133334433333332220000112222200002002220000000000000002200000000000000000", "0000000000002221112222222000000000222222222222233111111233333223343333321111123334433334444444211111233333433344444443222222344444444444444422222224444444444444444222222234444444444444443222222244444444444444442222222444444444444444422222223444444433333332111111344444433334333334111111133334433333333321100111222200022022220000000000002000200000000000000000", "0000000000022222112222222200000000022222222222223311111233333223333333311111123333443344444444211111233333444444444432222222344444444444444422222224444444444444444222222234444444444444443222222244444444444444432222222444444444444444422222223444444433333332111111144444433334333333111111233333333333333321100113333333000022220000000000002020002000000000000000", "0000000000002200022012222000020001022222222222223301111233333222333333311111123443443344444444211111133333344444444432222222344444444444444422222223444444444444444322222234444444444444443222222224444444444444432222222344444444444444422222222444444433333331111111144444433333333333111111233333333333333311100113333333002220000000000000000000022000000000000000", "0000000000000000000002222200110000002222222222333311111133333322333333311111123443443344444441111111112223334444444432222222344444444444444422222223444444444444444322222233334444444444443222222222333323334444422222222333344433333333222221122244444443223311111111111444443333333441111111223322322102221111100113323332111200000000000000000000000000000000000000", "0000000000000000000000002000111000000000222200221111111111223333333333111111113111132233111111111111111111123333344222222222244444333334444222222223322222233323333222222222222233333334442222222222222222222222222222222222222222222222222221122222223321112211111111111111111112222211111111111111111110011111111111200001100000000000000000000000000000000000000000", "0000000000000000000000000000010000000000011000011111111111111111111111111111111111111111111111111111111111112222222222211222222212222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222211112211111111111111111111111111111111111111111111111111111111100111100010110100000000000000000000000000000000", "0000000000000000000000000000010000000000011010111111111111111111111111111111111111111111111111111111111111111222222222211222222211122222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221111111111111111111111111111111111111111111111111111100001011011111110010110100000000000000000000000000000000", "0000000000000000000000000000001000000000001111110011111111111111111111111111111111111111111111111112211111112211122222221222222222122222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221122221222211111111111111111111111111111111111111111111111111111100011111011111110000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000001100111111111111111111111111111111111111111111111111112111111112211122222221222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221122221222211111111111111111111111111111111111111111111111120011111111111111110100000000000000000000000000000000000000000", "0000000000000000000000000000000000000000011120011111111110000111111111111111111111111111111111111111111111112222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222211111111111111111111111111111111111111111111110000001111111111111100000000000000000000000000000000000000000000", "0000000000000000000100000000000000000000011122011111111100012001111111111111111111111444444111111111111111112222222222222222222222222222222222222222222222222222222222222222222222222233322222222222222222222222222222222222332222333332222222222222222211111111111111112222221111111111111111110010233333330111111111113332200000000000000000020000000000000000000000", "0000000000000000200000000000000000000000003333333211111123222001111111111111111333344444444444111111111222233222333322222222222223332333332222222222334443344443342222222223333344444444442222222224444444444444422222222224444444444444221122222444333331111222211111134444444433322311111111133333333333333311111113333333233200000000000000222000000000000000000000", "0000000000000022220010220000000000022022333333333201111133323333333223111111112333333333344444111111113333344444444442222222244444444444444422222222444444444444444222222224444444444444432222222244444444444444422222222344444444444444221122224444444444444433211111134444444444433332111111133333333333333311100113333333233200220000000000022200022000000000000000", "0000000000000220001110000000000000022222333333333201111133323333333333311111113333333333444444411111133333344444444442222222444444444444444422222224444444444444444222222224444444444444432222222244444444444444322222222344444444444444221122224444444443344443211111244444444444443332111111133333333223333311100113333333222222220000000000002220002000000000000000", "0000000000002222200110000000000000021022333333333211111133323333333333311111113333333333444444411111133333344444444442222223444444444444444422222223444444444444444222222234444444444444432222222244444444444444322222222344444444444444221122223444444443333444211111244444433333443332111111244344333223333321100113333333322222220000000000202200002222000000000000", "0000000000002002220020000000000000331222333333333211111133323333333333311111113333333334444444421111133334444444444442222223444444444444444422222223444444444444444222222234444444444444432222222344444444444444422222222444444444444444221122223444444443333333211111144444333333333332111111244444333333333321102113333333332222222000000002222211120222000000000000", "0000000000000002222222200000000000322222222333333211111133333333333333311111113333333344444444421111133344444444444432222122444444444444444422222223444444444444443222222224444444444444432222222344444444444444422222222444444444444444222222224444444443333333211111244444434433333333111111234433333333333321111113333333332222220000000000202201122222000000000000", "0000000000000002222220022020000000222220222333223211111133333333333333311111113333333344434444431111134434444444444432222222444444444444444422222223444444444444443222222224444444444444442222222244444444444444422222222444444444444444222222224444444444333333211122244444444433433333111111234433333333333301110003333333223322200000000000222221222220000000000000", "0000000000002222222222222000000000222220022333222111111133333333333333311111123333333444334444411111234334444444444422222222444444444444444422222223444444444444443222222223444444444444422222222244444444444444422222222444444444444444221222224444444444333333311111123444444433333334411111134433333332233300100022233330223322220000000022222111122220000000000000", "0000000000020011002200020000000000222002022222222111111133333333333333321111123334444443334444311111234334444444444422222222444444444444444422222223444444444444443222222223444444444444422222222244444444444444422222222444444444444444211121124444444444333333211111123333344433333344411111134333343332233320011112233302222222200000000022220111002110000000000000", "0000000000021111122200000200000000000022222222222111011233322332233344321111123333444443334443311111144334444444444422222222444444444444444422222223444444444444444222222224444444444444422222222344444444444444432221122444444444444444221111134444444444433333211111133333333333333433311111134333333332233320111110223322222222200000000022221100020111000000000000", "0000000000001111020112002200000000220222222233222111011233322333233444311111113333444433333443311111144433344444444422222222444444444444444422222223444444444444444222222224444444444444432222222344444444444444432221122444444444444433221121123444444444433333211111133443333333334433211111134433333333333300011100002322222022220000000002001100002111000000000000", "0000000000011111100112011000000000222000222022202110011333322333223444421111113333444434333333211111244433344444444422221122444444344444444422222224444444444444444222222224444444444444432222222344444444444444432221122444444444444433221122223444444444444444311111133443333333334433211111134433333333333300011100000233200022220000000002000002220111000000000000", "0000000000011101102220111000000000220002222022200110211333333333223344431111113333333344433333211111244333444444444422221122444444444444444422222223444444444444444222222224444444444444432222222344444444444444432221122444444444444443311122223444444443344334311111133444333334433333211111133333333333333300011110022233222020220000010001000022000111000000000000", "0000000000000000000020022200000000022022222222221100111333333333333334321111113333333344333333111111244333444444444432221122444444444444444422222223444444444444444222222224444444444444432222222344444444444444432222222444444444444444311222224444444443333333311111133344333334433333111111133333333333333300011100222222222000200000000000000020000000000000000000", "0000000000000000000000002220000000020000222020201110011333333333333333321111110333333333333221111111244333444444444432221122444444444444444322222223444444444444444222222224444444444444432222222344444444444444432222222444444444444444111222223444444443333333311111113333333334333333211111133333333333333300001012222222222200000000000000000000000000000000000000", "0000000000000000000000100200000000000000000000011111000233333333333333331111110011111111111111111111133333334444444422211224444444444444444222222222333333334444444222222222444444223333332222222244443343333332222222222444433322244444111222221144444442233333311111111222233222233333111111112223333331111000000000002222222000000000000000000000000000000000000000", "0000000000000000000000000000000000000000110000011111100111111112233333000111111011111111111111111111111222234444334422211222444222222233222222222222222222222222332222222222222222222222222222222222222222222222222222222222222222222222111222111111111111111122111111111111111111111221111111111111111111111000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000110000000110111111111110002200000111110011111111111111111111111111111111111112211112222122222222222222222222222222222222222211222222222222222222222222222222222222222222222222222222211222222222111221111111111111111111111111111111111111111111111111111111111111110000001000000000000000000000000000000000000000000000000000", "0000000000000000000000000000100000000000000000002110111111111110000000002111110011111111111111111111111111111111111111111111221111222222222222222222222222222222222211122222222222222222222222222222222222222222222222222222211222222222111111111111111111111111111111111111111111111110111111111111111100111100001100000000000000000000000000000000000000001000000000", "0000000000000000000000000000000011110000000000011111111111111100111111111110011101111111111111111111111111111111111111111111211111222222222222211222222222222222222211122222222222222222222211122222222222222222222222222222211222222222211111111111111111111111111111111111111111111111111111111111102111111110000100000010000000000000000000000000000000000000000000", "0000000000000000000000000000000011100000000000011111111111111111111111111100111111111111111111111111111111112211111111111111211122222222222222211222222222222222222222222222222222222222222211122222222222222222222222222222221222222222111111111111111111111111111111111111111111111111111111111111001111111100101111000001001110100000000000000000000000000000000000", "0000000000002000000000010000000000200000000000111101111110011111111111000021111111111111111111111111111111111111111111111111211222222222222222222222222222222222222222222222222222222222222221222222222222222211222222222222222222222222111111111111111111111111111111111111111111111111111111111110001111111200111111000000000000000000000000000000000001000000000000", "0000000000002000000111100000000000000000000000111001111100011111132232200111111222221111111111111111111111111111111111111111222222222222222222212222222222222222222222222222233222222222222222222223333233223333322222222222222333444444111111111111112233111111111111111111111122111111111011111122201101122300110000000000000000002000000000011110000000000000000000", "0000000000000020000211122000000000000222200000000001110003333333333333311111112222333333333333111111111122243333333411111111222222222222222222222222333334444333442221122222444444444444222222222244444444444444422222222444444444444444111111113444444444332211111111113333333333333321110000223333322333333330000000222000000022200000000011011111102220000000000000", "0000000000002222110111122200000000002222222012100001110023333333333333311101122223333333333333311111113333444444444441111111233444334443344222222222444444444444444221122222444444444444432222222244444444444444422222224444444444444444111111114444444444333332111111123333333333333321110000333333332233333330000100222200200022200000000111001111122222110000000000", "0000000000000222110011112000000200222222221120020000110033333333333333311111123223344333333333311111123334444444444442111111234444444443444421122224444444444444444221122224444444444444432222222244444444444434422222224444444444444444311111114444444444333332111111133333333333333331110000333333332233333330000110223322200202200000000110200111111111111000000000", "0000000000002201110000111000000000112222211120022001100033333333333333311111113223343343333333311111123344444444444442111111344444444433444421112224444444444444444221122224444444444444422222211244444444444433422222223444444444444444311111114444444444433332111111233333343333333331111212333333333333333330000112223322002202220000000000001110122111110000000000", "0000000000011111111100111200000000110222200022220001100033333333322333321111123233333344333333311111113444444444444442111111344433344443444421122224444444444444444222222224444444444444432222222244444434444444432221123444444444443444311111124444444444433332111111233333343333443330111110222333333333333330000110223221001102220000000000022222120211110000000000", "0000000000011111111100111200000000112022200022222001100333333333333333321111123333333333433333211111133444333444444441111111344333344443444432222224444444444444443222222224444444444444432222222244444433444444432221123443444444433334411111124444444444444333111111233333343334443330110110233333333333222330000112223222221112210000000000002222120011000000000000", "0000000000111111111100111000000000110221202222222000100333333333333333331111123333343334433444211111133344333444444441111111333333444444444432222224444444444444443222222224444444444444432222222344444444444444422222223444444433333333411111113444444444444333111111233333344333443330110110333333332233222330000110222222221111120000000000201020111111100000000000", "0000000000111111111120110000000000002211110222200000000233222222333333331111123333343334433443211111133333334444444431111111333333444444444442222222444444444444443222222224444444444444432222222344444444444444422222223444444433333333311111113343344334444333111111233333344433443331000112333333332223222300000102022222221111120000000000201111111111111000000000", "0000000000111111111110022000000001000111112000022001000222222222333333331111133333343333333333211111134333334444444431111112333333344444444422222222444444444444443222222224444444444444432222222244444444444444422222222444444333333333311111113333344333334432111111233333333443333330000112333333332222222211200102212222221121020000000000001111111111110000000000", "0000000000111111111111100000000000022211110220220011000022222222333332331120133333343333333333211111134333333344334431111112333333344444444422221223444444444444443222222223444444444444432222222244444444444444422222223444444333443333311111113333344433334432111111133333333333333330000112333332232222222211000002011202221122021110020000111111111111000000000000", "0000000000111111111111100000000000102200002221100000200002222223333333332110033333343333333333111111134433333333334432111111334433333444444322222223444444444444443221122223444444444444432222222344444444444444432222223444444333443333322211113333344433333333111111133333333333433330020113333332232200222211000002011002211120222011000000110111111111100000000000", "0000100001111111111111000000000000111000022221122002000222220033333333332110033433343344433444111111134333433333334432111111334433443444444322222223444444444444443221122223444444444444432222222344444444444444432222123444443333343333322211113333334433333333111111133333333333444333000003333332222002222010000002200020011101120001000000220011111111110000000000", "0000000000111111111112220000000000011002002001100000000222220223333333332110033443343444433443111111234333333333333321111111334433443344444322222223444444444444444222222223444444444444432222222244444444444444432221113444443333344333311111112333333333334433111111133333333333334333100003333333222222220000000000220222202221120001000000222211111111110000000000", "0000000000111111111110000000000000000022002201122001000222002223233333331111133444333443334443111111234333433333333211111111333333333344444422222224444444444444444222221224444444444444432222222244444444444444422221123444443333333333311111112333333333333333211111133333333333333333100002333333333222200000000000222002220002220000000020000221111111110000000000", "0000000000111111111110000000000000000000000111022000000220022222233333311111113344333443333422111111134433433333333311111111333333333444444422122224444444444444444322222223444444444444422222222444444444444433322111122444443333333333111111112233333333333333111111133333333333333333100112333333333220022200000000022000222000220000000022111101111111110000000000", "0000000000000000000000000000000000000000000000000000000000022202233333111111123344322333333222111111134433333333333311111111333333333444444221122224444444444444444322222223444433444444422112222244444444221111111111122332233332233221111111111111111122222221111111113333333333322221110111233333332000000000000000000000000000000000002000111100011111110000000000", "0000000000000000000000000000000000000000110000000000000000000000000011111011002222111111111111111111133344333222222111111111122311111112224221122222223334444443333221122223333323333333222112222222223322111111111111111111111111111111111111111111111111111111111111111111333333211111111111102221120000010000110000000000000000000000000000001100001111000000000000", "0000000000000000000000000000000000000000111100000011000010000000111111111111111111111111111111111111111113111111111111111111111111111111111111111111111111112332222221122222222222222222222122222222222222111111111111111111111111111111111111111111111111111111111111111111111110111111110111100011110000101000110000000000000000000000000000000000000100000000000000", "0000000000000000000000000000000000000000000000000011000111000001111111111111111101110001111111111111111111111111111111111111111111111121111111111111111111112222222221122222222222222222222112222222222222111111111111111111111111111111111111111111111111111111111111111111111110111111112111111111000000000101000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000001111111111011111111110001111111111111111111111111111111111111111111111111111111111111111111111122222221122222222222222222222222222222222222211111111111111111111111111111111111111111111111111111111111111111111111111110111111111110000000000000110000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000021111100000000111111111111111111111111111111111111111111111111111111111111111111111111111111111112222221121222222222222222222222222222222222111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000011100000010000100000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000011111100000000011111221111111111111111111111111111111111111111111111111111111111111111111111111122222221121222222222222222222222222222222222111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000011000000011000100101000000000000000000000000000000000000000000", "0000000000001110010000000000000000000200000000000000000000200111111122230000011110000011111111111111111111111111111111111111111111111111111111111111111111111222222221111222222222222222222221122444333322211111111111111111111111111111111111111111111111111111111111111111111111111111111111112220000000000020000002000000000022000000000000000001010210000000000000", "0000000000001011111111111100000010022220000000222000001100002333333322332000111143333333333223111111112211133331122211111111111111111111111111111112111111112233222221111223333334333333321221123444443444422211111111114411111111331111111111114433111111111111111111133333333333333311111111233333333000000022000002000000200022000000000011110111111111100000000000", "0000000000001111111111111100002000022000000220222000011100222333333322330000111344333333333343211111034333444444444411111111122221111114441111111112311133334444334221111113444444444434421111112444444444333441111111134443343333433331111111144444422332221111111112333433333333333211111110233333333200220000010000022222100222200000000111111111111111110000000000", "0000000000021111111111111110000000002002002220222100010002220222233223330000111344333333333344311110244333444444444411111111333333343344444111111113333334444444434321111113444444444444421111113444444444333444111111134444443334444331111111144444443333333311111110334443333444433211111111223333333222220000110000022222212211220110001111111111111111110000000000", "0000000000011111111111111100000000001002222202222000011100220222222233330000111343333333333344411111233333344444444431111111433333444444444311111113333334444444434311111134444444444334421111113444444444333344111111124444443333444331111111144444443333333331111110333443333444433311111111133333333322122000111000022222112211220110000011111111111111110000000000", "0000000000011111111111111110000000011122220001112000111111222002222233332000111323333333333344411111023333344444444431111113433333444444444211111124333334444444334411111134444444444334421111113444444444333344311111124444443333444333111111344444443333333332111111233443333333333301111111133333333322222000011100222221112212020000000011111111111111110000000000", "0000000000011111111111111110000000111000220122112000000000222222222233332110012322333333333344311111023333333444444421111113433334444444444211111124333334444444344411111124444444444444421111113444444443333333311111124444443333444333111111334444444333333332111111233443333333333301111111333333322222222000000000002001100220220000000011111111111111110000000000", "0000000000011111111111111110110000111200222122110000000002222222222233332110102333333333334344311100033333333444444431111112333333444444444411111113333333444444444311111134444444444443311111111444444443333333311111113444443333333333111111344444443333333333111111034442233333333300011112333333222222332000000000002100022220000000000011111111111111110000000000", "0000000000111111111111111100110000111022222110122000000002202222222233332110002333333333334333311100023333333444444431111112334333344444444411111113333333444444444311111134433443444443311111111444444443333333311111112344443333333333111111344444433333333333011111334432234333333300001102333333222222333200000000011100110001000000000011111111111111110000000000", "0000000000111111111111111100100000111200200111112000000002222222222332222110002333333333334433311000123343333444444431111112344333444444444311111133333334444444443311111124433443344443311111111444444443333333311111112333333333433333111111143334443343333433011111334432234333332211011111223333222222233200211002221100111011100000000011111111111111110000000000", "0000000000011111111111111100100000011202000111120000000022222222222222222110002333333333334433310011033333333344334431111112444333444444444311111134433334444444433211111124433443333433331111111333334433333334411111112333333333433333111111113333443444334433001111333432333333332211011111222333222222222000111002211000111211022000000011111111111111100000000000", "0000000000111111111111111100110000011102222111100000000022002222222222221111003333333333334433320011033333334433334431111112444333443344433311111144433344334434333211111123433333333333331111113333334433333334431111112333344334333333111111113333333344334443011110333333333333332211001111222233222222222000111002211000211011022000000111111111111111110000000000", "0000000000111111111111111100000000001111222221100000000022222222222222221110003332223333333333311011033333334433333441111111344333333334333311111144433344333333333211111123433333334434431111113333333443433334431111112333344444333333111111113333333343333442111100333333333333332211011111112222222222220000011202211100111111120000000011111111111111120000000000", "0000000000111111111111111100000000111111222222110000000022222222222222321110003332233344333333111111033333344433334441111111333334433333333311111124333334333333333211111123333333443444431111112333333444443333331111113333333344333333111111113333333344333433111100333333333333333211011111222222222222222000011002211100111211200000000011111111111111120000000000", "0000000000111111111111111100000000111111222222110000000022222222222222221120003332233344333333111100033333344433334431111111333444434333343311111124333334443333333211111123333333443344411111112333333444443333311111113333333334433333111111113333333344333333111110333333333333333311011110222222222222222000000002211102111210000000000011111111111111110000000000", "0000000000111111111111111100000000102111222220020000000000000220222022221120003333333333333333111101023333333334333331111112333343344433343311111123333334443333433211111123333333333334311111113333333333433333311111113333333334433333211111112221133333333333111101033333333333333311111100222222222222022000000000001102011202200000000000010011111111100000000000", "0000000000011111100011011100000000002111000220020000000000000000000000000100011333333333333331111100023333333333333331111112333333344333333311111123333333433333333111111113333333333332111111111333333333333333311111111333333333333333211111111111111333222233111111122233331111111111111100020020011022002000001000000000012200010000000000000000000002000000000000", "0000000000000101000000000000000000000100000000000000000001111000000000000000011111112222221111111111013333333333333311111111222233222222223311111113333222211333321111111111221111111111111111111222223333333333111111111222222233333333111111110111111100001111111111111111111111111111000110020000000000000000000000000000220010000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000200000001111200000001100022011111111111111111111111000222222220111111111111111111111111111111111111111111111111111111111111111111111111111111111111122111221122111111111111111111111111111111110001111111011111111111111111111111111111000000000000000000002011011000000000020000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000001111200000000110002111111111111111111111111100001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000210011010000000000000000000000000000001000000000000000000", "0000000000000000000000000000000000000000000100000000000000000000000000110000111111111111111111111111000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111112110111111111111111000000000100000000000000011100002200000000000000000000000000200000000000000000", "0000000000000000000000000000000000000000000100000000000000000000000000000000001110111111111111111111101111111111111111111111111111111111111111111111111111111111111111111111111111111211111111111111111111111111111111111111111111111111111111111111111111111111111122111211111100111021100000000011101020000000011101000000000200002000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000001000000000011000010111111111111111111111110001101111011111111111111111111111111111111111111111111111111111111111111111221111111111111111111111111111111111111111111111111111111111111110011111111111100122222200002000000110011000002000000000000000000000000010000000000000000000000000200110000000000", "0000000001001000000000000000000000000000000000000000000000000001002000000010000000111111111111111111111100000000011011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111220011111111111102222333332220002000110000000002110000000100000000000000211000000000000000101111111111100000000000", "0000000000011111011101111100000000000000000000000000000000001122222222000011000020011111111111111110111233333223331001111111111122112221111111111111111111111144441111111111122111111111111111113334323444411111111111111222231122211221111111113322232222231111111102222333333222222200000002022200000020000112010000022222111111000000000111111111111111100000000000", "0000000000111111111111111100000000020002211000000000000011121122001122000111000222222222311222111100002333333223333321111111333333333333333111111112211122444444443111111112444333333431111111124444444444443331111111111333333333333333111111233332233222233301111102333333333322222200000002222200002221101110010011112202011111000000001111111111111111100000000000", "0000000000111111111111111110000002211022111122220000000111201112221222000111000222223333333332111110033333322223333320111113333333333333344311111113333334444444443111111113343333334443331111124444444444443333301111113333333333333333311111233332233322223321111102333333333322222200001100220211122221100100000111111120111111110010000111111111111111100000000000", "0000000000111111111111111100000002111000111111220001000011011112211122001111000022233333333332111110233333222222333321211113333333333333344311111103333344444444443111111133343333334443331111124444444444433433320111113334333333333333311111133333233322222321111102333233333222222220021112222111122222020000000021111111111111010000000111111111111111100000000000", "0000000000111111111111111110000001111111111112200011200011222202211100000011000222333333333332011111233332222222333330011113333333333333343311111103333334444444443111111133333333334443331111124444444433333433320111113333333333333333311111133332233332222321111002333333333222322200001111222111222222020000000000011111111111110000000111111111111111100000000000", "0000000000011111111111111100000001111111111102210000000000010022211122220111000223333322333333011111333322222223333330110003333333333333333311111003333333344444443111111133343333334443331111134444444443333443321111112333333333333333000011133322233222222201111003333333333222332201001110222211222222221000000022211111111111110000000111111111111111100000000000", "0000000000111111111111111100000011111111111122011000000002222112211122200000000223332222333333011111333222222233333321100023333333334433333311111013433333344444442111111233333333443333311111124444444443333443321111112333333333333333000011133322233222222200111002333333333222222200011110222211222222110000000022211102111111111000001111111111111111100000000000", "0000000000111111111111111100000011111111111111110000000022221112222222000000002222222222223333001111322222222233333221100003343333334443333311111114443333344444442111111233333333444333311111124443334443333333321111102333333333333333000111133322223322222100011122222333322222222000001100022222000021110000001022221222111111110000101111111111111111100000000000", "0000000000011111111111111100000011111111111111110200000102211112222222200000002222222222223322000111222222222222332220000003333333333433333311101114443333444444442111111233333333443333311111114333334433333333321111102333333333333332001111133332233222222000011000220233222222222001111100022222222221110000000022221121111111110000001111111111111111000000000000", "0000000000011111111111111100000011111111111111100020010000111112222222000000002222222222223322212010022222222222222220000003333333333333333301001113333333443344331111111233333333333333311111113333333333334333321001110333333333333332001111123332233222222200021100220022222332222001111102222222100021112200000012211111111111100000001111111111111111000000000000", "0000000000011111111111111100000011111111111110220000000002111101110222000000022222222222223322000000222222222222222332000003333333333333333300011034333333333333331110011133333333333333311111113333333333334433321001022333333333333332001111122222223222222200011100222222222222222000110002222211112222110000000011221111111111110000001111111111111111000000000000", "0000000000011111111111111100000011111111111120022000000020222211112220000000002222222222222222000000222222322222222332000002333333333333333300000044433333333333333110011133333333333333311111113333333333334433321211022333333333332332001110222222223222220000001100222222222222222000000000222211122222100000011111221111111111100000001111111111111111000000000000", "0000000000111111111111111120000011111111111120110000001022222211112222000000000222222222222222010110022223322222223320000002333333333333333300000034333333333333333111111133333333333333311111113333333333333333311100022333333333332333110110022222222222220000001100222222222222222000001000222001112222201000000011222001112111100000000111111111111111000000000000", "0000000000111111111111111120000001111111111120110000000002202201122222000000000220222022200000110110022222222222233200110002333333333333333300010033333333333333333111111133333333333333311111003333333333333333311110220333333333333333100000022222222222222011001100022222202222222000000100020221122200100000000000020011110011200000000111111111111111000000000000", "0000000001111111111111111100000001111111111122110000000000000101100000000000000000000000000000000220022222222222332000011000233333333333333300101033333333333333333111111033333333333333331111022333333333333333311110222333333333333333010000222220222222222001011110022222002222200000000000020000002000000000000000000000100000000000100111111211000000000000000000", "0000000000000000111111111100000001111111110000000000010000000000000000000000000000000000000000000000020000220002322000011000003333333333333000010003333333333333330011111033333333333222221111002223222322222220011110000022333222222200000000222200222220000002101111000021000000000000000000000000000000000000010000000000000000000000000002000000000000000000000000", "0000000000000000000000000000000000000020000000000200100000000000000000000000000000000000000000000000000000000000020000000000000000000022202000000003333333322222000001110100002000002020002200002202020000220200001100000000222000000000000000000000002000000000001102000000000001000002000000000000000000000000000000000000000000000000000000000000000011000000000000", "0000000000000000000000000000000100000020000000002000110000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000010000000010000000000000020000000010000000000220000001100000002000000000000000000000000000000000001101022000000000000000000000000000000000000000000010000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000100000000000000110000000000000000000000000000000001000000000000000000000000000001000000000000000000000000000000000000000100000000000000000000002000000000000200000000000000010000000001000000000000000000000000000000001110000000000200000000000000000010000000001000000001000000000000000000000200000000000000010000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000000000101000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"] };

// demo/designs.mjs
var YARNS = ["#10143c", "#0b3ea8", "#371c62", "#671261", "#ac3a45"];
var X = [100.5, 120.5, 143.5, 166.5, 189, 212.5, 236, 256.5];
var Y = [52.5, 74.5, 96.5, 119, 142, 165];
var SIDE = 0.0605;
var dyeAt = (i, j) => +grid_default.rows[Math.min(grid_default.H - 1, Math.floor(j))][Math.min(grid_default.W - 1, Math.floor(i))];
var blocks = [];
for (let a = 0; a + 1 < X.length; a++) for (let b = 0; b + 1 < Y.length; b++) {
  let blue = 0;
  for (let j = Y[b]; j < Y[b + 1]; j++) for (let i = X[a]; i < X[a + 1]; i++) blue += dyeAt(i, j) === 1;
  blocks.push({ x: X[a], y: Y[b], w: X[a + 1] - X[a], h: Y[b + 1] - Y[b], blue });
}
blocks.sort((p, q) => p.blue - q.blue);
var rnd2 = (i, j, k) => {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483629) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var patch = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), u = e(x - i), v = e(y - j);
  return (rnd2(i, j, 1) * (1 - u) + rnd2(i + 1, j, 1) * u) * (1 - v) + (rnd2(i, j + 1, 1) * (1 - u) + rnd2(i + 1, j + 1, 1) * u) * v;
};
var grid = (x, y) => {
  const u = x / SIDE + 0.5, v = -y / SIDE + 0.5, i = Math.floor(u), j = Math.floor(v), q = Math.max(0, Math.min(0.999, 1.5 * patch(i / 4.3 + 0.37, j / 3.7 + 0.61) - 0.42 + 0.3 * rnd2(i, j, 2))), b = blocks[Math.floor(q * blocks.length)];
  return YARNS[dyeAt(b.x + (u - i) * b.w, b.y + (v - j) * b.h)];
};
var SQUARES = [[0.4, "#e8202a"], [0.329, "#4a1a33"], [0.274, "#8e69c8"], [0.214, "#2c4569"], [0.152, "#0b3ea8"], [0.06, "#4eabd3"]];
var squares = (size = 0.4) => (x, y) => {
  const near = (v) => Math.abs(v - size * Math.round(v / size)), r = 2 * Math.max(near(x), near(y)) * 0.4 / size;
  let c = SQUARES[0][1];
  for (const [s, q] of SQUARES) if (r < s) c = q;
  return c;
};

// demo/fibers.mjs
var alike = (name, fibre2, plies, tpi) => ({
  name,
  fibre: fibre2,
  plies,
  tpi,
  pack: 0.32,
  tex: yarns["reflect-wool"].tex * fibres[fibre2].density / fibres.wool.density
});
var yarnFor = {
  wool: "reflect-wool",
  cotton: "reflect-eco-cotton",
  acrylic: "red-heart-super-saver",
  nylon: alike("Heat-set carpet nylon", "nylon", 2, 4.5),
  polyester: alike("Heat-set carpet polyester", "polyester", 2, 4.5),
  silk: alike("Spun silk", "silk", 3, 4)
};
var shine = { wool: 1, cotton: 0.7, acrylic: 1.7, nylon: 5, polyester: 7, silk: 12 };
var cover = { wool: 1, cotton: 1, acrylic: 1, nylon: 1.2, polyester: 1.22, silk: 1.1 };
var sheen = { nylon: [0.34, 9], polyester: [0.5, 8], silk: [0.9, 5] };
var nap = { nylon: 0.03, polyester: 0.05, silk: 0.16 };
var ends = {
  wool: { bloom: 1, split: 1, uneven: 1 },
  acrylic: { bloom: 0.99, split: 0.97, uneven: 0.95 },
  cotton: { bloom: 0.96, split: 0.88, uneven: 0.72 },
  nylon: { bloom: 0.93, split: 1.12, uneven: 0.8 },
  polyester: { bloom: 0.95, split: 1.05, uneven: 0.8 },
  silk: { bloom: 0.98, split: 0.62, uneven: 0.5 }
};
var gleam = (to) => shine[to] * looks.wool.gloss / looks[to].gloss;
var ratio = (to, from, k) => looks[to][k] / looks[from][k];
var bend = (f) => f.modulus * dtexOf(f) / f.density;
var spring = (to, from) => (bend(fibres[to]) / bend(fibres[from])) ** 0.06;
var relook = (form, to, from) => ({ ...Object.fromEntries(["fuzz", "loft", "frizz"].map((k) => [k, form[k] * ratio(to, from, k)])), gloss: form.gloss * (shine[to] / shine[from]) ** 0.75 });
var finishes = {
  loop: { gloss: 0.07, fuzz: 110, loft: 0.5, frizz: 0.6 },
  braid: { gloss: 0.09, fuzz: 220, loft: 0.46, frizz: 0.55 },
  shag: { gloss: 0.3, fuzz: 230, loft: 0.75, frizz: 0.7 }
};
var combed = {
  wool: {},
  cotton: { clump: 0.023, lean: 0.095, girth: 0.081, curl: 14e-5, lift: 0.93, comb: [1, 0.18, 0] },
  acrylic: { lean: 0.112, girth: 0.106, curl: 21e-5 },
  nylon: { lean: 0.1, girth: 0.07, curl: 13e-5 },
  polyester: { lean: 0.105, girth: 0.075, curl: 14e-5 },
  silk: { clump: 0.026, lean: 0.15, girth: 0.055, curl: 6e-5, comb: [1, 0.18, 0] }
};
function redress(L, to, from) {
  if (L.kind === "knot") return { ...L, fiber: to };
  if (L.kind === "loop") {
    const width = L.fat * yarnOf(L.yarn).mm;
    return { ...L, yarn: yarnFor[to], fat: width * cover[to] / yarnOf(yarnFor[to]).mm, look: relook(finishes.loop, to, from) };
  }
  if (L.kind === "braid") return { ...L, look: relook(finishes.braid, to, from) };
  if (L.kind === "shag") {
    const s = spring(to, from), swing = L.swing ?? {};
    return {
      ...L,
      look: relook(finishes.shag, to, from),
      swing: {
        ...swing,
        stiffness: Math.min(0.97, (swing.stiffness ?? 0.8) * s),
        ...swing.curl ? { curl: swing.curl * Math.sqrt(ratio(to, from, "frizz")) } : {}
      }
    };
  }
  if (L.pairedCut) return { ...L, yarn: yarnFor[to], ends: { gloss: gleam(to), sheen: sheen[to] }, finish: { ...L.finish, ...combed[to] } };
  return { ...L, yarn: yarnFor[to], ends: { gloss: gleam(to), nap: nap[to] ?? 0, sheen: sheen[to], ...Object.fromEntries(Object.keys(ends.wool).map((k) => [k, ends[to][k] / ends[from][k]])) } };
}
function dress(carpet, to, from) {
  if (!to || to === from || carpet.dressed === to) return carpet;
  return { ...carpet, dressed: to, layers: carpet.layers.map((L) => redress(L, to, from)) };
}

// demo/picture.mjs
var PICTURE = "assets/picture.bin";
function pictureCarpet(raw, layer) {
  const n = (k) => raw[k] | raw[k + 1] << 8, w = n(0), h = n(2), d = n(4), map = raw.subarray(6 + 3 * d);
  if (!w || !h || !d || map.length < w * h) throw Error("This picture chart is damaged");
  const dyes = Array.from({ length: d }, (_, i) => "#" + [0, 1, 2].map((k) => raw[6 + 3 * i + k].toString(16).padStart(2, "0")).join(""));
  const edge = new Uint32Array(d);
  for (let x = 0; x < w; x++) {
    edge[map[x]]++;
    edge[map[(h - 1) * w + x]]++;
  }
  for (let y = 0; y < h; y++) {
    edge[map[y * w]]++;
    edge[map[y * w + w - 1]]++;
  }
  const rim = dyes[edge.indexOf(Math.max(...edge))], R = 0.16;
  const size = 2 * R * 1.02 / Math.hypot(w, h);
  const at2 = (x, y) => {
    const i = Math.floor(x / size + w / 2), j = Math.floor(h / 2 - y / size);
    return i < 0 || j < 0 || i >= w || j >= h ? rim : dyes[map[j * w + i]];
  };
  return { R, chart: { w, h, size }, layers: [{ ...layer, mirrored: true, at: at2 }] };
}

// demo/moss.mjs
var offsets = [0, 1.84, 3.24, 4.12, 4.91, 5.76, 6.62];
var span = 14.08;
var hash4 = (i, j) => {
  const n = Math.sin(i * 39.63 + j * 74.11) * 13867.15;
  return n - Math.floor(n);
};
var smooth = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
var columns = Array(32);
function column(i) {
  const k = i & 31;
  if (columns[k]?.i === i) return columns[k];
  const section = Math.round(i / 13), d = i - 13 * section, edge = Math.abs(d) >= 3;
  return columns[k] = {
    i,
    x: span * section + Math.sign(d) * offsets[Math.abs(d)],
    pitch: edge ? 0.765 : 1.085,
    stretch: edge ? 0.93 : 1.48,
    rows: Array(32)
  };
}
function site(col, j) {
  const { i, rows: rows2 } = col, k = j & 31;
  if (rows2[k]?.j === j) return rows2[k];
  return rows2[k] = {
    j,
    x: col.x + 0.36 * (hash4(i, j) - 0.5),
    z: (j + 0.38 * (hash4(i + 81, j) - 0.5) + 0.28 * (i & 1)) * col.pitch,
    v: hash4(i - 47, j),
    stretch: col.stretch
  };
}
function mossCut(x, y, out, k = 0, spread2 = 1) {
  let u = 10 * x, v = 10 * y;
  u += 0.19 * Math.sin(0.93 * v + 0.49 * u) + 0.088 * Math.sin(2.8 * v + 0.73 * u) + 0.023 * Math.sin(12 * u + 9 * v);
  v += 0.1 * Math.sin(1.84 * u + 0.4 * v) + 0.048 * Math.cos(3.9 * u - 2.6 * v) + 0.013 * Math.sin(14 * v + 12 * u);
  const band = Math.round(u / span), local = u - band * span;
  let index = 0;
  while (index < 6 && Math.abs(local) > 0.5 * (offsets[index] + offsets[index + 1])) index++;
  const centre = 13 * band + Math.sign(local) * index;
  let a = 50, b = 50, c = 50, first, second;
  for (let i = centre - 2; i <= centre + 2; i++) {
    const col = column(i);
    if (Math.abs(u - col.x) > 1.4 * col.stretch + 0.18) continue;
    const row = Math.round(v / col.pitch - 0.28 * (i & 1));
    for (let j = row - 2; j <= row + 2; j++) {
      const p = site(col, j), dz = Math.abs(v - p.z), dx = Math.abs(u - p.x) / col.stretch;
      if (dz > 1.65 || dx > 1.4) continue;
      const d = 0.39 * Math.sqrt(dx * dx + dz * dz) + 0.61 * Math.max(dx, dz);
      if (d < a) {
        c = b;
        b = a;
        a = d;
        second = first;
        first = p;
      } else if (d < b) {
        c = b;
        b = d;
        second = p;
      } else if (d < c) c = d;
    }
  }
  const seed = first.v;
  const crease = 0.5 * (b - a) - 0.028 * (1 - smooth(6 * (c - b)));
  const width = spread2 * (0.066 + 0.024 * seed + 0.015 * Math.sin(6 * v + 2 * u));
  const nick = 1 - smooth(Math.abs(Math.sin(4.6 * u - 3.8 * v + 15 * seed + 0.4 * Math.sin(9 * v))) / 0.059);
  const shoulder = smooth(crease / width) * (1 - 0.33 * nick * (1 - smooth(crease / 0.28)));
  const face = 0.8 + 0.2 * smooth(crease / 0.34);
  const height = 5 + 4 * shoulder * face * (0.327 + 0.082 * seed) / 0.367;
  if (out) {
    const t = Math.max(0, Math.min(1, (crease / width + 0.08) / 1.16));
    const slope = 0.04 / width * 6 * t * (1 - t) * face;
    let dx = 0, dy = 0;
    if (slope > 0) {
      for (let i = 0; i < 2; i++) {
        const p2 = i ? second : first, s = i ? -0.5 : 0.5;
        const a2 = (u - p2.x) / p2.stretch, b2 = v - p2.z;
        const r2 = 0.39 / (Math.sqrt(a2 * a2 + b2 * b2) || 1);
        const side = Math.abs(a2) > Math.abs(b2);
        dx += s * (a2 * r2 + (side ? 0.61 * Math.sign(a2) : 0)) / p2.stretch;
        dy += s * (b2 * r2 + (side ? 0 : 0.61 * Math.sign(b2)));
      }
      const X2 = 10 * x, Y2 = 10 * y;
      const p = 0.19 * Math.cos(0.93 * Y2 + 0.49 * X2), q = 0.088 * Math.cos(2.8 * Y2 + 0.73 * X2), r = 0.023 * Math.cos(12 * X2 + 9 * Y2);
      const h = 0.1 * Math.cos(1.84 * u + 0.4 * Y2), j = -0.048 * Math.sin(3.9 * u - 2.6 * Y2), l = 0.013 * Math.cos(14 * Y2 + 12 * u);
      dx += dy * (1.84 * h + 3.9 * j + 12 * l);
      dy = dy * (1 + 0.4 * h - 2.6 * j + 14 * l) + dx * (0.93 * p + 2.8 * q + 9 * r);
      dx *= 1 + 0.49 * p + 0.73 * q + 12 * r;
    }
    out[k] = dx * slope;
    out[k + 1] = dy * slope;
    out[k + 2] = 0;
    out[k + 3] = 0.55 * (1 - shoulder) ** 1.35;
  }
  return height / 9;
}
var cos = Math.cos(0.42);
var sin = Math.sin(0.42);
function bedroomCut(x, y, out, k = 0) {
  const b = y * cos - x * sin - 0.126;
  const a = x * cos + y * sin + 0.354 + 0.015 * Math.sin(31 * b + 0.49) + 4e-3 * Math.sin(80 * b);
  const z = b + 0.012 * Math.cos(34 * a - 0.72) + 45e-4 * Math.sin(71 * a);
  const length4 = mossCut(a, z, out, k, 0.8);
  if (out && (out[k] || out[k + 1])) {
    const da = 0.465 * Math.cos(31 * b + 0.49) + 0.32 * Math.cos(80 * b);
    const dz = -0.408 * Math.sin(34 * a - 0.72) + 0.3195 * Math.cos(71 * a);
    const gx = out[k] + out[k + 1] * dz, gy = out[k + 1] + gx * da;
    out[k] = gx * cos - gy * sin;
    out[k + 1] = gx * sin + gy * cos;
  }
  return length4;
}

// demo/film-patterns.mjs
var centered = (t) => t - Math.floor(t + 0.5);
function grain(i, j, k = 0) {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483629) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
var speck = (x, y, s = 0) => grain(Math.round(4207 * x), Math.round(3853 * y), s);
var dot6 = (x, y, r) => x * x + y * y < r * r;
var tick = (u, v, r) => Math.abs(u) < r && Math.abs(v) < r;
function line(u, v, start, step4, n, half) {
  const k = Math.round((u - start) / step4);
  return k >= 0 && k < n && tick(u - start - k * step4, v, half);
}
function portland(x, y) {
  x += 0.089;
  y -= 0.072;
  const p = 0.492, scale = Math.SQRT1_2 / p;
  const u = centered((x + y) * scale), v = centered((y - x) * scale);
  const f = speck(x, y), g = speck(x, y, 14);
  if (tick(u - 0.015, v - 0.064, 0.019) || line(v, u - 0.055, -0.429, 0.059, 3, 0.0195)) return f < 0.14 ? 14829127 : 15014961;
  if (line(v, u, 0.081, 0.0585, 6, 0.021)) return f < 0.2 ? 11756980 : 9918381;
  if (line(u, v, 0.204, 0.06, 4, 0.021)) return f < 0.18 ? 2711486 : 1526939;
  if (Math.abs(v) < 0.0195 && u > -0.438 && u < 0.168 || Math.abs(u) < 0.0195 && v > -0.445 && v < -0.012) return f < 0.14 ? 1523317 : 1583446;
  if (tick(u - 0.075, v + 0.061, 0.0184) || tick(u - 0.119, v + 0.105, 0.0184) || tick(u - 0.163, v + 0.15, 0.0184)) return 2109033;
  const du = centered(x / p * Math.SQRT1_2), dv = centered(y / p * Math.SQRT1_2);
  if (Math.abs(du) + Math.abs(dv) < 0.028 && Math.abs(u) > 0.31) return 2307185;
  if (Math.abs(du) < 0.033 && Math.abs(dv) > 0.055 && Math.abs(u) > 0.31 && Math.abs(v) > 0.31 && Math.abs(du) + Math.abs(Math.abs(dv) - 0.088) < 0.028) return 2700393;
  const ix = Math.round(x / 0.016), iy = Math.round(y / 0.016);
  if (dot6(x / 0.016 - ix, y / 0.016 - iy, 0.165)) {
    const d = grain(ix, iy, 99);
    if (d < 0.2) return 16748865;
    if (d < 0.43) return 1524581;
    if (d < 0.64) return 14237776;
    if (d < 0.8) return 9747429;
    return 9528233;
  }
  if (f < 0.038) return g < 0.5 ? 7455933 : 1533828;
  return f < 0.28 ? 3315860 : f < 0.57 ? 3258030 : f < 0.89 ? 2336680 : 4896938;
}
var hex = (x, y) => Math.max(x, 0.5 * x + Math.sqrt(3) * 0.5 * y);
function overlook(x, y) {
  const unit = 0.318;
  x = (x - 0.017) / unit;
  y = (-y + 0.068) / unit;
  const q = Math.abs(centered(x)), h = 0.86602540378, H = h + 1 / Math.sqrt(3);
  const t = y - H * Math.floor((y + H - h) / H);
  const a = hex(q, Math.abs(t));
  const b = hex(0.5 - q, Math.min(Math.abs(t - h), Math.abs(t + H - h)));
  const d = Math.min(a, b);
  if (d < 0.174) return 12790578;
  if (d < 0.302) return 4203818;
  if (t < 0 && (q < 0.062 || q > 0.438)) return 4203818;
  if (d < 0.434) return 16741675;
  return 4203818;
}
function green(x, y) {
  const f = speck(x, y, 17);
  return f < 0.23 ? 7966520 : f < 0.82 ? 8558654 : 8953158;
}
var designs = {
  pdx: { spec: { yarn: "reflect-wool", stitch: 275e-5, mm: 8.8 }, dye: portland, under: 1331276, style: { uneven: 0.88, clump: 0.105, lean: 0.13, vary: 0.055 } },
  hotel: { spec: { yarn: "red-heart-super-saver", stitch: 289e-5, mm: 13 }, dye: overlook, under: 4266259, style: { uneven: 1.04, clump: 0.12, lean: 0.15, vary: 0.06 } },
  green: { spec: { yarn: "reflect-wool", stitch: 278e-5, mm: 9, carve: bedroomCut, pairedCut: true }, dye: green, under: 4739871, style: { uneven: 0.64, clump: 0.03, lean: 0.118, vary: 0.025, wander: 0.33, girth: 0.115, curl: 24e-5, curlLength: 0.011, shade: 0.69 } }
};

// demo/places.mjs
var tau2 = Math.PI * 2;
var centered2 = (x) => x - Math.round(x);
var fibre = (x, y, k) => grain(Math.round(x * 4103), Math.round(y * 3919), k);
var wool2 = "reflect-wool";
var roll = (x, y, s) => Math.sin(13 * x + s) * Math.cos(16 * y - s) + 0.52 * Math.sin(39 * x - 24 * y + s);
function marquis(x, y) {
  const scale = 0.218;
  const u = x / scale, v = y / scale;
  const a = Math.abs(centered2(u)), b = Math.abs(centered2(v));
  const r = Math.hypot(a, b), phi = Math.atan2(b, a);
  const hue = roll(x, y, 0.7), speck2 = fibre(x, y, 43);
  const brass = hue > 0.54 ? 16237417 : hue < -0.45 ? 12943708 : 15052146;
  const dx = Math.min(a, b), dy = Math.max(a, b);
  const rib = Math.min(Math.abs(r - 0.112), Math.abs(r - 0.237), Math.abs(r - 0.316), Math.abs(r - 0.405));
  if (r < 0.034 || rib < 0.011 || Math.abs(r - 0.481) < 9e-3) return brass;
  const spokes = (r < 0.23 ? 12 : 24) / tau2;
  if (r < 0.485 && Math.abs(centered2(phi * spokes)) * r / spokes < 88e-4) return brass;
  if (r > 0.402 && (Math.abs(a - b) < 0.017 || Math.abs(0.5 - dy + dx * 0.71 - 0.287) < 0.014 || Math.abs(Math.hypot(0.5 - a, 0.5 - b) - 0.143) < 0.013)) return brass;
  const tile = grain(Math.round(u), Math.round(v), Math.floor(phi * 24 / tau2) + Math.floor(r * 10) * 51);
  if (r < 0.222) return speck2 > 0.8 ? 4605798 : 2435398;
  if (r > 0.448 && tile > 0.49) return tile > 0.77 ? 12077111 : 8401484;
  return tile + hue * 0.12 > 0.57 ? 6436439 : speck2 > 0.93 ? 7754102 : 3290451;
}
var ink = 4203305;
var madder2 = 9716014;
var date = 6697770;
var straw = 13670478;
var tea = 12025158;
var ivory2 = 15719605;
var indigo2 = 2634042;
function blossom(x, y, r) {
  const a = Math.atan2(y, x), h = Math.hypot(x, y) / r;
  if (h < 0.16) return straw;
  if (h < 0.28) return ink;
  const edge = h + 0.135 * Math.cos(8 * a);
  if (edge < 0.56) return madder2;
  if (edge < 0.71) return ivory2;
  if (edge < 0.91) return date;
  if (edge < 1.04) return ink;
}
function brocade(x, y) {
  const p = Math.max(x, y);
  if (p > 1.12) return 10975566;
  if (p > 1.055) return p < 1.083 ? ink : p < 1.102 ? tea : ivory2;
  if (p > 0.868) {
    const u = x > y ? y * 6 : x * 4, d2 = centered2(u), e = p - 0.963;
    const flower2 = blossom(d2 * 0.22, e, 0.086);
    if (flower2) return flower2;
    if (Math.abs(e + 0.049 * Math.cos(u * tau2)) < 0.012) return straw;
    if (Math.abs(d2) > 0.34 && Math.abs(e) < 0.045) return madder2;
    return indigo2;
  }
  if (p > 0.825) return p > 0.856 ? straw : p > 0.84 ? ink : tea;
  if (p > 0.779) {
    const scallop = x > y ? 12 * y : 8 * x;
    if (p > 0.816 - 0.032 * Math.cos(scallop * tau2)) return date;
  }
  const cor = Math.abs(x - 0.706) * 0.9 + Math.abs(y - 0.706);
  if (cor < 0.204) return blossom((x - 0.706) * 0.73, y - 0.706, 0.089) ?? (cor < 0.16 ? madder2 : tea);
  const t = Math.atan2(y, x), d = Math.hypot(x, y);
  const rim = d + 0.041 * Math.cos(8 * t) + 0.022 * Math.cos(16 * t);
  if (d < 0.107) return blossom(x, y, 0.115) ?? date;
  if (rim < 0.18) return date;
  if (rim < 0.225) return straw;
  if (rim < 0.265) return ink;
  if (rim < 0.355) return d < 0.32 + 0.02 * Math.sin(20 * t) ? madder2 : tea;
  const petals = Math.abs(centered2(t * 16 / tau2));
  if (rim < 0.525) {
    const petal = blossom(petals * 0.17, d - 0.425, 0.063);
    return petal ?? (rim > 0.486 ? date : ink);
  }
  if (d < 0.63 - 0.12 * petals) return d > 0.585 - 0.12 * petals ? tea : indigo2;
  if (d < 0.7 - 0.22 * petals) return date;
}
function bungalow(x, y) {
  const f = fibre(x, y, 229);
  const a = Math.abs(centered2(x / 0.624) * 2), b = Math.abs(centered2(y / 0.858) * 2);
  const color2 = brocade(a, b);
  return f < 0.014 ? tea : color2 ?? (f < 0.15 ? 13149557 : f > 0.88 ? 15389610 : 14598803);
}
function jungle(x, y) {
  const f = fibre(x, y, 315) + 0.102 * roll(x, y, 3.8);
  return f < 0.12 ? 3425314 : f < 0.44 ? 6321695 : f < 0.73 ? 8492329 : f < 0.95 ? 10398262 : 12502094;
}
function sunset(x, y) {
  const s = y + 0.098 * Math.sin(9 * x + 0.44) + 0.035 * Math.cos(16 * x - 1.57);
  const t = centered2(s / 0.352 + 0.055) + 0.5;
  return t < 0.19 ? 16178609 : t < 0.39 ? 15245623 : t < 0.59 ? 14900007 : t < 0.75 ? 10891559 : t < 0.92 ? 5710385 : 15245447;
}
function study(id, name, about, R, layer, options = {}) {
  const { place: place2 = true, ...rest } = options;
  return {
    id,
    name,
    about,
    place: place2,
    shag: layer.kind === "shag",
    make: async () => ({ R, ...rest, layers: [{ mirrored: true, ...layer }] })
  };
}
function fromFilm(key, settings2) {
  const { spec, dye, style } = designs[key];
  return { ...spec, at: dye, finish: style, under: designs[key].under, ...settings2 };
}
var places = [
  study(
    "pdx",
    "Portland Airport",
    "PDX \xB7 8.8 mm cut pile",
    0.509,
    fromFilm("pdx", { budget: 112e3, even: 0.55, light: 1.16 })
  ),
  study(
    "overlook",
    "Overlook Hotel",
    "The Shining \xB7 13 mm cut pile",
    0.39,
    fromFilm("hotel", { budget: 96e3, even: 0.65, light: 1.17 })
  ),
  study(
    "sid",
    "Sid\u2019s bedroom",
    bedroomLabel("wool"),
    0.18,
    fromFilm("green", { even: 0.72, light: 1.23, shear: true, dome: 0.23, full: 1.69 })
  ),
  study(
    "sunset",
    "Sunset shag",
    "Retro waves \xB7 38 mm shag",
    0.137,
    {
      kind: "shag",
      stitch: 342e-5,
      mm: 38,
      fat: 154e-5,
      at: sunset,
      light: 1.18,
      swing: { lift: 0.77, clump: 0.203, curl: 24e-4, curlLength: 0.017, stiffness: 0.86, vary: 0.14, lean: 0.13 }
    },
    { under: 0.22, place: false }
  ),
  study(
    "marquis",
    "Marriott Marquis",
    "Atlanta \xB7 7 mm cut pile",
    0.266,
    { yarn: wool2, stitch: 264e-5, mm: 7, fine: true, at: marquis, budget: 128e3, light: 1.38 }
  ),
  study(
    "dude",
    "The Dude\u2019s rug",
    "The Big Lebowski \xB7 5 mm pile",
    0.358,
    { yarn: wool2, stitch: 224e-5, mm: 5, fine: true, at: bungalow, budget: 142e3, light: 1.29 }
  ),
  study(
    "jungle",
    "Jungle Room",
    "Graceland \xB7 55 mm shag",
    0.14,
    {
      kind: "shag",
      stitch: 367e-5,
      mm: 55,
      fat: 166e-5,
      at: jungle,
      light: 1.18,
      swing: { lift: 0.73, clump: 0.44, curl: 31e-4, curlLength: 0.024, stiffness: 0.765, vary: 0.19, lean: 0.18 }
    },
    { under: 0.22 }
  )
];

// demo/rewind.mjs
var wrap2 = (x, p) => x - p * Math.round(x / p);
var spot = (x, y, r) => x * x + y * y < r * r;
var fleck = (x, y) => grain(Math.round(3579 * x), Math.round(3923 * y), 113);
var tau3 = Math.PI * 2;
function lodge(x, y) {
  const stripe = wrap2(y - 0.75 * Math.abs(wrap2(x, 0.184)) + 0.042, 0.112);
  return Math.abs(stripe) < 0.028 ? fleck(x, y) < 0.14 ? 4795954 : 2498340 : 16773071;
}
function lobby(x, y) {
  const edge = Math.abs(wrap2(x, 0.54));
  if (edge > 0.194) {
    if (edge < 0.202 || edge > 0.253 && edge < 0.261) return 16763261;
    const u2 = wrap2(y, 0.052);
    if (Math.abs(edge - 0.228) + Math.abs(u2) < 0.022) return 16229267;
    return 7345211;
  }
  const j = Math.round(y / 0.106), u = wrap2(x + 0.072 * (j % 2), 0.144), v = wrap2(y, 0.106) + 0.041;
  const d = Math.hypot(u, v), a = Math.atan2(u, v);
  if (Math.abs(a) < 1.06 && d < 0.079) {
    if (d < 9e-3 || d > 0.072 || Math.abs(Math.sin(6 * a)) * d < 0.013) return 16764034;
    return d > 0.04 ? 15626625 : 10231110;
  }
  return 12789575;
}
function puff(x, y) {
  const j = Math.round(y / 0.146);
  const u = wrap2(x + 0.113 * (j % 2), 0.226), v = wrap2(y, 0.146);
  return spot(u + 0.049, v + 9e-3, 0.024) || spot(u + 0.015, v - 9e-3, 0.04) || spot(u - 0.027, v - 4e-3, 0.032) || spot(u - 0.055, v + 0.012, 0.022) || Math.abs(u) < 0.051 && v > -0.033 && v < 0;
}
var clouds = (x, y) => puff(x, y) ? 16776689 : fleck(x, y) < 0.17 ? 8963821 : 5613541;
function rose2(u, v, n) {
  const a = Math.atan2(v, u), r = Math.hypot(u, v);
  if (r < 8e-3) return 16764528;
  if (r < 0.019 + 4e-3 * Math.cos(5 * a)) return 10958912;
  if (r < 0.035 + 6e-3 * Math.cos(6 * a + 0.6)) return n ? 15171192 : 12798538;
  if (r < 0.044 + 6e-3 * Math.cos(6 * a + 0.6)) return 16756890;
  if ((Math.abs(u) - 0.045) ** 2 + 4 * (v - 0.48 * u) ** 2 < 68e-5) return 5141338;
}
function apartment(x, y) {
  const X2 = wrap2(x, 0.586), Y2 = wrap2(y, 0.748);
  const e = Math.min(0.293 - Math.abs(X2), 0.374 - Math.abs(Y2));
  if (e < 0.018 || Math.abs(e - 0.111) < 6e-3) return e < 9e-3 ? 2236211 : 12883032;
  if (e < 0.104) {
    const side = 0.293 - Math.abs(X2) < 0.374 - Math.abs(Y2), u2 = side ? Y2 : X2;
    return rose2(wrap2(u2, 0.137), e - 0.063, 1) ?? (Math.abs(e - 0.063 - 0.022 * Math.sin(u2 * 48)) < 5e-3 ? 11183469 : 2433589);
  }
  const j = Math.round(Y2 / 0.117), u = wrap2(X2 - 0.077 * (j % 2), 0.154), v = wrap2(Y2, 0.117);
  return rose2(u, v, j % 2) ?? (Math.abs(v + 0.023 * Math.sin(u * 44)) < 4e-3 ? 8687971 : 15981232);
}
function arcade(x, y) {
  const j = Math.round(y / 0.19), u = wrap2(x + j % 2 * 0.136, 0.272), v = wrap2(y, 0.19);
  const X2 = u + 0.024, Y2 = v - 0.012, orbit = Math.abs(Math.hypot(X2, (Y2 - X2 * 0.42) * 3.6) - 0.072);
  if (orbit < 8e-3 && (Y2 < X2 * 0.42 || !spot(X2, Y2, 0.044))) return 6422527;
  if (spot(X2, Y2, 0.044)) return wrap2(Y2 + X2 * 0.38, 0.034) < -5e-3 ? 16729997 : 10243071;
  const a = Math.abs(u - 0.081), b = Math.abs(v - 0.046);
  if (Math.sqrt(a) + Math.sqrt(b) < 0.209) return 16768056;
  const p = wrap2(u + 0.012, 0.064), q = wrap2(v, 0.063);
  if (p * p + q * q < 37e-6) return 7647231;
  if (u > 0.033 && u < 0.117 && Math.abs(v + 0.038 - 0.016 * Math.sin(u * 165)) < 6e-3) return 16726147;
  return fleck(x, y) < 0.09 ? 4207764 : 1315893;
}
function daisies(x, y) {
  const j = Math.round(y / 0.169), u = wrap2(x + 0.098 * (j % 2), 0.196), v = wrap2(y, 0.169);
  const a = Math.atan2(v, u), r = Math.hypot(u, v), gold = (Math.round(x / 0.196 + j % 2 / 2) + j) % 2;
  if (r < 0.023) return gold ? 16638617 : 8730162;
  if (r < 0.031) return 15633194;
  if (r < 0.077 + 0.016 * Math.cos(8 * a + 0.4 * j)) return gold ? 15753508 : 16772544;
  return 3626047;
}
function diner(x, y) {
  const u = (x + y) / 0.145, v = (y - x) / 0.145;
  const a = Math.abs(wrap2(u, 1)), b = Math.abs(wrap2(v, 1));
  if (a + b > 0.79) return 2374726;
  if (Math.max(a, b) > 0.448) return 7522751;
  if (Math.abs((Math.round(u) + Math.round(v)) % 2)) return 16774623;
  return Math.sqrt(a) + Math.sqrt(b) < 0.54 ? 16767886 : 14038066;
}
function beni(x, y) {
  const u = x + 4e-3 * Math.cos(y * 52) + 2e-3 * Math.sin(x * 99 + y * 43);
  const v = y + 6e-3 * Math.sin(x * 33) + 3e-3 * Math.cos(62 * y);
  const d = Math.min(Math.abs(wrap2(u + v * 0.64 + 0.077, 0.154)), Math.abs(wrap2(u - v * 0.64 + 0.077, 0.154)));
  return d < 7e-3 ? 3156007 : fleck(x, y) < 0.2 ? 14535084 : 16313043;
}
function lotus(x, y) {
  const a = wrap2(x, 0.608), b = wrap2(y, 0.816);
  const edge = Math.min(0.304 - Math.abs(a), 0.408 - Math.abs(b));
  const red = 10760740, ochre2 = 15116117, blue = 3366245, flax = 16768921;
  if (edge < 0.096) {
    if (Math.abs(wrap2(edge, 0.048)) < 6e-3) return blue;
    const u2 = wrap2(0.304 - Math.abs(a) < 0.408 - Math.abs(b) ? b : a, 0.06);
    const diamond2 = Math.abs(u2) + Math.abs(wrap2(edge - 0.024, 0.048));
    return diamond2 < 0.01 ? red : diamond2 < 0.022 ? flax : edge < 0.048 ? red : ochre2;
  }
  const u = Math.abs(wrap2(a + 0.052, 0.104)), v = Math.abs(wrap2(b + 0.052, 0.104));
  const p = Math.max(u, v), q = Math.min(u, v);
  if (p > 0.046) return ochre2;
  if (p + q < 0.012) return blue;
  if (Math.abs(p - 0.028) + q < 0.021) return q < 5e-3 && p > 0.024 ? blue : flax;
  return p + q > 0.073 ? blue : red;
}
function tianjin(x, y) {
  const u = wrap2(x, 0.56), v = wrap2(y, 0.65), gold = 16104528;
  for (const [cx, cy, r] of blooms) {
    const a = Math.atan2(v - cy, u - cx), d = Math.hypot(u - cx, v - cy) / r;
    if (d < 0.19) return gold;
    if (d < 0.5 + 0.09 * Math.cos(5 * a)) return 13124202;
    if (d < 0.82 + 0.15 * Math.cos(7 * a)) return 16748188;
    if (d < 1 + 0.12 * Math.cos(7 * a)) return 16768707;
  }
  const X2 = u + 0.082 - 0.47 * v - 0.046 * Math.sin(v * 17);
  if (v < 0.206 && Math.abs(X2) < 6e-3) return 2842961;
  if (v < 0.18 && Math.abs(X2) < 0.094 && Math.abs(wrap2(v - 0.66 * Math.abs(X2), 0.115)) < 0.018 * Math.sin(Math.abs(X2) * 33)) return X2 < 0 ? 1613713 : 8703916;
  if (Math.abs(u - 0.149) < 4e-3 && v > 0.11) return gold;
  if (Math.hypot((u - 0.149) * 1.3, v - 0.152) < 0.057) return Math.abs(wrap2(u - 0.149, 0.028)) < 5e-3 ? gold : 15683655;
  if (Math.abs(u - 0.149) < 8e-3 && v > 0.041 && v < 0.12) return 16759108;
  const t = Math.min(0.28 - Math.abs(u), 0.325 - Math.abs(v));
  return t < 0.052 ? 2106963 : t < 0.06 ? gold : 6568067;
}
var blooms = [[-0.112, -0.097, 0.084], [-0.046, 0.027, 0.061], [0.028, 0.164, 0.052], [-0.213, -0.197, 0.044]];
function sample(id, name, source, R, mm, at2, options = {}) {
  const { place: place2 = false, cut, stitch = 265e-5, light = 1.33 } = options;
  return {
    id,
    name,
    about: source + " \xB7 " + mm + " mm pile",
    place: place2,
    rewind: true,
    make: async () => ({ R, layers: [{ mirrored: true, yarn: "reflect-wool", stitch, mm, at: at2, cut, light, fine: mm <= 10, budget: 112e3 }] })
  };
}
var rewind = [
  sample("lodge", "Red Room", "Twin Peaks floor", 0.204, 9, lodge, { place: true, cut: (x, y) => lodge(x, y) === 16773071 ? 1 : 0.79 }),
  sample("budapest", "Grand Budapest", "Hotel lobby study", 0.246, 8, lobby, { place: true }),
  sample("clouds", "Andy\u2019s clouds", "Toy Story wallpaper", 0.192, 14, clouds, { place: true, cut: (x, y) => puff(x, y) ? 1 : 0.61, stitch: 3e-3 }),
  sample("monica", "Monica\u2019s rug", "Friends", 0.279, 7, apartment, { place: true }),
  sample("arcade", "Midnight arcade", "1990s blacklight", 0.238, 6, arcade, { light: 1.5 }),
  sample("daisy", "Flower power", "1960s lounge", 0.21, 15, daisies, { cut: (x, y) => daisies(x, y) === 3626047 ? 0.67 : 1, stitch: 3e-3 }),
  sample("diner", "Cherry soda", "1950s diner", 0.191, 8, diner),
  sample("beni", "Beni Ourain", "Moroccan diamonds", 0.164, 24, beni, { stitch: 33e-4, light: 1.14 }),
  sample("pazyryk", "Pazyryk", "Lotus cross study", 0.29, 5, lotus, { stitch: 225e-5, light: 1.46 }),
  sample("tianjin", "Tianjin", "Art Deco lanterns", 0.25, 9, tianjin, { light: 1.4 })
];

// demo/styles.mjs
var embedded = /* @__PURE__ */ new Map();
function supplyChart(file, bytes) {
  embedded.set(file, new Blob([bytes]));
}
var chart = async (file) => {
  const asset = embedded.get(file) ?? globalThis.orbCharts?.[file];
  return asset ? new Response(asset) : fetch(file);
};
var WOOL = "reflect-wool";
var ACRYLIC = "red-heart-super-saver";
var get = async (f) => new Uint8Array(await new Response((await chart(f)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
var mixed = (...c) => (x, y, i) => {
  let u = rnd(i, 2, 71), k = 0;
  while (k < c.length - 1 && u > c[k][1]) u -= c[k++][1];
  return c[k][0];
};
var step3 = (v, n) => (v % n + n) % n;
var knots = (file, { R, stitch, ...L }) => async (input) => {
  const base = { kind: "knot", fiber: "wool", variation: 0.6, seed: 31, budget: 74e3, fine: true, stitch, ...L };
  if (input?.defer) return { R, fit: true, layers: [base], pendingChart: true };
  const raw = await get("assets/carpet-" + file + ".bin"), n = (k) => raw[k] | raw[k + 1] << 8, w = n(0), h = n(2), d = n(4), dye = raw.subarray(6, 6 + 3 * d), at2 = raw.subarray(6 + 3 * d);
  const size = 2 * 82 / 180 * Math.PI * R / h, v = [0, 0, 0];
  return { R, fit: true, chart: { w, h, size }, layers: [{ ...base, at: (x, y, _, zoom = 1) => {
    const half = Math.max(0, stitch * zoom / size / 2 - 0.25);
    let a = x / size + w / 2, b = h / 2 - y / size;
    const e = h * 0.016;
    a = Math.min(w - e, Math.max(e, a));
    b = Math.min(h - e, Math.max(e, b));
    let m = 0;
    v.fill(0);
    for (let j = Math.floor(b - half); j <= Math.floor(b + half); j++) for (let i = Math.floor(a - half); i <= Math.floor(a + half); i++) if (i >= 0 && j >= 0 && i < w && j < h) {
      const q = at2[j * w + i];
      for (let k = 0; k < 3; k++) v[k] += dye[3 * q + k] ** 2;
      m++;
    }
    return "#" + v.map((q) => Math.round(Math.sqrt(q / m)).toString(16).padStart(2, "0")).join("");
  } }] };
};
var perInch = (k) => 0.0254 / Math.sqrt(k);
var heart = (x, y) => {
  x /= 0.0496;
  y = y / 0.0496 + 0.12;
  const a = x * x + y * y - 1;
  return a * a * a - x * x * y * y * y;
};
var LINE = 7;
var sew = (x, y, s, u) => {
  const red = heart(x, y) < 0, row = Math.floor((s + 22e-4 * drift2(x / 0.03, y / 0.09, 41)) / 32e-4);
  if (red && row <= LINE && heart(x * 1.09, y * 1.09 + 5e-4) >= 0) return -2 * LINE - 0.05 + Math.atan2(x, y + 0.01) / 100;
  const lap = (red ? 0 : 7) - row, back2 = !!(lap % 2) === red;
  return 2 * lap + (red ? 0 : 1) + 0.45 * (1 + (back2 ? -2 : 2) * u);
};
var diamondRepeat = 0.088;
var diamond = (x, y) => {
  const s = diamondRepeat, u = Math.abs(step3(x + s / 2, s) - s / 2), v = Math.abs(step3(y + s / 2, s) - s / 2);
  return u + v < 0.031;
};
var wave = (x, y) => {
  const r = y + 0.016 * Math.sin(x * 42);
  return 0.5 + 0.5 * Math.cos(r * 2 * Math.PI / 0.034);
};
var originals = [
  { id: "loop", name: "Loop pile", about: "Wool, 5 mm loops", make: async () => ({ R: 0.1, layers: [{ kind: "loop", yarn: WOOL, stitch: 46e-4, row: 31e-4, loop: 0.0145, fat: 1.95, at: mixed(["#d9cdb6", 0.62], ["#c0ae90", 0.22], ["#8b7760", 0.11], ["#5d5148", 0.05]) }] }) },
  { id: "chunky", name: "Chunky loop", about: "Four-strand wool, 13 mm loops", make: async () => ({ R: 0.12, layers: [{ kind: "loop", yarn: WOOL, stitch: 0.0112, row: 64e-4, loop: 0.034, fat: 4.5, at: () => "#2b7591" }] }) },
  { id: "squares", name: "Cut pile", about: "Squares, acrylic, 13 mm", make: async () => ({ R: 0.12, layers: [{ yarn: ACRYLIC, stitch: 31e-4, mm: 13, at: squares(0.4) }] }) },
  { id: "grid", name: "Sheared grid", about: "Acrylic \xB7 11 mm cut pile", make: async () => ({ R: 0.12, layers: [{ yarn: ACRYLIC, stitch: 305e-5, mm: 11, ...shearedGrid, at: grid }] }) },
  { id: "cutloop", name: "Cut and loop", about: "Wool, 13 mm tufts over 5 mm loops", make: async () => ({ R: 0.12, backingRepeat: diamondRepeat, layers: [{ yarn: WOOL, stitch: 32e-4, mm: 13, where: diamond, at: () => "#c8502e" }, { kind: "loop", yarn: WOOL, stitch: 46e-4, row: 31e-4, loop: 0.0145, fat: 1.95, where: (x, y) => !diamond(x, y), light: 0.92, at: () => "#eadfca" }] }) },
  { id: "carved", name: "Carved", about: "Wool, shorn from 20 to 9 mm", make: async () => ({ R: 0.12, layers: [{ yarn: WOOL, stitch: 32e-4, mm: 20, at: () => "#f1e6d2", cut: (x, y) => 0.45 + 0.55 * wave(x, y) ** 0.7 }] }) },
  { id: "shag", shag: true, name: "Rust shag", about: "Loose yarn \xB7 45 mm shag", make: async () => ({ R: 0.12, under: 0.42, layers: [{ kind: "shag", stitch: 35e-4, mm: 45, at: mixed(["#c4452a", 0.6], ["#d9683a", 0.25], ["#9c2d22", 0.15]) }] }) },
  { id: "heart", name: "Half tufted", about: "Heart, acrylic, 18 mm, going in through the cloth", make: async () => ({ R: 0.07, layers: [{ yarn: ACRYLIC, stitch: 32e-4, mm: 18, at: (x, y) => heart(x, y) < 0 ? "#d9273b" : "#f3a3bf", edge: heart, sew, begin: { to: [-0.55, -0.27, 0.79], way: [-0.6, 0.75, 0] } }] }) },
  { id: "park", name: "Many heights", about: "Central Park, wool, 7 to 14 mm", make: async (input) => {
    const layer = { yarn: WOOL, stitch: 31e-4, mm: 14 };
    if (input?.defer) return { R: 0.16, layers: [layer], pendingChart: true };
    const { w, h, at: at2 } = await parkMap(await (await chart("assets/park-2.bin")).arrayBuffer()), S = STEP / 10 * 0.62, kind = (x, y, R) => {
      const f = Math.min(1, (0.16 / R) ** 1.5);
      return at2[Math.max(0, Math.min(h - 1, Math.floor((y + 1.784 * f) / S + h / 2))) * w + Math.max(0, Math.min(w - 1, Math.floor((x + 0.215 * f) / S + w / 2)))];
    };
    return { R: 0.16, layers: [{ ...layer, at: (x, y, i, z, R = 0.16) => LOOKS.fall.dyes[kind(x, y, R)], cut: (x, y, R = 0.16) => KINDS[kind(x, y, R)][1] }] };
  } },
  { id: "landscapes", woven: true, name: "Hand knotted, Louvre, 1680", about: "90 knots a square inch", make: knots("landscapes", { R: 0.24, stitch: perInch(90), mm: 5.5, yarn: { fibre: "wool", tex: 450, plies: 2, tpi: 5, pack: 0.32 }, light: 2 }) },
  { id: "fame", woven: true, name: "Hand knotted, Louvre, 1668\u201377", about: "90 knots a square inch", make: knots("fame", { R: 0.24, stitch: perInch(90), mm: 5.5, yarn: { fibre: "wool", tex: 450, plies: 2, tpi: 5, pack: 0.32 }, light: 2.7 }) },
  { id: "ardabil", woven: true, name: "Hand knotted, Ardabil, 1539\u201340", about: "340 knots a square inch", make: knots("ardabil", { R: 0.15, stitch: perInch(340), mm: 2.4, yarn: { fibre: "wool", tex: 120, plies: 2, tpi: 7, pack: 0.32 }, light: 1.6 }) },
  { id: "braided", name: "Braided", about: "Hand braided wool, 12 mm", make: async () => ({ R: 0.105, layers: [{ kind: "braid", stitch: 0.012, mm: 7, at: () => "#694736", wool: ["#a44831", "#c57043", "#e5c798", "#537577", "#284758", "#71908a", "#d4a66e", "#843a30"] }] }) },
  { id: "picture", name: "Your picture", about: "Any image \xB7 7 mm wool pile", make: async (input) => {
    const layer = { yarn: WOOL, stitch: 24e-4, mm: 7, fine: true, budget: 128e3, light: 1.36 };
    return input?.defer ? { R: 0.16, layers: [layer], pendingChart: true } : pictureCarpet(await get(PICTURE), layer);
  } }
];
var all = [places[0], woven2, places[1], flowing[0], places[2], places[3], flowing[1], ...places.slice(4), ...rewind, ...originals.filter((s) => s.shag), ...originals.filter((s) => !s.shag)];
var styles = all.map((s) => ({ ...s, spun: s.make, make: async (input) => finish(s.id, await s.make(input), input) }));
function finish(id, carpet, input) {
  const { fiber, dyes } = settings(id, input);
  return recolor(dress(carpet, fiber, nativeFiber(id)), dyes);
}

// demo/swatch.mjs
function swatch2(format, params) {
  return {
    ...params,
    format,
    light: 1.27,
    most: 4e5,
    ...format === "rug" ? { width: 0.34, depth: 0.51 } : { width: 0.4, depth: 0.6, repeat: 0.21 }
  };
}
var yarns2;
var list = () => yarns2 ??= paletteOf({ R: 0.111, layers: [{ stitch: 17e-4, chartSize: [0.305, 0.387], at: garden({ width: 0.305, depth: 0.387 }) }] });
function dyed({ dyes, ...options }) {
  const change = dyes && redye(list(), dyes);
  if (!change) return options;
  const at2 = garden({ width: options.width ?? 0.4, depth: options.depth ?? 0.6, format: options.format ?? "rug", repeat: options.repeat ?? 0.23 });
  return { ...options, dye: (...a) => change(at2(...a)) };
}

// demo/rug.mjs
import { Group as Group6, Mesh as Mesh10, PlaneGeometry as PlaneGeometry3, BoxGeometry as BoxGeometry3, MeshStandardMaterial as MeshStandardMaterial3, Color as Color14 } from "three/webgpu";

// demo/recipes.mjs
var floors2 = /* @__PURE__ */ new Set([
  ...rewindIds,
  "pdx",
  "persian",
  "overlook",
  "sid",
  "marquis",
  "dude",
  "squares",
  "grid",
  "sunset",
  "jungle",
  "shag",
  "loop",
  "chunky",
  "carved",
  "cutloop",
  "park",
  "picture"
]);
var historic = (id) => ["ardabil", "fame", "landscapes"].includes(id);
function surfaceKind(id) {
  if (id === "long" || id === "hair") return "mesh";
  return floors2.has(id) ? "level" : null;
}
var chartName = (id) => id === "picture" ? "assets/picture.bin" : id === "park" ? "assets/park-2.bin" : historic(id) ? "assets/carpet-" + id + ".bin" : null;

// demo/rug.mjs
var layable = (id) => historic(id) || surfaceKind(id) === "level";
function rugSize(id, chart2) {
  if (chart2) {
    const long = 1.8, k = long / Math.max(chart2.w, chart2.h);
    return { width: +(chart2.w * k).toFixed(2), depth: +(chart2.h * k).toFixed(2), fixed: true };
  }
  return { width: 1.2, depth: 1.8, fixed: false };
}
var BACK = 4e-3;
async function layRug(scene, { id, params = {}, width, depth, unit = 1, most = 36e4, ...options }) {
  if (!layable(id)) throw RangeError("This one does not lie flat");
  const input = settings(id, params);
  if (id === "persian") return finish2(addPersian(scene, { ...dyed({ ...input, format: "rug", width, depth, light: 1.27 }), ...options, unit, most: Math.min(most, 4e5) }));
  const carpet = await styles.find((s) => s.id === id).make(input), L = carpet.layers[0];
  if (historic(id)) {
    const { w, h, size } = carpet.chart;
    return finish2(addPersian(scene, {
      ...options,
      unit,
      width,
      depth,
      format: "rug",
      light: L.light,
      mm: L.mm,
      fiber: L.fiber,
      variation: L.variation,
      seed: L.seed,
      kpsi: (0.0254 / L.stitch) ** 2,
      most: Math.min(most, 4e5),
      dye: (x, y, i) => L.at(x * w * size / width, y * h * size / depth, i, h * size / depth)
    }));
  }
  const group = new Group6();
  group.name = "Tuft \u2022 rug";
  const plane = new PlaneGeometry3(width * unit, depth * unit).rotateX(-Math.PI / 2);
  const surface = new Mesh10(plane);
  surface.position.y = BACK * unit;
  surface.updateMatrixWorld(true);
  const under = L.under ?? new Color14(L.at(0, 0, 0, 1, carpet.R)).multiplyScalar(0.35);
  const slab = new Mesh10(new BoxGeometry3(width * unit, BACK * unit, depth * unit).translate(0, BACK * unit / 2, 0), new MeshStandardMaterial3({ color: under, roughness: 1 }));
  slab.castShadow = slab.receiveShadow = true;
  group.add(slab);
  scene.add(group);
  const c = id === "picture" ? fit(carpet, width, depth) : carpet;
  let floor2;
  const dispose = () => {
    floor2?.dispose();
    group.removeFromParent();
    plane.dispose();
    slab.geometry.dispose();
    slab.material.dispose();
  };
  try {
    floor2 = materialFloor(scene, c, { shadows: false, ...options, unit, surface, most: Math.floor(most / c.layers.length) }, group);
  } catch (error) {
    dispose();
    throw error;
  }
  return {
    group,
    width,
    depth,
    height: BACK + Math.max(...c.layers.map((l) => (l.mm ?? 5) / 1e3)),
    cloth: slab,
    get layers() {
      return floor2.tiles;
    },
    get grouped() {
      return floor2.notes.length > 0;
    },
    get notes() {
      return floor2.notes;
    },
    get pileLighting() {
      return floor2.pileLighting;
    },
    set pileLighting(v) {
      floor2.pileLighting = v;
    },
    ready: floor2.ready.then(() => {
    }),
    dispose
  };
}
function fit(carpet, width, depth) {
  const { w, h, size } = carpet.chart;
  return { ...carpet, layers: carpet.layers.map((L) => ({ ...L, at: (x, y, ...rest) => L.at(x * w * size / width, y * h * size / depth, ...rest) })) };
}
function finish2(piece) {
  let low = -25e-4;
  if (piece.fringe) {
    piece.fringe.geometry.computeBoundingBox();
    low = Math.min(low, piece.fringe.geometry.boundingBox.min.y);
  }
  piece.group.position.y = -low * piece.group.scale.x;
  return {
    group: piece.group,
    width: piece.width,
    depth: piece.depth,
    height: 0.012,
    cloth: piece.cloth,
    fringe: piece.fringe,
    get layers() {
      return [piece.strands];
    },
    get grouped() {
      return piece.grouped;
    },
    notes: piece.grouped ? ["Fine knots share a guide at this size."] : [],
    get pileLighting() {
      return piece.pileLighting;
    },
    set pileLighting(v) {
      piece.pileLighting = v;
    },
    ready: Promise.resolve(),
    dispose: () => piece.dispose()
  };
}

// demo/portable.mjs
function readSelection(input) {
  if (typeof input === "string" || input instanceof URL) {
    const url = new URL(input, "https://example.invalid/"), q = url.searchParams;
    input = { ...Object.fromEntries(q), id: q.get("focus") };
  }
  if (!input || !styles.some((s) => s.id === input.id)) throw RangeError("Unknown Tuft material");
  const { id, target } = input;
  const format = target === "rug" ? "rug" : target === "orb" ? "orb" : target === "floor" && id === "persian" ? "carpet" : input.format ?? "orb";
  if (format !== "orb" && !(id === "persian" && ["rug", "carpet"].includes(format) || (historic(id) || id === "picture") && format === "rug")) throw RangeError("Check the formats supported by this material");
  const diameter = +input.diameter;
  return { id, format, ...settings(id, input), diameter: diameter >= 0.06 && diameter <= 2 ? diameter : void 0 };
}
function drape(sample2, renderer, style, mm) {
  if (!style.groom || !renderer) return sample2;
  try {
    const time = style.id === "long" ? (Math.ceil(mm / 36) + 3) * 0.05 : (Math.ceil(mm / 35) + 2) / 30;
    for (const g of sample2.grooms ?? [sample2]) g.settle(renderer, time);
    return sample2;
  } catch (error) {
    sample2.dispose();
    throw error;
  }
}
function support({ surface, colliders, floor: floor2 }) {
  if (colliders !== void 0 || floor2 !== void 0) return {};
  const shape = surface.geometry;
  if (["BoxGeometry", "SphereGeometry", "RoundedBoxGeometry"].includes(shape?.type)) return { colliders: [surface] };
  if (shape?.type !== "PlaneGeometry" || !shape.attributes.normal) return {};
  surface.updateWorldMatrix(true, false);
  const p = new Vector313().fromBufferAttribute(shape.attributes.normal, 0).transformDirection(surface.matrixWorld);
  if (p.y < 0.999999) return {};
  const y = p.fromBufferAttribute(shape.attributes.position, 0).applyMatrix4(surface.matrixWorld).y;
  return { floor: y };
}
function place(piece, position, orientation, unit) {
  if (position) piece.group.position.copy(position);
  else if (piece.fringe) {
    const g = piece.fringe.geometry;
    if (!g.boundingBox) g.computeBoundingBox();
    piece.cloth.geometry.computeBoundingBox();
    piece.group.position.y = -Math.min(g.boundingBox.min.y, piece.cloth.geometry.boundingBox.min.y) * unit;
  }
  if (orientation) piece.group.quaternion.copy(orientation);
  return piece;
}
async function addMaterial(scene, input, { renderer, selection, ...options } = {}, chart2 = "") {
  if (!scene?.isScene) throw TypeError("Pass a Three.js Scene");
  const { id, format, diameter, ...params } = readSelection(input);
  const style = styles.find((s) => s.id === id);
  const { surface, unit = 1, position, orientation, auto = true, coverage } = options;
  if (surface && !surface.isMesh) throw TypeError("Pass a mesh as surface");
  if (surface && !surfaceKind(id)) throw RangeError("This material does not fit a host mesh. Use a supported placement.");
  if (renderer && (!renderer.backend?.isWebGPUBackend || !renderer.backend.device)) throw TypeError("Initialize your Three.js WebGPURenderer with WebGPU before attaching a material");
  if (!Number.isFinite(unit) || unit <= 0) throw RangeError("Use a positive unit scale");
  if (id === "persian" && (format !== "orb" || surface)) {
    const type = surface ? "carpet" : format;
    const piece = addPersian(scene, dyed({ ...swatch2(type, params), ...surface ? { most: 18e4 } : {}, ...options, format: type }));
    return surface ? piece : place(piece, position, orientation, unit);
  }
  const file = chartName(id);
  if (file) {
    if (chart2) supplyChart(file, Uint8Array.from(atob(chart2), (c) => c.charCodeAt(0)));
    else {
      const r = await fetch(new URL(file, import.meta.url));
      if (!r.ok) throw Error("Include the chart or use the downloadable material module");
      supplyChart(file, await r.arrayBuffer());
    }
  }
  const carpet = await style.make(params), L = carpet.layers[0];
  if (historic(id) && format === "rug") {
    const { w, h, size } = carpet.chart;
    const depth = options.depth ?? 0.51, width = options.width ?? depth * w / h;
    const piece = addPersian(scene, {
      ...options,
      width,
      depth,
      format,
      light: L.light,
      mm: L.mm,
      fiber: L.fiber,
      variation: L.variation,
      seed: L.seed,
      kpsi: (0.0254 / L.stitch) ** 2,
      dye: (x, y, i) => L.at(x * w * size / width, y * h * size / depth, i, h * size / depth)
    });
    return place(piece, position, orientation, unit);
  }
  if (id === "picture" && format === "rug") {
    const size = rugSize(id, carpet.chart), { width = size.width, depth = options.width ? options.width * size.depth / size.width : size.depth } = options;
    const rug = await layRug(scene, { ...options, id, params, width, depth });
    if (position) rug.group.position.copy(position);
    if (orientation) rug.group.quaternion.copy(orientation);
    return rug;
  }
  if (surface) {
    if (L.paired) {
      const { count = 7e3, seed = 3, spacing = L.stitch, radius = L.fat } = options;
      if (!Number.isSafeInteger(count) || count < 2 || count > 4e5) throw RangeError("Use 2 to 400000 ends");
      const centres = [];
      grownElsewhere({
        preset: "plush",
        surface,
        unit,
        seed,
        layout: "scatter",
        count: Math.floor(count / 2),
        length: 1e-3,
        segments: 2,
        clump: 0,
        curl: 0,
        touch: false,
        voxels: 32768,
        shape: (r) => {
          centres.push(r);
        }
      });
      const pair = yarnPairs(centres, { layer: L, spacing, radius, seed });
      return drape(addStrands(scene, { preset: "shag", touch: false, ...L.swing, ...pair, ...L.look ? { form: L.look } : {}, ...support(options), ...options }), renderer, style, L.mm);
    }
    if (style.groom) {
      return drape(addStrands(scene, {
        surface,
        preset: "hair",
        layout: "scatter",
        count: 32e3,
        length: L.mm / 1e3,
        spacing: L.stitch,
        touch: false,
        rod: false,
        seed: 3,
        ...L.swing,
        ...support(options),
        color: (r, i) => L.at(r.p[0], -r.p[2], i),
        ...options
      }), renderer, style, L.mm);
    }
    if (id === "picture") {
      surface.geometry.computeBoundingBox();
      surface.updateWorldMatrix(true, false);
      const box = surface.geometry.boundingBox.clone().applyMatrix4(surface.matrixWorld), { w, h } = carpet.chart;
      const k = Math.min((box.max.x - box.min.x) / w, (box.max.z - box.min.z) / h) / unit;
      return materialFloor(scene, fit(carpet, w * k, h * k), options);
    }
    return materialFloor(scene, carpet, options);
  }
  const R = diameter ? diameter / 2 : carpet.R;
  const sample2 = orb(scene, carpet, { R, auto, position, orientation, unit, coverage: coverage ?? (renderer?.samples > 0 ? "samples" : "noise") });
  sample2.sew?.to(0.5);
  return drape(sample2, renderer, style, L.mm);
}
export {
  addMaterial,
  readSelection
};

export default function attachMaterial(scene, options = {}) {
  return addMaterial(scene, { ...selection, ...options.selection }, options, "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");
}
