import type {
  ClassicDivisionId,
  EntityArchetype,
  ScrollId,
  ShanHaiEntity,
} from '../types/atlas';

export interface ClassicDivisionMeta {
  id: ClassicDivisionId;
  nameEn: string;
  nameZh: string;
  scrollRangeLabel: string;
  description: string;
}

export interface CanonicalScrollMeta {
  id: ScrollId;
  scrollNumber: number;
  division: ClassicDivisionId;
  nameEn: string;
  nameZh: string;
}

export interface ArchetypeMeta {
  id: EntityArchetype;
  nameEn: string;
  shortLabel: string;
  nameZh: string;
}

/**
 * The traditional three-tier literary & cosmological structure of the Shan Hai Jing:
 * Mountain Classic (山经, Scrolls 1-5), Sea Classic (海经, Scrolls 6-13),
 * and Great Wilderness & Ancestral Classic (大荒经 · 海内经, Scrolls 14-18).
 */
export const CLASSIC_DIVISIONS: readonly ClassicDivisionMeta[] = [
  {
    id: 'mountains',
    nameEn: 'Classic of Mountains',
    nameZh: '五藏山经',
    scrollRangeLabel: 'Scrolls 1–5',
    description:
      'Inner continent mountain chains across the five cardinal directions together with their resident beasts, herbs, and source rivers.',
  },
  {
    id: 'seas',
    nameEn: 'Classic of the Seas',
    nameZh: '海外 · 海内经',
    scrollRangeLabel: 'Scrolls 6–13',
    description:
      'The Four Seas, Inland Marshes, directional waterways, and overseas or sea-bordered kingdoms ringing the inner continent.',
  },
  {
    id: 'wilderness',
    nameEn: 'Great Wilderness',
    nameZh: '大荒 · 海内经',
    scrollRangeLabel: 'Scrolls 14–18',
    description:
      'Outermost cosmic horizons, solar and lunar trees, and primordial sovereign myths of creation and flood control.',
  },
];

export const CLASSIC_DIVISION_LOOKUP: Readonly<Record<ClassicDivisionId, ClassicDivisionMeta>> =
  Object.fromEntries(CLASSIC_DIVISIONS.map((d) => [d.id, d])) as Record<
    ClassicDivisionId,
    ClassicDivisionMeta
  >;

export const CANONICAL_SCROLLS: readonly CanonicalScrollMeta[] = [
  // Scrolls 1-5: Classic of Mountains (山经)
  { id: 'south-mountains', scrollNumber: 1, division: 'mountains', nameEn: 'Classic of the Southern Mountains', nameZh: '南山经' },
  { id: 'west-mountains', scrollNumber: 2, division: 'mountains', nameEn: 'Classic of the Western Mountains', nameZh: '西山经' },
  { id: 'north-mountains', scrollNumber: 3, division: 'mountains', nameEn: 'Classic of the Northern Mountains', nameZh: '北山经' },
  { id: 'east-mountains', scrollNumber: 4, division: 'mountains', nameEn: 'Classic of the Eastern Mountains', nameZh: '东山经' },
  { id: 'central-mountains', scrollNumber: 5, division: 'mountains', nameEn: 'Classic of the Central Mountains', nameZh: '中山经' },
  // Scrolls 6-13: Classic of the Seas (海外经 & 海内四经)
  { id: 'overseas-south', scrollNumber: 6, division: 'seas', nameEn: 'Beyond the Southern Sea', nameZh: '海外南经' },
  { id: 'overseas-west', scrollNumber: 7, division: 'seas', nameEn: 'Beyond the Western Sea', nameZh: '海外西经' },
  { id: 'overseas-north', scrollNumber: 8, division: 'seas', nameEn: 'Beyond the Northern Sea', nameZh: '海外北经' },
  { id: 'overseas-east', scrollNumber: 9, division: 'seas', nameEn: 'Beyond the Eastern Sea', nameZh: '海外东经' },
  { id: 'within-seas-south', scrollNumber: 10, division: 'seas', nameEn: 'Within the Southern Sea', nameZh: '海内南经' },
  { id: 'within-seas-west', scrollNumber: 11, division: 'seas', nameEn: 'Within the Western Sea', nameZh: '海内西经' },
  { id: 'within-seas-north', scrollNumber: 12, division: 'seas', nameEn: 'Within the Northern Sea', nameZh: '海内北经' },
  { id: 'within-seas-east', scrollNumber: 13, division: 'seas', nameEn: 'Within the Eastern Sea', nameZh: '海内东经' },
  // Scrolls 14-18: Great Wilderness & Ancestral Classic (大荒经 · 海内经)
  { id: 'wilderness-east', scrollNumber: 14, division: 'wilderness', nameEn: 'Great Wilderness: East', nameZh: '大荒东经' },
  { id: 'wilderness-south', scrollNumber: 15, division: 'wilderness', nameEn: 'Great Wilderness: South', nameZh: '大荒南经' },
  { id: 'wilderness-west', scrollNumber: 16, division: 'wilderness', nameEn: 'Great Wilderness: West', nameZh: '大荒西经' },
  { id: 'wilderness-north', scrollNumber: 17, division: 'wilderness', nameEn: 'Great Wilderness: North', nameZh: '大荒北经' },
  { id: 'within-seas-classic', scrollNumber: 18, division: 'wilderness', nameEn: 'Classic Within the Seas', nameZh: '海内经' },
];

