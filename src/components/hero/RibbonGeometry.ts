import * as THREE from 'three';

export interface RibbonLODConfig {
  lengthSegments: number;
  crossSegments: number;
}

export const RIBBON_LOD: { desktop: RibbonLODConfig; mobile: RibbonLODConfig } = {
  desktop: {
    lengthSegments: 360,
    crossSegments: 36,
  },
  mobile: {
    lengthSegments: 180,
    crossSegments: 22,
  },
};

export interface RibbonGeometryOptions {
  lengthSegments: number;
  crossSegments: number;
  baseWidth: number;
  baseThickness: number;
  twistTotal?: number;
  twistPhase?: number;
}

/**
 * Single continuous α-loop infinity ribbon sculpture matching the exact Required composition.
 *
 * Topology traced t = 0 -> 1 (zero hairpins, zero pinches, clear 1.1u Z separation at X crossing):
 * 1. Upper-right entry (rising off top edge just right of centered pill nav, far from logo)
 * 2. Front strand sweeping outward-right and down-left into right-side X crossing (+0.55 Z)
 * 3. Lower sweeping arc passing cleanly below hero content & all 3 capability highlights
 * 4. Big, round, unbroken left C-loop wrapping cleanly around the headline (below top-left logo)
 * 5. Upper-middle arc gliding below pill nav & descending to pass BEHIND X crossing (-0.55 Z)
 * 6. Bottom-right diagonal exit tail continuing cleanly off the bottom-right viewport boundary
 */
function buildInfinityRibbonPoints(): THREE.Vector3[] {
  return [
    // 1. Upper-right entry (sweeps smoothly up-left past top edge between nav pill & "Let's Talk")
    new THREE.Vector3(3.0, 5.8, 0.95),
    new THREE.Vector3(3.7, 4.2, 0.9),
    new THREE.Vector3(4.9, 2.1, 0.8),
    new THREE.Vector3(5.5, 0.5, 0.65),
    // Right-side X crossing — FRONT strand (z = +0.55)
    new THREE.Vector3(4.35, -1.05, 0.55),

    // 2. Lower sweeping arc underneath hero content & capability highlights
    new THREE.Vector3(2.35, -2.55, 0.15),
    new THREE.Vector3(-0.4, -2.95, -0.15),
    new THREE.Vector3(-3.35, -2.45, -0.1),

    // 3. Big, round, unbroken LEFT C-loop (zero hairpin, zero fold, below top-left logo)
    new THREE.Vector3(-5.25, -1.25, 0.1),
    new THREE.Vector3(-5.75, 0.35, 0.25),
    new THREE.Vector3(-4.85, 1.75, 0.15),
    new THREE.Vector3(-2.75, 2.38, -0.1),

    // 4. Upper-middle arc descending diagonally to the right-side X crossing
    new THREE.Vector3(-0.2, 2.3, -0.35),
    new THREE.Vector3(2.05, 1.45, -0.5),
    new THREE.Vector3(3.45, 0.15, -0.55),
    // Right-side X crossing — BACK strand (z = -0.55, 1.1u clear separation)
    new THREE.Vector3(4.35, -1.05, -0.55),

    // 5. Bottom-right diagonal exit tail sweeping cleanly off bottom-right viewport edge
    new THREE.Vector3(5.85, -2.05, -0.6),
    new THREE.Vector3(7.85, -3.15, -0.65),
    new THREE.Vector3(9.8, -4.15, -0.7),
  ];
}

/**
 * Generates a continuous, thick beveled flat-ribbon BufferGeometry using a
 * parallel-transport (Bishop) frame for zero Frenet flips, zero pinching,
 * and silky smooth reflections along every twist.
 *
 * Attributes:
 * - position (vec3)
 * - normal (vec3)
 * - uv (vec2): u = arc length [0..1], v = cross-section perimeter [0..1]
 * - aEdgeFactor (float): 0 across broad curved faces, 1 along chamfered outer lips
 */
