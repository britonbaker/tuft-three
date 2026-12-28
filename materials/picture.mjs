// Fiber / picture · Three.js r188 + WebGPU
// Includes the Tuft renderer, dye and yarn recipe. Keep your camera, lights and render loop.
// import attach from './picture.mjs'
// 
// await renderer.init()
// const rug = await attach(scene, { renderer })
// 
// // When removing the material
// // rug.dispose()
export const selection = {
  "id": "picture",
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
  return addMaterial(scene, { ...selection, ...options.selection }, options, "H4sIAAAAAAACCu3ZPa7UMBSG4cR/YRPUtAixBtaAEAtgDfQ0LAGxCtZAT410Cyo2gERBhYS4V5NhnNjOcfydw/e2M5mcZ2zPFLmb7qZH049Pb189efHs/btvL58+fv3m1/fPXz88//nl48QYY4wxxhhjjDHGGGOMMcYYY4wxxhhjbN3ykClWvJFZ2Im8jpslbtb77qujIHyfWFC3m+dsIve4FPhVOzhJ4bLRcZnPtKsTAS67Ncv8Zvu4w8KlrHqa361Q1+5byhOmVeBagEt9crILnfDXuxxqm+YrqsTtCJd+1dPacANqoSnBtdFU4FppGnDNtL84mzR03CEaNu4gDRpn2HaYBowTsHlQmwQNdeEkaKALF+Vs0eayQdqElg1yU4raosktibhwUdYWaaMNyOYRbd7bXDijthhjjJC2Qx+0fkjoPc6BK3n+VciStzXrSh7MVqCEbZP4ZBufV3ZRJ9vWZPG0zrCNiraKR6m0qbJF2mgDw9Gm0hZp02hzV00GcG4npTZXnCqba0gDzrWHbXOHA8U5oeBwTjQgm5MPA+e6NdbmejcM507p5jiy7jGwnE54WUfJbiKkd+0o1y2F+KEcCbtSSP/mOIiys6iX3SsE/zKcnqy6iomX7wyZ4IlT1hTK07SmoSGzMA2+cDyrLkhfkM8sDIMX+mYWNo4Xzsss7FReGJVZWHddGJ9ZWBdeAMuqSwwYsDMLa+UFVVm21fmC0izbss7AmObNnFZpGjb/vrQVGqpiyFQUsuv2fKkqVNeN2VJDmLCrwVJzgLCLqdLhsFwPEyWhkGB/xkmS4cC6ZFfWT5dgMgsT5iXEzMIkeAk9s7BWX9KVUVYpMBnIKIsxxhhj9/k5X/ai7VcBmkvbuFSxKgcsXF4Nrn8QFdtXg2uFqDyeCliNh9MI7GTePCSzsBN48/isurr4ZrysukR8M35WXS3AWW0GSYwxxhhjjDHGGGOMMcYYY4yx/6bfc+stCS69AAA=");
}
