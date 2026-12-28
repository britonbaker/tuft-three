// Fiber / ardabil · Three.js r188 + WebGPU
// Includes the Tuft renderer, dye and yarn recipe. Keep your camera, lights and render loop.
// import attach from './ardabil.mjs'
// 
// await renderer.init()
// const rug = await attach(scene, { renderer })
// 
// // When removing the material
// // rug.dispose()
export const selection = {
  "id": "ardabil",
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
