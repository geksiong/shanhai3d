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

/** Helper: sculpted curved-eave pavilion for Celestial Realms overseas nations */
function addRealmPavilion(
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
 * in the Celestial Realms Pack (the 4 sea entries live in buildSeaSculpture).
 */
export const CELESTIAL_REALMS_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Yong Owl (颙): Human-faced owl with FOUR amber eyes & tufted ears ("人面四目而有耳")
  'yong-owl': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.crimson, 1.05, 0.45, castShadow, mats.obsidian));
    addPart(g, new THREE.CylinderGeometry(0.36, 0.44, 0.96, 9), mats.boarHide, 0, 0.96, -0.02, castShadow).scale.set(1.06, 1, 0.92);
    addPart(g, new THREE.CylinderGeometry(0.24, 0.3, 0.66, 8), mats.ivoryFur, 0, 0.92, 0.14, castShadow);

    for (const side of [-1, 1]) {
      const w = createSculptedWing(mats, mats.boarHide, mats.goldPlumage, 0.88, 0.36, castShadow, 5);
      w.position.set(side * 0.32, 1.18, -0.04);
      w.rotation.z = side * 0.32;
      if (side < 0) w.scale.x = -1;
      w.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(w);
      addPart(g, new THREE.CylinderGeometry(0.045, 0.055, 0.34, 6), mats.clawDark, side * 0.16, 0.52, 0.06, castShadow);
    }

    // Pale human owl-face with FOUR eyes & tufted owl ears
    const head = new THREE.Group();
    head.position.set(0, 1.62, 0.08);
    addPart(head, new THREE.SphereGeometry(0.28, 12, 10), mats.skin, 0, 0, 0, castShadow).scale.set(1.04, 0.98, 0.92);
    addPart(head, new THREE.ConeGeometry(0.04, 0.13, 5), mats.gold, 0, -0.04, 0.27, castShadow).rotation.x = Math.PI * 0.55;
    for (const side of [-1, 1]) {
      // Tufted owl ear
      const ear = addPart(head, new THREE.ConeGeometry(0.065, 0.24, 5), mats.boarHide, side * 0.22, 0.24, -0.02, castShadow);
      ear.rotation.z = -side * 0.38;
      // Upper + lower eye per side = 4 eyes ("四目")
      for (const row of [0, 1]) {
        const eye = addPart(head, new THREE.SphereGeometry(0.042, 8, 7), mats.eyeGold, side * 0.11, 0.09 - row * 0.11, 0.23, false);
        eye.userData.trait = 'yongEye';
        addPart(head, new THREE.SphereGeometry(0.02, 6, 6), mats.eyeDark, side * 0.11, 0.09 - row * 0.11, 0.265, false);
      }
    }
    g.add(head);
    return g;
  },

  // 2. Qinyuan (钦原): Giant duck-sized hornet-bird of Kunlun ("状如蜂，大如鸳鸯")
  qinyuan: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.02, 0.42, castShadow, mats.marble));

    // Banded hornet thorax & abdomen
    addPart(g, new THREE.SphereGeometry(0.32, 10, 8), mats.obsidian, 0, 1.15, 0.14, castShadow).scale.set(0.88, 0.88, 1.1);
    const abdPts = [
      new THREE.Vector3(0, 1.06, -0.14),
      new THREE.Vector3(0, 0.94, -0.58),
      new THREE.Vector3(0, 0.72, -0.96),
    ];
    addPart(g, createTaperedTubeGeometry(abdPts, (t) => 0.3 * Math.sin(t * Math.PI * 0.88 + 0.18), 12, 8), mats.gold, 0, 0, 0, castShadow);
    // Obsidian hornet rings
    for (let i = 0; i < 3; i++) {
      const band = addPart(g, new THREE.TorusGeometry(0.24 - i * 0.04, 0.04, 6, 16), mats.obsidian, 0, 0.98 - i * 0.11, -0.32 - i * 0.22, castShadow);
      band.rotation.x = 0.25;
    }
    // Venomous tail stinger
    const stinger = addPart(g, new THREE.ConeGeometry(0.055, 0.36, 6), mats.crimson, 0, 0.62, -1.16, castShadow);
    stinger.rotation.x = -Math.PI * 0.65;

    // Avian head + sharp beak
    addPart(g, new THREE.SphereGeometry(0.2, 9, 8), mats.obsidian, 0, 1.38, 0.44, castShadow);
    const beak = addPart(g, new THREE.ConeGeometry(0.06, 0.24, 6), mats.gold, 0, 1.36, 0.66, castShadow);
    beak.rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.042, 7, 6), mats.eyeRed, side * 0.12, 1.44, 0.56, false);
      const w = createSculptedWing(mats, mats.goldPlumage, mats.obsidian, 0.98, 0.36, castShadow, 5);
      w.position.set(side * 0.26, 1.32, 0.08);
      w.rotation.z = side * 0.38;
      if (side < 0) w.scale.x = -1;
      w.userData.trait = 'qinyuanWing';
      w.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(w);
    }
    return g;
  },

  // 3. Gu of Mount Zhong (鼓): Human-faced dragon offspring ("人面而龙身")
  'gu-zhongshan': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.12, 0.5, castShadow, mats.jade));

    const pts = [
      new THREE.Vector3(-0.62, 0.52, -0.36),
      new THREE.Vector3(0.58, 0.72, -0.44),
      new THREE.Vector3(0.46, 1.02, 0.48),
      new THREE.Vector3(-0.42, 1.36, 0.38),
      new THREE.Vector3(0, 1.92, 0.08),
    ];
    const body = addPart(g, createTaperedTubeGeometry(pts, (t) => 0.22 * (1 - t * 0.35), 22, 8, { ridgeAmp: 0.24 }), mats.crimsonScale, 0, 0, 0, castShadow);
    body.userData.trait = 'guCoil';

    const head = createHumanDeityHead(mats, castShadow, { scale: 0.94, crownStyle: 'helmet', beard: true });
    head.position.set(0, 2.18, 0.14);
    g.add(head);

    const halo = addPart(g, new THREE.TorusGeometry(0.48, 0.045, 7, 20), mats.gold, 0, 2.22, -0.08, false);
    halo.userData.animRole = 'spinSlow';
    return g;
  },

  // 4. Huanshu (䑏疏): Single-horned fire-warding white unicorn stallion ("状如马，一角有错")
  huanshu: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.12, 0.34, castShadow, mats.marble));

    const body = createQuadrupedBody(mats, mats.snowWhite, mats.gold, castShadow, {
      length: 1.32,
      width: 0.46,
      height: 0.94,
      legRadius: 0.075,
      hoofed: true,
      stance: 'rearing',
    });
    body.group.position.y = 0.32;
    g.add(body.group);

    // Flowing jade-white tail & neck
    addPart(
      g,
      createTaperedTubeGeometry([new THREE.Vector3(0, 1.3, 0.42), new THREE.Vector3(0, 1.72, 0.62)], (t) => 0.16 * (1 - t * 0.35), 10, 7),
      mats.snowWhite,
      0,
      0,
      0,
      castShadow,
    );
    addPart(g, new THREE.SphereGeometry(0.18, 9, 8), mats.snowWhite, 0, 1.8, 0.72, castShadow).scale.set(0.84, 0.9, 1.35);

    // Single grooved spiral unicorn horn ("一角有错")
    const horn = addPart(g, new THREE.ConeGeometry(0.06, 0.64, 7), mats.ivoryHorn, 0, 2.18, 0.86, castShadow);
    horn.rotation.x = 0.42;
    horn.userData.trait = 'huanshuHorn';
    for (let i = 0; i < 3; i++) {
      const groove = addPart(g, new THREE.TorusGeometry(0.052 - i * 0.012, 0.012, 5, 10), mats.gold, 0, 2.02 + i * 0.12, 0.79 + i * 0.05, false);
      groove.rotation.x = Math.PI / 2 + 0.42;
    }
    return g;
  },

  // 5. Lingling (軨軨): Tiger-striped flood ox ("状如牛而虎文")
  lingling: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.18, 0.36, castShadow, mats.waterCrystal));

    const body = createQuadrupedBody(mats, mats.tigerFur, mats.clawDark, castShadow, {
      length: 1.44,
      width: 0.6,
      height: 0.92,
      legRadius: 0.095,
      hoofed: true,
    });
    body.group.position.y = 0.34;
    g.add(body.group);

    addPart(g, new THREE.SphereGeometry(0.24, 10, 8), mats.tigerFur, 0, 1.18, 0.68, castShadow).scale.set(1.0, 0.94, 1.25);
    for (const side of [-1, 1]) {
      const hornPts = [
        new THREE.Vector3(side * 0.16, 1.34, 0.68),
        new THREE.Vector3(side * 0.42, 1.54, 0.76),
        new THREE.Vector3(side * 0.34, 1.76, 0.82),
      ];
      const horn = addPart(g, createTaperedTubeGeometry(hornPts, (t) => 0.065 * (1 - t * 0.75), 9, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
      horn.userData.trait = 'linglingHorn';
      addPart(g, new THREE.SphereGeometry(0.036, 6, 6), mats.eyeGold, side * 0.14, 1.24, 0.86, false);
    }
    addPart(
      g,
      createTaperedTubeGeometry([new THREE.Vector3(0, 0.98, -0.62), new THREE.Vector3(0.14, 0.72, -0.96)], () => 0.04, 8, 5),
      mats.tigerFur,
      0,
      0,
      0,
      castShadow,
    );
    return g;
  },

  // 6. Dongdong (狪狪): Pearl-crested wild boar of Mount Tai ("状如豚而有珠")
  dongdong: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.12, 0.42, castShadow, mats.jade));

    const body = createQuadrupedBody(mats, mats.boarHide, mats.clawDark, castShadow, {
      length: 1.24,
      width: 0.56,
      height: 0.78,
      legRadius: 0.085,
      hoofed: true,
    });
    body.group.position.y = 0.38;
    g.add(body.group);

    addPart(g, new THREE.SphereGeometry(0.24, 9, 8), mats.boarHide, 0, 0.98, 0.58, castShadow).scale.set(0.95, 0.9, 1.28);
    addPart(g, new THREE.CylinderGeometry(0.1, 0.12, 0.16, 8), mats.skinBronze, 0, 0.94, 0.86, castShadow).rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      const tusk = addPart(g, new THREE.ConeGeometry(0.035, 0.22, 6), mats.ivoryHorn, side * 0.12, 0.96, 0.84, castShadow);
      tusk.rotation.z = -side * 0.4;
      tusk.rotation.x = 0.2;
      addPart(g, new THREE.SphereGeometry(0.032, 6, 6), mats.eyeGold, side * 0.14, 1.06, 0.72, false);
    }
    // Luminous pearl crowning the brow ("而有珠")
    const pearl = addPart(g, new THREE.SphereGeometry(0.14, 10, 10), mats.snowWhite, 0, 1.24, 0.66, false);
    pearl.userData.trait = 'dongdongPearl';
    pearl.userData.animRole = 'bob';
    return g;
  },

  // 7. Cross-Shinned Country (交胫国): Coastal island pavilion + figure with bowed crossed legs
  'jiaojing-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.32, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    addRealmPavilion(g, mats, castShadow, {
      y: 0.34,
      width: 1.08,
      depth: 0.88,
      wallHeight: 0.92,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 1.26,
      roofHeight: 0.52,
    });

    const fig = new THREE.Group();
    fig.position.set(0, 0.34, 0.78);
    for (const side of [-1, 1]) {
      const legPts = [
        new THREE.Vector3(side * 0.12, 0.68, 0),
        new THREE.Vector3(-side * 0.14, 0.34, 0.06),
        new THREE.Vector3(side * 0.16, 0.04, 0.04),
      ];
      const leg = addPart(g, createTaperedTubeGeometry(legPts, () => 0.065, 10, 6), mats.skinBronze, 0, 0.34, 0.78, castShadow);
      leg.userData.trait = 'crossedShin';
    }
    addPart(fig, new THREE.CylinderGeometry(0.16, 0.2, 0.56, 8), mats.jade, 0, 0.94, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.68, skinMat: mats.skinBronze, crownStyle: 'topknot' });
    head.position.set(0, 1.38, 0.02);
    fig.add(head);
    g.add(fig);
    return g;
  },

  // 8. Nüchou (女丑): Shamaness shielding her brow beneath an arc of 10 blazing suns ("以右手障其面")
  nuchou: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.12, 0.52, castShadow, mats.crimson));

    addPart(g, new THREE.CylinderGeometry(0.24, 0.38, 1.14, 9), mats.bronze, 0, 1.08, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, crownStyle: 'disheveled' });
    head.position.set(0, 1.84, 0.04);
    g.add(head);

    // Right arm raised across her brow ("以右手障其面")
    addPart(
      g,
      createTaperedTubeGeometry(
        [new THREE.Vector3(0.24, 1.48, 0.02), new THREE.Vector3(0.32, 1.78, 0.24), new THREE.Vector3(0.06, 1.9, 0.28)],
        () => 0.06,
        9,
        6,
      ),
      mats.skin,
      0,
      0,
      0,
      castShadow,
    );
    // Left arm lowered
    addPart(
      g,
      createTaperedTubeGeometry([new THREE.Vector3(-0.24, 1.48, 0.02), new THREE.Vector3(-0.34, 1.04, 0.14)], () => 0.06, 7, 6),
      mats.skin,
      0,
      0,
      0,
      castShadow,
    );

    // Ten blazing suns arcing overhead ("十日居上")
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * (0.12 + (i / 9) * 0.76);
      const sx = Math.cos(a) * 1.15;
      const sy = 1.95 + Math.sin(a) * 0.92;
      const sun = addPart(g, new THREE.SphereGeometry(0.11, 8, 8), mats.sunGlow, sx, sy, -0.14, false);
      sun.userData.trait = 'nuchouSun';
      sun.userData.animRole = 'bob';
    }
    return g;
  },

  // 9. One-Armed Country (一臂国): Highland shrine + single-armed, single-eyed guardian & striped steed
  'yibi-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.32, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    addRealmPavilion(g, mats, castShadow, {
      y: 0.34,
      width: 1.02,
      depth: 0.86,
      wallHeight: 0.9,
      sides: 4,
      roofMat: mats.roofGold,
      wallMat: mats.stone,
      pillarMat: mats.bronze,
      roofRadius: 1.2,
      roofHeight: 0.5,
    });

    // Single-armed, single-eyed guardian
    const fig = new THREE.Group();
    fig.position.set(-0.42, 0.34, 0.74);
    addPart(fig, new THREE.CylinderGeometry(0.15, 0.21, 0.86, 8), mats.gold, 0, 0.43, 0, castShadow);
    const arm = addPart(
      fig,
      createTaperedTubeGeometry([new THREE.Vector3(0.16, 0.76, 0), new THREE.Vector3(0.36, 0.52, 0.14)], () => 0.055, 7, 6),
      mats.skinBronze,
      0,
      0,
      0,
      castShadow,
    );
    arm.userData.trait = 'yibiArm';
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.68, skinMat: mats.skinBronze, singleEye: true, crownStyle: 'topknot' });
    head.position.set(0, 1.02, 0.02);
    fig.add(head);
    g.add(fig);

    // Yellow tiger-striped steed beside guardian
    const horse = createQuadrupedBody(mats, mats.tigerFur, mats.clawDark, castShadow, {
      length: 0.82,
      width: 0.32,
      height: 0.54,
      legRadius: 0.05,
      hoofed: true,
    });
    horse.group.position.set(0.54, 0.34, 0.62);
    g.add(horse.group);
    return g;
  },

  // 10. Hollow-Bellied Country (无肠国): Tall northern slate tower + elongated translucent-jade figure
  'wuchang-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.08, 1.24, 0.32, 8), mats.darkSlate, 0, 0.16, 0, castShadow);
    addRealmPavilion(g, mats, castShadow, {
      y: 0.32,
      width: 0.96,
      depth: 0.84,
      wallHeight: 1.24,
      sides: 4,
      roofMat: mats.roofSlate,
      wallMat: mats.marble,
      pillarMat: mats.darkSlate,
      roofRadius: 1.18,
      roofHeight: 0.52,
    });

    const fig = new THREE.Group();
    fig.position.set(0, 0.32, 0.74);
    addPart(fig, new THREE.CylinderGeometry(0.13, 0.17, 1.32, 8), mats.jadeLight, 0, 0.66, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.64, crownStyle: 'topknot' });
    head.position.set(0, 1.48, 0.02);
    fig.add(head);
    g.add(fig);
    return g;
  },

  // 11. Black-Teeth Country (黑齿国): Bamboo pavilion flanked by 1 crimson + 1 emerald snake ("一赤一青")
  'heichi-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.32, 0.32, 8), mats.stone, 0, 0.16, 0, castShadow);
    addRealmPavilion(g, mats, castShadow, {
      y: 0.32,
      width: 1.08,
      depth: 0.92,
      wallHeight: 0.92,
      sides: 6,
      roofMat: mats.roofJade,
      wallMat: mats.darkSlate,
      pillarMat: mats.gold,
      roofRadius: 1.28,
      roofHeight: 0.54,
    });

    // Golden rice bowl offering on front terrace
    addPart(g, new THREE.CylinderGeometry(0.24, 0.16, 0.18, 10), mats.bronze, 0, 0.41, 0.72, castShadow);
    addPart(g, new THREE.SphereGeometry(0.2, 8, 6), mats.goldBlossom, 0, 0.48, 0.72, castShadow).scale.set(1, 0.55, 1);

    // One crimson snake & one emerald snake flanking ("一赤一青，在其旁")
    for (const [side, mat] of [
      [-1, mats.crimsonScale],
      [1, mats.emeraldScale],
    ] as const) {
      const sPts = [
        new THREE.Vector3(side * 0.78, 0.34, 0.42),
        new THREE.Vector3(side * 0.94, 0.72, 0.68),
        new THREE.Vector3(side * 0.74, 1.12, 0.82),
      ];
      const snake = addPart(g, createTaperedTubeGeometry(sPts, (t) => 0.08 * (1 - t * 0.35), 11, 7), mat, 0, 0, 0, castShadow);
      snake.userData.trait = 'heichiSnake';
      const sHead = createDragonSerpentHead(mats, mat, castShadow, { scale: 0.44 });
      sHead.position.set(side * 0.74, 1.16, 0.88);
      g.add(sHead);
    }
    return g;
  },

  // 12. Black-Legged Country (玄股国): Fish-scale-robed mariner flanked by twin sea birds ("使两鸟夹之")
  'xuangu-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.14, 1.28, 0.32, 8), mats.darkSlate, 0, 0.16, 0, castShadow);
    addRealmPavilion(g, mats, castShadow, {
      y: 0.32,
      width: 1.04,
      depth: 0.88,
      wallHeight: 0.92,
      sides: 4,
      roofMat: mats.roofSlate,
      wallMat: mats.stone,
      pillarMat: mats.waterCrystal,
      roofRadius: 1.24,
      roofHeight: 0.5,
    });

    const fig = new THREE.Group();
    fig.position.set(0, 0.32, 0.76);
    addPart(fig, new THREE.CylinderGeometry(0.16, 0.22, 0.46, 8), mats.obsidian, 0, 0.24, 0, castShadow); // Black lower legs
    addPart(fig, new THREE.CylinderGeometry(0.18, 0.22, 0.52, 8), mats.indigoScale, 0, 0.68, 0, castShadow); // Fish-skin tunic
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.68, crownStyle: 'topknot' });
    head.position.set(0, 1.12, 0.02);
    fig.add(head);

    for (const side of [-1, 1]) {
      const bird = new THREE.Group();
      bird.position.set(side * 0.46, 0.76, 0.04);
      addPart(bird, new THREE.SphereGeometry(0.14, 8, 7), mats.snowWhite, 0, 0, 0, castShadow).scale.set(0.8, 0.9, 1.4);
      const w = createSculptedWing(mats, mats.azurePlumage, mats.snowWhite, 0.42, 0.2, castShadow, 4);
      w.position.set(side * 0.1, 0.06, 0);
      if (side < 0) w.scale.x = -1;
      bird.add(w);
      bird.userData.trait = 'xuanguBird';
      bird.userData.animRole = 'bob';
      fig.add(bird);
    }
    g.add(fig);
    return g;
  },

  // 13. Eight Cassia Trees of Guilin (桂林八树): 8 distinct bronze-barked cassia trunks ("八树而成林")
  'guilin-cassias': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.36, 1.54, 0.3, 10), mats.jade, 0, 0.15, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.45, 0.54, 0.26, 8), mats.marble, 0, 0.42, 0, castShadow);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = 0.78 + (i % 2) * 0.16;
      const tx = Math.cos(a) * r;
      const tz = Math.sin(a) * r;
      const h = 1.9 + (i % 3) * 0.28;
      const trunk = addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(tx, 0.28, tz), new THREE.Vector3(tx * 1.12, 0.28 + h, tz * 1.12)],
          (t) => 0.11 * (1 - t * 0.48),
          8,
          6,
        ),
        mats.bark,
        0,
        0,
        0,
        castShadow,
      );
      trunk.userData.trait = 'cassiaTrunk';
      addPart(g, new THREE.DodecahedronGeometry(0.42, 1), mats.foliage, tx * 1.12, 0.28 + h + 0.16, tz * 1.12, castShadow).scale.set(1.25, 0.62, 1.25);
      addPart(g, new THREE.SphereGeometry(0.14, 7, 7), mats.goldBlossom, tx * 1.16, 0.28 + h + 0.36, tz * 1.16, false).userData.animRole = 'bob';
    }
    return g;
  },

  // 14. Shaohao (白帝少昊): White Sovereign of Autumn & Sunset Rays ("主司反景")
  shaohao: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.BoxGeometry(1.76, 0.28, 1.76), mats.marble, 0, 0.14, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.24, 0.24, 1.24), mats.gold, 0, 0.4, 0, castShadow);

    // Towering ivory-and-gold sovereign robe
    addPart(g, new THREE.CylinderGeometry(0.32, 0.5, 1.48, 10), mats.snowWhite, 0, 1.26, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.35, 0.44, 0.64, 10), mats.gold, 0, 1.54, 0.04, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.94, crownStyle: 'helmet', beard: true });
    head.position.set(0, 2.24, 0.04);
    g.add(head);

    // Sunset dial & bird standard
    const sunDial = addPart(g, new THREE.TorusGeometry(0.46, 0.055, 8, 22), mats.gold, 0.64, 1.92, 0.24, castShadow);
    sunDial.userData.animRole = 'spinSlow';
    addPart(g, new THREE.SphereGeometry(0.18, 9, 9), mats.sunGlow, 0.64, 1.92, 0.24, false);
    addPart(g, new THREE.CylinderGeometry(0.045, 0.055, 1.9, 6), mats.jadeLight, -0.68, 1.42, 0.18, castShadow);
    addPart(g, new THREE.ConeGeometry(0.14, 0.32, 6), mats.fiveColorPlumage, -0.68, 2.46, 0.18, castShadow);
    return g;
  },

  // 15. Houji (后稷): Lord of Millet cradling twin tall grain sheaves ("稷降以百谷")
  houji: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.38, 0.34, 8), mats.stone, 0, 0.17, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.86, 1.0, 0.26, 8), mats.jade, 0, 0.47, 0, castShadow);

    addPart(g, new THREE.CylinderGeometry(0.3, 0.46, 1.36, 10), mats.gold, 0, 1.28, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.92, crownStyle: 'topknot', beard: true });
    head.position.set(0, 2.2, 0.04);
    g.add(head);

    // Twin tall golden-jade grain sheaves ("百谷")
    for (const side of [-1, 1]) {
      const sheaf = new THREE.Group();
      sheaf.position.set(side * 0.58, 0.6, 0.24);
      addPart(sheaf, new THREE.CylinderGeometry(0.14, 0.2, 1.1, 8), mats.foliage, 0, 0.55, 0, castShadow);
      addPart(sheaf, new THREE.SphereGeometry(0.24, 9, 8), mats.goldBlossom, 0, 1.24, 0, castShadow).scale.set(0.9, 1.4, 0.9);
      sheaf.userData.trait = 'houjiSheaf';
      g.add(sheaf);
    }
    return g;
  },

  // 16. Yanwei (延维): Twin-headed purple-robed serpent spirit ("左右有首，衣紫衣，冠旃冠")
  yanwei: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.14, 0.42, castShadow, mats.jade));

    // Coiled chariot-shaft serpent arch supporting twin opposite upper necks
    const archPts = [
      new THREE.Vector3(-0.68, 1.56, 0.08),
      new THREE.Vector3(-0.56, 0.84, 0.24),
      new THREE.Vector3(0, 0.62, -0.24),
      new THREE.Vector3(0.56, 0.84, 0.24),
      new THREE.Vector3(0.68, 1.56, 0.08),
    ];
    addPart(g, createTaperedTubeGeometry(archPts, () => 0.2, 22, 8), mats.purpleBark, 0, 0, 0, castShadow);

    for (const side of [-1, 1]) {
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.76, crownStyle: 'helmet' });
      head.position.set(side * 0.68, 1.82, 0.08);
      head.rotation.y = side * 0.35;
      head.userData.trait = 'yanweiHead';
      g.add(head);
    }
    const orb = addPart(g, new THREE.OctahedronGeometry(0.2, 0), mats.gold, 0, 1.38, 0.1, false);
    orb.userData.animRole = 'bob';
    return g;
  },

  // 17. Guanguan (灌灌): Jade-breasted Qingqiu clarity dove ("其状如鸠")
  guanguan: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 0.88, 0.4, castShadow, mats.marble));

    addPart(g, new THREE.SphereGeometry(0.32, 10, 8), mats.jadeLight, 0, 0.82, 0, castShadow).scale.set(0.86, 0.92, 1.35);
    addPart(g, new THREE.SphereGeometry(0.18, 9, 8), mats.snowWhite, 0, 1.18, 0.28, castShadow);
    const beak = addPart(g, new THREE.ConeGeometry(0.05, 0.18, 6), mats.gold, 0, 1.18, 0.48, castShadow);
    beak.rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      const w = createSculptedWing(mats, mats.jadeLight, mats.snowWhite, 0.72, 0.28, castShadow, 4);
      w.position.set(side * 0.24, 0.94, 0);
      w.rotation.z = side * 0.36;
      if (side < 0) w.scale.x = -1;
      w.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(w);
    }
    return g;
  },

  // 18. Shirou (视肉): Bronze tripod bowl cradling crimson two-eyed ox-liver marvel ("形如牛肝，有两目")
  shirou: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.88, 1.02, 0.26, 8), mats.stone, 0, 0.13, 0, castShadow);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      addPart(g, new THREE.CylinderGeometry(0.055, 0.04, 0.42, 6), mats.bronze, Math.cos(a) * 0.38, 0.46, Math.sin(a) * 0.38, castShadow);
    }
    addPart(g, new THREE.CylinderGeometry(0.58, 0.42, 0.34, 12), mats.bronze, 0, 0.76, 0, castShadow);

    const flesh = addPart(g, new THREE.SphereGeometry(0.46, 12, 9), mats.crimson, 0, 1.12, 0, castShadow);
    flesh.scale.set(1.16, 0.76, 0.96);
    for (const side of [-1, 1]) {
      const eye = addPart(g, new THREE.SphereGeometry(0.085, 8, 8), mats.eyeGold, side * 0.22, 1.24, 0.34, false);
      eye.userData.trait = 'shirouEye';
      addPart(g, new THREE.SphereGeometry(0.042, 6, 6), mats.eyeDark, side * 0.22, 1.24, 0.41, false);
    }
    return g;
  },

  // 19. Luan Bird (鸾鸟): Five-colored peace phoenix ("状如翟而五采文")
  'luan-niao': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 0.96, 0.38, castShadow, mats.gold));

    addPart(g, new THREE.SphereGeometry(0.32, 10, 8), mats.fiveColorPlumage, 0, 0.96, 0.06, castShadow).scale.set(0.84, 0.96, 1.38);
    addPart(
      g,
      createTaperedTubeGeometry([new THREE.Vector3(0, 1.12, 0.28), new THREE.Vector3(0, 1.56, 0.46)], (t) => 0.11 * (1 - t * 0.25), 9, 6),
      mats.fiveColorPlumage,
      0,
      0,
      0,
      castShadow,
    );
    addPart(g, new THREE.SphereGeometry(0.16, 9, 8), mats.goldPlumage, 0, 1.62, 0.52, castShadow);
    addPart(g, new THREE.ConeGeometry(0.045, 0.18, 6), mats.gold, 0, 1.6, 0.7, castShadow).rotation.x = Math.PI / 2;
    for (let i = -1; i <= 1; i++) {
      const crest = addPart(g, new THREE.ConeGeometry(0.032, 0.28, 5), mats.fiveColorPlumage, i * 0.06, 1.82, 0.44, castShadow);
      crest.rotation.x = -0.35;
    }
    for (const side of [-1, 1]) {
      const w = createSculptedWing(mats, mats.fiveColorPlumage, mats.goldPlumage, 0.88, 0.34, castShadow, 5);
      w.position.set(side * 0.24, 1.08, 0.08);
      w.rotation.z = side * 0.34;
      if (side < 0) w.scale.x = -1;
      w.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(w);
    }
    const tail = addPart(
      g,
      createTaperedTubeGeometry([new THREE.Vector3(0, 0.86, -0.32), new THREE.Vector3(0, 1.24, -1.04)], (t) => 0.12 * (1 - t * 0.65), 10, 6),
      mats.fiveColorPlumage,
      0,
      0,
      0,
      castShadow,
    );
    tail.userData.animRole = 'bob';
    return g;
  },

  // 20. Yanlong (晏龙): Celestial minstrel cradling an inlaid Qin zither ("晏龙是为琴瑟")
  yanlong: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.96, 1.1, 0.28, 8), mats.marble, 0, 0.14, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 0.94, 9), mats.jade, 0, 0.75, -0.1, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.82, crownStyle: 'topknot' });
    head.position.set(0, 1.44, -0.06);
    g.add(head);

    // Carved Qin zither resting across bronze dais
    const zither = addPart(g, new THREE.BoxGeometry(1.18, 0.1, 0.34), mats.gold, 0, 0.86, 0.34, castShadow);
    zither.userData.trait = 'yanlongZither';
    addPart(g, new THREE.BoxGeometry(0.96, 0.04, 0.22), mats.obsidian, 0, 0.92, 0.34, castShadow);
    return g;
  },
};
