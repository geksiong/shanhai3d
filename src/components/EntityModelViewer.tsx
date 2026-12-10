import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { ShanHaiEntity } from '../types/atlas';
import {
  createMonumentMaterials,
  type MonumentMaterialLibrary,
} from '../world/sculptureMaterials';
import {
  buildEntitySculpture,
  buildRiverWaystone,
  buildSeaSculpture,
} from '../world/shanhaiModels';
import { createTaperedTubeGeometry } from '../world/sculpturePrimitives';
import { computeModelFraming, computeZoomStep } from '../utils/mediaCarousel';
import { ClassicalEmblemPlate } from './ClassicalEmblemPlate';

interface EntityModelViewerProps {
  entity: ShanHaiEntity;
  isActive: boolean;
}

const _offsetVec = new THREE.Vector3();
const _bbox = new THREE.Box3();
const _boxSize = new THREE.Vector3();
const _boxCenter = new THREE.Vector3();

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

function createRadialShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(26, 22, 18, 0.42)');
  grad.addColorStop(0.55, 'rgba(26, 22, 18, 0.16)');
  grad.addColorStop(1, 'rgba(26, 22, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Builds the studio display group for any of the 68 catalogued Shan Hai Jing entities
 * (world landmarks/beasts/deities, nested satellites, Four Seas markers, or Sacred River shrines).
 */
function buildShowcaseSubject(
  entity: ShanHaiEntity,
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
): {
  group: THREE.Group;
  animatedParts: THREE.Object3D[];
  ownedMaterials: THREE.Material[];
} {
  const group = new THREE.Group();
  const ownedMaterials: THREE.Material[] = [];
  let animatedParts: THREE.Object3D[] = [];

  if (entity.placementMode === 'sea') {
    // Sculpted bronze & jade sea basin + bespoke sea sculpture
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.085, 10, 40), mats.bronze);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.09;
    ring.receiveShadow = true;
    group.add(ring);

    const waterMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(entity.accentHex),
      roughness: 0.24,
      metalness: 0.28,
    });
    ownedMaterials.push(waterMat);
    const waterDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.04, 2.04, 0.08, 32), waterMat);
    waterDisc.position.y = 0.04;
    waterDisc.receiveShadow = true;
    group.add(waterDisc);

    const seaSculpture = buildSeaSculpture(entity, mats, castShadow);
    seaSculpture.position.y = 0.06;
    group.add(seaSculpture);

    seaSculpture.traverse((obj) => {
      const role = obj.userData?.animRole as string | undefined;
      if (role) {
        obj.userData.baseY = obj.position.y;
        obj.userData.baseRotZ = obj.rotation.z;
        obj.userData.baseRotY = obj.rotation.y;
        obj.userData.phase = (animatedParts.length * 1.13) % (Math.PI * 2);
        animatedParts.push(obj);
      }
    });
    return { group, animatedParts, ownedMaterials };
  }

  if (entity.placementMode === 'waterway') {
    if (entity.id === 'weak-river') {
      // Celestial Kunlun crown wrapped in the Weak River Sea of Clouds
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.62, 0.22, 16), mats.darkSlate);
      base.position.y = 0.11;
      base.receiveShadow = true;
      group.add(base);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.055, 8, 36), mats.bronze);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.22;
      group.add(rim);

      // Miniature Kunlun jagged massif rising above the Sea of Clouds
      const mainPeak = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.55, 7), mats.stone);
      mainPeak.position.set(0, 0.99, 0);
      mainPeak.castShadow = castShadow;
      group.add(mainPeak);

      const jadeCap = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.72, 6), mats.jade);
      jadeCap.position.set(0.06, 1.56, -0.04);
      jadeCap.castShadow = castShadow;
      group.add(jadeCap);

      const sideCrags: Array<[number, number, number, number]> = [
        [-0.48, 0.22, 0.42, 0.92],
        [0.52, -0.18, 0.36, 0.84],
        [0.14, 0.5, 0.34, 0.78],
      ];
      for (const [cx, cz, cr, ch] of sideCrags) {
        const crag = new THREE.Mesh(new THREE.ConeGeometry(cr, ch, 6), mats.stone);
        crag.position.set(cx, 0.22 + ch * 0.5, cz);
        crag.castShadow = castShadow;
        group.add(crag);
      }

      const cloudHaloMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#E3F2EF'),
        emissive: new THREE.Color(entity.accentHex),
        emissiveIntensity: 0.16,
        roughness: 0.88,
        metalness: 0.0,
        transparent: true,
        opacity: 0.88,
      });
      const puffMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#EFF8F6'),
        emissive: new THREE.Color(entity.accentHex),
        emissiveIntensity: 0.14,
        roughness: 0.92,
        metalness: 0.0,
        transparent: true,
        opacity: 0.82,
      });
      ownedMaterials.push(cloudHaloMat, puffMat);

      const haloTorus = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.3, 12, 32), cloudHaloMat);
      haloTorus.rotation.x = Math.PI / 2;
      haloTorus.scale.set(1, 1, 0.48);
      haloTorus.position.y = 1.04;
      group.add(haloTorus);

      const cloudPivot = new THREE.Group();
      cloudPivot.position.set(0, 1.12, 0);
      cloudPivot.rotation.x = Math.PI / 2;
      group.add(cloudPivot);

      const cloudSpin = new THREE.Group();
      cloudSpin.userData.animRole = 'spinSlow';
      cloudSpin.userData.phase = 0;
      cloudPivot.add(cloudSpin);
      animatedParts.push(cloudSpin);

      const puffGeo = new THREE.SphereGeometry(0.28, 10, 8);
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const isOuter = i % 2 === 1;
        const rad = isOuter ? 1.06 : 0.76;
        const puff = new THREE.Mesh(puffGeo, puffMat);
        puff.position.set(Math.cos(ang) * rad, Math.sin(ang) * rad, isOuter ? -0.06 : 0.08);
        puff.scale.set(isOuter ? 1.75 : 1.5, isOuter ? 1.25 : 1.1, isOuter ? 0.52 : 0.58);
        puff.rotation.z = ang + Math.PI / 2;
        cloudSpin.add(puff);
      }

      const waystone = buildRiverWaystone(mats, castShadow);
      waystone.scale.setScalar(0.85);
      waystone.position.set(-0.96, 0.23, 0.68);
      group.add(waystone);
      return { group, animatedParts, ownedMaterials };
    }

    // Carved river-shrine vignette: terraced riverbanks + shimmering river channel + jade waystone
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.62, 0.22, 16), mats.darkSlate);
    base.position.y = 0.11;
    base.receiveShadow = true;
    group.add(base);

    const waterMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(entity.accentHex),
      emissive: new THREE.Color(entity.accentHex),
      emissiveIntensity: 0.14,
      roughness: 0.18,
      metalness: 0.3,
    });
    ownedMaterials.push(waterMat);
    const channelPoints = [
      new THREE.Vector3(-1.26, 0, 0.62),
      new THREE.Vector3(-0.42, 0, 0.12),
      new THREE.Vector3(0.42, 0, -0.16),
      new THREE.Vector3(1.26, 0, -0.58),
    ];
    const ribbon = new THREE.Mesh(
      createTaperedTubeGeometry(channelPoints, (t) => 0.16 + Math.sin(t * Math.PI) * 0.14, 24, 10),
      waterMat,
    );
    ribbon.scale.set(1, 0.22, 1);
    ribbon.position.y = 0.23;
    group.add(ribbon);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.055, 8, 36), mats.bronze);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.22;
    group.add(rim);

    const waystone = buildRiverWaystone(mats, castShadow);
    waystone.scale.setScalar(1.35);
    waystone.position.y = 0.23;
    group.add(waystone);
    return { group, animatedParts, ownedMaterials };
  }

  // World & Nested entities: sleek museum octagonal dark-slate + bronze turntable pedestal
  const baseTier = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.54, 0.2, 8), mats.stone);
  baseTier.position.y = 0.1;
  baseTier.castShadow = castShadow;
  baseTier.receiveShadow = true;
  group.add(baseTier);

  const slateTop = new THREE.Mesh(new THREE.CylinderGeometry(1.26, 1.35, 0.12, 8), mats.darkSlate);
  slateTop.position.y = 0.25;
  slateTop.castShadow = castShadow;
  slateTop.receiveShadow = true;
  group.add(slateTop);

  const bronzeTrim = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.04, 8, 32), mats.bronze);
  bronzeTrim.rotation.x = Math.PI / 2;
  bronzeTrim.position.y = 0.22;
  group.add(bronzeTrim);

  const built = buildEntitySculpture(entity, mats, castShadow);
  built.sculpture.position.y = 0.315;
  const profileQuadrupeds = new Set([
    'nine-tailed-fox',
    'luwu',
    'kaiming',
    'qiongqi',
    'xuan-gui',
    'kui',
    'fei',
    'dang-kang',
    'bo-steed',
    'zhujian',
    'fuzhu',
    'yingzhao',
    'tianwu',
    'hua-she',
    'zheng',
    'tiangou',
    'yayu',
    'zhuru',
    'qiongqiong',
    'jiliang',
  ]);
  if (profileQuadrupeds.has(entity.id)) {
    built.sculpture.rotation.y = -0.42;
  }
  group.add(built.sculpture);
  animatedParts = built.animatedParts;

  return { group, animatedParts, ownedMaterials };
}

