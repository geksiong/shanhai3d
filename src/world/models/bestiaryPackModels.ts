import * as THREE from 'three';
import type { MonumentMaterialLibrary } from '../sculptureMaterials';
import type { SculptureBuilder } from './landmarksModels';
import {
  addPart,
  createDragonSerpentHead,
  createHumanDeityHead,
  createMountainCrag,
  createQuadrupedBody,
  createSculptedWing,
  createTaperedTubeGeometry,
} from '../sculpturePrimitives';

/**
 * Bespoke realistic 3D builders for the 20 Bestiary & Sacred Homelands mythic creatures
 * (SHJ-CR01 .. SHJ-CR20), honoring exact anatomical counts and markings from the classical text.
 */
export const BESTIARY_PACK_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Xingxing (狌狌): Upright-walking ape with prominent snowy white ears ("状如禺而白耳，伏行人走")
  xingxing: (mats, castShadow) => {
    const g = new THREE.Group();
    const torso = addPart(g, new THREE.CylinderGeometry(0.24, 0.28, 0.86, 9), mats.boarHide, 0, 1.12, 0, castShadow);
    torso.scale.set(1.12, 1, 0.84);
    for (const side of [-1, 1]) {
      const legPts = [
        new THREE.Vector3(side * 0.16, 0.74, 0),
        new THREE.Vector3(side * 0.18, 0.4, 0.08),
        new THREE.Vector3(side * 0.16, 0.06, 0.04),
      ];
      addPart(g, createTaperedTubeGeometry(legPts, (t) => 0.095 * (1 - t * 0.32), 8, 7), mats.boarHide, 0, 0, 0, castShadow);
      addPart(g, new THREE.SphereGeometry(0.085, 7, 6), mats.clawDark, side * 0.16, 0.05, 0.1, castShadow).scale.set(1, 0.55, 1.45);

      const armPts = [
        new THREE.Vector3(side * 0.28, 1.42, 0.02),
        new THREE.Vector3(side * 0.42, 1.05, 0.16),
        new THREE.Vector3(side * 0.36, 0.68, 0.26),
      ];
      const arm = addPart(g, createTaperedTubeGeometry(armPts, (t) => 0.075 * (1 - t * 0.3), 8, 6), mats.boarHide, 0, 0, 0, castShadow);
      arm.userData.trait = 'uprightArm';
    }

    const head = new THREE.Group();
    head.position.set(0, 1.72, 0.08);
    addPart(head, new THREE.SphereGeometry(0.23, 10, 8), mats.boarHide, 0, 0, 0, castShadow);
    addPart(head, new THREE.SphereGeometry(0.16, 9, 7), mats.skin, 0, -0.04, 0.12, castShadow);
    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.032, 7, 6), mats.eyeGold, side * 0.08, 0.04, 0.22, false);
      addPart(head, new THREE.SphereGeometry(0.016, 6, 6), mats.eyeDark, side * 0.08, 0.04, 0.242, false);
      // Iconic snowy white ears ("白耳")
      const ear = addPart(head, new THREE.ConeGeometry(0.095, 0.28, 6), mats.snowWhite, side * 0.26, 0.08, 0, castShadow);
      ear.rotation.z = -side * 0.68;
      ear.scale.set(0.75, 1, 0.45);
      ear.userData.trait = 'whiteEar';
    }
    g.add(head);
    return g;
  },

  // 2. Lushu (鹿蜀): White-headed, tiger-striped horse with billowing crimson tail ("状如马而白首，其文如虎而赤尾")
  lushu: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.tigerFur,
      mats.clawDark,
      castShadow,
      { length: 1.64, width: 0.6, height: 1.18, legRadius: 0.09, hoofed: true, stance: 'standing' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.42, neckAnchor.z + 0.22)];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.19 - t * 0.04, 10, 7), mats.tigerFur, 0, 0, 0, castShadow);

    // Pure white equine head ("白首")
    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.48, neckAnchor.z + 0.28);
    addPart(head, new THREE.SphereGeometry(0.2, 10, 8), mats.snowWhite, 0, 0.02, 0, castShadow);
    const snout = addPart(head, new THREE.ConeGeometry(0.13, 0.42, 8), mats.snowWhite, 0, -0.05, 0.28, castShadow);
    snout.rotation.x = Math.PI * 0.56;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.055, 0.2, 5), mats.snowWhite, side * 0.11, 0.24, -0.04, castShadow);
      addPart(head, new THREE.SphereGeometry(0.032, 7, 6), mats.eyeDark, side * 0.11, 0.05, 0.14, false);
    }
    g.add(head);

    // Billowing crimson horse-tail ("赤尾")
    const tPts = [
      tailAnchor,
      new THREE.Vector3(0, tailAnchor.y + 0.12, tailAnchor.z - 0.42),
      new THREE.Vector3(0.08, tailAnchor.y - 0.38, tailAnchor.z - 0.72),
    ];
    const redTail = addPart(
      g,
      createTaperedTubeGeometry(tPts, (t) => 0.1 + Math.sin(t * Math.PI) * 0.08, 12, 7),
      mats.cinnabarTip,
      0,
      0,
      0,
      castShadow,
    );
    redTail.userData.trait = 'redTail';
    redTail.userData.animRole = 'tailSway';
    return g;
  },

  // 3. Boyi (猼訑): Sheep with 9 tails, 4 ears, and 2 eyes upon its back ("状如羊，九尾四耳，其目在背")
  boyi: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.woolCream,
      mats.clawDark,
      castShadow,
      { length: 1.5, width: 0.64, height: 1.04, legRadius: 0.095, hoofed: true, stance: 'standing' },
    );
    g.add(body);

    // Two watchful golden eyes set right upon its back ("其目在背")
    for (const side of [-1, 1]) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(side * 0.16, 0.96, 0.02);
      addPart(eyeGroup, new THREE.SphereGeometry(0.08, 8, 8), mats.eyeWhite, 0, 0, 0, false).scale.set(1.1, 0.6, 1.3);
      addPart(eyeGroup, new THREE.SphereGeometry(0.048, 8, 6), mats.eyeGold, 0, 0.026, 0, false);
      addPart(eyeGroup, new THREE.SphereGeometry(0.025, 6, 6), mats.eyeDark, 0, 0.045, 0, false);
      eyeGroup.userData.trait = 'backEye';
      g.add(eyeGroup);
    }

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.34, neckAnchor.z + 0.18)];
    addPart(g, createTaperedTubeGeometry(neckPts, () => 0.19, 8, 7), mats.woolCream, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.42, neckAnchor.z + 0.24);
    addPart(head, new THREE.SphereGeometry(0.21, 10, 8), mats.woolCream, 0, 0, 0, castShadow);
    const muzzle = addPart(head, new THREE.ConeGeometry(0.12, 0.28, 7), mats.ivoryFur, 0, -0.04, 0.22, castShadow);
    muzzle.rotation.x = Math.PI * 0.54;
    // Four ears ("四耳")
    for (const side of [-1, 1]) {
      const eUpper = addPart(head, new THREE.ConeGeometry(0.065, 0.24, 6), mats.woolCream, side * 0.18, 0.14, 0.02, castShadow);
      eUpper.rotation.z = -side * 0.52;
      eUpper.userData.trait = 'boyiEar';
      const eLower = addPart(head, new THREE.ConeGeometry(0.055, 0.22, 6), mats.ivoryFur, side * 0.21, 0.0, -0.06, castShadow);
      eLower.rotation.z = -side * 1.15;
      eLower.userData.trait = 'boyiEar';
    }
    g.add(head);

    // Nine woolly sweeping tails ("九尾")
    for (let i = 0; i < 9; i++) {
      const u = (i / 8) * 2 - 1;
      const tPts = [
        tailAnchor.clone(),
        new THREE.Vector3(u * 0.55, tailAnchor.y + 0.38, tailAnchor.z - 0.45),
        new THREE.Vector3(u * 0.96, tailAnchor.y + 0.78 + (1 - Math.abs(u)) * 0.36, tailAnchor.z - 0.78),
      ];
      const tail = addPart(
        g,
        createTaperedTubeGeometry(tPts, (t) => 0.08 * (1 - t * 0.35), 10, 6),
        mats.woolCream,
        0,
        0,
        0,
        castShadow,
      );
      tail.userData.trait = 'boyiTail';
      tail.userData.animRole = 'tailSway';
    }
    return g;
  },

  // 4. Gudiao (蛊雕): Fierce river-raptor like an eagle with curved horns ("其状如雕而有角")
  gudiao: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 0.72, 0.52, castShadow, mats.waterCrystal));
    for (const sx of [-0.18, 0.18]) {
      addPart(g, new THREE.CylinderGeometry(0.055, 0.045, 0.52, 6), mats.bronze, sx, 0.76, 0.06, castShadow);
      addPart(g, new THREE.SphereGeometry(0.08, 6, 6), mats.clawDark, sx, 0.52, 0.12, castShadow).scale.set(1, 0.55, 1.5);
    }
    const torso = addPart(g, new THREE.SphereGeometry(0.46, 12, 10), mats.darkHide, 0, 1.38, 0, castShadow);
    torso.scale.set(0.88, 1.05, 1.28);

    const head = new THREE.Group();
    head.position.set(0, 1.98, 0.32);
    addPart(head, new THREE.SphereGeometry(0.22, 10, 8), mats.darkHide, 0, 0, 0, castShadow);
    const beak = addPart(head, new THREE.ConeGeometry(0.09, 0.34, 6), mats.gold, 0, -0.02, 0.28, castShadow);
    beak.rotation.x = Math.PI * 0.58;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.038, 7, 6), mats.eyeRed, side * 0.11, 0.05, 0.16, false);
      const hornPts = [
        new THREE.Vector3(side * 0.1, 0.16, -0.02),
        new THREE.Vector3(side * 0.24, 0.42, -0.18),
        new THREE.Vector3(side * 0.18, 0.62, -0.08),
      ];
      const horn = addPart(head, createTaperedTubeGeometry(hornPts, (t) => 0.05 * (1 - t * 0.65), 8, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
      horn.userData.trait = 'gudiaoHorn';
    }
    g.add(head);

    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.darkHide, mats.bronze, 1.25, 0.52, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.32, 1.52, 0.04);
      wing.rotation.z = side * 0.42;
      wing.userData.trait = 'gudiaoWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    return g;
  },

  // 5. Zhuyan (朱厌): Muscular ape with frost-white head and blazing crimson feet ("状如猿，而白首赤足")
  zhuyan: (mats, castShadow) => {
    const g = new THREE.Group();
    const torso = addPart(g, new THREE.SphereGeometry(0.42, 12, 10), mats.darkHide, 0, 1.22, 0, castShadow);
    torso.scale.set(1.12, 1.25, 0.92);

    for (const side of [-1, 1]) {
      const legPts = [
        new THREE.Vector3(side * 0.22, 0.78, 0),
        new THREE.Vector3(side * 0.24, 0.42, 0.05),
        new THREE.Vector3(side * 0.22, 0.08, 0.04),
      ];
      addPart(g, createTaperedTubeGeometry(legPts, (t) => 0.11 * (1 - t * 0.25), 8, 7), mats.darkHide, 0, 0, 0, castShadow);
      // Blazing crimson feet ("赤足")
      const foot = addPart(g, new THREE.SphereGeometry(0.13, 8, 7), mats.cinnabarTip, side * 0.22, 0.07, 0.12, castShadow);
      foot.scale.set(1.05, 0.62, 1.65);
      foot.userData.trait = 'crimsonFoot';

      const armPts = [
        new THREE.Vector3(side * 0.38, 1.56, 0.04),
        new THREE.Vector3(side * 0.56, 1.05, 0.18),
        new THREE.Vector3(side * 0.48, 0.56, 0.28),
      ];
      addPart(g, createTaperedTubeGeometry(armPts, (t) => 0.095 * (1 - t * 0.25), 8, 6), mats.darkHide, 0, 0, 0, castShadow);
    }

    // White-furred ape head ("白首")
    const head = new THREE.Group();
    head.position.set(0, 1.88, 0.1);
    addPart(head, new THREE.SphereGeometry(0.26, 10, 8), mats.snowWhite, 0, 0, 0, castShadow);
    addPart(head, new THREE.SphereGeometry(0.16, 9, 7), mats.skinBronze, 0, -0.04, 0.15, castShadow);
    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.036, 7, 6), mats.eyeRed, side * 0.09, 0.05, 0.25, false);
    }
    g.add(head);
    return g;
  },

  // 6. Wenyao Fish (文鳐鱼): Azure carp with white head, crimson beak, and soaring bird wings ("鱼身而鸟翼，苍文而白首，赤喙")
  'wenyao-fish': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.68, 0.82, 0.16, 14), mats.waterCrystal, 0, 0.08, 0, false);
    addPart(g, new THREE.CylinderGeometry(0.09, 0.14, 0.96, 8), mats.jade, 0, 0.64, 0, castShadow);

    const carpBody = new THREE.Group();
    carpBody.position.set(0, 1.48, 0);
    carpBody.userData.animRole = 'bob';
    // Azure-patterned fish body
    const torso = addPart(carpBody, new THREE.SphereGeometry(0.42, 12, 10), mats.indigoScale, 0, 0, 0, castShadow);
    torso.scale.set(0.75, 0.95, 1.85);
    // White head ("白首") & crimson beak ("赤喙")
    const head = addPart(carpBody, new THREE.SphereGeometry(0.28, 10, 8), mats.snowWhite, 0, 0.04, 0.68, castShadow);
    head.scale.set(0.88, 0.9, 1.05);
    const beak = addPart(carpBody, new THREE.ConeGeometry(0.09, 0.34, 6), mats.crimson, 0, 0.02, 1.05, castShadow);
    beak.rotation.x = Math.PI * 0.5;
    beak.userData.trait = 'redBeak';
    for (const side of [-1, 1]) {
      addPart(carpBody, new THREE.SphereGeometry(0.038, 7, 6), mats.eyeGold, side * 0.18, 0.08, 0.78, false);
      const wing = createSculptedWing(mats, mats.azurePlumage, mats.snowWhite, 1.32, 0.54, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.24, 0.12, 0.08);
      wing.rotation.z = side * 0.3;
      wing.userData.trait = 'fishWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      carpBody.add(wing);
    }
    const tailFin = addPart(carpBody, new THREE.ConeGeometry(0.32, 0.58, 6), mats.azurePlumage, 0, 0.04, -0.98, castShadow);
    tailFin.scale.set(0.25, 1.2, 1);
    tailFin.rotation.x = -Math.PI / 2;
    g.add(carpBody);
    return g;
  },

  // 7. Qitu (鵸鵌): Three-headed, six-tailed crow ("其状如乌，三首六尾")
  qitu: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 0.66, 0.54, castShadow, mats.gold));
    for (const sx of [-0.16, 0.16]) {
      addPart(g, new THREE.CylinderGeometry(0.042, 0.045, 0.54, 6), mats.clawDark, sx, 0.78, 0.04, castShadow);
    }
    const torso = addPart(g, new THREE.SphereGeometry(0.42, 12, 10), mats.crowPlumage, 0, 1.35, 0, castShadow);
    torso.scale.set(0.95, 0.92, 1.38);

    // Three heads ("三首")
    for (const [ox, oy, rotY] of [
      [-0.28, 0.18, -0.32],
      [0, 0.28, 0],
      [0.28, 0.18, 0.32],
    ]) {
      const nPts = [new THREE.Vector3(ox * 0.3, 1.62, 0.35), new THREE.Vector3(ox, 1.88 + oy, 0.5)];
      addPart(g, createTaperedTubeGeometry(nPts, (t) => 0.095 - t * 0.025, 7, 6), mats.crowPlumage, 0, 0, 0, castShadow);
      const h = new THREE.Group();
      h.position.set(ox, 1.94 + oy, 0.54);
      h.rotation.y = rotY;
      addPart(h, new THREE.SphereGeometry(0.15, 9, 7), mats.crowPlumage, 0, 0, 0, castShadow);
      const bk = addPart(h, new THREE.ConeGeometry(0.055, 0.24, 6), mats.gold, 0, -0.02, 0.22, castShadow);
      bk.rotation.x = Math.PI * 0.54;
      for (const s of [-1, 1]) addPart(h, new THREE.SphereGeometry(0.025, 6, 6), mats.eyeGold, s * 0.09, 0.04, 0.1, false);
      h.userData.trait = 'qituHead';
      g.add(h);
    }

    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.crowPlumage, mats.indigoScale, 1.18, 0.46, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.34, 1.48, 0.02);
      wing.rotation.z = side * 0.32;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Six splayed tail plumes ("六尾")
    for (let i = 0; i < 6; i++) {
      const u = (i / 5) * 2 - 1;
      const tPts = [
        new THREE.Vector3(0, 1.18, -0.44),
        new THREE.Vector3(u * 0.45, 1.38 + (1 - Math.abs(u)) * 0.25, -0.95),
        new THREE.Vector3(u * 0.72, 1.72 + (1 - Math.abs(u)) * 0.35, -1.25),
      ];
      const plume = addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.065 * (1 - t * 0.45), 9, 6), mats.crowPlumage, 0, 0, 0, castShadow);
      plume.userData.trait = 'qituTail';
      plume.userData.animRole = 'tailSway';
    }
    return g;
  },

  // 8. Chenghuang (乘黄): Golden-ivory fox-steed with twin dorsal horns ("状如狐，其背上有角")
  chenghuang: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.goldPlumage,
      mats.ivoryHorn,
      castShadow,
      { length: 1.55, width: 0.56, height: 1.08, legRadius: 0.088, stance: 'standing' },
    );
    g.add(body);

    // Twin swept-back horns sprouting directly from its back ("其背上有角")
    for (const side of [-1, 1]) {
      const hornPts = [
        new THREE.Vector3(side * 0.14, 0.96, 0.05),
        new THREE.Vector3(side * 0.22, 1.48, -0.18),
        new THREE.Vector3(side * 0.18, 1.94, -0.45),
      ];
      const horn = addPart(g, createTaperedTubeGeometry(hornPts, (t) => 0.075 * (1 - t * 0.72), 10, 7), mats.ivoryHorn, 0, 0, 0, castShadow);
      horn.userData.trait = 'backHorn';
    }

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.42, neckAnchor.z + 0.22)];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.18 - t * 0.04, 8, 7), mats.goldPlumage, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.48, neckAnchor.z + 0.28);
    addPart(head, new THREE.SphereGeometry(0.2, 10, 8), mats.goldPlumage, 0, 0, 0, castShadow);
    const muzzle = addPart(head, new THREE.ConeGeometry(0.12, 0.38, 7), mats.ivoryFur, 0, -0.02, 0.26, castShadow);
    muzzle.rotation.x = Math.PI * 0.52;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.08, 0.26, 6), mats.goldPlumage, side * 0.12, 0.22, -0.02, castShadow);
      addPart(head, new THREE.SphereGeometry(0.032, 7, 6), mats.eyeGold, side * 0.11, 0.05, 0.15, false);
    }
    g.add(head);

    const tPts = [
      tailAnchor,
      new THREE.Vector3(0, tailAnchor.y + 0.45, tailAnchor.z - 0.52),
      new THREE.Vector3(0, tailAnchor.y + 0.88, tailAnchor.z - 0.85),
    ];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.09 + Math.sin(t * Math.PI) * 0.1, 10, 7), mats.ivoryFur, 0, 0, 0, castShadow);
    return g;
  },

  // 9. Ershu (耳鼠): Long-eared glider with hare head, elk body, and fan-like gliding tail ("菟首麋身……以其尾飞")
  ershu: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.boarHide,
      mats.clawDark,
      castShadow,
      { length: 1.44, width: 0.54, height: 1.0, legRadius: 0.085, hoofed: true, stance: 'standing' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.34, neckAnchor.z + 0.18)];
    addPart(g, createTaperedTubeGeometry(neckPts, () => 0.16, 7, 7), mats.boarHide, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.4, neckAnchor.z + 0.24);
    addPart(head, new THREE.SphereGeometry(0.18, 9, 8), mats.ivoryFur, 0, 0, 0, castShadow);
    const nose = addPart(head, new THREE.ConeGeometry(0.1, 0.24, 7), mats.ivoryFur, 0, -0.02, 0.18, castShadow);
    nose.rotation.x = Math.PI * 0.52;
    for (const side of [-1, 1]) {
      // Tall hare ears ("菟首")
      const ear = addPart(head, new THREE.ConeGeometry(0.065, 0.46, 6), mats.ivoryFur, side * 0.1, 0.34, -0.02, castShadow);
      ear.rotation.z = -side * 0.22;
      ear.scale.set(0.85, 1, 0.45);
      ear.userData.trait = 'hareEar';
      addPart(head, new THREE.SphereGeometry(0.028, 7, 6), mats.eyeRed, side * 0.1, 0.04, 0.14, false);
    }
    g.add(head);

    // Broad flattened gliding fan-tail ("以其尾飞")
    const fanTail = addPart(g, new THREE.ConeGeometry(0.48, 1.35, 8), mats.ivoryFur, 0, tailAnchor.y + 0.48, tailAnchor.z - 0.62, castShadow);
    fanTail.rotation.x = Math.PI * 0.36;
    fanTail.scale.set(1.3, 1.0, 0.24);
    fanTail.userData.trait = 'glidingTail';
    fanTail.userData.animRole = 'tailSway';
    return g;
  },

  // 10. Heluo Fish (何罗鱼): Single crested fish head radiating ten undulating fish bodies ("一首而十身")
  'heluo-fish': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.05, 1.2, 0.16, 16), mats.waterCrystal, 0, 0.08, 0, false);

    // Central commanding single head ("一首")
    const head = new THREE.Group();
    head.position.set(0, 1.15, 0.32);
    const cranium = addPart(head, new THREE.SphereGeometry(0.32, 12, 10), mats.waterCrystal, 0, 0, 0, castShadow);
    cranium.scale.set(1.0, 0.92, 1.25);
    addPart(head, new THREE.ConeGeometry(0.14, 0.38, 6), mats.gold, 0, 0.32, -0.06, castShadow);
    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.045, 7, 6), mats.eyeGold, side * 0.2, 0.06, 0.22, false);
    }
    head.userData.trait = 'heluoHead';
    g.add(head);

    // Ten radiating fish bodies ("十身")
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rx = Math.cos(a);
      const rz = Math.sin(a);
      const bodyPts = [
        new THREE.Vector3(rx * 0.15, 0.96, 0.1 + rz * 0.15),
        new THREE.Vector3(rx * 0.64, 0.68 + (i % 2) * 0.14, rz * 0.64),
        new THREE.Vector3(rx * 1.08, 0.32, rz * 1.08),
      ];
      const fishBody = addPart(
        g,
        createTaperedTubeGeometry(bodyPts, (t) => 0.11 * (1 - t * 0.58), 10, 6),
        i % 2 === 0 ? mats.emeraldScale : mats.ochreScale,
        0,
        0,
        0,
        castShadow,
      );
      fishBody.userData.trait = 'heluoBody';
    }
    return g;
  },

  // 11. Zouwu (驺吾): Majestic five-colored tiger whose tail exceeds its body length ("大若虎，五采毕具，尾长于身")
  zouwu: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.fiveColorPlumage,
      mats.gold,
      castShadow,
      { length: 1.66, width: 0.68, height: 1.15, legRadius: 0.11, stance: 'standing' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.34, neckAnchor.z + 0.22)];
    addPart(g, createTaperedTubeGeometry(neckPts, () => 0.22, 8, 8), mats.fiveColorPlumage, 0, 0, 0, castShadow);

    const head = createDragonSerpentHead(mats, mats.tigerFur, castShadow, {
      scale: 0.9,
      whiskers: true,
      eyeMat: mats.eyeGold,
    });
    head.position.set(0, neckAnchor.y + 0.42, neckAnchor.z + 0.34);
    g.add(head);

    // Extra-long sweeping tail exceeding body length ("尾长于身")
    const tPts = [
      tailAnchor,
      new THREE.Vector3(0.45, tailAnchor.y + 0.55, tailAnchor.z - 0.65),
      new THREE.Vector3(0.1, tailAnchor.y + 1.38, tailAnchor.z - 1.12),
      new THREE.Vector3(-0.55, tailAnchor.y + 1.72, tailAnchor.z - 0.45),
      new THREE.Vector3(-0.35, tailAnchor.y + 2.08, tailAnchor.z + 0.25),
    ];
    const longTail = addPart(
      g,
      createTaperedTubeGeometry(tPts, (t) => 0.095 * (1 - t * 0.48), 18, 7),
      mats.fiveColorPlumage,
      0,
      0,
      0,
      castShadow,
    );
    longTail.userData.trait = 'longTail';
    longTail.userData.animRole = 'tailSway';
    return g;
  },

  // 12. Jiufeng (九凤): Winged avian deity crowned with nine human heads ("九首人面鸟身")
  jiufeng: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.indigoScale, 0.72, 0.56, castShadow, mats.gold));
    for (const sx of [-0.18, 0.18]) {
      addPart(g, new THREE.CylinderGeometry(0.05, 0.045, 0.62, 6), mats.gold, sx, 0.84, 0.04, castShadow);
    }
    const torso = addPart(g, new THREE.SphereGeometry(0.48, 12, 10), mats.fiveColorPlumage, 0, 1.5, 0, castShadow);
    torso.scale.set(0.95, 1.05, 1.28);

    // Nine human-faced deity heads arrayed in a majestic double arc ("九首人面")
    const headSpecs: Array<[number, number, number, number]> = [
      [-0.74, 2.24, 0.18, -0.4],
      [-0.38, 2.38, 0.28, -0.2],
      [0, 2.44, 0.34, 0],
      [0.38, 2.38, 0.28, 0.2],
      [0.74, 2.24, 0.18, 0.4],
      [-0.54, 2.78, 0.1, -0.3],
      [-0.18, 2.88, 0.16, -0.1],
      [0.18, 2.88, 0.16, 0.1],
      [0.54, 2.78, 0.1, 0.3],
    ];
    for (const [ox, oy, oz, rotY] of headSpecs) {
      const nPts = [new THREE.Vector3(ox * 0.3, 1.82, 0.16), new THREE.Vector3(ox, oy - 0.12, oz)];
      addPart(g, createTaperedTubeGeometry(nPts, (t) => 0.085 - t * 0.025, 6, 6), mats.fiveColorPlumage, 0, 0, 0, castShadow);
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.54, crownStyle: 'topknot' });
      head.position.set(ox, oy, oz);
      head.rotation.y = rotY;
      head.userData.trait = 'jiufengHead';
      g.add(head);
    }

    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.fiveColorPlumage, mats.goldPlumage, 1.38, 0.56, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.36, 1.62, 0);
      wing.rotation.z = side * 0.36;
      wing.userData.trait = 'jiufengWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    return g;
  },

  // 13. Congcong (从从): Six-legged alert mountain hound ("其状如犬，六足")
  congcong: (mats, castShadow) => {
    const g = new THREE.Group();
    const torso = addPart(g, new THREE.SphereGeometry(0.42, 12, 10), mats.boarHide, 0, 0.94, 0, castShadow);
    torso.scale.set(0.84, 0.88, 2.15);

    // Six articulated canine legs ("六足")
    for (const zPos of [0.64, 0.0, -0.64]) {
      for (const sx of [-1, 1]) {
        const lPts = [
          new THREE.Vector3(sx * 0.25, 0.82, zPos),
          new THREE.Vector3(sx * 0.28, 0.44, zPos + 0.05),
          new THREE.Vector3(sx * 0.25, 0.06, zPos + 0.08),
        ];
        const leg = addPart(g, createTaperedTubeGeometry(lPts, (t) => 0.082 * (1 - t * 0.38), 8, 6), mats.boarHide, 0, 0, 0, castShadow);
        leg.userData.trait = 'congcongLeg';
        addPart(g, new THREE.SphereGeometry(0.068, 7, 6), mats.clawDark, sx * 0.25, 0.05, zPos + 0.1, castShadow);
      }
    }

    const neckPts = [new THREE.Vector3(0, 1.08, 0.72), new THREE.Vector3(0, 1.44, 0.92)];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.17 - t * 0.04, 8, 7), mats.boarHide, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, 1.5, 0.98);
    addPart(head, new THREE.SphereGeometry(0.19, 10, 8), mats.boarHide, 0, 0, 0, castShadow);
    const snout = addPart(head, new THREE.ConeGeometry(0.11, 0.34, 7), mats.ivoryFur, 0, -0.03, 0.24, castShadow);
    snout.rotation.x = Math.PI * 0.52;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.07, 0.22, 5), mats.boarHide, side * 0.11, 0.2, -0.02, castShadow);
      addPart(head, new THREE.SphereGeometry(0.03, 6, 6), mats.eyeGold, side * 0.1, 0.05, 0.14, false);
    }
    g.add(head);

    const tPts = [new THREE.Vector3(0, 0.98, -0.82), new THREE.Vector3(0, 1.36, -1.16)];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.075 * (1 - t * 0.45), 8, 6), mats.boarHide, 0, 0, 0, castShadow);
    return g;
  },

  // 14. Qiuyu (犰狳): Hare body with bird beak, owl eyes, and coiling serpent tail ("如菟而鸟喙，鸱目蛇尾")
  qiuyu: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.ivoryFur,
      mats.clawDark,
      castShadow,
      { length: 1.38, width: 0.52, height: 0.92, legRadius: 0.082, stance: 'prowling' },
    );
    g.add(body);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.18, neckAnchor.z + 0.18);
    addPart(head, new THREE.SphereGeometry(0.2, 10, 8), mats.ivoryFur, 0, 0, 0, castShadow);
    // Sharp bird beak ("鸟喙")
    const beak = addPart(head, new THREE.ConeGeometry(0.08, 0.3, 6), mats.gold, 0, -0.02, 0.24, castShadow);
    beak.rotation.x = Math.PI * 0.56;
    beak.userData.trait = 'birdBeak';
    // Large golden owl eyes ("鸱目")
    for (const side of [-1, 1]) {
      const eye = addPart(head, new THREE.SphereGeometry(0.052, 8, 7), mats.eyeGold, side * 0.11, 0.06, 0.15, false);
      eye.userData.trait = 'owlEye';
      addPart(head, new THREE.SphereGeometry(0.024, 6, 6), mats.eyeDark, side * 0.125, 0.06, 0.185, false);
    }
    g.add(head);

    // Coiling emerald serpent tail ("蛇尾")
    const sPts = [
      tailAnchor,
      new THREE.Vector3(0.24, tailAnchor.y - 0.12, tailAnchor.z - 0.42),
      new THREE.Vector3(-0.22, tailAnchor.y + 0.32, tailAnchor.z - 0.78),
      new THREE.Vector3(0.18, tailAnchor.y + 0.78, tailAnchor.z - 0.52),
    ];
    const serpTail = addPart(
      g,
      createTaperedTubeGeometry(sPts, (t) => 0.09 * (1 - t * 0.65), 14, 7),
      mats.emeraldScale,
      0,
      0,
      0,
      castShadow,
    );
    serpTail.userData.trait = 'serpentTail';
    serpTail.userData.animRole = 'tailSway';
    return g;
  },

  // 15. Bibi (獙獙): Lithe fox fitted with broad sculpted bird wings ("其状如狐而有翼")
  bibi: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.goldPlumage,
      mats.cinnabarTip,
      castShadow,
      { length: 1.48, width: 0.54, height: 1.02, legRadius: 0.088, stance: 'standing' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.38, neckAnchor.z + 0.2)];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.17 - t * 0.04, 8, 7), mats.goldPlumage, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.44, neckAnchor.z + 0.24);
    addPart(head, new THREE.SphereGeometry(0.19, 10, 8), mats.goldPlumage, 0, 0, 0, castShadow);
    const muzzle = addPart(head, new THREE.ConeGeometry(0.11, 0.36, 7), mats.ivoryFur, 0, -0.02, 0.25, castShadow);
    muzzle.rotation.x = Math.PI * 0.52;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.075, 0.26, 6), mats.goldPlumage, side * 0.11, 0.22, -0.02, castShadow);
      addPart(head, new THREE.SphereGeometry(0.032, 7, 6), mats.eyeGold, side * 0.1, 0.05, 0.14, false);
    }
    g.add(head);

    // Sweeping avian wings ("而有翼")
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.ivoryFur, mats.gold, 1.32, 0.5, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.26, 0.96, 0.12);
      wing.rotation.z = side * 0.42;
      wing.userData.trait = 'bibiWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    const tPts = [tailAnchor, new THREE.Vector3(0, tailAnchor.y + 0.46, tailAnchor.z - 0.55)];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.09 + Math.sin(t * Math.PI) * 0.08, 10, 7), mats.ivoryFur, 0, 0, 0, castShadow);
    return g;
  },

  // 16. Thunder God (雷神): Coiled dragon-bodied deity with human head drumming his belly ("龙身而人头，鼓其腹")
  leishen: (mats, castShadow) => {
    const g = new THREE.Group();
    const coilPts = [
      new THREE.Vector3(-0.72, 0.2, 0.4),
      new THREE.Vector3(0.65, 0.25, 0.55),
      new THREE.Vector3(0.75, 0.48, -0.45),
      new THREE.Vector3(-0.55, 0.72, -0.5),
      new THREE.Vector3(-0.1, 1.25, -0.1),
      new THREE.Vector3(0, 1.75, 0.05),
    ];
    addPart(g, createTaperedTubeGeometry(coilPts, (t) => 0.18 + Math.sin(t * Math.PI * 0.85) * 0.16, 24, 9, { ridgeAmp: 0.22 }), mats.emeraldScale, 0, 0, 0, castShadow);

    // Resounding belly-drum chest ("鼓其腹")
    const bellyDrum = addPart(g, new THREE.SphereGeometry(0.42, 12, 10), mats.gold, 0, 1.56, 0.22, castShadow);
    bellyDrum.scale.set(1.05, 0.95, 0.85);
    bellyDrum.userData.trait = 'bellyDrum';

    // Arms holding twin thunder drumsticks striking the belly
    for (const side of [-1, 1]) {
      const armPts = [
        new THREE.Vector3(side * 0.34, 1.88, 0.06),
        new THREE.Vector3(side * 0.46, 1.62, 0.28),
        new THREE.Vector3(side * 0.22, 1.54, 0.48),
      ];
      addPart(g, createTaperedTubeGeometry(armPts, (t) => 0.075 * (1 - t * 0.25), 8, 6), mats.skinBronze, 0, 0, 0, castShadow);
      const mallet = addPart(g, new THREE.CylinderGeometry(0.025, 0.03, 0.34, 6), mats.vermilion, side * 0.14, 1.56, 0.52, castShadow);
      mallet.rotation.z = side * 0.65;
      addPart(g, new THREE.SphereGeometry(0.065, 7, 6), mats.gold, side * 0.06, 1.62, 0.52, castShadow);
    }

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.98,
      skinMat: mats.skinBronze,
      crownStyle: 'flame',
      beard: true,
    });
    head.position.set(0, 2.26, 0.08);
    g.add(head);
    return g;
  },

  // 17. Feifei (朏朏): Graceful maned wildcat with bright white tail ("状如狸，而白尾有鬛")
  feifei: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.leopardFur,
      mats.snowWhite,
      castShadow,
      { length: 1.38, width: 0.52, height: 0.96, legRadius: 0.085, stance: 'standing' },
    );
    g.add(body);

    // Flowing cream-ivory mane encircling shoulders & neck ("有鬛")
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const tuft = addPart(
        g,
        new THREE.ConeGeometry(0.11, 0.34, 6),
        mats.ivoryFur,
        Math.cos(a) * 0.24,
        neckAnchor.y + 0.16,
        neckAnchor.z + Math.sin(a) * 0.2,
        castShadow,
      );
      tuft.rotation.z = -Math.cos(a) * 0.7;
      tuft.rotation.x = Math.sin(a) * 0.5 - 0.35;
    }

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.34, neckAnchor.z + 0.22);
    addPart(head, new THREE.SphereGeometry(0.2, 10, 8), mats.leopardFur, 0, 0, 0, castShadow);
    addPart(head, new THREE.SphereGeometry(0.11, 8, 6), mats.ivoryFur, 0, -0.04, 0.14, castShadow);
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.065, 0.18, 5), mats.leopardFur, side * 0.12, 0.19, -0.02, castShadow);
      addPart(head, new THREE.SphereGeometry(0.032, 7, 6), mats.eyeGold, side * 0.09, 0.04, 0.17, false);
    }
    g.add(head);

    // Bright plush white tail ("而白尾")
    const tPts = [
      tailAnchor,
      new THREE.Vector3(0.06, tailAnchor.y + 0.42, tailAnchor.z - 0.45),
      new THREE.Vector3(0.0, tailAnchor.y + 0.92, tailAnchor.z - 0.62),
    ];
    const whiteTail = addPart(
      g,
      createTaperedTubeGeometry(tPts, (t) => 0.11 + Math.sin(t * Math.PI) * 0.08, 12, 7),
      mats.snowWhite,
      0,
      0,
      0,
      castShadow,
    );
    whiteTail.userData.trait = 'whiteTail';
    whiteTail.userData.animRole = 'tailSway';
    return g;
  },

  // 18. Wuluo (武罗): Slender leopard-marked goddess wearing gleaming jade-and-gold ear rings ("人面而豹文，小要而白齿，而穿耳以鐻")
  wuluo: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.68, 0.84, 0.24, 8), mats.jade, 0, 0.12, 0, castShadow);
    // Flowing lower leopard-patterned robe skirt & slender waist ("小要")
    addPart(g, new THREE.CylinderGeometry(0.22, 0.48, 1.05, 10), mats.leopardFur, 0, 0.76, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.26, 0.18, 0.56, 9), mats.leopardFur, 0, 1.56, 0, castShadow);
    addPart(g, new THREE.TorusGeometry(0.21, 0.04, 6, 16), mats.jadeLight, 0, 1.28, 0, castShadow).rotation.x = Math.PI / 2;

    for (const side of [-1, 1]) {
      const armPts = [
        new THREE.Vector3(side * 0.28, 1.78, 0),
        new THREE.Vector3(side * 0.46, 1.48, 0.14),
        new THREE.Vector3(side * 0.36, 1.24, 0.28),
      ];
      addPart(g, createTaperedTubeGeometry(armPts, (t) => 0.065 * (1 - t * 0.25), 8, 6), mats.leopardFur, 0, 0, 0, castShadow);
    }

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.96,
      crownStyle: 'topknot',
    });
    head.position.set(0, 2.08, 0.04);
    // Gleaming jade/gold ear rings ("穿耳以鐻")
    for (const side of [-1, 1]) {
      const ring = addPart(head, new THREE.TorusGeometry(0.11, 0.028, 6, 14), mats.gold, side * 0.28, -0.02, 0.02, castShadow);
      ring.rotation.y = Math.PI / 2;
      ring.userData.trait = 'earRing';
    }
    g.add(head);
    return g;
  },

  // 19. Mafu (马腹): Tiger-bodied beast with stern human deity face ("其状如人面虎身")
  mafu: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.tigerFur,
      mats.clawDark,
      castShadow,
      { length: 1.68, width: 0.68, height: 1.12, legRadius: 0.11, stance: 'prowling' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.3, neckAnchor.z + 0.18)];
    addPart(g, createTaperedTubeGeometry(neckPts, () => 0.21, 8, 8), mats.tigerFur, 0, 0, 0, castShadow);

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.08,
      crownStyle: 'disheveled',
      tigerFangs: true,
    });
    head.position.set(0, neckAnchor.y + 0.44, neckAnchor.z + 0.26);
    head.userData.trait = 'humanFace';
    g.add(head);

    const tPts = [
      tailAnchor,
      new THREE.Vector3(-0.24, tailAnchor.y + 0.35, tailAnchor.z - 0.52),
      new THREE.Vector3(-0.1, tailAnchor.y + 0.85, tailAnchor.z - 0.78),
    ];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.085 * (1 - t * 0.48), 10, 6), mats.tigerFur, 0, 0, 0, castShadow);
    return g;
  },

  // 20. Qinggeng (青耕): Azure-bodied magpie with white beak, white eyes, and white tail ("其状如鹊，青身白喙，白目白尾")
  qinggeng: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 0.65, 0.5, castShadow, mats.crimson));
    for (const sx of [-0.14, 0.14]) {
      addPart(g, new THREE.CylinderGeometry(0.036, 0.038, 0.52, 6), mats.clawDark, sx, 0.75, 0.04, castShadow);
    }
    const torso = addPart(g, new THREE.SphereGeometry(0.38, 12, 10), mats.azurePlumage, 0, 1.3, 0, castShadow);
    torso.scale.set(0.85, 0.92, 1.38);

    const head = new THREE.Group();
    head.position.set(0, 1.76, 0.38);
    addPart(head, new THREE.SphereGeometry(0.18, 10, 8), mats.azurePlumage, 0, 0, 0, castShadow);
    // Ivory-white beak ("白喙")
    const whiteBeak = addPart(head, new THREE.ConeGeometry(0.068, 0.28, 6), mats.snowWhite, 0, -0.02, 0.24, castShadow);
    whiteBeak.rotation.x = Math.PI * 0.54;
    whiteBeak.userData.trait = 'whiteBeak';
    // Pure white eyes ("白目")
    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.036, 7, 6), mats.eyeWhite, side * 0.11, 0.04, 0.13, false);
    }
    g.add(head);

    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.azurePlumage, mats.snowWhite, 1.15, 0.44, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.28, 1.42, 0.04);
      wing.rotation.z = side * 0.34;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Long pure-white magpie tail ("白尾")
    const tPts = [
      new THREE.Vector3(0, 1.14, -0.42),
      new THREE.Vector3(0, 1.34, -0.96),
      new THREE.Vector3(0, 1.62, -1.42),
    ];
    const whiteTail = addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.078 * (1 - t * 0.42), 10, 6), mats.snowWhite, 0, 0, 0, castShadow);
    whiteTail.userData.trait = 'whiteTail';
    whiteTail.userData.animRole = 'tailSway';
    return g;
  },
};
