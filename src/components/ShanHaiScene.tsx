import { useEffect, useRef, useState } from 'react';
import type { MutableRefObject } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type {
  AtlasViewMode,
  CameraViewPreset,
  ExplorerHudSnapshot,
  ShanHaiEntity,
} from '../types/atlas';
import {
  buildEntityMonument,
  buildInstancedLandscapeProps,
  buildNestedSatellite,
  buildRiverRibbon,
  buildSeaMarker,
  buildShiftingSandsRibbon,
  createMonumentMaterials,
  createProceduralTextures,
  type MonumentHandle,
} from '../world/proceduralAssets';
import {
  getTerrainColor,
  getTerrainHeight,
  WORLD_OVERVIEW_CAMERA,
} from '../world/terrainMath';
import {
  computeCrystalDistanceVisibility,
  computeCrystalRevealTarget,
  createInitialExplorerState,
  CRYSTAL_VISIBLE_MAX_DIST,
  EXPLORER_INSPECT_DIST,
  EXPLORER_SPAWN,
  type ExplorerObstacle,
  getEntityCollisionRadius,
  getExplorerSurfaceY,
  resolveExplorerCameraY,
  stepExplorerState,
  WORLD_EDGE_RADIUS,
} from '../world/explorerMath';
import {
  evaluateDayNightLighting,
  parseDayNightPhaseOverride,
  resolveInitialDayNightPhase,
  syncOrAdvanceDayNightPhase,
} from '../world/dayNightCycle';
import {
  computeWaterAudioLevels,
  DEFAULT_EXPLORER_PITCH,
  MAX_EXPLORER_PITCH,
  MIN_EXPLORER_PITCH,
  stepExplorerPitch,
} from '../world/ambientProximity';
import { createSkyAtmosphere } from '../world/skyAtmosphere';
import {
  advanceFootprintSteps,
  createFootprintStepTracker,
  createFootprintTrail,
} from '../world/footprintTrail';
import { createExplorerAudioEngine } from '../world/explorerAudio';
import { createBgmEngine } from '../world/bgmEngine';
import { buildTravelerAndBoat } from '../world/travelerModel';
import { buildKunpengModel } from '../world/models/kunpengModel';
import {
  computeKunpengAudioSpatial,
  createInitialKunpengState,
  isKunpengSpottedInView,
  parseKunpengOverride,
  stepKunpengState,
} from '../world/kunpengLogic';

interface CameraCommand {
  preset: CameraViewPreset;
  nonce: number;
}

interface ShanHaiSceneProps {
  entities: readonly ShanHaiEntity[];
  visibleEntityIds: ReadonlySet<string>;
  discoveredIds: ReadonlySet<string>;
  favoriteIds: ReadonlySet<string>;
  selectedEntityId: string | null;
  activeHubId: string | null;
  hubChildrenMap: Readonly<Record<string, readonly ShanHaiEntity[]>>;
  cameraCommand: CameraCommand;
  showLabels: boolean;
  viewMode: AtlasViewMode;
  explorerStateRef: MutableRefObject<ExplorerHudSnapshot>;
  audioMuted?: boolean;
  bgmEnabled?: boolean;
  bgmVolume?: number;
  paused?: boolean;
  onSelectEntity: (entityId: string) => void;
  onAutoDiveHub: (hubId: string | null) => void;
  onDiscoverEntity?: (entityId: string) => void;
  onExplorerDiscreteChange?: (snapshot: ExplorerHudSnapshot) => void;
  onKunpengStatusChange?: (status: 'dormant' | 'heard' | 'spotted') => void;
}

