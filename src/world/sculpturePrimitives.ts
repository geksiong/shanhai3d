import * as THREE from 'three';
import type { MonumentMaterialLibrary } from './sculptureMaterials';

/**
 * Adds a mesh to a group with standardized shadow flags and position.
 */
export function addPart(
  group: THREE.Group,
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  castShadow: boolean,
): THREE.Mesh {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

/**
 * Generates an organic tapered tube along a 3D Catmull-Rom curve with custom
 * radius profile radiusFn(t), optional ellipticity, and closed smooth tips.
 * Essential for realistic serpents, dragon necks, lush fox tails, limbs, horns, and branches.
 */
export function createTaperedTubeGeometry(
  points: readonly THREE.Vector3[],
  radiusFn: (t: number) => number,
  tubularSegments = 20,
  radialSegments = 10,
  options?: {
    squashY?: number;
    ridgeAmp?: number;
    capStart?: boolean;
    capEnd?: boolean;
  },
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3([...points], false, 'catmullrom', 0.5);
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const squashY = options?.squashY ?? 1.0;
  const ridgeAmp = options?.ridgeAmp ?? 0;
  const capStart = options?.capStart ?? true;
  const capEnd = options?.capEnd ?? true;

  const rings = tubularSegments + 1;
  const cols = radialSegments + 1;
  const sideVertCount = rings * cols;
  const startCapVerts = capStart ? cols + 1 : 0;
  const endCapVerts = capEnd ? cols + 1 : 0;
  const totalVerts = sideVertCount + startCapVerts + endCapVerts;

  const positions = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const indices: number[] = [];

  const pt = new THREE.Vector3();
  const v = new THREE.Vector3();

  for (let i = 0; i < rings; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, pt);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const baseR = Math.max(0.004, radiusFn(t));

    for (let j = 0; j < cols; j++) {
      const u = j / radialSegments;
      const theta = u * Math.PI * 2;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);

      // Optional subtle dorsal ridge for dragons/serpents
      const ridge = ridgeAmp > 0 ? Math.pow(Math.max(0, cos), 6) * ridgeAmp * baseR : 0;
      const rx = baseR + ridge;
      const ry = baseR * squashY;

      v.copy(pt)
        .addScaledVector(N, cos * rx)
        .addScaledVector(B, sin * ry);

      const idx = i * cols + j;
      positions[idx * 3] = v.x;
      positions[idx * 3 + 1] = v.y;
      positions[idx * 3 + 2] = v.z;

      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = t;
    }

    if (i < rings - 1) {
      for (let j = 0; j < radialSegments; j++) {
        const a = i * cols + j;
        const b = (i + 1) * cols + j;
        const c = (i + 1) * cols + (j + 1);
        const d = i * cols + (j + 1);
        // Outward-facing CCW winding: (d - a) x (b - a) = B x T = +N
        indices.push(a, d, b, b, d, c);
      }
    }
  }

  let cursor = sideVertCount;

  // Solid start cap (t = 0, outward normal along -T)
  if (capStart) {
    const centerIdx = cursor++;
    curve.getPointAt(0, pt);
    positions[centerIdx * 3] = pt.x;
    positions[centerIdx * 3 + 1] = pt.y;
    positions[centerIdx * 3 + 2] = pt.z;
    uvs[centerIdx * 2] = 0.5;
    uvs[centerIdx * 2 + 1] = 0.5;

    const rimStart = cursor;
    for (let j = 0; j < cols; j++) {
      const src = j;
      positions[cursor * 3] = positions[src * 3];
      positions[cursor * 3 + 1] = positions[src * 3 + 1];
      positions[cursor * 3 + 2] = positions[src * 3 + 2];
      const theta = (j / radialSegments) * Math.PI * 2;
      uvs[cursor * 2] = 0.5 + Math.cos(theta) * 0.5;
      uvs[cursor * 2 + 1] = 0.5 + Math.sin(theta) * 0.5;
      cursor++;
    }
    for (let j = 0; j < radialSegments; j++) {
      indices.push(centerIdx, rimStart + j + 1, rimStart + j);
    }
  }

  // Solid end cap (t = 1, outward normal along +T)
  if (capEnd) {
    const centerIdx = cursor++;
    curve.getPointAt(1, pt);
    positions[centerIdx * 3] = pt.x;
    positions[centerIdx * 3 + 1] = pt.y;
    positions[centerIdx * 3 + 2] = pt.z;
    uvs[centerIdx * 2] = 0.5;
    uvs[centerIdx * 2 + 1] = 0.5;

    const rimStart = cursor;
    const lastRingOffset = (rings - 1) * cols;
    for (let j = 0; j < cols; j++) {
      const src = lastRingOffset + j;
      positions[cursor * 3] = positions[src * 3];
      positions[cursor * 3 + 1] = positions[src * 3 + 1];
      positions[cursor * 3 + 2] = positions[src * 3 + 2];
      const theta = (j / radialSegments) * Math.PI * 2;
      uvs[cursor * 2] = 0.5 + Math.cos(theta) * 0.5;
      uvs[cursor * 2 + 1] = 0.5 + Math.sin(theta) * 0.5;
      cursor++;
    }
    for (let j = 0; j < radialSegments; j++) {
      indices.push(centerIdx, rimStart + j, rimStart + j + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates an authentic concave Chinese pagoda / pavilion roof with gracefully
 * sweeping eaves, flared corner ridges, solid fascia thickness, and closed underside soffit.
 */
export function createPagodaRoofGeometry(
  sides: number,
  radius: number,
  height: number,
  eaveFlare = 0.22,
): THREE.BufferGeometry {
  const rings = 7;
  const cols = sides + 1;
  const eaveThickness = Math.max(0.035, height * 0.12);

  // Vertices: top roof surface + outer fascia band (2 rows) + underside soffit (rim + center)
  const topVertCount = (rings + 1) * cols;
  const fasciaVertCount = 2 * cols;
  const soffitVertCount = cols + 1;
  const totalVerts = topVertCount + fasciaVertCount + soffitVertCount;

  const positions = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const indices: number[] = [];

  for (let i = 0; i <= rings; i++) {
    const t = i / rings; // 0 = closed apex, 1 = outer eave
    // Concave classical Chinese roof curvature
    const y = height * Math.pow(1 - t, 1.55) + (t > 0.78 ? (t - 0.78) * height * eaveFlare : 0);
    const r = i === 0 ? 0 : radius * Math.pow(t, 0.86);

    for (let j = 0; j < cols; j++) {
      const u = j / sides;
      const angle = u * Math.PI * 2 + (sides === 4 ? Math.PI / 4 : 0);
      // Slight corner upturn on eaves
      const cornerLift = t > 0.75 ? Math.pow((t - 0.75) / 0.25, 2) * height * 0.16 : 0;
      const px = Math.cos(angle) * r;
      const pz = Math.sin(angle) * r;

      const idx = i * cols + j;
      positions[idx * 3] = px;
      positions[idx * 3 + 1] = y + cornerLift;
      positions[idx * 3 + 2] = pz;

      uvs[idx * 2] = u * sides * 0.5;
      uvs[idx * 2 + 1] = t;
    }

    if (i < rings) {
      for (let j = 0; j < sides; j++) {
        const a = i * cols + j;
        const b = (i + 1) * cols + j;
        const c = (i + 1) * cols + (j + 1);
        const d = i * cols + (j + 1);
        if (i === 0) {
          // Apex ring collapses to a single point; emit one non-degenerate outward fan triangle
          indices.push(b, d, c);
        } else {
          indices.push(a, d, b, b, d, c);
        }
      }
    }
  }

  // Outer eave fascia lip giving solid architectural edge thickness
  const outerEaveOffset = rings * cols;
  const fasciaTopStart = topVertCount;
  const fasciaBotStart = topVertCount + cols;
  for (let j = 0; j < cols; j++) {
    const src = outerEaveOffset + j;
    const tx = positions[src * 3];
    const ty = positions[src * 3 + 1];
    const tz = positions[src * 3 + 2];

    const topIdx = fasciaTopStart + j;
    positions[topIdx * 3] = tx;
    positions[topIdx * 3 + 1] = ty;
    positions[topIdx * 3 + 2] = tz;
    uvs[topIdx * 2] = (j / sides) * sides * 0.5;
    uvs[topIdx * 2 + 1] = 1;

    const botIdx = fasciaBotStart + j;
    positions[botIdx * 3] = tx * 0.96;
    positions[botIdx * 3 + 1] = ty - eaveThickness;
    positions[botIdx * 3 + 2] = tz * 0.96;
    uvs[botIdx * 2] = (j / sides) * sides * 0.5;
    uvs[botIdx * 2 + 1] = 0.92;
  }
  for (let j = 0; j < sides; j++) {
    const t0 = fasciaTopStart + j;
    const t1 = fasciaTopStart + j + 1;
    const b0 = fasciaBotStart + j;
    const b1 = fasciaBotStart + j + 1;
    indices.push(t0, t1, b0, b0, t1, b1);
  }

  // Closed underside soffit so low-angle views never see a hollow open roof
  const soffitCenterIdx = topVertCount + fasciaVertCount;
  const eaveBaseY = positions[fasciaBotStart * 3 + 1];
  positions[soffitCenterIdx * 3] = 0;
  positions[soffitCenterIdx * 3 + 1] = eaveBaseY;
  positions[soffitCenterIdx * 3 + 2] = 0;
  uvs[soffitCenterIdx * 2] = 0.5;
  uvs[soffitCenterIdx * 2 + 1] = 0.5;

  const soffitRimStart = soffitCenterIdx + 1;
  for (let j = 0; j < cols; j++) {
    const src = fasciaBotStart + j;
    const dst = soffitRimStart + j;
    positions[dst * 3] = positions[src * 3];
    positions[dst * 3 + 1] = positions[src * 3 + 1];
    positions[dst * 3 + 2] = positions[src * 3 + 2];
    const angle = (j / sides) * Math.PI * 2;
    uvs[dst * 2] = 0.5 + Math.cos(angle) * 0.5;
    uvs[dst * 2 + 1] = 0.5 + Math.sin(angle) * 0.5;
  }
  for (let j = 0; j < sides; j++) {
    indices.push(soffitCenterIdx, soffitRimStart + j, soffitRimStart + j + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a sculpted, arched feathered bird/dragon wing with carved primary feather tips.
 * Built oriented outward along +X (mirror scale.x = -1 for left wing).
 */
export function createSculptedWing(
  mats: MonumentMaterialLibrary,
  primaryMat: THREE.Material,
  accentMat: THREE.Material,
  span: number,
  chord: number,
  castShadow: boolean,
  featherCount = 5,
): THREE.Group {
  const wing = new THREE.Group();

  // Leading-edge wing arm & camber surface via beveled ExtrudeGeometry
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(span * 0.45, chord * 0.55, span * 0.96, chord * 0.28);
  shape.quadraticCurveTo(span * 0.78, -chord * 0.12, span * 0.48, -chord * 0.34);
  shape.quadraticCurveTo(span * 0.2, -chord * 0.42, 0, -chord * 0.28);
  shape.closePath();

  const wingGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 8,
  });
  wingGeo.rotateX(-Math.PI / 2);
  const mainMesh = addPart(wing, wingGeo, primaryMat, 0, 0, 0, castShadow);
  mainMesh.rotation.z = 0.08;

  // Individual sculpted primary flight feathers fanning from the trailing edge
  const featherGeo = new THREE.ConeGeometry(chord * 0.11, span * 0.46, 5);
  featherGeo.scale(1, 1, 0.28);
  featherGeo.rotateZ(-Math.PI / 2);
  for (let i = 0; i < featherCount; i++) {
    const f = i / Math.max(1, featherCount - 1);
    const fx = span * (0.36 + f * 0.52);
    const fz = chord * (0.18 - f * 0.42);
    const feather = addPart(
      wing,
      featherGeo,
      i % 2 === 0 ? accentMat : primaryMat,
      fx,
      -0.02 * f,
      fz,
      castShadow,
    );
    feather.rotation.y = -0.18 - f * 0.52;
    feather.rotation.z = 0.06 - f * 0.14;
    feather.scale.setScalar(1.0 - f * 0.24);
  }

  // Subtle shoulder covert ridge
  const shoulder = addPart(
    wing,
    new THREE.SphereGeometry(chord * 0.24, 8, 6),
    mats === undefined ? primaryMat : primaryMat,
    span * 0.16,
    0.04,
    -chord * 0.06,
    castShadow,
  );
  shoulder.scale.set(1.6, 0.48, 0.9);

  return wing;
}

/**
 * Builds an expressive sculpted human deity head with brow, nose, eyes, hair bun/crown,
 * and optional Shan Hai Jing anatomical traits (tiger fangs, vertical eye, sheng headdress, ox ears).
 */
export function createHumanDeityHead(
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
  options?: {
    scale?: number;
    skinMat?: THREE.Material;
    hairMat?: THREE.Material;
    crownStyle?: 'topknot' | 'sheng' | 'flame' | 'helmet' | 'disheveled' | 'none';
    tigerFangs?: boolean;
    verticalEye?: boolean;
    singleEye?: boolean;
    oxEars?: boolean;
    beard?: boolean;
    earSerpents?: THREE.Material;
  },
): THREE.Group {
  const head = new THREE.Group();
  const s = options?.scale ?? 1.0;
  const skinMat = options?.skinMat ?? mats.skin;
  const hairMat = options?.hairMat ?? mats.hairDark;

  // Cranium & sculpted jawline
  const skull = addPart(head, new THREE.SphereGeometry(0.24, 12, 10), skinMat, 0, 0.02, 0, castShadow);
  skull.scale.set(0.92, 1.12, 0.96);

  // Sculpted nose bridge
  const nose = addPart(head, new THREE.ConeGeometry(0.036, 0.11, 5), skinMat, 0, 0.0, 0.23, castShadow);
  nose.rotation.x = Math.PI * 0.16;

  // Eyes (normal pair, single cyclopean, or Zhulong's vertical brow-eye)
  if (options?.singleEye) {
    const sclera = addPart(head, new THREE.SphereGeometry(0.068, 10, 8), mats.eyeWhite, 0, 0.05, 0.2, false);
    sclera.scale.set(1.3, 0.85, 0.6);
    addPart(head, new THREE.SphereGeometry(0.038, 8, 8), mats.eyeGold, 0, 0.05, 0.232, false);
    addPart(head, new THREE.SphereGeometry(0.02, 6, 6), mats.eyeDark, 0, 0.05, 0.254, false);
  } else if (options?.verticalEye) {
    for (const side of [-1, 1]) {
      const sclera = addPart(head, new THREE.SphereGeometry(0.044, 8, 8), mats.eyeGold, side * 0.08, 0.055, 0.195, false);
      sclera.scale.set(0.62, 1.35, 0.65);
      addPart(head, new THREE.SphereGeometry(0.022, 6, 6), mats.eyeDark, side * 0.08, 0.055, 0.218, false);
    }
  } else {
    for (const side of [-1, 1]) {
      const sclera = addPart(head, new THREE.SphereGeometry(0.036, 8, 6), mats.eyeWhite, side * 0.085, 0.05, 0.195, false);
      sclera.scale.set(1.2, 0.72, 0.6);
      addPart(head, new THREE.SphereGeometry(0.02, 6, 6), mats.eyeDark, side * 0.085, 0.05, 0.214, false);
    }
  }

  // Tiger fangs (e.g. Xiwangmu, Paoxiao)
  if (options?.tigerFangs) {
    for (const side of [-1, 1]) {
      const fang = addPart(head, new THREE.ConeGeometry(0.018, 0.075, 5), mats.ivoryHorn, side * 0.055, -0.1, 0.21, false);
      fang.rotation.x = Math.PI;
    }
  }

  // Optional flowing sage beard (Zhulong, Yu the Great)
  if (options?.beard) {
    const beard = addPart(head, new THREE.ConeGeometry(0.11, 0.28, 7), hairMat, 0, -0.22, 0.11, castShadow);
    beard.rotation.x = Math.PI;
    beard.scale.set(1, 1, 0.55);
  }

  // Ox ears (Zhujian) vs normal ears
  if (options?.oxEars) {
    for (const side of [-1, 1]) {
      const ear = addPart(head, new THREE.ConeGeometry(0.07, 0.22, 6), mats.leopardFur, side * 0.25, 0.12, -0.02, castShadow);
      ear.rotation.z = -side * 1.1;
      ear.scale.set(0.7, 1, 0.45);
    }
  }

  // Solid closed sculpted hair volume framing the crown and nape (no open hemisphere rim)
  const hairCap = addPart(head, new THREE.SphereGeometry(0.238, 12, 10), hairMat, 0, 0.075, -0.045, castShadow);
  hairCap.scale.set(0.96, 0.96, 0.98);

  // Crown / Headdress
  const crown = options?.crownStyle ?? 'topknot';
  if (crown === 'topknot') {
    addPart(head, new THREE.CylinderGeometry(0.075, 0.09, 0.14, 8), hairMat, 0, 0.3, -0.03, castShadow);
    addPart(head, new THREE.TorusGeometry(0.088, 0.02, 6, 14), mats.gold, 0, 0.26, -0.03, castShadow).rotation.x = Math.PI / 2;
    const pin = addPart(head, new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6), mats.jadeLight, 0, 0.31, -0.03, castShadow);
    pin.rotation.z = Math.PI / 2;
  } else if (crown === 'sheng') {
    // Xiwangmu's iconic Han-dynasty jade Sheng (戴胜) spindle headdress + disheveled locks
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const lock = addPart(head, new THREE.ConeGeometry(0.06, 0.24, 5), hairMat, Math.cos(a) * 0.22, 0.12, Math.sin(a) * 0.18 - 0.04, castShadow);
      lock.rotation.z = -Math.cos(a) * 0.8;
      lock.rotation.x = Math.sin(a) * 0.5;
    }
    const bar = addPart(head, new THREE.CylinderGeometry(0.025, 0.025, 0.58, 6), mats.jadeLight, 0, 0.33, 0, castShadow);
    bar.rotation.z = Math.PI / 2;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.CylinderGeometry(0.09, 0.05, 0.14, 6), mats.jade, side * 0.28, 0.33, 0, castShadow).rotation.z = side * Math.PI / 2;
      addPart(head, new THREE.SphereGeometry(0.045, 8, 8), mats.gold, side * 0.36, 0.33, 0, castShadow);
    }
    addPart(head, new THREE.OctahedronGeometry(0.09, 0), mats.gold, 0, 0.36, 0.02, castShadow);
  } else if (crown === 'flame') {
    for (let i = -2; i <= 2; i++) {
      const f = addPart(head, new THREE.ConeGeometry(0.055, 0.26 - Math.abs(i) * 0.03, 6), mats.fireGlow, i * 0.065, 0.33 - Math.abs(i) * 0.03, 0.02, castShadow);
      f.rotation.z = -i * 0.22;
    }
    addPart(head, new THREE.TorusGeometry(0.18, 0.028, 6, 16), mats.gold, 0, 0.22, 0, castShadow).rotation.x = Math.PI / 2;
  } else if (crown === 'helmet') {
    addPart(head, new THREE.CylinderGeometry(0.14, 0.22, 0.2, 8), mats.gold, 0, 0.25, -0.01, castShadow);
    addPart(head, new THREE.ConeGeometry(0.07, 0.22, 6), mats.vermilion, 0, 0.42, -0.01, castShadow);
  } else if (crown === 'disheveled') {
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const spike = addPart(head, new THREE.ConeGeometry(0.055, 0.28, 5), hairMat, Math.cos(a) * 0.19, 0.18, Math.sin(a) * 0.19, castShadow);
      spike.rotation.z = -Math.cos(a) * 0.7;
      spike.rotation.x = Math.sin(a) * 0.7;
    }
  }

  // Optional ear serpents (Yuqiang, Rushou)
  if (options?.earSerpents) {
    for (const side of [-1, 1]) {
      const curvePts = [
        new THREE.Vector3(side * 0.22, 0.04, 0.02),
        new THREE.Vector3(side * 0.34, -0.08, 0.08),
        new THREE.Vector3(side * 0.28, -0.22, 0.14),
        new THREE.Vector3(side * 0.35, -0.34, 0.18),
      ];
      const serpGeo = createTaperedTubeGeometry(curvePts, (t) => 0.032 * (1 - t * 0.45), 10, 6);
      addPart(head, serpGeo, options.earSerpents, 0, 0, 0, castShadow);
    }
  }

  head.scale.setScalar(s);
  return head;
}

