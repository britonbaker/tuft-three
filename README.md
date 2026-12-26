# Tuft

Grow rugs, yarn, braids and fur on three.js meshes. Tuft runs on WebGPU. Individual strands bend under a rolling ball, pick up colour from nearby objects and spring back when the weight lifts.

[Try the examples](https://github.com/britonbaker/tuft-three/releases/download/v0.1.2/Tuft-examples-0.1.2.zip) · [Watch the film](https://github.com/britonbaker/tuft-three/releases/download/v0.1.2/Tuft-0.1.2.mp4) · [Releases](https://github.com/britonbaker/tuft-three/releases/latest)

![Tufted carpets on spheres, including loop pile, cut pile, shag and a half-finished heart](https://raw.githubusercontent.com/britonbaker/tuft-three/main/images/orbs.jpg)

## Install

Use three.js 0.188.x and a `WebGPURenderer` from `three/webgpu`. Install the packaged build directly from the [0.1.2 release](https://github.com/britonbaker/tuft-three/releases/tag/v0.1.2). If your app already uses three.js 0.188.x, omit `three@0.188.0`.

```sh
npm install https://github.com/britonbaker/tuft-three/releases/download/v0.1.2/tuft-three-0.1.2.tgz three@0.188.0
```

The package uses ES modules. It includes TypeScript declarations for the library and the optional camera. In a TypeScript app, use matching `@types/three@0.188.0`. For TypeScript 5.9, add `@webgpu/types` to your dev dependencies and include it in your compiler's `types` list alongside any existing entries. TypeScript 6 includes the needed browser type.

Start with a lit scene, an initialized WebGPU renderer and a level floor already in the scene. Render as usual. A 1-unit square covers 1 m² by default.

```js
import {addCarpet, naturalPile} from 'tuft-three'

const carpet = addCarpet(scene, {
  surface: floor,
  ...naturalPile(),
  color: '#7795b2',
  lighting: 'auto'
})
await carpet.ready
```

Choose `lighting: 'auto'` to shade the yarn from its surroundings. Omit it for the original scene shading. Pass movable meshes as `colliders: [ball]` when creating the carpet for live pressure, shade and colour. Use `carpet.dispose()` on removal. Keep using your own render loop.

The npm package contains the library, type declarations and [agent guide](https://github.com/britonbaker/tuft-three/blob/main/AGENTS.md). The [repository](https://github.com/britonbaker/tuft-three) includes the gallery, editable examples and tests. To try the demos without a build, download the examples ZIP from [Releases](https://github.com/britonbaker/tuft-three/releases/latest).

## A rug on a mesh

```js
import * as THREE from 'three/webgpu'
import {addStrands, pileOf, strandsOf} from 'tuft-three'

const cloth = new THREE.Mesh(new THREE.PlaneGeometry(.9, .6), new THREE.MeshStandardMaterial({color: '#3c3532'}))
cloth.rotation.x = -Math.PI / 2
scene.add(cloth)

// The yarn on the label, a stitch every 3.2 mm, cut 13 mm tall.
const pile = pileOf({yarn: 'red-heart-super-saver', stitch: .0032, mm: 13})
const rug = addStrands(scene, {
  ...strandsOf(pile),
  surface: cloth,
  color: tuft => Math.floor(tuft.p[0] / .1) % 2 ? '#a8392c' : '#e9dcc0'
})
```

Render as you always do. The strands look after themselves. `rug.dispose()` takes them away.

## Carpet a whole room

```js
import {addCarpet} from 'tuft-three'

const carpet = addCarpet(scene, {surface: floor, color: '#8f9a80', colliders: [sofaLeg, tableLeg, ball]})
await carpet.ready // before a still or a recording
```

Use an existing level, upward-facing mesh for `floor`. Alcoves and holes work without UVs. Pass a colour or a function such as `(x, y) => '#…'` for a continuous pattern, in metres from the centre of the floor bounds. The 14 m² room below has 1,557,778 simulated tufts.

A floor over two million tufts gets a wider stitch of thicker yarn, so it still runs. `carpet.notes` says when.

![A furnished room carpeted wall to wall with the Grid pattern](https://raw.githubusercontent.com/britonbaker/tuft-three/main/images/room.jpg)

In [the room example](https://github.com/britonbaker/tuft-three/blob/main/examples/room.mjs), choose **Ball**, adjust **Ball weight** and then choose **Roll ball**. Try the same weight on Grid and Shag. Choose **Yarn** to see individual cut ends. Drag to orbit, scroll or pinch to zoom, and drag the ball to move it.

### How much should the ball sink?

For a scripted sphere on a level floor, `pile.sphereSink({kg, radius})` estimates the indentation in millimetres. It balances the ball’s weight against the yarn's pressure over the curved contact area. This static estimate assumes an even pile and stops at the sphere’s equator. Your app controls the pose. If a physics engine supplies it, use that pose directly.

```js
import {pileOf} from 'tuft-three'

// A 420 g ball on the 15 mm Grid cut, in a scene measured in metres.
const pile = pileOf({yarn: 'red-heart-super-saver', stitch: .003, mm: 15})
const radius = .09
const sink = pile.sphereSink({kg: .42, radius})
// addCarpet places the backing 0.8 mm above the floor.
ball.position.y = floorY + .0008 + (pile.mm - sink) / 1000 + radius
```

Pass the mesh in `colliders: [ball]`. Rotate it as it rolls. For travel along world X on a flat floor, turn it around world Z by `-dx / radius` radians. Tuft uses the surface velocity at contact, so a sliding sphere drags the yarn more than a rolling one. See [the rug example](https://github.com/britonbaker/tuft-three/blob/main/examples/rug.mjs) for a curved path and [the weight control](https://github.com/britonbaker/tuft-three/blob/main/examples/ball-load.mjs) for two different materials.

### Let the carpet read the scene

For the softer cut in the Grid example, spread `naturalPile()` into an `addCarpet` or `addStrands` call. Its 15 mm height, 3 mm stitch and amount of curl are visual choices. The yarn specifies how many plies twist around each leg. They open and lean together at the cut. Change yarn or dimensions with `naturalPile({yarn: 'reflect-wool', mm: 14, stitch: .0032})`.

For an existing three.js scene, use a WebGPU renderer, add your lights and furniture, then choose the lighting you want.

```js
import {addCarpet, naturalPile} from 'tuft-three'

const carpet = addCarpet(scene, {
  surface: floor,
  ...naturalPile(),
  color: '#7795b2',
  colliders: [ball],
  lighting: 'auto'
})
await carpet.ready
```

Keep your render loop. By default `lighting: 'scene'` uses the existing lights and shadows. Opting into `'auto'` gives the carpet local shade, directional highlights and softer detail at a distance. It leaves the lights, camera, exposure, other materials and post-processing alone. It needs some light in the scene.

- Set `carpet.lighting.strength` from 0 to 1 to compare the two looks live. The controls exist only in auto mode.
- `carpet.lighting.bounce` controls diffuse light returning from objects onto yarn. The default is 0.6 on a scale from 0 to 1. Set it to 0 to keep the contact shadows alone, or if your renderer already supplies this light. It follows the overall Auto strength.
- Fixed, opaque meshes shade the carpet. Each refresh samples 32 directions on a shared grid of up to 289 × 289 points. Contact shade fades out 1.6 m above the pile. In an enclosed room, a coarser grid samples 128 directions for daylight through openings. Unlit panels that cast no shadows pass this daylight. Transparent, skinned, instanced, batched and morphing meshes are skipped. Check `carpet.notes` for meshes beyond the 200,000 triangle budget.
- Call `carpet.lighting.refresh()` after adding, moving or removing fixed objects. Leave moving spheres and boxes in `colliders` for live pressure and shade. The main light direction updates automatically. A dominant directional light without an active shadow map gets an approximate shadow on the yarn.
- If a scene has a dominant sun and lacks fill, Auto estimates a little reflected light from that sun. Existing ambient or hemisphere lighting reduces this contribution. An active environment or light probe replaces it. Custom floor light maps stay on the original mesh.
- Use either auto lighting or a custom `room` callback on one carpet. Call `carpet.dispose()` on removal. Tuft adds its own backing and strands and chains the scene's render callback until the last user is removed.

Try [the playroom](https://github.com/britonbaker/tuft-three/blob/main/examples/lighting.mjs). Choose **Ball**, toggle **Bounce**, then roll the ball or reverse the sun. Slide between **Scene only** and **Auto** for the whole carpet treatment. The example uses standard three.js materials, a directional light and a hemisphere light.

### How object colour reaches the yarn

Each sample of the fixed scene retains the first opaque face it sees, its paint and which way it faces. Moving spheres and oriented boxes use the same world-space shapes as the pressure simulation. Light returns to fibres that face the object, tinted by both the paint and the dye. It fades out within 32 cm. The response uses the scene's direct lights and diffuse fill, so an unlit scene stays dark. No full-frame effect is required.

This is a local approximation. Lighting and shadowing are evaluated at the yarn. The model estimates the average direction of nearby faces and reads the base material colour, reduced for metals. It also averages readable RGBA8 data textures in linear light. It does not sample arbitrary shaders, image maps, or mirror reflections. Multi-material static meshes use geometry groups. For live tint use a single opaque material on a collider mesh in the scene. Plain collider shapes have no colour of their own. Repaint a fixed object and call `carpet.lighting.refresh()`. A moving collider's paint updates on the next draw.

### Optional camera pass

The **Lens** button in the playroom uses [a separate import](https://github.com/britonbaker/tuft-three/blob/main/src/camera.mjs). It affects the whole frame. If you already have post-processing, you can keep it and use the carpet on its own.

```js
import {tuftCamera} from 'tuft-three/camera'

// Create once after carpet.ready. Both target and carpet are optional.
const lens = tuftCamera(renderer, scene, camera, {target: controls.target, carpet})
// Inside your frame loop, use this in place of renderer.render(scene, camera).
lens.render()
// When removing the scene, call lens.dispose() and carpet.dispose().
```

The lens uses depth and motion to smooth fine strands and trace short contact shadows. It needs a perspective camera with standard depth. A world-space `Vector3` target adds depth of field. Passing a finished carpet adds an approximation of colour reflected onto nearby objects. That samples the original dye once, so recreate the lens after replacing the carpet. Pass `unit` if your scene uses units other than metres and the lens has no carpet to read it from.

### How the furnished room is lit

The example supplies its own [window, sky and reflected light](https://github.com/britonbaker/tuft-three/blob/main/examples/daylight.mjs). The ball and furniture cast shadows, and the yarn picks up the window at each shading point. The lens follows the orbit target. The fixed furniture is already in the four-bounce lighting, so **Bounce** in the baked room controls only the moving ball. In Auto it controls all local object colour.

Try `/examples/room.html?lighting=auto` to compare. The carpet uses only the package lighting in that view. The furniture, sun, camera and lamp stay the same.

The example includes a small [daylight map](https://github.com/britonbaker/tuft-three/blob/main/examples/daylight.bin) for the fixed furniture and floor. The [baker](https://github.com/britonbaker/tuft-three/blob/main/scripts/bake-room.mjs) traces sky visibility and four diffuse bounces with an average floor colour. Changing yarn, moving the ball or moving the camera works live. After moving fixed furniture or changing the window or sun in [furniture.mjs](https://github.com/britonbaker/tuft-three/blob/main/examples/furniture.mjs), run `node scripts/bake-room.mjs` and then `npm run build`. Keep `daylight.bin` beside `room.js` when hosting the example. Your own scene only needs a bake if you choose to make one.

## Run the examples

Use Node 22 or later and a browser with WebGPU. Tuft requires a WebGPU adapter. The WebGL fallback is unsupported.

```sh
git clone https://github.com/britonbaker/tuft-three.git
cd tuft-three
npm ci
npm start
```

Then open [the gallery](http://localhost:8080). To run the tests, use `npm test` for unit, yarn and TypeScript checks and `npm run test:gpu` for the examples in desktop Chrome.

![Four examples: a rug with a ball on it, a half tufted cloth, a ball of fur, a head with locs](https://raw.githubusercontent.com/britonbaker/tuft-three/main/images/examples.jpg)

| Page | What it shows | Code |
|---|---|---|
| `/` | Thirteen carpets on balls. Drag to turn, click to come close, slide to change their size | [demo](https://github.com/britonbaker/tuft-three/tree/main/demo) |
| `/examples/room.html` | An L-shaped room with Grid, Squares, steel-blue wool, plain wool or shag | [room.mjs](https://github.com/britonbaker/tuft-three/blob/main/examples/room.mjs) |
| `/examples/lighting.html` | Compare a standard scene with automatic carpet lighting and the optional lens | [lighting.mjs](https://github.com/britonbaker/tuft-three/blob/main/examples/lighting.mjs) |
| `/examples/rug.html` | A rug from a real yarn, pressed by a ball | [rug.mjs](https://github.com/britonbaker/tuft-three/blob/main/examples/rug.mjs) |
| `/examples/tuft.html` | Tuft your own: strands added one by one, in any colour | [tuft.mjs](https://github.com/britonbaker/tuft-three/blob/main/examples/tuft.mjs) |
| `/examples/braids.html` | Braids, twists and locs on a parted scalp | [braids.mjs](https://github.com/britonbaker/tuft-three/blob/main/examples/braids.mjs) |
| `/examples/fur.html` | Fur on something that moves | [fur.mjs](https://github.com/britonbaker/tuft-three/blob/main/examples/fur.mjs) |

## What makes it different

- **Yarn structure.** Each cord has plies that wind round each other, fibres along them, loose fuzz and a cut end that opens. The `fur` and `hair` presets draw individual hairs.
- **Real yarn in.** Give the yarn, the stitch and the height. How thick, how full and how firm all follow. The firmness is checked against [19 measured carpets](https://github.com/britonbaker/tuft-three/blob/main/test/spec.mjs).
- **Near and far.** The graphics card picks for each strand how finely to draw it, from single fibres down to a few triangles.
- **It moves.** Strands bend, press down under things and push each other apart. A firm pile stays put. Long loose ones swing.

## Pick what fits

| You want | Do this |
|---|---|
| A cut pile rug | `...strandsOf(pileOf({yarn, stitch, mm}))` |
| A fuller hand-tufted cut with curled tips | `...naturalPile()` |
| Carpet from wall to wall | `addCarpet(scene, {surface: floor, color})` |
| Shag | `{preset: 'shag'}` |
| Braids, twists or locs | `{preset: 'braids'}`, `'twists'`, `'locs'` or `'chunky'` |
| Fur or loose hair | `{preset: 'fur'}` or `'hair'` |
| Things that press on it | `colliders: [mesh, …]` |
| To add strands one by one | `cuts: 'none'`, then `keep(i, 1)` and `tint(i, color)` |
| Hair in parted sections | `partScalp()`, then `roots`. See [bust.mjs](https://github.com/britonbaker/tuft-three/blob/main/examples/head/bust.mjs) |

Yarns: `Object.keys(yarns)`. Or describe your own: `{fibre: 'wool', tex: 450, plies: 2, tpi: 5, pack: .3}`.

## Options

Lengths are in metres. If your scene is not, set `unit` to how many of its units make a metre.

| Option | |
|---|---|
| `surface` | The mesh to grow on. Rows need uv coordinates |
| `color` | A colour, or a function of the root: `{p, n, uv}` |
| `length`, `radius`, `segments` | One strand |
| `spacing` or `density` | How far apart, or how many a square metre |
| `where` | A function of the root. False leaves it bare |
| `comb`, `shape` | Functions of the root: which way it lies, and its own `{length, lay, stiffness}` |
| `stiffness`, `gravity`, `inertia` | How it moves. `inertia: 0` moves it as one piece with its surface |
| `colliders`, `floor` | Up to 16 spheres, 32 boxes and 2 baked fields (`strandField`), and a height to stay above |
| `form` | The look of the cord: `plies`, `twist`, `fuzz`, `tip` and more, in [rope-styles.mjs](https://github.com/britonbaker/tuft-three/blob/main/src/rope-styles.mjs) |

A sphere or box mesh collides as itself. Any other mesh collides as the box around it.

## What it costs

Sample runs in Chrome on Windows with an RTX 3080 Ti at 1280 by 800, capped at 120 fps. Frame rates vary with the camera and other GPU work.

| | Strands | Frames a second |
|---|---|---|
| The rug | 52,677 | 120 |
| Fur ball | 39,970 | 120 |
| Head with braids, and its fine hair | 179 and 43,627 | 120 |
| The room with window light, Grid | 1,557,778 | 48 |
| The playroom with automatic lighting, lens off | about 810,000 | 27 |
| The page of thirteen balls | about 498,000 | 120 |

The balls manage it by drawing about one a frame and turning its picture in between ([wall.mjs](https://github.com/britonbaker/tuft-three/blob/main/demo/wall.mjs)).

## Not there yet

- A whole carpeted room needs a good graphics card and about a gigabyte of its memory. Lower `most` for others: `addCarpet(scene, {surface, most: 4e5})`.
- `addCarpet` is for level floors that stay put. For stairs use `addStrands`.
- Its tufts take shadows but throw none, which keeps it fast. `shadows: true` turns them on.
- Only tested in Chrome on Windows, on one graphics card. No phones yet.
- Hair is braided, twisted or loose. No cornrows.
- Braided rugs shimmer a little as they turn.
- Fur throws no shadow of its own.

## Licence

[MIT](https://github.com/britonbaker/tuft-three/blob/main/LICENSE). The demo also carries a head by Google, a font, a map and public domain carpets, each under [its own terms](https://github.com/britonbaker/tuft-three/blob/main/THIRD-PARTY-LICENSES.txt).

Add it with your coding agent: point it at [AGENTS.md](https://github.com/britonbaker/tuft-three/blob/main/AGENTS.md).
