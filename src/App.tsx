/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ENTITY_BY_ID,
  HUB_CHILDREN_MAP,
  SHAN_HAI_ENTITIES,
} from './data/expansionRegistry';
import type {
  AtlasFilterState,
  AtlasViewMode,
  CameraViewPreset,
  ClassicFilterValue,
  DrawerTab,
  EntityArchetype,
  ExplorerDayPeriod,
  ExplorerHudSnapshot,
  PersistedProgress,
  RealmId,
  ShanHaiEntity,
} from './types/atlas';
import { getEntityArchetype } from './data/classicTaxonomy';
import {
  computeProgress,
  EMPTY_PROGRESS,
  filterEntities,
  getNextUnchartedEntity,
  loadPersistedProgress,
  markEntityDiscovered,
  resolveVisibleAtlasEntityIds,
  savePersistedProgress,
  toggleEntityFavorite,
  updateEntityNote,
} from './utils/atlasState';
import {
  getEntityCameraPreset,
  getFilteredAtlasCameraPreset,
  getHubDiveCameraPreset,
  getRealmCameraPreset,
  WORLD_OVERVIEW_CAMERA,
} from './world/terrainMath';
import { EXPLORER_SPAWN } from './world/explorerMath';
import {
  evaluateDayNightLighting,
  resolveInitialDayNightPhase,
} from './world/dayNightCycle';
import {
  DEFAULT_BGM_PREFERENCES,
  loadBgmPreferences,
  normalizeBgmPreferences,
  saveBgmPreferences,
  type BgmPreferences,
} from './world/bgmComposition';
import { ShanHaiScene } from './components/ShanHaiScene';
import { TopBar } from './components/TopBar';
import { ControlDock } from './components/ControlDock';
import { DiveBreadcrumbBar } from './components/DiveBreadcrumbBar';
import { AtlasDrawer } from './components/AtlasDrawer';
import { LoreModal } from './components/LoreModal';
import { ExplorerHud } from './components/ExplorerHud';
import { AboutPage } from './components/AboutPage';
import { KunpengLoreModal } from './components/KunpengLoreModal';

const VALID_ENTITY_IDS = new Set(SHAN_HAI_ENTITIES.map((e) => e.id));