/**
 * Builds an anatomical quadruped body (chest, contoured back/abdomen, haunches,
 * 4 articulated tapered legs, and paws or hooves) pivoted at bottom-center (y = 0).
 */
export function createQuadrupedBody(
  mats: MonumentMaterialLibrary,
  bodyMat: THREE.Material,
  pawMat: THREE.Material,
  castShadow: boolean,
  spec: {
    length: number;
    width: number;
    height: number;
    legRadius: number;
    hoofed?: boolean;
    stance?: 'standing' | 'prowling' | 'rearing';
  },
): { group: THREE.Group; neckAnchor: THREE.Vector3; tailAnchor: THREE.Vector3; chestY: number } {
  const group = new THREE.Group();
  const { length, width, height, legRadius, hoofed, stance = 'standing' } = spec;

  const torsoY = height * 0.56;
  const frontZ = length * 0.34;
  const backZ = -length * 0.36;

  // Sculpted torso via 3 blended volumes: muscular chest, tapered waist, rounded haunches
  const chest = addPart(
    group,
    new THREE.SphereGeometry(width * 0.56, 12, 10),
    bodyMat,
    0,
    torsoY + (stance === 'rearing' ? 0.28 : 0.04),
    frontZ * 0.65,
    castShadow,
  );
  chest.scale.set(1.0, 1.05, 1.25);

  const belly = addPart(
    group,
    new THREE.SphereGeometry(width * 0.48, 12, 10),
    bodyMat,
    0,
    torsoY + (stance === 'rearing' ? 0.08 : -0.02),
    0,
    castShadow,
  );
  belly.scale.set(0.92, 0.9, length / (width * 0.96));

  const rump = addPart(
    group,
    new THREE.SphereGeometry(width * 0.52, 12, 10),
    bodyMat,
    0,
    torsoY + (stance === 'prowling' ? -0.06 : 0.0),
    backZ * 0.72,
    castShadow,
  );
  rump.scale.set(0.98, 1.0, 1.18);

  // Four articulated tapered legs
  const legSpreadX = width * 0.38;
  const buildLeg = (sx: number, isFront: boolean) => {
    const zBase = isFront ? frontZ * 0.78 : backZ * 0.78;
    const topY = torsoY - (isFront && stance === 'rearing' ? -0.18 : 0.05);

    let pts: THREE.Vector3[];
    if (isFront && stance === 'rearing') {
      pts = [
        new THREE.Vector3(sx * legSpreadX, topY, zBase),
        new THREE.Vector3(sx * (legSpreadX + 0.08), topY - 0.16, zBase + 0.32),
        new THREE.Vector3(sx * (legSpreadX + 0.04), topY - 0.32, zBase + 0.48),
      ];
    } else if (isFront) {
      pts = [
        new THREE.Vector3(sx * legSpreadX, topY, zBase),
        new THREE.Vector3(sx * legSpreadX * 0.96, topY * 0.48, zBase + 0.08),
        new THREE.Vector3(sx * legSpreadX * 0.94, 0.06, zBase + 0.12),
      ];
    } else {
      pts = [
        new THREE.Vector3(sx * legSpreadX, topY, zBase),
        new THREE.Vector3(sx * legSpreadX * 1.02, topY * 0.52, zBase - 0.14),
        new THREE.Vector3(sx * legSpreadX * 0.95, 0.06, zBase - 0.04),
      ];
    }

    const legGeo = createTaperedTubeGeometry(
      pts,
      (t) => legRadius * (1.28 - t * 0.55),
      10,
      7,
    );
    addPart(group, legGeo, bodyMat, 0, 0, 0, castShadow);

    const end = pts[pts.length - 1];
    if (hoofed) {
      addPart(
        group,
        new THREE.CylinderGeometry(legRadius * 0.72, legRadius * 0.95, 0.12, 7),
        pawMat,
        end.x,
        Math.max(0.06, end.y),
        end.z,
        castShadow,
      );
    } else {
      const paw = addPart(
        group,
        new THREE.SphereGeometry(legRadius * 0.95, 8, 6),
        pawMat,
        end.x,
        Math.max(0.06, end.y),
        end.z + 0.06,
        castShadow,
      );
      paw.scale.set(1.0, 0.65, 1.35);
    }
  };

  buildLeg(-1, true);
  buildLeg(1, true);
  buildLeg(-1, false);
  buildLeg(1, false);

  return {
    group,
    neckAnchor: new THREE.Vector3(
      0,
      torsoY + (stance === 'rearing' ? 0.5 : 0.2),
      frontZ * 0.92,
    ),
    tailAnchor: new THREE.Vector3(0, torsoY + 0.08, backZ * 1.05),
    chestY: torsoY,
  };
}

