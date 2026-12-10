import * as THREE from 'three';
import type { KunpengSimState } from '../kunpengLogic';
import { createTaperedTubeGeometry } from '../sculpturePrimitives';

export interface KunpengModelHandle {
  root: THREE.Group;
  update: (state: KunpengSimState, animTime: number) => void;
  setPreviewPose: (animTime: number) => void;
  dispose: () => void;
}

function createKunpengScaleTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#1d4664');
  grad.addColorStop(0.5, '#2b6788');
  grad.addColorStop(1, '#3d839e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  // Subtle celestial scales & starlight flecks
  ctx.strokeStyle = 'rgba(182, 232, 240, 0.24)';
  ctx.lineWidth = 1.2;
  for (let row = 0; row < 8; row++) {
    const y = row * 16;
    const xOff = (row % 2) * 10;
    for (let col = -1; col < 14; col++) {
      const x = col * 20 + xOff;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }

  ctx.fillStyle = 'rgba(248, 224, 158, 0.35)';
  for (let i = 0; i < 48; i++) {
    const sx = (i * 53 + 17) % 256;
    const sy = (i * 31 + 11) % 128;
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 2) + 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

/**
 * Builds the articulated multi-part 3D sculpture of 鲲鹏 (Kunpeng):
 * a colossal midnight-azurite leviathan fish with wide celadon-and-gold Peng wings,
 * sweeping crescent tail fluke, dorsal crest, moon-gold eyes, twin barbels, and mist ribbons.
 */
export function buildKunpengModel(castShadow = false): KunpengModelHandle {
  const root = new THREE.Group();
  root.name = 'kunpeng-leviathan';

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const scaleTex = createKunpengScaleTexture();
  const ownedGeos: THREE.BufferGeometry[] = [];
  const ownedMats: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    ownedGeos.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    ownedMats.push(m);
    return m;
  };

  // Smooth translucent material set allowing gentle fade-in / fade-out in the northern sky
  // (`fog: false` keeps celestial silhouette luminous against the starry sky dome like Moon & Stars)
  const dorsalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: scaleTex ? 0xffffff : 0x2a688a,
      map: scaleTex,
      emissive: new THREE.Color(0x2b6d92),
      emissiveIntensity: 0.62,
      roughness: 0.34,
      metalness: 0.24,
      transparent: true,
      opacity: 1,
      fog: false,
    }),
  );

  const bellyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf0e4c6,
      emissive: new THREE.Color(0x635b3f),
      emissiveIntensity: 0.46,
      roughness: 0.54,
      metalness: 0.12,
      transparent: true,
      opacity: 1,
      fog: false,
    }),
  );

  const finMembraneMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x67b3c0,
      emissive: new THREE.Color(0x368496),
      emissiveIntensity: 0.65,
      roughness: 0.28,
      metalness: 0.18,
      transparent: true,
      opacity: 0.94,
      fog: false,
    }),
  );

  const goldTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf0ca72,
      emissive: new THREE.Color(0xb68128),
      emissiveIntensity: 0.58,
      roughness: 0.28,
      metalness: 0.62,
      transparent: true,
      opacity: 1,
      fog: false,
    }),
  );

  const eyeGoldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffe484,
      emissive: new THREE.Color(0xf6ae2d),
      emissiveIntensity: 1.0,
      roughness: 0.14,
      metalness: 0.2,
      transparent: true,
      opacity: 1,
      fog: false,
    }),
  );

  const eyePupilMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0e1822,
      roughness: 0.12,
      metalness: 0.1,
      transparent: true,
      opacity: 1,
      fog: false,
    }),
  );

  const wakeMistMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xbfeaf0,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      fog: false,
    }),
  );

  const baseOpacities = new Map<THREE.Material, number>([
    [dorsalMat, 1],
    [bellyMat, 1],
    [finMembraneMat, 0.94],
    [goldTrimMat, 1],
    [eyeGoldMat, 1],
    [eyePupilMat, 1],
    [wakeMistMat, 0.42],
  ]);

  // 1. Sleek Leviathan Torso (LatheGeometry rotated to align with +Z forward)
  const torsoProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -3.55), // Tail peduncle junction
    new THREE.Vector2(0.24, -3.2),
    new THREE.Vector2(0.46, -2.35),
    new THREE.Vector2(0.72, -1.2),
    new THREE.Vector2(0.92, 0.0),
    new THREE.Vector2(1.02, 1.05),
    new THREE.Vector2(0.96, 1.95),
    new THREE.Vector2(0.74, 2.75),
    new THREE.Vector2(0.42, 3.35),
    new THREE.Vector2(0.0, 3.65), // Rounded cetacean prow
  ];
  const torsoGeo = trackGeo(new THREE.LatheGeometry(torsoProfile, 18));
  torsoGeo.rotateX(Math.PI / 2);
  const torsoMesh = new THREE.Mesh(torsoGeo, dorsalMat);
  torsoMesh.scale.set(1.02, 0.86, 1.0);
  torsoMesh.castShadow = castShadow;
  bodyPivot.add(torsoMesh);

  // 2. Luminous Pale-Gold Ventral Belly Keel (contrasts cleanly against dark sky when viewed from ground)
  const bellyGeo = trackGeo(new THREE.SphereGeometry(0.88, 16, 12));
  const bellyMesh = new THREE.Mesh(bellyGeo, bellyMat);
  bellyMesh.position.set(0, -0.34, 0.35);
  bellyMesh.scale.set(0.88, 0.56, 3.05);
  bodyPivot.add(bellyMesh);

  // Chin / throat ridge plate
  const chinGeo = trackGeo(new THREE.ConeGeometry(0.48, 1.5, 8));
  chinGeo.rotateX(Math.PI / 2);
  const chinMesh = new THREE.Mesh(chinGeo, bellyMat);
  chinMesh.position.set(0, -0.26, 2.72);
  chinMesh.scale.set(1.05, 0.5, 1.0);
  bodyPivot.add(chinMesh);

  // 3. Sculpted Brow Ridge, Moon-Gold Eyes & Flowing Carp-Dragon Barbels
  const browShape = new THREE.Shape();
  browShape.moveTo(0, 0);
  browShape.quadraticCurveTo(0.42, 0.28, 0.92, 0.14);
  browShape.quadraticCurveTo(0.55, -0.06, 0, -0.08);
  browShape.closePath();
  const browGeo = trackGeo(
    new THREE.ExtrudeGeometry(browShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
    }),
  );
  browGeo.rotateY(Math.PI / 2);

  for (const side of [-1, 1] as const) {
    const eyeSclera = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.16, 10, 8)),
      eyeGoldMat,
    );
    eyeSclera.position.set(side * 0.64, 0.18, 2.48);
    eyeSclera.scale.set(0.55, 0.85, 1.25);
    bodyPivot.add(eyeSclera);

    const pupil = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.085, 8, 6)),
      eyePupilMat,
    );
    pupil.position.set(side * 0.71, 0.18, 2.52);
    pupil.scale.set(0.5, 0.9, 0.8);
    bodyPivot.add(pupil);

    const brow = new THREE.Mesh(browGeo, goldTrimMat);
    brow.position.set(side * 0.56, 0.33, 2.65);
    brow.rotation.y = side * 0.24;
    brow.rotation.z = side * -0.18;
    bodyPivot.add(brow);

    // Sweeping celestial whisker barbel
    const barbelPts = [
      new THREE.Vector3(side * 0.34, -0.04, 3.25),
      new THREE.Vector3(side * 0.96, -0.22, 2.95),
      new THREE.Vector3(side * 1.62, 0.04, 1.85),
      new THREE.Vector3(side * 2.15, 0.32, 0.65),
    ];
    const barbelGeo = trackGeo(
      createTaperedTubeGeometry(barbelPts, (t) => 0.072 * (1 - t * 0.78), 14, 6),
    );
    bodyPivot.add(new THREE.Mesh(barbelGeo, goldTrimMat));
  }

  // 4. Sweeping Dorsal Crest Sail Fin
  const dorsalShape = new THREE.Shape();
  dorsalShape.moveTo(0, 0);
  dorsalShape.quadraticCurveTo(0.85, 1.38, -1.65, 1.22);
  dorsalShape.quadraticCurveTo(-2.1, 0.52, -2.55, 0.0);
  dorsalShape.closePath();
  const dorsalGeo = trackGeo(
    new THREE.ExtrudeGeometry(dorsalShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
      curveSegments: 10,
    }),
  );
  dorsalGeo.rotateY(Math.PI / 2);
  const dorsalMesh = new THREE.Mesh(dorsalGeo, finMembraneMat);
  dorsalMesh.position.set(-0.045, 0.74, 0.85);
  dorsalMesh.castShadow = castShadow;
  bodyPivot.add(dorsalMesh);

  // Gold dorsal spine rib
  const spinePts = [
    new THREE.Vector3(0, 0.78, 1.05),
    new THREE.Vector3(0, 1.32, 0.15),
    new THREE.Vector3(0, 1.26, -1.05),
    new THREE.Vector3(0, 0.62, -2.1),
  ];
  bodyPivot.add(
    new THREE.Mesh(
      trackGeo(createTaperedTubeGeometry(spinePts, (t) => 0.085 * (1 - t * 0.65), 14, 6)),
      goldTrimMat,
    ),
  );

  // 5. Colossal Articulated Peng Wings ("其翼若垂天之云" — wings like clouds hung from heaven)
  const buildPengWing = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.72, 0.14, 0.72);

    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0.35);
    wingShape.quadraticCurveTo(2.1, 1.45, 5.45, 0.25); // Sweeping leading edge out to +X
    wingShape.quadraticCurveTo(4.35, -1.42, 2.75, -1.55); // Scalloped trailing bay
    wingShape.quadraticCurveTo(1.45, -1.92, 0, -1.05);
    wingShape.closePath();

    const mainWingGeo = trackGeo(
      new THREE.ExtrudeGeometry(wingShape, {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.045,
        bevelSize: 0.04,
        bevelSegments: 2,
        curveSegments: 12,
      }),
    );
    mainWingGeo.rotateX(-Math.PI / 2);

    const wingMesh = new THREE.Mesh(mainWingGeo, finMembraneMat);
    if (side === -1) {
      wingMesh.scale.x = -1;
    }
    wingMesh.castShadow = castShadow;
    pivot.add(wingMesh);

    // Sculpted primary cloud-feather tips fanning off the outer trailing edge
    const featherShape = new THREE.Shape();
    featherShape.moveTo(0, 0);
    featherShape.quadraticCurveTo(0.85, 0.22, 1.85, -0.05);
    featherShape.quadraticCurveTo(0.9, -0.26, 0, -0.14);
    featherShape.closePath();
    const featherGeo = trackGeo(
      new THREE.ExtrudeGeometry(featherShape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2,
      }),
    );
    featherGeo.rotateX(-Math.PI / 2);

    for (let i = 0; i < 4; i++) {
      const f = i / 3;
      const feather = new THREE.Mesh(featherGeo, i % 2 === 0 ? goldTrimMat : dorsalMat);
      feather.position.set(side * (2.6 + f * 2.15), 0.02 - f * 0.04, -0.95 + f * 0.42);
      if (side === -1) {
        feather.scale.x = -1;
      }
      feather.rotation.y = side * (-0.32 - f * 0.28);
      feather.scale.multiplyScalar(1.0 - f * 0.2);
      pivot.add(feather);
    }

    // Gilded leading-edge wing spar
    const sparPts = [
      new THREE.Vector3(0, 0.08, 0.34),
      new THREE.Vector3(side * 1.9, 0.18, 0.78),
      new THREE.Vector3(side * 3.8, 0.14, 0.56),
      new THREE.Vector3(side * 5.35, 0.04, 0.18),
    ];
    pivot.add(
      new THREE.Mesh(
        trackGeo(createTaperedTubeGeometry(sparPts, (t) => 0.14 * (1 - t * 0.76), 14, 6)),
        goldTrimMat,
      ),
    );

    // Ethereal tapered mist ribbon streaming gracefully from the wingtip
    const wingWakePts = [
      new THREE.Vector3(side * 5.25, 0.03, 0.12),
      new THREE.Vector3(side * 5.45, 0.06, -1.1),
      new THREE.Vector3(side * 5.2, -0.04, -2.55),
      new THREE.Vector3(side * 5.38, 0.02, -3.9),
    ];
    const mistRibbonGeo = trackGeo(
      createTaperedTubeGeometry(wingWakePts, (t) => 0.12 * (1 - t * 0.9), 14, 5, { squashY: 0.35 }),
    );
    pivot.add(new THREE.Mesh(mistRibbonGeo, wakeMistMat));

    return pivot;
  };

  const leftWingPivot = buildPengWing(-1);
  const rightWingPivot = buildPengWing(1);
  bodyPivot.add(leftWingPivot, rightWingPivot);

  // 6. Articulated Caudal Tail & Crescent Whale-Fish Fluke
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0, -3.2);
  bodyPivot.add(tailPivot);

  const tailStalkPts = [
    new THREE.Vector3(0, 0, 0.2),
    new THREE.Vector3(0, 0.05, -0.85),
    new THREE.Vector3(0, 0.12, -1.95),
  ];
  tailPivot.add(
    new THREE.Mesh(
      trackGeo(createTaperedTubeGeometry(tailStalkPts, (t) => 0.34 * (1 - t * 0.55), 12, 8)),
      dorsalMat,
    ),
  );

  // Sweeping horizontal crescent fluke
  const flukeShape = new THREE.Shape();
  flukeShape.moveTo(0, 0.2);
  flukeShape.quadraticCurveTo(1.25, 0.05, 2.35, -1.05);
  flukeShape.quadraticCurveTo(1.2, -0.55, 0, -0.32);
  flukeShape.quadraticCurveTo(-1.2, -0.55, -2.35, -1.05);
  flukeShape.quadraticCurveTo(-1.25, 0.05, 0, 0.2);
  flukeShape.closePath();

  const flukeGeo = trackGeo(
    new THREE.ExtrudeGeometry(flukeShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
      curveSegments: 10,
    }),
  );
  flukeGeo.rotateX(-Math.PI / 2);
  const flukeMesh = new THREE.Mesh(flukeGeo, finMembraneMat);
  flukeMesh.position.set(0, 0.1, -1.85);
  flukeMesh.castShadow = castShadow;
  tailPivot.add(flukeMesh);

  // Gold edge trim on tail fluke
  const flukeCenterOrb = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.18, 8, 6)),
    goldTrimMat,
  );
  flukeCenterOrb.position.set(0, 0.12, -1.95);
  flukeCenterOrb.scale.set(1.4, 0.65, 1.6);
  tailPivot.add(flukeCenterOrb);

  // Twin flowing starlight mist wakes streaming behind the tail fluke
  for (const side of [-1, 1] as const) {
    const tailWakePts = [
      new THREE.Vector3(side * 0.42, 0.1, -2.05),
      new THREE.Vector3(side * 0.68, 0.16, -3.35),
      new THREE.Vector3(side * 0.48, 0.04, -4.8),
      new THREE.Vector3(side * 0.72, 0.1, -6.2),
    ];
    const centerWakeGeo = trackGeo(
      createTaperedTubeGeometry(tailWakePts, (t) => 0.16 * (1 - t * 0.9), 14, 5, { squashY: 0.4 }),
    );
    tailPivot.add(new THREE.Mesh(centerWakeGeo, wakeMistMat));
  }

  const applyOpacity = (alpha: number) => {
    const a = Math.max(0, Math.min(1, alpha));
    for (const [mat, base] of baseOpacities) {
      mat.opacity = base * a;
    }
    root.visible = a > 0.015;
  };

  const applyKinematics = (wingPhase: number, tailPhase: number, animTime: number) => {
    const wingAngle = Math.sin(wingPhase) * 0.24 + 0.04;
    leftWingPivot.rotation.z = -wingAngle;
    rightWingPivot.rotation.z = wingAngle;
    // Slight feathering twist during downstroke
    leftWingPivot.rotation.x = Math.cos(wingPhase) * 0.06;
    rightWingPivot.rotation.x = Math.cos(wingPhase) * 0.06;

    // Gentle sinuous swimming-in-air motion along the tail
    tailPivot.rotation.x = Math.sin(tailPhase) * 0.14;
    tailPivot.rotation.y = Math.cos(tailPhase * 0.5) * 0.08;
    bodyPivot.position.y = Math.sin(animTime * 1.4) * 0.12;
  };

  // Start hidden until Kunpeng manifests at night
  applyOpacity(0);

  return {
    root,
    update: (state: KunpengSimState, animTime: number) => {
      applyOpacity(state.opacity);
      if (!root.visible) return;

      root.position.set(state.x, state.y, state.z);
      root.rotation.order = 'YXZ';
      root.rotation.y = state.yaw;
      root.rotation.x = -state.pitch;
      root.rotation.z = state.roll;

      // Majestic cosmic scale in the northern skies (~24 world-unit wingspan)
      const scaleBreath = 2.2 + Math.sin(animTime * 0.8) * 0.04;
      root.scale.setScalar(scaleBreath);

      applyKinematics(state.wingPhase, state.tailPhase, animTime);
    },
    setPreviewPose: (animTime: number) => {
      applyOpacity(1);
      root.position.set(0, 1.35, 0);
      root.rotation.set(0.08, -0.52, -0.1);
      root.scale.setScalar(0.32);
      applyKinematics(animTime * 1.5, animTime * 2.1, animTime);
    },
    dispose: () => {
      for (const g of ownedGeos) g.dispose();
      for (const m of ownedMats) m.dispose();
      scaleTex?.dispose();
    },
  };
}
