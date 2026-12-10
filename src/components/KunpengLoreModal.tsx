import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Compass, RotateCcw, Sparkles, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { LoreReadingMode } from '../types/atlas';
import { KUNPENG_APOCRYPHAL_LORE } from '../world/kunpengLogic';
import { buildKunpengModel } from '../world/models/kunpengModel';

interface KunpengLoreModalProps {
  onClose: () => void;
  onSeekInExplorer: () => void;
}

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

function KunpengModelPreview() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [ready, setReady] = useState(false);

  const apiRef = useRef<{
    zoomBy: (factor: number) => void;
    resetView: () => void;
  } | null>(null);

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

    const rect = mountEl.getBoundingClientRect();
    let lastW = Math.max(120, Math.floor(rect.width || mountEl.clientWidth || 340));
    let lastH = Math.max(90, Math.floor(rect.height || mountEl.clientHeight || 255));

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(lastW, lastH, false);

    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.style.touchAction = 'none';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x132230);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.45;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, lastW / lastH, 0.1, 40);
    const defaultPos = new THREE.Vector3(3.15, 2.35, 4.1);
    const defaultTarget = new THREE.Vector3(0, 1.18, 0);
    camera.position.copy(defaultPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 8.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.65;
    controls.update();

    const hemi = new THREE.HemisphereLight(0x88b4cc, 0x1a2634, 0.85);
    scene.add(hemi);

    const moonKey = new THREE.DirectionalLight(0xeef6ff, 1.55);
    moonKey.position.set(4.5, 7.5, 5.5);
    scene.add(moonKey);

    const goldRim = new THREE.DirectionalLight(0xf2c977, 0.8);
    goldRim.position.set(-5.0, 2.8, -4.5);
    scene.add(goldRim);

    // Subtle midnight bronze astrolabe plinth
    const plinthGeo = new THREE.CylinderGeometry(1.3, 1.44, 0.14, 24);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x1d2d3b,
      roughness: 0.55,
      metalness: 0.3,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = 0.07;
    scene.add(plinth);

    const ringGeo = new THREE.TorusGeometry(1.34, 0.032, 8, 40);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd9ac4e,
      roughness: 0.28,
      metalness: 0.75,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.14;
    scene.add(ring);

    // Distant starlight specks inside studio backdrop
    const starPositions = new Float32Array(42 * 3);
    for (let i = 0; i < 42; i++) {
      const az = i * 2.39996;
      const el = 0.1 + ((i * 19) % 100) / 140;
      const r = 11 + (i % 4) * 1.4;
      starPositions[i * 3] = Math.cos(az) * Math.cos(el) * r;
      starPositions[i * 3 + 1] = Math.sin(el) * r + 1.2;
      starPositions[i * 3 + 2] = Math.sin(az) * Math.cos(el) * r;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMat = new THREE.PointsMaterial({
      color: 0xf4e8c1,
      size: 0.14,
      transparent: true,
      opacity: 0.85,
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    const kunpeng = buildKunpengModel(false);
    kunpeng.setPreviewPose(0.4);
    scene.add(kunpeng.root);

    let disposed = false;
    let frameId = 0;
    let rafScheduled = false;
    let animTime = 0.4;
    let lastTick = performance.now();

    const renderNow = () => {
      if (disposed) return;
      controls.update();
      renderer.render(scene, camera);
    };

    const requestRender = () => {
      if (disposed || rafScheduled) return;
      rafScheduled = true;
      frameId = requestAnimationFrame((now) => {
        rafScheduled = false;
        if (disposed) return;
        const dt = Math.min(0.05, Math.max(0.005, (now - lastTick) / 1000));
        lastTick = now;

        let more = controls.update() && !isSoftwareGl;
        if (!isSoftwareGl) {
          animTime += dt;
          kunpeng.setPreviewPose(animTime);
          more = true;
        }
        renderer.render(scene, camera);
        if (more && !document.hidden) {
          requestRender();
        }
      });
    };

    const zoomBy = (factor: number) => {
      const offset = camera.position.clone().sub(controls.target);
      const nextDist = Math.max(
        controls.minDistance,
        Math.min(controls.maxDistance, offset.length() * factor),
      );
      offset.setLength(nextDist);
      camera.position.copy(controls.target).add(offset);
      renderNow();
    };

    const resetView = () => {
      camera.position.copy(defaultPos);
      controls.target.copy(defaultTarget);
      renderNow();
    };

    apiRef.current = { zoomBy, resetView };

    const onControlsChange = () => requestRender();
    controls.addEventListener('change', onControlsChange);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(120, Math.floor(entry.contentRect.width));
        const h = Math.max(90, Math.floor(entry.contentRect.height));
        if (w === lastW && h === lastH) continue;
        lastW = w;
        lastH = h;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        renderNow();
      }
    });
    resizeObserver.observe(mountEl);

    renderNow();
    setReady(true);
    if (!isSoftwareGl) {
      requestRender();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      apiRef.current = null;
      resizeObserver.disconnect();
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      kunpeng.dispose();
      plinthGeo.dispose();
      plinthMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      starsGeo.dispose();
      starsMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded border border-[#2C4558] bg-[#132230] p-6 text-center text-[#E8EEF2]">
        <p className="font-classical text-4xl text-[#E8C067]">鯤鵬</p>
        <p className="mt-2 font-display text-sm italic text-[#B8CED8]">
          “Its wings are like clouds suspended across the sky.”
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="kunpeng-3d-viewer"
      data-model-ready={ready ? 'true' : 'false'}
      className="relative aspect-[4/3] w-full overflow-hidden rounded border border-[#C9BEA8] bg-[#132230] select-none"
    >
      <div
        ref={mountRef}
        className="h-full w-full"
        aria-label="Interactive 3D nocturnal model of Kunpeng"
      />
      <div className="pointer-events-none absolute top-2.5 left-2.5 rounded border border-[#E8C067]/40 bg-[#132230]/88 px-2 py-0.5 text-[11px] font-medium text-[#E8C067]">
        北冥夜影 · Drag to Orbit
      </div>
      <div
        className="absolute right-2.5 bottom-2.5 z-10 flex items-center gap-1 rounded border border-[#D4C9B4] bg-[#F7F3EA]/95 p-0.5 shadow-sm"
        role="group"
        aria-label="Kunpeng 3D preview controls"
      >
        <button
          type="button"
          onClick={() => apiRef.current?.zoomBy(0.78)}
          aria-label="Zoom in on Kunpeng 3D model"
          className="flex h-7 w-7 items-center justify-center rounded text-[#3E3830] transition-colors hover:bg-[#EAE2D0] hover:text-[#1A1815]"
        >
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => apiRef.current?.zoomBy(1.28)}
          aria-label="Zoom out from Kunpeng 3D model"
          className="flex h-7 w-7 items-center justify-center rounded text-[#3E3830] transition-colors hover:bg-[#EAE2D0] hover:text-[#1A1815]"
        >
          <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => apiRef.current?.resetView()}
          aria-label="Reset Kunpeng 3D model view"
          className="flex h-7 w-7 items-center justify-center rounded text-[#3E3830] transition-colors hover:bg-[#EAE2D0] hover:text-[#1A1815]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/**
 * Bilingual archival clarification monograph for 鲲鹏 (Kunpeng):
 * explains clearly why Kunpeng does NOT belong to the Shan Hai Jing despite popular association,
 * quotes the original Zhuangzi · Xiaoyaoyou passage, and guides explorers to hear/spot it in the northern sky.
 */
export function KunpengLoreModal({ onClose, onSeekInExplorer }: KunpengLoreModalProps) {
  const [readingMode, setReadingMode] = useState<LoreReadingMode>('parallel');
  const lore = KUNPENG_APOCRYPHAL_LORE;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#1A1815]/55 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kunpeng-modal-title"
      data-testid="kunpeng-lore-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#D8CEBC] bg-[#F7F3EA] shadow-2xl">
        {/* Top monograph bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#D8CEBC] bg-[#EFE8D8] px-5 py-3.5 sm:px-7">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[#5A5247]">
            <span className="rounded border border-[#8A5A1E]/45 bg-[#FBF6E8] px-2 py-0.5 font-mono-tabular font-semibold text-[#7A4B12]">
              {lore.catalogTag}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{lore.provenanceEn}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Kunpeng entry"
            data-testid="kunpeng-modal-close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#D8CEBC] bg-[#F7F3EA] text-[#4A433A] transition-colors hover:border-[#1A1815] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable archival body */}
        <div className="archival-scroll overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <KunpengModelPreview />
            </div>

            <div className="flex flex-col justify-between md:col-span-7">
              <div>
                {/* Explicit Clarification Callout */}
                <div
                  className="mb-3 rounded-md border border-[#A62B22]/35 bg-[#FBF4EC] px-3.5 py-2.5"
                  data-testid="kunpeng-clarification-banner"
                >
                  <p className="text-xs font-semibold text-[#A62B22]">
                    {lore.clarificationHeadline}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3D352D]">
                    Kunpeng is <strong>not</strong> recorded in the <em>Shan Hai Jing</em>, though
                    popular imagination frequently links it with the classic. Its true origin is{' '}
                    <strong>{lore.provenanceEn}</strong> (
                    <span className="font-classical">{lore.provenanceZh}</span>).
                  </p>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2
                    id="kunpeng-modal-title"
                    className="font-display text-3xl font-semibold tracking-tight text-[#1A1815] sm:text-4xl"
                  >
                    {lore.nameEn}
                  </h2>
                  <span className="font-classical text-2xl font-semibold text-[#1F4F6E] sm:text-3xl">
                    {lore.nameZh}
                  </span>
                </div>

                <p className="mt-1 font-display text-base italic text-[#5A5247]">
                  {lore.pinyin} — Giant Fish-Bird of the Dark Northern Abyss (北冥之鱼鸟)
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#35302A]">
                  {lore.clarificationBody[0]}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onSeekInExplorer}
                  data-testid="kunpeng-seek-explorer-btn"
                  className="flex items-center gap-2 rounded-md bg-[#1D4664] px-4 py-2 text-xs font-medium text-[#FBF8F1] whitespace-nowrap transition-colors hover:bg-[#15354D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                >
                  <Compass className="h-3.5 w-3.5 text-[#E8C067]" aria-hidden="true" />
                  <span>Seek in Northern Sky (Explorer)</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border border-[#C9BEA8] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#2A2520] whitespace-nowrap transition-colors hover:border-[#1A1815]"
                >
                  Return to Atlas
                </button>
              </div>
            </div>
          </div>

          {/* Primary Zhuangzi Classical Text & Translation */}
          <section
            aria-label="Original Zhuangzi Classical Chinese Text and English Translation"
            className="mt-7 border-t border-b border-[#D8CEBC] py-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-semibold text-[#1A1815]">
                True Literary Source — <span className="font-classical">{lore.provenanceZh}</span>
              </h3>

              <div
                className="flex items-center gap-0.5 rounded-md bg-[#EAE2D0] p-0.5"
                role="group"
                aria-label="Reading layout"
              >
                {(
                  [
                    { id: 'parallel', label: 'Parallel' },
                    { id: 'chinese', label: 'Original 原文' },
                    { id: 'english', label: 'Translation' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setReadingMode(mode.id)}
                    aria-pressed={readingMode === mode.id}
                    className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
                      readingMode === mode.id
                        ? 'bg-[#FBF8F1] text-[#1A1815] shadow-xs'
                        : 'text-[#5A5247] hover:text-[#1A1815]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-6 ${
                readingMode === 'parallel' ? 'md:grid-cols-2' : ''
              }`}
            >
              {(readingMode === 'parallel' || readingMode === 'chinese') && (
                <div className="rounded border border-[#DFD6C3] bg-[#FBF8F1] p-5">
                  <p className="text-xs text-[#7A7164]">
                    Original Classical Chinese · <span className="font-classical">庄子·逍遥游</span>
                  </p>
                  <blockquote
                    lang="zh-Hant"
                    className="mt-3 font-classical text-lg leading-[1.95] tracking-[0.04em] text-[#1A1815]"
                  >
                    「{lore.originalChinese}」
                  </blockquote>
                </div>
              )}

              {(readingMode === 'parallel' || readingMode === 'english') && (
                <div className="rounded border border-[#DFD6C3] bg-[#FBF8F1] p-5">
                  <p className="text-xs text-[#7A7164]">English Translation</p>
                  <blockquote className="mt-3 font-display text-lg leading-relaxed italic text-[#2B2620]">
                    “{lore.englishTranslation}”
                  </blockquote>
                </div>
              )}
            </div>
          </section>

          {/* Editorial Clarification & Field Note */}
          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-12">
            <section className="md:col-span-7" aria-label="Textual Clarification">
              <h3 className="font-display text-xl font-semibold text-[#1A1815]">
                Why People Associate Kunpeng with the Shan Hai Jing
              </h3>
              <div className="mt-3 space-y-3.5 text-[15px] leading-[1.72] text-[#35302A]">
                {lore.clarificationBody.slice(1).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-5 rounded border border-[#C9BEA8] bg-[#EFE8D8]/75 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D4664]">
                  <Sparkles className="h-3.5 w-3.5 text-[#A62B22]" aria-hidden="true" />
                  <span>Nocturnal Sighting Guide · 夜观鲲鹏指南</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#35302A]">
                  {lore.explorerHintEn}
                </p>
                <p className="mt-1 font-classical text-xs text-[#5A5247]">{lore.explorerHintZh}</p>
              </div>
            </section>

            <aside className="md:col-span-5" aria-label="Textual Provenance">
              <h3 className="font-display text-xl font-semibold text-[#1A1815]">
                Archival Provenance
              </h3>
              <dl className="mt-3 divide-y divide-[#DFD6C3] border-t border-b border-[#DFD6C3] text-sm">
                <div className="py-2.5">
                  <dt className="text-xs text-[#7A7164]">Shan Hai Jing Status</dt>
                  <dd className="mt-0.5 font-medium text-[#A62B22]">
                    Not in the Shan Hai Jing (Excluded from the 324 canonical entries)
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#7A7164]">True Classical Origin</dt>
                  <dd className="mt-0.5 text-[#1A1815]">
                    {lore.provenanceEn} (<span className="font-classical">{lore.provenanceZh}</span>)
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#7A7164]">Mythic Domain</dt>
                  <dd className="mt-0.5 text-[#35302A]">
                    Dark Northern Abyss (<span className="font-classical">北冥</span>) · Northern
                    Night Skies
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#7A7164]">Apparition Behavior</dt>
                  <dd className="mt-0.5 text-[#35302A]">
                    Appears intermittently at night high above the northern wilderness, cries faintly
                    across the wind, then vanishes back into the stars.
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
