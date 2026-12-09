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

function addSandPedestal(
  g: THREE.Group,
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
  radius = 1.25,
  height = 0.28,
) {
  const base = addPart(
    g,
    new THREE.CylinderGeometry(radius * 0.88, radius, height, 10),
    mats.sandGold,
    0,
    height * 0.5,
    0,
    castShadow,
  );
  base.scale.set(1.08, 1, 0.94);
  return base;
}

/**
 * Bespoke watertight 3D builders for the 16 canonical Shifting Sands (流沙)
 * realms, desert mountains, oases, and sand-sea beasts in Pack 12.
 */
export const SHIFTING_SANDS_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Heshi Country (壑市之国): Sandstone desert caravanserai gate & spice-jade bazaar stalls
  heshi: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.38, 0.26);
    addPart(g, new THREE.BoxGeometry(1.9, 0.24, 1.45), mats.stone, 0, 0.36, 0, castShadow);

    // Main arched bazaar hall
    addPart(g, new THREE.BoxGeometry(1.22, 0.95, 0.86), mats.sandGold, 0, 0.95, -0.1, castShadow);
    addPart(g, createPagodaRoofGeometry(4, 1.05, 0.55, 0.22), mats.roofGold, 0, 1.48, -0.1, castShadow);
    addPart(g, new THREE.SphereGeometry(0.11, 8, 8), mats.gold, 0, 2.08, -0.1, false);

    // Twin front caravan gate pylons
    for (const side of [-1, 1]) {
      const gate = addPart(
        g,
        new THREE.BoxGeometry(0.32, 1.18, 0.32),
        mats.vermilion,
        side * 0.62,
        1.04,
        0.48,
        castShadow,
      );
      gate.userData.trait = 'heshiGate';
      addPart(g, createPagodaRoofGeometry(4, 0.32, 0.22, 0.18), mats.roofGold, side * 0.62, 1.66, 0.48, castShadow);

      // Market spice/jade stalls
      const stall = addPart(
        g,
        new THREE.CylinderGeometry(0.18, 0.22, 0.28, 8),
        mats.jade,
        side * 0.68,
        0.62,
        -0.18,
        castShadow,
      );
      stall.userData.trait = 'heshiStall';
      addPart(g, new THREE.SphereGeometry(0.13, 8, 6), mats.gold, side * 0.68, 0.82, -0.18, false);
    }

    // Gate lintel beam
    addPart(g, new THREE.BoxGeometry(1.38, 0.14, 0.22), mats.gold, 0, 1.54, 0.48, castShadow);
    return g;
  },

  // 2. Zhunduan & Xirong (埻端 · 玺蓉): Twin boundary stelae flanking imperial jade-seal altar
  zhunduan: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.32, 0.26);
    addPart(g, new THREE.CylinderGeometry(1.02, 1.14, 0.22, 8), mats.stone, 0, 0.35, 0, castShadow);

    // Central jade imperial seal (玺) monument
    const altar = addPart(g, new THREE.BoxGeometry(0.74, 0.56, 0.74), mats.marble, 0, 0.72, 0, castShadow);
    altar.userData.trait = 'zhunduanSeal';
    addPart(g, new THREE.BoxGeometry(0.46, 0.32, 0.46), mats.jadeLight, 0, 1.16, 0, castShadow);
    addPart(g, new THREE.TorusGeometry(0.16, 0.045, 7, 14), mats.gold, 0, 1.44, 0, castShadow);

    // Twin carved sandstone boundary stelae
    for (const side of [-1, 1]) {
      const stele = addPart(
        g,
        new THREE.BoxGeometry(0.28, 1.45, 0.18),
        mats.sandGold,
        side * 0.72,
        1.16,
        -0.06,
        castShadow,
      );
      stele.userData.trait = 'zhunduanStele';
      addPart(g, new THREE.CylinderGeometry(0.14, 0.17, 0.18, 6), mats.bronze, side * 0.72, 1.94, -0.06, castShadow);
      addPart(g, new THREE.SphereGeometry(0.08, 8, 6), mats.jade, side * 0.72, 2.08, -0.06, false);
    }
    return g;
  },

  // 3. Chaoyun Country (朝云之国): Twin rose-lit cloud watchtowers bridged above flat desert sands
  chaoyun: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.38, 0.26);
    addPart(g, new THREE.BoxGeometry(1.96, 0.22, 1.24), mats.marble, 0, 0.36, 0, castShadow);

    for (const side of [-1, 1]) {
      const tower = addPart(
        g,
        new THREE.CylinderGeometry(0.32, 0.38, 1.32, 8),
        mats.vermilion,
        side * 0.64,
        1.1,
        0,
        castShadow,
      );
      tower.userData.trait = 'chaoyunTower';
      addPart(g, createPagodaRoofGeometry(8, 0.56, 0.44, 0.24), mats.roofGold, side * 0.64, 1.76, 0, castShadow);
      addPart(g, new THREE.SphereGeometry(0.09, 8, 6), mats.gold, side * 0.64, 2.25, 0, false);
    }

    // Elevated sky-bridge between dawn watchtowers
    addPart(g, new THREE.BoxGeometry(1.26, 0.2, 0.4), mats.marble, 0, 1.24, 0, castShadow);

    // Three dawn-rose sculpted cloud scrolls floating cleanly above bridge
    for (let i = -1; i <= 1; i++) {
      const cloudPts = [
        new THREE.Vector3(i * 0.45 - 0.24, 2.42 + (i === 0 ? 0.26 : 0), 0.1 * i),
        new THREE.Vector3(i * 0.45, 2.54 + (i === 0 ? 0.26 : 0), 0.1 * i + 0.08),
        new THREE.Vector3(i * 0.45 + 0.24, 2.44 + (i === 0 ? 0.26 : 0), 0.1 * i),
      ];
      const cloud = addPart(
        g,
        createTaperedTubeGeometry(cloudPts, (t) => 0.12 * Math.sin(Math.PI * (0.2 + 0.6 * t)), 10, 7),
        mats.blossom,
        0,
        0,
        0,
        false,
      );
      cloud.userData.trait = 'chaoyunCloud';
      cloud.userData.animRole = 'float';
    }
    return g;
  },

  // 4. Mount Guanti (灌题之山): Stepped ochre desert peak above sands with ailanthus trees & lodestones
  'mount-guanti': (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.48, 0.28);
    g.add(createMountainCrag(mats.sandGold, 1.18, 1.95, castShadow, mats.stone));
    addPart(g, new THREE.CylinderGeometry(0.32, 0.62, 1.35, 7), mats.stone, 0, 2.28, -0.06, castShadow);

    // Gnarled desert cudrania & ailanthus trees on the summit ridge
    for (const side of [-1, 1]) {
      const trunkPts = [
        new THREE.Vector3(side * 0.36, 1.75, side * 0.12),
        new THREE.Vector3(side * 0.54, 2.22, side * 0.18),
        new THREE.Vector3(side * 0.48, 2.66, side * 0.04),
      ];
      addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.085 * (1 - t * 0.55), 8, 6), mats.bark, 0, 0, 0, castShadow);
      const crown = addPart(
        g,
        new THREE.DodecahedronGeometry(0.34, 1),
        mats.foliage,
        side * 0.48,
        2.82,
        side * 0.04,
        castShadow,
      );
      crown.scale.set(1.25, 0.65, 1.1);
    }

    // Magnetic lodestone boulders along base (磁石)
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + 0.4;
      const lode = addPart(
        g,
        new THREE.OctahedronGeometry(0.24, 0),
        mats.obsidian,
        Math.cos(ang) * 0.92,
        0.52,
        Math.sin(ang) * 0.92,
        castShadow,
      );
      lode.userData.trait = 'guantiLodestone';
    }
    return g;
  },

  // 5. Mount Yanhuo (炎火之山): Scorched basalt-sandstone volcano erupting with eternal desert flames
  'mount-yanhuo': (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.4, 0.26);
    g.add(createMountainCrag(mats.obsidian, 1.12, 1.68, castShadow, mats.darkSlate));
    addPart(g, new THREE.CylinderGeometry(0.42, 0.72, 0.9, 7), mats.crimson, 0, 1.85, 0, castShadow);

    // Three blazing desert fire tongues from the volcanic crest
    for (let i = -1; i <= 1; i++) {
      const flamePts = [
        new THREE.Vector3(i * 0.24, 2.15, i * 0.08),
        new THREE.Vector3(i * 0.34 + 0.08, 2.76, -i * 0.06),
        new THREE.Vector3(i * 0.14, 3.38 - Math.abs(i) * 0.25, 0.04),
      ];
      const flame = addPart(
        g,
        createTaperedTubeGeometry(flamePts, (t) => 0.19 * (1 - t * 0.85), 10, 7),
        i === 0 ? mats.sunGlow : mats.fireGlow,
        0,
        0,
        0,
        false,
      );
      flame.userData.trait = 'yanhuoFlame';
      flame.userData.animRole = 'float';
    }
    return g;
  },

  // 6. Mount Niao (鸟山): Desert massif issuing three bright metal-and-gem mineral rivers
  'mount-niao': (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.44, 0.28);
    g.add(createMountainCrag(mats.darkSlate, 1.15, 1.92, castShadow, mats.stone));
    addPart(g, new THREE.ConeGeometry(0.58, 1.15, 7), mats.sandGold, 0, 2.38, -0.06, castShadow);

    // Three treasure-bearing rivers (gold, cinnabar, and azure gem water)
    const streamMats = [mats.gold, mats.vermilion, mats.waterCrystal];
    for (let i = 0; i < 3; i++) {
      const angle = -0.6 + i * 0.6;
      const dx = Math.sin(angle);
      const dz = Math.cos(angle);
      const pts = [
        new THREE.Vector3(dx * 0.24, 1.92, dz * 0.24),
        new THREE.Vector3(dx * 0.68, 1.12, dz * 0.68),
        new THREE.Vector3(dx * 1.12, 0.36, dz * 1.12),
      ];
      const stream = addPart(
        g,
        createTaperedTubeGeometry(pts, (t) => 0.08 + t * 0.05, 10, 6),
        streamMats[i],
        0,
        0,
        0,
        false,
      );
      stream.userData.trait = 'niaoStream';
    }

    // Carved stone bird crest atop Mount Niao
    addPart(g, new THREE.SphereGeometry(0.16, 8, 6), mats.jade, 0, 3.04, -0.06, castShadow);
    const beak = addPart(g, new THREE.ConeGeometry(0.06, 0.22, 5), mats.gold, 0, 3.04, 0.14, castShadow);
    beak.rotation.x = Math.PI * 0.48;
    return g;
  },

  // 7. Daxia Country (大夏之国): Grand flat-desert adobe-and-gold citadel with bronze braziers
  daxia: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.44, 0.26);
    addPart(g, new THREE.BoxGeometry(2.05, 0.28, 1.65), mats.stone, 0, 0.38, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.36, 0.88, 1.05), mats.sandGold, 0, 0.96, -0.05, castShadow);

    // Four desert colonnade pillars
    const pGeo = new THREE.CylinderGeometry(0.06, 0.075, 0.88, 7);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addPart(g, pGeo, mats.vermilion, sx * 0.78, 0.96, sz * 0.6 - 0.05, castShadow);
      }
    }
    addPart(g, createPagodaRoofGeometry(4, 1.24, 0.62, 0.24), mats.roofGold, 0, 1.42, -0.05, castShadow);
    addPart(g, new THREE.OctahedronGeometry(0.14, 0), mats.gold, 0, 2.15, -0.05, false);

    // Twin courtyard bronze incense braziers
    for (const side of [-1, 1]) {
      const brazier = addPart(
        g,
        new THREE.CylinderGeometry(0.16, 0.11, 0.34, 8),
        mats.bronze,
        side * 0.68,
        0.68,
        0.64,
        castShadow,
      );
      brazier.userData.trait = 'daxiaBrazier';
      addPart(g, new THREE.SphereGeometry(0.09, 8, 6), mats.fireGlow, side * 0.68, 0.9, 0.64, false);
    }
    return g;
  },

  // 8. White Jade Mountain (西胡白玉山): Sandstone mound pierced by five white-jade crystal prisms
  baiyushan: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.38, 0.26);
    g.add(createMountainCrag(mats.sandGold, 1.08, 1.15, castShadow, mats.stone));

    const crystalSpecs: Array<[number, number, number, number, number]> = [
      [0, 1.55, 0, 0.26, 1.65],
      [-0.46, 1.15, 0.24, 0.18, 1.15],
      [0.48, 1.12, -0.2, 0.19, 1.22],
      [-0.25, 0.98, -0.44, 0.15, 0.96],
      [0.28, 0.96, 0.45, 0.16, 1.02],
    ];
    crystalSpecs.forEach(([x, y, z, r, h], idx) => {
      const spire = addPart(
        g,
        new THREE.CylinderGeometry(0.02, r, h, 6),
        idx === 0 ? mats.snowWhite : mats.jadeLight,
        x,
        y + h * 0.35,
        z,
        castShadow,
      );
      spire.rotation.z = x * -0.22;
      spire.rotation.x = z * 0.22;
      spire.userData.trait = 'baiyushanCrystal';
    });
    return g;
  },

  // 9. Yuezhi Country (月支之国): Steppe-oasis moon pavilion with silver crescent finial & banners
  yuezhi: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.4, 0.26);
    addPart(g, new THREE.CylinderGeometry(1.06, 1.2, 0.24, 8), mats.stone, 0, 0.36, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.54, 0.62, 0.94, 8), mats.marble, 0, 0.92, 0, castShadow);
    addPart(g, createPagodaRoofGeometry(8, 0.94, 0.5, 0.25), mats.roofSlate, 0, 1.4, 0, castShadow);

    // Crown crescent moon carved out of curved tapered horn tube
    const crescentPts = [
      new THREE.Vector3(-0.34, 2.38, 0),
      new THREE.Vector3(-0.18, 2.1, 0),
      new THREE.Vector3(0.0, 2.02, 0),
      new THREE.Vector3(0.18, 2.1, 0),
      new THREE.Vector3(0.34, 2.38, 0),
    ];
    const crescent = addPart(
      g,
      createTaperedTubeGeometry(crescentPts, (t) => 0.08 * Math.sin(Math.PI * t) + 0.015, 14, 7),
      mats.silver,
      0,
      0,
      0,
      false,
    );
    crescent.userData.trait = 'yuezhiCrescent';
    crescent.userData.animRole = 'float';

    // Twin steppe banner poles
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.032, 0.04, 1.5, 6), mats.gold, side * 0.78, 1.18, 0.36, castShadow);
      const banner = addPart(g, new THREE.ConeGeometry(0.14, 0.48, 5), mats.vermilion, side * 0.78, 1.72, 0.46, castShadow);
      banner.rotation.x = Math.PI * 0.55;
      banner.userData.trait = 'yuezhiBanner';
    }
    return g;
  },

  // 10. Fanye Country (氾叶之国): Turquoise desert spring oasis shaded by four broad-leafed trees
  fanye: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.42, 0.26);
    addPart(g, new THREE.CylinderGeometry(1.06, 1.18, 0.2, 8), mats.sandGold, 0, 0.36, 0, castShadow);
    // Sunken water basin
    addPart(g, new THREE.CylinderGeometry(0.68, 0.62, 0.14, 10), mats.waterCrystal, 0, 0.44, 0, false);

    // Four curved broad-leafed oasis trees arching over the pool
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + 0.4;
      const bx = Math.cos(ang) * 0.72;
      const bz = Math.sin(ang) * 0.72;
      const pts = [
        new THREE.Vector3(bx, 0.42, bz),
        new THREE.Vector3(bx * 0.92, 1.15, bz * 0.92),
        new THREE.Vector3(bx * 0.66, 1.82 + (i % 2) * 0.25, bz * 0.66),
      ];
      addPart(g, createTaperedTubeGeometry(pts, (t) => 0.095 * (1 - t * 0.5), 9, 6), mats.bark, 0, 0, 0, castShadow);

      const top = pts[2];
      const crown = addPart(g, new THREE.SphereGeometry(0.38, 10, 8), mats.foliage, top.x, top.y + 0.1, top.z, castShadow);
      crown.scale.set(1.45, 0.45, 1.45);
      crown.userData.trait = 'fanyePalm';
    }
    return g;
  },

  // 11. White Sand Mountain (白沙山): Pale ivory barchan dunes & disappearing white-jade Wei stream
  'mount-baisha': (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.45, 0.24);

    // Three sweeping pale-ivory barchan dune arcs
    for (let i = 0; i < 3; i++) {
      const zOff = -0.45 + i * 0.45;
      const hPeak = 0.78 + (i === 1 ? 0.52 : 0.12);
      const dunePts = [
        new THREE.Vector3(-1.05, 0.34, zOff + 0.25),
        new THREE.Vector3(-0.35, hPeak, zOff),
        new THREE.Vector3(0.35, hPeak * 0.92, zOff - 0.15),
        new THREE.Vector3(1.02, 0.34, zOff + 0.18),
      ];
      const dune = addPart(
        g,
        createTaperedTubeGeometry(dunePts, (t) => 0.36 * Math.sin(Math.PI * (0.1 + 0.8 * t)), 14, 8, {
          squashY: 0.75,
        }),
        i === 1 ? mats.snowWhite : mats.woolCream,
        0,
        0,
        0,
        castShadow,
      );
      dune.userData.trait = 'baishaDune';
    }

    // Subterranean crystal spring pool & white-jade seams emerging atop dune
    addPart(g, new THREE.CylinderGeometry(0.38, 0.32, 0.12, 10), mats.waterCrystal, 0.12, 0.86, 0.15, false);
    addPart(g, new THREE.OctahedronGeometry(0.18, 0), mats.jadeLight, -0.22, 1.02, 0.08, false);
    return g;
  },

  // 12. Sansang — Mount Huan & Three Branchless Mulberries (洹山 · 三桑): Three towering straight trunks
  sansang: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.38, 0.26);
    addPart(g, new THREE.CylinderGeometry(1.02, 1.15, 0.32, 8), mats.stone, 0, 0.38, 0, castShadow);

    const offsets: Array<[number, number, number]> = [
      [-0.48, 0.12, 2.85],
      [0.04, -0.26, 3.35],
      [0.48, 0.18, 2.65],
    ];
    for (const [tx, tz, height] of offsets) {
      // Strictly branchless tall straight trunks
      const trunk = addPart(
        g,
        new THREE.CylinderGeometry(0.1, 0.16, height, 8),
        mats.redBark,
        tx,
        0.5 + height * 0.5,
        tz,
        castShadow,
      );
      trunk.userData.trait = 'sansangTrunk';

      // Compact terminal leaf tuft (no side branches)
      const cap = addPart(g, new THREE.SphereGeometry(0.28, 10, 8), mats.foliage, tx, 0.5 + height + 0.14, tz, castShadow);
      cap.scale.set(1.25, 0.62, 1.25);
      addPart(g, new THREE.SphereGeometry(0.09, 6, 6), mats.gold, tx, 0.5 + height + 0.22, tz, false);
    }
    return g;
  },

  // 13. Mount Busi (不死之山): Jade sanctuary of deathlessness with eternal golden blossoms
  'mount-busi': (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.38, 0.26);
    g.add(createMountainCrag(mats.stone, 1.06, 0.85, castShadow, mats.sandGold));

    // Glowing emerald longevity spring basin
    addPart(g, new THREE.CylinderGeometry(0.76, 0.86, 0.2, 8), mats.jade, 0, 0.94, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.56, 0.52, 0.14, 10), mats.waterCrystal, 0, 1.02, 0, false);

    // Arching deathless bough with three golden blossoms
    const boughPts = [
      new THREE.Vector3(-0.35, 0.98, -0.15),
      new THREE.Vector3(-0.18, 1.68, -0.05),
      new THREE.Vector3(0.22, 2.15, 0.08),
    ];
    addPart(g, createTaperedTubeGeometry(boughPts, (t) => 0.11 * (1 - t * 0.55), 10, 7), mats.purpleBark, 0, 0, 0, castShadow);
    const blossomOffsets: Array<[number, number, number]> = [
      [0.24, 2.24, 0.08],
      [-0.08, 2.02, 0.22],
      [0.44, 1.96, -0.12],
    ];
    for (const [bx, by, bz] of blossomOffsets) {
      const flower = addPart(g, new THREE.DodecahedronGeometry(0.19, 0), mats.goldBlossom, bx, by, bz, false);
      flower.userData.trait = 'busiBlossom';
      flower.userData.animRole = 'float';
    }
    return g;
  },

  // 14. Zhongpian Country (中䡢之国): Desert millet-farming granary pavilion & four golden sheaves
  zhongpian: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.4, 0.26);
    addPart(g, new THREE.BoxGeometry(1.88, 0.22, 1.46), mats.sandGold, 0, 0.36, 0, castShadow);

    // Desert millet granary pavilion
    addPart(g, new THREE.BoxGeometry(0.96, 0.86, 0.86), mats.stone, 0, 0.9, 0, castShadow);
    addPart(g, createPagodaRoofGeometry(4, 0.92, 0.5, 0.22), mats.roofJade, 0, 1.35, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.14, 0.18, 0.28, 8), mats.bronze, 0, 0.62, 0.62, castShadow);

    // Four golden millet sheaves (黍) flanking the granary
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sheaf = addPart(
          g,
          new THREE.ConeGeometry(0.18, 0.58, 7),
          mats.goldPlumage,
          sx * 0.68,
          0.74,
          sz * 0.44,
          castShadow,
        );
        sheaf.userData.trait = 'zhongpianMillet';
        addPart(g, new THREE.SphereGeometry(0.12, 8, 6), mats.gold, sx * 0.68, 1.02, sz * 0.44, false);
      }
    }
    return g;
  },

  // 15. Nafu (那父 - nested): Burly horned desert ox with striking snow-white plumed tail
  nafu: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.24, 0.24);

    const q = createQuadrupedBody(mats, mats.boarHide, mats.clawDark, castShadow, {
      length: 1.54,
      width: 0.74,
      height: 1.02,
      legRadius: 0.12,
      hoofed: true,
      stance: 'standing',
    });
    q.group.position.set(0, 0.24, 0);
    g.add(q.group);

    // Stout bovine neck, head, and wide curved horns
    const headBase = new THREE.Vector3(0, q.neckAnchor.y + 0.14, q.neckAnchor.z + 0.24);
    const cranium = addPart(g, new THREE.SphereGeometry(0.27, 10, 8), mats.boarHide, headBase.x, headBase.y, headBase.z, castShadow);
    cranium.scale.set(0.95, 0.95, 1.28);
    addPart(g, new THREE.SphereGeometry(0.14, 8, 6), mats.darkHide, headBase.x, headBase.y - 0.08, headBase.z + 0.26, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.042, 6, 6), mats.eyeGold, headBase.x + side * 0.17, headBase.y + 0.06, headBase.z + 0.14, false);
      const hornPts = [
        new THREE.Vector3(headBase.x + side * 0.16, headBase.y + 0.14, headBase.z),
        new THREE.Vector3(headBase.x + side * 0.36, headBase.y + 0.24, headBase.z + 0.06),
        new THREE.Vector3(headBase.x + side * 0.32, headBase.y + 0.42, headBase.z + 0.18),
      ];
      const horn = addPart(g, createTaperedTubeGeometry(hornPts, (t) => 0.068 * (1 - t * 0.72), 9, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
      horn.userData.trait = 'nafuHorn';
    }

    // Iconic long snow-white plumed tail raised boldly behind the ox
    const tailPts = [
      new THREE.Vector3(0, q.tailAnchor.y + 0.22, q.tailAnchor.z),
      new THREE.Vector3(0.08, q.tailAnchor.y + 0.46, q.tailAnchor.z - 0.32),
      new THREE.Vector3(-0.04, q.tailAnchor.y + 0.72, q.tailAnchor.z - 0.46),
    ];
    const whiteTail = addPart(
      g,
      createTaperedTubeGeometry(tailPts, (t) => 0.095 * (0.45 + 0.75 * Math.sin(Math.PI * t)), 12, 8),
      mats.snowWhite,
      0,
      0,
      0,
      castShadow,
    );
    whiteTail.userData.trait = 'nafuTail';
    whiteTail.userData.animRole = 'tail';
    return g;
  },

  // 16. Songsi (竦斯 - nested): Leaping russet desert pheasant with barred wings & human face
  songsi: (mats, castShadow) => {
    const g = new THREE.Group();
    addSandPedestal(g, mats, castShadow, 1.18, 0.24);
    addPart(g, new THREE.DodecahedronGeometry(0.46, 0), mats.stone, 0, 0.44, 0, castShadow);

    // Leaping pheasant body poised above boulder
    const body = addPart(g, new THREE.SphereGeometry(0.36, 12, 10), mats.goldPlumage, 0, 1.24, 0.04, castShadow);
    body.scale.set(0.88, 0.92, 1.48);
    body.rotation.x = -0.35;

    // Two poised pheasant legs springing off rock
    for (const side of [-1, 1]) {
      const legPts = [
        new THREE.Vector3(side * 0.14, 1.0, -0.02),
        new THREE.Vector3(side * 0.16, 0.76, -0.1),
        new THREE.Vector3(side * 0.14, 0.62, 0.04),
      ];
      addPart(g, createTaperedTubeGeometry(legPts, (t) => 0.042 * (1 - t * 0.4), 7, 5), mats.clawDark, 0, 0, 0, castShadow);

      const wing = createSculptedWing(mats, mats.goldPlumage, mats.cinnabarTip, 0.94, 0.38, castShadow, 5);
      wing.position.set(side * 0.22, 1.36, 0.08);
      wing.rotation.z = side * 0.42;
      if (side < 0) wing.scale.x = -1;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Three banded russet pheasant tail plumes trailing downward
    for (let i = -1; i <= 1; i++) {
      const tPts = [
        new THREE.Vector3(i * 0.08, 1.08, -0.44),
        new THREE.Vector3(i * 0.18, 0.88, -0.92),
        new THREE.Vector3(i * 0.24, 0.62, -1.28),
      ];
      const tail = addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.058 * (1 - t * 0.65), 10, 6), i === 0 ? mats.cinnabarTip : mats.goldPlumage, 0, 0, 0, castShadow);
      tail.userData.trait = 'songsiTail';
    }

    // Expressive sculpted human face atop arched neck
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.74, crownStyle: 'topknot' });
    head.position.set(0, 1.72, 0.36);
    head.userData.trait = 'songsiFace';
    g.add(head);
    return g;
  },
};
