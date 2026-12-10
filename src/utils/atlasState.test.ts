import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeProgress,
  EMPTY_PROGRESS,
  filterEntities,
  getNextUnchartedEntity,
  groupEntitiesByHomeland,
  markEntityDiscovered,
  normalizeProgress,
  resolveVisibleAtlasEntityIds,
  toggleEntityFavorite,
  updateEntityNote,
} from './atlasState';
import { SHAN_HAI_ENTITIES } from '../data/expansionRegistry';

test('markEntityDiscovered adds id once without duplicates', () => {
  const p1 = markEntityDiscovered(EMPTY_PROGRESS, 'mount-kunlun');
  const p2 = markEntityDiscovered(p1, 'mount-kunlun');
  assert.deepEqual(p2.discoveredIds, ['mount-kunlun']);
});

test('toggleEntityFavorite adds and removes favorites while ensuring discovery', () => {
  const p1 = toggleEntityFavorite(EMPTY_PROGRESS, 'nine-tailed-fox');
  assert.deepEqual(p1.favoriteIds, ['nine-tailed-fox']);
  assert.deepEqual(p1.discoveredIds, ['nine-tailed-fox']);

  const p2 = toggleEntityFavorite(p1, 'nine-tailed-fox');
  assert.deepEqual(p2.favoriteIds, []);
  assert.deepEqual(p2.discoveredIds, ['nine-tailed-fox']);
});

test('updateEntityNote saves trimmed notes and removes blank ones', () => {
  const p1 = updateEntityNote(EMPTY_PROGRESS, 'zhulong', 'Guardian of polar twilight');
  assert.equal(p1.notes['zhulong'], 'Guardian of polar twilight');

  const p2 = updateEntityNote(p1, 'zhulong', '   ');
  assert.equal(p2.notes['zhulong'], undefined);
});

