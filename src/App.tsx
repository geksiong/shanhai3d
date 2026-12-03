/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ENTITY_BY_ID,
  HUB_CHILDREN_MAP,
  SHAN_HAI_ENTITIES,
} from './data/expansionRegistry';
import type {
  AtlasFilterState,
  CameraViewPreset,
  DrawerTab,
  EntityCategory,
  ExpansionPackId,
  PersistedProgress,
  RealmId,
  ShanHaiEntity,
} from './types/atlas';
import {
  computeProgress,
  EMPTY_PROGRESS,
  filterEntities,
  getNextUnchartedEntity,
  loadPersistedProgress,
  markEntityDiscovered,
  savePersistedProgress,
  toggleEntityFavorite,
  updateEntityNote,
} from './utils/atlasState';
import {
  getEntityCameraPreset,
  getHubDiveCameraPreset,
  getRealmCameraPreset,
  WORLD_OVERVIEW_CAMERA,
} from './world/terrainMath';
import { ShanHaiScene } from './components/ShanHaiScene';
import { TopBar } from './components/TopBar';
import { ControlDock } from './components/ControlDock';
import { DiveBreadcrumbBar } from './components/DiveBreadcrumbBar';
import { AtlasDrawer } from './components/AtlasDrawer';
import { LoreModal } from './components/LoreModal';

const VALID_ENTITY_IDS = new Set(SHAN_HAI_ENTITIES.map((e) => e.id));

