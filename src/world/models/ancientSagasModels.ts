import * as THREE from 'three';
import type { MonumentMaterialLibrary } from '../sculptureMaterials';
import type { SculptureBuilder } from './landmarksModels';
import {
  addPart,
  createHumanDeityHead,
  createMountainCrag,
  createPagodaRoofGeometry,
  createSculptedWing,
  createTaperedTubeGeometry,
} from '../sculpturePrimitives';

/** Helper: curved-eave pavilion matching Atlas architectural canon */
function addSagaPavilion(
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
 * in the Ancient Sagas & Spirit Bestiary Pack (the 4 sea entries live in buildSeaSculpture).
 */
export const ANCIENT_SAGAS_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Emperor Ku (帝喾): Double square sovereign terrace supporting Sovereign Ku with jade tablet
  'emperor-ku': (mats, castShadow) => {
    const g = new THREE.Group();
    const t1 = addPart(g, new THREE.BoxGeometry(2.12, 0.42, 2.12), mats.stone, 0, 0.21, 0, castShadow);
    t1.userData.trait = 'kuTerrace';
    const t2 = addPart(g, new THREE.BoxGeometry(1.52, 0.42, 1.52), mats.marble, 0, 0.63, 0, castShadow);
    t2.userData.trait = 'kuTerrace';
    // Imperial dragon robe
    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 1.16, 9), mats.goldPlumage, 0, 1.42, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.27, 0.27, 0.14, 9), mats.jade, 0, 1.46, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.86, crownStyle: 'topknot' });
    head.position.set(0, 2.24, 0.04);
    addPart(head, new THREE.BoxGeometry(0.46, 0.05, 0.42), mats.gold, 0, 0.32, 0, castShadow);
    g.add(head);
    // Raised jade ceremonial hu-tablet
    const tablet = addPart(g, new THREE.BoxGeometry(0.14, 0.66, 0.06), mats.jadeLight, 0, 1.72, 0.34, castShadow);
    tablet.rotation.x = -0.22;
    tablet.userData.trait = 'kuTablet';
    const ring = addPart(g, new THREE.TorusGeometry(0.76, 0.042, 7, 22), mats.gold, 0, 1.88, -0.28, false);
    ring.userData.animRole = 'spinSlow';
    return g;
  },

  // 2. Emperor Shun (帝舜): Seated sage sovereign on Cangwu beside five-stringed zither & jade canopy
  'emperor-shun': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.36, 0.36, 8), mats.jade, 0, 0.18, 0, castShadow);
    // Carved jade backdrop screen behind throne
    addPart(g, new THREE.BoxGeometry(1.42, 1.52, 0.12), mats.jadeLight, 0, 1.12, -0.44, castShadow);
    addPart(g, new THREE.BoxGeometry(0.42, 0.38, 0.38), mats.stone, 0, 0.55, 0.02, castShadow);
    // Seated emerald-robed Sovereign Shun
    addPart(g, new THREE.CylinderGeometry(0.22, 0.32, 0.88, 9), mats.emeraldPlumage, 0, 1.06, 0.06, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.8, crownStyle: 'topknot' });
    head.position.set(0, 1.7, 0.08);
    g.add(head);
    // Five-stringed se-zither across lap/table
    const zither = addPart(g, new THREE.BoxGeometry(0.84, 0.08, 0.28), mats.bark, 0, 0.96, 0.42, castShadow);
    zither.userData.trait = 'shunZither';
    addPart(g, new THREE.BoxGeometry(0.72, 0.03, 0.04), mats.gold, 0, 1.02, 0.42, false);
    return g;
  },

  // 3. Chong & Li (重黎): Twin cosmic titans lifting starry heaven dome and bracing earth plates
  chongli: (mats, castShadow) => {
    const g = new THREE.Group();
    // Cracked layered earth strata base braced downward by Li
    addPart(g, new THREE.CylinderGeometry(1.32, 1.5, 0.38, 8), mats.darkSlate, 0, 0.19, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.92, 0.18, 1.18), mats.stone, 0, 0.46, 0, castShadow);
    // Two straining bronze titans (Chong on left thrusting up, Li on right pressing down/bracing)
    for (const side of [-1, 1]) {
      const fig = new THREE.Group();
      fig.position.set(side * 0.48, 0.56, 0);
      addPart(fig, new THREE.CylinderGeometry(0.11, 0.13, 0.72, 7), mats.skinBronze, -0.16, 0.36, 0, castShadow);
      addPart(fig, new THREE.CylinderGeometry(0.11, 0.13, 0.72, 7), mats.skinBronze, 0.16, 0.36, 0, castShadow);
      addPart(fig, new THREE.CylinderGeometry(0.24, 0.28, 0.76, 8), side < 0 ? mats.bronze : mats.crimson, 0, 1.06, 0, castShadow);
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.72, skinMat: mats.skinBronze, crownStyle: 'disheveled' });
      head.position.set(0, 1.62, 0.04);
      fig.add(head);
      // Raised arms reaching heaven canopy or earth brace
      for (const armS of [-1, 1]) {
        const arm = addPart(fig, new THREE.CylinderGeometry(0.06, 0.065, 0.82, 6), mats.skinBronze, armS * 0.28, side < 0 ? 1.72 : 1.08, 0.12, castShadow);
        arm.rotation.z = side < 0 ? -armS * 0.18 : armS * 0.36;
      }
      fig.userData.trait = 'chongliTitan';
      g.add(fig);
    }
    // Starry golden heaven canopy dome borne high above
    addPart(g, new THREE.CylinderGeometry(1.24, 1.38, 0.18, 12), mats.gold, 0, 2.52, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.26, 10, 10), mats.sunGlow, 0, 2.84, 0, false).userData.animRole = 'bob';
    return g;
  },

  // 4. Xiaoming & Zhuguang (宵明·烛光): Twin solar-crowned light goddesses over northern marsh
  'xiaoming-zhuguang': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.38, 0.32, 12), mats.waterCrystal, 0, 0.16, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.92, 1.04, 0.18, 10), mats.jade, 0, 0.38, 0, castShadow);
    for (const side of [-1, 1]) {
      const fig = new THREE.Group();
      fig.position.set(side * 0.44, 0.46, 0);
      addPart(fig, new THREE.CylinderGeometry(0.18, 0.3, 1.04, 9), side < 0 ? mats.sunGlow : mats.goldBlossom, 0, 0.52, 0, castShadow);
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.72, crownStyle: 'sheng' });
      head.position.set(0, 1.24, 0.04);
      fig.add(head);
      // Lifted luminous hundred-li light orb
      addPart(fig, new THREE.CylinderGeometry(0.05, 0.06, 0.62, 6), mats.skin, side * 0.16, 1.44, 0.14, castShadow);
      const orb = addPart(fig, new THREE.OctahedronGeometry(0.2, 1), mats.sunGlow, side * 0.18, 1.88, 0.16, false);
      orb.userData.trait = 'xiaomingGlow';
      orb.userData.animRole = 'bob';
      g.add(fig);
    }
    return g;
  },

  // 5. Jiaochong (骄虫): Two-headed honeybee sovereign flanked by golden honeycomb cells
  jiaochong: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.02, 0.42, castShadow, mats.gold));
    // Guardian human torso with bronze honey girdle
    addPart(g, new THREE.CylinderGeometry(0.24, 0.34, 1.04, 9), mats.bronze, 0, 0.94, 0, castShadow);
    // Twin side-by-side human heads ("其状如人而二首")
    for (const side of [-1, 1]) {
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.66, skinMat: mats.skinBronze, crownStyle: 'topknot' });
      head.position.set(side * 0.24, 1.66, 0.06);
      head.rotation.y = side * 0.24;
      head.userData.trait = 'jiaochongHead';
      g.add(head);
    }
    // 6 Hexagonal golden honeycomb cliff cells behind spirit ("实惟蜂蜜之庐")
    for (let i = 0; i < 6; i++) {
      const row = Math.floor(i / 3);
      const col = (i % 3) - 1;
      const cell = addPart(g, new THREE.CylinderGeometry(0.2, 0.2, 0.24, 6), mats.goldBlossom, col * 0.36, 1.12 + row * 0.38, -0.44, castShadow);
      cell.rotation.x = Math.PI / 2;
      cell.userData.trait = 'jiaochongCell';
    }
    // Translucent golden insect wings behind shoulders
    for (const side of [-1, 1]) {
      const w = addPart(g, new THREE.BoxGeometry(0.68, 0.24, 0.04), mats.gold, side * 0.56, 1.28, -0.18, castShadow);
      w.rotation.z = side * 0.38;
    }
    return g;
  },

  // 6. Xunchi (熏池): Spirit of Mount Ao'an rising amidst raw emerald jade monoliths
  xunchi: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.1, 1.28, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    // Three raw glowing emerald jade crystal shards ("是常出美玉")
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.3;
      const shard = addPart(g, new THREE.ConeGeometry(0.24, 1.06 + (i % 2) * 0.28, 6), mats.jadeLight, Math.cos(a) * 0.62, 0.72, Math.sin(a) * 0.62, castShadow);
      shard.rotation.z = Math.cos(a) * -0.22;
      shard.userData.trait = 'xunchiJade';
    }
    addPart(g, new THREE.CylinderGeometry(0.22, 0.32, 0.96, 8), mats.jade, 0, 0.84, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.76, crownStyle: 'topknot' });
    head.position.set(0, 1.54, 0.04);
    g.add(head);
    const halo = addPart(g, new THREE.TorusGeometry(0.46, 0.04, 6, 18), mats.gold, 0, 1.56, -0.18, false);
    halo.userData.animRole = 'spinSlow';
    return g;
  },

  // 7. Mount Taishan (泰山): Stepped eastern jade summit crowned with Fengshan altar & stone stairs
  'mount-taishan': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.28, 0.68, castShadow, mats.gold));
    // Four ascending imperial granite steps ("泰山，其上多玉，其下多金")
    for (let i = 0; i < 4; i++) {
      const step = addPart(g, new THREE.BoxGeometry(0.68 - i * 0.08, 0.22, 0.32), mats.marble, 0, 0.44 + i * 0.32, 0.78 - i * 0.18, castShadow);
      step.userData.trait = 'taishanStep';
    }
    // Tiered summit jade massif & crag buttresses leading to Fengshan terrace
    addPart(g, new THREE.CylinderGeometry(0.84, 1.06, 0.48, 7), mats.jade, 0, 1.18, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.68, 0.84, 0.42, 7), mats.jadeLight, 0, 1.62, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.ConeGeometry(0.28, 0.78, 5), mats.jade, side * 0.82, 1.38, -0.14, castShadow).rotation.z = side * -0.14;
    }
    addSagaPavilion(g, mats, castShadow, {
      y: 1.82,
      width: 0.92,
      depth: 0.92,
      wallHeight: 0.68,
      sides: 4,
      roofMat: mats.roofGold,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 0.94,
      roofHeight: 0.5,
    });
    return g;
  },

  // 8. Mount Min (岷山): Twin cleft river peaks cradling cascading source waterfall of the Yangtze
  'mount-min': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.24, 1.48, 0.42, 8), mats.jade, 0, 0.21, 0, castShadow);
    // Twin towering western-Sichuan crags framing the Yangtze headwaters
    addPart(g, new THREE.ConeGeometry(0.76, 2.35, 6), mats.darkSlate, -0.62, 1.52, -0.06, castShadow);
    addPart(g, new THREE.ConeGeometry(0.72, 2.18, 6), mats.stone, 0.62, 1.44, -0.06, castShadow);
    // Cascading water crystal gorge torrent ("江水出焉")
    const cascadePts = [
      new THREE.Vector3(0, 2.12, -0.22),
      new THREE.Vector3(0, 1.24, 0.34),
      new THREE.Vector3(0, 0.42, 0.84),
    ];
    const cascade = addPart(g, createTaperedTubeGeometry(cascadePts, (t) => 0.18 + t * 0.16, 12, 7, { squashY: 0.6 }), mats.waterCrystal, 0, 0, 0, castShadow);
    cascade.userData.trait = 'minCascade';
    // Plum blossom groves on lower slopes ("其木多梅棠")
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.28, 8, 7), mats.blossom, side * 0.86, 0.62, 0.44, castShadow);
    }
    return g;
  },

  // 9. Shatang Tree (沙棠): Pear-like orange-fruit tree on yellow blossoms granting buoyancy
  'shatang-tree': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.88, 1.1, 0.34, 10), mats.waterCrystal, 0, 0.17, 0, castShadow);
    const trunkPts = [
      new THREE.Vector3(0, 0.32, 0),
      new THREE.Vector3(-0.08, 1.02, 0.06),
      new THREE.Vector3(0.06, 1.68, 0),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.22 * (1 - t * 0.45), 10, 7), mats.bark, 0, 0, 0, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.68, 1), mats.foliage, 0, 2.02, 0, castShadow).scale.set(1.24, 0.84, 1.24);
    // Five seedless crimson fruits & yellow flowers ("黄华赤实... 食之使人不溺")
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const fruit = addPart(g, new THREE.SphereGeometry(0.14, 8, 8), mats.crimson, Math.cos(a) * 0.66, 1.76 + (i % 2) * 0.16, Math.sin(a) * 0.66, castShadow);
      fruit.userData.trait = 'shatangFruit';
      addPart(g, new THREE.OctahedronGeometry(0.1, 0), mats.goldBlossom, Math.cos(a + 0.3) * 0.72, 2.18, Math.sin(a + 0.3) * 0.72, false);
    }
    return g;
  },

  // 10. Ghost Country (鬼国): Frosted slate watchtower guarded by a single-eyed spirit figure ("人面而一目")
  'guiguo-country': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.06, 0.4, castShadow, mats.obsidian));
    addSagaPavilion(g, mats, castShadow, {
      y: 0.4,
      width: 1.04,
      depth: 0.92,
      wallHeight: 0.86,
      sides: 4,
      roofMat: mats.roofSlate,
      wallMat: mats.darkSlate,
      pillarMat: mats.bronze,
      roofRadius: 1.08,
      roofHeight: 0.56,
    });
    // One-eyed sentinel standing before portal
    addPart(g, new THREE.CylinderGeometry(0.18, 0.25, 0.78, 8), mats.obsidian, 0, 0.78, 0.78, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.74, singleEye: true, crownStyle: 'disheveled' });
    head.position.set(0, 1.38, 0.8);
    g.add(head);
    const browEye = addPart(g, new THREE.SphereGeometry(0.068, 8, 8), mats.eyeGold, 0, 1.42, 0.98, false);
    browEye.userData.trait = 'guiguoEye';
    return g;
  },

  // 11. Three-Bodied Country (三身国): Three joined robed torsos united beneath one crowned head ("一首而三身")
  'sanshen-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.36, 0.38, 8), mats.stone, 0, 0.19, 0, castShadow);
    addSagaPavilion(g, mats, castShadow, {
      y: 0.38,
      width: 0.98,
      depth: 0.88,
      wallHeight: 0.88,
      sides: 4,
      roofMat: mats.roofGold,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 1.02,
      roofHeight: 0.54,
    });
    // Single crowned head above 3 merged standing torsos on forecourt
    for (let i = -1; i <= 1; i++) {
      const torso = addPart(g, new THREE.CylinderGeometry(0.12, 0.16, 0.78, 7), mats.vermilion, i * 0.24, 0.78, 0.76, castShadow);
      torso.userData.trait = 'sanshenBody';
    }
    const singleHead = createHumanDeityHead(mats, castShadow, { scale: 0.76, crownStyle: 'topknot' });
    singleHead.position.set(0, 1.38, 0.78);
    g.add(singleHead);
    // Golden millet grain sheaf beside figure ("黍食")
    addPart(g, new THREE.CylinderGeometry(0.12, 0.16, 0.44, 6), mats.goldBlossom, 0.72, 0.62, 0.62, castShadow);
    return g;
  },

  // 12. Rouli Country (柔利国): Northern pavilion with one-armed figure balanced on backward-curved shin ("一手一足，反膝")
  'rouli-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.14, 1.32, 0.4, 6), mats.darkSlate, 0, 0.2, 0, castShadow);
    addSagaPavilion(g, mats, castShadow, {
      y: 0.4,
      width: 0.96,
      depth: 0.96,
      wallHeight: 0.86,
      sides: 6,
      roofMat: mats.roofSlate,
      wallMat: mats.stone,
      pillarMat: mats.jade,
      roofRadius: 0.96,
      roofHeight: 0.52,
    });
    // One-legged figure balancing upon backward-curled upward knee ("反膝，曲足居上")
    const fig = new THREE.Group();
    fig.position.set(0, 0.4, 0.82);
    const legPts = [
      new THREE.Vector3(0, 0.04, 0),
      new THREE.Vector3(0, 0.42, 0.08),
      new THREE.Vector3(-0.18, 0.34, -0.26),
      new THREE.Vector3(-0.22, 0.82, -0.24),
    ];
    const bentLeg = addPart(fig, createTaperedTubeGeometry(legPts, () => 0.068, 12, 6), mats.skinBronze, 0, 0, 0, castShadow);
    bentLeg.userData.trait = 'rouliLeg';
    addPart(fig, new THREE.CylinderGeometry(0.16, 0.2, 0.62, 8), mats.jade, 0, 0.74, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.68, skinMat: mats.skinBronze, crownStyle: 'topknot' });
    head.position.set(0, 1.24, 0.04);
    fig.add(head);
    addPart(fig, new THREE.CylinderGeometry(0.055, 0.06, 0.54, 6), mats.skinBronze, 0.24, 0.84, 0.12, castShadow).rotation.z = -0.5;
    g.add(fig);
    return g;
  },

  // 13. Laomin Country (劳民国): Dark-stone terrace beside orchard fruit bowl & companion TWO-HEADED bird ("有一鸟两头")
  'laomin-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.36, 0.38, 8), mats.obsidian, 0, 0.19, 0, castShadow);
    addSagaPavilion(g, mats, castShadow, {
      y: 0.38,
      width: 1.0,
      depth: 0.92,
      wallHeight: 0.86,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.darkSlate,
      pillarMat: mats.bronze,
      roofRadius: 1.02,
      roofHeight: 0.52,
    });
    // Twin-headed guardian bird perched atop forecourt perch
    const bird = new THREE.Group();
    bird.position.set(0, 1.98, 0);
    addPart(bird, new THREE.SphereGeometry(0.22, 9, 8), mats.azurePlumage, 0, 0, 0, castShadow).scale.set(0.95, 0.85, 1.36);
    for (const side of [-1, 1]) {
      const head = addPart(bird, new THREE.SphereGeometry(0.11, 7, 7), mats.goldPlumage, side * 0.18, 0.22, 0.22, castShadow);
      head.userData.trait = 'laominBirdHead';
      addPart(bird, new THREE.ConeGeometry(0.036, 0.14, 5), mats.crimson, side * 0.18, 0.22, 0.36, castShadow).rotation.x = Math.PI / 2;
    }
    bird.userData.trait = 'laominBird';
    g.add(bird);
    // Wild fruit basket ("食果草实")
    addPart(g, new THREE.CylinderGeometry(0.24, 0.18, 0.2, 8), mats.bronze, 0.72, 0.48, 0.58, castShadow);
    addPart(g, new THREE.SphereGeometry(0.14, 7, 6), mats.crimson, 0.72, 0.62, 0.58, castShadow);
    return g;
  },

  // 14. Quanfeng Country (犬封国): Northern pavilion with kneeling maiden offering jade cup beside hound guardian
  'quanfeng-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.36, 0.38, 8), mats.stone, 0, 0.19, 0, castShadow);
    addSagaPavilion(g, mats, castShadow, {
      y: 0.38,
      width: 1.02,
      depth: 0.88,
      wallHeight: 0.86,
      sides: 4,
      roofMat: mats.roofGold,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 1.04,
      roofHeight: 0.52,
    });
    // Kneeling jade maiden extending raised ceremonial offering cup ("有一女子，方跪进柸食")
    addPart(g, new THREE.CylinderGeometry(0.18, 0.26, 0.52, 8), mats.vermilion, -0.34, 0.64, 0.72, castShadow);
    const maidenHead = createHumanDeityHead(mats, castShadow, { scale: 0.62, crownStyle: 'sheng' });
    maidenHead.position.set(-0.34, 1.06, 0.74);
    g.add(maidenHead);
    const bowl = addPart(g, new THREE.CylinderGeometry(0.14, 0.08, 0.12, 8), mats.gold, -0.1, 0.86, 0.92, castShadow);
    bowl.userData.trait = 'quanfengBowl';
    // Canine warrior sentinel on opposite flank
    addPart(g, new THREE.SphereGeometry(0.22, 9, 8), mats.boarHide, 0.48, 0.74, 0.74, castShadow).scale.set(0.8, 0.88, 1.32);
    addPart(g, new THREE.SphereGeometry(0.14, 8, 7), mats.boarHide, 0.48, 1.0, 0.94, castShadow);
    return g;
  },

  // 15. Dingling Country (钉灵国): Swift northern runner wearing furred shins & bronze horse hooves ("马蹄善走")
  'dingling-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.14, 1.32, 0.38, 8), mats.darkSlate, 0, 0.19, 0, castShadow);
    addSagaPavilion(g, mats, castShadow, {
      y: 0.38,
      width: 0.92,
      depth: 0.88,
      wallHeight: 0.84,
      sides: 6,
      roofMat: mats.roofSlate,
      wallMat: mats.stone,
      pillarMat: mats.bronze,
      roofRadius: 0.94,
      roofHeight: 0.5,
    });
    // Striding steppe runner with shaggy shins & gleaming horse hooves
    for (const [side, zOff] of [
      [-1, 0.16],
      [1, -0.14],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.08, 0.1, 0.52, 7), mats.boarHide, side * 0.16, 0.7, 0.76 + zOff, castShadow);
      const hoof = addPart(g, new THREE.CylinderGeometry(0.1, 0.12, 0.14, 8), mats.bronze, side * 0.16, 0.44, 0.78 + zOff, castShadow);
      hoof.userData.trait = 'dinglingHoof';
    }
    addPart(g, new THREE.CylinderGeometry(0.18, 0.24, 0.62, 8), mats.azureOxHide, 0, 1.24, 0.76, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.68, skinMat: mats.skinBronze, crownStyle: 'disheveled' });
    head.position.set(0, 1.74, 0.78);
    g.add(head);
    return g;
  },

  // 16. Jufu (举父): Striped-forearmed stone-hurling mountain ape atop granite rocks ("状如禺而文臂... 善投")
  jufu: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.04, 0.46, castShadow, mats.darkSlate));
    // Powerful rearing mountain ape torso
    addPart(g, new THREE.CylinderGeometry(0.12, 0.14, 0.66, 7), mats.leopardFur, -0.22, 0.76, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.12, 0.14, 0.66, 7), mats.leopardFur, 0.22, 0.76, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.4, 10, 8), mats.leopardFur, 0, 1.34, 0, castShadow).scale.set(0.95, 1.18, 0.85);
    addPart(g, new THREE.SphereGeometry(0.24, 9, 8), mats.tigerFur, 0, 1.92, 0.16, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.04, 6, 6), mats.eyeGold, side * 0.1, 1.96, 0.36, false);
      // Tiger-striped muscular raised forearm holding throwing rock overhead
      const arm = addPart(g, new THREE.CylinderGeometry(0.08, 0.095, 0.82, 7), mats.tigerFur, side * 0.38, 1.88, 0.08, castShadow);
      arm.rotation.z = -side * 0.32;
    }
    const boulder = addPart(g, new THREE.DodecahedronGeometry(0.32, 0), mats.darkSlate, 0, 2.38, 0.08, castShadow);
    boulder.userData.trait = 'jufuStone';
    boulder.userData.animRole = 'bob';
    return g;
  },

  // 17. Baiye (白鵺): Pattern-headed, white-winged, yellow-footed healing pheasant ("文首、白翼、黄足")
  baiye: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 0.96, 0.44, castShadow, mats.stone));
    // Sleek pheasant body & long streaming tail
    addPart(g, new THREE.SphereGeometry(0.3, 10, 8), mats.stone, 0, 1.24, 0, castShadow).scale.set(0.84, 0.86, 1.5);
    addPart(g, new THREE.SphereGeometry(0.16, 9, 8), mats.fiveColorPlumage, 0, 1.66, 0.36, castShadow);
    addPart(g, new THREE.ConeGeometry(0.048, 0.22, 5), mats.gold, 0, 1.64, 0.56, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.ConeGeometry(0.1, 0.96, 5), mats.fiveColorPlumage, 0, 1.18, -0.78, castShadow).rotation.x = -Math.PI * 0.42;
    // Yellow legs & snow-white spread wings
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.042, 0.052, 0.58, 6), mats.gold, side * 0.14, 0.84, 0.04, castShadow);
      const wing = createSculptedWing(mats, mats.snowWhite, mats.ivoryFur, 1.06, 0.38, castShadow, 5);
      wing.position.set(side * 0.22, 1.32, 0.02);
      wing.rotation.z = side * 0.32;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'baiyeWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    return g;
  },

  // 18. Qizhong Bird (跂踵): One-footed owl with curlicue swine tail ("状如鸮，而一足彘尾")
  'qizhong-bird': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 0.98, 0.44, castShadow, mats.gold));
    // Single stout bronze talon supporting the owl cleanly centered
    const foot = addPart(g, new THREE.CylinderGeometry(0.065, 0.095, 0.72, 7), mats.bronze, 0, 0.78, 0.04, castShadow);
    foot.userData.trait = 'qizhongFoot';
    // Owl torso, tufted brows & piercing crimson eyes
    addPart(g, new THREE.SphereGeometry(0.36, 10, 8), mats.boarHide, 0, 1.38, 0.04, castShadow).scale.set(0.95, 1.18, 0.92);
    addPart(g, new THREE.SphereGeometry(0.24, 9, 8), mats.darkHide, 0, 1.88, 0.14, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.ConeGeometry(0.06, 0.22, 5), mats.darkHide, side * 0.18, 2.08, 0.12, castShadow).rotation.z = -side * 0.34;
      addPart(g, new THREE.SphereGeometry(0.045, 7, 6), mats.eyeRed, side * 0.1, 1.9, 0.34, false);
      const wing = createSculptedWing(mats, mats.boarHide, mats.bronze, 0.82, 0.3, castShadow, 4);
      wing.position.set(side * 0.28, 1.46, 0);
      wing.rotation.z = side * 0.24;
      if (side < 0) wing.scale.x = -1;
      g.add(wing);
    }
    // Curled swine-tail curling out from behind
    const swineTailPts = [
      new THREE.Vector3(0, 1.24, -0.28),
      new THREE.Vector3(0.18, 1.38, -0.62),
      new THREE.Vector3(-0.06, 1.62, -0.58),
      new THREE.Vector3(-0.18, 1.46, -0.44),
    ];
    const tail = addPart(g, createTaperedTubeGeometry(swineTailPts, (t) => 0.075 * (1 - t * 0.52), 12, 6), mats.blossom, 0, 0, 0, castShadow);
    tail.userData.trait = 'qizhongTail';
    return g;
  },

  // 19. Qiji (鵸䳜): Five-colored, crimson-streaked spirit crow of Mount Dai ("状如乌，五采而赤文")
  qiji: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.0, 0.44, castShadow, mats.crimson));
    addPart(g, new THREE.SphereGeometry(0.32, 10, 8), mats.fiveColorPlumage, 0, 1.28, 0, castShadow).scale.set(0.86, 0.9, 1.44);
    addPart(g, new THREE.SphereGeometry(0.18, 9, 8), mats.crimson, 0, 1.68, 0.32, castShadow);
    addPart(g, new THREE.ConeGeometry(0.055, 0.26, 5), mats.obsidian, 0, 1.66, 0.54, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.ConeGeometry(0.14, 0.72, 5), mats.fiveColorPlumage, 0, 1.18, -0.68, castShadow).rotation.x = -Math.PI * 0.42;
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.fiveColorPlumage, mats.crimson, 1.14, 0.42, castShadow, 5);
      wing.position.set(side * 0.24, 1.36, 0.04);
      wing.rotation.z = side * 0.38;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'qijiWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    return g;
  },

  // 20. Yingshao (婴勺): White magpie with crimson eyes, red beak & ladle tail ("赤目、赤喙、白身，其尾若勺")
  yingshao: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.crimson, 0.92, 0.4, castShadow, mats.darkSlate));
    // Crisp white magpie body
    addPart(g, new THREE.SphereGeometry(0.28, 10, 8), mats.snowWhite, 0, 1.14, 0.08, castShadow).scale.set(0.84, 0.88, 1.42);
    addPart(g, new THREE.SphereGeometry(0.16, 9, 8), mats.snowWhite, 0, 1.5, 0.36, castShadow);
    // Scarlet beak & crimson eyes
    addPart(g, new THREE.ConeGeometry(0.052, 0.24, 5), mats.crimson, 0, 1.48, 0.56, castShadow).rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.042, 7, 6), mats.eyeRed, side * 0.11, 1.54, 0.44, false);
    }
    // Ladle-shaped upturned white tail fan ("其尾若勺")
    const spoonTail = new THREE.Group();
    spoonTail.position.set(0, 1.18, -0.44);
    addPart(spoonTail, new THREE.CylinderGeometry(0.05, 0.06, 0.72, 6), mats.snowWhite, 0, 0.24, -0.22, castShadow).rotation.x = -0.68;
    const bowl = addPart(spoonTail, new THREE.SphereGeometry(0.26, 9, 8), mats.snowWhite, 0, 0.58, -0.52, castShadow);
    bowl.scale.set(1.18, 0.34, 1.38);
    spoonTail.userData.trait = 'yingshaoTail';
    g.add(spoonTail);
    return g;
  },
};
