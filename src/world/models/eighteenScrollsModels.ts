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

/** Helper: sculpted curved-eave pavilion for overseas kingdoms & sanctuaries */
function addOverseasPavilion(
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
      addPart(g, pGeo, pillarMat, Math.cos(a) * width * 0.55, y + wallHeight * 0.5, Math.sin(a) * width * 0.55, castShadow);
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
 * Bespoke realistic 3D builders for the 31 Eighteen Scrolls world & nested
 * entities (excluding the 9 sea entities handled in buildSeaSculpture).
 */
export const EIGHTEEN_SCROLLS_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Zheng (狰): Crimson single-horned leopard with five articulated tails ("状如赤豹，五尾一角")
  zheng: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.cinnabarTip,
      mats.clawDark,
      castShadow,
      { length: 1.56, width: 0.58, height: 1.02, legRadius: 0.09, stance: 'prowling' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.28, neckAnchor.z + 0.24)];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.19 - t * 0.03, 8, 7), mats.cinnabarTip, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.34, neckAnchor.z + 0.32);
    addPart(head, new THREE.SphereGeometry(0.21, 10, 8), mats.cinnabarTip, 0, 0, 0, castShadow);
    addPart(head, new THREE.BoxGeometry(0.22, 0.14, 0.22), mats.cinnabarTip, 0, -0.05, 0.16, castShadow);
    // Single sharp brow horn ("一角")
    const horn = addPart(head, new THREE.ConeGeometry(0.055, 0.42, 7), mats.ivoryHorn, 0, 0.28, 0.08, castShadow);
    horn.rotation.x = 0.28;
    horn.userData.trait = 'zhengHorn';
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.055, 0.16, 5), mats.cinnabarTip, side * 0.14, 0.16, -0.05, castShadow);
      addPart(head, new THREE.SphereGeometry(0.032, 7, 6), mats.eyeGold, side * 0.1, 0.05, 0.18, false);
    }
    g.add(head);

    // Five sweeping crimson tails ("五尾")
    for (let i = 0; i < 5; i++) {
      const u = (i / 4) * 2 - 1;
      const tPts = [
        tailAnchor,
        new THREE.Vector3(u * 0.28, tailAnchor.y + 0.22, tailAnchor.z - 0.36),
        new THREE.Vector3(u * 0.56, tailAnchor.y + 0.52 + (1 - Math.abs(u)) * 0.22, tailAnchor.z - 0.68),
      ];
      const tail = addPart(
        g,
        createTaperedTubeGeometry(tPts, (t) => 0.072 * (1 - t * 0.45), 10, 6),
        i % 2 === 0 ? mats.cinnabarTip : mats.crimson,
        0,
        0,
        0,
        castShadow,
      );
      tail.userData.trait = 'zhengTail';
      tail.userData.animRole = 'tailSway';
    }
    return g;
  },

  // 2. Tiangou (天狗): White-headed protective wildcat guarding cowrie-shell terrace ("其状如狸而白首")
  tiangou: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.05, 0.34, castShadow, mats.marble));
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.boarHide,
      mats.snowWhite,
      castShadow,
      { length: 1.38, width: 0.52, height: 0.92, legRadius: 0.08, stance: 'standing' },
    );
    body.position.y = 0.32;
    g.add(body);

    const neckPts = [
      new THREE.Vector3(neckAnchor.x, neckAnchor.y + 0.32, neckAnchor.z),
      new THREE.Vector3(0, neckAnchor.y + 0.62, neckAnchor.z + 0.18),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.17 - t * 0.02, 8, 7), mats.boarHide, 0, 0, 0, castShadow);

    // Pure snowy white head ("白首")
    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.68, neckAnchor.z + 0.25);
    addPart(head, new THREE.SphereGeometry(0.22, 10, 8), mats.snowWhite, 0, 0, 0, castShadow);
    const snout = addPart(head, new THREE.ConeGeometry(0.11, 0.26, 7), mats.snowWhite, 0, -0.04, 0.22, castShadow);
    snout.rotation.x = Math.PI * 0.52;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.06, 0.18, 5), mats.snowWhite, side * 0.14, 0.2, -0.02, castShadow);
      addPart(head, new THREE.SphereGeometry(0.03, 7, 6), mats.eyeGold, side * 0.09, 0.05, 0.18, false);
    }
    g.add(head);

    // Bushy sweeping fox-cat tail
    const tPts = [
      new THREE.Vector3(tailAnchor.x, tailAnchor.y + 0.32, tailAnchor.z),
      new THREE.Vector3(0, tailAnchor.y + 0.64, tailAnchor.z - 0.36),
      new THREE.Vector3(0.08, tailAnchor.y + 0.92, tailAnchor.z - 0.52),
    ];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.12 * (1 - t * 0.3), 10, 7), mats.boarHide, 0, 0, 0, castShadow).userData.animRole = 'tailSway';

    // Patterned cowrie shell talisman ("文贝")
    addPart(g, new THREE.SphereGeometry(0.16, 8, 6), mats.jadeLight, -0.58, 0.4, 0.62, castShadow).scale.set(1.2, 0.55, 1.5);
    return g;
  },

  // 3. Yayu (窫窳): Crimson ox-bodied, human-faced, horse-hoofed beast ("如牛，而赤身、人面、马足")
  yayu: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.crimson,
      mats.clawDark,
      castShadow,
      { length: 1.72, width: 0.72, height: 1.24, legRadius: 0.11, hoofed: true, stance: 'standing' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.32, neckAnchor.z + 0.24)];
    addPart(g, createTaperedTubeGeometry(neckPts, () => 0.22, 8, 7), mats.crimson, 0, 0, 0, castShadow);

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.96,
      crownStyle: 'disheveled',
      oxEars: true,
    });
    head.position.set(0, neckAnchor.y + 0.42, neckAnchor.z + 0.34);
    g.add(head);

    // Sweeping ox horns behind head
    for (const side of [-1, 1]) {
      const hPts = [
        new THREE.Vector3(side * 0.16, neckAnchor.y + 0.56, neckAnchor.z + 0.26),
        new THREE.Vector3(side * 0.38, neckAnchor.y + 0.78, neckAnchor.z + 0.32),
      ];
      addPart(g, createTaperedTubeGeometry(hPts, (t) => 0.065 * (1 - t * 0.7), 8, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
    }

    const tPts = [tailAnchor, new THREE.Vector3(0, tailAnchor.y - 0.18, tailAnchor.z - 0.38)];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.06 * (1 - t * 0.4), 8, 5), mats.crimson, 0, 0, 0, castShadow);
    return g;
  },

  // 4. Zhuru (朱獳): Fox with fish wings over coastal slate ("其状如狐而鱼翼")
  zhuru: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.0, 0.36, castShadow, mats.waterCrystal));
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.cinnabarTip,
      mats.clawDark,
      castShadow,
      { length: 1.46, width: 0.52, height: 0.94, legRadius: 0.08, stance: 'standing' },
    );
    body.position.y = 0.34;
    g.add(body);

    const neckPts = [
      new THREE.Vector3(neckAnchor.x, neckAnchor.y + 0.34, neckAnchor.z),
      new THREE.Vector3(0, neckAnchor.y + 0.64, neckAnchor.z + 0.2),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.16 - t * 0.03, 8, 7), mats.cinnabarTip, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.72, neckAnchor.z + 0.26);
    addPart(head, new THREE.SphereGeometry(0.19, 9, 8), mats.cinnabarTip, 0, 0, 0, castShadow);
    const snout = addPart(head, new THREE.ConeGeometry(0.11, 0.32, 7), mats.cinnabarTip, 0, -0.04, 0.24, castShadow);
    snout.rotation.x = Math.PI * 0.52;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.06, 0.2, 5), mats.cinnabarTip, side * 0.13, 0.2, -0.02, castShadow);
      addPart(head, new THREE.SphereGeometry(0.028, 6, 6), mats.eyeGold, side * 0.09, 0.05, 0.16, false);
    }
    g.add(head);

    // Twin iridescent fish-fin wings ("鱼翼")
    const wR = createSculptedWing(mats, mats.waterCrystal, mats.jadeLight, 0.88, 0.42, castShadow, 5);
    wR.position.set(0.2, 0.98, 0.1);
    wR.rotation.z = 0.28;
    wR.userData.animRole = 'wingRight';
    g.add(wR);

    const wL = createSculptedWing(mats, mats.waterCrystal, mats.jadeLight, 0.88, 0.42, castShadow, 5);
    wL.scale.x = -1;
    wL.position.set(-0.2, 0.98, 0.1);
    wL.rotation.z = -0.28;
    wL.userData.animRole = 'wingLeft';
    g.add(wL);

    const tPts = [
      new THREE.Vector3(tailAnchor.x, tailAnchor.y + 0.34, tailAnchor.z),
      new THREE.Vector3(0, tailAnchor.y + 0.68, tailAnchor.z - 0.38),
      new THREE.Vector3(-0.08, tailAnchor.y + 0.92, tailAnchor.z - 0.56),
    ];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.13 * (1 - t * 0.35), 10, 7), mats.cinnabarTip, 0, 0, 0, castShadow).userData.animRole = 'tailSway';
    return g;
  },

  // 5. Dishiu (帝休): Five-branched tree with yellow blossoms & obsidian fruits ("其枝五衢，黄华黑实")
  dishiu: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.06, 0.38, castShadow, mats.jade));
    const trunkPts = [
      new THREE.Vector3(0, 0.3, 0),
      new THREE.Vector3(0.08, 1.15, -0.06),
      new THREE.Vector3(0, 1.85, 0),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.24 * (1 - t * 0.45), 12, 8), mats.bark, 0, 0, 0, castShadow);

    // Five radiating crossroads branches ("其枝五衢")
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const tipX = Math.cos(a) * 1.02;
      const tipZ = Math.sin(a) * 1.02;
      const bPts = [
        new THREE.Vector3(0, 1.72, 0),
        new THREE.Vector3(tipX * 0.58, 2.25, tipZ * 0.58),
        new THREE.Vector3(tipX, 2.48, tipZ),
      ];
      addPart(g, createTaperedTubeGeometry(bPts, (t) => 0.1 * (1 - t * 0.55), 8, 6), mats.bark, 0, 0, 0, castShadow);
      addPart(g, new THREE.DodecahedronGeometry(0.42, 1), mats.foliage, tipX, 2.55, tipZ, castShadow).scale.set(1.2, 0.6, 1.2);
      // Yellow blossom & black berry
      addPart(g, new THREE.OctahedronGeometry(0.15, 0), mats.goldBlossom, tipX * 1.1, 2.78, tipZ * 1.1, false).userData.animRole = 'bob';
      addPart(g, new THREE.SphereGeometry(0.085, 7, 7), mats.obsidian, tipX * 0.9, 2.32, tipZ * 0.9, castShadow);
    }
    addPart(g, new THREE.DodecahedronGeometry(0.56, 1), mats.foliage, 0, 3.02, 0, castShadow).scale.set(1.25, 0.65, 1.25);
    addPart(g, new THREE.OctahedronGeometry(0.18, 0), mats.goldBlossom, 0, 3.38, 0, false);
    return g;
  },

  // 6. Biyi Birds (比翼鸟): Paired azure & crimson single-winged birds soaring wing-to-wing ("青、赤，两鸟比翼")
  'biyi-birds': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 0.98, 0.64, castShadow, mats.marble));
    addPart(g, new THREE.CylinderGeometry(0.32, 0.42, 0.45, 8), mats.marble, 0, 0.84, 0, castShadow);

    const buildHalfBird = (side: -1 | 1, bodyMat: THREE.Material, accentMat: THREE.Material) => {
      const b = new THREE.Group();
      b.position.set(side * 0.24, 1.38, 0.05);
      addPart(b, new THREE.SphereGeometry(0.22, 9, 8), bodyMat, 0, 0, 0, castShadow).scale.set(0.88, 0.92, 1.35);
      const neckPts = [new THREE.Vector3(0, 0.14, 0.18), new THREE.Vector3(0, 0.5, 0.34)];
      addPart(b, createTaperedTubeGeometry(neckPts, (t) => 0.085 * (1 - t * 0.3), 7, 6), bodyMat, 0, 0, 0, castShadow);
      addPart(b, new THREE.SphereGeometry(0.11, 8, 7), bodyMat, 0, 0.56, 0.38, castShadow);
      const beak = addPart(b, new THREE.ConeGeometry(0.042, 0.22, 6), mats.gold, 0, 0.54, 0.52, castShadow);
      beak.rotation.x = Math.PI / 2;
      addPart(b, new THREE.SphereGeometry(0.025, 6, 6), mats.eyeGold, side * 0.08, 0.58, 0.42, false);

      // Single outer wing per bird ("各有一翼")
      const wing = createSculptedWing(mats, bodyMat, accentMat, 0.88, 0.4, castShadow, 5);
      if (side < 0) wing.scale.x = -1;
      wing.position.set(side * 0.15, 0.08, 0);
      wing.rotation.z = side * 0.34;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      b.add(wing);

      // Long sweeping tail plume
      const tailPts = [
        new THREE.Vector3(0, -0.02, -0.26),
        new THREE.Vector3(side * 0.08, -0.14, -0.68),
        new THREE.Vector3(side * 0.12, -0.34, -1.04),
      ];
      addPart(b, createTaperedTubeGeometry(tailPts, (t) => 0.065 * (1 - t * 0.6), 9, 6), accentMat, 0, 0, 0, castShadow);
      return b;
    };

    g.add(buildHalfBird(-1, mats.azurePlumage, mats.jadeLight));
    g.add(buildHalfBird(1, mats.crimson, mats.gold));
    return g;
  },

  // 7. Pierced-Chest Country (贯匈国): Southern timber pavilion + bronze torso-ring guardian statue ("其为人匈有窍")
  'pierced-chest-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.16, 1.32, 0.32, 8), mats.stone, 0, 0.16, 0, castShadow);
    addOverseasPavilion(g, mats, castShadow, {
      y: 0.32,
      width: 1.12,
      depth: 0.92,
      wallHeight: 0.94,
      sides: 4,
      roofMat: mats.roofJade,
      wallMat: mats.stone,
      pillarMat: mats.vermilion,
      roofRadius: 1.28,
      roofHeight: 0.52,
    });

    // Guardian figure with prominent chest ring aperture ("匈有窍")
    const fig = new THREE.Group();
    fig.position.set(0, 0.32, 0.84);
    for (const side of [-1, 1]) {
      addPart(fig, new THREE.CylinderGeometry(0.08, 0.09, 0.45, 7), mats.bronze, side * 0.13, 0.22, 0, castShadow);
      addPart(fig, new THREE.CylinderGeometry(0.06, 0.06, 0.52, 6), mats.skinBronze, side * 0.28, 0.72, 0, castShadow);
    }
    // Hollow chest sculpted as a vertical bronze torus ring!
    addPart(fig, new THREE.TorusGeometry(0.18, 0.07, 8, 18), mats.bronze, 0, 0.66, 0, castShadow);
    // Ceremonial gold carrying pole threaded through the chest aperture
    const pole = addPart(fig, new THREE.CylinderGeometry(0.025, 0.025, 0.86, 6), mats.gold, 0, 0.66, 0, castShadow);
    pole.rotation.x = Math.PI / 2;
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.65, crownStyle: 'topknot' });
    head.position.set(0, 1.06, 0);
    fig.add(head);
    g.add(fig);
    return g;
  },

  // 8. Qigong Country (奇肱之国): Bronze workshop + flying chariot + two-headed golden bird ("一臂三目...有鸟两头")
  'qigong-country': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.34, 0.32, 8), mats.stone, 0, 0.16, 0, castShadow);
    addOverseasPavilion(g, mats, castShadow, {
      y: 0.32,
      width: 1.08,
      depth: 0.9,
      wallHeight: 0.9,
      sides: 4,
      roofMat: mats.roofGold,
      wallMat: mats.marble,
      pillarMat: mats.bronze,
      roofRadius: 1.24,
      roofHeight: 0.5,
    });

    // Wind-borne Flying Chariot ("飞车") on front plinth
    const cart = new THREE.Group();
    cart.position.set(0, 0.54, 0.84);
    addPart(cart, new THREE.BoxGeometry(0.56, 0.16, 0.42), mats.bronze, 0, 0, 0, castShadow);
    for (const side of [-1, 1]) {
      const wheel = addPart(cart, new THREE.TorusGeometry(0.18, 0.035, 6, 16), mats.gold, side * 0.32, -0.06, 0, castShadow);
      wheel.rotation.y = Math.PI / 2;
      const sail = createSculptedWing(mats, mats.ivoryFur, mats.gold, 0.52, 0.24, castShadow, 3);
      if (side < 0) sail.scale.x = -1;
      sail.position.set(side * 0.24, 0.12, 0);
      sail.rotation.z = side * 0.35;
      cart.add(sail);
    }
    g.add(cart);

    // Two-headed golden-crimson bird perched on roof apex
    addPart(g, new THREE.SphereGeometry(0.18, 8, 7), mats.goldPlumage, 0, 2.04, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.095, 7, 7), mats.crimson, side * 0.14, 2.26, 0.08, castShadow);
      const bk = addPart(g, new THREE.ConeGeometry(0.03, 0.14, 5), mats.gold, side * 0.16, 2.26, 0.2, castShadow);
      bk.rotation.x = Math.PI / 2;
    }
    return g;
  },

  // 9. Country of Women (女子国): Circular jade-moated courtyard island with vermilion moon-gate ("水周之...居一门中")
  'country-of-women': (mats, castShadow) => {
    const g = new THREE.Group();
    // Circular jade moat ring ("水周之")
    addPart(g, new THREE.CylinderGeometry(1.42, 1.52, 0.18, 24), mats.waterCrystal, 0, 0.09, 0, false);
    addPart(g, new THREE.CylinderGeometry(1.06, 1.12, 0.32, 18), mats.marble, 0, 0.18, 0, castShadow);

    // Serene inner pavilion
    addOverseasPavilion(g, mats, castShadow, {
      y: 0.34,
      width: 0.92,
      depth: 0.92,
      wallHeight: 0.88,
      sides: 6,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.vermilion,
      roofRadius: 1.08,
      roofHeight: 0.48,
    });

    // Ceremonial vermilion moon-gate framing the island ("居一门中")
    const gate = addPart(g, new THREE.TorusGeometry(0.56, 0.08, 8, 22), mats.vermilion, 0, 0.84, 0.84, castShadow);
    gate.scale.set(1.0, 1.12, 0.85);
    addPart(g, new THREE.CylinderGeometry(0.14, 0.22, 0.52, 8), mats.blossom, 0, 0.58, 0.82, castShadow);
    const figHead = createHumanDeityHead(mats, castShadow, { scale: 0.56, crownStyle: 'topknot' });
    figHead.position.set(0, 0.96, 0.82);
    g.add(figHead);
    return g;
  },

  // 10. Xunmu Tree (寻木): Thousand-li dark-jade northern world-tree with mist collars ("寻木长千里")
  'xunmu-tree': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.12, 0.42, castShadow, mats.jade));
    addPart(g, new THREE.CylinderGeometry(0.22, 0.36, 2.75, 10), mats.darkHide, 0, 1.65, 0, castShadow);

    const tiers = [1.85, 2.55, 3.25];
    for (let i = 0; i < tiers.length; i++) {
      const y = tiers[i];
      const r = 0.98 - i * 0.22;
      const canopy = addPart(g, new THREE.DodecahedronGeometry(r, 1), i % 2 === 0 ? mats.jade : mats.foliage, 0, y, 0, castShadow);
      canopy.scale.set(1.28, 0.5, 1.28);
    }
    const mist = addPart(g, new THREE.TorusGeometry(0.88, 0.065, 7, 22), mats.snowWhite, 0, 2.25, 0, false);
    mist.rotation.x = Math.PI / 2;
    mist.userData.animRole = 'spinSlow';
    return g;
  },

  // 11. Qiongqiong (蛩蛩): Snow-white steppe stallion rearing over northern basalt ("有素兽焉，状如马，名曰蛩蛩")
  qiongqiong: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 0.96, 0.42, castShadow, mats.marble));
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.snowWhite,
      mats.clawDark,
      castShadow,
      { length: 1.54, width: 0.56, height: 1.16, legRadius: 0.085, hoofed: true, stance: 'rearing' },
    );
    body.position.y = 0.38;
    g.add(body);

    const neckPts = [
      new THREE.Vector3(neckAnchor.x, neckAnchor.y + 0.38, neckAnchor.z),
      new THREE.Vector3(0, neckAnchor.y + 0.82, neckAnchor.z + 0.16),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.18 - t * 0.04, 8, 7), mats.snowWhite, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.9, neckAnchor.z + 0.24);
    addPart(head, new THREE.SphereGeometry(0.19, 9, 8), mats.snowWhite, 0, 0, 0, castShadow);
    const snout = addPart(head, new THREE.ConeGeometry(0.11, 0.38, 7), mats.snowWhite, 0, -0.05, 0.26, castShadow);
    snout.rotation.x = Math.PI * 0.58;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.05, 0.18, 5), mats.snowWhite, side * 0.1, 0.22, -0.03, castShadow);
      addPart(head, new THREE.SphereGeometry(0.028, 6, 6), mats.eyeGold, side * 0.09, 0.04, 0.14, false);
    }
    g.add(head);

    const tPts = [
      new THREE.Vector3(tailAnchor.x, tailAnchor.y + 0.38, tailAnchor.z),
      new THREE.Vector3(0, tailAnchor.y + 0.32, tailAnchor.z - 0.38),
      new THREE.Vector3(0, tailAnchor.y - 0.08, tailAnchor.z - 0.56),
    ];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.09 * (1 - t * 0.3), 10, 6), mats.ivoryFur, 0, 0, 0, castShadow).userData.animRole = 'tailSway';
    return g;
  },

  // 12. Country of Giants (大人国): Coastal slipway dock & colossal giant carving an ocean canoe ("坐而削船")
  'country-of-giants': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.24, 0.4, castShadow, mats.stone));
    // Timber coastal pier
    addPart(g, new THREE.BoxGeometry(1.75, 0.14, 1.25), mats.bark, 0, 0.45, 0.1, castShadow);

    // Colossal hollowed-out cedar ocean canoe being carved ("削船")
    const hullPts = [
      new THREE.Vector3(-0.95, 0.68, 0.55),
      new THREE.Vector3(0, 0.58, 0.62),
      new THREE.Vector3(0.95, 0.72, 0.55),
    ];
    addPart(g, createTaperedTubeGeometry(hullPts, (t) => 0.22 * Math.sin(t * Math.PI) + 0.05, 14, 7, { squashY: 0.68 }), mats.redBark, 0, 0, 0, castShadow);

    // Towering seated bronze-skinned giant carpenter
    const torso = addPart(g, new THREE.CylinderGeometry(0.32, 0.38, 1.18, 9), mats.skinBronze, 0, 1.12, -0.15, castShadow);
    torso.scale.set(1.15, 1, 0.88);
    for (const side of [-1, 1]) {
      const armPts = [
        new THREE.Vector3(side * 0.36, 1.56, -0.1),
        new THREE.Vector3(side * 0.44, 1.18, 0.28),
        new THREE.Vector3(side * 0.22, 0.84, 0.52),
      ];
      addPart(g, createTaperedTubeGeometry(armPts, (t) => 0.1 * (1 - t * 0.25), 8, 6), mats.skinBronze, 0, 0, 0, castShadow);
    }
    // Bronze adze chisel
    addPart(g, new THREE.BoxGeometry(0.08, 0.42, 0.08), mats.bronze, 0.2, 0.84, 0.62, castShadow).rotation.x = 0.6;
    const head = createHumanDeityHead(mats, castShadow, { scale: 1.0, skinMat: mats.skinBronze, crownStyle: 'topknot' });
    head.position.set(0, 1.96, -0.08);
    g.add(head);
    return g;
  },

  // 13. Yushiqie (雨师妾): Rain-master's spirit holding twin serpents + ear snakes ("其为人黑，两手各操一蛇")
  yushiqie: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.06, 1.24, 0.36, 10), mats.darkSlate, 0, 0.18, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.32, 0.46, 1.18, 9), mats.indigoScale, 0, 0.94, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.36, 0.3, 0.48, 8), mats.obsidian, 0, 1.72, 0, castShadow);

    for (const side of [-1, 1]) {
      const armPts = [
        new THREE.Vector3(side * 0.32, 1.88, 0),
        new THREE.Vector3(side * 0.58, 1.68, 0.22),
      ];
      addPart(g, createTaperedTubeGeometry(armPts, () => 0.085, 6, 6), mats.obsidian, 0, 0, 0, castShadow);
      // Handheld coiled serpent
      const sPts = [
        new THREE.Vector3(side * 0.58, 1.38, 0.22),
        new THREE.Vector3(side * 0.68, 1.72, 0.32),
        new THREE.Vector3(side * 0.56, 2.08, 0.26),
      ];
      addPart(g, createTaperedTubeGeometry(sPts, (t) => 0.048 * (1 - t * 0.35), 10, 6), side < 0 ? mats.emeraldScale : mats.crimsonScale, 0, 0, 0, castShadow);
    }

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.96,
      skinMat: mats.obsidian,
      crownStyle: 'disheveled',
      earSerpents: mats.emeraldScale,
    });
    head.position.set(0, 2.22, 0.04);
    g.add(head);
    return g;
  },

  // 14. Xiaoyang Giant (枭阳国): Dark shaggy forest titan holding carved jade bamboo tube ("黑身有毛...左手操管")
  'xiaoyang-giant': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 1.04, 0.36, castShadow, mats.foliage));
    for (const side of [-1, 1]) {
      addPart(g, new THREE.CylinderGeometry(0.14, 0.16, 0.72, 7), mats.darkHide, side * 0.24, 0.68, 0, castShadow);
      addPart(g, new THREE.BoxGeometry(0.2, 0.14, 0.3), mats.clawDark, side * 0.24, 0.4, -0.06, castShadow); // Reversed heels!
    }
    const torso = addPart(g, new THREE.CylinderGeometry(0.32, 0.4, 1.06, 9), mats.darkHide, 0, 1.44, 0, castShadow);
    torso.scale.set(1.18, 1, 0.88);
    // Left arm raising carved bamboo tube ("左手操管")
    addPart(g, createTaperedTubeGeometry([new THREE.Vector3(-0.36, 1.82, 0), new THREE.Vector3(-0.56, 1.56, 0.24)], () => 0.09, 6, 6), mats.darkHide, 0, 0, 0, castShadow);
    addPart(g, createTaperedTubeGeometry([new THREE.Vector3(0.36, 1.82, 0), new THREE.Vector3(0.48, 1.38, 0.14)], () => 0.09, 6, 6), mats.darkHide, 0, 0, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.05, 0.055, 1.35, 8), mats.jade, -0.58, 1.62, 0.26, castShadow);

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.96,
      skinMat: mats.darkHide,
      crownStyle: 'disheveled',
    });
    head.position.set(0, 2.22, 0.06);
    g.add(head);
    return g;
  },

  // 15. Shaman Peng (巫彭与十巫): Mountain ritual altar crowned by Shaman Peng holding Elixir of Immortality ("操不死之药")
  'shaman-peng': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.12, 0.62, castShadow, mats.marble));
    addPart(g, new THREE.CylinderGeometry(0.74, 0.86, 0.22, 10), mats.marble, 0, 0.72, 0, castShadow);

    // Shaman Peng's flowing jade-and-vermilion ceremonial robe
    addPart(g, new THREE.CylinderGeometry(0.24, 0.44, 1.06, 10), mats.jade, 0, 1.32, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, createTaperedTubeGeometry([new THREE.Vector3(side * 0.26, 1.72, 0.02), new THREE.Vector3(side * 0.34, 1.98, 0.34)], () => 0.08, 6, 6), mats.jadeLight, 0, 0, 0, castShadow);
    }
    // Glowing jade Elixir Chalice ("不死之药")
    addPart(g, new THREE.CylinderGeometry(0.14, 0.08, 0.26, 8), mats.gold, 0, 2.02, 0.38, castShadow);
    const elixir = addPart(g, new THREE.OctahedronGeometry(0.15, 0), mats.jadeLight, 0, 2.28, 0.38, false);
    elixir.userData.animRole = 'bob';

    const head = createHumanDeityHead(mats, castShadow, { scale: 0.92, crownStyle: 'topknot', beard: true });
    head.position.set(0, 2.08, 0.04);
    g.add(head);
    return g;
  },

  // 16. Erfu Wei (贰负之臣): Bound titan shackled to ancient pine upon Mount Shushu ("反缚两手与发，系之山上木")
  'erfu-wei': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.15, 0.56, castShadow, mats.stone));

    // Gnarled mountain tree behind the prisoner ("山上木")
    const treePts = [
      new THREE.Vector3(0, 0.46, -0.34),
      new THREE.Vector3(-0.12, 1.35, -0.38),
      new THREE.Vector3(0.08, 2.35, -0.28),
    ];
    addPart(g, createTaperedTubeGeometry(treePts, (t) => 0.22 * (1 - t * 0.42), 10, 7), mats.bark, 0, 0, 0, castShadow);
    addPart(g, new THREE.DodecahedronGeometry(0.62, 1), mats.foliage, 0.06, 2.6, -0.28, castShadow).scale.set(1.25, 0.6, 1.1);

    // Kneeling bound figure lashed back to the trunk
    addPart(g, new THREE.CylinderGeometry(0.24, 0.3, 0.88, 8), mats.skinBronze, 0, 1.02, 0.14, castShadow);
    // Bronze shackle ring around leg & waist tether
    addPart(g, new THREE.TorusGeometry(0.32, 0.05, 7, 16), mats.bronze, 0, 0.98, -0.06, castShadow).rotation.x = Math.PI / 2;
    addPart(g, new THREE.TorusGeometry(0.14, 0.04, 6, 14), mats.bronze, 0.18, 0.64, 0.24, castShadow).rotation.x = Math.PI / 2;
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.88, skinMat: mats.skinBronze, crownStyle: 'disheveled' });
    head.position.set(0, 1.66, 0.18);
    g.add(head);
    return g;
  },

  // 17. Jiliang (吉量): White-silk steed with vermilion mane & golden eyes ("缟身朱鬣，目若黄金")
  jiliang: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.snowWhite,
      mats.gold,
      castShadow,
      { length: 1.68, width: 0.58, height: 1.2, legRadius: 0.088, hoofed: true, stance: 'standing' },
    );
    g.add(body);

    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.44, neckAnchor.z + 0.22)];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.19 - t * 0.04, 10, 7), mats.snowWhite, 0, 0, 0, castShadow);
    // Vermilion flowing crest mane ("朱鬣")
    const manePts = [
      new THREE.Vector3(0, neckAnchor.y + 0.08, neckAnchor.z - 0.1),
      new THREE.Vector3(0, neckAnchor.y + 0.48, neckAnchor.z + 0.08),
    ];
    addPart(g, createTaperedTubeGeometry(manePts, () => 0.09, 8, 6), mats.vermilion, 0, 0, 0, castShadow);

    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.5, neckAnchor.z + 0.28);
    addPart(head, new THREE.SphereGeometry(0.2, 10, 8), mats.snowWhite, 0, 0, 0, castShadow);
    const snout = addPart(head, new THREE.ConeGeometry(0.12, 0.42, 7), mats.snowWhite, 0, -0.05, 0.28, castShadow);
    snout.rotation.x = Math.PI * 0.56;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.ConeGeometry(0.05, 0.19, 5), mats.snowWhite, side * 0.11, 0.22, -0.04, castShadow);
      addPart(head, new THREE.SphereGeometry(0.04, 7, 6), mats.eyeGold, side * 0.1, 0.05, 0.14, false);
    }
    g.add(head);

    const tPts = [tailAnchor, new THREE.Vector3(0, tailAnchor.y + 0.08, tailAnchor.z - 0.42), new THREE.Vector3(0, tailAnchor.y - 0.36, tailAnchor.z - 0.62)];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.095 * (1 - t * 0.35), 10, 6), mats.vermilion, 0, 0, 0, castShadow).userData.animRole = 'tailSway';
    return g;
  },

  // 18. Mount Lie-Gushe (列姑射山): Ring-cliffed jade & snow immortal sanctuary ("山环之")
  'lie-gushe-isle': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.16, 0.92, castShadow, mats.snowWhite));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      addPart(g, new THREE.ConeGeometry(0.32, 0.88, 6), i % 2 === 0 ? mats.snowWhite : mats.jadeLight, Math.cos(a) * 0.92, 0.48, Math.sin(a) * 0.92, castShadow);
    }
    addOverseasPavilion(g, mats, castShadow, {
      y: 0.9,
      width: 0.96,
      depth: 0.96,
      wallHeight: 0.88,
      sides: 8,
      roofMat: mats.roofJade,
      wallMat: mats.marble,
      pillarMat: mats.gold,
      roofRadius: 1.18,
      roofHeight: 0.54,
    });
    const mist = addPart(g, new THREE.TorusGeometry(1.06, 0.065, 7, 22), mats.snowWhite, 0, 1.24, 0, false);
    mist.rotation.x = Math.PI / 2;
    mist.userData.animRole = 'spinSlow';
    return g;
  },

  // 19. Wang Hai (王亥): Pre-dynastic Shang hero holding twin birds atop oracle terrace ("两手操鸟")
  'wang-hai': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.BoxGeometry(1.75, 0.28, 1.75), mats.stone, 0, 0.14, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.22, 0.26, 1.22), mats.marble, 0, 0.41, 0, castShadow);

    addPart(g, new THREE.CylinderGeometry(0.28, 0.42, 1.12, 8), mats.bronze, 0, 1.1, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, createTaperedTubeGeometry([new THREE.Vector3(side * 0.28, 1.56, 0), new THREE.Vector3(side * 0.62, 1.76, 0.24)], () => 0.085, 6, 6), mats.gold, 0, 0, 0, castShadow);
      // Handheld sculpted bird
      addPart(g, new THREE.SphereGeometry(0.14, 8, 7), mats.azurePlumage, side * 0.66, 1.9, 0.26, castShadow).scale.set(0.85, 0.9, 1.3);
      addPart(g, new THREE.ConeGeometry(0.04, 0.16, 5), mats.gold, side * 0.66, 1.98, 0.42, castShadow).rotation.x = Math.PI / 2;
    }
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.96, crownStyle: 'helmet', beard: true });
    head.position.set(0, 1.94, 0.04);
    g.add(head);
    return g;
  },

  // 20. Shebishi (奢比尸): Human-faced, hound-eared, beast-bodied spirit with azure ear snakes ("人面、犬耳、兽身，珥两青蛇")
  shebishi: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 0.96, 0.34, castShadow, mats.stone));
    addPart(g, new THREE.CylinderGeometry(0.34, 0.46, 1.1, 8), mats.jadeLight, 0, 0.9, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, createTaperedTubeGeometry([new THREE.Vector3(side * 0.34, 1.34, 0), new THREE.Vector3(side * 0.54, 0.98, 0.22)], () => 0.11, 7, 6), mats.tigerFur, 0, 0, 0, castShadow);
    }

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.0,
      crownStyle: 'none',
      earSerpents: mats.emeraldScale,
    });
    head.position.set(0, 1.76, 0.06);
    // Tall hound ears ("犬耳")
    for (const side of [-1, 1]) {
      const ear = addPart(head, new THREE.ConeGeometry(0.095, 0.36, 6), mats.boarHide, side * 0.24, 0.16, -0.02, castShadow);
      ear.rotation.z = -side * 0.45;
    }
    g.add(head);
    return g;
  },

  // 21. Fengmu Maple (枫木): Scarlet maple from Chi You's shackles coiled by red serpent ("蚩尤所弃其桎梏")
  'fengmu-maple': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.04, 0.38, castShadow, mats.crimson));
    // Discarded bronze shackles at base
    for (const side of [-1, 1]) {
      addPart(g, new THREE.TorusGeometry(0.24, 0.055, 7, 16), mats.bronze, side * 0.46, 0.42, 0.46, castShadow).rotation.x = Math.PI / 2;
    }
    const trunkPts = [
      new THREE.Vector3(0, 0.3, 0),
      new THREE.Vector3(-0.14, 1.05, 0.06),
      new THREE.Vector3(0.08, 1.85, -0.04),
      new THREE.Vector3(0, 2.4, 0),
    ];
    addPart(g, createTaperedTubeGeometry(trunkPts, (t) => 0.24 * (1 - t * 0.5), 12, 8), mats.redBark, 0, 0, 0, castShadow);

    // Coiled Yu crimson serpent on trunk
    const serpPts = [
      new THREE.Vector3(0.26, 0.6, 0.22),
      new THREE.Vector3(-0.28, 1.05, 0.12),
      new THREE.Vector3(0.24, 1.5, -0.18),
      new THREE.Vector3(-0.1, 1.9, 0.25),
    ];
    addPart(g, createTaperedTubeGeometry(serpPts, (t) => 0.065 * (1 - t * 0.3), 12, 6), mats.crimsonScale, 0, 0, 0, castShadow);

    // Fiery red autumn maple canopies
    for (const [cx, cy, cz, r] of [
      [-0.65, 2.28, 0.28, 0.56],
      [0.68, 2.36, -0.22, 0.54],
      [0, 2.86, 0, 0.68],
    ] as Array<[number, number, number, number]>) {
      addPart(g, new THREE.DodecahedronGeometry(r, 1), mats.crimsonBlossom, cx, cy, cz, castShadow).scale.set(1.22, 0.62, 1.18);
    }
    return g;
  },

  // 22. Huantou (驩头): Beaked winged fisher leaning on spread wings lifting sea fish ("人面鸟喙，有翼，杖翼而行")
  huantou: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.darkSlate, 1.0, 0.34, castShadow, mats.waterCrystal));
    addPart(g, new THREE.CylinderGeometry(0.26, 0.34, 0.96, 8), mats.bronze, 0, 0.84, 0, castShadow);

    const wR = createSculptedWing(mats, mats.azurePlumage, mats.gold, 0.96, 0.42, castShadow, 5);
    wR.position.set(0.22, 1.14, -0.05);
    wR.rotation.z = -0.35; // Bracing downward like crutches ("杖翼而行")
    wR.userData.animRole = 'wingRight';
    g.add(wR);

    const wL = createSculptedWing(mats, mats.azurePlumage, mats.gold, 0.96, 0.42, castShadow, 5);
    wL.scale.x = -1;
    wL.position.set(-0.22, 1.14, -0.05);
    wL.rotation.z = 0.35;
    wL.userData.animRole = 'wingLeft';
    g.add(wL);

    const head = createHumanDeityHead(mats, castShadow, { scale: 0.9, crownStyle: 'topknot' });
    head.position.set(0, 1.62, 0.04);
    const beak = addPart(head, new THREE.ConeGeometry(0.08, 0.34, 6), mats.gold, 0, -0.02, 0.34, castShadow);
    beak.rotation.x = Math.PI / 2;
    g.add(head);

    // Sea fish held in front
    addPart(g, new THREE.SphereGeometry(0.18, 8, 7), mats.waterCrystal, 0, 1.18, 0.48, castShadow).scale.set(0.7, 0.85, 1.6);
    return g;
  },

  // 23. Changxi (常羲): Mother of Twelve Moons bathing moons over jade basin ("常羲生月十二，此始浴之")
  changxi: (mats, castShadow) => {
    const g = new THREE.Group();
    // Carved jade moon-bathing basin ("方浴月")
    addPart(g, new THREE.CylinderGeometry(1.18, 1.28, 0.24, 16), mats.jade, 0, 0.12, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.94, 0.94, 0.26, 16), mats.waterCrystal, 0, 0.13, 0, false);

    addPart(g, new THREE.CylinderGeometry(0.24, 0.46, 1.16, 10), mats.silver, 0, 0.82, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.26, 0.22, 0.46, 8), mats.marble, 0, 1.56, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.92, crownStyle: 'sheng' });
    head.position.set(0, 2.04, 0.04);
    g.add(head);

    // Orbiting ring of 12 luminous lunar orbs ("生月十二")
    const moonGeo = new THREE.SphereGeometry(0.11, 8, 8);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const orb = addPart(g, moonGeo, mats.snowWhite, Math.cos(a) * 1.12, 1.98 + Math.sin(a * 2) * 0.16, Math.sin(a) * 1.12, false);
      orb.userData.trait = 'moonOrb';
      orb.userData.animRole = 'bob';
    }
    return g;
  },

  // 24. Xiahou Kai (夏后开): Riding twin dragons beneath 3 swirling cloud tiers ("乘两龙...三嫔于天")
  'xiahou-kai': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.18, 1.34, 0.38, 8), mats.gold, 0, 0.19, 0, castShadow);
    for (const side of [-1, 1]) {
      const pts = [
        new THREE.Vector3(side * 0.42, 0.44, -0.82),
        new THREE.Vector3(side * 0.66, 0.78, 0),
        new THREE.Vector3(side * 0.56, 1.18, 0.78),
      ];
      addPart(g, createTaperedTubeGeometry(pts, (t) => 0.13 * (0.7 + Math.sin(t * Math.PI) * 0.4), 14, 7), mats.jade, 0, 0, 0, castShadow);
      const dHead = createDragonSerpentHead(mats, mats.jade, castShadow, { scale: 0.58, horned: true, whiskers: true });
      dHead.position.set(side * 0.56, 1.24, 0.86);
      g.add(dHead);
    }

    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 0.96, 8), mats.vermilion, 0, 1.16, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.92, crownStyle: 'topknot', earSerpents: mats.emeraldScale });
    head.position.set(0, 1.88, 0.04);
    g.add(head);

    // Three swirling celestial cloud tiers ("青云三阶")
    for (let i = 0; i < 3; i++) {
      const ring = addPart(g, new THREE.TorusGeometry(0.95 - i * 0.18, 0.055, 7, 22), mats.snowWhite, 0, 2.25 + i * 0.36, 0, false);
      ring.rotation.x = Math.PI / 2;
      ring.userData.animRole = 'spinSlow';
    }
    return g;
  },

  // 25. Prince Changqin (太子长琴): Seated upon jade Mount Yao before arched bronze-and-gold guqin zither ("始作乐风")
  'prince-changqin': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 1.08, 0.48, castShadow, mats.marble));
    // Seated figure
    addPart(g, new THREE.CylinderGeometry(0.24, 0.42, 0.82, 9), mats.jadeLight, 0, 0.88, -0.22, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.88, crownStyle: 'topknot' });
    head.position.set(0, 1.54, -0.18);
    g.add(head);

    // Sculpted long guqin zither on stone stand ("长琴")
    addPart(g, new THREE.BoxGeometry(1.38, 0.12, 0.34), mats.bronze, 0, 0.82, 0.42, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.06, 0.06, 0.36, 6), mats.stone, -0.45, 0.62, 0.42, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.06, 0.06, 0.36, 6), mats.stone, 0.45, 0.62, 0.42, castShadow);
    addPart(g, new THREE.BoxGeometry(1.16, 0.04, 0.14), mats.gold, 0, 0.89, 0.42, castShadow);
    return g;
  },

  // 26. Nüba (黄帝女魃): Azure-robed drought goddess framed by sun-parched golden stone rings ("衣青衣")
  nuba: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.sandGold, 1.08, 0.46, castShadow, mats.crimson));
    // Flowing azure robe ("衣青衣")
    addPart(g, new THREE.CylinderGeometry(0.24, 0.5, 1.16, 10), mats.azurePlumage, 0, 1.04, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.26, 0.22, 0.44, 8), mats.jade, 0, 1.78, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, createTaperedTubeGeometry([new THREE.Vector3(side * 0.26, 1.9, 0), new THREE.Vector3(side * 0.54, 1.62, 0.2)], () => 0.08, 6, 6), mats.azurePlumage, 0, 0, 0, castShadow);
    }
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.94, crownStyle: 'flame' });
    head.position.set(0, 2.26, 0.04);
    g.add(head);

    const sunRing = addPart(g, new THREE.TorusGeometry(0.86, 0.055, 8, 24), mats.sunGlow, 0, 1.88, -0.18, false);
    sunRing.userData.animRole = 'spinSlow';
    return g;
  },

  // 27. Chi You (蚩尤): Horned bronze war sovereign hoisting crossed halberds ("蚩尤作兵")
  'chi-you': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.obsidian, 1.1, 0.44, castShadow, mats.bronze));
    addPart(g, new THREE.CylinderGeometry(0.32, 0.42, 1.18, 8), mats.bronze, 0, 1.02, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(0.82, 0.44, 0.46), mats.vermilion, 0, 1.56, 0, castShadow);

    // Crossed bronze halberd-axes
    for (const side of [-1, 1]) {
      const shaft = addPart(g, new THREE.CylinderGeometry(0.035, 0.04, 2.35, 7), mats.bronze, side * 0.38, 1.72, 0.24, castShadow);
      shaft.rotation.z = side * 0.26;
      addPart(g, new THREE.BoxGeometry(0.38, 0.22, 0.06), mats.gold, side * 0.66, 2.68, 0.24, castShadow);
    }

    const head = createHumanDeityHead(mats, castShadow, { scale: 1.0, skinMat: mats.skinBronze, crownStyle: 'helmet', tigerFangs: true });
    head.position.set(0, 2.08, 0.06);
    // Iconic twin bronze ox-horns ("铜头铁额" + martial horns)
    for (const side of [-1, 1]) {
      const hPts = [
        new THREE.Vector3(side * 0.16, 0.22, 0),
        new THREE.Vector3(side * 0.36, 0.48, 0.06),
      ];
      addPart(head, createTaperedTubeGeometry(hPts, (t) => 0.065 * (1 - t * 0.65), 8, 6), mats.gold, 0, 0, 0, castShadow);
    }
    g.add(head);
    return g;
  },

  // 28. Plain of Duguang (都广之野): Golden-millet earth-center terrace sanctuary with singing phoenixes ("百谷自生，鸾鸟自歌")
  'duguang-plain': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.BoxGeometry(1.95, 0.26, 1.95), mats.sandGold, 0, 0.13, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.42, 0.24, 1.42), mats.marble, 0, 0.38, 0, castShadow);
    addOverseasPavilion(g, mats, castShadow, {
      y: 0.5,
      width: 0.92,
      depth: 0.92,
      wallHeight: 0.84,
      sides: 6,
      roofMat: mats.roofGold,
      wallMat: mats.jade,
      pillarMat: mats.gold,
      roofRadius: 1.12,
      roofHeight: 0.48,
    });
    // Self-sprouting golden grain stalks at four corners
    for (const sx of [-0.78, 0.78]) {
      for (const sz of [-0.78, 0.78]) {
        addPart(g, new THREE.CylinderGeometry(0.035, 0.05, 0.55, 6), mats.goldBlossom, sx, 0.54, sz, castShadow);
        addPart(g, new THREE.SphereGeometry(0.14, 7, 6), mats.goldBlossom, sx, 0.84, sz, castShadow);
      }
    }
    // Dancing songbird on finial
    addPart(g, new THREE.SphereGeometry(0.16, 8, 7), mats.fiveColorPlumage, 0, 2.02, 0, castShadow).userData.animRole = 'bob';
    return g;
  },

  // 29. Suanyu (酸与 - nested): Coiled serpent-bird with 4 wings, 6 eyes, and 3 feet ("四翼、六目、三足")
  suanyu: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 0.88, 0.38, castShadow, mats.jade));

    // Coiling serpent torso rising upward
    const bodyPts = [
      new THREE.Vector3(-0.34, 0.38, -0.22),
      new THREE.Vector3(0.28, 0.82, 0.12),
      new THREE.Vector3(-0.18, 1.44, 0.16),
      new THREE.Vector3(0, 1.98, 0.24),
    ];
    addPart(g, createTaperedTubeGeometry(bodyPts, (t) => 0.18 * (0.75 + Math.sin(t * Math.PI) * 0.3), 16, 7), mats.azurePlumage, 0, 0, 0, castShadow);

    // Three clawed bronze talons ("三足")
    for (const [fx, fz] of [
      [-0.36, 0.36],
      [0, 0.44],
      [0.36, 0.34],
    ]) {
      const foot = addPart(g, new THREE.CylinderGeometry(0.045, 0.06, 0.44, 6), mats.gold, fx, 0.56, fz, castShadow);
      foot.userData.trait = 'suanyuFoot';
    }

    // Four spread feathered wings ("四翼")
    for (let tier = 0; tier < 2; tier++) {
      const wy = 1.18 + tier * 0.46;
      const wR = createSculptedWing(mats, mats.azurePlumage, mats.jadeLight, 0.82 - tier * 0.12, 0.34, castShadow, 4);
      wR.position.set(0.16, wy, 0.1);
      wR.rotation.z = 0.26;
      wR.userData.trait = 'suanyuWing';
      wR.userData.animRole = 'wingRight';
      g.add(wR);

      const wL = createSculptedWing(mats, mats.azurePlumage, mats.jadeLight, 0.82 - tier * 0.12, 0.34, castShadow, 4);
      wL.scale.x = -1;
      wL.position.set(-0.16, wy, 0.1);
      wL.rotation.z = -0.26;
      wL.userData.trait = 'suanyuWing';
      wL.userData.animRole = 'wingLeft';
      g.add(wL);
    }

    // Serpentine bird head bearing SIX glowing eyes ("六目")
    const head = new THREE.Group();
    head.position.set(0, 2.08, 0.3);
    addPart(head, new THREE.SphereGeometry(0.2, 10, 8), mats.azurePlumage, 0, 0, 0, castShadow);
    const beak = addPart(head, new THREE.ConeGeometry(0.07, 0.28, 6), mats.gold, 0, -0.02, 0.26, castShadow);
    beak.rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) {
      for (let row = 0; row < 3; row++) {
        const eye = addPart(
          head,
          new THREE.SphereGeometry(0.032, 7, 6),
          mats.eyeGold,
          side * (0.12 + row * 0.02),
          -0.02 + row * 0.065,
          0.16 - row * 0.03,
          false,
        );
        eye.userData.trait = 'suanyuEye';
      }
    }
    g.add(head);
    return g;
  },

  // 30. Jimeng (计蒙 - nested): Human-bodied dragon-headed rain god above storm rings ("人身而龙首")
  jimeng: (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(0.95, 1.12, 0.26, 12), mats.waterCrystal, 0, 0.13, 0, false);
    const ring = addPart(g, new THREE.TorusGeometry(0.84, 0.06, 7, 22), mats.jadeLight, 0, 0.42, 0, false);
    ring.rotation.x = Math.PI / 2;
    ring.userData.animRole = 'spinSlow';

    addPart(g, new THREE.CylinderGeometry(0.26, 0.44, 1.12, 9), mats.azurePlumage, 0, 0.84, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, createTaperedTubeGeometry([new THREE.Vector3(side * 0.28, 1.28, 0), new THREE.Vector3(side * 0.54, 1.02, 0.22)], () => 0.085, 6, 6), mats.jadeLight, 0, 0, 0, castShadow);
    }
    const dHead = createDragonSerpentHead(mats, mats.bronze, castShadow, {
      scale: 1.04,
      horned: true,
      whiskers: true,
      openJaw: true,
    });
    dHead.position.set(0, 1.66, 0.08);
    g.add(dHead);
    return g;
  },

  // 31. Gun & Xirang (鲧与息壤 - nested): Hero bearing terraced self-growing golden Xirang soil ("鲧窃帝之息壤")
  'gun-xirang': (mats, castShadow) => {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(1.02, 1.18, 0.28, 8), mats.waterCrystal, 0, 0.14, 0, false);
    addPart(g, new THREE.CylinderGeometry(0.28, 0.42, 1.06, 8), mats.bronze, 0, 0.8, 0, castShadow);
    for (const side of [-1, 1]) {
      addPart(g, createTaperedTubeGeometry([new THREE.Vector3(side * 0.28, 1.22, 0), new THREE.Vector3(side * 0.26, 1.48, 0.36)], () => 0.085, 6, 6), mats.bronze, 0, 0, 0, castShadow);
    }
    // Glowing terraced self-expanding Xirang earth mound cradled aloft ("息壤")
    addPart(g, new THREE.CylinderGeometry(0.32, 0.44, 0.18, 8), mats.sandGold, 0, 1.54, 0.42, castShadow);
    const xirang = addPart(g, new THREE.DodecahedronGeometry(0.28, 1), mats.goldBlossom, 0, 1.78, 0.42, castShadow);
    xirang.scale.set(1.25, 0.85, 1.25);
    xirang.userData.animRole = 'bob';

    const head = createHumanDeityHead(mats, castShadow, { scale: 0.92, crownStyle: 'topknot', beard: true });
    head.position.set(0, 1.64, -0.02);
    g.add(head);
    return g;
  },
};