export default function App() {
  const [progress, setProgress] = useState<PersistedProgress>(() =>
    loadPersistedProgress(VALID_ENTITY_IDS),
  );
  const [activeRealm, setActiveRealm] = useState<RealmId | 'all'>('all');
  const [mapCategory, setMapCategory] = useState<EntityCategory | 'all'>('all');
  const [showLabels, setShowLabels] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const [activeDrawer, setActiveDrawer] = useState<DrawerTab | null>(null);
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [activeHubId, setActiveHubId] = useState<string | null>(null);
  const [isLoreOpen, setIsLoreOpen] = useState(false);

  const [drawerFilters, setDrawerFilters] = useState<AtlasFilterState>({
    searchQuery: '',
    realm: 'all',
    category: 'all',
    pack: 'all',
    discovery: 'all',
  });

  const [cameraCommand, setCameraCommand] = useState<{
    preset: CameraViewPreset;
    nonce: number;
  }>({
    preset: WORLD_OVERVIEW_CAMERA,
    nonce: 0,
  });

  // Persist progress changes to localStorage
  useEffect(() => {
    savePersistedProgress(progress);
  }, [progress]);

  const discoveredSet = useMemo(() => new Set(progress.discoveredIds), [progress.discoveredIds]);
  const favoriteSet = useMemo(() => new Set(progress.favoriteIds), [progress.favoriteIds]);

  const progressSummary = useMemo(
    () => computeProgress(SHAN_HAI_ENTITIES, progress),
    [progress],
  );

  // Entities visible on the 3D map (respects map category filter)
  const visibleMapEntityIds = useMemo(() => {
    const ids = new Set<string>();
    for (const entity of SHAN_HAI_ENTITIES) {
      if (mapCategory === 'all' || entity.category === mapCategory) {
        ids.add(entity.id);
      }
    }
    return ids;
  }, [mapCategory]);

  // Filtered entities in the interactive Index drawer
  const filteredIndexEntities = useMemo(
    () => filterEntities(SHAN_HAI_ENTITIES, drawerFilters, progress.discoveredIds),
    [drawerFilters, progress.discoveredIds],
  );

  const selectedEntity = useMemo(
    () => (selectedEntityId ? ENTITY_BY_ID[selectedEntityId] ?? null : null),
    [selectedEntityId],
  );

  const selectedEntityIndex = useMemo(
    () => SHAN_HAI_ENTITIES.findIndex((e) => e.id === selectedEntityId),
    [selectedEntityId],
  );

  const activeHubEntity = useMemo(
    () => (activeHubId ? ENTITY_BY_ID[activeHubId] ?? null : null),
    [activeHubId],
  );

  const issueCameraFlight = useCallback((preset: CameraViewPreset) => {
    setCameraCommand((prev) => ({ preset, nonce: prev.nonce + 1 }));
  }, []);

  const handleExitDive = useCallback(() => {
    const hub = activeHubId ? ENTITY_BY_ID[activeHubId] : null;
    setActiveHubId(null);
    if (hub) {
      issueCameraFlight(getRealmCameraPreset(hub.realm));
    } else {
      issueCameraFlight(WORLD_OVERVIEW_CAMERA);
    }
  }, [activeHubId, issueCameraFlight]);

  // Global keyboard shortcuts: Escape closes overlays or exits dive, H toggles control dock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (e.key === 'Escape') {
        if (isLoreOpen) {
          setIsLoreOpen(false);
        } else if (activeDrawer !== null) {
          setActiveDrawer(null);
        } else if (activeHubId !== null) {
          handleExitDive();
        }
        return;
      }

      if (!isTyping && (e.key === 'h' || e.key === 'H')) {
        setDockCollapsed((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLoreOpen, activeDrawer, activeHubId, handleExitDive]);

  const handleSelectEntity = useCallback(
    (entityId: string) => {
      const entity = ENTITY_BY_ID[entityId];
      if (!entity) return;

      setProgress((prev) => markEntityDiscovered(prev, entity.id));
      setSelectedEntityId(entity.id);
      setActiveRealm(entity.realm);

      if (entity.placementMode === 'nested' && entity.parentHubId) {
        setActiveHubId(entity.parentHubId);
        if (mapCategory !== 'all' && entity.category !== mapCategory) {
          setMapCategory('all');
        }
      } else if ((HUB_CHILDREN_MAP[entity.id]?.length ?? 0) > 0) {
        // Keep hub active if already diving into it, otherwise wait for Dive or Zoom
        setActiveHubId((prev) => (prev === entity.id ? prev : null));
      } else {
        setActiveHubId(null);
      }

      setIsLoreOpen(true);
      issueCameraFlight(getEntityCameraPreset(entity));
    },
    [issueCameraFlight, mapCategory],
  );

  const handleDiveHub = useCallback(
    (hub: ShanHaiEntity) => {
      setIsLoreOpen(false);
      setActiveDrawer(null);
      setSelectedEntityId(hub.id);
      setActiveRealm(hub.realm);
      setActiveHubId(hub.id);
      setMapCategory('all');
      issueCameraFlight(getHubDiveCameraPreset(hub));
    },
    [issueCameraFlight],
  );

  const handleAutoDiveHub = useCallback((hubId: string | null) => {
    setActiveHubId((prev) => (prev === hubId ? prev : hubId));
  }, []);

  const handleSelectRealm = useCallback(
    (realm: RealmId | 'all') => {
      setActiveHubId(null);
      setActiveRealm(realm);
      issueCameraFlight(getRealmCameraPreset(realm));
    },
    [issueCameraFlight],
  );

  const handleResetCamera = useCallback(() => {
    setActiveHubId(null);
    setActiveRealm('all');
    setSelectedEntityId(null);
    issueCameraFlight(WORLD_OVERVIEW_CAMERA);
  }, [issueCameraFlight]);

  const handleExploreNext = useCallback(() => {
    const next = getNextUnchartedEntity(
      SHAN_HAI_ENTITIES,
      progress.discoveredIds,
      selectedEntityId,
    );
    if (next) {
      if (mapCategory !== 'all' && next.category !== mapCategory) {
        setMapCategory('all');
      }
      setActiveDrawer(null);
      handleSelectEntity(next.id);
    }
  }, [progress.discoveredIds, selectedEntityId, mapCategory, handleSelectEntity]);

  const handleToggleFavorite = useCallback((entityId: string) => {
    setProgress((prev) => toggleEntityFavorite(prev, entityId));
  }, []);

  const handleSaveNote = useCallback((entityId: string, note: string) => {
    setProgress((prev) => updateEntityNote(prev, entityId, note));
  }, []);

  const handleNavigateLore = useCallback(
    (direction: 'prev' | 'next') => {
      if (selectedEntityIndex < 0) return;
      const total = SHAN_HAI_ENTITIES.length;
      const nextIdx =
        direction === 'next'
          ? (selectedEntityIndex + 1) % total
          : (selectedEntityIndex - 1 + total) % total;
      handleSelectEntity(SHAN_HAI_ENTITIES[nextIdx].id);
    },
    [selectedEntityIndex, handleSelectEntity],
  );

  const handleFocusOnMap = useCallback(
    (entity: ShanHaiEntity) => {
      setIsLoreOpen(false);
      setActiveDrawer(null);
      setSelectedEntityId(entity.id);
      setActiveRealm(entity.realm);
      if (entity.placementMode === 'nested' && entity.parentHubId) {
        setActiveHubId(entity.parentHubId);
      }
      if (mapCategory !== 'all' && entity.category !== mapCategory) {
        setMapCategory('all');
      }
      issueCameraFlight(getEntityCameraPreset(entity));
    },
    [issueCameraFlight, mapCategory],
  );

  const handleFlyToRealmFromProgress = useCallback(
    (realm: RealmId) => {
      setActiveDrawer(null);
      handleSelectRealm(realm);
    },
    [handleSelectRealm],
  );

  const handleFilterByPackFromProgress = useCallback((packId: ExpansionPackId) => {
    setDrawerFilters({
      searchQuery: '',
      realm: 'all',
      category: 'all',
      pack: packId,
      discovery: 'all',
    });
    setActiveDrawer('index');
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(EMPTY_PROGRESS);
    setSelectedEntityId(null);
    setActiveHubId(null);
    setIsLoreOpen(false);
  }, []);

  const activeHubChildren = activeHubId ? HUB_CHILDREN_MAP[activeHubId] ?? [] : [];
  const activeHubDiscoveredNested = activeHubChildren.filter((c) => discoveredSet.has(c.id)).length;

  const selectedNestedChildren = selectedEntity ? HUB_CHILDREN_MAP[selectedEntity.id] : undefined;
  const selectedParentHub =
    selectedEntity?.parentHubId ? ENTITY_BY_ID[selectedEntity.parentHubId] ?? null : null;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#E6DEC8]">
      {/* Full-Viewport 3D Shan Hai Jing Relief World Map */}
      <main className="h-full w-full" aria-label="3D Shan Hai Jing World Map">
        <ShanHaiScene
          entities={SHAN_HAI_ENTITIES}
          visibleEntityIds={visibleMapEntityIds}
          discoveredIds={discoveredSet}
          favoriteIds={favoriteSet}
          selectedEntityId={selectedEntityId}
          activeHubId={activeHubId}
          hubChildrenMap={HUB_CHILDREN_MAP}
          cameraCommand={cameraCommand}
          showLabels={showLabels}
          paused={isLoreOpen && Boolean(selectedEntity)}
          onSelectEntity={handleSelectEntity}
          onAutoDiveHub={handleAutoDiveHub}
        />
      </main>

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <TopBar
        activeDrawer={activeDrawer}
        favoriteCount={progressSummary.favoriteCount}
        discoveredCount={progressSummary.discoveredCount}
        totalCount={progressSummary.totalCount}
        onSelectAtlas={() => setActiveDrawer(null)}
        onOpenDrawer={(tab) => setActiveDrawer((prev) => (prev === tab ? null : tab))}
        onExploreNext={handleExploreNext}
      />

      {/* Contextual Nested Hub Dive Breadcrumb Bar */}
      {activeHubEntity && (
        <DiveBreadcrumbBar
          activeHub={activeHubEntity}
          nestedCount={activeHubChildren.length}
          discoveredNestedCount={activeHubDiscoveredNested}
          onInspectHub={handleSelectEntity}
          onExitDive={handleExitDive}
        />
      )}

      {/* Collapsible Bottom Control Dock (Zero Center Occlusion) */}
      <ControlDock
        activeRealm={activeRealm}
        activeCategory={mapCategory}
        showLabels={showLabels}
        isCollapsed={dockCollapsed}
        discoveredCount={progressSummary.discoveredCount}
        totalCount={progressSummary.totalCount}
        onSelectRealm={handleSelectRealm}
        onSelectCategory={setMapCategory}
        onToggleLabels={() => setShowLabels((prev) => !prev)}
        onResetCamera={handleResetCamera}
        onToggleCollapse={() => setDockCollapsed((prev) => !prev)}
        onOpenProgress={() => setActiveDrawer('progress')}
      />

      {/* On-Demand Slide-Over Archive Drawer (Index / Personal Library / Progress) */}
      {activeDrawer !== null && (
        <AtlasDrawer
          activeTab={activeDrawer}
          allEntities={SHAN_HAI_ENTITIES}
          filteredEntities={filteredIndexEntities}
          filters={drawerFilters}
          discoveredIds={discoveredSet}
          favoriteIds={favoriteSet}
          notes={progress.notes}
          progress={progressSummary}
          onChangeTab={setActiveDrawer}
          onClose={() => setActiveDrawer(null)}
          onUpdateFilters={(patch) =>
            setDrawerFilters((prev) => ({ ...prev, ...patch }))
          }
          onSelectEntity={(id) => {
            setActiveDrawer(null);
            handleSelectEntity(id);
          }}
          onToggleFavorite={handleToggleFavorite}
          onFlyToRealm={handleFlyToRealmFromProgress}
          onFilterByPack={handleFilterByPackFromProgress}
          onResetProgress={handleResetProgress}
        />
      )}

      {/* Bilingual Pop-Up Lore Entry Modal */}
      {isLoreOpen && selectedEntity && (
        <LoreModal
          entity={selectedEntity}
          isFavorite={favoriteSet.has(selectedEntity.id)}
          personalNote={progress.notes[selectedEntity.id] ?? ''}
          currentIndex={selectedEntityIndex}
          totalEntities={SHAN_HAI_ENTITIES.length}
          nestedChildren={selectedNestedChildren}
          parentHub={selectedParentHub}
          discoveredIds={discoveredSet}
          onClose={() => setIsLoreOpen(false)}
          onToggleFavorite={handleToggleFavorite}
          onSaveNote={handleSaveNote}
          onNavigate={handleNavigateLore}
          onFocusMap={handleFocusOnMap}
          onDiveHub={handleDiveHub}
          onSelectEntity={handleSelectEntity}
        />
      )}
    </div>
  );
}
