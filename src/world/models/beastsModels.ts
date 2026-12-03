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

/**
 * Bespoke realistic 3D builders for all 20 Shan Hai Jing mythical beasts and sacred birds,
 * matching canonical anatomical details from the classical Chinese text.
 */
export const BEAST_SCULPTURE_BUILDERS: Record<string, SculptureBuilder> = {
  // 1. Nine-Tailed Fox (九尾狐): Ivory-furred fox with 9 lush sweeping cinnabar-tipped tails ("状如狐而九尾")
  'nine-tailed-fox': (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.ivoryFur,
      mats.cinnabarTip,
      castShadow,
      { length: 1.48, width: 0.56, height: 1.02, legRadius: 0.095, stance: 'standing' },
    );
    g.add(body);

    // Graceful arched neck
    const neckPts = [
      neckAnchor,
      new THREE.Vector3(0, neckAnchor.y + 0.28, neckAnchor.z + 0.16),
      new THREE.Vector3(0, neckAnchor.y + 0.5, neckAnchor.z + 0.26),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.2 - t * 0.05, 10, 8), mats.ivoryFur, 0, 0, 0, castShadow);

    // Sculpted vulpine head with tapered muzzle, black nose, almond eyes, tall pointed ears
    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.56, neckAnchor.z + 0.3);
    const cranium = addPart(head, new THREE.SphereGeometry(0.22, 10, 8), mats.ivoryFur, 0, 0.02, 0, castShadow);
    cranium.scale.set(1.02, 0.9, 1.12);
    const muzzle = addPart(head, new THREE.ConeGeometry(0.14, 0.42, 8), mats.ivoryFur, 0, -0.02, 0.28, castShadow);
    muzzle.rotation.x = Math.PI / 2;
    addPart(head, new THREE.SphereGeometry(0.042, 8, 6), mats.eyeDark, 0, -0.02, 0.49, false);
    for (const side of [-1, 1]) {
      // Pointed triangular ears with cinnabar inner ear
      const ear = addPart(head, new THREE.ConeGeometry(0.095, 0.34, 6), mats.ivoryFur, side * 0.14, 0.26, -0.04, castShadow);
      ear.rotation.z = -side * 0.22;
      ear.rotation.x = 0.12;
      const innerEar = addPart(head, new THREE.ConeGeometry(0.055, 0.22, 5), mats.cinnabarTip, side * 0.14, 0.24, 0.01, false);
      innerEar.rotation.z = -side * 0.22;
      addPart(head, new THREE.SphereGeometry(0.036, 8, 6), mats.eyeGold, side * 0.115, 0.06, 0.16, false);
      addPart(head, new THREE.SphereGeometry(0.018, 6, 6), mats.eyeDark, side * 0.132, 0.06, 0.185, false);
    }
    g.add(head);

    // NINE sweeping, billowing curved tails fanning gracefully behind with cinnabar-red tips!
    for (let i = 0; i < 9; i++) {
      const u = (i / 8) * 2 - 1; // -1 .. +1
      const spreadX = u * 1.18;
      const archY = 1.62 + (1 - Math.abs(u)) * 0.78 + (i % 2 === 0 ? 0.14 : -0.06);
      const backZ = tailAnchor.z - 0.85 - (1 - Math.abs(u)) * 0.45;

      const tPts = [
        tailAnchor.clone(),
        new THREE.Vector3(spreadX * 0.42, tailAnchor.y + 0.55 + (1 - Math.abs(u)) * 0.3, tailAnchor.z - 0.55),
        new THREE.Vector3(spreadX * 0.88, archY, backZ),
        new THREE.Vector3(spreadX * 1.06, archY + 0.32, backZ + 0.22),
      ];
      const tailGroup = new THREE.Group();
      tailGroup.userData.trait = 'foxTail';
      tailGroup.userData.animRole = 'tailSway';

      addPart(
        tailGroup,
        createTaperedTubeGeometry(tPts, (t) => 0.075 + Math.sin(t * Math.PI) * 0.13, 14, 7),
        mats.ivoryFur,
        0,
        0,
        0,
        castShadow,
      );

      // Cinnabar-tipped tail plume parented to tailGroup so it sways seamlessly with the tail
      const tip = tPts[tPts.length - 1];
      const tipCone = addPart(tailGroup, new THREE.ConeGeometry(0.105, 0.34, 7), mats.cinnabarTip, tip.x, tip.y + 0.08, tip.z, castShadow);
      tipCone.rotation.z = -u * 0.45;
      tipCone.rotation.x = 0.25;
      g.add(tailGroup);
    }
    return g;
  },

  // 2. Luwu (陆吾): Tiger body with NINE tails, human face, tiger claws ("虎身而九尾，人面而虎爪")
  luwu: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.tigerFur,
      mats.gold,
      castShadow,
      { length: 1.65, width: 0.68, height: 1.12, legRadius: 0.115, stance: 'standing' },
    );
    g.add(body);

    // Gleaming bronze-gold tiger claws on front paws
    for (const sx of [-1, 1]) {
      for (const c of [-0.05, 0, 0.05]) {
        const claw = addPart(g, new THREE.ConeGeometry(0.022, 0.12, 5), mats.gold, sx * 0.25 + c, 0.06, 0.72, false);
        claw.rotation.x = Math.PI * 0.45;
      }
    }

    // Broad muscular neck & calm human deity face
    const neckPts = [neckAnchor, new THREE.Vector3(0, neckAnchor.y + 0.34, neckAnchor.z + 0.18)];
    addPart(g, createTaperedTubeGeometry(neckPts, () => 0.22, 8, 8), mats.tigerFur, 0, 0, 0, castShadow);
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.12,
      crownStyle: 'topknot',
      beard: true,
    });
    head.position.set(0, neckAnchor.y + 0.56, neckAnchor.z + 0.24);
    g.add(head);

    // NINE sweeping feline tiger tails
    for (let i = 0; i < 9; i++) {
      const u = (i / 8) * 2 - 1;
      const tPts = [
        tailAnchor.clone(),
        new THREE.Vector3(u * 0.62, tailAnchor.y + 0.5, tailAnchor.z - 0.52),
        new THREE.Vector3(u * 1.1, tailAnchor.y + 1.15 + (1 - Math.abs(u)) * 0.45, tailAnchor.z - 0.88),
      ];
      const tail = addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.085 * (1 - t * 0.45), 12, 6), mats.tigerFur, 0, 0, 0, castShadow);
      tail.userData.trait = 'luwuTail';
      tail.userData.animRole = 'tailSway';
    }
    return g;
  },

  // 3. Kaiming (开明兽): Massive tiger body crowned with NINE calm human faces ("身大类虎而九首，皆人面")
  kaiming: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.tigerFur,
      mats.clawDark,
      castShadow,
      { length: 1.78, width: 0.78, height: 1.18, legRadius: 0.125, stance: 'standing' },
    );
    g.add(body);

    // Golden shoulder mantle supporting the 9 necks
    addPart(g, new THREE.SphereGeometry(0.46, 10, 8), mats.gold, 0, neckAnchor.y + 0.05, neckAnchor.z - 0.05, castShadow).scale.set(1.25, 0.7, 0.9);

    // NINE distinct human-faced heads arrayed in a majestic two-row halo facing forward!
    const headSpecs: Array<[number, number, number, number]> = [
      // Lower arc (5 heads)
      [-0.78, 0.42, 0.22, -0.45],
      [-0.4, 0.56, 0.34, -0.22],
      [0, 0.62, 0.38, 0],
      [0.4, 0.56, 0.34, 0.22],
      [0.78, 0.42, 0.22, 0.45],
      // Upper arc (4 heads)
      [-0.56, 0.98, 0.14, -0.32],
      [-0.19, 1.08, 0.2, -0.1],
      [0.19, 1.08, 0.2, 0.1],
      [0.56, 0.98, 0.14, 0.32],
    ];

    for (const [ox, oy, oz, rotY] of headSpecs) {
      const nPts = [
        new THREE.Vector3(ox * 0.35, neckAnchor.y + 0.05, neckAnchor.z),
        new THREE.Vector3(ox, neckAnchor.y + oy, neckAnchor.z + oz),
      ];
      addPart(g, createTaperedTubeGeometry(nPts, (t) => 0.11 - t * 0.03, 6, 6), mats.tigerFur, 0, 0, 0, castShadow);
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.64, crownStyle: 'topknot' });
      head.position.set(ox, neckAnchor.y + oy + 0.12, neckAnchor.z + oz + 0.04);
      head.rotation.y = rotY;
      head.userData.trait = 'kaimingHead';
      g.add(head);
    }

    // Sweeping tiger tail
    const tPts = [
      tailAnchor,
      new THREE.Vector3(0.18, tailAnchor.y - 0.1, tailAnchor.z - 0.55),
      new THREE.Vector3(0.32, tailAnchor.y + 0.45, tailAnchor.z - 0.85),
    ];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.095 * (1 - t * 0.45), 12, 6), mats.tigerFur, 0, 0, 0, castShadow);
    return g;
  },

  // 4. Di Jiang (帝江): Yellow-crimson glowing pouch, SIX feet, FOUR wings, completely faceless ("状如黄囊，赤如丹火，六足四翼，浑敦无面目")
  dijiang: (mats, castShadow) => {
    const g = new THREE.Group();
    // Luminous cinnabar-and-gold seamless rounded pouch body (deliberately faceless!)
    const pouch = addPart(g, new THREE.SphereGeometry(0.76, 16, 14), mats.crimson, 0, 1.38, 0, castShadow);
    pouch.scale.set(1.12, 1.0, 1.06);
    // Subtle golden meridian embroidery bands across the pouch
    addPart(g, new THREE.TorusGeometry(0.78, 0.045, 8, 28), mats.sunGlow, 0, 1.38, 0, false).rotation.x = Math.PI / 2;
    addPart(g, new THREE.TorusGeometry(0.76, 0.035, 8, 28), mats.gold, 0, 1.38, 0, false).rotation.y = Math.PI / 4;

    // SIX articulated dancing legs ("六足")
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const sx = Math.cos(a);
      const sz = Math.sin(a);
      const legPts = [
        new THREE.Vector3(sx * 0.45, 0.92, sz * 0.45),
        new THREE.Vector3(sx * 0.62, 0.48, sz * 0.62),
        new THREE.Vector3(sx * 0.55, 0.08, sz * 0.55),
      ];
      const leg = addPart(g, createTaperedTubeGeometry(legPts, (t) => 0.1 * (1 - t * 0.42), 8, 6), mats.gold, 0, 0, 0, castShadow);
      leg.userData.trait = 'dijiangLeg';
      addPart(g, new THREE.SphereGeometry(0.085, 7, 6), mats.cinnabarTip, sx * 0.55, 0.08, sz * 0.55, castShadow);
    }

    // FOUR outstretched sculpted wings ("四翼")
    const wingPairs: Array<[number, number, number]> = [
      [1, 1.66, 0.25],
      [-1, 1.66, 0.25],
      [1, 1.32, -0.22],
      [-1, 1.32, -0.22],
    ];
    for (const [side, wy, wz] of wingPairs) {
      const wing = createSculptedWing(mats, mats.fireGlow, mats.goldPlumage, 1.15, 0.46, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.62, wy, wz);
      wing.rotation.z = side * (wy > 1.5 ? 0.36 : -0.14);
      wing.rotation.y = side * -0.18;
      wing.userData.trait = 'dijiangWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }
    return g;
  },

  // 5. Qiongqi (穷奇): Winged tiger/ox beast clad in bristling porcupine quills ("状如牛，猬毛" + winged tiger)
  qiongqi: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.tigerFur,
      mats.clawDark,
      castShadow,
      { length: 1.62, width: 0.68, height: 1.08, legRadius: 0.11, stance: 'prowling' },
    );
    g.add(body);

    // Fierce horned tiger-ox head
    const head = createDragonSerpentHead(mats, mats.tigerFur, castShadow, {
      scale: 0.92,
      horned: true,
      openJaw: true,
      eyeMat: mats.eyeRed,
    });
    head.position.set(0, neckAnchor.y + 0.18, neckAnchor.z + 0.24);
    g.add(head);

    // Bristling hedgehog/porcupine quills along spine and flanks ("猬毛")
    const quillGeo = new THREE.ConeGeometry(0.036, 0.46, 5);
    for (let i = 0; i < 15; i++) {
      const row = Math.floor(i / 5) - 1;
      const col = (i % 5) - 2;
      const q = addPart(
        g,
        quillGeo,
        i % 2 === 0 ? mats.darkHide : mats.ivoryHorn,
        row * 0.22,
        1.02 - Math.abs(row) * 0.08,
        col * 0.24,
        castShadow,
      );
      q.rotation.x = -0.42;
      q.rotation.z = -row * 0.48;
      q.userData.trait = 'qiongqiQuill';
    }

    // Broad swept wings
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.darkHide, mats.bronze, 1.32, 0.56, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.34, 1.02, 0.15);
      wing.rotation.z = side * 0.48;
      wing.rotation.y = side * -0.22;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Whipping tail
    const tPts = [tailAnchor, new THREE.Vector3(0.25, tailAnchor.y + 0.32, tailAnchor.z - 0.58)];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.08 * (1 - t * 0.5), 10, 6), mats.tigerFur, 0, 0, 0, castShadow);
    return g;
  },

  // 6. Fenghuang (凤凰): Majestic five-colored pheasant-phoenix with crested head, spread wings, 5 long iridescent tail plumes
  fenghuang: (mats, castShadow) => {
    const g = new THREE.Group();
    // Perched on a small cinnabar-and-jade cliff boulder
    g.add(createMountainCrag(mats.crimson, 0.72, 0.58, castShadow, mats.jade));

    // Slender golden legs & perched talons
    for (const sx of [-0.18, 0.18]) {
      addPart(g, new THREE.CylinderGeometry(0.04, 0.045, 0.65, 6), mats.gold, sx, 0.88, 0.05, castShadow);
      addPart(g, new THREE.SphereGeometry(0.07, 6, 6), mats.gold, sx, 0.58, 0.1, castShadow).scale.set(1, 0.5, 1.6);
    }

    // Streamlined five-colored avian torso ("五采而文")
    const torso = addPart(g, new THREE.SphereGeometry(0.46, 14, 12), mats.fiveColorPlumage, 0, 1.48, 0.04, castShadow);
    torso.scale.set(0.85, 0.96, 1.42);
    torso.rotation.x = -0.32;

    // Graceful S-curved neck
    const neckPts = [
      new THREE.Vector3(0, 1.72, 0.44),
      new THREE.Vector3(0, 2.15, 0.56),
      new THREE.Vector3(0, 2.52, 0.42),
      new THREE.Vector3(0, 2.72, 0.52),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.16 * (1 - t * 0.35), 14, 8), mats.fiveColorPlumage, 0, 0, 0, castShadow);

    // Crested pheasant-phoenix head & golden beak
    const head = new THREE.Group();
    head.position.set(0, 2.76, 0.56);
    addPart(head, new THREE.SphereGeometry(0.16, 10, 8), mats.crimson, 0, 0, 0, castShadow).scale.set(0.88, 0.95, 1.15);
    const beak = addPart(head, new THREE.ConeGeometry(0.06, 0.24, 6), mats.gold, 0, -0.02, 0.24, castShadow);
    beak.rotation.x = Math.PI * 0.55;
    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.032, 7, 6), mats.eyeGold, side * 0.11, 0.04, 0.09, false);
    }
    // Triple crowning plume crest ("首文曰德")
    const crestMats = [mats.goldPlumage, mats.crimson, mats.emeraldPlumage];
    for (let i = 0; i < 3; i++) {
      const cPts = [
        new THREE.Vector3(0, 0.12, -0.02),
        new THREE.Vector3((i - 1) * 0.14, 0.42 + (i === 1 ? 0.14 : 0), -0.28),
        new THREE.Vector3((i - 1) * 0.22, 0.52, -0.58),
      ];
      addPart(head, createTaperedTubeGeometry(cPts, (t) => 0.032 * (1 - t * 0.5), 8, 5), crestMats[i], 0, 0, 0, castShadow);
      addPart(head, new THREE.SphereGeometry(0.048, 6, 6), mats.gold, (i - 1) * 0.22, 0.52, -0.58, false);
    }
    g.add(head);

    // Broad sculpted five-colored spread wings
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.fiveColorPlumage, mats.goldPlumage, 1.52, 0.64, castShadow, 6);
      wing.scale.x = side;
      wing.position.set(side * 0.34, 1.64, 0.12);
      wing.rotation.z = side * 0.42;
      wing.rotation.y = side * -0.18;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Five long sweeping iridescent tail plumes (cinnabar, gold, emerald, azure, ivory)
    const plumeMats = [mats.crimson, mats.goldPlumage, mats.emeraldPlumage, mats.azurePlumage, mats.ivoryFur];
    for (let i = 0; i < 5; i++) {
      const u = (i / 4) * 2 - 1;
      const pPts = [
        new THREE.Vector3(0, 1.32, -0.52),
        new THREE.Vector3(u * 0.55, 1.15 - Math.abs(u) * 0.1, -1.25),
        new THREE.Vector3(u * 0.92, 0.52 + (1 - Math.abs(u)) * 0.35, -1.78),
      ];
      const plumeGroup = new THREE.Group();
      plumeGroup.userData.trait = 'phoenixTail';
      plumeGroup.userData.animRole = 'tailSway';
      addPart(plumeGroup, createTaperedTubeGeometry(pPts, (t) => 0.055 * (1 - t * 0.4), 12, 6, { squashY: 0.35 }), plumeMats[i], 0, 0, 0, castShadow);
      // Iridescent eye-spot medallion at plume tip
      const end = pPts[pPts.length - 1];
      addPart(plumeGroup, new THREE.SphereGeometry(0.1, 8, 6), mats.gold, end.x, end.y, end.z, castShadow).scale.set(1, 0.35, 1.4);
      g.add(plumeGroup);
    }
    return g;
  },

  // 7. Xuan Gui (旋龟): Dark-shelled tortoise with BIRD HEAD and COILING VIPER TAIL ("状如龟而鸟首虺尾")
  'xuan-gui': (mats, castShadow) => {
    const g = new THREE.Group();
    // Closed solid domed hexagonal tortoise carapace sealed cleanly onto bronze plastron
    const shellGeo = new THREE.SphereGeometry(0.86, 16, 12);
    const shellPos = shellGeo.getAttribute('position');
    for (let i = 0; i < shellPos.count; i++) {
      const py = shellPos.getY(i);
      if (py < 0) {
        shellPos.setY(i, py * 0.12);
      }
    }
    shellGeo.computeVertexNormals();
    const shell = addPart(g, shellGeo, mats.tortoiseShell, 0, 0.38, 0, castShadow);
    shell.scale.set(1.05, 0.78, 1.24);
    const plastron = addPart(g, new THREE.CylinderGeometry(0.86, 0.78, 0.16, 14), mats.bronze, 0, 0.33, 0, castShadow);
    plastron.scale.set(1.04, 1, 1.22);

    // 4 sturdy clawed tortoise legs
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = addPart(g, new THREE.CylinderGeometry(0.13, 0.16, 0.42, 7), mats.darkHide, sx * 0.66, 0.21, sz * 0.64, castShadow);
        leg.rotation.z = sx * 0.25;
      }
    }

    // Arched neck + sharp curved avian BIRD HEAD & BEAK ("鸟首")
    const neckPts = [
      new THREE.Vector3(0, 0.5, 0.88),
      new THREE.Vector3(0, 0.88, 1.15),
      new THREE.Vector3(0, 1.22, 1.12),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.16 - t * 0.04, 10, 7), mats.darkHide, 0, 0, 0, castShadow);
    const birdHead = new THREE.Group();
    birdHead.position.set(0, 1.28, 1.16);
    addPart(birdHead, new THREE.SphereGeometry(0.18, 10, 8), mats.darkHide, 0, 0, 0, castShadow);
    const beak = addPart(birdHead, new THREE.ConeGeometry(0.085, 0.34, 6), mats.ivoryHorn, 0, -0.02, 0.28, castShadow);
    beak.rotation.x = Math.PI * 0.56;
    for (const side of [-1, 1]) {
      addPart(birdHead, new THREE.SphereGeometry(0.036, 7, 6), mats.eyeGold, side * 0.13, 0.04, 0.09, false);
    }
    birdHead.userData.trait = 'birdHead';
    g.add(birdHead);

    // Long coiling VIPER SERPENT TAIL rising behind shell ("虺尾")
    const tailPts = [
      new THREE.Vector3(0, 0.42, -0.92),
      new THREE.Vector3(-0.38, 0.72, -1.28),
      new THREE.Vector3(0.32, 1.22, -1.05),
      new THREE.Vector3(-0.18, 1.65, -0.68),
      new THREE.Vector3(0.12, 1.98, -0.32),
    ];
    const viperTail = addPart(
      g,
      createTaperedTubeGeometry(tailPts, (t) => 0.14 * (1 - t * 0.55), 18, 8, { ridgeAmp: 0.2 }),
      mats.emeraldScale,
      0,
      0,
      0,
      castShadow,
    );
    viperTail.userData.trait = 'serpentTail';
    return g;
  },

  // 8. Yinglong (应龙): Sinuous emerald-gold dragon with antlers, whiskers, 4 clawed legs, and broad FEATHERED WINGS
  yinglong: (mats, castShadow) => {
    const g = new THREE.Group();
    // Swirling raincloud base
    addPart(g, new THREE.TorusGeometry(0.92, 0.18, 8, 22), mats.marble, 0, 0.18, 0, castShadow).rotation.x = Math.PI / 2;

    // Sinuous rearing Chinese dragon spine S-curve
    const spinePts = [
      new THREE.Vector3(-0.72, 0.22, -0.82),
      new THREE.Vector3(0.55, 0.42, -0.52),
      new THREE.Vector3(-0.38, 0.92, -0.05),
      new THREE.Vector3(0.28, 1.68, 0.18),
      new THREE.Vector3(-0.14, 2.38, 0.32),
      new THREE.Vector3(0, 2.78, 0.55),
    ];
    addPart(
      g,
      createTaperedTubeGeometry(spinePts, (t) => 0.08 + Math.sin(t * Math.PI * 0.85 + 0.18) * 0.22, 26, 9, { ridgeAmp: 0.28 }),
      mats.emeraldScale,
      0,
      0,
      0,
      castShadow,
    );

    // Sculpted dragon head with antlers & whiskers
    const head = createDragonSerpentHead(mats, mats.emeraldScale, castShadow, {
      scale: 1.05,
      horned: true,
      whiskers: true,
      openJaw: true,
      eyeMat: mats.eyeGold,
    });
    head.position.set(0, 2.82, 0.62);
    head.rotation.x = 0.16;
    g.add(head);

    // Broad layered feathered dragon wings ("有翼曰应龙")
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.goldPlumage, mats.emeraldPlumage, 1.62, 0.66, castShadow, 6);
      wing.scale.x = side;
      wing.position.set(side * 0.22, 1.98, 0.18);
      wing.rotation.z = side * 0.36;
      wing.rotation.y = side * -0.22;
      wing.userData.trait = 'dragonWing';
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // 4 clawed dragon limbs
    for (const [lx, ly, lz] of [
      [-0.48, 1.48, 0.42],
      [0.48, 1.48, 0.42],
      [-0.54, 0.68, -0.18],
      [0.54, 0.68, -0.18],
    ]) {
      const lPts = [
        new THREE.Vector3(lx * 0.4, ly + 0.14, lz - 0.15),
        new THREE.Vector3(lx, ly - 0.14, lz + 0.16),
      ];
      addPart(g, createTaperedTubeGeometry(lPts, (t) => 0.085 * (1 - t * 0.35), 7, 6), mats.emeraldScale, 0, 0, 0, castShadow);
      addPart(g, new THREE.SphereGeometry(0.085, 6, 6), mats.gold, lx, ly - 0.14, lz + 0.16, castShadow);
    }
    return g;
  },

  // 9. Kui (夔): Hornless azure-gray ox balancing on ONE leg, eyes like sun & moon, thunder-drum halo ("状如牛，苍身而无角，一足")
  kui: (mats, castShadow) => {
    const g = new THREE.Group();
    // Swirling sea-spray crag base
    g.add(createMountainCrag(mats.darkSlate, 0.85, 0.32, castShadow, mats.waterCrystal));

    // SINGLE muscular central leg ("一足")!
    const singleLeg = createTaperedTubeGeometry(
      [
        new THREE.Vector3(0, 1.18, 0),
        new THREE.Vector3(0, 0.72, -0.08),
        new THREE.Vector3(0, 0.34, 0.04),
      ],
      (t) => 0.25 - t * 0.06,
      10,
      9,
    );
    const legMesh = addPart(g, singleLeg, mats.azureOxHide, 0, 0, 0, castShadow);
    legMesh.userData.trait = 'singleLeg';
    addPart(g, new THREE.CylinderGeometry(0.2, 0.26, 0.18, 8), mats.clawDark, 0, 0.34, 0.04, castShadow);

    // Powerful barrel-chested bovine torso ("状如牛，苍身")
    const torso = addPart(g, new THREE.SphereGeometry(0.62, 14, 12), mats.azureOxHide, 0, 1.68, 0, castShadow);
    torso.scale.set(0.95, 1.02, 1.38);

    // Hornless broad ox head ("无角") with eyes blazing like sun & moon ("其光如日月")
    const head = new THREE.Group();
    head.position.set(0, 1.98, 0.82);
    addPart(head, new THREE.SphereGeometry(0.32, 12, 10), mats.azureOxHide, 0, 0.04, 0, castShadow).scale.set(1.05, 0.96, 1.18);
    addPart(head, new THREE.CylinderGeometry(0.18, 0.24, 0.32, 8), mats.azureOxHide, 0, -0.06, 0.28, castShadow).rotation.x = Math.PI / 2;
    // Left eye = radiant Sun (gold), Right eye = luminous Moon (silver-white)
    addPart(head, new THREE.SphereGeometry(0.072, 8, 8), mats.sunGlow, -0.18, 0.12, 0.22, false);
    addPart(head, new THREE.SphereGeometry(0.072, 8, 8), mats.eyeWhite, 0.18, 0.12, 0.22, false);
    for (const side of [-1, 1]) {
      const ear = addPart(head, new THREE.ConeGeometry(0.08, 0.24, 6), mats.azureOxHide, side * 0.32, 0.14, -0.04, castShadow);
      ear.rotation.z = -side * 1.05;
    }
    g.add(head);

    // Coiling storm-lightning bronze halo (evoking the Yellow Emperor's thunder war-drum)
    const thunderRing = addPart(g, new THREE.TorusGeometry(1.15, 0.055, 8, 28), mats.gold, 0, 1.72, -0.12, false);
    thunderRing.userData.animRole = 'spinSlow';
    return g;
  },

  // 10. Fei (蜚): Dark-bodied ox, stark WHITE HEAD, ONE cyclopean eye, curved horns, SERPENT TAIL ("状如牛而白首，一目而蛇尾")
  fei: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.darkHide,
      mats.clawDark,
      castShadow,
      { length: 1.66, width: 0.72, height: 1.12, legRadius: 0.115, hoofed: true },
    );
    g.add(body);

    // Stark WHITE OX HEAD ("白首") with ONE giant central eye ("一目") and curved horns
    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.16, neckAnchor.z + 0.26);
    addPart(head, new THREE.SphereGeometry(0.32, 12, 10), mats.snowWhite, 0, 0.04, 0, castShadow).scale.set(1.02, 0.96, 1.24);
    addPart(head, new THREE.CylinderGeometry(0.18, 0.24, 0.32, 8), mats.snowWhite, 0, -0.08, 0.28, castShadow).rotation.x = Math.PI / 2;

    // Giant single cyclopean eye in center of forehead
    const eye = addPart(head, new THREE.SphereGeometry(0.11, 10, 8), mats.eyeRed, 0, 0.14, 0.26, false);
    eye.userData.trait = 'singleEye';
    addPart(head, new THREE.SphereGeometry(0.052, 8, 6), mats.eyeDark, 0, 0.14, 0.34, false);

    // Curved ivory ox horns
    for (const side of [-1, 1]) {
      const hPts = [
        new THREE.Vector3(side * 0.22, 0.22, -0.04),
        new THREE.Vector3(side * 0.5, 0.36, 0.05),
        new THREE.Vector3(side * 0.44, 0.62, 0.18),
      ];
      addPart(head, createTaperedTubeGeometry(hPts, (t) => 0.075 * (1 - t * 0.72), 10, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
    }
    g.add(head);

    // Long undulating SERPENT TAIL ("蛇尾")
    const sPts = [
      tailAnchor,
      new THREE.Vector3(-0.36, tailAnchor.y + 0.18, tailAnchor.z - 0.52),
      new THREE.Vector3(0.34, tailAnchor.y + 0.42, tailAnchor.z - 0.98),
      new THREE.Vector3(-0.14, tailAnchor.y + 0.78, tailAnchor.z - 1.28),
    ];
    const sTail = addPart(g, createTaperedTubeGeometry(sPts, (t) => 0.12 * (1 - t * 0.6), 16, 7), mats.emeraldScale, 0, 0, 0, castShadow);
    sTail.userData.trait = 'serpentTail';
    return g;
  },

  // 11. Dang Kang (当康): Stout golden-ochre auspicious boar with curved IVORY TUSKS ("状如豚而有牙")
  'dang-kang': (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.boarHide,
      mats.clawDark,
      castShadow,
      { length: 1.54, width: 0.76, height: 0.92, legRadius: 0.105, hoofed: true },
    );
    g.add(body);

    // Bristled golden mane crest along spine
    for (let i = 0; i < 6; i++) {
      addPart(g, new THREE.ConeGeometry(0.08, 0.24, 5), mats.gold, 0, 1.0 + Math.sin(i * 0.5) * 0.05, 0.42 - i * 0.18, castShadow).rotation.x = -0.35;
    }

    // Boar head with flat snout disc & prominent curved ivory tusks ("有牙")
    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.02, neckAnchor.z + 0.22);
    addPart(head, new THREE.SphereGeometry(0.32, 12, 10), mats.boarHide, 0, 0.02, 0, castShadow).scale.set(1.02, 0.94, 1.15);
    const snout = addPart(head, new THREE.CylinderGeometry(0.14, 0.22, 0.34, 8), mats.boarHide, 0, -0.06, 0.3, castShadow);
    snout.rotation.x = Math.PI / 2;
    addPart(head, new THREE.CylinderGeometry(0.14, 0.14, 0.04, 10), mats.blossom, 0, -0.06, 0.47, false).rotation.x = Math.PI / 2;

    for (const side of [-1, 1]) {
      // Curved upward ivory tusks
      const tuskPts = [
        new THREE.Vector3(side * 0.15, -0.1, 0.24),
        new THREE.Vector3(side * 0.3, -0.04, 0.38),
        new THREE.Vector3(side * 0.26, 0.24, 0.44),
      ];
      const tusk = addPart(head, createTaperedTubeGeometry(tuskPts, (t) => 0.052 * (1 - t * 0.72), 10, 6), mats.ivoryHorn, 0, 0, 0, castShadow);
      tusk.userData.trait = 'boarTusk';

      addPart(head, new THREE.ConeGeometry(0.08, 0.22, 5), mats.boarHide, side * 0.22, 0.28, -0.06, castShadow).rotation.z = -side * 0.4;
      addPart(head, new THREE.SphereGeometry(0.036, 7, 6), mats.eyeDark, side * 0.2, 0.1, 0.16, false);
    }
    g.add(head);

    // Curled boar tail
    const tPts = [tailAnchor, new THREE.Vector3(0.08, tailAnchor.y + 0.18, tailAnchor.z - 0.24), new THREE.Vector3(-0.08, tailAnchor.y + 0.32, tailAnchor.z - 0.18)];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.045 * (1 - t * 0.5), 8, 5), mats.boarHide, 0, 0, 0, castShadow);
    return g;
  },

  // 12. Jingwei (精卫): Dark crow-like bird, patterned crown, WHITE BEAK clutching twig & stone, CRIMSON FEET ("状如乌，文首，白喙，赤足...衔木石")
  jingwei: (mats, castShadow) => {
    const g = new THREE.Group();
    // Sea-cliff crag
    g.add(createMountainCrag(mats.darkSlate, 0.78, 0.52, castShadow, mats.waterCrystal));

    // Bright CRIMSON FEET ("赤足")
    for (const sx of [-0.16, 0.16]) {
      const leg = addPart(g, new THREE.CylinderGeometry(0.038, 0.042, 0.52, 6), mats.crimson, sx, 0.76, 0.04, castShadow);
      leg.userData.trait = 'crimsonFoot';
      addPart(g, new THREE.SphereGeometry(0.065, 6, 6), mats.crimson, sx, 0.52, 0.1, castShadow).scale.set(1, 0.45, 1.6);
    }

    // Sleek crow-like dark-plumed body ("状如乌")
    const body = addPart(g, new THREE.SphereGeometry(0.42, 12, 10), mats.crowPlumage, 0, 1.3, 0.02, castShadow);
    body.scale.set(0.84, 0.92, 1.45);
    body.rotation.x = -0.28;

    // Patterned head ("文首") + sharp IVORY-WHITE BEAK ("白喙")
    const head = new THREE.Group();
    head.position.set(0, 1.88, 0.48);
    addPart(head, new THREE.SphereGeometry(0.18, 10, 8), mats.crowPlumage, 0, 0, 0, castShadow);
    // Patterned white & gold crown crest stripes
    for (const cx of [-0.06, 0, 0.06]) {
      addPart(head, new THREE.BoxGeometry(0.03, 0.06, 0.24), cx === 0 ? mats.gold : mats.snowWhite, cx, 0.16, -0.02, false);
    }
    const beak = addPart(head, new THREE.ConeGeometry(0.065, 0.34, 6), mats.snowWhite, 0, -0.02, 0.28, castShadow);
    beak.rotation.x = Math.PI / 2;
    beak.userData.trait = 'whiteBeak';

    // Twig and mountain pebble carried in her beak ("常衔西山之木石")!
    const twig = addPart(head, new THREE.CylinderGeometry(0.022, 0.026, 0.72, 6), mats.bark, 0, -0.02, 0.36, castShadow);
    twig.rotation.z = Math.PI / 2 + 0.14;
    twig.userData.trait = 'twigAndStone';
    addPart(head, new THREE.DodecahedronGeometry(0.075, 0), mats.stone, 0.12, -0.05, 0.38, castShadow);

    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.03, 6, 6), mats.eyeWhite, side * 0.13, 0.05, 0.08, false);
      addPart(head, new THREE.SphereGeometry(0.016, 6, 6), mats.eyeDark, side * 0.145, 0.05, 0.095, false);
    }
    g.add(head);

    // Determined swept dark-teal wings ready for flight over the Eastern Sea
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.crowPlumage, mats.azurePlumage, 1.28, 0.52, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.28, 1.44, 0.12);
      wing.rotation.z = side * 0.38;
      wing.rotation.y = side * -0.18;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Fanned crow tail
    const tail = addPart(g, new THREE.ConeGeometry(0.28, 0.72, 5), mats.crowPlumage, 0, 1.08, -0.78, castShadow);
    tail.rotation.x = -Math.PI * 0.42;
    tail.scale.set(1.2, 1, 0.25);
    return g;
  },

  // 13. Bo Steed (驳): Rearing WHITE HORSE with BLACK TAIL, SINGLE HORN, tiger fangs & claws ("白身黑尾，一角，虎牙爪")
  'bo-steed': (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.snowWhite,
      mats.clawDark,
      castShadow,
      { length: 1.65, width: 0.62, height: 1.28, legRadius: 0.095, hoofed: false, stance: 'rearing' },
    );
    g.add(body);

    // Proud arched equine neck + black mane ridge
    const neckPts = [
      neckAnchor,
      new THREE.Vector3(0, neckAnchor.y + 0.42, neckAnchor.z + 0.14),
      new THREE.Vector3(0, neckAnchor.y + 0.72, neckAnchor.z + 0.28),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.22 * (1 - t * 0.32), 12, 8), mats.snowWhite, 0, 0, 0, castShadow);
    addPart(g, createTaperedTubeGeometry(neckPts.map((p) => p.clone().add(new THREE.Vector3(0, 0.04, -0.14))), (t) => 0.08 * (1 - t * 0.3), 10, 5), mats.hairDark, 0, 0, 0, castShadow);

    // Sculpted white equine head with SINGLE SPIRAL HORN ("一角") and tiger fangs ("虎牙")
    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.78, neckAnchor.z + 0.34);
    addPart(head, new THREE.SphereGeometry(0.2, 10, 8), mats.snowWhite, 0, 0, 0, castShadow);
    const muzzle = addPart(head, new THREE.CylinderGeometry(0.11, 0.16, 0.46, 8), mats.snowWhite, 0, -0.14, 0.28, castShadow);
    muzzle.rotation.x = Math.PI * 0.65;

    // Single sharp spiral ivory horn on forehead
    const horn = addPart(head, new THREE.ConeGeometry(0.058, 0.62, 7), mats.ivoryHorn, 0, 0.28, 0.22, castShadow);
    horn.rotation.x = 0.48;
    horn.userData.trait = 'singleHorn';

    // Tiger fangs & alert ears
    for (const side of [-1, 1]) {
      const fang = addPart(head, new THREE.ConeGeometry(0.02, 0.09, 5), mats.ivoryHorn, side * 0.07, -0.26, 0.42, false);
      fang.rotation.x = Math.PI;
      addPart(head, new THREE.ConeGeometry(0.05, 0.2, 5), mats.snowWhite, side * 0.12, 0.24, -0.06, castShadow);
      addPart(head, new THREE.SphereGeometry(0.032, 6, 6), mats.eyeDark, side * 0.14, 0.06, 0.14, false);
    }
    g.add(head);

    // Flowing MIDNIGHT-BLACK TAIL ("黑尾")
    const tPts = [
      tailAnchor,
      new THREE.Vector3(0, tailAnchor.y + 0.08, tailAnchor.z - 0.45),
      new THREE.Vector3(0, tailAnchor.y - 0.38, tailAnchor.z - 0.78),
      new THREE.Vector3(0, 0.18, tailAnchor.z - 0.68),
    ];
    const blackTail = addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.14 * Math.sin(t * Math.PI * 0.8 + 0.2), 14, 7), mats.hairDark, 0, 0, 0, castShadow);
    blackTail.userData.trait = 'blackTail';
    return g;
  },

  // 14. Zhujian (诸犍): Spotted leopard body, human head, OX EARS, SINGLE EYE, extra-long tail arching forward to mouth ("状如豹而长尾，人首而牛耳，一目...行则衔其尾")
  zhujian: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.leopardFur,
      mats.clawDark,
      castShadow,
      { length: 1.62, width: 0.6, height: 1.06, legRadius: 0.1, stance: 'prowling' },
    );
    g.add(body);

    // Human head with OX EARS and ONE central eye ("人首而牛耳，一目")
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.06,
      singleEye: true,
      oxEars: true,
      crownStyle: 'disheveled',
      hairMat: mats.hairDark,
    });
    head.position.set(0, neckAnchor.y + 0.22, neckAnchor.z + 0.22);
    g.add(head);

    // Signature extra-long spotted tail sweeping high over its back & curving forward to its mouth! ("行则衔其尾")
    const tPts = [
      tailAnchor,
      new THREE.Vector3(0.45, tailAnchor.y + 0.72, tailAnchor.z - 0.45),
      new THREE.Vector3(0.62, 1.92, 0.05),
      new THREE.Vector3(0.32, 1.62, neckAnchor.z + 0.42),
      new THREE.Vector3(0.02, neckAnchor.y + 0.08, neckAnchor.z + 0.44),
    ];
    const longTail = addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.09 * (1 - t * 0.35), 22, 7), mats.leopardFur, 0, 0, 0, castShadow);
    longTail.userData.trait = 'mouthHeldTail';
    return g;
  },

  // 15. Bifang (毕方): Elegant ONE-LEGGED crane with azure plumage, crimson flame markings & WHITE BEAK ("状如鹤，一足，赤文青质而白喙")
  bifang: (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.stone, 0.7, 0.34, castShadow, mats.crimson));

    // SINGLE slender crane leg ("一足") standing gracefully on the crag
    const leg = addPart(g, new THREE.CylinderGeometry(0.042, 0.048, 1.24, 7), mats.crimson, 0, 0.94, 0, castShadow);
    leg.userData.trait = 'singleLeg';
    addPart(g, new THREE.SphereGeometry(0.075, 6, 6), mats.crimson, 0, 0.35, 0.08, castShadow).scale.set(1.2, 0.4, 1.8);

    // Slender azure-with-crimson-streaks crane body ("赤文青质")
    const body = addPart(g, new THREE.SphereGeometry(0.44, 12, 10), mats.bifangPlumage, 0, 1.68, 0.02, castShadow);
    body.scale.set(0.78, 0.88, 1.48);
    body.rotation.x = -0.22;

    // Long graceful S-curved crane neck
    const neckPts = [
      new THREE.Vector3(0, 1.88, 0.44),
      new THREE.Vector3(0, 2.38, 0.56),
      new THREE.Vector3(0, 2.86, 0.42),
      new THREE.Vector3(0, 3.06, 0.52),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.12 - t * 0.04, 14, 7), mats.bifangPlumage, 0, 0, 0, castShadow);

    // Crane head with vermilion crown & long sharp WHITE BEAK ("白喙")
    const head = new THREE.Group();
    head.position.set(0, 3.1, 0.56);
    addPart(head, new THREE.SphereGeometry(0.14, 10, 8), mats.bifangPlumage, 0, 0, 0, castShadow);
    addPart(head, new THREE.SphereGeometry(0.09, 8, 6), mats.fireGlow, 0, 0.1, -0.02, false);
    const beak = addPart(head, new THREE.ConeGeometry(0.052, 0.44, 6), mats.snowWhite, 0, -0.02, 0.34, castShadow);
    beak.rotation.x = Math.PI / 2;
    beak.userData.trait = 'whiteBeak';
    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.028, 6, 6), mats.eyeGold, side * 0.1, 0.03, 0.07, false);
    }
    g.add(head);

    // Sweeping azure-and-flame crane wings
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.bifangPlumage, mats.fireGlow, 1.38, 0.52, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.28, 1.82, 0.1);
      wing.rotation.z = side * 0.32;
      wing.rotation.y = side * -0.18;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Trailing crimson-tipped crane tail feathers
    const tail = addPart(g, new THREE.ConeGeometry(0.24, 0.72, 6), mats.fireGlow, 0, 1.48, -0.82, castShadow);
    tail.rotation.x = -Math.PI * 0.46;
    tail.scale.set(1.1, 1, 0.3);
    return g;
  },

  // 16. Paoxiao / Taotie (狍鸮): Woolly ram/sheep body, curled horns, human face with tiger fangs, EYES BENEATH ARMPITS ("羊身人面，其目在腋下，虎齿人爪")
  paoxiao: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.woolCream,
      mats.skinBronze,
      castShadow,
      { length: 1.56, width: 0.7, height: 1.06, legRadius: 0.11, hoofed: false },
    );
    g.add(body);

    // Bronze ritual Taotie shoulder armor + staring EYES SET BENEATH THE ARMPITS ("其目在腋下")!
    for (const side of [-1, 1]) {
      const underarmEye = new THREE.Group();
      underarmEye.position.set(side * 0.38, 0.62, 0.38);
      underarmEye.rotation.y = side * Math.PI * 0.45;
      addPart(underarmEye, new THREE.SphereGeometry(0.11, 8, 8), mats.eyeWhite, 0, 0, 0, false).scale.set(1.25, 0.75, 0.55);
      addPart(underarmEye, new THREE.SphereGeometry(0.062, 8, 8), mats.eyeGold, 0, 0, 0.04, false);
      addPart(underarmEye, new THREE.SphereGeometry(0.032, 6, 6), mats.eyeDark, 0, 0, 0.085, false);
      underarmEye.userData.trait = 'underarmEye';
      g.add(underarmEye);
    }

    // Human face with tiger fangs + monumental spiral RAM HORNS ("羊身人面...虎齿")
    const head = createHumanDeityHead(mats, castShadow, {
      scale: 1.15,
      skinMat: mats.bronze,
      tigerFangs: true,
      crownStyle: 'none',
    });
    head.position.set(0, neckAnchor.y + 0.24, neckAnchor.z + 0.22);
    for (const side of [-1, 1]) {
      const hornPts = [
        new THREE.Vector3(side * 0.16, 0.22, -0.02),
        new THREE.Vector3(side * 0.44, 0.32, -0.18),
        new THREE.Vector3(side * 0.5, 0.04, -0.22),
        new THREE.Vector3(side * 0.42, -0.1, -0.02),
      ];
      addPart(head, createTaperedTubeGeometry(hornPts, (t) => 0.082 * (1 - t * 0.62), 14, 7), mats.gold, 0, 0, 0, castShadow);
    }
    g.add(head);

    // Short woolly sheep tail
    addPart(g, new THREE.SphereGeometry(0.14, 8, 6), mats.woolCream, tailAnchor.x, tailAnchor.y, tailAnchor.z - 0.1, castShadow);
    return g;
  },

  // 17. Fuzhu (夫诸): Graceful SNOW-WHITE DEER with FOUR branching jade-tipped antlers ("状如白鹿而四角")
  fuzhu: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.snowWhite,
      mats.jade,
      castShadow,
      { length: 1.52, width: 0.52, height: 1.24, legRadius: 0.075, hoofed: true },
    );
    g.add(body);

    // Slender arched cervine neck
    const neckPts = [
      neckAnchor,
      new THREE.Vector3(0, neckAnchor.y + 0.42, neckAnchor.z + 0.12),
      new THREE.Vector3(0, neckAnchor.y + 0.78, neckAnchor.z + 0.22),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.16 * (1 - t * 0.35), 12, 8), mats.snowWhite, 0, 0, 0, castShadow);

    // Delicate white deer head with FOUR branching jade-tipped antlers ("四角")!
    const head = new THREE.Group();
    head.position.set(0, neckAnchor.y + 0.84, neckAnchor.z + 0.26);
    addPart(head, new THREE.SphereGeometry(0.17, 10, 8), mats.snowWhite, 0, 0, 0, castShadow);
    const muzzle = addPart(head, new THREE.ConeGeometry(0.1, 0.36, 7), mats.snowWhite, 0, -0.06, 0.24, castShadow);
    muzzle.rotation.x = Math.PI * 0.58;
    addPart(head, new THREE.SphereGeometry(0.032, 6, 6), mats.eyeDark, 0, -0.1, 0.42, false);

    for (const side of [-1, 1]) {
      // Alert deer ears
      const ear = addPart(head, new THREE.ConeGeometry(0.055, 0.24, 5), mats.snowWhite, side * 0.16, 0.18, -0.08, castShadow);
      ear.rotation.z = -side * 0.58;
      addPart(head, new THREE.SphereGeometry(0.028, 6, 6), mats.eyeDark, side * 0.12, 0.04, 0.12, false);
    }

    // FOUR distinct branching antlers (2 front inner pair + 2 rear outer pair)
    const antlerAngles = [
      { side: -1, zOff: 0.04, spread: 0.38, height: 0.86, sweepZ: 0.16 },
      { side: 1, zOff: 0.04, spread: 0.38, height: 0.86, sweepZ: 0.16 },
      { side: -1, zOff: -0.08, spread: 0.56, height: 0.72, sweepZ: -0.22 },
      { side: 1, zOff: -0.08, spread: 0.56, height: 0.72, sweepZ: -0.22 },
    ];
    for (const a of antlerAngles) {
      const mainPts = [
        new THREE.Vector3(a.side * 0.08, 0.14, a.zOff),
        new THREE.Vector3(a.side * (a.spread * 0.72), 0.14 + a.height * 0.56, a.zOff + a.sweepZ * 0.5),
        new THREE.Vector3(a.side * a.spread, 0.14 + a.height, a.zOff + a.sweepZ),
      ];
      const antler = addPart(g, createTaperedTubeGeometry(mainPts, (t) => 0.036 * (1 - t * 0.68), 10, 6), mats.jadeLight, head.position.x, head.position.y, head.position.z, castShadow);
      antler.userData.trait = 'fuzhuAntler';
      // Antler tine branch
      const tinePts = [
        mainPts[1],
        new THREE.Vector3(a.side * (a.spread * 0.96), 0.14 + a.height * 0.86, a.zOff + a.sweepZ + 0.18),
      ];
      addPart(g, createTaperedTubeGeometry(tinePts, (t) => 0.024 * (1 - t * 0.6), 6, 5), mats.jadeLight, head.position.x, head.position.y, head.position.z, castShadow);
    }
    g.add(head);

    // Delicate white deer tail
    addPart(g, new THREE.ConeGeometry(0.08, 0.24, 6), mats.snowWhite, tailAnchor.x, tailAnchor.y + 0.06, tailAnchor.z - 0.12, castShadow).rotation.x = -0.7;
    return g;
  },

  // 18. Three Azure Birds (三青鸟): THREE distinct kingfisher-blue messenger birds perched/soaring around a Kunlun jade spire
  'three-azure-birds': (mats, castShadow) => {
    const g = new THREE.Group();
    g.add(createMountainCrag(mats.jade, 0.82, 0.78, castShadow, mats.marble));

    const birdSpecs: Array<[number, number, number, number]> = [
      [0, 1.98, 0.12, 0],
      [-0.78, 1.38, -0.18, 0.55],
      [0.78, 1.46, -0.12, -0.55],
    ];
    for (const [bx, by, bz, ry] of birdSpecs) {
      const bird = new THREE.Group();
      bird.position.set(bx, by, bz);
      bird.rotation.y = ry;
      bird.userData.trait = 'azureBird';
      bird.userData.animRole = 'bob';

      addPart(bird, new THREE.SphereGeometry(0.24, 10, 8), mats.azurePlumage, 0, 0, 0, castShadow).scale.set(0.85, 0.85, 1.45);
      addPart(bird, new THREE.SphereGeometry(0.13, 8, 8), mats.azurePlumage, 0, 0.18, 0.3, castShadow);
      const beak = addPart(bird, new THREE.ConeGeometry(0.045, 0.22, 5), mats.gold, 0, 0.16, 0.46, castShadow);
      beak.rotation.x = Math.PI / 2;
      for (const side of [-1, 1]) {
        addPart(bird, new THREE.SphereGeometry(0.028, 6, 6), mats.eyeRed, side * 0.09, 0.21, 0.34, false);
        const w = createSculptedWing(mats, mats.azurePlumage, mats.jadeLight, 0.76, 0.32, castShadow, 4);
        w.scale.x = side;
        w.position.set(side * 0.16, 0.08, 0.06);
        w.rotation.z = side * 0.34;
        w.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
        bird.add(w);
      }
      // Long ribbon tail
      const tPts = [new THREE.Vector3(0, -0.02, -0.32), new THREE.Vector3(0, -0.18, -0.88)];
      addPart(bird, createTaperedTubeGeometry(tPts, (t) => 0.05 * (1 - t * 0.6), 8, 5, { squashY: 0.3 }), mats.azurePlumage, 0, 0, 0, castShadow);
      g.add(bird);
    }
    return g;
  },

  // 19. Yingzhao (英招): Tiger-striped HORSE BODY, serene HUMAN FACE, broad BIRD WINGS ("马身而人面，虎文而鸟翼")
  yingzhao: (mats, castShadow) => {
    const g = new THREE.Group();
    const { group: body, neckAnchor, tailAnchor } = createQuadrupedBody(
      mats,
      mats.tigerFur,
      mats.gold,
      castShadow,
      { length: 1.66, width: 0.62, height: 1.24, legRadius: 0.095, hoofed: true },
    );
    g.add(body);

    const neckPts = [
      neckAnchor,
      new THREE.Vector3(0, neckAnchor.y + 0.38, neckAnchor.z + 0.14),
      new THREE.Vector3(0, neckAnchor.y + 0.62, neckAnchor.z + 0.22),
    ];
    addPart(g, createTaperedTubeGeometry(neckPts, (t) => 0.21 * (1 - t * 0.3), 10, 8), mats.tigerFur, 0, 0, 0, castShadow);

    const head = createHumanDeityHead(mats, castShadow, { scale: 1.05, crownStyle: 'topknot' });
    head.position.set(0, neckAnchor.y + 0.78, neckAnchor.z + 0.26);
    g.add(head);

    // Broad golden-jade feathered bird wings ("鸟翼")
    for (const side of [-1, 1]) {
      const wing = createSculptedWing(mats, mats.ivoryFur, mats.goldPlumage, 1.48, 0.58, castShadow, 5);
      wing.scale.x = side;
      wing.position.set(side * 0.3, 1.28, 0.14);
      wing.rotation.z = side * 0.44;
      wing.rotation.y = side * -0.18;
      wing.userData.animRole = side > 0 ? 'wingRight' : 'wingLeft';
      g.add(wing);
    }

    // Flowing horse tail
    const tPts = [tailAnchor, new THREE.Vector3(0, tailAnchor.y - 0.18, tailAnchor.z - 0.56), new THREE.Vector3(0, 0.25, tailAnchor.z - 0.64)];
    addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.11 * Math.sin(t * Math.PI * 0.8 + 0.2), 10, 6), mats.hairDark, 0, 0, 0, castShadow);
    return g;
  },

  // 20. Tianwu (天吴): Blue-green & ochre tiger-bodied water god with EIGHT human heads, EIGHT legs, EIGHT tails ("八首人面，八足八尾，皆青黄")
  tianwu: (mats, castShadow) => {
    const g = new THREE.Group();
    // Tiger-like torso colored blue-green & ochre ("皆青黄")
    const torso = addPart(g, new THREE.SphereGeometry(0.62, 12, 10), mats.emeraldScale, 0, 0.92, 0, castShadow);
    torso.scale.set(1.05, 0.85, 1.65);

    // EIGHT articulated legs (4 per flank) ("八足")
    for (let i = 0; i < 4; i++) {
      const z = 0.65 - i * 0.44;
      for (const side of [-1, 1]) {
        const legPts = [
          new THREE.Vector3(side * 0.44, 0.74, z),
          new THREE.Vector3(side * 0.58, 0.38, z + 0.04),
          new THREE.Vector3(side * 0.54, 0.06, z + 0.06),
        ];
        const leg = addPart(g, createTaperedTubeGeometry(legPts, (t) => 0.082 * (1 - t * 0.4), 8, 6), i % 2 === 0 ? mats.emeraldScale : mats.ochreScale, 0, 0, 0, castShadow);
        leg.userData.trait = 'tianwuLeg';
      }
    }

    // EIGHT human-faced heads arrayed in a sweeping fan ("八首人面")
    for (let i = 0; i < 8; i++) {
      const u = (i / 7) * 2 - 1;
      const row = i % 2;
      const hx = u * 0.86;
      const hy = 1.48 + row * 0.4 + (1 - Math.abs(u)) * 0.22;
      const hz = 0.88 + (1 - Math.abs(u)) * 0.26;
      addPart(
        g,
        createTaperedTubeGeometry([new THREE.Vector3(hx * 0.35, 1.05, 0.58), new THREE.Vector3(hx, hy, hz)], (t) => 0.08 - t * 0.025, 6, 5),
        mats.emeraldScale,
        0,
        0,
        0,
        castShadow,
      );
      const head = createHumanDeityHead(mats, castShadow, { scale: 0.56, crownStyle: 'topknot' });
      head.position.set(hx, hy + 0.1, hz + 0.04);
      head.rotation.y = u * 0.45;
      head.userData.trait = 'tianwuHead';
      g.add(head);
    }

    // EIGHT sweeping blue-green & yellow tails ("八尾")
    for (let i = 0; i < 8; i++) {
      const u = (i / 7) * 2 - 1;
      const tPts = [
        new THREE.Vector3(0, 0.94, -0.82),
        new THREE.Vector3(u * 0.56, 1.38, -1.24),
        new THREE.Vector3(u * 0.96, 1.85 + (1 - Math.abs(u)) * 0.32, -1.52),
      ];
      const tail = addPart(g, createTaperedTubeGeometry(tPts, (t) => 0.072 * (1 - t * 0.5), 10, 6), i % 2 === 0 ? mats.ochreScale : mats.emeraldScale, 0, 0, 0, castShadow);
      tail.userData.trait = 'tianwuTail';
      tail.userData.animRole = 'tailSway';
    }
    return g;
  },
};
