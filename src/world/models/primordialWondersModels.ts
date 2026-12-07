import * as THREE from 'three';
import type { MonumentMaterialLibrary } from '../sculptureMaterials';
import type { SculptureBuilder } from './landmarksModels';
import {
  addPart,
  createHumanDeityHead,
  createMountainCrag,
  createPagodaRoofGeometry,
  createQuadrupedBody,
  createSculptedWing,
  createTaperedTubeGeometry,
} from '../sculpturePrimitives';

/** Helper: curved-eave pavilion matching Atlas architectural canon */
function addWonderPavilion(
  g: THREE.Group,
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
  opts: {
    y: number;
    width: number;
    depth: number;
    wallHeight: number;
    sides?: number;
    roofMat: THREE.Material;
    wallMat: THREE.Material;
    pillarMat: THREE.Material;
    roofRadius: number;
    roofHeight: number;
  },
) {
  const { y, width, depth, wallHeight, sides = 4, roofMat, wallMat, pillarMat, roofRadius, roofHeight } = opts;

  if (sides === 6 || sides === 8) {
    addPart(g, new THREE.CylinderGeometry(width * 0.45, width * 0.48, wallHeight, sides), wallMat, 0, y + wallHeight * 0.5, 0, castShadow);
    const pGeo = new THREE.CylinderGeometry(0.05, 0.06, wallHeight, 6);
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      addPart(g, pGeo, pillarMat, Math.cos(a) * width * 0.54, y + wallHeight * 0.5, Math.sin(a) * width * 0.54, castShadow);
    }
  } else {
    addPart(g, new THREE.BoxGeometry(width * 0.78, wallHeight, depth * 0.78), wallMat, 0, y + wallHeight * 0.5, 0, castShadow);
    const pGeo = new THREE.CylinderGeometry(0.055, 0.065, wallHeight, 7);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addPart(g, pGeo, pillarMat, sx * width * 0.46, y + wallHeight * 0.5, sz * depth * 0.46, castShadow);
      }
    }
  }

  addPart(g, new THREE.CylinderGeometry(roofRadius * 0.6, roofRadius * 0.54, 0.12, sides === 4 ? 8 : sides), mats.vermilion, 0, y + wallHeight + 0.03, 0, castShadow);
  addPart(g, createPagodaRoofGeometry(sides, roofRadius, roofHeight, 0.26), roofMat, 0, y + wallHeight + 0.05, 0, castShadow);
}

/**
 * Bespoke watertight 3D builders for the 20 world & nested entities
 * in the Primordial Wonders Pack (the 4 sea entries live in buildSeaSculpture).
 */
