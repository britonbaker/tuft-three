/** Measurements use metres unless a field says otherwise. */
import type {Box3, Camera, ColorRepresentation, Data3DTexture, Group, Matrix4, Mesh,
  Object3D, Quaternion, Scene, Vector3, WebGPURenderer} from 'three/webgpu'

type XYZ = [number, number, number]
type Position = XYZ | Vector3
export type FibreName = 'acrylic' | 'wool' | 'cotton' | 'nylon' | 'polyester'
export interface Fibre {
  um: number
  density: number
  modulus: number
  open: number
  dtex?: number
  name?: string
  crimp?: number
  shape?: string
  springs?: number | null
}
export const fibres: Readonly<Record<FibreName, Fibre>>
export type YarnName = 'red-heart-super-saver' | 'tuft-supplies-acrylic' | 'reflect-wool'
  | 'reflect-eco-cotton' | 'maysville-8-4' | 'lab-wool-4nm'
export interface YarnSpec {
  name?: string
  fibre: FibreName | Fibre
  /** Grams per kilometre. */
  tex: number
  plies: number
  tpi: number
  pack: number
  from?: string
}
export const yarns: Readonly<Record<YarnName, YarnSpec>>
export type Yarn = YarnName | YarnSpec
export function yarnOf(yarn: Yarn): YarnSpec & {fibre: Fibre, fibres: number, solid: number, mm: number}
export interface PileSpec {
  yarn: Yarn
  /** Uncompressed cut height, in millimetres. */
  mm: number
  /** Stitch spacing along a row, in metres. */
  stitch?: number
  row?: number
  tufts?: number
  strands?: number
  cut?: boolean
  wear?: number
  apart?: boolean
}
export interface Pile extends PileSpec {
  yarn: ReturnType<typeof yarnOf>
  tufts: number
  legs: number
  grams: number
  wear: number
  cut: boolean
  strands: number
  apart: boolean
  covered: number
  filled: number
  fibresPerCm2: number
  hold: number
  firmness: number
  height(kPa: number): number
  sink(kPa: number): number
  thickness(kPa: number): number
  under(footprint: {kg: number, cm2: number}): number
  /** Static indentation in millimetres. Radius in metres. Stops at the equator. */
  sphereSink(ball: {kg: number, radius: number}): number
}
export function pileOf(spec: PileSpec & ({stitch: number} | {tufts: number})): Pile
export interface CutPile {
  preset: 'plush'
  length: number
  spacing: number
  across?: number
  abreast?: number
  legs: 1 | 2
  radius: number
  touch: false
  pressure: number
  gravity: number
  lift: number
  clump: number
  vary: number
  shade: number
  form: {plies: number, tpi: number, tip: number, gpu: Record<string, unknown>, [key: string]: unknown}
}
export function strandsOf(pile: Pile): CutPile
/** The Grid cut. Defaults to 15 mm high, with a 3 mm stitch. */
export function naturalPile(options?: Partial<Pick<PileSpec, 'yarn' | 'mm' | 'stitch'>>): CutPile & {
  lean: number, wander: number, curl: number, curlLength: number, girth: number
}

export interface StrandField {
  type: 'field'
  object: Object3D
  texture: Data3DTexture
  unit: Matrix4
  dispose(): void
}
export function strandField(object: Object3D, distance: (x: number, y: number, z: number) => number,
  box: Box3, cells?: number): StrandField
/** Visible meshes can also reflect their material colour. Plain shapes only press and shade. */
export type Collider = Mesh | StrandField
  | {type: 'sphere', center: Position, radius: number, quaternion?: Quaternion}
  | ({type: 'box', center: Position, quaternion?: Quaternion, round?: number} & ({size: Position} | {half: XYZ}))