export function createRibbonGeometry(options: RibbonGeometryOptions): THREE.BufferGeometry {
  const {
    lengthSegments,
    crossSegments,
    baseWidth,
    baseThickness,
    twistTotal = Math.PI * 1.9,
    twistPhase = 0.25,
  } = options;

  const controlPoints = buildInfinityRibbonPoints();
  const curve = new THREE.CatmullRomCurve3(controlPoints, false, 'centripetal', 0.5);

  const ringCount = lengthSegments + 1;
  const profileCount = crossSegments + 1;
  const vertexCount = ringCount * profileCount;

  const positions = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const edgeFactors = new Float32Array(vertexCount);
  const indices: number[] = [];

  const points: THREE.Vector3[] = [];
  const tangents: THREE.Vector3[] = [];

  for (let i = 0; i < ringCount; i++) {
    const t = i / lengthSegments;
    points.push(curve.getPointAt(t));
    tangents.push(curve.getTangentAt(t).normalize());
  }

  // Parallel-transport (Bishop) frame for smooth, twist-flip-free normals
  const normals: THREE.Vector3[] = [];
  const binormals: THREE.Vector3[] = [];

  const initialUp = new THREE.Vector3(0, 0, 1);
  if (Math.abs(tangents[0].dot(initialUp)) > 0.9) {
    initialUp.set(0, 1, 0);
  }
  const n0 = new THREE.Vector3().crossVectors(tangents[0], initialUp).normalize();
  const b0 = new THREE.Vector3().crossVectors(tangents[0], n0).normalize();
  normals.push(n0);
  binormals.push(b0);

  const rotAxis = new THREE.Vector3();
  const q = new THREE.Quaternion();

  for (let i = 1; i < ringCount; i++) {
    const prevT = tangents[i - 1];
    const currT = tangents[i];
    const nextN = normals[i - 1].clone();

    rotAxis.crossVectors(prevT, currT);
    const axisLen = rotAxis.length();
    if (axisLen > 1e-6) {
      rotAxis.divideScalar(axisLen);
      const dot = THREE.MathUtils.clamp(prevT.dot(currT), -1, 1);
      q.setFromAxisAngle(rotAxis, Math.acos(dot));
      nextN.applyQuaternion(q);
    }
    nextN.normalize();
    const nextB = new THREE.Vector3().crossVectors(currT, nextN).normalize();
    normals.push(nextN);
    binormals.push(nextB);
  }

  const twistedN = new THREE.Vector3();
  const twistedB = new THREE.Vector3();
  const vertexPos = new THREE.Vector3();

  for (let i = 0; i < ringCount; i++) {
    const u = i / lengthSegments;
    const center = points[i];
    const baseN = normals[i];
    const baseB = binormals[i];

    // Smooth, low-frequency continuous twist with zero harsh ripples
    const twistAngle = twistPhase + u * twistTotal + Math.sin(u * Math.PI * 2.0) * 0.24;

    const cosTw = Math.cos(twistAngle);
    const sinTw = Math.sin(twistAngle);

    twistedN.set(
      baseN.x * cosTw + baseB.x * sinTw,
      baseN.y * cosTw + baseB.y * sinTw,
      baseN.z * cosTw + baseB.z * sinTw
    );
    twistedB.set(
      -baseN.x * sinTw + baseB.x * cosTw,
      -baseN.y * sinTw + baseB.y * cosTw,
      -baseN.z * sinTw + baseB.z * cosTw
    );

    // Organic width variation along the approved α-loop:
    // - Broader on the sweeping right outer shoulder (u ≈ 0.12–0.22) and left C-loop (u ≈ 0.45–0.66)
    // - Gently sleeker near the right-side X crossing (u ≈ 0.26–0.32, 0.78–0.85) and far tails
    const shoulderBoost = 0.16 * Math.exp(-Math.pow((u - 0.16) / 0.11, 2.0));
    const leftLoopBoost = 0.24 * Math.exp(-Math.pow((u - 0.56) / 0.16, 2.0));
    const lowerArcBoost = 0.14 * Math.exp(-Math.pow((u - 0.40) / 0.12, 2.0));
    const crossingTrim = -0.10 * Math.exp(-Math.pow((u - 0.28) / 0.08, 2.0));
    const backCrossingTrim = -0.09 * Math.exp(-Math.pow((u - 0.80) / 0.08, 2.0));
    const tailTrim = -0.14 * Math.pow(THREE.MathUtils.clamp((u - 0.82) / 0.18, 0, 1), 1.4);

    const widthScale = THREE.MathUtils.clamp(
      0.92 + shoulderBoost + leftLoopBoost + lowerArcBoost + crossingTrim + backCrossingTrim + tailTrim,
      0.74,
      1.24
    );
    const halfWidth = baseWidth * 0.5 * widthScale;
    const halfThickness = baseThickness * 0.5 * (0.86 + 0.18 * widthScale);

    for (let j = 0; j < profileCount; j++) {
      const v = j / crossSegments;
      const theta = v * Math.PI * 2;
      const c = Math.cos(theta);
      const s = Math.sin(theta);

      // Silky rounded-bevel flat ribbon profile (eliminates segmentation banding)
      const widthCoord = Math.sign(c) * Math.pow(Math.abs(c), 0.78) * halfWidth;
      const edgeTaper = 1.0 - 0.16 * Math.pow(Math.abs(c), 3.0);
      const thicknessCoord = Math.sign(s) * Math.pow(Math.abs(s), 0.72) * halfThickness * edgeTaper;

      vertexPos
        .copy(center)
        .addScaledVector(twistedN, widthCoord)
        .addScaledVector(twistedB, thicknessCoord);

      const idx = i * profileCount + j;
      positions[idx * 3] = vertexPos.x;
      positions[idx * 3 + 1] = vertexPos.y;
      positions[idx * 3 + 2] = vertexPos.z;

      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = v;

      // Peaks cleanly along the chamfered lips for crisp iridescent rim highlights
      edgeFactors[idx] = Math.pow(Math.abs(c), 3.8);
    }
  }

  for (let i = 0; i < lengthSegments; i++) {
    for (let j = 0; j < crossSegments; j++) {
      const a = i * profileCount + j;
      const b = (i + 1) * profileCount + j;
      const c = (i + 1) * profileCount + (j + 1);
      const d = i * profileCount + (j + 1);

      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setAttribute('aEdgeFactor', new THREE.BufferAttribute(edgeFactors, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  return geometry;
}
