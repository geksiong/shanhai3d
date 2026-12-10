import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { ALL_ATLAS_ENTITIES } from '../data/expansionRegistry';
import { createMonumentMaterials } from './sculptureMaterials';
import {
  BESPOKE_SCULPTURE_BUILDERS,
  buildEntitySculpture,
  buildRiverWaystone,
  buildSeaSculpture,
} from './shanhaiModels';

function countTrait(root: THREE.Object3D, trait: string): number {
  let count = 0;
  root.traverse((obj) => {
    if (obj.userData?.trait === trait) count++;
  });
  return count;
}

function inspectMeshes(root: THREE.Object3D): { meshCount: number; nanVertices: number } {
  let meshCount = 0;
  let nanVertices = 0;
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      meshCount++;
      const pos = obj.geometry.getAttribute('position');
      if (pos) {
        for (let i = 0; i < pos.count; i++) {
          if (
            !Number.isFinite(pos.getX(i)) ||
            !Number.isFinite(pos.getY(i)) ||
            !Number.isFinite(pos.getZ(i))
          ) {
            nanVertices++;
          }
        }
      }
    }
  });
  return { meshCount, nanVertices };
}

test('Every world and nested Shan Hai Jing entity has a bespoke 3D sculpture builder (297/297)', () => {
  const sculpturalEntities = ALL_ATLAS_ENTITIES.filter(
    (e) => e.placementMode === 'world' || e.placementMode === 'nested',
  );
  assert.equal(sculpturalEntities.length, 297, 'Expected 212 world + 85 nested entities');

  const missingIds = sculpturalEntities
    .filter((e) => !BESPOKE_SCULPTURE_BUILDERS[e.id])
    .map((e) => e.id);
  assert.deepEqual(missingIds, [], `Missing bespoke builders for: ${missingIds.join(', ')}`);
});

test('All 297 bespoke entity sculptures build cleanly with finite geometry and bounded height', () => {
  const mats = createMonumentMaterials(null);
  try {
    const sculpturalEntities = ALL_ATLAS_ENTITIES.filter(
      (e) => e.placementMode === 'world' || e.placementMode === 'nested',
    );
    for (const entity of sculpturalEntities) {
      const { sculpture, height } = buildEntitySculpture(entity, mats, false);
      const { meshCount, nanVertices } = inspectMeshes(sculpture);

      assert.ok(
        meshCount >= 5,
        `${entity.id} should compose at least 5 sculpted meshes (got ${meshCount})`,
      );
      assert.equal(nanVertices, 0, `${entity.id} contains non-finite NaN vertex coordinates`);
      assert.ok(
        height >= 1.2 && height <= 6.2,
        `${entity.id} height ${height.toFixed(2)} out of expected [1.2, 6.2] range`,
      );
    }
  } finally {
    mats.dispose();
  }
});