export type Preset = 'plush' | 'shag' | 'locs' | 'braids' | 'twists' | 'chunky' | 'fur' | 'hair'
export const strandPresets: Readonly<Record<Preset, Readonly<Partial<StrandOptions>>>>
export interface Root {
  p: XYZ
  n: XYZ
  uv: [number, number] | null
  tan: XYZ
  side: number
  from?: number
  stitch?: [number, number]
}
export interface Shape {
  length?: number
  stiffness?: number
  lay?: number
  bare?: number
  path?: (last: Vector3, along: number, step: number) => [number, number, number, number?] | null
}
export interface GroomPasses {
  vacuum?: number | boolean | {amount?: number, width?: number, angle?: number, wander?: number}
  traffic?: number | boolean | {amount?: number, width?: number, across?: number, map?: unknown}
  wear?: number | boolean | {amount?: number, scale?: number, dirt?: number, fade?: number}
}
export interface StrandOptions extends GroomPasses {
  surface: Mesh
  /** Scene units per metre. Use 100 for centimetres. */
  unit?: number
  preset?: Preset
  color?: ColorRepresentation | ((root: Root, index: number) => ColorRepresentation)
  colliders?: Collider[]
  floor?: number | null
  length?: number
  radius?: number
  segments?: number
  spacing?: number
  across?: number
  abreast?: number
  density?: number
  count?: number
  legs?: 1 | 2
  maxStrands?: number
  seed?: number
  lot?: number
  roots?: (Position | (Pick<Root, 'p' | 'n'> & Partial<Root>))[]
  lines?: Position[] | (() => Position[])
  where?: (root: Root, index: number) => boolean
  shape?: (root: Root, index: number) => Shape | undefined
  comb?: 'down' | 'random' | Position | ((root: Root) => XYZ)
  form?: Record<string, unknown>
  look?: 'rope' | 'hair'
  style?: 'pile' | 'loc' | 'braid' | 'twist' | 'chunky' | 'yarn'
  layout?: 'rows' | 'scatter'
  fibre?: 'wool' | 'acrylic' | 'cotton'
  cuts?: boolean | 'none'
  curl?: number
  curlLength?: number
  curlTurns?: number
  clump?: number
  clumpSize?: number
  lean?: number
  wander?: number
  girth?: number
  vary?: number
  shade?: number
  stiffness?: number
  damping?: number
  inertia?: number
  gravity?: number
  pressure?: number
  friction?: number
  memory?: number
  root?: number
  rootShade?: number
  drag?: number
  contact?: number
  contactWidth?: number
  crowd?: number
  ftl?: number
  sleep?: number
  thinLayer?: number
  through?: number
  specular?: number
  thick?: number
  firm?: number
  inner?: number
  push?: number
  rubs?: number
  brake?: number
  still?: number
  solves?: number
  limp?: number
  thread?: ColorRepresentation
  beads?: number
  voxels?: number
  voxel?: number
  lift?: number
  touch?: boolean
  collide?: boolean
  rod?: boolean
  shadows?: boolean
  lod?: boolean
  auto?: boolean
  rate?: number
  steps?: number
  coverage?: 'noise' | 'samples'
  grown?: GrownStrands
  room?: (material: Mesh['material']) => object
}
export interface GrownStrands {
  N: number
  rest: Float32Array
  aux: Float32Array
  widths: Float32Array
  roots: Float32Array
  from: Int32Array
  longest: number
  reach: number
  bound: number[]
  sphere: number[]
  level: number
}
export function grownElsewhere(options: StrandOptions): GrownStrands
export interface Strands {
  readonly engine: 'webgpu'
  readonly group: Group
  readonly options: StrandOptions
  readonly roots: (Pick<Root, 'p'> & Partial<Root>)[]
  readonly bounds: Box3
  readonly widths: Float32Array
  readonly passes: GroomPasses
  readonly kept: Float32Array | null
  readonly stats: {strands: number, points: number, segments: number, voxel: number,
    grid: number[], triangles: number, gpuMs: number, steps: number, rho0: number, rest: number, asleep?: boolean}
  visible: boolean
  collide: boolean
  gravity: number
  dt: number | null
  dial(changes?: GroomPasses): this
  update(renderer: WebGPURenderer, camera: Camera, dt?: number): void
  settle(renderer: WebGPURenderer, seconds?: number): void
  keep(index: number, share: number): void
  tint(index: number, color: ColorRepresentation | null): void
  dress(shares: ArrayLike<number>, dyes?: ArrayLike<number>): void
  tread(options: {presses?: object[], soles?: Float32Array, time?: number, [key: string]: unknown}): void
  jolt(time: number | null, hits?: Float32Array | null, stay?: number): boolean
  read(): Promise<Float32Array>
  crowd(): Promise<Float32Array>
  crowding(): Promise<{p50: number, p90: number, p99: number, max: number}>
  dispose(): void
}
export function addStrands(scene: Scene, options: StrandOptions): Strands

export interface CarpetLighting {
  /** 0 uses the existing scene lighting. 1 applies all of Auto. */
  strength: number
  /** Diffuse colour returning from nearby props. Range 0 to 1, default 0.6. */
  bounce: number
  /** Rescan after changing stationary objects or their paint. Colliders update live. */
  refresh(): void
}
interface FloorOptions extends Omit<StrandOptions, 'color' | 'room'> {
  /** A level, upward-facing mesh already placed in the scene. */
  surface: Mesh
  color?: ColorRepresentation | ((x: number, y: number) => ColorRepresentation)
  yarn?: Yarn
  stitch?: number
  mm?: number
  most?: number
  under?: ColorRepresentation
  uneven?: number
}
/** The default is scene. Auto only changes shading on the yarn. */
export type CarpetOptions = FloorOptions & (
  {lighting: 'auto', room?: never} | {lighting?: 'scene', room?: StrandOptions['room']}
)
export interface Carpet {
  readonly tiles: Strands[]
  readonly cloth: Mesh
  readonly notes: string[]
  readonly area: number
  readonly strands: number
  readonly complete: boolean
  readonly ready: Promise<this>
  readonly lighting: CarpetLighting | undefined
  visible: boolean
  dispose(): void
}
export interface AutoCarpet extends Carpet {
  readonly lighting: CarpetLighting
}
export function addCarpet(scene: Scene, options: CarpetOptions & {lighting: 'auto', room?: never}): AutoCarpet
export function addCarpet(scene: Scene, options: CarpetOptions): Carpet

export interface ScalpOptions {
  position: ArrayLike<number>
  normal: ArrayLike<number>
  index?: ArrayLike<number>
  hair?: ArrayLike<number>
  level?: number
  edge?: ArrayLike<number>
  size?: number
  count?: number
  kind?: 'brick' | 'free'
  line?: number
  wobble?: number
  part?: boolean | {side?: number, back?: number, wide?: number}
  seed?: number
  metres?: number
  centre?: XYZ
  perCm?: number
}
export function partScalp(options: ScalpOptions): {
  roots: {at: XYZ, dir: XYZ, edge: number, from: XYZ, w: XYZ}[]
  size: number, area: number, centre: XYZ, metres: number
  at(point: XYZ): {root: number, seam: number, far: number, edge: number, cover: number}
  points(): {seam: Float32Array, root: Int32Array, cover: Float32Array}
  picture(size?: number): {data: Uint8Array, size: number}
  uv(points?: ArrayLike<number>): Float32Array
  patch(): {position: Float32Array, normal: Float32Array, edge: Float32Array, uv: Float32Array}
  hairs(options?: {segments?: number, share?: number, thick?: number, frizz?: number, seed?: number}):
    {points: Float32Array, root: Int32Array, count: number, segments: number}
}
