import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { CameraViewPreset, ShanHaiEntity } from '../types/atlas';
import {
  buildEntityMonument,
  buildInstancedLandscapeProps,
  buildNestedSatellite,
  buildRiverRibbon,
  buildSeaMarker,
  createMonumentMaterials,
  createProceduralTextures,
  type MonumentHandle,
} from '../world/proceduralAssets';
import {
  getTerrainColor,
  getTerrainHeight,
  WORLD_OVERVIEW_CAMERA,
} from '../world/terrainMath';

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
  paused?: boolean;
  onSelectEntity: (entityId: string) => void;
  onAutoDiveHub: (hubId: string | null) => void;
}

// Module-level scratch vectors to prevent GC allocations inside render ticks
const _projVec = new THREE.Vector3();
const _panForward = new THREE.Vector3();
const _panRight = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);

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
  paused = false,
  onSelectEntity,
  onAutoDiveHub,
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

  const stateRef = useRef({
    visibleEntityIds,
    discoveredIds,
    favoriteIds,
    selectedEntityId,
    activeHubId,
    showLabels,
    paused,
  });
  stateRef.current = {
    visibleEntityIds,
    discoveredIds,
    favoriteIds,
    selectedEntityId,
    activeHubId,
    showLabels,
    paused,
  };

  const sceneApiRef = useRef<{
    syncEntityVisuals: () => void;
    flyTo: (preset: CameraViewPreset) => void;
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
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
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
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const horizonHex = 0xe6dec8;
    scene.background = new THREE.Color(horizonHex);
    scene.fog = new THREE.FogExp2(horizonHex, 0.0031);

    // Studio environment reflection for bronze, gold, and jade PBR fidelity
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.45;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.5, 560);
    camera.position.set(...WORLD_OVERVIEW_CAMERA.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...WORLD_OVERVIEW_CAMERA.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.minDistance = 5.2;
    controls.maxDistance = 185;
    controls.maxPolarAngle = Math.PI * 0.455;
    controls.minPolarAngle = 0.24;
    controls.screenSpacePanning = false;
    controls.update();

    // Balanced warm/cool three-point landscape lighting rig
    const hemiLight = new THREE.HemisphereLight(0xd4e5e0, 0x6f5a3e, 0.72);
    scene.add(hemiLight);

    const sunKey = new THREE.DirectionalLight(0xffecc9, 1.55);
    sunKey.position.set(58, 76, 46);
    sunKey.castShadow = !isSoftwareGl;
    sunKey.shadow.mapSize.set(1024, 1024);
    sunKey.shadow.camera.left = -86;
    sunKey.shadow.camera.right = 86;
    sunKey.shadow.camera.top = 86;
    sunKey.shadow.camera.bottom = -86;
    sunKey.shadow.camera.near = 10;
    sunKey.shadow.camera.far = 230;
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
    const terrainSize = 184;
    const terrainSegs = 168;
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
    const seaGeo = new THREE.PlaneGeometry(580, 580, 1, 1);
    seaGeo.rotateX(-Math.PI / 2);
    const seaMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.waterColor,
      roughness: 0.24,
      metalness: 0.22,
      bumpMap: textures.waterBump,
      bumpScale: 0.1,
    });
    const seaMesh = new THREE.Mesh(seaGeo, seaMat);
    seaMesh.position.y = 0.0;
    seaMesh.receiveShadow = true;
    scene.add(seaMesh);

    // 3. Concentric Four Seas & Outer Wilderness Cartographic Compass Rose Decal
    const compassGeo = new THREE.PlaneGeometry(178, 178, 1, 1);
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
      [66, 10],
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
      opacity: 0.68,
      side: THREE.DoubleSide,
    });
    const cloudGeo = new THREE.PlaneGeometry(16, 8);
    const cloudSpecs: Array<[number, number, number, number]> = [
      [-34, 10.6, -10, 1.4],
      [-24, 8.6, 8, 1.1],
      [-65, 10.2, -22, 1.35],
      [-8, 10.4, -34, 1.4],
      [16, 8.4, -28, 1.1],
      [62, 7.6, -16, 1.25],
      [68, 6.8, 14, 1.2],
      [6, 7.6, 32, 1.25],
      [4, 6.8, 67, 1.15],
      [-2, 9.6, -68, 1.35],
    ];
    for (const [cx, cy, cz, cs] of cloudSpecs) {
      const m = new THREE.Mesh(cloudGeo, cloudMat);
      m.position.set(cx, cy, cz);
      m.rotation.x = -Math.PI / 2;
      m.scale.setScalar(cs);
      cloudGroup.add(m);
    }
    scene.add(cloudGroup);

    // 6. Instanced Classical Pine Groves & Boulders (keeping clear of monuments and waterways)
    const landscapeProps = buildInstancedLandscapeProps(
      entities.filter((e) => e.placementMode === 'world'),
      !isSoftwareGl,
    );
    scene.add(landscapeProps.group);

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

    // Camera transition state (smooth exponential damping)
    let activeFlight: {
      targetPos: THREE.Vector3;
      targetLook: THREE.Vector3;
    } | null = null;

    // Keyboard navigation state
    const pressedKeys = new Set<string>();

    // On-demand render scheduler with afterDraw() pacing on software WebGL
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTickMs = performance.now();
    let animTime = 0;

    const updateProjectedLabels = () => {
      const {
        visibleEntityIds: vis,
        showLabels: labelsOn,
        selectedEntityId: selId,
        activeHubId: curHubId,
        favoriteIds: favIds,
        discoveredIds: discIds,
      } = stateRef.current;
      const w = renderer.domElement.clientWidth || window.innerWidth;
      const h = renderer.domElement.clientHeight || window.innerHeight;
      const camDist = camera.position.distanceTo(controls.target);

      const candidates: Array<{
        m: MonumentHandle;
        el: HTMLButtonElement;
        sx: number;
        sy: number;
        priority: number;
      }> = [];

      for (const m of monuments) {
        const el = labelRefs.current[m.entityId];
        if (!el) continue;

        const isNested = m.placementMode === 'nested';
        const isNestedVisible = isNested && curHubId !== null && m.parentHubId === curHubId && m.bloomScale > 0.25;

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
        if (curHubId && m.entityId === curHubId) priority += 550;
        if (m.placementMode === 'sea') priority += 180;
        if (m.placementMode === 'waterway') priority += 140;
        if (hubIdSet.has(m.entityId)) priority += 120;
        if (favIds.has(m.entityId)) priority += 160;
        if (discIds.has(m.entityId)) priority += 40;
        priority += (1 - _projVec.z) * 20;

        candidates.push({ m, el, sx, sy, priority });
      }

      candidates.sort((a, b) => b.priority - a.priority);

      const padX = curHubId ? 58 : camDist > 72 ? 112 : camDist > 42 ? 82 : 54;
      const padY = curHubId ? 22 : camDist > 72 ? 30 : camDist > 42 ? 25 : 20;
      const placed: Array<{ sx: number; sy: number }> = [];

      for (const c of candidates) {
        let collides = false;
        for (let i = 0; i < placed.length; i++) {
          if (Math.abs(c.sx - placed[i].sx) < padX && Math.abs(c.sy - placed[i].sy) < padY) {
            collides = true;
            break;
          }
        }

        const forceShow = c.m.entityId === selId || c.m.placementMode === 'nested';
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
      } = stateRef.current;

      for (const m of monuments) {
        const isNested = m.placementMode === 'nested';
        const isBaseVisible = vis.has(m.entityId);
        const isDiscovered = disc.has(m.entityId);
        const isFav = fav.has(m.entityId);
        const isSelected = sel === m.entityId;
        const isActiveHub = curHubId === m.entityId;

        if (!isNested) {
          m.root.visible = isBaseVisible;
          m.hitProxy.visible = isBaseVisible;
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

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min(0.06, Math.max(0.004, (now - lastTickMs) / 1000));
        lastTickMs = now;

        let needsMoreFrames = false;

        // Smooth keyboard map panning (WASD / Arrow keys)
        if (pressedKeys.size > 0) {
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
            const nextTx = THREE.MathUtils.clamp(controls.target.x + dx, -78, 78);
            const nextTz = THREE.MathUtils.clamp(controls.target.z + dz, -78, 78);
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
        controls.target.x = THREE.MathUtils.clamp(controls.target.x, -78, 78);
        controls.target.z = THREE.MathUtils.clamp(controls.target.z, -78, 78);
        controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0, 15);

        const dampingActive = controls.update();
        if (dampingActive && !isSoftwareGl) {
          needsMoreFrames = true;
        }

        // Zoom-to-Dive proximity detection (only during user-driven camera motion)
        if (!activeFlight) {
          const camDist = camera.position.distanceTo(controls.target);
          const curHubId = stateRef.current.activeHubId;

          if (!curHubId && camDist < 26) {
            let bestHubId: string | null = null;
            let bestDist = 11;
            for (const hub of hubEntities) {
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
            if (camDist > 36 || hubDrift > 20) {
              onAutoDiveHubRef.current(null);
            }
          }
        }

        // Smooth satellite bloom animation for nested hub worlds
        const { activeHubId: curHubId, visibleEntityIds: vis } = stateRef.current;
        const bloomLambda = isSoftwareGl ? 14 : 8.5;
        for (const nh of nestedHandles) {
          const shouldBloom =
            curHubId !== null && nh.parentHubId === curHubId && vis.has(nh.entityId);
          const target = shouldBloom ? 1 : 0;
          if (Math.abs(nh.bloomScale - target) > 0.008) {
            nh.bloomScale = THREE.MathUtils.damp(nh.bloomScale, target, bloomLambda, dt);
            needsMoreFrames = true;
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
            nh.tetherMesh.visible = isShown;
            (nh.tetherMesh.material as THREE.MeshBasicMaterial).opacity = nh.bloomScale * 0.58;
          }
        }

        // Continuous downstream river current & shimmering sea flow animation
        const flowStep = isSoftwareGl ? Math.max(dt, 0.07) : dt;
        textures.riverFlowColor.offset.y = (textures.riverFlowColor.offset.y - flowStep * 0.46) % 1;
        textures.riverFlowBump.offset.y = (textures.riverFlowBump.offset.y - flowStep * 0.68) % 1;
        textures.waterColor.offset.x = (textures.waterColor.offset.x + flowStep * 0.022) % 1;
        textures.waterColor.offset.y = (textures.waterColor.offset.y + flowStep * 0.015) % 1;
        textures.waterBump.offset.x = (textures.waterBump.offset.x + flowStep * 0.032) % 1;
        textures.waterBump.offset.y = (textures.waterBump.offset.y - flowStep * 0.02) % 1;

        const viewportEl = container?.parentElement;
        if (viewportEl) {
          viewportEl.dataset.waterFlowPhase = Math.abs(textures.riverFlowColor.offset.y).toFixed(3);
        }

        // Subtle rotation of celestial beacons & lightweight life animation on sculpted figures
        animTime += flowStep;
        for (const m of monuments) {
          if (!m.root.visible) continue;
          m.beaconMesh.rotation.y += flowStep * 0.7;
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

        renderer.render(scene, camera);
        updateProjectedLabels();

        // Keep flowing water animating smoothly while the document is visible and no modal 3D viewer is open
        const keepWaterFlowing = !document.hidden && !stateRef.current.paused;

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames || keepWaterFlowing) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    const flyTo = (preset: CameraViewPreset) => {
      activeFlight = {
        targetPos: new THREE.Vector3(...preset.position),
        targetLook: new THREE.Vector3(...preset.target),
      };
      lastTickMs = performance.now();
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
    };

    const onPointerMove = (ev: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 55) return;
      lastHoverCheck = now;

      updatePointerNdc(ev);
      raycaster.setFromCamera(pointerNdc, camera);
      const visibleProxies = hitProxies.filter((p) => p.visible);
      const hits = raycaster.intersectObjects(visibleProxies, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    const onPointerUp = (ev: PointerEvent) => {
      const moveDist = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      if (moveDist > 6) return;

      updatePointerNdc(ev);
      raycaster.setFromCamera(pointerNdc, camera);
      const visibleProxies = hitProxies.filter((p) => p.visible);
      const hits = raycaster.intersectObjects(visibleProxies, false);
      if (hits.length > 0) {
        const entityId = hits[0].object.userData.entityId as string | undefined;
        if (entityId) {
          onSelectRef.current(entityId);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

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

    // Keyboard pan listeners on window
    const isTypingTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
    };

    const onKeyDown = (ev: KeyboardEvent) => {
      if (isTypingTarget(ev.target)) return;
      if (
        ev.code === 'KeyW' ||
        ev.code === 'KeyA' ||
        ev.code === 'KeyS' ||
        ev.code === 'KeyD' ||
        ev.code === 'ArrowUp' ||
        ev.code === 'ArrowDown' ||
        ev.code === 'ArrowLeft' ||
        ev.code === 'ArrowRight'
      ) {
        pressedKeys.add(ev.code);
        requestRender();
      }
    };
    const onKeyUp = (ev: KeyboardEvent) => {
      pressedKeys.delete(ev.code);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const onResize = () => {
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    const onVisibilityChange = () => {
      if (!document.hidden) {
        lastTickMs = performance.now();
        requestRender();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    sceneApiRef.current = { syncEntityVisuals, flyTo, requestRender };
    syncEntityVisuals();
    setSceneReady(true);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      sceneApiRef.current = null;

      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();

      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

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
      textures.dispose();
      monumentMaterials.dispose();
      envTarget.dispose();

      const disposedGeos = new Set<THREE.BufferGeometry>();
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
              obj === m.riverMesh
            ) {
              (obj.material as THREE.Material).dispose();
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
  }, [entities, hubChildrenMap]);

  // Synchronize entity filter / discovery / favorite / selection / hub dive / pause visuals
  useEffect(() => {
    sceneApiRef.current?.syncEntityVisuals();
  }, [visibleEntityIds, discoveredIds, favoriteIds, selectedEntityId, activeHubId, showLabels, paused]);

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
      data-selected-entity={selectedEntityId ?? ''}
      data-active-hub={activeHubId ?? ''}
      data-discovered-count={String(discoveredIds.size)}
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
