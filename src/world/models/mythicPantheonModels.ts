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
  createTaperedTubeGeometry,
} from '../sculpturePrimitives';

/** Helper: sculpted curved-eave pavilion for overseas nations & imperial altars */
function addPantheonPavilion(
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
    addPart(
      g,
      new THREE.CylinderGeometry(width * 0.45, width * 0.48, wallHeight, sides),
      wallMat,
      0,
      y + wallHeight * 0.5,
      0,
      castShadow,
    );
    const pGeo = new THREE.CylinderGeometry(0.05, 0.06, wallHeight, 6);
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      addPart(
        g,
        pGeo,
        pillarMat,
        Math.cos(a) * width * 0.55,
        y + wallHeight * 0.5,
        Math.sin(a) * width * 0.55,
        castShadow,
      );
    }
  } else {
    addPart(
      g,
      new THREE.BoxGeometry(width * 0.78, wallHeight, depth * 0.78),
      wallMat,
      0,
      y + wallHeight * 0.5,
      0,
      castShadow,
    );
    const pGeo = new THREE.CylinderGeometry(0.055, 0.065, wallHeight, 7);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addPart(
          g,
          pGeo,
          pillarMat,
          sx * width * 0.46,
          y + wallHeight * 0.5,
          sz * depth * 0.46,
          castShadow,
        );
      }
    }
  }

  addPart(
    g,
    new THREE.CylinderGeometry(roofRadius * 0.6, roofRadius * 0.54, 0.12, sides === 4 ? 8 : sides),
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
 * Bespoke watertight 3D builders for the 20 world & nested entities
 * in the Mythic Pantheon Pack (the 4 sea entities are built in buildSeaSculpture).
 */
export const MYTHIC_PANTHEON_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Changyou (长右): Silver-furred ape with four keen ears over flood-crag ("状如禺而四耳")
  changyou: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.04, 0.42, castShadow, mats.waterCrystal));
    const wave = addPart(g, new THREE.TorusGeometry(0.95, 0.06, 7, 22), mats.waterCrystal, 0, 0.18, 0, false);
    wave.rotation.x = Math.PI / 2;

    // Seated crouching ape torso & limbs
    addPart(g, new THREE.CylinderGeometry(0.28, 0.36, 0.88, 9), mats.silver, 0, 0.86, -0.06, castShadow);
    for (const side of [-1, 1]) {
      // Forearms resting forward
      addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(side * 0.3, 1.16, -0.02), new THREE.Vector3(side * 0.38, 0.54, 0.36)],
          () => 0.085,
          7,
          6,
        ),
        mats.silver,
        0,
        0,
        0,
        castShadow,
      );
      // Folded hind knees
      addPart(g, new THREE.SphereGeometry(0.16, 8, 7), mats.silver, side * 0.28, 0.56, 0.18, castShadow).scale.set(
        0.8,
        1.1,
        1.25,
      );
    }

    const head = new THREE.Group();
    head.position.set(0, 1.54, 0.12);
    addPart(head, new THREE.SphereGeometry(0.24, 10, 8), mats.silver, 0, 0, 0, castShadow);
    addPart(head, new THREE.SphereGeometry(0.14, 8, 7), mats.skin, 0, -0.05, 0.17, castShadow);
    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.032, 6, 6), mats.eyeGold, side * 0.09, 0.05, 0.21, false);
      // Two stacked ears per side = FOUR ears ("四耳")
      for (const row of [0, 1]) {
        const ear = addPart(
          head,
          new THREE.ConeGeometry(0.075, 0.24, 6),
          mats.ivoryFur,
          side * (0.26 + row * 0.02),
          0.02 + row * 0.17,
          -0.02 - row * 0.04,
          castShadow,
        );
        ear.rotation.z = -side * (1.1 - row * 0.3);
        ear.scale.set(0.85, 1, 0.45);
        ear.userData.trait = 'changyouEar';
      }
    }
    g.add(head);

    const tailPts = [
      new THREE.Vector3(0, 0.54, -0.34),
      new THREE.Vector3(0.22, 0.92, -0.68),
      new THREE.Vector3(0.08, 1.38, -0.62),
    ];
    addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.065 * (1 - t * 0.4), 10, 6), mats.silver, 0, 0, 0, castShadow)
      .userData.animRole = 'tailSway';
    return g;
  },

  // 2. Lili (狸力): Boar-snouted burrower with four heel rooster-spurs ("状如豚，有距")
  lili: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.sandGold, 1.06, 0.34, castShadow, mats.stone));
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.boarHide,
      mats.clawDark,
      castShadow,
      { length: 1.46, width: 0.66, height: 0.92, legRadius: 0.095, hoofed: true, stance: 'standing' },
    );
    body.position.y = 0.32;
    g.add(body);

    // Snout & upturned tusks
    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.26, neckAnchor.z + 0.2);
    addPart(head, new THREE.SphereGeometry(0.24, 10, 8), mats.boarHide, 0, 0, 0, castShadow);
    const snout = addPart(head, new THREE.CylinderGeometry(0.11, 0.14, 0.28, 8), mats.cinnabarTip, 0, -0.04, 0.24, castShadow);
    snout.rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.032, 0.18, 5), mats.ivoryHorn, side * 0.12, -0.02, 0.28, castShadow).rotation.z =
        -side * 0.45;
      addPart(head, new THREE.ConeGeometry(0.06, 0.18, 5), mats.boarHide, side * 0.16, 0.2, -0.02, castShadow);
      addPart(head, new THREE.SphereGeometry(0.032, 6, 6), mats.eyeGold, side * 0.12, 0.06, 0.18, false);
    }
    g.add(head);

    // Prominent rooster heel spurs on all 4 legs ("有距")
    for (const [sx, sz] of [
      [-0.25, 0.42],
      [0.25, 0.42],
      [-0.25, -0.44],
      [0.25, -0.44],
    ]) {
      const spur = addPart(g, new THREE.ConeGeometry(0.045, 0.24, 6), mats.gold, sx, 0.5, sz - 0.14, castShadow);
      spur.rotation.x = -Math.PI * 0.45;
      spur.userData.trait = 'liliSpur';
    }

    const tPts = [
      new THREE.Vector3(0, tailAnchor.y + 0.32, tailAnchor.z),
      new THREE.Vector3(0.12, tailAnchor.y + 0.5, tailAnchor.z - 0.2),
    ];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.045 * (1 - t * 0.4), 7, 5), mats.boarHide, 0, 0, 0, castShadow);
    return g;
  },

  // 3. Jiao (狡): Leopard-spotted harvest hound wearing sweeping ox horns ("如犬而豹文，其角如牛")
  jiao: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jadeLight, 0.98, 0.34, castShadow, mats.marble));
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.leopardFur,
      mats.clawDark,
      castShadow,
      { length: 1.56, width: 0.56, height: 1.06, legRadius: 0.082, stance: 'standing' },
    );
    body.position.y = 0.32;
    g.add(body);

    const neckPts = [
      new THREE.Vector3(neckAnchor.x, neckAnchor.y + 0.32, neckAnchor.z),
      new THREE.Vector3(0, neckAnchor.y + 0.68, neckAnchor.z + 0.2),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.17 - t * 0.03, 8, 7), mats.leopardFur, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.74, neckAnchor.z + 0.28);
    addPart(head, new THREE.SphereGeometry(0.19, 10, 8), mats.leopardFur, 0, 0, 0, castShadow);
    const muzzle = addPart(head, new THREE.ConeGeometry(0.11, 0.3, 7), mats.leopardFur, 0, -0.04, 0.22, castShadow);
    muzzle.rotation.x = Math.PI * 0.52;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.03, 6, 6), mats.eyeGold, side * 0.09, 0.05, 0.16, false);
      // Sweeping ivory ox horns ("其角如牛")
      const hornPts = [
        new THREE.Vector3(side * 0.12, 0.14, 0),
        new THREE.Vector3(side * 0.32, 0.32, 0.08),
        new THREE.Vector3(side * 0.26, 0.5, 0.22),
      ];
      const horn = addPart(
        head,
        createTaperedTubeGeometry(hornPts, (t) => 0.055 * (1 - t * 0.72), 9, 6),
        mats.ivoryHorn,
        0,
        0,
        0,
        castShadow,
      );
      horn.userData.trait = 'jiaoHorn';
    }
    g.add(head);

    const tPts = [
      new THREE.Vector3(0, tailAnchor.y + 0.32, tailAnchor.z),
      new THREE.Vector3(0, tailAnchor.y + 0.64, tailAnchor.z - 0.36),
      new THREE.Vector3(0.08, tailAnchor.y + 0.9, tailAnchor.z - 0.5),
    ];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.095 * (1 - t * 0.4), 10, 6), mats.leopardFur, 0, 0, 0, castShadow)
      .userData.animRole = 'tailSway';
    return g;
  },

  // 4. Zhuhuai (诸怀): Massive ox with four horns, human eyes, and boar ears ("四角、人目、彘耳")
  zhuhuai: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.darkHide,
      mats.clawDark,
      castShadow,
      { length: 1.82, width: 0.78, height: 1.24, legRadius: 0.115, hoofed: true, stance: 'standing' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.26, neckAnchor.z + 0.24)];
    addPart(g, createTaperedTubeGeometry(neckPts, () => 0.26, 8, 7), mats.darkHide, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.3, neckAnchor.z + 0.36);
    addPart(head, new THREE.BoxGeometry(0.42, 0.36, 0.46), mats.darkHide, 0, 0, 0, castShadow);
    for (const side of [-1, 1]) {
      // Human eyes ("人目")
      addPart(head, new THREE.SphereGeometry(0.055, 8, 6), mats.eyeWhite, side * 0.14, 0.06, 0.22, false);
      addPart(head, new THREE.SphereGeometry(0.028, 6, 6), mats.eyeDark, side * 0.145, 0.06, 0.255, false);
      // Boar ears ("彘耳")
      const ear = addPart(head, new THREE.ConeGeometry(0.075, 0.24, 5), mats.boarHide, side * 0.28, 0.14, -0.06, castShadow);
      ear.rotation.z = -side * 1.15;
      // Four horns ("四角") — front lower pair & upper brow pair
      for (const pair of [0, 1]) {
        const hPts = [
          new THREE.Vector3(side * (0.14 + pair * 0.05), 0.18 + pair * 0.06, 0.1 - pair * 0.16),
          new THREE.Vector3(side * (0.34 + pair * 0.08), 0.38 + pair * 0.16, 0.22 - pair * 0.18),
        ];
        const horn = addPart(
          head,
          createTaperedTubeGeometry(hPts, (t) => 0.062 * (1 - t * 0.72), 8, 6),
          mats.ivoryHorn,
          0,
          0,
          0,
          castShadow,
        );
        horn.userData.trait = 'zhuhuaiHorn';
      }
    }
    g.add(head);

    const tPts = [tailAnchor, new THREE.Vector3(0, tailAnchor.y - 0.22, tailAnchor.z - 0.36)];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.06 * (1 - t * 0.4), 7, 5), mats.darkHide, 0, 0, 0, castShadow);
    return g;
  },

  // 5. Longzhi (蠪侄): Nine-headed, nine-tailed fox with tiger claws ("九尾、九首、虎爪")
  longzhi: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.cinnabarTip,
      mats.clawDark,
      castShadow,
      { length: 1.68, width: 0.64, height: 1.08, legRadius: 0.105, stance: 'prowling' },
    );
    g.add(body);

    // Nine fanned vulpine heads ("九首")
    for (let i = 0; i < 9; i++) {
      const fan = (i / 8) * 2 - 1;
      const arch = 1 - Math.abs(fan) * 0.35;
      const tipX = fan * 0.72;
      const tipY = neckAnchor.y + 0.42 + arch * 0.44 + (i % 2) * 0.14;
      const tipZ = neckAnchor.z + 0.34 + (1 - Math.abs(fan)) * 0.18;

      const neckPts = [
        neckAnchor,
        new THREE.Vector3(tipX * 0.55, neckAnchor.y + 0.32, neckAnchor.z + 0.18),
        new THREE.Vector3(tipX, tipY, tipZ),
      ];
      addPart(
        g,
        createTaperedTubeGeometry(neckPts, (t) => 0.072 * (1 - t * 0.35), 9, 6),
        i % 2 === 0 ? mats.cinnabarTip : mats.crimson,
        0,
        0,
        0,
        castShadow,
      );

      const hd = new THREE.Group();
      hd.position.set(tipX, tipY, tipZ);
      hd.rotation.y = fan * 0.35;
      addPart(hd, new THREE.SphereGeometry(0.11, 7, 6), mats.cinnabarTip, 0, 0, 0, castShadow);
      const snout = addPart(hd, new THREE.ConeGeometry(0.06, 0.16, 5), mats.ivoryFur, 0, -0.02, 0.12, castShadow);
      snout.rotation.x = Math.PI / 2;
      addPart(hd, new THREE.SphereGeometry(0.02, 5, 5), mats.eyeGold, 0.05, 0.03, 0.09, false);
      addPart(hd, new THREE.SphereGeometry(0.02, 5, 5), mats.eyeGold, -0.05, 0.03, 0.09, false);
      hd.userData.trait = 'longzhiHead';
      g.add(hd);
    }

    // Nine billowing fox tails ("九尾")
    for (let i = 0; i < 9; i++) {
      const fan = (i / 8) * 2 - 1;
      const tPts = [
        tailAnchor,
        new THREE.Vector3(fan * 0.42, tailAnchor.y + 0.34, tailAnchor.z - 0.36),
        new THREE.Vector3(fan * 0.86, tailAnchor.y + 0.72 + (1 - Math.abs(fan)) * 0.32, tailAnchor.z - 0.68),
      ];
      const tail = addPart(
        g,
        createTaperedTubeGeometry(tPts, (t) => 0.072 * Math.sin(t * Math.PI * 0.8 + 0.25), 10, 6),
        i % 2 === 0 ? mats.cinnabarTip : mats.ivoryFur,
        0,
        0,
        0,
        castShadow,
      );
      tail.userData.trait = 'longzhiTail';
      tail.userData.animRole = 'tailSway';
    }
    return g;
  },

  // 6. Fire-Eating Country (厌火国): Obsidian volcanic guardian exhaling flame jet before basalt hall ("兽身黑色，生火出其口中")
  'yanhuo-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.36, 0.34, 8), mats.obsidian, 0, 0.17, 0, castShadow);
    addPantheonPavilion(g, mats, castShadow, {
      y: 0.34,
      width: 1.06,
      depth: 0.9,
      wallHeight: 0.88,
      sides: 4,
      roofMat: mats.roofSlate,
      wallMat: mats.darkSlate,
      pillarMat: mats.vermilion,
      roofRadius: 1.24,
      roofHeight: 0.5,
    });

    // Obsidian fire-breathing guardian in front
    addPart(g, new THREE.CylinderGeometry(0.24, 0.34, 0.82, 8), mats.obsidian, 0, 0.76, 0.84, castShadow);
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.76,
      skinMat: mats.obsidian,
      crownStyle: 'flame',
      tigerFangs: true,
    });
    head.position.set(0, 1.36, 0.88);
    g.add(head);

    // Living fire plume issuing from the mouth ("生火出其口中")
    const flameJet = addPart(g, new THREE.ConeGeometry(0.18, 0.68, 7), mats.fireGlow, 0, 1.32, 1.32, false);
    flameJet.rotation.x = Math.PI / 2;
    flameJet.userData.animRole = 'bob';
    return g;
  },

  // 7. Country of Xuanyuan (轩辕之国): Human-faced serpent-tailed sovereign whose tail coils overhead ("人面蛇身，尾交首上")
  'xuanyuan-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.2, 1.36, 0.32, 10), mats.jade, 0, 0.16, 0, castShadow);
    addPantheonPavilion(g, mats, castShadow, {
      y: 0.32,
      width: 0.96,
      depth: 0.96,
      wallHeight: 0.86,
      sides: 8,
      roofMat: mats.roofGold,
      wallMat: mats.marble,
      pillarMat: mats.jade,
      roofRadius: 1.14,
      roofHeight: 0.48,
    });

    // Foreground sovereign with serpent tail looping high over the head ("尾交首上")
    const tailPts = [
      new THREE.Vector3(-0.34, 0.36, 0.82),
      new THREE.Vector3(0.28, 0.56, 0.84),
      new THREE.Vector3(0, 1.06, 0.86),
      new THREE.Vector3(0.32, 1.66, 0.72),
      new THREE.Vector3(0, 1.98, 0.84),
      new THREE.Vector3(-0.28, 1.72, 0.92),
    ];
    addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.14 * (1 - t * 0.55), 18, 7), mats.emeraldScale, 0, 0, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.78, crownStyle: 'topknot' });
    head.position.set(0, 1.44, 0.9);
    g.add(head);
    return g;
  },

  // 8. Kingdom of Shaman Xian (巫咸国): Stepped jade Dengbao altar with priest holding green & red serpents ("右手操青蛇，左手操赤蛇")
  'shaman-xian': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.14, 0.54, castShadow, mats.marble));
    addPart(g, new THREE.CylinderGeometry(0.76, 0.92, 0.24, 8), mats.marble, 0, 0.64, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.54, 0.66, 0.22, 8), mats.jadeLight, 0, 0.86, 0, castShadow);

    // Shaman Xian in ceremonial vestments
    addPart(g, new THREE.CylinderGeometry(0.24, 0.42, 0.98, 9), mats.vermilion, 0, 1.44, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(side * 0.24, 1.82, 0), new THREE.Vector3(side * 0.56, 1.66, 0.22)],
          () => 0.08,
          6,
          6,
        ),
        mats.jade,
        0,
        0,
        0,
        castShadow,
      );
      // Right hand green serpent, left hand crimson serpent
      const sPts = [
        new THREE.Vector3(side * 0.56, 1.36, 0.22),
        new THREE.Vector3(side * 0.66, 1.72, 0.3),
        new THREE.Vector3(side * 0.52, 2.08, 0.24),
      ];
      addPart(
        g,
        createTaperedTubeGeometry(sPts, (t) => 0.048 * (1 - t * 0.35), 10, 6),
        side < 0 ? mats.emeraldScale : mats.crimsonScale,
        0,
        0,
        0,
        castShadow,
      );
    }
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.9, crownStyle: 'topknot', beard: true });
    head.position.set(0, 2.18, 0.04);
    g.add(head);
    return g;
  },

  // 9. Long-Eared Country (聂耳之国): Guardian holding twin long ears flanked by paired striped tigers ("使两文虎...两手聂其耳")
  'nieer-country': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.24, 0.38, castShadow, mats.waterCrystal));
    addPart(g, new THREE.BoxGeometry(1.75, 0.18, 1.36), mats.stone, 0, 0.46, 0, castShadow);

    // Central long-eared guardian
    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 0.96, 8), mats.bronze, 0, 1.02, -0.08, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.86, crownStyle: 'topknot' });
    head.position.set(0, 1.74, -0.06);
    g.add(head);

    // Massive drooping ears held in both hands ("两手聂其耳")
    for (const side of [-1, 1]) {
      const earPts = [
        new THREE.Vector3(side * 0.22, 1.74, -0.06),
        new THREE.Vector3(side * 0.42, 1.44, 0.04),
        new THREE.Vector3(side * 0.32, 1.02, 0.14),
      ];
      addPart(g, createTaperedTubeGeometry(earPts, (t) => 0.085 * (1 - t * 0.25), 9, 6), mats.skin, 0, 0, 0, castShadow);
      addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(side * 0.24, 1.38, -0.04), new THREE.Vector3(side * 0.34, 1.06, 0.14)],
          () => 0.07,
          6,
          6,
        ),
        mats.skin,
        0,
        0,
        0,
        castShadow,
      );

      // Twin flanking striped tigers ("两文虎")
      const tiger = addPart(
        g,
        new THREE.SphereGeometry(0.26, 9, 8),
        mats.tigerFur,
        side * 0.64,
        0.74,
        0.24,
        castShadow,
      );
      tiger.scale.set(0.78, 0.82, 1.42);
      tiger.userData.trait = 'nieerTiger';
      addPart(g, new THREE.SphereGeometry(0.14, 8, 7), mats.tigerFur, side * 0.64, 0.96, 0.56, castShadow);
    }
    return g;
  },

  // 10. Mount Cangwu (苍梧之山): Twin emerald burial peaks with imperial shrine & dancing phoenixes ("苍梧之山，帝舜葬于阳")
  'mount-cangwu': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.36, 1.54, 0.32, 10), mats.stone, 0, 0.16, 0, castShadow);

    // Twin soaring jade-cypress mountain peaks
    for (const side of [-1, 1]) {
      const peak = createMountainCrag(
        side < 0 ? mats.jade : mats.darkSlate,
        0.64,
        1.56 + (side < 0 ? 0.22 : 0),
        castShadow,
        mats.foliage,
      );
      peak.position.set(side * 0.68, 0.3, 0);
      g.add(peak);

      // Singing & dancing phoenix perched atop each peak
      const bird = new THREE.Group();
      bird.position.set(side * 0.68, 1.98 + (side < 0 ? 0.22 : 0), 0.04);
      addPart(bird, new THREE.SphereGeometry(0.14, 8, 7), mats.fiveColorPlumage, 0, 0, 0, castShadow).scale.set(
        0.85,
        0.85,
        1.35,
      );
      addPart(bird, new THREE.ConeGeometry(0.05, 0.24, 5), mats.gold, 0, 0.14, 0.16, castShadow).rotation.x =
        Math.PI * 0.35;
      bird.userData.animRole = 'bob';
      g.add(bird);
    }

    // Central imperial Shun memorial hall spanning the saddle
    addPantheonPavilion(g, mats, castShadow, {
      y: 0.32,
      width: 0.72,
      depth: 0.72,
      wallHeight: 0.68,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 0.86,
      roofHeight: 0.42,
    });
    return g;
  },

  // 11. Mount Jishi (积石之山): Stacked granite gorge pierced by carved stone gate pouring River torrents ("其下有石门，河水冒以西流")
  'mount-jishi': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.24, 1.44, 0.28, 10), mats.darkSlate, 0, 0.14, 0, castShadow);

    // Twin stacked granite gate monoliths
    for (const side of [-1, 1]) {
      const col = createMountainCrag(mats.stone, 0.48, 2.05, castShadow, mats.darkSlate);
      col.position.set(side * 0.64, 0.24, 0);
      g.add(col);
    }
    // Stone lintel beam capping the portal ("石门")
    addPart(g, new THREE.BoxGeometry(1.62, 0.38, 0.68), mats.stone, 0, 2.28, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.2, 0.28, 0.52), mats.darkSlate, 0, 2.6, 0, castShadow);

    // Surging Yellow River waterfall arcing through the gate
    const riverPts = [
      new THREE.Vector3(0, 1.38, -0.58),
      new THREE.Vector3(0, 0.92, 0.02),
      new THREE.Vector3(0, 0.34, 0.72),
      new THREE.Vector3(0, 0.18, 1.24),
    ];
    addPart(
      g,
      createTaperedTubeGeometry(riverPts, (t) => 0.36 * (0.65 + t * 0.55), 14, 7, { squashY: 0.42 }),
      mats.waterCrystal,
      0,
      0,
      0,
      false,
    );
    return g;
  },

  // 12. Huangdi (黄帝): Supreme Yellow Emperor enthroned with gui-scepter beneath dragon canopy
  huangdi: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.BoxGeometry(1.9, 0.28, 1.9), mats.marble, 0, 0.14, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.36, 0.26, 1.36), mats.gold, 0, 0.41, 0, castShadow);

    // Imperial dragon-robed torso
    addPart(g, new THREE.CylinderGeometry(0.32, 0.52, 1.22, 10), mats.gold, 0, 1.14, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.34, 0.3, 0.44, 8), mats.jade, 0, 1.88, 0, castShadow);

    // Raised jade gui-scepter ("玉膏/瑞圭")
    for (const side of [-1, 1]) {
      addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(side * 0.34, 1.98, 0.02), new THREE.Vector3(side * 0.28, 1.72, 0.38)],
          () => 0.085,
          6,
          6,
        ),
        mats.gold,
        0,
        0,
        0,
        castShadow,
      );
    }
    addPart(g, new THREE.BoxGeometry(0.14, 0.68, 0.06), mats.jadeLight, 0, 1.94, 0.44, castShadow);

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.98,
      crownStyle: 'sheng',
      beard: true,
    });
    head.position.set(0, 2.34, 0.04);
    g.add(head);

    // Imperial dragon canopy crest behind the Emperor
    const dHead = createDragonSerpentHead(mats, mats.gold, castShadow, {
      scale: 0.64,
      horned: true,
      whiskers: true,
    });
    dHead.position.set(0, 2.95, -0.36);
    g.add(dHead);
    return g;
  },

  // 13. Yandi — Flame Emperor (炎帝): Flame-crowned sovereign with bronze tripod & golden grain sheaves
  'yandi-shennong': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.crimson, 1.14, 0.44, castShadow, mats.sandGold));

    // Flame Emperor torso
    addPart(g, new THREE.CylinderGeometry(0.28, 0.46, 1.12, 9), mats.vermilion, 0, 0.98, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.3, 0.26, 0.42, 8), mats.gold, 0, 1.68, 0, castShadow);

    // Right arm holds golden five-grain stalks ("百谷"); left arm tends medicinal flame tripod
    addPart(
      g,
      createTaperedTubeGeometry(
        [new THREE.Vector3(-0.3, 1.78, 0), new THREE.Vector3(-0.56, 1.56, 0.24)],
        () => 0.08,
        6,
        6,
      ),
      mats.vermilion,
      0,
      0,
      0,
      castShadow,
    );
    addPart(g, new THREE.CylinderGeometry(0.04, 0.05, 0.72, 6), mats.goldBlossom, -0.62, 1.84, 0.28, castShadow);
    addPart(g, new THREE.SphereGeometry(0.16, 7, 7), mats.goldBlossom, -0.62, 2.22, 0.28, castShadow);

    addPart(
      g,
      createTaperedTubeGeometry(
        [new THREE.Vector3(0.3, 1.78, 0), new THREE.Vector3(0.56, 1.56, 0.24)],
        () => 0.08,
        6,
        6,
      ),
      mats.vermilion,
      0,
      0,
      0,
      castShadow,
    );
    // Bronze ding medicinal cauldron glowing with fire
    addPart(g, new THREE.CylinderGeometry(0.2, 0.14, 0.28, 8), mats.bronze, 0.6, 1.52, 0.28, castShadow);
    const ember = addPart(g, new THREE.OctahedronGeometry(0.14, 0), mats.fireGlow, 0.6, 1.74, 0.28, false);
    ember.userData.animRole = 'bob';

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.94,
      crownStyle: 'flame',
      beard: true,
    });
    head.position.set(0, 2.14, 0.04);
    g.add(head);
    return g;
  },

  // 14. Zhuanxu (颛顼): Northern sovereign holding twin opposing heaven & earth armillary rings ("重献上天，黎邛下地")
  zhuanxu: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.obsidian, 1.12, 0.44, castShadow, mats.jade));
    addPart(g, new THREE.CylinderGeometry(0.28, 0.46, 1.18, 9), mats.darkSlate, 0, 1.0, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.3, 0.26, 0.44, 8), mats.jade, 0, 1.72, 0, castShadow);

    for (const side of [-1, 1]) {
      addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(side * 0.3, 1.82, 0), new THREE.Vector3(side * 0.54, 1.56, 0.2)],
          () => 0.085,
          6,
          6,
        ),
        mats.jade,
        0,
        0,
        0,
        castShadow,
      );
    }

    // Cosmic Heaven-and-Earth separating armillary rings
    const skyRing = addPart(g, new THREE.TorusGeometry(0.92, 0.055, 8, 24), mats.gold, 0, 2.16, 0, false);
    skyRing.rotation.x = Math.PI / 2;
    skyRing.userData.animRole = 'spinSlow';

    const earthRing = addPart(g, new THREE.TorusGeometry(0.98, 0.06, 8, 24), mats.jadeLight, 0, 0.88, 0, false);
    earthRing.rotation.x = Math.PI / 2;

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.94,
      crownStyle: 'helmet',
      beard: true,
    });
    head.position.set(0, 2.2, 0.04);
    g.add(head);
    return g;
  },

  // 15. Di Jun (帝俊): High Sky Sovereign raising sun & moon orbs framed by nine sacred bamboo stalks
  dijun: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.34, 0.34, 10), mats.marble, 0, 0.17, 0, castShadow);

    // Sacred Eastern bamboo grove behind Di Jun ("帝俊竹林")
    for (let i = -2; i <= 2; i++) {
      addPart(g, new THREE.CylinderGeometry(0.04, 0.048, 2.35 - Math.abs(i) * 0.18, 6), mats.jadeLight, i * 0.28, 1.42, -0.58, castShadow);
    }

    addPart(g, new THREE.CylinderGeometry(0.28, 0.44, 1.12, 9), mats.jade, 0, 0.9, 0.08, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.3, 0.26, 0.44, 8), mats.gold, 0, 1.62, 0.08, castShadow);

    // Raised arms holding twin cosmic orbs: Sun (left) & Moon (right)
    for (const side of [-1, 1]) {
      addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(side * 0.28, 1.72, 0.08), new THREE.Vector3(side * 0.66, 2.02, 0.2)],
          () => 0.08,
          6,
          6,
        ),
        mats.jade,
        0,
        0,
        0,
        castShadow,
      );
      const orb = addPart(
        g,
        new THREE.SphereGeometry(0.2, 10, 10),
        side < 0 ? mats.sunGlow : mats.snowWhite,
        side * 0.7,
        2.32,
        0.22,
        false,
      );
      orb.userData.animRole = 'bob';
    }

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.94,
      crownStyle: 'sheng',
      beard: true,
    });
    head.position.set(0, 2.08, 0.12);
    g.add(head);
    return g;
  },

  // 16. Houyi (后羿): Hero archer drawing sweeping vermilion bow skyward at target sun-orb ("赐羿彤弓素矰")
  houyi: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.06, 0.38, castShadow, mats.bronze));

    // Heroic standing figure
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.11, 0.12, 0.68, 7), mats.bronze, side * 0.22, 0.68, 0, castShadow);
    }
    addPart(g, new THREE.CylinderGeometry(0.26, 0.34, 0.92, 8), mats.vermilion, 0, 1.4, 0, castShadow);

    // Sweeping lacquered vermilion recurve bow ("彤弓") & white-corded arrow ("素矰")
    const bowPts = [
      new THREE.Vector3(0.42, 1.12, 0.64),
      new THREE.Vector3(0.68, 1.76, 0.48),
      new THREE.Vector3(0.42, 2.38, 0.24),
    ];
    addPart(g, createTaperedTubeGeometry(bowPts, (t) => 0.055 * (0.7 + Math.sin(t * Math.PI) * 0.5), 14, 6), mats.crimson, 0, 0, 0, castShadow);
    // Arrow aimed diagonally upward
    const arrow = addPart(g, new THREE.CylinderGeometry(0.025, 0.025, 1.35, 6), mats.snowWhite, 0.54, 1.88, 0.5, castShadow);
    arrow.rotation.x = 0.55;
    arrow.rotation.z = -0.35;
    // Blazing solar target orb aloft
    const targetSun = addPart(g, new THREE.SphereGeometry(0.22, 10, 10), mats.sunGlow, 0.84, 2.74, 0.72, false);
    targetSun.userData.animRole = 'bob';

    const head = createHumanDeityHead(mats, castShadow, { scale: 0.9, crownStyle: 'helmet' });
    head.position.set(0, 2.08, 0.04);
    g.add(head);
    return g;
  },

  // 17. Huan (讙 - nested on Mount Yiwang): One-eyed three-tailed fox-cat ("如狸，一目而三尾")
  huan: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.cinnabarTip,
      mats.clawDark,
      castShadow,
      { length: 1.44, width: 0.54, height: 0.94, legRadius: 0.082, stance: 'prowling' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.28, neckAnchor.z + 0.22)];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.17 - t * 0.03, 8, 7), mats.cinnabarTip, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.34, neckAnchor.z + 0.3);
    addPart(head, new THREE.SphereGeometry(0.21, 10, 8), mats.cinnabarTip, 0, 0, 0, castShadow);
    const snout = addPart(head, new THREE.ConeGeometry(0.11, 0.26, 7), mats.ivoryFur, 0, -0.05, 0.2, castShadow);
    snout.rotation.x = Math.PI * 0.52;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.06, 0.18, 5), mats.cinnabarTip, side * 0.14, 0.18, -0.04, castShadow);
    }
    // Single radiant golden cyclopean eye ("一目")
    const eye = addPart(head, new THREE.SphereGeometry(0.065, 9, 8), mats.eyeGold, 0, 0.06, 0.19, false);
    eye.userData.trait = 'huanEye';
    addPart(head, new THREE.SphereGeometry(0.028, 6, 6), mats.eyeDark, 0, 0.06, 0.24, false);
    g.add(head);

    // Three sweeping tails ("三尾")
    for (let i = 0; i < 3; i++) {
      const u = i - 1;
      const tPts = [
        tailAnchor,
        new THREE.Vector3(u * 0.28, tailAnchor.y + 0.24, tailAnchor.z - 0.34),
        new THREE.Vector3(u * 0.52, tailAnchor.y + 0.58 + (1 - Math.abs(u)) * 0.18, tailAnchor.z - 0.64),
      ];
      const tail = addPart(
        g,
        createTaperedTubeGeometry(tPts, (t) => 0.08 * (1 - t * 0.42), 10, 6),
        i === 1 ? mats.ivoryFur : mats.cinnabarTip,
        0,
        0,
        0,
        castShadow,
      );
      tail.userData.trait = 'huanTail';
      tail.userData.animRole = 'tailSway';
    }
    return g;
  },

  // 18. Mengji (孟极 - nested on Mount Zhong): Stealthy snow-white leopard with forehead markings ("文题白身，是善伏")
  mengji: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.0, 0.34, castShadow, mats.stone));
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.snowWhite,
      mats.clawDark,
      castShadow,
      { length: 1.56, width: 0.58, height: 0.88, legRadius: 0.084, stance: 'prowling' },
    );
    body.position.y = 0.32;
    g.add(body);

    const neckPts = [
      new THREE.Vector3(neckAnchor.x, neckAnchor.y + 0.32, neckAnchor.z),
      new THREE.Vector3(0, neckAnchor.y + 0.52, neckAnchor.z + 0.26),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.17 - t * 0.02, 8, 7), mats.snowWhite, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.56, neckAnchor.z + 0.34);
    addPart(head, new THREE.SphereGeometry(0.2, 10, 8), mats.snowWhite, 0, 0, 0, castShadow);
    // Patterned forehead brow markings ("文题")
    for (const side of [-1, 0, 1]) {
      addPart(head, new THREE.BoxGeometry(0.032, 0.09, 0.08), mats.obsidian, side * 0.06, 0.13, 0.12, false);
    }
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.052, 0.14, 5), mats.snowWhite, side * 0.14, 0.16, -0.04, castShadow);
      addPart(head, new THREE.SphereGeometry(0.028, 6, 6), mats.eyeGold, side * 0.09, 0.03, 0.18, false);
    }
    g.add(head);

    const tPts = [
      new THREE.Vector3(0, tailAnchor.y + 0.32, tailAnchor.z),
      new THREE.Vector3(-0.22, tailAnchor.y + 0.44, tailAnchor.z - 0.38),
      new THREE.Vector3(-0.14, tailAnchor.y + 0.64, tailAnchor.z - 0.64),
    ];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.085 * (1 - t * 0.4), 10, 6), mats.snowWhite, 0, 0, 0, castShadow)
      .userData.animRole = 'tailSway';
    return g;
  },

  // 19. Taifeng (泰逢 - nested on Mount Qingyao): Auspicious cloud-chariot deity with tiger tail ("如人而虎尾...出入有光")
  taifeng: (mats, castShadow) => {
    const g = new THREE.Group();
    // Cloud-chariot base & twin golden wheels
    addPart(g, new THREE.BoxGeometry(1.12, 0.18, 0.96), mats.marble, 0, 0.34, 0, castShadow);
    for (const side of [-1, 1]) {
      const wheel = addPart(g, new THREE.TorusGeometry(0.28, 0.045, 7, 18), mats.gold, side * 0.62, 0.3, 0, castShadow);
      wheel.rotation.y = Math.PI / 2;
    }

    addPart(g, new THREE.CylinderGeometry(0.24, 0.38, 0.94, 9), mats.jade, 0, 0.88, 0, castShadow);
    // Radiant golden aura ring ("出入有光")
    const halo = addPart(g, new THREE.TorusGeometry(0.74, 0.045, 8, 22), mats.sunGlow, 0, 1.54, -0.14, false);
    halo.userData.animRole = 'spinSlow';

    // Striped tiger tail curving out behind robe ("虎尾")
    const tailPts = [
      new THREE.Vector3(0, 0.56, -0.24),
      new THREE.Vector3(0.28, 0.72, -0.58),
      new THREE.Vector3(0.18, 1.12, -0.74),
    ];
    addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.075 * (1 - t * 0.4), 10, 6), mats.tigerFur, 0, 0, 0, castShadow)
      .userData.animRole = 'tailSway';

    const head = createHumanDeityHead(mats, castShadow, { scale: 0.88, crownStyle: 'topknot', beard: true });
    head.position.set(0, 1.62, 0.04);
    g.add(head);
    return g;
  },

  // 20. Imperial Maiden's Mulberry (帝女桑 - nested on Mount Taishi): Four-branched mulberry with gold blooms & jade calyxes ("其枝四衢，赤理、黄华、青柎")
  dinusang: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.marble, 1.0, 0.38, castShadow, mats.jade));
    const trunkPts = [
      new THREE.Vector3(0, 0.3, 0),
      new THREE.Vector3(-0.08, 1.05, 0.04),
      new THREE.Vector3(0, 1.78, 0),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.24 * (1 - t * 0.42), 10, 8), mats.redBark, 0, 0, 0, castShadow);

    // Four cardinal radiating branches ("其枝四衢")
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const tx = Math.cos(a) * 0.96;
      const tz = Math.sin(a) * 0.96;
      const bPts = [
        new THREE.Vector3(0, 1.66, 0),
        new THREE.Vector3(tx * 0.56, 2.15, tz * 0.56),
        new THREE.Vector3(tx, 2.38, tz),
      ];
      const bough = addPart(
        g,
        createTaperedTubeGeometry(bPts, (t) => 0.095 * (1 - t * 0.55), 8, 6),
        mats.redBark,
        0,
        0,
        0,
        castShadow,
      );
      bough.userData.trait = 'dinuBough';
      addPart(g, new THREE.DodecahedronGeometry(0.4, 1), mats.foliage, tx, 2.46, tz, castShadow).scale.set(1.2, 0.58, 1.2);
      addPart(g, new THREE.OctahedronGeometry(0.14, 0), mats.goldBlossom, tx * 1.08, 2.68, tz * 1.08, false).userData.animRole = 'bob';
      addPart(g, new THREE.SphereGeometry(0.085, 6, 6), mats.jadeLight, tx * 0.92, 2.24, tz * 0.92, castShadow);
    }
    addPart(g, new THREE.DodecahedronGeometry(0.54, 1), mats.jade, 0, 2.94, 0, castShadow).scale.set(1.22, 0.62, 1.22);
    return g;
  },
};
