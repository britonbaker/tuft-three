// Fiber / park · Three.js r188 + WebGPU
// Includes the Tuft renderer, dye and yarn recipe. Keep your camera, lights and render loop.
// import attach from './park.mjs'
// 
// await renderer.init()
// const carpet = await attach(scene, { renderer, surface: floor })
// await carpet.ready
// 
// // When removing the material
// // carpet.dispose()
export const selection = {
  "id": "park",
  "format": "orb",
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
