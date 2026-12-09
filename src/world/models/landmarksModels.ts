import * as THREE from 'three';
import type { ShanHaiEntity } from '../../types/atlas';
import type { MonumentMaterialLibrary } from '../sculptureMaterials';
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

export type SculptureBuilder = (
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
) => THREE.Group;

/** Helper: builds a graceful curved-eave Chinese pavilion hall */
function addChinesePavilion(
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

  if (sides === 6) {
    addPart(g, new THREE.CylinderGeometry(width * 0.45, width * 0.48, wallHeight, 6), wallMat, 0, y + wallHeight * 0.5, 0, castShadow);
    const pGeo = new THREE.CylinderGeometry(0.055, 0.065, wallHeight, 6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      addPart(g, pGeo, pillarMat, Math.cos(a) * width * 0.56, y + wallHeight * 0.5, Math.sin(a) * width * 0.56, castShadow);
    }
  } else {
    addPart(g, new THREE.BoxGeometry(width * 0.78, wallHeight, depth * 0.78), wallMat, 0, y + wallHeight * 0.5, 0, castShadow);
    const pGeo = new THREE.CylinderGeometry(0.06, 0.07, wallHeight, 7);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addPart(g, pGeo, pillarMat, sx * width * 0.48, y + wallHeight * 0.5, sz * depth * 0.48, castShadow);
      }
    }
  }

  // Dougong eave beam collar
  addPart(
    g,
    new THREE.CylinderGeometry(roofRadius * 0.62, roofRadius * 0.56, 0.14, sides === 6 ? 6 : 8),
    mats.vermilion,
    0,
    y + wallHeight + 0.04,
    0,
    castShadow,
  );

  // Sweeping concave pagoda roof
  const roof = addPart(
    g,
    createPagodaRoofGeometry(sides, roofRadius, roofHeight, 0.28),
    roofMat,
    0,
    y + wallHeight + 0.06,
    0,
    castShadow,
  );
  if (sides === 4) {
    // Golden ridge beam
    addPart(g, new THREE.BoxGeometry(roofRadius * 0.45, 0.09, 0.1), mats.gold, 0, y + wallHeight + roofHeight + 0.06, 0, castShadow);
  }
  return roof;
}