export const SCROLL_LOOKUP: Readonly<Record<ScrollId, CanonicalScrollMeta>> =
  Object.fromEntries(CANONICAL_SCROLLS.map((s) => [s.id, s])) as Record<
    ScrollId,
    CanonicalScrollMeta
  >;

export const ARCHETYPE_METADATA: readonly ArchetypeMeta[] = [
  { id: 'deity', nameEn: 'Deities & Spirits', shortLabel: 'Deities', nameZh: '神祇方灵' },
  { id: 'beast', nameEn: 'Beasts & Birds', shortLabel: 'Beasts', nameZh: '异兽珍禽' },
  { id: 'location', nameEn: 'Sacred Lands & Flora', shortLabel: 'Lands', nameZh: '山川异木' },
  { id: 'water', nameEn: 'Waters & Seas', shortLabel: 'Waters', nameZh: '名川四海' },
];

export const ARCHETYPE_LOOKUP: Readonly<Record<EntityArchetype, ArchetypeMeta>> =
  Object.fromEntries(ARCHETYPE_METADATA.map((a) => [a.id, a])) as Record<
    EntityArchetype,
    ArchetypeMeta
  >;

/** Explicit set of mythic deities, sovereigns, and ancestral spirits (vs. fauna beasts/birds). */
export const DEITY_SPIRIT_IDS: ReadonlySet<string> = new Set([
  'xiwangmu',
  'luwu',
  'dijiang',
  'xing-tian',
  'zhurong',
  'yinglong',
  'kui',
  'goumang',
  'zhulong',
  'xiangliu',
  'nuwa',
  'gong-gong',
  'rushou',
  'dijun-xihe',
  'tianwu',
  'yuqiang',
  'yu-the-great',
  'kua-fu',
  'jiufeng',
  'leishen',
  'wuluo',
  // Eighteen Scrolls Compendium (12 deities & sovereign spirits)
  'jimeng',
  'yushiqie',
  'shaman-peng',
  'bingyi',
  'wang-hai',
  'shebishi',
  'changxi',
  'xiahou-kai',
  'prince-changqin',
  'nuba',
  'chi-you',
  'gun-xirang',
  // Mythic Pantheon Pack (6 sovereigns, deities & heroes)
  'taifeng',
  'huangdi',
  'yandi-shennong',
  'zhuanxu',
  'dijun',
  'houyi',
  // Celestial Realms Pack (6 deities & ancestral figures)
  'gu-zhongshan',
  'shaohao',
  'houji',
  'nuchou',
  'yanwei',
  'yanlong',
  // Primordial Wonders Pack (5 sovereigns, deities & mythic heroes)
  'emperor-yao',
  'zuochi',
  'shuhai',
  'xiang-goddesses',
  'qiangliang',
  // Ancient Sagas Pack (6 sovereigns, cosmic & mountain spirits)
  'emperor-ku',
  'emperor-shun',
  'chongli',
  'xiaoming-zhuguang',
  'jiaochong',
  'xunchi',
  // Heroic Myths Pack (9 sea gods, earth sovereign, culture heroes & spirits)
  'yuguo',
  'bulinghuyu',
  'yanzi',
  'houtu',
  'changcheng',
  'gengfu',
  'qitong',
  'shujun',
  'sunu',
  // Immortal Chronicles Pack (10 deities, ancestral sovereigns & spirits)
  'ditai',
  'yuer',
  'hanliu',
  'mengtu',
  'fengbo',
  'xiageng',
  'ehuang',
  'weishi',
  'yuhao',
  'chishui-nuzi-xian',
]);

