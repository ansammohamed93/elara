// elara's object: a section through skin. A thick slab, wide and low, with the
// papillae boundary as the loudest line in the frame, a thin epidermis above it, and
// collagen bundles below it. One mass, one contour, everything else drawn inside.

import {
  Group,
  Mesh,
  Shape,
  ExtrudeGeometry,
  LineSegments,
  BufferGeometry,
  Float32BufferAttribute,
  PlaneGeometry,
  ShaderMaterial,
  Color,
  DoubleSide,
} from "three";
import { inkLine, inkFill, INK } from "./ink.js";

const DEPTH = 0.62;
const TOP = 0.78;
const BOT = -0.78;
const HALF = 2.05;

// The slab: a long top edge with a shallow crown, a flatter base, and rounded ends.
function slabShape() {
  const s = new Shape();
  // the shape starts on the top edge, not at the left corner, so the closed contour
  // has no kink where the pen lifts
  s.moveTo(-HALF + 0.62, TOP);
  s.quadraticCurveTo(-0.6, TOP + 0.13, 0.7, TOP + 0.05);
  s.quadraticCurveTo(HALF - 0.5, TOP - 0.02, HALF - 0.2, TOP - 0.2);
  s.quadraticCurveTo(HALF + 0.02, TOP - 0.44, HALF - 0.06, 0.1);
  s.quadraticCurveTo(HALF - 0.12, BOT + 0.24, HALF - 0.46, BOT + 0.08);
  s.quadraticCurveTo(0.4, BOT - 0.12, -0.7, BOT - 0.06);
  s.quadraticCurveTo(-HALF + 0.42, BOT + 0.02, -HALF + 0.24, BOT + 0.24);
  s.quadraticCurveTo(-HALF + 0.02, BOT + 0.58, -HALF + 0.03, 0.1);
  s.quadraticCurveTo(-HALF + 0.05, TOP - 0.16, -HALF + 0.62, TOP);
  s.closePath();
  return s;
}

function insidePoly(poly, x, y) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i, i += 1) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// The papillae: the boundary between epidermis and dermis, with finger-like
// projections. It is drawn as one line, and it is the loudest thing on the object.
function papillaeLine(x0, x1) {
  // one rounded projection at a time: a raised-cosine arch per finger, separated by
  // a narrow cleft at the base, with the widths and heights varied so it reads as
  // tissue rather than a repeating wave
  const pts = [];
  let x = x0;
  let i = 0;
  while (x < x1 - 0.02) {
    const w = 0.1 + 0.13 * Math.abs(Math.sin(i * 1.31 + 0.3)) + 0.03 * Math.abs(Math.sin(i * 0.47));
    const h = 0.07 + 0.11 * Math.abs(Math.sin(i * 2.11 + 1.1));
    const steps = 8;
    for (let k = 0; k <= steps; k += 1) {
      const t = k / steps;
      const arch = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
      pts.push([Math.min(x1, x + t * w), 0.52 + h * arch]);
    }
    x += w + 0.032;
    i += 1;
  }
  return pts;
}