export default function App() {
  const [progress, setProgress] = useState<PersistedProgress>(() =>
    loadPersistedProgress(VALID_ENTITY_IDS),
  );
  const [activeRealm, setActiveRealm] = useState<RealmId | 'all'>('all');
  const [mapArchetype, setMapArchetype] = useState<EntityArchetype | 'all'>('all');
  const [showLabels, setShowLabels] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [viewMode, setViewMode] = useState<AtlasViewMode>('atlas');

  const [audioMuted, setAudioMuted] = useState(false);
  const [bgmPrefs, setBgmPrefs] = useState<BgmPreferences>(() => loadBgmPreferences());

  const initialDayNight = useMemo(
    () =>
      evaluateDayNightLighting(
        resolveInitialDayNightPhase(
          typeof window !== 'undefined' ? window.location.search : '',
        ),
      ),
    [],
  );

  const explorerStateRef = useRef<ExplorerHudSnapshot>({
    x: EXPLORER_SPAWN.x,
    z: EXPLORER_SPAWN.z,
    yaw: EXPLORER_SPAWN.yaw,
    cameraYaw: EXPLORER_SPAWN.yaw + Math.PI,
    vehicle: 'foot',
    hitWorldEdge: false,
    nearestEntityId: null,
    nearestDistance: Infinity,
    nearestReveal: 0,
    inspectEntityId: null,
    dayPeriod: initialDayNight.period,
    clockLabel: initialDayNight.clockLabel,
  });

  const [explorerHud, setExplorerHud] = useState<{
    vehicle: 'foot' | 'boat';
    hitWorldEdge: boolean;
    nearestEntityId: string | null;
    inspectEntityId: string | null;
    dayPeriod: ExplorerDayPeriod;
    clockLabel: string;
  }>({
    vehicle: 'foot',
    hitWorldEdge: false,
    nearestEntityId: null,
    inspectEntityId: null,
    dayPeriod: initialDayNight.period,
    clockLabel: initialDayNight.clockLabel,
  });

  const [activeDrawer, setActiveDrawer] = useState<DrawerTab | null>(null);
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [quickInspectEntityId, setQuickInspectEntityId] = useState<string | null>(null);
  const [activeHubId, setActiveHubId] = useState<string | null>(null);
  const [isLoreOpen, setIsLoreOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isKunpengOpen, setIsKunpengOpen] = useState(false);
  const [kunpengStatus, setKunpengStatus] = useState<'dormant' | 'heard' | 'spotted'>('dormant');

  const [drawerFilters, setDrawerFilters] = useState<AtlasFilterState>({
    searchQuery: '',
    realm: 'all',
    archetype: 'all',
    classic: 'all',
    discovery: 'all',
  });

  const [cameraCommand, setCameraCommand] = useState<{
    preset: CameraViewPreset;
    nonce: number;
  }>({
    preset: WORLD_OVERVIEW_CAMERA,
    nonce: 0,
  });

  // Persist progress and BGM preferences to localStorage
  useEffect(() => {
    savePersistedProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveBgmPreferences(bgmPrefs);
  }, [bgmPrefs]);

  const handleToggleBgm = useCallback(() => {
    setBgmPrefs((prev) => {
      const nextEnabled = !prev.enabled;
      const nextVolume =
        nextEnabled && prev.volume <= 0.01 ? DEFAULT_BGM_PREFERENCES.volume : prev.volume;
      return normalizeBgmPreferences({ enabled: nextEnabled, volume: nextVolume });
    });
  }, []);

  const handleChangeBgmVolume = useCallback((volume: number) => {
    setBgmPrefs((prev) =>
      normalizeBgmPreferences({
        enabled: volume > 0.005 ? true : prev.enabled,
        volume,
      }),
    );
  }, []);

  const discoveredSet = useMemo(() => new Set(progress.discoveredIds), [progress.discoveredIds]);
  const favoriteSet = useMemo(() => new Set(progress.favoriteIds), [progress.favoriteIds]);

  const progressSummary = useMemo(
    () => computeProgress(SHAN_HAI_ENTITIES, progress),
    [progress],
  );

  // Filtered entities in the interactive Index drawer
  const filteredIndexEntities = useMemo(
    () => filterEntities(SHAN_HAI_ENTITIES, drawerFilters, progress.discoveredIds),
    [drawerFilters, progress.discoveredIds],
  );

  // Entities visible on the 3D map: tracks Index filters live while in Entity Index,
  // or follows the ControlDock mythic archetype filter otherwise.
  const visibleMapEntityIds = useMemo(
    () =>
      resolveVisibleAtlasEntityIds(
        SHAN_HAI_ENTITIES,
        activeDrawer,
        filteredIndexEntities,
        mapArchetype,
      ),
    [activeDrawer, filteredIndexEntities, mapArchetype],
  );

  useEffect(() => {
    if (activeHubId && !visibleMapEntityIds.has(activeHubId)) {
      setActiveHubId(null);
    }
  }, [activeHubId, visibleMapEntityIds]);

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
        if (isKunpengOpen) {
          setIsKunpengOpen(false);
        } else if (isLoreOpen) {
          setIsLoreOpen(false);
        } else if (isAboutOpen) {
          setIsAboutOpen(false);
        } else if (quickInspectEntityId !== null) {
          setQuickInspectEntityId(null);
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
  }, [isKunpengOpen, isLoreOpen, isAboutOpen, quickInspectEntityId, activeDrawer, activeHubId, handleExitDive]);

  const handleDiscoverEntity = useCallback((entityId: string) => {
    setProgress((prev) => markEntityDiscovered(prev, entityId));
  }, []);

  const handleExplorerDiscreteChange = useCallback((snapshot: ExplorerHudSnapshot) => {
    setExplorerHud({
      vehicle: snapshot.vehicle,
      hitWorldEdge: snapshot.hitWorldEdge,
      nearestEntityId: snapshot.nearestEntityId,
      inspectEntityId: snapshot.inspectEntityId,
      dayPeriod: snapshot.dayPeriod,
      clockLabel: snapshot.clockLabel,
    });
  }, []);

  const handleEnterExplorer = useCallback(() => {
    setActiveDrawer(null);
    setIsLoreOpen(false);
    setIsAboutOpen(false);
    setIsKunpengOpen(false);
    setQuickInspectEntityId(null);
    setActiveHubId(null);
    setViewMode('explorer');
  }, []);

  const handleReturnAtlas = useCallback(() => {
    setActiveDrawer(null);
    setIsAboutOpen(false);
    setIsKunpengOpen(false);
    setQuickInspectEntityId(null);
    setViewMode('atlas');
  }, []);

  const handleToggleAbout = useCallback(() => {
    setActiveDrawer(null);
    setQuickInspectEntityId(null);
    setIsLoreOpen(false);
    setIsKunpengOpen(false);
    setIsAboutOpen((prev) => !prev);
  }, []);

  const handleExplorerQuickInspect = useCallback((entityId: string) => {
    const entity = ENTITY_BY_ID[entityId];
    if (!entity) return;
    setProgress((prev) => markEntityDiscovered(prev, entity.id));
    setSelectedEntityId(entity.id);
    setActiveRealm(entity.realm);
    setQuickInspectEntityId(entity.id);
  }, []);

  const handleOpenFullCard = useCallback(
    (entityId: string) => {
      const entity = ENTITY_BY_ID[entityId];
      if (!entity) return;

      setProgress((prev) => markEntityDiscovered(prev, entity.id));
      setSelectedEntityId(entity.id);
      setActiveRealm(entity.realm);

      if (viewMode === 'atlas') {
        if (entity.placementMode === 'nested' && entity.parentHubId) {
          setActiveHubId(entity.parentHubId);
          if (mapArchetype !== 'all' && getEntityArchetype(entity) !== mapArchetype) {
            setMapArchetype('all');
          }
        } else if ((HUB_CHILDREN_MAP[entity.id]?.length ?? 0) > 0) {
          // Keep hub active if already diving into it, otherwise wait for Dive or Zoom
          setActiveHubId((prev) => (prev === entity.id ? prev : null));
        } else {
          setActiveHubId(null);
        }
        issueCameraFlight(getEntityCameraPreset(entity));
      }

      setIsLoreOpen(true);
    },
    [issueCameraFlight, mapArchetype, viewMode],
  );

  const handleSelectEntity = useCallback(
    (entityId: string) => {
      if (viewMode === 'explorer') {
        handleExplorerQuickInspect(entityId);
        return;
      }
      handleOpenFullCard(entityId);
    },
    [viewMode, handleExplorerQuickInspect, handleOpenFullCard],
  );

  const handleDiveHub = useCallback(
    (hub: ShanHaiEntity) => {
      setViewMode('atlas');
      setQuickInspectEntityId(null);
      setIsLoreOpen(false);
      setActiveDrawer(null);
      setSelectedEntityId(hub.id);
      setActiveRealm(hub.realm);
      setActiveHubId(hub.id);
      setMapArchetype('all');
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
      if (activeDrawer === 'index') {
        setDrawerFilters((prev) => ({ ...prev, realm }));
      }
      issueCameraFlight(getRealmCameraPreset(realm));
    },
    [activeDrawer, issueCameraFlight],
  );

  const handleSelectMapArchetype = useCallback(
    (archetype: EntityArchetype | 'all') => {
      setMapArchetype(archetype);
      if (activeDrawer === 'index') {
        setDrawerFilters((prev) => ({ ...prev, archetype }));
      }
    },
    [activeDrawer],
  );

  const handleResetCamera = useCallback(() => {
    setActiveHubId(null);
    setActiveRealm('all');
    setSelectedEntityId(null);
    if (activeDrawer === 'index') {
      setDrawerFilters((prev) => ({ ...prev, realm: 'all' }));
    }
    issueCameraFlight(WORLD_OVERVIEW_CAMERA);
  }, [activeDrawer, issueCameraFlight]);

  const handleExploreNext = useCallback(() => {
    const next = getNextUnchartedEntity(
      SHAN_HAI_ENTITIES,
      progress.discoveredIds,
      selectedEntityId,
    );
    if (next) {
      if (mapArchetype !== 'all' && getEntityArchetype(next) !== mapArchetype) {
        setMapArchetype('all');
      }
      setActiveDrawer(null);
      setIsAboutOpen(false);
      handleSelectEntity(next.id);
    }
  }, [progress.discoveredIds, selectedEntityId, mapArchetype, handleSelectEntity]);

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
      setViewMode('atlas');
      setQuickInspectEntityId(null);
      setIsLoreOpen(false);
      setActiveDrawer(null);
      setSelectedEntityId(entity.id);
      setActiveRealm(entity.realm);
      if (entity.placementMode === 'nested' && entity.parentHubId) {
        setActiveHubId(entity.parentHubId);
      }
      if (mapArchetype !== 'all' && getEntityArchetype(entity) !== mapArchetype) {
        setMapArchetype('all');
      }
      issueCameraFlight(getEntityCameraPreset(entity));
    },
    [issueCameraFlight, mapArchetype],
  );

  const handleFlyToRealmFromProgress = useCallback(
    (realm: RealmId) => {
      setActiveDrawer(null);
      handleSelectRealm(realm);
    },
    [handleSelectRealm],
  );

  const handleUpdateDrawerFilters = useCallback(
    (patch: Partial<AtlasFilterState>) => {
      const nextFilters: AtlasFilterState = { ...drawerFilters, ...patch };
      setDrawerFilters(nextFilters);

      if (patch.archetype !== undefined) {
        setMapArchetype(patch.archetype);
      }
      if (patch.realm !== undefined) {
        setActiveRealm(patch.realm);
      }

      if (patch.realm !== undefined || patch.classic !== undefined) {
        const nextFiltered = filterEntities(
          SHAN_HAI_ENTITIES,
          nextFilters,
          progress.discoveredIds,
        );
        if (activeHubId && !nextFiltered.some((e) => e.id === activeHubId)) {
          setActiveHubId(null);
        }
        issueCameraFlight(getFilteredAtlasCameraPreset(nextFiltered, nextFilters.realm));
      }
    },
    [activeHubId, drawerFilters, issueCameraFlight, progress.discoveredIds],
  );

  const handleFilterByClassicFromProgress = useCallback(
    (classic: ClassicFilterValue) => {
      const nextFilters: AtlasFilterState = {
        searchQuery: '',
        realm: 'all',
        archetype: 'all',
        classic,
        discovery: 'all',
      };
      setDrawerFilters(nextFilters);
      setActiveRealm('all');
      setMapArchetype('all');
      setActiveHubId(null);
      const nextFiltered = filterEntities(SHAN_HAI_ENTITIES, nextFilters, progress.discoveredIds);
      issueCameraFlight(getFilteredAtlasCameraPreset(nextFiltered, 'all'));
      setActiveDrawer('index');
    },
    [issueCameraFlight, progress.discoveredIds],
  );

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

  const explorerNearestEntity = explorerHud.nearestEntityId
    ? ENTITY_BY_ID[explorerHud.nearestEntityId] ?? null
    : null;
  const explorerInspectEntity = explorerHud.inspectEntityId
    ? ENTITY_BY_ID[explorerHud.inspectEntityId] ?? null
    : null;
  const explorerQuickInspectEntity = quickInspectEntityId
    ? ENTITY_BY_ID[quickInspectEntityId] ?? null
    : null;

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
          viewMode={viewMode}
          explorerStateRef={explorerStateRef}
          audioMuted={audioMuted}
          bgmEnabled={bgmPrefs.enabled}
          bgmVolume={bgmPrefs.volume}
          paused={(isLoreOpen && Boolean(selectedEntity)) || isAboutOpen || isKunpengOpen}
          onSelectEntity={handleSelectEntity}
          onAutoDiveHub={handleAutoDiveHub}
          onDiscoverEntity={handleDiscoverEntity}
          onExplorerDiscreteChange={handleExplorerDiscreteChange}
          onKunpengStatusChange={setKunpengStatus}
        />
      </main>

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <TopBar
        activeDrawer={activeDrawer}
        viewMode={viewMode}
        isAboutOpen={isAboutOpen}
        favoriteCount={progressSummary.favoriteCount}
        discoveredCount={progressSummary.discoveredCount}
        totalCount={progressSummary.totalCount}
        onSelectAtlas={handleReturnAtlas}
        onSelectExplorer={handleEnterExplorer}
        onOpenDrawer={(tab) => {
          setIsAboutOpen(false);
          setActiveDrawer((prev) => (prev === tab ? null : tab));
        }}
        onOpenAbout={handleToggleAbout}
        onExploreNext={handleExploreNext}
      />

      {/* Contextual Nested Hub Dive Breadcrumb Bar (Atlas Mode only) */}
      {viewMode === 'atlas' && activeHubEntity && (
        <DiveBreadcrumbBar
          activeHub={activeHubEntity}
          nestedCount={activeHubChildren.length}
          discoveredNestedCount={activeHubDiscoveredNested}
          onInspectHub={handleSelectEntity}
          onExitDive={handleExitDive}
        />
      )}

      {/* Collapsible Bottom Control Dock (Atlas Mode) */}
      {viewMode === 'atlas' && (
        <ControlDock
          activeRealm={activeRealm}
          activeArchetype={mapArchetype}
          showLabels={showLabels}
          isCollapsed={dockCollapsed}
          discoveredCount={progressSummary.discoveredCount}
          totalCount={progressSummary.totalCount}
          bgmEnabled={bgmPrefs.enabled}
          bgmVolume={bgmPrefs.volume}
          onSelectRealm={handleSelectRealm}
          onSelectArchetype={handleSelectMapArchetype}
          onToggleLabels={() => setShowLabels((prev) => !prev)}
          onResetCamera={handleResetCamera}
          onToggleCollapse={() => setDockCollapsed((prev) => !prev)}
          onOpenProgress={() => setActiveDrawer('progress')}
          onToggleBgm={handleToggleBgm}
          onChangeBgmVolume={handleChangeBgmVolume}
        />
      )}

      {/* Immersive 3rd-Person Explorer Mode HUD & Archival Minimap */}
      {viewMode === 'explorer' && (
        <ExplorerHud
          entities={SHAN_HAI_ENTITIES}
          discoveredIds={discoveredSet}
          explorerStateRef={explorerStateRef}
          nearestEntity={explorerNearestEntity}
          inspectEntity={explorerInspectEntity}
          quickInspectEntity={explorerQuickInspectEntity}
          vehicle={explorerHud.vehicle}
          hitWorldEdge={explorerHud.hitWorldEdge}
          dayPeriod={explorerHud.dayPeriod}
          clockLabel={explorerHud.clockLabel}
          audioMuted={audioMuted}
          bgmEnabled={bgmPrefs.enabled}
          bgmVolume={bgmPrefs.volume}
          kunpengStatus={kunpengStatus}
          onToggleAudio={() => setAudioMuted((prev) => !prev)}
          onToggleBgm={handleToggleBgm}
          onChangeBgmVolume={handleChangeBgmVolume}
          onInspectEntity={handleExplorerQuickInspect}
          onOpenFullCard={handleOpenFullCard}
          onCloseQuickInspect={() => setQuickInspectEntityId(null)}
          onOpenKunpengNote={() => setIsKunpengOpen(true)}
          onExitExplorer={handleReturnAtlas}
        />
      )}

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
          onUpdateFilters={handleUpdateDrawerFilters}
          onSelectEntity={(id) => {
            setActiveDrawer(null);
            handleOpenFullCard(id);
          }}
          onToggleFavorite={handleToggleFavorite}
          onFlyToRealm={handleFlyToRealmFromProgress}
          onFilterByClassic={handleFilterByClassicFromProgress}
          onResetProgress={handleResetProgress}
          onOpenKunpeng={() => {
            setActiveDrawer(null);
            setIsKunpengOpen(true);
          }}
        />
      )}

      {/* Museum Editorial About Broadsheet */}
      {isAboutOpen && (
        <AboutPage
          onReturnAtlas={handleReturnAtlas}
          onEnterExplorer={handleEnterExplorer}
        />
      )}

      {/* Apocryphal Kunpeng Clarification & 3D Monograph Modal */}
      {isKunpengOpen && (
        <KunpengLoreModal
          onClose={() => setIsKunpengOpen(false)}
          onSeekInExplorer={handleEnterExplorer}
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