export const LANDMARK_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Mount Kunlun (昆仑之丘): 800-li terraced jade mountain, 9 celestial gates, golden imperial palace
  'mount-kunlun': (mats, castShadow) => {
    const g = new THREE.Group();
    // Terraced jade-and-marble mountain base with 9 stylized celestial gate arches
    addPart(g, new THREE.CylinderGeometry(1.38, 1.62, 0.42, 9), mats.jade, 0, 0.21, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(1.12, 1.32, 0.36, 9), mats.marble, 0, 0.58, 0, castShadow);

    // 9 Celestial Gate pillars encircling the terrace (tagged for unit verification)
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const gate = addPart(
        g,
        new THREE.BoxGeometry(0.14, 0.28, 0.1),
        mats.gold,
        Math.cos(a) * 1.24,
        0.52,
        Math.sin(a) * 1.24,
        castShadow,
      );
      gate.rotation.y = -a + Math.PI / 2;
      gate.userData.trait = 'celestialGate';
    }

    // Lower imperial hall
    addChinesePavilion(g, mats, castShadow, {
      y: 0.76,
      width: 1.45,
      depth: 1.45,
      wallHeight: 0.96,
      sides: 4,
      roofMat: mats.roofGold,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 1.62,
      roofHeight: 0.62,
    });

    // Middle celestial chamber
    addChinesePavilion(g, mats, castShadow, {
      y: 2.26,
      width: 0.98,
      depth: 0.98,
      wallHeight: 0.72,
      sides: 4,
      roofMat: mats.roofGold,
      wallMat: mats.vermilion,
      pillarMat: mats.gold,
      roofRadius: 1.18,
      roofHeight: 0.52,
    });

    // Upper jade pinnacle pavilion & finial spire
    addChinesePavilion(g, mats, castShadow, {
      y: 3.36,
      width: 0.58,
      depth: 0.58,
      wallHeight: 0.46,
      sides: 6,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.gold,
      roofRadius: 0.76,
      roofHeight: 0.42,
    });

    // Golden spire & cloud halo
    addPart(g, new THREE.CylinderGeometry(0.03, 0.09, 0.52, 8), mats.gold, 0, 4.44, 0, castShadow);
    const halo = addPart(g, new THREE.TorusGeometry(0.92, 0.045, 8, 28), mats.gold, 0, 2.95, 0, false);
    halo.rotation.x = Math.PI / 2;
    halo.userData.animRole = 'spinSlow';
    return g;
  },

  // 2. Mount Buzhou (不周之山): Incomplete cloven mountain (有山而不合), shattered pillar of heaven + 5-color mended stones
  'mount-buzhou': (mats, castShadow) => {
    const g = new THREE.Group();
    // Fractured twin dark-azurite mountain halves split down the middle
    const leftCliff = addPart(g, new THREE.ConeGeometry(0.88, 2.75, 6), mats.darkSlate, -0.58, 1.35, 0.05, castShadow);
    leftCliff.rotation.z = 0.2;
    leftCliff.scale.set(0.95, 1, 1.12);

    const rightCliff = addPart(g, new THREE.ConeGeometry(0.82, 2.45, 6), mats.darkSlate, 0.62, 1.2, -0.06, castShadow);
    rightCliff.rotation.z = -0.24;
    rightCliff.scale.set(0.9, 1, 1.05);

    // Lower shattered sky-pillar base
    addPart(g, new THREE.CylinderGeometry(0.42, 0.55, 1.55, 7), mats.obsidian, -0.1, 0.85, 0, castShadow);

    // Fractured upper cosmic column leaning dramatically away
    const brokenColumn = addPart(g, new THREE.CylinderGeometry(0.32, 0.44, 1.48, 7), mats.stone, 0.34, 2.42, 0.08, castShadow);
    brokenColumn.rotation.z = -0.42;
    brokenColumn.rotation.x = 0.14;

    // Floating jagged shards suspended in the wind rift
    const shardMat = [mats.jadeLight, mats.crimsonBlossom, mats.goldBlossom, mats.waterCrystal, mats.marble];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const shard = addPart(
        g,
        new THREE.OctahedronGeometry(0.16, 0),
        shardMat[i],
        Math.cos(a) * 0.72,
        2.1 + Math.sin(a * 2) * 0.35,
        Math.sin(a) * 0.65,
        castShadow,
      );
      shard.userData.animRole = 'bob';
      shard.userData.trait = 'fiveColorStone';
    }

    // Tilted celestial sky-tether ring
    const ring = addPart(g, new THREE.TorusGeometry(0.98, 0.06, 8, 28), mats.gold, 0.05, 2.35, 0, false);
    ring.rotation.x = Math.PI * 0.42;
    ring.rotation.y = 0.35;
    ring.userData.animRole = 'spinSlow';
    return g;
  },

  // 3. Mount Qingqiu (青丘之山): Sunlit white-jade & shaded malachite hills, curved-eave vermilion Paifang archway + ding cauldron
  'mount-qingqiu': (mats, castShadow) => {
    const g = new THREE.Group();
    // Dual-slope jade & malachite terraced hills ("其阳多玉，其阴多青雘")
    const jadeSlope = addPart(g, new THREE.DodecahedronGeometry(0.95, 1), mats.marble, -0.45, 0.34, 0.25, castShadow);
    jadeSlope.scale.set(1.2, 0.42, 0.95);
    const malachiteSlope = addPart(g, new THREE.DodecahedronGeometry(0.95, 1), mats.jade, 0.42, 0.36, -0.25, castShadow);
    malachiteSlope.scale.set(1.2, 0.46, 0.95);

    // Carved stone terrace & steps
    addPart(g, new THREE.BoxGeometry(2.2, 0.24, 1.05), mats.stone, 0, 0.42, 0, castShadow);

    // 4-pillar imperial vermilion Paifang memorial archway
    const pillarH = 2.05;
    for (const px of [-0.95, -0.42, 0.42, 0.95]) {
      const h = Math.abs(px) < 0.6 ? pillarH + 0.32 : pillarH - 0.12;
      addPart(g, new THREE.CylinderGeometry(0.065, 0.08, h, 8), mats.vermilion, px, 0.52 + h * 0.5, 0, castShadow);
      addPart(g, new THREE.CylinderGeometry(0.11, 0.13, 0.18, 6), mats.marble, px, 0.6, 0, castShadow);
    }

    // Horizontal inscribed lintels
    addPart(g, new THREE.BoxGeometry(2.18, 0.14, 0.16), mats.vermilion, 0, 2.22, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(0.96, 0.22, 0.18), mats.gold, 0, 2.52, 0, castShadow);

    // Sweeping glazed jade roofs (central elevated + twin side eaves)
    const centerRoof = addPart(g, createPagodaRoofGeometry(4, 0.85, 0.42, 0.3), mats.roofJade, 0, 2.66, 0, castShadow);
    centerRoof.scale.set(1.15, 1, 0.58);
    for (const sx of [-1, 1]) {
      const sideRoof = addPart(g, createPagodaRoofGeometry(4, 0.56, 0.3, 0.28), mats.roofJade, sx * 0.78, 2.28, 0, castShadow);
      sideRoof.scale.set(0.95, 1, 0.56);
    }

    // Ritual bronze three-legged Ding incense cauldron
    addPart(g, new THREE.SphereGeometry(0.24, 10, 8), mats.bronze, 0, 0.84, 0.28, castShadow);
    addPart(g, new THREE.TorusGeometry(0.18, 0.04, 6, 14), mats.gold, 0, 1.0, 0.28, castShadow).rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      addPart(g, new THREE.CylinderGeometry(0.03, 0.025, 0.28, 6), mats.bronze, Math.cos(a) * 0.14, 0.66, 0.28 + Math.sin(a) * 0.14, castShadow);
    }
    return g;
  },

  // 4. Mount Danxue (丹穴之山): Cinnabar-red cavern cliffs veined with gold & jade
  'mount-danxue': (mats, castShadow) => {
    const g = new THREE.Group();
    // Twin cinnabar-red cliff flanks framing a dark cavern grotto ("丹穴")
    const leftPeak = addPart(g, new THREE.ConeGeometry(0.84, 2.55, 7), mats.crimson, -0.58, 1.28, -0.05, castShadow);
    leftPeak.scale.set(0.95, 1, 1.1);
    const rightPeak = addPart(g, new THREE.ConeGeometry(0.84, 2.35, 7), mats.crimson, 0.58, 1.18, -0.05, castShadow);
    rightPeak.scale.set(0.95, 1, 1.1);

    // Arching cinnabar cavern bridge
    const archPts = [
      new THREE.Vector3(-0.7, 0.3, 0.25),
      new THREE.Vector3(-0.55, 1.45, 0.25),
      new THREE.Vector3(0, 1.82, 0.2),
      new THREE.Vector3(0.55, 1.45, 0.25),
      new THREE.Vector3(0.7, 0.3, 0.25),
    ];
    addPart(g, createTaperedTubeGeometry(archPts, (t) => 0.28 - Math.abs(t - 0.5) * 0.12, 16, 8), mats.vermilion, 0, 0, 0, castShadow);

    // Dark cavern recess & glowing solar ember within
    addPart(g, new THREE.CylinderGeometry(0.38, 0.45, 1.1, 8), mats.obsidian, 0, 0.6, 0.05, false);
    addPart(g, new THREE.OctahedronGeometry(0.22, 0), mats.sunGlow, 0, 0.92, 0.22, false).userData.animRole = 'bob';

    // Gold and jade mineral outcrops crowning the cliffs ("其上多金玉")
    addPart(g, new THREE.OctahedronGeometry(0.26, 0), mats.gold, -0.52, 2.52, -0.02, castShadow);
    addPart(g, new THREE.OctahedronGeometry(0.24, 0), mats.jadeLight, 0.55, 2.36, -0.02, castShadow);
    addPart(g, new THREE.TorusGeometry(0.45, 0.1, 8, 20), mats.jade, 0, 2.42, 0.05, castShadow);
    return g;
  },

  // 5. Land of Feathered Folk (羽民国): Sea-cliff timber hall + tall-headed winged feathered inhabitant
  'feathered-folk': (mats, castShadow) => {
    const g = new THREE.Group();
    const crag = createMountainCrag(mats.darkSlate, 1.15, 0.72, castShadow, mats.jade);
    g.add(crag);

    // Elevated coastal hall
    addChinesePavilion(g, mats, castShadow, {
      y: 0.72,
      width: 1.18,
      depth: 0.96,
      wallHeight: 0.95,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.stone,
      pillarMat: mats.vermilion,
      roofRadius: 1.32,
      roofHeight: 0.56,
    });

    // Sculpted Feathered Folk figure ("其为人长头，身生羽") perched on front terrace
    const fig = new THREE.Group();
    fig.position.set(0, 0.72, 0.85);
    addPart(fig, new THREE.CylinderGeometry(0.14, 0.19, 0.65, 8), mats.ivoryFur, 0, 0.34, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.68, crownStyle: 'topknot' });
    head.scale.set(0.62, 0.88, 0.68); // Elongated head ("长头")
    head.position.set(0, 0.82, 0);
    fig.add(head);

    const wR = createSculptedWing(mats, mats.ivoryFur, mats.azurePlumage, 0.62, 0.3, castShadow, 4);
    wR.position.set(0.12, 0.56, -0.06);
    wR.rotation.z = 0.25;
    wR.userData.animRole = 'wingRight';
    fig.add(wR);

    const wL = createSculptedWing(mats, mats.ivoryFur, mats.azurePlumage, 0.62, 0.3, castShadow, 4);
    wL.scale.x = -1;
    wL.position.set(-0.12, 0.56, -0.06);
    wL.rotation.z = -0.25;
    wL.userData.animRole = 'wingLeft';
    fig.add(wL);

    g.add(fig);
    return g;
  },

  // 6. Fusang Tree (扶桑): Twin intertwined bronze-barked trunks, lush jade boughs, TEN suns (9 lower + 1 apex!)
  'fusang-tree': (mats, castShadow) => {
    const g = new THREE.Group();
    // Sea-rock root mound in Tang Valley
    g.add(createMountainCrag(mats.darkSlate, 1.12, 0.45, castShadow, mats.waterCrystal));

    // Twin intertwined gnarled mulberry trunks ("两树同根偶生，更相依倚")
    const trunk1 = [
      new THREE.Vector3(-0.32, 0.32, 0.12),
      new THREE.Vector3(-0.12, 1.15, -0.14),
      new THREE.Vector3(0.16, 1.98, 0.12),
      new THREE.Vector3(-0.08, 2.85, 0.0),
      new THREE.Vector3(0, 3.65, 0),
    ];
    const trunk2 = [
      new THREE.Vector3(0.32, 0.32, -0.12),
      new THREE.Vector3(0.14, 1.12, 0.16),
      new THREE.Vector3(-0.18, 1.92, -0.12),
      new THREE.Vector3(0.12, 2.7, 0.04),
    ];
    addPart(g, createTaperedTubeGeometry(trunk1, (t) => 0.28 * (1 - t * 0.68), 18, 8), mats.bronze, 0, 0, 0, castShadow);
    addPart(g, createTaperedTubeGeometry(trunk2, (t) => 0.24 * (1 - t * 0.65), 16, 8), mats.bark, 0, 0, 0, castShadow);

    // 9 spreading lower branches holding 9 suns + foliage clusters ("九日居下枝")
    const sunGeo = new THREE.SphereGeometry(0.18, 10, 10);
    const haloGeo = new THREE.TorusGeometry(0.24, 0.025, 6, 16);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const tierY = 1.95 + (i % 3) * 0.42;
      const reach = 1.05 + (i % 2) * 0.26;
      const tipX = Math.cos(a) * reach;
      const tipZ = Math.sin(a) * reach;
      const bPts = [
        new THREE.Vector3(0, tierY - 0.18, 0),
        new THREE.Vector3(tipX * 0.55, tierY + 0.12, tipZ * 0.55),
        new THREE.Vector3(tipX, tierY + 0.08, tipZ),
      ];
      addPart(g, createTaperedTubeGeometry(bPts, (t) => 0.1 * (1 - t * 0.65), 8, 6), mats.bronze, 0, 0, 0, castShadow);

      // Jade mulberry leaf cluster
      const leaf = addPart(g, new THREE.DodecahedronGeometry(0.36, 1), mats.foliage, tipX * 0.88, tierY + 0.04, tipZ * 0.88, castShadow);
      leaf.scale.set(1.25, 0.55, 1.15);

      // Solar orb resting on lower bough
      const sun = addPart(g, sunGeo, mats.sunGlow, tipX, tierY + 0.28, tipZ, false);
      sun.userData.trait = 'sunOrb';
      sun.userData.animRole = 'bob';
    }

    // 10th Sun blazing atop the highest crown branch ("一日居上枝")
    const topCanopy = addPart(g, new THREE.DodecahedronGeometry(0.55, 1), mats.jade, 0, 3.42, 0, castShadow);
    topCanopy.scale.set(1.3, 0.55, 1.3);
    const apexSun = addPart(g, new THREE.SphereGeometry(0.27, 12, 12), mats.sunGlow, 0, 4.02, 0, false);
    apexSun.userData.trait = 'sunOrb';
    apexSun.userData.animRole = 'bob';
    const apexHalo = addPart(g, haloGeo, mats.gold, 0, 4.02, 0, false);
    apexHalo.scale.setScalar(1.55);
    apexHalo.userData.animRole = 'spinSlow';
    return g;
  },

  // 7. Penglai Isle (蓬莱仙岛): Precipitous jade sea-stack cliff crowned with gold-and-silver hexagonal immortal palace
  'penglai-isle': (mats, castShadow) => {
    const g = new THREE.Group();
    // Precipitous sea-stack crag with swirling sea foam ring
    g.add(createMountainCrag(mats.jade, 1.2, 1.05, castShadow, mats.darkSlate));
    const foam = addPart(g, new THREE.TorusGeometry(1.18, 0.07, 6, 24), mats.marble, 0, 0.14, 0, false);
    foam.rotation.x = Math.PI / 2;

    // Lower silver-and-marble hexagonal pavilion
    addChinesePavilion(g, mats, castShadow, {
      y: 1.02,
      width: 1.18,
      depth: 1.18,
      wallHeight: 0.92,
      sides: 6,
      roofMat: mats.roofJade,
      wallMat: mats.silver,
      pillarMat: mats.vermilion,
      roofRadius: 1.38,
      roofHeight: 0.56,
    });

    // Upper golden palace chamber ("金银为宫阙")
    addChinesePavilion(g, mats, castShadow, {
      y: 2.38,
      width: 0.78,
      depth: 0.78,
      wallHeight: 0.68,
      sides: 6,
      roofMat: mats.roofGold,
      wallMat: mats.vermilion,
      pillarMat: mats.gold,
      roofRadius: 0.98,
      roofHeight: 0.52,
    });

    // Immortal spire & cloud ring
    addPart(g, new THREE.CylinderGeometry(0.03, 0.08, 0.48, 8), mats.gold, 0, 3.74, 0, castShadow);
    const cloudRing = addPart(g, new THREE.TorusGeometry(1.15, 0.08, 6, 22), mats.marble, 0, 1.25, 0, false);
    cloudRing.rotation.x = Math.PI / 2;
    cloudRing.rotation.y = 0.2;
    cloudRing.userData.animRole = 'spinSlow';
    return g;
  },

  // 8. Country of Gentlemen (君子国): Classical cedar-and-jade hall flanked by TWO docile striped tigers + dawn Xunhua blossoms
  'country-of-gentlemen': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.22, 1.36, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);

    // Harmonious scholar's pavilion
    addChinesePavilion(g, mats, castShadow, {
      y: 0.34,
      width: 1.26,
      depth: 1.0,
      wallHeight: 1.05,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 1.42,
      roofHeight: 0.62,
    });

    // TWO docile striped tigers seated calmly on either side ("使二大虎在旁")
    for (const side of [-1, 1]) {
      const tiger = new THREE.Group();
      const body = createQuadrupedBody(mats, mats.tigerFur, mats.ivoryFur, castShadow, {
        length: 0.74,
        width: 0.3,
        height: 0.44,
        legRadius: 0.055,
      });
      tiger.add(body.group);
      // Tiger head
      const h = addPart(tiger, new THREE.SphereGeometry(0.14, 8, 8), mats.tigerFur, 0, body.neckAnchor.y + 0.06, body.neckAnchor.z + 0.1, castShadow);
      h.scale.set(1.05, 0.92, 1.15);
      addPart(tiger, new THREE.SphereGeometry(0.08, 7, 6), mats.ivoryFur, 0, body.neckAnchor.y + 0.02, body.neckAnchor.z + 0.2, castShadow);
      for (const es of [-1, 1]) {
        addPart(tiger, new THREE.ConeGeometry(0.04, 0.08, 5), mats.tigerFur, es * 0.09, body.neckAnchor.y + 0.17, body.neckAnchor.z + 0.07, castShadow);
      }
      // Curving tail
      const tPts = [
        body.tailAnchor,
        new THREE.Vector3(0, body.tailAnchor.y + 0.08, body.tailAnchor.z - 0.2),
        new THREE.Vector3(side * 0.12, body.tailAnchor.y + 0.24, body.tailAnchor.z - 0.28),
      ];
      addPart(tiger, createTaperedTubeGeometry(tPts, (t) => 0.035 * (1 - t * 0.4), 8, 5), mats.tigerFur, 0, 0, 0, castShadow);

      tiger.position.set(side * 0.78, 0.34, 0.74);
      tiger.rotation.y = side * -0.25;
      tiger.userData.trait = 'gentlemanTiger';
      g.add(tiger);
    }

    // Fragrant dawn Xunhua blossoms rooted on the terrace ("有薰华草")
    for (const bx of [-0.92, 0.92]) {
      addPart(g, new THREE.CylinderGeometry(0.035, 0.045, 0.28, 6), mats.foliage, bx, 0.44, -0.58, castShadow);
      addPart(g, new THREE.SphereGeometry(0.16, 8, 6), mats.foliage, bx, 0.42, -0.58, castShadow).scale.set(1.2, 0.5, 1.2);
      addPart(g, new THREE.SphereGeometry(0.14, 8, 6), mats.blossom, bx, 0.6, -0.58, castShadow);
    }
    return g;
  },

  // 9. Mount Zhong (钟山): Steep snow-dusted azurite crag + bell-shaped obsidian & bronze beacon cairn
  'mount-zhong': (mats, castShadow) => {
    const g = new THREE.Group();
    // Bell-shaped dark azurite cliff peak
    addPart(g, new THREE.CylinderGeometry(0.86, 1.38, 0.95, 7), mats.darkSlate, 0, 0.48, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.54, 0.88, 1.05, 7), mats.obsidian, 0, 1.42, 0, castShadow);
    // Snow-dusted crag shoulders
    addPart(g, new THREE.ConeGeometry(0.45, 0.85, 6), mats.snowWhite, -0.68, 1.05, 0.25, castShadow);
    addPart(g, new THREE.ConeGeometry(0.42, 0.78, 6), mats.snowWhite, 0.65, 0.98, -0.28, castShadow);

    // Ancient bronze bell-tower shrine & solar flame beacon
    addPart(g, new THREE.CylinderGeometry(0.38, 0.5, 0.78, 8), mats.bronze, 0, 2.3, 0, castShadow);
    addPart(g, createPagodaRoofGeometry(6, 0.76, 0.38, 0.25), mats.roofSlate, 0, 2.66, 0, castShadow);
    const coil = addPart(g, new THREE.TorusGeometry(0.82, 0.08, 8, 24), mats.crimsonScale, 0, 2.15, 0, castShadow);
    coil.rotation.x = Math.PI * 0.24;
    coil.userData.animRole = 'spinSlow';
    const orb = addPart(g, new THREE.SphereGeometry(0.3, 12, 12), mats.sunGlow, 0, 3.36, 0, false);
    orb.userData.animRole = 'bob';
    return g;
  },

  // 10. Mount Youdu (幽都之山): Pitch-black obsidian underworld gateway, twin horned dark-stone steles, black-water spring
  'mount-youdu': (mats, castShadow) => {
    const g = new THREE.Group();
    // Black-water pool base ("黑水出焉")
    addPart(g, new THREE.CylinderGeometry(1.18, 1.32, 0.24, 10), mats.obsidian, 0, 0.12, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.92, 0.92, 0.26, 12), mats.indigoScale, 0, 0.13, 0, false);

    // Jagged obsidian crags flanking the underworld threshold
    const cragL = addPart(g, new THREE.ConeGeometry(0.62, 2.4, 5), mats.obsidian, -0.74, 1.22, -0.1, castShadow);
    cragL.rotation.z = 0.14;
    const cragR = addPart(g, new THREE.ConeGeometry(0.62, 2.3, 5), mats.obsidian, 0.74, 1.18, -0.1, castShadow);
    cragR.rotation.z = -0.14;

    // Horned underworld portal lintel (evoking Earth Lord Tubo)
    addPart(g, new THREE.BoxGeometry(1.62, 0.24, 0.28), mats.darkSlate, 0, 2.18, 0, castShadow);
    for (const side of [-1, 1]) {
      const hornPts = [
        new THREE.Vector3(side * 0.62, 2.28, 0),
        new THREE.Vector3(side * 0.92, 2.68, 0.08),
        new THREE.Vector3(side * 0.72, 3.18, 0.14),
      ];
      addPart(g, createTaperedTubeGeometry(hornPts, (t) => 0.12 * (1 - t * 0.72), 10, 7), mats.obsidian, 0, 0, 0, castShadow);
    }

    // Eerie dark-jade soul lantern suspended inside portal
    const orb = addPart(g, new THREE.OctahedronGeometry(0.24, 0), mats.jadeLight, 0, 1.42, 0, false);
    orb.userData.animRole = 'bob';
    return g;
  },

  // 11. Mount Taishi (太室之山): 3-tier Songshan central ritual altar, bronze gnomon sundial, giant jade bi-disc, cypresses
  'mount-taishi': (mats, castShadow) => {
    const g = new THREE.Group();
    // Three concentric square imperial earth terraces
    addPart(g, new THREE.BoxGeometry(2.15, 0.3, 2.15), mats.stone, 0, 0.15, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.62, 0.3, 1.62), mats.marble, 0, 0.45, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.12, 0.28, 1.12), mats.stone, 0, 0.74, 0, castShadow);

    // Bronze carved cradle supporting monumental Heaven Bi-Disc
    addPart(g, new THREE.CylinderGeometry(0.42, 0.54, 0.56, 8), mats.bronze, 0, 1.16, 0, castShadow);
    const biDisc = addPart(g, new THREE.TorusGeometry(0.76, 0.2, 12, 32), mats.jade, 0, 2.25, 0, castShadow);
    biDisc.rotation.y = Math.PI / 8;
    const sunCore = addPart(g, new THREE.SphereGeometry(0.22, 10, 10), mats.gold, 0, 2.25, 0, castShadow);
    sunCore.userData.animRole = 'bob';

    // Four sacred Songshan cypress trees at the altar corners
    for (const sx of [-0.82, 0.82]) {
      for (const sz of [-0.82, 0.82]) {
        addPart(g, new THREE.CylinderGeometry(0.04, 0.06, 0.4, 6), mats.bark, sx, 0.5, sz, castShadow);
        addPart(g, new THREE.ConeGeometry(0.18, 0.55, 7), mats.foliage, sx, 0.88, sz, castShadow);
      }
    }
    return g;
  },

  // 12. Denglin Grove (邓林): Gnarled ancient peach tree grown from Kua Fu's staff, bursting with blossoms & ripe peaches
  'denglin-grove': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.08, 1.24, 0.3, 8), mats.stone, 0, 0.15, 0, castShadow);

    // Gnarled curving peach trunk (still encircled by Kua Fu's bronze staff ferrule at its base!)
    const trunkPts = [
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(-0.18, 0.95, 0.08),
      new THREE.Vector3(0.12, 1.68, -0.06),
      new THREE.Vector3(0, 2.28, 0),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.26 * (1 - t * 0.55), 14, 8), mats.bark, 0, 0, 0, castShadow);
    addPart(g, new THREE.TorusGeometry(0.26, 0.045, 6, 16), mats.bronze, -0.04, 0.45, 0.02, castShadow).rotation.x = Math.PI / 2;

    // 5 arching peach boughs + lush pink blossom canopies + golden-blush peaches
    const canopySpecs: Array<[number, number, number, number]> = [
      [-0.78, 2.15, 0.32, 0.62],
      [0.82, 2.25, -0.22, 0.58],
      [0.12, 2.75, 0.1, 0.68],
      [-0.45, 2.48, -0.58, 0.52],
      [0.48, 2.38, 0.55, 0.52],
    ];
    for (const [cx, cy, cz, r] of canopySpecs) {
      const bPts = [
        new THREE.Vector3(0, 1.65, 0),
        new THREE.Vector3(cx * 0.55, (1.65 + cy) * 0.5 + 0.1, cz * 0.55),
        new THREE.Vector3(cx, cy - 0.1, cz),
      ];
      addPart(g, createTaperedTubeGeometry(bPts, (t) => 0.09 * (1 - t * 0.6), 8, 5), mats.bark, 0, 0, 0, castShadow);
      const puff = addPart(g, new THREE.DodecahedronGeometry(r, 1), mats.blossom, cx, cy, cz, castShadow);
      puff.scale.set(1.22, 0.68, 1.12);
      // Hanging ripe immortal peach
      addPart(g, new THREE.SphereGeometry(0.11, 8, 8), mats.goldBlossom, cx * 0.92, cy - 0.3, cz * 0.92, castShadow);
    }
    return g;
  },

  // 13. Mount Gumi (姑媱之山): Jade shrine ringed by paired green leaves & luminous golden-yellow Yao herb flowers
  'mount-gumi': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.15, 0.65, castShadow, mats.marble));

    // Delicate jade memorial shrine to Emperor Yan's daughter Yaoji
    addChinesePavilion(g, mats, castShadow, {
      y: 0.65,
      width: 0.88,
      depth: 0.88,
      wallHeight: 0.85,
      sides: 6,
      roofMat: mats.roofGold,
      wallMat: mats.marble,
      pillarMat: mats.jadeLight,
      roofRadius: 1.04,
      roofHeight: 0.48,
    });

    // Ring of Yao herb stems with paired overlapping green leaves & golden blossoms ("其叶胥成，其华黄")
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const sx = Math.cos(a) * 0.92;
      const sz = Math.sin(a) * 0.92;
      const stemPts = [
        new THREE.Vector3(sx * 0.72, 0.52, sz * 0.72),
        new THREE.Vector3(sx, 1.05, sz),
        new THREE.Vector3(sx * 1.12, 1.48, sz * 1.12),
      ];
      addPart(g, createTaperedTubeGeometry(stemPts, (t) => 0.04 * (1 - t * 0.5), 8, 5), mats.foliage, 0, 0, 0, castShadow);
      // Paired leaves
      for (const side of [-1, 1]) {
        const leaf = addPart(g, new THREE.SphereGeometry(0.16, 7, 6), mats.foliage, sx + side * 0.12, 1.02, sz, castShadow);
        leaf.scale.set(1.4, 0.25, 0.75);
      }
      // Golden Yao blossom
      addPart(g, new THREE.OctahedronGeometry(0.15, 0), mats.goldBlossom, sx * 1.12, 1.54, sz * 1.12, false).userData.animRole = 'bob';
    }
    return g;
  },

  // 14. Ruomu Tree (若木): Western sunset tree with crimson trunk, green leaves, glowing crimson blossoms ("赤树，青叶赤华")
  'ruomu-tree': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 0.95, 0.36, castShadow, mats.crimson));
    const trunkPts = [
      new THREE.Vector3(0, 0.28, 0),
      new THREE.Vector3(0.16, 1.05, -0.08),
      new THREE.Vector3(-0.1, 1.85, 0.08),
      new THREE.Vector3(0, 2.55, 0),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.24 * (1 - t * 0.55), 14, 8), mats.redBark, 0, 0, 0, castShadow);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const rx = Math.cos(a) * 0.88;
      const rz = Math.sin(a) * 0.88;
      const ry = 2.0 + (i % 2) * 0.45;
      addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(0, 1.75, 0), new THREE.Vector3(rx, ry, rz)],
          (t) => 0.09 * (1 - t * 0.6),
          6,
          5,
        ),
        mats.redBark,
        0,
        0,
        0,
        castShadow,
      );
      const leaf = addPart(g, new THREE.DodecahedronGeometry(0.42, 1), mats.foliage, rx, ry + 0.06, rz, castShadow);
      leaf.scale.set(1.2, 0.55, 1.15);
      // Glowing sunset red blossoms ("赤华")
      addPart(g, new THREE.SphereGeometry(0.14, 8, 8), mats.crimsonBlossom, rx * 1.1, ry + 0.24, rz * 1.1, false).userData.animRole = 'bob';
    }
    const crown = addPart(g, new THREE.DodecahedronGeometry(0.55, 1), mats.foliage, 0, 2.86, 0, castShadow);
    crown.scale.set(1.3, 0.58, 1.3);
    addPart(g, new THREE.SphereGeometry(0.22, 10, 10), mats.crimsonBlossom, 0, 3.24, 0, false).userData.animRole = 'bob';
    return g;
  },

  // 15. Jianmu Tree (建木): Tall branchless purple trunk, 9 coiled roots below, 9 curving boughs above, green leaves & yellow fruit
  'jianmu-tree': (mats, castShadow) => {
    const g = new THREE.Group();
    // 9 coiled roots ("下有九枸")
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const rPts = [
        new THREE.Vector3(Math.cos(a) * 0.16, 0.55, Math.sin(a) * 0.16),
        new THREE.Vector3(Math.cos(a + 0.25) * 0.62, 0.24, Math.sin(a + 0.25) * 0.62),
        new THREE.Vector3(Math.cos(a + 0.45) * 1.05, 0.06, Math.sin(a + 0.45) * 1.05),
      ];
      const rootMesh = addPart(g, createTaperedTubeGeometry(rPts, (t) => 0.1 * (1 - t * 0.6), 8, 5), mats.purpleBark, 0, 0, 0, castShadow);
      rootMesh.userData.trait = 'jianmuRoot';
    }

    // Straight branchless hundred-ren purple trunk ("紫茎...百仞无枝")
    addPart(g, new THREE.CylinderGeometry(0.17, 0.24, 2.85, 10), mats.purpleBark, 0, 1.65, 0, castShadow);

    // 9 curving crown boughs ("有九欘") with green leaves & yellow fruit ("青叶...黄实")
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const bPts = [
        new THREE.Vector3(0, 2.95, 0),
        new THREE.Vector3(Math.cos(a) * 0.68, 3.25, Math.sin(a) * 0.68),
        new THREE.Vector3(Math.cos(a + 0.2) * 1.02, 3.02, Math.sin(a + 0.2) * 1.02),
      ];
      const bough = addPart(g, createTaperedTubeGeometry(bPts, (t) => 0.08 * (1 - t * 0.65), 8, 5), mats.purpleBark, 0, 0, 0, castShadow);
      bough.userData.trait = 'jianmuBough';
      const tipX = Math.cos(a + 0.2) * 1.02;
      const tipZ = Math.sin(a + 0.2) * 1.02;
      addPart(g, new THREE.SphereGeometry(0.24, 7, 6), mats.foliage, tipX, 3.12, tipZ, castShadow).scale.set(1.2, 0.55, 1.2);
      addPart(g, new THREE.SphereGeometry(0.09, 7, 7), mats.goldBlossom, tipX, 2.88, tipZ, castShadow);
    }
    return g;
  },

  // 16. Land of Immortals (不死民): Evergreen courtyard pavilion beside glowing Red Spring & Sweet Tree
  'land-of-immortals': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.3, 0.3, 8), mats.stone, 0, 0.15, 0, castShadow);
    // Glowing crimson Spring of Immortality ("赤泉")
    addPart(g, new THREE.CylinderGeometry(0.45, 0.5, 0.18, 12), mats.marble, -0.58, 0.34, 0.55, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.36, 0.36, 0.2, 12), mats.crimsonBlossom, -0.58, 0.35, 0.55, false);

    // Serene immortal courtyard hall
    addChinesePavilion(g, mats, castShadow, {
      y: 0.3,
      width: 1.08,
      depth: 0.92,
      wallHeight: 0.96,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 1.24,
      roofHeight: 0.52,
    });

    // Sweet Tree ("甘木") beside pavilion
    addPart(g, new THREE.CylinderGeometry(0.07, 0.11, 1.25, 7), mats.bark, 0.78, 0.9, 0.45, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.42, 1), mats.foliage, 0.78, 1.62, 0.45, castShadow).scale.set(1.1, 0.72, 1.1);
    addPart(g, new THREE.SphereGeometry(0.09, 7, 7), mats.goldBlossom, 0.96, 1.48, 0.65, castShadow);
    return g;
  },

  // 17. Three-Headed Country (三首国): Watch pavilion + sculpted single-body THREE-HEADED guardian ("一身三首")
  'three-headed-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.12, 1.26, 0.3, 8), mats.stone, 0, 0.15, 0, castShadow);

    addChinesePavilion(g, mats, castShadow, {
      y: 0.3,
      width: 1.05,
      depth: 0.85,
      wallHeight: 0.92,
      sides: 4,
      roofMat: mats.roofSlate,
      wallMat: mats.stone,
      pillarMat: mats.vermilion,
      roofRadius: 1.18,
      roofHeight: 0.5,
    });

    // Sculpted single-body, three-headed inhabitant standing in front ("一身三首")
    const fig = new THREE.Group();
    fig.position.set(0, 0.3, 0.84);
    addPart(fig, new THREE.CylinderGeometry(0.22, 0.28, 0.88, 8), mats.jade, 0, 0.44, 0, castShadow);
    for (const [hx, hz, ry] of [
      [-0.24, 0.04, -0.35],
      [0, 0.08, 0],
      [0.24, 0.04, 0.35],
    ]) {
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.62, crownStyle: 'topknot' });
      head.position.set(hx, 1.04, hz);
      head.rotation.y = ry;
      head.userData.trait = 'threeHead';
      fig.add(head);
    }
    g.add(fig);
    return g;
  },

  // 18. One-Eyed Country (一目国): Northern frontier slate hall crowned with a monumental bronze SINGLE EYE emblem ("一目中其面")
  'one-eyed-country': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.12, 0.42, castShadow, mats.obsidian));
    addChinesePavilion(g, mats, castShadow, {
      y: 0.42,
      width: 1.12,
      depth: 0.94,
      wallHeight: 0.98,
      sides: 4,
      roofMat: mats.roofSlate,
      wallMat: mats.darkSlate,
      pillarMat: mats.bronze,
      roofRadius: 1.28,
      roofHeight: 0.52,
    });

    // Sculpted One-Eyed guardian figure ("一目中其面") in front
    const fig = new THREE.Group();
    fig.position.set(0, 0.42, 0.82);
    addPart(fig, new THREE.CylinderGeometry(0.18, 0.24, 0.78, 8), mats.darkSlate, 0, 0.4, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.78,
      singleEye: true,
      crownStyle: 'helmet',
    });
    head.position.set(0, 0.98, 0);
    fig.add(head);
    g.add(fig);
    return g;
  },
};

