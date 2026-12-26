# Tuft

Rugs, yarn, braids and fur for three.js. Every strand is there, moves, and is lit as fibre. Runs on WebGPU.

![Eight balls covered in carpet: loop, cut, shorn round, cut and loop, shag, a half tufted heart, a map of Central Park and a Louvre carpet](images/orbs.jpg)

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

addCarpet(scene, {surface: floor, color: '#8f9a80', colliders: [sofaLeg, tableLeg, ball]})
```

`floor` is the floor mesh you already have: any flat shape, alcoves and holes included, facing up, with no uv needed. `color` can be a function of the place, `(x, y) => '#…'`, so a pattern runs from wall to wall. The room in the picture below is 14 m² and 1.37 million tufts at their real size.

A floor over two million tufts gets a wider stitch of thicker yarn, so it still runs. `carpet.notes` says when.

![A furnished room carpeted wall to wall with the Grid pattern](images/room.jpg)

## See it

Needs a browser with WebGPU and Node 22 or later.

```
npm install
npm start
```

Then open http://localhost:8080.

![Four examples: a rug with a ball on it, a half tufted cloth, a ball of fur, a head with locs](images/examples.jpg)

| Page | What it shows | Code |
|---|---|---|
| `/` | Thirteen carpets on balls. Drag to turn, click to come close, slide to change their size | [demo](demo) |
| `/examples/room.html` | An L-shaped room, wall to wall: Grid, Squares, plain or shag | [room.mjs](examples/room.mjs) |
| `/examples/rug.html` | A rug from a real yarn, pressed by a ball | [rug.mjs](examples/rug.mjs) |
| `/examples/tuft.html` | Tuft your own: strands added one by one, in any colour | [tuft.mjs](examples/tuft.mjs) |
| `/examples/braids.html` | Braids, twists and locs on a parted scalp | [braids.mjs](examples/braids.mjs) |
| `/examples/fur.html` | Fur on something that moves | [fur.mjs](examples/fur.mjs) |

## What makes it different

- **Yarn, not hair.** A hair system draws thin lines. Here a strand is a cord: it has plies that wind round each other, fibres along them, loose fuzz and a cut end that opens. Hair is there too, as `fur` and `hair`.
- **Real yarn in.** Give the yarn, the stitch and the height. How thick, how full and how firm all follow. The firmness is checked against [19 measured carpets](test/spec.mjs).
- **Near and far.** The graphics card picks for each strand how finely to draw it, from single fibres down to a few triangles.
- **It moves.** Strands bend, press down under things and push each other apart. A firm pile stays put. Long loose ones swing.

## Pick what fits

| You want | Do this |
|---|---|
| A cut pile rug | `...strandsOf(pileOf({yarn, stitch, mm}))` |
| Carpet from wall to wall | `addCarpet(scene, {surface: floor, color})` |
| Shag | `{preset: 'shag'}` |
| Braids, twists or locs | `{preset: 'braids'}`, `'twists'`, `'locs'` or `'chunky'` |
| Fur or loose hair | `{preset: 'fur'}` or `'hair'` |
| Things that press on it | `colliders: [mesh, …]` |
| To add strands one by one | `cuts: 'none'`, then `keep(i, 1)` and `tint(i, color)` |
| Hair in parted sections | `partScalp()`, then `roots`. See [bust.mjs](examples/head/bust.mjs) |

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
| `form` | The look of the cord: `plies`, `twist`, `fuzz`, `tip` and more, in [rope-styles.mjs](src/rope-styles.mjs) |

A sphere or box mesh collides as itself. Any other mesh collides as the box around it.

## What it costs

Measured on an RTX 3080 Ti, 1280 by 800, screen capped at 120.

| | Strands | Frames a second |
|---|---|---|
| The rug | 52,677 | 120 |
| Fur ball | 39,970 | 120 |
| Head with braids, and its fine hair | 179 and 43,627 | 120 |
| The room, wall to wall | 1,370,334 | 64 |
| The page of thirteen balls | about 498,000 | 120 |

The balls manage it by drawing about one a frame and turning its picture in between ([wall.mjs](demo/wall.mjs)).

## Not there yet

- A whole carpeted room needs a good graphics card and about a gigabyte of its memory. Lower `most` for others: `addCarpet(scene, {surface, most: 4e5})`.
- `addCarpet` is for level floors that stay put. For stairs use `addStrands`.
- Its tufts take shadows but throw none, which keeps it fast. `shadows: true` turns them on.
- Only tested in Chrome on Windows, on one graphics card. No phones yet.
- Hair is braided, twisted or loose. No cornrows.
- Braided rugs shimmer a little as they turn.
- Fur throws no shadow of its own.

## Licence

[MIT](LICENSE). The demo also carries a head by Google, a font, a map and public domain carpets, each under [its own terms](THIRD-PARTY-LICENSES.txt).

Add it with your coding agent: point it at [AGENTS.md](AGENTS.md).
