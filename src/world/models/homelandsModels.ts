import * as THREE from 'three';
import type { MonumentMaterialLibrary } from '../sculptureMaterials';
import type { SculptureBuilder } from './landmarksModels';
import {
  addPart,
  createHumanDeityHead,
  createMountainCrag,
  createPagodaRoofGeometry,
  createTaperedTubeGeometry,
} from '../sculpturePrimitives';

/** Helper: curved-eave Chinese shrine pavilion */
function addShrineHall(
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
    const pGeo = new THREE.CylinderGeometry(0.05, 0.06, wallHeight, 6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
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

  addPart(
    g,
    new THREE.CylinderGeometry(roofRadius * 0.6, roofRadius * 0.54, 0.12, sides === 6 ? 6 : 8),
    mats.vermilion,
    0,
    y + wallHeight + 0.03,
    0,
    castShadow,
  );
  addPart(
    g,
    createPagodaRoofGeometry(sides, roofRadius, roofHeight, 0.26),
    roofMat,
    0,
    y + wallHeight + 0.05,
    0,
    castShadow,
  );
}

/**
 * Bespoke realistic 3D builders for the 20 Bestiary & Sacred Homelands landmarks
 * (SHJ-HL01 .. SHJ-HL20), reflecting each peak or kingdom's canonical minerals, flora, and waters.
 */
export const HOMELAND_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Mount Zhaoyao (招摇之山): Cassia-draped cliff, gold & jade outcrops, 4-way radiant Migou tree
  'mount-zhaoyao': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.18, 1.05, castShadow, mats.jade));
    addPart(g, new THREE.DodecahedronGeometry(0.36, 0), mats.gold, -0.68, 0.72, 0.42, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.32, 0), mats.jadeLight, 0.64, 0.65, -0.35, castShadow);

    // Black-veined Migou tree trunk rising from summit ("状如榖而黑理，其华四照")
    const trunkPts = [
      new THREE.Vector3(0, 0.9, 0),
      new THREE.Vector3(0.08, 1.75, 0.06),
      new THREE.Vector3(-0.04, 2.65, -0.04),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.18 * (1 - t * 0.42), 10, 7), mats.darkHide, 0, 0, 0, castShadow);

    // Fragrant cassia & Migou boughs with four-directional glowing blossoms
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const bx = Math.cos(a) * 0.78;
      const bz = Math.sin(a) * 0.78;
      const bPts = [new THREE.Vector3(0, 2.25, 0), new THREE.Vector3(bx * 0.6, 2.68, bz * 0.6), new THREE.Vector3(bx, 2.9, bz)];
      addPart(g, createTaperedTubeGeometry(bPts, (t) => 0.08 * (1 - t * 0.5), 7, 6), mats.bark, 0, 0, 0, castShadow);
      addPart(g, new THREE.SphereGeometry(0.34, 8, 6), mats.foliage, bx * 0.85, 2.86, bz * 0.85, castShadow).scale.set(1.2, 0.65, 1.2);
      const bloom = addPart(g, new THREE.OctahedronGeometry(0.16, 0), mats.sunGlow, bx, 3.05, bz, false);
      bloom.userData.animRole = 'bob';
      bloom.userData.trait = 'migouBlossom';
    }
    addPart(g, new THREE.SphereGeometry(0.45, 9, 7), mats.foliage, 0, 3.18, 0, castShadow).scale.set(1.2, 0.75, 1.2);
    return g;
  },

  // 2. Mount Niuyang (杻阳之山): Sunlit red-gold south slope & silver white-metal north slope with spring basin
  'mount-niuyang': (mats, castShadow) => {
    const g = new THREE.Group();
    const redSlope = addPart(g, new THREE.ConeGeometry(0.84, 2.15, 7), mats.crimson, -0.45, 1.08, 0.25, castShadow);
    redSlope.scale.set(1.05, 1, 0.9);
    const silverSlope = addPart(g, new THREE.ConeGeometry(0.8, 2.35, 7), mats.silver, 0.48, 1.18, -0.22, castShadow);
    silverSlope.scale.set(0.95, 1, 1.05);
    addPart(g, new THREE.CylinderGeometry(1.18, 1.38, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    // Guai River crystal basin ("怪水出焉")
    addPart(g, new THREE.CylinderGeometry(0.62, 0.68, 0.14, 14), mats.waterCrystal, 0, 0.38, 0.45, false);
    addPart(g, new THREE.DodecahedronGeometry(0.34, 0), mats.gold, -0.62, 0.56, 0.62, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.3, 0), mats.marble, 0.68, 0.52, -0.58, castShadow);
    return g;
  },

  // 3. Mount Ji (基山): Jade-faced southern ridge crowned with gnarled strange timbers ("其阳多玉，其阴多怪木")
  'mount-ji': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.12, 1.15, castShadow, mats.marble));
    addPart(g, new THREE.DodecahedronGeometry(0.45, 0), mats.jadeLight, -0.35, 1.12, 0.28, castShadow);
    // Gnarled strange woods twisting up from the shaded side
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.6;
      const pts = [
        new THREE.Vector3(Math.cos(a) * 0.4, 0.72, Math.sin(a) * 0.4),
        new THREE.Vector3(Math.cos(a + 0.5) * 0.72, 1.65, Math.sin(a + 0.5) * 0.72),
        new THREE.Vector3(Math.cos(a - 0.2) * 0.46, 2.45 + i * 0.2, Math.sin(a - 0.2) * 0.46),
      ];
      addPart(g, createTaperedTubeGeometry(pts, (t) => 0.12 * (1 - t * 0.55), 10, 6), mats.purpleBark, 0, 0, 0, castShadow);
      addPart(g, new THREE.SphereGeometry(0.32, 8, 6), mats.foliage, pts[2].x, pts[2].y + 0.1, pts[2].z, castShadow).scale.set(1.2, 0.7, 1.2);
    }
    return g;
  },

  // 4. Mount Luwu (鹿吴之山): Barren metallic-stone peak over Zegeng River ("上無草木，多金石")
  'mount-luwu': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.24, 1.4, castShadow, mats.bronze));
    const spire = addPart(g, new THREE.ConeGeometry(0.56, 2.3, 6), mats.obsidian, 0.1, 1.75, -0.1, castShadow);
    spire.rotation.z = -0.1;
    addPart(g, new THREE.DodecahedronGeometry(0.42, 0), mats.gold, -0.62, 0.78, 0.42, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.36, 0), mats.bronze, 0.66, 0.64, 0.36, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.68, 0.78, 0.14, 14), mats.waterCrystal, 0, 0.12, 0.68, false);
    return g;
  },

  // 5. Mount Xiaoci (小次之山): White jade summit & burnished red copper base ("其上多白玉，其下多赤铜")
  'mount-xiaoci': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.06, 1.38, 0.85, 7), mats.crimson, 0, 0.425, 0, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.42, 0), mats.bronze, -0.82, 0.42, 0.44, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.38, 0), mats.bronze, 0.78, 0.38, -0.42, castShadow);
    addPart(g, new THREE.ConeGeometry(0.78, 2.1, 7), mats.marble, 0, 1.85, 0, castShadow);
    const peak = addPart(g, new THREE.OctahedronGeometry(0.4, 0), mats.snowWhite, 0, 2.95, 0, castShadow);
    peak.scale.set(0.85, 1.35, 0.85);
    return g;
  },

  // 6. Mount Taiqi (泰器之山): Western sandstone gorge gate feeding Guan River into Shifting Sands
  'mount-taiqi': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.22, 1.44, 0.32, 8), mats.sandGold, 0, 0.16, 0, castShadow);
    const leftCliff = addPart(g, new THREE.ConeGeometry(0.66, 2.4, 6), mats.boarHide, -0.62, 1.28, 0, castShadow);
    leftCliff.rotation.z = 0.08;
    const rightCliff = addPart(g, new THREE.ConeGeometry(0.62, 2.25, 6), mats.sandGold, 0.62, 1.2, 0, castShadow);
    rightCliff.rotation.z = -0.08;
    addPart(g, new THREE.BoxGeometry(1.45, 0.22, 0.36), mats.jade, 0, 2.08, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.45, 0.52, 0.12, 12), mats.waterCrystal, 0, 0.36, 0.42, false);
    return g;
  },

  // 7. Mount Yiwang (翼望之山): Bare outer-sea peak rich in gold & jade ("无草木，多金玉")
  'mount-yiwang': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.18, 1.35, castShadow, mats.gold));
    addPart(g, new THREE.ConeGeometry(0.64, 2.2, 6), mats.gold, -0.18, 1.65, -0.1, castShadow);
    addPart(g, new THREE.OctahedronGeometry(0.46, 0), mats.jadeLight, 0.48, 1.42, 0.3, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.36, 0), mats.gold, -0.65, 0.72, 0.45, castShadow);
    const ring = addPart(g, new THREE.TorusGeometry(0.75, 0.05, 7, 20), mats.gold, 0, 2.3, 0, false);
    ring.rotation.x = Math.PI / 2;
    ring.userData.animRole = 'spinSlow';
    return g;
  },

  // 8. White People Country (白民之国): Pure alabaster pavilion with a white-clad unbound-haired scholar
  'white-people-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.25, 1.44, 0.32, 8), mats.marble, 0, 0.16, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(1.0, 1.14, 0.24, 8), mats.snowWhite, 0, 0.44, 0, castShadow);
    addShrineHall(g, mats, castShadow, {
      y: 0.56,
      width: 1.05,
      depth: 1.05,
      wallHeight: 0.85,
      sides: 6,
      roofMat: mats.marble,
      wallMat: mats.snowWhite,
      pillarMat: mats.silver,
      roofRadius: 1.24,
      roofHeight: 0.56,
    });
    // White-robed figure standing on front terrace
    addPart(g, new THREE.CylinderGeometry(0.11, 0.18, 0.62, 8), mats.snowWhite, 0, 0.87, 0.78, castShadow);
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.55,
      skinMat: mats.snowWhite,
      hairMat: mats.silver,
      crownStyle: 'disheveled',
    });
    head.position.set(0, 1.28, 0.78);
    g.add(head);
    return g;
  },

  // 9. Mount Danxun (丹熏之山): Cinnabar-ochre crag topped with cypress groves ("多樗柏……多丹雘")
  'mount-danxun': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.crimson, 1.16, 1.32, castShadow, mats.redBark));
    addPart(g, new THREE.ConeGeometry(0.68, 2.0, 7), mats.vermilion, 0, 1.65, 0, castShadow);
    for (const [cx, cz, ch] of [
      [-0.58, 0.42, 0.85],
      [0.62, 0.36, 0.92],
      [0.12, -0.62, 0.78],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.05, 0.08, 0.42, 6), mats.bark, cx, 0.95, cz, castShadow);
      addPart(g, new THREE.ConeGeometry(0.26, ch, 7), mats.foliage, cx, 1.32 + ch * 0.35, cz, castShadow);
    }
    return g;
  },

  // 10. Mount Qiaoming (谯明之山): Bare amber-realgar cliff feeding Qiao River basin
  'mount-qiaoming': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.2, 1.28, castShadow, mats.ochreScale));
    addPart(g, new THREE.ConeGeometry(0.68, 2.25, 6), mats.bronze, -0.15, 1.72, -0.12, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.38, 0), mats.goldBlossom, 0.56, 0.92, 0.25, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.68, 0.78, 0.14, 14), mats.waterCrystal, 0.15, 0.16, 0.66, false);
    addPart(g, new THREE.BoxGeometry(0.24, 0.86, 0.12), mats.waterCrystal, 0.12, 0.65, 0.46, false);
    return g;
  },

  // 11. Linshi Country (林氏国): Five-bannered woodland frontier pavilion framed by northern pines
  'linshi-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.24, 1.42, 0.3, 8), mats.stone, 0, 0.15, 0, castShadow);
    addShrineHall(g, mats, castShadow, {
      y: 0.3,
      width: 1.15,
      depth: 1.05,
      wallHeight: 0.92,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.bark,
      pillarMat: mats.vermilion,
      roofRadius: 1.35,
      roofHeight: 0.58,
    });
    for (const [px, pz] of [
      [-0.86, 0.64],
      [0.86, 0.64],
      [-0.82, -0.64],
      [0.82, -0.64],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.05, 0.07, 0.55, 6), mats.bark, px, 0.55, pz, castShadow);
      addPart(g, new THREE.ConeGeometry(0.28, 0.72, 7), mats.foliage, px, 1.02, pz, castShadow);
    }
    return g;
  },

  // 12. North Pole Heaven Pillar (北极天柜): Towering polar obsidian spire ringed by swirling waters
  'mount-beiji-tiangui': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.05, 1.38, 0.42, 8), mats.indigoScale, 0, 0.21, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.46, 0.72, 2.75, 8), mats.obsidian, 0, 1.72, 0, castShadow);
    addPart(g, new THREE.ConeGeometry(0.52, 0.92, 8), mats.darkSlate, 0, 3.55, 0, castShadow);
    const orbit = addPart(g, new THREE.TorusGeometry(0.95, 0.07, 8, 24), mats.waterCrystal, 0, 1.65, 0, false);
    orbit.rotation.x = Math.PI * 0.45;
    orbit.userData.animRole = 'spinSlow';
    const crown = addPart(g, new THREE.OctahedronGeometry(0.22, 0), mats.sunGlow, 0, 4.18, 0, false);
    crown.userData.animRole = 'bob';
    return g;
  },

  // 13. Mount Xunzhuang (栒状之山): Gold-capped highland over deep azurite-malachite ledges
  'mount-xunzhuang': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.15, 1.15, castShadow, mats.azurePlumage));
    addPart(g, new THREE.ConeGeometry(0.65, 1.85, 6), mats.gold, 0, 1.55, 0, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.4, 0), mats.jadeLight, -0.62, 0.65, 0.38, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.38, 0), mats.waterCrystal, 0.64, 0.62, -0.32, castShadow);
    return g;
  },

  // 14. Mount Yuyue (余峩之山): Hardwood catalpa & nanmu groves framing a coastal terrace
  'mount-yuyue': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.16, 1.05, castShadow, mats.boarHide));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.3;
      const tx = Math.cos(a) * 0.56;
      const tz = Math.sin(a) * 0.56;
      addPart(g, new THREE.CylinderGeometry(0.06, 0.1, 0.95, 6), mats.bark, tx, 1.05, tz, castShadow);
      addPart(g, new THREE.SphereGeometry(0.36, 8, 6), mats.foliage, tx, 1.62, tz, castShadow).scale.set(1.25, 0.72, 1.25);
    }
    addPart(g, new THREE.CylinderGeometry(0.08, 0.14, 1.35, 7), mats.redBark, 0, 1.38, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.55, 9, 7), mats.foliage, 0, 2.15, 0, castShadow).scale.set(1.3, 0.75, 1.3);
    return g;
  },

  // 15. Mount Gufeng (姑逢之山): Treeless sun-bleached gold & jade pinnacle rising from coastal stone
  'mount-gufeng': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.sandGold, 1.18, 1.25, castShadow, mats.jade));
    addPart(g, new THREE.ConeGeometry(0.6, 2.35, 6), mats.gold, 0, 1.75, 0, castShadow);
    addPart(g, new THREE.OctahedronGeometry(0.36, 0), mats.jadeLight, 0.55, 1.05, 0.34, castShadow);
    addPart(g, new THREE.OctahedronGeometry(0.32, 0), mats.goldBlossom, -0.56, 0.98, -0.28, castShadow);
    return g;
  },

  // 16. Thunder Marsh (雷泽): Swirling storm-water basin sanctuary crowned with a bronze thunder-drum pavilion
  'thunder-marsh': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.38, 1.52, 0.24, 16), mats.waterCrystal, 0, 0.12, 0, false);
    addPart(g, new THREE.TorusGeometry(1.12, 0.08, 7, 24), mats.jade, 0, 0.26, 0, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.CylinderGeometry(0.74, 0.88, 0.36, 8), mats.stone, 0, 0.34, 0, castShadow);
    addShrineHall(g, mats, castShadow, {
      y: 0.52,
      width: 0.92,
      depth: 0.92,
      wallHeight: 0.76,
      sides: 6,
      roofMat: mats.roofSlate,
      wallMat: mats.darkSlate,
      pillarMat: mats.gold,
      roofRadius: 1.15,
      roofHeight: 0.5,
    });
    // Suspended ritual bronze thunder drum at front
    const drum = addPart(g, new THREE.CylinderGeometry(0.24, 0.24, 0.26, 12), mats.bronze, 0, 0.98, 0.62, castShadow);
    drum.rotation.x = Math.PI / 2;
    return g;
  },

  // 17. Mount Huo (霍山): Peaceful central grove peak draped in lush paper-mulberry canopies & stone lanterns
  'mount-huo': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.14, 1.02, castShadow, mats.jade));
    for (const [lx, lz] of [
      [-0.64, 0.52],
      [0.64, 0.52],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.06, 0.08, 0.42, 6), mats.stone, lx, 0.74, lz, castShadow);
      addPart(g, new THREE.OctahedronGeometry(0.11, 0), mats.sunGlow, lx, 1.02, lz, false);
    }
    addPart(g, new THREE.CylinderGeometry(0.09, 0.14, 1.2, 7), mats.bark, 0, 1.25, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.56, 9, 7), mats.foliage, 0, 2.02, 0, castShadow).scale.set(1.25, 0.8, 1.25);
    addPart(g, new THREE.SphereGeometry(0.38, 8, 6), mats.jadeLight, -0.36, 1.85, 0.28, castShadow);
    return g;
  },

  // 18. Mount Qingyao (青要之山): "Secret Capital of the Supreme Emperor" — jade courtyard hall & bell chimes
  'mount-qingyao': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.42, 0.44, 8), mats.jade, 0, 0.22, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.95, 1.12, 0.34, 8), mats.marble, 0, 0.61, 0, castShadow);
    addShrineHall(g, mats, castShadow, {
      y: 0.78,
      width: 1.18,
      depth: 1.18,
      wallHeight: 0.88,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 1.4,
      roofHeight: 0.56,
    });
    addShrineHall(g, mats, castShadow, {
      y: 2.18,
      width: 0.68,
      depth: 0.68,
      wallHeight: 0.52,
      sides: 6,
      roofMat: mats.roofGold,
      wallMat: mats.jade,
      pillarMat: mats.gold,
      roofRadius: 0.86,
      roofHeight: 0.42,
    });
    addPart(g, new THREE.OctahedronGeometry(0.14, 0), mats.gold, 0, 3.22, 0, castShadow);
    return g;
  },

  // 19. Mount Manqu (蔓渠之山): Jade-capped ridge rising above emerald arrow-bamboo stalks & Yi spring
  'mount-manqu': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.14, 1.18, castShadow, mats.jade));
    addPart(g, new THREE.ConeGeometry(0.56, 1.65, 6), mats.jadeLight, 0, 1.5, -0.15, castShadow);
    // Clusters of tall arrow-bamboo ("其下多竹箭")
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bx = Math.cos(a) * 0.68;
      const bz = Math.sin(a) * 0.68;
      addPart(g, new THREE.CylinderGeometry(0.04, 0.045, 1.25 + (i % 2) * 0.35, 6), mats.emeraldPlumage, bx, 1.05, bz, castShadow);
      addPart(g, new THREE.ConeGeometry(0.16, 0.36, 5), mats.foliage, bx, 1.78, bz, castShadow);
    }
    addPart(g, new THREE.CylinderGeometry(0.44, 0.5, 0.12, 12), mats.waterCrystal, 0.1, 0.14, 0.72, false);
    return g;
  },

  // 20. Mount Jinli (堇理之山): Cinnabar-veined northern-central lookout with tall evergreens
  'mount-jinli': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.crimson, 1.12, 1.15, castShadow, mats.stone));
    addPart(g, new THREE.BoxGeometry(0.76, 0.92, 0.76), mats.darkSlate, 0, 1.38, 0, castShadow);
    addPart(g, createPagodaRoofGeometry(4, 0.92, 0.44, 0.25), mats.roofSlate, 0, 1.88, 0, castShadow);
    for (const [px, pz] of [
      [-0.68, 0.48],
      [0.68, -0.45],
      [-0.58, -0.52],
    ]) {
      addPart(g, new THREE.CylinderGeometry(0.05, 0.08, 0.68, 6), mats.bark, px, 0.92, pz, castShadow);
      addPart(g, new THREE.ConeGeometry(0.28, 0.82, 7), mats.foliage, px, 1.48, pz, castShadow);
    }
    return g;
  },
};