// Module-level scratch vectors to prevent GC allocations inside render ticks
const _projVec = new THREE.Vector3();
const _panForward = new THREE.Vector3();
const _panRight = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);
const _expCamDesired = new THREE.Vector3();
const _expLookDesired = new THREE.Vector3();
const _expLookCurrent = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function ShanHaiScene({
  entities,
  visibleEntityIds,
  discoveredIds,
  favoriteIds,
  selectedEntityId,
  activeHubId,
  hubChildrenMap,
  cameraCommand,
  showLabels,
  viewMode,
  explorerStateRef,
  audioMuted = false,
  bgmEnabled = true,
  bgmVolume = 0.55,
  paused = false,
  onSelectEntity,
  onAutoDiveHub,
  onDiscoverEntity,
  onExplorerDiscreteChange,
  onKunpengStatusChange,
}: ShanHaiSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [webglFailed, setWebglFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  // Store reactive callbacks & state in refs so WebGL mounts once and never resets
  const onSelectRef = useRef(onSelectEntity);
  onSelectRef.current = onSelectEntity;

  const onAutoDiveHubRef = useRef(onAutoDiveHub);
  onAutoDiveHubRef.current = onAutoDiveHub;

  const onDiscoverRef = useRef(onDiscoverEntity);
  onDiscoverRef.current = onDiscoverEntity;

  const onExplorerDiscreteRef = useRef(onExplorerDiscreteChange);
  onExplorerDiscreteRef.current = onExplorerDiscreteChange;

  const onKunpengStatusRef = useRef(onKunpengStatusChange);
  onKunpengStatusRef.current = onKunpengStatusChange;

  const stateRef = useRef({
    visibleEntityIds,
    discoveredIds,
    favoriteIds,
    selectedEntityId,
    activeHubId,
    showLabels,
    viewMode,
    audioMuted,
    bgmEnabled,
    bgmVolume,
    paused,
  });
  stateRef.current = {
    visibleEntityIds,
    discoveredIds,
    favoriteIds,
    selectedEntityId,
    activeHubId,
    showLabels,
    viewMode,
    audioMuted,
    bgmEnabled,
    bgmVolume,
    paused,
  };

  const sceneApiRef = useRef<{
    syncEntityVisuals: () => void;
    flyTo: (preset: CameraViewPreset) => void;
    setViewMode: (nextMode: AtlasViewMode) => void;
    requestRender: () => void;
  } | null>(null);

  // Mount Three.js scene ONCE
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const horizonHex = 0xdbe8e6;
    scene.background = new THREE.Color(horizonHex);
    scene.fog = new THREE.FogExp2(horizonHex, 0.00145);

    // Studio environment reflection for bronze, gold, and jade PBR fidelity
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.45;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.5, 960);
    camera.position.set(...WORLD_OVERVIEW_CAMERA.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...WORLD_OVERVIEW_CAMERA.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.minDistance = 5.2;
    controls.maxDistance = 390;
    controls.maxPolarAngle = Math.PI * 0.455;
    controls.minPolarAngle = 0.24;
    controls.screenSpacePanning = false;
    controls.update();

    // Balanced warm/cool three-point landscape lighting rig
    const hemiLight = new THREE.HemisphereLight(0xd9ece9, 0x5e7060, 0.72);
    scene.add(hemiLight);

    const sunKey = new THREE.DirectionalLight(0xfffaf0, 1.55);
    sunKey.position.set(58, 76, 46);
    sunKey.castShadow = !isSoftwareGl;
    sunKey.shadow.mapSize.set(1024, 1024);
    sunKey.shadow.camera.left = -170;
    sunKey.shadow.camera.right = 170;
    sunKey.shadow.camera.top = 170;
    sunKey.shadow.camera.bottom = -170;
    sunKey.shadow.camera.near = 10;
    sunKey.shadow.camera.far = 420;
    sunKey.shadow.bias = -0.0005;
    sunKey.shadow.normalBias = 0.025;
    scene.add(sunKey);

    const coolRim = new THREE.DirectionalLight(0x88b4bf, 0.52);
    coolRim.position.set(-54, 30, -44);
    scene.add(coolRim);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const textures = createProceduralTextures(maxAnisotropy);
    const monumentMaterials = createMonumentMaterials(textures.contactShadow, maxAnisotropy);

    // 1. Sculpted 3D Blue-and-Green Relief Terrain Mesh (Inner Continent + Inland Seas + Beyond-Sea Islands)
    const terrainSize = 348;
    const terrainSegs = 384;
    const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, terrainSegs, terrainSegs);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      const vh = getTerrainHeight(vx, vz);
      posAttr.setY(i, vh);
      const [r, g, b] = getTerrainColor(vx, vz, vh);
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.84,
      metalness: 0.04,
      bumpMap: textures.terrainBump,
      bumpScale: 0.16,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.receiveShadow = true;
    terrainMesh.castShadow = !isSoftwareGl;
    scene.add(terrainMesh);

    // 2. Flowing Four Seas & Inland Seas (Si Hai + Neihai) Mineral Turquoise-Azurite Water Plane
    const seaGeo = new THREE.PlaneGeometry(1100, 1100, 1, 1);
    seaGeo.rotateX(-Math.PI / 2);
    const seaMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.waterColor,
      roughness: 0.46,
      metalness: 0.04,
      envMapIntensity: 0.0,
      bumpMap: textures.waterBump,
      bumpScale: 0.08,
    });
    const seaMesh = new THREE.Mesh(seaGeo, seaMat);
    seaMesh.position.y = 0.0;
    seaMesh.receiveShadow = true;
    scene.add(seaMesh);

    // 3. Concentric Four Seas & Outer Wilderness Cartographic Compass Rose Decal
    const compassGeo = new THREE.PlaneGeometry(336, 336, 1, 1);
    compassGeo.rotateX(-Math.PI / 2);
    const compassMat = new THREE.MeshBasicMaterial({
      map: textures.compassRing,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const compassMesh = new THREE.Mesh(compassGeo, compassMat);
    compassMesh.position.y = 0.05;
    scene.add(compassMesh);

    // 4. Delicate Gilded Meridian Arcs Connecting Central Realm to Cardinal Realms
    const meridianGroup = new THREE.Group();
    const meridianMat = new THREE.MeshBasicMaterial({
      color: 0xc9ab68,
      transparent: true,
      opacity: 0.24,
    });
    const meridianTargets: Array<[number, number]> = [
      [-30, -3],
      [0, 26],
      [120, -4],
      [-2, -28],
    ];
    const meridianGeos: THREE.BufferGeometry[] = [];
    for (const [tx, tz] of meridianTargets) {
      const midX = tx * 0.5;
      const midZ = tz * 0.5;
      const startY = Math.max(0.5, getTerrainHeight(0, 0)) + 0.5;
      const endY = Math.max(0.5, getTerrainHeight(tx, tz)) + 0.6;
      const midY = Math.max(startY, endY) + 7.2;
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, startY, 0),
        new THREE.Vector3(midX, midY, midZ),
        new THREE.Vector3(tx, endY, tz),
      );
      const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.06, 6, false);
      meridianGeos.push(tubeGeo);
      meridianGroup.add(new THREE.Mesh(tubeGeo, meridianMat));
    }
    scene.add(meridianGroup);

    // 5. Classical Silk-Ink Drifting Mist Clouds around Mountain Shoulders & Outer Islands
    const cloudGroup = new THREE.Group();
    const cloudMat = new THREE.MeshBasicMaterial({
      map: textures.cloudPuff,
      transparent: true,
      depthWrite: false,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });
    const cloudGeo = new THREE.PlaneGeometry(16, 8);
    const cloudSpecs: Array<[number, number, number, number]> = [
      [-24, 8.6, 8, 1.1],
      [-112.2, 10.6, -41.7, 1.45],
      [-8, 10.4, -34, 1.4],
      [16, 8.4, -28, 1.1],
      [113.8, 7.6, -13.2, 1.4],
      [128.7, 6.8, 40.4, 1.3],
      [6, 7.6, 32, 1.25],
      [20.7, 7.0, 121.6, 1.35],
      [-5.2, 9.8, -118.0, 1.45],
      [147.0, 8.0, 8.6, 1.25],
    ];
    for (const [cx, cy, cz, cs] of cloudSpecs) {
      const m = new THREE.Mesh(cloudGeo, cloudMat);
      m.position.set(cx, cy, cz);
      m.rotation.x = -Math.PI / 2;
      m.scale.setScalar(cs);
      cloudGroup.add(m);
    }
    scene.add(cloudGroup);

    // 6. Instanced Classical Pine Groves & Boulders (keeping clear of monuments, waterways, and Explorer spawn)
    const landscapeClearTargets = [
      ...entities.filter((e) => e.placementMode === 'world'),
      { coordinates: { x: EXPLORER_SPAWN.x, z: EXPLORER_SPAWN.z } } as ShanHaiEntity,
    ];
    const landscapeProps = buildInstancedLandscapeProps(
      landscapeClearTargets,
      !isSoftwareGl,
    );
    scene.add(landscapeProps.group);

    // 6b. Animated Shifting Sands (流沙) Flowing Golden Desert Stream issuing from Mount Zhong past Kunlun
    const shiftingSandsRibbon = buildShiftingSandsRibbon(textures);
    scene.add(shiftingSandsRibbon.mesh);

    // 7. Build all 3D atlas layers: world monuments, 3D rivers, Four Seas medallions, and nested satellites
    const entityMap = new Map<string, ShanHaiEntity>(entities.map((e) => [e.id, e]));
    const hubEntities: ShanHaiEntity[] = entities.filter(
      (e) => (hubChildrenMap[e.id]?.length ?? 0) > 0,
    );
    const hubIdSet = new Set(hubEntities.map((h) => h.id));

    const monuments: MonumentHandle[] = [];
    const hitProxies: THREE.Mesh[] = [];
    const nestedHandles: MonumentHandle[] = [];

    for (const entity of entities) {
      let handle: MonumentHandle;
      if (entity.placementMode === 'waterway') {
        handle = buildRiverRibbon(entity, monumentMaterials, textures);
      } else if (entity.placementMode === 'sea') {
        handle = buildSeaMarker(entity, monumentMaterials, !isSoftwareGl);
      } else if (entity.placementMode === 'nested' && entity.parentHubId) {
        const parentHub = entityMap.get(entity.parentHubId);
        if (!parentHub) continue;
        handle = buildNestedSatellite(entity, parentHub, monumentMaterials, !isSoftwareGl);
        if (handle.tetherMesh) {
          scene.add(handle.tetherMesh);
        }
        nestedHandles.push(handle);
      } else {
        handle = buildEntityMonument(
          entity,
          monumentMaterials,
          !isSoftwareGl,
          hubIdSet.has(entity.id),
        );
      }
      scene.add(handle.root);
      monuments.push(handle);
      hitProxies.push(handle.hitProxy);
    }

    // Precomputed horizontal collision obstacles for all 3D monuments (nested filtered dynamically by bloom)
    const monumentObstacles: Array<{ handle: MonumentHandle; obstacle: ExplorerObstacle }> =
      monuments.map((handle) => {
        const entity = entityMap.get(handle.entityId);
        return {
          handle,
          obstacle: {
            id: handle.entityId,
            x: handle.worldPos.x,
            z: handle.worldPos.z,
            radius: getEntityCollisionRadius(
              handle.placementMode,
              hubIdSet.has(handle.entityId),
              handle.entityId,
              entity?.category,
            ),
          },
        };
      });
    const activeObstacles: ExplorerObstacle[] = [];

    // 8. Explorer Mode 3rd-person Traveler + automatic Boat rig, lantern glow, fading footprints, sky & audio
    const travelerRig = buildTravelerAndBoat(monumentMaterials, !isSoftwareGl);
    travelerRig.root.visible = false;
    const travelerLanternLight = new THREE.PointLight(0xffb454, 0, 14, 1.8);
    travelerLanternLight.position.set(0.22, 1.95, 0.28);
    travelerRig.root.add(travelerLanternLight);
    scene.add(travelerRig.root);

    const skyAtmosphere = createSkyAtmosphere(textures.cloudPuff);
    scene.add(skyAtmosphere.root);

    const footprintTrail = createFootprintTrail();
    scene.add(footprintTrail.group);

    const explorerAudio = createExplorerAudioEngine();
    const bgmEngine = createBgmEngine();

    const dayNightSearch = typeof window !== 'undefined' ? window.location.search : '';
    const hasKunpengOverride = parseKunpengOverride(dayNightSearch);
    let kunpengState = createInitialKunpengState(hasKunpengOverride);
    const kunpengModel = buildKunpengModel(!isSoftwareGl);
    scene.add(kunpengModel.root);
    let lastKunpengHudStatus: 'dormant' | 'heard' | 'spotted' = 'dormant';

    const setDatasetIfChanged = (
      el: HTMLElement | null | undefined,
      key: string,
      value: string,
    ) => {
      if (el && el.dataset[key] !== value) {
        el.dataset[key] = value;
      }
    };

    let lastBgmX = NaN;
    let lastBgmZ = NaN;
    let lastBgmEnabled: boolean | null = null;
    let lastBgmVolume = -1;
    let lastBgmPaused: boolean | null = null;

    const syncBgm = (posX: number, posZ: number, force = false) => {
      const { bgmEnabled: en, bgmVolume: vol, paused: ps } = stateRef.current;
      const moved =
        !Number.isFinite(lastBgmX) ||
        Math.hypot(posX - lastBgmX, posZ - lastBgmZ) > 0.15;
      if (
        !force &&
        !moved &&
        en === lastBgmEnabled &&
        Math.abs(vol - lastBgmVolume) < 0.002 &&
        ps === lastBgmPaused
      ) {
        return;
      }
      lastBgmX = posX;
      lastBgmZ = posZ;
      lastBgmEnabled = en;
      lastBgmVolume = vol;
      lastBgmPaused = ps;

      const snap = bgmEngine.update({
        x: posX,
        z: posZ,
        enabled: en,
        volume: vol,
        paused: ps,
      });
      const vp = container?.parentElement;
      setDatasetIfChanged(vp, 'bgmRegion', snap.region);
      setDatasetIfChanged(vp, 'bgmExoticness', snap.exoticness.toFixed(2));
      setDatasetIfChanged(vp, 'bgmActive', snap.isPlaying ? 'true' : 'false');
    };

    const edgeBarrierGeo = new THREE.CylinderGeometry(
      WORLD_EDGE_RADIUS + 0.5,
      WORLD_EDGE_RADIUS + 0.5,
      5.4,
      72,
      1,
      true,
    );
    const edgeBarrierMat = new THREE.MeshBasicMaterial({
      color: 0xe6cf93,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const edgeBarrierMesh = new THREE.Mesh(edgeBarrierGeo, edgeBarrierMat);
    edgeBarrierMesh.position.y = 2.6;
    edgeBarrierMesh.visible = false;
    scene.add(edgeBarrierMesh);

    // Explorer Mode simulation, 1-hour day/night clock & 3rd-person follow camera state
    let explorerSim = createInitialExplorerState();
    let explorerCamYaw = EXPLORER_SPAWN.yaw + Math.PI;
    let explorerCamPitch = DEFAULT_EXPLORER_PITCH;
    let explorerCamDist = 6.2;
    let explorerCamInitialized = false;
    let isExplorerLooking = false;
    let lastLookPointer = { x: 0, y: 0 };
    let lastDiscreteKey = '';
    let lastStepIndex = Math.floor(explorerSim.walkPhase / Math.PI);
    let footprintTracker = createFootprintStepTracker();
    const hasTimeOverride = parseDayNightPhaseOverride(dayNightSearch) !== null;
    let dayNightPhase = resolveInitialDayNightPhase(dayNightSearch);
    const autoDiscoveredInSession = new Set<string>();

    // Camera transition state (smooth exponential damping)
    let activeFlight: {
      targetPos: THREE.Vector3;
      targetLook: THREE.Vector3;
    } | null = null;

    // Keyboard navigation state
    const pressedKeys = new Set<string>();

    // On-demand render scheduler with afterDraw() pacing on software WebGL
    // and smooth 30 FPS idle / vsync-capped active cadence on hardware GPUs
    const EXPLORER_VIEW_DISTANCE = 136;
    const EXPLORER_VIEW_DIST_SQ = EXPLORER_VIEW_DISTANCE * EXPLORER_VIEW_DISTANCE;
    let frameId = 0;
    let idleTimerId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let wasActiveMotion = false;
    let lastRenderedAtMs = 0;
    let disposed = false;
    let lastTickMs = performance.now();
    let animTime = 0;
    let shadowDirty = true;
    let lastShadowSunX = NaN;
    let lastShadowSunY = NaN;
    let lastShadowSunZ = NaN;
    let lastTravelerShadowMs = 0;
    let labelsDirty = true;
    let lastLabelSig = '';

    const applyAtmosphereToScene = (
      atmo: ReturnType<typeof evaluateDayNightLighting>,
      dtSec: number,
      timeSec: number,
      showHighClouds: boolean,
    ) => {
      skyAtmosphere.update(atmo, dtSec, timeSec, showHighClouds);

      (scene.background as THREE.Color).setRGB(
        atmo.skyHorizon.r,
        atmo.skyHorizon.g,
        atmo.skyHorizon.b,
      );
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setRGB(atmo.fogColor.r, atmo.fogColor.g, atmo.fogColor.b);
        scene.fog.density = showHighClouds ? 0.0112 : 0.00145;
      }

      // Position key directional light along sun by day and moon by night
      const useSun = atmo.dayFactor >= 0.35;
      const dir = useSun ? atmo.sunDir : atmo.moonDir;
      const sx = dir[0] * 125;
      const sy = Math.max(22, dir[1] * 125);
      const sz = dir[2] * 125;
      sunKey.position.set(sx, sy, sz);
      if (
        !Number.isFinite(lastShadowSunX) ||
        Math.hypot(sx - lastShadowSunX, sy - lastShadowSunY, sz - lastShadowSunZ) > 0.35
      ) {
        lastShadowSunX = sx;
        lastShadowSunY = sy;
        lastShadowSunZ = sz;
        shadowDirty = true;
      }
      sunKey.color.setRGB(atmo.keyLightColor.r, atmo.keyLightColor.g, atmo.keyLightColor.b);
      sunKey.intensity = atmo.keyLightIntensity;

      hemiLight.color.setRGB(atmo.hemiSkyColor.r, atmo.hemiSkyColor.g, atmo.hemiSkyColor.b);
      hemiLight.groundColor.setRGB(
        atmo.hemiGroundColor.r,
        atmo.hemiGroundColor.g,
        atmo.hemiGroundColor.b,
      );
      hemiLight.intensity = atmo.hemiIntensity;

      coolRim.color.setRGB(atmo.rimLightColor.r, atmo.rimLightColor.g, atmo.rimLightColor.b);
      coolRim.intensity = atmo.rimLightIntensity;
      scene.environmentIntensity = atmo.envIntensity;

      cloudMat.color.setRGB(atmo.cloudTint.r, atmo.cloudTint.g, atmo.cloudTint.b);
      travelerLanternLight.intensity = showHighClouds ? atmo.lanternIntensity : 0;
    };

    const syncExplorerDataset = (
      nearestId: string | null,
      nearestDist: number,
      nearestReveal: number,
      inspectId: string | null,
      atmo: ReturnType<typeof evaluateDayNightLighting>,
      seaAudio: number,
      riverAudio: number,
      visibleCrystals: number,
    ) => {
      const snapshot: ExplorerHudSnapshot = {
        x: explorerSim.x,
        z: explorerSim.z,
        yaw: explorerSim.yaw,
        cameraYaw: explorerCamYaw,
        vehicle: explorerSim.vehicle,
        hitWorldEdge: explorerSim.hitWorldEdge,
        nearestEntityId: nearestId,
        nearestDistance: nearestDist,
        nearestReveal,
        inspectEntityId: inspectId,
        dayPeriod: atmo.period,
        clockLabel: atmo.clockLabel,
      };
      explorerStateRef.current = snapshot;

      const viewportEl = container?.parentElement;
      if (viewportEl) {
        setDatasetIfChanged(viewportEl, 'travelerX', explorerSim.x.toFixed(2));
        setDatasetIfChanged(viewportEl, 'travelerZ', explorerSim.z.toFixed(2));
        setDatasetIfChanged(viewportEl, 'travelerYaw', explorerSim.yaw.toFixed(3));
        setDatasetIfChanged(viewportEl, 'cameraPitch', explorerCamPitch.toFixed(3));
        setDatasetIfChanged(viewportEl, 'travelerVehicle', explorerSim.vehicle);
        setDatasetIfChanged(viewportEl, 'worldEdge', explorerSim.hitWorldEdge ? 'true' : 'false');
        setDatasetIfChanged(viewportEl, 'collidingEntity', explorerSim.collidedObstacleId ?? '');
        setDatasetIfChanged(viewportEl, 'nearestEntity', nearestId ?? '');
        setDatasetIfChanged(viewportEl, 'nearestReveal', nearestReveal.toFixed(2));
        setDatasetIfChanged(viewportEl, 'dayPeriod', atmo.period);
        setDatasetIfChanged(viewportEl, 'timePhase', atmo.phase.toFixed(4));
        setDatasetIfChanged(viewportEl, 'activeFootprints', String(footprintTrail.activeCount));
        setDatasetIfChanged(viewportEl, 'visibleCrystals', String(visibleCrystals));
        setDatasetIfChanged(viewportEl, 'cloudDrift', skyAtmosphere.driftPhase.toFixed(2));
        setDatasetIfChanged(
          viewportEl,
          'skyRotation',
          skyAtmosphere.celestialRotationRad.toFixed(4),
        );
        setDatasetIfChanged(viewportEl, 'seaAudio', seaAudio.toFixed(2));
        setDatasetIfChanged(viewportEl, 'riverAudio', riverAudio.toFixed(2));
        setDatasetIfChanged(viewportEl, 'lastWildlife', explorerAudio.lastWildlifeEvent);
      }

      const discreteKey = `${explorerSim.vehicle}|${explorerSim.hitWorldEdge}|${nearestId ?? ''}|${inspectId ?? ''}|${atmo.period}|${atmo.clockLabel}`;
      if (discreteKey !== lastDiscreteKey) {
        lastDiscreteKey = discreteKey;
        onExplorerDiscreteRef.current?.(snapshot);
      }
    };

    const applyMonumentMorphVisual = (
      m: MonumentHandle,
      t: number,
      timeSec: number,
      dist: number,
    ) => {
      const clamped = Math.max(0, Math.min(1, t));
      const eased = clamped * clamped * (3 - 2 * clamped);
      const showModel = eased > 0.025;
      m.modelGroup.visible = showModel;
      // Hide floating Atlas beacon diamonds in Explorer Mode so revealed models appear pure
      m.beaconMesh.visible = false;
      if (showModel) {
        m.modelGroup.scale.setScalar(Math.max(0.001, eased));
      }

      const distVis = computeCrystalDistanceVisibility(dist);
      const showCrystal = eased < 0.96 && distVis > 0.01;
      m.crystalGroup.visible = showCrystal;
      if (showCrystal) {
        const crystalScale = Math.max(0.001, (1 - eased) * distVis);
        m.crystalGroup.scale.setScalar(crystalScale);
        const phase = (m.worldPos.x * 0.17 + m.worldPos.z * 0.13) % (Math.PI * 2);
        const baseCrystalY = m.placementMode === 'waterway' ? m.baseY + 1.85 : m.placementMode === 'nested' ? 1.65 : 2.05;
        m.crystalGroup.position.y = baseCrystalY + Math.sin(timeSec * 2.4 + phase) * 0.24 + eased * 0.95;
        m.crystalGroup.rotation.y = timeSec * (1.2 + eased * 4.2) + phase;
      }
      if (!showModel && !showCrystal) {
        if (m.placementMode !== 'waterway') {
          m.root.visible = false;
        }
        m.hitProxy.visible = false;
      }
    };

    const updateProjectedLabels = () => {
      const {
        visibleEntityIds: vis,
        showLabels: labelsOn,
        selectedEntityId: selId,
        activeHubId: curHubId,
        favoriteIds: favIds,
        discoveredIds: discIds,
        viewMode: mode,
      } = stateRef.current;

      // In Explorer Mode, suppress all floating landmark headers so distant spots appear purely as crystals
      if (mode === 'explorer') {
        for (const m of monuments) {
          const el = labelRefs.current[m.entityId];
          if (!el) continue;
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
        }
        return;
      }

      const w = renderer.domElement.clientWidth || window.innerWidth;
      const h = renderer.domElement.clientHeight || window.innerHeight;
      const labelSig = `${w}x${h}|${labelsOn}|${mode}|${curHubId ?? ''}|${selId ?? ''}|${vis.size}|${discIds.size}|${favIds.size}|${camera.position.x.toFixed(3)},${camera.position.y.toFixed(3)},${camera.position.z.toFixed(3)}|${controls.target.x.toFixed(3)},${controls.target.y.toFixed(3)},${controls.target.z.toFixed(3)}`;
      if (!labelsDirty && labelSig === lastLabelSig) {
        return;
      }
      lastLabelSig = labelSig;
      labelsDirty = false;

      const camDist = camera.position.distanceTo(controls.target);

      const candidates: Array<{
        m: MonumentHandle;
        el: HTMLButtonElement;
        sx: number;
        sy: number;
        priority: number;
      }> = [];

      const effectiveHubId = curHubId !== null && vis.has(curHubId) ? curHubId : null;

      for (const m of monuments) {
        const el = labelRefs.current[m.entityId];
        if (!el) continue;

        const isNested = m.placementMode === 'nested';
        const isOrphanedNestedVisible =
          isNested &&
          vis.has(m.entityId) &&
          m.parentHubId !== undefined &&
          !vis.has(m.parentHubId);
        const isNestedVisible =
          isNested &&
          vis.has(m.entityId) &&
          ((effectiveHubId !== null && m.parentHubId === effectiveHubId) ||
            isOrphanedNestedVisible) &&
          m.bloomScale > 0.25;

        if (!labelsOn || !vis.has(m.entityId) || (isNested && !isNestedVisible)) {
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
          continue;
        }

        _projVec.copy(m.labelAnchor);
        _projVec.project(camera);

        const inFront = _projVec.z >= -1 && _projVec.z <= 1;
        const sx = (_projVec.x * 0.5 + 0.5) * w;
        const sy = (-_projVec.y * 0.5 + 0.5) * h;
        const marginX = m.placementMode === 'sea' ? 28 : 48;
        const marginTop = m.placementMode === 'sea' ? 76 : 96;
        const marginBottom = m.placementMode === 'sea' ? 92 : 114;
        const inViewport = sx > marginX && sx < w - marginX && sy > marginTop && sy < h - marginBottom;

        if (!inFront || !inViewport) {
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
          continue;
        }

        let priority = 0;
        if (m.entityId === selId) priority += 1200;
        if (isNested) priority += 650;
        if (effectiveHubId && m.entityId === effectiveHubId) priority += 550;
        if (m.placementMode === 'sea') priority += 180;
        if (m.placementMode === 'waterway') priority += 140;
        if (hubIdSet.has(m.entityId)) priority += 120;
        if (favIds.has(m.entityId)) priority += 160;
        if (discIds.has(m.entityId)) priority += 40;
        priority += (1 - _projVec.z) * 20;

        candidates.push({ m, el, sx, sy, priority });
      }

      candidates.sort((a, b) => b.priority - a.priority);

      const padX = effectiveHubId
        ? 58
        : camDist > 130
          ? 168
          : camDist > 72
            ? 116
            : camDist > 42
              ? 82
              : 54;
      const padY = effectiveHubId ? 22 : camDist > 130 ? 34 : camDist > 72 ? 30 : camDist > 42 ? 25 : 20;
      const placed: Array<{ sx: number; sy: number }> = [];

      for (const c of candidates) {
        let collides = false;
        for (let i = 0; i < placed.length; i++) {
          if (Math.abs(c.sx - placed[i].sx) < padX && Math.abs(c.sy - placed[i].sy) < padY) {
            collides = true;
            break;
          }
        }

        const forceShow =
          c.m.entityId === selId ||
          (effectiveHubId !== null && c.m.placementMode === 'nested');
        if (!collides || forceShow) {
          placed.push({ sx: c.sx, sy: c.sy });
          c.el.style.transform = `translate3d(${c.sx.toFixed(1)}px, ${c.sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
          c.el.style.opacity = '1';
          c.el.style.visibility = 'visible';
          c.el.style.pointerEvents = 'auto';
        } else {
          c.el.style.opacity = '0';
          c.el.style.visibility = 'hidden';
          c.el.style.pointerEvents = 'none';
        }
      }
    };

    const syncEntityVisuals = () => {
      const {
        visibleEntityIds: vis,
        discoveredIds: disc,
        favoriteIds: fav,
        selectedEntityId: sel,
        activeHubId: curHubId,
        viewMode: mode,
      } = stateRef.current;

      for (const m of monuments) {
        const isNested = m.placementMode === 'nested';
        const isBaseVisible = vis.has(m.entityId);
        const isDiscovered = disc.has(m.entityId);
        const isFav = fav.has(m.entityId);
        const isSelected = sel === m.entityId;
        const isActiveHub = curHubId === m.entityId;

        if (mode !== 'explorer') {
          if (m.placementMode === 'waterway') {
            // Rivers & Weak River Cloud Sea always render in the world; filters & label toggles
            // control only their floating labels, waystone markers, and clickable proxies.
            m.root.visible = true;
            m.modelGroup.visible = isBaseVisible;
            m.hitProxy.visible = isBaseVisible;
          } else if (!isNested) {
            m.root.visible = isBaseVisible;
            m.hitProxy.visible = isBaseVisible;
          }
        } else if (m.placementMode === 'waterway') {
          m.root.visible = true;
        }

        const ringMat = m.ringMesh.material as THREE.MeshStandardMaterial;
        const beaconMat = m.beaconMesh.material as THREE.MeshStandardMaterial;

        if (isSelected || isActiveHub) {
          ringMat.color.setHex(0xa62b22);
          ringMat.emissive.setHex(0x6e1a14);
          ringMat.emissiveIntensity = 0.45;
          beaconMat.emissiveIntensity = 0.65;
          m.ringMesh.scale.setScalar(1.2);
          m.beaconMesh.scale.setScalar(1.28);
        } else if (isFav) {
          ringMat.color.setHex(0xa62b22);
          ringMat.emissive.setHex(0x3a0d0a);
          ringMat.emissiveIntensity = 0.22;
          beaconMat.emissiveIntensity = 0.36;
          m.ringMesh.scale.setScalar(1.08);
          m.beaconMesh.scale.setScalar(1.1);
        } else if (isDiscovered) {
          ringMat.color.setHex(0xd4a448);
          ringMat.emissive.setHex(0x4b360f);
          ringMat.emissiveIntensity = 0.2;
          beaconMat.emissiveIntensity = 0.26;
          m.ringMesh.scale.setScalar(1.0);
          m.beaconMesh.scale.setScalar(1.0);
        } else {
          ringMat.color.setHex(m.placementMode === 'sea' ? 0xc59a45 : 0x7c715f);
          ringMat.emissive.setHex(0x000000);
          ringMat.emissiveIntensity = 0;
          beaconMat.emissiveIntensity = m.placementMode === 'sea' ? 0.2 : 0.08;
          m.ringMesh.scale.setScalar(0.96);
          m.beaconMesh.scale.setScalar(0.92);
        }

        if (m.hubHaloMesh) {
          const haloMat = m.hubHaloMesh.material as THREE.MeshStandardMaterial;
          if (isActiveHub) {
            haloMat.color.setHex(0xe5b85c);
            haloMat.emissive.setHex(0xa62b22);
            haloMat.emissiveIntensity = 0.42;
            m.hubHaloMesh.scale.setScalar(1.16);
          } else {
            haloMat.color.setHex(0xc59a45);
            haloMat.emissive.setHex(0x5c4110);
            haloMat.emissiveIntensity = 0.14;
            m.hubHaloMesh.scale.setScalar(1.0);
          }
        }

        if (m.riverMesh) {
          const riverMat = m.riverMesh.material as THREE.MeshStandardMaterial;
          riverMat.emissiveIntensity = isSelected ? 0.28 : isDiscovered ? 0.1 : 0.04;
        }
      }
      labelsDirty = true;
      shadowDirty = true;
      requestRender();
    };

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function scheduleIdleRender(delayMs: number) {
      if (disposed || renderBusy || idleTimerId) return;
      idleTimerId = window.setTimeout(() => {
        idleTimerId = 0;
        requestRender();
      }, delayMs);
    }

    function requestRender() {
      if (disposed) return;
      if (idleTimerId) {
        window.clearTimeout(idleTimerId);
        idleTimerId = 0;
      }
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(runFrame);
    }
    const runFrame = (now: number) => {
      if (disposed) return;
      if (
        !isSoftwareGl &&
        wasActiveMotion &&
        !renderDirty &&
        lastRenderedAtMs > 0 &&
        now - lastRenderedAtMs < 13.2
      ) {
        frameId = requestAnimationFrame(runFrame);
        return;
      }
      lastRenderedAtMs = now;
      renderDirty = false;
      const rawElapsed = Math.min(0.45, Math.max(0.004, (now - lastTickMs) / 1000));
      const dt = Math.min(0.06, rawElapsed);
      lastTickMs = now;

      let needsMoreFrames = false;
        const isExplorerMode = stateRef.current.viewMode === 'explorer';
        const flowStep = isSoftwareGl ? Math.max(dt, 0.07) : dt;

        if (isExplorerMode) {
          // ===================================================================
          // IMMERSIVE 3RD-PERSON EXPLORER MODE TICK
          // ===================================================================
          controls.enabled = false;
          activeFlight = null;

          // 1-hour day/night cycle aligned to real-world minutes of the hour (or deterministic query override)
          dayNightPhase = syncOrAdvanceDayNightPhase(
            dayNightPhase,
            rawElapsed,
            hasTimeOverride,
            stateRef.current.paused,
          );
          const currentAtmosphere = evaluateDayNightLighting(dayNightPhase);
          applyAtmosphereToScene(
            currentAtmosphere,
            stateRef.current.paused ? 0 : rawElapsed,
            animTime + flowStep,
            true,
          );

          let fwd = 0;
          let turn = 0;
          let lookUp = 0;
          if (!stateRef.current.paused) {
            if (pressedKeys.has('KeyW') || pressedKeys.has('ArrowUp')) fwd += 1;
            if (pressedKeys.has('KeyS') || pressedKeys.has('ArrowDown')) fwd -= 1;
            if (pressedKeys.has('KeyA') || pressedKeys.has('ArrowLeft')) turn += 1;
            if (pressedKeys.has('KeyD') || pressedKeys.has('ArrowRight')) turn -= 1;
            if (pressedKeys.has('KeyR') || pressedKeys.has('PageUp')) lookUp += 1;
            if (pressedKeys.has('KeyF') || pressedKeys.has('PageDown')) lookUp -= 1;
          }
          const sprint = pressedKeys.has('ShiftLeft') || pressedKeys.has('ShiftRight');

          if (lookUp !== 0) {
            explorerCamPitch = stepExplorerPitch(explorerCamPitch, lookUp, rawElapsed);
          }

          // Collect solid obstacles for all currently visible monuments (nested satellites only when bloomed)
          activeObstacles.length = 0;
          for (let i = 0; i < monumentObstacles.length; i++) {
            const entry = monumentObstacles[i];
            if (entry.handle.placementMode !== 'nested' || entry.handle.bloomScale > 0.25) {
              activeObstacles.push(entry.obstacle);
            }
          }

          // Substep over real elapsed time so traversal, turning & footprint spacing stay true-to-life on any frame rate
          let remainingDt = rawElapsed;
          while (remainingDt > 1e-4) {
            const subDt = Math.min(0.045, remainingDt);
            const prevX = explorerSim.x;
            const prevZ = explorerSim.z;
            explorerSim = stepExplorerState(
              explorerSim,
              { forward: fwd, turn, sprint, cameraYaw: explorerCamYaw },
              subDt,
              activeObstacles,
            );
            explorerCamYaw = explorerSim.cameraYaw;

            if (explorerSim.vehicle === 'foot') {
              const stamps = advanceFootprintSteps(
                footprintTracker,
                prevX,
                prevZ,
                explorerSim.x,
                explorerSim.z,
                explorerSim.yaw,
              );
              for (let s = 0; s < stamps.length; s++) {
                const st = stamps[s];
                footprintTrail.spawn(st.x, st.z, st.yaw, st.isLeft);
              }
            } else {
              footprintTracker.carriedDist = 0;
            }

            remainingDt -= subDt;
          }

          const speed = Math.hypot(explorerSim.vx, explorerSim.vz);

          // Synchronized footsteps audio on each stride touchdown
          const currentStepIndex = Math.floor(explorerSim.walkPhase / (Math.PI * 0.85));
          if (
            explorerSim.vehicle === 'foot' &&
            speed > 0.35 &&
            currentStepIndex !== lastStepIndex
          ) {
            lastStepIndex = currentStepIndex;
            const isLeft = Math.abs(currentStepIndex) % 2 === 0;
            explorerAudio.playFootstep(
              getTerrainHeight(explorerSim.x, explorerSim.z),
              isLeft,
              sprint,
            );
          } else if (explorerSim.vehicle === 'boat') {
            lastStepIndex = currentStepIndex;
          }
          footprintTrail.update(stateRef.current.paused ? 0 : rawElapsed);

          // Spatial distance-attenuated seas, rivers, daytime & nighttime wildlife audio
          const waterAudio = computeWaterAudioLevels(
            explorerSim.x,
            explorerSim.z,
            explorerSim.vehicle,
          );
          explorerAudio.update({
            active: !stateRef.current.paused,
            muted: stateRef.current.audioMuted,
            seaGain: waterAudio.seaGain,
            riverGain: waterAudio.riverGain,
            dayFactor: currentAtmosphere.dayFactor,
            nightFactor: currentAtmosphere.nightFactor,
            onLand: explorerSim.vehicle === 'foot',
            elevation: getTerrainHeight(explorerSim.x, explorerSim.z),
            dtSec: stateRef.current.paused ? 0 : rawElapsed,
          });
          syncBgm(explorerSim.x, explorerSim.z);

          // Render at full frame rate only while moving, looking, or camera is settling;
          // when standing still, smoothly pace ambient cloud & water drift at 20 FPS
          if (
            !stateRef.current.paused &&
            (speed > 0.04 || fwd !== 0 || turn !== 0 || lookUp !== 0 || isExplorerLooking)
          ) {
            needsMoreFrames = true;
            if (now - lastTravelerShadowMs > 90) {
              shadowDirty = true;
              lastTravelerShadowMs = now;
            }
          }

          const surfaceY = getExplorerSurfaceY(
            explorerSim.x,
            explorerSim.z,
            explorerSim.boatBlend,
            animTime + flowStep,
          );
          travelerRig.root.visible = true;
          travelerRig.root.position.set(explorerSim.x, surfaceY, explorerSim.z);
          travelerRig.root.rotation.y = explorerSim.yaw;
          travelerRig.updatePose(
            explorerSim.walkPhase,
            speed,
            explorerSim.boatBlend,
            animTime + flowStep,
          );

          // Third-person over-shoulder follow camera supporting sky-gazing look-up & ground look-down
          const skyTilt = Math.max(0, -explorerCamPitch);
          const groundTilt = Math.max(0, explorerCamPitch);
          const horizDist = Math.cos(groundTilt) * explorerCamDist * (1 - skyTilt * 0.56);
          const camX = explorerSim.x + Math.sin(explorerCamYaw) * horizDist;
          const camZ = explorerSim.z + Math.cos(explorerCamYaw) * horizDist;
          const lookFwdX = -Math.sin(explorerCamYaw);
          const lookFwdZ = -Math.cos(explorerCamYaw);
          // Looking up gazes high over the traveler's hat into the floating cloud deck & sky dome;
          // looking down gazes gently toward the ground and fading footprints behind the traveler.
          const lookForwardReach = skyTilt * 14.0 - Math.max(0, groundTilt - 0.35) * 1.4;
          const lookY =
            surfaceY +
            1.28 +
            explorerSim.boatBlend * 0.26 +
            skyTilt * 28.5 -
            Math.max(0, groundTilt - 0.35) * 1.3;
          const baseCamY = surfaceY + 1.48 + Math.sin(groundTilt) * explorerCamDist;
          const camY = resolveExplorerCameraY(
            explorerSim.x,
            explorerSim.z,
            camX,
            camZ,
            lookY,
            baseCamY,
          );
          _expCamDesired.set(camX, camY, camZ);
          _expLookDesired.set(
            explorerSim.x + lookFwdX * lookForwardReach,
            lookY,
            explorerSim.z + lookFwdZ * lookForwardReach,
          );

          if (!explorerCamInitialized) {
            camera.position.copy(_expCamDesired);
            _expLookCurrent.copy(_expLookDesired);
            explorerCamInitialized = true;
          } else {
            const camLambda = isSoftwareGl ? 16 : 9.0;
            const camDt = isSoftwareGl ? rawElapsed : dt;
            camera.position.x = THREE.MathUtils.damp(camera.position.x, _expCamDesired.x, camLambda, camDt);
            camera.position.y = THREE.MathUtils.damp(camera.position.y, _expCamDesired.y, camLambda, camDt);
            camera.position.z = THREE.MathUtils.damp(camera.position.z, _expCamDesired.z, camLambda, camDt);
            _expLookCurrent.x = THREE.MathUtils.damp(_expLookCurrent.x, _expLookDesired.x, camLambda, camDt);
            _expLookCurrent.y = THREE.MathUtils.damp(_expLookCurrent.y, _expLookDesired.y, camLambda, camDt);
            _expLookCurrent.z = THREE.MathUtils.damp(_expLookCurrent.z, _expLookDesired.z, camLambda, camDt);
            if (camera.position.distanceToSquared(_expCamDesired) > 0.0025) {
              needsMoreFrames = true;
            }
          }
          camera.lookAt(_expLookCurrent);

          // Step apocryphal nocturnal 鲲鹏 (Kunpeng) in northern sky, cry audio, and spotting check
          const kunpengStep = stepKunpengState(
            kunpengState,
            stateRef.current.paused ? 0 : rawElapsed,
            currentAtmosphere.nightFactor,
            stateRef.current.paused,
            hasKunpengOverride,
          );
          kunpengState = kunpengStep.state;
          kunpengModel.update(kunpengState, animTime + flowStep);
          if (kunpengStep.emittedCry && !stateRef.current.paused) {
            const spatial = computeKunpengAudioSpatial(
              explorerSim.x,
              explorerSim.z,
              explorerCamYaw,
              kunpengState.x,
              kunpengState.z,
            );
            explorerAudio.playKunpengCry(spatial.gain, spatial.pan);
          }
          if (!stateRef.current.paused && kunpengState.phase !== 'dormant') {
            needsMoreFrames = true;
          }
          camera.getWorldDirection(_projVec);
          const kunpengSpotted = isKunpengSpottedInView(
            camera.position.x,
            camera.position.y,
            camera.position.z,
            _projVec.x,
            _projVec.y,
            _projVec.z,
            kunpengState,
          );
          const nextKunpengStatus: 'dormant' | 'heard' | 'spotted' =
            kunpengState.opacity < 0.15
              ? 'dormant'
              : kunpengSpotted
                ? 'spotted'
                : 'heard';
          if (nextKunpengStatus !== lastKunpengHudStatus) {
            lastKunpengHudStatus = nextKunpengStatus;
            onKunpengStatusRef.current?.(nextKunpengStatus);
          }
          const kpVp = container?.parentElement;
          setDatasetIfChanged(kpVp, 'kunpengPhase', kunpengState.phase);
          setDatasetIfChanged(kpVp, 'kunpengX', kunpengState.x.toFixed(1));
          setDatasetIfChanged(kpVp, 'kunpengY', kunpengState.y.toFixed(1));
          setDatasetIfChanged(kpVp, 'kunpengZ', kunpengState.z.toFixed(1));
          setDatasetIfChanged(kpVp, 'kunpengOpacity', kunpengState.opacity.toFixed(2));
          setDatasetIfChanged(kpVp, 'kunpengCryCount', String(kunpengState.cryCount));
          setDatasetIfChanged(kpVp, 'kunpengSpotted', kunpengSpotted ? 'true' : 'false');

          // Diegetic golden-mist shimmer barrier when nearing the circular edge of the world
          const distFromOrigin = Math.hypot(explorerSim.x, explorerSim.z);
          const edgeProximity = Math.max(0, Math.min(1, (distFromOrigin - (WORLD_EDGE_RADIUS - 10)) / 10));
          edgeBarrierMesh.visible = edgeProximity > 0.02;
          if (edgeBarrierMesh.visible) {
            edgeBarrierMat.opacity = edgeProximity * 0.34;
          }

          // Proximity crystal <-> full 3D model transformation across all monuments
          let nearestId: string | null = null;
          let nearestDist = Infinity;
          let nearestReveal = 0;
          let inspectId: string | null = null;
          let visibleCrystals = 0;
          const morphLambda = isSoftwareGl ? 14 : 7.5;

          for (const m of monuments) {
            const dx = m.worldPos.x - explorerSim.x;
            const dz = m.worldPos.z - explorerSim.z;
            const dSq = dx * dx + dz * dz;
            if (dSq > EXPLORER_VIEW_DIST_SQ && m.entityId !== stateRef.current.selectedEntityId) {
              if (m.placementMode === 'waterway') {
                m.root.visible = true;
                m.modelGroup.visible = false;
                m.crystalGroup.visible = false;
                m.hitProxy.visible = false;
              } else {
                m.root.visible = false;
                m.hitProxy.visible = false;
                m.crystalGroup.visible = false;
                if (m.tetherMesh) m.tetherMesh.visible = false;
              }
              continue;
            }

            const isNested = m.placementMode === 'nested';
            let activeInExplorer = true;

            if (isNested && m.parentHubId) {
              const parentHub = entityMap.get(m.parentHubId);
              const parentDist = parentHub
                ? Math.hypot(
                    parentHub.coordinates.x - explorerSim.x,
                    parentHub.coordinates.z - explorerSim.z,
                  )
                : 999;
              const shouldShowNested = parentDist < 14.5;
              const targetBloom = shouldShowNested ? 1 : 0;
              m.bloomScale = THREE.MathUtils.damp(m.bloomScale, targetBloom, morphLambda, dt);
              activeInExplorer = m.bloomScale > 0.03;
              m.root.visible = activeInExplorer;
              m.hitProxy.visible = activeInExplorer;
              if (activeInExplorer) {
                m.root.scale.setScalar(Math.max(0.001, m.bloomScale));
              } else {
                m.crystalGroup.visible = false;
              }
              if (m.tetherMesh) {
                m.tetherMesh.visible = activeInExplorer;
                (m.tetherMesh.material as THREE.MeshBasicMaterial).opacity = m.bloomScale * 0.45;
              }
            } else {
              m.root.visible = true;
              m.hitProxy.visible = true;
            }

            if (!activeInExplorer) continue;

            const d = Math.sqrt(dSq);
            const targetReveal = computeCrystalRevealTarget(d);
            if (Math.abs(m.morphProgress - targetReveal) > 0.008) {
              m.morphProgress = THREE.MathUtils.damp(m.morphProgress, targetReveal, morphLambda, dt);
              needsMoreFrames = true;
            } else {
              m.morphProgress = targetReveal;
            }

            applyMonumentMorphVisual(m, m.morphProgress, animTime + flowStep, d);
            if (m.crystalGroup.visible) visibleCrystals++;

            if (d < nearestDist) {
              nearestDist = d;
              nearestId = m.entityId;
              nearestReveal = m.morphProgress;
            }
            if (d <= EXPLORER_INSPECT_DIST && m.morphProgress > 0.45 && !inspectId) {
              inspectId = m.entityId;
            } else if (
              d <= EXPLORER_INSPECT_DIST &&
              m.morphProgress > 0.45 &&
              inspectId &&
              d < nearestDist + 0.001
            ) {
              inspectId = m.entityId;
            }

            // Walking right up to a crystal and transforming it automatically discovers the lore spot
            if (
              m.morphProgress > 0.85 &&
              !stateRef.current.discoveredIds.has(m.entityId) &&
              !autoDiscoveredInSession.has(m.entityId)
            ) {
              autoDiscoveredInSession.add(m.entityId);
              onDiscoverRef.current?.(m.entityId);
            }
          }

          // Prefer closest inspectable entity when multiple are within range
          if (nearestId && nearestDist <= EXPLORER_INSPECT_DIST && nearestReveal > 0.45) {
            inspectId = nearestId;
          }

          syncExplorerDataset(
            nearestId,
            nearestDist,
            nearestReveal,
            inspectId,
            currentAtmosphere,
            waterAudio.seaGain,
            waterAudio.riverGain,
            visibleCrystals,
          );
        } else {
          // ===================================================================
          // BIRD'S-EYE ATLAS MODE TICK
          // ===================================================================
          controls.enabled = true;
          travelerRig.root.visible = false;
          edgeBarrierMesh.visible = false;
          dayNightPhase = syncOrAdvanceDayNightPhase(
            dayNightPhase,
            rawElapsed,
            hasTimeOverride,
            stateRef.current.paused,
          );
          const currentAtlasAtmosphere = evaluateDayNightLighting(dayNightPhase);
          applyAtmosphereToScene(currentAtlasAtmosphere, 0, animTime + flowStep, false);
          const atlasViewportEl = container?.parentElement;
          setDatasetIfChanged(atlasViewportEl, 'dayPeriod', currentAtlasAtmosphere.period);
          setDatasetIfChanged(atlasViewportEl, 'timePhase', currentAtlasAtmosphere.phase.toFixed(4));
          setDatasetIfChanged(
            atlasViewportEl,
            'skyRotation',
            skyAtmosphere.celestialRotationRad.toFixed(4),
          );
          explorerAudio.update({
            active: false,
            muted: true,
            seaGain: 0,
            riverGain: 0,
            dayFactor: currentAtlasAtmosphere.dayFactor,
            nightFactor: currentAtlasAtmosphere.nightFactor,
            onLand: true,
            elevation: 2,
            dtSec: 0,
          });

          const kunpengAtlasStep = stepKunpengState(
            kunpengState,
            stateRef.current.paused ? 0 : rawElapsed,
            currentAtlasAtmosphere.nightFactor,
            stateRef.current.paused,
            hasKunpengOverride,
          );
          kunpengState = kunpengAtlasStep.state;
          kunpengModel.update(kunpengState, animTime + flowStep);
          if (lastKunpengHudStatus !== 'dormant') {
            lastKunpengHudStatus = 'dormant';
            onKunpengStatusRef.current?.('dormant');
          }
          setDatasetIfChanged(atlasViewportEl, 'kunpengPhase', kunpengState.phase);
          setDatasetIfChanged(atlasViewportEl, 'kunpengX', kunpengState.x.toFixed(1));
          setDatasetIfChanged(atlasViewportEl, 'kunpengY', kunpengState.y.toFixed(1));
          setDatasetIfChanged(atlasViewportEl, 'kunpengZ', kunpengState.z.toFixed(1));
          setDatasetIfChanged(atlasViewportEl, 'kunpengOpacity', kunpengState.opacity.toFixed(2));
          setDatasetIfChanged(atlasViewportEl, 'kunpengCryCount', String(kunpengState.cryCount));
          setDatasetIfChanged(atlasViewportEl, 'kunpengSpotted', 'false');

          // Smooth keyboard map panning (WASD / Arrow keys)
          if (pressedKeys.size > 0 && !stateRef.current.paused) {
            activeFlight = null;
            camera.getWorldDirection(_panForward);
            _panForward.y = 0;
            if (_panForward.lengthSq() > 0.0001) _panForward.normalize();
            _panRight.crossVectors(_panForward, _upVec).normalize();

            const moveSpeed = 24 * dt;
            let dx = 0;
            let dz = 0;
            if (pressedKeys.has('KeyW') || pressedKeys.has('ArrowUp')) {
              dx += _panForward.x * moveSpeed;
              dz += _panForward.z * moveSpeed;
            }
            if (pressedKeys.has('KeyS') || pressedKeys.has('ArrowDown')) {
              dx -= _panForward.x * moveSpeed;
              dz -= _panForward.z * moveSpeed;
            }
            if (pressedKeys.has('KeyD') || pressedKeys.has('ArrowRight')) {
              dx += _panRight.x * moveSpeed;
              dz += _panRight.z * moveSpeed;
            }
            if (pressedKeys.has('KeyA') || pressedKeys.has('ArrowLeft')) {
              dx -= _panRight.x * moveSpeed;
              dz -= _panRight.z * moveSpeed;
            }

            if (dx !== 0 || dz !== 0) {
              const nextTx = THREE.MathUtils.clamp(controls.target.x + dx, -158, 158);
              const nextTz = THREE.MathUtils.clamp(controls.target.z + dz, -158, 158);
              const appliedDx = nextTx - controls.target.x;
              const appliedDz = nextTz - controls.target.z;
              controls.target.x = nextTx;
              controls.target.z = nextTz;
              camera.position.x += appliedDx;
              camera.position.z += appliedDz;
              needsMoreFrames = true;
            }
          }

          // Smooth camera fly-to exponential damping
          if (activeFlight) {
            const lambda = isSoftwareGl ? 9.5 : 5.5;
            camera.position.x = THREE.MathUtils.damp(
              camera.position.x,
              activeFlight.targetPos.x,
              lambda,
              dt,
            );
            camera.position.y = THREE.MathUtils.damp(
              camera.position.y,
              activeFlight.targetPos.y,
              lambda,
              dt,
            );
            camera.position.z = THREE.MathUtils.damp(
              camera.position.z,
              activeFlight.targetPos.z,
              lambda,
              dt,
            );

            controls.target.x = THREE.MathUtils.damp(
              controls.target.x,
              activeFlight.targetLook.x,
              lambda,
              dt,
            );
            controls.target.y = THREE.MathUtils.damp(
              controls.target.y,
              activeFlight.targetLook.y,
              lambda,
              dt,
            );
            controls.target.z = THREE.MathUtils.damp(
              controls.target.z,
              activeFlight.targetLook.z,
              lambda,
              dt,
            );

            const posDist = camera.position.distanceTo(activeFlight.targetPos);
            const lookDist = controls.target.distanceTo(activeFlight.targetLook);
            if (posDist < 0.12 && lookDist < 0.12) {
              camera.position.copy(activeFlight.targetPos);
              controls.target.copy(activeFlight.targetLook);
              activeFlight = null;
            } else {
              needsMoreFrames = true;
            }
          }

          // Keep controls clamped within the Outer Wilderness & Four Seas basin
          controls.target.x = THREE.MathUtils.clamp(controls.target.x, -158, 158);
          controls.target.z = THREE.MathUtils.clamp(controls.target.z, -158, 158);
          controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0, 15);

          const dampingActive = controls.update();
          if (dampingActive && !isSoftwareGl) {
            needsMoreFrames = true;
          }
          syncBgm(controls.target.x, controls.target.z);

          // Zoom-to-Dive proximity detection (only during user-driven camera motion on visible hubs)
          const { activeHubId: curHubId, visibleEntityIds: vis } = stateRef.current;
          if (!activeFlight) {
            const camDist = camera.position.distanceTo(controls.target);

            if (!curHubId && camDist < 26) {
              let bestHubId: string | null = null;
              let bestDist = 11;
              for (const hub of hubEntities) {
                if (!vis.has(hub.id)) continue;
                const d = Math.hypot(
                  controls.target.x - hub.coordinates.x,
                  controls.target.z - hub.coordinates.z,
                );
                if (d < bestDist) {
                  bestDist = d;
                  bestHubId = hub.id;
                }
              }
              if (bestHubId) {
                onAutoDiveHubRef.current(bestHubId);
              }
            } else if (curHubId) {
              const activeHubEntity = entityMap.get(curHubId);
              const hubDrift = activeHubEntity
                ? Math.hypot(
                    controls.target.x - activeHubEntity.coordinates.x,
                    controls.target.z - activeHubEntity.coordinates.z,
                  )
                : 999;
              if (!vis.has(curHubId) || camDist > 36 || hubDrift > 20) {
                onAutoDiveHubRef.current(null);
              }
            }
          }

          // Smooth satellite bloom animation for nested hub worlds & standalone filtered matches
          const effectiveHubId = curHubId !== null && vis.has(curHubId) ? curHubId : null;
          const bloomLambda = isSoftwareGl ? 14 : 8.5;
          for (const nh of nestedHandles) {
            const isParentHidden =
              nh.parentHubId !== undefined && !vis.has(nh.parentHubId);
            const shouldBloom =
              vis.has(nh.entityId) &&
              ((effectiveHubId !== null && nh.parentHubId === effectiveHubId) ||
                isParentHidden);
            const target = shouldBloom ? 1 : 0;
            if (Math.abs(nh.bloomScale - target) > 0.008) {
              nh.bloomScale = THREE.MathUtils.damp(nh.bloomScale, target, bloomLambda, dt);
              needsMoreFrames = true;
              labelsDirty = true;
              shadowDirty = true;
            } else {
              nh.bloomScale = target;
            }

            const isShown = nh.bloomScale > 0.02;
            nh.root.visible = isShown;
            nh.hitProxy.visible = shouldBloom && nh.bloomScale > 0.4;
            if (isShown) {
              nh.root.scale.setScalar(Math.max(0.001, nh.bloomScale));
            }
            if (nh.tetherMesh) {
              nh.tetherMesh.visible = !isParentHidden && isShown;
              (nh.tetherMesh.material as THREE.MeshBasicMaterial).opacity = nh.bloomScale * 0.58;
            }
          }
        }

        // Continuous downstream river current & shimmering sea flow animation
        textures.riverFlowColor.offset.y = (textures.riverFlowColor.offset.y - flowStep * 0.46) % 1;
        textures.riverFlowBump.offset.y = (textures.riverFlowBump.offset.y - flowStep * 0.68) % 1;
        textures.waterColor.offset.x = (textures.waterColor.offset.x + flowStep * 0.022) % 1;
        textures.waterColor.offset.y = (textures.waterColor.offset.y + flowStep * 0.015) % 1;
        textures.waterBump.offset.x = (textures.waterBump.offset.x + flowStep * 0.032) % 1;
        textures.waterBump.offset.y = (textures.waterBump.offset.y - flowStep * 0.02) % 1;

        const viewportEl = container?.parentElement;
        setDatasetIfChanged(
          viewportEl,
          'waterFlowPhase',
          Math.abs(textures.riverFlowColor.offset.y).toFixed(3),
        );

        // Subtle rotation of celestial beacons & lightweight life animation on sculpted figures
        animTime += flowStep;
        for (const m of monuments) {
          if (!m.root.visible) continue;
          if (!m.modelGroup.visible && m.placementMode !== 'waterway') continue;
          if (m.modelGroup.visible) {
            m.beaconMesh.rotation.y += flowStep * 0.7;
          }
          const parts = m.animatedParts;
          for (let i = 0; i < parts.length; i++) {
            const p = parts[i];
            const role = p.userData.animRole as string;
            const phase = (p.userData.phase as number) || 0;
            if (role === 'wingLeft') {
              p.rotation.z = (p.userData.baseRotZ as number) + Math.sin(animTime * 2.1 + phase) * 0.09;
            } else if (role === 'wingRight') {
              p.rotation.z = (p.userData.baseRotZ as number) - Math.sin(animTime * 2.1 + phase) * 0.09;
            } else if (role === 'tailSway') {
              p.rotation.y = (p.userData.baseRotY as number) + Math.sin(animTime * 1.65 + phase) * 0.07;
            } else if (role === 'bob') {
              p.position.y = (p.userData.baseY as number) + Math.sin(animTime * 1.9 + phase) * 0.05;
            } else if (role === 'spinSlow') {
              p.rotation.z += flowStep * 0.45;
            }
          }
        }

        if (renderer.shadowMap.enabled && shadowDirty) {
          renderer.shadowMap.needsUpdate = true;
          shadowDirty = false;
        }
        renderer.render(scene, camera);
        updateProjectedLabels();

        // Keep flowing water animating smoothly while the document is visible and no modal 3D viewer is open
        const keepWaterFlowing = !document.hidden && !stateRef.current.paused;

        const done = () => {
          renderBusy = false;
          wasActiveMotion = renderDirty || needsMoreFrames;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          } else if (keepWaterFlowing) {
            if (isSoftwareGl) {
              scheduleIdleRender(140);
            } else {
              // Smooth 30 FPS idle ambient flow (eliminates 20 FPS jerkiness while cutting GPU vs 60+ FPS)
              scheduleIdleRender(32);
            }
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      };

    const flyTo = (preset: CameraViewPreset) => {
      if (stateRef.current.viewMode === 'explorer') return;
      activeFlight = {
        targetPos: new THREE.Vector3(...preset.position),
        targetLook: new THREE.Vector3(...preset.target),
      };
      lastTickMs = performance.now();
      requestRender();
    };

    const setViewMode = (nextMode: AtlasViewMode) => {
      pressedKeys.clear();
      isExplorerLooking = false;
      if (nextMode === 'explorer') {
        activeFlight = null;
        controls.enabled = false;
        camera.far = 520;
        camera.updateProjectionMatrix();
        explorerCamInitialized = false;
        lastDiscreteKey = '';
        if (!hasTimeOverride) {
          dayNightPhase = resolveInitialDayNightPhase(dayNightSearch);
        }
        explorerAudio.unlock();
        // Immediately set crystal/model states & cull beyond view distance so frame 1 is lean
        for (const m of monuments) {
          const dx = m.worldPos.x - explorerSim.x;
          const dz = m.worldPos.z - explorerSim.z;
          const dSq = dx * dx + dz * dz;
          const d = Math.sqrt(dSq);
          if (
            m.placementMode === 'nested' ||
            (d > CRYSTAL_VISIBLE_MAX_DIST && m.entityId !== stateRef.current.selectedEntityId)
          ) {
            if (m.placementMode === 'waterway') {
              m.root.visible = true;
              m.modelGroup.visible = false;
              m.crystalGroup.visible = false;
              m.hitProxy.visible = false;
            } else {
              m.root.visible = false;
              m.hitProxy.visible = false;
              m.crystalGroup.visible = false;
              if (m.tetherMesh) m.tetherMesh.visible = false;
            }
            continue;
          }
          m.root.visible = true;
          m.hitProxy.visible = true;
          m.morphProgress = computeCrystalRevealTarget(d);
          applyMonumentMorphVisual(m, m.morphProgress, animTime, d);
        }
        travelerRig.root.visible = true;
      } else {
        travelerRig.root.visible = false;
        edgeBarrierMesh.visible = false;
        footprintTrail.clear();
        footprintTracker = createFootprintStepTracker();
        controls.enabled = true;
        camera.far = 960;
        camera.updateProjectionMatrix();
        if (!hasTimeOverride) {
          dayNightPhase = resolveInitialDayNightPhase(dayNightSearch);
        }
        const atlasAtmosphere = evaluateDayNightLighting(dayNightPhase);
        applyAtmosphereToScene(atlasAtmosphere, 0, animTime, false);
        explorerAudio.update({
          active: false,
          muted: true,
          seaGain: 0,
          riverGain: 0,
          dayFactor: atlasAtmosphere.dayFactor,
          nightFactor: atlasAtmosphere.nightFactor,
          onLand: true,
          elevation: 2,
          dtSec: 0,
        });
        // Restore every monument to full Atlas 3D sculpture immediately
        for (const m of monuments) {
          m.morphProgress = 1;
          m.modelGroup.visible = true;
          m.modelGroup.scale.setScalar(1);
          m.beaconMesh.visible = true;
          m.crystalGroup.visible = false;
        }
        camera.position.set(...WORLD_OVERVIEW_CAMERA.position);
        controls.target.set(...WORLD_OVERVIEW_CAMERA.target);
        controls.update();
        syncEntityVisuals();
      }
      lastTickMs = performance.now();
      labelsDirty = true;
      shadowDirty = true;
      requestRender();
    };

    // Cancel camera flights immediately if the user grabs OrbitControls
    const onControlsStart = () => {
      activeFlight = null;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    // Raycasting on dedicated hitProxies with click vs orbit-drag discrimination
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverCheck = 0;

    const updatePointerNdc = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (ev: PointerEvent) => {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
      if (stateRef.current.viewMode === 'explorer') {
        explorerAudio.unlock();
        isExplorerLooking = true;
        lastLookPointer = { x: ev.clientX, y: ev.clientY };
        renderer.domElement.style.cursor = 'grabbing';
      }
    };

    const visibleProxyScratch: THREE.Mesh[] = [];
    const getVisibleProxies = () => {
      visibleProxyScratch.length = 0;
      for (let i = 0; i < hitProxies.length; i++) {
        if (hitProxies[i].visible) visibleProxyScratch.push(hitProxies[i]);
      }
      return visibleProxyScratch;
    };

    const onPointerMove = (ev: PointerEvent) => {
      if (stateRef.current.viewMode === 'explorer' && isExplorerLooking) {
        const dx = ev.clientX - lastLookPointer.x;
        const dy = ev.clientY - lastLookPointer.y;
        lastLookPointer = { x: ev.clientX, y: ev.clientY };
        explorerCamYaw -= dx * 0.0065;
        explorerCamPitch = THREE.MathUtils.clamp(
          explorerCamPitch + dy * 0.0048,
          MIN_EXPLORER_PITCH,
          MAX_EXPLORER_PITCH,
        );
        requestRender();
        return;
      }

      const now = performance.now();
      if (now - lastHoverCheck < 55) return;
      lastHoverCheck = now;

      updatePointerNdc(ev);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(getVisibleProxies(), false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    const onPointerUp = (ev: PointerEvent) => {
      isExplorerLooking = false;
      const moveDist = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      if (moveDist > 6) {
        renderer.domElement.style.cursor = 'grab';
        return;
      }

      updatePointerNdc(ev);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(getVisibleProxies(), false);
      if (hits.length > 0) {
        const entityId = hits[0].object.userData.entityId as string | undefined;
        if (entityId) {
          onSelectRef.current(entityId);
        }
      }
    };

    const onWheel = (ev: WheelEvent) => {
      if (stateRef.current.viewMode !== 'explorer') return;
      explorerCamDist = THREE.MathUtils.clamp(explorerCamDist + ev.deltaY * 0.006, 3.6, 12.5);
      requestRender();
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: true });

    // WebGL context loss / recovery handlers
    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      setWebglFailed(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Keyboard movement & explorer inspect listeners on window
    const isTypingTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
    };

    const onKeyDown = (ev: KeyboardEvent) => {
      if (isTypingTarget(ev.target)) return;
      if (stateRef.current.viewMode === 'explorer') {
        explorerAudio.unlock();
      }
      if (
        ev.code === 'KeyE' &&
        !ev.repeat &&
        stateRef.current.viewMode === 'explorer' &&
        !stateRef.current.paused
      ) {
        const inspectId = explorerStateRef.current.inspectEntityId;
        if (inspectId) {
          onSelectRef.current(inspectId);
        }
        return;
      }
      if (
        ev.code === 'KeyC' &&
        !ev.repeat &&
        stateRef.current.viewMode === 'explorer' &&
        !stateRef.current.paused
      ) {
        explorerCamPitch = DEFAULT_EXPLORER_PITCH;
        requestRender();
        return;
      }
      if (
        ev.code === 'KeyW' ||
        ev.code === 'KeyA' ||
        ev.code === 'KeyS' ||
        ev.code === 'KeyD' ||
        ev.code === 'KeyR' ||
        ev.code === 'KeyF' ||
        ev.code === 'PageUp' ||
        ev.code === 'PageDown' ||
        ev.code === 'ArrowUp' ||
        ev.code === 'ArrowDown' ||
        ev.code === 'ArrowLeft' ||
        ev.code === 'ArrowRight' ||
        ev.code === 'ShiftLeft' ||
        ev.code === 'ShiftRight'
      ) {
        if (
          stateRef.current.viewMode === 'explorer' &&
          (ev.code === 'ArrowUp' ||
            ev.code === 'ArrowDown' ||
            ev.code === 'ArrowLeft' ||
            ev.code === 'ArrowRight' ||
            ev.code === 'PageUp' ||
            ev.code === 'PageDown')
        ) {
          ev.preventDefault();
        }
        pressedKeys.add(ev.code);
        requestRender();
      }
    };
    const onKeyUp = (ev: KeyboardEvent) => {
      pressedKeys.delete(ev.code);
    };
    const onWindowBlur = () => {
      pressedKeys.clear();
      isExplorerLooking = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onWindowBlur);

    const onResize = () => {
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      labelsDirty = true;
      renderer.render(scene, camera);
      updateProjectedLabels();
      requestRender();
    };
    window.addEventListener('resize', onResize);

    const onVisibilityChange = () => {
      if (document.hidden) {
        pressedKeys.clear();
        isExplorerLooking = false;
        if (idleTimerId) {
          window.clearTimeout(idleTimerId);
          idleTimerId = 0;
        }
        const pos =
          stateRef.current.viewMode === 'explorer'
            ? { x: explorerSim.x, z: explorerSim.z }
            : { x: controls.target.x, z: controls.target.z };
        syncBgm(pos.x, pos.z, true);
      } else {
        lastTickMs = performance.now();
        requestRender();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onAnyUserGesture = () => {
      bgmEngine.unlock();
      if (stateRef.current.viewMode === 'explorer') {
        explorerAudio.unlock();
      }
      const pos =
        stateRef.current.viewMode === 'explorer'
          ? { x: explorerSim.x, z: explorerSim.z }
          : { x: controls.target.x, z: controls.target.z };
      syncBgm(pos.x, pos.z, true);
    };
    window.addEventListener('pointerdown', onAnyUserGesture, { passive: true });
    window.addEventListener('keydown', onAnyUserGesture, { passive: true });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    sceneApiRef.current = { syncEntityVisuals, flyTo, setViewMode, requestRender };
    const initAtmo = evaluateDayNightLighting(dayNightPhase);
    applyAtmosphereToScene(initAtmo, 0, animTime, false);
    syncEntityVisuals();
    renderer.render(scene, camera);
    updateProjectedLabels();
    setSceneReady(true);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      if (idleTimerId) {
        window.clearTimeout(idleTimerId);
        idleTimerId = 0;
      }
      sceneApiRef.current = null;

      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointerdown', onAnyUserGesture);
      window.removeEventListener('keydown', onAnyUserGesture);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();

      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      travelerRig.dispose();
      kunpengModel.dispose();
      skyAtmosphere.dispose();
      footprintTrail.dispose();
      explorerAudio.dispose();
      bgmEngine.dispose();
      edgeBarrierGeo.dispose();
      edgeBarrierMat.dispose();
      terrainGeo.dispose();
      terrainMat.dispose();
      seaGeo.dispose();
      seaMat.dispose();
      compassGeo.dispose();
      compassMat.dispose();
      meridianMat.dispose();
      meridianGeos.forEach((g) => g.dispose());
      cloudGeo.dispose();
      cloudMat.dispose();
      landscapeProps.dispose();
      shiftingSandsRibbon.dispose();
      textures.dispose();
      monumentMaterials.dispose();
      envTarget.dispose();

      const disposedGeos = new Set<THREE.BufferGeometry>();
      const disposedMats = new Set<THREE.Material>();
      for (const m of monuments) {
        m.root.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            if (obj.geometry && !disposedGeos.has(obj.geometry)) {
              disposedGeos.add(obj.geometry);
              obj.geometry.dispose();
            }
            if (
              obj === m.ringMesh ||
              obj === m.beaconMesh ||
              obj === m.hubHaloMesh ||
              obj === m.riverMesh ||
              obj.userData.ownedMat
            ) {
              const mat = obj.material as THREE.Material;
              if (!disposedMats.has(mat)) {
                disposedMats.add(mat);
                mat.dispose();
              }
            }
          }
        });
        if (m.tetherMesh) {
          if (!disposedGeos.has(m.tetherMesh.geometry)) {
            disposedGeos.add(m.tetherMesh.geometry);
            m.tetherMesh.geometry.dispose();
          }
          (m.tetherMesh.material as THREE.Material).dispose();
        }
      }

      renderer.dispose();
    };
  }, [entities, hubChildrenMap, explorerStateRef]);

  // Synchronize entity filter / discovery / favorite / selection / hub dive / BGM / pause visuals
  useEffect(() => {
    sceneApiRef.current?.syncEntityVisuals();
  }, [
    visibleEntityIds,
    discoveredIds,
    favoriteIds,
    selectedEntityId,
    activeHubId,
    showLabels,
    bgmEnabled,
    bgmVolume,
    paused,
  ]);

  // Switch cleanly between bird's-eye Atlas Mode and 3rd-person Explorer Mode
  useEffect(() => {
    sceneApiRef.current?.setViewMode(viewMode);
  }, [viewMode]);

  // Trigger smooth camera flight when cameraCommand changes
  useEffect(() => {
    if (cameraCommand.nonce === 0) return;
    sceneApiRef.current?.flyTo(cameraCommand.preset);
  }, [cameraCommand]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden bg-[#E6DEC8]"
      data-testid="shanhai-3d-viewport"
      data-scene-ready={sceneReady ? 'true' : 'false'}
      data-view-mode={viewMode}
      data-selected-entity={selectedEntityId ?? ''}
      data-active-hub={activeHubId ?? ''}
      data-visible-count={String(visibleEntityIds.size)}
      data-discovered-count={String(discoveredIds.size)}
      data-bgm-enabled={bgmEnabled ? 'true' : 'false'}
      data-bgm-volume={bgmVolume.toFixed(2)}
    >
      {/* Dedicated empty mount ref for Three.js WebGL canvas */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Graceful fallback if WebGL is unavailable */}
      {webglFailed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#EAE2CF] p-8 text-center">
          <p className="font-classical text-3xl text-[#1A1815]">山海經 · 舆图</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#1A1815]">
            3D Relief Atlas Unavailable
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#5A5247]">
            WebGL rendering is unavailable in this browser context. You can still browse every
            mythical creature, realm, river, and bilingual classical text through the Entity Index above.
          </p>
        </div>
      )}

      {/* Semantic 3D-projected landmark, river, sea & nested satellite tags */}
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-label="Map landmarks">
        {entities.map((entity) => {
          const isDiscovered = discoveredIds.has(entity.id);
          const isFavorite = favoriteIds.has(entity.id);
          const isSelected = selectedEntityId === entity.id;
          const isActiveHub = activeHubId === entity.id;
          const childCount = hubChildrenMap[entity.id]?.length ?? 0;
          const isSea = entity.placementMode === 'sea';
          const isRiver = entity.placementMode === 'waterway';
          const isNested = entity.placementMode === 'nested';

          let toneClass =
            'z-0 border-[#CFC4AE] bg-[#F7F3EA]/92 text-[#2B2620] shadow-sm hover:border-[#1A1815] hover:bg-[#FBF8F1]';
          if (isSelected || isActiveHub) {
            toneClass = 'z-20 border-[#A62B22] bg-[#A62B22] text-[#FBF8F1] shadow-md';
          } else if (isNested) {
            toneClass =
              'z-20 border-[#C59A45] bg-[#FBF8F1]/96 text-[#1A1815] shadow-md hover:border-[#A62B22]';
          } else if (isSea) {
            toneClass = isDiscovered
              ? 'z-10 border-[#3A7276] bg-[#EDF3F0]/94 text-[#18383E] shadow-sm hover:border-[#A62B22]'
              : 'z-10 border-[#688B8C] bg-[#EDF3F0]/88 text-[#22464D] shadow-sm hover:border-[#1A1815]';
          } else if (isRiver) {
            toneClass = isDiscovered
              ? 'z-10 border-[#B8974A] bg-[#F6F1E5]/94 text-[#1A1815] shadow-sm hover:border-[#A62B22]'
              : 'z-0 border-[#A89B82] bg-[#F6F1E5]/90 text-[#2E2922] shadow-sm hover:border-[#1A1815]';
          } else if (isFavorite) {
            toneClass =
              'z-10 border-[#A62B22]/70 bg-[#F7F3EA]/95 text-[#1A1815] shadow-sm hover:border-[#A62B22] hover:bg-[#FBF8F1]';
          } else if (isDiscovered) {
            toneClass =
              'z-10 border-[#B8974A] bg-[#F7F3EA]/92 text-[#1A1815] shadow-sm hover:border-[#A62B22] hover:bg-[#FBF8F1]';
          }

          return (
            <button
              key={entity.id}
              ref={(el) => {
                labelRefs.current[entity.id] = el;
              }}
              type="button"
              onClick={() => onSelectEntity(entity.id)}
              aria-label={`Explore ${entity.nameEn} (${entity.nameZh})`}
              data-testid={`map-marker-${entity.id}`}
              className={`group fixed top-0 left-0 flex items-center gap-1.5 rounded border px-2.5 py-1 text-left will-change-transform transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${toneClass}`}
            >
              <span
                className={`font-classical text-xs font-semibold leading-none whitespace-nowrap ${
                  isSelected || isActiveHub
                    ? 'text-[#FBF8F1]'
                    : isSea
                      ? 'text-[#1F5660]'
                      : 'text-[#A62B22]'
                }`}
              >
                {entity.nameZh}
              </span>
              <span
                aria-hidden="true"
                className={`text-[10px] ${
                  isSelected || isActiveHub ? 'text-[#FBF8F1]/60' : 'text-[#9B9080]'
                }`}
              >
                ·
              </span>
              <span
                className={`text-[11px] font-medium leading-none whitespace-nowrap ${
                  isSea ? 'font-display italic tracking-wide' : ''
                }`}
              >
                {entity.nameEn}
              </span>
              {childCount > 0 && (
                <span
                  className={`font-mono-tabular text-[10px] leading-none whitespace-nowrap ${
                    isSelected || isActiveHub ? 'text-[#FBF8F1]/85' : 'text-[#7A7164]'
                  }`}
                >
                  · +{childCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
