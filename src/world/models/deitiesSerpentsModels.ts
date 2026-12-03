import * as THREE from 'three';
import type { MonumentMaterialLibrary } from '../sculptureMaterials';
import type { SculptureBuilder } from './landmarksModels';
import {
  addPart,
  createDragonSerpentHead,
  createHumanDeityHead,
  createMountainCrag,
  createQuadrupedBody,
  createSculptedWing,
  createTaperedTubeGeometry,
} from '../sculpturePrimitives';

/** Helper: builds twin rearing sinuous dragons flanking a directional deity ("乘两龙") */
function addTwinRidingDragons(
  g: THREE.Group,
  mats: MonumentMaterialLibrary,
  scaleMat: THREE.Material,
  castShadow: boolean,
  yOffset = 0.25,
) {
  for (const side of [-1, 1]) {
    const pts = [
      new THREE.Vector3(side * 0.42, yOffset + 0.08, -0.95),
      new THREE.Vector3(side * 0.72, yOffset + 0.38, -0.35),
      new THREE.Vector3(side * 0.52, yOffset + 0.62, 0.35),
      new THREE.Vector3(side * 0.64, yOffset + 1.02, 0.85),
    ];
    const body = addPart(
      g,
      createTaperedTubeGeometry(pts, (t) => 0.14 * (0.65 + Math.sin(t * Math.PI) * 0.55), 16, 7, { ridgeAmp: 0.22 }),
      scaleMat,
      0,
      0,
      0,
      castShadow,
    );
    body.userData.trait = 'ridingDragon';
    const dHead = createDragonSerpentHead(mats, scaleMat, castShadow, {
      scale: 0.62,
      horned: true,
      whiskers: true,
    });
    dHead.position.set(side * 0.64, yOffset + 1.06, 0.94);
    dHead.rotation.y = side * 0.22;
    g.add(dHead);
  }
}

/**
 * Bespoke realistic 3D builders for all 17 Shan Hai Jing deities, heroic figures,
 * and serpentine spirits.
 */
