import type {
  AtlasFilterState,
  AtlasProgressSummary,
  ClassicDivisionId,
  DrawerTab,
  EntityArchetype,
  PersistedProgress,
  RealmId,
  ScrollId,
  ShanHaiEntity,
} from '../types/atlas';
import {
  ARCHETYPE_LOOKUP,
  CLASSIC_DIVISIONS,
  CLASSIC_DIVISION_LOOKUP,
  getEntityArchetype,
  getEntityClassicDivision,
  getEntityScrollIds,
} from '../data/classicTaxonomy';

export const STORAGE_KEY = 'shanhaijing_atlas_progress_v1';

const REALM_ORDER: ReadonlyArray<{ id: RealmId; nameEn: string; nameZh: string }> = [
  { id: 'west', nameEn: 'West Mountains', nameZh: '西方 · 西山经' },
  { id: 'south', nameEn: 'South Mountains', nameZh: '南方 · 南山经' },
  { id: 'east', nameEn: 'East Sea & Peaks', nameZh: '东方 · 东山经' },
  { id: 'north', nameEn: 'North Wilderness', nameZh: '北方 · 北山经' },
  { id: 'central', nameEn: 'Central Realm', nameZh: '中央 · 中山经' },
];

export const EMPTY_PROGRESS: PersistedProgress = {
  discoveredIds: [],
  favoriteIds: [],
  notes: {},
};

export function normalizeProgress(raw: unknown, validIds?: Set<string>): PersistedProgress {
  if (!raw || typeof raw !== 'object') {
    return { discoveredIds: [], favoriteIds: [], notes: {} };
  }

  const candidate = raw as Partial<PersistedProgress>;
  const filterId = (id: unknown): id is string =>
    typeof id === 'string' && id.length > 0 && (!validIds || validIds.has(id));

  const discoveredSet = new Set<string>(
    Array.isArray(candidate.discoveredIds) ? candidate.discoveredIds.filter(filterId) : [],
  );
  const favoriteSet = new Set<string>(
    Array.isArray(candidate.favoriteIds) ? candidate.favoriteIds.filter(filterId) : [],
  );

  // Any favorited entity is implicitly discovered
  for (const fav of favoriteSet) {
    discoveredSet.add(fav);
  }

  const cleanNotes: Record<string, string> = {};
  if (candidate.notes && typeof candidate.notes === 'object') {
    for (const [k, v] of Object.entries(candidate.notes)) {
      if (filterId(k) && typeof v === 'string' && v.trim().length > 0) {
        cleanNotes[k] = v.slice(0, 600);
      }
    }
  }

  return {
    discoveredIds: Array.from(discoveredSet),
    favoriteIds: Array.from(favoriteSet),
    notes: cleanNotes,
  };
}

export function loadPersistedProgress(validIds?: Set<string>): PersistedProgress {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { discoveredIds: [], favoriteIds: [], notes: {} };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { discoveredIds: [], favoriteIds: [], notes: {} };
    return normalizeProgress(JSON.parse(raw), validIds);
  } catch {
    return { discoveredIds: [], favoriteIds: [], notes: {} };
  }
}

export function savePersistedProgress(progress: PersistedProgress): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function markEntityDiscovered(
  progress: PersistedProgress,
  entityId: string,
): PersistedProgress {
  if (progress.discoveredIds.includes(entityId)) {
    return progress;
  }
  return {
    ...progress,
    discoveredIds: [...progress.discoveredIds, entityId],
  };
}

export function toggleEntityFavorite(
  progress: PersistedProgress,
  entityId: string,
): PersistedProgress {
  const exists = progress.favoriteIds.includes(entityId);
  const favoriteIds = exists
    ? progress.favoriteIds.filter((id) => id !== entityId)
    : [...progress.favoriteIds, entityId];
  const discoveredIds = progress.discoveredIds.includes(entityId)
    ? progress.discoveredIds
    : [...progress.discoveredIds, entityId];

  return {
    ...progress,
    discoveredIds,
    favoriteIds,
  };
}

export function updateEntityNote(
  progress: PersistedProgress,
  entityId: string,
  note: string,
): PersistedProgress {
  const nextNotes = { ...progress.notes };
  const trimmed = note.trim();
  if (trimmed.length === 0) {
    delete nextNotes[entityId];
  } else {
    nextNotes[entityId] = note.slice(0, 600);
  }
  return {
    ...progress,
    notes: nextNotes,
  };
}

