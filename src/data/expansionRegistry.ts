import type {
  ExpansionPackId,
  ExpansionPackMetadata,
  ShanHaiEntity,
} from '../types/atlas';
import { computeNestedSatelliteCoords, expandOuterCoord } from '../world/terrainMath';
import { CORE_ATLAS_ENTITIES } from './shanhaijing';
import { SACRED_WATERS_ENTITIES } from './packs/sacredWatersPack';
import { WILDERNESS_LEGENDS_RAW_ENTITIES } from './packs/wildernessLegendsPack';
import {
  BESTIARY_HOMELANDS_HUBS,
  BESTIARY_HOMELANDS_RAW_CREATURES,
} from './packs/bestiaryHomelandsPack';
import {
  EIGHTEEN_SCROLLS_RAW_NESTED,
  EIGHTEEN_SCROLLS_WORLD_AND_SEA,
} from './packs/eighteenScrollsPack';
import { MYTHIC_PANTHEON_ENTITIES } from './packs/mythicPantheonPack';
import { CELESTIAL_REALMS_ENTITIES } from './packs/celestialRealmsPack';
import { PRIMORDIAL_WONDERS_ENTITIES } from './packs/primordialWondersPack';
import { ANCIENT_SAGAS_ENTITIES } from './packs/ancientSagasPack';
import { HEROIC_MYTHS_ENTITIES } from './packs/heroicMythsPack';
import { IMMORTAL_CHRONICLES_ENTITIES } from './packs/immortalChroniclesPack';
import { SHIFTING_SANDS_ENTITIES } from './packs/shiftingSandsPack';
import { SACRED_MOUNTAINS_ENTITIES } from './packs/sacredMountainsPack';

/**
 * Declarative Expansion Pack Registry.
 * Adding a new future pack requires only creating a pack data module and registering
 * its metadata & entries here—progress tracking, Index filters, 3D rendering, and
 * hub-nested satellite geometry adapt automatically.
 */
