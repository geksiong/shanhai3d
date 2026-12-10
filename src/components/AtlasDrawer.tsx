import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  Compass,
  CornerDownRight,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type {
  AtlasFilterState,
  AtlasProgressSummary,
  ClassicFilterValue,
  DrawerTab,
  EntityArchetype,
  RealmId,
  ShanHaiEntity,
} from '../types/atlas';
import { REALM_LOOKUP, REALM_METADATA } from '../data/shanhaijing';
import { ENTITY_BY_ID } from '../data/expansionRegistry';
import {
  ARCHETYPE_LOOKUP,
  ARCHETYPE_METADATA,
  CANONICAL_SCROLLS,
  CLASSIC_DIVISIONS,
  getEntityArchetype,
} from '../data/classicTaxonomy';
import { groupEntitiesByHomeland } from '../utils/atlasState';
import { KUNPENG_APOCRYPHAL_LORE, matchesKunpengQuery } from '../world/kunpengLogic';

interface AtlasDrawerProps {
  activeTab: DrawerTab;
  allEntities: readonly ShanHaiEntity[];
  filteredEntities: readonly ShanHaiEntity[];
  filters: AtlasFilterState;
  discoveredIds: ReadonlySet<string>;
  favoriteIds: ReadonlySet<string>;
  notes: Record<string, string>;
  progress: AtlasProgressSummary;
  onChangeTab: (tab: DrawerTab) => void;
  onClose: () => void;
  onUpdateFilters: (patch: Partial<AtlasFilterState>) => void;
  onSelectEntity: (entityId: string) => void;
  onToggleFavorite: (entityId: string) => void;
  onFlyToRealm: (realm: RealmId) => void;
  onFilterByClassic: (classic: ClassicFilterValue) => void;
  onResetProgress: () => void;
  onOpenKunpeng?: () => void;
}

/**
 * Slide-over archival drawer housing the interactive Entity Index
 * (with Classic & 18-Scroll filtering, Mythic Archetype separation, and Grouped Homeland view),
 * Personal Library of saved discoveries, and Exploration Progress breakdown.
 * Solid archival silk surface (no backdrop-blur over WebGL).
 */
