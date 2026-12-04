import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeProgress,
  EMPTY_PROGRESS,
  filterEntities,
  getNextUnchartedEntity,
  markEntityDiscovered,
  normalizeProgress,
  toggleEntityFavorite,
  updateEntityNote,
} from './atlasState';
import { EXPANSION_PACKS, SHAN_HAI_ENTITIES } from '../data/expansionRegistry';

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

test('filterEntities searches English, Chinese characters, Pinyin, category, and expansion pack', () => {
  const byEn = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: 'phoenix', realm: 'all', category: 'all', pack: 'all', discovery: 'all' },
    [],
  );
  assert.ok(byEn.some((e) => e.id === 'fenghuang'));

  const byZh = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '九尾狐', realm: 'all', category: 'all', pack: 'all', discovery: 'all' },
    [],
  );
  assert.equal(byZh.length, 1);
  assert.equal(byZh[0].id, 'nine-tailed-fox');

  const byRealmAndCategory = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '', realm: 'west', category: 'location', pack: 'core-atlas', discovery: 'all' },
    [],
  );
  assert.deepEqual(
    byRealmAndCategory.map((e) => e.id),
    ['mount-kunlun', 'mount-buzhou'],
  );

  const byWatersPack = filterEntities(
    SHAN_HAI_ENTITIES,
    { searchQuery: '', realm: 'all', category: 'water', pack: 'sacred-waters', discovery: 'all' },
    [],
  );
  assert.equal(byWatersPack.length, 13);

  const byWildernessPack = filterEntities(
    SHAN_HAI_ENTITIES,
    {
      searchQuery: '',
      realm: 'all',
      category: 'all',
      pack: 'wilderness-legends',
      discovery: 'all',
    },
    [],
  );
  assert.equal(byWildernessPack.length, 15);

  const byBestiaryPack = filterEntities(
    SHAN_HAI_ENTITIES,
    {
      searchQuery: '',
      realm: 'all',
      category: 'all',
      pack: 'bestiary-homelands',
      discovery: 'all',
    },
    [],
  );
  assert.equal(byBestiaryPack.length, 40);
});

test('computeProgress tallies overall, category, per-realm, and per-pack completion accurately', () => {
  let progress = markEntityDiscovered(EMPTY_PROGRESS, 'mount-kunlun');
  progress = toggleEntityFavorite(progress, 'nine-tailed-fox');
  progress = markEntityDiscovered(progress, 'yellow-river');
  progress = markEntityDiscovered(progress, 'nuwa');
  progress = markEntityDiscovered(progress, 'boyi');

  const summary = computeProgress(SHAN_HAI_ENTITIES, progress, EXPANSION_PACKS);
  assert.equal(summary.totalCount, 108);
  assert.equal(summary.discoveredCount, 5);
  assert.equal(summary.favoriteCount, 1);
  assert.equal(summary.locationsDiscovered, 1);
  assert.equal(summary.creaturesDiscovered, 3);
  assert.equal(summary.watersDiscovered, 1);
  assert.equal(summary.creaturesTotal, 57);
  assert.equal(summary.locationsTotal, 38);
  assert.equal(summary.watersTotal, 13);
  assert.equal(summary.percentage, Math.round((5 / 108) * 100));

  const corePack = summary.byPack.find((p) => p.packId === 'core-atlas');
  const watersPack = summary.byPack.find((p) => p.packId === 'sacred-waters');
  const wildernessPack = summary.byPack.find((p) => p.packId === 'wilderness-legends');
  const bestiaryPack = summary.byPack.find((p) => p.packId === 'bestiary-homelands');

  assert.equal(corePack?.discovered, 2);
  assert.equal(corePack?.total, 40);
  assert.equal(watersPack?.discovered, 1);
  assert.equal(watersPack?.total, 13);
  assert.equal(wildernessPack?.discovered, 1);
  assert.equal(wildernessPack?.total, 15);
  assert.equal(bestiaryPack?.discovered, 1);
  assert.equal(bestiaryPack?.total, 40);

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