function disposeGroupResources(
  root: THREE.Object3D,
  ownedMaterials: readonly THREE.Material[],
) {
  const geos = new Set<THREE.BufferGeometry>();
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh && obj.geometry) {
      geos.add(obj.geometry);
    }
  });
  geos.forEach((g) => g.dispose());
  ownedMaterials.forEach((m) => m.dispose());
}

/**
 * Interactive 3D studio turntable viewer embedded inside the entity detail card.
 * Supports 360° drag rotation, scroll/pinch zoom, +/- zoom buttons, and view reset.
 */
export function EntityModelViewer({ entity, isActive }: EntityModelViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [modelReady, setModelReady] = useState(false);

  const isActiveRef = useRef(isActive);
  isActiveRef.current = isActive;

  const apiRef = useRef<{
    loadEntity: (nextEntity: ShanHaiEntity) => void;
    zoomBy: (factor: number) => void;
    resetView: () => void;
    requestRender: () => void;
  } | null>(null);

  // Mount the studio WebGLRenderer once while the detail card is open
  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const initRect = mountEl.getBoundingClientRect();
    let lastW = Math.max(120, Math.floor(initRect.width || mountEl.clientWidth || 360));
    let lastH = Math.max(90, Math.floor(initRect.height || mountEl.clientHeight || 270));
    let pendingSize: { w: number; h: number } | null = null;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(lastW, lastH, false);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.style.touchAction = 'none';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xefe8d8);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.56;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, lastW / lastH, 0.1, 60);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.075;
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.rotateSpeed = 0.9;
    controls.zoomSpeed = 0.95;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI * 0.495;

    // Three-point archival museum studio lighting
    const hemiLight = new THREE.HemisphereLight(0xeef5f2, 0x7a6649, 0.78);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0d4, 1.55);
    keyLight.position.set(5.5, 8.5, 6.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(512, 512);
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -3;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x88b8c4, 0.65);
    rimLight.position.set(-5.8, 4.2, -5.2);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xf3dfc0, 0.35);
    fillLight.position.set(-3.5, 2.0, 4.5);
    scene.add(fillLight);

    // Grounded soft contact shadow plane under the display pedestal
    const shadowTex = createRadialShadowTexture();
    const shadowPlaneGeo = new THREE.PlaneGeometry(4.8, 4.8);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.002;
    scene.add(shadowPlane);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const materials = createMonumentMaterials(shadowTex, maxAnisotropy);

    const showcaseRoot = new THREE.Group();
    scene.add(showcaseRoot);

    let currentGroup: THREE.Group | null = null;
    let currentAnimatedParts: THREE.Object3D[] = [];
    let currentOwnedMaterials: THREE.Material[] = [];
    let defaultCameraPos = new THREE.Vector3(3, 3, 5);
    let defaultTarget = new THREE.Vector3(0, 1.4, 0);
    let targetZoomDist: number | null = null;
    let resettingView = false;

    let frameId = 0;
    let rafScheduled = false;
    let disposed = false;
    let lastTickMs = performance.now();
    let animTime = 0;

    const syncDebugAttributes = () => {
      const el = containerRef.current;
      if (!el) return;
      const dist = camera.position.distanceTo(controls.target);
      const azim = Math.atan2(
        camera.position.x - controls.target.x,
        camera.position.z - controls.target.z,
      );
      el.dataset.zoomDistance = dist.toFixed(2);
      el.dataset.orbitAzimuth = azim.toFixed(2);
    };

    const applyPendingResize = () => {
      if (!pendingSize) return;
      const { w, h } = pendingSize;
      pendingSize = null;
      lastW = w;
      lastH = h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const renderNow = () => {
      if (disposed) return;
      applyPendingResize();
      controls.update();
      renderer.render(scene, camera);
      syncDebugAttributes();
    };

    function requestRender() {
      if (disposed || rafScheduled) return;
      rafScheduled = true;
      frameId = requestAnimationFrame((now) => {
        rafScheduled = false;
        if (disposed) return;
        const dt = Math.min(0.06, Math.max(0.004, (now - lastTickMs) / 1000));
        lastTickMs = now;

        let needsMoreFrames = false;

        // Smooth reset transition
        if (resettingView) {
          const lambda = isSoftwareGl ? 14 : 7.5;
          camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCameraPos.x, lambda, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCameraPos.y, lambda, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCameraPos.z, lambda, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, defaultTarget.x, lambda, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, defaultTarget.y, lambda, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, defaultTarget.z, lambda, dt);
          if (camera.position.distanceTo(defaultCameraPos) < 0.03) {
            camera.position.copy(defaultCameraPos);
            controls.target.copy(defaultTarget);
            resettingView = false;
          } else {
            needsMoreFrames = true;
          }
        } else if (targetZoomDist !== null) {
          // Smooth button zoom-in / zoom-out along current camera ray
          _offsetVec.subVectors(camera.position, controls.target);
          const curDist = _offsetVec.length();
          if (curDist > 0.001) {
            const nextDist = isSoftwareGl
              ? targetZoomDist
              : THREE.MathUtils.damp(curDist, targetZoomDist, 10, dt);
            _offsetVec.setLength(nextDist);
            camera.position.copy(controls.target).add(_offsetVec);
            if (Math.abs(nextDist - targetZoomDist) < 0.02) {
              _offsetVec.setLength(targetZoomDist);
              camera.position.copy(controls.target).add(_offsetVec);
              targetZoomDist = null;
            } else {
              needsMoreFrames = true;
            }
          } else {
            targetZoomDist = null;
          }
        }

        const dampingActive = controls.update();
        if (dampingActive && !isSoftwareGl) {
          needsMoreFrames = true;
        }

        // Gentle ambient life motion on animated sub-parts (GPU continuous; software on-demand)
        if (currentAnimatedParts.length > 0 && !isSoftwareGl && isActiveRef.current) {
          animTime += dt;
          for (let i = 0; i < currentAnimatedParts.length; i++) {
            const p = currentAnimatedParts[i];
            const role = p.userData.animRole as string;
            const phase = (p.userData.phase as number) || 0;
            if (role === 'wingLeft') {
              p.rotation.z = (p.userData.baseRotZ as number) + Math.sin(animTime * 2.1 + phase) * 0.08;
            } else if (role === 'wingRight') {
              p.rotation.z = (p.userData.baseRotZ as number) - Math.sin(animTime * 2.1 + phase) * 0.08;
            } else if (role === 'tailSway') {
              p.rotation.y = (p.userData.baseRotY as number) + Math.sin(animTime * 1.65 + phase) * 0.065;
            } else if (role === 'bob') {
              p.position.y = (p.userData.baseY as number) + Math.sin(animTime * 1.9 + phase) * 0.045;
            } else if (role === 'spinSlow') {
              p.rotation.z += dt * 0.45;
            }
          }
          needsMoreFrames = true;
        }

        applyPendingResize();
        renderer.render(scene, camera);
        syncDebugAttributes();

        if (needsMoreFrames && !document.hidden && isActiveRef.current) {
          requestRender();
        }
      });
    }

    let loadedEntityId = '';
    const loadEntity = (nextEntity: ShanHaiEntity) => {
      if (loadedEntityId === nextEntity.id && currentGroup) {
        renderNow();
        return;
      }
      loadedEntityId = nextEntity.id;

      if (currentGroup) {
        showcaseRoot.remove(currentGroup);
        disposeGroupResources(currentGroup, currentOwnedMaterials);
      }

      const built = buildShowcaseSubject(nextEntity, materials, !isSoftwareGl);
      currentGroup = built.group;
      currentAnimatedParts = built.animatedParts;
      currentOwnedMaterials = built.ownedMaterials;
      showcaseRoot.add(currentGroup);

      // Compute exact bounding box so every sculpture fits cleanly on the turntable
      _bbox.setFromObject(currentGroup);
      _bbox.getSize(_boxSize);
      _bbox.getCenter(_boxCenter);

      const framing = computeModelFraming(
        { x: _boxSize.x, y: _boxSize.y, z: _boxSize.z },
        Math.max(0.55, _boxCenter.y),
        38,
      );

      defaultTarget.set(0, framing.targetY, 0);
      defaultCameraPos.set(
        framing.cameraOffset[0],
        framing.cameraOffset[1],
        framing.cameraOffset[2],
      );

      controls.minDistance = framing.minDistance;
      controls.maxDistance = framing.maxDistance;
      controls.target.copy(defaultTarget);
      camera.position.copy(defaultCameraPos);
      controls.update();

      targetZoomDist = null;
      resettingView = false;
      animTime = 0;
      lastTickMs = performance.now();

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }
      renderNow();
      setModelReady(true);
      if (!isSoftwareGl && currentAnimatedParts.length > 0 && isActiveRef.current) {
        requestRender();
      }
    };

    const zoomBy = (factor: number) => {
      resettingView = false;
      const curDist = targetZoomDist ?? camera.position.distanceTo(controls.target);
      const nextDist = computeZoomStep(curDist, factor, controls.minDistance, controls.maxDistance);
      if (isSoftwareGl) {
        _offsetVec.subVectors(camera.position, controls.target);
        if (_offsetVec.lengthSq() > 1e-6) {
          _offsetVec.setLength(nextDist);
          camera.position.copy(controls.target).add(_offsetVec);
        }
        targetZoomDist = null;
        renderNow();
      } else {
        targetZoomDist = nextDist;
        lastTickMs = performance.now();
        requestRender();
      }
    };

    const resetView = () => {
      targetZoomDist = null;
      if (isSoftwareGl) {
        camera.position.copy(defaultCameraPos);
        controls.target.copy(defaultTarget);
        renderNow();
      } else {
        resettingView = true;
        lastTickMs = performance.now();
        requestRender();
      }
    };

    const onControlsStart = () => {
      resettingView = false;
      targetZoomDist = null;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onControlsEnd = () => {
      renderer.domElement.style.cursor = 'grab';
    };
    const onControlsChange = () => {
      requestRender();
    };

    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('end', onControlsEnd);
    controls.addEventListener('change', onControlsChange);

    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      setWebglFailed(false);
      renderNow();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(120, Math.floor(entry.contentRect.width));
        const h = Math.max(90, Math.floor(entry.contentRect.height));
        if (w === lastW && h === lastH) continue;
        pendingSize = { w, h };
        requestRender();
      }
    });
    resizeObserver.observe(mountEl);

    apiRef.current = { loadEntity, zoomBy, resetView, requestRender };
    loadEntity(entity);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      apiRef.current = null;
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();

      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      if (currentGroup) {
        disposeGroupResources(currentGroup, currentOwnedMaterials);
      }
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      shadowTex.dispose();
      materials.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
    // Mount WebGL once for the lifetime of this viewer; entity updates hot-swap via effect below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Hot-swap the 3D sculpture when switching between prev/next entities inside LoreModal
  useEffect(() => {
    apiRef.current?.loadEntity(entity);
  }, [entity]);

  // Resume render loop cleanly when returning to the 3D slide
  useEffect(() => {
    if (isActive) {
      apiRef.current?.requestRender();
    }
  }, [isActive]);

  if (webglFailed) {
    return <ClassicalEmblemPlate entity={entity} />;
  }

  return (
    <div
      ref={containerRef}
      data-testid="card-3d-viewer"
      data-model-ready={modelReady ? 'true' : 'false'}
      data-entity-id={entity.id}
      className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8D8] select-none"
    >
      {/* Dedicated empty mount ref for Three.js WebGL canvas */}
      <div ref={mountRef} className="h-full w-full" aria-label={`Interactive 3D model of ${entity.nameEn} (${entity.nameZh})`} />

      {/* Subtle studio zoom & reset controls (solid archival surface, no backdrop-blur over WebGL) */}
      <div
        className="absolute right-2.5 bottom-2.5 z-10 flex items-center gap-1 rounded border border-[#D4C9B4] bg-[#F7F3EA]/95 p-0.5 shadow-sm"
        role="group"
        aria-label="3D model view controls"
      >
        <button
          type="button"
          onClick={() => apiRef.current?.zoomBy(0.76)}
          aria-label="Zoom in on 3D model"
          data-testid="card-3d-zoom-in"
          className="flex h-7 w-7 items-center justify-center rounded text-[#3E3830] transition-colors hover:bg-[#EAE2D0] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A62B22]"
        >
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => apiRef.current?.zoomBy(1.32)}
          aria-label="Zoom out from 3D model"
          data-testid="card-3d-zoom-out"
          className="flex h-7 w-7 items-center justify-center rounded text-[#3E3830] transition-colors hover:bg-[#EAE2D0] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A62B22]"
        >
          <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => apiRef.current?.resetView()}
          aria-label="Reset 3D model view"
          data-testid="card-3d-reset"
          className="flex h-7 w-7 items-center justify-center rounded text-[#3E3830] transition-colors hover:bg-[#EAE2D0] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A62B22]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
