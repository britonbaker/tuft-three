import type {PerspectiveCamera, Scene, Vector3, WebGPURenderer} from 'three/webgpu'
import type {Carpet} from './index.mjs'

export interface CameraOptions {
  /** World-space focus target. Omit for a sharp image. */
  target?: Vector3
  /** A finished carpet adds reflected dye to nearby objects. Await carpet.ready first. */
  carpet?: Carpet
  /** Scene units per metre. Defaults to the carpet's unit, or 1. */
  unit?: number
  /** A value from 0 to 1. Off by default. */
  vignette?: number
}
/** Optional whole-frame pass. Use render() in the existing draw loop. */
export function tuftCamera(renderer: WebGPURenderer, scene: Scene, camera: PerspectiveCamera,
  options?: CameraOptions): {render(): void, dispose(): void}