export const EXPANSION_PACKS: readonly ExpansionPackMetadata[] = [
  {
    id: 'core-atlas',
    nameEn: 'Core Atlas',
    nameZh: '山海经基础志',
    shortLabel: 'Core Atlas',
    description:
      'The 40 foundational peaks, sacred groves, sovereign spirits, and auspicious or ominous beasts across the Five Cardinal Realms.',
    order: 1,
  },
  {
    id: 'sacred-waters',
    nameEn: 'Sacred Waters & Four Seas',
    nameZh: '四海名川',
    shortLabel: 'Sacred Waters',
    description:
      'Twenty-five flowing directional rivers across both the Inner Continent and Outer Wilderness Lands, three Inland Seas (Bohai, Youze, Great Marsh), the Four Seas ring, and outer cosmic horizons.',
    order: 2,
  },
  {
    id: 'wilderness-legends',
    nameEn: 'Great Wilderness & Nested Realms',
    nameZh: '大荒秘录',
    shortLabel: 'Wilderness Legends',
    description:
      'Fifteen deities, sacred trees, and overseas kingdoms nested inside eight major landmark hubs—revealed when zooming or diving in.',
    order: 3,
  },
  {
    id: 'bestiary-homelands',
    nameEn: 'Bestiary & Sacred Homelands',
    nameZh: '山海百灵与故土',
    shortLabel: 'Bestiary & Lands',
    description:
      'Twenty prominent mythic creatures paired directly with the twenty mountains, marshes, and overseas kingdoms they inhabit across the Five Cardinal Realms.',
    order: 4,
  },
  {
    id: 'eighteen-scrolls',
    nameEn: 'Eighteen Scrolls & Great Seas',
    nameZh: '十八卷群灵四海志',
    shortLabel: '18 Scrolls & Seas',
    description:
      'Forty celebrated spirits, sovereigns, peoples, and oceanic prodigies spanning every single one of the eighteen canonical scrolls across the enlarged Four Seas and outer islands.',
    order: 5,
  },
  {
    id: 'mythic-pantheon',
    nameEn: 'Sovereigns, Kingdoms & Bestiary Pantheon',
    nameZh: '山海帝灵邦国志',
    shortLabel: 'Mythic Pantheon',
    description:
      'Twenty-four iconic primordial sovereigns, heroes, overseas nations, and mountain-and-sea wonders uniting Huangdi, Yandi, Di Jun, Zhuanxu, and Houyi with classic fauna.',
    order: 6,
  },
  {
    id: 'celestial-realms',
    nameEn: 'Celestial Marvels & Ancient Peoples',
    nameZh: '山海灵迹群国志',
    shortLabel: 'Celestial Marvels',
    description:
      'Twenty-four classic wonders including White Sovereign Shaohao, Houji, Shamaness Nüchou, Yanwei, Eight Cassias of Guilin, winged sea prodigies, and far overseas nations.',
    order: 7,
  },
  {
    id: 'primordial-wonders',
    nameEn: 'Primordial Wonders & Overseas Marvels',
    nameZh: '山海奇灵异域志',
    shortLabel: 'Primordial Wonders',
    description:
      'Twenty-four renowned classics uniting Mount Taihua, Mount Dongting, Mount Kuaiji, Emperor Yao, Shuhai, the Xiang Goddesses, Tianma, Migu, Three-Footed Tortoise, and overseas peoples.',
    order: 8,
  },
  {
    id: 'ancient-sagas',
    nameEn: 'Ancient Sagas & Spirit Bestiary',
    nameZh: '山海古史百兽志',
    shortLabel: 'Ancient Sagas',
    description:
      'Twenty-four classic sovereigns, cosmic titans, famous peaks, overseas nations, and spirit beasts uniting Emperor Ku, Emperor Shun, Chong & Li, Mount Taishan, Mount Min, Ghost Country, Jufu, Qiji, and Flying Piglet-Fish.',
    order: 9,
  },
  {
    id: 'heroic-myths',
    nameEn: 'Heroic Sagas & Sea Spirits',
    nameZh: '山海海神百工志',
    shortLabel: 'Heroic Myths',
    description:
      'Twenty-four renowned marvels uniting Sea Deities Yuguo, Bulinghuyu, and Yanzi, Earth Sovereign Houtu, culture heroes Shujun and Sunü, Tree of Immortality, Protruding-Chest and Reverse-Tongued Countries, and classic bestiary.',
    order: 10,
  },
  {
    id: 'immortal-chronicles',
    nameEn: 'Immortal Chronicles & Classic Marvels',
    nameZh: '山海仙踪群灵志',
    shortLabel: 'Immortal Chronicles',
    description:
      'Forty celebrated classics spanning all Four Regions—sea patriarch Yuhao, Dragon-Turtle Longgui, Mount Yanzi, Mount Sanwei, Mount Wangwu, Mount Jieshi, Peach Forest, Zhuyu Herb, Earl of Winds Fengbo, Sovereign Ditai, Xianyang Ram, and Zhen Poison-Bird.',
    order: 11,
  },
  {
    id: 'shifting-sands-chronicles',
    nameEn: 'Shifting Sands & Western Desert Chronicles',
    nameZh: '流沙西荒志',
    shortLabel: 'Shifting Sands',
    description:
      'Sixteen canonical realms, desert mountains, oases, and sand-sea fauna situated within or along the Shifting Sands (流沙)—from Heshi, Zhunduan, Chaoyun, Daxia, Yuezhi, White Jade Mountain, White Sand Mountain, and the Three Branchless Mulberries to Mount Guanti, Mount Yanhuo, Nafu, and Songsi.',
    order: 12,
  },
  {
    id: 'sacred-mountains',
    nameEn: 'Sacred & Referenced Mountains',
    nameZh: '山海诸山考补',
    shortLabel: 'Sacred Mountains',
    description:
      'Nineteen canonical mountains explicitly referenced across the Mountain, Sea, and Great Wilderness entries—restoring every named summit and reuniting separated deities and beasts onto their proper peaks.',
    order: 13,
  },
];

export const PACK_LOOKUP: Readonly<Record<ExpansionPackId, ExpansionPackMetadata>> =
  Object.fromEntries(EXPANSION_PACKS.map((p) => [p.id, p])) as Record<
    ExpansionPackId,
    ExpansionPackMetadata
  >;

const FOUR_SEAS_FIXED_IDS = new Set([
  'eastern-sea',
  'southern-sea',
  'western-sea',
  'northern-sea',
  'great-abyss',
  'shifting-sands',
]);