function stripDiacritics(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function filterEntities(
  entities: readonly ShanHaiEntity[],
  filters: AtlasFilterState,
  discoveredIds: readonly string[],
): ShanHaiEntity[] {
  const query = stripDiacritics(filters.searchQuery.trim().toLowerCase());
  const discoveredSet = new Set(discoveredIds);

  return entities.filter((entity) => {
    if (filters.realm !== 'all' && entity.realm !== filters.realm) {
      return false;
    }
    if (filters.archetype !== 'all' && getEntityArchetype(entity) !== filters.archetype) {
      return false;
    }
    if (filters.classic !== 'all') {
      if (filters.classic.startsWith('div:')) {
        const divisionId = filters.classic.slice(4) as ClassicDivisionId;
        if (getEntityClassicDivision(entity) !== divisionId) {
          return false;
        }
      } else if (filters.classic.startsWith('scroll:')) {
        const scrollId = filters.classic.slice(7) as ScrollId;
        if (!getEntityScrollIds(entity).includes(scrollId)) {
          return false;
        }
      }
    }
    if (filters.discovery === 'discovered' && !discoveredSet.has(entity.id)) {
      return false;
    }
    if (filters.discovery === 'undiscovered' && discoveredSet.has(entity.id)) {
      return false;
    }
    if (query.length > 0) {
      const divisionMeta = CLASSIC_DIVISION_LOOKUP[getEntityClassicDivision(entity)];
      const archetypeMeta = ARCHETYPE_LOOKUP[getEntityArchetype(entity)];
      const haystack = stripDiacritics(
        [
          entity.nameEn,
          entity.nameZh,
          entity.pinyin,
          entity.chapterEn,
          entity.chapterZh,
          divisionMeta.nameEn,
          divisionMeta.nameZh,
          archetypeMeta.nameEn,
          archetypeMeta.nameZh,
          entity.omenOrNature,
          entity.summary,
          entity.historicalDescription.join(' '),
          entity.culturalSignificance,
          entity.originalChinese,
          entity.englishTranslation,
        ]
          .join(' ')
          .toLowerCase(),
      );
      return haystack.includes(query);
    }
    return true;
  });
}

export interface GroupedEntityNode {
  entity: ShanHaiEntity;
  children: ShanHaiEntity[];
  isOrphanedNested: boolean;
}

/**
 * Groups nested inhabitants directly beneath their parent Homeland hub when both
 * are present in `entities`, while surfacing matching nested entries standalone
 * whenever their parent hub is filtered out.
 */
export function groupEntitiesByHomeland(
  entities: readonly ShanHaiEntity[],
): GroupedEntityNode[] {
  const presentIds = new Set(entities.map((e) => e.id));
  const childrenByParent = new Map<string, ShanHaiEntity[]>();

  for (const entity of entities) {
    if (entity.parentHubId && presentIds.has(entity.parentHubId)) {
      const bucket = childrenByParent.get(entity.parentHubId);
      if (bucket) {
        bucket.push(entity);
      } else {
        childrenByParent.set(entity.parentHubId, [entity]);
      }
    }
  }

  const result: GroupedEntityNode[] = [];
  for (const entity of entities) {
    if (entity.parentHubId && presentIds.has(entity.parentHubId)) {
      continue;
    }
    result.push({
      entity,
      children: childrenByParent.get(entity.id) ?? [],
      isOrphanedNested: Boolean(entity.parentHubId),
    });
  }
  return result;
}

/**
 * Resolves which entities should be rendered on the 3D Atlas map.
 * While the Entity Index drawer is open, the map mirrors the active Index filters
 * in real time; otherwise it follows the ControlDock's mythic archetype filter.
 */
export function resolveVisibleAtlasEntityIds(
  allEntities: readonly ShanHaiEntity[],
  activeDrawer: DrawerTab | null,
  filteredIndexEntities: readonly ShanHaiEntity[],
  mapArchetype: EntityArchetype | 'all',
): Set<string> {
  if (activeDrawer === 'index') {
    return new Set(filteredIndexEntities.map((e) => e.id));
  }
  const ids = new Set<string>();
  for (const entity of allEntities) {
    if (mapArchetype === 'all' || getEntityArchetype(entity) === mapArchetype) {
      ids.add(entity.id);
    }
  }
  return ids;
}

export function computeProgress(
  entities: readonly ShanHaiEntity[],
  progress: PersistedProgress,
): AtlasProgressSummary {
  const discoveredSet = new Set(progress.discoveredIds);
  const favoriteSet = new Set(progress.favoriteIds);

  const totalCount = entities.length;
  let discoveredCount = 0;
  let favoriteCount = 0;
  let deitiesTotal = 0;
  let deitiesDiscovered = 0;
  let beastsTotal = 0;
  let beastsDiscovered = 0;
  let creaturesTotal = 0;
  let creaturesDiscovered = 0;
  let locationsTotal = 0;
  let locationsDiscovered = 0;
  let watersTotal = 0;
  let watersDiscovered = 0;

  for (const entity of entities) {
    const isDiscovered = discoveredSet.has(entity.id);
    if (isDiscovered) discoveredCount++;
    if (favoriteSet.has(entity.id)) favoriteCount++;

    const archetype = getEntityArchetype(entity);
    if (archetype === 'deity') {
      deitiesTotal++;
      if (isDiscovered) deitiesDiscovered++;
      creaturesTotal++;
      if (isDiscovered) creaturesDiscovered++;
    } else if (archetype === 'beast') {
      beastsTotal++;
      if (isDiscovered) beastsDiscovered++;
      creaturesTotal++;
      if (isDiscovered) creaturesDiscovered++;
    } else if (archetype === 'water') {
      watersTotal++;
      if (isDiscovered) watersDiscovered++;
    } else {
      locationsTotal++;
      if (isDiscovered) locationsDiscovered++;
    }
  }

  const byRealm = REALM_ORDER.map((r) => {
    const realmEntities = entities.filter((e) => e.realm === r.id);
    const realmDiscovered = realmEntities.filter((e) => discoveredSet.has(e.id)).length;
    const total = realmEntities.length;
    return {
      realm: r.id,
      nameEn: r.nameEn,
      nameZh: r.nameZh,
      discovered: realmDiscovered,
      total,
      percentage: total === 0 ? 0 : Math.round((realmDiscovered / total) * 100),
    };
  });

  const byClassic = CLASSIC_DIVISIONS.map((div) => {
    const divEntities = entities.filter((e) => getEntityClassicDivision(e) === div.id);
    const divDiscovered = divEntities.filter((e) => discoveredSet.has(e.id)).length;
    const total = divEntities.length;
    return {
      divisionId: div.id,
      nameEn: div.nameEn,
      nameZh: div.nameZh,
      scrollRangeLabel: div.scrollRangeLabel,
      discovered: divDiscovered,
      total,
      percentage: total === 0 ? 0 : Math.round((divDiscovered / total) * 100),
    };
  });

  return {
    discoveredCount,
    totalCount,
    percentage: totalCount === 0 ? 0 : Math.round((discoveredCount / totalCount) * 100),
    favoriteCount,
    deitiesDiscovered,
    deitiesTotal,
    beastsDiscovered,
    beastsTotal,
    creaturesDiscovered,
    creaturesTotal,
    locationsDiscovered,
    locationsTotal,
    watersDiscovered,
    watersTotal,
    byRealm,
    byClassic,
  };
}

export function getNextUnchartedEntity(
  entities: readonly ShanHaiEntity[],
  discoveredIds: readonly string[],
  currentEntityId?: string | null,
): ShanHaiEntity | null {
  const discoveredSet = new Set(discoveredIds);
  const uncharted = entities.filter((e) => !discoveredSet.has(e.id));
  if (uncharted.length === 0) return null;

  if (currentEntityId) {
    const currentIdx = entities.findIndex((e) => e.id === currentEntityId);
    if (currentIdx >= 0) {
      for (let offset = 1; offset <= entities.length; offset++) {
        const candidate = entities[(currentIdx + offset) % entities.length];
        if (!discoveredSet.has(candidate.id)) {
          return candidate;
        }
      }
    }
  }

  return uncharted[0];
}