test('filterEntities searches English, Chinese, archetype, Classic division, and canonical scrolls', () => {
  const byEn = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: 'phoenix', realm: 'all', archetype: 'all', classic: 'all', discovery: 'all' },
    [],
  );
  assert.ok(byEn.some((e) => e.id === 'fenghuang'));

  const byZh = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '九尾狐', realm: 'all', archetype: 'all', classic: 'all', discovery: 'all' },
    [],
  );
  assert.equal(byZh.length, 1);
  assert.equal(byZh[0].id, 'nine-tailed-fox');

  const byDeities = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '', realm: 'all', archetype: 'deity', classic: 'all', discovery: 'all' },
    [],
  );
  assert.equal(byDeities.length, 75);
  assert.ok(byDeities.some((e) => e.id === 'xiwangmu'));
  assert.ok(byDeities.some((e) => e.id === 'nuwa'));
  assert.ok(byDeities.some((e) => e.id === 'changxi'));
  assert.ok(byDeities.some((e) => e.id === 'huangdi'));
  assert.ok(byDeities.some((e) => e.id === 'shaohao'));
  assert.ok(byDeities.some((e) => e.id === 'emperor-yao'));
  assert.ok(byDeities.some((e) => e.id === 'emperor-ku'));
  assert.ok(byDeities.some((e) => e.id === 'chongli'));
  assert.ok(byDeities.some((e) => e.id === 'yuguo'));
  assert.ok(byDeities.some((e) => e.id === 'houtu'));
  assert.ok(byDeities.some((e) => e.id === 'ditai'));
  assert.ok(byDeities.some((e) => e.id === 'fengbo'));
  assert.ok(!byDeities.some((e) => e.id === 'nine-tailed-fox'));

  const byBeasts = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '', realm: 'all', archetype: 'beast', classic: 'all', discovery: 'all' },
    [],
  );
  assert.equal(byBeasts.length, 124);
  assert.ok(byBeasts.some((e) => e.id === 'nine-tailed-fox'));
  assert.ok(byBeasts.some((e) => e.id === 'boyi'));
  assert.ok(byBeasts.some((e) => e.id === 'zheng'));
  assert.ok(byBeasts.some((e) => e.id === 'shangao'));
  assert.ok(byBeasts.some((e) => e.id === 'jufu'));
  assert.ok(byBeasts.some((e) => e.id === 'haozhi'));
  assert.ok(byBeasts.some((e) => e.id === 'shuhu'));
  assert.ok(byBeasts.some((e) => e.id === 'longgui'));
  assert.ok(byBeasts.some((e) => e.id === 'nafu'));
  assert.ok(byBeasts.some((e) => e.id === 'songsi'));

  const byWaters = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '', realm: 'all', archetype: 'water', classic: 'all', discovery: 'all' },
    [],
  );
  assert.equal(byWaters.length, 34);

  const mountainsDiv = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '', realm: 'all', archetype: 'all', classic: 'div:mountains', discovery: 'all' },
    [],
  );
  const seasDiv = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '', realm: 'all', archetype: 'all', classic: 'div:seas', discovery: 'all' },
    [],
  );
  const wildernessDiv = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '', realm: 'all', archetype: 'all', classic: 'div:wilderness', discovery: 'all' },
    [],
  );
  assert.equal(mountainsDiv.length + seasDiv.length + wildernessDiv.length, 345);
  assert.ok(mountainsDiv.length > 0 && seasDiv.length > 0 && wildernessDiv.length > 0);

  // Scroll filter surfaces cross-cited entities (e.g. Mount Buzhou cites 西次三经 · 大荒西经)
  const wildernessWestScroll = filterEntities(
    SHAN_HAI_ENTITIES,
    {
      searchQuery: '',
      realm: 'all',
      archetype: 'all',
      classic: 'scroll:wilderness-west',
      discovery: 'all',
    },
    [],
  );
  assert.ok(wildernessWestScroll.some((e) => e.id === 'mount-buzhou'));
  assert.ok(wildernessWestScroll.some((e) => e.id === 'nuwa'));

  const southMountainsScroll = filterEntities(
    SHAN_HAI_ENTITIES,
    {
      searchQuery: '',
      realm: 'south',
      archetype: 'all',
      classic: 'scroll:south-mountains',
      discovery: 'all',
    },
    [],
  );
  assert.ok(southMountainsScroll.some((e) => e.id === 'mount-ji'));
  assert.ok(southMountainsScroll.some((e) => e.id === 'boyi'));
});

test('groupEntitiesByHomeland nests inhabitants beneath hubs and promotes orphaned matches', () => {
  const groupedAll = groupEntitiesByHomeland(SHAN_HAI_ENTITIES);
  const mountJiNode = groupedAll.find((n) => n.entity.id === 'mount-ji');
  assert.ok(mountJiNode);
  assert.ok(mountJiNode.children.some((c) => c.id === 'boyi'));
  assert.equal(groupedAll.some((n) => n.entity.id === 'boyi'), false);

  // When filtering strictly to Deities, nested deities whose parent hub is absent surface standalone
  const deitiesOnly = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '', realm: 'all', archetype: 'deity', classic: 'all', discovery: 'all' },
    [],
  );
  const groupedDeities = groupEntitiesByHomeland(deitiesOnly);
  const nuwaNode = groupedDeities.find((n) => n.entity.id === 'nuwa');
  assert.ok(nuwaNode);
  assert.equal(nuwaNode.isOrphanedNested, true);
});

