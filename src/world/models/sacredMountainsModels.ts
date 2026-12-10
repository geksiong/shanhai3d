import * as THREE from 'three';
import type { MonumentMaterialLibrary } from '../sculptureMaterials';
import type { SculptureBuilder } from './landmarksModels';
import {
  addPart,
  createMountainCrag,
  createPagodaRoofGeometry,
  createTaperedTubeGeometry,
} from '../sculpturePrimitives';

/**
 * Bespoke watertight, outward-facing 3D sculptures for all 19 canonical
 * referenced mountains in Pack 13 (Sacred & Referenced Mountains).
 */
export const SACRED_MOUNTAINS_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Mount Pingfeng (平逢之山): Twin limestone bluff notched with golden wild-honey cliff niches
  'mount-pingfeng': (mats, castShadow) => {
    const g = new THREE.Group();
    const base = createMountainCrag(mats.stone, 1.45, 0.72, castShadow, mats.sandGold);
    g.add(base);

    // Twin humped limestone peaks
    const leftBluff = addPart(g, new THREE.CylinderGeometry(0.42, 0.78, 1.55, 7), mats.stone, -0.42, 1.38, 0.05, castShadow);
    leftBluff.scale.set(1.05, 1, 0.92);
    const rightBluff = addPart(g, new THREE.CylinderGeometry(0.36, 0.7, 1.38, 7), mats.sandGold, 0.44, 1.28, -0.06, castShadow);
    rightBluff.scale.set(0.95, 1, 1.02);

    // Golden hexagonal honeycomb niches set into cliff faces
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 1.4 - 0.5;
      const cell = addPart(
        g,
        new THREE.CylinderGeometry(0.18, 0.18, 0.16, 6),
        mats.goldBlossom,
        Math.cos(a) * 0.56,
        0.95 + (i % 2) * 0.34,
        Math.sin(a) * 0.52 + 0.12,
        castShadow,
      );
      cell.rotation.x = Math.PI / 2;
      cell.userData.trait = 'pingfengHoneycomb';
    }

    // Small crimson apiculture shrine on saddle
    addPart(g, new THREE.BoxGeometry(0.38, 0.34, 0.38), mats.vermilion, 0, 1.15, 0.25, castShadow);
    addPart(g, createPagodaRoofGeometry(4, 0.36, 0.24, 0.2), mats.roofGold, 0, 1.34, 0.25, castShadow);
    return g;
  },

  // 2. Mount Gucheng (谷城之山): Tiered bastion-walled citadel peak topped by yellow-stone monolith
  'mount-gucheng': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.48, 0.65, castShadow, mats.jade));

    // Three stepped square fortress-like escarpments
    const tiers: Array<[number, number, number]> = [
      [1.75, 0.48, 0.85],
      [1.26, 0.44, 1.28],
      [0.82, 0.42, 1.68],
    ];
    for (const [w, h, y] of tiers) {
      const wall = addPart(g, new THREE.BoxGeometry(w, h, w * 0.92), mats.stone, 0, y, 0, castShadow);
      wall.userData.trait = 'guchengBastion';
      addPart(g, new THREE.BoxGeometry(w + 0.08, 0.08, w * 0.92 + 0.08), mats.jade, 0, y + h * 0.48, 0, castShadow);
    }

    // Corner bastion turrets
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addPart(g, new THREE.CylinderGeometry(0.11, 0.14, 0.56, 6), mats.sandGold, sx * 0.78, 1.05, sz * 0.72, castShadow);
      }
    }

    // Yellow-stone (黄石) sacred monolith atop citadel summit
    addPart(g, new THREE.DodecahedronGeometry(0.32, 0), mats.gold, 0, 2.18, 0, castShadow).scale.set(0.8, 1.45, 0.75);
    return g;
  },

  // 3. Mount Ao'an (敖岸之山): Emerald jade-vein massif with warm ochre mineral shoulder & lapidary altar
  'mount-aoan': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.42, 0.68, castShadow, mats.sandGold));

    // Sunlit jade outcrop vs shaded red-ochre flank
    addPart(g, new THREE.ConeGeometry(0.68, 1.65, 6), mats.jadeLight, -0.24, 1.44, 0.16, castShadow);
    addPart(g, new THREE.ConeGeometry(0.62, 1.42, 6), mats.redBark, 0.34, 1.32, -0.18, castShadow);

    // Protruding raw emerald jade crystals
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const vein = addPart(
        g,
        new THREE.OctahedronGeometry(0.24, 0),
        mats.jadeLight,
        Math.cos(a) * 0.56,
        1.05 + (i % 2) * 0.25,
        Math.sin(a) * 0.56,
        castShadow,
      );
      vein.scale.set(0.65, 1.65, 0.65);
      vein.rotation.z = -Math.cos(a) * 0.35;
      vein.userData.trait = 'aoanJadeVein';
    }

    // Gold ritual bi-ring at crest
    addPart(g, new THREE.CylinderGeometry(0.36, 0.42, 0.18, 8), mats.marble, 0, 1.92, 0, castShadow);
    const bi = addPart(g, new THREE.TorusGeometry(0.22, 0.055, 8, 16), mats.jadeLight, 0, 2.22, 0, castShadow);
    bi.userData.animRole = 'spinSlow';
    return g;
  },

  // 4. Mount Huaijiang (槐江之山): Stepped imperial hanging gardens & realgar terrace north of Kunlun
  'mount-huaijiang': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.56, 0.68, castShadow, mats.jade));

    // Three square celestial garden terraces (平圃)
    const levels: Array<[number, number, THREE.Material]> = [
      [1.76, 0.85, mats.marble],
      [1.34, 1.32, mats.jade],
      [0.92, 1.76, mats.marble],
    ];
    for (const [w, y, mat] of levels) {
      const terrace = addPart(g, new THREE.BoxGeometry(w, 0.36, w), mat, 0, y, 0, castShadow);
      terrace.userData.trait = 'huaijiangTerrace';
    }

    // Four azure-realgar perimeter pillars
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addPart(g, new THREE.CylinderGeometry(0.075, 0.09, 0.88, 6), mats.waterCrystal, sx * 0.66, 1.55, sz * 0.66, castShadow);
        addPart(g, new THREE.SphereGeometry(0.09, 8, 6), mats.gold, sx * 0.66, 2.04, sz * 0.66, false);
      }
    }

    // Imperial garden pavilion crown
    addPart(g, new THREE.BoxGeometry(0.62, 0.46, 0.62), mats.vermilion, 0, 2.16, 0, castShadow);
    addPart(g, createPagodaRoofGeometry(6, 0.68, 0.42, 0.25), mats.roofGold, 0, 2.4, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.03, 0.07, 0.34, 6), mats.gold, 0, 2.95, 0, castShadow);
    return g;
  },

  // 5. Mount Shushu (疏属之山): Split dark basalt peak with twisted ironwood pine & shackle pillars
  'mount-shushu': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.46, 0.72, castShadow, mats.obsidian));

    // Split execution crag halves
    const leftSpire = addPart(g, new THREE.ConeGeometry(0.66, 2.05, 6), mats.darkSlate, -0.34, 1.52, 0.04, castShadow);
    leftSpire.rotation.z = 0.14;
    const rightSpire = addPart(g, new THREE.ConeGeometry(0.56, 1.72, 6), mats.obsidian, 0.42, 1.38, -0.06, castShadow);
    rightSpire.rotation.z = -0.18;

    // Bronze shackle-pillars on central ledge
    for (const side of [-1, 1]) {
      const pillar = addPart(g, new THREE.CylinderGeometry(0.09, 0.12, 0.92, 6), mats.bronze, side * 0.44, 1.15, 0.46, castShadow);
      pillar.userData.trait = 'shushuPillar';
      addPart(g, new THREE.TorusGeometry(0.11, 0.03, 6, 12), mats.bronze, side * 0.44, 1.52, 0.46, castShadow);
    }

    // Twisted summit execution pine
    const trunkPts = [
      new THREE.Vector3(-0.18, 1.65, 0.04),
      new THREE.Vector3(-0.02, 2.12, 0.14),
      new THREE.Vector3(0.24, 2.38, 0.08),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.095 * (1 - t * 0.45), 10, 6), mats.bark, 0, 0, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.32, 9, 7), mats.foliage, 0.24, 2.5, 0.08, castShadow).scale.set(1.25, 0.65, 1.0);
    return g;
  },

  // 6. Mount Shewu (蛇巫之山): Stepped desert sandstone peak ringed by carved serpent pillars & libation altar
  'mount-shewu': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.sandGold, 1.46, 0.68, castShadow, mats.darkSlate));
    addPart(g, new THREE.CylinderGeometry(0.86, 1.12, 0.85, 7), mats.stone, 0, 0.92, 0, castShadow);

    // Four carved serpent coils spiraling up the altar rim
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.35;
      const pts = [
        new THREE.Vector3(Math.cos(a) * 0.88, 0.72, Math.sin(a) * 0.88),
        new THREE.Vector3(Math.cos(a + 0.25) * 0.78, 1.15, Math.sin(a + 0.25) * 0.78),
        new THREE.Vector3(Math.cos(a) * 0.62, 1.56, Math.sin(a) * 0.62),
      ];
      const coil = addPart(
        g,
        createTaperedTubeGeometry(pts, (t) => 0.085 * (1 - t * 0.4), 10, 6),
        i % 2 === 0 ? mats.emeraldScale : mats.crimsonScale,
        0,
        0,
        0,
        castShadow,
      );
      coil.userData.trait = 'shewuSerpentCoil';
    }

    // Eastward-facing chalice dais at summit
    addPart(g, new THREE.BoxGeometry(0.76, 0.24, 0.76), mats.jade, 0, 1.46, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.18, 0.08, 0.34, 8), mats.gold, 0.14, 1.75, 0, castShadow);
    return g;
  },

  // 7. Mount Changliu (长留之山): Veined-jade ridge crowned with bronze sunset horizon dial & twilight gates
  'mount-changliu': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.marble, 1.48, 0.68, castShadow, mats.jade));
    addPart(g, new THREE.CylinderGeometry(0.82, 1.18, 0.76, 8), mats.jadeLight, 0, 0.92, 0, castShadow);

    // Twin western twilight gate pylons
    for (const side of [-1, 1]) {
      addPart(g, new THREE.BoxGeometry(0.22, 1.05, 0.24), mats.marble, 0, 1.65, side * 0.56, castShadow);
      addPart(g, createPagodaRoofGeometry(4, 0.26, 0.18, 0.18), mats.roofGold, 0, 2.2, side * 0.56, castShadow);
    }
    addPart(g, new THREE.BoxGeometry(0.22, 0.14, 1.38), mats.vermilion, 0, 2.02, 0, castShadow);

    // Glowing bronze sunset dial ring
    const dial = addPart(g, new THREE.TorusGeometry(0.42, 0.065, 8, 22), mats.gold, 0, 1.65, 0, castShadow);
    dial.rotation.y = Math.PI / 2;
    dial.userData.trait = 'changliuDial';
    const sunOrb = addPart(g, new THREE.SphereGeometry(0.18, 10, 8), mats.sunGlow, 0, 1.65, 0, false);
    sunOrb.userData.animRole = 'pulseGlow';
    return g;
  },

  // 8. Mount Yin (阴山): Shadowed slate ridge with silver stream channels & white cowrie basins
  'mount-yin': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.46, 0.7, castShadow, mats.stone));

    // Twin stepped dark-slate spurs
    addPart(g, new THREE.ConeGeometry(0.72, 1.68, 7), mats.darkSlate, -0.22, 1.4, -0.1, castShadow);
    addPart(g, new THREE.ConeGeometry(0.56, 1.36, 7), mats.stone, 0.34, 1.22, 0.12, castShadow);

    // Silver-crystal cascade stream down southern slope
    const streamPts = [
      new THREE.Vector3(-0.1, 1.75, 0.18),
      new THREE.Vector3(0.05, 1.25, 0.45),
      new THREE.Vector3(0.18, 0.72, 0.74),
    ];
    addPart(g, createTaperedTubeGeometry(streamPts, (t) => 0.075 + t * 0.06, 10, 6), mats.waterCrystal, 0, 0, 0, castShadow);

    // Patterned pale cowrie shell terraces (多文贝)
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 1.5 - 0.3;
      const cowrie = addPart(
        g,
        new THREE.SphereGeometry(0.15, 8, 6),
        mats.ivoryFur,
        Math.cos(a) * 0.72,
        0.58 + (i % 2) * 0.16,
        Math.sin(a) * 0.68 + 0.14,
        castShadow,
      );
      cowrie.scale.set(1.25, 0.65, 0.85);
      cowrie.userData.trait = 'yinCowrie';
    }
    return g;
  },

  // 9. Mount You (泑山): Sunset observatory crest pierced by circular crimson-light portal
  'mount-you': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.redBark, 1.5, 0.72, castShadow, mats.sandGold));
    addPart(g, new THREE.CylinderGeometry(0.88, 1.18, 0.78, 7), mats.sandGold, 0, 0.92, 0, castShadow);

    // Ochre & realgar flanking shoulders
    addPart(g, new THREE.ConeGeometry(0.46, 1.48, 6), mats.redBark, 0, 1.58, -0.52, castShadow);
    addPart(g, new THREE.ConeGeometry(0.44, 1.42, 6), mats.sandGold, 0, 1.54, 0.52, castShadow);

    // Circular sunset portal overlooking the western horizon (西望日之所入)
    const portal = addPart(g, new THREE.TorusGeometry(0.52, 0.085, 10, 24), mats.gold, 0, 1.82, 0, castShadow);
    portal.rotation.y = Math.PI / 2;
    portal.userData.trait = 'youSunsetPortal';

    const glow = addPart(g, new THREE.SphereGeometry(0.24, 10, 8), mats.fireGlow, 0, 1.82, 0, false);
    glow.userData.animRole = 'pulseGlow';
    return g;
  },

  // 10. Mount Chongwu (崇吾之山): Granite boulder massif with stacked throwing stones & dual duck relief
  'mount-chongwu': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.5, 0.72, castShadow, mats.darkSlate));

    // Main highland crag & secondary saddle ridge
    addPart(g, new THREE.CylinderGeometry(0.74, 1.08, 1.05, 7), mats.stone, -0.15, 1.08, 0, castShadow);
    addPart(g, new THREE.ConeGeometry(0.62, 1.42, 6), mats.darkSlate, 0.35, 1.42, -0.15, castShadow);

    // Sculpted throwing boulders (举父善投) scattered along granite chute
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 1.8;
      const boulder = addPart(
        g,
        new THREE.DodecahedronGeometry(0.2, 0),
        i % 2 === 0 ? mats.stone : mats.bronze,
        Math.cos(a) * 0.62 - 0.1,
        1.58 + (i % 2) * 0.14,
        Math.sin(a) * 0.58 + 0.1,
        castShadow,
      );
      boulder.scale.set(1.15, 0.9, 1.0);
      boulder.userData.trait = 'chongwuBoulder';
    }

    // Carved bronze memorial pillar at saddle crest
    addPart(g, new THREE.BoxGeometry(0.28, 0.68, 0.18), mats.bronze, -0.2, 1.88, 0.08, castShadow);
    return g;
  },

  // 11. Mount Ling (灵山): Spiraling ten-step sky-stairway peak of the Ten Shamans & hundred healing herbs
  'mount-ling': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.52, 0.72, castShadow, mats.stone));
    addPart(g, new THREE.ConeGeometry(0.86, 1.88, 8), mats.jade, 0, 1.48, 0, castShadow);

    // Ten spiraling stone sky-steps (十巫从此升降)
    for (let i = 0; i < 10; i++) {
      const t = i / 9;
      const a = t * Math.PI * 2.4;
      const r = 1.02 - t * 0.62;
      const step = addPart(
        g,
        new THREE.BoxGeometry(0.28, 0.14, 0.22),
        i % 2 === 0 ? mats.marble : mats.jadeLight,
        Math.cos(a) * r,
        0.58 + t * 1.65,
        Math.sin(a) * r,
        castShadow,
      );
      step.rotation.y = -a;
      step.userData.trait = 'lingSkyStep';
    }

    // Summit elixir altar & emerald herbal sprig crown
    addPart(g, new THREE.CylinderGeometry(0.28, 0.34, 0.24, 8), mats.gold, 0, 2.46, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.18, 9, 7), mats.foliage, 0, 2.72, 0, false);
    return g;
  },

  // 12. Mount Feng (丰山): Cold cyan pool & arched frame suspending nine frost-knowing bells
  'mount-feng': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.52, 0.64, castShadow, mats.stone));

    // Twin granite ridges framing the Clear Cold Abyss (清泠之渊)
    addPart(g, new THREE.ConeGeometry(0.6, 1.65, 6), mats.stone, -0.68, 1.32, -0.1, castShadow);
    addPart(g, new THREE.ConeGeometry(0.56, 1.52, 6), mats.darkSlate, 0.68, 1.26, -0.1, castShadow);

    // Cyan cold abyss pool disc (solid thin cylinder)
    addPart(g, new THREE.CylinderGeometry(0.58, 0.64, 0.16, 12), mats.waterCrystal, 0, 0.66, 0.28, false);

    // Arched bronze bell rack supporting 9 frost-chime bells (有九钟焉，是知霜鸣)
    addPart(g, new THREE.BoxGeometry(1.52, 0.12, 0.16), mats.bronze, 0, 2.18, -0.05, castShadow);
    for (const sx of [-0.68, 0.68]) {
      addPart(g, new THREE.CylinderGeometry(0.06, 0.08, 1.45, 6), mats.bronze, sx, 1.46, -0.05, castShadow);
    }
    for (let i = 0; i < 9; i++) {
      const bx = -0.56 + (i / 8) * 1.12;
      const bell = addPart(g, new THREE.ConeGeometry(0.065, 0.18, 7), mats.gold, bx, 2.02, -0.05, castShadow);
      bell.userData.trait = 'fengFrostBell';
    }
    return g;
  },

  // 13. Mount Gui (柜山): Square-shouldered cabinet-like granite bluff above southern waters
  'mount-gui': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.48, 0.68, castShadow, mats.boarHide));

    // Stepped cabinet-block monoliths giving Mount Gui its square-shouldered profile
    const mainBlock = addPart(g, new THREE.BoxGeometry(1.42, 1.32, 1.14), mats.boarHide, 0, 1.18, 0, castShadow);
    mainBlock.userData.trait = 'guiCabinetWall';
    const upperBlock = addPart(g, new THREE.BoxGeometry(1.02, 0.68, 0.86), mats.stone, -0.08, 1.98, 0.04, castShadow);
    upperBlock.userData.trait = 'guiCabinetWall';

    // Bronze capstone watch-tablet
    addPart(g, new THREE.BoxGeometry(0.48, 0.56, 0.16), mats.bronze, -0.08, 2.52, 0.04, castShadow);
    addPart(g, createPagodaRoofGeometry(4, 0.44, 0.24, 0.16), mats.roofSlate, -0.08, 2.78, 0.04, castShadow);
    return g;
  },

  // 14. Mount Jiuyi (九嶷山): Cluster of nine mist-ringed emerald-jade peaks honoring Shun
  'mount-jiuyi': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.54, 0.64, castShadow, mats.stone));

    // Nine indistinguishable slender emerald peaks rising in cluster (九嶷山)
    const offsets: Array<[number, number, number]> = [
      [0, 0, 2.15],
      [-0.58, -0.42, 1.88],
      [0.58, -0.38, 1.92],
      [-0.68, 0.32, 1.78],
      [0.64, 0.36, 1.82],
      [-0.22, -0.72, 1.84],
      [0.26, 0.68, 1.86],
      [-0.36, 0.62, 1.72],
      [0.42, -0.66, 1.75],
    ];
    for (let i = 0; i < offsets.length; i++) {
      const [px, pz, h] = offsets[i];
      const spire = addPart(
        g,
        new THREE.ConeGeometry(0.28, h, 6),
        i % 2 === 0 ? mats.jade : mats.jadeLight,
        px,
        0.52 + h * 0.5,
        pz,
        castShadow,
      );
      spire.userData.trait = 'jiuyiSpire';
    }

    // Quiet memorial jade-cap pedestal tucked at base front
    addPart(g, new THREE.BoxGeometry(0.46, 0.36, 0.28), mats.marble, 0, 0.72, 0.88, castShadow);
    return g;
  },

  // 15. Mount Rongtian (融天之山): Dark-jade southern crest split by cascading Zegeng source spring
  'mount-rongtian': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.48, 0.72, castShadow, mats.gold));

    // Twin steep dark-jade crests
    addPart(g, new THREE.ConeGeometry(0.68, 1.92, 6), mats.jade, -0.38, 1.52, -0.1, castShadow);
    addPart(g, new THREE.ConeGeometry(0.62, 1.76, 6), mats.darkSlate, 0.42, 1.44, 0.14, castShadow);

    // Sunlit cascade of the Zegeng River spilling east-south down the cleft
    const springPts = [
      new THREE.Vector3(0.0, 1.78, 0.0),
      new THREE.Vector3(0.28, 1.18, 0.32),
      new THREE.Vector3(0.56, 0.62, 0.64),
      new THREE.Vector3(0.84, 0.28, 0.82),
    ];
    const spring = addPart(
      g,
      createTaperedTubeGeometry(springPts, (t) => 0.08 + t * 0.07, 12, 7),
      mats.waterCrystal,
      0,
      0,
      0,
      castShadow,
    );
    spring.userData.trait = 'rongtianSpring';
    addPart(g, new THREE.CylinderGeometry(0.32, 0.38, 0.14, 10), mats.gold, 0, 0.72, 0, castShadow);
    return g;
  },

  // 16. Mount Dai (带山): Concentric girdles of blue-green jasper (青碧) beneath a snow-jade crown
  'mount-dai': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.46, 0.66, castShadow, mats.marble));

    // Stepped conical mountain body banded in three concentric jasper girdles
    addPart(g, new THREE.CylinderGeometry(0.62, 1.18, 1.48, 8), mats.darkSlate, 0, 1.24, 0, castShadow);
    const bandHeights: Array<[number, number, THREE.Material]> = [
      [1.06, 0.82, mats.jadeLight],
      [0.9, 1.18, mats.waterCrystal],
      [0.74, 1.54, mats.jadeLight],
    ];
    for (const [r, y, mat] of bandHeights) {
      const band = addPart(g, new THREE.TorusGeometry(r, 0.085, 8, 18), mat, 0, y, 0, castShadow);
      band.rotation.x = Math.PI / 2;
      band.userData.trait = 'daiJasperBand';
    }

    // White-jade northern summit cap
    addPart(g, new THREE.ConeGeometry(0.64, 0.96, 8), mats.marble, 0, 2.38, 0, castShadow);
    return g;
  },

  // 17. Mount Shanzhang (单张之山): Stark treeless northern knife-edge basalt & granite fins
  'mount-shanzhang': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.48, 0.68, castShadow, mats.stone));

    // Five stark wind-scoured angular granite fins (no trees or grass: 其上无草木)
    const finSpecs: Array<[number, number, number, number]> = [
      [0, 0, 2.22, 0.04],
      [-0.48, 0.16, 1.78, 0.18],
      [0.46, -0.14, 1.84, -0.16],
      [-0.26, -0.48, 1.56, 0.12],
      [0.28, 0.44, 1.48, -0.14],
    ];
    for (let i = 0; i < finSpecs.length; i++) {
      const [fx, fz, fh, tilt] = finSpecs[i];
      const fin = addPart(
        g,
        new THREE.ConeGeometry(0.42, fh, 5),
        i % 2 === 0 ? mats.darkSlate : mats.stone,
        fx,
        0.54 + fh * 0.5,
        fz,
        castShadow,
      );
      fin.scale.set(1.25, 1, 0.58);
      fin.rotation.z = tilt;
      fin.userData.trait = 'shanzhangBareCrag';
    }
    return g;
  },

  // 18. Mount Di (狄山): Dual-aspect sovereign burial peak — golden sunlit south slope & shaded north slope
  'mount-di': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.5, 0.68, castShadow, mats.darkSlate));
    addPart(g, new THREE.CylinderGeometry(0.84, 1.24, 0.96, 8), mats.stone, 0, 1.02, 0, castShadow);

    // Sunlit south sovereign terrace (帝尧葬于阳, +Z) vs shaded north slope (帝喾葬于阴, -Z)
    const southDais = addPart(g, new THREE.BoxGeometry(0.92, 0.34, 0.56), mats.gold, 0, 1.54, 0.42, castShadow);
    southDais.userData.trait = 'diDualSlope';
    const northDais = addPart(g, new THREE.BoxGeometry(0.92, 0.34, 0.56), mats.darkSlate, 0, 1.54, -0.42, castShadow);
    northDais.userData.trait = 'diDualSlope';

    // Twin sovereign burial stelae atop ridge
    addPart(g, new THREE.BoxGeometry(0.28, 0.72, 0.16), mats.marble, 0, 2.02, 0.42, castShadow);
    addPart(g, new THREE.BoxGeometry(0.28, 0.72, 0.16), mats.jade, 0, 2.02, -0.42, castShadow);
    addPart(g, createPagodaRoofGeometry(4, 0.46, 0.28, 0.18), mats.roofGold, 0, 2.38, 0.42, castShadow);
    addPart(g, createPagodaRoofGeometry(4, 0.46, 0.28, 0.18), mats.roofSlate, 0, 2.38, -0.42, castShadow);
    return g;
  },

  // 19. Mount Daxuan (大玄之山): Cluster of tall ink-black obsidian basalt spires (大玄之山)
  'mount-daxuan': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.obsidian, 1.52, 0.72, castShadow, mats.darkSlate));

    // Clustered ink-black obsidian columns
    const cols: Array<[number, number, number, number]> = [
      [0, 0, 0.34, 2.35],
      [-0.48, 0.24, 0.24, 1.78],
      [0.46, 0.28, 0.22, 1.66],
      [-0.36, -0.44, 0.24, 1.72],
      [0.42, -0.4, 0.22, 1.58],
    ];
    for (const [cx, cz, cr, ch] of cols) {
      const spire = addPart(
        g,
        new THREE.CylinderGeometry(cr * 0.65, cr, ch, 6),
        mats.obsidian,
        cx,
        0.56 + ch * 0.5,
        cz,
        castShadow,
      );
      spire.userData.trait = 'daxuanObsidianSpire';
      addPart(g, new THREE.ConeGeometry(cr * 0.65, 0.38, 6), mats.darkSlate, cx, 0.56 + ch + 0.19, cz, castShadow);
    }

    // Northern xuan-jade lantern orb
    addPart(g, new THREE.OctahedronGeometry(0.18, 0), mats.waterCrystal, 0, 3.16, 0, false);
    return g;
  },
};
