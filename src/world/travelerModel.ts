import * as THREE from 'three';
import type { MonumentMaterialLibrary } from './sculptureMaterials';

export interface TravelerRigHandle {
  root: THREE.Group;
  travelerGroup: THREE.Group;
  boatGroup: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  lanternGlow: THREE.Mesh;
  sailMesh: THREE.Mesh;
  wakeLeft: THREE.Mesh;
  wakeRight: THREE.Mesh;
  shadowDisc: THREE.Mesh;
  updatePose: (
    walkPhase: number,
    speed: number,
    boatBlend: number,
    time: number,
  ) => void;
  dispose: () => void;
}

/**
 * Builds a composite multi-part classical Shan Hai Jing wanderer-cartographer (douli bamboo hat,
 * flowing indigo-jade travel robe, cinnabar sash, scroll satchel, walking staff with hanging lantern)
 * paired with an automatic wooden classical Chinese junk/sampan sailboat (curved hull, battened
 * parchment sail, bow lantern, rudder, and animated foam wake) that blooms smoothly on water.
 */
export const TRAVELER_MODEL_SCALE = 0.56;

export function buildTravelerAndBoat(
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
): TravelerRigHandle {
  const root = new THREE.Group();
  root.name = 'explorer-traveler-root';
  root.scale.setScalar(TRAVELER_MODEL_SCALE);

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

  // Dedicated traveler & boat PBR materials with varied roughness/metalness
  const robeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x264854, // mineral indigo-teal scholar's cloak
      roughness: 0.78,
      metalness: 0.05,
    }),
  );
  const innerTunicMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xdfd4bc, // natural woven hemp tunic
      roughness: 0.84,
      metalness: 0.02,
    }),
  );
  const sashMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xa62b22, // cinnabar waist sash
      roughness: 0.65,
      metalness: 0.06,
    }),
  );
  const hatMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc8a363, // woven bamboo douli hat
      roughness: 0.78,
      metalness: 0.04,
      side: THREE.DoubleSide,
    }),
  );
  const woodHullMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x6b4226, // lacquered cedar boat hull
      roughness: 0.56,
      metalness: 0.08,
    }),
  );
  const darkWoodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x3b2618, // aged walnut bamboo staff, mast, boots, and rudder
      roughness: 0.74,
      metalness: 0.05,
    }),
  );
  const deckMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9c744c, // warm pine deck boards
      roughness: 0.82,
      metalness: 0.03,
    }),
  );
  const sailMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf4ead3, // sunlit parchment silk lugsail
      roughness: 0.72,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
  );
  const lanternMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffd57e,
      emissive: 0xff9e2c,
      emissiveIntensity: 0.85,
      roughness: 0.25,
      metalness: 0.1,
    }),
  );
  const wakeMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xf5f0e2,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );

  // Soft contact shadow disc on land (cloned material so water fade does not affect monument shadows)
  const travelerShadowMat = trackMat(mats.shadowMat.clone());
  const shadowDisc = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(0.68, 20)),
    travelerShadowMat,
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.025;
  root.add(shadowDisc);

  // =========================================================================
  // 1. COMPOSITE 3RD-PERSON TRAVELER (pivoted bottom-center at y = 0)
  // =========================================================================
  const travelerGroup = new THREE.Group();
  travelerGroup.name = 'traveler-character';
  root.add(travelerGroup);

  // Articulated legs
  const legGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.07, 0.58, 8));
  legGeo.translate(0, -0.29, 0);
  const bootGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.1, 0.24));
  bootGeo.translate(0, -0.58, 0.04);

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.14, 0.62, 0);
  const leftLegMesh = new THREE.Mesh(legGeo, mats.obsidian);
  const leftBoot = new THREE.Mesh(bootGeo, darkWoodMat);
  leftLegMesh.castShadow = castShadow;
  leftLeg.add(leftLegMesh, leftBoot);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.14, 0.62, 0);
  const rightLegMesh = new THREE.Mesh(legGeo, mats.obsidian);
  const rightBoot = new THREE.Mesh(bootGeo, darkWoodMat);
  rightLegMesh.castShadow = castShadow;
  rightLeg.add(rightLegMesh, rightBoot);
  travelerGroup.add(leftLeg, rightLeg);

  // Flowing tapered scholar coat (closed watertight LatheGeometry silhouette)
  const coatPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.36, 0.0),
    new THREE.Vector2(0.31, 0.25),
    new THREE.Vector2(0.24, 0.55),
    new THREE.Vector2(0.22, 0.82),
    new THREE.Vector2(0.27, 1.02),
    new THREE.Vector2(0.16, 1.1),
    new THREE.Vector2(0.0, 1.1),
  ];
  const coatGeo = trackGeo(new THREE.LatheGeometry(coatPoints, 14));
  const coatMesh = new THREE.Mesh(coatGeo, robeMat);
  coatMesh.position.y = 0.24;
  coatMesh.castShadow = castShadow;
  coatMesh.receiveShadow = true;
  travelerGroup.add(coatMesh);

  // Front hemp tunic lapel & cinnabar waist sash
  const lapel = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.23, 0.45, 10)), innerTunicMat);
  lapel.position.set(0, 1.05, 0.05);
  travelerGroup.add(lapel);

  const sash = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.235, 0.045, 8, 18)), sashMat);
  sash.rotation.x = Math.PI / 2;
  sash.position.y = 0.84;
  travelerGroup.add(sash);

  // Head + woven bamboo conical douli hat (斗笠)
  const head = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.165, 12, 10)), mats.skin);
  head.position.y = 1.48;
  head.castShadow = castShadow;
  travelerGroup.add(head);

  // Reverse points bottom-to-top so LatheGeometry winds normals outward/upward cleanly
  const hatPoints = [
    new THREE.Vector2(0.55, -0.02),
    new THREE.Vector2(0.58, 0.01),
    new THREE.Vector2(0.36, 0.13),
    new THREE.Vector2(0.16, 0.24),
    new THREE.Vector2(0.0, 0.29),
  ];
  const hatGeo = trackGeo(new THREE.LatheGeometry(hatPoints, 20));
  const hatMesh = new THREE.Mesh(hatGeo, hatMat);
  hatMesh.position.y = 1.48;
  hatMesh.castShadow = castShadow;
  travelerGroup.add(hatMesh);

  const hatBrimTrim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.56, 0.02, 6, 20)), darkWoodMat);
  hatBrimTrim.rotation.x = Math.PI / 2;
  hatBrimTrim.position.y = 1.49;
  travelerGroup.add(hatBrimTrim);

  const hatFinial = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.055, 8, 8)), mats.bronze);
  hatFinial.position.y = 1.78;
  travelerGroup.add(hatFinial);

  // Scroll backpack satchel on traveler's back (distinctive back silhouette in 3rd-person view!)
  const packGroup = new THREE.Group();
  packGroup.position.set(0, 1.05, -0.24);
  const packBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.44, 0.18)), darkWoodMat);
  packBody.castShadow = castShadow;
  packGroup.add(packBody);

  // Two rolled Shan Hai Jing parchment scrolls tucked diagonally above pack
  const scrollGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.48, 10));
  const scrollA = new THREE.Mesh(scrollGeo, innerTunicMat);
  scrollA.position.set(-0.08, 0.22, -0.02);
  scrollA.rotation.z = 0.24;
  const scrollB = new THREE.Mesh(scrollGeo, sashMat);
  scrollB.position.set(0.09, 0.2, 0.01);
  scrollB.rotation.z = -0.2;
  packGroup.add(scrollA, scrollB);
  travelerGroup.add(packGroup);

  // Articulated arms (right arm carries bamboo walking staff + glowing brass lantern)
  const sleeveGeo = trackGeo(new THREE.CylinderGeometry(0.075, 0.115, 0.48, 8));
  sleeveGeo.translate(0, -0.22, 0);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.29, 1.24, 0);
  const leftSleeve = new THREE.Mesh(sleeveGeo, robeMat);
  leftSleeve.rotation.z = 0.14;
  leftSleeve.castShadow = castShadow;
  leftArm.add(leftSleeve);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.29, 1.24, 0);
  const rightSleeve = new THREE.Mesh(sleeveGeo, robeMat);
  rightSleeve.rotation.z = -0.14;
  rightSleeve.castShadow = castShadow;
  rightArm.add(rightSleeve);

  // Bamboo traveler staff + dangling warm amber lantern
  const staff = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.026, 0.032, 1.85, 8)), darkWoodMat);
  staff.position.set(0.11, -0.14, 0.14);
  staff.rotation.x = 0.1;
  staff.castShadow = castShadow;
  rightArm.add(staff);

  const lanternHook = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.05, 0.012, 6, 12)), mats.bronze);
  lanternHook.position.set(0.11, 0.72, 0.24);
  rightArm.add(lanternHook);

  const lanternGlow = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.085, 0)), lanternMat);
  lanternGlow.position.set(0.11, 0.6, 0.26);
  rightArm.add(lanternGlow);

  travelerGroup.add(leftArm, rightArm);

  // =========================================================================
  // 2. COMPOSITE CLASSICAL CHINESE WOODEN SAILBOAT / SAMPAN (y = 0 waterline)
  // =========================================================================
  const boatGroup = new THREE.Group();
  boatGroup.name = 'traveler-boat';
  boatGroup.visible = false;
  boatGroup.scale.setScalar(0.001);
  root.add(boatGroup);

  // Sculpted curved sampan hull (extruded side profile or tapered multi-section hull)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(0, 1.85); // pointed upturned prow (+Z forward)
  hullShape.quadraticCurveTo(0.86, 0.95, 0.78, -0.35);
  hullShape.quadraticCurveTo(0.68, -1.45, 0.44, -1.78);
  hullShape.lineTo(-0.44, -1.78);
  hullShape.quadraticCurveTo(-0.68, -1.45, -0.78, -0.35);
  hullShape.quadraticCurveTo(-0.86, 0.95, 0, 1.85);

  const hullGeo = trackGeo(
    new THREE.ExtrudeGeometry(hullShape, {
      depth: 0.46,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.08,
      bevelSegments: 2,
    }),
  );
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.translate(0, 0.42, 0);
  const hullMesh = new THREE.Mesh(hullGeo, woodHullMat);
  hullMesh.castShadow = castShadow;
  hullMesh.receiveShadow = true;
  boatGroup.add(hullMesh);

  // Recessed warm pine inner deck & benches
  const deckMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.16, 0.08, 2.55)), deckMat);
  deckMesh.position.set(0, 0.44, -0.08);
  deckMesh.receiveShadow = true;
  boatGroup.add(deckMesh);

  // Upturned ornamental prow crest + bronze trim band
  const prowTip = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.18, 0.68, 6)), woodHullMat);
  prowTip.position.set(0, 0.68, 1.72);
  prowTip.rotation.x = 0.52;
  prowTip.castShadow = castShadow;
  boatGroup.add(prowTip);

  const prowLantern = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.11, 0)), lanternMat);
  prowLantern.position.set(0, 0.98, 1.92);
  boatGroup.add(prowLantern);

  // Stern curved wooden rudder
  const rudder = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.64, 0.46)), darkWoodMat);
  rudder.position.set(0, 0.22, -1.96);
  rudder.rotation.x = -0.25;
  boatGroup.add(rudder);

  // Tall bamboo mast + battened Chinese junk lugsail (slightly offset forward so traveler stands clearly visible in aft/midship)
  const mast = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.045, 0.068, 3.05, 8)), darkWoodMat);
  mast.position.set(0, 1.92, 0.56);
  mast.castShadow = castShadow;
  boatGroup.add(mast);

  // Slightly billowed curved sail
  const sailGeo = trackGeo(new THREE.PlaneGeometry(1.48, 2.05, 6, 6));
  const sailPos = sailGeo.attributes.position;
  for (let i = 0; i < sailPos.count; i++) {
    const sx = sailPos.getX(i);
    const sy = sailPos.getY(i);
    const billow = Math.cos((sx / 0.74) * Math.PI * 0.5) * 0.24 + Math.cos((sy / 1.02) * Math.PI * 0.5) * 0.1;
    sailPos.setZ(i, billow);
  }
  sailGeo.computeVertexNormals();
  const sailMesh = new THREE.Mesh(sailGeo, sailMat);
  sailMesh.position.set(0.08, 2.15, 0.62);
  sailMesh.rotation.y = 0.28; // angled cleanly so traveler behind mast stays crisp and unobstructed
  sailMesh.castShadow = castShadow;
  boatGroup.add(sailMesh);

  // Horizontal bamboo sail battens & vermilion pennant flag at masthead
  const battenGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 1.54, 6));
  battenGeo.rotateZ(Math.PI / 2);
  for (let b = -1; b <= 1; b++) {
    const batten = new THREE.Mesh(battenGeo, darkWoodMat);
    batten.position.set(0.08, 2.15 + b * 0.62, 0.76);
    batten.rotation.y = 0.28;
    boatGroup.add(batten);
  }

  const pennant = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.1, 0.55, 4)), sashMat);
  pennant.position.set(0, 3.42, 0.34);
  pennant.rotation.x = -Math.PI / 2;
  boatGroup.add(pennant);

  // V-shaped white foam water wake ribbons trailing behind the stern
  const wakeGeo = trackGeo(new THREE.PlaneGeometry(0.32, 2.4));
  wakeGeo.rotateX(-Math.PI / 2);
  wakeGeo.translate(0, 0.03, -1.2);
  const wakeLeft = new THREE.Mesh(wakeGeo, wakeMat);
  wakeLeft.position.set(-0.48, 0.02, -1.55);
  wakeLeft.rotation.y = -0.28;
  const wakeRight = new THREE.Mesh(wakeGeo, wakeMat);
  wakeRight.position.set(0.48, 0.02, -1.55);
  wakeRight.rotation.y = 0.28;
  boatGroup.add(wakeLeft, wakeRight);

  const updatePose = (
    walkPhase: number,
    speed: number,
    boatBlend: number,
    time: number,
  ) => {
    const isMoving = speed > 0.18;
    const landFactor = 1 - boatBlend;

    // 1. Land gait cycle synced to distance traveled (zero skating)
    const stride = isMoving ? Math.min(1, speed / 3.4) * landFactor : 0;
    const swing = Math.sin(walkPhase) * 0.62 * stride;
    leftLeg.rotation.x = swing;
    rightLeg.rotation.x = -swing;
    leftArm.rotation.x = -swing * 0.65;
    rightArm.rotation.x = swing * 0.35 - boatBlend * 0.15;

    // Subtle vertical stride bounce on land; steady seated/standing height on boat deck
    const strideBounce = Math.abs(Math.sin(walkPhase)) * 0.09 * stride;
    const deckLift = boatBlend * 0.46;
    travelerGroup.position.y = strideBounce + deckLift;
    travelerGroup.position.z = -boatBlend * 0.48; // stand aft of the mast on the boat deck

    // Gentle forward lean while sprinting on land
    travelerGroup.rotation.x = stride * 0.08;

    // Contact shadow visible on land, fades out on boat
    shadowDisc.visible = boatBlend < 0.7;
    (shadowDisc.material as THREE.MeshBasicMaterial).opacity = 0.42 * landFactor;

    // 2. Boat smooth bloom, wave bob/pitch/roll, sail billow, and wake scale
    const showBoat = boatBlend > 0.02;
    boatGroup.visible = showBoat;
    if (showBoat) {
      const eased = boatBlend * boatBlend * (3 - 2 * boatBlend);
      boatGroup.scale.setScalar(Math.max(0.001, eased));
      const speedNorm = Math.min(1, speed / 12);
      boatGroup.rotation.z = Math.sin(time * 2.1) * 0.055;
      boatGroup.rotation.x = Math.cos(time * 1.7) * 0.04 - speedNorm * 0.06;
      sailMesh.rotation.y = 0.26 + Math.sin(time * 1.9) * 0.06 + speedNorm * 0.08;

      const wakeScaleZ = 0.25 + speedNorm * 1.25;
      wakeLeft.scale.set(1, 1, wakeScaleZ);
      wakeRight.scale.set(1, 1, wakeScaleZ);
      wakeMat.opacity = (0.14 + speedNorm * 0.48) * eased;
    }

    // Subtle lantern pulse
    lanternGlow.rotation.y = time * 1.4;
  };

  return {
    root,
    travelerGroup,
    boatGroup,
    leftLeg,
    rightLeg,
    leftArm,
    rightArm,
    lanternGlow,
    sailMesh,
    wakeLeft,
    wakeRight,
    shadowDisc,
    updatePose,
    dispose: () => {
      ownedGeos.forEach((g) => g.dispose());
      ownedMats.forEach((m) => m.dispose());
    },
  };
}