function expandAtlasSurfaceCoords(entity: ShanHaiEntity): ShanHaiEntity {
  const { x, z } = entity.coordinates;
  if (entity.placementMode === 'world') {
    const [nx, nz] = expandOuterCoord(x, z);
    if (nx === x && nz === z) return entity;
    return { ...entity, coordinates: { x: nx, z: nz } };
  }
  if (entity.placementMode === 'sea' && !FOUR_SEAS_FIXED_IDS.has(entity.id)) {
    if (entity.id === 'longyu') {
      return { ...entity, coordinates: { x: -66, z: 33 } };
    }
    const r = Math.hypot(x, z);
    if (r <= 49.2) return entity;
    if (r >= 76) {
      const [nx, nz] = expandOuterCoord(x, z);
      return { ...entity, coordinates: { x: nx, z: nz } };
    }
    const u = (r - 49.2) / (75 - 49.2);
    let targetR = 53 + u * 33;
    if (x < -30 && targetR < 64) {
      targetR = 64 + u * 22;
    }
    const s = targetR / r;
    return {
      ...entity,
      coordinates: { x: Number((x * s).toFixed(1)), z: Number((z * s).toFixed(1)) },
    };
  }
  return entity;
}

// Resolve nested satellite coordinates deterministically around their parent hub
const baseEntities: ShanHaiEntity[] = [
  ...CORE_ATLAS_ENTITIES.filter((e) => e.placementMode !== 'nested'),
  ...SACRED_WATERS_ENTITIES,
  ...BESTIARY_HOMELANDS_HUBS,
  ...EIGHTEEN_SCROLLS_WORLD_AND_SEA,
  ...MYTHIC_PANTHEON_ENTITIES.filter((e) => e.placementMode !== 'nested'),
  ...CELESTIAL_REALMS_ENTITIES.filter((e) => e.placementMode !== 'nested'),
  ...PRIMORDIAL_WONDERS_ENTITIES.filter((e) => e.placementMode !== 'nested'),
  ...ANCIENT_SAGAS_ENTITIES.filter((e) => e.placementMode !== 'nested'),
  ...HEROIC_MYTHS_ENTITIES.filter((e) => e.placementMode !== 'nested'),
  ...IMMORTAL_CHRONICLES_ENTITIES.filter((e) => e.placementMode !== 'nested'),
  ...SHIFTING_SANDS_ENTITIES.filter((e) => e.placementMode !== 'nested'),
  ...SACRED_MOUNTAINS_ENTITIES.filter((e) => e.placementMode !== 'nested'),
].map(expandAtlasSurfaceCoords);
const baseById = new Map<string, ShanHaiEntity>(baseEntities.map((e) => [e.id, e]));

const allRawNestedEntities: ShanHaiEntity[] = [
  ...CORE_ATLAS_ENTITIES.filter((e) => e.placementMode === 'nested'),
  ...WILDERNESS_LEGENDS_RAW_ENTITIES,
  ...BESTIARY_HOMELANDS_RAW_CREATURES,
  ...EIGHTEEN_SCROLLS_RAW_NESTED,
  ...MYTHIC_PANTHEON_ENTITIES.filter((e) => e.placementMode === 'nested'),
  ...CELESTIAL_REALMS_ENTITIES.filter((e) => e.placementMode === 'nested'),
  ...PRIMORDIAL_WONDERS_ENTITIES.filter((e) => e.placementMode === 'nested'),
  ...ANCIENT_SAGAS_ENTITIES.filter((e) => e.placementMode === 'nested'),
  ...HEROIC_MYTHS_ENTITIES.filter((e) => e.placementMode === 'nested'),
  ...IMMORTAL_CHRONICLES_ENTITIES.filter((e) => e.placementMode === 'nested'),
  ...SHIFTING_SANDS_ENTITIES.filter((e) => e.placementMode === 'nested'),
  ...SACRED_MOUNTAINS_ENTITIES.filter((e) => e.placementMode === 'nested'),
];

const rawGroupedByHub = new Map<string, ShanHaiEntity[]>();
for (const raw of allRawNestedEntities) {
  if (!raw.parentHubId) continue;
  const list = rawGroupedByHub.get(raw.parentHubId) ?? [];
  list.push(raw);
  rawGroupedByHub.set(raw.parentHubId, list);
}