export const DEITY_SERPENT_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Xiwangmu (西王母): Archaic Queen Mother of the West atop Jade Mountain — leopard tail, tiger fangs, disheveled hair, jade sheng headdress ("豹尾虎齿...蓬发戴胜")
  xiwangmu: (mats, castShadow) => {
    const g = new THREE.Group();
    // Jade Mountain rocky throne ("玉山")
    g.add(createMountainCrag(mats.jade, 1.05, 0.78, castShadow, mats.marble));

    // Regal flowing brocade robe & seated/standing shamanic torso
    addPart(g, new THREE.CylinderGeometry(0.28, 0.52, 1.08, 10), mats.jadeLight, 0, 1.24, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.32, 0.26, 0.52, 8), mats.vermilion, 0, 1.88, 0, castShadow);
    // Flowing sleeves & carved ritual staff ("戴胜杖")
    for (const side of [-1, 1]) {
      const armPts = [
        new THREE.Vector3(side * 0.28, 2.02, 0),
        new THREE.Vector3(side * 0.52, 1.78, 0.22),
      ];
      addPart(g, createTaperedTubeGeometry(armPts, () => 0.095, 6, 6), mats.jadeLight, 0, 0, 0, castShadow);
    }
    addPart(g, new THREE.CylinderGeometry(0.032, 0.038, 2.15, 7), mats.gold, 0.58, 1.72, 0.26, castShadow);
    addPart(g, new THREE.TorusGeometry(0.11, 0.025, 6, 14), mats.jadeLight, 0.58, 2.86, 0.26, false);

    // Primordial deity head with TIGER FANGS + iconic jade SHENG headdress ("虎齿...蓬发戴胜")
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.08,
      crownStyle: 'sheng',
      tigerFangs: true,
    });
    head.position.set(0, 2.38, 0.04);
    g.add(head);

    // Sweeping spotted LEOPARD TAIL curving boldly out behind her throne ("豹尾")
    const tailPts = [
      new THREE.Vector3(0, 0.96, -0.34),
      new THREE.Vector3(-0.62, 1.25, -0.82),
      new THREE.Vector3(-0.92, 1.98, -0.58),
      new THREE.Vector3(-0.55, 2.48, -0.35),
    ];
    const leopardTail = addPart(
      g,
      createTaperedTubeGeometry(tailPts, (t) => 0.11 * (1 - t * 0.45), 16, 7),
      mats.leopardFur,
      0,
      0,
      0,
      castShadow,
    );
    leopardTail.userData.trait = 'leopardTail';
    leopardTail.userData.animRole = 'tailSway';
    return g;
  },

  // 2. Xing Tian (刑天): Defiant HEADLESS warrior, breasts as eyes, navel as mouth, wielding bronze battle-axe (戚) & shield (干) ("断其首...以乳为目，以脐为口，操干戚以舞")
  'xing-tian': (mats, castShadow) => {
    const g = new THREE.Group();
    // Wide warrior stance legs
    for (const side of [-1, 1]) {
      const legPts = [
        new THREE.Vector3(side * 0.28, 1.18, 0),
        new THREE.Vector3(side * 0.42, 0.62, side * 0.14),
        new THREE.Vector3(side * 0.48, 0.08, side * 0.1),
      ];
      addPart(g, createTaperedTubeGeometry(legPts, (t) => 0.18 - t * 0.05, 10, 7), mats.skinBronze, 0, 0, 0, castShadow);
      addPart(g, new THREE.BoxGeometry(0.24, 0.16, 0.34), mats.darkHide, side * 0.48, 0.08, side * 0.1 + 0.06, castShadow);
    }

    // Armored warrior kilt
    addPart(g, new THREE.CylinderGeometry(0.42, 0.56, 0.54, 8), mats.vermilion, 0, 1.12, 0, castShadow);
    addPart(g, new THREE.TorusGeometry(0.44, 0.06, 6, 16), mats.gold, 0, 1.38, 0, castShadow).rotation.x = Math.PI / 2;

    // Towering broad muscular HEADLESS torso (flat-topped bronze-scarred neck stump — NO head!)
    const torso = addPart(g, new THREE.CylinderGeometry(0.56, 0.42, 1.18, 10), mats.skinBronze, 0, 1.98, 0, castShadow);
    torso.scale.set(1.18, 1.0, 0.72);
    torso.userData.trait = 'headlessTorso';
    // Broad shoulder deltoids
    for (const side of [-1, 1]) {
      addPart(g, new THREE.SphereGeometry(0.26, 8, 8), mats.skinBronze, side * 0.64, 2.38, 0, castShadow);
    }

    // EYES ON CHEST ("以乳为目")
    for (const side of [-1, 1]) {
      const eye = addPart(g, new THREE.SphereGeometry(0.115, 10, 8), mats.eyeWhite, side * 0.26, 2.22, 0.37, false);
      eye.scale.set(1.3, 0.78, 0.5);
      eye.userData.trait = 'chestEye';
      addPart(g, new THREE.SphereGeometry(0.065, 8, 8), mats.eyeGold, side * 0.26, 2.22, 0.41, false);
      addPart(g, new THREE.SphereGeometry(0.032, 6, 6), mats.eyeDark, side * 0.26, 2.22, 0.455, false);
    }

    // FIERCE MOUTH AT NAVEL ("以脐为口") — solid closed curved lip arc
    const mouthPts = [
      new THREE.Vector3(-0.15, 1.66, 0.35),
      new THREE.Vector3(-0.08, 1.56, 0.39),
      new THREE.Vector3(0.0, 1.53, 0.4),
      new THREE.Vector3(0.08, 1.56, 0.39),
      new THREE.Vector3(0.15, 1.66, 0.35),
    ];
    const mouth = addPart(
      g,
      createTaperedTubeGeometry(mouthPts, (t) => 0.036 + Math.sin(t * Math.PI) * 0.012, 12, 7),
      mats.crimson,
      0,
      0,
      0,
      false,
    );
    mouth.userData.trait = 'navelMouth';
    addPart(g, new THREE.BoxGeometry(0.24, 0.08, 0.05), mats.ivoryHorn, 0, 1.64, 0.37, false);

    // Right arm raised high brandishing a broad ritual bronze BATTLE-AXE (戚)
    const rArmPts = [
      new THREE.Vector3(0.64, 2.34, 0),
      new THREE.Vector3(1.06, 2.68, 0.18),
      new THREE.Vector3(0.98, 3.12, 0.28),
    ];
    addPart(g, createTaperedTubeGeometry(rArmPts, (t) => 0.14 - t * 0.03, 10, 7), mats.skinBronze, 0, 0, 0, castShadow);
    // Battle-axe shaft & curved bronze crescent blade
    const axeGroup = new THREE.Group();
    axeGroup.position.set(0.98, 3.12, 0.28);
    axeGroup.rotation.z = -0.35;
    axeGroup.userData.trait = 'battleAxe';
    addPart(axeGroup, new THREE.CylinderGeometry(0.04, 0.045, 1.85, 7), mats.bark, 0, 0.12, 0, castShadow);
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, -0.35);
    bladeShape.quadraticCurveTo(0.58, -0.52, 0.66, 0);
    bladeShape.quadraticCurveTo(0.58, 0.52, 0, 0.35);
    bladeShape.closePath();
    addPart(
      axeGroup,
      new THREE.ExtrudeGeometry(bladeShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }),
      mats.gold,
      0.02,
      0.66,
      -0.04,
      castShadow,
    );
    g.add(axeGroup);

    // Left arm bearing a large lacquered bronze-rimmed SHIELD (干)
    const lArmPts = [
      new THREE.Vector3(-0.64, 2.34, 0),
      new THREE.Vector3(-0.98, 2.02, 0.32),
      new THREE.Vector3(-0.88, 1.98, 0.56),
    ];
    addPart(g, createTaperedTubeGeometry(lArmPts, (t) => 0.14 - t * 0.03, 10, 7), mats.skinBronze, 0, 0, 0, castShadow);
    const shield = addPart(g, new THREE.BoxGeometry(0.76, 1.18, 0.12), mats.vermilion, -0.92, 1.98, 0.68, castShadow);
    shield.rotation.y = 0.42;
    shield.userData.trait = 'warShield';
    const boss = addPart(g, new THREE.CylinderGeometry(0.24, 0.28, 0.16, 12), mats.gold, -0.95, 1.98, 0.72, castShadow);
    boss.rotation.x = Math.PI / 2;
    boss.rotation.z = -0.42;
    return g;
  },

  // 3. Zhurong (祝融): Flame-crowned Fire God with beast body & human face riding TWO DRAGONS ("兽身人面，乘两龙")
  zhurong: (mats, castShadow) => {
    const g = new THREE.Group();
    addTwinRidingDragons(g, mats, mats.crimsonScale, castShadow, 0.15);

    // Beast-bodied muscular torso with flame-red fur & human face standing atop the twin dragons
    addPart(g, new THREE.CylinderGeometry(0.32, 0.44, 1.12, 8), mats.vermilion, 0, 1.38, 0, castShadow);
    addPart(g, new THREE.SphereGeometry(0.36, 10, 8), mats.bronze, 0, 1.92, 0, castShadow).scale.set(1.18, 0.9, 0.85);
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.06,
      skinMat: mats.skinBronze,
      crownStyle: 'flame',
    });
    head.position.set(0, 2.46, 0.05);
    g.add(head);

    // Blazing solar flame aureole behind Zhurong's shoulders
    const flameHalo = addPart(g, new THREE.TorusGeometry(0.76, 0.065, 8, 24), mats.fireGlow, 0, 2.28, -0.22, false);
    flameHalo.userData.animRole = 'spinSlow';
    return g;
  },

  // 4. Ba Snake (巴蛇): Gargantuan elephant-swallowing coiled serpent in AZURE, YELLOW, CRIMSON & BLACK scales with green head ("青黄赤黑，一曰黑蛇青首")
  'ba-snake': (mats, castShadow) => {
    const g = new THREE.Group();
    // Massive thick python coils spiraling powerfully upward
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const angle = t * Math.PI * 3.8;
      const r = 1.08 * (1 - t * 0.55) + Math.sin(t * Math.PI * 2) * 0.12;
      const y = 0.22 + t * 2.15;
      pts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
    }
    pts.push(new THREE.Vector3(0.08, 2.68, 0.42));
    addPart(
      g,
      createTaperedTubeGeometry(pts, (t) => 0.12 + Math.sin(t * Math.PI * 0.9 + 0.15) * 0.22, 34, 10, { ridgeAmp: 0.16 }),
      mats.baSnakeScale,
      0,
      0,
      0,
      castShadow,
    );

    // Massive rearing green/azure serpent head ("黑蛇青首") with wide open fanged jaws
    const head = createDragonSerpentHead(mats, mats.emeraldScale, castShadow, {
      scale: 1.25,
      openJaw: true,
      eyeMat: mats.eyeGold,
    });
    head.position.set(0.08, 2.72, 0.52);
    head.rotation.x = 0.25;
    g.add(head);
    return g;
  },

  // 5. Goumang (句芒): Spring God with BIRD BODY, HUMAN FACE, emerald wings, compass-square, riding TWO DRAGONS ("鸟身人面，乘两龙")
  goumang: (mats, castShadow) => {
    const g = new THREE.Group();
    addTwinRidingDragons(g, mats, mats.emeraldScale, castShadow, 0.15);

    // Emerald-feathered avian torso perched over the twin dragons
    const birdTorso = addPart(g, new THREE.SphereGeometry(0.42, 12, 10), mats.emeraldPlumage, 0, 1.56, 0, castShadow);
    birdTorso.scale.set(0.92, 1.15, 1.12);

    // Human deity face ("鸟身人面")
    const head = createHumanDeityHead(mats, castShadow, { scale: 1.04, crownStyle: 'topknot' });
    head.position.set(0, 2.26, 0.12);
    g.add(head);

    // Outstretched emerald spring-bird wings
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.emeraldPlumage, mats.goldPlumage, 1.38, 0.54, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.34, 1.76, -0.05);
      wing.rotation.z = side * 0.32;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Golden carpenter's compass-square held in front (traditional emblem of Spring growth)
    addPart(g, new THREE.BoxGeometry(0.48, 0.06, 0.06), mats.gold, 0.18, 1.52, 0.52, castShadow);
    addPart(g, new THREE.BoxGeometry(0.06, 0.48, 0.06), mats.gold, -0.04, 1.32, 0.52, castShadow);
    return g;
  },

  // 6. Zhulong (烛龙): Thousand-li CRIMSON SERPENT coiled around dark northern crag, HUMAN FACE with VERTICAL EYES, blazing solar halo ("人面蛇身而赤，直目正乘")
  zhulong: (mats, castShadow) => {
    const g = new THREE.Group();
    // Dark azurite northern crag of Mount Zhangwei
    g.add(createMountainCrag(mats.darkSlate, 0.92, 1.45, castShadow, mats.obsidian));

    // Immense scarlet-scaled serpentine body spiraling powerfully up and around the crag
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 22; i++) {
      const t = i / 22;
      const a = t * Math.PI * 3.4;
      const r = 1.02 - t * 0.48;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0.25 + t * 2.45, Math.sin(a) * r));
    }
    pts.push(new THREE.Vector3(0, 2.95, 0.26));
    addPart(
      g,
      createTaperedTubeGeometry(pts, (t) => 0.11 + Math.sin(t * Math.PI * 0.85 + 0.2) * 0.22, 32, 10, { ridgeAmp: 0.24 }),
      mats.crimsonScale,
      0,
      0,
      0,
      castShadow,
    );

    // Majestic bearded human face with VERTICAL EYES ("人面...直目正乘")
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.24,
      skinMat: mats.crimson,
      hairMat: mats.gold,
      verticalEye: true,
      beard: true,
      crownStyle: 'flame',
    });
    head.position.set(0, 3.04, 0.36);
    g.add(head);

    // Radiant solar torch halo illuminating the Nine Shades ("是烛九阴")
    const halo = addPart(g, new THREE.TorusGeometry(0.95, 0.065, 8, 28), mats.sunGlow, 0, 3.04, -0.02, false);
    halo.userData.animRole = 'spinSlow';
    return g;
  },

  // 7. Xiangliu (相柳): Massive coiled dark-emerald venomous flood serpent branching into NINE fierce human-faced heads ("九首")
  xiangliu: (mats, castShadow) => {
    const g = new THREE.Group();
    // Massive coiled venomous body at base
    const basePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const a = t * Math.PI * 2.4;
      const r = 1.08 - t * 0.56;
      basePts.push(new THREE.Vector3(Math.cos(a) * r, 0.2 + t * 1.1, Math.sin(a) * r));
    }
    addPart(
      g,
      createTaperedTubeGeometry(basePts, (t) => 0.22 + Math.sin(t * Math.PI) * 0.12, 22, 9, { ridgeAmp: 0.2 }),
      mats.emeraldScale,
      0,
      0,
      0,
      castShadow,
    );

    // NINE sinuous radiating serpent necks crowned with nine fierce human-faced heads!
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const tier = i % 2;
      const reach = 0.78 + tier * 0.34;
      const tipY = 2.18 + (tier === 0 ? 0.58 : 0.12);
      const tx = Math.cos(a) * reach;
      const tz = Math.sin(a) * reach;

      const nPts = [
        new THREE.Vector3(0, 1.15, 0),
        new THREE.Vector3(tx * 0.52, 1.65 + tier * 0.12, tz * 0.52),
        new THREE.Vector3(tx, tipY, tz),
      ];
      addPart(g, createTaperedTubeGeometry(nPts, (t) => 0.12 * (1 - t * 0.35), 10, 6), mats.emeraldScale, 0, 0, 0, castShadow);

      const head = createHumanDeityHead(mats, castShadow, {
        scale: 0.62,
        skinMat: mats.jadeLight,
        hairMat: mats.hairDark,
        tigerFangs: true,
        crownStyle: 'disheveled',
      });
      head.position.set(tx, tipY + 0.14, tz);
      head.rotation.y = Math.atan2(tx, tz);
      head.userData.trait = 'xiangliuHead';
      g.add(head);
    }
    return g;
  },

  // 8. Feiyi (肥遗): Distinctive ONE-HEADED, TWIN-BODIED drought serpent ("一首两身") with 4 small wings
  feiyi: (mats, castShadow) => {
    const g = new THREE.Group();
    // Shared fierce horned viper head ("一首")
    const head = createDragonSerpentHead(mats, mats.ochreScale, castShadow, {
      scale: 1.15,
      horned: true,
      openJaw: true,
      eyeMat: mats.eyeRed,
    });
    head.position.set(0, 2.38, 0.36);
    head.rotation.x = 0.22;
    g.add(head);

    // TWO distinct intertwined coiled bodies splitting cleanly from the neck ("两身")!
    for (const side of [-1, 1]) {
      const bPts = [
        new THREE.Vector3(0, 2.28, 0.22),
        new THREE.Vector3(side * 0.44, 1.75, 0.18),
        new THREE.Vector3(side * 0.85, 1.08, -0.22),
        new THREE.Vector3(side * 0.52, 0.42, -0.78),
        new THREE.Vector3(side * 0.96, 0.18, 0.24),
      ];
      const bodyMesh = addPart(
        g,
        createTaperedTubeGeometry(bPts, (t) => 0.17 * (1 - t * 0.48), 20, 8, { ridgeAmp: 0.22 }),
        mats.ochreScale,
        0,
        0,
        0,
        castShadow,
      );
      bodyMesh.userData.trait = 'feiyiBody';

      // Two wings per flank (Western Classic variant: four wings)
      for (const wy of [1.85, 1.38]) {
        const w = createSculptedWing(mats, mats.bronze, mats.goldPlumage, 0.78, 0.32, castShadow, 4);
        w.scale.x = side;
        w.position.set(side * 0.36, wy, 0.08);
        w.rotation.z = side * 0.28;
        w.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
        g.add(w);
      }
    }
    return g;
  },

  // 9. Ming She (鸣蛇): Sinuous gilded-bronze serpent with FOUR OUTSTRETCHED WINGS & ritual stone chime ("状如蛇而四翼，其音如磬")
  'ming-she': (mats, castShadow) => {
    const g = new THREE.Group();
    const sPts = [
      new THREE.Vector3(-0.68, 0.18, -0.55),
      new THREE.Vector3(0.58, 0.56, -0.25),
      new THREE.Vector3(-0.42, 1.24, 0.15),
      new THREE.Vector3(0.28, 1.98, 0.24),
      new THREE.Vector3(0, 2.52, 0.44),
    ];
    addPart(
      g,
      createTaperedTubeGeometry(sPts, (t) => 0.09 + Math.sin(t * Math.PI * 0.85 + 0.18) * 0.16, 24, 9, { ridgeAmp: 0.2 }),
      mats.ochreScale,
      0,
      0,
      0,
      castShadow,
    );

    const head = createDragonSerpentHead(mats, mats.gold, castShadow, { scale: 0.92, openJaw: true, eyeMat: mats.eyeGold });
    head.position.set(0, 2.58, 0.52);
    g.add(head);

    // FOUR sculpted avian wings ("四翼")
    for (const [side, wy, wz] of [
      [1, 2.02, 0.2],
      [-1, 2.02, 0.2],
      [1, 1.42, 0.08],
      [-1, 1.42, 0.08],
    ]) {
      const wing = createSculptedWing(mats, mats.goldPlumage, mats.ivoryFur, 1.25, 0.48, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.2, wy, wz);
      wing.rotation.z = side * (wy > 1.7 ? 0.36 : -0.08);
      wing.userData.trait = 'mingsheWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Floating jade stone-chime (Qing 磬) emblem beside its coils
    const chime = addPart(g, new THREE.BoxGeometry(0.52, 0.22, 0.06), mats.jadeLight, 0, 0.92, 0.68, castShadow);
    chime.rotation.z = 0.28;
    chime.userData.animRole = 'bob';
    return g;
  },

  // 10. Hua She (化蛇): Human face, JACKAL BODY, BIRD WINGS, undulating SERPENT TAIL ("人面而豺身，鸟翼而蛇行")
  'hua-she': (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.indigoScale,
      mats.clawDark,
      castShadow,
      { length: 1.42, width: 0.52, height: 0.92, legRadius: 0.085, stance: 'prowling' },
    );
    g.add(body);

    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.96,
      skinMat: mats.jadeLight,
      crownStyle: 'disheveled',
    });
    head.position.set(0, neckAnchor.y + 0.22, neckAnchor.z + 0.2);
    g.add(head);

    // Sweeping slate-teal bird wings anchored cleanly to the jackal shoulders ("鸟翼")
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.azurePlumage, mats.waterCrystal, 1.28, 0.5, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.22, 0.72, 0.14);
      wing.rotation.z = side * 0.38;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Long undulating water-serpent tail ("蛇行")
    const sPts = [
      tailAnchor,
      new THREE.Vector3(-0.46, 0.45, tailAnchor.z - 0.55),
      new THREE.Vector3(0.42, 0.26, tailAnchor.z - 1.08),
      new THREE.Vector3(-0.22, 0.42, tailAnchor.z - 1.52),
    ];
    addPart(g, createTaperedTubeGeometry(sPts, (t) => 0.15 * (1 - t * 0.65), 18, 7), mats.indigoScale, 0, 0, 0, castShadow);
    return g;
  },

  // 11. Nüwa (女娲): Creator goddess with human torso, long coiled EMERALD SERPENT TAIL, holding aloft FIVE-COLORED SKY-MENDING STONES
  nuwa: (mats, castShadow) => {
    const g = new THREE.Group();
    // Long coiled emerald-jade serpent lower body
    const tailPts = [
      new THREE.Vector3(0.75, 0.18, -0.45),
      new THREE.Vector3(-0.68, 0.26, -0.25),
      new THREE.Vector3(0.45, 0.58, 0.36),
      new THREE.Vector3(0, 1.12, 0.04),
    ];
    addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.11 + t * 0.16, 20, 8), mats.emeraldScale, 0, 0, 0, castShadow);

    // Graceful upper human torso & flowing celestial silk ribbons
    addPart(g, new THREE.CylinderGeometry(0.24, 0.3, 0.78, 8), mats.marble, 0, 1.52, 0.04, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.96, crownStyle: 'topknot' });
    head.position.set(0, 2.12, 0.06);
    g.add(head);

    // Arms lifted heavenward holding 5 five-colored sky-mending mineral stones ("炼五色石以补苍天")
    for (const side of [-1, 1]) {
      addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(side * 0.24, 1.82, 0.04), new THREE.Vector3(side * 0.38, 2.48, 0.16)],
          () => 0.065,
          6,
          5,
        ),
        mats.skin,
        0,
        0,
        0,
        castShadow,
      );
    }

    const stoneMats = [mats.crimsonBlossom, mats.goldBlossom, mats.jadeLight, mats.waterCrystal, mats.marble];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const st = addPart(
        g,
        new THREE.OctahedronGeometry(0.14, 0),
        stoneMats[i],
        Math.cos(a) * 0.34,
        2.74 + Math.sin(a) * 0.12,
        0.16 + Math.sin(a) * 0.2,
        false,
      );
      st.userData.trait = 'fiveColorStone';
      st.userData.animRole = 'bob';
    }
    return g;
  },

  // 12. Gong Gong (共工): Titanic water god with WILD CRIMSON HAIR, muscular torso, coiled dark-indigo SERPENT TAIL, surging wave crest
  'gong-gong': (mats, castShadow) => {
    const g = new THREE.Group();
    // Surging dark flood wave ring
    addPart(g, new THREE.TorusGeometry(0.95, 0.18, 8, 20), mats.waterCrystal, 0, 0.22, 0, castShadow).rotation.x = Math.PI / 2;

    // Coiled indigo water-serpent lower body
    const tailPts = [
      new THREE.Vector3(-0.75, 0.24, -0.35),
      new THREE.Vector3(0.68, 0.44, -0.18),
      new THREE.Vector3(-0.34, 0.78, 0.26),
      new THREE.Vector3(0, 1.24, 0),
    ];
    addPart(g, createTaperedTubeGeometry(tailPts, (t) => 0.12 + t * 0.18, 18, 8), mats.indigoScale, 0, 0, 0, castShadow);

    // Powerful broad bronze-skinned torso & fierce crimson-haired head
    addPart(g, new THREE.CylinderGeometry(0.36, 0.32, 0.82, 8), mats.skinBronze, 0, 1.66, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.06,
      skinMat: mats.skinBronze,
      hairMat: mats.hairCrimson,
      crownStyle: 'disheveled',
    });
    head.position.set(0, 2.28, 0.04);
    g.add(head);

    // Raised fists summoning floodwater arcs
    for (const side of [-1, 1]) {
      addPart(
        g,
        createTaperedTubeGeometry(
          [new THREE.Vector3(side * 0.36, 1.92, 0), new THREE.Vector3(side * 0.78, 2.22, 0.26)],
          () => 0.095,
          6,
          6,
        ),
        mats.skinBronze,
        0,
        0,
        0,
        castShadow,
      );
    }
    return g;
  },

  // 13. Rushou (蓐收): Golden-armored Western Autumn God with SERPENT AT LEFT EAR riding TWO DRAGONS ("左耳有蛇，乘两龙")
  rushou: (mats, castShadow) => {
    const g = new THREE.Group();
    addTwinRidingDragons(g, mats, mats.ochreScale, castShadow, 0.15);

    // Golden-armored autumn deity torso
    addPart(g, new THREE.CylinderGeometry(0.3, 0.42, 1.1, 8), mats.gold, 0, 1.38, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.34, 0.3, 0.46, 8), mats.marble, 0, 1.92, 0, castShadow);

    // Human face with golden helmet & coiled emerald serpent at left ear ("左耳有蛇")
    const head = createHumanDeityHead(mats, castShadow, { scale: 1.02, crownStyle: 'helmet' });
    head.position.set(0, 2.4, 0.06);
    const earSerp = createTaperedTubeGeometry(
      [
        new THREE.Vector3(-0.24, 0.02, 0.04),
        new THREE.Vector3(-0.42, -0.14, 0.12),
        new THREE.Vector3(-0.34, -0.36, 0.18),
      ],
      (t) => 0.042 * (1 - t * 0.45),
      10,
      6,
    );
    addPart(head, earSerp, mats.emeraldScale, 0, 0, 0, castShadow).userData.trait = 'earSerpent';
    g.add(head);

    // Autumn ritual bronze halberd/axe
    addPart(g, new THREE.CylinderGeometry(0.032, 0.036, 1.75, 6), mats.bronze, 0.54, 1.85, 0.24, castShadow);
    addPart(g, new THREE.BoxGeometry(0.34, 0.18, 0.05), mats.gold, 0.68, 2.48, 0.24, castShadow);
    return g;
  },

  // 14. Di Jun & Xihe (帝俊与羲和): Solar goddess Xihe bathing a blazing sun in the Sweet Abyss basin beside twin solar dragon steeds
  'dijun-xihe': (mats, castShadow) => {
    const g = new THREE.Group();
    // Carved jade Sweet Abyss basin ("甘渊")
    addPart(g, new THREE.CylinderGeometry(0.82, 0.92, 0.34, 12), mats.jade, 0, 0.17, 0.28, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.7, 0.7, 0.36, 12), mats.waterCrystal, 0, 0.18, 0.28, false);

    // Blazing newly bathed solar orb rising from basin ("方日浴于甘渊")
    const sun = addPart(g, new THREE.SphereGeometry(0.32, 12, 12), mats.sunGlow, 0, 0.72, 0.28, false);
    sun.userData.animRole = 'bob';

    // Solar Goddess Xihe standing behind the basin with radiant sun-crest
    addPart(g, new THREE.CylinderGeometry(0.24, 0.4, 1.25, 8), mats.vermilion, 0, 0.98, -0.42, castShadow);
    const head = createHumanDeityHead(mats, castShadow, { scale: 0.94, crownStyle: 'flame' });
    head.position.set(0, 1.84, -0.4);
    g.add(head);

    // Twin solar chariot wheels & harnessed golden dragon steeds flanking
    for (const side of [-1, 1]) {
      addPart(g, new THREE.TorusGeometry(0.45, 0.05, 6, 16), mats.gold, side * 0.92, 0.52, -0.18, castShadow).rotation.y = Math.PI / 2;
      const steedPts = [
        new THREE.Vector3(side * 0.88, 0.54, -0.14),
        new THREE.Vector3(side * 0.86, 0.72, 0.22),
        new THREE.Vector3(side * 0.78, 1.02, 0.44),
        new THREE.Vector3(side * 0.76, 1.2, 0.56),
      ];
      addPart(
        g,
        createTaperedTubeGeometry(steedPts, (t) => 0.11 * (1 - t * 0.25), 14, 7, { ridgeAmp: 0.18 }),
        mats.gold,
        0,
        0,
        0,
        castShadow,
      );
      const dHead = createDragonSerpentHead(mats, mats.gold, castShadow, { scale: 0.56, horned: true });
      dHead.position.set(side * 0.76, 1.24, 0.62);
      g.add(dHead);
    }
    return g;
  },

  // 15. Yuqiang (禺强): Northern God with HUMAN FACE, BIRD BODY, TWIN AZURE SERPENTS AT EARS & TREADING ON TWIN AZURE SERPENTS ("人面鸟身，珥两青蛇，践两青蛇")
  yuqiang: (mats, castShadow) => {
    const g = new THREE.Group();
    // Twin azure serpents trodden underfoot ("践两青蛇")
    addTwinRidingDragons(g, mats, mats.indigoScale, castShadow, 0.1);

    // Dark-azurite feathered bird torso & wide polar-wind wings ("鸟身")
    const torso = addPart(g, new THREE.SphereGeometry(0.4, 12, 10), mats.azurePlumage, 0, 1.48, 0, castShadow);
    torso.scale.set(0.9, 1.18, 1.08);
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.azurePlumage, mats.indigoScale, 1.38, 0.54, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.32, 1.66, -0.04);
      wing.rotation.z = side * 0.35;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Human deity head with TWIN AZURE SERPENTS hanging at his ears ("人面...珥两青蛇")
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.02,
      earSerpents: mats.indigoScale,
      crownStyle: 'topknot',
    });
    head.position.set(0, 2.2, 0.08);
    g.add(head);
    return g;
  },

  // 16. Yu the Great (大禹): Flood-taming sovereign standing atop the 3-tiered Terrace of the Emperors holding his bronze lei-spade
  'yu-the-great': (mats, castShadow) => {
    const g = new THREE.Group();
    // Three-tiered Terrace of All Emperors ("三仞三沮，乃以为众帝之台")
    addPart(g, new THREE.BoxGeometry(1.75, 0.28, 1.75), mats.stone, 0, 0.14, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(1.32, 0.28, 1.32), mats.stone, 0, 0.42, 0, castShadow);
    addPart(g, new THREE.BoxGeometry(0.92, 0.26, 0.92), mats.marble, 0, 0.68, 0, castShadow);

    // Regal sovereign figure of Yu in ceremonial bronze-jade robes
    addPart(g, new THREE.CylinderGeometry(0.24, 0.36, 1.24, 8), mats.bronze, 0, 1.42, 0, castShadow);
    addPart(g, new THREE.CylinderGeometry(0.28, 0.24, 0.42, 8), mats.jade, 0, 1.98, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.94,
      beard: true,
      crownStyle: 'helmet',
    });
    head.position.set(0, 2.42, 0.02);
    g.add(head);

    // Iconic bronze double-pronged flood-taming spade (耒耜)
    addPart(g, new THREE.CylinderGeometry(0.036, 0.04, 1.88, 7), mats.bark, 0.44, 1.74, 0.22, castShadow);
    for (const sx of [-0.08, 0.08]) {
      addPart(g, new THREE.BoxGeometry(0.06, 0.36, 0.06), mats.gold, 0.44 + sx, 0.88, 0.22, castShadow);
    }
    return g;
  },

  // 17. Kua Fu (夸父): Striding bronze-skinned giant racing toward a glowing solar disc, clutching his peach-blossoming wooden staff
  'kua-fu': (mats, castShadow) => {
    const g = new THREE.Group();
    // Dynamic sprinting stride legs
    const frontLeg = createTaperedTubeGeometry(
      [new THREE.Vector3(0.22, 1.24, 0.08), new THREE.Vector3(0.24, 0.72, 0.48), new THREE.Vector3(0.24, 0.08, 0.62)],
      (t) => 0.16 - t * 0.04,
      10,
      7,
    );
    const backLeg = createTaperedTubeGeometry(
      [new THREE.Vector3(-0.22, 1.24, -0.06), new THREE.Vector3(-0.24, 0.74, -0.45), new THREE.Vector3(-0.24, 0.14, -0.78)],
      (t) => 0.16 - t * 0.04,
      10,
      7,
    );
    addPart(g, frontLeg, mats.skinBronze, 0, 0, 0, castShadow);
    addPart(g, backLeg, mats.skinBronze, 0, 0, 0, castShadow);

    // Muscular forward-leaning titanic torso
    const torso = addPart(g, new THREE.CylinderGeometry(0.38, 0.3, 1.05, 8), mats.skinBronze, 0, 1.72, 0.12, castShadow);
    torso.rotation.x = 0.28;
    addPart(g, new THREE.CylinderGeometry(0.36, 0.44, 0.42, 8), mats.boarHide, 0, 1.26, 0.04, castShadow);

    // Determined giant head gazing at the sun
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 0.98,
      skinMat: mats.skinBronze,
      crownStyle: 'disheveled',
    });
    head.position.set(0, 2.38, 0.32);
    g.add(head);

    // Front arm reaching eagerly toward a glowing sun disc ("与日逐走")
    addPart(
      g,
      createTaperedTubeGeometry([new THREE.Vector3(0.36, 2.04, 0.22), new THREE.Vector3(0.46, 2.48, 0.86)], () => 0.1, 8, 6),
      mats.skinBronze,
      0,
      0,
      0,
      castShadow,
    );
    const chasedSun = addPart(g, new THREE.SphereGeometry(0.26, 10, 10), mats.sunGlow, 0.48, 2.78, 1.18, false);
    chasedSun.userData.animRole = 'bob';

    // Trailing arm clutching his long wooden staff already sprouting peach blossoms ("弃其杖，化为邓林")
    addPart(
      g,
      createTaperedTubeGeometry([new THREE.Vector3(-0.36, 1.98, 0.12), new THREE.Vector3(-0.56, 1.62, -0.32)], () => 0.1, 8, 6),
      mats.skinBronze,
      0,
      0,
      0,
      castShadow,
    );
    const staff = addPart(g, new THREE.CylinderGeometry(0.045, 0.055, 2.15, 7), mats.bark, -0.62, 1.56, -0.36, castShadow);
    staff.rotation.x = -0.35;
    addPart(g, new THREE.SphereGeometry(0.18, 7, 7), mats.blossom, -0.62, 2.52, -0.74, castShadow);
    return g;
  },
};
