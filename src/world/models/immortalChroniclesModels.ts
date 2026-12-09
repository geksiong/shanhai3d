import * as THREE from 'three';
import type { MonumentMaterialLibrary } from '../sculptureMaterials';
import type { SculptureBuilder } from './landmarksModels';
import {
  addPart,
  createDragonSerpentHead,
  createHumanDeityHead,
  createMountainCrag,
  createPagodaRoofGeometry,
  createQuadrupedBody,
  createSculptedWing,
  createTaperedTubeGeometry,
} from '../sculpturePrimitives';

/** Helper: curved-eave classical pavilion */
function addChroniclePavilion(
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
  const {
    y,
    width,
    depth,
    wallHeight,
    sides = 4,
    roofMat,
    wallMat,
    pillarMat,
    roofRadius,
    roofHeight,
  } = opts;

  if (sides === 6 || sides === 8) {
    addPart(g, new THREE.CylinderGeometry(width * 0.44, width * 0.48, wallHeight, sides), wallMat, 0, y + wallHeight * 0.5, 0, castShadow);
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
 * Bespoke watertight 3D builders for the 36 world & nested entities
 * in the Immortal Chronicles Pack (4 oceanic entries live in buildSeaSculpture).
 */
export const IMMORTAL_CHRONICLES_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // ================= NESTED HUB INHABITANTS (8) =================

  // 1. Chishui Nüzi Xian (赤水女子献): Azure-robed maiden bearing crimson-water jade vessel on Mount Zhong
  'chishui-nuzi-xian': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.08, 0.44, castShadow, mats.obsidian));
    addPart(g, new THREE.CylinderGeometry(0.24, 0.38, 1.08, 9), mats.jade, 0, 0.96, 0, castShadow);
    for (const side of [-1, 1]) {
      const ribPts = [
        new THREE.Vector3(side * 0.24, 1.38, 0.04),
        new THREE.Vector3(side * 0.54, 1.12, -0.14),
        new THREE.Vector3(side * 0.44, 0.58, -0.34),
      ];
      const rib = addPart(g, createTaperedTubeGeometry(ribPts, (t) => 0.048 * (1 - t * 0.3), 10, 6), mats.jadeLight, 0, 0, 0, castShadow);
      rib.userData.trait = 'nuziRibbon';
    }
    const chalice = addPart(g, new THREE.CylinderGeometry(0.16, 0.09, 0.24, 8), mats.crimson, 0, 1.24, 0.38, castShadow);
    chalice.userData.trait = 'nuziChalice';
    addPart(g, new THREE.SphereGeometry(0.11, 8, 6), mats.fireGlow, 0, 1.38, 0.38, false);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, crownStyle: 'topknot' });
    head.position.set(0, 1.72, 0.04);
    g.add(head);
    return g;
  },

  // 2. Shuhu (孰湖): Winged horse with human face and serpent tail ("马身而鸟翼，人面蛇尾")
  shuhu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.08, 1.26, 0.28, 8), mats.stone, 0, 0.14, 0, castShadow);
    const q = createQuadrupedBody(mats, mats.boarHide, mats.clawDark, castShadow, {
      length: 1.48,
      width: 0.62,
      height: 1.04,
      legRadius: 0.09,
      hoofed: true,
      stance: 'rearing',
    });
    q.group.position.set(0, 0.28, 0);
    g.add(q.group);
    const neckPts = [
      new THREE.Vector3(0, q.neckAnchor.y + 0.2, q.neckAnchor.z),
      new THREE.Vector3(0, q.neckAnchor.y + 0.55, q.neckAnchor.z + 0.2),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.18 - t * 0.04, 8, 7), mats.boarHide, 0, 0, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.72, crownStyle: 'topknot' });
    head.position.set(0, q.neckAnchor.y + 0.74, q.neckAnchor.z + 0.26);
    g.add(head);
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.goldPlumage, mats.cinnabarTip, 1.02, 0.4, castShadow, 5);
      wing.position.set(side * 0.24, q.chestY + 0.44, 0.14);
      wing.rotation.z = side * 0.34;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'shuhuWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    const tailPts = [
      new THREE.Vector3(0, q.tailAnchor.y + 0.28, q.tailAnchor.z),
      new THREE.Vector3(0.34, 0.78, -0.96),
      new THREE.Vector3(-0.22, 1.24, -1.06),
      new THREE.Vector3(0.06, 1.56, -0.82),
    ];
    const tail = addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.08 * (1 - t * 0.5), 14, 6), mats.ochreScale, 0, 0, 0, castShadow);
    tail.userData.trait = 'shuhuTail';
    return g;
  },

  // 3. Aoyin (𢕟𢓨): Snow-white four-horned ox beast with shaggy bristles ("白身四角，其豪如披蓑")
  aoyin: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.1, 1.3, 0.28, 8), mats.darkSlate, 0, 0.14, 0, castShadow);
    const q = createQuadrupedBody(mats, mats.snowWhite, mats.clawDark, castShadow, {
      length: 1.52,
      width: 0.76,
      height: 0.98,
      legRadius: 0.12,
      hoofed: true,
      stance: 'standing',
    });
    q.group.position.set(0, 0.28, 0);
    g.add(q.group);
    // Shaggy thatch-cloak quills draping shoulders and flanks
    for (let i = 0; i < 8; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(i / 2);
      const qMesh = addPart(
        g,
        new THREE.ConeGeometry(0.085, 0.42, 5),
        mats.ivoryFur,
        side * 0.34,
        0.92,
        0.34 - row * 0.24,
        castShadow,
      );
      qMesh.rotation.z = side * 0.65;
      qMesh.rotation.x = -0.35;
      qMesh.userData.trait = 'aoyinBristle';
    }
    const bullHead = addPart(g, new THREE.SphereGeometry(0.28, 9, 8), mats.snowWhite, 0, 1.06, 0.78, castShadow);
    bullHead.scale.set(1.06, 0.94, 1.18);
    addPart(g, new THREE.CylinderGeometry(0.14, 0.18, 0.24, 7), mats.skinBronze, 0, 0.98, 1.04, castShadow).rotation.x = Math.PI / 2;
    for (const [hx, hy, rz] of [
      [-0.24, 1.32, 0.46],
      [0.24, 1.32, -0.46],
      [-0.14, 1.4, 0.22],
      [0.14, 1.4, -0.22],
    ]) {
      const horn = addPart(g, new THREE.ConeGeometry(0.055, 0.36, 6), mats.ivoryHorn, hx, hy, 0.84, castShadow);
      horn.rotation.z = rz;
      horn.rotation.x = 0.25;
      horn.userData.trait = 'aoyinHorn';
    }
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.046, 6, 6), mats.eyeRed, side * 0.16, 1.12, 0.96, false);
    }
    return g;
  },

  // 4. Si (兕): Heavy single-horned bluish-black ox-rhino ("如牛，苍黑，一角")
  'si-rhino': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.08, 1.28, 0.28, 8), mats.stone, 0, 0.14, 0, castShadow);
    const q = createQuadrupedBody(mats, mats.azureOxHide, mats.clawDark, castShadow, {
      length: 1.56,
      width: 0.82,
      height: 0.96,
      legRadius: 0.13,
      hoofed: true,
      stance: 'standing',
    });
    q.group.position.set(0, 0.28, 0);
    g.add(q.group);
    addPart(g, new THREE.BoxGeometry(0.56, 0.42, 0.48), mats.darkSlate, 0, 0.92, 0.18, castShadow);
    const head = addPart(g, new THREE.SphereGeometry(0.28, 9, 8), mats.azureOxHide, 0, 1.0, 0.84, castShadow);
    head.scale.set(0.95, 0.92, 1.24);
    const horn = addPart(g, new THREE.ConeGeometry(0.085, 0.56, 7), mats.ivoryHorn, 0, 1.26, 1.06, castShadow);
    horn.rotation.x = 0.42;
    horn.userData.trait = 'siHorn';
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.044, 6, 6), mats.eyeGold, side * 0.16, 1.06, 0.98, false);
    }
    return g;
  },

  // 5. Lizhu Bird (离朱): Keen-eyed crimson twin-headed guardian bird of Mount Di
  'lizhu-bird': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.02, 0.48, castShadow, mats.gold));
    const body = addPart(g, new THREE.SphereGeometry(0.36, 10, 8), mats.crimson, 0, 1.02, 0, castShadow);
    body.scale.set(0.95, 1.12, 1.34);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.042, 0.042, 0.44, 6), mats.gold, side * 0.16, 0.66, 0.08, castShadow);
      const neckPts = [
        new THREE.Vector3(side * 0.12, 1.22, 0.18),
        new THREE.Vector3(side * 0.24, 1.56, 0.28),
        new THREE.Vector3(side * 0.3, 1.82, 0.26),
      ];
      addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.1 - t * 0.025, 8, 6), mats.crimson, 0, 0, 0, castShadow);
      const h = addPart(g, new THREE.SphereGeometry(0.14, 8, 7), mats.goldPlumage, side * 0.3, 1.9, 0.28, castShadow);
      h.userData.trait = 'lizhuHead';
      addPart(g, new THREE.ConeGeometry(0.055, 0.22, 5), mats.gold, side * 0.3, 1.88, 0.46, castShadow).rotation.x = Math.PI / 2;
      addPart(g, new THREE.SphereGeometry(0.044, 6, 6), mats.eyeGold, side * 0.3 + side * 0.08, 1.94, 0.36, false);

      const wing = createSculptedWing(mats, mats.crimson, mats.goldPlumage, 0.92, 0.36, castShadow, 5);
      wing.position.set(side * 0.28, 1.08, -0.04);
      wing.rotation.z = side * 0.22;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'lizhuWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    return g;
  },

  // 6. Hanliu (韩流): Long-necked scaled ancestral patriarch ("擢首、人面、豕喙、麟身、豚止")
  hanliu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.06, 1.24, 0.32, 8), mats.darkSlate, 0, 0.16, 0, castShadow);
    // Cloven hooves & bowed legs ("渠股、豚止")
    for (const side of [-1, 1]) {
      const legPts = [
        new THREE.Vector3(side * 0.2, 0.88, 0),
        new THREE.Vector3(side * 0.34, 0.54, 0.06),
        new THREE.Vector3(side * 0.22, 0.22, 0.04),
      ];
      addPart(g, createTaperedTubeGeometry(legPts, (t) => 0.13 - t * 0.03, 8, 6), mats.ochreScale, 0, 0, 0, castShadow);
      const hoof = addPart(g, new THREE.CylinderGeometry(0.11, 0.13, 0.14, 6), mats.clawDark, side * 0.22, 0.2, 0.04, castShadow);
      hoof.userData.trait = 'hanliuHoof';
    }
    // Dragon-scaled torso ("麟身")
    const torso = addPart(g, new THREE.CylinderGeometry(0.28, 0.36, 0.88, 8), mats.emeraldScale, 0, 1.26, 0, castShadow);
    torso.scale.set(1.06, 1, 0.85);
    // Elongated crane-like neck ("擢首")
    const neckPts = [
      new THREE.Vector3(0, 1.66, 0),
      new THREE.Vector3(0, 2.04, 0.08),
      new THREE.Vector3(0, 2.38, 0.04),
    ];
    const neck = addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.15 - t * 0.03, 10, 7), mats.ochreScale, 0, 0, 0, castShadow);
    neck.userData.trait = 'hanliuNeck';
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.72, crownStyle: 'topknot' });
    head.position.set(0, 2.52, 0.06);
    g.add(head);
    // Protruding boar snout ("豕喙")
    const snout = addPart(g, new THREE.CylinderGeometry(0.065, 0.09, 0.16, 6), mats.skinBronze, 0, 2.48, 0.26, castShadow);
    snout.rotation.x = Math.PI / 2;
    return g;
  },

  // 7. Taolin Forest (桃林): Three-hundred-li peach blossom wood beside Kua Fu Mountain
  'taolin-forest': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.32, 1.5, 0.26, 10), mats.jadeLight, 0, 0.13, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.95, 1.0, 0.12, 10), mats.waterCrystal, 0, 0.27, 0.12, false);
    for (const [tx, tz, lean] of [
      [-0.46, -0.14, 0.24],
      [0.44, 0.12, -0.22],
    ]) {
      const trunkPts = [
        new THREE.Vector3(tx, 0.22, tz),
        new THREE.Vector3(tx + lean * 0.5, 1.08, tz - 0.08),
        new THREE.Vector3(tx + lean, 1.92, tz + 0.04),
      ];
      const trunk = addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.16 * (1 - t * 0.45), 10, 7), mats.redBark, 0, 0, 0, castShadow);
      trunk.userData.trait = 'taolinTree';
      for (const [ox, oy, oz] of [
        [-0.22, 2.02, 0.16],
        [0.24, 2.14, -0.14],
        [0.0, 2.32, 0.06],
      ]) {
        const b = addPart(g, new THREE.DodecahedronGeometry(0.32, 0), mats.blossom, tx + lean + ox, oy, tz + oz, castShadow);
        b.userData.trait = 'taolinBlossom';
      }
    }
    return g;
  },

  // 8. Zhuyu Herb (祝馀): Hunger-curing green leek blades with radiant azure blossoms
  'zhuyu-herb': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.06, 0.46, castShadow, mats.jade));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bladePts = [
        new THREE.Vector3(Math.cos(a) * 0.12, 0.44, Math.sin(a) * 0.12),
        new THREE.Vector3(Math.cos(a) * 0.42, 1.18, Math.sin(a) * 0.42),
        new THREE.Vector3(Math.cos(a) * 0.66, 1.62 + (i % 2) * 0.22, Math.sin(a) * 0.66),
      ];
      const leaf = addPart(g, createTaperedTubeGeometry(bladePts, (t) => 0.085 * (1 - t * 0.72), 10, 5, { squashY: 0.3 }), mats.foliage, 0, 0, 0, castShadow);
      leaf.userData.trait = 'zhuyuLeaf';
    }
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3;
      const stemPts = [
        new THREE.Vector3(0, 0.46, 0),
        new THREE.Vector3(Math.cos(a) * 0.24, 1.34, Math.sin(a) * 0.24),
        new THREE.Vector3(Math.cos(a) * 0.34, 1.88 + (i % 2) * 0.18, Math.sin(a) * 0.34),
      ];
      addPart(g, createTaperedTubeGeometry(stemPts, () => 0.032, 8, 5), mats.jadeLight, 0, 0, 0, castShadow);
      const blossom = addPart(g, new THREE.OctahedronGeometry(0.16, 0), mats.waterCrystal, Math.cos(a) * 0.34, 1.94 + (i % 2) * 0.18, Math.sin(a) * 0.34, false);
      blossom.userData.trait = 'zhuyuBlossom';
      blossom.userData.animRole = 'bob';
    }
    return g;
  },

  // ================= WORLD LANDMARKS, DEITIES & BESTIARY (28) =================

  // 9. Mount Yanzi (崦嵫之山): Twin sunset crags sheltering red-barked Danmu tree & dusk solar orb
  'mount-yanzhi': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.vermilion, 1.38, 0.82, castShadow, mats.darkSlate));
    addPart(g, new THREE.CylinderGeometry(0.28, 0.56, 2.38, 7), mats.vermilion, -0.68, 1.56, -0.18, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.22, 0.48, 2.02, 7), mats.darkSlate, 0.72, 1.38, 0.12, castShadow);
    // Danmu sunset tree ("其上多丹木，其实大如瓜")
    const treePts = [
      new THREE.Vector3(0, 0.78, 0.12),
      new THREE.Vector3(0.08, 1.58, 0.16),
      new THREE.Vector3(0, 2.34, 0.1),
    ];
    addPart(g, createTaperedTubeGeometry(treePts, (t) => 0.16 * (1 - t * 0.45), 10, 7), mats.redBark, 0, 0, 0, castShadow);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const f = addPart(g, new THREE.SphereGeometry(0.16, 8, 7), mats.crimson, Math.cos(a) * 0.38, 2.18, 0.1 + Math.sin(a) * 0.38, castShadow);
      f.userData.trait = 'yanzhiDanmuFruit';
    }
    const sunOrb = addPart(g, new THREE.SphereGeometry(0.32, 12, 10), mats.sunGlow, 0, 2.86, -0.12, false);
    sunOrb.userData.trait = 'yanzhiSun';
    sunOrb.userData.animRole = 'bob';
    return g;
  },

  // 10. Mount Sanwei (三危之山): Three soaring stone pinnacles hosting the Three Azure Birds
  'mount-sanwei': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.36, 1.62, 0.56, 9), mats.stone, 0, 0.28, 0, castShadow);
    const peaks: Array<[number, number, number]> = [
      [-0.64, 2.26, -0.16],
      [0.02, 2.94, 0.14],
      [0.66, 2.08, -0.14],
    ];
    for (const [px, ph, pz] of peaks) {
      const p = addPart(g, new THREE.CylinderGeometry(0.18, 0.44, ph, 7), mats.darkSlate, px, 0.54 + ph * 0.5, pz, castShadow);
      p.userData.trait = 'sanweiPeak';
      const bird = addPart(g, new THREE.OctahedronGeometry(0.16, 0), mats.azurePlumage, px, 0.72 + ph, pz, false);
      bird.scale.set(1.25, 0.78, 1.35);
      bird.userData.trait = 'sanweiBird';
      bird.userData.animRole = 'bob';
    }
    addChroniclePavilion(g, mats, castShadow, {
      y: 0.56,
      width: 0.96,
      depth: 0.86,
      wallHeight: 0.72,
      sides: 6,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 0.92,
      roofHeight: 0.44,
    });
    return g;
  },

  // 11. Weishi (员神磈氏): Four-winged sunset palace spirit holding dusk reflection mirror
  weishi: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.14, 1.34, 0.38, 8), mats.marble, 0, 0.19, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.08, 0.1, 2.3, 7), mats.jadeLight, side * 0.92, 1.52, -0.22, castShadow);
    }
    addPart(g, createPagodaRoofGeometry(4, 1.24, 0.42, 0.26), mats.roofGold, 0, 2.66, -0.22, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 1.08, 8), mats.goldPlumage, 0, 0.92, 0.08, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.8, crownStyle: 'sheng' });
    head.position.set(0, 1.68, 0.1);
    g.add(head);
    for (const [side, yOff] of [
      [-1, 1.32],
      [1, 1.32],
      [-1, 0.96],
      [1, 0.96],
    ] as const) {
      const wing = createSculptedWing(mats, mats.goldPlumage, mats.crimson, 0.92, 0.36, castShadow, 5);
      wing.position.set(side * 0.24, yOff, 0.02);
      wing.rotation.z = side * (yOff > 1.1 ? 0.34 : -0.14);
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'weishiWing';
      g.add(wing);
    }
    const mirror = addPart(g, new THREE.CylinderGeometry(0.26, 0.26, 0.08, 12), mats.sunGlow, 0, 1.24, 0.46, false);
    mirror.rotation.x = Math.PI / 2;
    mirror.userData.trait = 'weishiMirror';
    return g;
  },

  // 12. Xiageng (夏耕之尸): Headless bronze-armored warrior gripping ge-halberd & shield ("无首，操戈盾立")
  xiageng: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.12, 0.44, castShadow, mats.stone));
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.11, 0.12, 0.72, 7), mats.bronze, side * 0.22, 0.76, 0, castShadow);
    }
    const chest = addPart(g, new THREE.BoxGeometry(0.74, 0.82, 0.42), mats.bronze, 0, 1.48, 0, castShadow);
    chest.scale.set(1.04, 1, 0.95);
    addPart(g, new THREE.CylinderGeometry(0.14, 0.18, 0.14, 7), mats.vermilion, 0, 1.94, 0, castShadow);
    // Ge-halberd ("操戈")
    const pole = addPart(g, new THREE.CylinderGeometry(0.04, 0.045, 2.18, 6), mats.redBark, 0.56, 1.48, 0.2, castShadow);
    pole.userData.trait = 'xiagengHalberd';
    addPart(g, new THREE.BoxGeometry(0.46, 0.14, 0.06), mats.silver, 0.74, 2.38, 0.2, castShadow);
    // Battle shield ("盾")
    const shield = addPart(g, new THREE.BoxGeometry(0.64, 0.86, 0.12), mats.bronze, -0.58, 1.42, 0.26, castShadow);
    shield.rotation.y = 0.26;
    shield.userData.trait = 'xiagengShield';
    return g;
  },

  // 13. Tianquan (天犬): Crimson celestial sky-hound lunging along meteoric ember arc
  tianquan: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.1, 1.3, 0.28, 8), mats.darkSlate, 0, 0.14, 0, castShadow);
    const q = createQuadrupedBody(mats, mats.crimson, mats.clawDark, castShadow, {
      length: 1.44,
      width: 0.58,
      height: 0.96,
      legRadius: 0.085,
      stance: 'rearing',
    });
    q.group.position.set(0, 0.28, 0);
    g.add(q.group);
    addPart(g, new THREE.SphereGeometry(0.24, 9, 8), mats.crimson, 0, 1.38, 0.72, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.09, 0.14, 0.3, 7), mats.crimson, 0, 1.32, 0.98, castShadow).rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      const ear = addPart(g, new THREE.ConeGeometry(0.06, 0.24, 5), mats.crimson, side * 0.14, 1.62, 0.68, castShadow);
      ear.rotation.z = side * -0.2;
      ear.userData.trait = 'tianquanEar';
      addPart(g, new THREE.SphereGeometry(0.044, 6, 6), mats.eyeGold, side * 0.12, 1.44, 0.88, false);
    }
    for (let i = 0; i < 4; i++) {
      const ember = addPart(g, new THREE.OctahedronGeometry(0.11, 0), mats.fireGlow, (i % 2 === 0 ? -1 : 1) * 0.48, 0.62 + i * 0.24, -0.45 - i * 0.18, false);
      ember.userData.trait = 'tianquanEmber';
      ember.userData.animRole = 'bob';
    }
    return g;
  },

  // 14. Pingpeng (屏蓬): Double-headed guard beast facing opposite directions ("左右有首")
  pingpeng: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.12, 1.3, 0.32, 8), mats.jade, 0, 0.16, 0, castShadow);
    const torso = addPart(g, new THREE.SphereGeometry(0.46, 10, 8), mats.boarHide, 0, 0.92, 0, castShadow);
    torso.scale.set(0.86, 0.88, 1.64);
    for (const [lx, lz] of [
      [-0.28, 0.44],
      [0.28, 0.44],
      [-0.28, -0.44],
      [0.28, -0.44],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.085, 0.065, 0.58, 6), mats.boarHide, lx, 0.56, lz, castShadow);
    }
    for (const dir of [-1, 1]) {
      const hGroup = createDragonSerpentHead(mats, mats.boarHide, castShadow, { scale: 0.74, horned: true, openJaw: true });
      hGroup.position.set(0, 1.18, dir * 0.84);
      if (dir < 0) hGroup.rotation.y = Math.PI;
      hGroup.userData.trait = 'pingpengHead';
      g.add(hGroup);
    }
    return g;
  },

  // 15. Xianyang (羬羊): Spiral-horned mountain ram with flowing horse tail ("状如羊而马尾")
  xianyang: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.12, 0.44, castShadow, mats.darkSlate));
    const q = createQuadrupedBody(mats, mats.woolCream, mats.clawDark, castShadow, {
      length: 1.36,
      width: 0.64,
      height: 0.94,
      legRadius: 0.085,
      hoofed: true,
      stance: 'standing',
    });
    q.group.position.set(0, 0.44, 0);
    g.add(q.group);
    addPart(g, new THREE.SphereGeometry(0.24, 9, 8), mats.woolCream, 0, 1.22, 0.66, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.09, 0.14, 0.24, 7), mats.skinBronze, 0, 1.16, 0.88, castShadow).rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      const hornPts = [
        new THREE.Vector3(side * 0.1, 1.4, 0.66),
        new THREE.Vector3(side * 0.34, 1.54, 0.5),
        new THREE.Vector3(side * 0.4, 1.28, 0.44),
        new THREE.Vector3(side * 0.26, 1.24, 0.64),
      ];
      const horn = addPart(g, createTaperedTubeGeometry(hornPts, (t) => 0.068 * (1 - t * 0.6), 12, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
      horn.userData.trait = 'xianyangHorn';
      addPart(g, new THREE.SphereGeometry(0.04, 6, 6), mats.eyeGold, side * 0.14, 1.26, 0.78, false);
    }
    const tailPts = [
      new THREE.Vector3(0, 1.02, -0.66),
      new THREE.Vector3(0.06, 0.78, -0.98),
      new THREE.Vector3(-0.04, 0.48, -1.06),
    ];
    const horseTail = addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.1 * (1 - t * 0.25), 10, 7), mats.hairDark, 0, 0, 0, castShadow);
    horseTail.userData.trait = 'xianyangTail';
    return g;
  },

  // 16. Fuxi Bird (凫徯): Human-faced crimson rooster of Mount Lutai ("状如雄鸡而人面")
  'fuxi-bird': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.silver, 1.04, 0.5, castShadow, mats.marble));
    const torso = addPart(g, new THREE.SphereGeometry(0.38, 10, 8), mats.crimson, 0, 1.06, 0, castShadow);
    torso.scale.set(0.92, 1.06, 1.32);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.045, 0.045, 0.44, 6), mats.gold, side * 0.16, 0.7, 0.08, castShadow);
      const wing = createSculptedWing(mats, mats.crimson, mats.goldPlumage, 0.84, 0.34, castShadow, 4);
      wing.position.set(side * 0.28, 1.12, 0.02);
      wing.rotation.z = side * 0.24;
      if (side < 0) wing.scale.x = -1;
      g.add(wing);
    }
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.74, crownStyle: 'none' });
    head.position.set(0, 1.56, 0.3);
    g.add(head);
    const comb = addPart(g, new THREE.ConeGeometry(0.12, 0.3, 5), mats.crimson, 0, 1.88, 0.3, castShadow);
    comb.userData.trait = 'fuxiComb';
    for (let i = -1; i <= 1; i++) {
      const tailPts = [
        new THREE.Vector3(i * 0.1, 1.16, -0.44),
        new THREE.Vector3(i * 0.22, 1.62, -0.78),
        new THREE.Vector3(i * 0.3, 1.46, -1.04),
      ];
      const tp = addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.08 * (1 - t * 0.55), 10, 6), mats.goldPlumage, 0, 0, 0, castShadow);
      tp.userData.trait = 'fuxiTail';
    }
    return g;
  },

  // 17. Kuangniao (狂鸟): Five-colored crowned spirit bird ("有五采之鸟，有冠")
  kuangniao: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.06, 0.48, castShadow, mats.jade));
    const body = addPart(g, new THREE.SphereGeometry(0.36, 10, 8), mats.fiveColorPlumage, 0, 1.08, 0, castShadow);
    body.scale.set(0.92, 1.1, 1.38);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.042, 0.042, 0.46, 6), mats.gold, side * 0.16, 0.7, 0.06, castShadow);
      const wing = createSculptedWing(mats, mats.fiveColorPlumage, mats.goldPlumage, 0.96, 0.38, castShadow, 5);
      wing.position.set(side * 0.28, 1.14, 0.02);
      wing.rotation.z = side * 0.26;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'kuangniaoWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    addPart(g, new THREE.SphereGeometry(0.18, 9, 8), mats.goldPlumage, 0, 1.56, 0.34, castShadow);
    addPart(g, new THREE.ConeGeometry(0.065, 0.24, 5), mats.gold, 0, 1.52, 0.54, castShadow).rotation.x = Math.PI / 2;
    for (let i = -1; i <= 1; i++) {
      const crest = addPart(g, new THREE.ConeGeometry(0.05, 0.34, 5), mats.crimson, i * 0.08, 1.84, 0.26, castShadow);
      crest.rotation.z = -i * 0.26;
      crest.rotation.x = -0.24;
      crest.userData.trait = 'kuangniaoCrest';
    }
    return g;
  },

  // 18. Mengtu (孟涂): Ba justice arbiter holding blood-stained robe between twin stelae
  mengtu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.36, 0.34, 8), mats.vermilion, 0, 0.17, 0, castShadow);
    for (const side of [-1, 1]) {
      const stele = addPart(g, new THREE.BoxGeometry(0.32, 1.54, 0.14), mats.stone, side * 0.78, 1.1, -0.24, castShadow);
      stele.userData.trait = 'mengtuStele';
      addPart(g, new THREE.BoxGeometry(0.18, 0.38, 0.04), mats.gold, side * 0.78, 1.32, -0.15, false);
    }
    addPart(g, new THREE.CylinderGeometry(0.24, 0.38, 1.08, 8), mats.darkSlate, 0, 0.9, 0.08, castShadow);
    const bloodCloth = addPart(g, new THREE.BoxGeometry(0.36, 0.52, 0.1), mats.crimson, 0, 1.12, 0.42, castShadow);
    bloodCloth.userData.trait = 'mengtuBloodCloth';
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, crownStyle: 'topknot' });
    head.position.set(0, 1.66, 0.1);
    g.add(head);
    return g;
  },

  // 19. Ehuang (娥皇): Crowned goddess upon square Buting basin commanding 4 spirit birds
  ehuang: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.BoxGeometry(2.12, 0.34, 2.12), mats.stone, 0, 0.17, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.64, 0.14, 1.64), mats.waterCrystal, 0, 0.36, 0, false);
    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 1.06, 8), mats.jadeLight, 0, 0.96, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, crownStyle: 'sheng' });
    head.position.set(0, 1.72, 0.04);
    g.add(head);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const bird = addPart(g, new THREE.OctahedronGeometry(0.16, 0), mats.goldPlumage, Math.cos(a) * 0.78, 1.88 + (i % 2) * 0.18, Math.sin(a) * 0.78, false);
      bird.scale.set(1.2, 0.72, 1.35);
      bird.userData.trait = 'ehuangBird';
      bird.userData.animRole = 'bob';
    }
    return g;
  },

  // 20. Huahuai (猾褢): Bristle-maned hunched cave spirit before stone cavern arch
  huahuai: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.18, 0.36, castShadow, mats.boarHide));
    // Solid cavern arch backdrop ("穴居而冬蛰")
    const archPts = [
      new THREE.Vector3(-0.88, 0.32, -0.34),
      new THREE.Vector3(-0.68, 1.86, -0.34),
      new THREE.Vector3(0, 2.18, -0.34),
      new THREE.Vector3(0.68, 1.86, -0.34),
      new THREE.Vector3(0.88, 0.32, -0.34),
    ];
    const arch = addPart(g, createTaperedTubeGeometry(archPts, () => 0.18, 14, 7), mats.darkSlate, 0, 0, 0, castShadow);
    arch.userData.trait = 'huahuaiArch';
    // Hunched humanoid body & boar bristles ("如人而彘鬛")
    const body = addPart(g, new THREE.SphereGeometry(0.42, 10, 8), mats.boarHide, 0, 0.94, 0.12, castShadow);
    body.scale.set(1.06, 1.16, 0.92);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.1, 0.1, 0.56, 6), mats.boarHide, side * 0.22, 0.58, 0.12, castShadow);
      addPart(g, new THREE.CylinderGeometry(0.08, 0.07, 0.54, 6), mats.boarHide, side * 0.44, 0.92, 0.28, castShadow).rotation.z = side * 0.42;
    }
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.7, crownStyle: 'disheveled' });
    head.position.set(0, 1.54, 0.18);
    g.add(head);
    for (let i = 0; i < 6; i++) {
      const bristle = addPart(g, new THREE.ConeGeometry(0.06, 0.28, 5), mats.darkHide, (i % 2 === 0 ? -0.14 : 0.14), 1.38 - Math.floor(i / 2) * 0.24, -0.26, castShadow);
      bristle.rotation.x = -0.75;
      bristle.userData.trait = 'huahuaiMane';
    }
    return g;
  },

  // 21. Lei Civet (类): Lithe maned leopard-cat ("如狸而有髦")
  'lei-civet': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.06, 1.24, 0.26, 8), mats.waterCrystal, 0, 0.13, 0, castShadow);
    const q = createQuadrupedBody(mats, mats.leopardFur, mats.clawDark, castShadow, {
      length: 1.44,
      width: 0.56,
      height: 0.86,
      legRadius: 0.08,
      stance: 'prowling',
    });
    q.group.position.set(0, 0.26, 0);
    g.add(q.group);
    addPart(g, new THREE.SphereGeometry(0.24, 9, 8), mats.leopardFur, 0, 1.02, 0.72, castShadow);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const tuft = addPart(g, new THREE.ConeGeometry(0.085, 0.34, 5), mats.woolCream, Math.cos(a) * 0.28, 1.04 + Math.sin(a) * 0.26, 0.56, castShadow);
      tuft.rotation.z = Math.atan2(Math.sin(a), Math.cos(a)) - Math.PI / 2;
      tuft.userData.trait = 'leiMane';
    }
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.042, 6, 6), mats.eyeGold, side * 0.12, 1.08, 0.9, false);
    }
    return g;
  },

  // 22. Shuangshuang (双双): Three azure beasts aligned side-by-side ("有三青兽相并")
  shuangshuang: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.BoxGeometry(2.14, 0.32, 1.56), mats.stone, 0, 0.16, 0, castShadow);
    for (const ox of [-0.64, 0, 0.64]) {
      const beast = new THREE.Group();
      beast.position.set(ox, 0.32, 0);
      beast.userData.trait = 'shuangshuangBeast';
      const body = addPart(beast, new THREE.SphereGeometry(0.24, 8, 7), mats.azureOxHide, 0, 0.56, 0, castShadow);
      body.scale.set(0.86, 0.92, 1.48);
      for (const [lx, lz] of [
        [-0.14, 0.24],
        [0.14, 0.24],
        [-0.14, -0.24],
        [0.14, -0.24],
      ]) {
        addPart(beast, new THREE.CylinderGeometry(0.045, 0.04, 0.42, 6), mats.azureOxHide, lx, 0.24, lz, castShadow);
      }
      addPart(beast, new THREE.SphereGeometry(0.16, 8, 7), mats.jade, 0, 0.82, 0.34, castShadow);
      addPart(beast, new THREE.SphereGeometry(0.036, 5, 5), mats.eyeGold, 0.08, 0.86, 0.46, false);
      addPart(beast, new THREE.SphereGeometry(0.036, 5, 5), mats.eyeGold, -0.08, 0.86, 0.46, false);
      g.add(beast);
    }
    return g;
  },

  // 23. Sanzhu Tree (三株树): Three braided cypress trunks crowned with pearl leaves ("叶皆为珠")
  'sanzhu-tree': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.38, 0.32, 8), mats.vermilion, 0, 0.16, 0, castShadow);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const sx = Math.cos(a) * 0.28;
      const sz = Math.sin(a) * 0.28;
      const pts = [
        new THREE.Vector3(sx, 0.28, sz),
        new THREE.Vector3(sx * 1.4, 1.24, sz * 1.4),
        new THREE.Vector3(sx * 1.1, 2.38, sz * 1.1),
      ];
      const trunk = addPart(g, createTaperedTubeGeometry(pts, (t) => 0.16 * (1 - t * 0.55), 10, 7), mats.redBark, 0, 0, 0, castShadow);
      trunk.userData.trait = 'sanzhuTrunk';
      addPart(g, new THREE.ConeGeometry(0.46, 0.94, 7), mats.foliage, sx * 1.1, 2.52, sz * 1.1, castShadow);
    }
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const r = 0.58 + (i % 3) * 0.18;
      const pearl = addPart(g, new THREE.SphereGeometry(0.1, 8, 6), mats.snowWhite, Math.cos(a) * r, 2.26 + (i % 3) * 0.34, Math.sin(a) * r, false);
      pearl.userData.trait = 'sanzhuPearl';
      pearl.userData.animRole = 'bob';
    }
    return g;
  },

  // 24. Sanmiao Country (三苗国): Southern pavilion framing three kinsfolk walking closely ("其为人相随")
  'sanmiao-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.26, 1.44, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    addChroniclePavilion(g, mats, castShadow, {
      y: 0.34,
      width: 1.22,
      depth: 1.0,
      wallHeight: 0.96,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 1.3,
      roofHeight: 0.52,
    });
    for (let i = -1; i <= 1; i++) {
      const fig = new THREE.Group();
      fig.position.set(i * 0.42, 0.34, 0.88 - Math.abs(i) * 0.08);
      fig.userData.trait = 'sanmiaoFigure';
      addPart(fig, new THREE.CylinderGeometry(0.11, 0.16, 0.56, 7), mats.fiveColorPlumage, 0, 0.28, 0, castShadow);
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.46, crownStyle: 'topknot' });
      head.position.set(0, 0.68, 0);
      fig.add(head);
      g.add(fig);
    }
    return g;
  },

  // 25. Yuer (于儿): Radiant river spirit wielding twin serpents & light halo ("身操两蛇，出入有光")
  yuer: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.38, 0.3, 10), mats.waterCrystal, 0, 0.15, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.26, 0.38, 1.08, 8), mats.jade, 0, 0.84, 0, castShadow);
    const halo = addPart(g, new THREE.TorusGeometry(0.76, 0.05, 8, 22), mats.sunGlow, 0, 1.62, -0.18, false);
    halo.userData.trait = 'yuerHalo';
    halo.userData.animRole = 'spinSlow';
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.8, crownStyle: 'topknot' });
    head.position.set(0, 1.64, 0.04);
    g.add(head);
    for (const side of [-1, 1]) {
      const sPts = [
        new THREE.Vector3(side * 0.42, 0.72, 0.26),
        new THREE.Vector3(side * 0.56, 1.24, 0.4),
        new THREE.Vector3(side * 0.42, 1.68, 0.28),
      ];
      const sk = addPart(g, createTaperedTubeGeometry(sPts, (t) => 0.068 * (1 - t * 0.4), 10, 6), mats.emeraldScale, 0, 0, 0, castShadow);
      sk.userData.trait = 'yuerSnake';
    }
    return g;
  },

  // 26. Fengbo (风伯): Earl of Winds rising over stone gale-swirls opening wind bellows
  fengbo: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.12, 1.32, 0.34, 8), mats.darkSlate, 0, 0.17, 0, castShadow);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const swirlPts = [
        new THREE.Vector3(Math.cos(a) * 0.96, 0.36, Math.sin(a) * 0.96),
        new THREE.Vector3(Math.cos(a + 0.6) * 0.74, 1.18, Math.sin(a + 0.6) * 0.74),
        new THREE.Vector3(Math.cos(a + 1.2) * 0.58, 1.98, Math.sin(a + 1.2) * 0.58),
      ];
      const sw = addPart(g, createTaperedTubeGeometry(swirlPts, (t) => 0.08 * (1 - t * 0.5), 10, 6), mats.snowWhite, 0, 0, 0, false);
      sw.userData.trait = 'fengboSwirl';
    }
    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 1.06, 8), mats.azurePlumage, 0, 0.9, 0, castShadow);
    const bellows = addPart(g, new THREE.SphereGeometry(0.28, 9, 7), mats.boarHide, 0.34, 1.12, 0.32, castShadow);
    bellows.scale.set(1.2, 0.85, 0.9);
    bellows.userData.trait = 'fengboBellows';
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, beard: true, crownStyle: 'disheveled' });
    head.position.set(0, 1.66, 0.04);
    g.add(head);
    return g;
  },

  // 27. Shanhui (山𤟤): Grinning human-faced wind hound poised with boulder projectile ("善投，见人则笑")
  shanhui: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.08, 0.42, castShadow, mats.stone));
    const q = createQuadrupedBody(mats, mats.ivoryFur, mats.clawDark, castShadow, {
      length: 1.4,
      width: 0.56,
      height: 0.92,
      legRadius: 0.085,
      stance: 'rearing',
    });
    q.group.position.set(0, 0.42, 0);
    g.add(q.group);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.72, crownStyle: 'disheveled' });
    head.position.set(0, 1.56, 0.66);
    g.add(head);
    const stone = addPart(g, new THREE.DodecahedronGeometry(0.2, 0), mats.stone, 0.42, 1.52, 0.48, castShadow);
    stone.userData.trait = 'shanhuiStone';
    const tailPts = [
      new THREE.Vector3(0, 0.94, -0.56),
      new THREE.Vector3(0.22, 1.18, -0.84),
      new THREE.Vector3(0.04, 1.38, -0.94),
    ];
    const tail = addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.085 * (1 - t * 0.4), 10, 6), mats.ivoryFur, 0, 0, 0, castShadow);
    tail.userData.trait = 'shanhuiTail';
    return g;
  },

  // 28. Changshe (长蛇): Giant quill-bristled serpent coiled around square cliff monolith ("四方……毛如彘豪")
  changshe: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.BoxGeometry(1.36, 1.88, 1.36), mats.darkSlate, 0, 0.94, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(0.96, 0.42, 0.96), mats.jade, 0, 2.08, 0, castShadow);
    const coilPts = [
      new THREE.Vector3(0.84, 0.34, 0.64),
      new THREE.Vector3(0.86, 0.88, -0.68),
      new THREE.Vector3(-0.84, 1.36, -0.72),
      new THREE.Vector3(-0.82, 1.84, 0.66),
      new THREE.Vector3(0.24, 2.28, 0.78),
    ];
    addPart(g, createTaperedTubeGeometry(coilPts, (t) => 0.22 * (1 - t * 0.35), 24, 8), mats.emeraldScale, 0, 0, 0, castShadow);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const quill = addPart(g, new THREE.ConeGeometry(0.055, 0.34, 5), mats.hairDark, Math.cos(a) * 0.94, 0.72 + i * 0.18, Math.sin(a) * 0.94, castShadow);
      quill.rotation.z = -Math.cos(a) * 0.65;
      quill.rotation.x = Math.sin(a) * 0.65;
      quill.userData.trait = 'changsheQuill';
    }
    const dHead = createDragonSerpentHead(mats, mats.emeraldScale, castShadow, { scale: 0.76, openJaw: true });
    dHead.position.set(0.26, 2.34, 0.88);
    g.add(dHead);
    return g;
  },

  // 29. Mount Wangwu (王屋之山): Twin roof-like rocky cliffs with pouring Lian cascade
  'mount-wangwu': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.32, 1.56, 0.56, 8), mats.stone, 0, 0.28, 0, castShadow);
    for (const [px, ph, pz] of [
      [-0.52, 2.42, -0.14],
      [0.54, 2.18, 0.14],
    ]) {
      const p = addPart(g, new THREE.CylinderGeometry(0.26, 0.52, ph, 7), mats.darkSlate, px, 0.54 + ph * 0.5, pz, castShadow);
      p.userData.trait = 'wangwuPeak';
    }
    const streamPts = [
      new THREE.Vector3(-0.08, 2.14, -0.02),
      new THREE.Vector3(0.0, 1.24, 0.44),
      new THREE.Vector3(0.06, 0.36, 0.94),
    ];
    const stream = addPart(g, createTaperedTubeGeometry(streamPts, () => 0.14, 12, 6, { squashY: 0.4 }), mats.waterCrystal, 0, 0, 0, false);
    stream.userData.trait = 'wangwuStream';
    addChroniclePavilion(g, mats, castShadow, {
      y: 0.56,
      width: 0.88,
      depth: 0.78,
      wallHeight: 0.68,
      sides: 4,
      roofMat: mats.roofSlate,
      wallMat: mats.stone,
      pillarMat: mats.redBark,
      roofRadius: 0.94,
      roofHeight: 0.42,
    });
    return g;
  },

  // 30. Mount Jieshi (碣石之山): Coastal monolith crowned with jade & cyan jasper crystals
  'mount-jieshi': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.36, 0.72, castShadow, mats.stone));
    addPart(g, new THREE.CylinderGeometry(0.36, 0.68, 2.48, 7), mats.darkSlate, 0, 1.72, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(0.36, 0.62, 0.14), mats.snowWhite, 0, 3.18, 0, castShadow);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const crystal = addPart(g, new THREE.OctahedronGeometry(0.19, 0), mats.jade, Math.cos(a) * 0.72, 0.84 + (i % 2) * 0.24, Math.sin(a) * 0.72, castShadow);
      crystal.scale.set(0.85, 1.65, 0.85);
      crystal.userData.trait = 'jieshiJasper';
    }
    return g;
  },

  // 31. Ousi Plain (欧丝之野): Kneeling maiden beneath mulberry tree spinning lustrous silk strands
  'ousi-plain': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.36, 0.34, 8), mats.marble, 0, 0.17, 0, castShadow);
    const trunkPts = [
      new THREE.Vector3(-0.46, 0.32, -0.24),
      new THREE.Vector3(-0.34, 1.24, -0.18),
      new THREE.Vector3(-0.08, 2.08, -0.06),
    ];
    const mulberry = addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.18 * (1 - t * 0.4), 10, 7), mats.bark, 0, 0, 0, castShadow);
    mulberry.userData.trait = 'ousiMulberry';
    addPart(g, new THREE.DodecahedronGeometry(0.54, 0), mats.foliage, -0.06, 2.34, -0.06, castShadow);
    // Kneeling silk maiden ("一女子跪据树欧丝")
    addPart(g, new THREE.CylinderGeometry(0.22, 0.34, 0.72, 8), mats.blossom, 0.32, 0.68, 0.24, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.68, crownStyle: 'topknot' });
    head.position.set(0.32, 1.2, 0.26);
    g.add(head);
    for (let i = 0; i < 3; i++) {
      const sPts = [
        new THREE.Vector3(0.24, 1.08, 0.38),
        new THREE.Vector3(0.06 + i * 0.08, 0.94, 0.56),
        new THREE.Vector3(-0.18 + i * 0.12, 0.42, 0.72),
      ];
      const silk = addPart(g, createTaperedTubeGeometry(sPts, () => 0.026, 8, 5), mats.snowWhite, 0, 0, 0, false);
      silk.userData.trait = 'ousiSilk';
    }
    return g;
  },

  // 32. Heyu (合窳): Yellow-bodied red-tailed pig beast with human face ("如彘而人面，黄身而赤尾")
  heyu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.08, 1.28, 0.26, 8), mats.waterCrystal, 0, 0.13, 0, castShadow);
    const q = createQuadrupedBody(mats, mats.goldPlumage, mats.clawDark, castShadow, {
      length: 1.46,
      width: 0.76,
      height: 0.92,
      legRadius: 0.11,
      hoofed: true,
      stance: 'standing',
    });
    q.group.position.set(0, 0.26, 0);
    g.add(q.group);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.76, tigerFangs: true, crownStyle: 'disheveled' });
    head.position.set(0, 1.12, 0.78);
    g.add(head);
    for (const side of [-1, 1]) {
      const tusk = addPart(g, new THREE.ConeGeometry(0.04, 0.2, 5), mats.ivoryHorn, side * 0.14, 1.0, 0.96, castShadow);
      tusk.rotation.x = 0.5;
      tusk.userData.trait = 'heyuTusk';
    }
    const tailPts = [
      new THREE.Vector3(0, 0.86, -0.7),
      new THREE.Vector3(0.14, 1.02, -0.96),
      new THREE.Vector3(-0.08, 1.24, -1.04),
    ];
    const rTail = addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.085 * (1 - t * 0.4), 10, 6), mats.crimson, 0, 0, 0, castShadow);
    rTail.userData.trait = 'heyuRedTail';
    return g;
  },

  // 33. Xiaoren Country (小人国): Eastern pavilion flanked by 4 miniature Jing people ("小人国，名靖人")
  'xiaoren-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.22, 1.4, 0.34, 8), mats.jadeLight, 0, 0.17, 0, castShadow);
    addChroniclePavilion(g, mats, castShadow, {
      y: 0.34,
      width: 1.18,
      depth: 1.0,
      wallHeight: 0.98,
      sides: 6,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.gold,
      roofRadius: 1.26,
      roofHeight: 0.52,
    });
    for (const [fx, fz] of [
      [-0.58, 0.82],
      [-0.2, 0.92],
      [0.2, 0.92],
      [0.58, 0.82],
    ]) {
      const fig = new THREE.Group();
      fig.position.set(fx, 0.34, fz);
      fig.userData.trait = 'xiaorenFigure';
      addPart(fig, new THREE.CylinderGeometry(0.065, 0.095, 0.32, 7), mats.jade, 0, 0.16, 0, castShadow);
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.3, crownStyle: 'topknot' });
      head.position.set(0, 0.4, 0);
      fig.add(head);
      g.add(fig);
    }
    return g;
  },

  // 34. Ditai (帝台): Sovereign altar spirit displaying five five-colored prayer stones ("帝台之棋")
  ditai: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.2, 1.4, 0.36, 8), mats.stone, 0, 0.18, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.76, 0.84, 0.46, 8), mats.marble, 0, 0.58, 0.34, castShadow);
    const stoneMats = [mats.crimson, mats.gold, mats.jade, mats.waterCrystal, mats.snowWhite];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const pStone = addPart(g, new THREE.SphereGeometry(0.11, 8, 7), stoneMats[i], Math.cos(a) * 0.42, 0.88, 0.34 + Math.sin(a) * 0.28, castShadow);
      pStone.scale.set(0.85, 1.22, 0.85);
      pStone.userData.trait = 'ditaiStone';
    }
    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 1.06, 8), mats.goldPlumage, 0, 0.96, -0.36, castShadow);
    const goblet = addPart(g, new THREE.CylinderGeometry(0.14, 0.08, 0.24, 8), mats.jadeLight, 0, 1.32, -0.02, castShadow);
    goblet.userData.trait = 'ditaiGoblet';
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, crownStyle: 'sheng' });
    head.position.set(0, 1.72, -0.34);
    g.add(head);
    return g;
  },

  // 35. Zhen Bird (鸩): Venom-plumed emerald-purple pheasant poised beside wine goblet
  'zhen-bird': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.purpleBark, 1.06, 0.5, castShadow, mats.jade));
    const body = addPart(g, new THREE.SphereGeometry(0.36, 10, 8), mats.purpleBark, -0.14, 1.04, 0, castShadow);
    body.scale.set(0.92, 1.08, 1.38);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.04, 0.04, 0.44, 6), mats.gold, -0.14 + side * 0.14, 0.68, 0.06, castShadow);
      const wing = createSculptedWing(mats, mats.purpleBark, mats.emeraldPlumage, 0.9, 0.36, castShadow, 5);
      wing.position.set(-0.14 + side * 0.26, 1.12, 0.02);
      wing.rotation.z = side * 0.24;
      if (side < 0) wing.scale.x = -1;
      g.add(wing);
    }
    addPart(g, new THREE.SphereGeometry(0.16, 8, 7), mats.emeraldPlumage, -0.14, 1.54, 0.32, castShadow);
    addPart(g, new THREE.ConeGeometry(0.06, 0.24, 5), mats.clawDark, -0.14, 1.52, 0.52, castShadow).rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++) {
      const f = addPart(g, new THREE.ConeGeometry(0.055, 0.32, 5), mats.crimson, -0.14 + (i - 1.5) * 0.12, 1.18, -0.64, castShadow);
      f.rotation.x = -0.7;
      f.userData.trait = 'zhenFeather';
    }
    const chalice = addPart(g, new THREE.CylinderGeometry(0.18, 0.11, 0.36, 8), mats.bronze, 0.54, 0.68, 0.28, castShadow);
    chalice.userData.trait = 'zhenChalice';
    return g;
  },

  // 36. Feishe (飞蛇): Spiraling winged cloud-serpent coiling above Mount Chaisang ("多白蛇飞蛇")
  feishe: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.silver, 1.12, 0.52, castShadow, mats.jade));
    addPart(g, new THREE.CylinderGeometry(0.24, 0.44, 1.88, 7), mats.darkSlate, 0, 1.38, 0, castShadow);
    const coilPts = [
      new THREE.Vector3(0.54, 0.52, 0.36),
      new THREE.Vector3(-0.52, 1.04, 0.36),
      new THREE.Vector3(-0.48, 1.58, -0.38),
      new THREE.Vector3(0.44, 2.04, -0.26),
      new THREE.Vector3(0, 2.38, 0.28),
    ];
    addPart(g, createTaperedTubeGeometry(coilPts, (t) => 0.17 * (1 - t * 0.35), 22, 8), mats.emeraldScale, 0, 0, 0, castShadow);
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.goldPlumage, mats.jadeLight, 0.96, 0.38, castShadow, 5);
      wing.position.set(side * 0.24, 1.72, 0);
      wing.rotation.z = side * 0.28;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'feisheWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    const head = createDragonSerpentHead(mats, mats.emeraldScale, castShadow, { scale: 0.72, horned: true, openJaw: true });
    head.position.set(0, 2.42, 0.38);
    g.add(head);
    return g;
  },
};