test('Iconic Shan Hai Jing sculptures faithfully match canonical text anatomy counts', () => {
  const mats = createMonumentMaterials(null);
  try {
    const entityById = new Map(ALL_ATLAS_ENTITIES.map((e) => [e.id, e]));

    const expectedTraits: Array<[string, string, number]> = [
      ['nine-tailed-fox', 'foxTail', 9],
      ['luwu', 'luwuTail', 9],
      ['kaiming', 'kaimingHead', 9],
      ['xiangliu', 'xiangliuHead', 9],
      ['tianwu', 'tianwuHead', 8],
      ['tianwu', 'tianwuLeg', 8],
      ['tianwu', 'tianwuTail', 8],
      ['fusang-tree', 'sunOrb', 10],
      ['fuzhu', 'fuzhuAntler', 4],
      ['dijiang', 'dijiangLeg', 6],
      ['dijiang', 'dijiangWing', 4],
      ['ming-she', 'mingsheWing', 4],
      ['three-azure-birds', 'azureBird', 3],
      ['jianmu-tree', 'jianmuRoot', 9],
      ['jianmu-tree', 'jianmuBough', 9],
      ['mount-kunlun', 'celestialGate', 9],
      ['country-of-gentlemen', 'gentlemanTiger', 2],
      ['xing-tian', 'chestEye', 2],
      ['xing-tian', 'navelMouth', 1],
      ['xing-tian', 'battleAxe', 1],
      ['xing-tian', 'warShield', 1],
      ['paoxiao', 'underarmEye', 2],
      ['feiyi', 'feiyiBody', 2],
      ['three-headed-country', 'threeHead', 3],
      // Bestiary & Sacred Homelands canonical anatomy traits
      ['xingxing', 'whiteEar', 2],
      ['lushu', 'redTail', 1],
      ['boyi', 'boyiTail', 9],
      ['boyi', 'boyiEar', 4],
      ['boyi', 'backEye', 2],
      ['gudiao', 'gudiaoHorn', 2],
      ['zhuyan', 'crimsonFoot', 2],
      ['wenyao-fish', 'fishWing', 2],
      ['qitu', 'qituHead', 3],
      ['qitu', 'qituTail', 6],
      ['chenghuang', 'backHorn', 2],
      ['ershu', 'hareEar', 2],
      ['ershu', 'glidingTail', 1],
      ['heluo-fish', 'heluoHead', 1],
      ['heluo-fish', 'heluoBody', 10],
      ['zouwu', 'longTail', 1],
      ['jiufeng', 'jiufengHead', 9],
      ['congcong', 'congcongLeg', 6],
      ['qiuyu', 'birdBeak', 1],
      ['qiuyu', 'owlEye', 2],
      ['qiuyu', 'serpentTail', 1],
      ['bibi', 'bibiWing', 2],
      ['leishen', 'bellyDrum', 1],
      ['feifei', 'whiteTail', 1],
      ['wuluo', 'earRing', 2],
      ['mafu', 'humanFace', 1],
      ['qinggeng', 'whiteBeak', 1],
      // Eighteen Scrolls canonical anatomy traits
      ['zheng', 'zhengTail', 5],
      ['zheng', 'zhengHorn', 1],
      ['suanyu', 'suanyuWing', 4],
      ['suanyu', 'suanyuEye', 6],
      ['suanyu', 'suanyuFoot', 3],
      ['changxi', 'moonOrb', 12],
      // Mythic Pantheon canonical anatomy traits
      ['changyou', 'changyouEar', 4],
      ['lili', 'liliSpur', 4],
      ['jiao', 'jiaoHorn', 2],
      ['zhuhuai', 'zhuhuaiHorn', 4],
      ['longzhi', 'longzhiHead', 9],
      ['longzhi', 'longzhiTail', 9],
      ['huan', 'huanEye', 1],
      ['huan', 'huanTail', 3],
      ['dinusang', 'dinuBough', 4],
      // Celestial Realms canonical anatomy traits
      ['yong-owl', 'yongEye', 4],
      ['huanshu', 'huanshuHorn', 1],
      ['dongdong', 'dongdongPearl', 1],
      ['nuchou', 'nuchouSun', 10],
      ['heichi-country', 'heichiSnake', 2],
      ['xuangu-country', 'xuanguBird', 2],
      ['guilin-cassias', 'cassiaTrunk', 8],
      ['houji', 'houjiSheaf', 2],
      ['yanwei', 'yanweiHead', 2],
      ['shirou', 'shirouEye', 2],
      ['yanlong', 'yanlongZither', 1],
      // Primordial Wonders canonical anatomy traits
      ['mount-taihua', 'feiyiFoot', 6],
      ['mount-taihua', 'feiyiWing', 4],
      ['toulou', 'toulouHorn', 4],
      ['tianma', 'tianmaWing', 2],
      ['xiang-goddesses', 'xiangGoddessFigure', 2],
      ['migu', 'miguLantern', 4],
      ['manman', 'manmanEye', 2],
      ['manman', 'manmanWing', 2],
      ['zuochi', 'zuochiTusk', 2],
      ['zuochi', 'zuochiShield', 1],
      ['bingfeng', 'bingfengHead', 2],
      ['changgu-country', 'changguLeg', 2],
      ['shenmu-country', 'shenmuEye', 1],
      ['qiangliang', 'qiangliangSnake', 3],
      ['shuhai', 'shuhaiTally', 3],
      ['qingqiu-country', 'qingqiuTail', 9],
      // Ancient Sagas canonical anatomy traits
      ['emperor-ku', 'kuTerrace', 2],
      ['emperor-shun', 'shunZither', 1],
      ['chongli', 'chongliTitan', 2],
      ['xiaoming-zhuguang', 'xiaomingGlow', 2],
      ['jiaochong', 'jiaochongHead', 2],
      ['jiaochong', 'jiaochongCell', 6],
      ['xunchi', 'xunchiJade', 3],
      ['mount-taishan', 'taishanStep', 4],
      ['mount-min', 'minCascade', 1],
      ['shatang-tree', 'shatangFruit', 5],
      ['guiguo-country', 'guiguoEye', 1],
      ['sanshen-country', 'sanshenBody', 3],
      ['rouli-country', 'rouliLeg', 1],
      ['laomin-country', 'laominBirdHead', 2],
      ['quanfeng-country', 'quanfengBowl', 1],
      ['dingling-country', 'dinglingHoof', 2],
      ['jufu', 'jufuStone', 1],
      ['baiye', 'baiyeWing', 2],
      ['qizhong-bird', 'qizhongFoot', 1],
      ['qizhong-bird', 'qizhongTail', 1],
      ['qiji', 'qijiWing', 2],
      ['yingshao', 'yingshaoTail', 1],
      // Heroic Myths canonical anatomy traits
      ['houtu', 'houtuMonth', 12],
      ['changcheng', 'changchengVirtue', 9],
      ['gengfu', 'gengfuBell', 9],
      ['qitong', 'qitongChime', 1],
      ['qitong', 'qitongSnake', 2],
      ['shujun', 'shujunOx', 1],
      ['shujun', 'shujunPlow', 1],
      ['sunu', 'sunuZither', 1],
      ['busi-tree', 'busiBlossom', 6],
      ['jiexiong-country', 'jiexiongChest', 1],
      ['fanshe-country', 'fansheTongue', 1],
      ['sushen-country', 'sushenBow', 1],
      ['wuqi-country', 'wuqiHeart', 1],
      ['siyou-country', 'siyouBeast', 2],
      ['diaoti-country', 'diaotiBrow', 2],
      ['zhu-bird', 'zhuHand', 2],
      ['xiqu', 'xiquHorn', 2],
      ['haozhi', 'haozhiQuill', 10],
      ['yonghe', 'yongheEye', 2],
      ['lu-bullfish', 'luHorn', 2],
      ['lu-bullfish', 'luWing', 2],
      ['shengyu', 'shengyuFish', 1],
      ['shengyu', 'shengyuTail', 5],
      ['menghuai', 'menghuaiQuill', 6],
      // Immortal Chronicles canonical anatomy traits
      ['chishui-nuzi-xian', 'nuziChalice', 1],
      ['shuhu', 'shuhuWing', 2],
      ['shuhu', 'shuhuTail', 1],
      ['aoyin', 'aoyinHorn', 4],
      ['si-rhino', 'siHorn', 1],
      ['lizhu-bird', 'lizhuHead', 2],
      ['hanliu', 'hanliuHoof', 2],
      ['taolin-forest', 'taolinTree', 2],
      ['zhuyu-herb', 'zhuyuBlossom', 5],
      ['mount-yanzhi', 'yanzhiDanmuFruit', 4],
      ['mount-sanwei', 'sanweiPeak', 3],
      ['mount-sanwei', 'sanweiBird', 3],
      ['weishi', 'weishiWing', 4],
      ['xiageng', 'xiagengHalberd', 1],
      ['xiageng', 'xiagengShield', 1],
      ['tianquan', 'tianquanEmber', 4],
      ['pingpeng', 'pingpengHead', 2],
      ['xianyang', 'xianyangHorn', 2],
      ['xianyang', 'xianyangTail', 1],
      ['fuxi-bird', 'fuxiComb', 1],
      ['kuangniao', 'kuangniaoCrest', 3],
      ['mengtu', 'mengtuStele', 2],
      ['ehuang', 'ehuangBird', 4],
      ['huahuai', 'huahuaiMane', 6],
      ['lei-civet', 'leiMane', 8],
      ['shuangshuang', 'shuangshuangBeast', 3],
      ['sanzhu-tree', 'sanzhuTrunk', 3],
      ['sanzhu-tree', 'sanzhuPearl', 9],
      ['sanmiao-country', 'sanmiaoFigure', 3],
      ['yuer', 'yuerSnake', 2],
      ['fengbo', 'fengboBellows', 1],
      ['shanhui', 'shanhuiStone', 1],
      ['changshe', 'changsheQuill', 8],
      ['mount-wangwu', 'wangwuPeak', 2],
      ['mount-jieshi', 'jieshiJasper', 5],
      ['ousi-plain', 'ousiSilk', 3],
      ['heyu', 'heyuRedTail', 1],
      ['xiaoren-country', 'xiaorenFigure', 4],
      ['ditai', 'ditaiStone', 5],
      ['zhen-bird', 'zhenChalice', 1],
      ['feishe', 'feisheWing', 2],
      // Shifting Sands Chronicles canonical anatomy traits
      ['heshi', 'heshiGate', 2],
      ['zhunduan', 'zhunduanStele', 2],
      ['chaoyun', 'chaoyunCloud', 3],
      ['mount-guanti', 'guantiLodestone', 3],
      ['mount-yanhuo', 'yanhuoFlame', 3],
      ['mount-niao', 'niaoStream', 3],
      ['daxia', 'daxiaBrazier', 2],
      ['baiyushan', 'baiyushanCrystal', 5],
      ['yuezhi', 'yuezhiCrescent', 1],
      ['fanye', 'fanyePalm', 4],
      ['mount-baisha', 'baishaDune', 3],
      ['sansang', 'sansangTrunk', 3],
      ['mount-busi', 'busiBlossom', 3],
      ['zhongpian', 'zhongpianMillet', 4],
      ['nafu', 'nafuTail', 1],
      ['songsi', 'songsiFace', 1],
      // Sacred Mountains Pack canonical anatomy traits
      ['mount-pingfeng', 'pingfengHoneycomb', 4],
      ['mount-gucheng', 'guchengBastion', 3],
      ['mount-aoan', 'aoanJadeVein', 4],
      ['mount-huaijiang', 'huaijiangTerrace', 3],
      ['mount-shushu', 'shushuPillar', 2],
      ['mount-shewu', 'shewuSerpentCoil', 4],
      ['mount-changliu', 'changliuDial', 1],
      ['mount-yin', 'yinCowrie', 4],
      ['mount-you', 'youSunsetPortal', 1],
      ['mount-chongwu', 'chongwuBoulder', 4],
      ['mount-ling', 'lingSkyStep', 10],
      ['mount-feng', 'fengFrostBell', 9],
      ['mount-gui', 'guiCabinetWall', 2],
      ['mount-jiuyi', 'jiuyiSpire', 9],
      ['mount-rongtian', 'rongtianSpring', 1],
      ['mount-dai', 'daiJasperBand', 3],
      ['mount-shanzhang', 'shanzhangBareCrag', 5],
      ['mount-di', 'diDualSlope', 2],
      ['mount-daxuan', 'daxuanObsidianSpire', 5],
    ];

    for (const [id, trait, expectedCount] of expectedTraits) {
      const entity = entityById.get(id);
      assert.ok(entity, `Entity ${id} must exist in ALL_ATLAS_ENTITIES`);
      const { sculpture } = buildEntitySculpture(entity, mats, false);
      const actual = countTrait(sculpture, trait);
      assert.equal(
        actual,
        expectedCount,
        `${id}: expected ${expectedCount} "${trait}" parts matching Shan Hai Jing text, got ${actual}`,
      );
    }

    // Sea creature anatomical traits
    const zhubie = entityById.get('zhubieyu');
    assert.ok(zhubie);
    assert.equal(countTrait(buildSeaSculpture(zhubie, mats, false), 'zhubieFoot'), 6);

    const seaCrab = entityById.get('giant-sea-crab');
    assert.ok(seaCrab);
    const seaCrabSculpture = buildSeaSculpture(seaCrab, mats, false);
    assert.equal(countTrait(seaCrabSculpture, 'crabLeg'), 8);
    assert.equal(countTrait(seaCrabSculpture, 'crabClaw'), 2);

    const bohuFish = entityById.get('bohu-fish');
    assert.ok(bohuFish);
    assert.equal(countTrait(buildSeaSculpture(bohuFish, mats, false), 'bohuEye'), 1);

    const renyu = entityById.get('renyu');
    assert.ok(renyu);
    assert.equal(countTrait(buildSeaSculpture(renyu, mats, false), 'renyuFoot'), 4);

    const changbi = entityById.get('changbi-country');
    assert.ok(changbi);
    assert.equal(countTrait(buildSeaSculpture(changbi, mats, false), 'changbiFish'), 2);

    const ranyiFish = entityById.get('ranyi-fish');
    assert.ok(ranyiFish);
    assert.equal(countTrait(buildSeaSculpture(ranyiFish, mats, false), 'ranyiFoot'), 6);

    const xiuxiuFish = entityById.get('xiuxiu-fish');
    assert.ok(xiuxiuFish);
    assert.equal(countTrait(buildSeaSculpture(xiuxiuFish, mats, false), 'xiuxiuWing'), 10);

    const maomin = entityById.get('maomin-country');
    assert.ok(maomin);
    assert.equal(countTrait(buildSeaSculpture(maomin, mats, false), 'maominBird'), 4);

    const sanzuGui = entityById.get('sanzu-gui');
    assert.ok(sanzuGui);
    assert.equal(countTrait(buildSeaSculpture(sanzuGui, mats, false), 'sanzuGuiFoot'), 3);

    const shuyu = entityById.get('shuyu');
    assert.ok(shuyu);
    const shuyuGroup = buildSeaSculpture(shuyu, mats, false);
    assert.equal(countTrait(shuyuGroup, 'shuyuHead'), 4);
    assert.equal(countTrait(shuyuGroup, 'shuyuFoot'), 6);
    assert.equal(countTrait(shuyuGroup, 'shuyuTail'), 3);

    const gegeFish = entityById.get('gege-fish');
    assert.ok(gegeFish);
    assert.equal(countTrait(buildSeaSculpture(gegeFish, mats, false), 'gegeFoot'), 6);

    const feiyu = entityById.get('feiyu');
    assert.ok(feiyu);
    assert.equal(countTrait(buildSeaSculpture(feiyu, mats, false), 'feiyuWing'), 2);

    const zhenyu = entityById.get('zhenyu');
    assert.ok(zhenyu);
    assert.equal(countTrait(buildSeaSculpture(zhenyu, mats, false), 'zhenyuNeedle'), 1);

    const huayu = entityById.get('huayu-fish');
    assert.ok(huayu);
    assert.equal(countTrait(buildSeaSculpture(huayu, mats, false), 'huayuBack'), 1);

    const xiupi = entityById.get('xiupi-fish');
    assert.ok(xiupi);
    assert.equal(countTrait(buildSeaSculpture(xiupi, mats, false), 'xiupiBeak'), 1);

    const yuguo = entityById.get('yuguo');
    assert.ok(yuguo);
    const yuguoGroup = buildSeaSculpture(yuguo, mats, false);
    assert.equal(countTrait(yuguoGroup, 'yuguoWing'), 2);
    assert.equal(countTrait(yuguoGroup, 'yuguoEarSnake'), 2);
    assert.equal(countTrait(yuguoGroup, 'yuguoFootSnake'), 2);

    const bulinghuyu = entityById.get('bulinghuyu');
    assert.ok(bulinghuyu);
    const bulingGroup = buildSeaSculpture(bulinghuyu, mats, false);
    assert.equal(countTrait(bulingGroup, 'bulingEarSnake'), 2);
    assert.equal(countTrait(bulingGroup, 'bulingFootSnake'), 2);

    const yanzi = entityById.get('yanzi');
    assert.ok(yanzi);
    const yanziGroup = buildSeaSculpture(yanzi, mats, false);
    assert.equal(countTrait(yanziGroup, 'yanziWing'), 2);
    assert.equal(countTrait(yanziGroup, 'yanziEarSnake'), 2);
    assert.equal(countTrait(yanziGroup, 'yanziFootSnake'), 2);

    const jiyu = entityById.get('jiyu');
    assert.ok(jiyu);
    assert.equal(countTrait(buildSeaSculpture(jiyu, mats, false), 'jiyuEar'), 2);

    const yuhao = entityById.get('yuhao');
    assert.ok(yuhao);
    assert.equal(countTrait(buildSeaSculpture(yuhao, mats, false), 'yuhaoBoat'), 1);

    const tuo = entityById.get('tuo-alligator');
    assert.ok(tuo);
    assert.equal(countTrait(buildSeaSculpture(tuo, mats, false), 'tuoScute'), 6);

    const yufu = entityById.get('yufu');
    assert.ok(yufu);
    assert.equal(countTrait(buildSeaSculpture(yufu, mats, false), 'yufuWitheredCoil'), 3);

    const longgui = entityById.get('longgui');
    assert.ok(longgui);
    assert.equal(countTrait(buildSeaSculpture(longgui, mats, false), 'longguiHorn'), 2);
  } finally {
    mats.dispose();
  }
});