test('resolveVisibleAtlasEntityIds mirrors Index filters while in Index and falls back to ControlDock archetype outside Index', () => {
  const southFiltered = filterEntities(
    SHAN_HAI_ENTITIES,
    {
      searchQuery: '',
      realm: 'all',
      archetype: 'all',
      classic: 'scroll:south-mountains',
      discovery: 'all',
    },
    [],
  );

  // While in Entity Index, visible map entities strictly match the Index filter results
  const visibleInIndex = resolveVisibleAtlasEntityIds(
    SHAN_HAI_ENTITIES,
    'index',
    southFiltered,
    'all',
  );
  assert.equal(visibleInIndex.size, southFiltered.length);
  assert.ok(visibleInIndex.has('mount-ji'));
  assert.ok(visibleInIndex.has('boyi'));
  assert.equal(visibleInIndex.has('mount-kunlun'), false);

  // When Index drawer closes or switches to Progress, ControlDock archetype filter governs the map
  const visibleWhenClosed = resolveVisibleAtlasEntityIds(
    SHAN_HAI_ENTITIES,
    null,
    southFiltered,
    'deity',
  );
  assert.equal(visibleWhenClosed.size, 75);
  assert.ok(visibleWhenClosed.has('nuwa'));
  assert.equal(visibleWhenClosed.has('mount-ji'), false);
});

test('computeProgress tallies deities, beasts, lands, waters, cardinal directions, and classic divisions', () => {
  let progress = markEntityDiscovered(EMPTY_PROGRESS, 'mount-kunlun');
  progress = toggleEntityFavorite(progress, 'nine-tailed-fox');
  progress = markEntityDiscovered(progress, 'yellow-river');
  progress = markEntityDiscovered(progress, 'nuwa');
  progress = markEntityDiscovered(progress, 'boyi');

  const summary = computeProgress(SHAN_HAI_ENTITIES, progress);
  assert.equal(summary.totalCount, 345);
  assert.equal(summary.discoveredCount, 5);
  assert.equal(summary.favoriteCount, 1);
  assert.equal(summary.deitiesDiscovered, 1);
  assert.equal(summary.deitiesTotal, 75);
  assert.equal(summary.beastsDiscovered, 2);
  assert.equal(summary.beastsTotal, 124);
  assert.equal(summary.locationsDiscovered, 1);
  assert.equal(summary.creaturesDiscovered, 3);
  assert.equal(summary.watersDiscovered, 1);
  assert.equal(summary.creaturesTotal, 199);
  assert.equal(summary.locationsTotal, 112);
  assert.equal(summary.watersTotal, 34);
  assert.equal(summary.percentage, Math.round((5 / 345) * 100));

  assert.equal(summary.byClassic.length, 3);
  assert.equal(
    summary.byClassic.reduce((acc, c) => acc + c.total, 0),
    345,
  );
  assert.equal(
    summary.byClassic.reduce((acc, c) => acc + c.discovered, 0),
    5,
  );

  const westStat = summary.byRealm.find((r) => r.realm === 'west');
  assert.equal(westStat?.discovered, 2);
});

test('getNextUnchartedEntity advances cleanly and returns null when complete', () => {
  const first = getNextUnchartedEntity(SHAN_HAI_ENTITIES, []);
  assert.equal(first?.id, SHAN_HAI_ENTITIES[0].id);

  const allIds = SHAN_HAI_ENTITIES.map((e) => e.id);
  assert.equal(getNextUnchartedEntity(SHAN_HAI_ENTITIES, allIds), null);
});

test('normalizeProgress safely handles malformed data and preserves existing core IDs', () => {
  const validIds = new Set(SHAN_HAI_ENTITIES.map((e) => e.id));
  const clean = normalizeProgress(
    {
      discoveredIds: ['mount-kunlun', 'yellow-river', 'bogus-id', 42],
      favoriteIds: ['zhulong', 'nuwa'],
      notes: { zhulong: 'Crimson serpent', bogus: 'ignore' },
    },
    validIds,
  );
  assert.deepEqual(clean.favoriteIds, ['zhulong', 'nuwa']);
  assert.ok(clean.discoveredIds.includes('mount-kunlun'));
  assert.ok(clean.discoveredIds.includes('yellow-river'));
  assert.ok(clean.discoveredIds.includes('zhulong'));
  assert.ok(clean.discoveredIds.includes('nuwa'));
  assert.ok(!clean.discoveredIds.includes('bogus-id'));
  assert.deepEqual(clean.notes, { zhulong: 'Crimson serpent' });
});