export function AtlasDrawer({
  activeTab,
  allEntities,
  filteredEntities,
  filters,
  discoveredIds,
  favoriteIds,
  notes,
  progress,
  onChangeTab,
  onClose,
  onUpdateFilters,
  onSelectEntity,
  onToggleFavorite,
  onFlyToRealm,
  onFilterByClassic,
  onResetProgress,
  onOpenKunpeng,
}: AtlasDrawerProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [indexGrouping, setIndexGrouping] = useState<'grouped' | 'flat'>('grouped');
  const showKunpengClarification = matchesKunpengQuery(filters.searchQuery);

  const groupedNodes = useMemo(
    () => (indexGrouping === 'grouped' ? groupEntitiesByHomeland(filteredEntities) : []),
    [filteredEntities, indexGrouping],
  );

  const favoriteEntities = allEntities.filter((e) => favoriteIds.has(e.id));

  return (
    <aside
      aria-label="Shan Hai Jing Archive Panel"
      className="fixed top-14 right-0 bottom-0 z-30 flex w-full max-w-[440px] flex-col border-l border-[#D8CEBC] bg-[#F7F3EA] shadow-2xl"
    >
      {/* Drawer Header & Segmented View Switcher */}
      <div className="border-b border-[#D8CEBC] bg-[#EFE8D8] px-5 pt-4 pb-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-[#1A1815]">
            {activeTab === 'index' && 'Entity Index'}
            {activeTab === 'library' && 'Personal Library'}
            {activeTab === 'progress' && 'Exploration Progress'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close archive panel"
            className="flex h-8 w-8 items-center justify-center rounded border border-[#D8CEBC] bg-[#F7F3EA] text-[#4A433A] transition-colors hover:border-[#1A1815] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className="mt-3 grid grid-cols-3 gap-1 rounded-md bg-[#E3DAC6] p-1"
          role="tablist"
          aria-label="Archive sections"
        >
          {(
            [
              { id: 'index', label: `Index (${allEntities.length})` },
              { id: 'library', label: `Library (${favoriteEntities.length})` },
              { id: 'progress', label: `Progress (${progress.percentage}%)` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => {
                setConfirmReset(false);
                onChangeTab(tab.id);
              }}
              className={`rounded px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
                activeTab === tab.id
                  ? 'bg-[#FBF8F1] text-[#1A1815] shadow-xs'
                  : 'text-[#5A5247] hover:text-[#1A1815]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: Interactive Entity Index */}
      {activeTab === 'index' && (
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Search & Filter Toolbar */}
          <div className="space-y-2.5 border-b border-[#D8CEBC] px-5 py-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7A7164]"
                aria-hidden="true"
              />
              <label htmlFor="atlas-entity-search" className="sr-only">
                Search creatures, realms, waters, Chinese names, or texts
              </label>
              <input
                id="atlas-entity-search"
                type="search"
                value={filters.searchQuery}
                onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
                placeholder="Search name, 中文, pinyin, or lore..."
                className="w-full rounded-md border border-[#CFC4AE] bg-[#FBF8F1] py-2 pr-3 pl-9 text-sm text-[#1A1815] placeholder:text-[#8A8070] focus:border-[#A62B22] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="atlas-realm-select" className="sr-only">
                  Filter by cardinal direction
                </label>
                <select
                  id="atlas-realm-select"
                  value={filters.realm}
                  onChange={(e) => onUpdateFilters({ realm: e.target.value as RealmId | 'all' })}
                  className="w-full rounded-md border border-[#CFC4AE] bg-[#FBF8F1] px-2.5 py-1.5 text-xs font-medium text-[#2A2520] focus:border-[#A62B22] focus:outline-none"
                >
                  <option value="all">All Five Directions</option>
                  {REALM_METADATA.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.nameEn} ({r.nameZh})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="atlas-archetype-select" className="sr-only">
                  Filter by mythic archetype
                </label>
                <select
                  id="atlas-archetype-select"
                  value={filters.archetype}
                  onChange={(e) =>
                    onUpdateFilters({ archetype: e.target.value as EntityArchetype | 'all' })
                  }
                  className="w-full rounded-md border border-[#CFC4AE] bg-[#FBF8F1] px-2.5 py-1.5 text-xs font-medium text-[#2A2520] focus:border-[#A62B22] focus:outline-none"
                >
                  <option value="all">All Archetypes</option>
                  {ARCHETYPE_METADATA.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nameEn} ({a.nameZh})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="atlas-classic-select" className="sr-only">
                Filter by Classic division or canonical scroll
              </label>
              <select
                id="atlas-classic-select"
                value={filters.classic}
                onChange={(e) =>
                  onUpdateFilters({ classic: e.target.value as ClassicFilterValue })
                }
                className="w-full rounded-md border border-[#CFC4AE] bg-[#FBF8F1] px-2.5 py-1.5 text-xs font-medium text-[#2A2520] focus:border-[#A62B22] focus:outline-none"
              >
                <option value="all">All Classics &amp; 18 Scrolls ({allEntities.length})</option>
                <optgroup label="Classic Divisions · 按经部">
                  {CLASSIC_DIVISIONS.map((div) => (
                    <option key={div.id} value={`div:${div.id}`}>
                      {div.nameEn} ({div.nameZh} · {div.scrollRangeLabel})
                    </option>
                  ))}
                </optgroup>
                {CLASSIC_DIVISIONS.map((div) => (
                  <optgroup key={`scroll-group-${div.id}`} label={`${div.nameEn} · ${div.nameZh}`}>
                    {CANONICAL_SCROLLS.filter((s) => s.division === div.id).map((scroll) => (
                      <option key={scroll.id} value={`scroll:${scroll.id}`}>
                        {scroll.scrollNumber}. {scroll.nameEn} ({scroll.nameZh})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="space-y-2 text-xs text-[#6A6154]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tabular">
                  Showing {filteredEntities.length} of {allEntities.length} on map
                  {showKunpengClarification ? ' · +1 note' : ''}
                </span>
                <div className="flex items-center gap-2">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'discovered', label: 'Discovered' },
                      { id: 'undiscovered', label: 'Uncharted' },
                    ] as const
                  ).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => onUpdateFilters({ discovery: d.id })}
                      className={`underline-offset-4 transition-colors ${
                        filters.discovery === d.id
                          ? 'font-semibold text-[#A62B22] underline'
                          : 'hover:text-[#1A1815]'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#E6DEC8] pt-2">
                <span className="text-[11px] text-[#7A7164]">Index Organization</span>
                <div
                  className="flex items-center gap-0.5 rounded bg-[#E5DCC9] p-0.5"
                  role="group"
                  aria-label="Index organization mode"
                >
                  <button
                    type="button"
                    onClick={() => setIndexGrouping('grouped')}
                    aria-pressed={indexGrouping === 'grouped'}
                    className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                      indexGrouping === 'grouped'
                        ? 'bg-[#FBF8F1] text-[#1A1815] shadow-xs'
                        : 'text-[#5A5247] hover:text-[#1A1815]'
                    }`}
                  >
                    Grouped by Homeland
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndexGrouping('flat')}
                    aria-pressed={indexGrouping === 'flat'}
                    className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                      indexGrouping === 'flat'
                        ? 'bg-[#FBF8F1] text-[#1A1815] shadow-xs'
                        : 'text-[#5A5247] hover:text-[#1A1815]'
                    }`}
                  >
                    Flat List
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filtered Entity List */}
          <div
            className="archival-scroll flex-1 divide-y divide-[#E2D9C6] overflow-y-auto px-5"
            data-testid="atlas-index-list"
          >
            {showKunpengClarification && (
              <div
                className="my-3 rounded-md border border-[#1D4664]/35 bg-[#EFE8D8]/85 p-3.5 shadow-xs"
                data-testid="index-kunpeng-entry"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-[#A62B22]/40 bg-[#FBF4EC] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#A62B22]">
                    {KUNPENG_APOCRYPHAL_LORE.clarificationHeadline}
                  </span>
                  <span className="font-classical text-xs text-[#1D4664]">
                    {KUNPENG_APOCRYPHAL_LORE.provenanceZh}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenKunpeng?.()}
                  className="group mt-2 block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-display text-lg font-semibold text-[#1A1815] group-hover:text-[#1D4664]">
                      {KUNPENG_APOCRYPHAL_LORE.nameEn}
                    </span>
                    <span className="font-classical text-base font-medium text-[#1D4664]">
                      {KUNPENG_APOCRYPHAL_LORE.nameZh}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#35302A]">
                    Actually <strong>not in the Shan Hai Jing</strong>, despite being widely
                    associated with the classic. Kunpeng originates in the{' '}
                    <em>{KUNPENG_APOCRYPHAL_LORE.provenanceEn}</em> — though a nocturnal apparition
                    still glides across the northern night sky.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#A62B22] underline-offset-4 group-hover:underline">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read Textual Clarification &amp; Inspect 3D Model</span>
                  </span>
                </button>
              </div>
            )}

            {filteredEntities.length === 0 && !showKunpengClarification ? (
              <div className="py-12 text-center">
                <p className="font-display text-lg text-[#1A1815]">No matching records</p>
                <p className="mt-1 text-xs text-[#6A6154]">
                  Adjust your search keywords or clear the active filters.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateFilters({
                      searchQuery: '',
                      realm: 'all',
                      archetype: 'all',
                      classic: 'all',
                      discovery: 'all',
                    })
                  }
                  className="mt-4 rounded border border-[#CFC4AE] bg-[#FBF8F1] px-3.5 py-1.5 text-xs font-medium text-[#1A1815] transition-colors hover:border-[#A62B22]"
                >
                  Clear Filters
                </button>
              </div>
            ) : filteredEntities.length === 0 ? null : indexGrouping === 'grouped' ? (
              groupedNodes.map(({ entity, children, isOrphanedNested }) => {
                const isDiscovered = discoveredIds.has(entity.id);
                const isFav = favoriteIds.has(entity.id);
                const realmInfo = REALM_LOOKUP[entity.realm];
                const archetypeInfo = ARCHETYPE_LOOKUP[getEntityArchetype(entity)];
                const parentHub = entity.parentHubId ? ENTITY_BY_ID[entity.parentHubId] : undefined;

                return (
                  <div key={entity.id} className="py-3.5" data-testid={`index-node-${entity.id}`}>
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectEntity(entity.id)}
                        className="group min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-display text-lg font-semibold text-[#1A1815] group-hover:text-[#A62B22]">
                            {entity.nameEn}
                          </span>
                          <span className="font-classical text-base font-medium text-[#A62B22]">
                            {entity.nameZh}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#6A6154]">
                          {realmInfo?.nameEn} · {archetypeInfo.shortLabel} ·{' '}
                          <span className="font-classical">{entity.chapterZh}</span>
                          {isOrphanedNested && parentHub ? ` · Inhabits ${parentHub.nameEn}` : ''}
                          {children.length > 0 ? ` · ${children.length} inhabiting` : ''} ·{' '}
                          {isDiscovered ? (
                            <span className="text-[#2E5E4E]">Discovered</span>
                          ) : (
                            <span>Uncharted</span>
                          )}
                        </p>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4A433A]">
                          {entity.summary}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(entity.id)}
                        aria-pressed={isFav}
                        aria-label={
                          isFav
                            ? `Remove ${entity.nameEn} from Personal Library`
                            : `Save ${entity.nameEn} to Personal Library`
                        }
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
                          isFav
                            ? 'border-[#A62B22] bg-[#A62B22] text-[#FBF8F1]'
                            : 'border-[#D8CEBC] bg-[#FBF8F1] text-[#6A6154] hover:border-[#A62B22] hover:text-[#A62B22]'
                        }`}
                      >
                        {isFav ? (
                          <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Bookmark className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {children.length > 0 && (
                      <div
                        className="mt-3 ml-2 space-y-2.5 border-l-2 border-[#D8CEBC] pl-3.5"
                        data-testid={`index-children-${entity.id}`}
                      >
                        {children.map((child) => {
                          const childDiscovered = discoveredIds.has(child.id);
                          const childFav = favoriteIds.has(child.id);
                          const childArchetype = ARCHETYPE_LOOKUP[getEntityArchetype(child)];

                          return (
                            <div
                              key={child.id}
                              className="flex items-start justify-between gap-2 rounded border border-[#E5DCC9] bg-[#FBF8F1]/80 px-3 py-2"
                            >
                              <button
                                type="button"
                                onClick={() => onSelectEntity(child.id)}
                                className="group min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                              >
                                <div className="flex flex-wrap items-baseline gap-x-1.5">
                                  <CornerDownRight
                                    className="h-3 w-3 shrink-0 self-center text-[#8A8070]"
                                    aria-hidden="true"
                                  />
                                  <span className="font-display text-sm font-semibold text-[#1A1815] group-hover:text-[#A62B22]">
                                    {child.nameEn}
                                  </span>
                                  <span className="font-classical text-sm font-medium text-[#A62B22]">
                                    {child.nameZh}
                                  </span>
                                </div>
                                <p className="mt-0.5 pl-4 text-[11px] text-[#6A6154]">
                                  {childArchetype.shortLabel} ·{' '}
                                  <span className="font-classical">{child.chapterZh}</span> ·{' '}
                                  {childDiscovered ? (
                                    <span className="text-[#2E5E4E]">Discovered</span>
                                  ) : (
                                    <span>Uncharted</span>
                                  )}
                                </p>
                              </button>

                              <button
                                type="button"
                                onClick={() => onToggleFavorite(child.id)}
                                aria-pressed={childFav}
                                aria-label={
                                  childFav
                                    ? `Remove ${child.nameEn} from Personal Library`
                                    : `Save ${child.nameEn} to Personal Library`
                                }
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
                                  childFav
                                    ? 'border-[#A62B22] bg-[#A62B22] text-[#FBF8F1]'
                                    : 'border-[#D8CEBC] bg-[#F7F3EA] text-[#6A6154] hover:border-[#A62B22] hover:text-[#A62B22]'
                                }`}
                              >
                                {childFav ? (
                                  <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              filteredEntities.map((entity) => {
                const isDiscovered = discoveredIds.has(entity.id);
                const isFav = favoriteIds.has(entity.id);
                const realmInfo = REALM_LOOKUP[entity.realm];
                const archetypeInfo = ARCHETYPE_LOOKUP[getEntityArchetype(entity)];
                const parentHub = entity.parentHubId ? ENTITY_BY_ID[entity.parentHubId] : undefined;

                return (
                  <div key={entity.id} className="flex items-start justify-between gap-3 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSelectEntity(entity.id)}
                      className="group min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-display text-lg font-semibold text-[#1A1815] group-hover:text-[#A62B22]">
                          {entity.nameEn}
                        </span>
                        <span className="font-classical text-base font-medium text-[#A62B22]">
                          {entity.nameZh}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#6A6154]">
                        {realmInfo?.nameEn} · {archetypeInfo.shortLabel} ·{' '}
                        <span className="font-classical">{entity.chapterZh}</span>
                        {parentHub ? ` · Inhabits ${parentHub.nameEn}` : ''} ·{' '}
                        {isDiscovered ? (
                          <span className="text-[#2E5E4E]">Discovered</span>
                        ) : (
                          <span>Uncharted</span>
                        )}
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4A433A]">
                        {entity.summary}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(entity.id)}
                      aria-pressed={isFav}
                      aria-label={
                        isFav
                          ? `Remove ${entity.nameEn} from Personal Library`
                          : `Save ${entity.nameEn} to Personal Library`
                      }
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
                        isFav
                          ? 'border-[#A62B22] bg-[#A62B22] text-[#FBF8F1]'
                          : 'border-[#D8CEBC] bg-[#FBF8F1] text-[#6A6154] hover:border-[#A62B22] hover:text-[#A62B22]'
                      }`}
                    >
                      {isFav ? (
                        <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Bookmark className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Personal Library (Saved Favorites & Field Notes) */}
      {activeTab === 'library' && (
        <div className="archival-scroll flex-1 overflow-y-auto px-5 py-4">
          {favoriteEntities.length === 0 ? (
            <div className="flex flex-col items-center py-14 text-center">
              <p className="font-classical text-3xl text-[#B5A892]">藏書閣</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#1A1815]">
                Your Personal Library is Empty
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#5A5247]">
                Click any landmark, river, or sea on the 3D map or open an entry from the Entity
                Index, then select Save to Library to collect your favorite discoveries and notes.
              </p>
              <button
                type="button"
                onClick={() => onChangeTab('index')}
                className="mt-5 rounded-md bg-[#1A1815] px-4 py-2 text-xs font-medium text-[#FBF8F1] transition-colors hover:bg-[#35302A]"
              >
                Browse Entity Index
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E2D9C6]">
              {favoriteEntities.map((entity) => {
                const realmInfo = REALM_LOOKUP[entity.realm];
                const savedNote = notes[entity.id];
                return (
                  <article key={entity.id} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectEntity(entity.id)}
                        className="group min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                      >
                        <div className="flex items-baseline gap-2">
                          <h3 className="font-display text-lg font-semibold text-[#1A1815] group-hover:text-[#A62B22]">
                            {entity.nameEn}
                          </h3>
                          <span className="font-classical text-base text-[#A62B22]">
                            {entity.nameZh}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#6A6154]">
                          {realmInfo?.nameEn} · {entity.chapterZh}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(entity.id)}
                        aria-label={`Remove ${entity.nameEn} from Personal Library`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#D8CEBC] bg-[#FBF8F1] text-[#7A7164] transition-colors hover:border-[#A62B22] hover:text-[#A62B22]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-2 font-classical text-xs leading-relaxed text-[#4A433A]">
                      「{entity.originalChinese.slice(0, 52)}
                      {entity.originalChinese.length > 52 ? '…' : ''}」
                    </p>

                    {savedNote && (
                      <div className="mt-2.5 rounded border border-[#DFD6C3] bg-[#FBF8F1] px-3 py-2 text-xs text-[#35302A]">
                        <span className="font-medium text-[#6A6154]">Note: </span>
                        {savedNote}
                      </div>
                    )}

                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => onSelectEntity(entity.id)}
                        className="text-xs font-medium text-[#A62B22] underline-offset-4 hover:underline"
                      >
                        Open Bilingual Lore Entry
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Exploration Progress Breakdown (By Classic Division & Cardinal Direction) */}
      {activeTab === 'progress' && (
        <div className="archival-scroll flex-1 overflow-y-auto px-5 py-5">
          {/* Overall Mastery Summary */}
          <div className="rounded border border-[#D8CEBC] bg-[#FBF8F1] p-5">
            <div className="flex items-baseline justify-between">
              <p className="text-xs font-medium text-[#6A6154]">Total Atlas Explored</p>
              <p className="font-mono-tabular text-2xl font-semibold text-[#1A1815]">
                {progress.discoveredCount} / {progress.totalCount}
              </p>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E3DAC6]">
              <div
                className="h-full bg-[#A62B22] transition-all duration-300"
                style={{ width: `${progress.percentage}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-4 divide-x divide-[#E3DAC6] border-t border-[#E3DAC6] pt-3 text-center">
              <div>
                <p className="font-mono-tabular text-sm font-semibold text-[#8A4F1E]">
                  {progress.deitiesDiscovered}/{progress.deitiesTotal}
                </p>
                <p className="text-[11px] text-[#6A6154]">Deities</p>
              </div>
              <div>
                <p className="font-mono-tabular text-sm font-semibold text-[#A62B22]">
                  {progress.beastsDiscovered}/{progress.beastsTotal}
                </p>
                <p className="text-[11px] text-[#6A6154]">Beasts</p>
              </div>
              <div>
                <p className="font-mono-tabular text-sm font-semibold text-[#1A1815]">
                  {progress.locationsDiscovered}/{progress.locationsTotal}
                </p>
                <p className="text-[11px] text-[#6A6154]">Lands</p>
              </div>
              <div>
                <p className="font-mono-tabular text-sm font-semibold text-[#26545C]">
                  {progress.watersDiscovered}/{progress.watersTotal}
                </p>
                <p className="text-[11px] text-[#6A6154]">Waters</p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#EAE2D0] pt-2.5 text-xs text-[#6A6154]">
              <span>Saved to Personal Library</span>
              <span className="font-mono-tabular font-semibold text-[#A62B22]">
                {progress.favoriteCount} saved
              </span>
            </div>
          </div>

          {/* Per-Classic-Division Completion Breakdown */}
          <div className="mt-6" data-testid="progress-by-classic">
            <h3 className="font-display text-lg font-semibold text-[#1A1815]">
              Progress by Classic Division
            </h3>
            <p className="mt-0.5 text-xs text-[#6A6154]">
              Select a canonical division (山经 · 海经 · 大荒经) to filter the Entity Index.
            </p>

            <div className="mt-3 divide-y divide-[#E2D9C6] border-t border-b border-[#E2D9C6]">
              {progress.byClassic.map((stat) => {
                const isComplete = stat.discovered === stat.total && stat.total > 0;
                return (
                  <button
                    key={stat.divisionId}
                    type="button"
                    onClick={() => onFilterByClassic(`div:${stat.divisionId}`)}
                    className="group flex w-full flex-col py-3.5 text-left transition-colors hover:bg-[#EFE8D8]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <BookOpen
                          className="h-3.5 w-3.5 shrink-0 text-[#7A7164] group-hover:text-[#A62B22]"
                          aria-hidden="true"
                        />
                        <span className="truncate font-display text-base font-semibold text-[#1A1815]">
                          {stat.nameEn}
                        </span>
                        <span className="shrink-0 font-classical text-xs text-[#6A6154]">
                          {stat.nameZh}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5 font-mono-tabular text-xs text-[#4A433A]">
                        {isComplete && (
                          <Check className="h-3.5 w-3.5 text-[#2E5E4E]" aria-hidden="true" />
                        )}
                        <span>
                          {stat.discovered}/{stat.total}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E3DAC6]">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isComplete ? 'bg-[#2E5E4E]' : 'bg-[#26545C]'
                        }`}
                        style={{ width: `${stat.percentage}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Per-Cardinal-Direction Completion Breakdown */}
          <div className="mt-6" data-testid="progress-by-realm">
            <h3 className="font-display text-lg font-semibold text-[#1A1815]">
              Progress by Cardinal Direction
            </h3>
            <p className="mt-0.5 text-xs text-[#6A6154]">
              Select any direction to fly the 3D camera directly over its terrain.
            </p>

            <div className="mt-3 divide-y divide-[#E2D9C6] border-t border-b border-[#E2D9C6]">
              {progress.byRealm.map((stat) => {
                const isComplete = stat.discovered === stat.total && stat.total > 0;
                return (
                  <button
                    key={stat.realm}
                    type="button"
                    onClick={() => onFlyToRealm(stat.realm)}
                    className="group flex w-full flex-col py-3.5 text-left transition-colors hover:bg-[#EFE8D8]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Compass
                          className="h-3.5 w-3.5 text-[#7A7164] group-hover:text-[#A62B22]"
                          aria-hidden="true"
                        />
                        <span className="font-display text-base font-semibold text-[#1A1815]">
                          {stat.nameEn}
                        </span>
                        <span className="font-classical text-xs text-[#6A6154]">{stat.nameZh}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono-tabular text-xs text-[#4A433A]">
                        {isComplete && (
                          <Check className="h-3.5 w-3.5 text-[#2E5E4E]" aria-hidden="true" />
                        )}
                        <span>
                          {stat.discovered}/{stat.total}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E3DAC6]">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isComplete ? 'bg-[#2E5E4E]' : 'bg-[#A62B22]'
                        }`}
                        style={{ width: `${stat.percentage}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reset Progress Control */}
          <div className="mt-6 pt-2">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                disabled={progress.discoveredCount === 0 && progress.favoriteCount === 0}
                className="w-full rounded border border-[#D8CEBC] bg-[#FBF8F1] px-4 py-2 text-xs font-medium text-[#5A5247] transition-colors hover:border-[#A62B22] hover:text-[#A62B22] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Reset Exploration Progress
              </button>
            ) : (
              <div className="rounded border border-[#A62B22]/40 bg-[#FBF8F1] p-3.5">
                <p className="text-xs text-[#35302A]">
                  Clear all discovered landmarks, saved favorites, and personal notes?
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="rounded bg-[#A62B22] px-3 py-1.5 text-xs font-medium text-[#FBF8F1] hover:bg-[#88211A]"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded border border-[#CFC4AE] bg-[#F7F3EA] px-3 py-1.5 text-xs font-medium text-[#4A433A] hover:text-[#1A1815]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