/**
 * Builds a realistic sculpted dragon/serpent head with elongated jaws,
 * snout ridges, glowing eyes, optional whiskers, and horns.
 */
export function createDragonSerpentHead(
  mats: MonumentMaterialLibrary,
  headMat: THREE.Material,
  castShadow: boolean,
  options?: {
    scale?: number;
    horned?: boolean;
    whiskers?: boolean;
    eyeMat?: THREE.Material;
    openJaw?: boolean;
  },
): THREE.Group {
  const head = new THREE.Group();
  const s = options?.scale ?? 1.0;

  // Cranium
  const cranium = addPart(head, new THREE.SphereGeometry(0.24, 10, 8), headMat, 0, 0.04, -0.02, castShadow);
  cranium.scale.set(1.05, 0.85, 1.25);

  // Upper snout
  const snout = addPart(head, new THREE.ConeGeometry(0.18, 0.44, 7), headMat, 0, 0.02, 0.28, castShadow);
  snout.rotation.x = Math.PI / 2;
  snout.scale.set(1.0, 1.0, 0.62);

  // Lower jaw
  const jaw = addPart(head, new THREE.ConeGeometry(0.14, 0.38, 6), headMat, 0, options?.openJaw ? -0.11 : -0.06, 0.24, castShadow);
  jaw.rotation.x = Math.PI / 2 + (options?.openJaw ? 0.25 : 0);
  jaw.scale.set(0.9, 1.0, 0.45);

  // Fangs if jaw open
  if (options?.openJaw) {
    for (const side of [-1, 1]) {
      const f = addPart(head, new THREE.ConeGeometry(0.022, 0.09, 5), mats.ivoryHorn, side * 0.075, -0.04, 0.36, false);
      f.rotation.x = Math.PI;
    }
  }

  // Gleaming brow ridges & eyes
  const eyeMat = options?.eyeMat ?? mats.eyeGold;
  for (const side of [-1, 1]) {
    addPart(head, new THREE.SphereGeometry(0.048, 8, 6), eyeMat, side * 0.145, 0.09, 0.1, false);
    addPart(head, new THREE.SphereGeometry(0.024, 6, 6), mats.eyeDark, side * 0.175, 0.09, 0.12, false);
  }

  // Branching dragon antlers/horns
  if (options?.horned) {
    for (const side of [-1, 1]) {
      const hornPts = [
        new THREE.Vector3(side * 0.12, 0.16, -0.06),
        new THREE.Vector3(side * 0.24, 0.34, -0.26),
        new THREE.Vector3(side * 0.3, 0.52, -0.42),
      ];
      addPart(head, createTaperedTubeGeometry(hornPts, (t) => 0.042 * (1 - t * 0.72), 10, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
    }
  }

  // Flowing Chinese dragon whiskers
  if (options?.whiskers) {
    for (const side of [-1, 1]) {
      const wPts = [
        new THREE.Vector3(side * 0.1, -0.01, 0.36),
        new THREE.Vector3(side * 0.28, -0.06, 0.42),
        new THREE.Vector3(side * 0.42, 0.06, 0.28),
      ];
      addPart(head, createTaperedTubeGeometry(wPts, (t) => 0.018 * (1 - t * 0.65), 8, 5), mats.gold, 0, 0, 0, false);
    }
  }

  head.scale.setScalar(s);
  return head;
}

/**
 * Builds a carved multi-tiered Chinese rocky outcrop or mountain pedestal.
 */
export function createMountainCrag(
  mat: THREE.Material,
  radius: number,
  height: number,
  castShadow: boolean,
  accentMat?: THREE.Material,
): THREE.Group {
  const crag = new THREE.Group();
  const main = addPart(crag, new THREE.CylinderGeometry(radius * 0.58, radius, height, 7), mat, 0, height * 0.5, 0, castShadow);
  main.scale.set(1.06, 1, 0.94);

  const spur1 = addPart(crag, new THREE.DodecahedronGeometry(radius * 0.54, 0), mat, -radius * 0.52, height * 0.32, radius * 0.28, castShadow);
  spur1.scale.set(1.1, 0.85, 0.9);
  const spur2 = addPart(crag, new THREE.DodecahedronGeometry(radius * 0.48, 0), accentMat ?? mat, radius * 0.5, height * 0.26, -radius * 0.25, castShadow);
  spur2.scale.set(0.95, 0.78, 1.1);
  return crag;
}
