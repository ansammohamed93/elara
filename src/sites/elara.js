// elara is one consumer of the shared hero: cool lavender and pale pink in the air,
// a deep aubergine mass, and skin drawn as a stack of luminous layers.
import { definePalette } from "../hero/palette.js";
import { createLightSkin } from "../three/lightSkin.js";

export const elaraPalette = definePalette({
  line: "#ffffff",
  lineDim: "#e6dcef",
  face: "#1d1024",
  faceRim: "#1d1024",
  warm: "#d9c2e8",
  warmHot: "#f3e8f6",
  water: "#c9b4dd",
  skyBase: "#ece0f2",
  skyBand: "#fdf7fd",
  glow: "#f2e2f0",
  glowDir: [-1.0, 0.06, -0.3],
  glowPower: 0.12,
  skySideFloor: 1.0,
  hazeNear: 22,
  hazeFar: 44,
  hazeFloor: 0.8,
  groundNear: "#ffffff",
  groundFar: "#ffffff",
  groundLightSide: 0.0,
  shadowColor: [0.16, 0.1, 0.2],
  shadowAlpha: 0.32,
  gridColor: "#ffffff",
  gridOpacity: 0,
  clear: "#e7d9ef",
  exposure: 1.0,
  bloom: { strength: 0.04, radius: 0.1, threshold: 1.0 },
  grade: { vignette: 0.025, grain: 0.005 },
});

export const elaraShots = [
  { p: 0.0, r: 6.4, elev: 0.1, az: 0.14, tx: 0.9, ty: 0.9 },
  { p: 0.45, r: 6.0, elev: 0.04, az: 0.3, tx: 0.9, ty: 0.9 },
  { p: 1.0, r: 5.6, elev: 0.3, az: 0.5, tx: 1.0, ty: 1.1 },
];

export const elaraSite = {
  id: "elara",
  palette: elaraPalette,
  shots: elaraShots,
  createObject: createLightSkin,
  introTo: 0.94,
  introSeconds: 2.6,
  narrowRadius: 1.95,
  narrowTargetY: 2.35,
  narrowRadiusLtr: 2.05,
  narrowTargetYLtr: 2.9,
};

export const elaraPaletteDark = definePalette({
  line: "#ffffff",
  lineDim: "#cbb6dd",
  face: "#0b0410",
  faceRim: "#0b0410",
  warm: "#a98fc6",
  warmHot: "#e8d8f4",
  water: "#8f79ab",
  skyBase: "#3b2649",
  skyBand: "#4a3059",
  glow: "#573a68",
  glowDir: [-1.0, 0.06, -0.3],
  glowPower: 0.3,
  skySideFloor: 0.9,
  hazeNear: 22,
  hazeFar: 44,
  hazeFloor: 0.78,
  groundNear: "#2a1836",
  groundFar: "#382146",
  groundLightSide: 0.28,
  shadowColor: [0.02, 0.01, 0.03],
  shadowAlpha: 0.5,
  gridColor: "#ffffff",
  gridOpacity: 0,
  clear: "#3b2649",
  exposure: 1.0,
  bloom: { strength: 0.1, radius: 0.12, threshold: 1.0 },
  grade: { vignette: 0.08, grain: 0.006 },
});

export const elaraSiteDark = { ...elaraSite, palette: elaraPaletteDark };