const SCROLL_MATCHERS: ReadonlyArray<{ id: ScrollId; regex: RegExp }> = [
  { id: 'south-mountains', regex: /南(?:山|次[一二三四])经/ },
  { id: 'west-mountains', regex: /西(?:山|次[一二三四])经/ },
  { id: 'north-mountains', regex: /北(?:山|次[一二三四])经/ },
  { id: 'east-mountains', regex: /东(?:山|次[一二三四])经/ },
  { id: 'central-mountains', regex: /中(?:山|次[一二三四五六七八九十]+)经/ },
  { id: 'overseas-south', regex: /海外南经/ },
  { id: 'overseas-west', regex: /海外西经/ },
  { id: 'overseas-north', regex: /海外北经/ },
  { id: 'overseas-east', regex: /海外东经/ },
  { id: 'within-seas-south', regex: /海内南经/ },
  { id: 'within-seas-west', regex: /海内西经/ },
  { id: 'within-seas-north', regex: /海内北经/ },
  { id: 'within-seas-east', regex: /海内东经/ },
  { id: 'wilderness-east', regex: /大荒东经/ },
  { id: 'wilderness-south', regex: /大荒南经/ },
  { id: 'wilderness-west', regex: /大荒西经/ },
  { id: 'wilderness-north', regex: /大荒北经/ },
  { id: 'within-seas-classic', regex: /海内经/ },
];

/**
 * Returns all canonical Shan Hai Jing scrolls referenced in `entity.chapterZh`,
 * ordered by position of appearance in the citation.
 */
export function getEntityScrollIds(entity: Pick<ShanHaiEntity, 'chapterZh'>): ScrollId[] {
  const hits: Array<{ id: ScrollId; index: number }> = [];
  for (const matcher of SCROLL_MATCHERS) {
    const m = matcher.regex.exec(entity.chapterZh);
    if (m) {
      hits.push({ id: matcher.id, index: m.index });
    }
  }
  hits.sort((a, b) => a.index - b.index);
  return hits.map((h) => h.id);
}

/**
 * Determines an entity's primary Classic Division (山经 · 海经 · 大荒经)
 * so every atlas entry belongs deterministically to one primary division for Progress tracking.
 */
export function getEntityClassicDivision(
  entity: Pick<ShanHaiEntity, 'chapterZh'>,
): ClassicDivisionId {
  const scrolls = getEntityScrollIds(entity);
  if (scrolls.length > 0) {
    return SCROLL_LOOKUP[scrolls[0]].division;
  }
  return 'mountains';
}

/**
 * Resolves the refined mythic archetype ('deity' | 'beast' | 'location' | 'water')
 * separating anthropomorphic/cosmic deities from bestiary fauna while preserving category compatibility.
 */
export function getEntityArchetype(
  entity: Pick<ShanHaiEntity, 'id' | 'category'>,
): EntityArchetype {
  if (entity.category === 'water') return 'water';
  if (entity.category === 'location') return 'location';
  return DEITY_SPIRIT_IDS.has(entity.id) ? 'deity' : 'beast';
}