/** Helper: swirling sea-crest wave base ring for oceanic creature sculptures */
function addSeaWaveRing(
  g: THREE.Group,
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
  radius = 1.42,
) {
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.2;
    const wavePts = [
      new THREE.Vector3(Math.cos(a) * radius, 0.06, Math.sin(a) * radius),
      new THREE.Vector3(Math.cos(a + 0.18) * (radius * 0.72), 0.46, Math.sin(a + 0.18) * (radius * 0.72)),
      new THREE.Vector3(Math.cos(a + 0.3) * (radius * 0.48), 0.28, Math.sin(a + 0.3) * (radius * 0.48)),
    ];
    addPart(g, createTaperedTubeGeometry(wavePts, (t) => 0.18 * (1 - t * 0.55), 8, 6), mats.waterCrystal, 0, 0, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.085, 6, 5), mats.snowWhite, Math.cos(a + 0.3) * (radius * 0.48), 0.3, Math.sin(a + 0.3) * (radius * 0.48), false);
  }
}

/**
 * Builds rich sculptural sea-realm / inland-sea / oceanic-creature 3D markers
 * tailored to all 18 sea entities across Sacred Waters and Eighteen Scrolls.
 */
export function buildSeaSculpture(
  entity: ShanHaiEntity,
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
): THREE.Group {
  const g = new THREE.Group();

  if (entity.id === 'shifting-sands') {
    // Sculpted wind-carved crescent desert dunes ("流沙")
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.3;
      const dunePts = [
        new THREE.Vector3(Math.cos(a) * -1.25, 0.06, Math.sin(a) * -1.25 + i * 0.25),
        new THREE.Vector3(Math.cos(a) * 0.1, 0.56 + i * 0.14, Math.sin(a) * 0.1),
        new THREE.Vector3(Math.cos(a) * 1.25, 0.06, Math.sin(a) * 1.25 - i * 0.2),
      ];
      addPart(g, createTaperedTubeGeometry(dunePts, (t) => 0.44 * Math.sin(t * Math.PI) + 0.06, 14, 7, { squashY: 0.6 }), mats.sandGold, 0, 0, 0, castShadow);
    }
    return g;
  }

  if (entity.id === 'great-abyss') {
    // Bottomless concentric swirling obsidian-teal whirlpool vortex ("大壑")
    for (let i = 0; i < 3; i++) {
      const r = 1.5 - i * 0.42;
      const vortex = addPart(
        g,
        new THREE.TorusGeometry(r, 0.095 - i * 0.014, 8, 28),
        i === 0 ? mats.waterCrystal : i === 1 ? mats.indigoScale : mats.obsidian,
        0,
        0.16 - i * 0.04,
        0,
        false,
      );
      vortex.rotation.x = Math.PI / 2;
      vortex.userData.animRole = 'spinSlow';
    }
    // Shaohao's ancient discarded jade zither stele
    addPart(g, new THREE.BoxGeometry(0.36, 0.92, 0.14), mats.jade, 0, 0.56, 0, castShadow);
    return g;
  }

  if (entity.id === 'youze-marsh') {
    // Bubbling jade-salt spring caldera ("其源浑浑泡泡")
    addPart(g, new THREE.TorusGeometry(1.18, 0.16, 8, 24), mats.jadeLight, 0, 0.16, 0, false).rotation.x = Math.PI / 2;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const bubble = addPart(g, new THREE.SphereGeometry(0.18 + (i % 2) * 0.08, 8, 8), mats.waterCrystal, Math.cos(a) * 0.52, 0.28 + (i % 3) * 0.14, Math.sin(a) * 0.52, false);
      bubble.userData.animRole = 'bob';
    }
    return g;
  }

  // 1. Hujiao (虎蛟): Tiger-striped fish torso & coiling serpent tail ("鱼身而蛇尾")
  if (entity.id === 'hujiao') {
    addSeaWaveRing(g, mats, castShadow, 1.32);
    const body = addPart(g, new THREE.SphereGeometry(0.42, 10, 8), mats.tigerFur, 0, 0.72, 0.22, castShadow);
    body.scale.set(0.75, 0.85, 1.65);
    for (const side of [-1, 1]) {
      const fin = addPart(g, new THREE.ConeGeometry(0.14, 0.42, 5), mats.gold, side * 0.38, 0.68, 0.34, castShadow);
      fin.rotation.z = -side * 1.1;
      fin.scale.set(0.5, 1, 1.2);
    }
    const tailPts = [
      new THREE.Vector3(0, 0.68, -0.36),
      new THREE.Vector3(-0.34, 0.92, -0.82),
      new THREE.Vector3(0.24, 1.24, -1.16),
      new THREE.Vector3(0, 1.48, -1.36),
    ];
    addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.16 * (1 - t * 0.75), 14, 7), mats.crimsonScale, 0, 0, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.05, 6, 6), mats.eyeGold, 0.16, 0.84, 0.72, false);
    addPart(g, new THREE.SphereGeometry(0.05, 6, 6), mats.eyeGold, -0.16, 0.84, 0.72, false);
    return g;
  }

  // 2. Chiru (赤鱬): Crimson fish bearing a calm human face ("状如鱼而人面")
  if (entity.id === 'chiru') {
    addSeaWaveRing(g, mats, castShadow, 1.28);
    const bodyPts = [
      new THREE.Vector3(0, 1.18, 0.42),
      new THREE.Vector3(0, 0.86, 0.02),
      new THREE.Vector3(0.16, 0.56, -0.52),
      new THREE.Vector3(0.32, 0.42, -0.96),
    ];
    addPart(g, createTaperedTubeGeometry(bodyPts, (t) => 0.3 * Math.sin(t * Math.PI * 0.85 + 0.25), 14, 8), mats.crimsonScale, 0, 0, 0, castShadow);
    addPart(g, new THREE.ConeGeometry(0.22, 0.44, 5), mats.gold, 0.32, 0.44, -1.08, castShadow).rotation.x = Math.PI / 2;
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, crownStyle: 'topknot' });
    head.position.set(0, 1.28, 0.54);
    g.add(head);
    return g;
  }

  // 3. Zhubieyu (珠蟞鱼): Domed jade turtle-disc with eyes, 6 bronze flippers & pearls ("六足有珠")
  if (entity.id === 'zhubieyu') {
    addSeaWaveRing(g, mats, castShadow, 1.36);
    const disc = addPart(g, new THREE.SphereGeometry(0.68, 12, 8), mats.jade, 0, 0.58, 0, castShadow);
    disc.scale.set(1.05, 0.42, 1.22);
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1;
      const zOff = (1 - (i % 3)) * 0.44;
      const foot = addPart(g, new THREE.CylinderGeometry(0.06, 0.08, 0.42, 6), mats.bronze, side * 0.64, 0.42, zOff, castShadow);
      foot.rotation.z = side * 0.85;
      foot.userData.trait = 'zhubieFoot';
    }
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.055, 7, 6), mats.eyeGold, side * 0.22, 0.74, 0.64, false);
    }
    const pearl = addPart(g, new THREE.SphereGeometry(0.18, 10, 10), mats.snowWhite, 0, 1.04, 0.05, false);
    pearl.userData.animRole = 'bob';
    return g;
  }

  // 4. Longyu (龙鱼): Dragon-scaled carp surging through western waves with celestial saddle ("龙鱼陵居...如鲤")
  if (entity.id === 'longyu') {
    addSeaWaveRing(g, mats, castShadow, 1.38);
    const fishPts = [
      new THREE.Vector3(0, 0.42, -0.92),
      new THREE.Vector3(0, 0.82, -0.22),
      new THREE.Vector3(0, 1.06, 0.45),
    ];
    addPart(g, createTaperedTubeGeometry(fishPts, (t) => 0.34 * Math.sin(t * Math.PI * 0.8 + 0.25), 14, 8, { ridgeAmp: 0.25 }), mats.emeraldScale, 0, 0, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(0.38, 0.14, 0.42), mats.gold, 0, 1.08, 0.02, castShadow);
    const dHead = createDragonSerpentHead(mats, mats.emeraldScale, castShadow, { scale: 0.74, horned: true, whiskers: true });
    dHead.position.set(0, 1.12, 0.62);
    g.add(dHead);
    return g;
  }

  // 5. Diguo Merfolk (氐人国): Human torso & arms with footless fish tail rising above waves ("人面而鱼身，无足")
  if (entity.id === 'diguo-merfolk') {
    addSeaWaveRing(g, mats, castShadow, 1.32);
    const tailPts = [
      new THREE.Vector3(0, 0.22, -0.68),
      new THREE.Vector3(0.14, 0.54, -0.18),
      new THREE.Vector3(0, 1.04, 0.04),
    ];
    addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.14 + t * 0.14, 12, 7), mats.emeraldScale, 0, 0, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.19, 0.22, 0.56, 8), mats.skin, 0, 1.32, 0.04, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, createTaperedTubeGeometry([new THREE.Vector3(side * 0.2, 1.5, 0.04), new THREE.Vector3(side * 0.42, 1.92, 0.14)], () => 0.065, 6, 6), mats.skin, 0, 0, 0, castShadow);
    }
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.74, crownStyle: 'topknot' });
    head.position.set(0, 1.78, 0.06);
    g.add(head);
    return g;
  }

  // 6. Bingyi (冰夷): Human-faced River God standing astride twin coiling dragons ("冰夷人面，乘两龙")
  if (entity.id === 'bingyi') {
    addSeaWaveRing(g, mats, castShadow, 1.48);
    for (const side of [-1, 1]) {
      const pts = [
        new THREE.Vector3(side * 0.42, 0.28, -0.78),
        new THREE.Vector3(side * 0.62, 0.68, 0),
        new THREE.Vector3(side * 0.52, 1.06, 0.76),
      ];
      addPart(g, createTaperedTubeGeometry(pts, (t) => 0.12 * (0.7 + Math.sin(t * Math.PI) * 0.4), 12, 7), mats.waterCrystal, 0, 0, 0, castShadow);
      const dHead = createDragonSerpentHead(mats, mats.waterCrystal, castShadow, { scale: 0.52, horned: true, whiskers: true });
      dHead.position.set(side * 0.52, 1.12, 0.84);
      g.add(dHead);
    }
    addPart(g, new THREE.CylinderGeometry(0.22, 0.34, 0.86, 8), mats.jade, 0, 1.06, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.82, crownStyle: 'topknot', beard: true });
    head.position.set(0, 1.72, 0.04);
    g.add(head);
    return g;
  }

  // 7. Lingyu Merfolk (陵鱼): Human-faced, four-limbed fish spirit arching over surf ("人面，手足，鱼身")
  if (entity.id === 'lingyu-merfolk') {
    addSeaWaveRing(g, mats, castShadow, 1.36);
    const bodyPts = [
      new THREE.Vector3(0, 0.44, -0.68),
      new THREE.Vector3(0, 0.88, 0),
      new THREE.Vector3(0, 1.24, 0.38),
    ];
    addPart(g, createTaperedTubeGeometry(bodyPts, (t) => 0.26 * Math.sin(t * Math.PI * 0.85 + 0.22), 12, 8), mats.waterCrystal, 0, 0, 0, castShadow);
    // Four articulated hands and feet ("手足")
    for (const side of [-1, 1]) {
      addPart(g, createTaperedTubeGeometry([new THREE.Vector3(side * 0.22, 1.06, 0.24), new THREE.Vector3(side * 0.44, 0.96, 0.44)], () => 0.055, 6, 5), mats.skin, 0, 0, 0, castShadow);
      addPart(g, createTaperedTubeGeometry([new THREE.Vector3(side * 0.22, 0.68, -0.32), new THREE.Vector3(side * 0.38, 0.44, -0.44)], () => 0.055, 6, 5), mats.skin, 0, 0, 0, castShadow);
    }
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.74, crownStyle: 'topknot' });
    head.position.set(0, 1.42, 0.44);
    g.add(head);
    return g;
  }

  // 8. Giant Sea Bream (大鯾): Leviathan bream breaching ringed white-foam swells
  if (entity.id === 'giant-sea-bream') {
    addSeaWaveRing(g, mats, castShadow, 1.48);
    const body = addPart(g, new THREE.SphereGeometry(0.62, 12, 10), mats.indigoScale, 0, 0.68, 0, castShadow);
    body.scale.set(0.62, 0.96, 1.85);
    // Gilded dorsal spines
    for (let i = 0; i < 5; i++) {
      const spine = addPart(g, new THREE.ConeGeometry(0.06, 0.36 - i * 0.03, 5), mats.gold, 0, 1.26 - i * 0.04, 0.42 - i * 0.26, castShadow);
      spine.rotation.x = -0.32;
    }
    const fluke = addPart(g, new THREE.ConeGeometry(0.32, 0.62, 5), mats.indigoScale, 0, 0.68, -1.24, castShadow);
    fluke.rotation.x = Math.PI / 2;
    fluke.scale.set(0.35, 1, 1.3);
    return g;
  }

  // 9. Giant Sea Crab (大蟹): Cinnabar-bronze crustacean titan with 2 pincers & 8 armored legs ("大蟹在海中")
  if (entity.id === 'giant-sea-crab') {
    addSeaWaveRing(g, mats, castShadow, 1.56);
    const shell = addPart(g, new THREE.SphereGeometry(0.74, 12, 8), mats.crimson, 0, 0.56, 0, castShadow);
    shell.scale.set(1.36, 0.46, 1.02);
    // Eight armored crab legs ("八足")
    for (let i = 0; i < 4; i++) {
      for (const side of [-1, 1]) {
        const z = -0.32 + i * 0.22;
        const pts = [
          new THREE.Vector3(side * 0.72, 0.52, z),
          new THREE.Vector3(side * 1.18, 0.68, z * 1.15),
          new THREE.Vector3(side * 1.36, 0.24, z * 1.25),
        ];
        const leg = addPart(g, createTaperedTubeGeometry(pts, (t) => 0.065 * (1 - t * 0.45), 8, 6), mats.bronze, 0, 0, 0, castShadow);
        leg.userData.trait = 'crabLeg';
      }
    }
    // Twin massive articulated pincers ("二螯")
    for (const side of [-1, 1]) {
      const armPts = [
        new THREE.Vector3(side * 0.58, 0.6, 0.52),
        new THREE.Vector3(side * 0.92, 0.94, 0.88),
      ];
      addPart(g, createTaperedTubeGeometry(armPts, () => 0.1, 7, 6), mats.crimson, 0, 0, 0, castShadow);
      const claw = addPart(g, new THREE.DodecahedronGeometry(0.24, 0), mats.gold, side * 0.96, 1.04, 0.96, castShadow);
      claw.scale.set(0.85, 0.85, 1.45);
      claw.userData.trait = 'crabClaw';
    }
    return g;
  }

  // 10. Luoyu (蠃鱼): Indigo flying fish spreading twin feathered bird wings above western waves ("鱼身而鸟翼")
  if (entity.id === 'luoyu') {
    addSeaWaveRing(g, mats, castShadow, 1.38);
    const body = addPart(g, new THREE.SphereGeometry(0.42, 10, 8), mats.indigoScale, 0, 0.84, 0.08, castShadow);
    body.scale.set(0.68, 0.82, 1.72);
    const fluke = addPart(g, new THREE.ConeGeometry(0.24, 0.48, 5), mats.azurePlumage, 0, 0.78, -0.88, castShadow);
    fluke.rotation.x = Math.PI / 2;
    const wR = createSculptedWing(mats, mats.azurePlumage, mats.gold, 0.96, 0.42, castShadow, 5);
    wR.position.set(0.22, 0.96, 0.14);
    wR.rotation.z = 0.28;
    wR.userData.animRole = 'wingRight';
    g.add(wR);
    const wL = createSculptedWing(mats, mats.azurePlumage, mats.gold, 0.96, 0.42, castShadow, 5);
    wL.scale.x = -1;
    wL.position.set(-0.22, 0.96, 0.14);
    wL.rotation.z = -0.28;
    wL.userData.animRole = 'wingLeft';
    g.add(wL);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.05, 6, 6), mats.eyeGold, side * 0.18, 0.94, 0.62, false);
    }
    return g;
  }

  // 11. Bohu Fish (薄鱼): Bronze-ochre sturgeon-carp with one central glowing eye ("如鳣鱼而一目")
  if (entity.id === 'bohu-fish') {
    addSeaWaveRing(g, mats, castShadow, 1.34);
    const bodyPts = [
      new THREE.Vector3(0, 0.48, -0.84),
      new THREE.Vector3(0, 0.84, -0.14),
      new THREE.Vector3(0, 0.98, 0.56),
    ];
    addPart(g, createTaperedTubeGeometry(bodyPts, (t) => 0.34 * Math.sin(t * Math.PI * 0.82 + 0.24), 14, 8, { ridgeAmp: 0.2 }), mats.ochreScale, 0, 0, 0, castShadow);
    const snout = addPart(g, new THREE.ConeGeometry(0.18, 0.42, 6), mats.bronze, 0, 0.94, 0.86, castShadow);
    snout.rotation.x = Math.PI / 2;
    const eye = addPart(g, new THREE.SphereGeometry(0.1, 9, 8), mats.eyeGold, 0, 1.14, 0.58, false);
    eye.userData.trait = 'bohuEye';
    addPart(g, new THREE.SphereGeometry(0.045, 6, 6), mats.eyeDark, 0, 1.14, 0.66, false);
    return g;
  }

  // 12. Renyu (人鱼): Four-legged giant salamander-fish arching above northern swells ("如䱱鱼，四足")
  if (entity.id === 'renyu') {
    addSeaWaveRing(g, mats, castShadow, 1.36);
    const bodyPts = [
      new THREE.Vector3(0, 0.44, -0.86),
      new THREE.Vector3(0, 0.78, -0.16),
      new THREE.Vector3(0, 0.94, 0.48),
    ];
    addPart(g, createTaperedTubeGeometry(bodyPts, (t) => 0.28 * Math.sin(t * Math.PI * 0.8 + 0.26), 14, 8, { squashY: 0.72 }), mats.emeraldScale, 0, 0, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.24, 9, 8), mats.emeraldScale, 0, 0.96, 0.68, castShadow).scale.set(1.2, 0.68, 1.1);
    for (const [sx, sz] of [
      [-1, 0.36],
      [1, 0.36],
      [-1, -0.36],
      [1, -0.36],
    ]) {
      const foot = addPart(
        g,
        createTaperedTubeGeometry([new THREE.Vector3(sx * 0.2, 0.74, sz), new THREE.Vector3(sx * 0.46, 0.42, sz + 0.1)], () => 0.065, 6, 5),
        mats.jadeLight,
        0,
        0,
        0,
        castShadow,
      );
      foot.userData.trait = 'renyuFoot';
    }
    return g;
  }

  // 13. Long-Armed Country (长臂国): Coastal mariner wading atop reef clutching two sea fish ("捕鱼水中，两手各操一鱼")
  if (entity.id === 'changbi-country') {
    addSeaWaveRing(g, mats, castShadow, 1.44);
    addPart(g, new THREE.CylinderGeometry(0.46, 0.62, 0.44, 7), mats.darkSlate, 0, 0.22, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.2, 0.28, 0.88, 8), mats.skinBronze, 0, 0.88, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.74, skinMat: mats.skinBronze, crownStyle: 'topknot' });
    head.position.set(0, 1.54, 0.04);
    g.add(head);
    for (const side of [-1, 1]) {
      const armPts = [
        new THREE.Vector3(side * 0.2, 1.24, 0),
        new THREE.Vector3(side * 0.78, 1.12, 0.14),
        new THREE.Vector3(side * 1.18, 0.42, 0.28),
      ];
      addPart(g, createTaperedTubeGeometry(armPts, () => 0.06, 10, 6), mats.skinBronze, 0, 0, 0, castShadow);
      const fish = addPart(g, new THREE.SphereGeometry(0.16, 8, 7), mats.crimsonScale, side * 1.2, 0.42, 0.34, castShadow);
      fish.scale.set(0.65, 0.75, 1.65);
      fish.userData.trait = 'changbiFish';
    }
    return g;
  }

  // 14. Lu Fish (鯥): Amphibious ox-fish with wing-ribs & serpent tail ("状如牛，蛇尾有翼")
  if (entity.id === 'lu-fish') {
    addSeaWaveRing(g, mats, castShadow, 1.38);
    const body = addPart(g, new THREE.SphereGeometry(0.46, 10, 8), mats.jade, 0, 0.72, 0.14, castShadow);
    body.scale.set(0.84, 0.88, 1.56);
    const tailPts = [
      new THREE.Vector3(0, 0.68, -0.44),
      new THREE.Vector3(-0.28, 0.88, -0.88),
      new THREE.Vector3(0.22, 1.18, -1.2),
    ];
    addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.15 * (1 - t * 0.72), 11, 7), mats.emeraldScale, 0, 0, 0, castShadow);
    for (const side of [-1, 1]) {
      const horn = addPart(g, new THREE.ConeGeometry(0.05, 0.26, 6), mats.ivoryHorn, side * 0.18, 1.06, 0.62, castShadow);
      horn.rotation.z = -side * 0.55;
      const w = createSculptedWing(mats, mats.azurePlumage, mats.gold, 0.72, 0.28, castShadow, 4);
      w.position.set(side * 0.34, 0.78, 0.1);
      w.rotation.z = side * 0.24;
      if (side < 0) w.scale.x = -1;
      w.userData.trait = 'luWing';
      w.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(w);
    }
    return g;
  }

  // 15. Ranyi Fish (冉遗之鱼): Six-footed fish with snake head & horse ears ("鱼身蛇首六足")
  if (entity.id === 'ranyi-fish') {
    addSeaWaveRing(g, mats, castShadow, 1.36);
    const bodyPts = [
      new THREE.Vector3(0, 0.52, -0.82),
      new THREE.Vector3(0, 0.84, -0.08),
      new THREE.Vector3(0, 1.06, 0.54),
    ];
    addPart(g, createTaperedTubeGeometry(bodyPts, (t) => 0.3 * Math.sin(t * Math.PI * 0.82 + 0.22), 14, 8), mats.emeraldScale, 0, 0, 0, castShadow);
    const sHead = createDragonSerpentHead(mats, mats.emeraldScale, castShadow, { scale: 0.66, horned: true });
    sHead.position.set(0, 1.14, 0.68);
    g.add(sHead);
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1;
      const zOff = (1 - (i % 3)) * 0.42;
      const foot = addPart(
        g,
        createTaperedTubeGeometry([new THREE.Vector3(side * 0.2, 0.72, zOff), new THREE.Vector3(side * 0.48, 0.38, zOff + 0.08)], () => 0.055, 6, 5),
        mats.jadeLight,
        0,
        0,
        0,
        castShadow,
      );
      foot.userData.trait = 'ranyiFoot';
    }
    return g;
  }

  // 16. Xiuxiu Fish (鰼鰼之鱼): Magpie fish fanning 10 scale-tipped wings ("状如鹊而十翼")
  if (entity.id === 'xiuxiu-fish') {
    addSeaWaveRing(g, mats, castShadow, 1.42);
    const body = addPart(g, new THREE.SphereGeometry(0.38, 10, 8), mats.indigoScale, 0, 0.84, 0.06, castShadow);
    body.scale.set(0.68, 0.82, 1.72);
    const beak = addPart(g, new THREE.ConeGeometry(0.06, 0.24, 6), mats.gold, 0, 0.9, 0.76, castShadow);
    beak.rotation.x = Math.PI / 2;
    for (let i = 0; i < 10; i++) {
      const side = i < 5 ? -1 : 1;
      const row = i % 5;
      const z = 0.34 - row * 0.18;
      const wing = addPart(
        g,
        new THREE.BoxGeometry(0.56, 0.045, 0.11),
        row % 2 === 0 ? mats.waterCrystal : mats.snowWhite,
        side * 0.46,
        0.88 + Math.sin(row * 0.7) * 0.08,
        z,
        castShadow,
      );
      wing.rotation.z = side * (0.28 - row * 0.05);
      wing.userData.trait = 'xiuxiuWing';
      addPart(g, new THREE.OctahedronGeometry(0.065, 0), mats.gold, side * 0.74, 0.94 + Math.sin(row * 0.7) * 0.08, z, false);
    }
    return g;
  }

  // 17. Hairy Folk Country (毛民国): Fleece-clad islander on basalt reef orbited by 4 birds ("使四鸟")
  if (entity.id === 'maomin-country') {
    addSeaWaveRing(g, mats, castShadow, 1.42);
    addPart(g, new THREE.CylinderGeometry(0.58, 0.76, 0.48, 7), mats.darkSlate, 0, 0.24, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.24, 0.32, 0.88, 8), mats.boarHide, 0, 0.92, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.74, skinMat: mats.skinBronze, crownStyle: 'disheveled' });
    head.position.set(0, 1.56, 0.04);
    g.add(head);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const bird = new THREE.Group();
      bird.position.set(Math.cos(a) * 0.95, 1.48 + (i % 2) * 0.24, Math.sin(a) * 0.95);
      addPart(bird, new THREE.SphereGeometry(0.11, 7, 6), mats.snowWhite, 0, 0, 0, castShadow).scale.set(0.8, 0.85, 1.4);
      addPart(bird, new THREE.BoxGeometry(0.36, 0.03, 0.1), mats.azurePlumage, 0, 0.04, 0, castShadow);
      bird.userData.trait = 'maominBird';
      bird.userData.animRole = 'bob';
      g.add(bird);
    }
    return g;
  }

  // 18. Three-Footed Tortoise (三足龟): Sacred hexagonal jade carapace standing on three clawed legs
  if (entity.id === 'sanzu-gui') {
    addSeaWaveRing(g, mats, castShadow, 1.38);
    const shell = addPart(g, new THREE.SphereGeometry(0.66, 6, 6), mats.tortoiseShell, 0, 0.72, 0, castShadow);
    shell.scale.set(1.06, 0.56, 1.24);
    addPart(g, new THREE.CylinderGeometry(0.68, 0.72, 0.14, 6), mats.jade, 0, 0.56, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.22, 8, 7), mats.jadeLight, 0, 0.72, 0.86, castShadow);
    for (const [lx, lz] of [
      [-0.56, 0.36],
      [0.56, 0.36],
      [0.0, -0.78],
    ]) {
      const leg = addPart(g, new THREE.CylinderGeometry(0.085, 0.11, 0.54, 6), mats.bronze, lx, 0.42, lz, castShadow);
      leg.userData.trait = 'sanzuGuiFoot';
    }
    return g;
  }

  // 19. Shuyu (儵鱼): Four-headed, six-footed, three-tailed crimson rooster-fish ("赤毛，三尾六足四首")
  if (entity.id === 'shuyu') {
    addSeaWaveRing(g, mats, castShadow, 1.42);
    const body = addPart(g, new THREE.SphereGeometry(0.42, 10, 8), mats.crimson, 0, 0.82, 0.04, castShadow);
    body.scale.set(0.84, 0.82, 1.48);
    // 4 crested heads
    for (let i = 0; i < 4; i++) {
      const a = ((i - 1.5) / 1.5) * 0.55;
      const head = addPart(g, new THREE.SphereGeometry(0.14, 7, 7), mats.crimson, Math.sin(a) * 0.44, 1.06 + (i % 2) * 0.1, 0.58, castShadow);
      head.userData.trait = 'shuyuHead';
      addPart(g, new THREE.ConeGeometry(0.04, 0.14, 5), mats.gold, Math.sin(a) * 0.44, 1.06 + (i % 2) * 0.1, 0.74, castShadow).rotation.x = Math.PI / 2;
    }
    // 6 paddling feet
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1;
      const zOff = (1 - (i % 3)) * 0.38;
      const foot = addPart(g, new THREE.CylinderGeometry(0.045, 0.06, 0.38, 6), mats.gold, side * 0.42, 0.54, zOff, castShadow);
      foot.rotation.z = side * 0.55;
      foot.userData.trait = 'shuyuFoot';
    }
    // 3 fanning crimson-gold tails
    for (let i = -1; i <= 1; i++) {
      const tail = addPart(g, new THREE.ConeGeometry(0.12, 0.62, 5), mats.goldPlumage, i * 0.28, 0.94, -0.78, castShadow);
      tail.rotation.x = -Math.PI * 0.42;
      tail.rotation.z = -i * 0.32;
      tail.userData.trait = 'shuyuTail';
    }
    return g;
  }

  // 20. Gege Fish (鮯鮯之鱼): Six-footed bird-tailed carp ("状如鲤，而六足鸟尾")
  if (entity.id === 'gege-fish') {
    addSeaWaveRing(g, mats, castShadow, 1.38);
    const bodyPts = [
      new THREE.Vector3(0, 0.54, -0.76),
      new THREE.Vector3(0, 0.86, 0.0),
      new THREE.Vector3(0, 0.98, 0.62),
    ];
    addPart(g, createTaperedTubeGeometry(bodyPts, (t) => 0.34 * Math.sin(t * Math.PI * 0.82 + 0.22), 14, 8), mats.crimsonScale, 0, 0, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.048, 6, 6), mats.eyeGold, 0.14, 1.02, 0.68, false);
    addPart(g, new THREE.SphereGeometry(0.048, 6, 6), mats.eyeGold, -0.14, 1.02, 0.68, false);
    // 6 carp legs
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1;
      const zOff = (1 - (i % 3)) * 0.38;
      const foot = addPart(g, new THREE.CylinderGeometry(0.048, 0.06, 0.44, 6), mats.gold, side * 0.36, 0.48, zOff, castShadow);
      foot.rotation.z = side * 0.45;
      foot.userData.trait = 'gegeFoot';
    }
    // Bird-feather tail fan
    const tail = addPart(g, new THREE.BoxGeometry(0.74, 0.05, 0.46), mats.goldPlumage, 0, 0.62, -0.96, castShadow);
    tail.rotation.x = 0.45;
    tail.userData.trait = 'gegeTail';
    return g;
  }

  // 21. Shuima (水马): Striped-arm, ox-tailed water stallion ("状如马，文臂牛尾")
  if (entity.id === 'shuima') {
    addSeaWaveRing(g, mats, castShadow, 1.42);
    addPart(g, new THREE.CylinderGeometry(0.28, 0.34, 1.02, 9), mats.azureOxHide, 0, 0.82, 0, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.CylinderGeometry(0.14, 0.2, 0.52, 8), mats.azureOxHide, 0, 1.18, 0.48, castShadow).rotation.x = 0.28;
    addPart(g, new THREE.SphereGeometry(0.18, 8, 7), mats.azureOxHide, 0, 1.44, 0.66, castShadow).scale.set(0.86, 0.9, 1.38);
    // Striped tiger forelimbs
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.068, 0.058, 0.56, 6), mats.gold, side * 0.2, 0.56, 0.38, castShadow);
      const stripe = addPart(g, new THREE.TorusGeometry(0.072, 0.022, 5, 10), mats.obsidian, side * 0.2, 0.64, 0.38, false);
      stripe.rotation.x = Math.PI / 2;
      stripe.userData.trait = 'shuimaStripe';
    }
    // Flowing ox tail
    const oxTailPts = [
      new THREE.Vector3(0, 0.82, -0.52),
      new THREE.Vector3(-0.14, 0.68, -0.92),
      new THREE.Vector3(0.08, 0.48, -1.16),
    ];
    const tail = addPart(g, createTaperedTubeGeometry(oxTailPts, (t) => 0.065 * (1 - t * 0.45), 10, 6), mats.bronze, 0, 0, 0, castShadow);
    tail.userData.trait = 'shuimaTail';
    return g;
  }

  // 22. Feiyu (飞鱼): Crimson-striped piglet-fish gliding from breaking surf ("状如豚而赤文")
  if (entity.id === 'feiyu') {
    addSeaWaveRing(g, mats, castShadow, 1.38);
    // Breaking sea-spray surge supporting the vaulting piglet-fish
    const surgePts = [
      new THREE.Vector3(0, 0.08, -0.34),
      new THREE.Vector3(0, 0.44, -0.14),
      new THREE.Vector3(0, 0.72, 0.02),
    ];
    addPart(g, createTaperedTubeGeometry(surgePts, (t) => 0.28 * (1 - t * 0.45), 10, 7), mats.waterCrystal, 0, 0, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.32, 0.44, 0.12, 10), mats.snowWhite, 0, 0.12, 0, false);
    const body = addPart(g, new THREE.SphereGeometry(0.4, 10, 8), mats.woolCream, 0, 0.92, 0.08, castShadow);
    body.scale.set(0.76, 0.84, 1.56);
    // Crimson dorsal calligraphy bands ("赤文")
    for (const bz of [-0.22, 0.06, 0.32]) {
      const band = addPart(g, new THREE.TorusGeometry(0.29, 0.038, 6, 14), mats.crimson, 0, 0.94, bz, castShadow);
      band.scale.set(1.02, 1.08, 1.0);
    }
    addPart(g, new THREE.CylinderGeometry(0.11, 0.14, 0.18, 8), mats.cinnabarTip, 0, 0.88, 0.72, castShadow).rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.042, 6, 6), mats.eyeGold, side * 0.16, 1.0, 0.56, false);
      const wing = createSculptedWing(mats, mats.azurePlumage, mats.gold, 0.94, 0.36, castShadow, 5);
      wing.position.set(side * 0.24, 1.0, 0.12);
      wing.rotation.z = side * 0.22;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'feiyuWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    addPart(g, new THREE.ConeGeometry(0.2, 0.44, 5), mats.crimsonScale, 0, 0.88, -0.78, castShadow).rotation.x = Math.PI / 2;
    return g;
  }

  // 23. Zhenyu (箴鱼): Needle-beaked minnow darting over surf ("状如儵，其喙如箴")
  if (entity.id === 'zhenyu') {
    addSeaWaveRing(g, mats, castShadow, 1.36);
    const bodyPts = [
      new THREE.Vector3(0, 0.52, -0.84),
      new THREE.Vector3(0, 0.82, -0.14),
      new THREE.Vector3(0, 0.94, 0.52),
    ];
    addPart(g, createTaperedTubeGeometry(bodyPts, (t) => 0.24 * Math.sin(t * Math.PI * 0.82 + 0.24), 14, 8), mats.waterCrystal, 0, 0, 0, castShadow);
    const needle = addPart(g, new THREE.ConeGeometry(0.055, 0.68, 6), mats.gold, 0, 0.94, 0.98, castShadow);
    needle.rotation.x = Math.PI / 2;
    needle.userData.trait = 'zhenyuNeedle';
    addPart(g, new THREE.SphereGeometry(0.044, 6, 6), mats.eyeGold, 0.12, 0.98, 0.58, false);
    addPart(g, new THREE.SphereGeometry(0.044, 6, 6), mats.eyeGold, -0.12, 0.98, 0.58, false);
    return g;
  }

  // 24. Huayu (滑鱼): Crimson-backed eel arching in S-curves ("其状如鳝，赤背")
  if (entity.id === 'huayu-fish') {
    addSeaWaveRing(g, mats, castShadow, 1.4);
    const eelPts = [
      new THREE.Vector3(-0.34, 0.42, -0.86),
      new THREE.Vector3(0.32, 0.82, -0.32),
      new THREE.Vector3(-0.24, 1.06, 0.26),
      new THREE.Vector3(0.08, 0.96, 0.78),
    ];
    addPart(g, createTaperedTubeGeometry(eelPts, (t) => 0.2 * (1 - Math.abs(t - 0.5) * 0.5), 18, 8), mats.jade, 0, 0, 0, castShadow);
    // Crimson dorsal spine ridge ("赤背")
    const backPts = eelPts.map((p) => new THREE.Vector3(p.x, p.y + 0.14, p.z));
    const redBack = addPart(g, createTaperedTubeGeometry(backPts, (t) => 0.085 * (1 - Math.abs(t - 0.5) * 0.4), 18, 6), mats.crimson, 0, 0, 0, castShadow);
    redBack.userData.trait = 'huayuBack';
    addPart(g, new THREE.SphereGeometry(0.045, 6, 6), mats.eyeGold, 0.2, 0.98, 0.82, false);
    return g;
  }

  // 25. Xiupi Fish (脩辟之鱼): Broad toad-fish with white beak ("状如黾而白喙")
  if (entity.id === 'xiupi-fish') {
    addSeaWaveRing(g, mats, castShadow, 1.38);
    const body = addPart(g, new THREE.SphereGeometry(0.56, 10, 8), mats.emeraldPlumage, 0, 0.68, 0, castShadow);
    body.scale.set(1.12, 0.62, 1.24);
    for (const [sx, sz] of [
      [-1, 0.36],
      [1, 0.36],
      [-1, -0.36],
      [1, -0.36],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.06, 0.08, 0.38, 6), mats.jadeLight, sx * 0.48, 0.46, sz, castShadow).rotation.z = sx * 0.55;
    }
    const beak = addPart(g, new THREE.ConeGeometry(0.14, 0.42, 5), mats.snowWhite, 0, 0.72, 0.78, castShadow);
    beak.rotation.x = Math.PI / 2;
    beak.userData.trait = 'xiupiBeak';
    addPart(g, new THREE.SphereGeometry(0.048, 6, 6), mats.eyeGold, 0.24, 0.88, 0.46, false);
    addPart(g, new THREE.SphereGeometry(0.048, 6, 6), mats.eyeGold, -0.24, 0.88, 0.46, false);
    return g;
  }

  // 26. Yuguo (禺䝞): Bird-bodied East Sea Deity wearing & treading twin yellow serpents
  if (entity.id === 'yuguo') {
    addSeaWaveRing(g, mats, castShadow, 1.48);
    // Twin underfoot yellow serpents ("践两黄蛇")
    for (const side of [-1, 1]) {
      const fSnakePts = [
        new THREE.Vector3(side * 0.34, 0.26, -0.68),
        new THREE.Vector3(side * 0.26, 0.42, 0.02),
        new THREE.Vector3(side * 0.34, 0.56, 0.66),
      ];
      const fs = addPart(g, createTaperedTubeGeometry(fSnakePts, (t) => 0.1 * (1 - t * 0.35), 10, 6), mats.gold, 0, 0, 0, castShadow);
      fs.userData.trait = 'yuguoFootSnake';
    }
    // Avian-winged deity torso & human head ("人面鸟身")
    addPart(g, new THREE.CylinderGeometry(0.24, 0.32, 0.92, 8), mats.goldPlumage, 0, 0.96, 0, castShadow);
    const head = addPart(g, new THREE.SphereGeometry(0.22, 8, 7), mats.skin, 0, 1.62, 0.04, castShadow);
    head.scale.set(0.95, 1.08, 0.95);
    addPart(g, new THREE.CylinderGeometry(0.1, 0.14, 0.14, 6), mats.gold, 0, 1.84, 0.02, castShadow);
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.goldPlumage, mats.azurePlumage, 0.94, 0.38, castShadow, 5);
      wing.position.set(side * 0.22, 1.12, -0.06);
      wing.rotation.z = side * 0.22;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'yuguoWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);

      const earPts = [
        new THREE.Vector3(side * 0.22, 1.62, 0.04),
        new THREE.Vector3(side * 0.44, 1.48, 0.1),
        new THREE.Vector3(side * 0.38, 1.24, 0.2),
      ];
      const es = addPart(g, createTaperedTubeGeometry(earPts, (t) => 0.055 * (1 - t * 0.4), 8, 6), mats.gold, 0, 0, 0, castShadow);
      es.userData.trait = 'yuguoEarSnake';
    }
    return g;
  }

  // 27. Bulinghuyu (不廷胡余): South Sea Deity wearing twin azure ear-serpents & treading twin crimson serpents
  if (entity.id === 'bulinghuyu') {
    addSeaWaveRing(g, mats, castShadow, 1.48);
    for (const side of [-1, 1]) {
      const fSnakePts = [
        new THREE.Vector3(side * 0.32, 0.26, -0.66),
        new THREE.Vector3(side * 0.24, 0.42, 0.0),
        new THREE.Vector3(side * 0.32, 0.56, 0.66),
      ];
      const fs = addPart(g, createTaperedTubeGeometry(fSnakePts, (t) => 0.1 * (1 - t * 0.35), 10, 6), mats.crimson, 0, 0, 0, castShadow);
      fs.userData.trait = 'bulingFootSnake';
    }
    addPart(g, new THREE.CylinderGeometry(0.24, 0.34, 0.96, 8), mats.vermilion, 0, 0.98, 0, castShadow);
    const head = addPart(g, new THREE.SphereGeometry(0.22, 8, 7), mats.skin, 0, 1.66, 0.04, castShadow);
    head.scale.set(0.95, 1.08, 0.95);
    addPart(g, new THREE.CylinderGeometry(0.11, 0.15, 0.14, 6), mats.jade, 0, 1.88, 0.02, castShadow);
    for (const side of [-1, 1]) {
      const earPts = [
        new THREE.Vector3(side * 0.22, 1.66, 0.04),
        new THREE.Vector3(side * 0.44, 1.5, 0.1),
        new THREE.Vector3(side * 0.36, 1.24, 0.2),
      ];
      const es = addPart(g, createTaperedTubeGeometry(earPts, (t) => 0.055 * (1 - t * 0.4), 8, 6), mats.jadeLight, 0, 0, 0, castShadow);
      es.userData.trait = 'bulingEarSnake';
    }
    return g;
  }

  // 28. Yanzi (弇兹): Bird-bodied West Sea Goddess wearing twin azure ear-serpents & treading twin red serpents
  if (entity.id === 'yanzi') {
    addSeaWaveRing(g, mats, castShadow, 1.48);
    for (const side of [-1, 1]) {
      const fSnakePts = [
        new THREE.Vector3(side * 0.32, 0.26, -0.66),
        new THREE.Vector3(side * 0.24, 0.42, 0.02),
        new THREE.Vector3(side * 0.32, 0.56, 0.66),
      ];
      const fs = addPart(g, createTaperedTubeGeometry(fSnakePts, (t) => 0.1 * (1 - t * 0.35), 10, 6), mats.crimson, 0, 0, 0, castShadow);
      fs.userData.trait = 'yanziFootSnake';
    }
    addPart(g, new THREE.CylinderGeometry(0.22, 0.32, 0.92, 8), mats.azurePlumage, 0, 0.96, 0, castShadow);
    const head = addPart(g, new THREE.SphereGeometry(0.22, 8, 7), mats.skin, 0, 1.62, 0.04, castShadow);
    head.scale.set(0.95, 1.08, 0.95);
    addPart(g, new THREE.ConeGeometry(0.14, 0.24, 5), mats.silver, 0, 1.9, 0.02, castShadow);
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.azurePlumage, mats.silver, 0.92, 0.36, castShadow, 5);
      wing.position.set(side * 0.22, 1.1, -0.06);
      wing.rotation.z = side * 0.22;
      if (side < 0) wing.scale.x = -1;
      wing.userData.trait = 'yanziWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);

      const earPts = [
        new THREE.Vector3(side * 0.22, 1.62, 0.04),
        new THREE.Vector3(side * 0.44, 1.48, 0.1),
        new THREE.Vector3(side * 0.38, 1.24, 0.2),
      ];
      const es = addPart(g, createTaperedTubeGeometry(earPts, (t) => 0.055 * (1 - t * 0.4), 8, 6), mats.jadeLight, 0, 0, 0, castShadow);
      es.userData.trait = 'yanziEarSnake';
    }
    return g;
  }

  // 29. Jiyu (鮨鱼): Hound-headed chimera fish rising from northern waves ("鱼身而犬首")
  if (entity.id === 'jiyu') {
    addSeaWaveRing(g, mats, castShadow, 1.38);
    const surgePts = [
      new THREE.Vector3(0, 0.08, -0.26),
      new THREE.Vector3(0, 0.46, -0.06),
      new THREE.Vector3(0, 0.72, 0.06),
    ];
    addPart(g, createTaperedTubeGeometry(surgePts, (t) => 0.24 * (1 - t * 0.4), 10, 7), mats.waterCrystal, 0, 0, 0, castShadow);
    const bodyPts = [
      new THREE.Vector3(0, 0.64, -0.82),
      new THREE.Vector3(0, 0.9, -0.18),
      new THREE.Vector3(0, 0.96, 0.48),
    ];
    addPart(g, createTaperedTubeGeometry(bodyPts, (t) => 0.26 * Math.sin(t * Math.PI * 0.8 + 0.28), 14, 8), mats.indigoScale, 0, 0, 0, castShadow);
    addPart(g, new THREE.ConeGeometry(0.2, 0.44, 5), mats.azurePlumage, 0, 0.62, -0.96, castShadow).rotation.x = Math.PI / 2;
    // Alert hound head & snout ("犬首")
    addPart(g, new THREE.SphereGeometry(0.24, 8, 7), mats.silver, 0, 1.06, 0.66, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.09, 0.14, 0.28, 7), mats.silver, 0, 1.02, 0.92, castShadow).rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      const ear = addPart(g, new THREE.ConeGeometry(0.065, 0.22, 5), mats.darkSlate, side * 0.14, 1.28, 0.62, castShadow);
      ear.rotation.z = side * -0.22;
      ear.userData.trait = 'jiyuEar';
      addPart(g, new THREE.SphereGeometry(0.04, 6, 6), mats.eyeGold, side * 0.12, 1.12, 0.82, false);
    }
    return g;
  }

  // 30. Yuhao (禺号): Sea Patriarch & forefather of boatbuilders standing on archaic vessel ("禺号……是始为舟")
  if (entity.id === 'yuhao') {
    addSeaWaveRing(g, mats, castShadow, 1.5);
    const hull = addPart(g, new THREE.CylinderGeometry(0.42, 0.24, 1.62, 7), mats.redBark, 0, 0.42, 0, castShadow);
    hull.rotation.x = Math.PI / 2;
    hull.scale.set(1.05, 1, 0.56);
    hull.userData.trait = 'yuhaoBoat';
    addPart(g, new THREE.CylinderGeometry(0.22, 0.34, 0.94, 8), mats.jade, 0, 1.08, -0.06, castShadow);
    const staff = addPart(g, new THREE.CylinderGeometry(0.045, 0.05, 1.68, 6), mats.gold, 0.4, 1.12, 0.18, castShadow);
    staff.userData.trait = 'yuhaoStaff';
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.72, crownStyle: 'sheng' });
    head.position.set(0, 1.72, -0.04);
    g.add(head);
    return g;
  }

  // 31. Tuo Alligator (鼍): Armored dragon-alligator of Min Waters lunging over surf ("其中多良龟，多鼍")
  if (entity.id === 'tuo-alligator') {
    addSeaWaveRing(g, mats, castShadow, 1.46);
    const body = addPart(g, new THREE.SphereGeometry(0.42, 10, 8), mats.emeraldScale, 0, 0.72, 0, castShadow);
    body.scale.set(0.92, 0.64, 1.68);
    addPart(g, new THREE.ConeGeometry(0.2, 0.62, 6), mats.emeraldScale, 0, 0.78, 0.84, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.ConeGeometry(0.18, 0.72, 6), mats.emeraldScale, 0, 0.68, -0.92, castShadow).rotation.x = -Math.PI / 2;
    for (let i = 0; i < 6; i++) {
      const scute = addPart(g, new THREE.OctahedronGeometry(0.11, 0), mats.bronze, 0, 0.98 + (i % 2) * 0.04, 0.44 - i * 0.22, castShadow);
      scute.userData.trait = 'tuoScute';
    }
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.045, 6, 6), mats.eyeGold, side * 0.15, 0.9, 0.72, false);
    }
    return g;
  }

  // 32. Yufu (鱼妇): Asymmetric resurrection fish ("有鱼偏枯……蛇乃化为鱼")
  if (entity.id === 'yufu') {
    addSeaWaveRing(g, mats, castShadow, 1.44);
    const fishHalf = addPart(g, new THREE.SphereGeometry(0.38, 10, 8), mats.waterCrystal, 0.12, 0.84, 0.14, castShadow);
    fishHalf.scale.set(0.84, 0.92, 1.48);
    for (const fy of [0.64, 1.04]) {
      const fin = addPart(g, new THREE.ConeGeometry(0.14, 0.44, 5), mats.azurePlumage, 0.38, fy, 0.12, castShadow);
      fin.rotation.z = -0.82;
      fin.userData.trait = 'yufuLiveFin';
    }
    for (let i = 0; i < 3; i++) {
      const wPts = [
        new THREE.Vector3(-0.22, 0.96 - i * 0.16, 0.2 - i * 0.28),
        new THREE.Vector3(-0.46, 0.78 - i * 0.12, -0.08 - i * 0.24),
      ];
      const coil = addPart(g, createTaperedTubeGeometry(wPts, () => 0.11, 8, 6), mats.silver, 0, 0, 0, castShadow);
      coil.userData.trait = 'yufuWitheredCoil';
    }
    addPart(g, new THREE.SphereGeometry(0.045, 6, 6), mats.eyeGold, 0.24, 0.96, 0.56, false);
    return g;
  }

  // 33. Longgui (龙龟): Dragon-headed hexagonal-shelled sea tortoise ("其中多龙龟")
  if (entity.id === 'longgui') {
    addSeaWaveRing(g, mats, castShadow, 1.48);
    const shell = addPart(g, new THREE.CylinderGeometry(0.68, 0.84, 0.52, 6), mats.tortoiseShell, 0, 0.66, -0.06, castShadow);
    shell.userData.trait = 'longguiShell';
    addPart(g, new THREE.SphereGeometry(0.66, 8, 7), mats.jade, 0, 0.78, -0.06, castShadow).scale.set(1.02, 0.52, 1.12);
    const neckPts = [
      new THREE.Vector3(0, 0.72, 0.42),
      new THREE.Vector3(0, 1.16, 0.68),
      new THREE.Vector3(0, 1.44, 0.78),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.18 - t * 0.04, 10, 7), mats.goldPlumage, 0, 0, 0, castShadow);
    const dHead = createDragonSerpentHead(mats, mats.goldPlumage, castShadow, { scale: 0.74, whiskers: true, openJaw: true });
    dHead.position.set(0, 1.46, 0.84);
    g.add(dHead);
    for (const side of [-1, 1]) {
      const horn = addPart(g, new THREE.ConeGeometry(0.045, 0.34, 5), mats.ivoryHorn, side * 0.14, 1.72, 0.74, castShadow);
      horn.rotation.z = side * -0.26;
      horn.rotation.x = -0.35;
      horn.userData.trait = 'longguiHorn';
    }
    return g;
  }

  // Four Seas & Bohai / Great Marsh: sculpted curling classical sea waves with white-foam tips + sea-deity jade pillar
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const wavePts = [
      new THREE.Vector3(Math.cos(a) * 1.62, 0.08, Math.sin(a) * 1.62),
      new THREE.Vector3(Math.cos(a + 0.14) * 1.18, 0.66, Math.sin(a + 0.14) * 1.18),
      new THREE.Vector3(Math.cos(a + 0.24) * 0.82, 0.44, Math.sin(a + 0.24) * 0.82),
    ];
    addPart(g, createTaperedTubeGeometry(wavePts, (t) => 0.22 * (1 - t * 0.52), 10, 7), mats.waterCrystal, 0, 0, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.11, 7, 6), mats.snowWhite, Math.cos(a + 0.24) * 0.82, 0.44, Math.sin(a + 0.24) * 0.82, false);
  }

  // Carved sea-guardian jade pillar & golden astrolabe ring
  addPart(g, new THREE.CylinderGeometry(0.28, 0.42, 0.94, 6), mats.jade, 0, 0.5, 0, castShadow);
  const ring = addPart(g, new THREE.TorusGeometry(0.62, 0.06, 8, 22), mats.gold, 0, 1.08, 0, false);
  ring.userData.animRole = 'spinSlow';
  return g;
}

/**
 * Builds a carved jade-and-bronze river shrine waystone for the 4 Sacred Rivers.
 */
export function buildRiverWaystone(
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
): THREE.Group {
  const g = new THREE.Group();
  addPart(g, new THREE.CylinderGeometry(0.32, 0.46, 0.42, 6), mats.stone, 0, 0.21, 0, castShadow);
  addPart(g, new THREE.BoxGeometry(0.34, 0.62, 0.14), mats.jade, 0, 0.66, 0, castShadow);
  addPart(g, createPagodaRoofGeometry(4, 0.42, 0.22, 0.25), mats.roofGold, 0, 0.96, 0, castShadow);
  return g;
}