export const PRIMORDIAL_WONDERS_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Shangao (山膏): Ember-red cursing piglet ("状如逐，赤若丹火，善詈")
  shangao: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 0.92, 0.42, castShadow, mats.crimson));
    const q = createQuadrupedBody(mats, mats.crimson, mats.clawDark, castShadow, {
      length: 1.02,
      width: 0.62,
      height: 0.72,
      legRadius: 0.08,
      hoofed: true,
    });
    q.group.position.set(0, 0.36, 0);
    g.add(q.group);
    // Fiery dorsal bristle ridge
    for (let i = 0; i < 5; i++) {
      const sp = addPart(g, new THREE.ConeGeometry(0.055, 0.22, 5), mats.fireGlow, 0, 1.06, 0.28 - i * 0.18, false);
      sp.rotation.x = -0.35;
      sp.userData.trait = 'shangaoBristle';
    }
    // Snout, tusks & open-jawed scolding visage
    addPart(g, new THREE.SphereGeometry(0.24, 9, 8), mats.crimson, 0, 0.96, 0.62, castShadow);
    const snout = addPart(g, new THREE.CylinderGeometry(0.11, 0.14, 0.18, 8), mats.cinnabarTip, 0, 0.92, 0.84, castShadow);
    snout.rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      const tusk = addPart(g, new THREE.ConeGeometry(0.032, 0.14, 5), mats.ivoryHorn, side * 0.09, 0.9, 0.86, castShadow);
      tusk.rotation.z = -side * 0.35;
      tusk.rotation.x = 0.3;
      addPart(g, new THREE.SphereGeometry(0.038, 6, 6), mats.eyeGold, side * 0.12, 1.04, 0.78, false);
    }
    return g;
  },

  // 2. Mount Taihua (太华之山): Sheer four-sided western peak ("削成而四方") + 6-footed 4-winged Fei-Yi serpent
  'mount-taihua': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.44, 0.42, 4), mats.darkSlate, 0, 0.21, 0, castShadow);
    // Sheer blade-hewn four-walled granite cliffs with subtle dark mineral grain
    addPart(g, new THREE.BoxGeometry(1.32, 1.62, 1.32), mats.stone, 0, 1.12, 0, castShadow).rotation.y = Math.PI * 0.25;
    addPart(g, new THREE.BoxGeometry(0.88, 0.88, 0.88), mats.jade, 0, 2.24, 0, castShadow).rotation.y = Math.PI * 0.25;
    // Summit wind-swept pine (bounded inside ~3.15 total height)
    addPart(g, new THREE.CylinderGeometry(0.055, 0.085, 0.48, 6), mats.bark, 0.14, 2.82, -0.06, castShadow);
    addPart(g, new THREE.ConeGeometry(0.42, 0.34, 7), mats.foliage, 0.14, 3.06, -0.06, castShadow);

    // Coiling Fei-Yi Serpent (六足四翼)
    const snakePts = [
      new THREE.Vector3(-0.78, 0.5, 0.42),
      new THREE.Vector3(0.72, 0.88, 0.62),
      new THREE.Vector3(0.68, 1.38, -0.62),
      new THREE.Vector3(-0.68, 1.78, -0.52),
      new THREE.Vector3(0, 2.12, 0.72),
    ];
    addPart(g, createTaperedTubeGeometry(snakePts, (t) => 0.11 * (1 - t * 0.22), 22, 7), mats.emeraldScale, 0, 0, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.15, 8, 7), mats.emeraldScale, 0, 2.14, 0.76, castShadow).scale.set(0.92, 0.85, 1.35);
    addPart(g, new THREE.SphereGeometry(0.036, 6, 6), mats.eyeRed, 0.08, 2.18, 0.88, false);
    addPart(g, new THREE.SphereGeometry(0.036, 6, 6), mats.eyeRed, -0.08, 2.18, 0.88, false);
    // 6 Serpent feet
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const foot = addPart(
        g,
        new THREE.CylinderGeometry(0.034, 0.042, 0.24, 5),
        mats.gold,
        Math.cos(angle) * 0.78,
        0.74 + i * 0.2,
        Math.sin(angle) * 0.78,
        castShadow,
      );
      foot.rotation.z = Math.cos(angle) * 0.8;
      foot.userData.trait = 'feiyiFoot';
    }
    // 4 Serpent wings
    for (let i = 0; i < 4; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const yPos = i < 2 ? 1.18 : 1.76;
      const w = createSculptedWing(mats, mats.azurePlumage, mats.goldPlumage, 0.56, 0.22, castShadow, 4);
      w.position.set(side * 0.68, yPos, 0.16);
      w.rotation.z = side * 0.4;
      if (side < 0) w.scale.x = -1;
      w.userData.trait = 'feiyiWing';
      g.add(w);
    }
    return g;
  },

  // 3. Toulou (土蝼): Kunlun four-horned man-eating ram ("状如羊而四角")
  toulou: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.04, 0.44, castShadow, mats.jade));
    const q = createQuadrupedBody(mats, mats.obsidian, mats.clawDark, castShadow, {
      length: 1.24,
      width: 0.68,
      height: 0.86,
      legRadius: 0.085,
      hoofed: true,
    });
    q.group.position.set(0, 0.4, 0);
    g.add(q.group);
    addPart(g, new THREE.SphereGeometry(0.25, 10, 8), mats.obsidian, 0, 1.18, 0.66, castShadow).scale.set(0.92, 0.95, 1.24);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.04, 6, 6), mats.eyeRed, side * 0.12, 1.24, 0.82, false);
      // Fore horn + swept rear horn = 4 horns
      const fHornPts = [
        new THREE.Vector3(side * 0.12, 1.34, 0.64),
        new THREE.Vector3(side * 0.34, 1.62, 0.76),
        new THREE.Vector3(side * 0.26, 1.78, 0.56),
      ];
      const fHorn = addPart(g, createTaperedTubeGeometry(fHornPts, (t) => 0.065 * (1 - t * 0.72), 10, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
      fHorn.userData.trait = 'toulouHorn';

      const bHornPts = [
        new THREE.Vector3(side * 0.14, 1.36, 0.5),
        new THREE.Vector3(side * 0.42, 1.56, 0.26),
        new THREE.Vector3(side * 0.32, 1.38, 0.08),
      ];
      const bHorn = addPart(g, createTaperedTubeGeometry(bHornPts, (t) => 0.065 * (1 - t * 0.72), 10, 6), mats.bronze, 0, 0, 0, castShadow);
      bHorn.userData.trait = 'toulouHorn';
    }
    return g;
  },

  // 4. Tianma (天马): Flying black-headed white dog-steed ("状如白犬而黑头，见人则飞")
  tianma: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.05, 0.44, castShadow, mats.marble));
    const q = createQuadrupedBody(mats, mats.snowWhite, mats.gold, castShadow, {
      length: 1.34,
      width: 0.66,
      height: 0.94,
      legRadius: 0.08,
      hoofed: false,
      stance: 'rearing',
    });
    q.group.position.set(0, 0.42, 0);
    g.add(q.group);
    // Black canine head
    addPart(g, new THREE.SphereGeometry(0.24, 10, 8), mats.obsidian, 0, 1.32, 0.72, castShadow);
    const muzzle = addPart(g, new THREE.CylinderGeometry(0.08, 0.14, 0.28, 7), mats.obsidian, 0, 1.24, 0.94, castShadow);
    muzzle.rotation.x = Math.PI * 0.52;
    for (const side of [-1, 1]) {
      const ear = addPart(g, new THREE.ConeGeometry(0.06, 0.2, 5), mats.obsidian, side * 0.15, 1.52, 0.68, castShadow);
      ear.rotation.z = -side * 0.28;
      addPart(g, new THREE.SphereGeometry(0.036, 6, 6), mats.eyeGold, side * 0.11, 1.35, 0.9, false);
      const wing = createSculptedWing(mats, mats.snowWhite, mats.goldPlumage, 1.12, 0.42, castShadow, 5);
      wing.position.set(side * 0.28, 1.28, 0.12);
      wing.rotation.z = side * 0.36;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'tianmaWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    return g;
  },

  // 5. Mount Kuaiji (会稽之山): Four-sided Yu assembly peak ("会稽之山，四方")
  'mount-kuaiji': (mats, castShadow) => {
    const g = new THREE.Group();
    // Stepped four-sided summit platform
    addPart(g, new THREE.BoxGeometry(2.1, 0.65, 2.1), mats.darkSlate, 0, 0.33, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.56, 0.75, 1.56), mats.jade, 0, 1.0, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.08, 0.42, 1.08), mats.marble, 0, 1.56, 0, castShadow);
    // Bronze covenant ding tripod atop Yu's assembly terrace
    const ding = addPart(g, new THREE.SphereGeometry(0.32, 10, 8), mats.bronze, 0, 2.08, 0.14, castShadow);
    ding.scale.set(1, 0.76, 1);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      addPart(g, new THREE.CylinderGeometry(0.04, 0.05, 0.34, 6), mats.bronze, Math.cos(a) * 0.22, 1.88, 0.14 + Math.sin(a) * 0.22, castShadow);
    }
    // Memorial jade stele behind cauldron
    const stele = addPart(g, new THREE.BoxGeometry(0.38, 0.92, 0.12), mats.jadeLight, 0, 2.22, -0.34, castShadow);
    stele.userData.trait = 'kuaijiStele';
    addPart(g, new THREE.OctahedronGeometry(0.14, 0), mats.gold, 0, 2.74, -0.34, false).userData.animRole = 'spinSlow';
    return g;
  },

  // 6. Mount Dongting (洞庭之山): Misted lakeside summit pavilion with golden citrus trees
  'mount-dongting': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.24, 0.68, castShadow, mats.gold));
    // Rippling water collar around base
    addPart(g, new THREE.TorusGeometry(1.48, 0.08, 8, 28), mats.waterCrystal, 0, 0.14, 0, false).rotation.x = Math.PI / 2;
    addWonderPavilion(g, mats, castShadow, {
      y: 1.48,
      width: 1.12,
      depth: 1.12,
      wallHeight: 0.74,
      sides: 6,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 0.96,
      roofHeight: 0.64,
    });
    // Twin golden citrus blossoms flanking the pavilion
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.04, 0.06, 0.42, 6), mats.bark, side * 0.86, 1.22, 0.34, castShadow);
      addPart(g, new THREE.SphereGeometry(0.24, 8, 7), mats.goldBlossom, side * 0.86, 1.52, 0.34, castShadow);
    }
    addPart(g, new THREE.OctahedronGeometry(0.16, 0), mats.gold, 0, 3.06, 0, false).userData.animRole = 'spinSlow';
    return g;
  },

  // 7. Xiang Goddesses (帝之二女): Twin daughters hovering above wave crests ("帝之二女居之... 出入必以飘风暴雨")
  'xiang-goddesses': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.12, 1.32, 0.34, 16), mats.waterCrystal, 0, 0.17, 0, castShadow);
    for (const side of [-1, 1]) {
      const fig = new THREE.Group();
      fig.position.set(side * 0.44, 0.34, 0);
      addPart(fig, new THREE.CylinderGeometry(0.18, 0.32, 0.98, 9), side < 0 ? mats.jadeLight : mats.azurePlumage, 0, 0.5, 0, castShadow);
      addPart(fig, new THREE.CylinderGeometry(0.15, 0.2, 0.36, 8), mats.marble, 0, 1.06, 0, castShadow);
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.7, crownStyle: 'sheng' });
      head.position.set(0, 1.44, 0.04);
      fig.add(head);
      fig.userData.trait = 'xiangGoddessFigure';
      fig.userData.animRole = 'float';
      g.add(fig);
    }
    // Shared swirling wind-cloud scarf arching behind both goddesses
    const scarfPts = [
      new THREE.Vector3(-0.78, 0.92, -0.1),
      new THREE.Vector3(-0.36, 1.72, -0.26),
      new THREE.Vector3(0.36, 1.72, -0.26),
      new THREE.Vector3(0.78, 0.92, -0.1),
    ];
    addPart(g, createTaperedTubeGeometry(scarfPts, () => 0.065, 16, 6), mats.snowWhite, 0, 0, 0, false);
    return g;
  },

  // 8. Migu (迷穀): Black-grained paper-mulberry with 4 cardinal glowing blossoms ("其华四照，佩之不迷")
  migu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.9, 1.15, 0.36, 8), mats.darkSlate, 0, 0.18, 0, castShadow);
    const trunkPts = [
      new THREE.Vector3(0, 0.3, 0),
      new THREE.Vector3(0.06, 1.02, 0.04),
      new THREE.Vector3(0, 1.68, 0),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.24 * (1 - t * 0.45), 10, 8), mats.obsidian, 0, 0, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.68, 10, 8), mats.foliage, 0, 2.02, 0, castShadow).scale.set(1.22, 0.84, 1.22);
    // Four cardinal radiating blossoms ("其华四照")
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const bPts = [
        new THREE.Vector3(0, 1.56, 0),
        new THREE.Vector3(Math.cos(a) * 0.72, 1.84, Math.sin(a) * 0.72),
      ];
      addPart(g, createTaperedTubeGeometry(bPts, () => 0.055, 6, 5), mats.obsidian, 0, 0, 0, castShadow);
      const orb = addPart(g, new THREE.OctahedronGeometry(0.18, 1), mats.sunGlow, Math.cos(a) * 0.78, 1.88, Math.sin(a) * 0.78, false);
      orb.userData.trait = 'miguLantern';
      orb.userData.animRole = 'bob';
    }
    return g;
  },

  // 9. Manman (蛮蛮): Twin single-winged single-eyed ducks flying together ("一翼一目，相得乃飞")
  manman: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 0.94, 0.42, castShadow, mats.jade));
    for (const side of [-1, 1]) {
      const bird = new THREE.Group();
      bird.position.set(side * 0.26, 1.48, 0.04);
      addPart(bird, new THREE.SphereGeometry(0.24, 9, 8), mats.emeraldPlumage, 0, 0, 0, castShadow).scale.set(0.84, 0.86, 1.56);
      addPart(bird, new THREE.SphereGeometry(0.15, 8, 7), mats.azurePlumage, 0, 0.22, 0.3, castShadow);
      const bill = addPart(bird, new THREE.BoxGeometry(0.12, 0.05, 0.2), mats.gold, 0, 0.2, 0.46, castShadow);
      bill.userData.trait = 'manmanBird';
      // Single outer eye + single outer wing per duck
      const eye = addPart(bird, new THREE.SphereGeometry(0.044, 7, 6), mats.eyeGold, side * 0.12, 0.26, 0.36, false);
      eye.userData.trait = 'manmanEye';
      const w = createSculptedWing(mats, mats.azurePlumage, mats.goldPlumage, 0.96, 0.36, castShadow, 5);
      w.position.set(side * 0.16, 0.06, -0.02);
      w.rotation.z = side * 0.32;
      if (side < 0) w.scale.x = -1;
      w.userData.trait = 'manmanWing';
      w.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      bird.add(w);
      g.add(bird);
    }
    return g;
  },

  // 10. Zuochi (凿齿): Chisel-tooth warrior giant bearing a bronze shield ("凿齿持盾")
  zuochi: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.06, 0.44, castShadow, mats.crimson));
    // Towering warrior torso & legs
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.12, 0.14, 0.92, 7), mats.skinBronze, side * 0.22, 1.06, 0, castShadow);
    }
    addPart(g, new THREE.CylinderGeometry(0.32, 0.28, 0.98, 9), mats.bronze, 0, 1.92, 0, castShadow);
    // Head & massive downward curved chisel-tusks
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.92, skinMat: mats.skinBronze, crownStyle: 'disheveled' });
    head.position.set(0, 2.66, 0.06);
    g.add(head);
    for (const side of [-1, 1]) {
      const tusk = addPart(g, new THREE.ConeGeometry(0.055, 0.42, 6), mats.ivoryHorn, side * 0.12, 2.34, 0.34, castShadow);
      tusk.rotation.x = Math.PI * 0.88;
      tusk.userData.trait = 'zuochiTusk';
    }
    // Massive heavy faceted shield ("持盾")
    const shield = addPart(g, new THREE.BoxGeometry(0.14, 1.28, 0.88), mats.bronze, -0.62, 1.88, 0.28, castShadow);
    shield.rotation.y = 0.38;
    shield.userData.trait = 'zuochiShield';
    addPart(g, new THREE.SphereGeometry(0.14, 8, 8), mats.gold, -0.66, 1.88, 0.3, false);
    // Battle spear
    addPart(g, new THREE.CylinderGeometry(0.04, 0.04, 2.4, 6), mats.bark, 0.56, 2.08, 0.16, castShadow);
    addPart(g, new THREE.ConeGeometry(0.1, 0.34, 5), mats.silver, 0.56, 3.36, 0.16, castShadow);
    return g;
  },

  // 11. Zhou-Rao Country (周饶国): Courtyard pavilion with diminutive crowned & sashed citizens ("短小，冠带")
  'zhou-rao': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.BoxGeometry(2.15, 0.38, 2.15), mats.stone, 0, 0.19, 0, castShadow);
    addWonderPavilion(g, mats, castShadow, {
      y: 0.38,
      width: 1.05,
      depth: 1.05,
      wallHeight: 0.85,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.gold,
      roofRadius: 0.96,
      roofHeight: 0.56,
    });
    // Three diminutive formal citizens bearing court caps & golden sashes
    for (let i = 0; i < 3; i++) {
      const fig = new THREE.Group();
      fig.position.set((i - 1) * 0.56, 0.38, 0.72);
      addPart(fig, new THREE.CylinderGeometry(0.1, 0.13, 0.44, 7), mats.vermilion, 0, 0.22, 0, castShadow);
      addPart(fig, new THREE.TorusGeometry(0.11, 0.025, 5, 12), mats.gold, 0, 0.26, 0, false).rotation.x = Math.PI / 2;
      addPart(fig, new THREE.SphereGeometry(0.09, 7, 7), mats.skin, 0, 0.52, 0, castShadow);
      addPart(fig, new THREE.CylinderGeometry(0.12, 0.07, 0.08, 6), mats.obsidian, 0, 0.62, 0, castShadow);
      fig.userData.trait = 'zhouRaoCitizen';
      g.add(fig);
    }
    return g;
  },

  // 12. Bingfeng (并封): Symmetrical twin-headed black swine ("状如彘，前后皆有首，黑")
  bingfeng: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 0.96, 0.42, castShadow, mats.darkSlate));
    // Symmetrical black barrel torso & 4 sturdy legs
    const torso = addPart(g, new THREE.CylinderGeometry(0.35, 0.35, 1.38, 10), mats.obsidian, 0, 1.02, 0, castShadow);
    torso.rotation.x = Math.PI / 2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addPart(g, new THREE.CylinderGeometry(0.085, 0.065, 0.58, 7), mats.obsidian, sx * 0.24, 0.64, sz * 0.44, castShadow);
      }
    }
    // Identical boar heads at BOTH ends (+Z and -Z)
    for (const dir of [-1, 1]) {
      const head = new THREE.Group();
      head.position.set(0, 1.08, dir * 0.74);
      head.rotation.y = dir < 0 ? Math.PI : 0;
      addPart(head, new THREE.SphereGeometry(0.24, 9, 8), mats.obsidian, 0, 0, 0, castShadow);
      const snout = addPart(head, new THREE.CylinderGeometry(0.1, 0.14, 0.22, 8), mats.darkHide, 0, -0.04, 0.22, castShadow);
      snout.rotation.x = Math.PI / 2;
      for (const side of [-1, 1]) {
        addPart(head, new THREE.SphereGeometry(0.036, 6, 6), mats.eyeGold, side * 0.12, 0.08, 0.16, false);
        const tusk = addPart(head, new THREE.ConeGeometry(0.03, 0.14, 5), mats.ivoryHorn, side * 0.08, -0.04, 0.24, castShadow);
        tusk.rotation.x = 0.5;
      }
      head.userData.trait = 'bingfengHead';
      g.add(head);
    }
    return g;
  },

  // 13. Country of Husbands (丈夫国): Robed sword-wearing gentleman before octagonal pavilion ("衣冠带剑")
  'zhangfu-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.36, 0.4, 8), mats.darkSlate, 0, 0.2, 0, castShadow);
    addWonderPavilion(g, mats, castShadow, {
      y: 0.4,
      width: 0.96,
      depth: 0.96,
      wallHeight: 0.92,
      sides: 8,
      roofMat: mats.roofSlate,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 0.94,
      roofHeight: 0.58,
    });
    // Capped, long-sleeved gentleman holding sword
    addPart(g, new THREE.CylinderGeometry(0.18, 0.26, 0.96, 8), mats.azurePlumage, 0, 0.88, 0.82, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.68, crownStyle: 'topknot' });
    head.position.set(0, 1.54, 0.84);
    addPart(head, new THREE.CylinderGeometry(0.16, 0.14, 0.12, 8), mats.obsidian, 0, 0.24, 0, castShadow);
    g.add(head);
    const sword = addPart(g, new THREE.BoxGeometry(0.06, 0.72, 0.08), mats.bronze, -0.26, 0.84, 0.88, castShadow);
    sword.rotation.z = 0.28;
    sword.userData.trait = 'zhangfuSword';
    addPart(g, new THREE.SphereGeometry(0.06, 6, 6), mats.jade, -0.34, 1.18, 0.88, false);
    return g;
  },

  // 14. Long-Legged Country (长股国): Unbound-haired coastal fisher wading on towering shins ("一曰长脚")
  'changgu-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.06, 1.24, 0.36, 10), mats.darkSlate, 0, 0.18, 0, castShadow);
    // Exceptionally tall stilt-like shins
    for (const side of [-1, 1]) {
      const leg = addPart(g, new THREE.CylinderGeometry(0.08, 0.075, 2.08, 7), mats.skinBronze, side * 0.22, 1.38, 0, castShadow);
      leg.userData.trait = 'changguLeg';
    }
    addPart(g, new THREE.CylinderGeometry(0.24, 0.26, 0.84, 8), mats.emeraldPlumage, 0, 2.74, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, skinMat: mats.skinBronze, crownStyle: 'disheveled' });
    head.position.set(0, 3.38, 0.04);
    g.add(head);
    // Long bamboo fishing pole & reed basket
    addPart(g, new THREE.CylinderGeometry(0.028, 0.036, 2.1, 6), mats.bark, 0.44, 2.66, 0.42, castShadow).rotation.x = 0.45;
    addPart(g, new THREE.CylinderGeometry(0.18, 0.14, 0.28, 7), mats.goldBlossom, -0.34, 2.52, 0.16, castShadow);
    return g;
  },

  // 15. Deep-Eyed Country (深目国): Frost shrine with figure lifting hand skyward bearing a golden eye ("举一手")
  'shenmu-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.08, 1.28, 0.42, 6), mats.marble, 0, 0.21, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.22, 0.3, 1.05, 8), mats.darkSlate, 0, 0.94, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, skinMat: mats.skin, crownStyle: 'topknot' });
    head.position.set(0, 1.68, 0.04);
    g.add(head);
    // One lifted arm straight skyward bearing a glowing amber palm-eye ("举一手")
    const armPts = [
      new THREE.Vector3(0.2, 1.38, 0.02),
      new THREE.Vector3(0.42, 1.98, 0.12),
      new THREE.Vector3(0.32, 2.58, 0.16),
    ];
    addPart(g, createTaperedTubeGeometry(armPts, () => 0.072, 10, 6), mats.skin, 0, 0, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.14, 8, 8), mats.skin, 0.32, 2.66, 0.16, castShadow).scale.set(1.1, 1.2, 0.65);
    const palmEye = addPart(g, new THREE.SphereGeometry(0.082, 8, 8), mats.eyeGold, 0.32, 2.66, 0.24, false);
    palmEye.userData.trait = 'shenmuEye';
    addPart(g, new THREE.SphereGeometry(0.036, 6, 6), mats.eyeDark, 0.32, 2.66, 0.3, false);
    return g;
  },

  // 16. Emperor Yao (帝尧): Four-sided astronomical terrace sovereign holding celestial gnomon ("帝尧台... 台四方")
  'emperor-yao': (mats, castShadow) => {
    const g = new THREE.Group();
    // Double square four-sided stepped terrace ("台四方")
    addPart(g, new THREE.BoxGeometry(2.15, 0.42, 2.15), mats.stone, 0, 0.21, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.52, 0.44, 1.52), mats.jade, 0, 0.64, 0, castShadow);
    // Imperial vermilion-robed Sovereign Yao
    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 1.18, 9), mats.vermilion, 0, 1.45, 0, castShadow);
    addPart(g, new THREE.TorusGeometry(0.28, 0.055, 6, 14), mats.gold, 0, 1.54, 0, false).rotation.x = Math.PI / 2;
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.86, crownStyle: 'topknot' });
    head.position.set(0, 2.28, 0.04);
    // Imperial冕冠 mortarboard crown plate
    addPart(head, new THREE.BoxGeometry(0.46, 0.05, 0.42), mats.gold, 0, 0.32, 0, castShadow);
    g.add(head);
    // Celestial calendar sighting rod (圭表 / 仪) held upright
    const gnomon = addPart(g, new THREE.CylinderGeometry(0.042, 0.048, 1.72, 6), mats.gold, 0.42, 1.78, 0.24, castShadow);
    gnomon.userData.trait = 'yaoGnomon';
    const ring = addPart(g, new THREE.TorusGeometry(0.24, 0.032, 7, 18), mats.jadeLight, 0.42, 2.58, 0.24, false);
    ring.userData.animRole = 'spinSlow';
    return g;
  },

  // 17. Qiangliang (彊良): Tiger-headed storm god gripping snakes in hands and jaws ("虎首人身，四蹏长肘，衔蛇操蛇")
  qiangliang: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.06, 0.44, castShadow, mats.obsidian));
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.11, 0.13, 0.86, 7), mats.tigerFur, side * 0.24, 1.0, 0, castShadow);
    }
    addPart(g, new THREE.CylinderGeometry(0.32, 0.28, 0.94, 9), mats.skinBronze, 0, 1.84, 0, castShadow);
    // Striped tiger head
    addPart(g, new THREE.SphereGeometry(0.3, 10, 9), mats.tigerFur, 0, 2.56, 0.08, castShadow);
    addPart(g, new THREE.BoxGeometry(0.24, 0.18, 0.22), mats.ivoryFur, 0, 2.48, 0.3, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.045, 7, 6), mats.eyeGold, side * 0.13, 2.62, 0.34, false);
      // Long elbowed arm + fist snake
      const sPts = [
        new THREE.Vector3(side * 0.54, 1.98, 0.24),
        new THREE.Vector3(side * 0.78, 2.38, 0.14),
        new THREE.Vector3(side * 0.62, 2.74, 0.28),
      ];
      const snake = addPart(g, createTaperedTubeGeometry(sPts, (t) => 0.068 * (1 - t * 0.55), 10, 6), mats.emeraldScale, 0, 0, 0, castShadow);
      snake.userData.trait = 'qiangliangSnake';
    }
    // Mouth snake clamped in tiger jaws ("衔蛇")
    const mouthSnakePts = [
      new THREE.Vector3(-0.46, 2.38, 0.46),
      new THREE.Vector3(0, 2.48, 0.4),
      new THREE.Vector3(0.46, 2.38, 0.46),
    ];
    const mSnake = addPart(g, createTaperedTubeGeometry(mouthSnakePts, () => 0.056, 10, 6), mats.crimsonScale, 0, 0, 0, castShadow);
    mSnake.userData.trait = 'qiangliangSnake';
    return g;
  },

  // 18. Xuanniao (玄鸟): Obsidian swallow-phoenix of Mount Youdu ("幽都之山... 其上有玄鸟")
  xuanniao: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.obsidian, 0.98, 0.44, castShadow, mats.darkSlate));
    addPart(g, new THREE.SphereGeometry(0.32, 10, 8), mats.obsidian, 0, 1.24, 0.04, castShadow).scale.set(0.84, 0.92, 1.38);
    // Neck, crested head & golden chest collar
    addPart(g, new THREE.CylinderGeometry(0.12, 0.18, 0.48, 8), mats.obsidian, 0, 1.62, 0.26, castShadow);
    addPart(g, new THREE.SphereGeometry(0.18, 9, 8), mats.obsidian, 0, 1.88, 0.34, castShadow);
    addPart(g, new THREE.ConeGeometry(0.055, 0.24, 5), mats.gold, 0, 1.86, 0.56, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.TorusGeometry(0.19, 0.038, 6, 14), mats.gold, 0, 1.48, 0.16, false).rotation.x = Math.PI * 0.35;
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.obsidian, mats.goldPlumage, 1.16, 0.4, castShadow, 5);
      wing.position.set(side * 0.26, 1.36, 0.04);
      wing.rotation.z = side * 0.42;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'xuanniaoWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
      // Forked swallow tail plumes
      const tail = addPart(g, new THREE.ConeGeometry(0.09, 0.78, 5), mats.obsidian, side * 0.2, 1.12, -0.66, castShadow);
      tail.rotation.x = -Math.PI * 0.42;
      tail.rotation.z = -side * 0.24;
    }
    return g;
  },

  // 19. Shuhai (竖亥): Great pacer holding tally rods in right hand & pointing north with left ("右手把筭，左手指青丘北")
  shuhai: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.38, 0.42, 8), mats.jade, 0, 0.21, 0, castShadow);
    // Striding legs & traveler robe
    addPart(g, new THREE.CylinderGeometry(0.11, 0.12, 0.92, 7), mats.skinBronze, -0.22, 0.88, 0.22, castShadow).rotation.x = -0.24;
    addPart(g, new THREE.CylinderGeometry(0.11, 0.12, 0.92, 7), mats.skinBronze, 0.22, 0.88, -0.22, castShadow).rotation.x = 0.24;
    addPart(g, new THREE.CylinderGeometry(0.28, 0.34, 1.02, 9), mats.bronze, 0, 1.78, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.82, skinMat: mats.skinBronze, crownStyle: 'topknot' });
    head.position.set(0, 2.52, 0.06);
    g.add(head);
    // Right hand clutching bundle of 3 bamboo/gold tally rods ("右手把筭")
    addPart(g, new THREE.CylinderGeometry(0.075, 0.075, 0.72, 6), mats.skinBronze, -0.44, 1.88, 0.22, castShadow).rotation.z = 0.35;
    for (let i = 0; i < 3; i++) {
      const rod = addPart(g, new THREE.CylinderGeometry(0.022, 0.022, 0.68, 5), mats.gold, -0.58 + i * 0.05, 1.98, 0.38, castShadow);
      rod.rotation.x = 0.24;
      rod.userData.trait = 'shuhaiTally';
    }
    // Left arm pointing decisively outward toward Qingqiu North
    const pointArm = addPart(g, new THREE.CylinderGeometry(0.065, 0.075, 0.86, 6), mats.skinBronze, 0.62, 2.08, 0.14, castShadow);
    pointArm.rotation.z = -1.25;
    pointArm.userData.trait = 'shuhaiPointer';
    return g;
  },

  // 20. Country of Qingqiu (青丘国): Eastern silk sanctuary attended by a four-footed nine-tailed fox ("衣丝帛。其狐四足九尾")
  'qingqiu-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.36, 1.56, 0.4, 8), mats.stone, 0, 0.2, 0, castShadow);
    addWonderPavilion(g, mats, castShadow, {
      y: 0.4,
      width: 1.04,
      depth: 1.04,
      wallHeight: 0.84,
      sides: 6,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 0.96,
      roofHeight: 0.58,
    });
    // Attendant Nine-Tailed Fox on forecourt terrace
    addPart(g, new THREE.SphereGeometry(0.24, 9, 8), mats.snowWhite, 0, 0.62, 0.92, castShadow).scale.set(0.84, 0.78, 1.46);
    addPart(g, new THREE.SphereGeometry(0.14, 8, 7), mats.gold, 0, 0.84, 1.18, castShadow);
    for (let i = 0; i < 9; i++) {
      const a = ((i - 4) / 4) * 1.15;
      const tail = addPart(
        g,
        new THREE.ConeGeometry(0.055, 0.56, 5),
        i % 2 === 0 ? mats.snowWhite : mats.gold,
        Math.sin(a) * 0.26,
        0.74 + Math.cos(a) * 0.12,
        0.56 - Math.cos(a) * 0.14,
        castShadow,
      );
      tail.rotation.x = -0.82;
      tail.rotation.z = -a * 0.55;
      tail.userData.trait = 'qingqiuTail';
    }
    return g;
  },
};
