import * as THREE from "three";

export interface PetalShapeOptions {
  length: number;
  width: number;
  thickness: number;
  cupDepth: number;
  ridgeHeight: number;
  archCurve: number;
  tipCurl: number;
  lengthSegments?: number;
  widthSegments?: number;
}

/**
 * Generates a watertight, double-sided sculpted metallic lotus petal with a
 * tapered teardrop silhouette, concave inner cup, subtle architectural spine
 * ridge on the back face, and softly beveled rim edges.
 */
export function createSculptedPetalGeometry(
  options: PetalShapeOptions
): THREE.BufferGeometry {
  const {
    length,
    width,
    thickness,
    cupDepth,
    ridgeHeight,
    archCurve,
    tipCurl,
    lengthSegments = 22,
    widthSegments = 10,
  } = options;

  const cols = widthSegments + 1;
  const rows = lengthSegments + 1;
  const sideVertexCount = rows * cols;

  // Front face + Back face = 2 * sideVertexCount
  const positions = new Float32Array(sideVertexCount * 2 * 3);
  const uvs = new Float32Array(sideVertexCount * 2 * 2);

  for (let r = 0; r < rows; r++) {
    const v = r / lengthSegments; // 0 = base, 1 = tip

    // Lotus petal width envelope: slightly fuller belly near 40%, crisp pointed tip
    const baseExpand = Math.pow(v, 0.58);
    const tipTaper = Math.pow(Math.max(0, 1 - v), 0.72);
    const profile =
      Math.sin(Math.PI * Math.pow(v, 0.74)) * 0.65 +
      baseExpand * tipTaper * 1.15;
    const halfWidth = width * 0.5 * Math.max(0.015, profile);

    // Longitudinal curvature: sweeps upward along +Y, gently bows along +Z, curls at tip
    const y = length * (v - Math.pow(v, 3.1) * 0.14);
    const spineZ =
      archCurve * Math.sin(v * Math.PI * 0.85) +
      tipCurl * Math.pow(v, 3.2);

    // Thickness tapers near base edges and vanishes cleanly at the tip
    const longitudinalThickness =
      thickness * (0.45 + 0.55 * Math.sin(Math.PI * Math.pow(v, 0.6))) * (1 - 0.82 * Math.pow(v, 2.2));

    for (let c = 0; c < cols; c++) {
      const uNorm = c / widthSegments; // 0..1
      const u = uNorm * 2 - 1; // -1..1
      const absU = Math.abs(u);

      const x = u * halfWidth;

      // Transverse concave cup (edges curve toward -Z / inward toward flower core)
      const cupZ = -cupDepth * u * u * Math.sin(Math.PI * Math.pow(v, 0.68));

      // Subtle architectural keel/ridge along center spine for crisp specular highlights
      const ridgeProfile = Math.exp(-Math.pow(absU / 0.22, 2));
      const ridge =
        ridgeHeight * ridgeProfile * Math.sin(Math.PI * Math.pow(v, 0.75));

      // Edge bevel taper across width so edges catch razor-thin rim reflections
      const edgeTaper = Math.max(0.12, Math.sqrt(Math.max(0, 1 - u * u * 0.94)));
      const localHalfThick = longitudinalThickness * 0.5 * edgeTaper;

      const frontIdx = r * cols + c;
      const backIdx = sideVertexCount + frontIdx;

      // Front (inner-facing toward lotus center: -Z offset)
      positions[frontIdx * 3] = x;
      positions[frontIdx * 3 + 1] = y;
      positions[frontIdx * 3 + 2] = spineZ + cupZ - localHalfThick;

      uvs[frontIdx * 2] = uNorm;
      uvs[frontIdx * 2 + 1] = v;

      // Back (outer-facing: +Z offset + subtle sculpted ridge)
      positions[backIdx * 3] = x;
      positions[backIdx * 3 + 1] = y;
      positions[backIdx * 3 + 2] = spineZ + cupZ + localHalfThick + ridge;

      uvs[backIdx * 2] = uNorm;
      uvs[backIdx * 2 + 1] = v;
    }
  }

  const indices: number[] = [];

  // Front face triangles (facing -Z)
  for (let r = 0; r < lengthSegments; r++) {
    for (let c = 0; c < widthSegments; c++) {
      const a = r * cols + c;
      const b = a + 1;
      const d = (r + 1) * cols + c;
      const e = d + 1;
      indices.push(a, d, b);
      indices.push(b, d, e);
    }
  }

  // Back face triangles (facing +Z)
  for (let r = 0; r < lengthSegments; r++) {
    for (let c = 0; c < widthSegments; c++) {
      const a = sideVertexCount + r * cols + c;
      const b = a + 1;
      const d = sideVertexCount + (r + 1) * cols + c;
      const e = d + 1;
      indices.push(a, b, d);
      indices.push(b, e, d);
    }
  }

  // Left rim stitch (c = 0)
  for (let r = 0; r < lengthSegments; r++) {
    const f0 = r * cols;
    const f1 = (r + 1) * cols;
    const b0 = sideVertexCount + f0;
    const b1 = sideVertexCount + f1;
    indices.push(f0, b0, f1);
    indices.push(b0, b1, f1);
  }

  // Right rim stitch (c = widthSegments)
  for (let r = 0; r < lengthSegments; r++) {
    const f0 = r * cols + widthSegments;
    const f1 = (r + 1) * cols + widthSegments;
    const b0 = sideVertexCount + f0;
    const b1 = sideVertexCount + f1;
    indices.push(f0, f1, b0);
    indices.push(b0, f1, b1);
  }

  // Base cap stitch (r = 0)
  for (let c = 0; c < widthSegments; c++) {
    const f0 = c;
    const f1 = c + 1;
    const b0 = sideVertexCount + f0;
    const b1 = sideVertexCount + f1;
    indices.push(f0, f1, b0);
    indices.push(b0, f1, b1);
  }

  // Tip cap stitch (r = lengthSegments)
  const tipOffset = lengthSegments * cols;
  for (let c = 0; c < widthSegments; c++) {
    const f0 = tipOffset + c;
    const f1 = tipOffset + c + 1;
    const b0 = sideVertexCount + f0;
    const b1 = sideVertexCount + f1;
    indices.push(f0, b0, f1);
    indices.push(b0, b1, f1);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Generates razor-thin rim and spine edge lines matching a petal's geometry
 * to catch subtle crimson metallic highlights without garish neon glow.
 */
export function createPetalRimLineGeometry(
  options: PetalShapeOptions
): THREE.BufferGeometry {
  const {
    length,
    width,
    cupDepth,
    ridgeHeight,
    archCurve,
    tipCurl,
    lengthSegments = 22,
  } = options;

  const points: number[] = [];

  const getPoint = (u: number, v: number, zBias: number) => {
    const baseExpand = Math.pow(v, 0.58);
    const tipTaper = Math.pow(Math.max(0, 1 - v), 0.72);
    const profile =
      Math.sin(Math.PI * Math.pow(v, 0.74)) * 0.65 +
      baseExpand * tipTaper * 1.15;
    const halfWidth = width * 0.5 * Math.max(0.015, profile);
    const x = u * halfWidth;
    const y = length * (v - Math.pow(v, 3.1) * 0.14);
    const spineZ =
      archCurve * Math.sin(v * Math.PI * 0.85) +
      tipCurl * Math.pow(v, 3.2);
    const cupZ = -cupDepth * u * u * Math.sin(Math.PI * Math.pow(v, 0.68));
    const ridge =
      u === 0
        ? ridgeHeight * Math.sin(Math.PI * Math.pow(v, 0.75))
        : 0;
    return [x, y, spineZ + cupZ + ridge + zBias] as const;
  };

  // Left rim edge
  for (let i = 0; i < lengthSegments; i++) {
    const v0 = i / lengthSegments;
    const v1 = (i + 1) / lengthSegments;
    const p0 = getPoint(-1, v0, 0.006);
    const p1 = getPoint(-1, v1, 0.006);
    points.push(...p0, ...p1);
  }

  // Right rim edge
  for (let i = 0; i < lengthSegments; i++) {
    const v0 = i / lengthSegments;
    const v1 = (i + 1) / lengthSegments;
    const p0 = getPoint(1, v0, 0.006);
    const p1 = getPoint(1, v1, 0.006);
    points.push(...p0, ...p1);
  }

  // Central architectural spine line (outer back ridge)
  for (let i = 0; i < lengthSegments; i++) {
    const v0 = i / lengthSegments;
    const v1 = (i + 1) / lengthSegments;
    const p0 = getPoint(0, v0, 0.032);
    const p1 = getPoint(0, v1, 0.032);
    points.push(...p0, ...p1);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(points, 3)
  );
  return geometry;
}
