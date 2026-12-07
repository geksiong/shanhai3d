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

/** Helper: curved-eave classical pavilion */
function addHeroicPavilion(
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
 * Bespoke watertight 3D builders for the 20 world & nested entities
 * in the Heroic Sagas & Sea Spirits Pack (the 4 sea deities/prodigies live in buildSeaSculpture).
 */
export const HEROIC_MYTHS_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Houtu (后土): Sovereign Lord of Earth atop square earthen altar encircled by 12 yearly markers
  houtu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.BoxGeometry(2.15, 0.34, 2.15), mats.stone, 0, 0.17, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.56, 0.32, 1.56), mats.ochreScale, 0, 0.5, 0, castShadow);
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.075, 0.09, 1.04, 6), mats.jade, sx * 0.88, 0.78, sz * 0.88, castShadow);
    }
    addPart(g, new THREE.CylinderGeometry(0.28, 0.4, 1.1, 8), mats.bronze, 0, 1.22, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(0.22, 0.44, 0.08), mats.jadeLight, 0, 1.38, 0.36, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.82, crownStyle: 'sheng' });
    head.position.set(0, 2.02, 0.04);
    g.add(head);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const orb = addPart(g, new THREE.SphereGeometry(0.07, 6, 5), mats.gold, Math.cos(a) * 0.86, 2.02, Math.sin(a) * 0.86 - 0.1, false);
      orb.userData.trait = 'houtuMonth';
    }
    return g;
  },

  // 2. Changcheng (长乘): Leopard-tailed spirit of Mount Lulü ringed by 9 celestial virtues
  changcheng: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.06, 1.26, 0.36, 8), mats.darkSlate, 0, 0.18, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.26, 0.38, 1.06, 8), mats.jade, 0, 0.88, 0.06, castShadow);
    const tailPts = [
      new THREE.Vector3(0, 0.62, -0.22),
      new THREE.Vector3(0.32, 0.72, -0.68),
      new THREE.Vector3(0.08, 1.22, -0.82),
    ];
    const tail = addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.095 * (1 - t * 0.35), 12, 6), mats.leopardFur, 0, 0, 0, castShadow);
    tail.userData.trait = 'changchengTail';
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.8, crownStyle: 'topknot' });
    head.position.set(0, 1.66, 0.08);
    g.add(head);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const bead = addPart(g, new THREE.SphereGeometry(0.08, 6, 5), mats.gold, Math.cos(a) * 0.68, 1.72 + Math.sin(i * 1.4) * 0.14, Math.sin(a) * 0.68 - 0.08, false);
      bead.userData.trait = 'changchengVirtue';
    }
    return g;
  },

  // 3. Gengfu (耕父): Luminous clear-abyss spirit framed by Mount Feng's nine frost-knowing bells
  gengfu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.22, 1.4, 0.24, 12), mats.stone, 0, 0.12, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(1.06, 1.08, 0.14, 12), mats.waterCrystal, 0, 0.26, 0, false);
    // Arched bronze bell rack supporting 9 frost-bells ("有九钟焉，是知霜鸣")
    const archPts = [
      new THREE.Vector3(-1.02, 0.24, -0.44),
      new THREE.Vector3(-0.62, 2.38, -0.44),
      new THREE.Vector3(0, 2.66, -0.44),
      new THREE.Vector3(0.62, 2.38, -0.44),
      new THREE.Vector3(1.02, 0.24, -0.44),
    ];
    addPart(g, createTaperedTubeGeometry(archPts, () => 0.075, 16, 7), mats.bronze, 0, 0, 0, castShadow);
    for (let i = 0; i < 9; i++) {
      const bx = -0.72 + i * 0.18;
      const by = 2.48 - Math.pow(Math.abs(bx) / 0.85, 2) * 0.28;
      const bell = addPart(g, new THREE.ConeGeometry(0.07, 0.2, 6), mats.gold, bx, by, -0.44, castShadow);
      bell.userData.trait = 'gengfuBell';
    }
    addPart(g, new THREE.CylinderGeometry(0.24, 0.34, 1.02, 8), mats.waterCrystal, 0, 0.88, 0.12, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.76, crownStyle: 'topknot' });
    head.position.set(0, 1.64, 0.14);
    g.add(head);
    const orb = addPart(g, new THREE.SphereGeometry(0.14, 8, 6), mats.sunGlow, 0, 1.12, 0.44, false);
    orb.userData.animRole = 'bob';
    return g;
  },

  // 4. Qitong (耆童): Pure white-jade spirit of Mount Gui surrounded by chime-bells & coiled snakes
  qitong: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.1, 1.32, 0.38, 8), mats.marble, 0, 0.19, 0, castShadow);
    for (const side of [-1, 1]) {
      const snakePts = [
        new THREE.Vector3(side * 0.88, 0.4, 0.46),
        new THREE.Vector3(side * 1.02, 0.56, 0.0),
        new THREE.Vector3(side * 0.74, 0.44, -0.56),
      ];
      const sk = addPart(g, createTaperedTubeGeometry(snakePts, (t) => 0.08 * (1 - t * 0.4), 10, 6), mats.jade, 0, 0, 0, castShadow);
      sk.userData.trait = 'qitongSnake';
    }
    // Resonance rack holding a jade qing-chime & bronze zhong-bell
    addPart(g, new THREE.CylinderGeometry(0.06, 0.07, 2.02, 6), mats.redBark, -0.82, 1.32, -0.2, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.06, 0.07, 2.02, 6), mats.redBark, 0.82, 1.32, -0.2, castShadow);
    addPart(g, new THREE.BoxGeometry(1.88, 0.1, 0.12), mats.redBark, 0, 2.34, -0.2, castShadow);
    const chime = addPart(g, new THREE.BoxGeometry(0.32, 0.2, 0.05), mats.jadeLight, -0.44, 2.04, -0.2, castShadow);
    chime.rotation.z = 0.22;
    chime.userData.trait = 'qitongChime';
    const bell = addPart(g, new THREE.ConeGeometry(0.14, 0.34, 6), mats.bronze, 0.44, 2.02, -0.2, castShadow);
    bell.userData.trait = 'qitongBell';
    addPart(g, new THREE.CylinderGeometry(0.24, 0.34, 0.96, 8), mats.snowWhite, 0, 0.88, 0.12, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.76, crownStyle: 'topknot' });
    head.position.set(0, 1.6, 0.14);
    g.add(head);
    return g;
  },

  // 5. Shujun (叔均): Ancestor of ox-drawn agriculture beside carved ox and bronze plowshare
  shujun: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.12, 1.28, 0.34, 8), mats.ochreScale, 0, 0.17, 0, castShadow);
    // Standing plow ox ("始作牛耕")
    const oxBody = addPart(g, new THREE.SphereGeometry(0.32, 9, 7), mats.azureOxHide, -0.34, 0.68, 0.24, castShadow);
    oxBody.scale.set(0.84, 0.88, 1.44);
    oxBody.userData.trait = 'shujunOx';
    for (const [lx, lz] of [[-0.5, 0.5], [-0.18, 0.5], [-0.5, -0.02], [-0.18, -0.02]]) {
      addPart(g, new THREE.CylinderGeometry(0.055, 0.045, 0.4, 6), mats.azureOxHide, lx, 0.48, lz, castShadow);
    }
    addPart(g, new THREE.SphereGeometry(0.16, 7, 6), mats.azureOxHide, -0.34, 0.82, 0.7, castShadow);
    addPart(g, new THREE.ConeGeometry(0.04, 0.22, 5), mats.ivoryHorn, -0.48, 0.96, 0.74, castShadow).rotation.z = 0.45;
    addPart(g, new THREE.ConeGeometry(0.04, 0.22, 5), mats.ivoryHorn, -0.2, 0.96, 0.74, castShadow).rotation.z = -0.45;
    // Wooden plow beam & bronze coulter
    const plow = addPart(g, new THREE.BoxGeometry(0.1, 0.1, 0.92), mats.bark, -0.1, 0.62, -0.22, castShadow);
    plow.rotation.y = 0.35;
    plow.userData.trait = 'shujunPlow';
    addPart(g, new THREE.ConeGeometry(0.1, 0.28, 4), mats.bronze, 0.1, 0.42, -0.52, castShadow).rotation.x = Math.PI / 2;
    // Tiller hero Shujun holding handles
    addPart(g, new THREE.CylinderGeometry(0.2, 0.28, 0.82, 8), mats.jade, 0.38, 0.78, -0.18, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.72, crownStyle: 'topknot' });
    head.position.set(0.38, 1.4, -0.16);
    g.add(head);
    return g;
  },

  // 6. Sunü (素女): Pure white-robed goddess of Duguang Plain cradling a golden se-zither
  sunu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.06, 1.26, 0.34, 10), mats.jadeLight, 0, 0.17, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.24, 0.38, 0.98, 8), mats.snowWhite, 0, 0.82, -0.06, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.76, crownStyle: 'sheng' });
    head.position.set(0, 1.54, -0.04);
    g.add(head);
    // Broad golden se-zither across lap
    const zither = addPart(g, new THREE.BoxGeometry(1.12, 0.1, 0.32), mats.gold, 0, 0.88, 0.36, castShadow);
    zither.rotation.y = 0.2;
    zither.userData.trait = 'sunuZither';
    for (let i = 0; i < 4; i++) {
      addPart(g, new THREE.CylinderGeometry(0.012, 0.012, 0.96, 5), mats.vermilion, 0, 0.94, 0.26 + i * 0.06, false).rotation.z = Math.PI / 2;
    }
    return g;
  },

  // 7. Tree of Immortality (不死树): Undying jade evergreen north of Kaiming crowned in golden blossoms
  'busi-tree': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.08, 1.28, 0.32, 10), mats.waterCrystal, 0, 0.16, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.76, 0.92, 0.24, 8), mats.jade, 0, 0.42, 0, castShadow);
    const trunkPts = [
      new THREE.Vector3(0, 0.48, 0),
      new THREE.Vector3(-0.14, 1.24, 0.12),
      new THREE.Vector3(0.12, 1.98, -0.06),
      new THREE.Vector3(0, 2.52, 0),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.24 * (1 - t * 0.45), 14, 7), mats.jade, 0, 0, 0, castShadow);
    // Layered evergreen canopy clusters + 6 longevity gold blossoms
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      addPart(g, new THREE.SphereGeometry(0.62 - i * 0.08, 9, 7), mats.foliage, Math.cos(a) * 0.38, 2.28 + i * 0.24, Math.sin(a) * 0.38, castShadow);
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bl = addPart(g, new THREE.SphereGeometry(0.14, 7, 6), mats.goldBlossom, Math.cos(a) * 0.72, 2.48 + (i % 2) * 0.22, Math.sin(a) * 0.72, false);
      bl.userData.trait = 'busiBlossom';
    }
    return g;
  },

  // 8. Protruding-Chest Country (结匈国): Southern pavilion & sculpted guardian with proud keeled chest
  'jiexiong-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.36, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    addHeroicPavilion(g, mats, castShadow, {
      y: 0.34,
      width: 1.0,
      depth: 0.9,
      wallHeight: 0.9,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 0.98,
      roofHeight: 0.56,
    });
    // Guardian statue in forecourt showing prominently protruding keeled sternum
    addPart(g, new THREE.CylinderGeometry(0.16, 0.22, 0.62, 8), mats.skinBronze, 0, 0.65, 0.72, castShadow);
    const chest = addPart(g, new THREE.ConeGeometry(0.24, 0.48, 5), mats.gold, 0, 0.78, 0.96, castShadow);
    chest.rotation.x = Math.PI / 2;
    chest.userData.trait = 'jiexiongChest';
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.54, crownStyle: 'topknot' });
    head.position.set(0, 1.16, 0.72);
    g.add(head);
    return g;
  },

  // 9. Reverse-Tongued Country (反舌国): Crimson acoustic pavilion displaying curled-back scarlet tongue
  'fanshe-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.14, 1.34, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    addHeroicPavilion(g, mats, castShadow, {
      y: 0.34,
      width: 0.96,
      depth: 0.96,
      wallHeight: 0.88,
      sides: 6,
      roofMat: mats.roofGold,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 0.98,
      roofHeight: 0.56,
    });
    // Open-mouthed totem pedestal featuring arched curled crimson tongue
    addPart(g, new THREE.CylinderGeometry(0.26, 0.3, 0.64, 8), mats.stone, 0, 0.66, 0.84, castShadow);
    const tonguePts = [
      new THREE.Vector3(0, 0.78, 1.06),
      new THREE.Vector3(0, 0.96, 1.18),
      new THREE.Vector3(0, 0.92, 0.96),
    ];
    const tongue = addPart(g, createTaperedTubeGeometry(tonguePts, (t) => 0.08 * (1 - t * 0.35), 10, 6), mats.crimson, 0, 0, 0, castShadow);
    tongue.userData.trait = 'fansheTongue';
    return g;
  },

  // 10. Sushen Country (肃慎之国): Sacred Luotang robe-bark tree beside quiver & folded imperial garments
  'sushen-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.36, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    const trunkPts = [
      new THREE.Vector3(-0.32, 0.32, -0.14),
      new THREE.Vector3(-0.24, 1.12, -0.06),
      new THREE.Vector3(-0.36, 1.88, 0.04),
    ];
    const tree = addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.18 * (1 - t * 0.45), 12, 7), mats.bark, 0, 0, 0, castShadow);
    tree.userData.trait = 'sushenTree';
    addPart(g, new THREE.SphereGeometry(0.72, 9, 7), mats.foliage, -0.34, 2.08, 0, castShadow);
    // Folded imperial bark-garment altar & wooden bow stand
    const robe = addPart(g, new THREE.BoxGeometry(0.54, 0.32, 0.44), mats.jade, 0.44, 0.56, 0.24, castShadow);
    robe.userData.trait = 'sushenRobe';
    const bowPts = [
      new THREE.Vector3(0.42, 0.38, -0.34),
      new THREE.Vector3(0.78, 0.96, -0.34),
      new THREE.Vector3(0.42, 1.54, -0.34),
    ];
    const bow = addPart(g, createTaperedTubeGeometry(bowPts, () => 0.05, 10, 6), mats.redBark, 0, 0, 0, castShadow);
    bow.userData.trait = 'sushenBow';
    return g;
  },

  // 11. Wuqi Country (无启之国): Arched earthen vault enshrining an unperishing jade heart gem
  'wuqi-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.38, 0.36, 8), mats.ochreScale, 0, 0.18, 0, castShadow);
    // Vaulted stone chamber ribs
    for (const sx of [-0.56, 0, 0.56]) {
      const archPts = [
        new THREE.Vector3(-0.74, 0.32, sx),
        new THREE.Vector3(-0.56, 1.24, sx),
        new THREE.Vector3(0, 1.56, sx),
        new THREE.Vector3(0.56, 1.24, sx),
        new THREE.Vector3(0.74, 0.32, sx),
      ];
      addPart(g, createTaperedTubeGeometry(archPts, () => 0.11, 14, 7), mats.stone, 0, 0, 0, castShadow);
    }
    const heart = addPart(g, new THREE.OctahedronGeometry(0.32, 0), mats.jadeLight, 0, 0.86, 0.16, castShadow);
    heart.userData.trait = 'wuqiHeart';
    heart.userData.animRole = 'bob';
    return g;
  },

  // 12. Kingdom of Quietude (司幽之国): Serene eastern pavilion with golden millet sheaves & twin beast envoys
  'siyou-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.38, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    addHeroicPavilion(g, mats, castShadow, {
      y: 0.34,
      width: 1.0,
      depth: 1.0,
      wallHeight: 0.92,
      sides: 6,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.darkSlate,
      roofRadius: 0.96,
      roofHeight: 0.56,
    });
    for (const side of [-1, 1]) {
      const millet = addPart(g, new THREE.ConeGeometry(0.18, 0.62, 6), mats.gold, side * 0.86, 0.65, 0.36, castShadow);
      millet.userData.trait = 'siyouMillet';
      const beast = addPart(g, new THREE.SphereGeometry(0.2, 8, 6), mats.tigerFur, side * 0.62, 0.52, 0.82, castShadow);
      beast.scale.set(0.85, 0.85, 1.35);
      beast.userData.trait = 'siyouBeast';
    }
    return g;
  },

  // 13. Carved-Forehead Country (雕题国): Indigo southern stilt shrine displaying dual tattooed brow bands
  'diaoti-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.14, 1.34, 0.34, 8), mats.waterCrystal, 0, 0.17, 0, castShadow);
    addHeroicPavilion(g, mats, castShadow, {
      y: 0.34,
      width: 0.92,
      depth: 0.92,
      wallHeight: 0.88,
      sides: 8,
      roofMat: mats.roofSlate,
      wallMat: mats.skinBronze,
      pillarMat: mats.gold,
      roofRadius: 0.96,
      roofHeight: 0.54,
    });
    // Forecourt carved totem head wearing twin indigo & vermilion brow crests
    addPart(g, new THREE.SphereGeometry(0.3, 9, 7), mats.skinBronze, 0, 0.72, 0.84, castShadow);
    for (const side of [-1, 1]) {
      const brow = addPart(g, new THREE.BoxGeometry(0.16, 0.06, 0.08), mats.azurePlumage, side * 0.12, 0.86, 1.09, false);
      brow.rotation.z = side * 0.28;
      brow.userData.trait = 'diaotiBrow';
    }
    return g;
  },

  // 14. Zhu Bird (鴸): Mountain kite with five-fingered human hands protruding from wing tips
  'zhu-bird': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.9, 1.08, 0.34, 7), mats.stone, 0, 0.17, 0, castShadow);
    const torso = addPart(g, new THREE.SphereGeometry(0.38, 9, 7), mats.boarHide, 0, 0.92, 0, castShadow);
    torso.scale.set(0.84, 1.12, 1.24);
    const tail = addPart(g, new THREE.ConeGeometry(0.24, 0.68, 5), mats.darkHide, 0, 0.64, -0.56, castShadow);
    tail.rotation.x = -0.78;
    addPart(g, new THREE.SphereGeometry(0.24, 8, 7), mats.boarHide, 0, 1.44, 0.24, castShadow);
    const beak = addPart(g, new THREE.ConeGeometry(0.08, 0.26, 5), mats.clawDark, 0, 1.42, 0.48, castShadow);
    beak.rotation.x = Math.PI / 2 + 0.25;
    addPart(g, new THREE.SphereGeometry(0.044, 6, 6), mats.eyeGold, 0.12, 1.48, 0.4, false);
    addPart(g, new THREE.SphereGeometry(0.044, 6, 6), mats.eyeGold, -0.12, 1.48, 0.4, false);
    // Outstretched kite wings terminating in sculpted human palms + finger digits
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.boarHide, mats.ivoryFur, 0.88, 0.34, castShadow, 4);
      wing.position.set(side * 0.24, 1.08, 0.04);
      wing.rotation.z = side * 0.18;
      if (side < 0) wing.scale.x = -1;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);

      const hand = new THREE.Group();
      addPart(hand, new THREE.BoxGeometry(0.18, 0.18, 0.07), mats.skin, 0, 0, 0, castShadow);
      for (let f = -1; f <= 1; f++) {
        addPart(hand, new THREE.CylinderGeometry(0.02, 0.022, 0.16, 5), mats.skin, f * 0.055, 0.14, 0, castShadow);
      }
      hand.position.set(side * 1.06, 1.24, 0.12);
      hand.rotation.z = side * -0.45;
      hand.userData.trait = 'zhuHand';
      g.add(hand);
    }
    return g;
  },

  // 15. Xiqu (犀渠): Massive azurine-blue hide wild bull of Mount Li
  xiqu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.1, 1.28, 0.32, 8), mats.stone, 0, 0.16, 0, castShadow);
    const body = addPart(g, new THREE.SphereGeometry(0.5, 10, 8), mats.azureOxHide, 0, 0.94, 0, castShadow);
    body.scale.set(0.88, 0.96, 1.54);
    for (const [lx, lz] of [
      [-0.3, 0.48],
      [0.3, 0.48],
      [-0.3, -0.48],
      [0.3, -0.48],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.085, 0.065, 0.62, 6), mats.azureOxHide, lx, 0.56, lz, castShadow);
    }
    addPart(g, new THREE.SphereGeometry(0.32, 9, 7), mats.azureOxHide, 0, 1.12, 0.78, castShadow);
    for (const side of [-1, 1]) {
      const hornPts = [
        new THREE.Vector3(side * 0.18, 1.28, 0.8),
        new THREE.Vector3(side * 0.48, 1.48, 0.96),
        new THREE.Vector3(side * 0.38, 1.66, 1.12),
      ];
      const horn = addPart(g, createTaperedTubeGeometry(hornPts, (t) => 0.075 * (1 - t * 0.65), 10, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
      horn.userData.trait = 'xiquHorn';
      addPart(g, new THREE.SphereGeometry(0.044, 6, 6), mats.eyeRed, side * 0.22, 1.18, 0.96, false);
    }
    return g;
  },

  // 16. Haozhi (豪彘): Stocky boar bristling with 10 ivory-white black-tipped hairpin quills
  haozhi: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.06, 1.22, 0.32, 8), mats.stone, 0, 0.16, 0, castShadow);
    const body = addPart(g, new THREE.SphereGeometry(0.46, 10, 8), mats.boarHide, 0, 0.78, 0, castShadow);
    body.scale.set(0.86, 0.88, 1.44);
    for (const [lx, lz] of [
      [-0.26, 0.42],
      [0.26, 0.42],
      [-0.26, -0.42],
      [0.26, -0.42],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.065, 0.05, 0.48, 6), mats.boarHide, lx, 0.48, lz, castShadow);
    }
    addPart(g, new THREE.CylinderGeometry(0.14, 0.24, 0.34, 8), mats.boarHide, 0, 0.78, 0.72, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.SphereGeometry(0.04, 6, 6), mats.eyeGold, 0.18, 0.88, 0.56, false);
    addPart(g, new THREE.SphereGeometry(0.04, 6, 6), mats.eyeGold, -0.18, 0.88, 0.56, false);
    // 10 thick white quills with black needle tips ("白毛，大如笄而黑端")
    for (let i = 0; i < 10; i++) {
      const row = Math.floor(i / 2);
      const side = i % 2 === 0 ? -1 : 1;
      const qx = side * (0.14 + (row % 2) * 0.08);
      const qz = 0.24 - row * 0.18;
      const quill = new THREE.Group();
      addPart(quill, new THREE.CylinderGeometry(0.032, 0.042, 0.62, 6), mats.snowWhite, 0, 0.31, 0, castShadow);
      addPart(quill, new THREE.ConeGeometry(0.034, 0.16, 6), mats.obsidian, 0, 0.7, 0, castShadow);
      quill.position.set(qx, 1.02, qz);
      quill.rotation.set(-0.34 - row * 0.1, 0, side * -0.32);
      quill.userData.trait = 'haozhiQuill';
      g.add(quill);
    }
    return g;
  },

  // 17. Yonghe (雍和): Golden-bodied mountain gibbon with crimson eyes and crimson muzzle
  yonghe: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.04, 0.56, castShadow, mats.gold));
    const torso = addPart(g, new THREE.SphereGeometry(0.36, 9, 7), mats.goldPlumage, 0, 0.96, 0, castShadow);
    torso.scale.set(0.88, 1.18, 0.82);
    // Long braced gibbon forelimbs
    for (const side of [-1, 1]) {
      const armPts = [
        new THREE.Vector3(side * 0.28, 1.24, 0.06),
        new THREE.Vector3(side * 0.54, 0.86, 0.26),
        new THREE.Vector3(side * 0.44, 0.46, 0.42),
      ];
      addPart(g, createTaperedTubeGeometry(armPts, (t) => 0.08 * (1 - t * 0.3), 10, 6), mats.goldPlumage, 0, 0, 0, castShadow);
      addPart(g, new THREE.CylinderGeometry(0.07, 0.06, 0.44, 6), mats.goldPlumage, side * 0.22, 0.58, -0.14, castShadow);
    }
    addPart(g, new THREE.SphereGeometry(0.24, 8, 7), mats.goldPlumage, 0, 1.5, 0.16, castShadow);
    const muzzle = addPart(g, new THREE.SphereGeometry(0.12, 7, 6), mats.crimson, 0, 1.44, 0.36, castShadow);
    muzzle.userData.trait = 'yongheMuzzle';
    for (const side of [-1, 1]) {
      const eye = addPart(g, new THREE.SphereGeometry(0.05, 6, 6), mats.eyeRed, side * 0.1, 1.54, 0.36, false);
      eye.userData.trait = 'yongheEye';
    }
    return g;
  },

  // 18. Lu (鯥): Amphibious horned ox-fish with flank wings and coiled serpent tail
  'lu-bullfish': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.12, 1.32, 0.32, 8), mats.darkSlate, 0, 0.16, 0, castShadow);
    const body = addPart(g, new THREE.SphereGeometry(0.46, 10, 8), mats.emeraldScale, 0, 0.8, 0.16, castShadow);
    body.scale.set(0.84, 0.92, 1.48);
    addPart(g, new THREE.SphereGeometry(0.28, 8, 7), mats.emeraldScale, 0, 0.94, 0.86, castShadow);
    for (const side of [-1, 1]) {
      const horn = addPart(g, new THREE.ConeGeometry(0.055, 0.34, 5), mats.ivoryHorn, side * 0.16, 1.18, 0.92, castShadow);
      horn.rotation.z = side * -0.45;
      horn.userData.trait = 'luHorn';
      addPart(g, new THREE.SphereGeometry(0.042, 6, 6), mats.eyeGold, side * 0.18, 1.0, 1.02, false);
      const wing = createSculptedWing(mats, mats.azurePlumage, mats.gold, 0.86, 0.34, castShadow, 4);
      wing.position.set(side * 0.3, 0.72, 0.16);
      wing.rotation.z = side * 0.16;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'luWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    const tailPts = [
      new THREE.Vector3(0, 0.74, -0.44),
      new THREE.Vector3(0.42, 0.56, -0.82),
      new THREE.Vector3(-0.18, 0.44, -1.1),
    ];
    const tail = addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.14 * (1 - t * 0.65), 14, 6), mats.emeraldScale, 0, 0, 0, castShadow);
    tail.userData.trait = 'luTail';
    return g;
  },

  // 19. Shengyu (胜遇): Crimson long-tailed pheasant of Jade Mountain clasping a fish in its beak
  shengyu: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.88, 1.06, 0.32, 8), mats.jade, 0, 0.16, 0, castShadow);
    const body = addPart(g, new THREE.SphereGeometry(0.36, 9, 7), mats.crimson, 0, 0.84, 0.04, castShadow);
    body.scale.set(0.82, 0.94, 1.38);
    addPart(g, new THREE.CylinderGeometry(0.055, 0.045, 0.42, 6), mats.gold, -0.14, 0.48, 0.06, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.055, 0.045, 0.42, 6), mats.gold, 0.14, 0.48, 0.06, castShadow);
    addPart(g, new THREE.SphereGeometry(0.21, 8, 7), mats.crimson, 0, 1.24, 0.36, castShadow);
    addPart(g, new THREE.ConeGeometry(0.07, 0.2, 5), mats.gold, 0, 1.28, 0.52, castShadow).rotation.x = -0.35;
    addPart(g, new THREE.ConeGeometry(0.06, 0.22, 5), mats.gold, 0, 1.22, 0.62, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.SphereGeometry(0.038, 6, 6), mats.eyeGold, 0.11, 1.28, 0.48, false);
    addPart(g, new THREE.SphereGeometry(0.038, 6, 6), mats.eyeGold, -0.11, 1.28, 0.48, false);
    // Silver fish clasped across its beak ("是食鱼")
    const fish = addPart(g, new THREE.SphereGeometry(0.11, 7, 6), mats.waterCrystal, 0, 1.18, 0.72, castShadow);
    fish.scale.set(1.65, 0.72, 0.62);
    fish.userData.trait = 'shengyuFish';
    // Five sweeping crimson-gold pheasant tail plumes
    for (let i = -2; i <= 2; i++) {
      const plume = addPart(g, new THREE.ConeGeometry(0.08, 0.78, 5), i % 2 === 0 ? mats.crimson : mats.gold, i * 0.12, 0.76, -0.68, castShadow);
      plume.rotation.set(-0.92, i * 0.16, 0);
      plume.userData.trait = 'shengyuTail';
    }
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.crimson, mats.gold, 0.76, 0.3, castShadow, 4);
      wing.position.set(side * 0.22, 0.96, 0.04);
      wing.rotation.z = side * 0.24;
      if (side < 0) wing.scale.x = -1;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    return g;
  },

  // 20. Menghuai (孟槐): Striped mountain badger with 6 crimson bristles along its spine
  menghuai: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.92, 1.08, 0.3, 8), mats.darkSlate, 0, 0.15, 0, castShadow);
    const body = addPart(g, new THREE.SphereGeometry(0.38, 9, 7), mats.boarHide, 0, 0.66, 0, castShadow);
    body.scale.set(0.86, 0.78, 1.48);
    for (const [lx, lz] of [
      [-0.24, 0.38],
      [0.24, 0.38],
      [-0.24, -0.38],
      [0.24, -0.38],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.055, 0.045, 0.4, 6), mats.clawDark, lx, 0.44, lz, castShadow);
    }
    addPart(g, new THREE.CylinderGeometry(0.1, 0.2, 0.32, 7), mats.ivoryFur, 0, 0.68, 0.64, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.SphereGeometry(0.038, 6, 6), mats.eyeRed, 0.14, 0.74, 0.56, false);
    addPart(g, new THREE.SphereGeometry(0.038, 6, 6), mats.eyeRed, -0.14, 0.74, 0.56, false);
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const quill = addPart(g, new THREE.ConeGeometry(0.045, 0.48, 5), mats.crimson, side * 0.12, 0.98, 0.22 - Math.floor(i / 2) * 0.24, castShadow);
      quill.rotation.set(-0.42, 0, side * -0.25);
      quill.userData.trait = 'menghuaiQuill';
    }
    return g;
  },
};
