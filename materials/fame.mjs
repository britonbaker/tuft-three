// Fiber / fame · Three.js r188 + WebGPU
// Includes the Tuft renderer, dye and yarn recipe. Keep your camera, lights and render loop.
// import attach from './fame.mjs'
// 
// await renderer.init()
// const rug = await attach(scene, { renderer })
// 
// // When removing the material
// // rug.dispose()
export const selection = {
  "id": "fame",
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
  return addMaterial(scene, { ...selection, ...options.selection }, options, "H4sIAAAAAAACCqy9bcv1zNcftJOZPXmaSTKzM5mdTLKTmVgVFS2UKm0RH6pCoVotLcgNwu0DRWwLQgURRK2vfCEVivhK8KVfwY8nvzXJPvZxXud1/a//3TvneWTv2Zkkk1nzW0+zZuV/Zv9f9s/d/t9/8g+nv/Av/b3/+k/+4d/9a//T3/mX/89/8B/9r//gb/31v/QX/uk//ntx3/7Tf/8v/tW/8Tf+yX//J//bn/7F6Tn9X3//X//X/tV/8X/503/r//j7//Y//5f/yj/+23/lH/2X/+Hf/pO/80//0d/6b/6r/6DtzP/43/1n/+3f/Ff+9//8r/7f//hP/4t/81/4j/+Tf+cv/bW//O/9u//Gn/7dv/7//A9/43ZbOecv772vva+ZZ8xz7zltStEf/nGvNWM1Y7GuGX1hLFrGamvZi7HBW8u4t1ZzZu0wMIGfhOZeiGFgUqOC9+xjx7y31npuBeNaSq1lKYQspZSylGVZ0k5iJ9bytpr1dru7dV3vdynlfXHrKrVcV6edlAJXEFoLKfEnmBZS0Dct5flNCCmllem3VKIPgcPi/KaFEJwLwbDT2HmuhdRco6iFZdxJobkshV6kFEvaoQYXUi93KfWipeCLkGLBjYwxUhrj1vU4jnU15liPzjhpFuNWo4xbj8U4Z2hnnHRmcdc3I6VbFvqGnbs241bare7AdY2hc9NudQY/4o4H/XQczi2dcW5Rx4qrr7jcqs1iVrcot94X5SQ1czEm3UvjTGfMuprD4DbUBx5PyND5Gg3T9G1dl0WsbrmL909yXfj5Td6JKAu6GD+CUKVb6Lfl3OmFp84VCxdXb1J/M/zEpOCcCa2JprT3gxYYUcIPGF+eCcHOYSUYdhrDKl2ALxa3tnTNRByU5KItRovWdFGph0HLO8ipl0Tw1Op0ArV3sKmVGM9sGK6BPQg5DFqwAaNDWwtkMCedBqXubnXM4kf8TscsqyMABLDVt5vjinuvNRDIahaBr8i8r2vgsfaerhcj/uoEuBM9wtKI5FzYZZFCGIcdjUxR0uDDF3n2G4autVZrMVut5Wy1mGdLMCjLFTDTrizlYghczi1cu4XzZeHn7tvWcfCEn2/+2jj33DPtPdeac007p7nSRnPupOOLE5qDCh7N0AA/GrRK4RztSsIpDq7YCSbl6sRalkKWpcRudTgo5V2ucgVPWFfa3dx6W1fgZP3abrd1veH3azuwQxUJMNFP6YuUzuEvHZfpYCoe18mp/nEDst/lq4pzuLdLlR2VCP4E2sM5AighDJeVks7DDW/UZvduNx4IXbA6KVb0A55C4EeNh3G0u603hx09PR10506mr8TtiJmmDpI37K7Li1I66uWT/8rU5+eupNun7+gVKpdCXkz13FmRmCiRUAqcJq9vpUhn4UnwRzuW7igF9a+T9Ih0F3ris9XiqiXsyaW1BZcX0gHB+sLoMEiAEX9W3IUU7k4UdJIxKxhYBAMImLD4rxXGI+CH8coxSLkGQGtItWgh52IkMQe4XswF+PdczELLcr7GJqSUQNeKS2J9l1+yRN1SzkLMM/rjHL8EOA22w7k+JW7Hf9emfgV//oTf64Lf65VKH6eqsyIu4XkCKm3GEd92aUfcEbCEANKLcZrzO1gCOs5rDQbhNDdSau6oGkTBenPLfV3vy311y2KMOSD28HdLyMEXB9AQNoAF4w5HcgrVDkgz2pwzCp+4iOmwU+Y4us6YrkO9tKP9kcruOMyxrvjmOoMLdcdhUCI5SfcnXF2i9CwehmpAeh5vOXrQ/7MlGjjVqL8szulluTvNFzDJr512OLg6vsjVQZpTXceHZXWph/h9lctC9e6rIxXmvqy3VThw3zQiSD2hUXGND3FyusSQwCVLce2Ag6S1WGZFghR25an8fO1kWWpdlmu6Jlrj9UXhxCH0ChGw4uipVWl9nkm3ssDwWYIitZYny3AXj5AGQpMLZyC9sQOTGwZdAp0iiUxIS6GVVorr9WY494xGrFYQk5wlNfJSEIXnQJ2nh0y8ILEpNIWUPaEhREiwJDmFkQmCKBqxGjJMY7gTwjTGuuZvvH2H1M+2JProMoovDhUXbRRfjFruAqdpS9LtvPj5OD5p0W9JyP03lJ6YSzX+INR/0Tj/B886od6d2wkRfOl+tn3VvL5jr5RSner+HDaT9gRJo4Br+o0A3illOpNu9tO7qZMQiv95bP77dRYQzrxHhPefYwMU1ZovWg/DMOj7HR+DH96b/9oG/xp+3DxqULXBez7gKvrzOOfYL/c7fr1//D5wHNJ64IPWXmtSfC/1k3AEDfg0m1a9lvK0lCA4nZOlcJA4xLFEmTRZaN5GrIRLBW66Qvpp5jVtgtlZzDNZQ5pMIH2yFvCYMllWWjv3BsWHOPkdQ5jzP0BAprkyhmtBhdkszmg5m84oNZfOdW4thTlMp0TpyDYqjXHGKD2f3EEro7id09MIcBgfLQxaDXtOcS00NyZhlW6X6O1/q8m/ImZ/D/r48jGYj+44Pz9RAVgoAtv3ca9OIJ6/L1+/pY/jx6q/Cejft6kfG/G+yS87p/tnAaD6ZwbwH32MiOz/7A3xn3z3dW7D6wQ8hwgicSTXEsLcwYMh1lPXJlCSlggbBbqfU87o+nbTNJJ0Go+vlz6lbRKrQp5Kcykhyv6wlFjUByDVTx704zevICY9lBijpVAEI/I4zNoYBRhJ70uh0iDMy3KzpQYUO+CvZHU54ySlFGf5XNelxVeleLTixVKJcx8Zg3XODVWcNRQhoYBTD5wuhFOjFKCp9QXNb/w3CV9DnFqRJ4BqiSTPdeJGi35L6YUKC9AO/a8jDfQgY8scSRmEN8VpYzSpKMYQ6zDkeDnI1aIXYxZcgBwqejGHcnKFborrdPDYkD8HSuPSHd1iHB2kO9BN6CCOQWOFcnsQ2I/uFKiGpB9pqd1BGiZXpkML0LzVQWJ3DvcwJJ1UejyllFsgP5fFaaUW7ZZFHVB4jEpyTJlOLY5UHLFQT5+dSr2IS5nf4NqL+kMaxZ8FsEkb8n8E+tSv38n/ehEGiU5qqDSwKg1UcVJp5eq0XJ2BGo8RrtntphL8zI/YgjNGf43Gn3I7z9Lo01An7Ex2gpy1UkrP0P4xqEAtKxdutHazVhyHlHaaPSJJdGHdSnggIJlcspquQOfNWyh1p9SijPJ5vsVSdXxZVKd0nufbLIzhC7DjxzFuJVOeyOPHPISSUe8pXucxROFVoly0drNSk1eXMys9kzb5eLmWOvncEicQgKZOJf6UWi9w1ajEGFJNAEbxWeqFlAtD56HiXWplFsUN0850hsbwYaB7wB5aCSjkrCUhbQj8KDmA8uiMMkLoRRuC5gInZXJ4AsrGwEdyge/L7wm4QaGRuHqCuiOXadd16ZbHKp3qyCOKE1cJ36u52uMEFInUAhxd0RC6C5qzLguZNKoziot50Wa5SwFOyG15Xzo8MgQoKJ9K1zHqnBndyK28L6a730uUOj2vGCSLE6C3IKfv4ogc2rpFO7MIS6PJOm2cU2QOKyVQMmYBE+WkFRr0I1kg1IngaZYGkNDE4eDtg0+eSkYIGqE4prSYGUpJGzwJDFKYxQiMSiIoOBxGAqikuCZ2QjqyWvivWkwYAHhovizLktTLBWMDBpr23BijbzellIdPRv+Iaf8jy0keCyjiTtPQO9U8or5R6jmTrUrsmuTYIkvUUhi8kusyjVYloCnG8ZHQ5+w8R1viaosyfMu3zWrFlwHdkG/WKsOX+6I6PzaltUbx4e66jo/jPEcM/gHD148N3KpGmfsdV2k2m4MPD57zegwxWjR/4IbX+RajwPMPXPkt38Ks1QnN5ywYoGmIL85C+KTA4pgVwlt5TcbE2dZCnLCFW9tLcYpe+KaYvE7TzDmRgAL8SYkS+VmMgdOAHAdad4ajyJw8XR6LE04LJwh8NC0g6TLkTAFihIB4IpGW2CphBtgiPx6JSUNydDWazjTUAPJ2JteKcsI5baWgekYJeayWapivm6yQpJ1S1jmuBVNJ27BCer9aKCbAmBRBlJr0Xe7h6ZeplGoytp4qDAbCMKxCdxiaXM93x+/Eeg3XM/w3pybC0SyvpVWdSeNMqMXZVJPlzMI2Ir7Fba5nPwhgS2vMfVmOElcalgcjX2M6xjaWv7zIASPl2YYJAfFM7BXnEYSpmTHm9UvmdEixaG2BQwZwza1lPl1RsQ8rBwj6kJbqpz6DT90Pd72tMI8YzcAp7wc+vF7foPfWGQfoWsT4HZyCgtRDDMqXlUYlmTPH8QScUnG22zyfBZ+XdSx1kmnKznPdPAJxKu1sPsZIYuyujIrjJiJhbDE82mij6QA41flHsHOC36oM3xsLJZXrQTpl/B4i+s64YV0UD49oozbcD4Jzv+8xWqDv7tDKYKNQyg/QI+smiEg4BdXrEdAE+gBBlufBCm5ASKNYvkUruKJmctS0VikSxTzmMRArJim95TFKrzxcFYozmj6AFncH4shTBgVxMZAlwlIn6LsxC5WccdrdTSpqYmwLipBJbj0wq5cw5QRphXeSo24VjsB4hxZJ8w/4/Z6wiakAAuphAH6B6Ty1mKMzQq5WAIzEGI1YCX4ExqNzAvAjeduBnnO0Qh2JS7ItD2HVHVdQRWr0lAPCeEe9MUqpOmhvnUIvhpsm703HocJsqyZjMnGxTUjeoSYMiBhL6n4FnSVvYolDnPp7rOs50mAyqg5jUZSbThwujOODjnmuNN+2PNX0UMn8PoYwR5pX07xoxizODPTldM0s5gze73SVPbFs4C80Mc62UzQQ6BCNNW1U3YxFgesTcbe89gRMaFJaYJYWKGEC8m9ITsC3e+9y1w3JvWSYJ/gxxkSpuWKY3MvHzXPt+PBiGmKTrH7yk5Fqjy4T0QIunDTCbYtSkQbIN0gkgbG8GMXGcctFGqAGUibO0PjvvCNN8fGIJPy0c2MzR4KVNMrUDcHID+u9U2Gz86w7Pqyr6lgWZGmN8oOU3PDHA65k3Izglz1EabVxeljvShVZnGfWnfDLdisBleEuuaofwQqCn1wUR8nSVajXAM0kbs0JVGgty11TSdgEYgOgBrExKmGojBuxCT44dMNmhcUNBoOBitkmIOUOnY4mjqBG3V2CnwAbFXo9oGihDLjhIBVJ6VkAQo0CZtLvmFg35CsHnO6AJCahSGO8k74IwSiPQ5k7qtCUnXtXhd8a8Lvfj0O5xA6ObsEtu1WmtuImR+feJTwxG0fAz0AvQW9A24AlMCwd+k1aIGwYVIdhPVvRQYNZYBY0s52V4WoAp9pIS4E9QarIuNl0UU7jZ4tEDE20aEALYndK+aaxERTFMfDe7Q0jVTcPG3NtYCyhtKOm8eCvxu+PzW6Y+9VM67rJbIzaeH6HxoTSppU/YbWLCMa/OMAviyKyjoht6sde0qG70IaHh7UbXQPIbAIhGKCtx/HBZkvCNEbrB5sLRA0Iay0MJzaw3DObxxhjgKlj2W2FBcQ4l1Jx9vIsx9HXPAwxjJIMiO4gq70zR0cu43qEtNKaD2+lD9BRRm1NKJPKB2E1hjkKkw7x2ERrjTnl2NjMecY0FH3txCPEOcHKKVVnsTzhp1R4xDIH/JxcOp1lsnzigk4uhmdZKOcTfovy2bTj3oCfA/weZYKf9dxnmZVQaAchtQJQJaFDarUUmZVER5SUb4IVxAkGkUok4YZBogRUmVOG1o8tStsRGJWq8XT6OOEXIIjpNEfww+T7sZAM7GiOGE6OO0SgBeAMPFCAn2OCYk2WOybFF0FF0kMBQps8IpBox+HEB/wO42yaQTR3t3ZQajGXdyx08BCk7RKmSBhKkm/q7lwHCxPz4kYZDZOTLgtb9Q6AAqq4Dqoa9Ia0tlMKXFL5x25tVAsHnbr6EWiw8vtt6VTdbJJKUEQ63xDbAktbl24JexSRugqlugmp6h0cNTRR0vhBiZQd0oNWBxhlGPQdX+4YTnsW56AxnEC1rLcWAm64O638g0rGD4PkmvdZtJEZBMpw47M+5nRN6bTx2R7zOo0gY1jW21jjBuj8PgPjN4m319lmcdpyX7VRuCJAS/0QspiA6dThm4cl60gvkJjRzvA0gYoyht7GRzFIq72wr6KuOfHemyPTz3vAL9aeZlxYLocxn22KmCCvGYKVDjD0BYxIWJtGLCl9s1V+KBdDaCmZ4R5d5B+bLZ/Q/0q05hEFPc59hRq5zWPGnIO7QohsJ6mWeqHOeujcJ/yyrCTpR2dlj1DGt/JZPRoScCAPpN++Qxd1C8Gvzh7EHf0gvPJZtstnkn6AXxbK5wk/VWT9J/yyICUh/A74PTYxU0kDfo/3MbqBlSWUk7MU11IffBhWbfi+S/nEI2jwUSYIGuaCH8VuaE2YsgiCc0YR/PgFP0XwU4AfWWUYD0ZbQdFnSfo5OKySfnkDppg74beunUmA6w4F+J0lsM9vSKWbdEAqmINa7qjihPtCanfBWC3OQfmIYmaJTBw9JUqG51/vS1dnUc764AvgtwRiaekYzttE+VREeq74Yxdy9iDbjU4MsiT4rYtR/UMQ0+Q0frJdlCdUls5nwc65wlAA/ICOiC6G2cWyXZwlqRTLAkoAnNRUU+aeSkRfJ6E3DpiVZtku5/gBvzQS4MBVfSbW/ISfqrOtpEN07+xBdyNlDejOIyS0NEYTgFHNAQt2jtCOBuFc3AuuNQsIfeN88X6OXEtjJMHvZWGCwJnoeTKXXYx6uWKPnBJSWOkwQT8siu9kg3F/h+73eJTlDPhpA1ZAzfT3cjEs28vSEvzokC2hqwxyXTqe7XMg+GmpnXtk4wU/POq+JfgZpYrHI+Zv+O3NY44dlRbD9xEIOxRppuA2u505we/eqfrR7HlNyqfmvh8zSx12l1r7fgyWqVPYFllDOB1O+GXNiXAiVn92tJZAf3uhn5pZ2TJ2ajhL/Trbjq5iVN/viYNot2AOU15xJe5QDigShhvSKK0Vq4TXAfBTLrJv0i8yAfg5aIJG2GQzAhnGOETrfUg/BgvuCzZMfMEPZwKxCX6HY5K4AW5yqMVa4USCH8wLC/ydVbvDXleFoARSTkYFBSbLLOBH3d3V2WMFpgh+qs/CDUxzAQ07llUikT7BL6vLnB/qpFPWw0lDshDwC+usO7Xc5WJ8lo3o7+W6nywjgRgQqCZbkgQSEE4TwGg0gXGpcT86plPNRm6MSlz5qRIl4AeO1rEpi/Ml/bp66uUcDwLPwqs2yBN+RhXAN+EK7LttY7lpTuwb8CsjSQSjID9nljiE2vcTfs45Mdaw2xYD+7gzC/dzVFoOL3GDIuEZgkwVyxlXHC4wN9uFK8TpUkhSR+Gpq/Ga4Nc/5Af8suaWA34GGMtmHBnuJdRBQtUbfn05G4Kf6qA4No8LfiIb+6RlSAk97hGIk+Hh6rGfN3/BL2/i/DjoWZeDj2OYxzrBzxifj9FuBD8wLzb2Ma+PE37b1tsAFxNmFvy27XZUSb4uuN1JAsCvb8K8ndIP9mR4w8/4qmnI4h7ud6Xqfdzn7ZJ+vt+bMh4JfrzfdwH6vzTcRxBbSU6ByC4CRoYfsLWUjRa+f4Jfp0yEtdcZDWQ4KJ/sBJwjCw5YSNLPGIRUvOGnnD1dL3cEdHewGvHzkeDHpFjNsaB0LCdSDcKSjDI2wtuDy5KzhcGm/IKfSE2/3w8g5WFnTz11BxyaMEfCDeD3aOzMwX6gUfaPXcynfqm6Omu28uKaHe+bfc7VQdjsurrP7anCAH5NE5MQJW0D1svJlTs/ZaHcTsZofJX186jf9sq+zxtMP+HUUrePILaksyzKV80jbn6BYsoX3+/9XJNCa9RR900PHn1hDCPh4MPiTOersc9zs0DEmaVo9g1aatKeqr23mzrhV2VVHhcaoBjxxKAGSL8+k4AfYmPu0JOV0V4xrVbH1eLzaLQsY03wY4xJyRUbyekjndLQLVXXOVgYII4Fy4T0u3PF+z4kFwhwRTrgBb8GNAEwqTFjKgylgSuysaRGSlIjx6ZpEPonAL8w7nN4wy8P+c4BDqd4zPOx5SflfJ7nj+ogLaY7eJ7n+1Rf0g++nWzCdBB6Fk7LPBQX/PI8hhackzhgnsexJQXkviiWhzl8wS+MgYCa4LePfb69ZSGameAHko97P4c3/LaGSEf6OC/GHcYBh/JpOLPQHI7uIGvPWbg6jCL4YarBkvTT7ui4sdA3yStCQBFCOH1JP+dgNBL84IpE9Pdq3vATgN+R4IcJhBObx+04OiGkvcAI5VNCkTHqfsD2s8IySfLuVD6tWC8peghnAb8ODp2ubvaYe+gJ0EtqeuILcPW4x/yiEw9jZnN/pGOqDk0/xy5xTeXjuEtUXehENoeQ4Ac/WBibmBO3lQtcL0UaFuR3a5q+DJfl4cPY5+G0V0CLMBfwtciTMqLA8CSgbqjpUaJjoc8LDKH1UB0bQxgJfis50/oNHHtZ8Hz51ud9cgcaFfM9H9kpef0YeltgXEvyl1ZbbfypLT1Ckn5OqSqLc1zgUXesifcULYnQWfgyfc6UFiXYIjymTItSKz96ODP1qpxUi1Hq0AgGh6FgLWbrufJ3SD+IgQt+j/GRw/a7AX7ovvoy8MaG5Aohk4fxYXN1wS+MzdgI5+5CcufmMR+rBD88ar5PpHw6FGw7+Qt+Yx6nE34L4Ffu05fyGfO5bzE3S0Yjy+csI/iBX22znVpzwS/OcWovKcbyuE/USvJ85ltMvU7duTUhEXmA8rmNce4T/KApbNb2b/ihVBwqSb+4BZuB1WDeAIteSIVDzDNmwRFJRPDDRBs5QpPt19HEn7BAxokpuEWPU/oZWkd1wu8wEkchr2D7IU5FCHHBr3NOSGswDQH40S3NG37C2eR6ubtOKYH4ZHHKO4XrrAKsYk1xMygBfgbTAnseXgS/O9zfYd4KQOy2YKohxJ53foDyye0YbOY7/wLCOJuDyItTaen8PMa5wkCgE+28C1YnpEKD2fLMn9oby8eTg4Kg9RiaNEjS2Br3pvqC37Y/Evy0ptJeJfhpsOV9b/UbfnHPiE5YelWPxMBP+MV8G3s05b4aalhWGVQ0Rm351mQMhyScjbFpisSG4OXegWA6CSN+RDXpMHOx5yT97s4CoC9vFIdDq+s6z3KPCXxSfZS2jAN+KkaaTDBGr9zpwajkboOWdNp+g05MCmyJ4MfjuM0Z98MN3/NxztITYEiOc0PdB9dLzOPcEvwwkvM8zxthTs9nPm9TmyYUFlXnc5xgOK+uA/zslGy/5fAAXHugdAP85nL+gN8203nakeuF5bO84Md9zGWckgdTKx/zOUwK6gjImsudAD4gfsrHecuqt4qTz/FRnfAzPJ9FfMPP56j5Bb95y4pL+YxzhCD2L0i/BQCzKQ6F4LcCUwl+mDmG8aW1xuCHRlnXHUk/+Lqks5EARx5PuQomEvwwfe5WYY8TKAvC2az+gJ+zb/gh/gUN6E74SUegJteLorlGtIcwrg46E5MktIBCrs6KU/rxOOf75E0SWzQnClIvJ/xi2771yzzfMipRzYiaJ/w4SI9+SwcxLPK+P+GneJ7HbFKn+GB5ThyUXGtLPc5NVh3qdJ03eZ9VRF5i7XM/FRjhiFqqR7tPRHqiTANma0BtDctmLiaiU5J3cz6xBL9uCaN4TP6CXyz3rD8ujOU2mxjJOExXzAH3Rj3DQ0IwnVSP27jTFRwmUUJO2sGw2jy8Xk5rtbiOgsc0JtlFqbVcKejFwvhTnI2WZiCNctz5l14We/rihLArTSLoQXFL0gq3JMjlWUu8DAxkzhL8bhDtc5OGZIKfbScIIElq5BybXLgTfnM+h/ZUPrs6n+cW8JOu6+o8j5NOeO54yOc9O04wAm8k/RSCYAwP4FeAnx6gDeXWJtoJrXywMWYJflz5MMdtWrpkDaDiRCoVwW+bZVadNQ2kZnbCj6SmDG2aTyD4yRN+d879NosLfpAMMpt4d8JPy1UCfrTYCPCTkYY7PJ9Yd2bFYfRyAH4QPswcC+AH5TMBxSxJ+XTOns7N44BVAJfJcZxSayU0vuG3CoIflM9jTaU3/Fb3FMn1QtKPbgKfOgTk6lZr37YfrkrwOwh+Imv5F6jmSILqhJ8NVbe8jQTZZ93XsTme8HNEepn1XUe4VTyOZexP9QZmQRky4tHwS47zjD5dhhtJv1JMRFBYgvUI7tqdyn7IZzvVxnuCXxhnm2qCTdZjLnuShTAu6rGUJO8WmJp1Ppcn4KAy5yJObzffyb4TxrYkEgj6Jt2bkKkMb3DrN/wsRiT4RcfHvAlFx4eFl9baUDu/cI2p4bt16xwRo8g9Bf15mCdMQ2RgjbDnXGFWhDnGIP3ICW4FzYe94HqJ+dbSEyX4lXv2FnHzJf2W6wmgl6ZDG8HPpUPlnFujMVHjdD7nIUsuRdPVWxlJc7svXRfHfN/JFl86sDz7eKizxMe83Jv6wGwMAta2GPeHPrTRizpUPYr4AM0RIu1DtI+HBuOmkhVZRoYKJjE3sWf+uGy/zdqsfQNue4q+fcN2m+3VTJJ3dj+lH47ZE37gsXG2iVraqY5j8RiAYtZV0uiXlhmSNjDSsIwTCHvDz5pj0XeXojWFJXl3xl6SKDJ3rOoj+FkHAecS/JxgHTlJCDbuS/nE0lqXShR7I9fVJvg5BLo5J60+aP2dUWAR0qbpe5J+KxTT7n50HUTA44QfRym3SU+8UcnuJJpWIGzLpU2yEMdi/rRZfR1kY24f/cfB+bwMJOOW28QmJRkC+clBb4ta6jwxOFwFA31OxzRgFABwwI9idgM4b31KTVNvs+17GBeYsqtxO3ZJP9y8IlTdCH5zTKJ3JdlBNxg0wW+2gTQyJwG/XJzIhGk5y6w+w7LqsbQkLFZ38DA3U5J+c7kVtWMv7mlO34lRUMxcyZhMMWdxlkxrJjQm6AWj1eHqRetptZEk/WSkqb5hUOj6voWfNzVtnjNFniscyJOOjCdI3adOzXrOTwYCOTbOcc6ZceZutBOjnQkd/A6WNMYt9bPqVBhD0+xAEUIrmvwB4Y6pkQNg3Le8p/D9ruM65vs4Fp1BUC2s/xDGXqXQJt9sRWgwAjjH9HEMe8NxB97xerP7oydeiZrB2izjb1BF29NwQHcAYpCv51TvZsELUFqoFFOjEX0QowgTppruKZILoZO0DBbTD6vEpClplGT7AX6HSqHUEEUp/pKiXiD+XJp1Jye0E4LWOSACwokk/QxFZJ4HO4WgM1pQIQSCQ88FESvd5CBsomTF0aVpdyVckn6E8Q5tJCnq3Kf0O+6A32YfmaKeUlQKxLaIFW7RZglToBN42FmimnNI8EPAE0NP4SC/4zL5Bp3luHoxJv7K7xxWzXwOBAry28SWBboKYBRIokLBxJwTLnKFufAQbcjImsdV6n2OfUEMlRtFbfF0FWWWgJK67hCs3KmEhrEwb2ejVac2K/uMYkbo3jJeFlZSkMA+TovH0hiH9rrNMxk1r1dehr4vuHrxjt8d550Yw8CVLqWwa9I97WyxJnxHCJDAOmAEdHvvpF4IfhpaEkm/gZOqQZ4MTHLFWO4PzVOg81huxHju965jjY1nh6UuCg2NXXitNztveTQUk7/aMYamgaN6ofm7ohgLCgJUvBlfMe6eonXh+hhi/vAU98epZMddU8wv2zcU9zoF9rIw+lcO4Y8tjPEVYbbRAqR6jPVm+zMieh+LMPYUkEiRhTHsO2LjBp5A9Xj4qzRayFeTVp0yNHoHvgcKBLIb8fRl4WQqhKbHpCPvOExsKeWR1EdFULAk7szb9XIg/J9sPy0klhKprlvgXdFYtG4wV2TcipI5zKI6qJdYku1oPd7RwdcinLiW6LkLfukfFVH1QuqJKUcrmGix+NGptC4CiBfXOvpjdWcJCxmavE5Dd0HYYPMswr53xBi5H2MR+hTkqXjI6yL0SAdCx5q8QG+gb7pOhTyELePpROVx0b0+sKSFHCM1GU8pkjMPOE+lyNkwsq0pLjqFJgYqLYmG9f6gGAuuld83Fh4fNeF5vULq97GOD3+yc96MdXj4Lj0Rb7YYdpWOLWGsQ1PTIaN0E23z0EA7hbjZkKQr7zq/y1jpFJum4igTf17N4cfZtvCCDjWb+63PQtd5fz+woKubG6aULjGZRyGfCPX2/LVnCM3yGgv7mDcsIiOFI/hJCeUTq4kh/ebH4wyRxtjeGwSHGsMb9BipfJz8Ueg+cz1qDASxgR/o9S3Oo0n4G8f4yvOeQuI5a0Y9xC3Q6vRmY8OLxR3LmnwIWN04sAfDUroQh2EZhiFGBOr4Oqblj4EWGtR7/RqGF3sEBLmGUGNZZNgR++rrMfqhZk2fkBm2oY57fUIzbPG1bUQ7iuSM9ZZYAZVsveUoIZS/zlGzTxXRCcUGGwaeK4y/erzwLaxDbgJajoCp9RVrmRHD3B1KOVq77LoOccvwO1KapbSCdj3zKqUlr44OakcL5hXyU1BIWZfSTdBqpFSVwJhKCX1nZgla9EcSTbhVHhdukXhECrSlg+dlFU5K864KqKYl+jxslh44LaEMUQx1fDDqNh2G4RW3PQXUx5CjlIY8Z8HqIfimTmtD4oiDIdPUqRoXJcaIE1kY9WuLu041t9wnytBFm/xV5z1Peb98M75C6HkKe66b+NrG/lwiQEQ7704R16+63uu0XAd8eNt6nqhNXHk8S4gbrHOQHuzcB9xuf3P6+pVvdXcFeBdhTEME8XV1CIAfydYLfhCfcQ4tU3yo7V0UYeszfXQvDgNj4SIPHZI6nfCzSDrmebFvCnOXWEr6UoZtwWKFksNkhJAUzUaLdKASPszJpJoxhNwp8A/WfDY6jHWdn+JI+WZkIU/93Kk45i+WjyNC/W0zRr8wvVO3e0DFv3xdX6sJUw6CtNxJvVMvqJ8u1E4Y+sgFob/yLn0moni9Xr6GdK/DidraJ6AC4WwPtMKx3iMb6ljUaR3+TrANgUpbYMPw8vueQLzHYahj72ngBGIaW0/B7TFqjcxRFHRtzmV7dxJNSB5zXxa3CCRyWYzAUjD8gMQui3EDVoYNC1bPLosZhmVBKPtC6/+WgaeDJO8MVV20o545aEnZsjjCLbKuLCbFlHUk0CjHy0Frbg9BSCXZqNSpHiNam2SfoUhVQvyyBTC0IVDX+FAPw/B61YlLptJQ11j7VqMi1aRY/1DTknAfIqL80d+pKi0DCMFT1d0TUN8nJsrgWL2nizbobhZ2okXdRI9Sz8BPw85Q6nfQsA6BgUz7Tgn7ahCGrgKqgzDD61XQVV4hnNck5r6Bn9csWE83wBP5miqysFmw+Y1Go99GS4MCzVI61K86BBrWCwKvQgNpyrE+xoaJLd6WUCHqolDdcnSe6xfCgca9U8gOJxEH9LKU4wXsgHu4wQ333Ghf1Gmt6eV60Wlsg/fE8dTl6iYubJx16pW4DKewwsWWIcbUYayJcWBsJwHE4xjZsDAG5wsWUr5BdmZQ+tWMI7+ex0SpX0mtcIKyU5+FjyOfixnPFE2vV03Zmeo6YbOuUxrGFw4hHeNXNhnOaIx9r1jTNYZUYoQEQ0uPIeoTMrRe4G9Z0krMc/v8vqjlzLGEs9Oik5SXojNnwpgzKxNKUD3SaQhp+rocljWd27CQeemWE9RwZ3fGJaRyTWsKgX1q3bneD+2ma6Kz3gvRT6lOdOpOSql3z54rINW1EvKdmU6d2bFImJ1LAb8thfPfaPHj0XOM1Oh84pykyVAmuzOnTyLJRZj0hV0L3P1P0gepj3WtnnFKC8PZR+3la9krMsWke0cP+fAKNelOgCkLxIXYNo5DHAN1xBLHVxjrBfFk68peSFWgds21e71guYROrSsT5bncrxSe+z1azg3GGIceZRbOEBKa3AfaCkvJCGGDLcw26Z4New2Djymnw0CtZcROqIA0Mlj3hESgV3ekDuM/zzXyIcZAP50SBKSNUpZBcr0SSOgY/Zg+X/79kXY/bqCIZme+ge9Q/IUM/RC3aZj9sHXpx+77Ef6LaohXh6fySLkfSJjQcr8roxkd+43N/JG//+bWLUt3vJOnJWyb48w58+uX/Mz8cvwiDcxPMsP82barIerM62aQCePng+QHDmtSypFzcembZF/Zqs4fzC+TT/1GQhzzW89FFzyXusOrCW6NpC+ERfJT1DHUGvnh1pcfDo7IxN0JvXSDzTe13G8IzcVC0shE6RVvoldc+ZdjvmMY+68Xo8X9JqVd0BZiod4oaZR/8wn1Z0vElfrkUApJ0FKa0Qtdr4QxfOIetD8TZJ0LiOm5iSkv/Is3n/l0kLKGZBQxkgRRzr/ge97m3K7SCVAoxCfBTPrDeCAdAEkN8DutjyXv1JmhSn8A7hoJ9IUW/rsTYWvK9nKBkPKwfGydOZXGt/xCPoczO8GSchTQvySw+GLoO7kHLsF5wcokbB/vTIF/FEjdD+A2avkQLF8Uevfg2X/pu//88auTv9Un5eLNVL8shBc0B/96FYks6SOpEXT7swmacmd5fZVSlZevE9c99Y/rYmdj6tf3pl1NuobEOzneR5XXxyGurw2pY+kLrYL9QumZwDJpR4M/1ah0Gf7yLGwhvu6Lr20Z1QLPJ6YONbMaiSBUaAooCV6vnm0wll6vFwacwYpT5PUzH+z9gxmdigQGJsfYVN/y4ehvqXMoyyDlyfCkbS708CkfJx1/vTNsw5OmupONITkeh4sQsw4H3XaBgwAGDBIJ0ZxCZ3iSS4kpoFHkz+GXnnkmz1EfisepW7z4ByiL169sn/T7caB9Mo334APZPjFmkLAAOCawIJUOZR9BOHy3pPadD05PDpMMP545AD+6XX3KAeJEOJ+eduGLonyPuMBCJVrzvCwXH3mjFF+IsYJKXFGlBZ2I+gq5SpZuuVT0Ly547pdfT2t02d9nHy9Jt//IpaTePe8/z+D8Jz/6j9snuPIP5eej/uexq3Rpn9exz7u+L+39xwNSIWnXC//WytdXGxJoL8IT/BMgfyKr8f/lhY8hhMBCbldZdwvyj+pztS3gp+McCqwZeAkWAunVikyOt4RO31KyD8IQGE/SBS+5wi9eQk31Hz1yDlo+JMABIvD/UQ4CMhrwcRCMgHPTKfijD+zV4ii3lkI4Dv0I9zuHLYO2OKzhUHQeVxyRJukDq+2cosxjhjJ0pWMoUQIcgzwSyH9muPpmbHyj2HtM/EYau09qfhtYWA6uTHJlJIWzU9SNSadJYvILTlTA4eOt6Z3iN1XCHMRBR7t3DfULtfD6dnz9dhq/y/mxqE+LjZsEdvO+DiXvJa/qdWHVKbjniV70DMQTujRBBL5P9OrAvlGle1NWJcpeJx5UFfyy4wddhp9Pni6KChTur8CUVGKiKl0tfVwl3J7Tfd9U5PThMb99nQB603KD80O9z4NYSeoNvOXp0l9Phqak+ohGUNTYA23uuoMrlKgdpyrmPfef0v/D4iFQdvzlnJ63gAm31TlIv9uyCL2S6YeIa85raUe4Avv9+QzIZai6U3mhphiuvfefYpnglaRJ113d/O70ZMjxq+8UDcVEdp46C48Gpu0UYMVd17mEEcXVYk7akFCgSy0c/kJ8dKR1qeNrnC3ddT/YrKfxjo/k0VnQ/5fPgJv0sVAjFgOhTcRZKAMeqqakhPzC5ucH/ahTCTUdpw+T0vCliueH4d3xlYQa2ie93yENa0IkLWXGVINauwM0RQlML6UEdCkZLnqE4GFIIiYsAsrJBwNcHt03THZnPt+f/JhAfQLMEOauzNkn5o4LetdXgnwanWBpCsyQhueRwIuxulDrEhogy9+9iQ/XXV1N/QpFm+gNAHCa2lTaKUclGvMajBaIoSqaflQJRlRTnVUIHSf5UkLezw+uiTSeUvFxfx5LJ3D6oFwuUD5cuvQbqPp9NjddusHZZjrNKee1UYK+nqA2CQAnR77EzulVEm69i3kuJUMQUlkT/DSD6+VlJSXlE46tZYxbDKFm2vnXRyb3pGBeOkEamwllC3gDYu8XDB7qGdepFUIqpVM+6DeseKHGdpBYKyWwUspR0kfCA6XpIVXr6KA80WC5LCEStpdxdnIVzuntE9D9zyzdOk0wnHaSgSalTtsJCf4WGiT4pIty1S3n5OzpZjlJxVPX60QxTjj6pIdOJrd60xaKwvs8StesTsGKtPDI8reaNI0NOK2Iy8SvBkn/FOHNqO5IguxkKcdbBnUfPybomEs2febMpg+V5hNU98O10sz9OdlHH2viAek39UY0idjDqa+bHgmcivRH0yWPFFkhwFhihmrpzmPLSUOuzsTYpG2kg/SuDtJml4MUYo5MjOokFGxZmLbcpbd6uGTTupOWKYksYRknqEuHpWvSjTR/51w9k2bT7ekMTD6nOyAugq6pzo/zDvy6EQYJN2nsJD+1cWqhdHPquuJypuHEcxKoFQGeRAfeIZK4xaEOw5HvbeEdf+l1tfk8l4jAlcJ37iYZ0wS/2paCKy9WJCKQ85zn9bY6N6gjqa5JdSHmRjlTVULZekBa4WakMSZvBT130v8UKUvgdUmAgUkm1wS+HKSFpec8KUCvPsE7Xeq6Lmjrq7S1bdW2UztN7dS2Le2q9mObaMMnjmDri6K6tqLvi19u9WnTX5p9Ig6/Rloi8ZmcLQ0UbrR61wSRqNJF8ZPgiVHppM6a7id+xEukuPPdDSolHDfGgJ1cBj57b1qzVKJ3S9VFT23HDn90oGban/c9vUWkWuoPh2CXJKT5AdHHOwP+B+aPS/1MNVJG+m5BZl2dEh9eUx3mdAuZ5fIcLeb6n2Y/PlxHlO3y7T4hhpkG9lnlenRYotcJH+6oi7MumqYyT3dU8oZcLJh9+bnr9J6gs4N+vlHXffeOn2d9VfEnEfTlaNPJK8ap3ci6ubxxTyOYX1A0muCnfPdit3VGrvtlvTsN+C23UrIh2X5aQvnUK5ZbS8YwOIUokYqKIi7eahBJ55OtJ5FIKaqSdoqYIswfk8zqFpqN6hJ7RztPpJkkf6iTqZNwswtk1ReUvrb2pxtqfzvtGxCvU6ffs10XBFBPXNZfUxVIkf1FvgL/ijd7KNIvdToFtEsS2V/QeVe8Lkw/fI6K4pNR4Fnez1PR47TfO2D6WVdUV/vBd2iremJdfV9V+H7dnYBKvto0kAztCOFpKH6Oy7qoT+p8PcJ10T/jlgj0+Rw/Hv7Zz2CgP/zQ98XPT/zsqemP3NqfDL/2faD63qr+TVOoZCe/UM4kFn5Jfg6bwndeOryUjF4jcR804IfXtZzwU8sNCrd8sZIxX8B0FKVEyCrvrqBDk4w2Ut4pwTiCDxfu64Lp4mdb/yZYGgRVQfuz0F60OJ/x14bX9BNgffz6vcvaqb1o8Vn5VxD8eYmfEWP6o8n3+eWXz/ZVr39TG/svtJ29koR9m+B4Ps/PRtq3y39xoa8q1WfVi2tdt6m+9cCvsqVvbW+/Y+e3t59eqfo2itvqs5W/4KW/hqr2Qwv6892qb533DeEfxPhxcHwy76KuPSMR6e4HpI55QdYxe8U/LJjkV3csu76T64V5XzrFpX/RbIAidZ0Bfi9Odgk5/hEWzJKB9eb+Vdv3/VZRG/ofBmK/Nz2+9NX0h4jbP/sLBL9VdTpr/ASWbb8337a92SEE2t8Hm/YHVF+N6fu+CCHgry7S1X4bxr9Fz3fFKpxY6L9f89euXV2S8GxuVVWJACSKE4s7B297Dc1LOfimKHwpDO3HD+1V6xvkq+oDGl9X+t1DeGohovrQh9S8Lyr+2UCD07LsDdpfvcr0OwnzuwH5s9+2PyRt0QtEoWXxL92x20ckyAsz2Gup70I7xT2CzpBj/prYSQj0ciBXjlEmaVt9BbglEIQ31vaw9VOLQ31/MseprZ7V1IZtp1b1zxM33xF1AStB99mm4X9ioQqh+t7B1a9TpU+Ae2S0TekjezweBMO+v0h19U87/cju2w8QftUJIcS02Zi+hRD66neIx/ZXFRvahUAg6vstbpGysE7tL/voB/5SkcmX5jbSNCvNIVzxdO+5Kf8iffHXNfdfGs1t1Z8itn3Tpm2/M75Pcf29kZ8Eva4J3SxsIWzUZ+i2/qtJ1Xd95/dAr22rk7xf1K3+nOTdH2Ym1Y/s87lNvzQL2i8e+FW1gMNSdzYuX6+IVV1QSq7q0Mn1EmfMuvNXetfZuS0w5n3njDZkj7wlCSHqeSGtD1vfTsMwFP1enS3ati20bRv6BNVt63/Uu6Y+T6riae5d4u98PIvXddrqd5Cl6pvxRN5jPzH4bRBnj6bZq+kPUfub2ki7E3jWilgUVlIKakujqaj+sA7aVkUdwPc/peqJy37DM+Lqdcj2sAl7KcDFa3pV1dCSSPsS7IDdZ2wRObeS0wSJ29XHW/jUVwBGwuF39eEH7X1qLWMhhD30WdWSsE/s5a3ZfkG0/QD0+5LTm6m1X9gjvmVniSym4FkR74KUNoaAIdS+/Otr4FZ/YOCnId0/EoUv5L0h2Fd/jPisqh9RX/3Qgu9KefWl9X+70PY5Wk/d/W0MfDNf2wLrGJXS42doWB3wth3NhEieT1aWi1IEv/u5DQt/Ke6RH831qQ3TRZqp2ra23fdta6uw78DQMLT07QTFviMpJrhpOwXUe2/7vveokjeXAkan0AOdDzkhH4pY1zj9piqH2wBwj2zKHlvI8/ESgCDMRaMTgf3vVkGmwvtiquL5HlFk4pOhqOktw3itCmZm6p/YqOELZW1rbXpNsrCWGvomZr+DG/U90g0+t+czZP3eX2ZZhYh/mOf3gdXFRPoLY+ozSu+MeKZQMP6OW36HIX1FCl9wBQovodaSPvTybTUU50Bhzm17n+Q8OrffQ+jb76K3reqTFcVYTR+uk2n6MhzflS2q1YO7CSljHVdrbyuWPNpYW2n76uWZr6Y/whjLHm+yJnKDvienfTwe+zePzW9cKYIeP4yD6tNeTo6vy9Z+H/hmdFdt37aAH9lUf1B6TsVBIUyDzK1Amnvoo2HDu0jKsmZ3l9b7Gbzi3fPlU/pxD0Q67d1pIvTzpdVP1Vb12zOSdTRBFR6KFgmmiMZhqkIbSnC+CH66h/DFJXpUa6fqgl9bEWjDBxTlTcr1Ftrqp1wqmSqnypm0zTzfQsybLANJtnEcx6YZ8baUfCTROE1Z0zS/D4BTgcnSPkoLkED2YdyFEKyMVsYqrkJEG2Nsp2/eiyr2U5Ws3DZaaWMyjqUQ8cs/We0bRvcu5fx8RvIzWxioRHl/vl61GNL4L9gZ6/L54hzvPU3MXVOx6eUk6fWzKfDgHdyVPrFyl3tPcrC4k+eN3uFaVFPSNdt+ez6NYc+neArx3Pu2D2+hMk0tY0LCDYrX8MhSCpG0SBqvv7CVW7wzwophuN1slLaOUUgrbKSXRIZ4W2X/8uAsv1MZvHRNsi6yBwGQgAed5wQj/n6HolTfbnjRvLSnU+VLsvWfLpbsbTH3YOEJj8ng7EmDDn0foPvB5urDBmHyG4ZoQWGD3SBLzOfl+Z5lj5FebFaW0lPiYThlbjK9BfHzJYd45xFey2eKdP8wJykWnqHv+2dVxSIUAa3YwlAE4Krf9728BXur+nIuS3uL7Rb7PYh6osGJBm8Bj781+8VO+rYNiZKEv2pdb9LG6edwSQ7Tak8q56PJsrqMBSvzpmnGrM/nPG752OTs9fJspi0njDZN/83FMf2C7MmkLyhWVkjMvcAum+dZWAFVKkZxs1VRrlKAtXz0+tRWwVZTZeHfhcIai6JGamJ6ub2w5x36fYv2GUMF23bbwmajLcXTPkvRTi+g4q6Lgnwrl7zjn8uwUmDUcaTQ3rro9z0rPLmYfXoBI+ZS1bcXwqUQYIrAKMic7u93j1stxVTJvi2iW92zJjsUARew2PpLkZmClLfbDexQWEEzJXhPq0S9tp1i/PSnFEWNlylZKV4vCT1drhjxSYewKNxut7l/qZf/jr9fm1mpslPlJEI3SCcIg57Y64N+iNsbgn/QFIx9L+kds3YiZt5vISEt7B8C7nTuVG2V53M+Piqodzt+iEJsW9+2bNtCCM9+29qwbdRPVV3XP7FnoTDWx3Fw0w1DTGNx3vNnMyKEZy6FPuGnNfIMIvP6V/w35zVekiU4Nz2xpBAJflP/DDukTxVlLVYRWjzJK2wh67ew76G8RXsLtYxC3MqqDc9YibXu+3x+xmnfns+tb6tp28Ydl+3bqWpDf6KvaqsJPPInevlbJ5javUl65qN5ZI+5rIuyHJtxbLKxnGf/msexHLxF/6FBWz7PDwBwTAJwqnryNnxYZF+O/RZSR/kaLxdZpYWzCXwvBFuusP3wE70nuIYIrJL8qKoYbZjaqYdxWNu6b+McYfqFPkRRShsrUjwhCGKc5x74C5A3z217yptsp9cg78Pr1U9TlSw49aVCkpwDTQrKQQ44vpXrghfpyx7qFG5iOlVVNWmZ/nxD9Tt+lePxq57eY75UUy/3Tdi47/H5jCH0U4WkFc9nrAPG1RQAvmvKLUZbyr5ntoYrhbrO2upyHUNPWG+rkDdRvGxker3dZIhfrucqQgWt8RKwFy8+Zz36/rSbquprnmhKvpZmhE3RkNzDm8qAu3Euy7zBD7Ow4bT98b/6A9Z9lfCXBN9GmjQ8FddpfZs9sqt6XpZibrK2CtsO67iPTwE3R/uMe9iesd/3ft8xlKupWg9X16xi/fQL+HUdf5luWCAKyq1vtjnP/aKUsDrBTw0M7+biaqu7a20bHGr+4ZVXh9M66Xtxhg8FwjrrixjbiHzNco3wJfTh+eyzZs+2rShvUd52e4MQsNW078+4imc+z3kZp7A9xRPyPh/BVKBBQz+lZic1bIq3W2hv0I1Ol8S3GZc0w3BaAoS+orjN+TiPTS/K5zy85jwvX6/x0k4e2dRm2b6TAKy0k7JnIk796vqJfEWimq5psyT9hHq9BGmN36bnkJUY/peXR5aOMkRJPD5GILGuTl10KljdY1x+UGEuRayqfj/FYNXPfbVh+QmSEOJOr9dwt7McwBp0yrrhdQKhPmfoEXjxCAZqp9In9vqqoiXeb39glQB4qCpoXTBd11XV1wDhufwfIpIG+bCudx372kIMP586hi1sU2+TSz+EJ/g68FR9+pmqKNuKyfrqld7aogD98KoYZEKX8nZ/vZjX63pbf3BFUIHXeI/yi/vp7VGUtwKX6nu3Fr2V9GYZF08bPmvyOX9kl7MlFE3z6Fm5StJ28qcURRhJMSUhmP3mvMU0WfR3Rd7DUPU9pFh1wa/qH/l4VR/LVdptbKpqe277UzwD0IeqQcDpsbXQOWjEthW9LXhd2cKqH6Zpp/pI8IvNY88fTZ6Xc77Vi1J4szFzyPM5MFtKzrltarxu/Vri+gikfLpT+WyjpLvu/R5qYWUU9MZHZ0Nf7f3qZJ9lfbzdpLX2VvZWxmeI5bxtcRNrHce8nMs57M+i7qe+h/M2C8AenNLkhe+hBZzwi7db1drSgld/m/rcv4xvcMUZsu9GGmazr+tz9q9nnt/qYiPny6PZoaw0ezaOYw8fTI30CcytYmKrK2w9tZNwXzbMBNkvEEpe/HLiuUWCeDG8XrqMq7TTLpJrRkorwsUnChGrCQ6Xr0ZPCX+7qNP8LEDWin17kh8Vi+oH9qrI00Lcj6YPGCXV6luwmZ05Wzv9qI8V8KofWY/QG38uthn461VT72RZyj5zqCqKwrk+yzD5VhfVtbIuBceDY1dtHS17+SLEgHEYd9va6j1BErcsrjdZTV9GN1oOfbNe2dUpApqpgItz7SdLrw5EPgd9u92Kr+57d8VULEWLVTGcV6cRbwVkf2WldWtd3FZ6r8/Kkr1HLHQcm5CPLU0oPep6bB6sLldYG48xt3KtKWc66pMW2n+bKT9nyycrcUMWxSokVOYpBjifn1XP4ukY3LNmzuHX3KoJ6BP1iFSyG5TO5zNsO/z5VduLbd+eoSY7mlVkLNGrvR1ySwhRfT5zyzpjvMEKW2odzL+5vGmlSrck+HEWmSzpTbzjgzyFSW40xWn7uYJYFaTf1sPeiFIIR0xKyDXu894/Vxnr5zZvt1sZayn3vQrhGWDZCLGFvd9yepvP3Bd9X9N8eHwG9FToWzi+Q1/1VK5aebtZe7uFXopbCT31I9CnOVEFneSxI4SVtfWNmOG+3iBebTnf4rSVT9K0+5jvewjbCPw1IGHwSCXlVlEz59haT1O9sqKYkq1TaSz+QmDi6yfTt5NdrSz166V7e7vtEzkaRJxiDFeVXrB+CvMP7ufWlqLfw3Qa/biXffYxRigx1ZRETt+rU+X0r9dd6j7bg2a1ivn4iM45oA/JnEJWFLDokEoMma84XvvmeUfLvfqUT+dQfQguy4q6wORtXWXZ6z68TjsQec6ry4vd7iE8BQv9Ztt+qj5UwvW2/eiXbyd4mOzKTrWE3EcCdl0/9bfbmsGqBPjWeqp+6teydZsWUacrSCFvxdRLJICqI2Wi0XUdsiwjEy/bx/HxGPN8h8mXjyNyODz2V31bk7WfCymKLR/zJgOjfZAV+EMgG3rc3kTb1quwqxMCDYnTFIs6TL14hgTVkO05BMDzufcxSsGKsSzDVKzO0QTmtu19VlU99JZQD+vq7oOL7VRRq1cna2f0Kr5NPcD267zpFjFuZDMCfnN5V0qWTLA1ZTozSyk4H7ax2fesHclJs+0vrrxyb9dLH59b3lekasAr4ehNdc7ap+jl8+nE9sxpnjWGat9d6GO2ixieW5b1+z7uEdZYaMPqKOislc8+RTAk2PVXKKGECbHe6n7Ft8qKS/XswRPGR5bn4zyPzVbaWYp20jdpSfbleT716+0WpzDmMx7zJvt5TnPcoOYIBhpeWnPPtKuZ03qtp3rVTJys2mtIvqmu9etnjp8JjlDJXkOV5WuWtVNmrbQfcrKytmgnG6bvk1fAn/30E1ZTFEE8q/h8klt4qipPNhqWCnimBzYUj0AB3r5med4U9SMcSEutQoY0I8OgFkX+aQLhcKeM05zzIuNJ/kEVAwd9YX1GV2UF3Kqv95rFTvnU7P0J2R32Ldjpm2dK3rZfevSmHk40KauvaD/Abm2nDOhr0ZSbW2/99CueQFNPFWaYFd2ml/bmil7cVvBDWhFiILQfGWFth9MMU0p7kxMB8R7yscnia76tMzlfZrnW/Tzn8wj85aSFfgJwKop2KsAn27bAy7Il+V76WPXJJb09yfPZ9vv+APrqY9v3RxV1HeZ1DG2/ugPm3raneY5t2+Ne37VzN313rGqFSy8CE/pw2gkG5WbvT6lbw/NpOj0y8mYutCRnlkq5UsL2I/jhbfd471HY4lxmY7bPeb69XryDm1spal/fVvmW9wEeJEfvSC3LtYT++ZQhPI/ntm1zLmUZQxXFusJ4z+DUjvH57Kc+C/1jnLfeOVGRL0c892Qt9f3nHMskQQt5q1t4P24SmiyUtr15PEIO9EGLHcfyZkUp23bQg5/HprzZca762tq+lyHfbJmP+byK57OMbZa1ef6Fv9erqBnT9DZLGaJwzLXkDPDGcP+qpkr7n/tdpyinGF+Db2OEb+CH8Ql4Vm07/2Jeqw/QpOkZmz0Fd4rNPis4z7YKb3w5J80VK2p9v79eRRY8JtvxivJizB/NrvE+ji48+k4vw4A15JT0WHFF80QeWSAH4M8n/D2aJihKcqT461VlL43pXHLHpNkJ5fGUT5rEhI2QPGxV/zinfza2fYXjXREFBfT14pPJVyG005TtMWQtspOtTNx+dWrhjEjw5AVqp36VrqCFNmDztNTA65A9HhiB0CizKZTksafZpGbEu5ebbI/bbS3nxzhuVt5siKsVZZM9xnHOac738cUupJwKvCRbTC2yG62n67OIsU/e7u0Nvw22T3089715VH0/rzm8o717btm+9+e8//P5DP1wHwhy2maYOnXpRbQpiVyNKbg9+fMIfsZ0ucViA0N57gw3s1Jali6FXHurmaR1bYHco+Oe9XHLwot3NWaZFAnnOa/gLH/m/TSBh5RyRTQD4PcM4XiGkDdjXpah6iOchn1Vi4zOcM7V0z5mjwdeUeSEI4t1iqKHkU+aKPGLBMDJ3mC3r7fJ3iTwJ283MsL3LYAieTnf7JiXtzLe1rpAIrkyb+abDPlYsbovCglrcpow65fPUjxL22ZtW+ZjMwbyWEAffSKvt3ZCMjj7ZC8L+BwNTCTSV36Fe7eznab2Pvh2nvtH9oOpX8HlUk3zGX73JRTzWIFVwHjNzseMT0tzF1UoPFl82PdZW5Ap+OpTPmFPzpQ4jg+gj3ehGeuOcHd0QB1WR6bZWrxxbhkGvEqbTLyjzx6BFnBR4P0r64uXuw/3uijScjzorx2vAoUF9M8z8AHO9we+reVUPZ/VVO00D4+pecyY1CBdtYrvkMqyvW2a1g+Lryq7FtNvOyGrFyZGpqmukYkILxx0mg1ePDFwybLP57lpQoxAHyx7wt4Yc7znJmLGZr5JiL8majGwIKVdI4m/eX48mvc8xNSXt6K/rQS/9bay1QlZT58RKhO8uCD5Hra27avKbnuaWiznJs1Rb32vF4+wqscj27ZneC3DcGe1YNpmFdOO9LR1lU5rJ1m1Pfc+8VhyvfCuE0q98424Q0mt8MpMR9IPnk+xYOVvabc5J8fiNGVjJOmn+EHKZ5xnuHzyDYa6EGUZA71iVdT2Geyzr/cNPdaMfXxa8ewxrsNzQ7zk8+kCFMI87yf7FCLRehL9tD2fz2Jv+31COMxJHUlPc7OTuK0lNJtbiRcHzhE+6O02l2LLy/UWxY0tNPTKcV7X2OSVrQvBZI8FftbWRdw2sMe5tP0txnLOx7xKoTBt27PSYlGxTO/wZc4CffxV/XZY8FSttp2G+1D1Zegf2eMzRmmKkmEA9wHTNM9nBGH3Bya28TpW21ZV8/8T9i5qcqpc16iKoiIqqIiHQgTv/x73MyZWp5P17u+vJyvp1anuVJdO5mkcvoXR7hF+2Lx8dWjGvs5z9WoJ0OALeCViroiw3hZiqqWKQpRQGC4fi/RXXhBfxp/TeCH8zvO86/GEO1xOVhYJQj+ObX5BZJPir+5P0oTA7yh+23bY+L1/m6VZDbtsmr0dxKZujyHhcWAlyH0amLRctj8MjbZt5zzs99G2n6VqW1y5/4MIlFCLiL+9royzD2ePtUwzbWNL3wvDpuNYZ8z+Q9bguqHrwIzWhyg5Adl80zQUfxDRu4TksQlIfxiUpsk4YHRt08iaUlPWthnVnlz+DXmj/TnBP/y972YDDKhAruiaYvOe6jF3fmggYOKcAzfCqsxpERTTamdwMIVvBtLfZ7KubcPm31X+wEba+xEhL2k/Tv0DMq4kSeWsJyVeCWeehR/I7T4SYkPNgnq/qXwwekH4bfddeB+jNExK06weg/hahc1v8Bu4fRGOGO7N+6hUxhmLGzfcxs1y5Wm2MrSRR6RLOh2U2ij73fdQo/l4EXetTG+Y2SN9lNHG1lD03ZlrpF+PLGuGwCj4LlkULjN3hzG4c1y18WgcrXy5QeVyHI3hmaHMrqifyCk7RbMx1AOawo/vf6Lvd0J7r+SfBCfNPrhl2UPTqp9Rd/uGX3zH6XG7lYobICRz7tFlqMa0g+p+FoyRG9y7X7HRsReq/iqGXteiQqL+k5CdyoNwU9mPai3EJxWZpS7Hz+c5z/MzLdN46pJkas/+XGdSDnhUngtxJj2482yHBd+3wnaxHM+cvdJc49ifeM2ywTaPXnzetbts8GE0lBQV5fx99zy9diVd/Wu0O+dd2x6qxSxw55mMP3+j5vfx5w1EZTLs9VX2tfgYZxn2IyfjPAHaUOB1nW9WJMAjNljpJgxTg8dRRMBnACoFjqRbu0D3gJBBHvMc1rWQEWW3ostGix26h/iABtM5mfGXrK0StmBPkI8dQMndTI+1GyWSbo2DiDHsA8/sidukOtlhb1WHOVaVtSzcrcoHbS3MMLZNZuhdbb2rG41XavrZM5bn9Hz6RzZOZg3SCQCDfTP1Kfx6xrRteF/C5++XyijD3g/UPgq/IZjj8LP3ECu0snEG/ye9qu8QN8c3H3wE5CXzcYub904jRkOw3IbQtgB5xF1Fbv223eH27d4q7wNwMrfalbl93FCFYtSJ9g8xhyOF3rysichd3dy4I4vxaLLsHq6EjruaQ2am7ZSRu8EsJjbSbI1zDTa/QPsY7ozMJKYxfl1xgdtUGjJ+nsydJ8KP7br/5r6/gi/tdL8RuEcjh4HzJezxGMI9ty8xbKDdTHxja2vTFgLkRi/WtW1Vw9U3+alWRcnf4OtRYsC7WZRJDw9iVEvIy1e09jx7lQtt+7Nf56JYz+uFdX6o40P8fagZLHtCCvqimCn9YSF30bKvLj9trhaKawxgrvNT5vf5TloxB8VS7wdq1s73kMV9yItD4dxsX1jE4I/0FITf7zfpvodG7YjtYachxwsnvLv5Xou0gSW4c9vu2uq2rver/Jzs4+zETuYxdaHNy5B3GKF0x4FJ5xHR5WNSnxAzGBsWRQEgdxsjPsY3PlP8hSj9HMJaGBdnghxGEm9wFH7GpIPcvV3rrQJViMBKxMTQQhXAN7R2NKFMGIAhKJ49mjzWbSVuvtVVdQdsHTSK0rklnXDn+B1JPqLe95vaqTR2S+E36bGqKv3FU4/T+Mmc5txmJcLv83Gy741OUnVfkVshIDLTT5PANwsowefQ3R4dE86hbp1NUGqOwG54UQXCXigVOMzsYNxu+R0ebusWe/ngQ7sLu3l1Y94OZCheKC7SPQTjt4cRoBXvScQb1yScEtIYSkfUIwgiJw6XZXe9JPTi1R5ZY1qMir/o+8j5YUz7g9Y4jkMaQCUOZ3xx590bTPuwcbFpy6Czzs4Jd2FLq8a3M0i0JR9SFL7hF6Xaa3ld+27iru7891yvEWlsGNPsc0e/5I1qo9l30yh1/5lXoNdMcBa034i+MSkcar1c9SLyHKffC0AiFYuyb1HAexItWBCF6P164qkA10nF6BlhXfrqSv+o7dciz2vKfnRmQXcyX8NJKwhKgPVfbMf5brO472sxtBEA8Z/BE/+ZZ/xqjvMQhizs+7Vc1bDXNX+LAaxm7w0dOMHhB4UuG0WmPau6vT7n+XHWVmzzwomB2sW8K7q864qGoGWIvqJpGsD3OO4GjNO8ByGmVS4mcC/05yu+LMIb33U10p/z+PJIh/gLeuMuhaFz6YXfd7ThxtQTUxh0twpLvZZt/gbm4AYYMmLfF7LM6udx1WPZkCtVV5XKkf7YcPuQt1xjpOL4bZDIrVV7IHBISq3wfz2nXvefRHVHf0Dh57Km0dWb/ZZG9pCMmX5iDwPwcyx7a8tHEDPIH01x53cwgVkpM268N/6+c795QYEtMJRVQYSgjNUAIEl2B2tt3YagbsIMiC0Ah4bdSVJFwA9+q12YTSL8Euq6BWMAOzVC8BrjQ4ZzcDYYhB4iy5abqBkUfbE5ZhUzwG/eGDiKov1NpG3NcThzNMXqpD8KzHHmN81x5tmHTIDOsr+GnXHFJNsB2gJYBlXP7Q8+tD8hG4VSe+3qZd+HY93v+f6ztA/Z3+GHw1MZATTovkcnfsUqgm9Mwdefgok8kF7kdWl+UX7K5zmws/wt+n22mAEWSU75Os/3D6KJnYktdooVVUI5/hyktMSv83lGYbvoaqFvf0GtXPOrJJoEzEJ+d7sIv7APBWENQxu+aXFLIM/d/B695HfI/THsCO8Kz0xUlXae17XtjiIWsW2xO389Y7R+9Keq649G+FWn3oL97hE7DKcp+eGBeqX4Q0psgQQ8QO5uVbsHxwny2UHpXeplqdGd1GFdD8c7xHw0b8S9eQ9V1Hts7OpmG7c2tC9tLVD2G1qzhXvbblC1bw+sS1Q2g7NN9Wh2McXYdWmhVOQiYRqGPb7m3hbKNdbWqK5r/4afwPsLIRaS96qg40+6fJ+qabKqyvqpR+EtQfgrx17bylr8B3MoNO4QRWLUSg+3L3yeY5bCJU0MhYv3HHzbspclEbbjgIYWU1gpSulsuLkV6PqCAjoLUIgbnSJgPHe4b+wRiRtcB8VoEkz9h4HtPB1dmO4cymfUgDeZOZwQWRiWykmOOqo1Ts47z/h3EyWOomv3f5QWDG+aUB9rkR1NsRNw5j3HrdjOE8Yipz7rllkGWhGT1vI6z9dY1zHGu+Bt5wlTuA880OS9Zte+rwfhLP5MuRvzQpX9m/1uBWRNux9xF/xX+O3DKwaGxY+Q2s+ip6avkrpaKkw/TZhnkcQ/sSCRuq87Cj+IQFK8lV+t8PFDcsWYwASa0tfj+UdBvRwRffdCnR/1ftd1wRHEuCsh0oAt/c0CyjuVBXUUBAjwoU0Qz128Uwv1B9yBWA35XHgKv6Wima7D4GGesSVumiCITKzm2pJHKBVrutJ1OZ3aTifjm3Hvd5tXQneuDWYqSjZF/S/3ifr3PfFIURV18AW7lkpWyxL8GgR1fy52WF7HSDhTYHEoECVT32+HzMc3/yOyoMIQXsazUhR+rdj85v1dP5n+PITqFJ8zy7JTKMUnhpvXaL6o8MCC0W4W7AQrhBpa5QJKOio+nx7FZ6Iz6EQPe/T4acBIo+y3QOmMnLn6T5WStXQV8BQjA+HvEQmgpzZ/z7lxEnVkWlqrW4W7ve8Uf59TbSCxWTTUtBzMjFdhnsHjRH9kGdrxsG1GWq/wMyYmNO2dUwW+UweymwZoJg7Ib2OCyrIjFl2XOdNwocJwVU62LcbcR5bJXzTJdo9r95cyCv2mNWsanMGycbxdwV1J5fkuuNf6nKw+p6vWMNjjHK6SQK/kxA1uawXGhvHzvCuO6Gt35WqxYMMndjXPX/Ti3jY8zdzbzadZduA0txpUE4IJIf+O24ZUHPYjqSVaO8+sRGmopUxJ/aIoOcmSWiaH7/ENv7Um3Mh19XWNXfuHif6Llqk9PQXotaQP8pL+hGKIjsrZyqb4O0MRGeeGCIU0A+1/jqy8C0Kh0UuziagIgW3SyL5F+/un9cvnsM/HsKMVr6oaXyLUMMxdOOKgmvplVe8KOzEDES9LISiuHvgjbdnmXsDsTKQirK+gUtAc0Yb9HzLf3gaYu+KC7wHzuA7swnORslpYWL2ou9UbJ7u1kAeoYgRMwg3tOIvMfOEAYHck7g0tLoPyCgPe9HF7b85um922zd8K6FnMS0TbnqeIgVXtZbEjaZnT0rmaa1joRFHBZIqpEGJw8eVJMIgNTj0nx9TXV+PhcZyySjtH4XcKwUF3P8/+F+GPsh87v9mPJgugK3kuJY4Hw7UMCgvJfOYA0C/Vcim1wZ+cWc6k1QBkbyqEOW8B1Nk2Gzm/2xYoOgOAvWr5diN8wQkkHu6gQoILDG0L+0GirEaVFYJW69I0TGHvXWUgp54RXs3tX0ompvsf+lpOT7zJ2mItXMMV2vs5T1Imym3cnR97okazXFrOuRBwmbTiD9w6hD2a4POWSJbtXjsmlnrYw7Hnqvu5RXYu40vf58e2HcbEL7ax8QEL4/cmYu+W/QSpBlIyeS4+FB8V9iB4KxeKMVhqUqBCkSyFFsKvVjjw+vuelqr6hIALV4r6epNfsSaSUnIG/OjrU14p+bnMVVR/LmUofB4DmFuiH5N66zeo2nkNyhdfPSxFyHLDU/QN6vtheqrKd3nsA8KPVzQQTSIE/kAs5t9rYB/O65ZhPU05UF/npe1i3ea2PQ0Ku3Weuxy7u24N2RG148MvCHP6bQ9FSNXYHhs+gAQcxFLVdbVAEkTc3RqdK1YfHUg3mLkB70gLrIyrH2EqOvSJmx9JACzG0Krg6+EO93Dz57EchJSgxHXZLHseLS7B4i2W6uIPF0q1JAHpzqC4nay+BbyhmBLcBOIwE8r0mUaw+3hPZh/p4fVos09ppU3hpzV6P8y5v5Ye0KQty1FDzPIbfntb+Hu+Qbfxs48Ay5s433dX8DQGqcSQq1pFzhnj7NLgO8ca3rU5N3u0lntOmA/Gg6LDITzTpr6AM0ReuN/RYEuD4gYY+iMIIUwKP2HqyONSVbatPufQtv/oUbV18T/k7YzT3HKTZUXXOH53aDC+xC6J8Cvt2Z+X5vQwsR7A6LPpHmvfRaEJMf+ZsVSMLbhZpdjz2P0s/owEE57uwM2YqGr/lQY6ggrF/KoXMeSbfhxFO6+ECMeIR9hFUxVRuepNf6S5o5l5uWIv/KMIS610eb2M2oTjRDyp61pTgGZZ08jGq/rVST5/Rd9y6eWqqiunPktK7mnxT4C3Mk1A2nn1bTzUNxtCeFnUpNaAYOR/CB3tfLe5l8CtgkVYffcRc1esNWCC4OZR+reSmaF2jLO3B4QDynNyt7lXDGBe17zrQnE0a3dkR3TW2b8VotKjCD9CUYpI7AbdcCsXBs5+6NYgnVwL32TGOAJnSRMjkJK/9YOQEDAnRNrbtroOGFAAgaQUeKue85tUaurMPgheewpRsQBURKlZO7DKwI1dW+hyAsJR32ClMCOsCXy725jCbyzPp19cshEm0fkYP2OVSc21TuH3+cjmFTL4MTE4+/JE+Nnp0Sn8VBH8nA8mc/IIXspg+LH5fPakj4A3n9/5UGNqCblQOLeeEk/rumDUrh/nw2ZCG6zdKPyG4PmDgyS9mzfxyL4Jy2RN02QYfwbBmcAE2jXYpccIyjbTn+Wv6/LCmetib//V9dqRqbkLIXO+cBIwXhDj099tdnNQfe2R/HjqFZwbBhkYf6srgCBw6prvlm+XlUD4tfvd5Hkb5j8qNcaINHLeaVnqv+I7TaFiNxOepibMyTgKIbRm03octD+uLwa2yXWdi6UObTmh4SpEuOf7Xos392GyIl72XrLfI4ZYMtR4w48eR5eHtEdMzhtL5RyC7xzPT7V8aqBDuhDO/hrBLBt7ir/0rs3zqvihfiACJHxFNOm2ZuCvfzHwc1fPuceRN1wVO/+E39oU7dCtaWmOa+Hk3sTEh5eEdAC8oDql5QCBAWwDPO+6Bt4cXZEVuwMkXg3/iT4oVX2h1AlOzaNaqj1WiyHE8RpMI4siqgYsX5MaP7ChUx2TCpAYXk3Utr399mD0Oqi6BREp+JZENzBIjLXI7GOROqHyV9cVRpefa2dWf3SlK81ZZTVTeW1D0ELwyB7u7da2tMdm49Sfz2fJZPNlfs+F+UBlt5EcxSec+RjCzzBShddIfDDbZu/i4WHpFCwU1Mvy+zD88Ld08di25p5XjWPV0dm3D7W1XPKdSy01ful6575Y8UNrdXsDukOo094dXhKRW/EVtbu/mgyU+5osa4TMslAzZ0RTrE1TRBFiKyqEX/VZhv9WmXtb/1G6/olLVWvHXUS3vjYIv7vD9iFdQc4dDecvrW06pExd79EoYdFk5J33sSjCEJuIlPkCA4RYLtSVDRDl3Xeh0EZjWHzJAaYV/ufekQe4ovjimu70sVdq6glWpH3wnNNaVakS1+CsAPtclqbRaXdgTf4TWOucp42nTrNP+v1MHcMJ3FVKkUWn7KtudyVGoXPVSYT5WoSIjfLcrdNYjhdoTivraQQ6MtQe81wE/xN+YCcKgyW0gPINkt8r5jt3AGgWPoWfuKr6Pfy6zjS18kQ5jiuFn9mPRDTf9x0NIKrPauGWpIQo43bzXBSeO79mBdbZToh2+G8to/zfApx7G1tVabEsOtZRiFhHyYviEHUgfRc6T8H8xi2nfAJ6hh+dr/v23MV781/88e4DhvOAKocYREaHxfM4LWpTWRTvyyUqratKf6pKL4u2VZvn1nCt/ea3x27WI8CHt/d7+uXijoPqro6iK/SHVHabpXITTT6l5P14Fqz/pYVezmzUJbwBNL3w2w/qKAD8Dib6vGi895uZEQzOJgVf0TpnJXdy31EQn5JrKXZ/rGuSlwOzj/QIMe5sgV0TEPpS79v6S3QDZxpvh5hJVTPmmDjWolkDq0M7YH3CeLX8N/gQRphm/JGpTcfkXqPtjzsQhB5bodAh/aXGgtQRCOilUdEP9FIHuQ61rCF4EAvfKtXVRwzdV2ey4q34XEhl0WP+/B330MoksiiEaFnE7demH041R/AkzIVd99mPOr+nvn/41I/adBHkrWNVZKSGUUhCp2hdJqJ76X7ir8tzSA4inX2eB6t3nMcVFoFYMLykMoo+5D1yJPgg+p5qKZOa/Km6orDWxrk4ybiqn0q2+pNkSUY2KDBPgzpu6gpUq7BLCsYwwdI6SLU/0YcmryDO9/W5rmp509+8KlNDDGa/i5XkDYwBTgEPoRmrmZ1gB7ToFH4ABK0zWEPeubVphoHAgO9F/Cvc9n/CL3WHZ1Wdy8JFHQVj2FGDCsGgjeE4jRAcDWtVwsr9lFkoNb2VHnpge9LzQ3B6LwiuHG/vs7S4sBACV8tiFxQnQmomLfqE0zpdVSKfjeVCQ73A8s3GfQDyYtBUfJZL9B4YFNVkRxNgjgHKgpzcNE2LYNJZkJIKsOprReC6MMflmcrHjgi/tg2d74awHf7Og2kKkKPme+MMdaf7kITPR5jMOldXLoTt5u7UlsmQh6xY0T0NZqtJ8LEdYgAABkpEymwyvJDz32/zV2V4byVnjp3gswfOkN8qV7Gq+rT/CpS3nzTn+yzlcgrR7j9l6B6dBUxc7aHxTYHVElWfVCRGK+huvrQWgnFZU2Muu0FJ1bbzfZikYluLo3sPirpiA6c7bfdF1+WD+gqGDBhRmLoW0XgI20D+lH41XqyggtKcf+x1mKOGEdY09idfjWNSXNdrNTa5TJ4JHda/uJgyizlF1azO14/yui7GzuvHwfF6XX2JH1cUOdf1eabtw4nct1z2x9fhPLWTOnZHUmmCI04oAuFsUv6bu0IBPU/h17YighUWObooLuu3alOdapGvCrp+12cRy+dMEQNxOQJ/AKtPsiKtaYuGPiEQWRw+y4JdzPE0d0Hy6/I2rI1Zm3qvMZ9x6gdW+gMgbdtXHOGvrn8/Fw0JjbjXMZr6OLbjkBCniS7LTEJRYQFyU4LzYfgReAkbR5BtG4J6S2ilgUrSO1ggSjArshzLdy0UQ6lXRRUcPliQASu3SBfmObgons1jYCqjaun7DdPTl/op9QFJDJVh2W6EHkewlWC3MtHW1zTuM37YsQJedRO0p8NxONHksyZlmrU5VBv8huXfnQQAukODeuFwDCD71cZpJ1vBIre8bTkWDXdQMWu6O1H9Gwkq1BBZWGMTWhLqF1R90KTofwwtJRWEl1lXLx1pGlYZ059P/U/0tScci7ACe0d7J/sJQIQfYEey3Y+j2GKcAW2av+FXX7j3Ly1QElkS2AzHvSv83HMhCYmjuGyK+XVh4PIU6aAfWhOojE3I5bZtuaghsyHA4w90nr6LB7/OQzul6BOmu5mGD09vy1F20Znz1eicrKSmly3Up2FI8fTnOTk1r8V6E0aGmLUYqBAnPM/z65ft4OdSgOdR8utHeNXq68KtQgii5xuAWvDYFQyY0LGc2FmvBv+DV3EisorA/S8bjToyaUQAv/FbpNwrxiVNmpC2w7VU4sIuiMYoQLwQ+iqPTXGng7Q43p0n04SzvYQXF7RH0tizm2eFLcF6HChXrJ2c+p3hWuJqEwXyHP6jg5Bk4iLOSSNuCGRR+O2iacxAYhiU/QTkdzDj+1GOj5vnWJf5ffBme1kfnJvN+8C5B3nOZkJYzRjSkrgZ87diBB+zmHmg7ZIhBB7NQ7xXlAfv3Qw51s+zGAzY7lbTAK2RUy9h7ycRfhOEDWwDa7PoQzCqMzFrjiMsyzhdIErQne69acI95+r2HbRTlMrV3C2OVLMq55alrvNgWsnR9zDL89xYs+e3yokEGzYOfT1P2W9mgNSq9s8ZBgG3/xF+e+0ax+V1sbWDLAHe56pin8/n+idOz1dv9lOdC2FJSl2d73ffo+NSCC7VPjfrMceIscOcRiTGC7kR3ATCZiSX0yL8UpkyF3wAfwIzbPRulPykvvSSJj+7iZggEjrkW37WARsnCOWmIS6pxIV1bgdN9Z1mzHR38jUa9SVMx8WZ7KQmkpPhnGcZ0f5Oy7VG/JVuxnb7/M7GSGVwLOu8m1X5+W00O/bX3eHNh4np9PlYVgPo4jLDueFGyte3qDx1t7LkhNnbUawFs+KkVf3ZDmr1kee/ShGaeEQTvwsAEieY10aG4q27KfxABgF1vOsKxmQWi9W44001KfzafdAUfvYS3otI/fGgOsgxMDP7Y22Ucg5QwJ/wQ+3BiLCxnACsfj7lP3fLwJZF8wUdySCMwHyekyPU/p2D7SmvqTTcVWr4/iAxar4hU99hC4mDypbls9nNI/1ZY5TLYD9Tx+hvCL9IdevlU1ltIRvnqsVlcfMxcuCnNm7D8FZ57fSMpR7LNWo4qZGtDT8Qfo01jFUZsl88QVHup/EMmNMala/OxLhc44T7eMRsZAhrKMA+uaGKQdt3BFpm6dSh3gNBeYOXS2BzoCWj33NSOgIsECv5e85zbPfmeV6P4udYIy2xQf03/e012mbJrosdnUnJD1SrZfm38xvKV412IRobPJWxxxbJdKV1TGaCwEuQzRKGxn7U/LVb5JvHcodjY1mn6UA43lBri0Y0DW8aXqwd5cOhrvh1xbf33H0RmjWpbL0/T00qoEHttflmv/aoY9e2b/QJJvmqkmnkNPZsvafkQVwKyKak+WuTcSDELmyE7FSW1vC8Yye2s+PnOvF0CF3XORzBP/2Xv0AOs9ecR6mvkkxONUVflhFBDHLd0ehXuPe+Q/J8e8a+XgutBUcDOI59O3SN99/tTAt1TwKq/lExCbEe1Fxkh/quekCBe4E1S+g6Dx0YV8zGHam7mwsztKBbM25ZrSd7XsxvMe1mbmwocsuwifGtiNi9WvkNvosREA/VNXB26Zz5J/z0eXKezkRmat9IAW1E85ua0f6SIPiyi183ChKquOc5beKXatn4Y30M1vPHGiRNH8IdBXbWkg9GE87yU1UXd5/KVX4LEa58yH/eG6gx4aeGKiQ05vtkaUpXiTdTXzVNw7Wl8GOGcTeNk+XGcPA41J7febde/VQ+DsVnesFeBZ/fGyg7JMsRxRAISPqhd9yY6O+WpFgwAVjXbvUUivSbIu15UJZaDyXO9WewNtSByUYNarv/PdJq9MwZeuqM9DLbFnr2TIDv+j8bv2ep++cVfKaeh6VqwjjmMsnhSrKr3MQ7X2dKZnu7cbnV6PysYIYLRoAqRdkP37k4OOZ9gB/mCoP1ayGAYXW96qfFDYrnr8kRhB/TasrI76oqxjVvNRlzCyEFj3OuHz3VfOqnME9kgNmLgKVN5ZoGwphNxs/luoy0/YlfUs73qUE7mq7LbGbTiL+POGFFOm2x8D4HVBAub3PuzIm90YiJwXUh9wUg2BMRyxiWatBe1PiTPf0YUW46zjVQas/Ttl3j19TsDtyp/4wfjTHtPB9NUMV77gAoJ1r0IXgr1jVAizE3DnLnFGEHJL+FBuPbsvqczroWnnqkdoCaxJwbA40l2FlE6ZiTb35iC+lEIcmfIISkIvuf0xqZZVk0TboNqxt+Mf7G3y/HmVdfl6yBbCSqLU1P16IIWDDdoMNczuntsfyOYeOe2yzkOdlVKGEBH2l3Vn2srrKq0qeuqszxsCmw7gCWsTwGCj8w5R9Yuho9ui8n3j29nPoKwsOVRdIrTyMb/hn7yjVpvUtY/y4uMPOb7CNe/e0NsI/NwdTBYCsjqzDQCbBUVQhxM14l/b/i6KAXENemSI4nQ56rPB/q42giRvgU47925Qxo633bPJUIf6zuaAmnl+XMmqyR9OahujHVcv0e06i67d+pQl2/tpCUC8qT4q8d2sNoR9QvkUvF17Cj1aBBwGa3KK4T0YfMYy2ahPYI36FbbLg3/IjHjZnLkmaSNXtfwVDH9miKWbXGqPbvlePQZvRdQiH5eg+avNpQ48owd/Mtzr5+9CjURJ60Am4IzklsCJomGkj0Iv5YA9zSaZ2c73LS52fUKm0Xokb8leUDMhaNW8pRX5+RiZBn/DrHsswcbf6ggBMzECerhD+WlAFRGp1C9EzfQ74WXQA/T1H9qYe8yDKaFiH8hv+Gn1Rqzo+wq+MbfhVjhvAZxJ8H+hJwE/cKNrVBQnmlFkB2aH1CzB+zEZoQgsuxziE8nEWCxkAYIqEJW7Es7PwxWX45HOVZXsM/1Sc7F0KdtrvAtBzVqDSM18PfNmGU8aLwwT6GRkL4/ApmEzQNb2PayzozTZwHtYXNcpvJr8nEHWayqhBgy2rYjVpwtjkLd+Ceb8BxW+4i4KIIP+qynwmaBB9YXn4+4zNVKD4BSkHxOZVX5AjDSR5c/3nELvYTDNCdeHfHmCXkxgXvDKbC4FlEJ+oqYwxEqXbfZwAJ7u6GOs7sj+gPpMphnikDzipEYkJHcxTql8cVCba3Q2ujF+HXW8poZXNeJ5Kf5GnmX7VttSy/a4p6rOuvSWvNn+dJAwbgCGCn+l0m4lrEtmacxSPumHNT7YlwEPWlBalgYWWAG8gU+Xu1VIHT4gipT4+MsboV4vsKsOdXkPFVbYz/LogVhV8oUIO1LEVfAIuCgMU3vGmVghxIP+p4YEAnsUDFTsjEAwLZQKtol8KP56yE57cVqntXgGsGQsv53Qiqs9dD/ZS1z112AlSpITNYI++l8HPVC/13WqMamsZezDPUN+ZX1c93gepPPagjayj+Boi3/Df8JAZ+WIKmSzlclWZkjPN9SvAQB0d0QUpuPmKLlq+qPuWycCMuIQTnxAwf6ECZ4xHB3YEIj5OvCaRin+XVy38fX8f0sv69ktjZwgS2oXTZSJT7YgvjzLD2z/7ii5PyZvMhTrxtN5M+p26iyheQob+WSrsHWEAVA7EGX8OsH/OQQOEHwaUKwNUgI1QoMEDFxAaT7w0jJfWMz4dqm+qHPUc9v5TaNnJC2MGKtQH7tpn+SFLAmrhDqWPtyIYXF8YfnUNHgobCU2WdZmLf6wi6+7YNM8TFMhlUsR6mWP2R1QqF6LwnDdS8+6YFqgf+Y5K6tzb4X/Uno7vxqjXkaCUBAPclqwZIDf02Nx3roX7ItfzJfnmaYxAKP2L21hetkY5D49McjdmheqpgLWg3Kevr1HgbydOZc6334phpAI2hQ1vXIXwhh5i5Cc6+4beLsA8qPww3/D/DWO5wCQouZafYOMLYvuuQ17KsiPzo4A/SP0g2FtGGH1dWS9VIfsAXAb0aE+Li9kzhx/vTlbe36v7uAMtnHM/8V/jFndmeqd1l+izPGszr+T5ILQClJ0VfVQFWjl0MdZA9hOE4j2A2QuwoqCS3PKjGHQAHDXX2T/zBjSmIKAl/bpK4xHBVC+NG/eVJ0pLj6SD43t5NK2A7OTFtl7rmPoiNiY0D4zzc0L+c41FwQxATKV++aq0Xra9v7huncRp1nUxeP2d71r+KpaUK9Yt7G8ghgNVMA1Mufq8PYTPivRFpRcDTqoEcHAKk1I7DtMNcC2FiHhLVWikFwUM0U2iaVggChmCqT5XoQR+ug4sKqGVs8B/0aPdOxGv1jD2R3ceq+nKfql5Pk5TYtlPxqWnyaftJwr1jmr7Y7F7oqZxsP54DEdNDQMW5beoHNmu11XG/jZXGb6o7mqbB0RpUc/B4rJzzdj0I34yBRwco0/5/eg8bo+b7+z8CUk5YCLgPAffofV2y5Q2/n9ZRjO2gUsVJve3nx8kJTqI/8UdvP/CopnGNgeY8wCogP8mkgpIUQMF60FbXHHdFbH8c2369TMHd+ZN/I6U5mprWf6PgagtJBrUeSH7iGe00ilqTaHUsDORlYgj2wWoHwUZyXyn7HUVjwNmPsGLxXmiEX6Zyz0ot2fwFwKz5Z+x/xx9sCYwtR6P2mOmrPyGFnqt7MFnmSDE+ow7klcaz2j09vsPJGDa0qxn7Xpy6FrR/nIY7y9DWYgLm6sRWf4dltDgQUtYCiZCmiHCpODkXw/8YYPN6mA8/CEw8Bbe6xp0a/CZFBPNsGDz0n3dzAOtJTkrvP1XDUf0C8ADC61P/PPbRAkkbyjd7/flr9cDaGsBj5EwKv6vWxOkQ+69KS3l/b2YYohDWGq5elc+W1FBAzVHJwYBMDOaU8FZaxeEtP0w0pljn2TiCx3+c0xULMhBC9EYd0c03dGPo5T9Tf2mE30tmQKOG2CIea/Wg+NSoman6hJcmkSImcmEvywewlw8DQBW3CoLOKJ/C7xVWYwKsIx/aJMVYFDKTyjRONEXBZQxQYATDh3CW93r/n+GHY32FNANwyWBEXcuinV2yrHEmvcdZNUDj5c+xt4ux3QfAyYlaA9Dkaz1J8bdQ/fnTde/wupEN34d1ne9BbXLj1wXcCyAB2lpTowJndTjmdo+/Dv2vZG4rZMOuP+himsE3nBlruf6pc4a2trweUFU5VygxIvp0LXpaxsU1OiG5QPCN/WMCRZ+zKN+EMO44QmwMLCXgXCMu3Z+OK+fZ2AOYtaYAnD/jM6L/O+fjB2qWn+PojywaJ84TyuM4vFsQGCORTquEvE5XkBmHGv05mTGyOxB+mKzqN/5a1J/oHFrGrax/DiJgsDB6M1xI9VNsiqq6hCO1qX+qABMHdR/ASU5ORKtJ2u4ON3wToJTQDmtRHDmFX/xtuQFSgWYJWk4W55i+aPZMFvn53OuP+HMVlkWrtkqt0gCDOKaB05SSmS+ucR/y2a+dF+2Pd9iOBYoKf4hNAVOBG+mCog+/+eOQ6A35cUTs8V1T3JutsuepUE+w4EJ+1/VnqfMOBiT4kcBfautp+px6wnIVttJkLk0lpuay4ctDk0/BmaE47CeLvTyKo0xC3WBk5Tj1CL9CCWelk5oPO09jnMSctHbY/D3sc0Eyb0fTcB65yWrZFI1UQwRNHXrFRaeKI/zA1f93/A0vTGsYmDSyuZaPdvajs0byNABaKhfqv3q/QTxjOzzuQaLHKUki5l+315IAOe3w234ZMHjMuuZ58NvGCRMp0CoPu2JW1NDfV+2x5mR68FfXvrct41lsf4H72z1wFQ1L5UByAE6dZnOoG9zrMNRjD+JQeMaRPBxEsUpZG/2NvoaaXAuCMVUpRwxkzAWRgC0E0fcfrlxWxPERwzzXNbVKanyebeXZOLZ0PJt6nofzGae1yLJoYWWCNW24Qx2FddT9If6eJEuJIGQB3WM59YzHziSLj7Hs0UvjDKuh1AeYkMHTswxuPJquPc5igKWaL0Olbc+qEq2BYK6o/44+3qr7UArsPr5H9iJJ/X17GfwGkS0odOY7tCX+aqAFPPHYeZ0XUOaf8VMSwKekCm0893L8E371svAc1y4FI1TNGD91aibpaRDJPWJQ8ZsN6ZrCa/hPyzMEhCe2IDie4ZVFBCbpsMiHhLtzDc7Kw28+CsVc5UyQ7s5roP/0EiC0bTY/+DuF31jqibsnqefT48H5jt3SguITeFCINJG1R/Xn8elLPWkw5RlVxlaCQas/w15nyd4h3XAa+NRhXmekX7RAEqJV9WCy48gUyaTO3YH48zcAp2H4rwp4+68yXcsdZ5g8nFJaLRuppaDzalmcrmEk8MevfHweMUgkPxIveU5M8zwB5wDeE+xcxJ+tHJQMgbeD9998b37TWh88+hdPNggxcMmtbNWx5kP86yxXoo4cuk4tHPKGH0hyA2aVgwCcJbojY6RUKmcSy1NDPY14f++ajDGfvn+K1RgzYUvQPzIcb/Rxg8asqqDe2HAZjc+9LHwIZWk5z4wv2PicQ/vha3F06jM+W1F4+4xljvjDqv98xqcoupA5bq9TAOIRIxOcDDIJ+58Bo4v4i1hzsNAAdt9Pfewi6UriY410jfcSIIQO8QexAgU2C4LP1K0g7T7JfzXwZ4VjTjjAlL6HEKRUDG/z7gg77hX3teJEYw37KWgG3v5G+OG/F5f2JTPA0iwkxzOUdeIivM95ldNkP6Oox/53+FUmZ3KpEoiKGdkg/VmkP5Zq4htQwH2vxV+3IKrGP5/whLBfc190iL7jOIxxXEKupMl4NJk8Vo8yP243tGdVqzaY3Lyl5RJyBWRyMj+qcbH1U0qO5eo0EZp6K6aJSz0BTTPB3pbJzE20+P3Ft53GPo1eJgYBIl4Rf/3UGA9yMLAp/1WyMrXjqusiTbc5b3gardRZc2RhVw2EezHSLQ78QOvxC8v0WyySEhk4dK1SnM7pRkOERmt4C0mpEtoSHnhA2rTqC8AkDJUAmOMExMBeNSZQPO2vt5gCkfSC3mwFswmInnXQDmeMxx/ZgVSdcmeMZbuCv9ufUR6sxzgKYhII/Gv1oWJsFemkcxLehwNejDHvjgb7FUXDrjHM0wjRAUhp+1WDCoboaxTNOCU558mqqgCzi9iSRxk8P/x2i/KUznkM5zdcRUuNXzk+G1WhD8VfUazPM06WgZIUoHNir/POvWbSRMVDPoTmcBVAGtZZ5NiIPSNXB90Ej559WU7YuVvG1CzGfhrHicqFIs/vfQe9nL7Q1BF9pPjLPwWFyYJRS4q/F0ivFJeY2ndhbzGRl/uPMkGb4s+TuTWFHgaPx2+EJ5opcmAiIBC1wWcNv9CrRPqrr74/f4dfbPWSwg+rdy75aRloZJinJZH/NAhSfzNiwl9DwFpKZIlG3kdDxkDRGJE1jbuNl3CZA+cj+OMwVuLuym/uQq7JnvFDqjv9U7ekEIre7wN7P9ccxiQRNR9WPsFbWkuX9n6XME2aevb95+fRj58SqJfJonUaTKUp4CSOTS0bLqFNbB04CY+9u+PrpfhtlwbFHfwWMsnX+TjWEKDZCPOF3/H39+5GoFHWWIlkjYliqiq50CBeStn+Dr/P8mvtgJEnbpa+fJ6+vmq/belLJAk1SLpw/uvZ2u7CSVkg/Ga4zW5QSGz3P3aCe+uYsGyg9nCOkrGEg68ZPOehs0Dht/wyINz31z4VA1oNtQqSrIxrwhiPGGCVYdaTxaDTnnrtdLIdhhkUZp4kleycg4hNJQ0L+X43xgceN36fWLrHSJJhPnLz7vie+A5hpieNX9b4JcQflKb0VeeIP8WUlDLPw+EIpGRJei8DexnxJ1EDlQ+7WY/OBPA31RkadYz69cA11mk0p4R0JO743ymk3euqSi0W1nbwYjNJKiskZWPgXb4iaF9/WZjnwYDnpuxXHLBk/fYIQEIh7qhGTiN791i+1admcK6wEwk0/lSfO8IPzoVV6vSBoZDMSn1qsmfDObq/SKZ/eEy/b8Khdu4oANmJRXZ0jWxw7rMME4379hsph0ooVWxNAQtyHgOH/pAm6FcFvZ3S4rk0gEWJrMdFQ2yoaZpkC8qnScMnmDsylWZs0oT5pMOZZAqo1bUakOvJasrm+rTS6RPoUszMmMH9ol3mVPuY+cjo7W7kr8FzC1k3kcF/qGh8uE12dPHYovlhtEMqavg7/l5hHPCuMHRZrF2o2jbf8FtqVZV/Ng9DmxZ+tGgfXXbWfmskZ33fq1aVGvNda2WKQNIMovA7jgKapeS26+8vLuJr1SBamBAjgpJbucE6Ivla1EkZgVXL+9FX5pPij+TMNefORBPzpGzJxt72hC3TzwMkw9PrLj5whp6yo/WNMxTXiD7NQOeQh63zQGr4TeD8PDnZfa7fbR/xicaHf0egfnrGev7+LUUpkMKPs7rO700ogFk1/MeSSFplqfbkGcSZM6aaDL6BD7tHSDBP/SjulTMg2MA/aknSg3Nb0ZydNlhO/ct1Fm/00dCMgxDJ4MQJeifgLy2sCerftk8vxRoyI7RzS5ODl8irFGkGkdIN1x/Gpl5PpLbJa4GzDHmaxGyS/RaBbpZYL4tG+OH1GLhia1ojkYIPl+QGCsS3+R8swu8f0sljXZ2T3mXFKo8M+y5MjvGKuIUuPuexgARwoaR1UZrNWUngS1LpWcqeGTUTUF+M00TmtiKTWbbehWn8GjVGL0C9PNlU9mfUJcJv9Pp5UnmKP8be615/936DwnIf1TsPkAFwpGWmycmtNaZoiM3fxGH4c5oM0QyDyJw5uqKJYfYZBKqb+PMTU/uofjnLJpVN4JlgIO+cJului9QvaLhdu2pp87KiQuc99lL4PcQleLKy3pwl/4JxVPtQih1uTDjuk0o5OgkKP79tHc2nwu8j4J2RKmf2QA62NHwhW9oGU6mfgQurqvqfKyg4iZLCzpzuHMbwo6bSsz9tMZNh5jOVY/Df6FOIvng0MZKkMHCei6t4VYcnv0NwxlOtbyU3fv0TXp0qx6/2S1EUEfHXATgyq1rRZmJVQQjtrNiC5gITRBJKQOFwWYq/oEyGJajEShAH73gCSor/RFdwy9LLFfARZSzJvaR4IIAPkZF+HhCabH93yfKV2IRfFaFYa/ZvwnyNrTA5N5iaw6jI32l/tkEkFzBcnK9Xi8sJ3od9bC0eoiljQ9b3+tsrtueyYCTGJWW/vZbMcK45FCEsg+QZAK9R1LWR6pf3G7Ubfzxcg4vFsTauiUWWmQLbV2AWM6nU9kCyZFdcGrxSHODOYp/Dra2S4EMSvxxP8aJH2EQynwvz0TSxCEUmGwOleU1yZt/JJwcMdOQelirTu304oy9HjV0EqTAqyFRIrl0WIi3BmbXy1JnLahPnIxooCYvhL3YkJTiHFWDhDEC4MmK/k/I97Exp/VTv3zb9fUNIX2xvLYSkIEzAgL9KIj4ic3d+5/gp/2BLnvG7dRjH8TqFSB89Tz/sot4NxF1RsTNBl1ZhVELCKWtDMqJJuuTvDYgLRFswr3kGfmJZ1382e0Mb/xt/IKoQtTqjdAHfuxpYMwuWgy7mMPYWpLuHjSn6mjqSAnAWZ9JAzxroTwBPoYIN6lbcS26dFELMMySUOgVP1a7L/4q+oohAX8/zXHLcp2ot1pToqoptG+MxV/pW4ZUmvhYS1neYlAH+18gIMAb2TLmYzpExtUqrBQMqZuxD/cvflo7Iffif3LC/swnUi0DRFancrE3N2L9uD1WleVL+jWuxGm6Od8gSDQHgyS+vHQe6nCNeIEA8dkxNETKLIqUKNOaoPXNVSZnEGRTnTDLNLYR9NVp7Q9daSvMXCg2giprsxlP4Rd+sR9Y03risKKLMEH4qU0OUz7VZpyACzbkpDnl4a8MNMfYnaeguziXbKcGTAlhi244L6QHPBXT7HGPTNPGGE5Fp0v15Gaga9P3CyYNzzylLdAW8AD7j9IYf05cEfT2g1wSHmGtbIfxiFuciOBmzsP+9on7rueYoDkgvhiyL/jjgmQkvLsDjTM3ta4jT/k6cBBmxGvEp7R6zxn7Dr2pvnysc4j/gJprRJZTZKcCXmSCch08NQw1CH5/0jlVGiraIOf+24a5tXgHWdyP45xENuSSR9npMD/X779NfvVK+fwR89p87M/1FG2JNpecpnEX4PSOD3wblPps1NXwMjqyJM7AAMpPxclboz4fBh2iyGMNxm4R0AmLqpJPmzM/x+R19ReGf51NjCsUNf/pQeLqpP0RZ8j7m6a5eqgXdH5RutXWoV0xhsM0yYAKW/SPyANm1vPA3zxyjN7FHiqrT4yfbtf/Px/BVOX5JX0Rsqf9+VK9YMuIvFrzix4bZRurXh0sT4bYdiYc8Ad3KxIMJ13SWBAwpJ/Vd6V5LhaMVp2ya7ECMFmt3rpG0FBmYfmVDf6YOQ9tqZAFevy9zCA0q9+ZYI89kcUSEXwv/uYh5u7BcYXjAHTfceW5unmWcm1dr7JX8KFmURBUGfwThh8Ca5xx4at40FcLPTk5aFJ/LFWUj4VBVFDMMnsgYofBhQfbr3+y3K71gzwAURXgLC03Fp8nM7KOL5NpLNckftz4i1DVb4aRfi05mTh3ckam6owLN8lqi/vwZgH47sJ1lVsMRY6ksrMZkKj5FVqnZ36r6vEpLeKsTygzVZ/844D0nAkngs7j+zPKJ030QNnoEBymeosB0lExCJRlZavikv/cF+95utUoprm7/c+/U4uf3RP5WKd8nM1L6ZN0CDQdgpWDEiPZ9rev6jb6MxaMxMTPhDkY2h8uiOa279AOyENh6IbCbVQzWYdoXRXc9cfXx6c/+2Yq/H3EsP89kkCLZw9ZihfaJuBZGDnCKZvwhQh7hoo0RB73BwaikcdBxp/qzfwKBG5MKUzDT+Nfj+fVxP/7Px/O/n/E/no0x7Tf6qmphzPCq4kBNbp5gzfsFyhFyD9HepvJzfgSU+7De7SFqq3v91Zirl8WA78akTpLZLYQLdrShZKKj/wx9fs3a91rT7gxS7KkFGYpjhaVB7GLM3Hq8aEOom1pRVWqoQxreOSNkEeFNmEUOqcOsWipLEcjgbuJI6gU5+xn5GjVAGSjCj6KxmHxWi6Twg3/qwpulLz9lMOaQIYJFeZhrAWHMfj7JKLgNUNi21txBuYzGLmjOMmcymXeRGwnsHg7Zu/0VgEPrjgIY8OLojiY71NEcmG6Q+gp3GVyJ9P6jo/oeTFAkoJnXctlzAOM2AZvqCtgrn0Np6at0BgffBPP8nH2SqTk/L/QTPaRx3PJvuUPdBhWf4EPLV0h7Sh5fff//uLn+fx/JQ4pkbfvv3fXeiQDcntw5NhMeIswz9I0QfdaQ2qspCkyFDxiGxovZkzF0Dud0nuwR91lpaG17GCU8tHyY6/4R89/RtyIhfk5AlzuWhjJz3tbLZ3kizzikm2kLCtEJjewC34OIwjfFH+YwD0bHIvrC5HMHhlXopnEqfxxxf1Hqfz3SnLz8MzL/+dzYE/AIQP8ev8a/v7D/E34vIKuqkrxEKm93Zp1MShIAYX2I3cGozIFKI1AfY/22bfB5hLQtWOgpW7QMPoOXrknYgtv/4fiJHsNCoYW24ck0DXJGO28Ov5q2cVuR/Rkl6kqcak/nq+EyiljEDN1JDFEvS+aWl/oOQx9OSppJZ3BcI0nGp5tsSua2jhn50m1ZeTa67ycNGyP80/N8dLm/yol6wYQ3AX5wH8Cmv/MAYqrAGoJTxzJ3JnK1CXD6/O2NSj5BNPirs+OQMqzN0TW0qz2gVU42oC2c+PaAbdCPkHE6auosCatfl63Y/hN+xHXPIf29oNt95d1boZM6FEgsfd/XV/l5D2Ik2ujkG35vZ9k28q8H57qfXvmUpMx3nT8ffD1Oztfv5PsgcRVSaEpP+aJsylda8+cBfQlMvu88v9ejaQLHhZjQH8L1Bf5nRSiaAwRmE6vzAnJCWP3pp3Oa7vus3FIr2uuxp4YmQ10++mfS+Y2+Eh3leIEypB+zQhCN2j9MWp6HK8bhXSkWltcVT+rFLsYG6e9oMvzzWQaq38ik1KYrQFc5CoFU8+tR/vXH//W4/n2v/n2UlP1IIo86pyqF3/5zFwxv+A2qRwyjD/2Ul+7L83O21rlHi7pWac6Cb1BT9C0VI218guHulxUCyoZIb9890Utmw/8yzuD/pxkmDJncQUoM+5AVsjuaFiv25kfpd2gr0cINT6nhRmcpQuCU/YISFHUuzT6rLJjMYfMAmU+8cE9wC8JFTn3PD8j5uEZWFH6XMBdrYPAn0aXB1hdbqy4i/D5Tb4HR2Wk9o4Y7QCo3cji5SGuzjOIPDFajuFc0WCQp7zZi3IymEZkyFoU8Otk02UEuQsJagbYvmb3Jv08mUiarKjt9IHm5sL3JnH31dZal8vdG/kYubf8qpfR+YeGo6pHkmr/0ozT73I2VFf9t3PcNv4Tu4RBE7K3tf5mS/IRc0jV6pWx/Hf/9b+uT8r3Hzj96R+9X0jcZe8LLr3PXMavZ9ODcdw1puhxk4ePD0XBsDUVWsYv527NPac+JCVHfbJHnctZgxMWnD6rl4xM9H3/lv2Odz0cWK8hWpx6f0RdrLmDYQn5i/GE8BPGw6NmV53XlcEtywU3Epo2Qgo3kTQYA6MOYsGYtIhjnphD/z8SfTr7n3+L0//14xr4CjhF3rCW0j67Szvxtw5gjvvvQfmBM8nyAaKI3dpzqAfbeu6gjmkrgzc4LyQ8GGerVGedcorMTFzD0ZLH8101GREZGfUUtkEtoBHD7fXDNIeeikYg/oIMHBb/beWhFJMY4IiFwHsLtHCcfSvuBdZFLoJUrI0Mh9fqLleNExOhnmsa0UpAQFXGNWz4Iv+UCrKQcywU9gCGVddhsdhR+1k4oPpWkmZTKa38r6N+HXcHoMCMvWq6CiVGGFk+i5Up7SBh7FQpP4zEenBcrHAZhEaeYcFZU9ql2kv//J/ySH0AFzwoU5u3eZlkqHvYWB8y9+Xv5LLCLwUVrh+nCDKROdP7P+NnH7zAU77OEXsr++9tT+HH5U/dUZT99epIghtfFG4hvOP59z6S/GEncISlE9MSDGf889T9fcndwJTXNAS06RtHXNJKir4FvlD9iQ4u94BwU7FTcApIZ+5xCC7FIJk5x5pgNPvSD+bVYf8XfsaryMbSTp1jQFH1oZMnQ6opP29ZCQJkk7q1SizPRkUssZgwNVMEO2UAF3I59/whuw1qIqeyh8RtDXZ4n0zpA6lqcEAil7Nf3tWDsLAXi9HMCoSiEYGhmhCh7jYk7vuAEoY2lwkuHUItT1CEEIg8RORWJT0pqjCr5QzFp2wE4D0KQIffhJ3dTO5blp++f6STrql5FzUh9bFkudd9YC+tXiJzDh6nV2mlwqa2Vv+rPL96Tp7tKZRZ4ugxb6LC32XGYzmPmCc6zGo7mtdglN7LoKREZaRB+LnMmbo9+BR8RgbUnsA79BGgI0g1RPdY+1fTpH9wt9rVYofAzTVOVY8ll6n/o6f3IO+yIbT8imyvj1A0ufv1RYhJ3oLTGQ5Zl3PKGB4C7FPwK4FBPTjQHBKWKVO81jTmAxThcg9yXMUjpuOqlgIT9r9zXWlu5CkKmrqo+DMGcvY7cLeItHNsdlk+qVio17NfTT6C5v6dvufMnjWM0rQ+l/vwdfmRbQqOqSi9SLgsat14YgoqZIggGpKi4laoZyUwHxgRj4r6ZOHGXoczBZ3DFa83wCXEKdrIAqqUGTlFocbLzjEAUsnFiTPg5WKYflP+UbCj3FQ3kq4ERI0qeidzWudluxWKOdk4sDFDmWpQUf96Y7d3/8fGa/46+BIoBOgbRx06RvPyuGAfQOHhVLTHH1LhyAhBVwQ3Od8RfQ7DaLKMeVuh7hS3uqOvxDOusOOMs71amz2kSLKyzsMKKGfH4GU92z120zOoZCNuxxJIEb5hlM96OshcQ0WdacHZ3oRZjWdcz9pbjVFn7gzFOW8Kf+cgwDBguJADnpwS5Y3SiJUmbaZyecxeqP3d0b5C6XRa8nkC152vHBGUtiKpJR8MV/Vf8Da//adLLwgQDu2yXNJSPJsKoJWvRTKkCxjAyO46V3Dxq9Jhg9hlF4cczEx4DnwVLoisLWXeRw0r7eT4f2kA/X7JtZukWdZmdJLeZhsORMJksxw/4fj+L9+cZo35OKBKwvd3V5kK757kSn2nqb9ELPfBNMgZs78NNiJCuDpuuIlrEgxcRjk1QHCJztmASqsg1BcCDDEwN/q00/sl9hHtcbFZVsrJUde6HZcM3/JbgLLo/zWhlhwQ6fTfvuEiP+IbfhxCcluuq/R1+LdYPXGvyKCVvOMCMyxhq1JnaFJ2wgse1q3twJ0bVrbdlcLNSDHbr/YQWjDMeulBrco5SaxdNNN08s/PsTxY63JGcx3WtBdwzxqk23aw1uXlhA0LT5ZVyX2FkwFI/SBed1vc9BwW+Z6un4PV1wjkIrwzxt64/bD/+nHOqPEs0e391gkiXQsD0tl7YnQcrKfyqIc9bXi0Zx1o8mMy4DCR/j/GLXBziD+uH2Ys+WcyJ2hdztDrvUkSO43nFdWZVnAsuErXyFCuEgufCiAeJ6hRhDRoqvkZg+lI++ESlrVqjoCGNrm9QaT4LSfXht8gMKi/z+15A9qNdVosBzvj0j9gn6Eph5Wf19HxactqF8PRngat5vSxOfMOPJuys0i9YUv8Vf1/Y9wv2YICRcIPW0ztXON8dXsQEkjG4i1rOgV1G1Ia0m+SAf5F0gN+4aqtqkbAlXhSAD7ciQc3PM17smT5jOmGIbYvyc8yy6gOxfV32V9RlldFw6pl+HDYBjSofjJhgrznALx7StQwbNRhvlrquNx/aLJPb5jjoBbnnFuF3D8UhCXFFNQSpd7mmaAAmcE0BNDavXCVNaqzdX+G30zLIycoy5oByovCLSaQYieuzMPdw6Gq+tovIlz/Il5Febzo+RrxwhF9l/4nwtKpr3+qT874HRbwEUxBr0PW2QC4LAZ3F8dSs6ILlZg2nwL6prLXo1qDD2om+LLG1AKTMyKLz+kyWtcwj/nx6xvPBJpKtc4o+20hLmv8FdPMRfSbErImBm8hrlSuweazLGPOH5AzhJ6juy7u/gswg/o5iPh/++/MQdGX4AgblaxHUnYdKa7fISuR3iJWtMocDKAIQmDnjno2ATBpb3Kk/RzGH/iwfBOA51ut6h3xea1IP+Ex6FH7NVV7EfiyfT/mUEJ/pwt0dJ4DC41Q+eHtCDqVYUk4rtVZrEKrzDK1w3+tRARU4LW/8Vea/c0moVVoXibaq8VqomoFgzgRauLVTWjtglM2oEEH46Tf8QFijawwNA8altlJzacU/4fcircTuCPLOVdh944omdo08Yqhb/PP5iwUpVj8Mygtj+J3fxlHr5bImwOpuqj64Nz9cfc48qJwwn5/nc52pJfoZ8BKWAbwTaS0GnieNTUGmGkdC02bk6EKSq7p/JoTfjpDP+x6WrOWnxOh3+tR1iJBkjHfgIG0M3jomwn0PBzgQg+roZcuscVlTHMfqqOCCfpmrnBWk26ncr/CDnKSrLFoBbTkdjBQ5mF4mz0wIil7cPZv/C6w2Pn/GAE/bPlkKQ7y10ur36v7sy79Z8C17FvgDjzHAyL7XVyniesMfkU3C9h97jmfE7bWuYuzZBMYCarKV/GfH3oIu15++u++1Ew926pPuy25d77m7he4JSav7JChYjqNrpAXl8OAPkEL0iwMNEIxE03DrjIJBOn/ALO5Wy0ekR95hr+f9/0fbu25JijNZooBA4EI4ErgQN6EL7/+Os7YJj4ismZ45f46vr6urKjOjItwxyWzbvvzef0qh+p5go94n8CvmF8u/vRVMEeG5bZrTNbcoOUBybZE1U2HxR7oovJ0rGA6fpigcdORzHGltgMZpSlUfq1LRPTYCBJnYDiyCDeM9nCP+hQ59X/VpAj5CfyaSnIv9pMdPgngfLG8fEAQgMDejD8741+sPff0Js93A3U7ZlfM7RmPJ9OOHQsfr6wHZg/Lci0s/JCrMZoSAMksGRmhCcQ0K2v//Kb+N8+3VCEZyS+PiVu3FvvOwZ6J3ThQN6h3NW1ULKVJDTCaUhsP12xUuvNrjBOHxts1538d4HLeaFbzwp9HWNLgCHzjPsYGSgWY/HIAN3X5H4h/pEGU7nj+OFK45cdrp0U30GEMV1bYjntDj0OC6agzdNLBgvBHx9YZtCmXEvPfC9Ms7Vss77G8luxzvUhUVgFWlCo7ykzAQecuC6Jzfc4jZxuLu47D8IpJvRjylk9RS0HDL3O3816jx9fiZUutZ3LZFy43Pqt2E2IhyZilgdVNEYKF7M5+ujWwaFDl0xqM3yDo4jqkWooLOudUAEGo6vHfgllGTBUA9TPWoE0TEqDb8lqkeWdX3vdLDcNdDDZVXWma/BNLt1BP2xrY3WDnYwlkac+w4an5bbmXaucdEZ0yIVUiObGesdAjvDhTZ3T71hPpjoo1LtpYw9/DC3bfn6BXwBmDziMYT0MvB4gx3rjI2x9F8mkRkpXXlDjxAKKPzIyadTVzaG3bpzo71oFVeflLog/DL3FWB3APG8byHSSzLXM16RK3dFOSp+rmqDObum9x20J1XQX+LeBh1WEI1M7Sm9L/hGGFA9C0/q34iSoHtUNTGdjUSpDOi5Q8DnbBia/l4W/JlPMUfHCUgrd1fl24eNIW7Rzf/AfHFQvsO5aizPyljT/XhhhUNg5SKmwJ7d2d2N/suEtVcxR6OmVssjOqXrIJa47qWEdWHBV9s7HEIcY93fdz3cJ71fRynCp6eylOPyIbPEHnedupxbECdbSZKt70kSGf0iCB/+nziNUfyq50mQmy3LZICBQ8TtPOwtKv1hsMzQX6RzItcZfH9vV5VZ6qlhH9OkB2MikDqQEQRyq9/keOWBVk7bvIRjmW/U91IwC6gWoN6/GlclgJtqsDfbSK7elt3W/+HKo2JmNLVtH6140l8l21rC+gVGq45vv/Eu2f+fZKoqfw4bzinhbkXw1SDx1SPzPe4yaYaamMMbjrt/bLEe7AT3qepHkysqlApMUzYLuhBzxXqETTJGl9mYBHj+xLaweKLTsORejLpLHJe7UTpDsNgp6naJcedljybvfeQUk7jgMMY9D9IMrxq8y6tLWd2qDmGPvtusXE4DzLh6ufyCOVxiL7Mv/dqDwFb47LfValKdV0iQS6KLXHaY4/PAvUHNrq77UokwI8Dbai+E9PDoWnBrfolKtX17aSP8bwPfYuw+NkvSp80DYp7UEuc+46LCcOKnlB9MMWIB/YgJ97Atu9DX83HSYONHnQL6IVokjT78SfHNmZZMPRlm/hYy99bKvKz8cpBvS05uQ7qj0f6m6qPZ7vWltywjORPlV38qT+ts0sDz9SzTF99O2sTsiezAQ7fXgAI9+TnbkcalwLmuaD8ui4iLOaN3fdarSAqSUNyrYIB3MU3BauBs75vPR4vFd4ve4/nNJ77b3TRdI8pjXXTwWeQst0vYWSn4fSfnc5OWGrgbaqp18fi4f1+4X6dKIBaCJCApmPQGnQw13Vx9Sa1acu6uC3KqpN79wr93u0giIJe2u2Vg1ntvgQookkSoNoCBkDEqoEPOKc1rERsBXShWAnxhwiKbcFry+V3fg4kyGPy/CX4vr54Vov7mRYRRdq2Ny4/DBCxcF2O+eZIRc07RNQe580wyGFYxIjBTev6EH1Ifu/bQR/IlR0OUS2QDLeDZfcwWTEcqYo8+aWdBBtq3dasmlNaFjVpBpJ6rU3XA4upgoCjyyQOAe7DOKD1xIsY/NDWjXq3cq8y9VhFbyBRtGyw0uHm83GfQ3qyVJDqMAyvEtFCSilBwWjH0ZKnCyxi6/pACEuuVYaLEwQW/PI93kLI3TvOY+EQkUMxQDly1WAzv9rb2aYoCmwflGKUz4I0pN1p66q+PdBG3lqEyjXWLH3MS8FBiKWzzCw7YTFwboq70zouFTswDsLKKeyNNssiBAHrA2MRR96zrX66Tzq7AdVFCaZObD/WOiq/bKX2xk8mXttLCGpgXj9UjQDvd87IMusiykt6f0eMS3NL5EKX6w99/dP/wA/ZWSsS58+vvDe1VLLbRernvXBwlcDKYYFsHKFlBfnUb32vfEzgSynEt0wOlFmIZQkXuQt71aeY3+q+77MeP03lIWPVkLsPLH7Gs5N1Q9nu03AlwTpej0zbafjdK48DQodvNwzUfCbBBhz7Ah5jbavr89bD0JrCIUUU+cMx+Kd/KPju5P4OUNfirKctF9y7zLKmJbwQtGeRWMgKKQtCVeDfY7MFiWusy6I/d9nP9jVGfaMxZ6i+87wYxJer/83Py/m4KnuvYH5oZVfEbcPIbTcsdUgy7yQZtnQqj34f0sI04yRHvUTG5DCxaxRpiSAjC31AVH0xJveABD4vBMTmwyFM1RtrTeVbMA+HWpglWiv3XrEb0DIzHcA/SMdiC+NoIXaPjZ/rupwX9zAXx3FEonVVNZ8PTAaFl4kxqMG4kwpEsXJfZqWOI99przleAj+poBob63hmRsCh5rk86kOV4ln7fz4qgMK7VH4J6pBO151MaEAblN++0y38hL+jg0SIXZOfpNHOSik9wa28ajgEIyg3LPtSqBznzPpliewY74PFpbOOcd4viel7YKnf3Q2FU98LjSdyFGG3jlnU333gIZ3aio12nJr8gXPe/LB98QFFmUzBBXTBZnsXXa6/h7P0cNLe34A+8LE8t5QTd1H8gGLilwb/+jDaadD9R9pPYN75eeEOdScsz5+Jg3Fin1y3c9P3syFD4h2954tcGyopcytMI2Pi8HMqCnfoO1Ny6BMabnuzqz7ackP5IeKhKbA4rCoSVMR0jmfHUX5W0qMDO6hhZJHycH72Dj6OI0zDQDp7h/Auh1OfQj1UY+DH46RUkrxbeTSxjT4RQyAqXvDO7QiDXxZvqt3AKaoqWu+X3S/4wWnmd3m6da7IkRs2+31lNBepbJe2PzzQHI+hAS6dyPfCn16X/kcloV4/1oN73NCsStx+mKIEIVQkAMoAzrvDG2hgqUSdyTDZ4ViCmDi6xjYtPcgHWDxM0E+wquolA1s2MDTuta6qPiGo3iw9E2IUzFTBwJymWgwbRq1NtURIPfkO8/Ioot89x6TUZUszSPN1jcZklLvl+y4/onWKORmliprLhmsJv0iYGewLPJQZcWraMhzHcdI6+zpGYB7HSRbsKNGjPktFnJ0DwitkX85zv+x7PM5U3SNCT0wbm6IsQ1HgwwZx8rHkH8cb8YxFJp9ND5nnQDgueD95njywEc10oEOIFlbVbUz02/TRxsg0g1SLlqBaIMGZHW2roj6YEEeMXkCux0IljyF32OT5ZBv5o3kh2hOUlhFia7O9za9S/fVY+f/BL5/ikxZZFsd1NOKt/u6ZXteHwUCZjvTHn4jRol6TatUin9Y5e1tObVhIbt/B+8EwD0C3X7x6bR1GJ/DSwpNyZVeEZsE3vW1rDeAkE/GhJOP6uGKJ26+GzeeHkdZ9rzZ8HOa8z07iULAOoQPm85F8GD5LhA+qrqHG1Vr4a7w1NmogZwJ4aaezBtMBwTEQxNSnUhX8p/0qTKLygzPX/la4trscBJBVzHu3SBeXvupeZKuyUfk8hstUiRiLUX5Z9U2RDFdz6z9EBVoJOhCQGrXlL4BNzL+ever1Mp1CectCbhvTGlFaJNeGeet7+xL4YHjGpf5ojH5yGo6lb4UeQPXAmSEES6D3DUOMfd8j/EFIj9Q6LOYi1sogl4kQQsvaGANW9UIz7wPTmHZjJo0elLVJL7r86NpHmGJdG7oGXMetdAXoeitsD4NC1AK0WD4DL7AaRLCAYZxj+OtRZMRqHk98a30fc/7BOZ7HqEtxAKchxDOAKBHCYvYg7mnVo0gOjubWqTIWjbxvPPuov9MSsn9TMWD6G7+H8F8lA/7x/o9qYfz9PeP3l8+/v4fmmEy5HsYh+SQE89Vu0EyB+/ggfc2/+18khkQGYoTajHzi5CHa21/vf6rv5f3KYf3VgvkJCtOx/bPF2C59MOOM4HTb5/lPH8eJD4IGXrRb4KQ9JlDBdSs3EnwkArh23qWNVPCuUNl6+bUFJ33OzWVtPTl31riZRD6RhuIexvh+I/AANp+flFK3xOg5RN96uickGZmmkbB64RyUz6nmQM9KWJyA37uka7yn25KdBrWx03S3KD/yrmlFPZynjlVRSJ+STSl4gahQ99restil614vlFOXd8yy4BHBKiW8r0wrZOGezAmqNxhSwaCFwDdZsNYwoV3zQ5DN2oYcKtMg8zG75nULYvre3+aTQuEdAqGcdN37qT4B41bu+Lfjz58KcHcIGHH5yWHQUBKwcWjFEtgvffrLMf5L+MzwwfkwPv8QrAcy6qABmcxyBuyIs+3vQOmDU777wN0/9zQMt3RdpXnyKa6rb9d1VWXyMFJ1BnnU7axIpxdnvyKutW2RKBa0jmzSUyTIBajLUR9nfYwnsJarDaqcEUHM1lDOPs5Vtft4jpP+HCm1rGis5aVPj1crSbTGs7BEz8gTwP8gI7r/KDzG+394fcUe/5bvV0iCTgL3sdH8oAVYrj0Qz7a/ZbVFbmIkVFSpjgxWpDSggVX/XG0z3XzwVkNoMlK2KVbun5fWhxCmbUlkbMgFBxVIvo5Zb+TsJGCMnTtaKQ1PUoImAk5s1yWc9nLvHIl7A35TcMjxA3IlBFC08xQtdf2ibTEAn5Oi8hsuPZ7w+pvLWHWgs0EyNXHZdfy0lozOuk7qYTzT0vfIcqE9gfcXNoTTZO9sntTq8Z7aoRVkIMxEe57TzdQ8d4XxngtDB/XqxEY4Za4/fPBRur1C96dg040mMhWFJbWvRe+Z2wHUqJXugzNKQljOnWv0+/3HZPpNnJeGPU4W3/p7CpAaEbJ3hH8QB2St9XFcYDm+VUzp30NRwVwsqxbBt0YN9GUrYgQ8Pkxfu6lp+i+/mM54so37fWmoz379wf/7ogcWTo6u2DndfYiLPhCluXsvpfcBgd2gsAlwalVMuMX15ypjSoR9VgsFIsPKPHqPKCwfZ7C9+tmbvg8hwPk8COAwKkSRmOUW4/iKGKIuqvYzYrq3rIVhki39Sg8Pyq1w9z3YAisq2MMAyB3//3nV48TMMveLN1owbESttMS9fbRGvxYQb4WNp9fn3QiV4LdvTIfZtfKxfGqvnGefNStdtZHxwedz6OP1L7dl0/awEHDCdcQKhh8aFwgp/plgBLswjm13jpnnck8blxgcsHhNMEf/qT6chiolhUvXOOfDjPuuri/Vwg/4EEJBo34d7Xtr7+nGgGHg3JvTwaFzm8YJxixS5/ITvCO90Skqs3fez7HY9/2i8sMJRm42LTGMh7vN9vmsbU+t2m3v5jmadU8e2ZzeEungRe6su5PQjoHeS9I69ar6ZcnXWZs/+NvlbkxaBs9W5OQW0vECHDtnp+aJZxAit5gHnYZiXX/qDx01FrohigjvoDxL8mhker2uq22TqZKHPz+ye/5+JnkYp+obMPhyTsfysswRtj4TOXLoafipoEywHv8jCRz+368/v39qoP4EwEVYs3VFFUIFhm6Slqekrg8DhVmpxBt43wvllx2BrGqhPGE0lH6Nc1DJGIhLUhsTDAhi34eZiOgfWrSXwpJJmvSzClXCGIkjE28fsI4mht1Mk6X3C8PX7YrC1ggko2v+pynEXf28rL2pd7v/H68fFQT+PyIMGOUJImlrqCcGW7ywGO70MdpxbCgpD+Vntz9wSliIo1h5wXQiNyYKsDO7SYGoBbCBn2eTtSs5sQc62ObzOUQWu/2s8V9WH9YaITg0cq1DrKzTjDyi+eN9i65bqvwdIBMNzRG+Lr4LRy4/z93nyfsQ2mVcIF7NBrFn03ApcQAlr0WrSCZztig/4q4sfDgnDbc1WAvIaZxQe9Bh1EMtEpOdHQZ7ClJ/LcusjCpx+02TdTfW7jBtIuXo3SIBj2P4G4/j2PaCxpYUVdxjXFPMo9j27iR9y1339fzj2wZk/ivCtd/Iekz/mtmMhX4aWNgZhiKy05Tfw004pV7b66CTWvg1U7S31FH9FV3X9yQg6LoC7ys8HmJf7dwYyIbpyKH6m8tf3qfLWwiU32THgSVjelSpYoxcZ+k1PZKGIbeP/+gfnqqc/lNsE/0x+sV7wnrP4v/Rg3xS/4qsTC27zk4WJpLi8qoMEgJY55Q4P/D5zPdyc30+ce73oDze3tCTZF2Vr7jDPIy8S2SSXCSybA/z68MsuMehDOvqlYLOPYSyKsyKTbHnqkU3XsDrUyk26LpBcPlkrQ5dhzG8wXODlW/ex+/yG8zzEIb/7y/ikMt//gRZ682+KOAlgA0819rPYSfXXLCMbMY+GyvtL/MFARwLuaZDAkeoRQylCtSLBxUoZmje880nu/33WDVS6g97vbe2hX18zrXV9mAQPCOz07UGcKcr7HHqSU/f6nOovuerJFBNMQRlVQr0IDmqCSbYwSOWgpynklLBFPqsD3ceqj3qwWp0n5CbnofaWmencxoTH3GYj1l4zPdpmDpZazjCwh6FDZrKzxV7BYB0oSyzXnzusbZ2yuX3FrQTHCgihBmYkZzNecTMe0k7EpgDuKY/drWUleHNLiX+h8lLVeVvI8kz6kIvTTwr7twFzLMV4HHbyX6PMO9aUbCmIH4NEpyestxUwauu6gg9zZZaCdzdGMJCn40BoXnfq6hSRQFaP+UHcWv2UBrIi4VZK+a5VIj5Q/lNmdbLYgh/hLkZv6KhADv8fL7Q8UJ/0z0G/UX3bPi7Dh50+HNF0U0EkFzHefD854o9ePH5vJJPZEybDGefBn469PrQYmQJfjYg2e+m6sNadCSD2SXVQsJ/x6WiUzNwIoQ7gyDKLmSx2lWsRgUVYH9svb3XOybNBMSU9qwRl6zrE0lZ1roy0PNkAOFhFKwhLEVYgZHFc1BCVMH3ff+pRel391uZ8P+SXdX7nygtsJH73ld71UdH4/NQn7D9y/bRVQ/mC4Gfuf38cWIql2pPYPllMt2e31jvcY76GMlbI1Wd24mhshMs+t1ZKBXhh3nwt4pl+VbMmhb29sJIKZiwMElnriD45XvzYZYS4v3rtAxiVItAE3xSDm7/T8DMJtBZyeT9K/GkkjSFPOxUuxNZoXU9YPhD2vfE8uw36Ql+ZV+H6/uext2Ok+xgVYbm80iC1LaDluSoDatyIZKP1+cGMkyz31tpzJeTHiwC8hgX7XGe02ljB858F4suIualDz78cvdgTSddt3dyJxmzyj/hk3eOPIDc/NiDCkEXH1YUkgHewXT8vfxg+Qh+GzmU+zX6+H23N9WphBb9v+dyVzie8Hl16RVfD4nw9fLPW0xkB/nkPU12HOny6/vSaG4sQScT+nODczZQheXbvNhRxDuxdyrcu/n46Jbl+bui88Qf23NhgnJgpFv63jlAgCg/aXAvw+YhhtVcUclIkh7NuOUXBKNSNh8JrZ6Wez/7yqiYdq94F+BsDreolB95qg0OvbVXXAkob7T7fM4G4jdr1wRX5VjI1TqbrEWEoXVAIO5p1AjGnfR4ovXEYj5xY2LEyW3H8b1h44eFEYzYcCh6LDDQj33rryBvzu9l1/VL17m9r4rnOCR2D91gvu9DS0gtMYhsWirEJLIeNphDzvyjBvSLSyP5GIdr8intxDpBCebzjHoqh/OLPgFU3/ZjbYIdIJa9DjL5iHgZO2nL3sT6FMANhXVCXNRdOX3iLc/Au/tnYCRSFPQMaKDoP/w98QWP/PVKCfhFFIV0hSCdKCYxQUcMld9x1edra2+baT9wH38wgJtgAsjN+HlbypY2hn+Gmu/62biD7jmw/qTym27E8yoGbGGqj6mGvZCAoYOuseRB7izCG51KRq2e5H6wlXq/6GgGlbzbu7+Svu+KAKwDgcBKTZuHC91BwUWrn6HjWyverdaho0UFo/zU9ihF/FsVPFEpdO5njeiqyvhlAbqdkoiZY0TWY/H7LlLLT9cfaF+DWAhu6mduBHSm4NoNg+RV7+NS9t3T2nauA9i4YJECYcGe74U9hGrZqRF23YJuizAzelbIXcdR76sR9HAeF1kbcrOCqbca5qMMpWLcTJo7fZEKUX4YRRF9ZJf63ijlWiwz9pcK5QueoMnRYy+dE4JLHl+dMba5TWyai1SQbYg+psiFtxLlt9rodRDWgdIXtNMj4n/uSZ8anl0Uaxs94kfOcSzu8f2tPtftC/5bEbVGF47cn0ZU4gLa80Uv933ZO1n1XTennzbVzUvFkUPRB7S0ufzYUvlhHLRgEb36SB8FyS/Z031SRdF6fdtwSHf7kpVWWZv/tRPeHW7cfzyq36FEZAqc5lQoE4xCGWfIVoLXEQcKLjmiInjuuhjZMoiUXv8HxQXFcSu1G87T+4UTQ23Kcr4p52G4n6hyUXxHfR6tytBnq9rzPq5ToPzIZRdc6990TXpRWkFjJ8qW3jt2DCeHozWK9MY0MA1RkyeFvSlY782GaTin+qzbiYNLD9JGfUafdtcVBQwRk4kvAynCm0RGrcEtJFNRdPJfQe1fNzq043CR1ddFfa1o+RN/pX+UCW5dbXypFhBm9qYOxLhePe6/PB78mTdy8sEupVKGGMXfpn5TS54aW0v2Ilj5kMqhMhdjvC9L5Qx6zzq/R76c/V4FDPhPY7kgKW2heWDp53LHfnMPqEfnntVq/5QfLoECBEJjfE+yg9u58ayZUanrEEm6owR9ULIs4WYjnXWsVYoM65RpqPq6Dqk0Ee8AEymZEHiSCKGgzp6E136NrwiaAq3KGGMXqEH4tbRyHyx3BTdpNTwG7pQxTZjnNrKG6fvW7CDxmg9zKJEKIBMUZZClo9XjlKw1x6KQFM+B9HGH8nuOOox7Hewr3d7tCERwcu8pbwC/DNOgHuMMRjcsPUfi9YulwtpGHJOIxP7/ldzSmbr5x7Bye9MAExNahS6TL8lBOBdft1cm+zr/zWsIZYgKhqyoPs2SXy1Mm54JjwvBYPh6IU9VE5L0+iOC+U/9vWJM+dnZogETg7egnL24jLl1wuLq1Pq2tkaW6WOOd9xNex0tPMCm+sLMNz5OUnhNuMc6TqMffIJxIsjPeOpM+szowXAPZ03Qi0NI5PtFQg+LdfE40sSKRv4ehck2tA5NKOwm+Ap/CWk5FBoppTfQuff/ZrPx4wxdEP+4Oa+LhkohePEsAn+xK6AGK86bJikfSmV3RGfHLwaDYth/T1xcQ5jZE8k0Ijy8VHYy3hS9mVsifTSM4RA4O4xrqq96QrLBbIQG1XXik54EOA9V5Zfu6XpksVAsNJmjLIhddIAbFop8owEQ/IJ5BtcOHInCl5RMvdDgGYZ7Gk9tuqTAEfarV1GQsv5qBceIaCRH5FKjG6aCbKSlZIA97iv3SBJYoaxEkC5oBAYir4SMkiSgGkKscEzRGBWxHP1ElXi3ei9NnhJdCisTHm9I9L7FauVe2SRUCCmRhYkHgm8Qy2z40+kVBSTEsytM6dPe8a5bTFflLuOBZSqE5+IbrTz+Dao2lx9UIhV6ZdCeejHexeSgdBC9IOuyEbTFkVR/P6+NJornsMaQlTMrZ2h8CLbPZy1Jt02Fjdy/O4a4etSfX98v2CGlELPvpf4BOBGAzZnQTXM+/+q1/Vfx/duDtiJjhe+o3qbALbhtST64AWF3RhzHOcFu4xJP9dXn1R6neqP8Tio/yk4BXetzYkuFNNsT8kOUX2IH7+rx1NNovz1W54AUo/wsZbRi7zcMMH4Zc/4DCNnDS2jjkyu6Ik8+Ucj4bts35xwrlGxUG1n8z9ny97RyeQuqr4sAVewfIONwV/OnZNc1eE+TYpOU4va2KD+fU2QwJPzgARRz4nJ7sqd3jAKthSy+9ZePsmyICquYD4i/Oh1EnNRsmSOHwcY5SX1Ord95BeJOtVS5/Lpq6cvcqMI4FRMfGlFMf/n2w0nfl3NFzWmBSI2ceUjjI9e4+3AhG0WUFEVbfTZZdh1kPsbXdd/BvdshIvnCOSZxLlQM0XLLDKIyDJ1QaV3lGnmklZWRsRAIi12VIhVPCiTEXs1zVdGuS+h19atJq0BLpPU4tkoa2OIF7xMMP7GRiuDG5KT5woG1Fk1ZUtFVyxyWGV0Z3mOqP0rXIWtY/BPegNyJ7FWFn74Kc+n3bikFO1TQ43HqQI4A9XCOTACYr3/Lj/2VAhWG9GEUG9svz9rscRWGXTM28K+/rKjXW63kBxbWl4IlUfAsTx4K4u1sy1dwhCcKppvbPkPO//B6XZ+PM7//CV5I9lLpe/GBw2h8AgPhCOauMfGdxNE4p+lzPeV3TCOf7jPHpmD8n7SG4BqW8fCgZBTxoKEhOpvHl/8r98uwbE7LnmhDYN1dwzBgOOthFK8XAdwBzQHVH+cRicBMFj8/hGw+1+t/uP3eBpkIhoZizphklI4jC3lp87u72d6B1MWYEM2L3zCOdVh8Aui7oMBC2kD7BQGIpL5UfdiTAikWIc1Fvvae8ZnGKhAKLQWup2nEwTKcQ9sHO9QDNKfj2IbdmCqZhT77B37bq36hnmtB5PDedb7f8fR3eyVBrN1l6lFyuT2CP0/uWoHCJCPl3hkDFRllKwsB8TZyhe971MqjMkxe1lR+9U/NS9kZwwCiWMHNqwSUssJiwayJ88gt5fatHMCws86otW1TwyKzuIusdz8As3WOkYRpDaJpTrr/1ti6wvrgV3BiTXSCF9EVEQ6WOAcLrHC2siyx5inSvPi5ryRlHOzIGUsLsBjzLT++y52wGnTnvTFIliuXXVbov+GCP9RjyzAGnvWohcIhP/y5/tj2CKhhz8oBKIPMD9lFfnU/L8JcvtaBP8ozgTSBV7lylF8MKZuUAMcUjAgZiHYyreSkRoYHvi3U//Hy22BqmcvvK0V0QgBMlLn4nDRobY1hRxsSlEYnQjUoPvz4fPRri7cdLz1KPua9KSYaN3ms3TtpeDMNKD9Wc3mQDcKfc4gMl9B8Tnn2a1t40wNZPdsIr6lzGIWhcOBQwCWZjgOEG6iWMffrqiGbSx/v/2H2kwid2V5gsjEBYwWt9cUAv7+2t4pPy8gkDyUnNM1Ee1u52juF0H6utkXSH3gh2bsq/kwkHYaQpMD3BAmm+KnlTdjHkd9yClVL4cAEXN+HYH2468EiLCDGUPE9vPNTg3RvQtu6DigLzndPE19RLVWRW9A+q4qXpS+KbumXBa7iS9/lNYTEdqYrIi/MXhQp+J1bzhMoS9OEe0nRXs+sfiekhx41+b03MW2v4OSITxkUhyuuxNuA+dZFMIV853gU8B3iSZVtAm3IYnO3ZnptYcnzhEuDwveCGcbYJ6W1xS13+8hX5DIlJwq38yIFA7KbpG6y25dy9ig/QzGYncNkXfC+l4XfpUFeG2oVP6bBtLqYpx7xFU3oq12CwbwsfRzrUYcTGkCQiuYw1udYX7/PXU4cgMyINlOcirHfO/e0w1SDCHl+bb8OnF+mDAyWOHelSvqlko/csmfux/0H4tlxCCYL3uJYZhReQSTOr2z7aZHwpXMgxp/b78UMOven78wHWrKq9OziPp7u0MMxJ2lSJWBypZBDC8r1qHeDee/ZPKwLkc6k1M2N5pPSR7IJ70NXzLTGs76nCSwHke351VtNk27vW6nxOOx4sNasaM3n8Ox5KM9GSsOYi187fZQfPy4KPXjiEP4N5lCtAP0SF59gMAY4mHbwRkLYvYpqU8jPLnhJ5ee9XVd+8xBUS3FO1+ezKR/oAnyiLgnf5Lyr+i5ur69+87srZM7mye/TgHgyDCEMkz2m4zwGTadzhYLrK84h9YmPsBVzR7fnuYMmTMIF926XuyxoubjsmEagaOyKDvQZDH7VwgDPSHRQ0nRFjIUhK/HoV6s/jT70k5pAvJ3Ve27cL7yeyw/Wj0IY1kYfPzHF4pvHGeFf7WLEP7W6EebjXNJxXjkDxk6B0I4Wd0VeLTcOLuV+XROSXJrmSGtcPcWtrFnZCwy74GYnO6+yFHmXDriJnn9QNiN09rIo5LLwgu6jft+l2+n8Jaxm6XYEEiYo6YQzAYLitYq7Xxa4wTBo5uthOlgI8LYY/5Tfh9IWtoRELvcitPu1oH3Yq4ryqbCQzA9SGcKvO4UKcPpPcPe0ZvMaZBDRtj+gyvbSVjPx0axtjZMtvjdphGjV648BUErvDcTp6wkr+nw186oVDL0w/woFcNLEwLXCVM3BKZombeK8rj6d5yd+WngaNfacRt1l8jay1uKy8GmgbGnbQAP/QQwvfBXw53+9ms9B1KMFBZ6aTxhKpZc0rUpKpVGpITvqSikjdkaGlkOZPi1N4nmPueXyk8dHJ5xXL2Afr78ZLJCoYx/KuJPiJZBGAyZeRp63l3pH2r9IXB5AVfCU2JsjiOz5zK6PevuQeZ9Ugm3K0R6trHyXP5wX5NPbt/ok6g9XIKFMulciaVia1nWLy28i7tkuuan6MnIcZxSqR/cRwD/6USEp7iTh8LLABmonlOVL00XPRc2j+Zxux1ukUoKZJqBb6qHWdbWfISfDjAhZFEzzxBB1+p+XZLABw04krWsrVtZKV8QOPgcFp6GtaLnDmth9XJFYDCsHwYlxWfxousD0hI2OA17qrRGw7jtvDQgIKj+/+idrFpe5iaFH6LNKGsyruc8LBmxe5gX3PWIGigJtp6FOe98L6AfRfi59TwsL4EGQLboiBp+SXE3nq0WD+DkNJ4hoN5u9Jk56+2/9vWCCIB+V0Rvv467+ePVgrfWm8kN/lPHGl/ehD8ZC2222FRqhfxHNbVNgWHENdFnSzJNwbAHua1tyQqUcQjyLzU/5NYbUKuTDhtSL3HhyYvylFEA9KgAwr+LQZ0kuaKzOhkeUfoDZ7+R4kzpkdM/YxIwDh8yFU/lBKC95PehQ31g5fJl7ogf04h6vl03ZtCrjGHah0rZwHYTEmPp9taekXgnkagker/QhCcYSTpYNtx88BZy9Wm54xPv1eo4UldMGWnjWuJbCZpzk9g8BYYvINCZ0VXWdw8Ft7UqpcFdOCLg+1zuUCucYPqzI3e6f9cLuu/xf2t6myH4vidzT7EdP+kNe1bWBp9I0nXaqR2GGejTL4vcdetulDDJgs2jIJtHhLdw7mvXcvjtkg1XovbJKCoMfrcaARHVK5dLBJwgHxhCCAYriQfEkDGH1SVP1Mfw1RnjiJD1K99/qk9pOmdvGDRd+FS8VC++LLngMa8m7ouVCJe1sY4sUV5ZZl0TmzIgw6g+mDq4pkiG2MPiz53mfZbIrjvQ0o/rQzaRcfsidjXdzvsoQqfiojgrusV8oXAEL3qLw/QzfmGUhl3pqEQ0W8DtW+H6P6NUQNSoSCHKx6xntHsQIqyU9Lwnei+PTfl6P3zwsteBt8JzRONHeOYEoa13fFJP6xnes3s8pfLQz+GgGMDz65vYl4EX7L5DJbyIYO7W1mGwBVVLGByVApkghVihD/vkpP85MIkdLAoHAsJXYqiUEoEtlXDIycu6VTzLRWyDOe1AzfYfibm7s/T4GW+C4LEu3zIudBt41JySKwzAwputGHkNtQmDsQBYvPFP6/jpBlcmslxe31odgHKd1Vle4uEUTEiAAV3AsWk3mcUljhIgqRuwROBcvKT+cNViRXEwmAVcBfBxtC0aMfd4CKc1LuRw39OPGSI2HV23eJjiVihhW+G+nBBAgs0Oo/F45WpvHd+TOrv75Avuyf1v/jRtya8wRrcgJ1WQpXDO+zOEYTs3OWjOEWmBLBXzbp6BShysGQXWJPECydgNE91hJJ4lOig+yewiCPa5AQqE6UAHIQL0JwazgZBqJ3rNYu9gvyIXmnsPaPgSPGKnZe5gfyX9LjzxhEFNFL9rMsBZexhUkC23Bo7Ura41sRSRrMy3YtP6mxdz3V1PpCrLycGnn62qNzBP+qbz1vCiWvgf0KeMSYP8JsWFaPbutANMbq7dE/IJUFPtOt1+Rwpy6ZZmBMBmMwbSLkBDA7GDJ9T7gTzpwBKJzRoUIswvyCSoZG/Xo/c4d5h64h/65/67XVpjtp0PCqQdUk1r0rAakhjH44NX1+f5JRfUHuaSJUXl8zCtn/5BZNgTdQmrUbm/ONT18LZkik3FQS2c4kwgM+xqggwyYuEkgjSLXT0TjCh4BN+OJlKlIxMBWGagquiAgOUFu+SbuhmY/s8zGxIVydAyqinfyY6TF7cegtpX1UMPOqyy3rc9yv+U64Qxjae2uMLWHElcm8uhwzCEbNSUifhQSGBjoSa7oEs/gJSiEIhoBERH75PIzjIkNDaJ4qOoa2lDe0VnHIf3gj7EnTcsY/BKOeqp4Dk+1EErEoVH5OZnzOdqSnU9GTgyr9esPXean/N6bMKC+g+6YSRaaZt1BML0vpb6PU2ilwDeT4OiA5GUMPA8krInKkCh4fKfOs3PFjk5NImORGjyqty7vyJ89BMYkdsBJKKrUxcCEMrJTkRiiC8pv52vCpcZ4grdH8qH0RJXJS35HQnSoB3PORD2RXZ5OsY3gHUjXXhdjcUX5Jdqwx5Y5rs/J6DEnDZFpyFODP+BnUaye3/C8bs6TBc99Uax9tfhVFkiZ9dGY6CVgBssE65e+BIzv912GUBWVX+gILqpQKtx8Vfez9kEMeNp30gkHmtJQd/jcCjqPdr8XFjGZjGopVLtmlrJGx+tv/X1e6icA+q26LpLXNZZMedwLlA3yn/K7wAwCh8D4qEJaoaWdbCrLl/qtP6RsHIxhE81kUXCWWnKRI0IaBgDRAiFlP+Unee695PMXyTDBofg6Ywpuug5PAn5IuoliiaZ0XWGSheZzEBPi/VBZy4On2fueMJV8m0/Opa6HmqGRSFuPNn7fvfjk5vNZu3ML2zt8fOueuwzoe7iXOZWVVkS7MfKh6D6psEkyKcFfBPnsANOmbcG/w2jYSordpmmRekSYDDpyIVNwmlMRrbQCpomJmncmqRhKpPIgzSzE5im/GHLYw+e6GlD94/aI4+PS/ZRfgrPHs3zlUn6rzzBhfYmbQ80lsocmfHFZ7btx/IUQErOrEgz7gOmZ1gK4BtCcEQQnUZBmd46vLnNASDqAMCd8eq5pmDI+iPoIexGRJe86V3mkfIe0rsP4jZOQyfiyTC73m1iwZnO6k2hIGpwESm8xEIHrGJ0W7XV+PhwaPmGMZTEyJ/WhQULMeozpqcExK9l/lqOrlGtVkAFmCintKxwVYvJFQhJM5F3wMoUkeDp0QLpISfkeIVTGYx+yk79lNVduR1X+aiE6rOTCHHxAbkwVYuFcMi7C00fuC3R7uP7OO8x9Dw81eEvDfPjf+mtgF/gDEOwF5XoFugoxVIHXD6gFzecHf+78ySm72ixPVgCvE5YpRpWv8AbASVcms05rTSlmL9xXWoJ7zjRZg3DOCBMl/4f8nRjzJwmLU6xzm/Iz3znD0ejCrshkQCaV0bk1rTFE2vsR8smWheR4iZqlzo43OJ9APvEJw9jnA8TzwJPt/TybYu/M5zOME7kPkN5va83qAwIZnffE6XeI54NT+W97U8BQ5Rn2Zf7XDNALzX4gMjouGbFbtKWUqyw5JnwLoIh1cPRWAHWiSoAx1/JVvo6GoByfVIzwDQheNLB8cKTU1F5lOo89WnA4wIXZyNLCd+ZndZiYdVncBXm0rikK/sQ3AjNMEDUDv2EAn7P/KP1vg55HmhCIFVIGIIbgdtItjP/ttHFIC+6DLu0GNKj83uD6KwrAmqyBEUB9slAVweOsjJ1My7IEymKbclILEt9cQVG3kiY9XHoDaQ41wLr2+oJijB/XRwSkZzKBhwlnNn4qLoRznAB9SNAuilMiocv3Hrz/lKDjjyihCLtfw3uJQvgi4efyvvMBkQFKaB3U3AcixeC5JhYcrQ5lYSoKB9y9N0U+kF3TeN+H2UNfX8piDTCxT0mGgjK3gddYTe2n5ZyHOSx0UbL/1B8G1c/PLg9eS2p7l9D0RfjphldJHnAg6ijYK50aSTTXh/ZmuH3I0dWrABY5N6oMr3wZk2GFLGRjv8xqTXYRQjD+CNCgp5M8p9VS+ZHAhyhn9LeMmbzMQs1JHqPJDzutpdIcwLRZ4+zhcC9umNyNlc+jAFks6r0bofeTHX+Qz8Q7Xg/nlPxDrSvTPs/pM2Dx4HIQ39a6FR9CZ83uvCegE1vMoote/rQ2klRr8msNgEEFzadE+KCTH6B60pDvDJzMJPJrv7aLECFIgnkVXLU3pXx4eVwcs4D5L/oCwyO+cFEFgdEjNmD386pXd7ar00K8woqvscVKAQ54fWdIytKRz+3XfAaKaIww70yERu1V4kg/sZl9Qhng6PAT8JKwmjXRp43s1cRdJ5GW5yO6rh37rC6r3faqWtedsHtqSlZ4dBKBBSkseFw7vIkqPQa6ac9N5mRJFYm6tbnhhMMj+iQ4HbG25QwuYwOSAE5OZ5H4HBwHN9a82ubyM06S4xYpm47DHtkRi67C83sN3n8FQXgp45fwXtjnE1d414R1TSms8RiO46oPoUrfudg0KtcgDCxAaPfRA4bqlt5HuvMiQ7bl3IdQrcnPSUJu5jhCZ+eYN2XgOWpHJx9OjDmgWee7//f+o0cJHej2mB3seJMrbOCi2l7Ib4UBDghlsFe6Po0UkevP2SCS7lKrCqTdTiqsvCUbwkAMLPhEAIAprP3BBN7Up3EhnpWCFMw4fvxCLyY7XbhHPiAZaw3PwwbgGur+yCalM1UZuA8r9xkUQvmNxzSa4Y8zxzjtNxmdP8gnHAilrGGHVhC3oCK535/yg74nOiZWH+YSqWIJOs8fT7L1p/6kBOCNHR4BulaDY965j9N0+2mGeHXGiyyFsBpKB/6Aw+ToT4a+KdvJh5aWPD6UQnac8Cm1BwZotQvSFVX0uvnofe97RaagTePO5hXWx6unqtKStw4vxilgmBx5nuo762HAGclAKYNJoNbgu0ywP+W53+AmvWJEuxnXWKZIx4/30VhJ0mj+e5V0KQTeAZEvCi3msGMfRw1qBZhR6i7gwEa6L3Z+xkAFggXil8udtYTf2jvHO9ce+ccwWDgJzg58z8OpjeQtS1wziQuv0S2zklTbArlR5AaN6iOgMwmd6/EAenr+3oLFjyjIFXsMOHKFuDhGdpGatUsxDjeCLM8xbi8fxd2oEMmKBD/KHJ6XMfDhCznUB6Ap68NcrbD1CdHvQCHp9zoifOFB1hI+9sNkhDV9lRjcqCJ+6h/8xT0KwE975d26go13IlYZWWuhmOjyU0g2iozz6FdzaovM4yt49XSK7fsVX2hTaYUR1BYyruDcqX4ZxW/sIRy8IeCxIF8t5/LzsRrrMio/7B5YMg/Nk7MWDyPtuAn1oJEwPwdQAucEluA9ZOIITaGkhl97nInb0XVIWHHochj71OB81pJkaCB/oTn0/Qdu3jCEoNmv5RbOPTPG8NgVmRcNojEHGzMTm7h7OJvPBh5cQCZdbj4R4SYLKRidvOnFiNXw+ukOse6jfzBkKfj2oSWsN5QiF7Z20XtdcFkgi7JafWDNxyNLoAwN/UfteZRl+fo2Flj7tAqeHto2XD/OAs1xDDC2HBBodNRMmxjBlmMgHuQ31mRDXgGFBTeFRHqHUp66LmJeUiAWJlUoWTunWStU5CnR3vRQAePZp3Ex+BALKxtdhNCFqjP7bjzYcbJxct8rJ+XveuHh057nOSGSDoqSsz5aj1gGfCj1eI+apSikYzrb5lkmPoeAhTPlR0rH2yjEQd5lB1aoAs5icKuuD82ZddNzOw5fSDRPMX1VLaFkDbSDn6bhq+xCGcfrGJl6CZjc37IR8OuJqatCAPXOl76f0ZKHGL1znHaGURdqjimW5bIEcLEL9OzQ4OKZAEnBWY0YpXpkzKbFTGTvbOHyDPZnS+mwAGnzCOicev2TBp3vrxnYUwgU3wvgkcFlCD62EPv7YHJmuFPE3MjAyyts6vWl3Bf/ZB1BDNpC57q9sKfH9AdK1HP7ceKScNOKRA20TJhXi4dx7UzCxZcopuP1QvTtK2JSDv1rE8UNwRHFqT7UPwj+7hGcz2w7MjBzXbj9Tsj9zqGGORf4nmkZx4kMELH3ay0MgfAzJ/LgN3mhhKS99MMp5AXjkLZnGTkidJRjUl5Sf0hOC2VZ+8KMS05lUpo/DDuLNpTeHBWVilvwieNv1lnBf+FzXUeMa4P5KLTFCj6t+EAktIQ5kCm2vdsyzHMffjgMoEA0FO5mdZOTE/QF0OUYj9eUQcUhLj2XwtzwCugY3X6Z08xfsBhJXYEbzLeiJu+GyLHlsF0H6LCLPiSkslIajLVAdPQcQgQU28BnMwGBSUWY99B1pug6o20nwduJSzTPtYfaI8e0c7KguByXvupzgEQ0mxQyftQgVUTM8Ln84JtoNcqPW4dmC+VnQlxXuMizsdY2y2pY22pch/a4GIOmnZzWCBPNwyB27PPiX87x1DgtmgbyFTXp8YD58hlWoxqXkuUNqKeVD2EFJ1XBcyWRVx8gQB9t82ltmtHtzXOYQTqT8xy974mWyiX0upgxgDXdTMcl1TlHYhQ5UGJA/Un3A8HQ8fDDlX/T5YesjgqWBrOiNAQrgcwFcjybPh8vqPro+Azb+2f3HmDH+4XBC3BJ/vGwhLiJGC6gaMifMbQx0dCRjEZftWj86IAmih0cvWBl5DyIJ19Cqsqdca++zaeezkaSEgd6v5yu2XHDNXDvD1otXY+aP3K/yVLMX53A+YS7Trshg57vPnr4ChLhhsJKyn2NRHzJhGvQAI2kGVxKE6nH+gO9NJd1pqV2Anm1iUiaP5iwKczX+Tt6Wjl4n9bE1OoVmfRzbbX3cjdEclDUe/A4z4DsQohwVY5bufjgK1zWLaNpmlysrdWE8qE+YJB/HONRqroG0bpmouqZZBPFXvIce25AXXQcZFKj1gIUFY6Q1331IVIotQek3jQp+iDw9S22SbaRI7tn1sQWrO4TWOEM/l/ia8COnIPIjLPAOXCuo6e37ufam5j6hqnI9qg1nwYLK/qJM4ZJ7BBXjV8rmKbTFAnRB+AXWilYIQsT2XFONBseVh/40rgzKY3dMvzsuKkxLD7KlXG8ZVzT3McuvkPqjGvER2N/FVO8h+O0B3zvNdvTkSWrpEBAAC8+gVnQqdbIGHnnU1M0HwGLQOODJxftOHsT/OJpa+ZAUZDIboIJ48Tjwm/ybIRRvX7oP38XELmnaxqYpbZt+1KxVa9WSmbYvkeljg8MfiVAkLCCsaE/GIo12Se3r/DWGn/s/cQUqUyYQUWKtP3vr5QvAmN+vwkXM02SOn6G38QKC+vtV2wNL0sSsMhQRrqNsIyAMZoPKi6AXuAmQzEPD6DbfCijfgI9X5/2SzqzA6JBpmHSX2cvaCTGgVyCWnTLDlK0FcsgGGAQtB5LssnLD3lO7Sk4OKfgCGBNi/Ph/ZRf0zQX5k0CtJSUX2Arn2zby7S/b4OitapSEMfwtPov070oYkp5z4M4KRX7AEwXkxd8wJRq22qPfj8ucs6yZOQpqTOjG8raz1UPgBTrOLMazg96GKyfmbD1MQwdJzIe+gnTyY6rdY3cqLVze0riqmvDJbSHTYPNLtzw+VN+iJsj8ZhRACCaFilNH9GofmaNSt6vKNx9X2NHuzfpw7p3q98lLfeQ0gJXxIfwB9NJdh34eGC2pgUSdOsJ6crjNGjnBHVEOOTE51t+Eh56vP5a39aHc4d22XbzPo9LW/Y1TTzrmjjA2A3iDrTYpOxQC8bo2ipEQkVj1IeeBPKgaYvrGlIEO0E2yGlHv0pvgrNNlFL5oICA4coy3nuYiGgXy2RC2ldD5ZfnEqsx5J7jHRfGcrTPePuFIdFn/MO/bpoij6d0CeLZZegtU/w4mIN0HeWh1geD3/i6xsTY5/I6T2hS4u6zlk1ObJsiwmNrDETdcJBDs8guxsgMOZP6eM63NnD9+MkdL4ADEhnGCCOz74Ok5ViGFfBlZZc88KFsiGb2vQ1evTzJbQ8xjfr+ca7MMYVjw3nX8SazXrB5QO7RNPxSLtw4wPrzppZuUzBAouLD95l5b8Vext1zx591LicnYKQHbRv4LohQeWXSmc0bsOvDDblttkZ9feHVL/uaGAigIKQ2kxsgsw2BC8wankRenYnX887gyOMEw63Mpj6UyxzYda376ndGlD1ObKLs79+QoQhibAcY/lxpCeLQcKdlQsCYejiwc6APgCeT0Zeo+JrgVrSiJM/jOiTnK08i00fwf+jIs00dYwz/alUg45BFPkjdZg4NMAufoCYqcHfSVwdsuq6GT/niw1rvuurs0VtPrBWwpbvqE4np2ASDiFSTf9o4cMeFld/bD+UnH4GycE4/+FqNO8kxoXPgPf0jiz8FCJKpZA8cM4xjYZRXznkX4wyFMdYnngcUZGN1q53R7CSPWuc0+bUbOJDGJyzgbgon+zk1TaEPFIsPvrAWextT4ocGNwi3n4MywmpLKdb3FDlBEsOtWQT+SQv47wXYPMNpUTTyAWPSdWH8bhzYEJ1pj4wl1UIlH2JZikuwD39Uc3FrsYTgt3oZE7d3UIKZz3UJPBy4VW3zWBz+ISXksN1v/efyeyRLgpOOZ9uyMOKVc/8oY37lfns/klAgcTEElCbU7oL0fr9+eOOt79EVILBwIl2wCREPQKOa52nF83qi/DLy2WJB+W65iPn9oIcawDp23O+IHe66c9pjFkVH8diSM6cyL102oDfD205rbSCYQlXg3ZRf2srPcUc+g64wWfCMa1CRW5D3Fa98Mn69fhYyqHuYk+yGrZwFYDD+utjO/aqvZ2jON7OkEbC5EF5bQ+kphEH5TbWt4fq3zGY6hoHyT1F+5gE/EWBhVojzOj6c13FoGaHxkGRMjvO4wHdnJT61HNlXpIRk7Dx8NCi/iIg4Imt3ReF9DH6nIMwOKhRarMPQv2X6WewNo04t01wyfkx6YAqKYa45O7B9hzeBlGirSVsi2QGbVgK6CvKKPfxBZObTNk47ZtYEPSjKz2lrILPINvCT1e64UN6Ehw7DiiVBhBAe9HI4hAS++phsM9261doYd+uQiFEPzFdGmSKYDDCpszfY8N7cDYvNAW6dx4WF2Avjd9+vOzz+MfiRAR16dUqxZik7Nd7TnaqKM9iC42zIK4jGFV9Q7ym/S2Q+DaymjGqfbmEcBjFD5+4Pwc7PpQnncUHdyAh/hfdLcvA/4aKaRKIH7THX/s7sj9UnbRuanx2+/jafhPcI90dGt4WYkwdJm7hKHjdDes+0QyYW0b9R+enpq/f7vtI9ys6eAAKp/EA6Q7oBWh1Nrk16OikuiSjXtPeDxVoqstseffjSh74MMO+kHXSGlF6qpe+HS/YjtMLeT3+sffY5z5LC5mypf8uP/pU0zmwbOHhiVaZ1KXGVDOhM+Mwv+kP4U8BnZZfEagyzTevXal7SdTi3rvn0lLkhfirhypBLPYyXEJrvgSEW4RzqWsx+oo3ft/pQfrtE2am0rsaE0ktswMa6bqM0JF+ig3PHKiKBw/uz+DS6kR2eUE7ll6LZ9xi/avydVLQQ9u07tu0HBr4DmXUYrNgxWAtT2ZhgEHRN2D0cQObblomL/um6jMSqiCJDZJ7SWXaNstj4SNKsHPo8mGWHppI9tT4P7SB4YykhiG6ske5tOUN8dD0BmBGCTTo6Dzr4Qjp2H21ISHE+p7OBgEK3gMMMttoxBSDbSCjB7VG4GxBwZCZEWgLhDkBuqEzzbnwfyAwnU4Kp/iZggMN9pwF/RThX2o3lgrhIY15BNM0fK0o6qK8D2Bc8PrduLxWCZQZbD5MbpjBjUynWWlt9MPgD8vKFVCX9nkPJpSfEBSKzn5vVyVx87mv06ahB+lN+mP1+FoTouf/IVlV8bsGNfk29yjeFzRoCDiDQ+O79Bt2ZbHNGfUmqxox85ubzwBnF6vFALh7l2+XogoHV2WyCjAZfb5GyoWWHw0+qbYbKh6ttFQDbSN/x/qJMEijmswDYqfy+2fKPVFjaT66/z3/LTzrylYqvTTgJeYMrpHJdgr2Ll+mi85DILhIQho+ci7du2nX184KTTa88H57fyqNjk2Y+MgPPPqWxjONk9VSfek7Yt0+oPpLRQSFvOFTr4O+uPJbl7AsJ9/VDRAWhXUGYc+oX40MqMONkv0/dcNHITq7RUDwvZH67g7fSd0Hod+9jtQYKpIbr5XGcLCqupb6OExZHTOsaWWfsug5L019OmTiJBDPpqZ7uG6mf0z9BCoSijDU1n1NDlE8iipLKE6m9jmtE7GoW9TDeh5VaSr2y85kEh0PU45FYCv7RbxZpXRldCueJhbNpjUM4QEq01+L4pUZbSmN0jRO883sfUi5HV3jmtJVz2E0fVNxxY9L1l+sP4x9uPfTGBzoyv+8WlNYnUnc88CE+feFzUF/X6qHuLiFETArlhyQlPTg9wQUiYmm2GgwCcPoSb6VYIVUIyknYP6P8fp8z+QR7PqkrNk+Xn//efuqxyWOALv+qxmHV5z3w1G5DQnWIyIVR+IFTIrLjJtx01tOgwYeuFuAxEPxZQC9AwJsMvfCOf86Rpdvm2y/bN+swUPlNRDp7vV+EfXQSBhGm3FTvfa/advMyeggfzONqk8vP/dC9pKPmsyFX+QcSls9Bk8uv+f6leU4hE1F9sKdagWozoDkSbKfqKT98FsatVpu+4o692s+F8quIqX7o39mdKg/5WzDTP4ZBhBiUYiKWZazFKIZDH2w8qPpyVAcqj3rPHTsMTLsU0wXsR2sf4DctjiYGIDMR6QqqKwrLGMe0xlxirpPGe8MRXG06E5PcVaK2E85ve7F30nOsuU7IK+tzAuEUcVzsmPQhNIwPLSMSIrsYVZ7+iTMnJUN2vifq+MOUwt/f0zT+E3FPkAs6Sz3VWjf2YhmUQYjodGiJr67XJFDZh7Y3iDL1OOp73x8Op/egBTJ76oZJ2xAr0BGZJdKyVxplG/vB5Qu2riIZRgHExBU++GR5mOfOq3BPfs0p8oTZY0+p5U31p9nEBq3ZsqfEQe1bvm7i9XUdj0NY/iivY12P60jUfXadoDGCaZqTpwMjihiGOiSUU4xuElozGZTyJXcew9pP+cF9tiscVpxktPckSzZ/Hps/5QeRAPnp/OuZEr3nULKozl0XT/jvIJcC9ODclqL8gHx+7J7InTmAz7LwcTyJ86np9hPMdFg8LGnAuZqzQwYWxDP75YwHqPNijO+tNFKWM2g/fvaq3GJlFNHMfdr3XIAb9pPpa6npaIT98mKIfWSfrjPzkv9pPaFaYbB33Nc1p9GsjSPQMyYmEmsyX6q5Ik/MhAWd4sWbz9pVS6X/frUrvw66zQ8U36GUAE0Db0I/l+0hxPs1jbj0pbYkK0flcTwijs/lHMqosEqE1y4oYXD3h5nqBVerMoRlqQKXKabvD9axBt05BlwhRAIQpmBtRo6AwRDfxw4jFV8DLPUE1x4rBWYPytsE4XNiLaCYn8rLIyIeUs2fidYwYVyGMWhF+WGZ/QTHNEsW3T+FCA5MjcFbC/3NH6oPex1ENx01JYMQVo91eD0M95eUVnDZsIbWpnAxUUFLyZI1nidpDU5GxaEhtIXTLoYY0u4c1GCuqJAt7VwZ1J5wWngyxdwfY38cGE/96ZgoV2bZI4VkLz0SuvMNSDDM9QyCmN2r47pw90Yg/K2oT82QEYGRggVvSsB3KnoOlJBrVnS0AfdzpODM7frFGH5f39Gv+V5+/7RjVH4vHPld+/p3TfEWHGuxANemj/Bxwz2b/DKX/Zx5lGK6h3oaP59IOUm+iibOCwzlSYisM/SiD8htT7MEiizG9I1A3c/w23xmIww47szBgCu7Yd8MF/Kg1oryRddV8uf62yQY7mnbQBTK0MsvutR9A93gtvIcOM3vfQV0G2sVQPwrMX1WAyPfIsYL7Pbc6RTFJxaS81Ahp+jUzWct1qrT1z+vjIvlrpOKD4lHrfBIe1oqCn1QU777pieKIrNeMPntoQyqTGEuQaAP5CuPI90Rs+WsaxbWao1JruAc02nqCl82DRpYyxsdoTwujEIv6yXJV7tCTjSBnnDYxPenM7F6EsIehzhOew6TSS0FZuoJtAjs6jIiC3Bc6sStlYldB+QNOSkd3/d1gfvLPjmaAOi0tfZ35IAREPIf7T3e96Ad4/pg0zf/q74Oy0T0/M4FOLkssXSoK3RmnAskfelG5UhJ9NbJOh4MrQR442jZ4LsicfJ88VUVt5TmaIy+9XGQl3zR8UwWAVb7c/9FmFL5Hv6oyGOZAEMDGK0zSD8gP/v3M019KZwFdaMVx4lzg/pyy8oIIF2pV4QzPl/XJFhSUOz7EDsCSf5TWv9fXmebI4GwPmx/X2TpibWDXj1iXXgrwnsDs8bDAq+ft2f2A4v/YxZouJbE952nc+KT7PSEk/KBXrisxw+sTeay7Invnxb/+V27v3LyDEwu97CD8LPFNXAeonhv676C3fNK6edyfpHqiBkkE3UNfmqKNvz1U/2/vA8Nld+2cWfluqa1k97IfaewRbz/EJdcutOCLOMULqrm04RQrLs88pVHIT0Z562JtIxLPs4lYtjFUR9dt88z7BhCfZ/5ynmqjygNfO9kEXGWgbdZzj7Bgx3tR6cUibPO4x7YpHbpdx9XywGRcomgGY3bT3LXnA1ynTjSnOm+4jCFyMV3nDaJ9moEld6gh+FoW8w9Fm3hhBDZ+nvp4cpjlFDADWuZ5B+dXHMdF+jV3wClYZKO0zJLfz4FGNn6YwscT4zx5yKka7CuDzthD28tR5TNcX+fcKtzNp35W4BE0wR3DeGiDWQ9STlqecnql/M1Qd6c+xpsVuL+v/j6FjVHUbbbRBANQhQ8YERE8P7vcT/rxVTVzD/fzsx0V6V7uispl7yHdVgd3N/bGPPwQoUvfX5RNm4RwGxEtb+n6zf+LoOWOz7HqjPM0iLSywwV1lcrRUxYjJ0OPy3jmI1yphaJJHEK7xu3zryKxFsyGdeY4dkI8SxkJelMLZnQ31fY7xIA/K6+TFt/cqj0ncjY/01Z+0e4TsnbKV8VR5c0Tcawk0g5n6Wq4rMj/NHe77DazwSsBCuSOW/GWNHWk8DaCaMXX04/l6FkGPJAqlxJgqOf4hPlZ1fgBxleer+2CP8R13zgAJze/yIQNBLEF3yEFeZxEC6mn3vY76rhHyrLUmY8BFGLBFHNoTFI4ZGH589vMbVXSqxi+xxBMILf9DzD5r7l5v4Vm5bDD4shlrsBMz5udt/LlGbngMR+xxVf0Le1KlPm39Zu87YmSEwjmDRZPJ/PNKzbHNRwKaiUfb97G5NQZlvOeI4DSRuES7lW91wUun9FU8yyBhZVLuDT1sjG+8MYOuIMUm4a6YyjxQgr2CvHGnbBtAvErmQWssnsqDE6P8TD/SNYyT3UUZSnh6yPOrhayDKXLymaVt8Q1DQWxRwUU1DwzzToaUFgsIsa3RQA9vY78p9TYuc5sFDvckilgch4GrSkLQ1kqjQMUa3uTKtzcCSKVd7kfA4aFNiGez7EElxMtiI/+BOUOQbJaVDzuAlc8zB8tGLpYHfc32mm35sE5747Yza4sYjE9klbB96x9ZY9wXblxkstcQ7nFQXDUIjhmVQwN/z4z5tGEY5/UuCKomT/jUvVxY/kG6b6jyzV4ojUvz4fdMY1qSmGz7BU1QNOzK/P++tyzbouxxSbWOxnhbWmbUUWNb7NExObmLg2lkWkoeQB/ozpZNPf0cv79Y7wdU7t9vqk+Hp/sHMXzs1Nyfz2svgh3EnKlANBD7xgPlHFhq+Xl9xKOP4jn/Mn/W7HR2ViGVQ5QrMk209c10I9WCnaqSWuMWJk7MkeraR4xuY5gpj+7fb+YA+u+1IaU3WNZNYf3nIPmpmT6uBE7SlpD2pDy0YhIrR5mMWaZhXTmj4pP58JXXZSD+R2zhBsG262NJ7ISemWZV7VKqII3RmEU/VeQ4MCQ8G5+JLR1VbKTmuQBd3zBq0cHcxOyiSFNwzdHpo9WgZSlyd+LhUuKdT0KPZu80P9uWrwUA9Zbl7e1NBxzQenX8FsvnTdBMGyk0fNdkh0nEnSUlAJpPCh4+L+MN8ekE7ARzyfc4qQd9U7o+WTgHl/xBQqtOfgkOsZu3O94rBG4doWIq1NzvI8/X65PaemgQpBqK0ozb68FGcQ3KNt74V0YYTsTVuPylPKZRbGkBaS/8ka5sfZVfPEGAQjad8naLVUqybIPyXUmz1PMm4ZdRPKm0RQLGyy5gs//otA/Vsn3cHE9MEdVvzzG+/n/6Qdl5+sfr0/ps6zKfv3oeuq6tHBWv9T1u7e9jHu5c/Bn2gythAIt2UevcUkZ9VCblsj4govq0OTN8bpz9od6EMsaTdvYf4MtEUZ8vAC26zsz/Zy5ygPXojbf8/w721m/z34tbbXP27h+1GKT3UbJEFqhcMPY/xHXRpmU0ZS9YT+hYmMaVbT4Hj6PM9IJCJf3l+OpENkhiE0zFWn0Qw3fuwaqpMpedDG1yqqpratnTOMW8hBAj1gxvSSIguf5zOKNcYVYVNCuBXmJSd7xPUcEcIyLt26hlVlsaV4muB2ETCpbZE8U7LEEB+MywirPLqhWw/4CfDfcKs6ZHOYL/a0EapFEIgSFFhdHh4elmaqfV1PMgRL4MPdrsDMhJkoCSjw4Urn+9/wa8cOc0dlFqI1WkHadmPTgTUhWEvAXzlhMCMthR9GaDE9M9g9cOat3Tw8B3DN4KdSYeEr1pU8p0+xwh7GuY1kkVmJZhwH0zCTWM/6ng4/Il2roqAj/DFX8NcoMW7qey9hYq6SQNUNeUpfbqN02kxnt7JamVY1VYXdLaWVtDUbMQIxuMdg2bNJw4RkA2VhnphBvAr8wHzqQbUHCxZe23Qs+C+u+O8T3493fkeLo9PkqN/5fhyQP6OQ6UmU+Hnl5zi+P59xzEv1iEvbtp+fvV/U2pVUUod3PFtLdMj5nnxKyG17XsMwfZu33CB6IJ2e9+YbsQLX4XkZqy5DX/8Z3hQiQ3RNkJX/Pr63iT/hrv8Z+koXxn0j+v4P9/QzFK9VGB2rIFSim3BNmT/1jvNPKuVxic9iBnftOWJK8hyQCVrghzVDHpOUaevGc2bGbacxlhBwHCYmc+xU4IF7oOiqmHNb0FeaQJVXKdIbQUEf/BjXlVhsbhVibR9x2Fo4g8VlGxMZtIuAqJUzhWxQ3MKWLWWYUsG12tL1c9M6d90bJiWs9WFsJcEso2jUcu6xjL+/geu+/r1Ncw1fPDY5X9cHewi6g0Gq0J2S3mGnGsCvhoUQkqu1/n3jlTjkXIwgHeH2KnWohvxTgx5qnIzRYHGhaTdqfgCoYkpnwLqyfggFQ7QTmQ9pBvpgmJG2c24RgBCR53nNJ71VOc/NMA7DwIQ0l/M8tLTx2+Zf7wal4HlFeaT7YVIaUXeDdddfueoEMwiYeD4l3gbC4L5P5yIP1R6yGZ4pnwztH8y7xxELU4txhkwyJhZmxhyZ558fWTxHWP0tPv2OwQ6mAj3xMC/vL+R67b31x16e80e5eHfrPX4iNg7FK1h7NEg4oS+ceGgv2CPBfvTMj2V7VGOLzKQPA+sF7M2bdGbpwJmFdS1tuG6nM2NI73cP0u5ji50a8HvcGQ+fGLduix2kTQjKrKquLBm8pTvHQaz6fzzu24r296HN//wWPGHRi3FaNxEA9Y5ZKAQptxqE/JnXENtHO8/zg+BH5afP8KzwbG7bF25DJEXHhZFyGXhqL6t08N17CbPznFN3UkAavr8+d40vMbRYsAWcfWLGXEqpqqIiSYC48CqzNCEF6TfQS6wR9llie8xnG8/YwhQG5mAk/IDs/cRefZiTmFXC+hXzhht81jKiSWlrmcwgCAd5eO2I3GKoDfdY/QuGOvOQ38FmzpmVw1wIAfhNhwjkfzZ057N5dl1DOAuy7HIcSKEoOgyUcMXiIMwHg03JfQgaIlqjDEWh6ZkS/mAmy9Vh4e2YC3cPiN+nznSuj7yeZ5uKyQNILyf8Qqs4IFwwQf40xzNdYCkQ+uI4InWXLAiYYaCm0NoBrIrihaAocpwKUDIb53Icfa+twSc9q6qUY7dUWRrfsyalRKylplnScRzN8HxWs4e0w3PDhnGJDEnggJ9nfs6iBe1YDc9hfOZAJJTXzcEgqhNuNJc9OG4/tteoeMvCzZSPoDQxdrfaXT9PWe2RvAOGhLnQouL9ASX71Y1VBhf0uTzaBSGQxdaSPbDG63eNKhKjR4NIMWMgrdndz+TzEC3XdgM26YDEj1YzQ14vocDv/do2yCxVCxfbamjE1t3w0w64Qs9Fumpwk9HD47D2hC9qZssPBtQOysk9rKE7ONZuiICh3UBZUDyam0w3wL0kxKaeqwfVn0SIrScvw0PI8JhnX85QUcVzxJWRj+lANpOfzwYR7byRuapOWCCQxBPL5SY1pauGxF0xBWdqWE9vYo4V8c4whhmGARKvGctv5tjr3KgQXq+4OvFYVwyAW7FWbbekaplzBR3qGbdHXNOcVQYdeaNEN+BqtzCFYFh564y+GOMUnIZUxNC5h8Ej9CRmn+RcH3MojV/qztiRHFxLJeram0mSLL5vuvNpruF5An+9dvOxT9w9XFA4D/vcIVgp0bGhgpxgCYPKHmmts/pGsGvNg0EAieu1ydn3PXb0Bl+fKwC8QK6mHrB0UrDMDWQalYA+LPxmbFjOc3WgpazRhQyiVzYDVuJN0nIHVbV4FqhC69ug/iP8CTSAdOWfuM8g+GXv2daNsO2XDe4k+moQD+G0Po6mwX8gl+COr1nzfA6pncmsH7i2xvCMuxuYf/AMOtewUk4RaqlQA34Yzl2XddZcxl14nS5A7COCNSZYYa1whisrnBXCQiUqnJ0RcYISBSY6xtHUhgN+766rEGLweXfLY6keGSmHGL2w6+Km77nd73w/1EEFfmoyBX6ezWSzy41G6Ok3xNyWgDECQ+F8tlUHx37EnCDqcggV4U+DVsqp3MN9pSS4kmxG+8PeTR/9GjJb0Ng7ihXyBvFetrcmXPzb+Raa0SMUydH7Q7uzyCgmAcuMLzVIYkeu1Mo8yVR3P2fcmWWWR11TM3E2nl3cSu6beVvGs1rG0Sd8fU3DS9fnnPdOMbILzPCMn+eKFmyBUl8aKYyfA7FZGJuBPxFjvuBKCyUUmsEtzdsS09aW2J0Ir84tpgyjkwCWarA90SqNb5gP5uDWSjp6+94chmgthD3J0JnC0YYZEHdqKejwA8aGtEXgT/tZ1W4yRgLSvR6752munJ/dqWn7cOw1Fe83+toN0UAS300RpAfzb1dwrYT4v72k1PcwdK8Nwl50f1HU+GEgowcRFGtjSJiIqYtwiHkWcZvVI7TpXCO52kDdsOL0g3HbKty6rpeCLcmQpDEyYZ8Y4bg8NCVn/LYM2xA8SvUnY1SA0sQFiip2yXHcume15Mbog/f28l6OWiuraXreNClu24FbhdUS7ozpae7MSlzfXmaJWRKDMKc9V0Xwa0Lh+Pfka2/3yxLbwF6WmfLBRU6OZFDFvMH9EX8YMWItKJlm9xKkCHR9O/CCvKL3B5MWVLfPrlvGsSX44fj7MOz9qG7dy6LfGDPRVJvC4muS22KnNHE9Yd59k4cfwRH5/HY6u+GXk8B9PoRc3OPV8ny/X7htcWu4dcw6omtDJkbkNXzg9G6t896iqnCX8w7vkHDOO6fsRY63TiP3HGP342b5vYamhKa8hVKAX1YbkE/WZhP8ZlfxmEUQRIsE9psch8gOViOv3moTsVTw3u6aNTnGzMD6ienV8DKqgJORdUypvLQBUxeMO4FBmHuQ9gm8S0lBUJS+9Bri5taYsDJzpPaO6xZP9djWWG1xaUnTt27r1rag3QpyTqKq0RrjEalu3MENaMXWac0aAREFWC4oolhmZHxaTx7o26WivR4fx8GlcasysCgFvolyxtizhwMgYJjH+/gLbCdeLZTj/dy122jsM56eqk9mdoiOzFyT8TRRbZi1XwCylMs2S5clyJwk3kCqQIvrAdI7I5GfkdR0VojuRnYihIEr7CkGR60fJv7qQcUIA6ydwSmERfXQzMRlx2Z1o+EyzMQF3d4M8Gd7blhzSQlX//HZtVm6HmkQhvfi9D/wS0fc1uYoqSQCFhgDyjoH+IEl6+cN/JwHiV2QZlORDoCSURS3pfjEVh+5HtTc7dwzHAUMi2BPdBu7c3rnvK13wA0FKth5u2akjfZeC9Rxr0/qKEDrA0PiEWkDy9g+2nvxYIqIyu4UKTXtmoo+g9FnaTjIZH5CK1kCxgoTvBxWSDi6FQ+5zZ3KLZTLbT7RWIYKm/5ea0e6NHD2TW+Fcd4y5GYbAYGcxTPGOoGBT/lN1gmagUAaw1BVXRaBG1r3N8n2ESA2SsVL/AW91jzXIsOXESwho4J4UJHIjGopa9AfbEXpWQec5FYzBpNLyy3vbVoiGtwcY/eSOPk4gQ/oE4rFVuHowyiqIju5IF636apyDMw8w6RhzjzBJoxpvqwKULcgKOiM4hERBFstlOpenbEiH9SWhGq2HOqG65UsIxSaPbrOtETaDh18ULLTuA/KIbjfTr4m+JEL9zmmXgznFqn/yzCnljOVpWc3JN/rHmStBleMQq6twwZP97bbtjFdZhzp+AP8cPOFHZEKivnvyuIGIPLNJD2x7x7+FJ6hb4RFxUUi9HJfJrcTkRUYh9APU/wyVhDrtc6ncGug1m99tOc5VjHXTO6wGphTaoaheQ1zUNv3+BMUfQCurEH2IDpA12vfPJEmhq3xuFUw6uN0yPXR97+n37LlAz0LHAvN4bcUIOzHEgLvmswbEzkrzIVNJtexNwW+KxWm3cLBzV5m3yH49DsNNMGf2XeGsw50IPoUd2/YpuIXoR/xMOBhhqRh+24wswZl9xMh+cYE9Oy69Hgk2LI92jcVn16CRXv97jpwL+5LxorBZe+Z4a6dKNzIYKa/4ydOsyH7Ey79+sxtGre8waISaS0wEGu794ejbi+Nm+dlb4PRNaYfNOoz2mr6BZog44T1FolCZPWHNRNJTIQhuUXPb3YaldKfoqf6nMMbN7MZQdvDAClLeCgEqnrvgrO0f+agwyeCnwH85sgvhv6Fe1i6G4kaB3t2S5swZxBVKEyYI3y7N9q201CcGNxwHh/8jMUwGRQyowz6iOxijMJB3hXhbRzPlYig7WPpKugZkMu3kdUndmbUsBGtLKXD+wPFGKPKkzWoQI3mxtzgIwDONAus/TTd8NPwINXMIC4Bn0qUpkaiH+LnOfQSOYvNsxsAp8ZM9T4xOvxi1SYprwJNwA9zGW6IHi0k/x1Gw9Hiu5AnpgkIng009vlMHLLccgC6Wyk2qwAmCfKoU4Wcb5hKR5x/J3hKtHRQD4xLo4y4cYH+JLe4CdC3Xjf+iPMoNsKfEIyiTjCCQeIiz8RUYA+YYPcaq2F99XbwvQL/bjqklEuVvd9p3us9C1XKpnDRXassl7PIec2HZ5KpEMnzFZcQHhP8q/xhlN/BVSFuOzBlCmuekZM/laD38//1KL7j/mCa4NfNoGMXe6FH6rau+jweGItcu2d93xYqddnJ2YuxXquHIxNunH7+mFpDEwy974b2dppmlb0uJvMfgt82LFlElXNFU9UhSAxfuNXC7DvuGhwoJNo8uB3cfyGmQaTngB/yqw1+wCWHBrH3Zbzt0Ydh8zfVtB4KIL6kRLzyF8bbM4Pi/DmoVRAzOsvns+HWKaedLnqGFBMsHx16P54X1Fa743tzdlEIIdlBFC98ywJDpEoIRuW4zVuphMpPqqR9glXP0JbEbBADg9PjjA71ZaTh5xmjC2ta1bzRYdch0iH/5j+GNpBXrmVo/FJD0jta7eFOBY8Fe9Na8LYbFF+4RTGqPQyf9lJhamgpmbXNuEYKnZ8zjIoJft35hD+7tuOzO1HgNFLWtaGpp+gei7SmT+dIwxejYMvriVEraNT1s5WwgQwvrLtKZLFxzkuII4LlifV7mcDcBSg8qx8zFi3iPKG2iilJWm6vDvCDy6UQzkzXdbHLYexZ10qyvOYQVANnhbL6u30I4LuIWxt2gDSI7wFAvXN4Bsel9f4yet8vptlgtML9pz4aKZeI0w9fvc9ru3U5P5+wtAPb3IPqvq5VlCwI0YZMYqOmaFXrSe/eW2cMyk2sGvb/fHyfpkuG1K96tzv+3akoOfbpaLzR+yU/eVGPxxtGDinGpWvjuH1ejw/28eHyvX60Rttfo8/k+r59wGmwwI95oSbN/fWzwSOOsmTk9fLV+73fQxVVhEcNJRC+gpi7zxtS44MSAf2NPNpMwhlIo5/zui+LB+6t9ogxKbeWsnzghpetJmOQwureTzcn+/jcnkuvRGuFCQ7eZ/sI61q3a2ZKPscGBhGAH+gQPsXsD2hfcPrJZTgsTT7PJRKfhHKtMO58BLJdCsorLAiw6lTzjT7wmkGGfAzn84WpXEwMxyRzzAw02FtjmsMqhry69cTwpShpgb4NubHrF390zFp2aGsSQmx73sD+SHpCJG34UD/ji5dpiSguAUxF+RNTzUqDl8bRGliends9N5I0VuZ9Az0iao8XKPa8vzc6suHl8GtQ9rjziakp4LeDLeTUY6bLtrc5xmW++Woo/cDwxR0DhkoyGSpOLQxHjAkwZiT8qaCiCKqaQ0jpIeDnE5Mhwr2bM1I6I8yk9vpy9XXVzNSI75JOzJjO4MYqZgxdvvjDyFkoQy7dzpR2t9B+vBG52zZjGjzhz3PRgF+WrEkHi0s+qJzzcd2qGA0bELmJNhJTTzXDYVUaAZ/8wnipidUbJiy69v3C3X7/UWbRVtz9r0f4+eH7uOzUw8oYPoL6nRb1UJ+qbWOK3dI+xriVNEt2XdpfGp7L6HQL8SsurrePB14tMer9rFo26T2y65aVYfXQ84GVYtGWJfjrk6o4twmp5J/neH6UqrpPY7VpGn54b39IA3/2f6Yg73YR+j29tf19gIplHC1fNEZEVKLX9QFiDap2tpK9Jk2+KU8oigc4Xc/xybkD/IgVwWMs4YBUfDbVMkjbyyZW4D7qm0ZpXXi43cKWDA6Ncy6wm+dt3cpHdFGEkM7Bi1axpIwJTjDj5bmuGBs6cM3nQdDoc6Ug3Tv3tq1ivtEHRibn1kHmS6YdundZwg6CHQV8sI9gROnkQ7dEuoaovCwUckw+qcEbx2S1N4CfoZKhTKY9b5an14PWvOmHs2u+5GR+oPOLbdWg3JDjs2sw+RSSCEXfhbzNyDDsOsxIbaD5Ek0fQYvxeLEwXsGmGX2PM+6C5+CNvzmDuKlIjYKFXxYC4luEXIszrXh2dxBCGBCWIqq4uiYWYmGfz7cLuphp95CZcN4AfqBCfgFI63+ZqqrBnFLrYWk54EdD6DQ1SyTbby2rNXZLtBJE5Q1OjLPKW4kqzJJJ4OBF6KsFHX5E6URvt5v9Cv03Bwo/lATa/iqf9rcvzvXnxy9DsqRBkhG5udJ7UY/2PXbbA7MoaK1usat5XL3t9RTaua2qrXp/ns9u2a4LCwXktBMPESbzk+ZzlN9aF4LwM0/gGUAMQ5Tr4ZO2KoatSqhoYAupKqwdtKGdH2pHOpvxf+w/R3f/g7L9+wEyBMkkwV7ll7XHiMdRe0rdX/EpknTkfjBihFs7GduppEKIAl1WrCopuVG6yOG8f7PiYk0kZSOqamxy3jZmMHstdRZj4WG8JXMBETcx5K1aBeae67xudIuikujxUGkwXhivaEILgop8niummWpNqZ3BqBdOUMj4bx7Y4/6Jjj5YVTtJ1CTXXyxmsv/zVM4YMZtJCnA6e9ndgX8xY34pRXCTqhtF24XUjQlVpxxzZW7yYWnhh0p64iT3fDgX+b00CIZz1T4lgsNVHCNGL0I0dT0pFTIu2t4ssVpOfB99z7V6KNhoK4ELDqXm4S1LkiCAqIjA2BwujtcBkTh8BGHG+PgVkc3rel1uxl6GiNoYwLq6nrEanOs6Y29aOr/b/FHRP4j5hZJDOEZWwYapXwBSspqHotvo86xACFWaQ3IlovFDRT2zyVVcYjL2mSiaI64VyDUzpHBRrvAIfdHZJ8D8N2oqm2cbDOIwHYYOYNeWq34W9rY7w1Ronud1zjAXw0frOq/znOnnFbxFz73hu0F1+pq36jEP1ULpcgg1Lw4VLxUsamfuKzy/LNV7GMZlu/qeZir95ThN3kTrNZ9E7hAL+Oq6BUncEYACPoiD8hrezQY/Hgp7rbYhBlV90Kvbwh3DRMX+yjK+B2n5uNxQ/h55KELR5M4cweqeFS1Ob/vJQLdK4gbqOVOMw1CED+e5qkQ2YQiCAf64BfzoiJXvu1QwMHKQZt6QxTNjpk38R+Owqpdud3swdRBp2bBFpui+aoVZ1D0IKEnqLEFhyoLDeEc545FLi9CqR7ueEY5nCEr/G4KpitMVzkIcxj3LEqsLhq+nTw2qzoPAh6tMeI/DAIhKyzOlDgCMVAxKoZAWw6QhbI5YOdhBMto9YMhLCNLDYnp66y3+CKK5wB8EjZ2ttmqkZ64zYjqqJbWFSkl6K2ystvGVrvzsME/FKBToU3M2pAC6uKFV5NV7JAGAGBcF8EcRGMjJnOf8m+xBcSPCBTGv4ivmvIxzl1hhdNPkdU3Y47DmJb74K6kBxThPMMy48J/BJLsUZSRE6W0an8/3q6u2mWHxwJlSJsd6aqTwhRGU43im8YmgJtoGVTFnZGQz8oUnByLY3hWNGzYMfrf1bvVhroAoVaTpUXox/ik5xvQh6ROWsYP1zT8fy6q5Iz4Jxw77Yu+cq3aYKXx8qbaqTZ9vmhn00mZXVRavOUVsJWYcsMVinE4/xrhRcLgWyO0eP5lyyObUHJp77O1et5/TgFgCRRytbR4EqDzaaodTDsqZHSOE4lDPDGPelA/vH+Y5Z3gs024a8YF4mUq1m9G2FIeW1D89n9zXhKpILdb0/igRg4Kxf1jT+6Q/oxvHJXPbakeyFN68QWDCzlrTNJ/lra2SEcyAP4BoDKkeUuKcFayegb5EHhYPhUk3SIrgvQgVKPKNyacg7BV3XvAHCX0rHJNOeDsL8T3tcOypby5f2zqYGV5Qn8kDprpeW9n01hpO5D8jkW7IvFQEP57O0VqkvWzw2oO2AQoqYxrWE/ye5rKm0WmL1OykkwClh84XMRUQS9sFn84T+OpN3HJDu3f/jCfvtWkKl70QsQ2hzz2u/DxBSlMhSIYmLaMf6cEI5WBraLNz4wLzR6/9mWkC4/6i7t8AFN/kc3TXxRqWuDE5pgHwk80Lv6mcLqJsH3C2IK4CR6CC2wvG2nNBIAiw8/l8LlVKrsBvUjDdzdOrwemH/lnLs4pLl7e4zRHMtzSLFWadBvHU8AWkhXcxHimMaVzUqD17fSNrq/7vo8iDEKv9f3+5B48CMxyMKa19f15bBbMM0W4V/M5u3Stz1je6N1t1dq+XIOv02QB+j3BZwI9Ov+NoGQhhMs7zPOYBFNpNHgdaDM3Nj4pWiGqrig/0e2639Bl6rp0trj6Wa1MVXCGjkf5d5hWfrHRfWSrxr7sIsZsFNhO77i9Yr/J+72/fFxh8SNQO6/D+iMeKMJYVfvrpvSoR09Ld8CN5jPfN233llNZyTJHTOSZslXauBW6sUgZGPTQCgxdEeyMsGpaVcZsryhTDUA5HnxBzeuVARtE0KHLOxbitsHOlSBUcfWTI8DeKtvxEhac5pb2CPCR0rNbIyxpO004H4iF2gIdUNGrg5znOvYXLwLZFFJwQQ7ggQY3r/TmyJ6jXPK3UHEpoD4DDpmN92YlZnUawjSj3AIOXuaqannN7+fG5YPCJl1RPJhMDhnVVBRMip8/nKVF8hiB3OCZBqaRAaCNREmkfaFGLlAiTEu5z2n7tCsLjmxFxf4qOrmRGzMMw4M9zrsaa/fk6ybybBOIFfag8b/m+2hDcJQwTRkDFzmbZwN9A0XRKMtM803MwbKbi86iZrEWeXgO4vbCm1fKc5wil5hzLlO6c4UAwsAC96Yth31kbSGUOulBYobLUu+tzOfr+92N+Lkit+vfxJzDHKAs1A+EIDHcrOrWq9iF+4Geui0vENZBlDxhrgqkH4BcCMFjgh3eBAv4k8NvO0LKfzzEdWh8YuX4NlD5CZUSZI6lbtFt6f3ZL9r28/Nt3XVwika9+7iBrrOI/7in/+Iwi0TUYCLa3itDe95p0fcWE6SAzN/D1ApQWCEkNClm7goxWMrcBoxfw3N6v+i/8nNpKBIEkCc9sIDJgzio4FbAcJVOwv5mJ/gPqi9oKI5HQN8smZxg7Jky8cC93al4zPCWAutap7Sel64s8hO4qEjdwa05/6V40M7B+GH0Zz+3Va1jiKtxajnq6Tz99nmPUlkkzfvEn5xp7MKxS/XlqzkrS0YImkAkXCX5DZ/qLW/zbpxHvGzbesSz9DCm+WCOfncTdEamR9SFJPt/F7smg9DEjYrUBPyXrnU/1bjIycvBVXdQCeuOCd7MEC7M3ZMfUO/d74v3zJ7JTRWbEeT5Tvde1dcEIOcCTPKYoWDPAH0Xcpujz9wRU8IXAyQcFmXONFAK0I9NzbaTLiRTrQtLpd0xzylEc7xfgp4URmj1NE6Nqc54TegmyYRNrSuBNYbr1I+bmJJnnzJnjYNzt38PvP0+/8uRz+Tn91ur3/NDewr0RPaDh9qIt9SvGNFaPrdq+hmjuqnfe94vZ+6u+aLBphCrwCzZcPeBXrM64nhwSzfFXvd7P93NMMCfixvzC793mGaJU3OS29Pq8wHzb8VVAu6A5DmDyxL2x9y/o/evVbdVW+Pc4/lC9OlLK7j1kf/WvYVJZaDLnYP9Js7Y0SMq9rRptQ0/wm47PMP3CD6yeOcu5GhPDlxbgHw/4ueCgBEsSdUJE7SnmTYW8YPVefM7QpmTkvQnBhohIXNB2hodYz/X2C1RzasM3Vfrx+HZ/bWhpgGRhsLNrK5MIzImj6Bx6otd6KU097Uddy02Rz3E6x8Voy+wwdlvOOKDkLL9WQ+fYgByBpWBE9endD/wa6/b98g4wwjGY4hUYtqtpJvEMd31zdnIvYh0pJJEuUkzD6zKuN5iqgiihAvM7bHdqL8OEAdGs9e6c5sw5dkgWm+va9bXzgr8bcL+ZtjRt2QG/aZ8eCnMyCpbCOF8m2PoMJ5oxjD/DTDGyjjytaAYD/G1ZKufBSXdITRteWBECfiZ1aOaqLjEO+M2izlmp4/0m+Dkjevl0zfCCxn6eQVyA5xN5DKxZUjSUKQA8ykz+OLjhB8i3On+vxfZ/wS8+l038gR/gkdeqMny36P32yRurL1smPJ/P2G5V/qIPe7/e91pQSjt27xRF0IYeo0/nelt6Pyagt51KGUCbf889SxnzFIck3i/+8gbmXDPgDfq8P/rSRho+Hdq6nfd5I3datHfrVv09syl4Eq9iE0Tv2soLKvBrYSoA0y+DdxQA1MfxxwympgBufD/gRA/jz0e6Tb6bHjsY3e8Hf/8Dfpw95oZdh6k6ik4Nj4DeA3ducxymmRUm/WAAb7SFSkvJs50RpYFZmEPSvBDDirylcTifz0rA8r59BFM/2jXBKIquP0i4H9/iU6FdtmS8rHuZIrhrSObDeJa42/KY2DHB2Wg6cP1R4zZ2CfBsZFraZUbLlu/NeK+bE/CzsMZHDJ7mJkuiijXd0KCi1Zd5Eed653EVHN5lcUYZ3/MLxLSvVQkvk/oYl6TRiXoZn9QyQiGxu7rmO6/D1JQQ8zL64JMBVYBlTuYE+ySuXd8ENLoNYf4rVvF47NNezwodVlgd1vFPKCAR2Rgc32s/OwwApER6F7tHn78hAGprZ6kcIwmKY68BEbOUt5g6zLdlrlBxK8uNEmBGHpT3y7kyQvsPaz7v3LYAYBYZF2ACEwAyMNLsAn5w9kBcqBEwmPO7dlps/x/40Um04fRT1UaXMy7a7cbhjO6P73BxMMHqi90pStW25V83wjpcOxY4NGxxFzw/wuNSAuw4HAQI8dgZ4xxjXbOVsfauLTYInKdy+v3C7/15fd4ihFfZKr5A1QVksMratY6bWElDQgj8z1f0r2eIYtoKGl7ibzTYwmPP8zfo290VTrFFOyDBKx7eCbjCHaTHlPSQf3u/am44qjcZB0x2kHvNpHXuEXwzMQmrgryRvwTsAUVciIsRN0Ue0swI8oILeXXIMoYn2oZ6Jq4tjGseq0R1TDJE5N7O9+mHu5m1sPTV/SVACBFC0nBac1E89mbM4MA/8RP0ewS/Z3IM8NNs3KoIRksZZFIh2mmnjYOqJNPmj5gpkEIsgzVPrbnon8T5tIVe1PcMKr+9v/jVs073+jYQOvBhTtvAtSSh8fnsMIoRgRzmEE4Zbl9wvN8QQFyaSwiRLMMWADtAcWkMsgoA2xnyTNIfQwad3byTCVqMCL2hJCS2B8AWGbzFfQT8llvx97N8p79yloLsppRwTSMEFRIIa5NE1pBxIMo1EDsZWO5Kav6c4P5jkMGVMbSf0U9OM417IpLWzBd+JOzCGtZR3pN2vWl/Zprt9h8FKD2H02++T4/tT51q+e7AMTm8Dg4+hzTrPLHb+3UCdY/r2ml/Sl0yzR3IeMcIZRGvFfQ9ehFcY0L+Y+aKS9hzgp8d3n8iDt+fd0MkmM8LY08BZyM/7ZbrXG3rvH0HWr9F6N9XtP6ji13vt552D+R6Qkt4XGB/8HebyZr63kbckW2vD+yakRCKLqU5oIL7hV8uLba0+Unwo+OPXvzRTE3EUjZVKkdE1SKsJUFvFKtWzZD8MIrUw+vITr2TUAmnn0jrJVYInlSbZje5kCOsgBN4nvfIk1uDJeiurzlR1mguXDc4Cojbc6V4DNfTkan65Gc30hnOvB2XjQYsWB/ARkL3fmSW4GfyltivWQDgl57psq7rnkXx8F35yArwuyy/enni+V0ycI8wlIlbNxDR1s44dAvpTMI9zrn6TkVVrPj1gOlyISPk6k1GGIo3XpIo7dv+teoKxBrBqFGsbjV1mIOILo8wGDufQ72D6m+E92cs5j9f0N19X5nDYPtWiO0OulTJkFmhec+ecF8kqynAj25ipHppYD5I8NO8sQ0x9M9hmGf1mA7P1ow4USHL4H0i9zviWTlQiOA11+vtsf1/i8/q7v3UWs6NbfvX8NPhFEVMgMFX+rkzXf9Apb4u0IX2ojcq83xM3ntL0luiK3M/M6ZuxREUqiUqixiL+sClM/zD3PeOOvwMlD+GO8q+w7HVLGV4+CW0w+t5+Sf2cIr/rUq/8BOcqC/+8A7uJlQk/UasqXvWXZJnjt+UC9wvEFS30xdxvL6REWizkrTCItygGdD7McYeWO0Gx6DWlLjzRjQLyNcTuc3LBv4n6MhSmlk2iWYE8FPLcDZZn2O7rXG93Kpc7VexrihUXXRuPc974wcC2cUxQfB7jzgh5/osIZ3kWGSgpyqVXShjcOzdQdlpludJpE+/P8dcxbIBZWskG5ch0oDMG19Fb4oZgbG0kR6TC/YCjhqg7kbfPkfYMvSYycTUU1MYJbFvRVelodnhkyDlWOigAmIIyOTJ5iOoWco7ZgD4t8TZv2A/f+3EKsLgvHdfG0JnnXBE26KCMjyEuIrjRBXPlP2OyHWkcjZnLPiThdsHSRaxHBy23gChkQcNWhW2EA8h6KJ+ci4t98cuB5p8mmKRVjcN93B8QIV82OYzrCt4uo3YTIkMO+61Mk4/zBQ8L76qzMjD88tqEcIPntT/Qh96v5Yi10Hn3X5OwK2aNYdoAgIkmnv08p8oIfjhjUPx2VMFQCcgEUw0Xq7ZbSCeryDBH6ao6g6GxlAO4wLsE/bmH6ffvQTE2EVTQBWWExYhsaW1+0KK9hPpv2YvcV7/CT8FWQQv97NC2i4ahvv0+8mfcX/h93kFRJKQZbM/+P560ek+TROKJnJ24friNuFnmE7TKxdNczRH7ZR4SGy2MfjMrUoVtg+Ye8oGISegVUm8BJmfI0xF1nOe15guF9tQgwSAMNfLYcWb5tL7OULfgS/W73CUhsut7yk+wX/tkkDBJ9MDsizLgYYvY/c0xffu2ctiEOG9KDOWPnZSgKLO5BoZJ+aLbyyRZcbZut733VngJ6l62ftYNQ1Yw86wDqWshEjjKOv20fvmIiPL/Dzp8FNgY08HyEZwqfD81yLLSkkFKEhXQZoL/DN2eMLfPX9R6rrA/6HonqgeD2EvBHPklJ5xneVuvK8DgyYpwmW4GTDYpK6PZi8KXE+02ZSO3UhXVkMMQMU13eya3F+8aQh+X8/55lNKSW00tiOpAgdQpNftZTl5T1e4IG/Y2+MEYN3pxt5fvWh/4beF/xp9rmIl+G0EtxuCd01ays+L4tlQ8vw3/mqIB6/eXEQMwSsU5J50W0juVHySy/xEliw356zwA/TO7cGt/i/4EfpwWu7kLoGd3wLuHS0WgED3BeD/KUFJ4Vye/Nb928Zv7grkw7ScIQEGAbC+3XkRpeOm+udFfqTzvaO5C/jUx2cgLaCra3RBA8aFmtud4NeHljU41OumkQjPw+AbuqIatM9WpCXHqqXVvGRIrsNNqIGwfxgGwG9Ags6aTuEi4kzFWolIDGzMHu7BJ/wyfSOjQ4D10QN9kEz24K7/+LTiICSvywNhO7L46zTdiLbOGvvuZTMvVH4qFdYGVgXnaKVwtpexkmRZaiYoJWXXjY653psITV+P7xqjgjFWEghhVp6JBLQ4o4GhuLBRW3bB+WIZx9L5qfmoHZKHEdbp+38+ZEPBLaA8gi8SkB900Kf2UcYvObsLCvd1dXBaBPzE5WBB8TzbeSJzBychSYLJ90NRiCMNPFlGPBk4Gc4UIxQkCTKkhSJQFKOXXsreG0+eFz/wo3ty8zl2TvjTRyNdqta1WsW7+eNxPoFFc3w9iI7DcHTQYPXvAaXnH/j95+m3rgV+It7F5+/Enkq4nvcB9yrc6OCWurP359/wuyZ59Yq85Up8ioHNmyWKK84UMnvxhtwmyIYQKkS4WOJuzHu8vr35/B/w8aJJAp/tKAqlVG0ZXkNLGXQqdQeAuLz8XTbcue9n+fRBEwsciIV6RvDTZCvObwAeFJVZcIU97k/c4fuS9NUhvYjvB9wvqK91BX4m7CCscgZqAPIMD79bJ3H4sYbVLkgJFRKbUS+lc9nKbBSeJKhJQxDNPOdh2BmaijMnCNljdOv6CIilFXTFgVdVFg8KczpuJWIlA5O+yGGs7b0spoq6/4kOyUiJnSZVy3kGz8yf59hFBlqMM5pnHFkQ/mS/0zEnT9db1ucq9T1xYpjoez+eXWLXZc5uhNkZQ+onylW2iAuCoZhyl8jDOadkSADPMAVClTP7k3S4vctMykc4oPRl/wbfF3+aX5dxnkEqzdCLadpdAXznQNa68FiCtaZ6zC6ISwF+Z5fMHtD2IAQ4wjQckaDUACKeF6t2BOiQoNnRRzVkrRB4ISjbat/LtycrE2vli3Pc4eovIep9TLhNo2rywqSYUi5egn9jBm7+Pz46DtAPsSvYr76nC3H7Ptr/sfpD7wc7rXJNb/9cEVoOSWlPCU3Fw1b/ZNCXErGuySWtVXyv68uWMk4hXAWltfnCb/KQnfn7BPoxDGS+9zbs/4bf502FJ9+Luyd5R4M/sKktAoCxug9A+sucSF8Cz/Y1OG63hC4xtJgNF58USdsCErxw68lGkST9O/8xxaYwjPBz+sGh4yCVMgxCPz/wCxgV6NHYw/ZW2mawBL9ggt9R0zBENVPCqgoKIdBChBzbVqAYlbJ5nFlgYomE3sHIQ/euadZ5Tg9stOK1Ph4qZrG6GOHoDGdwQh9Uhlo1w8wkCywIGrlA1d7/usfd7uQcTaBC3LP0EgWmH8+lS4bCCnZtFkb4M5ATkeAd0j02DBWqRWgXcJ7ys+u63thr6c4RqJPT5LAhiNV8iktbh96u7/ntnd7bLmt9FesDm+kXtZ5ZzYjkLmZSwOM/O6/zKu4vOEvdX9Zzmop441Ni/OK4gi+yV4qR7KRBOEP/9xAlMAh+/BHz4boGHSYjPWRNMTiomdEDMuVEIOIvtg0OczFsaDzgiO5PPXbA77Ufh+YXM/IFwRGvf+H3OWAOTS2gd/I2V5+I/V/iaX5dcQ+uAUCPBgc1Yz8TdecHff979BL/wO/fjBhQvuAlwVzPKMuA7/4XgC/Az/VT3+/tJvAaSc7WtgqTT0FJYuE7ejFcm6y/iiMSXlix934nwdEvoPHH657E6zuZclvPL95nFJ7rFlQFAFLhjAJUiBkWLS0xin+yLsUaO3BHH3HI7XJS9lLFemshTPKHEWQWWBJSdrL69/AYKFk0N/w+XJuLbMJsvwN96AVvVRZOv1MeKEyNTGeZfKLzOxrZsNwwKcxBjoYKxY4Icwb4yj8bwjRnRMgq1QLh2iCWJQ95za1ao5sfak1CBbfGOcN7cF3bR0ujYh7SAB9UCaLaoSGiYhjZkyVnSjEycx+BXMLA1EySyQSl89mNECdiq2AtI5iV4xKDXZgkGt2zAYr3fpZ1fWBmMnRjx7OY53GE2F2yUCOnsU/bya7ecDNCB6HzF/ZymXVxjtCWDWNH210p57BPQs04N6nfgxAJTMF8T3IIf1qCgO4PHIPwQ8Lwor/ESeZnkH6syMNIKw6u4BQZMA3DKveSY+mQZoYTMDj3YCg/ByIXoe9jgg4/2rgzjuOP0Vq+BfyacWhwtelmSHpXev/JCMH0G/jzh5dc83JbJvjBV+CvpyUdgXBzPIodJsYuLXWu7Rd+4X9RQ/JJ8IML89aW1u8XhSt2MP7gx3zJ6bbLRJBPCVwopx/3vd4flHsraIYDOYyFIan59n4Y8WHyie863EegpmdazuDPw4S9wO/1KkNP0+940UdxT+p7s+/cLF13EsSCwAkIKIJBKWCtE1RYzzb8ZEspAmlqQ2g/bbuM5QUthL8ynToMCX+PImjWZDsD+GEuJomE9oE2Ajzow2qqPD+f962IDA7jgrQk4y8j4pjgo4atoXEMVOqGSTYdCpm0DxHmwwWRRZnJ4Z/teYIdXobjc/kmasfeFBXwEKtQDxgJJiwfT/JbWh221BgiXykJZwMlE3oOB29Go00Nm39EZ8UOUc90yoBVM00sSYmbzNCdjXEcg2hncrXI75HZMJSZaA3NlSrQXhoGFonte8BvUA7uWtitp6k2IMvorork3XJ26PxYJg+X3pq0yXRBB7Xz62Jdcy8Jc6jZPLO7NZ2XbimF1hIL/pSSvL802pUgvb36nUXTcw5H3pTzjBIcJktkMbW6NTj4L6kzDjE95Q4AksTawykEVbdqmjt/oKGyE9gDRYYWrjhlJd1GHzt6v+eSGn7pYVgk38Mv/OoJAHxN2ja4DLV1rx/44Yi713w/gTumRAUfBjtw127b///0w4JsLZPPx2/x+c/1H00/tTn2g1k/QUyOKpTC6T1CkN4vF0B36SfvUR+JFtmOzllYFwr3Z/QiHhPvp3peTsg7IjYGc1UR/KyzJVCehIsvLF+xjS8HD8VD7lxnWPlBp0RuKXHsOkxccAIKtJpi61qkQ5e7x7qCbgB3vhzDtoxF0bFUhozufJG/YwEPM+/bLpv3x7ETupoS3YTbubCXhFCKVoHvO6T0hh+rllMKsY1Z9Df8lDX3N/44FOxbAtLPWRCphEdBlt2o/DwHSmmm6YDnTXP02vjhxG49tHhNM6QS0G4IIeKKGR5IkviCknPaGZkDI98+PgdVLIu7BZvBDcabyy3j9LMwar5xBsdcSCcd4ThXiVP4Hm8GSbu/cTaMfeE3TfUANfrYjUuwXak9TQOHaxx3XWWMZa4r5SVjh0Rps7NlnvuL9xfcp/o8fhs9ieJb0m6+nzt8oQS+5bzPPxdUxplsJGON1CBwmMRoodUjCTAUDjU6wRozYadKNO78zPHJarfvtRDsJ5jLhYfEW41KDGos5izOPRJESPguCkfE2AI/k57L+B4GCI6g7tm/wZdKFfz5HdW70TpAGEC9n59w+tHMhczgQbfdPXx++GH4FbBvf27tX/j9n9GLWH8WD2Ejquf/KT5xFYvdapyqmpsLs5IysqdktIt9AD9urn6qlRAPmNC2kDORI4aDe6gra3djgoJl27aMaXxWOGk3NcPAG9am8NF+kVEXpIOcNnQY33LuiHTONShc3Yhcs6USQoU4ogVEypoKFDYfS2oZ2OXbBmDOVbXAkza0yxgL/DbFNIwjfLGO4GXychtfcOggcPrVdC8gMY2AWahGuf3+MBG++4ng9NVrA1ZZ2y7ZgDqoySHUOoIfc0czSxaUYu4hEdPIhJpLJox8zM8BOZ6SYSclj0NijOLNMNx8T7W6PN8fCgxgEHtbeiqbkJyovUyMabv3GvGgVG2mrlrOrtraljy3b/xllYs/PHguQ6d7ski0jUxVZLtBp2pYg7jlc8zSDc/v6TfVB460pjtHIcaOpH3yqKdQ4LeN+erYWA4/FpzMfud93KrUEO0TV+Aof/xepNvo/ex1JPDFZRmHJM9uMSSMR6Ct1xalvowMhka9TTDHhoQz/BI/H9iwx9URGVSE/Dyr51Q7LJt98xO582oKoboQbEDJpAoUIWqwrz0mRqs/5QKdfkJSImyVmdRW6W86LaVdKHZ83nT4GOOswHXwc/oV+HHOGjmbXZhdSqpIcWfeHt0/4Rf+u/dbCX6tqNT2JaFthYB9n4BbZZ3jHn5XxhrMufmBBAkgEDy0eg87Fg9tN8KsTsU5d8um4AdMNpdXgR9W21A8HFHMCtHdW5hFPiZOVIm9+XyaCxngdPD5iX62Fimvu7l2PQuxbchfIQCi4hzHc1kyrXXiluPzOYK3BR+2GKt8v7I8q4rgV+RIc1AzraipaIBIrUfLTC8Gi4VjMqb03O8X+hd4ivqeN+Caw0Tva8wRaqzd0clvW5ed+IWfcc0B9DmHq8Ew6R5KkuwIVwLVnq3C5eCgXpEstIP3zYv53l3mjAimDfCaiX8uuccjtJaGEz1GWzpcek7M0MgkixCo1vQnkiPPEWdLaKvuLuu4Kvo7Uvn7MevsMONzTVqgfOhZI5VpBMF3TNaMBD/oZmuTcIbCBg2qBVSNCHioZ9nDYnBwfXeO4JvpLE0Q4MSwtI0vCSJXr3p9Dv1PuI/MDVFmzLJsj20ZXB5NuHR3lgmQDcGIzHu4Qe4+sQuh8ju+Pyhe7a/g6DHtNUtwApkm464G1fkr7buDOZKpd94kAuFLotb42qbgUJUOydoO6drH5GkrpBwcA3rGRH4/xzMbxbQNmtibmFuwSRglpuPzAfMafpYOvJOfgWdxPoHTXsMMNxo8Ylq392Jr2zFR9fmFn2qXfz8q+AEsVXpW7bZs/3Myk3vndnPwHl9131+le8LmGfDb67L327rx+XxG8uFSxQ9KKYxeHmRvZxhcD+zOIgRHVdW9h+E5wmjV+97uzfvdXCWGAc0rWEwkHgUsrOaZdOIVxZOO47gI4WbkBCNLA7ag8c7t2sjY+Gcpj5a8Cm0FA2qCn3MbpO/2GygF6WUZR2ANcRwo+I+jeb+hse9Jj7nz5vN5F/tgU1aE0zHBmQqEh2p8Im6R4Oe+8GO1qSc8XR8HhA3zpgrzF7fkuTSBTDhiBps3vI2YJwP084RRKpYOCBD7gz+n+6sPFE4EylDOJaWAZ2SdEIMPOwLT93k0aJBhR2CoH/Mkb2AJW3nYsgzhhC9xb5e8MAr6MTsj+I3naOCuBoG3QtAllBGY4EhJe41eNlhGA359ivmKXUd7BYjcZcbJdlY4DK/6MqZPaYSFYDpPpFjSn9D3uYttldLormweOAmfCyvRSYFNAiYVGID6xOCKchnbm4mGqH9uRHh7UnxMfPfOrgOofYntO5d+IgExK8TPlyRns/KgiYuxDq7n3qNBw+JdKRt27a1kxg3PDm6gEvDDzlzBEGKaxIRvOb7/Xlt8s9z78z4gpPzCD2Jc8pajHkYe0+6sBvo25OT9hd/2H/Cr/sDvfuo/HpmY6Z6GUhcoQmC5TEhtkZ/XfvWHv3qxIGw855k2bRv8BQl/ew/4TRi9YHrvQjvjWI2vJ078rvR+tHhoLm2LX9Jhiv91sVTaLU8VaK7rtuDsA/4qLNvHDqlgW5WWRPwI9e8HvJZDpf7AD+bHgnySioki3kOYHpR9PG0fmiRf7zc8/wUKo715fd5KlewHfIcRAH7sGgEVyrEOXGYH+PU4/R4Gp56ZzDHhAiaTj0PcA9nSnEjy15VEzA9hGIx2DKmAfkfCFgJDrnaNoa65an8uOlyXTlBmC0QsrJhu8FkY9j39urPLVvfZ9CN8JdqqI+BRqjwYIUTzOrsmnDPdVq5MB51PpjaMlcX8aRJhMgt89bMUfxJZeyZ9vU81I4OXDlYcI5DImt3VWH30cSERxW7D0/cnGj8uz7ievucHTV1yV7XLs2fy0uLq+1zdp18vAD/EWWP77vedYRa9W8PB0f7BX3iEIiDKKcJs1K0qvWkuKuuJ1Zw6x6aIbmW4aUzuHng65w2ihYzfYa6JPh3FJ5h3Jsdl2dLzFBhDFDYijj/GGPA8m4I/NzfOVZ8nuVLIWwaA4BDkBuNaYrCXA9ETI8xqTKFqfwaf5MNSXCf+cfpVy1LgR7KYnyVhVf6bqUfb4NZw9TuoeZbR2F2XtQzBbwf8lhmr8cvBTUZsG77FxDOg4rME/Jm935WYi4locQbMHe9RUpXiE5qivdiyWoWLiqR5vZYV/AIEZO04/5alwO+E/H+D32/+L/AVWn2o2rYauyI4RskhwiaITIPanRM1+Jt8eByTyHkcx8/r6q9c0Pf5NOpRqKyUfjQdx16m9cyIqnvGRZof+OH0e8nJHx6cHg92WGBwtceJnDOjXAdGnsuiGYZhFsPlnfJgPfUWps6iNtsa01obtq5f7Z/VFvItTPe8tR5/HaFPCTPf8OPwpsLMU1392EuELxb8YWmKWIQI+JkzDeXppkkbQS3NsFYwJWgFk0zdm3lGzJ4y2P194xOxPwzTrhitD+DDgUV8b5qpNjXZTpxbNhKmAvr5PKlZPFJ018r2MoKJy9YuT9035PNl8lI9u6KWQHwXiNDAn748sgmtgTeZC8xBWWWL4O+BlYNwLg0D2jfr1AvZsh2UD5Liqb8DT0EMl7v2vD9E3ie2+jtrDMVVu2DtpFmKyyK4fI7QGt9juKMY4gpGEaSs+by4dk3TVu/Xs8vrtuWGnJ5pfOebMicEQ1JbgkxbjaOq2j+jl+0/zjXC4gn4bRQzSuH0f7qOIrmCAJvWdGS+2+/G4WqBX0CDsuza/WVnCnQjwREsD7ZA/p3weS6LByw6tXYbaCz7bUu2933mvd/73lHxqYtBEtakcC/q/QGDCJ7Jq4roccuZYEwD3WoQy9LFQGfp/A/4ib/wayulAL9Ce4X/MgpBU/KmyrYUUy0+AX6uhV348/nk/cXgkYDCs8HGmLjYNZ18vEQxom5bOsbmrcoYkv/0fi80liWDGS2U8sJDoUlrEXguYCsBVe6DseGcpSH1hUM6FsKNtgfyy+HjvIp1/j38LpgkKAaTJ0O7WO0z7GzzIwhauTXjuCwnFmjX4PuE0f6S7+x5Ac0EcTn92Y3Rgv7QNFXp8yI2iGQpL88T+mfNMBOrIYeDgJUo2KwBU07UezYzgYlLWVZ2sA2oIUaK23ZKmN5otOD4VcvTeoVw08zy0lbnOPTeXGicY1d1xaaiJy38LjB/kSC1mmPfkaRhgvdGYs0P59RHcZtwbnVhTsO6CiuCGF7dObyey3NwsNQHZQZDl1/LTEPpQbgUMdmThvnJNLTgD+5hLe8pOezYtZTnQtbMNFukaBRXiNpoGz4v7kQjqmccnmeKWyspI9QIzPEOEgYSm2r+om0cw/+BX7GR+GLv9qCII+Zl/zC1Kcj7+0y7kXEfudwit9jjDgZ33PrqObv6vSfOtaXEFLfjxgJ3dhvK6GU2lO1XG37HAO4lfhYm1JrW7jj9DPnG6sIdmMp0NcX2m5SIRRFNPAu04P+2qbi1dPqFL/aE+Hv4BYLfeftnEPtTBPUHgCh2LUkKtUHgeuxSKzQ03Z7z4fNukORa18iXRl/Ib8dPzn2Fhqr3LC8Z78kXfg0mYkQM9NOxBzYpCU8gRUZQYMFI1jTMsFk4MSTZ8ItbDVtUZLiuESBMRHAk6ie+CYhTArUQF43hJBHlyGJQYvaIR6POTHfjssyG5he+N2d+VtsSC/6YEmsqmb/+7J66Z8hgZCXUoVHGmDzr+6ZCPtjkSQZqXL6DvOXhJWPJyCRrEimVh5s9ygIgUizbiVkNu/SYlob8O3ePG0mpPOOCo4+2GahormtZntQ86t6oR5Y7Q8z3DAOZy3jf+PpRG+8vm+Xe6/57JgTwYAWEjqtzqwgYObxytby+XifB+DL7utFnnJGot47y3AyVkwRVCns/Ph37MEbkn+zaD2c0ZKJ+R4YLNxH6KPPh85rbWVTnkp7dzOYsKeXcm4NQiEt/51xsWH3hgq3G8SG2v3u/fzd3VbVE2suPVRu26ovIL0qr+5Ofp1d4+SEKadegqhhL8Atg15LiIdAFiCPwuvZAlsWwArhPPw/Op6HonS+mHSnEfB+shpjRamf4PhU9woEMiKvnaVx+0ISlFrYPtPsTTsRuhOKrivnb+omfo8+pW1lB8BvLiynwu9FM3meF8ukJ7NpPZq6Wd3wIDI/5frw+7+OmYtchAHzEraJvEdsifMJ072XKv5NPSFoaMHQPv4NLKg4np7omty18fS12Uo1Mr+cwzEGsSXrWG9tI2wJxK3gbCdXnmtR9waHR85IpqJ7RAEJooX2kMIRatkF9Q/pwGydQ2Otxcp2afONPr5FsPRg1e93QZ0jSWNHdyhiM8VncacA41bFyzAyrDftPeqbmOEMac5ekTjAKm56Jh5Z2s/c2X8NJ6DPkKceIsthbZIQ8/TWAu4vqFquHrngXovVL0yTg8JOT7P1+1V44yAO9h8qhIaNefIuxioEj67qug7ucFSF1aD5ez0x7d1KcwGq1JE2a4m1tJPyGbydp5IpKqjxdeOz84MMAq+YDwXXDAtvcEl6AYfhEeUDmgH9T83qmXI1piQ1WEkdDvDOEt933ZGPKsK8cZNX4DAHwU/fiIZDR4PJ7/FXVknGutalrf1rDf9amxZLwC8RqthSUQesAZlDm4PTbOdkVT/WPMwct4snsxe2gbIP1glEu4GdubZ2iiCMYbXmL3u89XNphu4g9G2I0YRvEsWqINCUGoLaNur8FlZUQoEWSjXEUBX3iz8EHNjb9NbGMXsrpF5QT65cXQzMYfpAKCfDrkXRu2HN+wNL+8A2CZ4mOja9VmYO03OV8lmyrGgObTOP7Jn57PwX7MBmEpOrHHnU4kOZ1MJjvwiYJTGvAb3i9huczhyGyJllkicA/Hm6/A4U84L/fuYv1q7vUoYKBG6gD+lKWOSVWTwg2KAp1pECDjCDhuStln/jOuvjNjUZxSbae/hzPBdLVs9o6kM9x/NUyF+qa9oBAIahcuL2DRgWxEI276WkgV4MPNs+srnf0g7oXsT09fH7G4YzUFN5/SKGVLTHnPmMkCtm27LpqeXa3ca8JQR47XAhh3Zho/uKCY0cAQ/vqrxOTcCxksOedV/giresgrsupB0spMimHhmgthgSmP3bt2PiB98+kNA7sDHzXcdsiUr57PHAhv5qDroG9t0MXjZCG0kNKFiRYHdPRdM9ntaVnHs+4JPxR0yE5R+tHVGvIB7CMVrcrVgiPahzDQ2ztDb82tMsNvz8n2l2pdtX2qIgI1BYE3qj7/fhbtlYCVtITWdBcPcGv7jntToktUNg6+7Xj2AsXNLcBWwqsnU0ZMJLigR6FdX3Q3u/9Hi7ubjIdpbT0+jwX8Cpi9dPV4YyG+SYMK6ssyDcFmc2/vd+fD8J/w48OSPq1TcDgBCWLAAOtPw48iyxCdpiHlBWGNudxwPjR0NHXk/LwkFLU2yIt5HcIk5Jw438ES80zrpN7P3iAD+Fhr44ElRAwGcbeQe4Tm4cxPWNiKa0srs5R6YnCEyFiMZ2neDxgNIjGD0TxIDyyrk1wFsG6yoWZYUvp5wcyamn60j27pWPGPazeQQTku+9+uZ09WA3YxZ3jGGcZxNkuGMM0ykxOSpkoJ7ahjSLsZEKGd/7OmcGuRXpYYHh57NT6eQxwsWDZ93pmfZ+3arCXcfHZUSSZk0fjvwKMeYlm38H21cVKXS7dc7nRZ1WQR13E2shnSabnF/hbkiUGBlovzp22fw8yM7sCfN5XKDFceKCYlKC0GA+Vdyjwo70XxXoXGEopyL0+EFlbFe969wiA3/AqjPuDX/KswAaVSCclAHJPtWdzLiigugxuQzR0+tHk8xtEZHdTenv1hV83jkEFrICwiXuo0P5r5kI0EIAubMvWPio0gI/Hv6rP+wj8HoLbVgnsRqFxwPk2fIbr2j3iPS5IOWkzQdhBfE3ALPP/0XUtWpKi2FZF0URIBEWiVETw///xrn0wIrNq+saaR09XTnVlRmzPaz98aT5ZERyVxvpH80BmEwpyW5r9Cn11t4fVLfnM49IeP/rabQOjg5afK+DHwclymbviSvBUtd/oCwNtPh/4kcY3fOAnQ2uh5GMUuAH44bm5S14xUfGtGbZpbC6BTKPzXKj3aiGtY14wPl4a6h+4dCuxnMuBi3mg2PjwXnl76mwNuJ8DnCU4csEq1hu4y/R9JyasehKlh/iXl6/XNsUXdun0feW84eTnrbHKD2BMUeR3q2jhYkPo7GG6s+CP6hrwFxnf8MfCevdo2Tqyh9y5c158dYG/Mak7NVuySvfwL8rCMOwPGZju+46PKxP3cWjFoEJm/KaoHnZCtk7ChXYXnC9YkWaDxctsb5tivUY8pngSrOsf0llewWC58bg9bjHlvK7zvI6FB2N5yOR61YXuOHioXEKmnjkPb3Jk4L3cHr+RBx3o9QLJkSNgIXvvhzeR1hSrxgCihw/uWXiWnac1eweH7IBqCK1Ree/xmGzb/pjqkw55y3L0Y0MeMsjNZaoQnAl+GzyumzSu09pkYxboZShYBFJmy5cHfiHIoWxRqvGah0byet6GUG2gP/5g722HAvhtQ7WBaugcvnAo5fFFhLQHfM1PtcTtTFmP7ecB8THBT+9Me46xkCw5sYy1CLO+AzIW9EM6a5FkTMHnvwVHqVW7Dt5O33+mW0nfHjv82do2IzbuGonoUuSz5H3dEPxm+vNwlyMFKLqt2D/T1mV49jRD+athHf6qfoi2fPAHBxhLDzlOJFBQrpduMUMYTindurlpnuMm+qU7z/KBU0qAA5JdmuqJkn/b/dC1OPalraqPPeUntAauE+dhli5wJrwMA4zTOeUAmX3pUPS/vr7wsc/wPni9Xl8yzhN/rGWp+Nn7IAYfg7262FFxBXbwcHbFZfFgeah4aQsTHk3jeF24DFHOh8rrxSjqngkH6QyizVv8cLPaE7pPLaIzPnNH2FNW7Mch0E/Mjilzk3KXJ8Pw9jJ/h86wJ7KtZZl1C8+uwO++4zyvFFzEehg5sp4UXXldE7Si+3Ejq66nh+qaKAFYWynTSYWPOifynuo1CFXnfVvxMj+pEgH4e2RHr3QJ+AWCzUdUTk4/cTSfMvCalKa0YTfeL/tSboBEBMUGBm8/Edfatm/7eupdBwlM/zWuAFnTuByvaafKoNjSbw3xqbarmZptW5aTQqDaJ/u2NbttzUBPfjSfIQzVMEJms3Feg+Yzz8Mw/Ex0gB+VQFnghw2po0fzA89f58FmnTFwkcyV7KS19bTWCre9pz99qX7HoN5RSqQl4iuVPwhyAtnsmh2bT5Pa+9dLiaulhKPP4QGbndNYxdatIQbVSDQqrFo2KUOBX1GrwLcIeTbOrU2RauCFo6MkKcTzisPQjD+bTxIZlPrIg2x1WyKHH/idRLWtxDlsY+OmueGxcX3pOyHN6FOKKa/jVc9j3Vviri2iFscJ+IUHfp623yaQebzpTyQqscAMwqvBCSJ/7a7jfCnEtPJyMiBe4pWzrDgaUY93xKpb+xsGXE4G68nQVwzBcWcwd6EydbtwVVl/Qjg0r6MLAZo7FEAzbc3F4JW6Cw5eFmFMiWu+RhYL/LJgXcpoTIXhsOo0OcjAZmNxk8Z3lOC+Ymg3eXM44tLkgAcSQ/NhaPNi03zh8q61E+iKGdvJ3WltxgQdhIKx/H3fNL2/XWMkzxDLBrrrHOBlYg2qW21PnJpjhoz/uHc6PoADG+7XK4Q7wE2ci8dQ3gF/lOnmyQG70HPxv1tzgIpCTPryU2b0Rah9VWiXczn7+gsSj/PsEd3cbBEDbyvYNBEpuGU9Vg6iT2tar4lv7Oz7HfTOEvCKL7YtqfueEI4QhmtsALnRuXoe5rkJYfiPu9+2rlAirVsIazNU1X/dBmFBvz1Meni6a3K9bEH4LdXvbo0+wsZJ72cIV3x0ty5pZo/VEqfZ73ApFTe4nEUS1yVaBb2ff87u5fBg1GEwiKL7pHXC9oLM6EWMarx3JbyBbwV+G18/PhkbrTYHdODP31j/bj6f+KkCv6FoiEFuo8ODwcGODbwXw9hsY8OyNM2rP/VT+nokJu4tz3G88lzDBzLws653wA+4s6X2CcHZF267+Az0PZrXTjIGIWQIlekWqlvF/8cU8IGOhgRxcoSls0OEyXXQKH7aDp458LCgvxRDBT9upKy3Cw6S3SFy9TBU4A8xQiVIBOe2NdPUNBej5jNzY7oFBrdKswtlfC3wY44MzlqRvc9C4VMtw8S0vVNB32Rv6yZHtyjBQPyFpQz5hXsuAT+9oqLS0sViI9N1ROJU+rU2iR322NVdHYcGW6aUPry4pG8D64Ku2P53uccUqnfN2K1uc12Ig4DVPQma8Z37F9m+eOYfyztGWgbDSW6Kcf+a8KjyhzEtomofFSd8ByjnndEmDNVvKffZHuZY4DP1U70iBhb3KM3qvtD9hdiSWM4+jddap8H1/cn6s1zaDdkHEfzkg78wVNu1bXPTDCNlsV9bkNX/c3bfhrAW+AVajv7Pi3q9n1940WCOAfywd/+nx+bz0Ac2qFuzuZwgUxuj1xrzr6W9XLsj8QMnBbOtoIbWNFCmdTwhePT2mGj287YtN3nFMLM2RLEex6vhLyAHNbsZ57ihNjvphgz4bU3I48+4Svw67wtvfONylAPNzU/z6cCbKCsaHiTgh9mvkM6W4EF8GfqebeM2Zuwa2GZOYpXsJY0QNRDszDnXf/rz7OTZ/8AP9Q5vsOcCsPOlDzX9ifsfZx49coWPGZof09F1DZRDsk3sswzRhbfBxIsoZxaaw1vBHs2DcmQpfN1xJ6tg2kLEwWsXw4M/HNbnOcPY2yMbCi1mQ/MfKKKwQxfOvBvQkQiZOEgSxQgtXGK3E0FWrmaWCRjg82tiVuSJJmwUQqjkYb/SHQRAg9WLFtd1kW+2zwyLlAd9bm2aWey6hSkoHFzAlH9K3y0HTt/AQYPf0oXAcMno2MX0frNDH5pN8LlvQZxRdxGBhPsmLQP3Je3IGzwLjOCUqJjgQD1f3ttjWQ5zLCdaT3OIHuBj3IGMy3jZ0r9tzjHL0Vm3/xqRRYLkl3YXNdtb5OGyzXW4NVxXquOAdsgBfkXyQNmRUJ5QZHIx5Ym5GuZ1G2aC31YFXjX/X/Wr0IF6QPA/IXqtsAmZ56f7fMEZCYIE76n5DHcHqcIB/le1YSoi0TUZDVplw00hu0KU1YvJ6cq5TjnJwHk+j2JA8axerC9sA1XgJ6HqAwTHbUPF4vQtjBcx4mSTAy0+eXbQ33664/URSj1oXH/DT5LzPx6ZeAMJftio37aQzqS35znIvudjvDL1omY7yAqz1TuSbo+bjm5m7qG+Iep7j0Xt3rZF7MsFwmMDh+ZFUJPj771fPPJXAp6N3dvV1yx4AOCpTQ/xQL542NxUleevh24EVb1Vh7TCga6AkzuylHFHRMQk4HeUfI888EfOmpA7cQc4Ouq2ZWma4oO/3eHEvghwzHDDM2QR06MfNUR3oYRsz3Lwrr4UuKjHoZARL9KELUaQl7jtnTO+g9sjRR6Xg/y2uUZBc3t3HIcEJoG+rZknkGEwRtlbi3FNghpXbZPD13bHAQtCiusDtZeBhJogWkKTe5PwIZArRrm9U3PAyVHhxggPDRLdLMhjNU3xuuZpTMaTKt2cC8Y/eBpm2mpSuM1zUq1MEfftGNHR+cCm54LTBcreLuqL7QoZpIZO72c/jgi0T6fgpfph87kvUAWUqwOp2zFfBMBv2GaSMpGx33/BTyKuj+AXVgQ+/i/nGil8W4NZ5wM/b+4Drk7a3l+ofno3ujV5zRViuBMSQjjyTEowp/Z7i3y/lks8VERC7+fEeDmXrkzuZ1oXxQMoc8dOcCT4bQPVvlL+6PiH9c844+pQbBwzNf6ZDI2xziO9N0bVvH72Rr/hV8yPuSsneo/Zb6emcy+kM++XM/B+bK419/25hK5wrrCgTfDEtLg0HPtVo/IFokOQ/GPB5pM4ehLWBjL4nlR8cPq2B7lCUoZmgD5gAfkNPkj4QRCpkPZEmAw3uVHjGUu8ioUHkZVgblhFHkZK5G5hSA5BZDIHJ+Cw8F9gjqOGwbwmXXCEx/ynaJy2IoOArQl/dIzO3BawwGo3A+JAoEG4fc1Y770VwhRuy/vrMIIdCugTPCH38vakjC0F8HPgk3mB7W3gRABwo2tSS0Hmir4wryk9v6tjxyno2EDoKxRp4pZxdK5gFRcFWgu6QQXXgyK9xT/6Lup3GC61tutAJcKJnRyrrvrK15UsPEPh2OY9ya2UYA63RYT9ubcWnkNOguMd3u0CQshPDtgO7vs8ix7ReCDd9f0p+mlcm3TlU5Tqp4xCpjjcqni5a8itHBpCGOZVAn7zim9JVv8P/DYZ1gd+Yf3P/pQibaGmo5W/a+E6uhRT+S+o9Czg5xoIjpA3SaQbDx4wFX3tKVcdq5dWHZ5zJBfx7SLFQ9zfer/SfHoadg91iCYU5txIrwT9Osa6Fd3nujVUDAE/SWa2dPOUyMTFAILgsfL/w5dvBD/6XrgvN/fiPS69JP7Yvp+CbsrnHg6TYuDNeEUI1tHVwbikRXpITIL544YpJKvxNi1+J/jt9PwsIxzRCxjcj7no8cw/jPUYKgBA1JavOvVkiVAtBq7nJk+mM3haOv4qtIEXgh6uMvnd9wEelclAn/IaTE/mntAtSsrtunB0XZDH7k327XsDOqq7ktYy3OjVzbZtdHT6c1CBHXvOlDOrlWLm1q33mR184j70tUl9wZyirNJywrRFqo6lDShdVPu+GLBdAFr+uZY7h3oMcw2is4wbOae17e2MGnEFER+zpWww99HOJXTlHPA2hEejgOu7gSRs33mHpSasJzCvSUnwu2/O3cvLAHR3ZO0I4VDtXBxrXA9E5+1hlsWaklAIIgDdH1z/+yVQUvlCwx+4gvh7cBdqrRLTLJzoFfAneugEpvlKKaOCluqHLf9+sqM0n+U4Rk96sOPWQY6Evv8XftsHfnLd/vMraPeyDtUwA8kzVT9Yfx062AK/+ziNPtC2XvMMMhEJLiw1n4f1h39YL7R68XKjJN3CJUwXw+HBH6X6HcHAPP0w6sil+g3UVV7XiFBKlD+aRccNeEN8Q6Y69rooxQ2fR55SfoTwBX9v+JXqB9vVcpcIBD+DlSfO7nTkOc+wt2xK23plehCey1JsKHbGfJPau6Ok1/JrPXlBAn4dF7/fUCLL9yX0DzZp1h4Lzg94yE71NCXvUj1eyL8UjE2IcuiqgfPUY5ThFB8Xy+SHkI4A7lWLARtiZyGdcOWFNhU2DEWOcXRJPJDCv685xomHxPShDEMHM5KyFcov0McFQlthgAlhifB8MlYK7h3WDZAYPLL+8ByrqwqWcU9B1Mfh+TQxe2v4mxjo4hUx1RgrfqkSNDTt16a56Pc72vowaRzLtaG0qTaH7ihfTRtphiAQs1PweJbB4fq+75WHOuGx0yvC9yBR+wDAkF8QVBzHYWCxwzwIMc1czzFNl6DhYDnMOytbMRye+Ad3750X+A3Ueu54TpJRiIY8wvLLoV4KVeof7ccSYh2QokuG8jtGkQPOxPy5O2wXClWdqiqNcrjmcUBg3f8Pv6HAb1iH6m8+6PuvxnlEh1pVA939Xi35zh42HA/89Gm0WTP9FEqesx+GMvu1oFxT9Susl0OaonOlhqQ92IXZ77YdwU97fE+gBh95RYmEaJhQdME7XlL3Cfg12Lg4xOlS37ldcXv4Zth18C2m8Smb4zpCJT89er9nVQYyP7jzfIfz0ikMGdCr85RmF6/XdV09Ltrm/c7BpMBvF7OHN7faPx6r+E8TKt4XW2VD+Tr9V48Ex16Q0bpS++HhhIAEzL7/nhKWU/XXXHPJ6WKM4mkcf01CBip88ZUzyds8Yj13DJCYiMGvUSw78bbXEkIgvWUo33cXutQ+thL4jziPcwqRSC8ej6Uy/ynBfWeOo9vJ7cJqergEPxlrhLcgOx7WBwqLQC+OzSriVX1KMQ+BkgGw4JnAcUEepocLEmogrGKgFj4OLx2IL5YUGPQHOq5axHVVv+mjmqPylbfDsY/ztX54bWg/tRW+83fAQX2nSGvCn8Tep5xWIzSmcCgA94UFNqe6Hud63GK6RIHfLvzDurOPGQW6lJzfgSzAHyfay2J8MOXZaqHt2kccNDA4GQ78Mc76r+mKiRnAD6Sz4nbWmtYVysc61xcGoHlO4zjIax4qCB/kf8KvQfMZ/obfL0nEGiPgV490kK8G+hV3oA+wlCdGd78Odz9Y7CDeD8vO29pjGAh+Bk16+8N66Z6IlfuxG2wZzX72fmY/Dy8Zmv1WDEPbMFwEIij3KTUMRWwcsUHcghzWqyEr8SsVvmcROONxDVtbskkYL8DvaT4L/OjyF8j6v9C7W0PMIXWe3Ispu9zCj9YbVj7IencgzY81MZkKSRuLMqjez7OrHL2feDNpAUCKF8HEw6nT/lzscvbwdEGk4VxPV4xzfUlyByr7tt5sE8grdHJ44fdC8YP7rEf2LTzT+I7il1j760OKlTIgOEhpFmf2p0F8fhVN+wx1H/Jib8NK/YNSwpuly9lT8qY6tHAh1MILRslG2EnxV+QBZyRA7yD2u5mmokUr11ytzTT1dJbw2K4pbZ3LxEELBX1qXZOFO9SuNC6C45MneOyCEXHNOp4XvH9sb//XfPeA+O8mBwEQ9zLiGMrtwWVYf4OmF3mOtwcjF47GkGTV6BymZoM3OPi6FADa+8J5RQKvILlX/8+rSMRoAMVA3y14uNX1GOFmMdef+udZn9N1Oc9I4gcTMqLL0FU2hGGsr5V2DzMkj5vM2LvgpLBhr/K/8Ivwg1kbgl/4H/iV6kfw+xwuzIE7+65tgZ+4O6xeKN4P/YYvKX9mQDiKN0bfmOeE2Fsj95ZC0QvyYDdIZz4cHvSz+bRke3QU+G2/p7+tlD9iqMYgA0xkw1BDeMv5WD9RNuS6+3DKCIHUL4+ofgQ/94TecIIf7WLZI7YF/JbA61eMF6O88ZNMpBHFhacdzmS9MaotCzLDDUIUzhNKOPHpZejhio6lF+WYoW8hFvSd/Smm+rogD315PFAkY6EXiwxLL5yMYL3IoYTfPptxaLjkKcHW99JLuFGLp3lTH19dMMQyH2RIqchiY8zvQoId6Mw0mAXBGreN5lm/+M6nEIwiIpnaeQgT8/hJPA0nzv4emfPdshyL7cDzzTlUj+s72mKt9mW5wTTgucd1GpOfIToBHSJ0aqJAZphgOs3rmp697JmAEHqw5dx1jrH2s9z5XRu1Yti+dCx4JJBnPBssdLeOI/KBvPeZYK+AG0wYskFmJp+u9YqXSxfkkhMrIishbPt0Mb+AR6N6IcKIEjVAAUFUBhcEvjVjfTVY8621IJNHdjLfyzxPznOCnzXW0NhiqfkMa70W2tFc/8lxRqbqHMtFotmav1W2+G+wPUOIyIxeh+Ejcfi9AEXzuQ0/Z0ODCNLz6DRMUAvrBbq8A2cDjMj0OARPSlmgQRH8drGfnJdUBR8+dOiD4IdLhkCOZTm7W8S2srVQxeV20SrzauDiQqKHZtxgblYF6XgzT6hmcd6ArO31jhJ+sz85coDnuZ4LlZXg99hQbCV2jEwnTDEOWJaQ0ytf4qRmRxf09dN0TRcaGrA3ElHQsC15pO9nH1wvCtPTG4wwVAeFKcXPk/MXikxf11c9TxCqxXWes2ciwBQBg2N4lQ8DSDHb6yWZYU/xY+zFAtshoEGAuv7lZv3rw7ozMXSC6F5QLOXjNwCZy7dS0iXag8D+U7KuY47oiqa1DHJcCPGsDxJ5kc7xOEeIBw6Pu0CHCR5WBmQwJmWaxgoae90u5iZPKQwQSt+5OITREy022yzu1tiapXGNsexu2kVc14uTMOrOGfHWH+hh90oxBSUtUOuyfTGOtbfm2OpS+cvIe/DkxYsXrDqqDZx10wszwf8JwWOkSoIvBkZ38dBeFXZj5ADCHq4RWVMg/o5Ip6F7LHRPVl+rc1/r4GDbmmuGzsycJ2fSTfUUCH57Mbp+bz5DuGg0AvhqHlZUrTDQWSEE/nMY+4FWgV+zEvyaX+D8C37r8IszY44bllWt8brc/SCBgNq2e/ZxofIdbghl9QJqWUvs3JJw1GKkMt1hFkwzsJimcQOsF7R2VDA84Nc8JJY00+WD0EWDXoSKat0C7UHXGYdhN5PRUkSnml+x2ZCB/uEAOTeVM/+a+Y8iHj44Em5AELCT05mCwjvF5OQeDInatdVaTOgNhnW9kuHNOpWxj7IgCv4YyhX8JOGnxWVhVQjqPZW+e4HF39EeZqpntEZQ8oFBhFBU79kQyA0dXRFnPOOZHrdq4KIQXoJ5qTvsTBp2K/XkqEDxg5Bgq3+8INTe014DVSFe2POXY0BK43zNzMPSI0HgB/xhZQXLJBW8M9b0IGyh8nEOwwmYN7zo52q9NUvnbecP8oDyHpEL9FtWFaqxQr4epPiH0YfS5jSOcQeY5HWY2a2ETeg/nr7THvoQU0TWLZpQ9utJYlh8WB7j2rDnG7PquOEReyLez5KX/b1xsF5A4CzOgkQbgpvGzb4Ez9O6XpG/coqv6/US7UkeN8I+yxfK4nuPIMicoMceZglcP5blRIouOBYwwmYuDmBe91aU1Hd24g3+/v7i4fGX2HfkKx1GgRk7lqmvrr9kFVAmBhL+rUg+qOR/wM+tRMheh+H1ht8/vSfgh/XM5+/ywyt9QKajy+yHI4m2x30sS2c9Zu/leFjC9rir+6bUq4f1oigzhfj4bWHUFfgJkM5Ad8H/svYwZCmB7SdO700zkg/pS3qMbQFsgQD1bRzH2kkv5znF8UrX+H5FQu94XSlFop7RNx8/hdGROovgVwIRwbzefcjTZILx9lyAPq/br29GynQELWC1ArF/uzNqVQr8zDPscYknMHu/aPFyM/iXY/pS6DzpVdepucZacCZ49i88gPkLu5sXtA94wUGWofhp7wW/LQQzu9eK5EJava8q+DZztj8lEDfwVwivmA4NikuJw0xpHCdOdp+ptJ8CGhGudeuxcul8j93EEQLOQej1r3nKVyJLYeOLGMH4JSCbvcojlKHjfOVMFRB6dKMNQ90CgdoZDp2fHWFDbyclQDETj701zvPnlHx4oXZ8sjqNi3FcH3dntDprLL9mcHuHYveG+ceNLtU6jrFvc6V5ZP0LJznUw1dPu5Frmnrx8jznV4qJQsSUEuYDv2fhyUq8KanfDRU/qKr6XHzlWhgyCZ8RDEJ0fMtgAUrtJ/viUgRwPhdsauHqo0xLxHQkFNf1LNEiyG0ElTqMcLUN/4k/wC8U+DWf6vfvimaGGP5ncETKO9rNO5Davb87dIvQcSF7u6Pdl6LoK5yLiFgN+KFI7Go392+xUavgdIZKSZxPWBvBdRpBmuNWUtHBPLtgmyDda4PDEhppcDxJX7u5fF0Q4oLsFuMVcxzp4jAXS1C4f+JF7AHYgn7g96LutASao4PEs2APYfrqA7ee0Ge9bpPYNVO7YmJNhrGTSr+tKkFEak/4cwAS1LumaCmKrRnxaMLEFGxV+r6v0cPCNj5GZIF8QVqHCQbGlIgUA/qSe8GaFGfbMvlVPAcVWgSpUvED+q6Hg+5I/AgMOvs+N7SHkYg9p8BLx8xDg8HKfxb63hvSt5vEnVRa5eDDZA7TP0Nfs+GuhSe4e03CW6Rh+gM2G74LpBroqL8a5ynNMeaqgnhPCAMZI+fetNpm5rDgYeOWcl7naRzf5GpUbKxUzhRfjPRbBWLEGCzu6g91ELqJ4mVhyVfjBcL3LSjKBQe2nBI62IKkl+97z2HlBmMmMpIT01dxIExT1BrEif4DP7prUPJ7kEUrIXhpPelJ2tPOy5O/pWBpFKRPhe5BUP7veXrGKi5gTg6LCkz1qH4tPc7dfDVQqUjUuwK/YaxRvwC/+l9kgZD8hl8z/Cjcm9+eMBj9flFmLPoB2CMBWf377mfJhuKwtK439r6bu1xsFZlNnKwl1guL6rfiQe8Tnd1BHgX8kKWL+HXAby3sTRr+4hYjms/GgVzgyA+YPuVNjPO0gWUSJB8cxEdUP4gsR0MjCZTquh6bcR3jrwgW+q+dqt9OLtMI0WBMnAHUF1Vq34SDssHJ2zSJsZPuy1Vlqe05F+APvE+G4kVp5chRxb8Mp1REwA8BWjakmjTar9crC2Id0p6GWtGeDbF6xZhfVXhRfMg2PJPfbSrY2b8MfOUYVbNpfDLWtpI2TVz4B4EYrswriYPglzrhfPm7REi4hIjriMGqd5wiiAIWNgfr9YFLA4/bleAgF8e8JW8NruHHgjabGs8APEbQGq4YU7NGDBuH1jtsVGBtEOyhTYZDnGbUhqHylUby5o4tZSWD1ul4Fz5Hn0KsN2Dfim8FOpd6HWkX6o1uC/k6aB1U6T7R/uI9JgtB0Yu7Zz6mzO7iptQL8QWbgiml6Zp4sdjozVvv//QmgkJIwfl7Jr+uO4WjkZCWSxaZ5+yaxd5aRB0oMSktLa4PxlV4kpBHJRz7wdcrrBcZ3FhYx/jJbOMKjc5Yr/O1yVA1dWr+F37Uy1Eywpti/X49rWg9/i5+q9X+oI1ZINSg+TwN6f26ojcis5e1eV9m7oAsPQarJfgDJcHK0Qrf6TSJQjor8Ds8QyrvYVRr1gd+XI7jFbdXlJyMAkGrwYduptFuyzG5vJGjIfRHLuWP9uHXChfD8NzU3+5n9iuqB4RWLCfJbQl+iHak6ErauuwTSWohm9v3COKwakEmoQsD7OdO8tw9QZSkq7/nD6eUo/mExEYI2PHq9g7fCMpK0xeNeghAEmj9pinGib3i60oAwAunP/L3pOIXYCkQtMgYhw3ZEpUglYva7DSWlm2AAXHUv/PFIKINixDUnBIsCyMIWc9aC4cb2i1kCK4G2RMuiCGO8UJNyO6KFcpe8Ehj7+DqDfVGOIIPcQaPr3JIK6uqxmEHeiz3sxFFJiao1pqBhDGO6T30ZUFc6uJhoX+BD3/6eVrXejbtWsN3Zd9Fva4FflnjZg8vygI/Wr7QZhYvqB5E7wV/Xczer/hot54wDXbv+8TJPqoVz+GPPcMfJVyDHcjIM7egDycQ2mLD/d+q/binmkxfbGvtPU9oP80puAvigd9eTF7K7EeMTxDDGtgGwmkcta2Z6xUqprDOVAL+gl+z4iToSEtLTmhruXBvWxNjBN1yXOe/il8DQ6RH71eaT2sXow/JGJ0TKGJTiJUT/A7/Prs/CUfdttb1nz91sVgbR0GU60MR/IjCQ/vCD/yw1kQwJS8h3S5Sjl8c53rAMlAOG+zwmnJ04GhBQXvJiJaOUI3T7TJe01z/Gdc/z+qFVqJgvSDwHbECpqxeSkiR8UtL7OYdkSTSKw39rxkn6Mx1GNCucOPRcbIzgNhrAiMeLx08KM+KB0m09Fth9tuNuilhBbClQRHE0L5/8duLOvb8VV+R4lsxNITH1/pWFg99G1TSmLeL6SbgR0adF1ytx3mOaaQ5Gaat969laN8t4BOL9AagYuyaE1VQHASs9bsLntdCK2TWbC6Ps6ugB97mXDm8d10Hh1O8jVU4wnK7b3eNw+qGoXLz2si8NVUISmvsTvGjh7ES8uh0m9Y15r0tgnaX8Qlfuqf8fcDXFEfMyZh613caRxpWbvcDP6jkd2o69d3ecNBQ5eeDJy73txe9Zy+Mma/In5Pec3uFOmTHDKA0M7p9Dg8wOmtZcX7hxAFl5YSLJaoEWYkqYwim3bWr90ORk6eAOE5xKn8cZgeA32kso2Jy2HZ7zBWwqaCVi9yQtRCQ8FvX67aO9YVlxO/VytbQRb75rFxQaAYS95UagzX/+PtkUe5+0PtpSNkhOLIkt/XDlnMUdT3N15WHcMNzA/3nAz8nES7dWody9b3lHIJz+fwcHgh+3rcwUrOqNWORDlFy2DVuNPS5rQHJYxiu+aof/0FyVcoRR3nuXMxsgq95ghkjXNAuik2a53q7rvVP4z5HQUfmTcW2TD2sFwUdBPfmRLyDUmy9QJoulhJsYkCfETjScV7h2Rk4YiOX85SQW+NHTobziiZ7U7pPUW5PvoeDeu4Fw7at7zltDWCdkOvkYx3Dj8avSB0UnB6shtbWKsRcZDSSgN+6GpCuzHUhiERoJWYEjlIJ/Cxi4CBBJoCGpc96Rj3MTYZgW8v6jPwD/HWQsZEpzTJkyN7nkKdgbfBdEVEFQuGy4JY8bnkYY1WB1TYQufGgfLK5LxJwrYvyov2sVhDlQUv9xeXzAz7Qd4emhxxJ3/WutUkFfHdu5ocg4wvzE+4lIJfCY4EsP8mpmWjXgfXBTewOr9fty14FZIbpa/rqEbooWEneJvTpcpltW490KYlcVgE6BKEPWzMvBW3EaIUPWUauKV7LKCVSw1oljRIiGOcMVT8FRsB5Hg/lGk4vuPtRwLJsrhXJDhBm1zQBbdVWjBo+8HOA31PbmoI+XOBLgnqMr0Bd6fAbfuo5u+u7NJ8V+eUeHRnbkxMZmlpCHvJd7R3gDMZOM3StOnRKgVcOVtLO5YRIJpD57I/cdqc2cC/TOMXzzuP6em2eN3xrtph4GCo3RNc0b1clH3hqNjJHcSk1ERFIeLZsQ7M54r40CX+0K25vmxdaOwdprCpqdyIAWBBMuEfEhLW6Zc0qnl+kgzfQxJmsBiYrISAOClyQ7mF3TJiS2s681jsVusJ68WXaR8SC8rlUQMlF75iDsuDlq/RVxRp/GixfxMN4CdrrDrnRx62tbv2hxebf1W8dGdk1QqsAM+67n1cj+mziOOaHSd1ivd4dnTy6AyZKv+7ZGhFCQpq7vwLiOTv4orhR5msaAs9wXRuuC2kKxTmqK658dmHgG88oWAQ/hJbShNGpm829uS23ZPj6253w5lk8DlzgeheXCuvQhqVm6rWdxa3BPL35TSx+E5t1bp7gMZlte1jwEE1HplUHHOcD2azucL4IfAoi3bhFkJML44wmv376+gLXxdB53b65gwS/vfUkO5KYH0SpfRwSY4CSWGaywm0ajr/ZQq5jWzavG8hnUpneG+d4sRUFLbElpyX+thai8kf26ojN3Maadg+YhKsQmhFyx/+qfgAOfeCHNZJUdW2217gOuMn/bliV8sex2w539mf2O5BHg46kijUollsSd6DNC5YwMJk/2dJ2A/R+UCnQvoA2knFv33e/t9nEccB0Wj3w8z7weYSqnUdgL7oYm7glPCRiI2EZRyMm3B9ddjnFuJLb54bIpi01WxNdvJoIN+wxbc9PSbpi9wnzS/x8ydu4VXQ3Nyc58MJLcMw4TTHVWo3zHdkdVNwQ+hzMKhg3S8AZHo9RHFc4g7gfKRyikFuVxkSyE8uDrnvIXBEM11wu+oB+c5IxBc7fh+CeVaG61a0P6xFsaO/D3MokT3padUHuP0ZzKHI0trfz+p6v2wr85PI4ZlN60FZwCXonzpOiT4LBtPO+tWJW2yCSue3ELelSPPd8jPyagiyGOVtMCTogmDoEKoH+WE52YVMLn1UJ+DXNKDsUSN9hKUnyPFp72885z7gszuKAx52jEztIZ+sYsxFCT+AE3beFRcLTkOZ1a+p1LY8LWBODk3ruu+kQvtm1xLs27e4htTPGh8kz51H74NWNJ9t7ufJFXBfLwOhVT/ED9fbcW0kpp+AykdBhOVG7hJE9k5xIS4zGCHBA+v4WzAY2bw7Z2NJCb+lFgZ84d2K9WKU2Wr08+KOA2W0sRgvjWBP8YHfWYFr4F37PhhPcl6HC/6sKoHwN8mqqPMMJ7RdfBrRj3bJz92QyP90W+X6HW8dh+E5jPW1bjGLp7A1tBw+Pze5yesBvkYNzm9sctsIppr2Qzqj5LEk9LcFvfwJQUaQuoA8C7xwjdpeuaa7URPyv2IDDDnbN64rIg42Ob0QDhRYJjjkYlYZhy25rQjM2LpAukpOJs5cGm8/ztKo0n95L4+kvaEfNsbezdkfHQUCAwgBTLN6igN4T6X0n8McEg8iLs95jO6rwzH3fNos/LY6AeOTSkpaVSilYeL0q7l5I+1O0lbhFL6sBay0dbGsNdG6tR0IsJ/hhQiJW4Zpp8LceZBQ1wU0NckkBbL6F79kVBOKmRTsFmJ0gOYYHkaRiwmp4EUFIy5v51dTlcJJxM7t4h0sumUBAELucC0svOLtkB7XqNK9XFDBpOWx3aNX3BvkA5GHtmLHWw4KFsAenVJcL+DSPTRMZJQ1gTSduqKrIHptdqdwdfiwIc5dhxooyA6ID+BqwPIP9roZ7U7sbyt6+ORMGOfYCo5l/qLc41LRPuhoeo3QEBL/J45SLLyVV2XKWYAIwOrl3fVlLix7rF2XqNIm+n2AxIITyUhlhgHE0n7bcHZAYwh/4PfiDZyDgt9bP/WscB0joRnL4GP8XfiMlQ1TbuIUnjUBCvj6vQ/WX+s+0944ca2Vo9TLd2gJ+nPR+3/hHXXU9ZuxAq8pl/1Q/CAJa1cLb9i15wNkvHZThbQV8Pu2zgYQ12lzgh0fxFXMgNOWhiS9ZVowbGZ/xQrX2nq9NjtDQ0HaFG77hLhZTTPMcr7lxHOXwffkLm/QFfsXR3jLKfFGI4zV7KX6UX1RPCIoW/Te1noOUcI4Monci+IqekqIXVP84wIdFuHzgV4gv6iFeYwvKHj0g3Sg4NFfFf1KyV97Fwzq+RQ+5u/baBhjnQazMbwj1/FD6yuuxu0mpRBXhqeGRfYRtyi0SODXRFSktS/BARaBBd3TLjtgzzpXOLoSUWiOw2/dk0ud4k2Lt8NZnXG/SlQPdNZflq18eEIWKZmYKG6rXuWk2Bq1655dOqz7VNWoarn/uFCh7pJgEIVrmx3PXxHXb4qgR4EjGg+RF/3bpwkXpx4dJyZA7x1SrO/KNw1PfPd3nbssjre1f3nmK9H6Ha04/zHf2IA/gs4yCN4leyAWXhrteFPR5TyJpejeh02R0gGBVBSeUXM/zVdcbZEacyh9bDDaf9IlpKVDTWrN93C2Bv/WpYzg74AAD2mO1IevuxzaC4FcC8h70yUqi9MGKIRSL7JUg/Ptl2vs4z1vfVbAEvxvMB92MmTQc1zTP1zw6kmMFl1mB3+m4XA51bFCLf16HikYb6EgBP0vN504csP0X/NLcSJmgMAoxNSQy9fwz+HFa9jdN3gbKQYL1IOfDlreIPdKAqNu6iXyDgDfGchWH4J6j1uljpxT5EnXLCzUOxY9m+Hlcr+ua6oK+QIR5g/WYoLkPf9HzUGwnOCIimegDxh9V3Cd/mSrq2xH6QIeT0hQzV3xCMAq+2IcD4ntRBWK8oMPC22Bs0Eql5RyKmye0tBcUjSEEIqFhO1sg3qrADxVpDbrSjVKJlEFHBXpkpvUsVkDo2S+K5Cm+tMbzbWjSnPDTcTm7/HKyI/511031TYeFQLRC58gnBdfkdePdQbfervJaLwaVxzm2K9uRgGAh5buX/AEfQ8jRVrMdB1ToKMimONwGGxJtPRbv6/o51AfJOoPuczH77iuv9hvabBuqFiQg4h/1idMui+4F5o27Tx9vHud89Jn9NMGa4GxbyQwZFuJ2i60L5whBhT05oId33hUsof0U8NadtzTDwgfSB3MaJqn5VODqGfY3/BDnOjYFfniYzNSs1E1oQiVh1lB/xO6ofgNtVpqBNPLrRrvvR2XJMQX/YwBjW9jsGjyxitGgBZfFjMgrOrQ99uU4TB4Nil/HpSvwE4INZlewxbD2w9i3lGyBPYegjAfDyQV7N+1+Xev2egF+YI1zmd0GPxSyCIfKjcbBUvy4ezWwpM2Fy7eBgbGlCBXgE28xD1E2VM8vTmwZbNydp8hB6I0MKzccLMOOUvxQra+xSeu2jYhbbTUekY7LyvVMYNsjgKdeVky4pTtZJclxspcEP7EX99eipgCPFdRdUQjf4c0Lx5MW5rlb+gW/x9zT5MDbirIKUPzEcg6Pm24hUtOGi+cLhjJB6/JzbdWt9+dkW+R9WjE0BLBl7gJzkDm03uXg/ZUUJSc899kNUdxU/jhEzDxUssMCzblpSg4mYuSRP/AsoTuawMTnuPYe1neBmJIL6YMCNuNSFu/chcBX7Hb5o6apRUvuSRhEQd/AtVBg805PlfHtggYLa9ZJZ9Rxw7TFsdPcbNcWw99uaLm67yKh9D2Sr0fKQLf0NwwptmcXdHA9izV8KwFMznhgJ1ieODRUGMy5LG+IkFySuMMScpnL83qt8He1ZfrrC/wMghMUb701n506okjQfpLXEnrPOFTjWl3NsEGZ0YxQwH/gJ0NZbBKFooIZ/UeQEELTjPM/IvjGwiz8Ji61JaNBWg0wpn+xWZCMCvjBspbgx9jZQvFAjM5iX4CNJbXmNLmK7+8vaCTIOcPAGDTD+xmTXGjqhHKHOTAAWs2VIy4oLrqi8SOj+RhjsXykf2+pSdE5umoOeR4iRY2G4XJEToClkQOlUdHsZ2wZElAKLOguShgfOEVIgsjp4Tv55FfwntGNnSaEngcueGUIfY7e8gd+2DDgwm4tLFJI29r/UC5ImI/fx+G3MUN6TIvK6Adnay14xXfO92P3t1KiWhZXDUY9cr6reFBBUocq4XILAqfFkbGfBMsixWaMhqojEW6DXI4uiAB/DWtAN0sgu+D6GYrxrMO3W8ofNRGOFxb/dNVXdIHL8pOFyj5UIIcODvnqRAXF/x9pHXcxWjwQvoLa50MYXFmjEIn+CUxiFuHICAAxIuOm61/E3VnXRLllZJgWyEuRXCduw26TX3CcL37XHvDDg62fYmCk+aLyRz/cwgYFuYyKImOFGw1f3Df88MXYcGIKr6qqx60ButvA+94BvRI1nhz+Wyu44PDeXZs1CcUlrk/UfO7Fsh2hU2Z7ey3hGF3K3zU2F1r04bqaCv5gFeFvhRX5u/kMsinpKrD5DNtfOWMbSVv/Ln6NOW6vYfsT7rfZBO5+LVhnx9IV3gt+XjZUBxs4mcwLse+c5D2IWHnfC7oiOEJWrvgD+BmunlFp32TENZlvW2jmi/jp2xZyajhHINqasVMhu6EfY3m65ThCoMsRA19xpr/chqRfPJfWTPCDfhUxCTT7tSd7srXAeoFMG2RkNAXNODvkFSPO8EGf7BnNa6X2sUpiRgjUsjCGaYLgZyF10dDSKbDw2KPGLbQKymChQz1jGAGZqGJvOBlp+x6ce6tuJe5bsrx3Zg9amVyxxblKUprDm0g9E0OLzrUZuhJA/fZUUWD42QCAVAB3CuH2UBl5fVibEXveg0DSjKhsErM1xFlzTZIsBx+1N0NouqLjWDS5JzAYxADc/1KS6fJGHB5vSfBK4fKeJgqjduSb6yX/gK9p1ovjj0YDX9lK3bfJTaFZX+OY+vQ5CxItxWKf72yr8XESr1Pd2tDuBdUP/P2+n8xz7nPGwGXnTSkTZ9m+AIL7gz48aVWBXznPn/T4pje1qnI/OfQ2VP9yqX8ofweu7HnYwCpuIgPzei9n993wHRrW1j7wowZLermBlluNYzNfK0h6W6jGRpab7i/8bc1WuWe4m8eq+ivlT8rXttbr76MfjmdG3fsOu+JgLcltoW6AI9zyFhyF7rjv40boSKbZD6QzxxDphQ+5IVoo3NENjSuP4gHwO3B2P8Hz2Rt8DzT+hQ3GDI5XstnWhHsC5fiM80WO1Q41Eg/rpslNzC47RynveS5Xvk02TYWnCMzetiGh+yRTRoyM2HxiLC/2vsobY7XCbn5AO5vjOjsOtz20npyHYXBEN3vQhyenFDgScVKN4Snccwt3FRLbKsrqxZEXlfEdvNqzyoE3w8kXDTFBIryg393L6Mep91T8DiEzc6sMxstWDcvC3DBw/hbIpUfgAS5ZujmHsZlWwh/giDDRTxeWMC+C6w50ZZQuqw1Xd5+htUVqQgN2yuiqDElXM5byV8JgYAngJE8TTBDBknB4GyQE59d8ba6qrjqEuMJlq5GhsnovFxekPlkOO2lujkKrXhtYFAkG05q9vXH1IDN0YRLN19eVhHjfK7AzlwiQYY6HCr8H3Jt3IdR9h/bWFvC7Vev7fkoBhx38oxz76BnojSDmGShlPfvg7xSAn5KfXwMLQlayd4BfjwAeWHiQaz2vqsGhWbgzy2vTW8Fy32TF/Qd+raVUEsDPyWI0uY0j3Aavsan43NREQUPEytzAS77UP7hhFDiBT9agvRwx5VHn+ZkgQSWs1+G3PHBooHhQO7j0JeMBsx+slg5djqtFBXdAn7mESgpzB6R4MQfBgyo7QEToqCdphYz0jwd+FKoGNkFrGli40PoFCYppCDFX27pdcUDCO0wFURtLw0nDHnIettfW0D0ixSZHXjIBoaiaY4XWusmuiZKMTChqqsAPzHoysW69R3dnNVuzwC5SbM0M3cCu7VA99si4HYCbtLfQeQYO+PGenrbUbVIHqPqy3SU/VEbvqCj+TLDW4j3d/VhZgdL9IYrTmhbw2zlu7vfOdRUy89pAKyuGQQ7dcuYBnkwfgQPLKILrek1fX2DCBK5FItcxGBx6JiLOnkT5ZNhoBsm15RO7de8PdUvXQCOJmFLZpAv3vhEEAIfVTKALAx5wdUbniSMGHsrk+jPPWK3nepaRZrYExkOw1BpiNrFKo8fgBnXYuqZZ++xveBUivqpN083oxs5I33Ql8SFh07EdPaHpOt5h0eOYOqy5daC+9AZDuLKA3yH7PpF7NVbfjGxX8DOmHaigvyzw6/dP87m/4Uej+Xk61MsCP9GLaodndZEj9ZQUL73aFRdpJcW84H0yRhL8MHjCkYTO7lSmCX7NPG/VsMGfIcxEAKVP4FwPEKpSUvRn/bI1MHhB9zlCjDqUmCAKmq7AOBsR0PIX/DYoHpDlau/KP82nR8AYhds+psHLcfjFtyYYyUVRPAjhhgUMF6v+ilgBH6i13j7NJ4KpFQJ9GFaykY5/YRvHehuQEhNLuNEcY1GHxSs9+nYvVyDsIaJtccSOs9ie0iqqig0+NM1QxS2QaCkE7oOBYK2l/Ri4Nt7T1UFPqSWnCcGacSaymZRDFUidQguTfUd0O+a0IDjMXgI/HVYtg/dWL63qKeHkUEcL9J07pBQHnaVbH8SzqmMUyIi+1b/SiRRz7fuWVV4HzW8dIPbTzAFmFRZiMChDloCUz2EbR/RdpEhRjQrGFkyP+dA2IuPG3wYNxNoYsvOUQQRutQ9T0i0SMl3TuBe4RxGlvoHOGI1+yMR3QqcJUElZu7JSpv9IV3JVnq9t2FJa5wgpJZIr8GgzmvUCwr/DthqXneL1ua4x9bCkb5W2vcH+c2I1s7AEHNPf0Lvh+O0yM8V63nPOHEP3eUA7ieQstK7h2K1uD9NPr0BRtihGxYSngA4RG4gt7kHw/+AP0CL4eVbgh2wMPERBNAITEIZnZyt+jhhOBmStpXFktkU0vEhCSbszTmkD2L6U5YXhpWvY4C2EpKIR65Z6JEJ8qLa63irighL+RnjCrKN8ww+TYkX6FSnDC3pyKpF1Gre/es+hWRVsdjHE+r8ER/Ym9zJLQRfG+h0GccsyyLJ6EXtJt027/hXEotkF+apVHvCD0IGGWWQ8oHbxcR2RfzaPFNKQm22OTZqvGEeSukEE71w5u2/NdZHkfSON+1ZHLBVCofHUcZhdFesGphmJFLsFp2X1soPchf20oQKk7WQgeEYC9jzOtHepaE/J6Gghekrf3BeGh4rkkngqvMSqeE8L8Z7umodqLRP7gc262AvVX0kpHIiHO2BJZ3guRGD9DvhxwI/O71rfRmCfgcUU1hOmqOtFdhuoKeZN7bp12/cXJeM4JGc2L3vzSIt8yfOEUzZNjNllHFpC4L05BMNR+yH2uYhL3xCnyaHTeHEXix6L5zRlgHBysPGVkqeYX7ApX4c0Xds6c7Ci5IbWsuFS6V6klKn/tlm6J9svWVrUMX+zOelMXijzTA0neo/jON7Yc5Rvy0hbfzz++YHbXdOXCEV+6lp7wE8d5gvo42C5g75E1yN0UMhs6EEIA/pwGP8HflDPIoRY9CJIjsMudjH9Wb5kP2l3+pwvBkgf0px63Nhtq9wEN9oCP0KfJa+JQjojtjpWmCh/a9XUhToN9NV1ldatxLbLZqX2U5LDPMa7itBXTIYDJW2SWdM2Dus/zac+PDY+5/6Bn34ER3TIO1rTGntncbddWJjkz+ZzWcB6WRiedjT4vn0+NczPDvbn+7t4L8Ew3yoDrVSIo8tbkJhx6rgi6C9HcvC8rnGt55yvCPxhkbpdEeFrLzA9B5j4QsdPYATxp4rXMIClPQxbegdQo4uk1UuLwwPBb8ccqHsSBCDSeWfzRToHTGllxYq+poU54EL+iR67UBzC0KqcJgBiy6F6KnRKKQfY+UJCg8uIN7jd95jPCICGOjrBhh4PeR36fZcw10VpI4MJMvekvq/zviQSnCe5dBYIFvdoFMEyCsIsAoJHqy0DLZmn2FDuUJtw84M3mavZbnQYwEpAIgDOOjLFYZqm1zrDpchFXlagk0hZTFPKtAqVOAe+Xtdcr3G63DZnItbO5bDsKqMR7uCywJXdIfZP86bJFIiSY/BlUsUrlQTd+4cKbo1PkB4X+U/nHw9Q732GxyK4pFjVQNR9tApCu1ZPLyHQZBsIV86l1TdnbJq+evbdi+n66tPXlPtz71kpVqcQeL9pLudk6SkHeKRxpKbslLKCE+5OkS10zJCVVG3rZ6GMJbdHU3RH+KsdQvFn9qM5go4FaR02ZBVh+TkDcA/66gp2byTSDAOSTtaVb4Gq39oQ/J5cAVIKIgllbCJ6l3/gB6ul3SK97z37wRtpML+EtN7F5T6W9+oFqyKzkN5vMfiN//xBVW3iuj7wU2/40TGntS1biRSNDZIcSDhb49MVN/i8zam+pu96vPAhdOXUsI7N9Gdcr5JqFNcaGkY6xmxrvQ1XrNxETNiU35agkj93P7J7IaL3rqj4wYSIEo+0qTUmP8QGkkE50l/zAz/dLu2xH5Z217DMFQS+Y1k0Zj86bHogjXxeIqvLC9PeV9/TR2mHnNOBacGjBfzufCoO+OHHSEaH6MQzrRE7hJ+FYvEEFGaXz9OoX8Hr4o3B8YIdRBwznk1ihcWg1vsGwgtcEep61xa8Tke3vJyle8l1c99TXOf0elUy03O4tVn5xHaTeMWYCVWODsVwrhswrkeEI8dYvI7lNGP6KwEW3jFtM6VKN9F5Y/I6PqsiaGXF/q9dFBNLSuLh1pDEsPJP+cP9oVWA324gfGgRqAHxv1LtNFG4rW0p68S239+kcOnzt4C+GP/ElGaEVBhqFU8I/0pspuJT3/fG4YRUkuVgtNsiOrMl6jZ6G9Qkq3YbBWKw7O4Nuxh0D2YpbJfitgSjs/e1YJ43KUv5Q8xDaIA+kMGa5gnMG6j/nEfALxD8tqf6kWoygC6KxxmYMJ+cWwpDKqsXcGC1/sAPRoNHNeDcTTbASC9lizeLrGTG6kWDdPYkHFHEynS5JCvOeVoOTaEOBX7WGTJfUsrEIkmYYToxjheIuDWsSxvnXHNBv/5nhQwJVGvEFW4ugdla+OQjch5zuTs0a+2q7WqaNKG5bhLf5ONILMvdr209HTxUi17C6kTBmfAZsWqvEUzHyloN+R+C84I+uF+aZdkXhEdDaC0Rpq3vY0ECrig2Z9a6s91nUse+pb+bvPjXnz9/aqCMWhhaBFhFWu77hKEeFDb6Jm8GiJ02WT6J+KEuXelCzXIyw07zS2NbHF9EetNCH4P+iLmeLJag1cyV97w22m0xlU8Meca5TcbBpWasX+HlCtcGH9n2ZrtqkxX7rqXZc5A5vFD9rg0MfefeaSWVvFYXPrd332r80cy6PstZ+pNEwYz+509ccq/PpRPlEUOGJYYk9sfRGVlxdrQaXgr7ro1v92M/Wl/U/S1I1Jbs3gG+P3/+fH/X9bdI3wzb8ejwtFjneSdXltJbtlQA4R8BMud5CphAnsvOu/15FOPEDxKawDmwkmpvOdMwg225ZVdGFAnBD5/Tki39A79hrkcc2IdtXpuxqeSw1UX00MBvYZ5HaHFpfd/IAr8Ka+NqKLbu9GqAPlJD/sR2URtL8LPUoj0ZDwEZNPpYIClYm/KDbppu8W03GC6ZL6wXxwcD3wYhBieHDdnlMLVbiuBI7QV+Et88aUPiQPDDAmnACmbYNuKTXqm4KDV1nRAf+krz/PUFn5exiTPZusBQkDIOQ6nyuSIZVoJpY4NlDYGPus/P2Z0uD23ROkzJInMMP2Xcz3eE89LGE5rDigt6VraocmQA3cKepjWs6rDlOxZk3xXRsPcY5sjhvjiZlNdwRYbv5U993JoOLUK0pYnUumLYl4KKRZtThYFaDNVg3vl3wB1suQa/QE9wPz5hH9+zB4No7QmHxbiAkeeLVv7ecdIz2sYh/WJYcHgGoNepE6KbK98q8lGC4dtueDkP8batqshDuLATw1KhgA8fHtjfNommP0pKCVYT8ZtclMY1R2eeafVh7uACtcP5Bg20Nv1pTkgrOnSApjxhwMbhLkh2IB/Um2PfYUN9tocJ0FUUNrUtaXz8G9gD+sgoKqMDb4iIwePVI0iHFu07bT938rzMmbbRZ1lKM0N57ZSzQqtXg6dizqxtd8sMlT8n+hjJc5DuDkQ6U6x9XHbp57nNI5YtAzrIsamaodhXzXW9kQloU4572wr40eFheOD3IK0h440aCtzqjb7hjcsG8CMTuPBErGjSGy0LNtI5Rexx0tkZa2S3LJLO7mpnuxl4a41xWGdDTP/nD6rVr9nvy1vLDU3PmP0IfiGOW5Cx+C41c2GvThfBca03ygtDYkSGCD7FYZiw6a2KHyx8ucd4keHNPE9YAjfXn7XhD/qke1OuGeVr0kfMq7a+TuGlhVuSwcVd+eJ+SwdaJli740F8kD1PS/ULBGLWUegvtrmluUGclt7zNT6eLOMP13Zcr7EA0JP1Ce58Tz24B4FcaOPJWR7P+nCIIB2ddECklD5I2NKjFlYBzH9tEYl0ZWQBPlEo+mOcyZjAnEUYNVrdRtQuHErzGMAec/lN1cdJr4GJEr8u74OyGlIWXIJ2H9odcSfK7DzkVwgJO4VqyLwknlQhpVwFeAVbpfppEllwox+4Fb3k79dtPceiYL/I2Q0CfNsv8sTCZfEwqixd52OqHbIJ+8mCOZk5Dhiwtv7GN0vtvaWQ2Zt/v8FXCn5c16sXueDPjROohY/D10mx7FjAUErAfvb5pMJIDp8UGtbiA4KLENgxbXse+SKbJs+ujbUY/nZyY6LwPILf52Y3jDMOfdVAAQdhG5BNRBZozVrs+2jGG9YRmcyhaZqhoQfYu9I97kQjOGjP3xtKbBkAqhRGYKtghHB//RE31lz64M06VHm66mZrclq6426lXNiQfcBoxxZYLVkIjjbipdBkm65MigdvAT+EcWL3QpukZit8srgNHMa62GmOxb6M9Btrs83XAL+vd4g0tiuURRGGovzAgneGziMMw3jBcAPKqyZ+Ni8cLuvQciLe9lEeIo5y7Slyet91n/SuFM4xiDKpcK5loI0c7YmYp3PRxz6N0LgdS6C5T2uxU6460Hec9fg8ura87/34drAqjpB1/efbowDu6scmonK4QJbYyJJz0uYqgGbuiQsBKgmYoHDFkGInkEEpny7YEKYsMj7a/85WlDekW1zkxBc/1L1tYG9Ck1UyLyiT+bryC/dvA1YTbkn4c8EADnZYO/1I7njJWFOMSCQGtuR8c8kl/EYvF5Q+bmGssBlaVf0P7HA7zVkYl/BLYkaYL6hxBX6sM75kxHb+XZc7Ip9B4A7hPtno4eEEmTA9aSxKn/0BH/ZOESYj64zb6xMrsAF//n3vAqmf8Mcf+MFhCOAT57n7Ae4+O4mxTVlMt3vLL9Ebps9pG9iuHvjth6WEzQNBOKTQw594pO6zQjzJijceDwT60KZ1g5J9KwPetr6bzyGH3/AjKgUyOa/P5LcNpf9smkbDaBCUOyzHCX439lLosOt6SuTtN4/L4felkjnj7geSKlyuW7WY7Z2xQpQQcxmNZf8DP3KdP8xuD9PIJ4OWVpeAH2JS3y+002tTX9sL5nSOgyGDwjtQlhpE/8WNkrLRNmIhYHeK9I0mlt8W9WwrqxfVmnL3M7Ry4c2K6xRs/mdY0Sgqp9RlcRnAwKRQcGyI4AODzQDR7T7oK65avqAPa+hhGF5YsBP+HvgV/NV/0k3GDL/w51uKOfEHPmS3bHcQLjveUaQfL5KOAXQZl3rcudVLIu/gwse4z6bPOaeUHcf99MdmQjipjwzLNNFrHTgHHcgNzUidAHYwV4rZszQVAw5S/Cv8uVp7wwJ71+reoT+dIiWgXVeoKF+Yp5ycw0wgXWW1EJbo+Ey7zLh/v2BGIERJJF0yscvEHLFnKPDrOedvqv+HQyhD2b14SpawOz4zR9tCpFEeKkCfujn1nVT53uAb1+uLtdy5ZsODtpnPT/kD/lQxFXrKH1ZvVPtKXAq+oARmFetIyAqvMfV9268DZ0LhGE8+g7TPQblwJcu8LF8e+I0X4NdQPR7p1A63S+J1wghtbfjTfLoQqqH5KX5zicS9ms/o97ODUTi741IW7G2/QTpTu9VHHGMWuUe+IRorBtaLDJxWL9D7OQe9n9lUS5lxj+IILmB4slr2TdXP46eruT3YG35lfmsgFF63N/pKdV7XizYtTUSy7gaMDvSdFcIOqQKwA5aDbCaErYzzMNbNKzwp3DJspflEtgjto7F5aYVx24xjUN5GcVPv+awoCIHwXQrVfRw7/avFWgApJJUGN43QR+wvex875ucK+WZz47SEimpNK9ldEf7mN/7Qf8JJkBEI74BkpXfFEK3YQsdx2qa2pVxnyThSBk7NJyR9r+siB92uo7AeUDcAwvcLmT5wppj5YQh+kPu7uDYjJsAtcFe5wiDyZlK7wM9CW3+39ia37xvEClRE0x7iiu4F8znsYTgP25XmEWuOF9JbNK5tzNjba+uWE4+ChGNeyVEo25XFUAwFuy64AlM2yLlABfaZRT8ExuCRA9FSntiz322Dt4ihBj8Qb5udHvDNxaU4rglGpPWf8+Dks4yP0ory96F8nLtGz9p6gK89l+6kZvIsyjNg2jzyBVngd7gIg4Z14DsXGP5oS2N2hZ4J8COzK9wGAlGC8My91hUTXf0k3cF06Rn98M0163v2Q2DCD/rKx2KehyoOzX/ATyFGxeyGa8CPQX5ktZif5+xx2OMwcV7utpNYvTysF+j96APuKWMF0j68rS1ym61X7JsOD56oz9gsNWU+C4Uj3mBUnZtxnn8VwGtdr5raOHyY5/kzoYKJMcJVo2lAQBgAP2LLjENTN7mgj5BtNCWMwcsV1Q+9JwLOm5kAvSZyyJK0E372e16RDQTOk4h2O5ZuQdb2gq1nqwr66BX0MSHeuxqTYHXdo35MddTzJNLv/rOGYhlLPc2nqSjd7uAfkbzGOkhInx1VYOlyTHAPJGYj4JUEGl22vdJF8X0C0qAnbwKDX3EUZY6bzMFVTrM4jl3fW5auwU82DtUWXwOpsOIAlqlXlJtFNeluT1i9k/UNMj3UDZZgv7sXboBb+XRGxDnjQ5IdT1mrxWThDAZRx2mfv5zL5wV5PHTzOznvApkChQgXSPF5lYNSeZQGaTrWniUHG/ix4VawWPpC6DsoLG/0jQ/6IlyfDiGMP6/pbFsIPuR2nXhwvh2eT6WwglG4NrT72dFVsC2yz9ZglSZ/inCrYHqdG3B9mCnwo34J544Sx/zayG91JKHfvFV47Bf4XfXbthMUtGZ4w298ww/E6w+68Kmg/eEGivPv5vMX/LBsOv0bfti9JPtbcGTvJG545hsZ7kopS3o/Du03StznGXfg002Ua/P9/YVeCS7z+26J8/koqEDgacA8m0d6gDwFkHaza1kr4caZyIy+2Qr2RvJ1Kxbe27DRxwOiyaYux8Dnt37R2f0wYPCRtaenPKNMJKrsGLmz4gvf6KtAu4AKrD3xp7RtCIs92mWBL2erjXirq+2tJ7SeVSNwYBjrWsB039j9EHNxlXs7AP9Jtzr2lswQBD3jYeJCHzaQ9RU7s6TFdBagx+l3yJH+/BUUi6SSY7CbhpaLeO0c23tYIXUs541rxrE1SdjJDq/X5rYtpy2EV3qBgb5xijxpd4tN0L635E9+4sOFFT+M3i36P7BkDa9cKo7jFc+pMNUgoY/Z6qW7YV1jcS5NiVa2R+g6HE/QP8PgjuV3jAPZ+JUl/s/GCB8Khr0JfUpc5w5c5FShVaEQBwS78Bt/uh/0jQ/6RriFHiKlr6+L4LST+U/fKt++699J54dW8QVTxLm0+3FiCXfulnyczv0HfgMiCIxwLsPPGHoOK9Xj9oQtqjm8ok8dOczPw4B/D1Vz4ZyO0a+Y5wJ/60fUMDzw24ol2KfzXMkXDR/cH/Q1P8UP8IPU4mw5NZ/MkwccaSd18dqBfrlbAuDHPpvPtvWS4h3arjyc/4+wf9GSE8eahmESkQILySCRQmlAyen+7/FbERuyqud5//XXmp6e7rG77SyCfYoDN3nOeRwegvN///71qH54rhcKOK4kIovfGGmpbVu2//lCAWzxwZdjO63teFVC/D8DGnBpxcupaR9CHsDfv2RINAWfPDcKaDqgencBztYweSnXbYc/GejTIV8rHek9L1sHdJ3VHKr0fJ2X0GqB4g1pCYBGPjugLzdHCmdyaPl6iOXPyu/7MF4bLtrwPDBAI9YQPMS7x7ru6LTT+sD/I95+Df/36+fBPY4dig+sifj06DS/Xj7Z56Eb3fm9sNk86s5l8TXc+22Let3eLH4H/YPA+fPhDLNxYN7h77DFqkh35ma6C1UoIC4Rn/9t2HfokxCPdBwGUdWIHVPwfJEYDB7TrQQbK+/h+dSF7v/vV/AUWMQQHacyNME8t5+EXzo/EE980TderWddLfNnUZfGCF+4OtuN37qf8gcIVgmIQ9gLTSMq+MyjBM5z9UvFpjH8gXQxDCtoHlx9em4+8ZrySwolPSX2HS/WohlaMM0weRTlMDYwLrvMkGU3iGsiH2puM8dfS0+e28WTfvt/wg/WdwhMDk04/d9/MZ90YOxO5t6zSojg6PX8sl6YSWJt1TFcZcE34Ll4ztH4P2HP+w/wI/nLBx+WavqmhOE5nfIba8zySk+78Tc8HiNfF1M59tdeX15C4yD0HhkE+bMkr2IoxeOMO60pcG8NbUwl64bUfVTyx1q2O5KrCDVeEO/lS4Cq+yPmQ5WH71QI1Rd+v4rf2ZP3NmF9GZLHnTS4xafZnafavvAbvviraFFRU/x9p2caEMKP2FxeKVfVc/+Thid/q7u0tTz4HXAH0NY+X96/Xj7nI3qXDjTehvADrXp/qrrOxwoNMrVE1rvK8FAQznP+uJmifeoHZglI/3RcVTmbiqxRapt973vOcznv721ddef7JIvbTr2uYyV8zg6lflF0vnZo7r95hU4WmneMWogxR83qJ/m39KxivpHN1afqLvQ9BpIkBYBw7lno+qLgt+grrj+nHuWv+il/uDBDMfQJnVGY+D5XkwwAfvSvDZDzc1DKHkcJF0s1B+vgsgQ4s1kLDrr28V5PFlx+TpvAD+Jb4X42JbnVhJ/YnCK7CJeHL/oeQymHQTtsPx3nVR7x0pbOxHcpC/zOjqSz83zmghHj6DUAvwA5mVl+rJaYcITGTWDHuPtl7ublTEkRflS7A3539UPxQ0VukNfUDrxbXo+t/Hl49FgqbWUJFujff49/D5hJlevKKRDjQ9OMg1xcpml8bFOerqE6WyTQY3WccujIEuuS+3hNekG5pmROB3fBb+dZFFi/vV4X7euVwhL9GarlAwoQTn7VVf3S2T1gHVfkJpxFTmcXqUNVZ4Wske+BR/D3948O5JvWdQ0TnV8ssrnyaxPVN4HSXemk/NP/FMFrz4lEJcjrEQetxXgbe8cA0kPMiDwNOcd96w00FPnTb2umOaNmVjLsGbwN3VwLN1e0AWBLouXuuPOrqirH4wAAd319GC+Ex6xHdl3f0+ApdDH6y+Yseu/+l+3yv2eJ8/xd+n+Sx6xWy+cSkEjty/Of2qcFreffu/gNfz5zLfjbhpnVytTbgWu5hgW6nbb5f5YvqOqE32xKU/lZWbwqrAX+Zv8bftUcmHeE/e5o0XwGOfmDNAyO8kRLlwtKDbcv04bvf4mJiV4uOC6Q3cmvsUVNFPhNN/oe7YVPW5bDr+az/EEij3MBjnLd6f/+hTkqQ43PIOlGy7JQ734GOiqY22qJpDOoljnJy0PUdavqPLyXZPOJZHgPmUDneOlrmCeNzQv/1P6C37fRfDzABh22FelYDNJs2Yw2jJmxtHrhiZNf7TDZ6VITZ9to0Krnj09hkZdrcvPU0ISsLFtl0OqkIv/gLwT3YfDB82n17JH4B2tujH4nyGbVZWt3nguPDk1TaLA7w9TuEf77pw9qZ4bNuO+Pb/v5B+UP9u91DX73+c2OnitVRvdjm3mUv77eUQJFvXc/sZs/tdB7gzKorYZ6G7nRMEzzGN1yEx/m9cxMN+hXK7GjHrQ72IxDgOwEdfUVQwl72hkgAhngZBigtjHr/fm68NeDkgTV7UJPqoR8tEMh6ut/2+YQtH4rrmRBmf/G4oi5MzXTPySeU9u4oPhVlEbAX9jV9ZzQt5xJ7n2IZcEhwfAfNKho/L6ti1NlrCB1BPxsa34vX+aOEVv6hfNuX5qqmqOd5/lp0xPH93T5/WUKY+aQjnGtjer7dgzO8kRWeVjNBVAUL/ihAJbjVEyPdhogoC2wLhzvW3tRCucaLoRNc8NvlLp2cWKum2A5/ELfL/i5YPkJpuxQ/fx5+g/CbfGh4g9cV5ZTJ7hjgfUSsrREnquXQ4WfBU1wZncdWtF03f2SD1QvEn4l3IIJOwZNS7Vr+cv8BT/J0ealEmsZCPJBdrGca/l5oFJiVw/tbTmUMAK9KmvWjocjHy7UhOT28lAfF2po/aA4cBkfV0pX9Tvn+YU3+2vRfg5ej2MKsnkJ1Un4LdJ7+ofQXTIwrqdSnUvsyzIdZdh5fl/DWT3u8vc3nQt5yKafT2zGzrv7rNTlHH+aVQKoyjtC5gqSkdfkcbzfx/ut/LcGCgTNzixN2KSFFNQj4nrwXt9TJK3r9crLB/oG3EH9DLadsLncXP+sIq9CWM1nCHMIaAmsQFbvIP+8gOMXnNLANvNnOA0k2fpA2/mr5QwpHsd6G82WMGS7fk83tXG624JxP25BRIzLcsWZwAImUDabql/Fj5zmeRb4rds+7mYcNwUHpBjFDo+3h5/uU4Y/CB8+H7eYkpRfzospP/38cV7IeDPe0snNIbajMc4rs7WG8MPWCBcij+qHm3Qr/hEj/TnxqE6AHz2xGqFS46+u2iGbzQt+/AZed7Is6BuH5hf8fq1eAviAM76Xp/r710PvFzrojUCVOG+f/nSeRX75dFstLQsWuIvHBQjfyfVYQYGPVefdmbobfoFizdA5+FSXELBjF5slIZMd5/gLfhu5/aOsnPAXA94Tdhrhf25hkzGVJcJVSioZofRoxzvdyOLc5QKkK+GGnwvVeNS0RQ61kiwT6LtTtyxS/CqVXjm5ENh8Or/6E9NVwcXnfDefMNzE1aHJcJIDZSie3uEQAUofq994dFWgYQu3n4nTHypcNXdnUZyCPzMv6jJAMeBOjuU3wYkMXUaQYp1IVun9XYoxUovEwcors0dtIjzyklcP1bnEvQu8WNLrZdOnxu4lggTkZ7wMaQ522fXdtwswsHCeDNVJoZsSj8f8YDgeCbD1zla3Uwavn1OhcST4KCjSxw/sALNYljuEouFM5brGqfn+lvDKhRl7e1ygPRYyLDvHlTA2ZVVIKH5/WPz6v/9MLfATtzQEkJUbGve3ZDnw2132c/ff4Q9H3Q/vTnqpAsQO4GanJ0huFQZY/amq3BB++1ZDKx5UvRlEjVFmi2IxC/wuA7OpnYqyoL9ny+r3kMwV3lCKjVtQABM+Zjf8wIa80Uc3GHgNr9P/gR/cqACx+YNPrTsVSFOp+pyd1b8PD+mYTl7Xtffh1vsRfk9d8mZHCne57grdN5pPoVzzKIj/eFQxEM9IDed3hmvPafzdfPIOwZYUFr84BOIfa6etnA4r6RSPfwPhd58aOEdeB1XCbzZ8gQnhzIWqn10NCraZZxgYSaJOOBd4n4azQg6zr05MgK85Vc53p7+rX1ddzWcXUnfDT07kTQyNX+rHdZ3Fmuw4F/+3XdUA/QYYr4s47C0f4E+mIPRHykhEH6ns0+9vx1SW6zoeMgnuuzn+W0TeOggv0ikTD9P5mLwE1SGfa1fw5s+vT34+P+tEjwnQzeZZyc3jToFVcj2kWRREyB0Fq8bQeDxrwg9JF8/XB16QcPzE0gr73qBhcyYZR1eRg9U/5fkPH0owfvC+RlnBXmzbdwBv2/j638pxlfpnQApclo5U/4q38RA+nyoRfv/8/HcOf/4sixkG42dGya/lNkuwFnw3AMA0bfP/7F5wgiH8ZmTEAuI4J+Hwnj9z4M3Bh2Qb66qw7jNicrxxPQTvzlfzwgkQ3ZtDj0XbqxX2EBhycAyTejeShgz0lS39FOGlC9bLhImQsPqFvusCP/zvd/pqTmX1gioXAD+fz+Vzdk+0WCFg7QbjgtJmNJ/Jisn88nW5DnFkDsqxxyk2+vNaOsDvvOEnXs3BOdbkC35c/FzwK7/4K39wOEgP+u+BhBjbjDsTHsp130DrHrGCyhdnZL3gR9oZ4ff5GL7vWfw6sxk6IWofAL8FDDM4MIWFFCMFz/PwmZED6Oe0LLQ9/V/4IRjXcPFZMJEJpG+YC8E1FJ9ke3jV/w04Bx6nWv48Hn/+6TNUQj1DV3UrF6p50Qy13aH8L8fy8EqByy89nO7cbjhGn0ZBS84Lezm2+xH5bzo4FQYHAayH01IA/OL7vW5HltghHIBweshaIVoqyXFsvtBHyjLdjAi/Dy+ela+MocxvfyhxwEb3+ekf+76nDsEKOoXQhYNrTDgt4fmhDXm7Iw3FmMeOhCK0umfyZ7f1A14yvh2xKUa6atk+yvHgJ8KVEFwmnFyJ4BOPT0mz+P375+cZM3z/eBj8iL2FKL+EQxst0C9fy2n4uP/sXrD6JPw8c6J584OCz4GfXc/kLUBUi91L2OsA1aBPrmb1Q0GGI7rj2b2ccJPGlAYB7bWcx+2dNLPrbNW0VMyWCICQMVHgR6JZe7Wo/BslctzK/3wRfOMbxw7IRFVA9fuTztOHs3sWjUwjSEyM0wSSUFEsXutQiODI0uU6xJH+R2v7iHHbrurnrtWLw2oec27lADgRy4rXYSnDH/egMgROcoIYxlHUZMDf2li4NZeNLTcMBBfTHPAjfx4UmiZPQnuZrtlvnlMM8wW/WXXpZBtceXOcwTlsmrCfhprBhwouKhQ+p2pOC1LPw/fqPn/hl6/ms8iygS2KKap1bCRD+TjDGfp/NZa852L+An79F34YQj5c9M/zsgQ6K4VhHMbjfew7zXNXA361GgaVcqBrHF5hg6JrA/we4OuB0LGpfMtaplZOW70bv8wuWFQ/YxeAht5Yf7ZIcbufoYjnzkeMM+HkAZqpWIjV9DfBYFgtFZyg1/WQPXAOr2d+rtu677lzy3lq1S2dV7e9roTaw18Esz50kWtf42TDC6o7657bAN878EV9i3TasX1M0n8i2O9SyVafmpKFhLtBJPzE9aGu//QV8seSm/d2PRBSCRfTdMMvfeHH69+n6lD9OPsFaFcClIQ8fILOTgJohVO8pxw0rIj6875KcOey3Lzwh4CnheazxN6S3RdYkpySJqKvvPcuhbh5Mvl2msZv8yk/V17W+SLAPP7Te5YjjxfjOL6rU3kHkVTnBH6IeOieyhQNMh3wHW9WQ4/5YnlZFS6Xa+r9Fo9vssXiAdrIrQX8UO7AekkhWMc3HasfnMwIv1VsuC/4tfJqGcbpp/hdPJjHsDYwS1+nchi2Ky4cAyDhd6mRxylfVO7J5tSFuWI7cyVfddC7Q/2HCqwMxByIl8P3BUTzcEodxHcHhiOVzQvg53MHsToa2ZvzIvC7+Jmkrk4y3pTY1qR8nh6RmxEa7vqfUM9cvohmC8JEFiTtngtSiDq/7QMls+6Al1rnj3h2Z46Dvjl8Lqh4ugXMlwZnkGM/jhX+N2WE4EcBftmafl+cy9O6rj30YM/0tOn1Mn82mNiYWVlVXbVPf4sfIHj1oljJc284V8FO26qb1ysXGIdRSPtVM88akyA4mTyN6BGeMCkgeBXRKx1ECzgx0EOCB4dlYcbRmTgLBs/8QqS+rONOFpCbT4cKtby8h2F3VUHgTvj96xcsZsIsqRF+WXy1t2v51na6fA0kAyuz+XQ/q0/3WX6azxd8hpYPY1MQ9AFCPdV/3s9KQ/N4IkUaosXgbvhdXi8hVKXEp5R82qCpntqmaAqCUExcsO0sv5xkKwMw+JCsbMMXfRK0+ZjWH4X2+KNVKzH04hcZ5rv6VZ+ue/o4FU2c+u3A6tU8cXiAU55JObgFWina7CY7Ce+InY3ZxwWrFy5xQLkGSx/JiRAclQ1IR+BbN1zpNiDt2Jv4MoxXG3pdz9oBbx/sSJv2wPKXDz6/DixDiQD6ML4x9BF+OVt3wqYteTSV0nwal0+3pNQ530fALyOzyCPSHu0G17v43OdUfXzl08uDSJBIuP5ZvZzdhxxUK9dH/Ke5St/Yrtjge/r0L+nEQ1j//bvjeeTI56rPE/8/AxLCYvGM+g3VT3OwJmFdZuvEP2VE8Ibl5EpI7MclbP3MFhFrEQXTO6h7chx6mCytvLVb+2Q84msu9902nqI4d+GPCxfx8YflpixAGYpChlMVmJa94d7+fOYlP1+539/vNXV+hTrRKoFfHKd2oxHAKccm/AJBuYCUggS7c0GKofgtLfJbwA88z30btxt+y+L9zORkStYBv06z9/xDgXpNF0faO5p2Xd/vaVVKQlRl+ZKn4f85+70+LnwWELlmhmWKKl6Mm+i8NGvtcHaHowxMzczcEX7X1R60EQ8XMnCrhKIC0sfAbvPau/BL1A40r2dneQ1SYIM8OCfCQ/3Bhu3f2NziAmrsvkAsK/BwPyIGM//+4KX2OTuPkfnxgAidgiOPjxjS8AT4idUSVi8g8Dg+ojLc7LAIDV/4WSivgvfOY4WrpfnkFkak99MP/OhCQyb5l4M2tht8PXHyZOo0EYiMTVxZhEtgp/FtMfwl1kB9sXaTc/MFv4cPKDrgfPQRNB1QXUJIRX4mTL2B71iUPv8B3wWwXJ5ndy7VOd+sF7SUQ/nVH3L/yepH7tuKYT0s1Qpf0BNGaH/+/tvPAPjhc0XdAwowbno0n8F12/iAYR+5yAkOSprUao/VLWCYlpALul0RgJiu8KuOe9mMhJ/q/M5jZ+9ChGRIZ2+teI6/NiQB7zK1YmW6LLjcGQXOCIc/dp84/YErAXTAfDE+Htsu8Cuwe3n2277b1Pne4CnTjvA7eeM8vPcDr04J6xiEFHgY5fAKWAWDUMIzaI12P0Tcrbpufextz+az+oRF6NDVp/Zir4K7g6xe0H56OAzUf/4AM/u4ru9ygNVxtPqa/DD7zS78wG92MJO8qp+4UZBcwwbbmw97yxlR4Q3gV/dAPziKjx/4OckZC47jm8APy3fwI3lbb3+ODlMrJ7+rxP3qLGG7WxJ9UZS5w2OarvU+VzXfL24+8asIp8x+ZCed3bIOW9/3StE6qx0OUqutBeksdIuKXlk0n3J9ur8SpgO41t+CIz1XUBME57CkAPyaUUa/8uJgl5dWZ5T9dDv9nP+wmJ8Iv6n5qX3YRDXt/d5BeKgMfyQpRlgAz9VsEeWGPVY3P2Bk4yBlMVuEYTuufV1YcPjLp4PbFQaWmd8MWJSe1Qs84P/AL51L/YWf/Akq4/tTXHGg8Y/Huhp9LqYX3nVYHM991UUB4N29ktkPZ4eBrxof0hlA58+FPbYthuAr8XY8Ds8+7oDM9Qz9YwMZYRL0GeWCPvAsBhem9b0/FKR0qH4WO8tpxyBOD2Qq3GXridgYAvCyjzazEKSTn2ejs90em3gjYfH5rB/9jrO7830P2kvnObkFHpYxI+DX2Q8HyS2+p1gGmFrOU9W9R1k0uz67LsV+N2YdHuXQEn7+I5x4vrvZAC/he3j491ftlRoGU7kavMt9bPe1LAcsKtU3gNzmsq9+Hx5+ww8iPy9Vj3ICj9OvVRrMiqYB5zrs/YzEKmP8Q13wk4QjZAS5LwXyupG3I+DHyS/zcAz4cfGAnnAsf6v7HlDPYR0I9F3lrmlvmdJv9I3DG1s9PBlnuuAXEDe2D2qhpzOJLyEOHqyXl48wGuwWsVpaHJ5cPOZkvizywHscu/1V/QJ0xEHgx0ABwA+nv1Hgx/sDXypyipimLwF7o6csuHYTnYWbq+NrSvSt/BTwx3ttxGwCGNRwzOe2VdRGoZuHvXYc9M04aKl+YHpWTLUD/Sgn+5S7H+CnQ1qqReCH5pO+8sxsuuEn/zW9z7D4O9vm8MEPY5Ex+JkFd3duPgMtPudbbURKYafEz8XAWnHEef3Ytu0IWu9bu9pG79AWYZj0w7BjJ6Qef/EO3NaJx8AI325noGVMMWoUTG4+1dO+7NM/Ab9Xs+46+u9Y9BH8GTHZQOwyN59mXmhrmIuqqtHLThQwiSOuz5/Huu3wml+87yMG60vYcN8dYBK5DYrhJ31/ugrz7nmem+q6bejHlI5h2CHl3qnpLMfHKdzrWfwB2XC7T83R7FN1svr8+++xr+OAkrjyMLy25VG2gwle3zEg1uaxXsJ/mk8Gfn9eH2g8q3l50W7CJwuWe+Vt0TTYil6sFzPssw+zGoZhxjqOo4jHiRgSAWw8mmZlm4i+DHMQqNfjdNnGg+XJq1fR0H33VvZR2/fgJbDId6s5TI1sOPi0/9S+tn3DmcGdTEsm/ELC7LfxuwtrZRD8l/NQZ7B5mbW+rJaUzq+KHgbpJ0kCvRIPD+ESHCVSoHH3+4Hf2uBdMpZsHgG6QWKwUf1+oQ+fO7jl09RHbJusoA8ALKHFFSu3hm8gjn1MznUnGG53yANWL8N44AxljrI9Ig4Pl8y2gAU/XOdAR1rC8vKAn1qPc6mk+s1nZeblXr3MUJcI4hFbWoa8qJ8eftyGMeelfazn375//AV7L1ShwZsNNnLX1R0MMAPfwy6cZrvlVSMZazgDHv7YjzOh3zRmOdoSju37Pl0eWeN64Pwe4JPtg01Bx/1ILk3QDfZP+/SZBmovs0drDyFWe9pu3IcHhc2nvoNLuKEKOeOdZXerEXC2vJJ/sgN9PbZtW8/O9L7zXofO21tY1AWEcAjDBVYsSAvahw32nchrGvb+YhPiv2liDgHn+Agc/eB2JPZVaKkSdXnoGKFzF9LZ0MJOAumdqBFKmeXYVVftEFSrK1G8rTvOfqIb/GCQEL17qB+GHad/zfPLWjjzim21nj3YUlBhedPGWSFlxVdYJ1Yc4BUlYaGyzSiBtuOAp1L8BKF5IO2CrMWxzC3y19ml3qJa2F232FrgxnYJBob2weca0od1/I0+rA3CeW1nr81nN39O5xcYnvNwHijHVR3GpcOI4kHBJVKTcr2IdyokR/7l3AKrpe6CH1aglNE5V155hah+4w0/S/hh18m1UTl+W0+4ujEhdJymoS/H6ce1jam9eBnxBSUNwET/a2u16KW1RK3gIa8ioH3gahi9wYN/0c3YQ2a8HhAA8nwli1+qGtcEfwzc/ebO1bMMttANPtqrAS7j6cHuPtUwjhEeQDJFn2F5tO02/CXpOnXLnBrcNGYnmXdf+EWROSiSfDCPf5uXdd/LqNHTIc7hmH72O2MJuwksH7knnQ5V7RnnTPhbN9kea++f3mfrX34xG6Pb1n0H7mYHvfeV06Vu4gv+Bz+jDvQc5FruSKrB8PfUrycYhuqx9RD8mR4SeQ+3ieL45cB2Bh/LOyW5JBQ5md2Ml9taiLu+YS/bLcjZzyzVbD5y1AkJ+KsNLn93+aP5z9ZXFUyYcYjCzGZgv8/WinqjPG21k+onRwOqw4L/zJ/TPKibjfr5fOGlhBY0ZcvXNdhSnpRrs65gFCFOk/CrOAuK4qG3KwOIGjScDWQ4Ar8p31Jt2zbNVFgUSNJ8xbeIrimod+O642jI9JX2ge0NKPvrjz+eyOneVYDKEesJwK9P54I7TrWcXRLTSAiOONl5RMe8Amc/tVS02XWu+lE+I0gW8HOsflA8ZLamic3nBb9plQp3N5+iUy2ndQK55Tv5TXs7Fs2Es/oIUxvxRcx3amEJ/is40FOJKIvJirUB4ff5+POKOOpCpfy6Ts3WwiRLIUP1lFMNW0j8+gA/xg/gIOG0OmXzicTI05iLlp/OBfkYdDTWZ3fqqfRhUSqmY02U3pcjZprbhgec63nOuTP1p/qiDyfARfU6XUKjy6n2Zkn+emK/9yFMlkck6GR+ZOmLza46cySY7poQsJF6bwuOGxVEKj1i1+JhIyRv8xlg3qeuyMrfX5hJQVShL84RsTuNHP5ez5xeT/XY1r1z3avfsZ9XnT00Ao79f7QNCaHvaKLL9fiy0H7cLPHyaHc+bsfN+TyWReBHMmqwqap7A7b8tXwB55rphCMszlalFGzkDebdADdJsgxbUD7dL84nSn16vSB8MN0MwxDwlf3zRT9yBmVa3o0IP2V8PcbVeKsc4efhmo0VOLo3LCxH6rvLYSRpriUSp8sipMh0HRK9+ENWmlyycGbc8GRC073y5dpuEzKEyDb5VfzwH8x+gakVXRD4SUBf1z0hlJA08AUbiZCRn32tXtSLGQ+zv+gl33xbRc5nuuW2MFN0is0nJXmYPARi0wW/dcSRYSrbcruYMHIFxC8X+sWVBAQ5qojLEf9roOkKfxdiYcC0Tg33hHkOOlWiZ0vOaO+b8vGIMFpFc3z+yI1ywSykZfGJM+wyQ90By5csw5+BoeRtc4ZICaRLgv9zpqPfzGxUcunorwHwvOCH6qfPZQ4NrCVnQZ8Qn9ER/bGkGIpUxyt4Yx7luq7/yV2k1vQ43reb5m2n2QWFUIh91S4diJJPRp0gPmx98s/nYvPin/0Kr2srpGuXJfTU1Mb8L/pg6ZdP4I8S8gMGTQqG8Mvz9Vye7Hy7bnn2xqN9tshogscSXUjP/xEcYUTmXjXGdzn+z9e+H/a8+9Zjke5T3pFQu859rxLDin7hbxxZ/czyxF4anAUqOFylBH4u/GfzIqMf0tlfi2NU9OsD7wiqdH/pjRpo2xEdaNa4IisHm/JAi0kaFCJmpR/KAwSrEpo+KBuGUUa/hr6XMJPH371sBHGj5rGMi04KIlifecFux+HAyNf8D/rQAqL59DrMalasfvWZEijXVeiuRAygzyfopdGPxCSKB3h0vSqnFM56X+y5zij6fArp7ET1wwJKfD4vL9x4UcR5wrm5n+XI9M2fM8QK+GFaROYHlhRfa1L5gghZPNxWlLIsabdcvWDPwqGGctvZmJm86Akq3Gv1+QPAQKUiFu8yQoSnD9XC3QuMqWFvLb83WL3gFWBgxYMfEkhiOhev4iH9177fFpD/Hufp51NDW+duwZ+jg6z3f5DmIPTpr6r2G9BNqtC9Sf7BHZdaIMYo2vDvR7Yu5dj3x+5dsE3EoaFfXj4vlX/GN2Tr+LTxj0szAg0q4O8/CJSnn/67yOvNtoGaYO1Vfi7PnBbfU/DedUtKqmPImI2eCjqeenFzD5emFgve/9EgkeonAbpoSb/av6CjwO9zzW1Ynlf1o0fn50L8upzdavcB81gwsBdQvC8qvrpbMSq4ix8Fngl2ucvrmT/VdeuDnSlyWS61bb57T1Wv67i2m0KcSwLnrBInAlzqg4eoPa8rYuBbzEFbO0L2QOIT954A5UQVwXh5pYhdCgwo4IdirS32QTgkj9heBvP/i75hrUDxR8ZDuODncXiozlsH6nEdheIh5OzVodhQzkqsluZVYUNzK46c2dB8dhDuUu1uIT+/Vi+Em74RNsn5FEF+BOO4TtNtb4MhdRihboQr4QhCDN1qZOwtxO4aAqtBRBH4cdLbanf6GSoD+MlizZm72SZvId+aynGXu/tv/LmucicdLz38OWebYd+yIFsFJiQO5Y+H967rh7KZcqMWVsZLQXDiSqtazj7t3f8/RG904oH3P3Lbjg74qsf1+JLtuMu4NvwoxF13a71IfxEVK74RMGuL4FxYnp+dRtLz+nj4zk7vdV+3+MQRc3k+45tIsjaFUCVFi4mb9slUUGGcgRGAfpjULDBI0aAcW+/Tc/FP1T8etij2zsGeGqnaIYoyEuYims6I8M9RYlhT/R+rjP9ob79qW0iG1HJ1n3fnlJzpHzXLX9pl+4n6N4pucOjhSb0EXz/2xXWVynSr7Ohl8rVamiVPFb+Z5/MDs3Ihc8+EnyU3RY5XOO1tiELzfTu9jmrJtDvEUQhLIcCviQMJ08d1t6MPLeA3cftWwAUXvRl8lUaUSXagD6Cv3FH/MNzYqzLSv/9nmBDeC9HXHhU4KR7MTzafJ1cvEBw5EcwRXLo8z5BycZgXKdeIUgbp7BXX29DqMLfgqDpT50FcD+4yfQg0mWevea82pyTXGw2z3aFcsSDRsfzhvIzElXicCen1CqyXAbDBPpiPO5eiKPdNFvjNkDHQs3PB2t9424ymrve9HfbT3fBrbrk7LIgWBNy4JbhZJWimlyVDcOvcCfzBfBDkqr7ly08hnKfv16jgvVEtSj0Iv2vNjKNfhNzo1LWp1ZkLYYgAQpzvd2ST6oiEvB+l+O3OIF1puIpCoOBSXRbziCVCdwfzM2u6Q+NRsP3e6bdGq5r9grZR2f2wzO+zUBao+cObNlH2q/GcayxP4PVAj1ns9JGUuG9bn7V5nvuwbWtRhE6pZ0raoG6p9AxocRcxrhbnFDSjten+f8BPzjbfVU20WT39wkQ3kWSK105VbzWmoMWJ28tfLjHYfJatqeuwPdol7I8/8/yYMtDnOxLrBX1416LQA3QV+NoLGZ5yx/PzR/FiJOjT8BncOHvO9Xi8qpQ4YMz84dCIBw/xbEF7WWloaOyFJ9By9cKlTAMXNGwHv29dxmriccUPw51QfjKxN/2f2ncdHiCQg52OwA8meWfXfEtaCkkfJSl+ttACP9gXea5evKUdr1w+ynJUi2PCkcCPZhPCejnytWm55A0MC0spNeNwkV4mq8tylYvf9hhLkrwoCwCJoMQ8+MsdH6e/kcWdHDzuPW2jxexDJZzd0Y7A5zM1pUHs4GxMz6sEwKetjNCp6k5I+8nF/Rj/8XPl5wV3N5Y/HB8qKm67bn7g9pCnw7f9ZAuKwE81zNv41W1I6xlPkIrPWFPrTv5HVYlu18/BzIbhZjGqgxaaV/EL4fZZ765nMuA8d0nI6VF7xXgDfXsIl6F85N1v35vGpuSfcUPSEYsTfL/xdKowc0smLrIzw9GRG3PSmQrzclXlAnIja/dhG55mO/Z+2Lc9Z9ftj5RtccxdKo7jmTKWOzkncUIAClWyNSsgOMzhP2kr/zFaUuK0hHSHZdZZnAYdfI4R81PXcqa6699juG9k+FxB2J6TL80D6LPlYLpvyyC1r0Pxw/3PHPRvE5t5LCfmoPVhzBXW2vjqE3bjlHe+qvt27mhNsjAo3QfSLzzShyYUOCpqh4GnPzhbElYlDtLYvOOP4TL9ZMJtyXqHAGrS0qQpld31r2QxQR9+4sSzO0ob4Vcjb3Sm4CglvBAPan6bZwebuac+7sOD6P0qrxBrFdtyP2AQb2BAMYttBWY/iJJIrKzISPyFviztoixut2GdQN3k7RK5YzhIU6NCigwvKqiRzfQrnaItYYczyD6ylBROrl4q55HXTWOv7nTeTofzwQYzB0O9O5Y3UHfT/JV8AwYweDJ9Z1P7mYNLR/yJ6oiJ1YGiI7AB22kK3v35MwzG/Nn3X+AD+o7zDLPrEG/sgD7sYa+WEgFjRs3mimtCFYw/3rloCkHThHW7AirVrqMCk9PTZ/ApnnJPbcxhQ5eOSJc55483Pn8kcluDTQ4WwccR38xSFiqxrPlnMHA+dEWB+Qu2nlzMzDAeahAMobf1mc22rQeMVmCQuOwPXeQEVpr2i39iHsG1KaAMMrjPHwc+Kb9t6zshU6bCawWz8XFQYRij0hJmnXV8al/5XHQ3EwjbBIjNNRxh/5/446NLua22olob6s5pYc2QPzMvHbMFUPS2vp4FfQhZ4Q8wtZFUDwyjbp71HkLyzht/DB7w4ysWH/jMx9Vf52WYuxBAtHjhWIejc8kEzUkKXCvNJEznJetjZNgD2YlM3USmZrut4zWdjAK8UbKL8EJ2HDGu5rPyyClo5NIrauVdgRZo8/KKkm47R8/Vy7LMSLcsmnIb+hj7zQB+jne/v+F02Chh9gsV9nDXaDe2I9GX+Ba7Fp30grl8CUpEfpSszldODP3lWwQs/Hjv/oIfBB8X/PDcV1QYug5M1Ozm6ZiVzSEp54zBzt/aiOlJWy6xUuhSqD5p8RQ7m3bDDTiEnNAyuu6reyD+2uv+WPozLH1b/pBUBXuPf/8OFhXkudeCPl/dIx4KRNh3Hr2PeBH4xTxBqJgshf5t9XsFw9kf2adnAujEZpePM0SA2WpHq4cjpqXT75VC+bKc9vV98Dc3Rf2GPJoGztdqCW6yrqMWGS+q2rhTFmdNYfcUqZpc16LQWzlNMLe3EDSEfjvAeYmeDmeR5RhfQNhzgR2XJo18WBPk6xzxko76toWwcsGCWVD0z3RUvsj5vIsX1Eb0wEcp/F/8YfiTrfAw30uXaRx6x8FPlsmdYzSGS3qGohJG17jhzfNs7xBc5qlyD6S9m91hbmqfeeDsED7L4kA1SvSYD5qhBpiUYO7ywKl6oMsrTnwDZ6IC1rsFSxuvZ4/h+w4GUUaYHRue0HUiwRDPxzZc5kYj7MJamk1gH8fJBJTrhIDPs1s8BEfN3kNi2KwvkH+x+dQSr/m68/24BcO3fdz+/fvXU++HLIPr7kfrGsDPofqV1795zHIl13q9iKiiRWILB1Hbox1hRMi9r7iglJcj7/iVHTQHVVVMP7QCP7KCgf6kZRLn5WEuVZhxcE+MXArYFIL3oUn/z0ViwhG4zdg6+VmpuXq5yliL7SeI+xf1E9cXwzAKXEFGY/r+d9cpYZv/Hhr9ewWeCyREuBHifQSrzGRJjzUbioH3zBG9Invwh41qh+wvKJ3tG0ldIewR6y7GGpF9K/9ZD2ye8fFqeL7DhKVhbk4DHtgbTkswe3lrHd8KnmY+VeI3eE2YaNWAwg8sB93pj6OJh5h2HHss9KNd96OMmglj/eL9pheXQDH90ntlrwkoGq/XeHnMp1RounbFmH99Xa+YGFG8rVlykVLm/Iho22o+3RWkAd+BT+XOH8eznQcIbCkf0lTradzrCo5IBB/GPqKvy9mqq72u5pk2bwE2L/NsCgSMqchUOTDOtg28cO+D6ndIYBZolXDb1yDYJcBPZEEtaNYPRKmI1UuBHqyYGi4+yQK9Uz4G9pMDy9p0R9vCLewvWj5e19p9Hb4/CAI7wM+foOTD7UU2n4GUa3Uc1uJ73SPFc8ThwRZZ6fnKdpfVS/W0zGSMkfY9R3ssZPJd8HP5KhsOkTFS21CMUfzQRhxsPNtW3tai77UaLrpokB+PHdQ7K3SziXrbx23zAsgPX/gxquSGH1otMV2tFsBvhd4dtStjfdjxXV800YOCCwE/I6oCb1bMGNb4JtZ1rBvgzxF/ot4FJ8EIUay85RnbfWkn+P5ipAH6Or7OYRJj0RuBWQPGU5p9MLuEq1xVT8qf115pv7NHfb/tG/ALXdiiJu6INz77nstolL3gNcpiqHsXmvtiPw7vtbn6rLd+a32sijK2APkS4uYrmMvPHWTQVWWwkznUW8e3ftsGR41oi36L61rGUtvkls8OFpOqOh3D/65XzqT1RINCwG8A/PRBCdNxRFmSojum8RMj1Xh9MkumrCNl1HWuo0533xAYbYs3qERrwvJnP1gA2+Hajv814UYfiDtzxf2O9dgIpyIp3BwYPg3B1ewrgzGAC18svfDvGFTgAbHCpSxD0AiDWoz9wQF+EZt1eLZIq1jQGhqXB9idwfHl6j3hbQ0VLqYqbl3a2xpU1ntYgveSRT0M7Xpc3vQtF/E0EnVwwUUuAmiICLel4mGOkBo91r1nnNmYTvp86nvzeVktVVig82sRdsiOux9m4OvsjisgBLguZpn7xrLFTTJOuEEMYu+CYEIMLvfXQ1r+fdt4QblyWfALAhvwqn/lBb+2YaCPJLhcancYxlG3zN3LalAEqXMPqgUoElTrwt7NSlUVeQWwC4a2c9ax0Y2pj9oUvP7B7fqSPsBXoX48DpIS2RPH+g829A/SrP9qfbK1+3lIQ1ZuwV0/45troShUPd34APavAAj/a9ZZbuywblk3kwi/CGXrGbq7cLnLydYf2uHnpnTCJzZe4t+mhcunPWJu3kd84x9uaHcWTudd+IBiSG9pntorciz63b63fdd4KUU76bwfYOnpKVrnXq/euBOvgnhKZjtYUed/Lnxewwpq2YbteO+wj+nOdIVJL0RgcUHxmZ4aAUe+mlOGb35Oz7BU1Sd1F/rmuvYQrSDhDwpujv1m3+06XnaOf/9+lCyrbp9SfmeyqZWJoNGrrCnyW/gmnqsPSgNtFI2mzZLbW2NmKX+GyXqww3SMNQZRJjmN1rMkRMbx8mQvC6FSY3FQcn3QFOt4aWDoOYiz4MVn/MIPW/0Hj/JjuxdFIzQn+lhglHq7E/hjdCurH+CHRgJUHzwsGgP0MJ6gXBc2fm6nsyrbSsbllK6eJGFJ7W7Fw1/WGyanheB0c811ECJifp6mdRB3ibbUODrg8jC90dYNpVjwIQKJft6k90qoE4TvkxxcBql+DAW8Dn/SfMqOHcnz7D7h55B0BT9cpVqN92aBbgRrRYU2FCq8lLDKq3yTsjW2KEwdzWcusBXtYPjJ8x+sD9RiHvEvlHF4MLb42NVfjnz/QLOmm1IHO91Z0ILiR2K/hRMFlPbB9zGK49G1yPTz3DQogKlWIihY1934JFKunwAIFG/SNel35FQXotqN2ePi0s2xnLZ1shrogwR+39Y3C+nsT2SG46kXViMcCBCEVn3qchczpBLRtjraptDHaotI+GGu65U/XRcZLs2AXfBxDu9/++djeJlX2I0Ir0xnORC+cASHhglLUqQbxXx4sPsqCLN9EaqlQ7YQ4OdAEqLG9iMA7Humdj9q09sNMfLb44H/mxN8RcPLDm7iGCdY3BB0rxQ29AYZeITfbOpaWZ0xbOimwSK0Hw2aTON9bbqcu+XpedpF1u5cId4P5hET9u3U+rH6jfCNaC6sCcIgxilLoWE15dROP8lZRB8o9UNZtgWv3RDB9xD+lUN7m1xP1XlWyNuQ1YuwXqB4uJzOMhVHaQhnKPIigiOuXrxN7kvPEHsE0LYQ+ouxlglHISM7kGOHnn7WLhz83usgpY/os3rCi3qa3toiwGEFRXovN3BVkOA5MSxmbB9MBhV10gBB7mNopv+FH24MZOLijqPdvoMJD15ZpUy7An6J7arwjjWusix9OE3YRmsVi6Kpdf35KF4Nfl3fnY+Q05I+WfePxxHrQ/V///4BGQWTImAHUnNt5KqXFBZb8IIJOV6T03bo6L16CfbgfDSjABqfjBFeZ8Bt77tYp10Kxr/tjoPaqXcPiKuwmP7cCU8cpohvTWExeDVRRubNWsT8+ROi4rlSlmFcpurQfgXtVb2WW3v5qcvGIBcNX7WTDZ3CzKpCch1aTyfUKuF5ID8w+l8upOciTB3XhcPrpBLp+MDg65mefJk8cdiHsX8Ipz9O588FzbqB/3iV6gQMwYFFbFfgI/rnz99/9dFn7BZq0/9BjIe5wh1Q/ST1G8WvNgp5xYbLYlUrMshIj8DYaQzTFLWbYZsDl243K/+QvWf2cN0OZ1DBz0vqNA8PJUXhI9idI7M1cWQXuVnDo/wmcuuRC0rsKfJ/8AezwlZ8KsqBdngbNvYY/G5WbAL8oNI56fVSZ1CFTyfo676MliDwuzefL6UbyxjZQAGVROwlERx90Jnfcluq3Wmav4qwllbViPcTnuo4lu/3hFYMg9A7xgyJxziO9ijjOh1yqinjVO4csXjRBMUYi9sH8agt6ducAREwPDvrExVkIMT55PZ97j688c57uyMq1mWUP8hv8Cez0JNAf0zMWekG788i6tp8aqMzE4FQ/Xi3cyDIJ6VUXZ/YExpzKPPxCZs8zJ3Yv+uclVmZ8XPmmdQFgOk8NHIkg6v3eCGvsdJ9UuPQH16Zi1odfiKcg1fH+vPYD1RCHjT87BLVL3pXXY4NBRL21iNG8SFuN2vf78bS7GZ23UwzHN79MIgW00H2EL2CGhohM4mvKIp9KnOnHswkUijJYOKgFwshxmNszSa+kPuqfmOQ7wsdn0lHFcLzosnkIouKMOd4ONHwHxE3H8/PzWDtqXed6lrlhGuluEPwJFsbr7LHvaZWxoelVk4cli74BUx8cBr4fIpoVM5GF4WqVRWQ814r7SP/hBYDhw51DBMUmn549F3KXfAZwjLQLzlZJ2ePNY6F8FqwfkfkA1BYcv2Cvy/4mthpShIguv98x6IUlCtBZ3sxRx5lAfUuNvdcGnCf2JQelunnArMAaT7xCoPLtUSs4J/G2YN/nZUIjhZvFHKa3OJRVpJwkZ70B3aeFlI3/NB64k0zXhFck5gUlVxZ0Dpjek9iVK1lESHpRWVcD1vaWOJ2bFEOD+j1HyseEZzeyHMFGRvBsHzSBH6893D2C5W2PjjbqfFAq98Fc5SjAn3KnZpus+w+jcF6rMqqVkWhTGGj0lZ9NPlZBibr3ZXvLulW4OsqU3+WcBKIynyWDg5fYh2rbI7G2HdN+OnZpUz42Xyw/KXOGP8z8fE8prBGBZOZvAsXvpfr4DeWPCp2Nhju4dEfRsBP7afSpFKl1KWmLPdGvvF8TTegt+/TOLyzfjeTzydcB3GHhfkncrSKIh+6OOK0PcryHy0EphK4JRl236cpOPM4EERrus5io3nC6GXnC9no5Nd22683wo4Q3BuEoQsa7LIjqkPxSChpIVzEHIplsstHOHMHNVu2s0kdHG/39Ab+7AVAauerT62wduq67lMbA09E0RHT34yapWzJZ0XPYTwmB5ULXSsEyiBll7Qh/BFpsKsOvY0TgweGGdFV/uUTBg/GxJ7JI18MC48io8xReYM6VhY8xRN+l9FgO13SNZ4pmlsOwb1MyQ+Gp/sGWelFO4CqJWrXSRR2iK3Fma/DL4Orl5Oz33J2cI18SrbNKUUQlf1evYSAN4nI3PkmXxb0z27h7HdVP6/JpYPe71JeTjnrcVzb23VmBPj+g74/A5bneAywGdHHinV4ue3F3oxYBll6i7VCcx2HAV6EU76qnwbpdp5xdv9U8C17hi4lBz2MQqkrV6WR5o5RHZotFY2B65fSPumaL01VNDbq+PnoWBtVmwLNZyXqACKQsV2xrj/c06naRGM+WNnQS7DyWtC3w1y7O5EcjsN7OkNxHHjTp26uD1rA80uZGqtNRv3JZe6GnlfH1W5uWzse2hqFQISEWDr8yGOF32ekEzW880lsnSwI4ODcl6Xdtr0cVv2ebNRFCj7rYzdqN2FXcwR9dNUTsjQf5fR46KldMzSUKxbew3A0uZv90esiZ0TgRZS/M5ZT2494GjzsXYacroTGdht20SIxukFyC4TcE5UnWSY9MZUerjtnXEMVGA8gfaQ8G0/41e+MNUnGqFwJbYXNo/KZGdGmNp+P+YZK3/CzWGwq5Q2O67lg9QP8gEnrOWRYOLTC4BOHHA37TLSMCosX558pLbz1evAbltM1DWR6I4c6IkjayOJiszQ0GKSBRClWug0P8jQBwjTI5QRlrdMFx3IqhrbZyynitib61XEo/XJ6D6M4SHG4+QxQuy+S7XcuzzM/nx3l39hlFVqczvwClyWQdJwQZ+V95JaZXt1fn0/PwLQQKjlN4/xwnajvg1/U02WBQI/zXlrPCQocLucRxzWW5V4c6wjnT2xMx+vIzcVp0wjdummw+UykPaVA4mT2iI7JXRV5G53K3SR8L4NEPeRCe12rZGGbaA/ALyvTFMiP0MpoVSujssCvqu7fYqWVmTHpK5h0oUaKbTv11biHamP0e68v+FWuwf0eH6CGb9E7da43+y6q2tnwpnCLRkiCxKJUmX2TdrNtW9XtO/NqIPbZt5G1z1XrpCSl5Thi6AL6JEC1pYtVs7YNwhG2oYdF3zuCZqclJX5dIy7zTTFt67Hy3wNPraZcD+ESl5D6gFcDc6be4pKO8YCHB40b77YZzYnEH+ep28H37Rn0ivXIVptr8+t4mWCmOkzyU3pmEMHRyJruTCbKSIyQXoS7VpWu63di8J61CX3Bh5sYk1SdkoHzGa4HSsnch3f9D/xqtiHagtwZjS50LeJGos/UoOc1TcbeBcaDZhxLJNWQcMZ3Gu5lZw64OXnAj7ZDJSPd8YHI7pKKPZI9uXsYqEO6ekRpOeh5hmFQ2tL7AoESaIcJEnokEK8wDyWhMlSIdncnz8RS/T7mRPXj+eYK2DzXAN3M8ioKmE0sMzifvnLRdIxxCF72L25X5HymL/yY7+jd3FKKYe162V/c6JOvm/mRdX/tPCd7JwJOx9quOjYllIGPgyqIC36MiWia8hIz5eaCXyLnM1SNlr8Cnb8c12Ycdq8v+AU2ChABem9VbfNRG1VkVWsUeQuSRFTGxCII/CSjjsciLm3wHMCaAEUJfx0vfodCRc0wPcPwdprKF8mJaUd4x9S9ddfV0R7aRqY1YOX5WzHpZkJv2A4f5j+hb1fXKeM651M0TOAe6Ro/r1Pc6Rgc933/Uzl7+ZfDc3nK6zDFfuPxdH+v73WiWiRGG9cYJ5ZMtESwy52ax6Ocpn1vxhjh2mVlPvAdEp2D2WFMnC2mADqdRVCSEPtw5pPwcYPH66Xrup1H0W1DmOnPXQIIJAChwrGw8Vfd+TE6d52N59nlwqP5rIL627+T2JFaOpNjDaOzqn2u//wBEmsKLKo7C7gyF/xqdPOQzr5UYY2ylt+d2iCTy4PuyRoV3By8GB6Nm9dZrg7PLPCbk0Ze8YzqBzUbwh3wZwSJsdkahXxV8sEFxbMph6nIV8vJDPTxeqZvSv/03cMgjEyYXMykLnhWLDVChissgrvzqn5gvbx/Rzyc53GAwVHkl9Wp4CNC+oDzo/GMYeFB2M1IOAJf+Q4YS7zBA6EQ5jUadetLvBH6CL8g++fDC2MJ2SXxDoFl6DAcduKhb3wMAr9JKK7w3Sf8KGK2U2bziSUKvV6Ct3DAcM5Co5J1HLdx6Mv1MPwGJn5oaFl8ygbEiNoUWava2s/nEwvuqmtUP8x+ZA4a6qaDT3AKExoh37hK+Ix4hwDPSk97XWNl0yVT6SIDJClkH9/pVPHskA+mlVcAn/8lNUKI33b1mwELUB/6tbpEECnZiF3mwYUodrR7BPGMbPi9r9wkFrATvSm3sewpVO6L97atXMTYGAtre9wFyeFumiauSJyBEcLUxJ1ekNO07iiPulte3qDAeddhDIB9jJfDyFiuqygn0Gx2nna6KZ2HUlc4TttuJoi3RBeSzlkfFGoU0YVO+TCbt87h1F7gh8NfNSf1p08ykct0bCEMUehPsBGlXl9J02DEK+MjcvkaikKlsvk8n8r4rFAyda2y1pgNGu7ZGvCb/HBFGBy+rn1XYOEP+GFI+uCkeSrCj3OeUPvpMDjw5z2uR5fvftguTM2tf5/INuOzO4GQLZTQb5Yk5qliXZtRKJZw7MXT75dz6ZgnT/jBzhrNp55AGUMWgk9J7+Nr6c5E4hydzvDQ4cFZ4rj1e1/3PU5B+zbGBcKs4JS4XCfe3L1D8zk108rtpXCphT7GW7mogrfS5vXfTbElKrkNHY4G8UhTuSE/b0fOnzjXPMaLLko6t20u+OGslVMg/J7JvwJOmmhB0h5LqZgbn2BxKgQdQmdtrFXGaAx+9ef1/HxqzqMqEn7VPEsf5K9jgJdZHw81ip/BC1dOedYoY99m7k4wPZOaBX6VD1apNWalz07tmPwUyGFf8CHqahPL73FUIIBhTeojY6ArH/EJ4SJzsT0O2xwHUsZU0hp2vJVLzXTRL6jr2iO7BAjdrC2aqI8jNodtHpu9bAdIuKGdyEAu67FNhS5LECRiLpB8uJj9DGqGCXciHi6rl4BDrIH760lrXWzcFp43zTUKEoPbvt8SW5vtoYO1+oBg3wcMdK4LGj89FwrVb0HkRv3W6BoVgjiu42jKtIbyqlbfbwCOeXASmCFZDFaBWJNsoz6v52vGEi3jZyOSPqIE0mFfI9B+G/q67vdHq32sWfyWEyFntFrC6mWe/Rk42gn+xvEHfo+tvBUYfIw5wcnwR8t2SCEmeX6bH0lpI5HUvMw3FzOG6IPlYXXC0ZKStLNG81nRzEc8flYwuLe2fL6Cw+HhiZoAxYP3Ho/OgnMeck/4K4nrqhY43sjsl6TuiW3wlelA37Y7nkjk/+U33G/c/v04LkzX8xFXzHYTbbAfY7k1d1IETpojfy8Xc3m67n4ck7Cz9sgE8HPncueU10k327bXpt57ppycVnzXj9rYwphsjPHaWvVBHDGGDGst4ee66x6sv2HiztE7hVxNo/g0R89Yk9qo471e4dZYvfiiQV9epzRDx6Cwlt2xjjt+oU/tnJsu65fR6HQNOCksTIpIK8mF4tJkuLpBATOIWqzreoepRcKkAnfGcsp7P03HuA0Py5ecnkDTzlMT44ZlOD5SFEF9CT8ej/Y4pvVhs05Jl+OaU2c+kPmRJKt1BGNMxrhwm31Oh1EJJiwI6jozbyqbpvcoHVDwu9nbK48M+EvJHn7pECaGhj2cXoFBk/OHwafYHZsjS1kVfQQ1EkI18Gg4fnoF8QmuQRwD/BJoT0X+fF5Pb1D2MIZrrTRWn7wkZTRE+zAb5fTZtw3sgbHWXrLMfriF4F7F2Y/NZCm6UjSOtE/CY/6dnGQ/X8r5nRIiNJeSAUmblHvlMo7FMRCmI/V0EM41hdjGTMEhyM9jWQz4GSjV5q57qkMOG1vTrFOcn4GSJOS7E356Ify8P9YY7b4fjzFHG2cQtC7O558Ukg3X2T1okqmvz/QKZSAKYytvynZrH/+GH01UCR9bO9lyX8Hm55wLUTEsr7H7HB4SyFJO3yGRpDPvOxJxWf00LoAMKHLR+3La1OnDh7t32D3YBkEI2tYm21o3jEBQrH2fWh4BpTM8qece6PPuZ+VWOSxMoZwA09eQrawv5/b3+y2bUoFf08D0xmg9q8b6eU5YWGq/3+jrAlwGN8mzil5BgsTTRCCFoeZmFP66Y+TQev3bbLIZVhNe9AdHjXVS2ZY6rjEfK6RibfugvQIzKfHnJsJUdIXyNEaMLYAhHpQN+ZexIIk0M8CkCw+dU4Z0ssPnlNJyG00kCanF89f3iCHyHR7elPNSIQcL6WjIHuByrO09/KG6Uzc2PuPRLd0T6o3sPxbvSlh62Q+puMBffaCLvCX5vMsS0NrjdBfu/ZRbHNZddd0J/LzCwcFG8/m8kgf6omwTjMF7CiaYVTWfu/GzVxAZbKVWLucuvMA8LSDIrM6ksCoMV/WbwDZrSDMTgQLNksbLXfIyyJLVJn5AWZR35gqBJxFIJWjjW8nrA+soJr8J+RDcjuLuB1IiZ736H8KiP/PZ+WMtMW5N2140K0yqztTk9MIhAocHQAPskWBWSTgaH484DKsXm910wU/Tv7gKLtgf6vtV+jJTEvP4+PX1C338BuoSJLN1Qtk/6Gbz6LF1Gpk/A+4cNLjZ5mv3AvjBr0dz9QJZqk+gAaTglIKaVznSApIK4KaesIkBY79WOZoUTczq84Q9a600WeQR8Fsgjatr9R/0VQ7LNa8VyBQRL2hkXqq6jkilVZUshFH8wTOUiux5Y8cvZk+Y/0Rla/axxWkBHLEdeUU5uYU5x9wZmxotTfkDvkPooh4JR0Bwkg8zeWStTJIBpEFMaNdhz9jixilGLIbhR4jEaItNHcSB8HfRGFAayiltTtDxLRn+GMtjB/y0g9ITJNJn8sszFdleBRAAxPEYzwYYpAutlnF1UuhKc9YtffYG8RXurFVPeO6G1xOHYg9jcZirc/STxe/nY46Iu7tic6nQs2SeaIA1Qd8VnFotiq9E8HoxAPDaysCIV3oqWaZ7rXTWGvF7yFo7j8dFjnRzP8Yu4He5pCJg9vPVglVSdyqBH07LqGUtSQyikMV5r7gVZ9ecMMKOFi1lQVuY+/DH2+DWNvEBmSC1KIQrZQ7FREXuVJa+grOnXxyqX/8Pwr7P3C0KGtd//8oDlLvHo9WMeHh9okSsfFcvILyT4r0zEnjE4+0uk3nA7yP8wiAup3wD6/JOZiRHcX3wN/FoJe2W4hI0z6s9VqamtQOMXEHxFEtFbmVaIbESfle2e8auJJywVo2UmQaP41pKMJm34CiXdKbBSHXOdTgXjEsIazdK1zFrk2I0nyeMWg3jEJgJn90pgz4p8vLqxc7NuS7WnPnwLGNpi9cFLn74SpfZ9mlNZTn8UUbNdjqFyvXJXOcGv6GzGZmbgjsit+7YLuBeGsJslIGZ6agFfPsOtjrRl6ORBFtQHW3KaXFgoSEwFDsLPD49P/Ej5umirsPJMxaSD1U0x4GrHNd2e4OdnV1e6Yk02M7Ny95D4+IxuOmkk5jPw0YbqlwBYEJewHrAA91JLhpIshhloB/ZwXd8bOVD8Jei10e3nKSepmdW6Qn2dsgFlh7Mg1H+eLyPiATNWg7p3CnLedQkJkbP9/wd2GvUEJBBwWkwdxv/+SBk7WOt7G6s1/ao0cv7U/XgunByV1urOmhAXujqZPWyhMQsQ8KPNno/8GvKa104TLdJ7CVCFeeIYWgKfB/LizIEVQTTmKdxfBCfm6Dvbj35SiX84C57IhbxB36dGfbDILbogKHJMex4a0DxAMp1WGYTr2dAC3vYcyNl9mNxWL1chwevwbuU2e9yoyjvrO+vm/VWir1uecHv23weEy4jsWTO4STXhn+UHCNwjXYwWAEj5Sn/CpcGy00nCKicTR4yVbDgrHN7u88MKgEEdzgyA3/obqJWdWT9+zyfHPwgqKJCDfAT+ss1jHn2RXwCErcxpFTkBp+CtbpZ39P+XrOV1YGPZtYFu09MJ5o3++SdwWqRz9A27v/wRjwuRzBJECGVAfujymDbWQr4POz6+FrnP158c71TOOYd/W58F/jOt17zM9rkpQfbiSJj/5/86/nQ2DVA+7q+30cUkkuxrc2+4hfw8lhXdaZewr4XSbnuioQgJwdB6bhS41UjCwPcAWswx3DbPFH36I4OixoVYdTy2MYHFRJntBEr0gqv8rQk9XwG7j0TTqbqHbJNeXvo45FgYFrXYk2qTS1R9LBnrL4zuOy/auxeE1czeLOpWukLf3gDUUgZ69pibEhh29TMyKcQ0rY5PMnVK6XiWr0sIUSodQNmP9CiuYC/4Dcxm4E0spvWQsOXgqyyATYI6EubG35oLVec+ajzw7mCP4K4Q+uJtgHVb0nLPKfFgVoG+IVUzd0yeO5iUjohiFzS4CViRRQPleH32FXIEfD+y7tmwtHsvmd3HxaGd8Hp7Deyxv/AD3sW8fwdfrlcluMakawB2Xu549W8o/ahyaYOZGjHnbrichILOUwxGukapKLCCrDT+on94ecDqUK3t/sZENqL9ahp9wCGiTq4FAM/Ksda0PchFdvEhsQtF+S7TJph50m+NpgD3RkvGZnO9sC2XB7pdX/XYMpB/ckvdJ8pQNigLAQg8KDaozxDO9FHM10s+XBeSLo4jqS0N5itMQ8K+RoG9BQK+6dwZehQESObkHjsx14j8lZeixEud5sWLyQYTzCOJXn4RuLfknIRe94XIk/E+9BMY1wyR7/QLR/TBbPbBei7vNagrT08ZLKLzIC+E9TFssSPOU041SOfcgSWi5UG/sZhk/LXoPgt1Yk334ndJq7NQlJGcpF+J/14vNVDJ3Qt4BMpA8aZYilEbBVqXTBEYociplQ9YzPE32jkBvqD9Ut+vkiq1/H4Ywiuc9ZgMDDwzgWz+bMILryurMC0VHAYCRAKptNjhTVSygBlXyFu6kOLmPZrvsMF/dYVTSMoac1YtuXvfScsavGk7uBurzwHcevfNIK+C34w4PJQZJ79P5MTssir43v3y4xvm1XwcHCN6Vq94OzunPZOFKCipUY6D7o+OTywy55nTw1j227r2sLuuJy+ni537Ev5f6vfOG5bLPuekdmXzzquWGIKiiLerrfyPF8hE1NjYZfaYf5AM1Flhcyt7KFnsQG5MU5s80NlylbBZBD9J96xHoeHC31a04S9Jjfs2qgoCY3wtVx85c+RCxruXvidT3qd8tEf067Qg9pGeYjaGuk+JccyMGDA7VL83Ia2e0RmNLOZczaQRgwp7dGMsHA/1HLp+9YjQhzhKX7A/ybdL2jleI08WW0d5kuv07FhYrZNjjBr2Nf3dpVW2sUEwMz3a2zWvTzWElEFIPc/4W4NH+WX38PpcRvQobs92DDuxUOl9CxQBOGbKpqjEMuxjEff6/jo03keTGMhUzjQ1OSC3+Fh+98tdLUMJ9744vlvdTr1+53yvvVv80BedQy+Bo9Fah8mv+Sq2uNb1olniFtwnPfKX98ltJ+m1ix/wB8qp6r/HAXOIqc3ER28h8dL6OBAd3bhtaSc9qiLIA7IcEWbzzMUl/rjC7+CNY4sbHRw2Ep+bwtTO9EGFHpbiQVo5NwAXllZttO0lignDJTGyX2U1nMS+PkOouDUBaxeinOmyeQpXs7QiICOPcO0Mz8Xjb2Aqwy8XjD7Vez5EwcqCh4W9z08MNsd2wOs8Mavz9q6bsiM+pWlMv1f+JX0RX5s/T7t4AGPKyse/GzIFsAg/EfSf5vpa2nQJHdCKw0qHNTuWasiVyl9pP3satU5kHydq2K5PwV/oSiyNjrZeUai6+dDCpmGHpe441vUeI59J069nXfdiUVjp7+2tcCf1nZ962bfzLQaEay/39ekgO5zTngPSVuJ8sf1OY610dPK4zhcyv3RFcew4maOGZhqZsb5RZH0J6/q/dC3HgL/DO1dwjwGw3mkyaD+pfWY9g13hBUhNsd73eGzDmGK0HhzSk+9xWabpmLdmwKrnwZrvKfvcHLwBxyUIYr/kQ5T+xQiohNyevoUf/IezkQaJcIA+vU8NlCoelbAgIduIPzU3jkIh4XqFU7y/Avujc70hjp/7/f9jU0v7vQaAgdQ/6T5BPPBMJLWeZNp5aMuzwCYLXD7kpXxBfCHKfX1MfWfuim4wvIm6nHaY0CupjaGHOfllTKIsUh8pM3uvJwJ8GuE1Vnw7nDlWvFiJwcJVEDEG121r6X1SyPPNO/u+AlFngp+JiR/ot6JuxKcKkTxMJWlW04HV/VwNZ85cfYL5/K8lSfPZSGrJeVkDmk+ETAGcj4oIL+WmamDgRY2/TfpDOdmEEPVdSYpeUu5fBFaMjzadiWL83+qXzmOSLNr1g1vj3ErVxg6MOGOP3cs/6BuTBM8Pq+vxrpzQfPYMeOh8vmIZoaIEh2pdd2McwOMTsw0mmyEvxRA/jTq4yFMY/wwqYWWURCWSziaXRN+6D99587jATrX5VgrX1a/Szut/Vrb1ZhoJ3FpFjtRdJ9Q8aExD1L+8DSb9rGnhJVj6HfXpX7o0jqMJbM4Vn/TYZwzECnZnMAWDXKuYLXD/1bOgUJTgyg9oGOFYdK0H9vQFnE9chz3dUcwKr5FdJ3JnsY9W7EPky1K+ijwuwPf727ucfHz4VTuPOj7G7ZhoxEGhezHwTY5NwLNS3Ub9CFhsOO6Dzi3D48HinJqhyvZCGuc04PpkumthxifZKXtfOec3vt+FOu77t/b0GsYC9Sqvq8QSr33PzgPwmmitt19++P8q4R1BBlzzJnlD2+IV103mcrIRaWYjnGN+MeplujrYK9ZrOtuiwyL1znpnFj90i/4TTf8eHKYhF0mFj/Xjynx6OKx3gcxo73bzzJeCe6juJOQuCaKo1KczEYXTlcZ2oWf4Q8PDzPh1y2wsFoYnbKQVZbsrXiocBKjiWDl/K8v+OaAcu2Xb/Vb6Hjz/zF2LeqVoujWLYpuxCAoYlA2gu//judbP5pKX2bm5Jye6eqprkolLv/buhxsre88KggUnrQiT2yW2v8b/OD2csY6zfNEVp90QxqwS/d1wXIu8Kt+we/OeNCOQ3S+75V9fYngAsmpEQ4jBr1/8PbwlA25U2dlQi8/u3Mc4Pt0lMJcooCwtCAA3ouXq4PdFrvUdc6JxrzueTd3DENETq+4dXwDWRs683Se72mK6D4hZGFOO5M4TX8FfuucaHk1nQMb12mIkfLEcGfQ6pf37lgCoVOi0z+ePNKdn5qeQtUwsKlhIgPHTRdAq7av4cUra2OOyQma/BzS1OjvAD8nq2moU03ZPetZ8VpWMMswr1Q5iT7PZLoxmOIKAlOn2+HFZs1BYFGXydDc/iCwKN/8MJ8zdSvThNvDq6xesPZsDKetAsyYkULOKphCZW5Jmt/nKLppsylNzDlWZmsswhzf8vl6cQX4jR3MKUr1oyGblmRknUXH2II/iXz6z0dD8p4tDxxaNZtBIb7RdwTXp3jKyh2GNNEIkthdgR9KT08jXlU2LLS2/PGRwI/KFFg/MTm0waj7n6aU4uGH+oEfUWXq4lzxeM7joSTSdIGfoM0n2oKit0XqjzmQV3uZgE3E53IkE9auh9ZPl0T6Zln2pdzDDDifmn1/vTE8QP6tTYGfpUJMnkr+hmDJfAL8zn/C7w6hH16vqSRYFG7Mi3zdznmtX8RvDffwh1/KjjB3V0WqqZq9krCK1U5+FuCvNyoPMVl7+vo1CWFzEiRqYR+8LN3yWT4iF0AhiMGW02537z3H8eqw++yESDMNVDiwdxO9nolUP73mFAh+tBDdthxjPLOvPG6kzjFrnEnRaHcriwSCAcF2KZMB+Q/QiYg/7LaiARzHnLJA13mTZEo02bnGskcHbb8KBVrEJ0+pyvM6v6yMMc5R0niAwy2WwU5qZOe0oUpzfa5nPF9+tTgVGzibGSGq4NgxKoiFyEJwiIp4V6hqhnpN7HOw+oxx8xHrjCfwyK7rD5mXlmxnPSf8TI5HXDdcq0sFpi8UvyvDniWfMaFTt1xMG2kcthgjvobg8+C4s+WYUIFx6hnHsQvQQI/sPkzcbPebXCZFgV+LhCCt8U2laMs433v3pFxBn3RHjnELoUUqARoTUBYf+FU3/IrAvdhZ1/0fdBEaq6roaevyp/7zPxNpbSVzvrrc6EvxI/itP/BDmE9Tmk+CXwtfEGOpbT9I5d7shjIeqqptrbzht2vAL1NqyM8H0ixGCuYk+BljES9qqPm8U+DqP/CT8Hwhj05f/9583lNiKZe3rwHG93tefMVy8Rzqea5DLQG/0nnK3iIWjG5sBL9PQEyGdDrwz2IK/gTeRCkmciU+z5Ppz0djk9+69gP42XLy7TpRFIfFlKKwLUwWqlF7N3V7ouKWtg02I9PUZSu6KcUkoViTSdy4La+ZLTLYjAUbDXcs8kKGpc0nOT2USdw/YX7e3UwtvWf8LrCQFsn+Al+JBVwHgh/cP1HDA5HCssUDKvvAh3oiqeA8xXKMr3CGCeGQwcEAYoroTyPYVN8+Q6mNvLgpaZYrUrhLKy3sL0wakrr0BKuuVOa9i9sayGRxq6p+AytW3/sZw228Jw36zq6EPljCj5c7tN2vS2mN0NZLBchjPd5jJH7uupjxMuPXtjmQ2nOXUsxxek2QJSYG/8hGMUsWeqh+dF4gCjm+TTStA340/jlJq7Sl7dJEhnSI/44xk6/RhSCBo0FrIKujAW8OWkzj9ss4eAlW4a/w61HMnh/e+CsUMxweZv8XzktV8o9oYiRX67WEkaH3xOai/6l+DucBc2iqfjkYBCSrnhuymNDOgQtnrIPaVi1cXg6CaUuHhzGmkXYurkzZIzvJsdCZG36MNKi7Pp7Zb/1laXbDr/d/ms/6gV3568ea20cyvik5Jlb6FwE1zSsMTsBeLId3z+l1AFNBMJWbD3Vhuf2EoD8LdrMIfYdVbT7B/k5MjDtQp1vXBgf0LcJS9Svxr89oR+qhcurbKSWzUXuCGS6nt/Z6DoPn3ZS3xIPtOtGnUhFxHqUzfOxh+qSl4EbuEfYMY0O6IZ3WeFLnckdw1LzsGmG/pQ3bMBIB/AAteeQS+GIaMg9pJv2D8BwIpTMEfDfBVIGgI9bpheiPWK8kiQdAJVU957B1mM4M6h4ae9IpKTUuC0/Ac3B7g0AjG2j4y2udlDLx4rhi3dsWWeAHTncGoqAkefzdHM/xcYg/CX2Kj83lsNfa3TUypg7llKmotG2w5yhfMQgROlCDshMds/Gc59d7Os+YzulMhfSg7+J3PO+4rgwKtCvrGEx6CH6Lpmli+XSGjV2CiCtAbe0cVkhLCHpJ6E5CWA4zjgesiWj14p6jwh/40X2P0sNKtgpVPWR7lBB4SnLovf9T/EBs6UmrNJBfWl3ESjf8iiXyGg2l9RzwernMFzafJFZGXqOv6w2nHm+tpHm9Ctwul0NogO17iNt1Sr8yG1k6Mx0e9Ci+kW6rZYkWHxv2FDQvf1U/T0loD/xWgt8fN/z7SF/m+f6B3zrHVM0lVoF4+lLah9BW4Pf57O4P/PIWxUeHsH8+raLz+y6g9vFzEsx8zL4vnw7fLac/y/7ZO/F8QwVdm8r392acjUoW/CHmaoKR7TZR7vowJNl1cNbMfS86GUsDu5X1J99sRaqEwLJ2TGQG13fStyst0kpXIfxhKcC2bFv2JHDA2YIk+JFjx6gMI9FIvtJ+BZz2QLxNveB9SVMkG1D4MuFVI31IxM07bSVvo2yHWR62bksI0xT74UXWMbRyUUK0Dl6j1uoFCtvAMqrgqAykynCxuU4y3nwiU4xi5yb7yMja07WW6T+Zf5QOw565EJy4C9cKoQPR0kY6uUuhu872nPOIJylh0clcsILzTjiI0yJHK0roY+RerjsbqNBCmcvyDwYfJHZ5J9QV8NEuTUOZNQ/cir5DmhCcPV0w2tmYzwz4IQzecFKH/zv8iAeD+lcuZ6U1exWH1/NuMm8D9rIPvbF4T4ZrMdol+P1qPiGsNc0Bk/kHfou5VGupkGZilPnEccLBIpAzgh9OzA5jEK+JnPZFcInrypAggLbgm5zOTDMi2x3wo8/X35bUN/z6uwT65/DwC3H1b55Mj6zCJ6c45p6Y5TCZR/ELdf8cHu7qp7nDCNh8dLCR5wTTK4cm0yBQoMGZQPsTOfAa7HsSVX92DAkfLTkt2krZg8N0+fY+pBclb9r9cbBp49s2ZTrqzImI2whKqKpepiioa4onNalbVQXkYRmdoIqXznHTjIU7Q8EkuBaQcvW+JzCbT9DWNPqyU9z+1BjChjkN+cr64rC4t2ZULPeCI3V9PBxN8Xp+J0EevzKk1zxhjQ/pIyFv0ctyHMvigk5TlJi8wIkxo2r0K19gkBjNlkYZm2GPBI3fqLC0TxpG6OkChyOl8QZVgu2goauekBV2j/pP5t8vv1NtGrBtgvwAlB9HL/wKniwdw0sqbrLiU+RMwJ+QdZJ3nGO8BfrSOU1n/MAb7gBB6W7C77r3l0YF2lqaIoBA2mTvMCI1xs6eB9EZQh99Ki7lGINd2mo/TLMfzlh8dwJukT1J2Kt+vembfV1TxuujFC9Nw1xi+oay4cQEURfQ3XtRT45L853pUOAH/ijFMqMvH811INQIej/A77quBYwXmO3h3wT+1nRc1HwuT/NpkbKDw4PNEPp9RXhiW5thrPTAD4cHBxIKTKfZWmwNQbx6EpSp8MkS8F6q3/lP9JWPUKofPmNwxU84SPV+PSmELNjn7A7BEXwfMVrR7OdaHuHgnNmyaMdxPDe9GT/MMR8/EHuAAtN15S1JudT4aT/171m8MCb0gz/cK+Bso4/uFWPecBSZXvMkOXgzDAt0IM7zDYpWaeMZUVyId43Kq3eN8x3CF4T6E+n3s+aE6jZlZ8lwfswpnScbS2YFiemYGUjxO61+QOvZCAthR7YI2JJg/r3J/rrw4oLHcoP8YCw7nDlAGgMMg5H2jLx0Smi9us7BV4nDAfRDTJqEkOlgIbVXtq4ZPDwucV2pmCuVCqjzrQG03GaY21t7d6FPdCH94TKsrpgG7Vvvju+OCC94V9lE4OPObdNmBQxtnBMdBJqWQm5hQwoB/UKft7sHv2aE4VpRRrDbrp9E0LAPQD9D79NlAfpA5zR6qBmHwaIyir5A7UE893Ac4QP4GRy6cXhQjpKhS/WryuGhxEef6/AjD3iER/e5z/flkE5uaFTvaKl/4+8BbU0JznfxQ8DR5cbLHEeJJfpmFU51SuEcnF5z/SrhQrElp6Vj6R/4NVi9wELakvo8DZPFHlE3hg4P4vtRu6NFHQ9Ge5f+DpQuhxO4XfvwG35zXf87AKuf5hM/rS70Aoy89EtaX4wOC/z2Bo0Owv2Oj9MLPq1pSosDmV/A7xmeAzvBrzfj1TjXPPjDEhTU/f3zp5fpuCTRdXd7242GG6cbcj9FpCzMHGes5XggeiJiwCxuEj3BcOOO+0IDRFrgrgNxP+W+u2ZMST93hbtiQL4nrOwdi3a/dW2PCRNZUAzZZKxxLhP9ugJiwsrgNM8Z1nMo2LkIQGBJM5KRCem7qv6cUPnKB5TnlT1PW0FQpMZmYR1zL1shomHfxwMEm+wOrduQ8ZYwax0FMUW0Umm2urSg40+Bcxxe1vR9KEC4qyB1iSzr8TCsEYGcrUO709oTbyWLrefmwF2bYMqtgztaMlKVzs7nlCjhGu+g5xO/1REHg4Gn/XlX3v+FjDHUPoa1y7KAEgg5gzM6rUyQH70ynC/Lp2G44+XUurAg2X2nTlnvxMS57ar9TXohYXt1k7XmH8bIb+3AvZ8hzN7rw9tnqe8fi8jhPlmTdwP4JtAbqUMdBpaL31T9dq2UxrbxNSWRoQMdcoFfyJaVzSe2TbTKkDYTkk96ISQ2EunMPPAjv79S/eofXd5f4Oec/N18/vtH/6f6lUQhKnv1WeAny+WhUK4bOrurAr82LG7DVT89+NLQDTvV6Hh2e1E9jGN6ddSq0M9omgYh4tDylSSGpxu93ZDwAEB549yxp3yu9QmDsddrCjAt7LgxrXE9zXwbPYt4JMlrZDSIjwqO75o3DTPNmKxkbH98lojYbDE9SM5kxX7srUnfnea5O2HwSZ5cdarXFQ+iyB72XC2HvSwSlKDj6iVP54S6gDcGXEh7gA1KH6cXop7hubCsZFYL5tr36HjKVcC2DI0nE1q7Vi+tCxlfTwezjwm2uiMowRXSSqfxB4BXBl8xBNeGKpDl/03GRzxMzkw1F+jMCJDGgRTHB+ScWqprEWEwFgLrgItkS8YB0vFpOFPEFudMZyc02mbgr6APpvGC6PIZ0hQEvH72ErYJ+LVotj/vV6HmHTp3Qyp+9KPWPV/2DxuGmsn+04ZwHJj62M7G/wQ/wAVGjv4X8u7zdVXugoUJuq5P5piv/U+Oa1/Y2ji641649sX22q+jqRDoZ1R1UfWjW59SZzwoERgLzbblxduxqnpGd7+G2SBp9SI9BdQxmpVyGhjMJkbjxPfXRGd3g90nsV5q0vcV+NV381mqH3/gd/5P+JWfApMpeLqdrxt+Vek9Ab9j38FfUdR8crlskVwY6Ra0LNo68M/wCjktabTBx43Dq/ssutVdJ3Z1jEdzHOXFJYsPL2kiyNYHYgrXovgZfbT5PNf1fJ2wLJqsFJJ1WcpwmKrfts17T/UPDTe+hwhcgxxoJwZNo8djT1zETFcKIXL2kqJ7KZDE9ZndWxhaxMzn3IUpHdTBpjPVawR2WOYFfcS/5pSTB4uFJLTWHVQQpb4a4zDiPR9EEXwCr9MUQkj60km0WjRKWVhL4NuK5TzIBBj/3ArtKJ3dwDxgTOdh7sbbaJ5lZouRZyG3ce5ufacV3AtzKNBwR6VZw4OWIJ9d9AaI9IlvdsMFAZ6irgVrjmE+ZrzMz9N5Tgx4FjvtjXTTUMByVWyuuCwokM3RYC7Y6XtNtM95XaEcgQoHXJdCF5JStsunGYaVdbZfFpL7jWTICkZuUPIf8PMEuDta09/Rf3/76ElWW/wF65KQV6Ig7i2OLyMiwFkSF/y6KhXQqF+UQ1eqX6OVTg/juipu16cDBzRIbD5R/SAxg4kRfzwX0Yw1jRiOkQ4PgB9MstHWEgW7rmn+KK3mvU+B2Zb8id38X/Bbi1SJHErXuiZvRZin9eBaY1Au8Gt2MG1QwzD76Ta1VQI9hqgQi67hvDuCuCrms2QbK+Xr+atrW70s4tNB0rCPI31HSckiGUjVMNYFude1S9PoFlNU27YcVLhzS9PZB46EHfRwLZTXld023/fUgGZLb0eyXAIjh9A3InRPJE2D4RM7DnE6Gr4Wwr+uefLAwOJyKV+WSLTjfnpP6Bt34ZFd70hzhHpNDahgeVdBTvAIdEGjC33iWX7Im6r0nEcnrhlyJFDp9L4sozJCPxwWoUnkx8n73q21j2CYHeaCVPlSGrxB/GmO0VjeCoZC3zYtFUFZFD+MOVCtm0vDO+/qlNIwACnFT9qNuytcEAgTMQUCPSyiGHea6xBkEmx3PCVCMkZ46psl/FWZsDArD1lYXr5bzb4fx/HpPhhvW7YcYl6ZOQxzh2GzKA5pGJuWZd/TMNSfrvftglMozDaNwr14v/4Ffn8MJHz1rx/E+EQbVPb7eFb752ARnm0oEvGGB3418pPU5R7iHqofzCYaoxp9/fVD0+ZzaSXH7MewegnQOT5OZreKuMHhoTEjzX7OIOtpR2eL6seLwJ1v5cRVVi91UcT8r+aTfK1v+NVgfZLVPAxuaEjGo12Bes1HM+4K/o+wvcDqZe9clUnRy2gZHT36T0qkOE88iLvSwvp5eHVLu7SBfV6vpAA/fLrF7Yc8X3BMh6rVuaVpYVlrWhon4wBhsM0wJYE1DBe7JgtfnLPw18aRYN+XDYcBp34cBVOgpJpm7CzDc3fbAEDKCsqmbNFNFV/fo5uGuVOwSyDrl0OLVNe0dRmb5HtQBrqbCEqMVhTpw3A7JXKNmFISeiLbw7FETAN4SNqedNtqoTngx8Gt3pcDPlDs3gWpy2ZxQH3rH/zVKY0kaj+O0blLT+sw4UuNu561QrdLewcXoRQiTRP+Lmg9GcNDlkCrUsdYJr8eHXqkNn3LcAEP5LnvnIWiTR+QKIZDO9j2c+m4u7cvlEOIuDAbKsaDlWTbRvBrpmn+oPAt3bzmoUaaA8KnzXSj7/hwr/XOkEVrO+tlAP6MhicYLCn1v8CvupvOvvoPH9Dg3CZMNfn1g7t06x5wDbzJMhSdR6cL4p2tQ6Tce3w5wgO/Zic3R3X92KQ9hbBa2p5CScF6AemMFA/jQQlJ9Bf+hMjzLdUPZhPQ/+wK1c/fqtg/mApy20inVfubdPY/ms9CnvO3sS6q50x9J0x2An5MlOsGQZrNXuDXfdqq+gbXbuWfT6yTF5/Hr0ekvKtdg6sPTsT0YdpVi5gT/GqAoEJStpZqn6DfyGm9HAdR1I7Sx0ECS5KZVkOpVBgYXHLW8y0Tc3/bHN+QDhAo3QCptImo0mgVO94umh4frtu2hzuG1q0WHpxPzFndSehzIw44movpXH1dnCewdsFP7rJ7ZrBxFDup5sWU8PTaaXLadEBiYOfJ2OvMLvBp0t1cek7HGajckNw0OOpj04KMJlp4uiwQxd6C/DKqCylaA9Yb41VpFMD5da6nuC11objTSDJadGjdotGLIkpN4MROBNGULhWu60DxqyoKUkt0F0Umk7MdWk5iuZN6m2yy3dFifAYm5ULHE9BZ8CsjtsFKh7m/l072lUT1m+auDe3eiO7WY0stdjEV9KlRLx9bwyAs1YMXInhOWEU+XglacP9sPn2RzxKEsl3Xn+Pe/XNACemH4r5ODi6Y+m7X1aowme5/xZM9UaGhIT0ikjbg+Kl+aD4/mtBH0aNtcbm+4Yd8mnv1oqUci15O/jCewz/gR0FQqH8MbWaBn79pLTWd/PCPNl/gd/4X+ElfGAbFWukOkw79sFZkGBv+wA+BDU4heuPQIL9r+OitsOKo1yGvvfi0WMqrA8yVBCbqMMTVDyfbGzo+zKfatUHsNC0NHQl5uhxCj79HWo87XNW64sAP/OFzcMABVn6s5GV2Qjo50c0tbHjJQ6yiRlO4nh1C5neU2WLrhUqr25LhrnXLhJelmu0TSK+ddKNGx2y0mFaYLhFVXFjZ6pZNVAmhAhT4niBiGKT44OCCyPQlRULhzmdmfDp5CG7ibkwzeBTpusBx0YIyQbXAGoNyol8zwcpwgfxoSdxPdfnVD6ADNOqqTONspqMWqNjoZ/HqYZqCVQ4kY8HPPUgQXEwGQEUqROKRWk+cCjAab3E6t4g7jSC6EZ3yoFlsjQvmgFEJphaYgbsCQOo/Aw70NGFSAmsbqPrpOeG7eGjdTHjWY0m07MrRSPN2+eR6tcPsh7XvZN+3bahagh8l5Kl/qX5Fvwf9e7W+XgN5X/eFeEWbUI/zRD0U0hKcP3ElRCzSSq5zJACk7Uzoh8KspNvDOgz6wL31AOpv+CnkwD0iklvy8MCvsoxmvwWyDl1okO2vjwP/4Nl8TiV3bN/xYmFelslPUmmm/6e73314APNxPf/D7Lfe1e82ESa/mGIsH2Jdti73X9IgoAmrPlLH0up5CVX1qmH3hitp3YPgAgBSBDTDMp85bvuBwZTtQKjAeX0OAz/v25QNFr1kCw34tSWW1YUHfQGCFYpwpTXnjzzNSx4SnI3wSyAvs6blp2poZksofXRMTJZnfmf9cY4UIC2yd3eBxsIsQ1Kre4cEPCYijF9ogddlyWVblIN7KkCgksiw8IRTPSg6RneJ9IA4m4sJf5D8dpdF2mPAtdDadqHpUON6y7DnzCU7pRTAyNrQ8ht/FkKU/ToapQLEAZWAm8Sw3nxr2AkyRIO0B7mUWqAPdBc0nQwS3Eup0npKWFLRiXQCpQxbKvmcWS1c1DkIj9q0NLX4WnLeYu+yaPbBlNkHuHM8hAt4mUqC3640ghjDKF4z/kAZ9zDECWIr1bfLhxV+1dBnAcIiUj8XzH4kPdB7cyn+w3T5aT4LhZNsecjCup/nR8HqK6iSykFsLSd1mIPSqQKGu/2zIQUEQdWlAyCyW/B1wIOo9yM8qxf12RX5Ex8HmQWBhfbAry/w28na8radWn4+DorA2zEUdF+ofnhNHrTis7UMz9qzUK/XOpA3IJlQypCouP0b9Ar8ZE1KYgSsBOpgJTkM17FC8/EDv/Ey+4gwVpzdx8+nbYOWfQUD9bqqX3O9wUS36AIQhUlrpMCZ6yOiqzR2nnr6Az98V8klpcKeNoj9KGnJwbRHCL83iaEKWNRbVBJsgXvPeZXOGM8TtMgtAn+wa1eW7gUJghpq+XJlKYrZaRgjtS2LSOKhLUEasFoVzMKuirYuIvo1kmEQyxzCV4Hb4SjOYT5zJgN6Ya3PlLqMRTxs2qBxYForziYeZGVh85cHHhzbVaPEstBKEoJejehBcDxPDTo2RdU6WEzoljMa8nX0w05rTOxchCAV9EodKFpQJIixY1koTJPQqEZoWD/IXGMSz9FRJhuZYYdynriqx1f028Z9TuTo2E0TQzIgqTM0Q7oq+h2GH3LHWaIW46fruj1jq9bsB8uUMoiZStd1gFwXSX7QeI7o8fnysQOlZuZ+z1aC9xPaBbPf5S5ytQ/KyKe/LPALxW+iLy7zlLFZza+amCvQ4w4EtvrmzK9PzUBGIBFhfMk5IviRpxiqyEg1Tgdwzg7zwI8Cai5/m00YdKDqujbAL7SS090P72q4XEPLAE7nH/c9/DMsubvvr67ArxmVG0e7eolmyPv6x0eXSJoFkzzwwf8r/O4/CTTCsYKopHha339YWc8wt4GVPuBXBTSfijIe4LL5WZBrjEva3PPoq3qOMX6WlgIEaAcNbfAH6ZYSpA4H6zsl0BOa6paFJxm4DUXN6ZK4Bz4Kf/qFvkA5G0EfyAmzMca+2qCPPGsIk2KK3sYzldtfzmrEqlKg5pmmYdiLtpoWCrzVIvc9TacKmKKJPlmKgta6OTSMrqHv2TsmeysSEV9wkU/mOn2dR7JxonAvRFLszQfogyPF6HTOwQVrLzM2jrlFdwdcjkC0wf5HZte2HEbysY67MrCTo7kOFS1Y0MSMgn0LWWPgPIMHlXOyU5rFXQBDxfPRHiTAcNIaBbKZEzsTGR7qhpXBr3ykuMVzi/FVNsSb33DDgbIIzFX4ERoh+lu/VKyoOE+5LFlLZ9JzcouB14HZDUIFnTmMvJqu9hgnd/A4MUTv9AXel0+cz/rscINkfcpU/RR2YnonW2igwt34q4fqmfMITcVcD/Dzr5kKG67xAxxxn40igjaxJ6UAP/hN3GHMdAbMd/WrLWKTx0M36iLKZ1AX+/oqh4dLBV88qgsG9cavK1QXrV4AP340sjejScXm5TZbUupId/PZ0exXJp1ydvf9c3S4KdX1HQqGfwr4BTufD+v/N/UFPwY5tB6Kp1JJEwtEXkXGBXSREE70pfrhTcc5xlLArwquzXDpPTOCcaEZveHnnC4XtUahAjqPM3OALeGZrmNUN7YsGRrRD7hgsL99APeTY9q3TlfUl0LE8/2CmeOw9uDxyzMi36SOCT8PKUwof5O9AtQxO5MO20+B9SWOD1o7nT1Uw3h/C+ISgkt2BTwd5hoL+kwJAeyYzcmCVpvAuxmDPnuCX0ZcWsZVugwITSME0iNHkfH4diMaG7F8lu5DeaCMHJuy5jm0TqL62bqOl4p4WAhVkvFirkuBvetajLgQ+6uCaTL5eQ4/+AuWGYdrO+eCxKI7HGYq+WGXQpg63RxorZeijydYrRPBTwYOieR5cj51LKXQHrjFWjw3qICWvm900mQu0PwnAxfl9Rcqp/YrDxBRGyN2MXgEh8PEhTi6S1ku7zuu8V9vuD833KfBe5QYjbcbp6Dv4vfpSLtXl5CxJzexzG7livB4nmHLUhXCGT2SfdGYIWYFfC3yfnmuhitcP3EWNJReBGnqeF0HrIYf+BHl2pGkvrZpnmtb1317lYQVyfHmJNYLyoeNYi/bAhr0dpCD99GN6qf5xJ++wd2vwO8HUjWq3y1xA/MzrDbM/7p6KVbeXtKV4cdTUPZ0gLjhd5f24CG3bXatAk0nnw8cQ2LvX2QlOoOZ9PksFJ+D4xEiwEwxn9DrKsyFXUccIsGPpjmebI+HHHtvsLusbMkWuQCPICg60bboVDEm66+XL81FBbfPEE88U0BguR71/ThezSQD+0D4yuGx04zZFska9AYYY0DxhDARtsOakaeHuMS+C05mu4X7Bn/ejNqnkUVm2SVT3cOFXljsgCzPIsWb91K+DV13HEfX4Yls9uZoDnRkiDjTJJPNjMlWk9DPxf7kF9PxNYNbNirOsCu6+WUS9U/hk1KmyA0jGVqfBX8yhKxbGaF90ohQ0M2HY1b+yEtnU24OVbm5b/GMG8jpxBIKGZn2Z5Jbymc+p65j0B/lXG+lsIDnkgR6UihUYLfI9JKSRfVzN/yEQFqs+0weR9AbfEYvC3FxkCHA3l9veGCZ0XqySe+L2YRGh66xuMEnaQrN7IEfzW491S5f4DcM1Z8szdu+rxiD9bR/qRBkVEBM+/oKFZMIawx9J7y2FUI9cXIHC6HAbzmMUm22PQUM+3WN3kvKJq/k57OUw8OdsHLwOp6v19cbx5uchnz83nwiOxEXAISqA35BPl6/d/Pp/VDfLUSo13Dj69eH7O9rNMJr7zUnEcw8vZnWE8Hb+Nr7CgDkGtUP4mFJoPpovfTD0PuZuu/5q1vIBfI20wy7AIUKI6AadV0jF2XP9VqqH97YwSYRpMhc5CzA7Ja25zQLPpWv7yshOCnojmVp9VfRPp+p8hxXh3jGPsi85ZK9iIw5c4lJanwNNdsbRvUvJ7IC1MKHXtLkIsqOLJMRiBLiEgI8M03BhQ11p7CCgArinM/oRmmnugcLNNlda5dTLnyrOwvoMY15Pppdl/xJqIXoDi8zcyRxGJWK/uzcqO1s5yER5dpQ4Ccj/HF4s73WS5gqXGMxMYNysHvKH2faylBx6jwbZXaKQP4Ezcdf6KPDQ4xp23oL+ElsaMylTYyZ53S+ppPcdGRhMqO7szalQC2o1ovWS6vbJZ0Wz4Sr3NhcecjE3NSphhYLVgs4ikF9pHu5SM6Xz/u709pYbo500hKyag/0aWiILnDj9n1H+AquzWvxmvgNv5UMlyDjGx5PwfpH9YBVGZmB1RndZl0MrmuqfbdTNHXxx34gOYdSuOB8QdnSXxwZD5oyHmTfJwR1eF93ZDeIrv6BH+M9h+AIB3OM3sCHryNbAD81XoKqnytGl2CWGI0LZ//7mIDFyzr0hSAc/IBdUPiLF718nLFLvfNDGcIIfgRe8AwwdVWy9z03ZLAM/5nAcAseb0+OPs5edqjnX93yoA+jFizQiN+BVOhYR8SW1/Wg1Q0/xKbnIIUN2YdMn6bl1pZhv7/PqhK2TLp1KH7VNJFpUZrS1mNS8Uj3ks5tjvviiIH204idQXXk9h1d5dg0uceWRwvfU1NvFAVhrWQ6h1LYCTHQtQ/oa3ImBTwOh2Y/51kyphzPk1+zGvfYIkAy8TuwU0FgBS8wfVsz5NsgNGcrs+TsocIomUFyqaxWKtexdkbpfNnXcB74LOBUVm+x2FvjiZquNAXDLyKhWdTqubvu8mdxLShz3w5Gv4O5E2QYf0Gf5Bt5dsTKA35UBprjGmPmIjCY19AiJv90TbX3ghH6AigDetFLu8AX7YGf4XH1CFCa615T9h8NGEsb5KKlXKQMGZ3ncTDrzAEwYIWzGDNqIpfABfEA/fOgAljg19+9Z0VBP/W9wfS04KyKvGj4U1duQ15/53D2xLGu/qAPXfuhGjx3l6HUbJi7GGBGX4YOD4zMjSYYv6U0JBfQfLq2t7ATB+tlpNWL2ZPlNuR6nmywUizHaMrh4etrorQmQ/gjqybNrX/8zkoMWh88DXT0OK919VP+/gE+wBs/W/6UxSBp20uWOKHq6xt8hz4QmCgJfm2BX3zNvhJd1Zvuu2vd84H8owVHTrwcmpGvK4ws/MBBi7kqmidsirLPVgrb54ztGlzt8OlUfellQiJbF1hPI8B5Z+c5xDPFKfmSEMnj6XtoHORWEfwqheQ2R+EhDZJebvxJKTX9JzEhiqgHJi6XntQ4E0mC0+e6Cx8kjANBH2fn8BouaCDSu64H+uZI3bLs/hQ6xnkmUhfLmVxOEF8WQsZRXJabudYP/hacCpRe6wnPn72uc14n1LTDpBiCFwf9C3b19Xm+zDXZC1+/jOYeP3EcafrTktCnnL60xisdxvLh+L12qbjdnbRx66MLKaaIMKeD7rU2vrKmAKqin71v2DADT64YlrLQMjgMLbCfoldl5ZR2DM6K5zDUeD7JkMk0kE3JIOG+xGV+f027aUD+NdNU1zX+XcDPocGDEOyC3Yr+NGCirEPVF70fFcGZ6lpfVdSZ3HWxuqMe/iR4YUtDe1HyERvWP6qHYRiLg9J1aMzO6igyGpwY2NfbId7vFhzNU+o6EtIPcN3FgojDkREb3Hv14nQivp2v11dM0xy1Mo3CoZrg58oOgdxgyUDf3qYmFN5HjeRQDndB1utQ+bn+C/qoWZMlIotSDHuLH+Pe7isMjBhwSRVJ3hiX0ofGLgFfRjo8wKoFOT+vuq8Eq8z4fvBHCUHSOShsLwXZFePpFb3PPLCn+ZTBJgx/QlohOY5IUqIcAk1UrkJVpa5cikH+dYdxkCHhyjBFT2aarT/PviKV480iosCVwPcRYx30sTu6ydz3kmUUP/KZI1ULGy9uqklfCRyJFQ4wCF/IdQj1SSaDuI8PoAuz9Br8wNU4ZrnrNnOMsek8SacB2yjHrc6PL6fhzOXC0wHDbJzmmWDIRTjakMdRRT9Ml1KIonmdc4fNoU5buAKjnF+lLAj786TMVF1w2+Uryh/RuwE/E7D+UpeGu+eFq9uxt8dN9fz5OK4rxC0cJsBtySjAL6DoVuf7LQLeUTjFd4L33pOPobTJ4iTROtLtt20r4i/4XYhxxHIyBLsrB0OlRcsSQ9AuS5D5G+gbRw4Lle8vGBJWFeCHeLHLyarihjXoXvcG+qrcl+HuLn63m4snoXfhWQ/3Je+n/tW30K8vthRwb+zv1MNh0Fe4jv36EUIWezLg72Lfb/IX1+oYIl1nDKmf0ercqxerCX4WPCCD4+az8yG90RAXMng3BL8LqfEGCiskJwKAlxmt/DXZyRDqp6DVw+zlsPZ/rX7YB/blh2SKRhrGdZXBl20n8V2qntzKR40dekPLOadA4ug+y8d7O3x9vXxVMUQnfH13Oshfv4X+fATFPDHnrK/TEjhDUE9/wy+m0n3mXmYBrqGk+zreOninJaJo4KPCltxZ7VqWOY8xWRdM27oqnad3xv156GgjrEdUx9G4XSs8D6h8LKM5hZdYAvy0Cn6q7HTFFZTXiza17FDsJNtcQybZLJ2kqFOauDAKfNyWXAxBKRhm8omxtOb5Q02DqIHJ9mg5Ok2FAwcdDi6Puz/+ma1rOGyAKTJP3QA6RgNh0MYUphZwPKGpmV/1K13mJD/5eR3KIFgF7qj2XUaxNxqmCxGnjjQ0P1+GUFXOOBv7Ci7D8YwGXBWhL8WmCoHZJWZKiMc3p64959IiggyypLZdeOtYysQsIvg1F7PCYa/veAb8zLKAxU7fbt22y/v7TQmdnI/OYAPT0sFogXMMmW0GbS6Jbu0gx89LyULbRDBKNZeAFdIuEBPtJy7hburqJ9+7+uV3VvUnsihJN6vI4hBtC76bB5ZgI0mLoHD/RsOo9lHlqJ7DHwVpxERnd/n5tEVwBPSNagw9pc+Q32CjtRgQOABv7DL7Gaz1YCAM893mwPtltFL+5Vz6lD9EgiCe8E/3GW74UQdK4Ot7Msyv1x7wC0iUtqhCBs5x2GXthysZpdeF3/RT0sI+X+8vfEmYhE3P91uXpeXd1ELgrMKFfX2o11k7IczP7GdzTray4AMTgYKDWy1LPmHOxYYCgiQ62QUkY2mtL3FGm88UpMfLta7PGJz5k3UasD3RjdM01+nERrolZM9F35OBLMFPX1WYtIMJIfJmqa8bEzpDiOQyoCSGFBgL4zEqneoVyBW2dSzDgwIJynkYcPaxrXYuW4JN13UgnljoUVuOPYseZriqAH/B6raFvYtZ66w1fmE363GegT8G6atR414UEY5WDOvwmszrxEHwht8IdpOFyOE6DrYhQ+xS/FL0NJPE9s5jLqnLG6IvQxVSwg5evIQ6piTI4Ljrit+OuD3jqHXKKcXIcFYhobFIFvCr7uoHvu3gK88d33Fw5v1zlQ9tmr6+p73Zxcjl6Nz7+/0ukSjUfDa0pSC1I+VsHkbTAChL1APILXNdTHYpdusB3w2825+I3CZI9V6MQvFJn0UqD4qnumB1oTEkgWpNTDiEt05TN73RMF7HbhQ7iHX2k5Rh8k06e+DHYOg+Gq8Bqp+IlYMNI9Tu4wM/bJ00rNQOBNZTBSQK358JrqoHNHHYic6Uv4QFofz7B05mAbzxG36eVp9YgnrcqK+gKB573HfJCc0I8TgIfnBweb/fU48D8Ti6S7+/u4DR7ZYfokFUwYysd7z384u5X/DLPucsqz7LSqaUepyzqe9EZ0EuU5nMRtI0MUfaNtTGNp8ynT4UcYrnsXLa/Xnp47Jwjc3F94AOniWG6PdRZ59lL6m3S8O8XoHD1GygdCtHG8YxnWgW4WCEKTANTMhAX1Q911T8RMqtRuupz3mOl12fU4TTCdqqYs47XsrkFt0Y+tE8zJd7zTOpau1+aDr9rTXOe4e7tNFdRubOoRn5Smh7q2Rs4TjOkGa/UprXYiaPHR0Mrc2+C6z5xitw2mlgmYHgKFpqleYtZ/4EwSIMvhEvpt6p4h1Iik5T0HsF+Nm+hoAynhmRgtnauk4yOAbXVuuwlK7wNc1Mzh7hJsvSKEcJquU430vx9YVz395hKHJu/3p/vUmhWMnlONR9noFk6TBatwrS0eMKCnFjHnHntz3gzzn69lBaS/HD/90+KvRlKYs2T4G2M9FlIoYco8edI6+8sFAvNU5f5eP9NQU6Aqrynrq5VE/WClTMti3Npzahh+9C8wd8AOvIRvMx6m4+i3X2aAJS1vDwINzHGf0TygCu+krugoUEDqfZh2r2p5qv99hN8Ft/bGJ6+velp9JHhoYwLXL7zulzgm4KpDNMCF/v9zdErJDKscuIb/EDcazaWw0BIOM9RSoOoIKNqkKFCxm2yJYjHtZSFax6cLMKkDLBr79tzkmYqwHn4OD/NXlbyh3Pmw/u8R2gp+4OYxcRKfRaJEHmbE05O2AIS+t6gvXlyZiu5uU2oFNvu9vEaFTmHPQI7p82eZ5rv6L1TA5viGJNMbALCdCAH8Zx1Ms0zDHP9WCUQvlrJeAXh5cjAyX0QZaFkIXB9LdOL0HaonCp9TR3k6TGLIMtf3vRDq0M/3gOc7EULOi7NILuUfNkcpSroq4+kAAZK0+QzRIsve8hajvF0exCNPrNq5A7YYtUvqooR7OTvu9tOmvrN1s8Km0G68fjLEvvcjPul83zipjFutbwthrvvXol3wS+fd87p/mow/71xvMeKLRwAdcLsAMCcbgysLxo9oVhAWMomrZe/+KEsj7pmvO8/kHkk3vryZse0vYi8SODdiRcoHFoLqWJYIwv1vv7631/fE3uUsuunh693Jfb44YfiANXgd+9esEn+rNJdEZhaILXixNfbyKdgdE97igMcNGAGtm4q2Rt3me9enjwRvBb/yDuH7IH5FrEB341Fb/gNVZWZLatIe+Fk4MeD6IkEvxaHOPe7693oHgF89HmEF9fXeGgYtRpl3aE0qvv15gSeJMEP+qObZagY1n4zloEUvIq8yoluM8jzFaIrsfLWZSMIw2WY+scO8/tTBstrLmMHGe/omKXnOMlbuFChYBIiOcFnA8RejsKiyxAnNQT+huiTxRxkSrK9pZDkFAOydPKRikbUFX1UfsavYVIAvq6ccxxjpbxtHmqfk474XDKP2drXmc9XMqJdrnht76y0fZFvBW8RHAxNHqthWGmUUE3Dv/m7Rg42oo7+2xxEARPMhR0YuUfuoDh8QI9r+K7uy6T8Lq/jFJV4D0sOHjeYH6fuUy+kqGvyBagdgrvUa0xPNqUkk3n66yq2/NKCAHynt8saV56Dyl87fFfZDFTAX4Z5q2XZmJY4ShoQKLFOEvFBQyQTuwfxEC98VB0bRtIFg+9OHkeHdhUHMehD+0odxD1j9f+71yQeb4FfnfW9K+bA9G0ii8oefOvw4nlzKpGstOlVydZxapLTX/AR89ouI7PRfDDJ1GKxwO/9g/8uJYImW7U2P66kuOVbrRyVP26y5E5GGg8wAX0k6DUwcny7j99/WMgiPHmD/z+3e7sB36rDz0lz/Rk3q536oC1wXnS7M1xk1AVvFbxgT/iN69G4zh9AsfefXcUI1v+d6eCU65fO3MJkYcM7eLNKwP8rKxklhXHFswCgVVOgtTWcJfKUAbiRsWQoMlpzabx5ESCH17U/cZzIjsvoA970RPfi70x8Ey/ODa0IBTDMReLGQNHwro4Sq7kIIHLafa91a1MOMTr/RDrzFzf6AC2Yqp9JtWzzkJYM7LhnBPXfM8+GyVse+h8oai+Bm6GV41aJvTSttR8rvkyF5/nAS1tFsXw8Ep16qBrN6ExTsSho8eSiRxaLW8FErGsywwU6ahBAAab+Nh1CO7Dg9GCXUjpoaVnv9WwngMjiAa+reo5BAsbD7bWsEw4jIajJdqOAMeaqr9NV7sMzGVui+SMmArZ+pRTKtHJgF868buZS3QDtoSGSMVtm7/fXx22AwKSMsMIfe+vDsVP0lOOv5rjug6jjp2Cr6HBNUpjDrN/eyzLtvNPFMJa3MmL61JfugFqTWGOtSJIYBjoBgIdHLw9jwPa/+nrF/gwIQV3NZ/raTPU0VK8EW1gHOQp4rpXL7I/KOB+PCASh2CxpTcHWiFQrqn5bI6m+OziRmHgp20ODIBqzDWa99/wq/8n/MC8/YGfJ7cJS+hrGt0Yia0RPEsf84vRXAV+geD3/uKVUeTij2UQOOEd1WxYRqD5lLFrLnDQ4nDDj0SdGexJGWSyFafe0/JQVd5aKnc4OWAr7Tcf3UVRjYCfEzKn2FPtw4HS87BxW/Q1IHqcCN4xSDpiUeyOYgh3MhESPtDDb3SiiQIpnNTa6+w9TFBalxL8HBmeeOua4I7daCp+YzH8ixapnXPOsOWsvR2VyG3LMnYs58wYL1tVBWWQxhkv1qe7FDtgaTHiwF4MKXSsBRg2h8Iz8FpPvNdEapmmeE3Ojh+rs2eN/qCP3CtlcBXbWYrMqAd9tC7kIWx+4y5UaaMv0cYxJFkOu+fjwOY08FCllHl8pR7xNawT9GTj+kBmVD5G70W2PqacQBfn2Cg315mujz4MY2bWl1Oavv9LyF9f3WE06z64RAu9fz/Vr6U0iNAS8/rz2bEvQuAlRD+OmD6oPn8tfbj6/cx9JSja9z+2SyW0hPyiwZEpFZIa+0MpfOvQnOELN/0VfO93Fy6Cn75ugJaO+OK2OJ0JTfBbYHPjSDLQNLq0zbAHO2D6cR8e3l+uULERe4Q+93K7OgLkEcaoBhbkXuKCcP7U87/Db/2b7GEFz6XAr2ioLFCNFHS+Nw3DlYfwDlsf/A3Z7cD87guN//eX7Y1q9gMUyqPZ319fvG0dJHZ8lG6MiQmnwjjmN1ykaCEte5Q/siPtc8YGpofrN8cpyDMKH++o/PktbDxhxpIkbGSbjKcnwbzE6myzEk1XABy3LZ196THh1y/YvgeEgJJdB7QHpblEgNgTtGIMy55W54w5pN2aEb72VrodLzQIIerxdhug8Ih0zuBxiNTXdhyz1S5ZhTylIRju5hN9phWHhomnyn44tWKKvQbCH1GykR46aDqEH82Ycf2FWbzJTAsHvQdWkw8LVI3qcWXTGPtUY0Dnh61ikKKkqahn+UTyRxDyKr/RG6raNgQ9hMDipQ52aZgHSA5STkpVcVHPtPunHtBiAxO9txl70NxnOJ1zgt9xnR3MnXE3n7CRc0CXbFvxPWmzF6e75sPcu7yRu6pd7g6plW2Jd0SxwTkWnEmcs4hBfP2l9M330oX+86+eS733vybBO10FxGmKNqRoCUU3h39BH0RCBD//N6+XGk5L+Moxd+v9NM38DHxaShaD7yzkaGg+oXj4orfLuxMC1nTFu685tGO7hlWPGsl0d5XyL7Pf+rfqt/4DfqlcVgpbu3SeyGy2umn2Ajqlbqsr+sJCH8u/viYIgQT47hRtvLvjEF9vTH5kDDE6M07dJUcshve3O8axqjhWo4GaHaRYVd5W3PYZrzdb9Rxnctp9djBW2vh25rBtgF/rJI9bOre+4m7jDqSJjcPwFy6D8FfoiXxGci3BA5OcaQ47WIR/NCmrG3P3fxlDKiSJjh+2xkAujIIyy9Y0jXPHmCECgjKOHSMdHWYEqLEkalAfE3c6cexY5mivYAciUnNxHK3YlWJ1QuTrJaY0H1jGscTxJTBrHhVzEEG6vFK6A2lyE95qml5PVt8AfMybtFHmGjWt7/ShyepJN0DffXmBEoTQt4HHR5SJKmyyD1tMOWt2xdh1IYMyaoVNlcRbjsBn8x1Ht2FjQ0850GczGg6R+8qMOiQsak043NWBS4HeDM1Z962v/bN/dryihGPftIn5SlVoH/i1sqUO9LNj8BqReRkw0hwa45/83Xj+MRv0/bNQe1Ir/zyw2JbWSGqs51QTtQxloWywDjW+CSLfX1+/Vi+XuY6PUs5rUA7gWAdHgOgPmv3a3hb4sfaQPdoTRrFVD0pHkZTRMFMX96/5VfZNJet51ESKgeG4UeNae1n7cNvn+n+rfusPRY3iY37gt3oJAJoR13UYBxoJmckOiyHVfD4g+LZ0mC2v6e+Jjj9cVOiDA1ELjub9lihWiIwl+I105AzmOlH9YNSAa5G1NgZamlSWVzXGfmIzkLmWLVbYFbkGndzxSIu04CyP87khcC87TvCLm9tyhAipLtKHnjyL9o/mpDM8sCgYwc9Tgv3mRqPyZWL+wB07e5LiAn01ZLBcWofcZItMUx7kxrC+E0OHOBE+Rl/r8UiMa8ZV2XuaK8cX1AkgI7WCGGZnp9RxZTXNUC0cabs2hvTeIafpEuxC+N0wr+cBl/2KNPlL8dSFt9qPm7xCzth1HclBGOiYwfynm3LFKq0nj9vm0QjAh7HsphJ+IHlMMefXyabJcp6p8bddBvrAGKo364l7hqpnRVnxZxABLXbgOncCETQh0RLANNJ0mP10S5kybfetNdBnDMjud/F7f6XQBoribIvond7Yn8+CHWJxEUM6IMNq4KeoEfrmRB0nOb38pw9/L2Sw+mQg9IwHFoSogodqCBlVBdB9v59i3F6mWS51wNxhWFcLjEffB0XwO5DBjdVLhhdAM2ob4x9/YZETSGefplS/94Pqr+/vyeCFgoo+jkgXBv706vuaPFzuT/bf4PeP2W+gZBjUvlqj9n0MsQgQn9CMxwXwtXd2MrBHdlv8O0MkHfJ3zz9mDEGBWXe8v2DQ8wO/dGF/MwajZ4TeIvCKDCRyP6VypO8ttby84I80lb2UN/62ePIt5D44tIhZInvlPNFyWoKfj5sLHK4v4U7ioPGv+cCuXxu9Y/K7mo/BxMLGp5sbNfw/ieGGna6OPVwGNCYOTelU7mQiQeY3arFJuVEUWpo7iNN5qvsIXCLRiY+ofnnMRufXMDejyhm0XQMB39nhUsOnE/TqI20uikONKq7DdE3pwmvNDfMAChOslY9laVzBX88tI9PvRlvW4LanExzkLwh/dNWG0PxCXx8TMptgAbf1ccvQSEd4boF6TbFv6bRVCB1xHixFbIBwVlvYTTzpIDn6XvpsYQtMlGnNql5kmv1QEDBGs3m8Zz+gqhMH0HfQkI3iV55MEdrQfnQxKA2IAmxbGdrPZzSQSR5XcOaAgrtS1y/0kXydtO71f/ugwW+lBQw8P+jWcDTqGtW1f6Mhe1sKkPC0BqJN0NXsWMzwQiWzxbY+33c/bjPB72AItyVHV7++Xq/vF21m45p3gt9ouu97lfoUwQ6G0lB/EL2A1IG5liuX9Xnj7Fm9/IT7/Tr90Z+TDg/FRdF72VvqPD8U9uhw5xuP66BU7+DA58JX1pG3IfvOG2xfxbfk3QUrf2P2j9u/cO5HYSvVD8fv0WklZtQXzntZyp+080luhj0CVPqSCvr8ZwWrV1q/pER5ElVAdl30ZKGHo0PIVahiDsiZ3QKHkboskamEv5FxFnhzISNTGcUETjOjtgzI0CxbAjneA6jpzAJ+KsKTH+nrzpkzJr+SrpbFLUac5cXZcDfuJiVRZyL9K8MdNZ8r/MOQlLUj8qukn5i4as2O8XBXnCOkL2dKB9hQbqhjnATuS6Ox8zBjZSBBjdHHgpU+eu0KVuekoSCPIJMom26C4Gx3uti7FPRxzs8oL7IVlEGeW4TWPLsrbJHXc5LhPC3lREP/mC2MdQXvrce8BwTi6PAkd1pvUwjg7bt2J3kcpt1ZXMjwZZrNo3HYHba8XRZxQOlp4PaiNRaDVHy+RVuqHcEPBI27E10QMTvuh4Jb2AHSeCjlj8wm5ONj9r8+yuJlqGfcxHalsfjUDuGICCW6paxwRQP2cBm52mvH5nPJfYa4/gTPdRUkOMKhuaxe4AuCRCuIGFL0/rXm3Pe2TzspHuBs94+xcqIGlEJX9p3SdEeL1QvgVwL95hVRd39/pfzE/PmwFviR0W5Zu+zNZ6dn0Cwgre5wl8A3r9J4P6BnDK7qLTV9Vfr6lqyDstiN5vgws5MZGNiAYzBjYqO43LXv7DQ0+1WcDAAllzUOfVh397Y4KpPrTGn4+wrEfGFhK0i/D3zQ4huHv3imPvYb3GLYFpHE4POGgiHvwEbgz5n9o3GSkQgXMRcXDgXQkCzoXqghli9Ai68zolpK8UMMIBA61x6DPd5tWFKgaJ1pxD0QszgdMYu5M1W/GOVl14zdS8ltwa4l2lVfDeJUx4iLvNrFAZd+cF96H5NimOcxMp5015PZuKBp5e2IwyJJ/wnfoMMwfl2apUzbu+ODX/apfbjGRPhW2yocCLXt8YLkG4ofH+bk3Gld7sn5vPjTM8FxgyheE9b77abs00s48sA9D9ItMNrFxfRwa83249BGnCcG6WUpl13RfbMPkmmcNMJO72maOm5zWet0hTBfbNDLITh8mqtplmNs8erZl3v7Ca7n7fDyn3vO3/1oGRKTGq8ddhejIjmLeNe8cNN8wV+ZA7+mtm2xejnS/JqnOL1f39+gUmeS+4Xe2qt4vTCwo7CdS6gAEr8NjmAY/D+jcS3B74s2jvdo+T2h+GK3N6JSQeqvPeA3PNGScNAd1v/yx0L1G8rI7SnghUxPrj4QrRQkl+XuIniAYzJ1jA7P+Zk28fX99Z3Ft4EeRqnj8zG7vs2l0caOsRcUmy7igF+OulZwrIMN1lPKId7L/geA96oZSMQGhvF+063kDh6X70mknM7kt+hzBYK+j65tD4yIKXvut5/+cwT+yKRYi43t8KMlbh75/ZDXE+xGkcwXpGMeNDUFTr8EZfRiTMzeQ2SriYZGVwM9p8s1zuyOpbWEeGqy807DJCWDhzxO7OOlRkasartq5ZrRHOGKZMVO2xSGX8uvfZ2UIHcJW+BnZMX10VYwE2wdlBPOSUfOQaYNDiczFhmFI5OQbQT6fnrP3FeSyNahytGHw7hQ00k0nQOIMNUWQ2G1w3GXvgOWI8ax97bvPVn30wIGbEAJTbNbhMCLtrpG7dJaa4br7boa5wymOYyq03eHrzJeqEZsqZOb7Sx8ZrvvbxG2DSuQ9zTdS5ilrdpPo5pxOY4dSaNkAINchr+tV/4LCO//woZ/xtsL8KPoTHN1X3VfwV0H2IEzTJW/S4lq4dF9qWWeJ5L6dXe6TEsBRy0vsx+zB7GdjJPelqDOSJKHqIvez3U38r6eHvTr/f3GU42yB4YY7SntDb9iyo3m8/yP8FsL/NY7H4IT+kZN4bogLBPD8zb/08UIxBESrbd8OiMXX1/vzL414AfecDftSyhQQvOpxNqL/fqIus7wk+57jnzVwvy2ATqjooDqub/R9wCwog0MvCmDdMb1XWESuinVadt85dpDbsT7LEOjtWTSTUpFeLC4Hd5sBnRpJtjng1/loiwKym/irSXvPtnqHEiQlOYhZgFGbjrP2q9QMsCbuqQl4X8OpnFjg+hyTWfajdgO5zDtFblXvyifqBEbRdQ6ZHOA9ujcPCQS9I2KUR971Wu/gmmqTIzggZOcVjLTtvjag26fOSOxJU4gzIXAHI8C+lHSrx6jMg/6fokdsKLKUcJPrqpilJtcZ2Kh5Qgn0oB7Kd5/LEh+z9mek4yuEJp9sgKECLjaLyheUnIzaicgdwD4ONTr4871glyn7gvxLqPDhSlvXCSetw7Rw7z7/gpblGVEek/lBC/l0n6Oqzn23TjpQIe5rutmPP532JWXQ3/TQ7GtGE4cHY4dJ4cALt537StG3afHQh2i0Wf1chyfz3Uxq82vuwNHA08EAXfDT+PwoIzD70LK6a7rUhrwzf6M9+Hhwd/XvVyl/nN0sMFt1EjjxOrDs3r5n2d3X+zObvhRgjUuPNyNB1wtL2KYuTs/hOzV6QrucfTG4UBO3Zb5SfBD9Mvn62sptNhej+Ea9br2WWDLxvQxNlLy3AlBg0iwMqR77uspDvtZNZfxL5AzJQ9VYG1bTd1FlBkX0hQjVH7OVVsksjUZQlX36hPW+LAmhvwWguQLPJodHo5MN3h3jwrDKWKTsRCAjqjqg1LmnNc1wSzqOoe1J6q1TokVsoRpzmG2bjQwsY9IgtAybBkrFTh0OtJDKqpjTdzkhh5zjccBmlO4hnkopvE6ZvKAuZBIMORLX47SBa/iJqFdC74qFlchOPCrD9wcmh2ycy6wDKdE8oPoi4EQF27k3X9XJSt/TF+uYJPEt69PJ0AlM8jsvGPSPk0GMiCeyc9mLEC9xKC/BNYhjEqi+RQ8IfJykFIQ/GCduizL9C7wM70b7Zl5jjnat4X/6tf3FpLfvt4xfb2/p6UcCpeq/cCC+rgu+rPoI1z/n8L31GZfLAaltDGChmAM1lPKHJf5gsfuF8bCCDfCqubhXpVMISDK/XrOfsSlvspnQDSQAj+N1Qte1z0kD0dz3Jd3nKzMp1gtvR/8fb/fkk+lGR2RDHCTyrGyzNiw3vX8f8OPnIHL2Z3T3oVYNEjUpNpXznxU/eztg+QcNObcwpHVJ75Z9sBPNZ/uayl8eEnNJ5NgtXtvSfEwIrkRHg0lGAajY3yeA7Kaoc0Ljo+22L2Ax8rTK7cT+NWBQrxYwuk9non3W3ww9+sjlNI7UsQn7HaEJaHVrgtjwVFipg89VGktD+g9HYkZ1tW5Stg8rH6tsY5MPPvMLDf62IfZmjwejTsY3CfGjC0QJsU5juT3ADkvtZEwekCLWa+CXQaNL5sHRjESMvC2RNjmtV8Hka9LI/SxmLngCJJt2ddT5Wsa4lgfaP+hlAuXOC1kDrj3hfBvwQjcBUnZHH3fx81KB2teiCVCZbPF7ItYqSJ4wWve2pjKG6/MAkBfG9zCemhPmM2AH+M8DelEtgvgt+CwCwO6iTp8iXCr7SRv+9Omb0yd07sPcePfcUvUpckK93eHECSsXwxJ7vTxD+7LPz4oXAAvRYDtuk0C6co3XvuhQD0Jx3FN38NQ+e9hOCcK7Oy9De9UNp/uWj6MWvYrPDayir5fV3CB8xaUgFEL3sNqyVm8pGEmTw+LGxuC32XcdO9S31/TJPuKl/Mi6t8owQElQul1aE8R9P8f+K11+AM/HB0Qycs5cW1U6Tx/7nw4sjPidHO67G088L7iGV9trfAnU7hQfH1aSdkdbnQXNpCgDzOY3zbjyEW2UooOIxeQhQHyWYSgF7KPBBGKe498MM7PIb5eKXjK0wwhsMlXVT7P1Pd28/d9NlR/hR/hz/ApMXcxISn/z7hwIWkc6emj63vIGDJdw3o3Kmxe1quyoNz360psbM/Bg07ZaCVgrW5hmyCKGz07T3SPSg9RgXNvNOCHFUs8EysblmFk4nIGBKkMUYOV7c5lpmse+k/yKIk/8OPMtrgLcAg0UPncpcxkL4VDuztcMOkMYHio8B9SSSTMYPA1AXkdGUYVaM7a9eFwlZ4yF2Q6X5jxwXt8vTdbnJaxk7J9b6WWYelYqAIS/tgF+FmeYHfKAD8z3gbQ7dR9dqeNHHvAL8V5KnoLkJMiaLj8jJGXUQlvFZJkfxqD0nJJh2BBmA/e0gLUJEg6fkQgPx9/Sya6qHo5aHcbRLe68Tq+J9jUU3f4fud+wEGtrtLX9P4G62X/EMUTDyklP7Vt+ZUcVOWtI68XppGjPjps7MxPxhEUEAQ/VfjkhD4fQh+xaZre31itjhfXx4FFpTZK8af59P9y9/vb7EfwO2kNmhVYxw36NH3s6jg+S5CF3xnc++vrO/Nuk2QCA3avI5+INsW4xR17ADwZH/GG+RW5KeM7pXvNaz8w6ZjGJgfhj5DgOqr6wB+WvPfM5i2NIveHp+N7tilN0EyQGha/yxH6OwmujrfV/y/40d/gL0cN6DYJV8H/LARtJLcGR6cyAzoLYlXImT/wG0LIxHiqV6w2tK04/GNqc4uK2OUuAfdEMHQPw8jKZR+GCJORw1wDRjy0oUT9VWatxYwshisXZ0HO2KHJo1pRcQR9/1zTTKw0Lil5DbcBTRwXLUGnnNyFOKId5U+k7YKbkPlP6OO4V/AcgT+QZbfoDlxptauQBopVMyvoI24+Dcuyt5Ju755+LHnAYVd2Av0/3ibj4TLniCyovaTqt0NyxpdlEh9sHUr1g2o45z5FbtO2pZi6GPl28lwmsLctZ/iqQflbiG2J1vz6f30UBV57tCREgWb+IB1vs6t9N/CyJvihPiG3FtMsBBK4PXx3F0KurydihT6eIbD4ZdDqkvHjoNVLY8iP+/6S4luNiApn9PR+TxP2nd5jw0WZFb2cvr5GvENUybLWKH9/Zr//Cb/6hh/s9gx10tKhvznUjjpGpa8llH9BJIaUEZx3YZGw9ZaLOE2AH/pTOL1JVD+M+b0Zw6V2F3xfv+bBCgpuwoEZCAm02INjQZ/BtSlRNXB2u3egvqffjAho+I1er1jHjFfS0doUKe4m0Tiw+f/j613YHEWhrWEiERFJIirBoMjF//8fv2dtTLrmnPN+NT3dNdXT1VWGzb6ty9/SE18Z1a4YIsOUK2N8w4TRGH1aOCc5aAQQaVlLAEywd6AASyUT5qmhscsDEk3BFIvffeThVk642s2WZqL3S6DzZdIwmtcG1hfCb79g9fg1Ns1s9n3iV/idHsYOmmSXqrASeXlXKU8RAjfFCjMRhhHKmFxlFaBOMt23wwXjHAmtTlcB9a/f+6Y+JHmHJ6CZJQxM3BfU623LUMDkkbY5vhpj05Beau2tbaqQu5fwU9QOXm6am/PCfZ+O+6bJ6Ta8ISfhHtuywLtGRawdUHxK9+AxjVIKWYootsSYfdtFkdfyeaIIfPZPfUkxHHewtk+YpO8VG/qNChRvxAjaq5nMvsO3ezf3pb53n/Z9QZrZ4HY+Ecj4NenpdY7PfpC2jM/xMnuPMn5Xf507z0NR+FEBC96vc2fIE/YOk9MGelA0egEte7+/HKT83TdS4cy5IWWO1En2T8sEFfconjST8fM8J5CQETsbyID2X/Ybmv//3g+iie9EDi0PsAdhSuP2/T5N+9FqXTFmIFA9e641b7UVIhao2RGcUORbp7ropRACKhgHhZ+u3QvCL0j/zl0a3mV6oMR40GiXxKc1eHyC+VhVgW2VMfaXyyB2fx2QL4xHKXkBHljsQL25UlvwmL2V6yrXtarz0sR59dJHZESS9kScCSOC2agx3l8OlSE/oCxfAxCeDCQygDRGLnH+TdH3whrIBFGokJ3ykAB83M0sm0gOhhR++7bnYZxG85pmjvC7V74naXeKt59fBivAYRhIdbmQsWbQFVY9FdKRTYYWDwEGV9ODer6DjOVjFDgyYGtjANqe18Tz/1V4ng6ua0KDgxUQjTHT0ggt8wIVpRgxl//qRNClp78TDcQihD2kxig50Fqf0o4xpRnG/Ji6cbA0ejG0Rljyul3hB6uomG7QC/UAdeuUopQdDK4x5B9jzM9nf+mhtMe578v9Lvadchm0DeE6tBEhcP/9DI1J/ARFgAX6naTtgI3nVj0at8e+H8CgkgJnI+Xn2SdJyDJU9rFmv6dqp/3YoMxxVhYJVZbB5XA6HU4navhh9IKiH+Z+f99ATjH36eXEtWzHpA6TPrjX+eyZz5/pfEzuBAIbbIgXTMqv9Bav8PP/h9D1V0bjTUt6+3ITP6jw3evCD00cas+KnwsMjsNCi4isK3yxTEg5dnjR11UKTPnvh163tm4nYDr3MtIX9Tq3TTUFhtjTFYFBQhGI1oCsColLX/yFsZW6TkKZ7WhNLKxpdxGxyKKxBA8VDupZbHz0OtKWlTw7CPCIGGR1+Pq6T6fTDsiFkxSKT4CqXDB36vuxh9BwWoLUJ78g902NPiul3luIpUEMLUEjbdq5GeSA1i9C6Br3MinIZAAOgdlH+wsf3Ihe7xx8VNvr4QQtFx4hlGnfW2QtXsHUTtgLX62DhTolDTsNWd2jRcZtfWJidC5LS6nPhSrtZu0aV0i8/NYOZCwWsZkVRTiN1RDCD8AEE+ziQtvGdUW9RK4esoqh26/aC0oGXAHBSRbc1XKBIBLKMPcczZlKTQ0/EJyPEgvCzyD8NH7zNhJhWlufb9b6xdoxxn5E5GH+Cd5rDb99n5YdbBTsVYj6ekeALcu201q+xewBtAgcfzLG3CZcQHgH3QAniKUw3Jn7HiaEX9/DleXZ9yOMu+LbY5vmxxp+C2TQdun+FbPBuS6eExogIRZ3Tq8JoxcU22L60usukp1B9nudk7uQLqTHSQMGL/QzM9/cunN6QZ4EiNb99Y+xUtXWpiose7WSFPvk+1SngDUVA+Lt9scdxQeMVqfXQejDtq0D3OdTMmMBK4wZK971woqNfMLLrvV9eiH8xLoebaCq+qTwy3fU7fxQPvLjeLyqPyFGH5pkz4RmdAbo+9GV2IV3kd9ZrT4Ng6lkzvArID08TPY8HFfKEyyZNepCej0MsvMoRu1atYc0GrEJrp0vQ8JyYXIFa0dnzkB7iMdjArqfiF7gJRVB2meIPo29vClYChIcG6uIcfSk+7nZSIOJ6RJw2u/3l6jKEhbuFdoCSfZ+e/XaXiQJBJmGAJuU6idj+ePvcAFPHVXmRNilDZ2x4YFkHsEE3hdznvdr2Udi4AIsDxaaRnyTn4M2oNZJhFUXIYRFd05Ta2d4pJnxLWbPiiAPusr0q0+eqHWW4tK0DNdNDXvDFUSW5hHGLKdRakD4vRB+yxG/4ecEnp/wQgqodMnjdhvB6QyyG1PFfRUs4J/iCj8YdC2YwxABb6H4Ws4dcmRQZ4aVDG1UgbTZSc+Wo/IGMUgwp5nQ0yQgMTxVEYMTK4HhLRnNRkiC8O2bwTf92PdPXrPf3moDkLKofmt9bqFa5pg2LXSrMHqBrtRp+XkNPavS0l7sC/KIryv8ujq2giC01D4/QcDvkf4CmBXTZM7p74aDEs5En/LrVw1xtOmn+HRWvV6MWi9iIbLvuR0X275ibbq+d4Zz7WAeQAB5rpSXskP46SDFflL4mXXdKkgtnG56aa8UXng1mSKtgEn0o2bAKUgyfMBN4n/MSv/d/MEjVDLJDRDQZ4AYUyscWW66VjRxbcjz7QYvnzWKkqLMWaYkg89ZsnJtJAJGytMZtumccjYT/r5j006Db+3MvUJhHK0epum6sxCIHlmCwg8sJkjADDC55KMcGgBAbRu0OwgL+p4HuCxwMw8JQmkczQvx1s/BezGfD/QjCD9mN+gmktqILtsvACftCNm533MXgOMwGw8alld8zRwND0obSO2SfBks7jXKblbiG+BX0GJ9jMJpANLDGnAnCeviN/xUxN8qbjkS4FOQDw9BPBGDIDzIKoOHfAAsHYkCGi6V1nkY1D6B/hjuMVL4Ca2Po4miht+kaY/qLQgrXIujJY/PUlQzZprW5xILBNFqz3pABOZOi7cX0g6WZZubdlrUnpwHmOLQ6B9522mi5e24q08Xzt1gdjkF2k7DY/QKP1A1y6dvMGRlEj2XbyheeEDXcO7tF9KfqZWyFH6aSVo8vB4IbileL/0mBwK0iSiOH/y9vwz2K7X3e+aq6WJRLwbZPIX079t8TqCmY/u3Ted/w+/6ZH/eKLzNhCSFf2gWC10wiL06GSbA0o/2siP69P1YMgsCznAaqzZvSVi07Tprn51YsbG6k8jpfnC9mkNe4Xe+RDMZpHN8ab4RWlm1XdtvCMcSjzZIC7OlCl7xuro2yEtTCQvC8xSIdx0ga8tYyHEYEk7Y6m+Qn1ij9znlFD3c/phPifmfhUBVW3UAT5oUyyrctgXjJnz3VC7glqAr4ZeLJoNdYNUzMYXJ6TUh+yUzldL4AZmyaLMvvJg6+oS/B41OM8kKHm2rmX1UdOd7FmdTf8cFhF/b7o5W5ppMa79bYPjL8yLqxWi2Q7uNQNc0KyCI5w/nEqwIq2/gcxFTYBZS8jA1CiGlIYWwipDXFXOmDMZdcDug5SG0ORGXRgV5gSPx3JEBG3nBKgItbM7zzKDFI+PY4R1fV930st/wEwdvogbZyExT0EZLEhCxFhKUmNhlVUrDdF5L/PRP9H9lHOuBwurvtVNfGciNwZ3uDO3OTrwXWNgNGobJnW43+qRtHxwCL2Mwc9ajBozX676DCEL7gOgb0PY/GZUT9u9NM1L4ted+mHPfhcWk2xb/FGIcC1WBaIIXhN/OzU7W7rtu3umGeIZJTYlvQZPPcwrjRZ6/BKzf76f3/mmZbeb+PCcNzj/JiRNPt6I3DfF2DbY/hpyezO8Nk58TQYKi2LnJ7XcYaXJUUuf9uKIPyDa1eihECQ7Ep2QwtHMonDUGsVE7s91rwr4j/PhBTTYm3y9bgKRxD+EeBmsmToxrBdlSzGBq/gO/pU5cfsQHD9CZlq76/aFFZroEG20sIb6blbx71nW9+WaV1WPax9hk8jwiB5xAuljs2gCeAQ/FrTGWgwex8ekEb+OEymiVKqY7iZ4LB9Rd6tYssPYsVaM3D0N0en7LdwMPCIvwLLB2eWGt90Zt8a7U2SA5RuyS0t+78UOmxcP5L/xarhdBwxLLFba/NdcYrs7KZLjD7QvPRiHvQFfpUXd9GsJ4jJUqrpGboHMDtLVmMDUSsPGLq9YiiAydl5TCTtW6AWSwhf0hLR6kJ0tVfZUacMmr/lSujjondRsH9IMaG4ms3N6a/W7OLdsafrxF9tMc4YeR1uYLTKv4AZyGJsIGpC7YMnppY/yg9sxx5PRqU/MH7+egT6bN1/PyTvH1QlGyXW3atG3ntfbbNiwEMVsEzxVoF5gzQvHycbrKwIt2lfb5zBhNAKTTvKluM+1+Huac2sVKH/w4FhsaVvaqO3g62dbws0DYvV67kOSwMpCovW0ip+z3unq/Twe4iPYy9ePz88y9ZLYZPuZ8mGM7D3gOg4U7PbYFMiLwY72TThJR2OlfA+Wrbdm/WfGbGu+vB54xiNjnUXHWLEO/w5Mnijo4pCABYakSUI4q1mw5GXTQy3Dw8J/wKwLKdK87gS19LBo8s/eQ/gUg3SUi/LZ93wJUQnpJbRscJTV5QxTBYxPnHKUH0RY6XvHmmYeTSIPwkzIlz2oWBeNUVlFyKIfjsjXLeZqIwYuYIGJIX2Mogozc6BlwCIHRJjHYtjVLq6/RCxSyh3jG2Tc1+WF0G4wNpJ40zO9iA8Q+kTpZMZDhRvqDam7jQYWg8AOpyO3BtdbyYsEeOevZeu0GPmgbo+kQz9t53jenIcg5kUFJFZUQtmRho2ceFg6rjFH6CL1hHxB+HrOp6MGA1AEUSNGkjAk6IGTtHsgN5oo+X/0qrwzYSKDaNRXgkC3YDMIU6K032AhKkeqC2TLRQR9CHAc/mug53+jGmo7Ds6KkVAcsx8zh4EvnTTuOGvyJWFd/mdORumYvJLzpfrUaKHn4tT3PzVBq3E8EGo0f4ZBk7gs83MgrifySNhL1BCUE8JPPOBIaLH0yI8vA4T3X8ANFBBq8NmfpR9/YAGw5Ld5Z2FsKv8dOKrtk8QCXHJnfOZGnmdrv6P00FZ9WdyOYd5rJMeXUPz+ZleKHjzofkzBwWJoMClDsinZaj6Bs3+HP+TBYlmwgzWwb3nnBFAapHCj6BxrHlxOnue/3135UeSOwNnrtYxKcgNKWBSdtewZKK7gTJgVzInGHHtv9UE6vh6KlFIXfWqadTzvuSFXg29nA3ksQiYcCEAVP0H8Wd/9Q18xnfr/fqzyTO89izxLj/Kboi75ZvST0p8RMVMoIjH+MFH4xyabJTSbBJiZhGYYFL+SCYFtnzDkZ8GIDpJehlAbdOECN0AZirldKa0UrHfV+5PidhxQH72nsuVmJ3zIFbeGLWjsfrtrTSW5alHqU/sC6ba7fmXSwu7DAXzErJb/sNMGXm17b5gTfjCnrmgsWqGFqMWy4pD+reK6MWZdScsM8PIzmSPJD4IizOEuN4LPRaybQ/UURZEzk3I693xLaDZA/uE+TI6uW8Dgid1Yf9LIIh1dj2ssIT5dJTRupig2Nl1xtaFbUYNTLTS+InK9gxYl1NaB5w5xL5yL4cSybICQK03zxkucVqRjCQH0Pme1v9nvc2xaiR5DUWbDrM/d7S+9BPHrb9gVaX9imIpfs+2XjRrKM0/UvfQyMZCfWVakYsV8cY4/ykxT+68Kfik9+7vz9+dw+n75KGjGGogLYY3EVn5xAZwg/S3i8+B7BNypmf23Y+4keK7/QgW8XtCXVNeDJlWzSR53TQzsoykGCiVy3scM7QIwhwiD8ZjdjIFz9oBp0MyeUMnD34op9TCQa6cgf5twWRjVEIOkc6RvqC4LTLPAmT68TCsetw75E+DXmrabPDcIMNGyhgDlfZeAwCjo3tSn4djYy54fZpsdZEo2YsAV07kKqXAu/X/xJe38wQV4fzgXIgaZ0mxNUEqJsVulTJNRZTJHJ9H7HtdaeMUIzPSWyv8V7LFw1jDEcx4FAh2KN1vKDa8BBIed/YZ8cL7QDaVsmiuOevAEJlOabAWhrJD/pNtcq2si/Mhy8PSU/qj33luQ460phQoBkiqHA+NJKhHX4yixjokL/MW2abZyXtYDah/3ygW5nIiUh6mNtBAISMmS4bHxOc5QQPXnn5j14AGFjBCGZrcytyH5xFTIXDPYdC8veLl3XESMOz/dddN2x0uIhmCVU4bxtnAugAo7DFBBSNCCnFm5ek+oGdbzw/xzHEmncVeK6GZMKBERtUYwj/OA8zYO2gks+gnQvgiDiXa+okwjHMj12VGCY65OA3g49sdp3/xdrBqhKzYr0mwBWVt1Qaoin+r9D4l04HeO7H1Ma+wwq/DxfnFi+LzT55HMuuXCOY0cH+UVCgwH7VHCw3RRAuHMaKzAyUgLf6AYAocGEwBF8mxTcUX2SOg0t5Py7r+EHeKwgmSMDkzP3cBy+8EKboM1r4pXtNU22voNSJ8BkGYMudHNVWHu/36ejivayEVKODIWfSTaA8GyULzS3kaElEfeKpVBQnDHQfVBdR6NPEkfgw4BbfpoUR6GUorSnmTheQ57Uy2lK945QPvJHeUD9R4FEmYhUzrRsLFfgRd+SXJsYWYPkt3raVOA/EX6IP1bm+M4xpbHcovUMc5qGVbdTBKAONNxHv7sC/y+YoGh02LdNVwRWB6hS9AJCBLkgGVSXDTnPelnNRbgPRAUcSO78nZA1gsTks3pZ1BNFdgyYyQTLFZaT7rwOF/opTL4w3d03COhygE3Odj93ktKdqrp8lTKz0QbaqoHft87zHKUoUO6OzfD2yVL43Twrq1ylKIGtXja5pfFCzpqrmDSjrg8ywzTz1LTya4SoL8S5m/wu5rxGc0bN7zaIudqyqQ622ljmwk61wEB3HtKcxr5PImPjUFg5ls0cy7bdW2310d2iL1CA4iR8+8mVFLUsr8c/X5pXDbIvtLN+7LH/lt8AXf77rWugiE4ZmhnQ23k+nxgEuDW9x35IEHoYoBZxKT/R4sGc+ywqXJuICdPkGPZ/gCdT72e42bFimpzw1lZaMt7ywPfXhkoN4fe0VdXZCVxe7/HZfzxrkARhpkbbiqA3F4CKDmZ3WtD8dod7C0SejHBkmmeNcGGC+CMyMHq48DOdRwo9HLmwAEWHXlYAcYnxiwlMebvxDuE3vV6mpIznskPbz4gYVacWc6cNAb4rrgbM+yGr1UQrbCM5vkaSD81vDqngx8sRAb42fDX+mot0RLoT4hRnwIRMgBv3vhXoUTZQyEsN7foaNH+0lU85C13mG8ag4PSOqcCH6g3LGfftMsjpA0f7ZFaBp2o3I4pBM6sfd3MNhl0QBUeqINjICXPinLzttlLZ/C6YwtyDIhOVCKgMtFyA5zNAXrX9+54zDAiDcNd8gWJPoArhKsPqEe7aznAA/qZ92QEPn14/IUHp4UFa7WlKq7SI7/cwC2AP420ujWySJu7CzTMLGFGwsUB3aV3h4QYo9JjhDlxLrwpyIWM65L8WmzQytdCD59DRm2DrNqmBBR5EgVqMIpG4/Q4RhOVYeEwpljSP3XF0nS0lwi68FJgDHmpbjsVrlW8pQglSWEt45cwC6cDcvw/hSnKv/yfUE1FZw01xMB/GS2ns+UFAfz5YBoPWVJomrvGdeur+EX22sEgLa+7gLX1y/qoz/qvwmByNXiaH8Huh+NSAuk9S3O9/US98AK/CTQ/KfuMlqi5ckE1CrwncIDpMgLowMzbVdAUS2KbmNIyS6CNm2wR2KpMQGzeU9cL5oDoxhIlEdE83LffdHJcJC75HxUTKK0AmDsKPKjfKdLxGLc+qBUTp9YIhaoxqa7mUEw0svxXDhBP2fhewrL3ntOt/uAfPzdtu0IB4TaImwH9kd/8v/rCaJ2LWySIsNVaxNtXRMA9+zRK0ZIxk6GuMQutyyzlDa9u5nGKWJcG0Eas25HYSNyaf1X06A5SfQHsPIMKZifNDuOqbSDBfQLi01YQJrTK5UCOvOdlo13JflVmrP8tVe7acNhagn/vfcp0m6mS6etWcZrq7YAQXq9VIzROgQstUh+tX5jvdF2EGL3JsYaqAf9vG1BQ7IBxFese58TGl1WYmbpmF7IMPkslCs5iUstbxFrUtK8AuzTf6rsFLg3oKh8dwIezgcT9C2EvwqZu9E7hXHyQnRNqXE/zFtmXhOa/lNh7LYqDi3+XSYfipjs0s9/uxHSlbAzy+dlqsPpD0A44Fst/jx2mAStiD3AuA1zOVYne9LduGH63FaCVr4JrkeCG4x0IQkJjyupZnhosywm9MgowCae9kn1f4bRv5kZ5/6BPuclwxDiLzJ+7WgNfH6ce//TjtW7h53Qn1MvYjdFGE0+6KvmbsS4PoG58QrnOwaaVxC71V9aXzVSOS1kkYYGGobbbvyAlEfVo8POoCaqe57kE2s0EDbqZYwmobVBIRTJeYLLwzKD73e5dRNCH8Xu2iYjHwadH3ULPf43qOdGo3eFdZybkCrAYmyxA24hiBvib9n/ir0JdQrcOImguabY5jmm9zodGkJ6ycb97QUhhimZH/EvZ+5Sbx1xcFen4G1TvBCpXYSmC80zc8kdPjeZ6HCEaDrjCJUlYiwokNdHOggCpICPQqWfVBX68H4DBSWNsaDVI61QC/huURIFkveGgx3cT83VoQZqdvVUXvwYQCa2VYQxcu6vxz3+9O3OEXLn7B98Nz+lKwbwUXj1CjeikR7jxrEOHtmzwn39yQ77dOudNGGIOjdBfapiHdbBARW9a14ht8bQB93f6RkDw0fQTnrjRe0Qwbm6RtfFvONxpwEEz9RQ9hvwhH62pv6jgEV0WWUbCSgWjvDsTmceQ525hjQPW5Cs0sUhFNXvbvJ/h/vLV/3uDIwCzaRtUXvIi6ku4gLFUKEv5NyhVbDaCs3+NMFUI1wZKJQtW0rsXkc6qqupcdaz382OMg+524PzXDSbxP1ATXvAXABSljo1Dt+h7JDzeyc6YM4wc+vkN6AoetzgfWeyS7Zupgtq4ZMEEy9O71EUjobpwaoGknyMte16qkkWmwo9gOJFioCEK6qhRPiyYwHw0IsqV6DUwbH/l0GMrnDtJXnoh77X6F30QlfLWYIq8kLnzZqmjkNHHfWImcQ1sJXCjyOhHE4fP+69yHCn2alMoJVX1CSvSwkQFJP+cCuDdIEE2MGcnPMzLMTWp3Lfxdbc5v9lVmCGi8HneCEnMOdmPg28WtPBRnkIkC1gIlwz79Q+oRBOP1mkhGyip0z7roAmTo+a+PmSzfYZZt24A1Ae1J7Z9rF3M9DiQ1hPur2VclXcOe9b4Fs/EiiM3+OgNp/zEyotQCG5FVCpJuBxKeR7QtXmsN9G56+1JuK+iimMTrAjCoLyVAfy3cMgIVg6W1MkSE/hN92GtW+W/NXXk3FqmZlqDd8IaejTHmQgJvC0ktV71lEa2+bQfkjMcxYS7GZVEcCVCprUuC2cYXwTRVwJpyEcKvisVegrGkRQ+x27Ztrxfo+jBj7Bt+4CzBucGiFOq/ekcQ6gkhrI6t/ehzHGQzkJ7iF4YXKfyeri4epv1sL6pI+E2+iON8hR/gA1PlG4UqmoCjhyP82ikhAluD7Ge1doK/B1TBc59sCgKzl8fjsrSmN3r//vuIqeJApv5MckpkMTIRoeW3+jvrfHdbyOs5kEtaj9CjzKJpkd3YUb04hp5GjWQx3rpaVWyWYV7Tmr/fYk0LWNjgzJe3MBX+dk6y0VppDLX/xh9+sLqaInX/88QPd7Jzwowv0dQY6z4ZfYSKOl5PxuA7FDzCDzjuIEfrOHcCsmiBZrj/uAEnvsudTIYPHjgU0APtHcxhCFG0YaUZ0M5C7eH7hieGIhjgDslkazH2aeGy/M1+AZQQMBdpXOSqRcO3kcE9iomBpctKn+duWr1V0hDofXToaQi605SUlbiuiSDk2kZNINb2F37tKHyMpRClIM1DisyV6dzoxykss0zKkgD/Z/mWdXFOiFV4KOII6CkLEP5r7oOkK9D0wmSsGexmjt2c0zxHYDfuhEO8/8lLC8LPNEnrDftTzfMtimJHQ0QKkhPh400wIaRR+JBeVy+Aura4SSnGftEHH+q/4ce+Hz7xrf7Cr5acsq4wiPnDeesIh+/F8+lLHjxpkJDUCe1pYn4CFiKweHCw+DuxBP2hrunaI68YnFHOJ9D9Xg8UIOZP+oUa6w4JEEDbnhZzE0g4C0+XQN8vWrQcmp9fEOevma1rpel/IdAqnvT/7HQvLjH0kvDYULA/IeyQVsi94zan0mVUUGQyakwiPIxZCEsztZtgdVRJKhrk61Z3o8TNgRTp61GUOsk1Yiv+nawzlkpjWKbq8F371R/EnA3nqcUJX4fXS2H2slJypBAliH8VLjPBxkBO8cWiPCgq8NtNyuwtObjo/1DjcKthY47YpVodKELMPjYBoCec6DDDAsbV0bfmHLULFE8PU/nZwtWNCIjzF46eHt/rImz/fbIEPHImiMMwgvqFF1TpUOg6w0tWBFSiqnOvAp4hxBiAK29QaWd8/dKbSuai8Msxe231OhftytAEphsFGSb+etydLCmSu2aa36yZZzyplMYVfGSkTBp7auKWoBZxiWSmG4/u+g1tqi6PoyGZ5Sv2DIiKrlKNkP7WmLTmPI5C8zSPZRx71eIVDC2UqqBmxW2rmqBXir/nJzfRViwHC3/qy1/4tfWK/PfhcLaLo/Abr5gTZCkIjenn8wP1KQyAYvk85ZriGlm12Ks+kTmmZ4x97zD5dOSIUYMAmNbXeRYkP0B9KPzQb2j9qPT2v3wj7Bx3nBRClvb2G37jp4zP58gX0S5cd+MDlSVHQXWpOVazBLxPGG+EwnFcaAH8sr/I8+NbOVEDTNa89/tRw49j8lLYGNdbKmMmJVJGWPmxUu3jyM/Hxs1iDIfyRtZaAhjtiNYf3E421MdxkFEnIvDxMgodn9p408Q0FOItThC7caRQeAXfBV25YJ8ncxiJpDnNKwoyaT1oRaDACyclSPlB59ViX67yWiBRKaGlHUquRsj6f+mC4Xa404RzIcOHuGJ+ojU3hAObEEzmgEcZSC4VpXfWOqFaUv9hLPwRSPhdrbWvJp4hAhICULvjXEOSF9NX43bBnCF0sjjPloYBxE1B6guVOgwJT+ixRA3MUClOC40Ko+1S0NdGAp5rpdgYSzKPu+HAhjArEmiQ/jZk38xzWXFO4wgxWwCuraaRpyaq1WRSzJ3CgqEZYJ39HlJS2EBh5nKntFd9U6u6tUAmtDFBM228CRHnEmURttvaQAIIicBvyvoxNlLAKWd8PnN89hUv1bZ/w6/9Zb/wt/pETXO2S+v+Zb9eaaZHYlAU9ezHrqMJObi9HvM3QhmS3IHHGDDm1Y/9U7QY5GPS+YdnwM7SnKeWkPBwdfIpJEZzFiKOFAT7NbYwMMTBK0pSS2PVnjGqf8b8eY7WrMiVFu6jnH8+z8/3jd4rWB8UYHI0BIfpzaB8p/odjeI/TSeiOOI3Ll3iAN3wT2E5rWm8RcaMgRt70L6J45j72xph4cz5xtt22/bHloVk7EKS0Q1OXgCu/rV3pMBle5wmV1OJ+PbvgWCtkURwJ6mr1oRndQXxrRUpyZz8lvItrpleIgCv4poKC9cr2rpMhT9E9UZQfuDkogNxu4WtBPxv5y1JWsFaeH3sLsDLYjcQJjImCDMJDAEnCI5xLjXRz88XNj/gD5rvK0j6SpdOiaOblJoRNE0uaLrhpn3HlNo5GuSEadNuO3Af2pj166QiXfLVQNrzV6hMwvtSZ1AxodPOuZRcgrdtq4UoCSvZtsNZJTs/EYsOGUvJnCB0C0PwiQORwkhucIjvYYg1kPFY0VU0lfFAdfP+EkrBde/h5iHid7GdroQ0LBmM+NmRAz+zHFvUy7KUlLyGAXgpEVs/64XaAPhslw7ztzVmL8dVFp8l+r7nGJ+form7wm/5m/7Cn94vfDvCtmVu+Vd83nq1iYDw+6C76z6fD7oQYf3KYHzd1IELmU/7THso2VTUy4L+wv9eN+ecjW93nqB7Ww1+3GTQxQNUXqb/Lj54fp07/KvPrirLE5XLqPyMuf+MMdvWLGWtx5D9VwX7KRkujJKBRG0Pcfyxdqf09PvpKyVYf7ksMjlyfGFixEKNn9ASqYhvHW3bchFzVujLzbIg7T74WBlB3+ALoUr0wkfoOI4OijX7Bvsf3E5WRMj38IcyOcMjY6rLRl1HMDX+qpoeje34Lbs8Zwo/LKHzukZpGf112DKg8YR7VupTEUgSZbQecxiBhhnr9W8Bir0FZvJNjAai8gHZbZ9KcUI7CQs7q8rKsYbQVz+IzaPhhxMbmU/d7wa6uK5+n8DqThOvfDbNBdPHBmG/czIVqc5L4ZOYyBuMr6udpsDOV4vZy6bAtyTuzQuaISsJpQjwYiuF2K7Z2+ytgPi8FikJLUXu6DkjHZnA9DjjMhsAyU0YAqQU/TW6SvAjSTGNsKUHHyRIbbFnJZIJUAMuEYXgfJluaIQodnudjzvGLch84s+Rodx38KilQfitsALIpUSlrcqZZp4oTXPWAXbhZQTP3c45K6Lq5E9hvJ6K/5H9WK1Bf63BFZKs/Ybf7fnssJjDkr0fo4AvMq6p2HhACRqAzQt5tl7Kw3jTK8Cm5gR78Ny1X61d1yYiLoa3bxGJAW6w4YQrweQkphJNrAon1d2cq8yR/fB8MPkMPeJPOKesiqngSzELVJEFfEdypm6N2lS8Q6I65LX7HFl7aFCxWk2vo77ixIUr6Gr44Wi7iqwR7io+RVoTY2ZzH0ulD220hAnrzY4j7XAmiODcJ97n+tm+b25xtTfzUpjl6LqDBBrM62GstkrIBrm+exk0Lai7yGuFVhCVu/B9PSCDEGfrrJ3rqQwlR2DOIl4rSTFoLVboudisIDqZxxFkGoiRIvwKyRBdXpQeuVOsebXgCmEOA2yCKRusIgxVi4avK6cxKMjcPMbVWugRGAOUnLY5w52php/jHBcQOmMZBGfBPCqSmtBNAmYYEgi/Frt1CG5TuTMZ1zpDwfeq4DKnRbBzmudVxFI5U7Dri6nYkuBZoolOSxIE4Qp97DdZAykO36B+E4UupxyL2R1jHpCVjN38cEP40c7SUvRJsGT36QQuAhv186XeDSiZ5PNbg6+tIKo6bq+15+ajcGLhKfk1qTXzomIatc7q2BB/y1Hg65Iq7i+CByYyLcAzqhJGg87w3+hDOQMGlhWAFeROwaOb7JFq+I1dBxRDKaoi4qNmvOo94GxFDME9xmG+Ghf4RDBgv46Eejm3Yzr3FqcKsivpk/Pwtg6XHQKEINfc7IZE3rVu0gdoszeZ872bBQLyKASQ/ULous4K4zobALobc9F9X2zpy2p79OO/MRHkFXXgxLiv4ecgg6R1LeRB8foVFTUHalcvczT4+KcAKVSCTjEyHCRH7jEhoINZjLsVOz436Ms+JgGgn4KmKfum0QCfjsvtnd7MQiXoiQr0tQHvJbOaHo6M60rF8DGm9Vdp8Bd/FMprjJpraxlpJIScuShpzUwSQxAhMWYrCjzOESZYRcE+yYoifdGMlnCCdBpgUpzWhE8Yh5Q00e8x+nTU+sHqhHRZSWjUoVkjY5YVKlMoVWlUI7hg1pBupCYJM0vhFwK3rG7ywvnAnWYOAlfDig7o521zP9zLwd0XVP06HSb0YYXlwTzHDNdteF54gSGHTbklKg9RKV3b8u81h78iCKimAw/TVinyonXm+zm1ps23ec64u+bbbWC0k/EamClEHybfORNNG77AqvGCb9MD3z9avvrS/ct+rtXLspGk57JECi3FV2r1hIWPLsLv6BSZK60wPUuxiSnrMJLtXs6YGEDkfRy78d/bpWH0LKVq2Aprw7J8wy+UDuJPGKZQSa5t6QrDVpUOBmsIkfXdkGZCaiaKPtIYNW1bCUe2AI6fUrKQtDzdNXphNfwwegHdT/g4lFJub0hdep/5AslNjGRGkpqAqgc48yWImNDpaE0AnLGA1D+Wmv4I7taLC213hZ84WoSWu4pP9++5kucBtMeqmIGG/o1masyfj2JhBIcaj+CD1UOQ+jgW4+6iRJtG1F0QCeacl9g7Kg3pbOi6Ewi0waf4o53RgRnM9jjviosG4oaO4H0ZipgAgv3ij8ov9i0+xRo158IyUplQXCEJxDkFcmwBNRACPznDnIuQQbII3QrpNc/SWwdYriUUiYdDTiozhhH5nZJkUHq4QlDwjZzaaDzMN8DBIaeAr8xAMNRofadXDS+evnRPAdV0lP0YcChM3HG1MvJix/9DIhfYN27Obe4aik4171XzhzPIRgM1jMQBqmteC1TDHLnWl9bOQ7tsmrhZ+MYVTPSIy0BgNQc/h3B1TMGxXELhLoArINI8FOHCOOcZUO0aUBR9GDWcZi5c1T7PqLelPd+EdmJpW/Bq/5wRSrsIvxwHdSjo16esoKREmDabO7zAY4xYkAs03RD8BCEsUVmWS/x8ZaJVGL9eCdevz8I8AnG8Fax0lgXbCcp+ijNZcga9EZ84MIHcA4cqPP4m1g0V9cHoBuGwMibalj1p7/fakf12jpl9GlKD1t/SK8jChJv7xEpaw18M6OSirQwFvS2U2/blhcnnOU0jtCtGUfs0NVIngNdKj/V7ygUr8n9S2M8RRnl/wk9T+H3vM3KcqrF4pavg6q4Resut4I7nPMIsI45MKyUYG0WoMhftYpaNzgnm01iXAJUHifMafgBJ66v4pARI3ZepS9sN8Xc/H9w3ceOBlv+vCZYz5Pf7w519Ux8j2EsFqzoYigTZcsFYiLc0Wxw0ssxtb8PwLkUA8mJDzfCW4I/jCO0vHKXaGQxvrUIZCcj6vpHQdqgaUA8ocRDnFjIf2IZtQMA4iAmdp1VBbGYiqKDlFm0eeT9xzltTGYTBQdZQQZdCcXVs3KHY1BRo0wP/aWgcTROcqa5kKhojI19kXisyostisyIQkqrN87zwhUTSEAO8KzSjwOAIMchnqlfY1XLrWIJwYQeBibGUbNBOZKo9BV2G18oBRb94lwqFmk6TZ1WdY6jna/+2fXh8RXXIVDSPTT3sJ3OK4wgOZh7TLafUjd2oSswK1/dmTDtiL6CKyDH1OY0l/jwAw1WljZdhbGHM11Rx61SxDOFXrXFxqEr2l44p0AFKCbIGwJcl6jCA3AagXZoG+JawNMeqsN232PtN5w5z4vz5kJuXJ8IRSbMLXRkPELm+P0j+ldjfvkkY9aW4EGYe7m5oJE2nqboLOeNgR4wZru6uPL86vKWMFHLBKlUdWZ5joPCD+ABFRoWAuEt0rnYS39EvWBj4RX1y/nxWfIOBM62QBeuf1YYf6EuVsBaaCdjldx2olZrVK7o2bEvLwvcFFK6CiigB7iAyc7z0ECkGiSXOaBzP8/wJXV/JzzHwR12VWQoyNlYwzXHTL7ehmctHtMaZBUcUDx2GInOS9OKIAkxxAfKwnstLjnaH1hTUm1LT3Jp3U0XWNEXgTqVlBjMcLzWoWZ2atABKRmGvc7XlMIFVUPN2giu+G2Dq8HpyyyA0u8bCIUhBwcmVKoo/XrsJWFQ7RyJDCL4vEgrj2OEdTUWVOSuYExghrN4WhGMabiNNLDrVLrd7MTQjq/r/LZ8jvNYCdoVY0OuC28ZNE4fuk4wJAEI7Wxk8OuHf0NOcjou3xY0CjKua+UR2PfffwKW2fvhD4/N5zdPze57TWJ3GVZpjukWrOtQS2idbpM5Ig8AX6FbNGa+ILjE+gRrE9gEw4jb8MWEHHIZhPE8GhXnsoLi8LbrVde2ubBVShLgZQOrwSO7k1ZMEkcf4ldxHFhwGyRomMSOnjtPBYmU6oVM+jwkO2qgAyN12wiSDVK4n2jmR1kQlGzVNGsfbbRgKst83/J4dc0rU+QZZ0eiYrLMonD9jpCdEw0qA457PJ75Q1fVEBqbst7QOs29bMM0W9ttYXyW+oMkRqqli0QOPnzh+PsiARDcfM3IvUHLbJhRINVhaiaD5ht3i0o9Z0jIKMDDjanF0lZ8CM8TlG3/d/cQE9HErYMzv99NsW3nPhepPR/GnZeMr8IfcIDB6sTjqMa0eLW+LkwqURm+r6243z0Ma0tCk2/wemhHVgS1CZJAtqEX7qdIG2sa17cn62Fxewxfd0P3UqMRauNEwttt5zmUFpZMDimagFV3WaIPoKKmCI9C2sEPDjaMUE4q2Fa/XDjJVgBScwQZwMe0P/VnT3t9lJPYDwA+xFtr6dNNggs6gl8TmNCfaeauYZ/6C9sl3xtW2nPpY3QYdbx9Sz4kpeWHO3ZLcbIxBhIIryevgLYHVmAPUjEMzCFZd6pzOjM87TY+l/eU8cR2O/gq9WlSl+XbU7d/S0eJbcZVyxNpVWh+6FJdj40JKp1JOZRxzNzawRvh0hYSnQxvG33S+pzNTSrnuxlyEZBvHF3FlP8xicInhi8HFzlUna99HKcOPhRYONf5YejPv2TxLnUfq/SrhaMjTVAlM1Ihr0vpBBqPsxx0U2R+v1ltjYFe90SLO8IFj8YDeD0IvT3E6Venk1RxdrwkuBdoWbq1VhapRrTXYEc8SIBWHm7rrQnu4bdHaHYewPF+Lwee3Gr8ut37s6EGDzfHpY7nsBMvHsRjH/N2LOruQXrqIq11FMPelG5cOkv4iaIv+c1zxFYw9Nv6WKs9/mNrl6DYIebxMKhP56O4P07wHSF2aaRI0npO+qdkYFwTGsWtpQxjmGXpCt6R5Ma16vxvLmBUCH4QbBLZb6dY0nupkbnQLZsWKESExvOiOFCRvjlfilsiE9D8WLV+FOdKHI4f4fZoQQ4BMCWHI3wOWHNrCK00g+RmsgpQ1Gxeqg8Twi5aoG91BnFcJWWPIHJOIpee/tPfNfsN7IEynydZhA8LWNTZjZMCilRE+21iX8SbOBEeBT8G1I2vmWCSDMXUgG1uHw7zSV6bXYjGHX9c1aYSf92Q/zJD/T5xozH7NpCYVKfoef6KPzpcdR0KZPHPJtcv55DjCYAw2DUdK8a0WrlL0luciTbEqrcB+wDtDxTjHsS9xLKQFAb3dTwmtE/8mhKgoNTdfwcTRAiveccp+NfyUJhQ9tknIc1yNxSLJk9of5PJvI4gO5VrrprdvWERTQYuH9sS4y+b/8pomiVcAbUUNP7tQ+Hlx/0F9idjLy4soguj9ngzaq7zrYD5DBVkIIWXcwStbbfi2blRhSAnFYV63XVrpsLhj0TocXFpl8TA69fkXfVcMjtoiJD/P/rOuGSKp38hUefwdlVURpdSIdeU2FuHuR7f1KUWtenhu9k+bP/3vzz57btpv8OlADeD5um8nh3L7fUOb5YfolHP7Nt0BS9QSJTx96ZVfFSLGrvP7fbvlkm6WlZhgHOpDnhGTZBE+z+i4bzcvx1xs7KDojlkXlQtQ1iHunOb7ZIRrd5dusPJr/pdLEsxNKmJlmkTdCkKHTGgXSPwVNyMaa0Al0ctBiZ93ii/cwr/Q1fDD7Wmofq3L+sfjCr3/U6n6Pc8RDvawTXM4GUSoKQwc5gKfdpoYktwNdGKtLQqTREhXQFsRS3hnqXRtQ5pp8JiJjyNpcBFHCy0B8hcNmlHjp4OwbyktN8oONfqm9s+0MwjxrLH3yRJ6+BlHY2ziiB0fLtQjxcIXa1WKWtoxm8OYHAtXpVgv2i7GMZY44lUZxxHTid5iqdB9WyJ0MkodBoYDaINahB8ELMlnm8KvE9cEDo2fZEyNlmnCf2BIIinZw1cNf5Ie5K0BZGGOEUBtKKSC72f+yypEdQJVNadJXcBwLcQOh5Vv6E3EwJt2eC/U7Dc+levASnPjEycBlW9ROdJUL3wHKgQXExdh7+sQjgHc4qDsHjpuOTYxqvso2z3/G4Gf0QV9mQiuOY+FKteOPsknXzW2zOVod0j4uDUqbmOkncItxzUw1ds8kuftjxpJP/g3+oT+DmDu28uIFnMOE3QzCK2Uc9CiqQa51+xFaEvuBcB6oq6cS9OkIQemMcEE4DjFIUX/BvloBDM7ZtRHt3meBctZylyqniJlv8BWveZxniPnruV2aN7rKv+3TxllwUoDIb4D8bUcydOT2IHQogMHFNFHq5ZWkSj3smBZf7+05bZrqY6Euf8n61299q+GAhRgGNKwQgPDasGcjTkbtWKVuRaMaceZpo1zQgMj328bm/wFB0FcDKNoqkltTPMtrWuTc/ZRMltyvMFM8er0sXPYp9MY1xKHH7uY/DL79Hj8Z9qCGuhKeHK4PZ83bAbGJqVx7K5GIkXA0HRJqViVU9Glg6hD9cdRzzHnuI4j4M+4PZ4fhZRGK63nc6S4ElRY8i9WUimuGVPQufqGHxdFy1C510EX0tMCqxjxh1Vm8MS0vj2vTVUTJcsZ4m9xRPark8+r9mE/vhHCz9DoBSLXWoqdEt1jukb3sDSfHuQfCF0HFJ84B86chsN/Mvd9X4Sna6AE/V12a6EPknImGSPq4iLjWh9uM8h+8NxWvXJOYYUoxr8B+BmdCd3n0ibOEU3ls7MoI5/9WBWW2ZhjV8kgZs0Yr47UBhC5EupMuZTuIzoUrQCI9p+6CKHeD9m+vnAUf6cZCGVQmmYW/LDWTdgkXmIvl3o6r7gAcEjGPA8kuBSzYG0B2uEdYx6gvQT4X5zfA2Y2TdPQDD8lKW2GXSDpbhMbAfSpNAwxFNNaD5ou7XLZH6LvJXqIBQPtVTARJa40tABqZEEvORYBE14wNTEXgB/zypWISfww7ReY9vE/K07aGlc59wnMPrkytiJ/Y1BPwwrB0jjtpkAbdxz5YiAfBRswDxJ+Q7AWkrmAzJum0WkTm1IkrMEiBWCzrnZdYchTdKp0+RA8kh/E3+Ct4t/DbS622K0uHP5OO3P/+flJ2mZG5I2f/gMhj9yNy2LMsuSEV1VIir9SdIk3TOMhVySsUM+E2Wekc0RvysFPdtGwXtFgZQnbdRCexgx0xP2lPkVaqzCkb/clLAuDT3yxAqiWJueUoaNrhfYZQ6RMfh7Wx7Xc+lwEnGmz8qS8iJRbRy/7+dXMqQ///PL9nDBkNmA5BFker/tjatsrjLBpgXEKLR5OCj9IkENamKvudvsozeriSQe7XpkP5TqsEfV35CggYciVDuj9AsJPaGsVWIOiw46U0yX3Na7WRusOz723tRssdl3HcUQRVKVv41NjtoWnI7wHDrbrlmO8jVi2Ogx9kFbHUsbi5/fMZLVdez6fS7u0QpvvBOZ1msfJB+CH3v49Z2PazZ379jKYi19rd2zS6vNgJa2rnWNa4/AeYkri8pGsICOYozQ+vcGZyWgBAfzFZOBWwKZArxCKCFwwCbv7dxNKTrF5v1GmRYlSXjK5ikty++tURmmQaNmT+3rRQeVc2C6nTPAkvurAwROwWsQuZxWL2GFAcN9JCu83aEED+q/ZWwkLUycxWLoXUseDIoMoa8mSpX7f4dZ5M21o73v7L3QtDOy8le83anRPyi3MWnzTMdInR7mKuqApJergs45F26AhoIEt6cvAVX5AjXCDVB2ASNNj+hN9IUPL4XstN83t66yM558KFTP8GEeAhLXUdsxS8sBHhJ+V/eUUl8Y49pfYNRkutHgl2vAcqZMeIf8kSleKGmlhPfYfJYqQisa8AV5HrCOrKxizNillj8EuVG5yTtaWW+VklVRir3g+z+fzLJtg+ZbWvK6/xQNdfpdP+vldvUIzsG2x97MAnQlYxU9ffxc4vECNDYZxV/j1CvWPme5bN8+3TLttXfeP4KLXLR7mAwrzAEHLcOiKq2/4XdkPhwcjDdISwDvjtwj9GGc08h/UdXHhFXyjcM4JZN7FdPykNeeK2T44jTj5eHT5NuY1RhcYhD2K7Z5jX9jtefNMXun1g8cv3HcIA/0p83plWIAWSDMmX4rSMNatwLarlRVfPy3S9yEBhSFWwQkZY0OW3zh/Ob7fTfKs8U3OTbrFEpucxluCbed3fhqKY7JApLhA8RgoJCmRLQSkDlpqQVb/V/iC8mA4X+4fWQvJDo+Vj1npaMXqtWK2SBajVxloGSG+stkV4lKHZcL9nXWuYv0Ce8/XuYpi4TQ9kPMo5JR8TFzkDHx7q9v7BOO+UKuCAksDWW9DK98DaJgQ/wHGxNYWwRYgTm4oV6PwOZQR8nikJ+9Bd3IzmsmY5jfkfmEvQN4pf6Lv+SzjdSt/IpRNrrkLVI06YPOVOuZuOyj72Tx7gYITu3gte07u8TKPNK/5rvvq8W/DOBJxY+xUJ4PlQh1w+7bEJupaYfUl14v7msQu+07xo9MeDnFBeysuGfOCcC8lZCX4ySU/4/M8wf1V5ZZWxD50q47pvJ/nV7LppE0CP1+4DoWm8APqBaCz/fW4XwwE4iNAZ/58AHBv6BugEmHbjPZ+RrKtdlFBQ2RIXxkv2IKZ1tVBk3S0VlofYlukDpDGsbAYvlTRwJh0gvNa53967YQO3fMDP80VZSROPdw7CA6cxzHZkrIiFgOw5JigjYsCCGkseDBi7O3YYbiTM/ZEUtaJGQrZzul/M9AD+4fXgzzE31RGwe8OYveGgZB2FdOiRl+wc64Ip5Sb2FABRi5qjGoogjdZAqtF3zCZU2EsZpKDtsJyctQN8BTyOJrvZPXq4zxg7IlUURhcnFtQdlGywR3VN5KxXx2MW7MSEyaxQlRGM2FH7aNoUiyZWQBoYhBZhaCg4WJMpVOLL35Afxs9djoJ+E4UYdrtuuJy1qtjmG68s16diBmeT5HScxpbYLyBWMSkAaH2HoYfzko277khrIdsEgQH6S8h0yjvUYKOQcpobQqa6OceSOv9THki+5LbGxPiF0YO14khrAui71nyty9p3u+R3v+kqNnaP7vlUMeSbx3It6C8A+U5Wuzks5Ki7yp7JT/zv/2e/S5KsNrTwnYFDSvR4UZQ2EqhNNkZcfQHmCk1/Ag2CUXNgwccPUsBaOvDlCnFlFnhk3kFNj2e8az7VHO74fiB7f46phdErC5yzwTOLZ+rwBFE+KEZBhj6/ngVmB/XBFitiXjG6AVSEs+PgheDIaYn17nPFZuJ0jNlRr9SCJYxZUX+dELT+llKGr0IvrRaLoeSGhxAyo1QHzQVkznSiOTZ4QNBI/7AbHx+YhkjWOXrSq5+kHfMY6L4WyAO1Jpu3DtUnvQH+uenjB9CAdDUJUs2ftNfzs/fCBTxh/37awMz0zdDHscc37dy7vc7oPlfaQBR0Rw2z4TIwuBB4iK3Ra6S7nzITQ2NjInzS6nXSxxEqZn0FgpMrgraA3uN8quMJcUayaQoiD4BSGDZLuQPsq7N++2bS3JN/kWfovhMNpLYqoZebhFAPyZWMi+hADKOtnAVKxccohTfgjP8y3zSTELC3Er80p9zqHvhToeuZSWf5wLLWAyQ2h3XLfNzxASePBnnf18UMh+wHBLCgomKsUCeYcSrilajuiwyCqAm39b7MJnJQi4SctI8NxD1BOjsij78nOu4s+S6mfoA1lzf7d8rIatG1akUU0/kNWGO7j2OVoMjpbRfur4VqElVDb8qekRPzxg+KsZUl7PVhUKvf177r77DPKPitLpxpNHLFX4UgVx3qhRs2lgQNPpkDC4fIyuPabqj0TYR0FrzeGxuhPB13+4vnDO9/mfyyWdL2c8Y3QJjaMD326eXzbzyOr9CS5k/qPh88F5BhIRihfNuHIl4A4cEXW4RCDKmgBuwuB/K2HFhTJBCdVbbXLhmC+mmh+VQVvB+7EDPVWrj23ZsnFtKhNj4dRySaMFe3vFIYuMY66RVhjUXkNBSSmPXq6pL3HVb52Neqw9nnwsRBcsTu8ePl+y6RKH0eE1gvu3f+druL66Ek+946jypg98ErCpkucxba91JTC5AKCKGD+/3d0oCfxCgFOLwRtQBqAyk7Ht++4IBGd5/ew8pC4jXOM47iOSyVMiUpckpaxdsbnLG0q2FxN+q11VAVLcKsNfwC+wnFBJ0EjBhhsEcRgwCu/HZWg59MysYFgUqxxXYKMWD0L/Y/eKCyaG0NehYC7dEAsckeRVE5LdFwvFaFhlv822efbsYSmb9bSAR/YZkcissj/6V/zQCaPauoSJINXkpFopEkpVhgO63R594voyz536Z7+Smnb7RJyo8N9Tm/zkWK6ht/0QP70NESR+/KM0+ppiex3Ychh/HSGPPVARKEH30S2uPxXQfXJjV6SuEZVlAzuZM94oxYDWu2WotcYlPN37X8Z9njx1xq/tv7fpEqhxLgXYbxi9aW5vB7E19/3jdt/vj9brfHyc4p+albpnC74Ry5mv35WtzwpXKc2lfBDoz7WJIRNKC2vnYLfiipMkNZEociPEANhjvqufaJTGKyTuaPiI6R6o5oa3DaCEihE8Z/SpiwXJeeEeLB4SfObjtOuQn3DClEKLgOA5c1YL3nxEep1SHdJ8/C/knrDCZjn0BpFbKPKfbbVyoST0W9YlrXsdqPV8uJ0KE7fMDl9GvNqNl/efZ/Ym/O9Lfg2vdDAq0G/U4szrv9wfkuups/jq1QVgmiw+gnDQ12DzNHeiSbyCeTqHSNMBUY/PKKBLhRMY8re6FDUIpsp4GoNl6aec5aURmXgWHDV5rWoSfj1lWp9tf9qP4q+OXNdkAgmF0UqxwRy8M7gurMILZ1RYfU2ejZVmoTvyi71/8QaVlXa3FCmHMyLylbODcQowFe8lQInyfdJY3zEdZeL+91PNtgKhEnbVQDHrmhzcJ4zRvi+BrakvUEGjoemuKjDYM5JlicVmV876XPO0QIZqMyQ1xOghfTS+70L+a0xYLlc7S9x4XnCdwVcXzP/seI81nt6hRHUcHaGmMjfaZB6kBw1j40tH/muCGAASkqfMCbcfCEHsVmfXDKD/7byRWIZU6qws1HT77ZxGqU/1ntDn1AuQquPhixTCZroMTw/n6Z4u5qfGWEH7tfhzTa4FKAwhE78/nc8OK9SKEQYYfEtQ0enns1r/nlG5gPICRHYt5VKlk/ukcYCGcA7bLA9U+WqTbrdhCNJMctBhHCylyiOqUmG4wQIEQateLsBi+aBO2zqrOYjk+llLLTkHCvjSSEeNnJC1eSB93f1cSz2evCnDrK603JcrAnLeK/Xt+RszL8aKM3QWkJU2OzyiBpaVPgH6b1oh/4g88gNed+yZjxzkpXDX6tby2WEPvGnoywlhbKWjw/h7epFLhqy05PapGRmp/mkaicPTQepRQPG6qcSe+o2ID1CixtZUws2Yl5QKguRxlhDxHBolXCjDp10j15xcBvhLIsLogKWuzAOWQBQ+3ZlGCSMKv64KScdWs5CyYZjiefP1XJNoLxspilPBnivEfCKMQrHwlJRvLRMYwPVPjTgE7N36+De/hzUJ1w5TeNoP3coiMDcA5ShKvpnktXOOlbKxtJNx6m2h1md/YuMf38B7ctLnMJ2d2FFmPHI2hUe73jaYuFAafAgsokPBywkOHJSD1pNFDOXeMEFTB8VrUkEoAwzX4bKR3y3Ebu278d3x6wUuAMR3jSigr8GcKNdDsv+H3TYNX/C1kWnv1jkJx9RzHUeQ50X0oiEKWJ2S9bWNu4zCOOO5kLNR1qUfxOS0IP1cx/L7Jg7Tvd0sFv2uFRvg9OK+ol2mP0VqsinGdCKF2uO69TndCTVtBn/KBz05qYoUbwMwsqDTaZppSFgwyqIj3JVt+1Nq6/9iwcI6Gdum6wukSsciOfUcC1YhBjoYxlOcn81qJOPV3J085MGcWLYWFJYsvSG505C4zlkhs39+wGizJDvKob/qzgkZEn/8j/h6vvXnnx4t2o3BgP/f7I2v2I81rJgQLzlpN+y4/1NtfkjGrbCJknhvWDJGUm6UHwxuzCdnMGKxLxCXZatnAM4MaekEO1CznFaM0garW7SfcURLMkwqGn+QvcoWfj/qqhLHwW2OWQhfL0EiCgbbqvOqVt8IKaW2QIjgs93PKmNd8RWv0Wn3okeA8th0T4Cs0FT1PVxlysSCbevAUo2X6whHTl+JhZSbhHVkYZfphftcjNc81/IahhvmMZAkYM26q6vYz4Buqk9XTTFsyXLkdGlIm20mIyfyiTxNg4oJMYJOH+zzeskQCfJMxOWVVSwDH1PfdcRwpJrFmnLxb5lq2x5FGQp38GEaKV2w/3jGqO5a9PWm7zT9/wq//EnZqEvx8DkVDiM8zP3vsWMdnapqxpJEMf5i0wbICfaLt2Lq+6zjv7jvUhbZu23oKvx102/t+IGDL7YaCyb/Rb6OaMbrFNpeM0xcQjqCNgKajgTH2LamFpJamCdxzggcg0CcTU+76/X4cpVhutMplBPKG1T0g0P4A/1DsPa/wW8QRSun6OlIZvzha5LWOc3hBHJsqTOQPLJ2NcH/j74MeMJeUWS6Mes4Pop0+STV36tZEo9NxhLmirQg9JmWDv0KQa4S8xmf9P/wn6EePVxw4kc7uU9h3pc7lxUv49X76O7mQA007BzLpoYtee9RrNHlgzZuOhgX8rGnIb/p9G/K7Gd4WPCm6lXJhuLupUbKJVKCDEDHDPRzUTFUgYSCE8Loghq/wW6uGFuT7gyNtc+zDSXNXaLuKEsVqBGCI1kYJ1q8vMTjI2+pv+SnhegIQuWRhdWtDbpZkcgfJcJ7JtQ9qlujVp0ehqhLGKhajJcmGGd8gXQpNIeSHhawhQ+lJXS4qTEQrBSuurWIB5Z5vt3HAdTKOY9Lnw5xpgAYz8O6TKZPRV+NH0Vc+/zLQ82O1jWgg50+WIaB0BYjKk9kLKixaTYzYL8LTxebbHA8TlqPLKa3lx+/rCSPutAZgEjYgcH7Bfwf+D/XR/7rKK/w+PXbtT/yUOyDdFf1lzZgL5LwthnJaCwjF3af96BQ5Rz/OrTuqoNiz781+UvaDb2Moc70+oByL8GuJsYXwU1q2O1Ts0HvbJkKUor/NqSwkvDs9DOGgucKkhKD/nJv7vk18FRvPo8oF+MhwodShfKU6+y0fwVpfuD76T10v/A+oJwGseyMcFoFSk1wauB0iqF//ZzH7jGlE0UVc+Bq9wEKMtVrP1BGIP70OQTdvfe8lgXHkbwSqoFtAejvLHYyO+2in88RFg/C7IQ8qG34Dj0pf0s08+GilbDB+icDcRpxQBrNRUrhqqPmJM4ahDf59z/DAGAarL1UWC68WbqE1azXU6FIsIjY5QwN3N/tpYrDwzg1i1WD2XmiYVZBaKOBvIXDq1zDuhHSRLZp2osBXgiym0Y4HxgA6gvH273noFXY/oXV+XbVoUInByBVaW217CphUzLcbVNw4iU8URJMkhrOHbW1CId1gP8NspYNABZx5C50hcPiHtyQu23se3qC7SlZQflv/9to3t/H+eAQGpkMeMOyEaeyjcJifVuoLHZxruf6dVYNmiSb+84wlUmkFDQ9NJSkuKpDqxkaA8SB0BjYO2XDJK+r43/mq4oyBdYTB744FhBUMo2k28/z8WLd9/6cIheJGKFXzLnfE3el7LDJzKXNhNtNYnCmOBfK967YNVlrjeSe16ddro8nnfkf45fkGChGqcTyjMMEuGC4C0BSGyB0Mjh5GW75db1CrVqkAZAj36U8PjiN05O5EPjt2aMVPJtpNxSwyPZyqgQ21qrE/umB/908Jy2L6v3H3r+b+/H+kvYmWpLiyLQgIBAgBEiDEJAeJ///HXtuED5F1Xr9eq/2eW0NWZGREOCaZbdtDbegCq0vtnChNxV6aazK9/Nx/Rtrl5Ncp3IK+kHak8dOoT3N64edFgtzqUe3JqhrrsD37SPVlMYl3+RUTaD29GGm5mTt48KXHncMyGrN15SJm4TgH5EKrgGTL6GKSQCelgVogi39kTJRGb4ria5pt3ugykO+4BGk00mwHLGO2JyOXjHnYcRdgkwkVQJm4/GKWk1fZiU+JwY7T2pDYnfI0BubpgF4Tr4JZsGDMohNCYjiaBJx/gZ+bg9nRYyfEuSELV0tLZ1fRWVmARhiYuU65mDOY9Apwpr/dzUbilNOkNxvpSL2YUcsZIsRJ31QD3nmCuy/OudvZNGOTEU7tJEKesZtJ5rSFS7zt80GbZqMEgl2L0FrZ6veSWFaxBfRvxnynSMIZlE8oijp7v+KzFs4t1J3afBegyLqWc1PRltMvnvPnc4DLQSTKsixByjcvHjMgjRDER+KPOdFf+r+vgJdFqaaKvSksY84xvS7jR1OdvsIZLfdeH+2uyhfRYwSIGz3WVyhXC3YWlR9YcQFkFK21kQXcc7GWPazt88frpeVIWPlQrofjYOHoj7xvW9bVioPKBMPa/XXocj/yvB364LUemMEOXsY1PAxn1dqJF5ef20+44vWn+n6/3Zr8wMC/27U1IAJVFGUgubbxN60K6zBzLYqDfW/O8/3JnvJb145CO2jL+NQe5Cpph/w3crqNXO6nWn9sk4kfIu6bkpDhfzCm9sh7S1Zi8im/RBqa/uky8qMHWYUDmsT7g+ehSqq3PWGGCtyqbWy2GZcB9tXuYbCFO3HV3RtAn2Cd+StsYQn6GCzQfxFMep4+8Iu781wCeR5VWMVDbUjLCyjOiqIAbFUFmSEFNQvhscaoeOJNSOHstz20t3MbZ9JpWTDjoU70lw+PYqy6PC5hBIlX4ZJAeJLgyXZjaLv0fa5kALVp4NvmsamqJol4rAFTYaPFCBLnMiLrYEhstjdqVWXASkOYBZKG86M9rODzFkAh35mBFr+V3417fFevD/i5dp0xJwYOlB7Zjm6Gogbx2nhmNoX9dh3qdT2Xha/dWpdSerMY93Q7NbxS0XOWwiWiRE9sSYytqZmQMnRf2uMXe9k2CKjkdpIhzNtCDKTTNPUgoAGGPxPn1N7n/V7C3p7+FKwfEAuDrszC82PoXyN7HDWLAwRsbnsKN6eEo4hnyqnNNVpNaoOeFX2uc0jT2oPh62MIsaTGVu/7a9pz3R4CcwskwcQ/s44LHgLW3+olpFhDiPOd+K+86Nt7lnH0RvbKzoyAj3r0UJEWRxguXlj1m2tZoWMNF+efxj5Ofp2Be9/2tgNypJmV3KhOgfZuoEeJKcD0G9eJ6OyRW4cYrtwzm78IC0e/dO9EDXLP3o/I0iZ701DGU2ZNJt3WzJiC6BmjJR2FQkS/D+wnmiyLSLyMTaAzQQPqGG4dFe5+vMCOqeRxFLYohuM2IE/SgWsueS7Y1W9VxatFLtGwUNoos2PBBGSfpCByuSRRZDeSYC0cUn/6Bv6AG/bQW9NkiYTRGRHfrPZhokAdLQs+XpUKSzidCorg6hA8g9jQDQNAE1x+bjtJzIILdpvHcWtiDkayNRVRrmFiiiQ1ykMmEsK4xbZdOhDrqmy+RnHANbdF4qMLzQWcW26hBewZl+3435t5H9ZfxO0JdSOlOEJ03hYiHMw2v5EOCb8B1UcId1FIz/nynMzI+xWGCwo+Lrk05OwF8wxqSTn6HPNzH6QXim2LQ9QD9VTZZw/dKX8p8AkD+kn86FMh+pcSDztU3Plr319lKWjvVxz50HtGmoe3A/Kh7a/eL98NZCrkvEzhjA/jqhhwGeociwdUv2A5cFX4Vb9eAgDPsQs2IFQdmwLQk6UPBoRyHFuMcSFQPAoUhtD9twDrKJFfS03pxojGpekYXQFUEyBmg53Ol0VaF3xYvSFC/aI+5yMGg7BtCIXFhjt2nyhe4MoVRfTi6nuzSkNEtYpHUDIVBSQFvVB63w/dI7suBHsQdQgBD5K0XrCQeVzPquTcHB361TyHaIdZGSyGt+cO2k6CaMYxe7Z21fN4GV7cve3vA4lGwBD8lUHK4o6hKCh6gi0WToxw67s42C0coI7nC7nXk99MYbXlh2ZGpUqplINcU1UqplrBdojKF1m+mT9PLLybDAqRtzkZyG1T4eRQVNDCy+tihQNJrsL6spLO7gdsF3MSeTTES0V9wLT7nP18xe07cuubxrzNOZLKNxGQovKLaQc4Aqlln5t0z3GwD/pmjNkzJoyZvOVy+Laen6qLbGs8GhmA2BMjNwXixt+WZeE8ERixhewK0sf3tkYDigZhKl+6FG8Tog6Xn0xcWb6cM2UiyduEHJg/tpT3zR9WTdeN4wy6BnIosoUsbGiSr55t4Mopb/L0Ally3epd51mbv6CcwJNblvcrP5DmXJLJSjFNdy8oyDnGeYGFCw0EzFZhG3m3OUB/ObVoW/WfiKUjp1+MyGfXiT1/AdRB/eGehW28HobXDimfAxMuUPVxLjCwGSa6GlQ07hXMANT6W3lxm2Jws6/d6wD7TONTlwILTvrGobtmgF1w+i5qKcl9Yl3O8zPI4Z0KNKBkmE7iz4vuPphqIPWoCudX1rRmIwUnxeuPSvCgVGs/Y/lozmxuQMfK+zYKlM2z/5PykchhxNpozskIHHmnkp3ZhyBGGbm/KZ3P6h7ncpTSEhVMhu2CMhlCJz0cFOdgDHGRnPTOuLDEz4yuCnJrMqNkgXEtnY6stct4iF+MvyAEiqJYKJ8lqJinP4M/syZYWzyGxuQVXZCZowSmC+pnYU+yDKIv1B76BWdYKr/kId1ApBej1+gbls83vUWC9fN9R58SuvbfPB34D0EXeY2bRdOEBGQpGc+yOTNGDj+Xn5TVd9GbNmjuTiQr4UPRYJD9UHpdV7qucO0FndsbAK7GUWcDLr5JXDEB4YMn/HP5dYeG01xpSifh3EKWXnx/P+L28RThD98sjbpeGUEtyZfTg+NzbhVZzNfSYTZPY2wouOEe2778pXDxvV81DAlU3akbsx9sBu7+I/dycH2E3q84kPEwtJ/ZDyuM/LMVi+HXA8IIWhbjylpcf7H/zHcR6w//Tg5HXrpw0d0nLYGW2C5ETzYesB98GsCfPQuwLRzqr66EIELy46VZyRPq1MHGtpKj/FwSvLoW2KdJ23XLR8JFfwROxYwCcySv3lJf+odIiw5l9CxY1/V8a1fo4qPlwzT01vahmTNi7jenLV82b1tShpDg6Ok/3wh+Is8LdnHbu/ieoqM5if7unsKDYkj+/GbnDpxpyBOi6yPJYIVtNjQaw3AYQ+eM1cjmhOutd5LY0cviopiZYw5cWJFwfZGX7LJB83tFFoIPkChcCAU/z6yB3Odctmxm4Y7ei/Sl4KETgb4oC22+uWgjH1eLQ99KhliMvHgQq+jzZz++rD/mm98+qXr2NDiaMoj+3NsiFajMiFMGVP02HzRzFk03l47tLZetfXtL8K84oUM8OvY3M+3wsfsj+UjkT5zN+LxS5Y05F0dd63L5BO/og+eJ5/aDF4eTZYnJV5Yk3bTT9GkGisNGfCWJ9E7EvZwrKGWLdOeJlNCx5hW5EtTdmlV+HNWINZs/LwP/y73f8yMn4SDAz7I+hjRVY5rWnUL1vaj8YrHT39D+kNxWcnA+h/xZuw8MxfbzOnLW3iTXpPLrxP56DQfenCPPdwya+7Ef+qWdg8UWWHemFLxm1ga6nta1g5wSyArclQy6v5/GvvYBdE+8ybt4aWllxXXFXs5JUZZk0K6d8sZJA5aR6oCGJvDv/rQptYrNeZUg2gIOUDLa+lFP88RF40Oauvb+JOEmvYuEvZDl+ND3rm8DcTSqbGyQPd/nPWXRQuNMbhOwinj74UO6wLW9Y8TC30DS6NL5/beYgoK2P1qrkpoEv60iWLUCRZI8bIabJmByKJVOXpuzC3m7BlQZl3yJGhEISKXRGg7O0OqeGVlXKYQx0JUBxCVN0/FqoAU2cjZ7YLZ4e39LzWwhNpKo+9RvyYIVRmIRJS1B+OU8IAnnJy6u/Rsf9/sf3r/+ZKARU7j/80FDS3Fy8UP1wCDhzWb4prKWtg7Pprgyv7NJSvXXnGeWBfDrsSKgbzFtmo/4rx7HFEJe6TCiqJpoZf8AmB0IemVd40frhMC7x6yddBRR45I+kKoB8iwVP7gBp8eScYOEjFaZvnbSgHWzNhBydqAcm1OZa4N9XZnnoL2oshS4kepX29/lmmKEVEXRU/nB5/j9itr3QeM4tcVNiwf4BOsBqBfl6EQufJ/7QM0nIZ91J4b8hfjLWH5YP5R7DoMNSQna3l8h+IVbHpa4Mlg7Q+72nNTCIKPhOnzqb10Vl9GIjKIdSPwAM8jqBflEWVY0NGm7BqnW9To95ry1BvDHP8jnSdKWpKpGGAwHzEpSROkvNwsyhzyoKWQphqnk/Rvf7SceSaQb9xpQwAbln5c63FP7N6grBjF9bML+/us/r5jV+w6efQes0Yx5gzqGaobZYEWUs0dXr7lzy6Kjpz2IlzBpyAhSgmbusf0CDuhPprWpEK1z4trP5i1Taj79jLzTLBsD7Fmuy8/zibXEdMD70kYvf6N8YIU4A8IbziutksV7l8B0CgHY92A4Aiv+R6XR19/+/3vpgYcZs9TGJX+1mpPEnSrQ/IuKX/DG9NdFZgbQPxjJjR/H3+pS49jQ+Y3lHTUz+i+2sOqCl6WpS8cAC1LJQeRKQzyuxQr6W07rd+J2gqZzhmSbN8AuOJJNUKvZKEilzppRdZ0ZYRzqF09+dqVG95nvZQ0ec70ffXscpbhAPL6P2HxSBfYxTeM4briHxFsf5XfAmA3lp08f0x2inaRQQQPszAn5rGuRw5goj70n+ghRvna7v15wpAIZlUzyDefnyYnNY5zMDNWmyU78B1OvgctnzOXy60Eds3jwCGLnAOlltFOEs6AgSzTaq5NzC8P08igxw8O3h3KajFPVViVBPHKMWmFKpUwjKPrGZvyh+CWSg9LuQP/A9cfgyoYfOLo2Al/+xOTFintSvlBD8e/2//RCns07sGaI16QeYnoeWkELV1UHF4kYolvBSWQjJZ+kGiw14nEx+1zjwrcFsx9+UOZC2Bd0FshpAhwPRP7KMsNMMINp5lExsvpC7G6ATQDzwUtSLlqHfaEHcuG5XE6fblVm0HPe9NUMA1hwMkGY+s8dvudHvNmenHA9/H98tcOfD9WtBqVNlONmuNlbztuHo8jdDxuDGLslQDPDT3bsRbn6LZCu9HP1vV/j2ICUINeOTXonr5L1U8R1V0+6NIksoydqTDSglXuCWck6J3hii9tFbUWtkGHceOPmWHszndtqVRBPbZWPOwkznjVJEpJEJqG8e5KO5iBAlu3RH3e7oxrp9rtRfvq+v6nxx32z0A8yxtSA6Eh8y13riW8z0Umu+WzwR5/7oI/b5r0m0e9LDy2NfnAyiOX30sNrMpeqFYwtse61UPxxYFccyi/pQYQuAw9N4Jtf/cZjm1EDjREAN79e4ruk1AS06wayQAkT9n/29WsN9MDE25Wqb4Ou+iNs6IzsFI9hSYF8CUSHfsHXdf3n0ySUmgPzX7r+dsM1RnlYFZ/8/r+/hv/5C1GUbv+mimpLQZJwlnZkJeYcMg4k1R98XVB+knOUH0yM0dwOR+GvrNq261o2dJ/G8AUEs6D9nAWSnzDzWUTbY0eK4uGb0aP80EkscK8+t9NnniicGP7MtiyQWwjnwrWFSm6JQ895ID/iZtzBYnfoc1gdtAPZNLVa76QC7WM/jf7yICuLtzi0/em1n4+J932LfQN2O0/nFeZA0nHEGe2D5MN7muR/7qx1xULSGB7YoQ8GCzzpTLde43/QczV62IiDA5lP1pWr+uHqr0KXPInnmQO7zrlC6wOQSyI92biKJCkQtAgoYpxPKj+MekCHCFRomnlVW1bNoQIdAGKaGtJPBN0AYyrres93gur2sr8tYhl6Ea2mafFw95v++6CMpo/vPVkttdARVXD7NkhuCEqZAM/sze9TP7x66waGPzjPqe2kjExsJNgOAs/+enmF0zWExWAWVh7mUvXKYanqylVgIkfreZ0VfqYGKC9JEnzgXMeDKaocgLVYV3HE+xhJnGzpLPtnYb9LPTlG7uDEZr5G9fve0f9zarac8PooDqGQABV+WO34S0WrP6RD2xZRLUyCJEyu0JUZcIr9vf1i4miUXGFTCjABy2MWorOWAFnote+MbPl8eEdFGdK9Iufe3pRViiUGeZ8dKMsIiFDcFD+hHoEkgrGb20JfJGfyWyDFP/2QYCs0nnofKJhJ81iAdsjJiefeD0O3n6CwET9XJ1TgMfrAxT1X8LCi1/4aCRiuyG2YgNcbuD2XCRbkfYBBK9amTMDsXpfKKyI2eqGxedoFIkuEKv0pKGfxhQ+BkBq3AH4S+JBLlfsLm2vwFUXpTwhw2Kucg24HGXtP4ny+UTlopsHhCOSWLSateb1CMAFx3pX+d2+cjid+v5jyfSosnnnx4Td1uiSyvbWOstxo+C40pH4+QU6acbAsAuUC0iLQWudm9An6JeSJoLeYm6ZW81xl3jweacoDR7iu0Xjg4TU7Xkc/JP0tStvfbS9G8N+QP1vcx7HffZGBVPxpBK5m6FvsgDgSjsB6mVgFXOq4DKCA7aSMh+AZyq9F4k4EpV6vfXiaz32Hu9ZrP4a9VAZEMHjeCmU5xPtrvdZOZqg+j8LMFmxOkb1lgqkisXX1ESChw08T55PjFuCk+OPclnVVlYo79q8dqNPT5PZ1XSqy+m3qH+Lsw5dfa/ppi7XWg578SZPD321/jFkkVnXbOsSsVdnJiATDspPtLzCAbMKRuaO1wWbixVho0tTTzi2Q8buZm2ZvWXk222Zgo1hlTal5wCSGpYJ028b1QItu2Dj3NPLRyGkHqr+bSg+g53Z6NGPCkCT95AWSSTLkNS4AlSItGc5AZth3NnocAZovWdDHS0DJrQTLWZPG0UGY87qyCq5bl+dJjLDBz1hxp02houf5hvOJ8qcHa8g1MnFtm/ciM0K0u7+aeWOaWX9tjAnbluLKDONMijMLJbt3EXAXWwF4OwuC3YNgfpy5Fjqcs2evdhdi9MZydp6h3HGXajjTofeEaxuRzhQNX9HkFbTCAKBSKqy06rXbqlBH/sb6iF9+30nUH2cw/8RQsqL+3pcfE/ZBy57qK7Suu6im7/DdusCIkudAi2qo/Bq5NVh2GoMHAojBpZpmy+Ya5Jra++Xq1OXVBU97eN+U4hhae/f3C4PfjvoDGN11JbxeprufJJ2RgHKAUIzh6AdL9jtUfoJxw3dwPkELJqzw6ujjpnbYAdRQ+XWvA9Do/op3IGOvEkyRG35jEoE43Inr5FKUvobQPMscX1dPi/KrgfPVRXrASjXk+/ZUn3js/PEMPqrnipNZhwELRJni1w5bebVGu8C6BhK/ND/V9zDzSK+81iDtoQ7tILzxxjnzl+yG9XNBitKhda5v5ebtANGyHkJ2WqbxyMojMhV4NnPOuMwa8sjgfGu8FtpkHo1HO9gyy6BDr7JRtxqpBfOWYRe6ZRk8OuwA7uF9tBT1TADnMNwF4abWSsziyXZ554wIuNQPe4bbj9C9Y7Ng6M+kABbuG3awdGxOCoGgbO0DZ2F5Nc3IjjD6z717jhQneCEUMjIdHZeLMXgeC2yyHcuHYzoQqucMl1YaR63ncJrXC+lRLzWeJ7fiqvQr13mrdXluOCovxnbAnfdezlmwmiiYrz6HO+mrnDermd9YCc+1di/9xmw4M6ZfetB2f/mTtVLD6VJrXcTesyZtOUmTDQwP6lUVXJp1rQHXrTU6jnIl5c3feeRauFx2DBLEzhKxlYzk+idx7p07gEnmOaNXjksDmYQOZJNErfH22ySoAqiXWlWVIj/FBuTZuj7L2stlXNV5GXOd3FXqxJ2Yt/l+9ASBtnUteoDSqu7KG6lMKL+NDHGyLMNKYoS9+k09TwH/4x0VQOW3LcSmC7TGuC5Pzed99JBhoftEN5+/sHtHrkdZ7vkw7CUn1yWzcKtgxgJTpK6TGFYN+HgntZwGHmF+MyaTvhnheUpPlBRIFTBGwu9Gw5EhMrexNXAVrxIeLPupPlMqMLjzadoJLh7Vn6E9Bgp28SgtJd48a+1RGupm+Jd33UXz3YTAr7u/k77nmWcWGrnjOLc54LBM+HAfziGYgWfeaJmNand8GIaX2ZqgTXaxnQGBEQwxi6HKIAaxFpFg2C2HbA7MErEdN88ARS/teS3lkAz5Zza0Ekl6sGqnjWExcKcV6cT9tYBirDmPbgPjPBxXczbksO0pkvICTN80vhn3I4wq+suVzJ/qmlF+BjcfDEYGZ05eqUProsDCRuZkm73ng8OCxxm04m3eB/8adnx1Ylez9wHAlH4NAL5teWWGX7PHGkoPL6HLOWPWZ1vArwxt+xrg/wFwddelPoZ9b8stBJ8xoXeW50y35blrvuPiA+D9aKtDXAEaziu3ocJYIYHJhABWpu6HXQiFHg6HwO/8dy3csOmlC0gDOqEdjw+BRnEDbhkixYzFQKDn+eAJzHwRSgJKnnMK5dc02xaVZVm2UVrC1SAfFHYXV3NaLs9UBYQYw/nfVWoJXKk9z0VJfhNlmqZK8WrB7fcuv0NQRFKGIYAHH/V+OBaKewD0YqTc25ZvDGt02viR1ZkP/QD57kAqyFLsLeR+NP1hw1juU37o8hWjrk7DnepOOHfB01uGecOmwc/juRAXmvvmCpnJNio/7AExF5XryjkncTKMPbk2ERB9nOfA3dQfrUIHFRMUC7ve0aNe469+aX0iImJvS0oL1L+1RakAwHIpv+6t3coKyjUgMsqd3L2ZnUbmmLO7PjeYJzp+gCJ0DwRXbV5lo+IIO7GlZnxDtIPSkg3DwPQt5uqCV6YejB0cu7XPQAsVpHfBZ3VSS1x/Mpqyo/7AyCWrk4hEIw0ytl1VYPetr2v01XxBI2bi3ae19mPG9BU8SVnnhh37fV8kbG28vw4xNnT9oQQvilpdUNXErbqdLdjijDp4BuFUthm8zT3bB2cCWjGeuLbPD30xTZTf1uoyha8wHCYf1FNfs88yL/ShAcH0uiyJ3pCxNgcYk0uryzNcpxGvg+35oYdceejUBcLgBr3bvQw5sCMej5XiIURh6KtiQjrZvWhOK70ADKVvhx1udYOkHc7xg7DU17Xw8/XSBfnEdMJGEwmcMoclYZ2Lo0j3G39eO+c6ioUBCBkSkc4zCVUaWhWDlUtk7LGrUzXPzeqvYEMYr1PB84tzZFcZ43illDov3+5pi2kXzjPV4uPthzStiQU4EF/ZaZIt4wi3RcI3zoQbpDOmeaXzlrNPxgNpHo7c9MPruFuCXpQoj/x46ePodziNlQIQKCIRkQeGTIfArw7e/75WnRdnZnD7naNHVBwsx8kPP2ChOXY19hCx/EqOv8a+ce0MoQxUf9XDiNBv8EVthgQUxbTv2JX63y3QWj99SU03H8S+K5d1t6LTWmvOQYrhv3claCkUWlzcfYLMMT64uDk/ziwbDVUfPOJpTyq2DU7rttLwOx12tmXjnDJt3SBpteBxbvqhJYv4e7h1k50NkrBvqMqH22nNDQRcFYYOoqjbaFw8RFaJM9nGPWCvxWyeiQtGmdUM9zHSqljQ0oF7npqFhrZSM79ZKm47E07eMMZwJyr2uKb7EZbAl/sIF8EYlf7SQGy2qzlhVnVoMdDh5EJAI97mt794u+eD3Vs79OWYpZ5D4Ina0+0txivNBMDc/M6Po73L5vRIK2r34RggZL+HK8OMeOw6ByzUDmr2KZUfJGv7IARGP8qP1ppPb0/PmnovH3Xaqy7iRr1exT2gv1/L29LKxuat/qiEakhueRAv7gSRqUoticICS3Brp0l/q697NO1kwhASiROauhGYdGD4a+aNZPXoN0TdEUdY+WtuGtyDV5S8e4O0MA7WS1KGrQLN3WntlShheXh5dVax+Yyz39zAUji9sqiOiXq/+yCNTbszneuKt7ne2yE/vi+0ssMrH2L5lVoAcsEeaIjbvwF0UDjjJsLLAIilu5gVgoKhu/kMlenqLMCXjyKHzHaNIcxbNl8dSSkBgwaUn4yxF2BnrzV/sGgtq6cAxaM7SqKIq9bTvi9S+p89XreWD10AH1yTlYFmviK7RWtJ6kv6cIh3Hx0TWGOS2Ge2d67fWU+cgwNLvSubuYMrIyU0wOOdN9mcXf0tYRRkj1uHrGk8vw872INbbX2TNRvyNvEIDsc9jHM2zpke8N7f8dE3/D5aWyUyRtdZrFtj/dG5vyHWEmzKart8eXl5XfMM6jSuCjSvWjMABGczPwuHW6fZJe4l/isMtLN5TgkVYsIW5oIds3zWHei/ODIbCpRfGEcGJ3n4kKIzcAihty38b66M5QPGtsHZo0zTzhvxGrQGvqoFRShnAvfjQUL9Mh3VPIMtg9+kpdVX2qTjZoi0iOQMnY5jOrOXxudgeveslbadioIjS2iqPwYP69PCdBQQhOup7p7q68uO+giK4tYHNTJrpB6qa1nKl00ErQZqRmojkhrpd2SCLd8+Fu/Lb2WmWwPwJvtYkVwov2qm1MVACE8wtVJoLMYUnJhLXao7UX5gLBBXLdQmpGlIEjhX+eAR9XmqM+nqTtx3T83nNT60QEMvaQl6sYR8gnTGSPKA2c5+rZAtaf1e7T0c+LYEK6n+oLNt7xexQUEIYon0Hj0TJAkn8l5ZEHVdz7NCDzEDhwf3UxplsjFU5xbmcS0NexsMoN6IpPaYvK3dFw6F6gg8zzWWC6sfM/ppX6S5rgcMozEbMz/dO6ITD9Hk1rSsx9v1uJ1JCgZ8lvY1sfIB44CP0uc7QiyO47A3pqkGD2Px2TsgBPDMrraFagAB5AGdZiPYYCWeuMFvEJpmbMAjcrtBhxmPXLbpWICUqG30PeQtnSv0LVrOYFqtNYdWfOOVKcC+SRLPXcFlAdjlzE40nvTQ/az68ArW4k+42B2+v7htc8oMNihYahqZ2IWb5I5J7Ga5xhP5LrwovLLW4qBHXiMCRMiBAm9rQyCJ3jGVlipNmT9PgVGvHV6D8JkQTSaGfR/2e9cDqk9ccyN0/rLHwMWt63Gs0yzsB7P7wPZBNVfdNZnYyx0cfeZ1C8q1ntB/FuJ/qtFUwYnOuYqDbjxbK/ds89FD0EgS4FCp912dZ70/4UVdLdyGB7aY3siLo+r70fOR9JPgGcj/sGaGoXU6b0BdZhiSlqsBSxIBIMQvrcnKBHre5QreX2l4jCgLl4QUQbMXmVhdlFx84T4XCTjXd+8b/R7n8qPNc3L6dpF0BsERk5WdiJZ3fPUO04SxYMBOA4qHjjGh2/3Y83YHF2YHiq5f+z4dyjsZnDs9zLWD0MwgVnqe627Dt0mnyIZcU4SKVN6YOSXWC5Z+nMtOkaOjqt+qR9RfhNl15OO5KMSsKvYIdKtJLO68arJqjBYWTD9JCMPNSk3hJJhV4qbCHnThIUPQf8MD6qhNwvav75O+VyWtAtA8imxMg3VuiIMDpMfNrMLclA4Wmxa8ryz1nl1M77Ep5MhXnbMwMG3JS2GeL61Vlhk0Y5i7rLRGg+SOVG8tI8rLY6PINqx5t63gXBvEA2EboQs/YnwLnBVP+SHI4/M67a3gLJOpw54/Vbk1SnPGKKyAF46fcGm1d2FtuK6TYfGsi6nw2hbZbILk54bWkztH1cdEc4oSKhRsdfEdGHk1vhw0Ql5efs4M97N5oUAPfMTMg9VXBvtx8l7dRbMZdAPs9To0wLpr0wUbs/ACOUC/hGlbrnXx+B6zj6HYz152VQUkBXW3Yq+P5fCqyB4NW/LyaG+9dsFJXhR7vit/qqJw8fbrhITDnYbMqohSd3IPrT+rqRqiQtywqD6YhXEOyvWn/HiWldCOrXVHaVVEqQrBB4608CvAgTjE4DFZOAchc+IumBPwS8Fq5oqpEvcx5fdxYZAD4/qj9+t7fGmAXqLgyCVH21Jp/lE86LbfIVYya90FVgrxlN+RA7S7UZxH2SmiKUrvA4FQGiynrvNN9s6I6uK28sy2eQRZkcpPQlEuJT40WnQa8/n5r+DEPDsIhuGceorkLeKSVVEu0nsxTQxGvoClj0hXxdUzdDU51PTtMQCq8VYP7Mc39PnrumLSlxWOmrt3Q3/6fNfAovZ9nj3lSb+vv0ObZuQ2NJdgxcAH/RLzKBwbgxIDISJiGznXHic8rALuPcyN0VqPWUUgFymrpbEM24ehijQXGX2L8aLry2xcFwzvc0E5n/Ickd/KX8WDuzAOCetTaie/fRObTjXw3/IDRMSZeE3FkB/6ZBoTleVBbJcvCqsh74Xh0GHwwRJSZTiG0uA3aIbCEcgz27VQ8waTPe3HxovheAnVNEELfjVeoPr0S83zybU16ezFsGOYLC8AxxYFeeTHvmvVBLvDbIizPWdCbKzVHOo2WUxcT8Xb7eXX84FGv4AN8jGQOnxAh4NSvIey65TWq7CEber8pa7zKqaijNNdSe4GCEacplh9Yq1/vQTr1QQKoautTRBDyThuvw6DUTVjyvAucVVYf5Aa5dMxqzZVn+b04zVmFOpOTiLRYshfvkqgbnIFSynH+ia932GOTw9FDykUD9YVA1ntkOBoSIq2ZWTXm+fxLyi/0FLz2aL8lCrjPqndBVg01gKJefVKYetgnRmDUSq9gifXvw4LW0Pr0poEWV1QPstGWDHM+CFER08yFa8fO8IfNUTHXZwBsYjXliFdKuFP+XE5lac8RfSMgI/LWh5HWZZDrL9yLen66/MIkBn+B6juamRDKlUzBORUMECm8mON1z2k/to3lyN/rMQWAD8HKbORW2Z9AxWJZZo1o+KMh3H0mt12Z+VYSsb51cyMDbe2ZsZigkk+zhURL+jyY5YztJ+2qnS84dliKItGg96rN14UIQCrkmSOdo1nmMQ+PeWHHCOYDoWn+srxgcjnsjeQ2xFmEGL9GSGK6RD7pAd9pTAE4dXlo6JzQia2nuDcsGyBxOSBmKj5MQgWxpOV5WsYBKyS2UuIl9hLf0HVRgyWl9h3yL6V3hX0N7TpYGpUdc2ZUul4UXDeNaal0KVSqWfsJZwYzwyM08AElR+6nwmOMwUl6lmpft8ljH4IH6CT1Q32rsWx78fRC5i5dp2uYVZZ7lruSDdWSPmmBRnKL1E1UuhI2+Ae1OVnO7yGyLOxSWKYK5yAwYzq0gx5V002n2TfFv4gpR1FqXadN34eL5gI0IhWuIQTj8lAAlbYxA4Fox5X3Og37wOk39u+++BITnSJPQqg0Si/KU9s3gYPS93INAat/yjPvn/tbeR8dp2IZGwwmnDAIy5Il+UZIF2CGt0YFTtfT60e6m9D5NCsCNOkaLgLqeEzypETlo6NoYJdINbk7BfHjGxcWkDwghG9WpZP84lgb36xHEFvBYgc3YGwzrWOAqByrWFb3bb5lFNjar/Li4jhIMacGuzp8X2h4c+PF2O3La/Rc67ZXlheSQQ8U4sIg2F+jUqVXEDQhbJhHvI6EdSYeh2fQaRnQvdzvX9aUC6SYQUNekLoe2jbitrPZeHcbJi9NTsvkwGE15wF84QsIyopIEikeFcfGxBU7QIMbG+WZlu2LNmyvevP0DvHlm1rCP4spuCLIz+YuQ+/WOsZkmGJcDAxjs+CkWCpKgP2Fda6t+CMm40zlMk57o/K4X/pOyKtE8fc80G5hlXX25Byz/ePAjX6d71/Yd9zMlkqihjyQQuIQmJf8EOKLyIVrNuPyHK/RUmfRJQC98bbjrCcCqnLyytWxNuvw8I3qdWhgXniif9LW6TbLyQc4WM4TYyzCU7peT67M8lgz5F5WPj8Lb+I2mDePP2Vzl4lAqxtGi8Pyk4FTYRWSklhPZyxER91RDrwZ6aL4bY98X6f5pPp6PUyew+Tv7dwV4H18pr6PnI+a6EF06Uoxa7pJ0Llx4NJuAFT+OLGx7kzBPLgHMFhzc75qrct+NVXmz8v3H7nWgLRChLmgsEEIWTooMD881MyBA9q5HJa3a3o1+o3X2Uqz+Xa80nqHc5WgmLhUWh3i/RxXe83utBjOiCYECi/X+oMyVej2paad1f0oH2+SjVeJY7z+LQA2LNR3tD2LT1S++4VvWklWIygPtKqxYu3RRyEkPEJywnMglPxbiK12DArmBQaEEZVPR0XM6htc4YmZFlhJi28YGCCQF5z8SD0rgsbq89x3Q9oQG5zhpuN87ffvMwdTn4fpVL5DUfgRrGBFdN0+rIsbttPA7Ock70wzM2nibkwmwpECIitItksH/Rr1wG+gfiszd5G08o/r4f2u79J/O9v9SnUt+7qjwjrqdCvZAlZwpx6x4JWf0Usv5/zF/ZQeNPIFRRvphD460sc/UDL1GeLoPSkQ3pdisoPn6LUMqnLYtL0jL/1DL/MxA6x7pSYXELOTbUMrZGi8ptPU41QGH1WhO/yQ1ZIuK5UzZcSnuTLuNCOA+UHb7mCdMeTRPkJyG2n+1ftByb7fWvMfpH1AhEDkxXP23ay2+xpLII/ejbP547FQ5uT4KirhWY44bFIHqw9tJSAlkLlQJR3gLgNenAFxhsIuXUaQaNu9VnY/Lpt53hVZ2XWFQ45KwbnAc6UiXNdcNz+w+6k2w+3EGncYfPwlN80Feo8fa6LIno40cYCtynThH/eVlP5tXlerjVmBF1+f/5r/aRNgfZZkWKbyu8diPcIjP4RNJDK7373Bv+n1w1BwPepe544RoIqA9oa2AbQ3thKmgdhorsVwblm5rookNrKDZNwWzAc8+Mkrd4ZMmy47j1IiMfAbp3OvyjoeBz63lWDrGZGtaMY+q/zYnG52GvGmabqKywOHgdnUCA+jqqPBj/koYao172ucexb/XaeBHr3rsWvJPtvYb7ikfS/Xy/6r/Qx+FdLjE+u6f+QCl9Y+fvul0XhCBDXN5Uf5vJb2vveaRcm7c0IzKzXPd+1SlPlHIuegYK7CqSm6KZk/3URJOzFOCcCCW4Ll1DZjvMIsH5rmibIbMw2tf7WXoTmVx/UaYByJ5Rqn5BReA8KZ2LOhKP8HN7EH+RzIMHRMUWG0X2LQGp3677QiwPyCVleCKHL4M+4VWLC3q+9j1h+SoDNzhm2zsdhbYGIX8sXEwidvMjUD/beF2X8BjTAaUoWAVh4SKW2bLy2s/LruQHSUrAx0MTlDwFxg3X9l1tNWsyq4ju3bMWyTD3thizq8wKuvr9HxZJQz/vICSWj/9333R55HbEXXX7z3rFxIL+dCZdfLL+7l/Q4kS77/Vjlzxa074//XAH78xQ9T9b/22vXGl2QZdwqhLCcARHtqD9iFkDFB+slE4zZ9MQ8mwJiyR3yh2RMBNW7oAA3rndwMhql7yNtfqsvO8fjPhQGwFNT+WWN2otpupQ+dj2IAF3CjliawuKT2gSBZ1nITplB4oKzahguSLyzpkk9N2Jv2wFiwL4dvurH/5xL/6gi8aFRiHQ8OqN2+Fkm418oxm4Y6AuhsGyqvsJxenRUdLstI/LSrbrHvuHOdz24KuFQmuAr5YN+M5z2CeXXyYTF+xAqo05TqiJMiD4Lvz9mgqg/gfJkMo6MaTOOs68qD9PErNnOssL6QNXdLwATrlOarRrTxCsTi8g6RHS75ORJUkSbm6Ig6AWEs7vffrVpyW0a29/IeI/lpw2gF1wbRwiSV4kBoFBxI1gOynX/WC2VpQcGBkqjPg49uGLSk0ZkjJOGO+9PbqT3Z+cpiLLrvsxYJbnB3m8er23bVj+j/HACwV9Qk4UXNFdr/Y+2gWwIqkruVH7Vu/wKV6anMvDufXPbkX0+RGLU0y+i5e4PbGdXb7kuI+AZQVbiu8Sxjzb7uP30vk8RcXrX3PDPk9Y//4Uw4af5ol4s/iOdbfED8OS17UcxhzMBlGvOg/I+nE24jxbbP/MYncCqXWoL8WN0v4eR88mXM1i7yHyakINGeiGtEb9yejvsIvv7Ou9jD+eZzaEFNBOY1mIqJoUFXb6L+LXGb1qT0grEJGN8tvm4b9fDUKqy9H6ex5Qzyfa2lTanyU1g6CAPnv++yj8j3tt/4mlDh59GgHZBjziwpbrT9NW8bY/MCVkx/I0UWjeZGMrC6gc35Meea3FbJjR74edv20F/GBeTU2lax/LDxelc1emo73c2OhH+wwxG/ZHL0s26J8Svbpq0OcOWNfMJ5hmi0TrIHL7lB9W9R7xtNiq3eG4gmS/AYEHRMQqldkmRJMWEVd3Deikqo+HoFqmAvjH3U364y1F+0wHk8yjAfSbFgwdxdPQ7ld8dYXsEosC+jFE+Bvb2oIxIVUvaGUFTh6jos+u88r6ry+IzcK0BnVbt55GoZ/NcEdxZG1MbRxtlaer6vxaggcIZIIDXuLLe5ecckC45TfHz13WHUU8PB8qPms5HANsfRwlHJ8ctMqsRwYQEy7NypLVF6psDtdsV/znH2wHBvk81a8EAM/TRKC6Got9v34mPvYkmaSoD9tBGVSA9mhgb+/yA3JpjlnrtTJleU/3BHNwEI7cMrQNtOiMahJQLhDkYvkg9CaGLuLlgAztD0He7t0PI/q7gbzENA2e6Z/BIgY6o2KfCB770PXwKtGZxsQSpFXzTTCDVfPAJqu8YBgZwY9hFmmaW7XvfWqeRFrBGKwEMFOv/9dX9lX89kVPq+ft3w7eyp+yKx/MY2CG5pUtZLV5oi6ltqDtscQeN8oOP5j3Ai22wQz+8nxigLypNizfGwhKZgPHiYuuJLV8I6g2efK9CjF/sq1NTM+oP5ee3bMxMkkAjmjwrCmoAg79QtVmaercoy10EMVGCDsVf3Im7Mdbgo9ldHGC9HBTHA0LSuqZp2gRcgklSyKf5NBjj2hYoPEgxWfAAF67r3Pv+ddxHyyJYa4PgRnBUHyjzEvVn6g7hmlxeMgRLUe1xvab1qzAfN2rEnvi6Gf22lfBEV7FLr8FEgehYRa/9Px7YNdWfjY67df1GPlefuHK8allMn4/fsU0ZWuwjraTpD/ju0B97KdY1OK4FtsqOPpeDetVVFUEvE/l06chRxhkfA4drX3rHYxsEGx1mEGvVURAxvSBrjM8kPWC/rO/fVym7GqNef+Ro0fd8uNmws5MDNrRk0QZS3padKD9j9PSizFa2IGYa4GOQWguro8+n46RI7HcALPx31Z7pex8voY9jVyAXXnvEdC23d2BiQNfC2YHyw90nZSEMr7aAMPoqyhwG2Ja02g55mjnNUX1yUKtwUQP0RCVxHurICuve2bHwXojL288PoX5CB8oY9qZkF8T61+t1NY+EETuQGEwOACVV6kJc+bIs1nQKPOt+6GHxxaUpWzvE8htsO7wfmHqftKmnwunHxwSbHnpILdlPKAjeabn6/pIfVdojz47VN6ZjM6ZNVZ3APsfMOJSfTCB3qp/0SO+vJJFZOqZ+kcBaXUHD30G3WVpbQKB2omcDyOcjOIppqfPmtyTMwT6+g6T3Q/nJik9te0izfwZrsBc8LR6O/ODxTwd0YAMfDvKgn4pETpMytZHOB+MTeIJFxzhlTFkXwj6eSKup/GKkqdF7co/qW9/sO4qSYeHDhP08w5FORk770kqnVILywzFQJlVRp6ksPqz3mggv6FF6GvvIywgL2rwWR7cGCw2L4+F5nRsyDiLf7DUVwIz/PcFX74QnmnLypeFV6iv2xCMGG+G/T1QNTykTNrK9CRDJKtD0ISUHug5CjONSt3q2A91/ZFmYbYilkbR1wJoB5RdAIAScpSUvLEcEMNlyGI/l2zjP6rh/CWj8zi94LV3XRYjMLCA/1Nou0vnzBF+GY2Z/HDZcwSm+EupgmQx9e9y2gaATSTtHOW/6RdWn0baVwsA+QD6bq0Saf+hhYFB9Dk+QsyRd1U9KKcZbpWz9P6hldZ2q7ty2AFKUey+uYKIo6fb35Y52R7eg2Eu+lG1iB7jL4kvp30SydZ8mLqbpEboryj0Hr0dbjaC5hLN4rLLwQVOeEL/uu1CAx2czpnO1weUwbTJZeTCjsuqpWn8qv13Kj2kzrn5ZlL21K26MewURQAP2iElRRFHhSrdffvdHweGoRefcVlWM+idJ3v83KNfCyGpqWw6K7I9LHtbuWDy0sfwAvghg+JEXeUyTtXpXnBmZnMp4WW3ghzmJP507WAdytQbCOCt6vNToq62a5y3UP+3Jeyb7eYbJVc6Yel0V+Fno4bWJ5VfXa+lkodKimD4RuERahnw8v+lWIVQXA35dH3utDHzeYWAANdS5nP7tYBkbPVaBG/5JuXm0+M5SuIS1ZPjLYJcIc04p3zlwwVn1d1YFpFNJzrREfI05cYuu9Pho3ba4QDVJ/+SgxWxhl2IrElbjdDzPauMPDYtibDjXweAT8X2HGQA90daaJqafNKq33/aTuUMRavJuRUngwEpjF2f9eSl/MQDUgDhYQdmOTkoDfIYnMGO5dRNydO/a2rxssr3tSSpC3ivwLIccUEdDEJf8w9JclU74e2JA7SWyVCIoeh+FAM+P2X99zmEFm6pLpZ7WjwhHpMJA40XWwpTgtaAKF1gwWr74spS2fR0Da521vfh4umA6LqaHPFpS+U2TS/TE6IsRT9hd/XeRXn+JaNHkE3Zc41zN45hdCCr0XYes7ETVCraYZ6DA8GYeO7I09t4WBbHpyUIrCQq5yEVRp0RoC5j9clI8NFnW0fcI+2V33z0ZPckHemkHpNtC8XD8UTzotqXbjz2nRAkfb0YIQ8Su9QQo3VXeOwEE4Qz4zmEIaG1J1mZGUl6MOedKnqnZkP8KxfsvA+8D7VItEsaXOM4knE3hiKM1OCiyipTaVblpEoqI8m+CRJzQ9N3H4e/tH245nJyiTTWW3JHtojzMfykUTEGfRfYDf42YOumtVaCUcpdwyXRRMM1KQ3dgXPeGRKo/ZAqE6VZSasZ3LSuQVes31lOi/AbwoLWDUMDqPRibf+qPTLFlJjcO/r+etLmuSxw8wKZMWqVINUgmvFa+a2w8vvUX7H00P2zQjMIA4TjBl5v5M1zqJCgQv2rIWoYiRGR2UfXlt/UNy/djuodhf5XN3vaDc2jv1to3Iy594xxIEBYRgQBFPhd/fE/i/Yd/IgkdI76BwSIrXUl12fHub6dA8db+QvnR94T3O1YJGIqoQGk/ofYWiEyptWj1qx3M6jVQk/qNvUymdO/yE/hBkf/lNDnG0AG/i+zXkaT+G60J3zQoa8cxm8exmVOExnRdSLK5Ch450luMsJizMaVwKpV6XjiNLTtJOJPxXDDQ4gpXhHz2B5DPaSYbzPSJjKjc3Q8SCQYVyo8ZnU8oP5jMW/mOVHbDke8tzX7RaLBG9TGUnx5ufF741B7GcuO8sFYIZNo1xkUey7IgvaMzFTq2sJnTVxUiQSgvI9nqT5D2+i3DWJIcDsW1MZJB+C2405XkdifcvY5b82malJz2z89vv1sgl3a4c8oKi2aa9JC937tlWVQdMyVwS1HIF8oPg8al/s2XquDGqjB7Js7zJLEap3LJJKxxDV0Jxukf7S7aVWC04Igjo1QSvzsdR2pEupL6CWOwtYnlJ054nbStpfAg1J+T0DxIPsmCXEaYNGDwFdwFJXCjQhPIrfyU2HXc/Ft910/xzVcIzmnGFMLJFlYwpcJDeyom/pxHzpG6It59zMyvVz5MU26P3o+6H5y9Ma6FbWvS0RgjmLbE/A6lcYnqfCjX7x6b2wTINe4+HEFxMMbM7NMROLe23cOcfx9W5+nVAlv8WH4Yg+uPIgEV6MnI+3md3rOXpvf51WrS/t1vU6VVTYUpXfFMI4y7RE64XKYiidUXn7P6U2y/p+2nGaX7D/An/CXmcZy3LU0R5wjr7gqujBu5RqD6OJVfqowokB9FanapFt5d/IL4VhHprKC9XwCZihE5FTcXh+IBVku2stR8Gs3lEctv+lE84Bf6/RhuG2e/mrEycMaO/SgODYuMYpoMt8yc3Dq2gjKcNSepevDTW05vqg3l5zdz+WobYct84nGLiTF0WCokEb0lkNR6ro86gVPLDAsYvKNkTkMfSeVXb8X+tVg6hmFXwGP7NuY7kbmmi60LJN/Bq+/d5t1jgD1fp1fIq/Tqb1uUGHvLrvMJchQT/ZwMa40JpEpg1905/Q2tQPZEJyv+eqHjhiFSRAnTEUHBKEB9W/iIMz3YPN/5/hKZYbLVuh2SLKv4JrcYi1ZI4BDVNl8KKHdgBwuLLxmjiD+4rGSUCYgiK4+bUnjCgJQKInxaTr9ycic1Y+V1LnZZRCHBmHlWnPyJH0LMWJCOqo8zbTJ2QG6t8/w1Mgx+qL7OV35MKRbIEodOF4MNzCVC8cC/9depATjlKhKn9509P5q1qwX3abOplVnGE/+5Mdf6PA1C1GhYnZ8sQfV1+gSeicw8/7wE7U8HShgZBsvW/R6+FbQXvCzcQ7lG+U3ayeJ4IRo8MhX9eY5N+gE+u/qTGlZ/NwtwlnjqD0Fp85allJ+D8tsgMUK2x5iGxS3XVRVlmVSTA/yCDA+nlJNIojiVP6NIGHSXu4e3EpZWMJm/76PnEmYT8BV5SGey4thTQXGEAp2OidZXExQPeX/ThgX0cEY5LvCgLA60vdNkDbdL5zm3YU0zBG5fMU/P+MsrBRPcuvPQgZrNpzg6kP76XhjUawnBO3l9fGCs95G01h5gQ8Wt3bmzGrSeWKh8Kop0c9OPoeMwqLJH34mM7GcDPAwMegFwuKbX78HrExQRLmskop6nQW7gRzm4qtU6bm+zwkygTBL9cz3jFEP9IbhKfRck4LM6yeCUX4DKEegBN2k6NlkyU9YbmuN23/tjsDw/NDuNCHKIqaZGRr9gEMCj0Hg7vQ9aBm+FCYv34BpR9RhzSnkMQD235nU4BP7Y4fBoPU/kNEEHnLnEc8yP8Dk7BZPOJvhDCAj5aN+T6n33WQYGmiBSy7HnZYmVw83WrtlgYWyc0frRidR1Cf5wIgRX8ot9dZHxjOqD1fqnK187Ybru2rrMcuZUJ9+RjacPC9zYYE0yz3MKK+nqCdZ8UmYZSTEPmDsflCwZaTOQ4cN9cvgtv0mrVxLdl0vmpJus0ztsUFgZ68tfTYPDtvulcHZfOstzB17zt/7SZt5OuH42VH4ZnD1RfWqRRhYaU14iV1aQ6kFCg5wQcHQutKmJs99xD+HP/hgydwCEuFhuKr+gpTuwtzqmHxrflB+Mmk8bm8+u5GXJSiZiWGAO0YpOBLeLrw34njD08JS0CbTSITAO+u2w+WzecJNjnTJmW1DqfE4hxUtR8pqH8PmZrH59R7atQTIBy087cUtmqXFk1JMr1q34Lb97X1nUG93R5JbWcgeIKzAQnur1J9XMJ7Li8NnL0muBNRTiNJaYCLcKWXmo42RnEhdU4srf7GF0RWAmdLoovrcfUJ1ANsqgO1DbVXIbTKjTFPmWau0Ut1wP+jXAK/TId5YFaYSkAVBuvHrnwlTxx1cZgyMO6gc0Xug+LYNlOLP83lUaCPW88v5mYHrmoChmpxhHtd/2NAmGcS1eaN9gi104KYKpnnvveclg3FN9juktozDV15Hvsfra+qLqq1dlWPmZ21YYHVujuHzCFZ9yARG3TBxT/0AsqxBrOmc1vDJMB7udFSCiEOciEGGi1ovKD3Hy54N5P49CsWsImHK6lY/I4ybOjLwN7A0+y45aU/nFRVEpKT5zfwF2eVj69CWq61rivvmzfPgHfKi79XP/gQTTZNlltmxsZuSrNmNXqzRd1aJ39/SIQgm487hEjtd4ndd4LQo9Hg5ldh/HpG9YVf/xjIXjPJmL0O23E/Ri296w/hd66XvmWywe+lzHWgEEgPUJXK4Jwd6dWYVdTnA5IDuaAaygjZAQUCfwmahCtak5m8+qSeftTOfsHEe4tsWJwXQCIwTGsuf7Vx6n4WMIXwe0e1ranZOnjKRdYVkkIpV/yu8oVzYMPbhmYvi6whPXTu+TWH8XczyRCRT4W9bVJ18qfybcn5waRuXgUm+d6erE8i4k5fpXC4ruJknYbh/cE186+GIB8lH9BiSQLsOpB0tTXzlDaxtYxAgBv5xhN9kpBRfGHi3V3+NrU8houy7J6doa+FRD2QO2kQxGGs3ul2rmy0ed0THY9m5zlW1LhsCVrVHtHc6zkZZx8Xp5mEAX2iYmPNmjMbE3Vt/d9/lxU8qGtqdn+0u/2gtJ0O7uVcOrrQGIx92vsRESvBQi43CkxWDwmJl47OCd/LteWAE3qkzVmDyFtxijQVEXixDLAj90lN8FQ4QqrDjH6rjmp2w+vUMEN9z9EW1qGVFZbGvrlX3h1/KI5UdnAS4/uwMk5FKKH4RdIaxGdV+cr/72omn0flZ+JfwzpcsP9TeDKgkopgIsmqbKuypMFFWFya4QSr3Vfhd25deimm07FXoiuHhqehDvz/IqgXcXOJ82ulwDejl0JduWQ077YQTtu/Ch7V+vvj9s/cZerBGMAfe0B7bW4LV4OCgZHLPSnxWMLRFB6s1WhW2uzFZ5gEXZHI+UGaZ4s3+mXRP/Tl6Dz/0S5qqqmnF8KAoBrDPO7a53WT3lJ1xSpsU76eHxM15Z5DPdooVsir7rFq20Jp/5pxXCujyWX8erbMZRBmdbWbGwBMgYCsjZi0J365ZweBH8ufueidUknFlqPus1nHjjEN3N6vr34IeEii5Iqr8VAlGtWxb2l95zJmfPmMQyAMmmTyCT/L6i1bABNFvXF4Y/DRcPxlnPrq+svezBzinnB/XEstEO5hzPRDMu+PQKwdjjwJlSuT8vHuTdt0fv/NjMp+SI3OUmCFRf62xfpg1380ggU/nvnsFjs52ikfDP9VcXxS5hPv4f8lInuk7NPlq+lah0BodSIUqM5jUWbs3c4DQ0lJaOQLoIBADdnvRAQ1HUngyMlo9Da+uafYFLJGL4IiEfyRoIcVGyggvGy6//K1XXxYkB2q0/OdJ1V1/NPCO1rl7ORaHsxihyT9M5a865GdORdoLINPMhlHCfBFfncEWRevQ+Z3qd1+lTfy5qTpKZvGTgMa9vCB5oOX/fd3HfxVN+7nhuP+jJpcbaPWtGOiooGLxpZoHyO/p8eJBbIJ84ViAkhmQaTFfuPHklAhQ1qtkqCmY8DQ7jBma7wY/NOGfpicNjblIQW5+9ehBRSJiQ11sdzFqbE996+knJ6Dyt26zdNa1w6NySicDe79doSXfiiGeHEBTSRDKXAVQrLdY3tsNx9htTVYlfE5nNXbeefOF253Li0sEWS0+HHgpn1mqbKRCN3q36r7OrrKj86MeSUZtsuDT/LpZXToK1dKySytRrSTGaCygK1yXnxki+mWDg29UORC7/KT/SQ8gE4rLLn3T7OZ6ZoHnCrgz4CqUXNntvbx13DkumpPTCHfocpWOcl1yC8k3xYsFvhHfG+w/BaRZhTLf1yl9XgwxagkzHdKfqE93YyIzeCGn+/b68EUFd4zyv5t2B10ehJau/NIT1ydyg8uuuuYxLe9yzRLQuSmMWuXSx/ObObCd2Vgr+W/Bco5QENu0kj4zkP2uHztxEqdDrx7WMmh/nWVHQecjwPZZhklrAq+wv0Vp5Mk5QC4wAPys/eFvP24ZfxnKKFoAQfeAvc4RhyJ46jQmfly2GmD9bFIWZZ3xgM6fn6ZcF0ctNlWwjlR9sElB+ff92cbmLOAjC/Ipzgl5280AvfGtGf6ZrE3N8vdjz/pXfFrcffa8KB4pgWALjcBXIcnQnhTVq6mg4jPKNCYi32uYGzWi4cI4Ad0JdXeAMnJBA4DtncVCKCy2s6GoZRv/BIekCXEsajKyNcWBYQa4ycUIk0x95GFI2SIe4Cx1zPsD0OiaqPrK76BD8yA1Cp7MqU1UsP0XxebuGS7nU0Zc1gT9vAiYcToRVASw06r1iUFhuMX3EJ2/d1NqlJ5ib4V/OapfgsEX9VRumFehZ90CegHMze7PBxPyEeV7bWvnnVQUTM2XJ8piuPeeuYFii1VmV1/u624/e3Rq1tyyZYg5rocOPiWNclizRqD/cKabZfvIwueEDTqdbC62H13BdeOSAG5Q5VR9bxzmRlOdVO/Xf8vNIgq0Sbx60ZN2PgrN69f7BXdIQ4CT6iWKY/RqzJwS+O8YtK03g/MSnRvmlIeOB14qiYKQzCSdiFCte+/0w4Ftry07fFm9y/cdVmRUyPN0Qw4b+VQL5ZOKPfDf+7/JdrL63kqHrspm2faFWaPTPSsDh5fuKqjlod2qu4KJ7EZmngBMQzIphhAYZOViay7JdHcR6sfx6Qj7vO39ThPu+z++bEecaxBy6/RhE3VA8CNC5HUgSptqkZ3ve71N7W2LXwWqgFKyuoYdmTC4n7jNjTyh+uQZk7pxSvpnRzszbjL/O85WOHovIMUUUCze8UbQiQ7Qdexuf4gGn2SAJJw6mLwga5VswxNcTDBgYumqEjL2qn80DPQFvwYHen5xLjL57IR6G4WYS9F8ckRQmk83msoaepWVh4L+gm8a6kHPat1eRlxpAgIHtTpY11BuHCisHbkxRPoHV17pVTdpRiss/Lxn9M9ItqSBxhD3OAOOVwBBAq0aoBEoBthx0ihvtQ+LwV2UL7sOKoX64E4YzkjQHl5+VFmQFm2XLcOCtJbQz2zIFJxl9H5dPJOOOae7AYHuBxeDnKqli/clgbIz91MrBa6vXtxgbzGW67eHtqbt0DnKLTYiM5Vf/kAwwKqRjhsv5eQ/2ohClIMo/B4KRkYKq+tTfvBEF1iBKB22hLsuA3hNNEB6U9MxMGmoPfprizpD5Ct58ONXeEI8Mt1bljjIc7mH9zOOx/Phb687kZcQLGZEEer4Bs+6z7FO+8+oH7uw6gCpjRISuC+7Kog5Bdc+FJ3FrnBmoJC4JQSpSNZCyCE5WYGg32XbNlQzXuWzb4rsGvm50+2HvN5j7R28Lx2ZGNteJ4w/rRVus3YdBQHCE5SJUQ2s6Ciwe2nuwpLZ9CMnwK1kMIq/Oa/TOMlfYhJZKttDMkNYPi0uMr82cphewdL/5NaA95ZxDuX6Sv0hlniNIUYSsFSLxvv4baET1V7mq0DD/kIysVAFJczf9Lb/uiIHYh9Ykc0Hxaf3eTSWGJxLmvmodgwsbruZ3+RkjXmg7i7iPhgBsrbY3pSJxLqOTZB7XIB9OBzPPknfNQEdt0tpsP4vA+J/efduaVjCGXhU5NGDTw03YTqGHFpo6xjDOoAON7DjiH2+w7q8YGNj/D2dfouUozjQLiH2VALEIyULi/d/xnkiB7arunv8719PTbpddNgZFZiqXCNojSgZ5h5yN6WEC/BKfX6Oe62EwVyewea018dZnp229YOAAWY14zdmrjVrpXBImfKXPwyyV9lM96gvU1eBhWWv2SocOtZuqX3ytppsXJUyhW1V9egN3UJ8sSlq7P8wsDJIfyPyKfJ/QX+Vt8cHfohAkmkgyTLKtqGGpXG70dlPTLNMp/bQ0TchdtaWPgp5XX+hXjVhGj6I+XuIaNJFJvoFFtPICxImB47OdmvrF6jwK7d7Vh1r3Hho6XfX5SX+jL5TwK2c27H8rKo4FfEfRvluV2KIoqFpTkz6ZyVB3GMHXsSwLrefSx4Q/vmPajno+ielsSB6BsZB6YVM+YD53fTedhdSLXiMMP6NqC4sdT5alVHhAb3lfYdarKqDVdxN0WuiPmlyijxCzMjPmJg3mgQs7efk479Kg9n0qDn1kkAi5nqZwuVdJaLbsq5szsfDfcc6nM6huSxMhHVQmklVB5C+T2fxrPhBZaoFyJXqLNfVO1k8B2EcyiIDvMGmuBZ04wa+v1La1/nVkYGBoTQaAVX2PhUPGoTTGN6qUZbmgbguBzyyr6ychEeA39eCreYMvsBnub3+4e+9wYYqh091w1PK1qlLKq1ulGUfR1OMNwEftsCwTm7clm8X8IsknUr9wTaLBr6rTGopSKyjd+VQPHQ0jIs/Upceo88X5fK1X4uBpMd4O/IFDBp2r7XqL7grReB04M8exXsy63ugT6P+o0XIVbp5TvtMq9ePyxNOirA3sRpXOWIGEINKWmMNfFpuUUdE+pXTbUhGQV9i7tKuoq6KVPvRux+CxnaSL1QJ2sdygQBHgh00DmyGk9aqha9ZdQF/Rf9NA7IUWos0EJQfB7N28csai+gdPRP9usH5qfzbUkXai529ryjNgGRJ5JbKXdPlBDOcwEymDMCPBL4voz7o2p1pUqcrIQgi8LM9ts321BLPFQt1vyBIf+HVpJtJN/gL81oFm9wfqekHhoTNqQ7Mv5olBMMQmp4cjhdYpHXotcNIwTEJqfCo5y9MZ78HXiAGkbGZCGLf3TiZNKXufeOuQd29bu7kT6llb3eYtmrCJDgvHzEMAT00YBXM/piI//6jBKtUeIlryljJeMyaK53n/MSVYVWhQHdPhujJjIPvzpLgAP5N7yqDD1E5maaZlIfj1W21XUCChT5J5SQPO/a6SYP7OMlJo/yujqFymWx0iOwqZhdTbrpxH7Pkud+29lC7kQL9yMdLZ5MTwjNbgR2VGlt4Tf+XaHaxxUP5b74JQDqFSK/OSzRmIjFvBWrDEnGeS1COY/THb242Y6+VnMiHpdNEjDV5pAULHdq1FkJJoXy8M8NLkAUzLFdCnD6imHceqr86MF2vkcXRQKBrY3scTl+WXeAbo311fcfnMOsDAI/y0d4xQ6Uyi7yR842lZQIEg25o98Fvae0xEMHDOiJrnba7u2Jw2V97ClZRVn0dQnIjc/jRq8hqMG0QcAK6U8fbCbwhi+bUkLF3VBWKuQpi6LsJEUb9/9XsSI/1dct4s7fb2BAp+DAzOFXcmj1qaPmqW8uzdrctpFxW3Yfql5dczVTsmywQxCPg0zBJR+WHbbHN/Ak080Lgt6EMRPblHYAx7v0zkYgwDRy1SL2MJHtXhE6YKNw7HMT6FB45+hrqqCgajmlhb2vhERIliIOlUtq3I/J5ATb10FqQkcVVXfGuhZIxpXFtDzI0SIdPkptiWjvtgl1BB4v4PUo77FBd5ZCJhoqWg3V8/ZxGavv+g8ThEemA6tg4iD892BcUKkJEat7skKZfGTFReDfBb2bYer5qSH0KG5N2uVGiXPssoaaZK4UgBM6oHm6PIHyFxZVWDshHn92eVEhsF576HkfYE9HS832u4qSFlLFee2Egx5tr5hqXoU12HYVyJXDEn35fNL5YTaPJa5BMNsXeaCFlppytQGSf83XP4qRYpyDunxbA6v/tbXjN1SKDnheggQD5ysNWcy9iJKx31CmZcMPsQ+sgfcZl8ETM61ztfloz7B38NRUiNU5ZyL0WWiQOeI2g+L7L0XMISKXu/Xt1NMDVbmcQgUHuwG349Jfpj6SyIuPYe3UZ55D7t0XvPXV3PmiSDdfVNF09lYMilZcSFWcCoLoBfsXPvOMbZHmHVm67zeVOLKsPmN4v0riMv7tDzRGs9biZlQYmHKBECEPEZiqUnp+HaKDPZukwN+pfLLFels8hmJHFzNvw+PpRVIa+pxWLQrobdS6QSl6Eji0YndXbRUigNun9zmJbxQwigmRiOl+70R2OIF2jqWddW+U0mPJ4wXiIMYybLMJcnjN9B0pa46Uwc93Udlej73ezmkZdlIpTLIAPDHY8b5yNfvcP4MIlEZfg3KW4VLhuD8E9Z2uKoiW6JBtZ/pfrD9CSmfPaf5V/AD4vR7T36b5Qx8fSGX25ebEPJmXQXJAvdL4naiYicJ6Ui30YyQvGtTG3qPAsqH1wlyRR/pFd3BNReKl/4r23svihn0TbR1+T/0iNX4GagCf3j8ItkLIXWNHZeqyH67QPow5wVBo1Yvcpmo1QnwQyNSUc9nQmmqOJThB8CgzWKEssZrXWdh9Grg/B3mOsRrB+PmhlmmkWkmmhfR+EaRvvGQQTJ2Fi9WVe5c6BZqF+sLbGYw7eaLO9jcNntBAGd1bMxIQ2KTC9MUL9XrQ0BfvB+fYUKPyh8j6IWL6n8I9E+UQDqy2Qq7R6kxn5pxu2UfUBW7EnJPTUnDbqK1Vc8KYpzQRGhYHlReRNFvKC02afK3p+fHpdts+gJBitSRZlQ7vbCnhTzxqiVYW4HNjFawcgPun4e8/VCuyU2gFB+dxGTRuTKQwm8LJPzdGhdpZhYIPOCjgEtozKK7LIgA1cS/AZMBraAn5BiXKMWRTKi877VV82IMGc40msMwSftg4u+8OA1U8lmvDunxpk2MxGuZo4mH5H3PEELWTw1TjJMy0Kv3TvrvSWtcQrLKu7y1vOdo9RiMNNGfAQ7dzB0uNEnOpox9zSPB7pMZEuT+gCVBcva2XyX/j7NRfZNrvNjJHQtW7fvXjWlaiAHH9+dNX1evl6MpQdbc0mqNXCve1LuuafFl6iYzieVXsO1N1Fem4y2RD5Zprjn/BE+VnKXJRIdmAd7t3Lvp/JE/o0GOS3SoTuUf2m9oqA8Crb4nEl2DARAXIQof2XtjBFvQl9eM+Pslmyk7EVQw4wb9YUcWjCRkubhwdgZSvCTj0RdQD1ipRle8FINofdpxLiubEW7KNaRpAU2GqD/HUfyfVXccBc98COaCE/tvkwa5AQfWWdXTU1DQ3r7K2NFZvIbfosPdBKnkg7w4zxO7pYUVvA6X6FOIIR8FIdROZvOpbFtOSVoSMqlkd595sBuJ7jHbu9/Dgv1/ZGCH05KnvCigObashSshnBfniNiNIp/IPdp+uzdZowNBUAMJkZRvrsCXGPt1leuaaYkLiKiQoH+bY7tEQZk6rt+lyXT5E4n2bXKjPKQKNedKB0qHpi0770fFI7OEwadrkxZgu6aGtXA+onUi47As6fR6/e+Zboj+IHXhYcMSVHAsNPQmYVoWNM00lCjlDC1aaGIJyrOWeZnVvNK5AzKt+gktp5vG80BOB++sMEeEA2NoDTBkC4BxlXOViDdhU1ylCryHnX8onhhAEmVpa9rqSoFg26yee9/XgxqgP6O9t+0hauRcvfRskSSBEvj5tYnyyP2mqFduJq2D3wmfbUnUb9jCVakbAo3zCVP7mQg5klbkpPbVdKAGOfNoACBYIno13tuuQtN4hgG9N4idg3xJ8ZvF5mmK2m5HSxZcmaQMroBOByvrAWRalCiYUVt5KlAqZs003mm86x/3DJKNaVoMb1njmLgj4YU2jXD9i8zcwql4heUU2WpcpkoT72U+jomQV7wYvT9YhfbyD3zVHyrfBEUHsHp7x9XUkHhs6E9cl9n9ctEDzCdb0903DvIEIL6qJ8Sv4eOP44RYtDxZmLbbuZWgt+0NC4vk0lF52nkytoP/KonCX66p0v6aX/biwwZPyFr74q6gEbRYotXQTUuzN1Sx+09U7Rzd3645oG/jT7E9acC1RevrTWr2XYs7ak5UQYy5ZrPbQ6aSO/lGQf46TmfYmfPxV5Xnme5xjBwAvgpjLb1Ye+Htpfr0jbUDWMaqlKqzGjvB9Ebgl8uREve7+n5pIlrTd5PzON45YE6v67R04O5lzyxWwv1j9NHgY26Ja5ixoyrs5amcWtoUCKRDvhhdovaf62tuMV5sI4Yg/EW2NzYQP3CsWBRCyL350nDqUQxMvLFi4H+0KjiVSvvWuJq1ryvfol977z80/lVEtTICIWbBKmUhjr77uJclL/muesOah1wwQ/vLnI9dRFOTWIra0/bR3K5Q6kqAj8rkR1gNvrt+3ZZ1q2UNed1vXvntq+DcvUyTdTWWoCVputYUVCjTjp2edLkplVJsjgGEzgeR2vE/MramyahXtszAfyAvzgexyA5L8L1IuY+BKV2eQ+8L7Fzk/OuRoIU1T+itj5eLz0egmVsSRCFSymOS4gaqZv1ukIbJZ/sdEZPGoxvvH93ndVt+TS6VH1s+TQlNCTLMvaKTLCFFRLLFVhIvYMyV18YFyfg3PFoDlpFLhA5ryLfbjYSwl+8NBgpmJay9Dk4FP5sX4vtD674vpK+EBljcH7OVklSU4nIsZqTSAjAF1I44Zvwc6cUA8au0Wu2rRsVdx02ghW1glsDh4i4roFQqTNRiWlvVE5zJA9OcZGt03bColjcdUkL4ohx3Bzm6aAQR/af4Jel12AnSzzBYway2GtV7QBmwouaPoeOoYgnxmEc9HfPdZem4kDwuY6CdkE16piYOMvz1Z4qP01zTjEmyzCVUObMtEwY7jNBXISZO4giHgRHkXe+6he3nWfV75bvLpxIZ88TdIOb7cP4tA8pe+tsoFqKqEEY0+9Rzeq2JNFRX9dl7cHtUWdH1Upe9980Prz8TVnY93vLMCgaRcmETOaS4GrfRpSSEzMEukNDFqLywu2lclFLSwMdSbaBHM6dKwVki/xCeVCV5xTzt84nCpseW9C94DtGUp90KFe8tgh3achx7LToBlaI8The+mAyaWKkVTworNNOMNG22fwCjyNx1bMsB4XLduv42eOGHcQDrmslLVSMwnn1kRmjXJt144Cs/etF1PIA4CyYmDO2qGY6k1JJoHS4OuxSiicTYmNe3vDbraX4c3/w99WD1vh4mnC2d5YJdvdcApYqqXoSvEZ8vxemlnKvPbYttHzEMaZiFaBTeuDXNNPSnLkqE4z35OxY5R/cMHvj9k9dFc1I0gmQEGQC6KtLnxsYSx95rjykejH4FsIZQl8ou3ML+J0cZKo9CZC4PNrQ7oEZVWMtp/7PZpo4dXThtBHXR662fDuvC6PmueUEvyaLEpRYwFrGlN2ULbfAUNhLKgdd1/Rz4GFYFW391qwlmmuisRHjIMYubN7vqSOtPYPw8JjqEFsVvC9yOn3+PBV3Bm0veVQydCjSHKdo24pn6MVeBafemLKMAD/pHERIeXw2FYa9XOhX7nmlDKbtTu69Q+TZ38ORENdAAY3ydXRTZcRKpUzkl6WQESZyyl1ktaeofOfuGdjjpf8TfmzNhIyQxIxKBS6BKVQRemrAPuYshXTvexQuivakVFG7k7QGGee9t6WdbsPbRjIMV0dqinnyLu/lMvf9XXNHqL25p09LcW/t9Iy6jIMW4hprmjLwaFNqmobNr2w89AtuOKAPGRbQy9fupLiFos9EJexgx5NqCWo4ED+o/UM+gd4JsH6jXJ2lx3xg9wf/R6zOoHOCCjVaGDHa5tF7nV3j4+OaxlVv+PXOU6X3eVjn6oOLxU+TVBQCMhGFMc0d80VS7lS+CA2BK8tbdCzAcON/SJSvK0QunkTqRPrpYIGNmqWqS8WyP53fufBP283OZes5SzPvTcad4kWpfISMiUSwBZordNRKGuLiYRMb9G2fnQJgiBygs1aBIh4Mv9xGEPHDuGx8qvIE/AT+rIym+rbNenFFbQ03Z7cTtKpJsqgoAldl7rbSqeiGX37P+zU3SzparomrMr9L8JR60Yyx1uTjID0ldm+QjtdwcDGgEULrMGWOIEj6dc2ZXRrFvZcYGTAtSfSQYlZmfM+ZF8dMw0kHE2GC1HjOATLfStSPKMDc3eb23Uma2+e54966N4Qo5wlh26L2YHhAG4iK2lwlZZTbxdYyUmw2rs/m2iMlyl30TH9WqvV/smqBrAnJ/yYq5d58yg476KHYkc3dmNYh7RSVILcK3FVPZ8WOtrUFkA2TiFGOgb8dcyjnMr35TCHXe9eqwdgot8eHOMVPuzT8SZeD1C8dB4wooG0QsuIcxa2WveY2KoG+V6ZHLSCHTvyh6EUOrdXKHwwqfVqDhGbNMi/GLNPSvx7qXQ9yGfCSkgLBrEFfeOPPZAhE54udp2dr7s8zHSBsdHXvNHLjz57fs697tTGSZt3u2QYuondWuZqac0LypS+yWkR3f4Pfl8Sqnb954PbcyDbnNAS5tlBDTLsDyrO5bZ/KbGhbVmUSLU3S11HiH0aED9aX8w46pTHnGbUcQySgB6jO1hRtKdsybhJZYvLKeyI58JI6rUIDIbwfz1u7GcCDolDMytmb0sJacAs5m/Ae7o9vpbFnHhkRRblYwf21bc662Ef4jVIqu7ktUtOyWPiI7Lpyu5XWhuVT9QIs14JUVjSp+4GVCS8DCAnMGTKfLB9HU47DSvINMLagRPTgBzkGAR1bHdoMClHUjpl6rb1yvs5iK+Oe17nx0JNqMQzhdkckb+KMa8Zmcn9lm+UcHk+2Upo1Jx7sqrKUGnSY/rIudzvSnl+7OF6GONCAES+KWil9WeZqSaJSLktR2CRmWmAmpTjPfFl8SZtsipJL46tfG8I9UVFZNM2kSpXsIHSMH2KJLTeHWFFVqmvq+jS5dw7x7jt03BF9RaqB6+ZBF5y6nPbSx5ObnvVYUUtdWIVlSDRtwRnuqgQ7VihcUO6A8NcNAlPYnJ0uaQRxDII/1axAH/U+iHElgrMRvNHMhsmG+mDQb8hS9FplmfQY/8KO/XiIzwLywKk1aF0XPhch/MwyEYjv06KR+SsXB7qAU31d3bs/OW786XZFwd8Ou3jiCbfd3KwCfeRv/J3TRBXSjAkT0OdcPy0u4a5UnPOdpgPzFRUHAp9Y84JiT/Cb2y1/II+hOsCvLJslsTmYaatHixH3S7KcNzWQVK2zppScaZFlQlQuMqpoVRsRP5lSVqo2UEOCuBbCyiFZdHLkO7fN+B1t17T6uKsIgqd1xNrK+ZKAJnqvoy3yp6Q+9cyUgW8GQ0XSxbaNpN+sr2VULs2C0jsoBx2NTGw3/FgQl76GIfuQVUYmAx7HENLR3i/X2pRd1+XJcuK7YjJvQZbUAn4QXA6qveBqrE1eR7VUXrKs5h7kzAXnrUQSvOXcodRUs8yddZ0ztL62ZZtlxoU8TW5lW/oJxQXr+ElRKBapg8N31u7+2VxzTJ/JiIp9Ifku4dZLtZSRTBb3SpIkFpmJMn3wSTbgmInAIUOsRyjc/iC97RNVRhUiPLS09vE77bmzdVvbQ69ZOl4db7OgBkYRL8JhmouSPIr6BkkWcJjSKGXUrhh2LOP4RFz6TPjlgU5ot6ULJTPuQqpCwbDy51N7SsBoVCAG4hRkuWpY0IrIUNEk5zcDJjRuE2iSRGchKLYlgWwupQZeUK4SF0MKAIbocxGayL474hjRxTQ1eLPZiBt9L30VTZ6z14GhSExjf5HdxItzcoc08Q709WdwOfY2RkXUfiwbtomypNFYRk3S4HOBL0tsD/2WPPe1bWLOGFqKoCK/5lXREfxWITb77CQrjLjGibJoilAhfC6XN62xUpLKNrWpEIVYG6lE1pokkriLyiSpyzZqg+6Ff89W0XpXOVpo3vBrUYKunD03i4qI5ZSBsInjCB3RM5Ak3NreYyoUOg4ZCc3lm+XL0nAufbyhzWWz3l0mwoQ54JetF/N5CXYPWA7a+2WZpnHbR1ssyzCqpEPXCwzkirI7qciCIR0aKKdHwxtxOp0vwE+PI+nS932xsj43npk+z2kXXbt8zU3LC49BgdXQ8I6RDhJsUSbEfAiQ5K6r4Rg13pzlgUSu4jeZLXe+um0at2RgnjaVXQZ6zjLcQD/kkHiB+1OJq5OlTLgYtQH+kgbJBmlaEN2C7gAe0+S+Jnh7L0vkThPMbkUqWfZpuYGwV4ZtcDtrNgN+3GQsyqEWjLkjZ1FzANFHxPsmjODvXkILNDqw9SvLOLbTZ76vvVN51b1z2isbnxj6PNW+S8+X6asSX4AEH41eNZQDk6XWAX8rKGKxP5viuA9JliCQIDoP9CmbQrIZig1BcCLVEAKHa5sPbBETO3wXJQ5dN81J7i8IW7xe+jjORryO9MK4OyYfvphWp4arvN/VtiPTTuijnZe/Z1vNF/z4ZOMY1FlMiKjapTShF2FqFs7X1p7Y1U5xJddVVnxdOXoG4fxIs0JvVj5bBo6A5EzA54cePwVLq24XVgaGzGTnJqqkcost2yXJ0dwrtOOlUYtDfRnT6eBFetg0SunxFqXEeHVFuRfasm0VrTbfW7uR5bcuAVcETbksS7V4pGZMac6TwfVFaAK0Dq2sjQf6crm57fTsiiKiP4tMtjrHvSldAm6QJLBcX1T300P2jPvR/Q0/Q6kX6nqJSgwcjS+u2jLyS8wR4in3OjqBAfi1phlhfrFq9XzNK1+DM1KsfiPZ1paTGgOnWWBwixRMZMdLM+igZ1CxdkSqsjk4+G1rHd88OlwqvzuKE9GEYNott+8W6TKKzMdnm0DMpcoyweCMWopkUcCfRvVh9g1lJmTEKwhsV75FfaV8flstpYkkVLsnYkPcv9CX1Rv43UwGSsZ0L7I5j3IGSvXW7Rh3TkADGHF+T+BjFwd1GGKVLJc4aT6ICuP4RGx6b6Sq08W84FVy7n3k9+QpdoQPFwO81jCIOhd+qfXtmo7g/Nw08fp1fHCUpmxB9oXNOsOekOgOqOqX6fQIDAjA38JCDhskN0Fs/XCNgy89AvwOfbnGpR24JhB3ClBTv79GY3dl+h19L96+e+n604fQvoi+CQOnaeFxOe08y6JqfwtEYzwcig1k8aZQpOMrGor2vUjHI1/XmplMeLbl73zrNJ0JuEoa0A7nYKJbVEQsVHRLKl4a78pzWXIjF4WZeXHk9jTl0nhyfuBMk59sXdv6XUUmKuH/iBmDkpvOut0h4YA+EFRmEYydJ8ZleV+dfb9Ya5TNMf0mM+jXSi7hG1CbbKbToVXLbSdlY8Ityy7heJLnsbWnekjmkXuBnJ++MjRz0tSt1hkboa+JnCrBTzIDebdxnLki9tkliXdHGiuDeA3rONb7TTbBTc2ZR9MKzeetPifnhpwt+km5LFvneLF6BNZMiBW9cWjEpnYA259VD/oRa9uVkl5oZ7KWRiDzzeZy24Jmm4tAqxv2fObmpG4BIVwTuD8L+JVxIUaRCR3g15ayrDwU+3JT3iOFRK6/lBFKholqlkgtCWZLK6Jvrox5bfmcrdrkMxuvrtiruZKRAatnv9MqwjhX2fBpuvN4XJVul5HJMBMYL8v0Nd0e3QNG74KfPV2/uSqBC4n87pLpoYYNncxd2AF2x8GWpThSoG9+HUiPQGfqeBHq5iMVx9jpo3PJloCNOhvTNEVGXB8HxhQzfdyeDpK1ndbDOE/TdICmdRBDeiyOtCMIfalO3eQgeQnwXR3ZC/XuHEg85U/6OHEbuoddRX1l9nyCz++SQDVNyzmVfGcge2hJg7EKP8eA9YlJ8bvuho0gnP4xdgg9WUGj7wx8L5SSBJtDclpULn0ZSXC/qWZZUK+IotJbXpVt65QDN0bZJOo1C3340kmTNGdbmhIlokSiQxPpdoh3QKMMrMBlG0V3s4AjVju+VQg2iUkHP3d282rb+L4kDhGmLaPNItNsZZS1EQ1cb+ARLxGAbpHh53a69d7UYQc+XpdzpwP8StW/vd98XQt7C0NSCpSxdaB5d4AWe79RG+L5N5HapPSbh8pI4U4nOgSfna7flGwGSlOuMCbQvlrUNldT+yp23u8SI4h1zLOstpuvV5GB11ysLfZ5xKd0Jgl6XdsWPCZ970L/gaUsVAhPKb1GhHhoeeHUcByRXACkuDD2ivBzkUuiIic902LU7IZf6yHXCdYn2BHvHGiJmwXxi8cvNWUklwUthrRJxEDdwcCWnxmWcbaOKQmR+eKp5VOnGQgHpml6ZG5QyS2jLNtdFJ/TdziZB/b1andboBQpwH3Zb9uJCmEExtOncMi3ckNntqZJIYgkucWlOqX6uDiO1+ym8xioK1QfdR1X4NDvmFU+lPwOLdYLW1ahr3v7p7P5SHWS+AEbwmya6k6ntDkchtPRbhKR5/GqTyfAQ6VRBiYFxM900e4SbG3dXu29QiPrznGgu30syk/49dUUL3GiepdFxd5G8huYqNf8lM0J6DuYXHPIWyKEIjmBKmz/YtQikcjnkbdEQExldISC8cmx6ZA2XhoZoTr4mvXRt8qDFHUpUYBtMGRILBEYcIR/ycvK35Vjf/dcVyfIDXnlMJzu0HXdU/+1KzfldkzPNpM7N2PUCZ/ITY4doIls7ByOp7HbhuKgcoUgZSOSFhtXU6OXql/siTmeMPGAtOcgFy9RCxdExr76JMcUUkjD0N5PiCjqhm4s/aPCTXOrr9MPY4Df/nADg0OvwDzyilYZ6zbKy7WgOaysa9GMajhnzPq8xUeu4ypWI3fuijqmU7skiduQYMREowvUf/B/e4/sjKMWwjai+Y7IV3ceJEdtD0RTCCHRuJL4pElKKSNXa5HOFi0cVF9sfeNbo06QDVM1rSFHWPlIJk1iSiebeDo557aNRJu/tBBoYm19VvFrHY+i739Q5VUVNQx9MuBVFFVVtGZIM8Qubr4ZZx7xA7dR3ofn2Oue04a4zRjYlTv6RAweGf6JQLuhY84dg35Rr+frNZ8xS9MwP/saUV+DWujgEgGaY3QziXSAbvtKD2dIeWSzPmq/QNZyZP5c6gPoxsMjdmHvV2C6B+BL01kPQ1dQn0q+vQvaFZh4eIni3mZjmn8FCcMm78zo/gt+2LTZsyz6DGOSaJj9j9veFxCtY9B/adtdUhne19LkFiNoIAKakiVpFI+nGD2S2AESAM8GM0/eNbFdFoPs6Kt+vXZZ+rZcJkJf3CwYAmhONA9HUQ7V5LaEqWzbSEbyM6FEwSH61+LJctTeUYZwavOVVzAaDa+SPJebtPyMKxfLqG1dfEqpvFtKtW2y3GKnXI2u6uy6RIbOITdV09kjLFPoU6CBI6RedCAXeRhjFoVWz1sY9xrSA6zoUKkrZfqzk/DwnXilXaeL/c6X84C+Ct0vrSnt1ipKU7RxzG2FAe1oNTXYa08rV8EQXogc1s212wmWUrDanFuLjM1+2vOeqoUFQhRa8bDCMXQDOYU7fZW3qCpQOOMUxqyI/GFR8GlxrTM0cdAOOHLON1YqiwgaXzlB/FlGMJ58weBHjBFE7KS37EVSr2YNwxCu38fLDGn94SP/c/iQsi5yN1HGelXuy/nl/CqCX3ipK2Vdy/LcsR2JuXK7o07u6h2r7nxdA59JQQzH2Ikx1tUMGU+kKc+powwK3N9YL01DrTLMWkq3p3odBfa9w6Wp++6ixs/saLDz09dqlWLinYIp4uBWq5jzOdQa4Ppc6Em92xRpYqRZwPaoon4PGwH6ZtZjzMTRcEARvbsabmr26XSy7Kssqnv3VZX4Szf863V0SHBVLcQJ/O6DbhLz23bygruGon0AjoCokgTxztKgldNa10YyPpMlj5pm8XlZ7L7ciIETeUI0ziBWCQeFGKXFUE+L1ikf5R/43R3YjlKhJz+T8EOnNu7wiUnTNBB/kajet+48Y1nzPnbORaZ05eZQW4ttfLpCXGt2rZkoMnRGTPTeSBLd3g+DXdeg8wVrEQvhpFWbE/yMzgC/DjW7aO2GMU/BT3SLRSJrnSL47NZU128u8Vv/TtJurHReYhPYGg5pbSOJMykDfyOKAdZObm1lHBO/jT19uRD8l3NrPXqZ7PbMPlq65+8V3kbQU+BViEF9GZWhowm2aUmWifZ/qI7ISMVQq5W4VqWJ4N2SjZjWoYZByoZRWcVTvMOWQhkxdhkplkPcmHSDwM4TOqZA0JTWdXWzx77b7fuPuHcFNTJjsn4p43OZvth8cM3zh9rA0pDj20NszpT4jn0o/VEmwuQ5vdZxwhkBMC3OxqE+zl7T5DpyXSBPYippQNuadrbxmdAZGco1y4Y79QLu1Uxnw9Eg7TmMvklKz8BK22l9sLOgXV9RzBltJjU0ozHNSG052JffIlpUXOt7hbrWmxKFwoGqrxRZSlM9siRBNAOzm5NcqiybayQl/oq/SuTV/krTbhwLCFexdkWfEsWf0ufMe6HnuW6wPhDuI27tE6U8JV6axDZY9cZOSaIiOTW+LNuqMAoUbQ30sIndJPQ10OnFDJGJWtXu0MmUpXng5269zzD4h1g03FvPPQ9T1c0Se8nVtnlj3OSkdzGpf6MB5IxjH5X2tNM01RcYv01WxFRUoncmJSMEPVUN7wf4XWiMSZq4ObEBUii7I/WSrVHY+4kxKkeIPNDIQ3RTP2DT0XWv7hpH9rB/Q2Os4Lxog+JOq6D8hL0dej+x1c1WLfhmjJ/cgpbQmMbaVY3sbpnEPp/ixZ4bJu/6k4atwvDH94QtmMwQukc9p5Z133v/HtgiAC5TE8ISdCmpqjSoyKsF+GvZYpeEN3hUljSFrOLmjHeO8BTKiFN+q41IGWrsNYTuAieI6IY0TatdCvlm6PlBfV9FoHU0meCN4038q9+7DaVnv79pUW6GHw7W0DBwBvuMp1D/pUxg6/ZjJEF0mDzheA38vV6TG8AaRUrewqqmuNJOdOJ0eg291iN15t7tnxiCSLVuGqDvctN5JmV+aORuBn1yiE++KEqd4fiGYaCow51by/dNWtJR76sAvmqvVOT5RwjvjtowXMQiv39ODQ2z7nyKSxXH2ZyXuYwe2b3q65r2r9H76ji6taMiFqRCESmgIWZd6yIwbYmMTTf+UCeeYqV8RSwOiZpOLLcJqiGKunBLWZEQM3Z8SRzc5vk1o43VCtlAeD8kY274UWsZlHU4ZUKr6myAGnxx5OVRqMD+rmyRPfTST9a2puRlKU3pW2hSxL5E05mzp/dZxpgpqimu4mUJdXuvyo0Ym+t775d5RGHY2GLdLo0kuk9C2Z166cwNvyxr3yIr2ZCmw3hAs4s9wncV8McraQIfVyAtb9d8j/MWIktrFmUYmmr9EtSaIPhIxrU/E3MWLJcP/KqKn5sNNtSF4Ke/Fy1xraLvkkPLiu93aeImx6EQY5qC3BOm/es6MiHDiWJDzmyT+Fo1UJyAthlRrtnJQkUnjmMGokTYF6gAUbuojPLHZu+sgxJDJaQu/hY/YSNhsjET52mJYqKSNFj61PAjSBv5bwcQDAo3+flRFKBvSaOee1VJ40ggFCxoyIIOQ/oCdceLT3UQcgU59rksJ+n3DqxhVO6jMYeU0HXPqWitbSMGPVy+mV7zzJO2PgY9HG4qMsNeOiM+GE1S6yENyZ01hvvc3RrKj73APuInFTt2ByXE89hzIfY+9MTnfI/jNqIuJIQSD/6qn1N56Tim6XERQ+deFLUJgTpUQE1dtQZyIWvGsEMK63Rp4tha/I95Ga7KVhUv8ANNdNlV4cnpEYcDYY//kqwDgbMiChfAL8wqnZbK+Jh+cCc8IJipwWTcVyD0r3ykVNI4ZWSOhIRrZStL8I7mQDH4b7GeJYuphO15XbOi4sjAWRvEjq0tg5J2bajud2kXtn0TNQ9Pp8xvps/I3BMPxLM7IDR4Ngtki3U6XMdA3u/D+4dOhBB7toGbElJCPVRwMmoPr8/NnafnTXOiHxIFvxWMci5SJ2Pglj3PzQQ5NWufUM3fTSJhnAfqczT2asCP9PuchqQ2AEgBJuEvCpsEhWyzcEkiX2egKo73eFEYMCJpqHgiBoY8j6K6NmuLoBP90+5xdDsb0eXM2FHtv0cGq73Ko8hAI9a5KCrjHkotLa/4F/4kwe8nWdvOo5amjz6E2TvpujhnTHubHvQIjrQJvMYXy8z6mqZjRD3hEMw38ck9oJgO7Ay+7558GQh3gz706M5GoI4uluWVrVfOm8W5onAOM2So+eGFmDHjQZyX1YWjRinpqPn5w+1wOtmaW4P4cWBw04XI35TRGJTx0oMhAD3obdIe+kBOxYQi/jfH5l68jrTLu/Q4AocHJHFvivPeG1NUq2kLpArcjb9w8QK5LUpaHnb2hZFWbF+SgD64vJNe3vCfepEPsTwCaO542Qb4nSH07LmrzhN/V1VzLknPz8qGzv9IqaVBHQatyMT7qKSs0C9MrZ4O/SO2ZrGt4p7HfVxVbbsgtfBsLLlN6MNjji5PDUfXgJQMNXHna++mfKCeawORFez98rYUmvZ8adqlb5kVrevuOrqx0+xNPEAHX+cyJ6FTs4amlrzvZYQpP5Oxk5K5vNorDOOHznDwqTqVnCBpKnl/EtqWJt5utvlNeYznoAEWVw3ylx7o2x3RrX7LkYbLSp41PpdAUFzKWkW0GwT+ylYuzSIPzAfRDV1AMEB7PJ2VZ4wVdZvXSK9KkOfyKCy08M5FcRz50NV1Xd07nmd6cEc+rRSp0AIVRcUh/K08GgSkevqVkWHrqcfpw2++86j01UmpjPvd6h7WFRk/Z9/ek3MSM0C8AYGQ+YynApJIXe2bmInDsxU8vYOfHKlXHoHQjdR/MI3PUczDxq9p3CpeaItAJwREL8YwHYE0Dqy1aD3LBPG+Gwhb283ZmzCe5Cnc2Qf8fdb0XrX5zln+qMHtHL3MUH1HexJOokSwK8gk8/4jf0Ju0vvidXQrhRTPlQx6C0EoGAxePjjg+0pR6PS+vZhSytcKjKrY/C9A30K5OPKT1W8j/Y1EXiCTzrHfe0CCVuPbqpyLVXBblvReeAKKO1fa0yUWagJlK1tkIxw6rd3ZozrfM9Fjx3hO8JvJ0lTV1Dwz9b19PgRFvhlI87V4ApQs1QytuOg6Q0GbUi951I5d57uh+5qjHrRzw/BCSvsNP0tzitgyk1aqIcGL1gQ+OJPpDIqOLt42+l6NU8nWth4Q7GO7ydy0rQpBdx8nyXS38VZ+45V3ljbExGKNChotYf5hB/i+okjdn8SbjYRukyhovATxUeocQLLshDQiXbybqHhqbk2eHUxkFUjN+rsX6Yuzdeev+jpo0gnz1J+20b6k0V8vhClR1/cKj3xdY1dePaMatWmpbPbZMgF9koPgnEYB8ULX7nJzee7QEUcz6XWIvTm1aaap7sDGIBznKLNil4+OScdWmtRl5+MTeJ2mouA3GzOKeeN4uUWuQrxAQ4Hd5DDoOb1DmqNmoqhAjCWwpogDMl/R7e92riRpO+fSI45DVi3/jJ9wVI/q+iHPhKhVaCovHPisuYxaaTCn2JLA403UE05cXhpji3R4k67231RlDxPnM11CpfqY6q00t6hU/ZLLopRPShmT+teSFCgRkKNsaAjzL4pFjy9HxfemtDxdAIblAYL0guZUCEIBvzO8S0xgdJbLUnonI7VzWaE/u68q2CouLrzLNCECXRogzyaOIs7vpiaSMxqvK5JmRl4aTUpRNpvoht9lTBZSLy26zpZTgGRJCEb/gX5nGMH9qOtH/LKuQzCi8tatObipkfikFNkZE9OUU9sZg+6idwvUYPgtcFlVMldtmyt+j/6fSXK6+7yBlAqtoJWtUKhF9BlFd/RX/akD9YCFnyHZTNvuJBSJphijcRSWnpw2hKHegoLQt7TwLd3w7Di/Lt8OVpPzblcDJTXtwSknptrWME1V3EjK3NdFYAHqIZdNQszOFbKt8yi/oQuW6Ci03HO3ybb1tZdozZKo9KJ1Nt8k9PVAf4+5tGociSA4TUOcyOraQSZWYKrEQfFgBNPgbVOmuNYu8KA3jYBkynjV7hDsSAXtI4fungsctRAOBaNMz8eR6Wqvo0DB6qnfIQH3B0kBM0fFV8KfaQvnChxy5HbOGJyQ8pSc9l+Uu5WXjnBHImjoCDat9J7KVG0YGIP7E8d3xeJL5fLX7WyaYFAAwaWuHWoRKBk7msudFusTRKd49Nnx9V9ife9V4kofQVG5/EZnSLTzm3apT0oEYRZtaO81lkBzlfdS9T5Sb0U8+DZreZFlrAcQHadccVVViXvquVQcACN8gbQ0KLqjtkVvhNYCZH15FGHiKIIOQJaFrpc8yrtBJ2R3KDsXorZ5GOfh0sRqEjTS/LOEGV+lp4rZ3We00M4S2Uw7cYVtK8Yb3H4S+aHlVUOV8Qd9/ZIQF/cdoiMq53tl9zv1iYERvu9/M2dfu8DgA8MmAfucG21U3ofXQ8GTBGum5vkw+vj4O579XV/gQo7MeepUem5oHw38t+zVlnneKo/6xLs8sedqBysa5szbPH/VEp4SA7BtFD0DL5jvhOAXnGCxeetbs1Lfk5W8KlbTGkYKCRDrhbrpkycZOuyZXq+6Zo4RN2E6dMxbcuz1AMod6xlCF6CvOzoqHw14Hf1HlISCSs3OZBhAYiApdbTvKyMa+rNOQhIBtVf/sPxzNBDdU1+sKFgtJQkxIg2tfP/DfXFrQZ9dck6EqpgbKd+9ui3necKBv6qv/qyp/r64yMA+ReonAsWFPOOgdtI49wQ+539FnQF+JSb/lL9fFpPlVzwmHxcMQELsJEDT5702m4RiWC8Vx2l5QkqkWLJ5Zry3KM30J64YJwO5ChFUjPAX3V3da7z0Sv1lmVIS6xrw05R6MXLOhg5ld0q9CLtM52ljGh8AWeCRDiOC1+vN9fGwcoY8SZUXhTGBWKy3S0MDxL1L7AnOCJco725hQw5NAPSj80fcEKx9/FH45YF+3971v55HxNMhpfxHRPEOWoLFOZtbBiMOFAchORrH8X7/pPnsRr4JWqsvsbc36T/v2Fi4xrcOkhetxLimgmxojvrji0kvc+oP+MEog10kTU9xL5XEagV/IwTplecfhTkkz6SvaZmT4jyV/C0EkNZsFlke/AEb9fDhHaAiLG3NBUN8MtzpSyJF1iL4uY7IdscAVyrkf9JoVC1iaHI2ma73vWC33jnx+yM68SrPcdnsZs+qfxwTjavmjMQ9pPwSseCq/3ENaGOC1ELprAGXPebNwaQPzlJwLiWuQpjc/6xJ/KWvgdqMKkzyNu+wJWwg7tzh829cVGi5/GmWf+KPpiX8j2fPQH7GT+p/6asyPOLWfRxk8g1GtyVbSGfiIoLwHau1KEJckn1TSQwDKYhB1giP0/HSM+nGoPMRI3QmioApElrMsmE8sE7WrhvG2VFn+XLGJ/xIrfUAJsghe07b3fjwdj6c94a+OSStLW07UcQFWRm19ryvEUXU05etmkIn7vsK3qvzLm/s/J524G9n9Qkq4qqP/7x+FIg2Ibf7DcUmNP3++pWH5L//xuMDqKOrqQc1obGXsowgUnjKyLdR6T2agv3XN3tr3r1rhNwplTMpEYB4STXLR0rGWemclZAs3Cw2w6vJQzUKbGHoPs0zRsXsSgikTB4MHgGF8GkEQCDw6Yq5aw9QVYOvewOPkHgAeTXoiDDvAtqgd4jWo3oVx2QDWo+SFSZKq+9GAxRWcvqjPA3chY0acUW/1ZmrL/yR1FMLYgnUdWTQOlY+gcMvir7/C/q+RFAe20wA5M0bgbfW0KM3ND3Yq/7vW8+99/znKxGchcsRKuXnuxvt69c2/k4I7NVNGnIrFxcQuaeBE0La006tP6wS13UXHfR6dSTNFbWyxAiHKk3LqPBA87ZDJyDySBMPwofuGHLtU7zUehAz3uMh1e/5n18vHBN58ttvb7b/uz36QVz9BAPBfPXxk9lEg2WMy04kn1+e6TvG/9q/f9HRc9LIapo7eD4nzqsPwXH/r26oX9exrwpaYeAdSBRNHiWJpflP71xjleX9l0bqWz8g/tgaZCPQrSET9yMh3qPfFzOI1noSdcpz17950Ot6FmvWZowwu1dkWkGBNNycLuJGYhf0qsJPh/Q2tCPi1S/gdULc00IVJgqxbJgjv/ekX6Mo2uwJnxcSkLZ6O6LPVoq72vva8Xfuq/qOIH4q/2LeDG4dfk85h/JwLmlYLiS9qr+7ux+L4kvPtIqfWOZ9uw3q/4i9p5DyG/MUjn23ov6xJKqeKO/eW7kaCotC6Fu6PDg6ra9vx/eAbgjcxUQySDy7BoV/KxXthJYo8rT3A+OECXu/Nhpp2h0ib9SQzKs4LmV6iRnDgsV+T8js71mZv65jWrZq66vq78/1f165v23rYPxC4uJvL+l/1iG+4BnS5l+NKPuvvcWXn+ufToI/JL7fh8tPi+YK79ybPUxK7/7+DX6YFrh+F+jsvnZIod51QgG172PuUHvgp91y/1ErqGsDrg9kQu/IGoGfCAnM4Zn7mwPiSD77ruVRvpSGygadBj7o/ivV1P959nsXnLMNNSuIWv0tkHtf8P9hocMDSk+zc1ShRk7YWi/dF+Kq/44Wf78hMoznAz4ke6tfEjwf/YbqT4LJz88prcIDnghMQNM/b7kQ2biOV5hSf7A1EHHLb0dHZC4DZGspaz2jvpAegf1jxhTpnGEYV7k4XsTo0LAsAL9VGPATBrKJsdNtXR8HCcqhJZKxSB0XxO1Tzer3rfj8K7R/hu/1+eLuq/kgfF3Oq78t8S+F3776Cj/+J4v2IRkP+e33meb3Qd23r+sRXvll675UBN8Qrn41TMEHqkRJtVEGlBY1/18OsK/6v34bOkYUZqjfAnNmJMx5P1eHI/gyPM9xFAU7iD8p3IKLewCJx0OXHnRV+B/L/I+5g5uq711S+TpBt927KWvez4aTvP/t9uN0grLHE88RcRiB3dzzv748fFT/L1v+fbj7H6eS84r/+sFzucNUwO2zCGXZChGubAXT5jsyvOH0uXt2bfedzr4eXdfwQWH0HV1etwWc9T3LfKAaiw25GMdrJZ1lEBm7xKkYQedV16psKfXS5iYbO0isQGBsNu3rJdsX9SMfrzaP8uM6SFNAk3nVmJTI6EOpu/66NXPvmgZYb8T62I/QCjzeY/a0Nwk/xN9Enlc/OLkh/A/j1f8rZKyqH6EBhp+PpwE5y671CsclsOMhh/LDYnySzP/xCT8X7A3fv4Yr/d9TCp9X/pB9f0oq/IePqp6OtOpvMf7zsoLo3pkQaSrCpQJndFHwX3h6/vHerxR0lth9KupfZpRe8fn788P3S75N728b/DVLEIyFc/5+nlf37/565zrsoep/39j7RgsKK3rVpGo+hoVEPwtrLUNzLKZeV1py63XdfusNG/3TfWXfG7Ufm7fnV7JfHo6wFqJ8Te9Ee2yQB4D14npzBP7tNlrpjBLQfBh9mbSBarAV2aAP8KJoTNuaVx6trfSv16vOzRpl6ZCm19CJoLuig2gzdRuSNsFNsUxGGIc4gC2yIw1PlKCCvgRio7HT3cPFHO7CjgYmCWZmpTuioaHzyW6+NSZW+puFh+JzMR5835Kh4UjAXKI1Bofxs3F4Dk/r236QoAHoaUcaz1nH+/OeGyAMhbX3B4zrqp9jupftz9XJ73jm7W6L37f6XsTP65+12v8V+Xv/0cX6Y2fy04v89ijVY8qKL7AJMsOQD8z0s5rwSL8Xy0r/jxdGsMf3Rbq+rtXvu/BcOKNID2X4NXHXFu+TdbAjSNWFK5A9y+XzVvTbw/Djh+9H449XDOEp1FXG8IJ7PXVfv4z1GfJPQ5AKusDbvYIyE3fD+IWmMcDpVpy5t3D0lb7vKKpESBkAN2B5YZHPxzGnhLuUfNy/biFOucYuQBokj3hzrxQG4VfquR41ml6itdN5FOUmB3Xvsqh2NYYdYXe5woeOesRFwtcIj65xXLsBlFrrOIzrAGRmY/jhOFwkoEp3Gd11RLR93yF7h55SuoZduBrk5vHtwk5meBDzAXa4u7N89Oi6oLalISU9dOM10JFc10rKychPAOWYIsLp77pgAoYAzfcdneuwlxrfW6oR9e0nGhk/l2oIp3sIS3pcw904ZoFHfP3cYcXhrFy3vQkQ0Bpr/xvx37dg9G/j7wmz9f9xCxCDORnXx3YPzx0OHd27EDHDt8daGLpxfM4FbOQKy3q/opvReR8aulHnuO9CrXEeg4bgx/p2dEf1RepWnWm8SdMLU/RY473eb9WleP/n096HEC7/82jU+mPqwwtHeoB+H1xdzH9gkXX3CwSpZGiS5YJBpS8Ma0JL9M4/hp/pG0YDJreeCF4PFw0/6hDeZUMa2r6OmZLKB+5nIukPju4gLyz+AToh7kUraz3Pq1mFEQHHl9ZtBHWHK1cJw8RRyHyKfB1XSKyw0qwedBmUb29XI4S+Dj10r8Bkd5CVCcm1dE5BKJLSIZLRwdwnOULK9ujHfAxvKzIO95nBysZpGga9DkAMbBM9CqH0HY4DRt1AIUDAcMD3F6KHNdRXVjIJ4Z0DPHAA9OH4ydURCumtAW08AkL1er8XYet+y/dLumBAOuJpvH/h/RIs4rBMuuxr6XRBLJbWybOsBiwX0QUbEV5Ir8O3Gm90kr4CqdHTI6wasm6EZSFWHdbfvQzHDF+WXoRHYyBsCdYLXwRiHbCAIymi4xGW6qrDdwuAw3HBaMAwwfaRHbmfGkMBcdTBiRDQ6AFOKwKIZxnTD4cBv4dDC18YbioAVARwrbf5od8aH1uEP+l4Q6fT749JQZ1xP4CQ7/0K/MHco36aV6Hxq0dBUr/jOKfhB3jFRW3o2XW7aeye7jtaxJpg9NDeBFD9cTejy2GeNbj6wl7pv0LLALhscfoSbmH6OsRiQS0+r2CiELmexwv9K8ElriqRwRdeZh1EnqUBfsp4UpZQJskxigrBK3HMIRMTEjKBiYvu4ILpa6T6eBEoXy9UnfTxIp3V14tEr3CH703PgcdC3+ci2J77tOKqjWF1hG6BixCjAxjHWxmLEEiRA9AUAoIQeo44sSS7RYeA0tecpq/XoenwwNRNbLL0C0N46xuTI4FKfyzHcIF/Gq9PkdwY0vuHZFXG+24IhhY2I6zsLrh2vYY7ONlVd6seBN11+JK4u8bR4LkbyvhOYxdW6vDDKTx3JCImiHYi7X6/okM2Bt+gC3Q+HRkHzE7DAYQ7it10OFHDdWiBBZ7q7v42Q0BTp68UKzklXASqNLpL03EgImwYtG5Or04P3dzhPIYXXml4ffp8zPNpOMhZwyDpGe8xpnQdABZc+5Syek8/6s2YT+vjBgvuwqqhZYW1E9CR3iChOzBRhdV4vA4893od91MzVu8xH+IIis2CthV0hMHOBTP37M/G+6/xP7dxn7ByWNl46aaRQlx52/iLZr0SJZYFM8/onhbGIQecXR2yM7Sj1K2SYeAIsgzDDBp8M8L7RXE8oZt3FpJpwQ4drikpog7hiL9vHb7OQQmAkAM4wj9ex49bkCBg94uEEGn4Odhe0yM9XgJRdAAtzvgNFbqbgQAo1FOkMB8UlR7USZWGK4Bz/hgH3JB2whZkpE/9OqBgK0AmhhI22Qq6I7iSVcRbkrwTLireOXRs4bl5DsYFx6DfC4QQGhZS6FGhwyM7POjnKcyQ3OsJABrCTjUUhwKUyauRGwdYKM4a9R3WI1Cg4BIBu+7E+ijiUjx/kWOlaxNsUkoYuy0G5jUvnL1jJKuI70EmKcVZeL4+Lg9+hgcvKu+/Xul9hj53B70Sdymt9yP8kE5lOFHdcSAJmL4ODI7iykHG94Wv3x30Hml4f3Is6W3DX8GCPwgK1yhwIn6Z/I/9/3V7HV9r715eFBzSjvf/hNE/4fUvwI0AHPMh8bAsYuiGa2ySZE4WT5Ldw5Uo1zSQADjm9MrK1iYW2U9NUtOgiAS3PPVcR3m+Dho0n6seOl+6uJZrPsXtsbH5Oo6ZugeRRRnG+/OfxPfnH7S9DDClwI22UDdqf97Gr68FL3ZHNiG6Fx+oCDJk9yl/Q+wOCOgl80HQSin5RSHWfRT/PpXDRcGfCM7kb5cxPe6ci7jzFbR/hH3shHj/xuv1uXuCmI+9PXCw9OgTH+DdcUfLag4veTA8jujrO+AvaLoS0IT/uUQI0wWFruORHiHwEmNwM0AtsmLwR8RnoF/gNBuAhFl/bMtzQLjVlBtmUN4QIS9yn4f3sqaNJEpOIaH63N17VPz28bNa9mPx42PS5wTR3+l81OEl9R8IEd8n+862/Tz7/7gN9P/1dgcDRe031Mbhv1zWvRpoG08e+grlm1HosP+nDSFZw0e7TXsnBu2XPDxYGD5ceiW1TJZnfanSNw0+GrsUmZTLJPSVsQzbvdY6Jy7QsGL8L5sZSN+zm2kw16Ng0kDiQSylq6EIOOcmPcR86S57vdYcMw0LXMPsmei0YJ7cvvBQFD/Ym5cJfRbDXZhCPxR8RUfhBTwZWjM67NUFTcU8WaE3ksP3GP4wN8MXQeJwtzT+/DE9092DOuOYUxZvRVIGGQShP+//6/e+yRf/erF+fNa35XgvBfG/3H697HiwDMa/cEf8t8G/kJNKZ9wh7IN/wfqF3wiO+5gprD/ScHcEt0EYCkj/ikMof3tnMX6fseFdSn4UdYbrXtDXE5l9G9hrvLWpg639aXzvy/J3uFDsNIw/f2P4vHtIeX1+8Jz6608D/rxNF/55v/vQ4Q+igB8fQ7kAwIg2qbkX2bj4LCRWZNOMmVgWikhl00Bd1Hoy5qxpBPSGl5xlWb40FJ7KJZGZTJbbnQql3NLkVwDclavSQscoyq7x8gS/DA80qDtP2baZxiAfbfhugsHQc21WanpZo3XwjSoQCIF0dqCEkTlezOQmz2WzaCkXG66MTbyWfvGUaHZOznrW3jGthfMCm1eBblHNFn8IfczeAqL1wpBCEtaKUQu8Ts96ZGIYR2yO7u78X071x/X6faPMDyDGyAQ4DxcjHE2cdufZIqzxDRt1xhwjekvhocZcC4qwbhsrxptXigA8fppLBi1y8e5Z/vOA/ro4/pfbpxb0J4iPPxwzC2U99mfcdXwcyO2pfyBsuP5myv6ylL9vn9im+7rv3g///2/d8yYBOePzefT+oYv1eSHC62Ekr3+ff4HG8loERn3mMCns55nCX0yysprRAy3okfM0syp8M46jT1oBJYikkQixliQX15qrJScLIJMky9Wy3bW5JMmkWmQ4aX5R7AfgfAAcaMpWzP02Y0Ac4BfZCQ8w3W6TcoL3i1CdjMAMClLYIc1mXBRzk1vTxBEk3Fm+ChONV70oMYwXKXWkSGsZIxiRooiD5q7Ou4q/Lkm9NJ7qA8NgEymWxAbX71SSSbl4CgQFLIZNLJ3Zi+Gb+8SGBL+UmfSj9XBUQpXrpWfZEGgbSScvdzUEtBoWOncSix0dTjqCOotXCmcptFusoHDEJVLKhIVLrc8kkTKhiABHophmMrySLR5YfC2OjTTTCJyyxdMHLGQ/2CKRRvMLhH9Fbj0TMCcz0RRp8IfNTN+TPJRmEt39T3p0DypQNiEV9yNx6OdXvhfz7WZ/+v2vkHmgvO93kP/x3MEV/XPBfxkqVOUYw4qd51l6oQW7V2wqWOiEoINkdS1GVov7kOs6pbWNL354MBrXnoUX2hqI8EfoQmWMwrWOGr7FgQGp5z0YEAH+WAILmM9rf8ykTe8beseZJCtmX4/hCot0npfFCyjez/BHwdT7BQkJIRsvuk7QNWHwX50Q0nrGNMsXT9bMJl7kD3JGqZIxwYMRi8EniUjeELu88jZJ7jBgTODT/B0NXKpclsnfZfgRfGvTSBBDuHkDztDs3qZMc173cwmUUiASjr6PqFTN5A08ITreqWFG5/KG32WMZhhBXwG/SFBaGXHmjJ0aGtnW1cyHbhY1TW5diad3TBJ1TmK8xkx3F1u8h/NGBAjE+bAJRRnO46lFQDaXUkLeLwsRmoxXkjCID4dYJ0+MkEnDAmibBGqljafMJGsgE0k4gtFsEsmYX2xwhwBcQoDG0QpYhQRuC8VNtyR+adgQcll+8eLeHA/XuCR5bhNHNQVcDwlfHpazTdSY+0WGnKhfSs1s0qy0ihmBWCx2DItBzPPMGjhUWAJs6mzDYJ5tCM8bjyVYNwyRpW+YgOUOT82HZ8Go6zCRJ1BIHh730P32HCGsf/gffz6DyEE/7USMUf1tnjGJpD0+LZ0RVtEhY8XOy4JPxfrVYp4Xsmu0mOdZNhZbMG99PR/MNxZrGxdYM9Y0DCkNAoGXjcdOQlgEbMwvHn0RdmEM0U7jD3HUCyFC4Ne68B6CWTzo8B5eC+EbluI9EikyljdWDN0ofCKFAHRoo24Tqb3CEhqHQdiE0eqiVQOMLYmjCHTsHD2yw+PGvH/QB+BY8lvUcjaCJn6h5zIKG1WA2A0qtUxAJupbVw4goURg8GqlWk8ejgD3C34Qv8oIftnl1YnUy2XQEwLWQo/N3jVqAzJ5AqDMCX5RtrbjwVoTIRkfK3BAEv6gwnLN4iXWNRfzS1iVJFNuoOK4gja3PSd9jQbwEwuI37CVzPQ1LqolLF7ZSE/JyaJVIeA0TyZ4SZONg03ypmlymKRuHCWY830w9HCTTC7fjxI6XUNADkuWADhyr36Bgxvw/qOVrbM4+Fnrq15keU54/2wkaMqTbAR27TAEmA2n/frYJLVtLHUUUBbL+8YOocqxLmr1DdBHn+eXRCSLC4/YksBm3IvBJV570IzhhnUiLIwEbvWSCL9gFB0xFa16xhqP4IotwbkDy1r4G5qMDLsU8FVwH1jacDNIBhKqmBcp5dvxQjxHleFFwrH6ZQaQEHN0Xee9zDTz95HAm3i/4IR1Q4eDxCMcVofD8n4R2J2TjiCrk4YR/w++zssuuI7APlukXxavaYPf0QvxCHt/n8jZJw1ysZ0mH2QTG6JLeiFcFXogcO4AJBjmrht84hniJ3pqsIm3yxKKpIMgyQWGZhcYUdJ3uAuTLPHvp8axThK3LOQSsFNT3pIXyzJoqStlJ0HUDgQjLMrHVa2Jaglw0f2cj1c8RSFlosqJPYBLkiiZ1vejUk3kC+n3krLBHjG8iV+SG37raKD+surMrNd1ROulDcEvU3fTmZSQIYpQ9hvYlAfqusxQS4hmm82M1POLZKtiwG82qxGmLC1WdgQ3I5I2n9xFj+C+S4enqL1GghTOD2NHjxg9uvDcOG7SuNjhTAI5ZGfEbXXGRUlHUCFQLUouC51KTd5JOpwSSKddo1UtnYSLXunzyDk9aINdbq1KOpIrgvrFaNt2OsNxjTguT1dgxbWySdtMcrhGE9wfNs6waxlMJUqhlso1Hfl2SbAddHddbqlt4wI/5yWaxduTURFvuOrF+uYMyaZhoBf60C8F51745UbtIBbPNPOLoHpYgKZs5Ag3AF8lZkTFwNFyx1o5KtrWsiybxSLJG/pEIlDeAsa893OIDwAWv9T18hzyuCy+wUcPuoM5dL6h9UtfzeKoUEhE3cQm3k0ulM/J0ZwTA6Z0CHDOCbwWutOAjmsctb8AjKpu8CY0i1gviXvOFs6yd5PtiKrm6mxibWPplHQAEh1IKMQwldjJBpM9jomSZETXgCrlYz+OK5l9peR0jisepaNIpHLhAiOcUlLeoKK8ZKmmFdM9QIdMyuiGH7CZlCVeGWAkgSqaRkCHXo5HAX4jAe684XfB3yXNlD+PrPLNEtbadfl4oTOOgNNEBD809I1zhHygCfBbQ+azXYVcL6q6j5gzozbtVesrm4drZnlWej2/xJJE8b6uQutoXCEYDcBdAX6QlnFoYUMRQUWli8dxjKDXxfCUH67wCJI1sQ+/NsqodXGCNiyhu+drj6YFVCCdMpGXxHXzSWSpVdxoCt0jF4vnEfSUIFxvDBYX3tPpIXxarUzp4vvTrlGVedgcA8RkFugK4Fp5VeItx5XSwR6AC6ZyNFrK1sNkDGgPAojL6dTXsGYdfGFpY3+79tEm7XSm49vRy8mhcwcf5xdj45qeSsfRWWmnk9pO8eGLtUvDNPXMjXZ5sWWRlFOHMgfFdcDHCM91eGtJ5BaoQhApQxQwWgT55JSRM1ts/ax62hrI2OJBBgz4lk9iCDZPLFLGjYAFBMRsfk5sGHU763T0iaSFPoIj6PJJ7iZByx5GIslPrq/HpuYy9npMV3w3m7TYldA3vdgiJb7ouOIS+yT3MXtQJRUe0TmHAVftY7MBHQUrPRoj9LjeT13vp2I2jsaART9R7enGdSwFwS9pPy4hT9oWly2EhomKEnoPAxhtSVQ27oki/19p16LluglrbRxTGstNwMGaS6F+8P//eNeWcCbTnt5nVusTxo4fWFtbCCGx6aZviEWocwWVaulF9hVluHV6w69DitEpXlz4nMw6jRf79RsMB3G9/Nl168StrvtAoUV1j85q9WEuPnLmjsIDNUEJS5SBvopiOOPrRW57vF5+6s7+d8Bv7JgzGO6ozJ32SQdUSU8GH51bFoGfKKgu9dBqBXo/SguXzTA3u743gcP4yr5G0LyvoSP0a+rI6CAX5/8CagdFDrSO23pfHx3eQIhdOZ7wRJVXBsSE/R4CsXty3a7s98rVo/VUig5QBA63XLqXto7ecyBgmGPnzl4unmsJMSXqT26qMqSOjh3qhMMM2EYVIeidk+h4wiBnwC8WAvzUPD9h0gwhswSPnbGcPYglq31+JpHRnNtg+Ti0BTDez0MsBKEgcKhSUJABN35WEWlcz9WeUASCKmCsX6SeOF7BRgI/RJsCA7Sj9/iyK+RdjaPC48DThPK6zUFyioFnCnpI9kE7Sjdvqdt3dOXrBeZyVnQQfqbnF2S+MhJz046HabvK2fsQiF45hC9D0ncCJBh50/JhmoBzQimjF/hhF0tHRpPWBfAjOJPWZJcdGkLYbzNlEg0u8FvLJBBWTnNRQKXwg6gpeQBVbNzUgCrwM5PoXtXSaCn8Qq2bm8TXqfAb9mSmdLHfs49mFfiNYz16ZxB5VsZcCnfrApyI7Vzaqoo8Oo06q0w+ElPxj4efDLJWY+2BxAvn0p0vl87812tY07k+BX4lFI+smcJ3KsupV22FPjFuW56BFX4xpaWHK1I6b0iu76PCj0+kjNsQv4hFSnY1K96vPCgnVGIIypk4f0Ntw0p3gv26gjC66Eq/V3504OpguvUbfoPp1uV5sZ833fTc9b5gxHQRPAxxCvzl3N4HDgXpqMLpyi4Xx10G8OR/DAJwCGzq3BtVYXAlCmvSeAshlnI8IWsMxZ8KLfcgyJxDdBQP/5iZMyTbWbsAVKQUlGx/PBoG/EpnL4YXuOrcCLY7Cz3VE/Tkm7XuN6f0OuJ5zrWcFw8HWOQgjEcbmZPt7w+9kwrk9Lk+REf41ZHKr5dd5QCzcINf2VvrFeqWbC/wE+hsZd1x/wK/0+Bnj8CEn22p7L1UHAb8cOkjBH8d+BTmGuUcoMlBlFWucXWHjAxUaEw5GvxyYN0lmh7niMsFv3rtCk7hl87lG34mCahYQHU6s14GDeC3rtPxbXyaZT0v5X6maZqUC0donWOCi1QOrAd++Ga/od/TFC9+faJmcoDdVUM9kND5zFjwhKk9I2MlTF1Egeor11fpFPEZqQ1cQdBLePgtaixufbAs5hmWw5kGv8McNTT4ufMwg/4+VFu21TRFFvDc6/NbzM91Q0xGecEGQ7F47VfY9Mb0J9gPlc/sNJn+Mj7ZOOoXYarXLMb5s7cNK/XL2V6ZEfAz7uiPyu8j1SXQhqQOdyLsF/R9fGuMFKEIoM1D5dNt/SLwy3KSswf8REn4c037f9xlpgcCa7pjOS41/ZXo2YxWkJojEUoVetNNb6EPZ6JjhSUF4z3EVKKwH/msMvoNxmGlKGCkLIJIcbm3VlAKui6wUhQVXtSnXKxgAK1wpLK/h9/D2jX44ZYP8EBuUu/Xbrroo0FsEHYCVyUz7XJGYb+0Tk+v0HnAdTg9Q2O/M8VJcEqCU7cuvwsGBH54O3PwReGnB8ou3tK59/4yN1Em5Rt+qGAFMSE/g/10wkve6ZkOM8k9yguO63oo/DKjBoY5fGURoYiSJqfaZwDOsU7+YrEjbdO6vtlvSmuD0YjhfFpXe7XuUzJTfP9uMWn6gF9y7Xe11t9XcibkRwFqt8W4NWZxTwzU2UUnL16npljCtF4hVL7t+MXFD6idh5DPlSSgIzOMEyxafB2LMSb/9ef9cCfgFxR+AFK84DeUuJkhsNgR3qTJGO2Tud7TeRgEuUCH8h1TLFYs9xDOtJoD8KORPdtlT5tXjQcEGH2/4ytzRUt1F96bcdO1L8jV8AYeamCiZXLO2lrdJLOR7cjzMKAjodDTbes6YCwO+OFn0KIygMT7xs9ESfBo1t2s9yq8PMsV9uPRTNjTGRUh9jn4kw4ZiajQJzstd+TyyML0BlX5smd/y3wCtWKTtdsUilBUDavQcgPLacq7JcxyKAYUVbG/16DqRLmqqlEWgLE9X/Az3b7cm4VcN3dMT9/gN6wd+pIv+E1TPzCze90Cw8c4yc/QX0d6rpNnveMAvXbkyg1+OFDgh7EflG8OwemjxX3Cg7r3gUOVXYDfbo52xzyYczcbhIbFVD+2VeEnBuwqu+Rh7nCKCvx8Zj+lA7uYRuSGeEK6RIPD2JmQ3EngNwYBFSYeBEbdMaH2XC3qk+MetXguwJ39enHaGLp7P6XJXhA7Fpcm/4bf4lxSg/ZRKwr+GBbCC/WYzJmMwO+GfIumnzCXHdexYOIdYZOv+HpgvR9ZGixz1/EjTCVjjVsuNXPOJefXaJd1jfzX7d73scEPrpd9ScY286DeD5NMbONh30ujDQvvSPJ2wa/+NqUE+BH5EJ4mmhUHjp59HZbFoO9cUfYT4CiM4NQ18joa38m+b/iZM9SHsF/oUeIvP3IHz6eX6nChQUXeR6wNfoeDk/piP5xEAKd+H7eaLTf4hdPshzmFiQG/dO5G0uSI0EOEmixjSLebD/idx/oNv/Q0gN/IMv5yJ2xkznKkn9y0vOF3mu4JV3GDXyrHcoGRDxefm8Lv9oEqPTCpKVcUfvv0zNedmHOZmhkc6hPjl9yGXMN0TtNxwe9AGn6MZN3Le0jsNg3X2O9AkYymD2t4mgTvP0s339uBJPDb07keuEd5A1M6VsBPDvxtjdukDDoHfgJICpa5Dns6FX7og9/WpO+b8NQ95OS6x/ti0jf8+ima1eNXyLHw+2QQyqJv0fZTMuflWzuWQ3irKPyWJZkV8AP7lX5xgF9tnLZenBZCvfdJ1qV3hUOt/do5Y99HosKPBJ3BQT6tyKyVdY4Zc9Od8XXMf7KmanYmpjj5Uu7n+PLUja84POo4okR0hDsTIZ8TLpIRAIN3hYXg1S7Tyq+/8r2PtG7Vg/2Y/XK6NcrAVvpkR4uFuTxwejb48b3f3Wrf8Fsmh+4i6KcnXmIMwcP1EoZ+SQI/7AqwnRU4r7nWJUVj1PgMte7u/N7nAbiYm/EZcO10u+DX9x/wG1CVU9QCTvJck6C9AMP8RErTUJrl21oyHGZUtQRsm100rG4D/C487HoWseS2uJszX+RkSMxzhd+Rjs1IwIKocHcHEXNzGezpOb3hdzdx+oEqRYRcbkvHJKItg0s9EBKV53qkY/mG3+6UdPROpm2f5E5wxue0mvWCn19WTLA10f5twizaxXf35RBBZ/F8Hv2WVhkPY83acwFYRJPN9d4fbhXlC/g9gQic//W6CT7WTeB3u+HAtHpxiQN+y5ZW31xTg6S1vF7VvV8vjAXmvj/l0rjHcgIrscGPlx5T68wO3gN+4o5Vg+dq+93i5df3YEzhBwl/9qkz38Znbzrzht/ZO5e+4be4lOw19ttX54y/ZghhYaYrdOYruSF2jsXBuZlurJ0z/HghwhOpT6XWwQA77H4g82mM/oX0n7KoD6Wlaa4WsM+euiIOZuCg25cp+dHfjp6iiQXshypsQmOqTdBdTrQCwAj26xDLcsEvOePFLZYf9blQghQW8qHui3vD71bPfklNGWYOf0DJKcQetfwOGrPN7cZ4Ux/w662Joc6qlvulSzY/VO54mjrs4wa/VEDRLCd59qegvZ3kmaAxdMaIe1xOTdEH+z/+mIrAr4D9BtRKiqGOKssAMVgG64MCElyfavLd6tAbIxdvkm2SwX1h8op/W2EYNZ5kv5t92kIDy33dlKtIBBG16wQD8AGCnnbP7QI48I2q+7ohpkC6CBjYlL8FfsuOQLwLfsvpRGMo/JaY1twGYMdyOMCD3CuHcgc8YmBxtvATfCF3DJup39N6KvxyvfcgHbxU2KxPICILxjz7vjdmE+PzNtcDOGrwA1iEudjpy9kJL7WZTH1Kq2V2DX7YhQM97solE1FYEnzXr2SSnMN7DiJdlsVqAahcStc8+LG7b3ktz8Ul14zPWhkwSt+cFhVUMtVwX6LyXcFsNIqUp/hoeZaMiWeXHi0cFJPpXYd5vboZnHYcyTDmJPl+nqhxvg4YCo7jgKSLCHjSHBgDeyoOpaWHyeBNc3moVRketezLWor96/XsT2sw655zKMFOxsm8YXk9YOomp9MYUDuLIScs42+BD6SVt485i7drn2xKXlwcHESXxFBfMvFw9M6t6vl8gMVIrAp5G/XZWxGZTuG3lGSuUbrvI0DFcwcCCu3aoeNxrnaJaInza67DhEqgalLWuqCK1Nsu7Q3uRGEESsC+0o68o/ycTDqOTdUbq7Jc6+9LTAo/9Fa/WMBPTcqhX5yiXeDXhJ44zL4+4c+KgUfk+QBFbB+DGxDSef3uPq2HUlCGaE+IPPk+0KxROx3QmdJ6OQvDc4lJ4TcCfrEYhXDOdZ+KvgKFnykpKqAD74ttyhHwg/PcKPxuof4+OR0byHxFv8EfdxHjgl1ZjU/+fXer2IP+dQv+jzOtZ4MfP+VADAv9zKEHJVyv+OyRE1XKxMrD6C6ygjHBEVwEMCMWpHrkYAE/7rcot09gv7DskDUW1wvzYpJT+InTxNL3OO1YTgcR0sUKflpdMhfgzsVYbfGjDeJiC18fpjRF1wBXLaKou44kc04qOLcErv16reC/fryvA8rI5vAYNpJ8DYBdIYnk/Q3V8Mb7Xx4FPU0sEvJZvF0SXfDjuk2pgVGU7UkpylyoD7xN0cEfG0ak+NgnS2KDUWbe4SuKgfPrJda5c+mCHysCWqvuqCPNzfXv+9glNTfREohlfsgQIiyrs3FuHvcBvWzFbMHs8xQJFyDRjcBpktEekImnUfixnkT3Sdn0uNlSvBo/j3qfqOCcDD9M1dsU1sTvTtkFOQH8YkkxX/7GpbjkdW7Bh30iMkMWiQJPTpTeRut92a0YD/ChoEItwaklXMjP/UxbDl4VwbI68wE/cgId4DQswNjtYr8eoneNJp+HxRBF4RcWg1YD9LFDOcql51BE0NWhOd9CfwCarKZi6Lekd4yR7HNH5pLgeQT8/kBw4i3Mxftb8P2pB9JLDowR90g+z2CuSOmyOM4lJryBKq1jinIjZP2McU5MSRzDciBYAB0CYlwmnLHBD1SOVeTorADThyySaQqotslYTLQFRgaTfTKN1GSp0JpWAWrVkCfMOmpCoxqss2eXwHy1Pr5cGccOGQIRLeV0yZDDG4/l/7imV3433G3X+flxPzEzi8hmW8oQ2Q+/9b9R4WL/GqbVRmNqCR7rq6NZYmevEDGzmuikBTtiWimmmQMDfudqYpJEWggEWtcUkw9cx1x4XVENOnN4jZ55x0DWs8aW+GWVcexDIwoWQ53TmAWBn3PxHW66nEwAHGQGNSWtTTMClBDgsW4xWdGbmDSbnE1ykgCNt1FMF9+dSySEwCqM/LIVALX9bptiaSDO0nIKPySv2jfr4nuqYTmJYmg3dleBgtDPEChLIlAyLdcflFKDH/QVxhAK1FnNHZF6D5tgiaSt8Rb8ctDXqfADTslhfYqM9gA/XKBq8E+/afe1cdVJyUqHzaHuk7Umqx+04oyU9EaCXCwhBJakRNkSrZgEcsv7Yq0oTu2hiUQDytykHDhkjfwKv+8xAX6Y1mcvqM08jx62Dw6UcyDEbdlJKE6j/pYz4X00+C0xih6ATTkseFXtQN4W+DBwVz6wn6YTuyS1JQ/TtEVYO5C1gujrBPiBTMKWtq1LQR0jfkqE+Ctd1BBSV7g492io6ngsjjSziXXCak5SUCSHJaQwiblWS+VaFfGLD0sBhzcjvmlR/4Sg7FLC6FEVnr2PPo+O5sdvJ0oAhHG0U6rDsfKZkhaoKceU2BtMiFTOYdtSJLlH2IZDSvezQwR3mLmeZtug6Tmgg864bV2cGSsh62DSejo71yoNA4xJMiHMuq/orfBghJINK+yBfAX0TJOa8ZivgK1QFDnjba73dSJKM2LZZWrdrOS0SDMi187TJcnMMHPYzHY6QB+KACsphbeAU+gImyxQC1ANSPKWEI0t+eE2YyLg/sDQD0RPFxjh7io25jYY89NWIvTCKBNU04loWojoLcjPjLLfjf0+RbQYs3k3UejJ5mYcHou1CemV4XQHIcVGSDkwDowXTR47KqKG5nw+phNglFnAGnZ02Bt+21ai1Tg5xHyKBkR2Gkw8QFVq2rAQjimquhrHGcbJFtOJdBc4x7QeGECyrDI/1/VI5jsyZ4tpmHnWTpiU4pB6ED87tSUupvU4k9SHmTFYXY8kYqLxPNsBWUD4PftpPU4ZQ/hZL2aT5rnksCVzEOxN6PbBpCOmAQd6DsOm71uXxH0ld1onQolFDai7LC3BUcE6HyeoYteNjBbCwRhVCDGclpa3jgU3hUIN9r9gOFnHhIV5EkZWtKzTPzbiBJW1tjIZP1rJk4ckAtmTned7tFHqGm3DTqOVYg9kU+ps2g47jjJR4L0HIYxjaX6ekEoCKWPpfqg+2fN0DlUCMyOwD5UopWZgDZBqLjQjoUKIFCOVFDxjeJqMEWnS1WyDWc/orhUhSVrcIHai2IIosjxz3dJ2ktgKs6wrwTlJU4V9kfVI3a0LUWOyg4XfC+8eCx5gcMhqi+o3c0Ar4JyzLAdbrSgJtLDGMopumaGzjTlPF4FU2LPGqEErrfu6RYo3lWVoodPFGwI0b4yw/+gGia2ceVgh515IZwaNYSQoqJobBSngxAw7CUG4Qk9+OWzEgaQ4jaIkKqS+btNZMCZ9jE2BQLRrxfnlTqChHhINIA+Xa51v0pcrCQaC3OQk3aCqEsJMZ2udEHQnahRxqSkeuPalU+/Y1X6GWbN06VucPyY/IydgveNAwoE3nMOluyUrK9QRIBFPuREstB2gN+VArCI2zg4krcB1iMSeEm7Sc/gi8kL6GAd6Y60dC8E0EV+IgMoGWQrLMjSSlhUpEEL6gaoi1Pa5Tjn8t9lfNH8oY8b7A2bdG2YfbXy4XHsI9c8HTVNZ8YX9PGM5JbKD33P+a5A0EmcchtvNjpvPkmCMT1vZD5K7LxcYnB4EDRYtAE8YUpHbEaHxZ2L5ECw0H8HeKEMt8iRUXjDbKB1ErnIRCMi6RnOSoPvRWlbGuA9ZgXDei2MBdB0SxcyOJDOfdHlVh1nwkSR0nMEQ1cckt+WAvxq+nCCT9CRfKb4sBoGiln1yMZeSdMmrT0RhRCKOOs+IN01D7JLU+pIfGkJkxny78ePEjSVpyXzkOUjrduMwpDREZ29Iesnh/DrvgCbS72Giel1PMcLFf3NMEVyI8Qz2TdFGAJWD+DpjBL6ZYQaLxQ8zUjTIum2i3RFyfRcjQDAmAZrRY/yCVQ1hSwkPh4U9oc5bircC0X6I2ZI8O9yyZ57PZKGTVZ0MhmxgSnGGsXIm9g8mHAlNSfQIxcZZOm+zlAEWnAT7bCYyon2HLwuKB3SY/RcxZz2HvCsaA6naCV+JbWBrRYIQDwn1bCNMNRsl/Z4M1NlGkS4MbAP7GK23KmscOCbNvsrF1ocMlzQHTHiD6lH/f59mRwqiZFOkFKRDUTxGMGfbYFHTZYgC9oUfmOwbR28HpPdkSSUJG0Cy1Ori6fCRTaH+Lc/Jd/KClppNVuHJ00rCUE08ay1yrmjGWawZu9JZBs3u4DW3Z2DCIRGeIwBH8OdTx/yoIvO1MgCduRN7AOAgfiiOajhTkU4G/gKuLbk4a2jJMx/X5YKllg+XrLxthhHK0IaMV4UGCeGxhWBgn1whJsrjpVuwarqQDLdnvMovR5xLsVjbFsKQyGaGtwBw/yKJLvi6ieQZi13R38AdQ7Tx5ileQF3NeQh7BImcAld9ic13ay0Q3nzzoLFDRFSWB21mBfykUb+MgVrQlzIbJxiT/DYACxxTJL1x6jgcNkENg1ENBQ7CTcrQhmAe+uErQTQ8p4ikJyLMwXOyPvgvbWXRsAO0nCBJWkZa3n5h6ftg4B/xo9zzEDl7JGFM+gaQc9FnhioeLEvW8ZFw+mgZu7y3kmaA5UAfIE+oeoL3/SOLjpdxzi8zM32m9KmP/x3iWvZBzRrEzMDST5IrjcuKkFnXUa2EkQAXzqicUj0VxmbMEdklLAZ98m0gGkdr74Pm4PGaHhjyKklZwz9SFoTvNDqyQPUjZ8nj75lEJFns/J2KUHMnzy0xzkOyeFyXUKgHr0nP5mB9qN52IYdSa6fsKq5Q9TEFj5nHhqMKsMsd//OW/5bJpOVGup5B9ICoRwYyrwbZKhgO0ulNT7a81hXJswFbfAOIK8i8Sa+Q7SWUIlDRZpEaqHB/RnGge2sxy3kaYX/skpU4pwUTJ49MuBzOmP60JSF9J3jSmGEQw2v2iL6KHvCe58BVCLMksd2w4JKAqoScd944wZi4Yq77CkzhAamftQd+qEoSDLR8TAFXaMI860BN9dij5QW+MtRpX75lpGUDlk7IsKU8zjg3XLQ1+Vg3dUlF+5u22s4wXxKDRVXzZ7KmdpYPsfr150ehhdDy29XPPJ4fQzahS91AyWJFoLSIgLXC5DohuEJS29iVhjcZ4GGo11EA3upIhUcfkbT6JGIb26ZYqW7oC3LtYordEzYovj38hZQaSO82g0LCjEQT4l8qHMaCk4IwQfdB0I9LMsJkcKfvpOrfHdTyWQnEPva0Ugntk7GWeg5/B8k7Hf4nmD8zYf0iX9EvkptIpiuRBU3X8wtghvbL+vMa/+T3nznB6jsx2JWa90qV1MyHn5nwVJqEelsnNNrXn0CnW59hM40iBWBLVhs5CB9V0AerIQGDcDgVLhZGqaJK/e8wHhgqKo/FhodkxH5IzmIs5g2faSvqP75egl0/kx+9u+xDZclxVXNF1l+laAo/8l9celvegqx2fythSfU/PxRM34DS99V++I+0glcnyuEtd9yniP0dhNcraclRQOVFEXVtLlyVZjdKJexCzsnGFcEa/peq4g4E50hggLEVdHAJGdw2Do549Cg7bjUegMBuRDwiQAzJIUpmr98kOm4cR7J8lSLKoG8WjSzX+B45/hxHXgXOdUM6mCzOMRPup/BFKPK4BD2iT0qNu0nuWvqCpchHFTn04VslPuoFrHc6oe/cYB+SUz8Qp6IxXhcuhbBh3Vj5xn/XFo+/f3u0khStzINM/GBc/FHa4de5176JVVN0KZ/PLbveW91fz/dvufj4soqlS8RGHqzUyxCgBh+/686FEJWrHs3ERuaI8Ivcq//EyHyBrpkMl668/vbOJ6PP8H3nsJDmC6yf+rY9uyT5UwQ1WIFD59lD24r2uXLftgS4/5KMES6Va6e97Eu1Q32zSLWl36wQiSdL0GAErnHE5MgKhVnnCqOuM7I5dN+SXVSORdyxETKDlIqo6t8w5IBYY2SDGLdsifMIZHmhOlt4jNESD4MFwYE2MR3y41NV2vXTvoWgM3FXMRAdpULNotiqrAEUJ6okYuo6xgPUQF3RDZMrzE6tX1dK+X6qa/PTA/Q2lZWzReF8H8qF9Mkx5BdYCjeg6IBupFBJeIRRfBNI/oy1iFAlGWGmIzbQZE2blc+Ti/ZqvqaCmjF4OdAHVERXMXQVhh0i+ChbJVcRnQF7Xs4L5YFAChmi+FZQJzSCeZtCWuRgDv6d9lRrA0ghAtQ70BRnv0LffAn24+9/viyy+W2/fRhgP4E1/zOrH9hEKv9pNa6cRwtjqT1w9lLqBWMtMUQBbFi33kqwZdPj7EWtk3gZiZjI8ajWmby3ggiaplthPLXaMZYxXiM5GQdyDpjAr4msc8Rik1nghBw2aNLVJN2JjaPriOL0iHidAx9s9avTL5a6Tv8m1ZyLjszatyKkV1nmzhFZEvAgI1EInmis7ChnfMsWG/mGgZr4hnyzKi3HgYjigGHHn956PDKMxg/rlz/y1f+cDqzh0/QVDpKJnyKjn1v2xSLVC+VH6WisBbnPSvFjhfthLM7DJPWPUSQSDxNKB5u5UzdQs4qvL3g9VTfUvjEJJ15HykRJuZxGrlyuJCgs3XxPmOgVxvJzSkUNcqBaTq60h0thOCQE3S5D12FiviuJyzmoc7i803voLoOkFPqpWXB5x8U1WKJgN4+MdTHYBHiT8XRjY/xro+JZ5EWD/8XFwEh2ijyWV8mBfxnUzBcQ39B74++iIiRbDVeN9xFaQnQTxGocxQYqZRQOcO3pOnLtEVkNLZhcRZmiQ8uR61xHEFpyRQRc5Bt/cg6GmWxElV7jItJf68aVgm/FXoMmoRRBgsNp8c1ZklMIWMg5W+RKrruA+UaXakLlNPveaNNbiw3611Jhz85REG1wqZGc4f/I5IS9GDyGaTRH49jGaHYcLPkR8xq6iQBcgxnGabjIMFgb/wTdvkbrLexIfHR7xZv9+1z8ryYtNO6seQqHOHgmOwCHg+ViEds6oIlMhHaIrBsahpEpYurP8ogAaqAxP1TixdPa6ayCQFVXIoVi88jANiEyu0NoQveGChCMV1Zc0VfzjayfSCtt05CrPM2lBEWAhmwjDwXLN0TuwWnDmA1kFX6xjFUN1GskAAc2JMbp9SlUwh2S4+sKXWGitqE3kPVe7UdT/8b0ifemjxTR+LsVaVWACg+DXNgSN9NKbDEWHuaPYsfvDzjLZ89igJEdX/a6pppa2BBpV3Z6j6oFoBl0gwkamYphdtCcjsTaEu0gG3h/dTAjTAgTEBwhf7Laj3K8ahkHEhRMXYwjgAPjiRdZvNOYbcKv56BvwfpA+veP6+LvNrCzHviRkbDPjG+itqwMma33QzNJ/xwAPz+ArT0V8K3NsOPzcOHKR2tZKMxGkKpuAC77skTiChnEHdKwRl5g9qe30Xq29mfV6ZHHT/vyv/x0v/poWfeu0/+CuG9rwJPEt8vXetEValzrU0uyYGtHMbrlTgey1t4tswVyKcIkiVxLwzCQC7HCxmMTB5ZTsR3CCLxgGIuYG+1hjaETz2LpxJmHXu+ExwpCYsS7y4jcBK4Ia+8L50ZA8poipCV66AcemTzYacBYFzoQxyOcRDYaNKLNnBlefMwZjh5kj7kGaAs/ckcwcAnqRaRBxgIyr8C68fb9TeSUKGTfHk7UQlvh2I5gpULJs0MNpqWh5XvD729ihYEN7LdNBq4Ah1gx8IBBar8RVWPDBZtwbVitzmwRzaZuA8riZQtUEGlGIVisnLLWCj/kHCHHcjw2gxWpbhu05AAZEslGTmixYgywAVKzig12tl97+TUP+DZERc0IdGBDox/I+iFC4GRnBCVZK5sRO/zQRNT74cKgFSAOnvAPUQPS56ZRJGzmEWI6jmwtHCBScBojGT9qdeasdCYjucZurYZjkAARK27HC3T8P4Daf//5T3YC10i6AgYA");
}