const HUB_SATELLITE_START_ANGLES: Readonly<Record<string, number>> = {
  'mount-kunlun': 4.50,
  'mount-taishi': 0.75,
  'mount-gumi': 0.9,
  'mount-zhong': 1.5,
  'denglin-grove': 2.75,
  'mount-niuyang': 3.927,
  'mount-xiaoci': 2.0944,
  'mount-taiqi': 1.7453,
  'mount-huo': 3.85,
  'mount-qingyao': 2.4435,
  'mount-manqu': 4.7997,
  'mount-jinli': 1.7453,
  'mount-qingqiu': 0.3,
  'mount-cangwu': 2.15,
  'duguang-plain': 1.6,
  dijun: 5.2,
  xiwangmu: 2.0944,
  'mount-qiaoming': 1.85,
  'mount-dongting': 1.57,
  'mount-zhaoyao': 0.0,
  'mount-beiji-tiangui': 0.0,
  'mount-youdu': 0.0,
  'mount-danxue': 0.0,
  zhulong: 3.14,
  'mount-yanzhi': 2.6,
  'mount-sanwei': 5.0,
  'emperor-yao': 2.4,
  zhuanxu: 5.8,
  'mount-guanti': 1.2,
  'mount-pingfeng': 0.0,
  'mount-aoan': 1.35,
  'mount-huaijiang': 1.57,
  'mount-shushu': 0.5,
  'mount-changliu': 0.4,
  'mount-yin': 3.6,
  'mount-you': 3.14,
  'mount-chongwu': 0.8,
  'mount-feng': 1.5,
  'mount-gui': 3.14,
  'mount-dai': 0.0,
  'mount-shanzhang': 1.75,
};

const HUB_SATELLITE_RADII: Readonly<Record<string, number>> = {
  xiwangmu: 4.2,
  'mount-zhaoyao': 2.9,
  'mount-guanti': 4.1,
  'mount-dongting': 4.2,
  'mount-pingfeng': 1.9,
  'mount-aoan': 1.6,
  'mount-huaijiang': 1.8,
  'mount-shushu': 4.4,
  'mount-changliu': 4.2,
  'mount-yin': 4.2,
  'mount-you': 4.4,
  'mount-chongwu': 4.2,
  'mount-feng': 4.3,
  'mount-gui': 4.0,
  'mount-dai': 1.9,
  'mount-shanzhang': 4.0,
};

const resolvedNestedEntities: ShanHaiEntity[] = allRawNestedEntities.map((raw) => {
  if (!raw.parentHubId) return raw;
  const hub = baseById.get(raw.parentHubId);
  if (!hub) return raw;
  const siblings = rawGroupedByHub.get(raw.parentHubId) ?? [raw];
  const idx = siblings.findIndex((s) => s.id === raw.id);
  const startAngle = HUB_SATELLITE_START_ANGLES[raw.parentHubId];
  const radius = HUB_SATELLITE_RADII[raw.parentHubId] ?? 4.6;
  const coords = computeNestedSatelliteCoords(
    hub.coordinates,
    Math.max(0, idx),
    siblings.length,
    radius,
    startAngle,
  );
  return {
    ...raw,
    coordinates: coords,
  };
});

export const ALL_ATLAS_ENTITIES: readonly ShanHaiEntity[] = [
  ...baseEntities,
  ...resolvedNestedEntities,
];

export const SHAN_HAI_ENTITIES: readonly ShanHaiEntity[] = ALL_ATLAS_ENTITIES;

export const ENTITY_BY_ID: Readonly<Record<string, ShanHaiEntity>> = Object.fromEntries(
  ALL_ATLAS_ENTITIES.map((e) => [e.id, e]),
);

const hubChildrenRecord: Record<string, ShanHaiEntity[]> = {};
for (const entity of ALL_ATLAS_ENTITIES) {
  if (entity.placementMode === 'nested' && entity.parentHubId) {
    if (!hubChildrenRecord[entity.parentHubId]) {
      hubChildrenRecord[entity.parentHubId] = [];
    }
    hubChildrenRecord[entity.parentHubId].push(entity);
  }
}

export const HUB_CHILDREN_MAP: Readonly<Record<string, readonly ShanHaiEntity[]>> =
  hubChildrenRecord;

export const HUB_IDS: ReadonlySet<string> = new Set(Object.keys(hubChildrenRecord));