test('All 42 sea markers and the river waystone build valid finite 3D sculptures', () => {
  const mats = createMonumentMaterials(null);
  try {
    const seaEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'sea');
    assert.equal(seaEntities.length, 42, 'Expected 42 sea/inland-sea entities');

    for (const entity of seaEntities) {
      const seaGroup = buildSeaSculpture(entity, mats, false);
      const { meshCount, nanVertices } = inspectMeshes(seaGroup);
      assert.ok(meshCount >= 3, `Sea sculpture ${entity.id} should have >= 3 meshes`);
      assert.equal(nanVertices, 0, `Sea sculpture ${entity.id} has NaN vertices`);
    }

    const waystone = buildRiverWaystone(mats, false);
    const { meshCount, nanVertices } = inspectMeshes(waystone);
    assert.ok(meshCount >= 3, 'River waystone should have >= 3 meshes');
    assert.equal(nanVertices, 0, 'River waystone has NaN vertices');
  } finally {
    mats.dispose();
  }
});

function checkClosedOutwardMesh(mesh: THREE.Mesh): {
  signedVolume: number;
  openBoundaryEdges: number;
} {
  const geo = mesh.geometry;
  const pos = geo.getAttribute('position');
  if (!pos) return { signedVolume: 0, openBoundaryEdges: 0 };
  const idx = geo.getIndex();
  const triCount = idx ? idx.count / 3 : pos.count / 3;

  const q = (n: number) => {
    const v = Math.round(n * 1000);
    return v === 0 ? 0 : v;
  };
  const keyOf = (p: THREE.Vector3) => `${q(p.x)},${q(p.y)},${q(p.z)}`;

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const cross = new THREE.Vector3();
  const center = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    center.x += pos.getX(i);
    center.y += pos.getY(i);
    center.z += pos.getZ(i);
  }
  center.divideScalar(Math.max(1, pos.count));

  let signedVol6 = 0;
  const edgeCounts = new Map<string, number>();
  const recordEdge = (p1: THREE.Vector3, p2: THREE.Vector3) => {
    const k1 = keyOf(p1);
    const k2 = keyOf(p2);
    if (k1 === k2) return;
    const ek = k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
    edgeCounts.set(ek, (edgeCounts.get(ek) || 0) + 1);
  };

  for (let t = 0; t < triCount; t++) {
    const i0 = idx ? idx.getX(t * 3) : t * 3;
    const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
    a.fromBufferAttribute(pos, i0);
    b.fromBufferAttribute(pos, i1);
    c.fromBufferAttribute(pos, i2);
    ab.subVectors(b, a);
    ac.subVectors(c, a);
    cross.crossVectors(ab, ac);
    if (cross.lengthSq() < 1e-12) continue;
    signedVol6 += a.clone().sub(center).dot(cross);
    recordEdge(a, b);
    recordEdge(b, c);
    recordEdge(c, a);
  }

  let openBoundaryEdges = 0;
  for (const count of edgeCounts.values()) {
    if (count === 1) openBoundaryEdges++;
  }

  return { signedVolume: signedVol6 / 6, openBoundaryEdges };
}

test('All 364 entity sculptures have outward-facing watertight solid meshes (zero inside-out or half-open parts)', () => {
  const mats = createMonumentMaterials(null);
  try {
    for (const entity of ALL_ATLAS_ENTITIES) {
      let root: THREE.Object3D;
      if (entity.placementMode === 'sea') {
        root = buildSeaSculpture(entity, mats, false);
      } else if (entity.placementMode === 'waterway') {
        root = buildRiverWaystone(mats, false);
      } else {
        root = buildEntitySculpture(entity, mats, false).sculpture;
      }

      root.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
        const isDoubleSided = (mat as THREE.Material | undefined)?.side === THREE.DoubleSide;
        const { signedVolume, openBoundaryEdges } = checkClosedOutwardMesh(obj);
        assert.ok(
          signedVolume > 0,
          `${entity.id} contains an inverted inside-out ${obj.geometry.type} (signedVolume=${signedVolume.toFixed(5)})`,
        );
        if (!isDoubleSided) {
          assert.equal(
            openBoundaryEdges,
            0,
            `${entity.id} contains a half-open ${obj.geometry.type} with ${openBoundaryEdges} open boundary edges`,
          );
        }
      });
    }
  } finally {
    mats.dispose();
  }
});

