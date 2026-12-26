# Add Tuft to a three.js scene

Instructions for a coding agent. Tuft grows strands (rug pile, yarn, braids, locs, fur) on a mesh.

## Check first

- three.js 0.188, drawn with `THREE.WebGPURenderer` from `three/webgpu`. It does not work with `WebGLRenderer`, nor with WebGPURenderer's WebGL fallback. Await `navigator.gpu?.requestAdapter()` and show something else if it gives nothing.
- The scene is in metres, or you know how many units make a metre. Pass that as `unit`.
- The surface has uv coordinates if you want rows (any pile). A bent surface needs them in proportion to length.

## Do

1. Add the mesh to the scene, placed and sized, before you call `addStrands(scene, {surface, ...})`.
2. For a rug use `...strandsOf(pileOf({yarn, stitch, mm}))`. `stitch` is metres, `mm` is millimetres. For anything else use a `preset`.
3. For a floor from wall to wall use `addCarpet(scene, {surface: floor, color, colliders})`. It needs a level mesh that faces up, no uv, and lays itself a patch at a time: `await carpet.ready` before a screenshot.
4. Pass meshes that should press on it as `colliders`. Move them as you like, the strands follow.
5. Call `dispose()` on what it returned when you remove the mesh.

## Mind

- Strands are millimetres thick. Set the shadow camera tight round them, with `bias` near -.0003 and `normalBias` near .0012.
- The rows a rug has are area / stitch². 0.9 by 0.6 m at 3.2 mm is 53,000 tufts. Over 400,000 strands `addStrands` throws: use `addCarpet`.
- Growing a big rug takes the main thread a moment. `grownElsewhere(options)` does it in a worker: pass what it returns back as `grown`, with the same options.
- `read()`, `crowd()` and `crowding()` return promises.
- A bad option throws a sentence that says what to use. Read it before you change anything else.

## Work on this repo

`npm start` serves the demo and examples. `npm test` runs without a graphics card. `npm run test:gpu` opens every page in Chrome and looks for errors. Do not write sizes into shader text: put them in `ropeSet` (src/gpu/rope-wgsl.mjs), or every rug compiles a shader of its own.