export function createLightSkin() {
  const outer = new Group();
  const body = new Group();
  outer.add(body);

  const shape = slabShape();
  const boundary = shape.getPoints(240);
  const geo = new ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: false,
    curveSegments: 24,
  });
  geo.translate(0, 0, -DEPTH / 2);
  const mesh = new Mesh(geo, inkFill({ opacity: 1 }));
  mesh.renderOrder = 1;
  body.add(mesh);

  const Z = DEPTH / 2 + 0.007;
  const lineMats = [];

  const poly = (runs, { z = Z, spread = 0.3, reveal = 0.06, taper = 0 } = {}) => {
    const P = [];
    const T = [];
    const O = [];
    const F = [];
    const n = Math.max(1, runs.length - 1);
    runs.forEach((pts, li) => {
      const off = reveal + (li / n) * spread;
      const count = pts.length - 1;
      const fadeAt = (t) =>
        taper > 0 ? Math.max(0, Math.min(1, Math.min(t / taper, (1 - t) / taper))) : 1;
      for (let i = 0; i < count; i += 1) {
        const a = pts[i];
        const b = pts[i + 1];
        const t0 = i / count;
        const t1 = (i + 1) / count;
        P.push(a[0], a[1], z, b[0], b[1], z);
        T.push(t0, t1);
        O.push(off, off);
        F.push(fadeAt(t0), fadeAt(t1));
      }
    });
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P, 3));
    g.setAttribute("aT", new Float32BufferAttribute(T, 1));
    g.setAttribute("aOff", new Float32BufferAttribute(O, 1));
    g.setAttribute("aFade", new Float32BufferAttribute(F, 1));
    return g;
  };

  const addLines = (
    runs,
    { color = "#ffffff", opacity = 1, spread = 0.3, z = Z, reveal = 0.06, taper = 0 } = {},
  ) => {
    const mat = inkLine({ color, opacity, head: 0 });
    const seg = new LineSegments(poly(runs, { spread, z, reveal, taper }), mat);
    seg.frustumCulled = false;
    seg.renderOrder = 3;
    body.add(seg);
    lineMats.push(mat);
  };

  // The contour: the slab's edge, walked once.
  // the contour sits on the slab's widest section, the same ring the eye reads as the
  // silhouette, so it lands on the edge instead of floating a couple of pixels above it
  const outlineRuns = [boundary.map((p) => [p.x, p.y])];
  const edgeMat = inkLine({ color: "#ffffff", opacity: 1 });
  edgeMat.depthTest = false;
  const edge = new LineSegments(poly(outlineRuns, { spread: 0, reveal: 0, z: DEPTH / 2 + 0.004 }), edgeMat);
  edge.frustumCulled = false;
  edge.renderOrder = 2;
  body.add(edge);
  lineMats.push(edgeMat);

  // the papillae boundary: the loudest line in the frame
  addLines([papillaeLine(-HALF + 0.46, HALF - 0.4)], { opacity: 1, spread: 0, reveal: 0 });

  // the epidermis: a narrow band whose two lines are offsets of the slab's own top
  // edge, so the band never doubles the contour
  const topEdge = boundary
    .filter((p) => p.y > TOP - 0.26 && Math.abs(p.x) < HALF - 0.3)
    .sort((p, q) => p.x - q.x);
  const bandLine = (d) =>
    topEdge.map((p, i) => {
      const a0 = topEdge[Math.max(0, i - 1)];
      const b0 = topEdge[Math.min(topEdge.length - 1, i + 1)];
      let tx = b0.x - a0.x;
      let ty = b0.y - a0.y;
      const len = Math.hypot(tx, ty) || 1;
      tx /= len;
      ty /= len;
      return [p.x + ty * d, p.y - tx * d];
    });
  addLines([bandLine(0.05), bandLine(0.11)], { opacity: 0.45, spread: 0.12, reveal: 0.1, taper: 0.1 });

  // the dermis: collagen bundles, finer and messier than any contour line, running in
  // groups that cross and fade out rather than spanning the slab
  const fibres = [];
  for (let g = 0; g < 9; g += 1) {
    const u = (g * 0.618) % 1;
    const cx = -HALF + 0.45 + u * 2.45;
    const cy = 0.36 - ((g * 0.37) % 1) * 0.82;
    const ang = -0.36 + ((g * 0.29) % 1) * 0.72;
    const n = 3 + (g % 3);
    for (let j = 0; j < n; j += 1) {
      const w = (j * 0.41 + g * 0.23) % 1;
      const len = 0.55 + w * 0.95;
      const weight = j === 0 ? 0 : w < 0.55 ? 1 : 2;
      const x0 = cx - (len * Math.cos(ang)) * 0.5 + (w - 0.5) * 0.2;
      const y0 = cy + (j - (n - 1) / 2) * 0.042;
      const phase = g * 1.3 + j * 0.7;
      const amp = 0.05 + 0.035 * ((g * 0.17 + j * 0.31) % 1);
      const pts = [];
      for (let i = 0; i <= 16; i += 1) {
        const t = i / 16;
        const x = x0 + t * len * Math.cos(ang);
        const y = y0 + t * len * Math.sin(ang) + amp * Math.sin(t * 3.6 + phase);
        if (Math.abs(x) > HALF - 0.3) break;
        if (!insidePoly(boundary, x, y)) break;
        pts.push([x, y]);
      }
      if (pts.length > 3) fibres.push({ pts, weight });
    }
  }
  // a few shallow crossers, so the field is not all one direction
  for (let c = 0; c < 4; c += 1) {
    const x0 = -HALF + 0.6 + ((c * 0.47) % 1) * 2.2;
    const y0 = 0.18 - ((c * 0.31) % 1) * 0.66;
    const ang = (c % 2 === 0 ? 1 : -1) * (0.2 + 0.05 * c);
    const len = 0.55 + ((c * 0.23) % 1) * 0.35;
    const pts = [];
    for (let i = 0; i <= 14; i += 1) {
      const t = i / 14;
      const x = x0 + t * len * Math.cos(ang);
      const y = y0 + t * len * Math.sin(ang) + 0.03 * Math.sin(t * 4.1 + c);
      if (Math.abs(x) > HALF - 0.3) break;
      if (!insidePoly(boundary, x, y)) break;
      pts.push([x, y]);
    }
    if (pts.length > 3) fibres.push({ pts, weight: c < 2 ? 1 : 2 });
  }
  const byWeight = [0, 1, 2].map((k) => fibres.filter((f) => f.weight === k).map((f) => f.pts));
  addLines(byWeight[0], { opacity: 0.44, spread: 0.08, reveal: 0.12, taper: 0.28 });
  addLines(byWeight[1], { opacity: 0.28, spread: 0.2, reveal: 0.2, taper: 0.26 });
  addLines(byWeight[2], { opacity: 0.17, spread: 0.28, reveal: 0.28, taper: 0.24 });

  // A tight contact shadow under the slab.
  const shadowMat = new ShaderMaterial({
    uniforms: { uA: { value: 0.3 }, uC: { value: new Color(INK.dark) } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec2 vUv; uniform float uA; uniform vec3 uC;
      void main(){
        vec2 p = (vUv - 0.5) * 2.0;
        float d = length(p * vec2(1.15, 0.9));
        gl_FragColor = vec4(uC, smoothstep(1.0, 0.02, d) * uA);
      }`,
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
  });
  const shadow = new Mesh(new PlaneGeometry(5.6, 3.0), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.012;
  shadow.renderOrder = -3;
  outer.add(shadow);

  body.position.y = 0.78;

  function setBuild(v) {
    const t = Math.min(1, Math.max(0, v));
    lineMats.forEach((m) => {
      m.uniforms.uReveal.value = t * 1.04;
    });
    shadowMat.uniforms.uA.value = 0.3 * Math.min(1, Math.max(0, (t - 0.1) / 0.5));
  }

  function setPower() {}

  function setIdle(time) {
    body.rotation.y = Math.sin(time * 0.11) * 0.05;
  }

  setBuild(0);
  return { root: outer, setBuild, setPower, setIdle };
}
