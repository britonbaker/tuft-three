# Add Tuft to a three.js scene

Instructions for a coding agent. Tuft grows strands (rug pile, yarn, braids, locs, fur) on a mesh.

## Check first

- three.js 0.188, drawn with `THREE.WebGPURenderer` from `three/webgpu`. It does not work with `WebGLRenderer`, nor with WebGPURenderer's WebGL fallback. Await `navigator.gpu?.requestAdapter()` and show something else if it gives nothing.
- The scene is in metres, or you know how many units make a metre. Pass that as `unit`.
- The surface has uv coordinates if you want rows (any pile). A bent surface needs them in proportion to length.

## Do

1. Add the mesh to the scene, placed and sized, before you call `addStrands(scene, {surface, ...})`.
2. Use `...naturalPile()` for the room's full, softly curled cut. Use `...strandsOf(pileOf({yarn, stitch, mm}))` to start from a yarn specification. `stitch` is in metres, `mm` in millimetres.
3. For a floor from wall to wall use `addCarpet(scene, {surface: floor, color, colliders})`. It needs a level mesh that faces up, no uv, and lays itself a patch at a time: `await carpet.ready` before a screenshot.
4. Pass meshes that should press on it as `colliders`. A sphere should turn as it rolls. If an existing physics engine supplies the pose, keep using it. For a scripted ball, `pile.sphereSink({kg, radius})` estimates the dent in millimetres with a radius in metres. Rotate the ball about the cross product of the floor normal and travel direction by distance divided by radius.
5. Call `dispose()` on what it returned when you remove the mesh.

## Keep the host scene intact

- Leave the application's lights, camera, tone mapping, exposure, materials, shadows, renderer and post-processing as you found them. Do not install a render loop or import the demo room.
- Keep the default `lighting: 'scene'` unless the user wants local lighting on the carpet. For that effect use `addCarpet(scene, {surface: floor, ...naturalPile(), lighting: 'auto', colliders: [ball]})`. Supply only objects already in the app. Omit `colliders` if none should press the rug.
- Give the user a comparison with the same camera and light using `carpet.lighting.strength = 0` and `1`. After rearranging fixed objects, call `carpet.lighting.refresh()`. Keep moving objects in the collider list. The scene still needs light.
- For light reflected from props onto the pile, start at Auto's default `carpet.lighting.bounce = 0.6`. Compare with 0 at the same overall strength. Use 0 if the host already computes this bounce. Repainted or replaced stationary surfaces need a refresh. A live collider reads its mesh's base paint on every draw.
- The camera pass changes the whole picture. Only add it when the user wants that. Import `tuftCamera` from `tuft-three/camera`, use standard perspective depth, and create it once after `await carpet.ready`. Pass `{target: controls.target}` for focus or `{carpet}` for reflected dye, or both. Use `lens.render()` for the existing loop's draw call and dispose the lens on teardown.
- Check the room, a close-up and an object pressing down on the pile. Confirm cleanup restores existing scene hooks and preserves the host's rendering settings.

## Mind

- A small shadow camera helps resolve millimetres in a new demo. Tuning an existing scene's shadow camera affects the entire scene.
- The rows a rug has are area / stitch². 0.9 by 0.6 m at 3.2 mm is 53,000 tufts. Over 400,000 strands `addStrands` throws: use `addCarpet`.
- Growing a big rug takes the main thread a moment. `grownElsewhere(options)` does it in a worker: pass what it returns back as `grown`, with the same options.
- `read()`, `crowd()` and `crowding()` return promises.
- A bad option throws a sentence that says what to use. Read it before you change anything else.

## Work on this repo

`npm start` serves the demo and examples. `npm test` runs without a graphics card. `npm run test:gpu` opens every page in Chrome and looks for errors. Do not write sizes into shader text: put them in `ropeSet` (src/gpu/rope-wgsl.mjs), or every rug compiles a shader of its own.
