export const SCENE_CONFIG = {
  modelPath: "/models/zahra-head.glb",
  camera: {
    fov: 34,
    near: 0.5,
    far: 220,
    z: 42,
  },
  renderer: {
    maxDpr: 1.5,
    mobileMaxDpr: 1.25,
    toneMappingExposure: 0.96,
  },
  // Unified damping rates so the head lid, 4 emerging worlds, and section travel stay in lockstep.
  choreography: {
    lidDamping: 2.2,
    emergeDamping: 2.1,
    pieceTravelDamping: 2.35,
    staggerStep: 0.09,
    staggerSpan: 0.73,
    lidOpenRange: [0.04, 0.34] as const,
    lidCloseRange: [0.82, 0.98] as const,
    emergeRange: [0.14, 0.68] as const,
  },
  intro: {
    prewarmCapMs: 4500,
    dissolveDurationSec: 0.68,
  },
} as const;
