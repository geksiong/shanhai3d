import * as THREE from 'three';
import {
  CELESTIAL_POLE_TILT_RAD,
  CHINESE_CONSTELLATIONS,
  computeCelestialSiderealAngle,
  computeConstellationLabelAnchor,
  equatorialToLocalCartesian,
  GALACTIC_CENTER_LOCAL,
  GALACTIC_NORTH_POLE_LOCAL,
  generateBackgroundStars,
} from './celestialCatalog';
import type { DayNightAtmosphere } from './dayNightCycle';

interface SkyCloudCluster {
  x: number;
  y: number;
  z: number;
  rotY: number;
  speed: number;
  bobPhase: number;
  baseScale: number;
  puffStart: number;
  puffCount: number;
}

interface PuffOffsetSpec {
  lx: number;
  ly: number;
  lz: number;
  sx: number;
  sy: number;
  sz: number;
}

const _cloudClusterMatrix = new THREE.Matrix4();
const _cloudLocalMatrix = new THREE.Matrix4();
const _cloudFinalMatrix = new THREE.Matrix4();
const _cloudPos = new THREE.Vector3();
const _cloudQuat = new THREE.Quaternion();
const _cloudScale = new THREE.Vector3();
const _cloudEuler = new THREE.Euler();

export interface SkyAtmosphereHandle {
  root: THREE.Group;
  skyCloudsGroup: THREE.Group;
  driftPhase: number;
  celestialRotationRad: number;
  update: (
    atmosphere: DayNightAtmosphere,
    dtSec: number,
    animTime: number,
    showHighClouds: boolean,
  ) => void;
  dispose: () => void;
}

function createCelestialGlowTexture(coreRgba: string, midRgba: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0.0, coreRgba);
  grad.addColorStop(0.32, midRgba);
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createConstellationLabelTexture(zhName: string, enName: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 128);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(5, 10, 24, 0.72)';
  ctx.shadowBlur = 7;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 1;

  ctx.font = '500 36px "Noto Serif TC", "Songti SC", "PMingLiU", "PingFang SC", serif';
  ctx.fillStyle = 'rgba(208, 226, 252, 0.94)';
  ctx.fillText(zhName, 256, 44, 480);

  ctx.font = '500 24px "Cormorant Garamond", "Georgia", "Times New Roman", serif';
  ctx.fillStyle = 'rgba(192, 216, 246, 0.88)';
  ctx.fillText(enName, 256, 88, 480);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

/**
 * Builds the living 24-hour sky atmosphere:
 * - Vertical gradient sky dome with soft sun/moon atmospheric glow
 * - Orbiting sun & moon discs
 * - Rotating Chinese celestial sphere (Milky Way, 12 iconic Chinese Xingguan constellations
 *   with faint chart lines & glowing stars, plus 1,100 fainter flickering field stars)
 * - 42 instanced multi-puff high-altitude clouds drifting overhead
 */
export function createSkyAtmosphere(cloudPuffTexture: THREE.Texture): SkyAtmosphereHandle {
  const root = new THREE.Group();
  root.name = 'sky-atmosphere-root';

  const ownedGeos: THREE.BufferGeometry[] = [];
  const ownedMats: THREE.Material[] = [];
  const ownedTextures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    ownedGeos.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    ownedMats.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    ownedTextures.push(t);
    return t;
  };

  // 1. Gradient Sky Dome (BackSide sphere with smooth horizon-to-zenith vertical gradient)
  const skyUniforms = {
    uZenithColor: { value: new THREE.Color(0x5b95b8) },
    uHorizonColor: { value: new THREE.Color(0xdbe8e6) },
    uSunDir: { value: new THREE.Vector3(0.5, 0.7, 0.3).normalize() },
    uSunGlowColor: { value: new THREE.Color(0xffe7b8) },
    uSunGlowStrength: { value: 0.32 },
  };

  const skyDomeMat = trackMat(
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vWorldDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uZenithColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunGlowColor;
        uniform float uSunGlowStrength;
        varying vec3 vWorldDir;
        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          float grad = pow(h, 0.52);
          vec3 col = mix(uHorizonColor, uZenithColor, grad);
          float sunAlign = max(dot(dir, normalize(uSunDir)), 0.0);
          float sunHalo = pow(sunAlign, 10.0) * uSunGlowStrength;
          col += uSunGlowColor * sunHalo;
          float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
          gl_FragColor = vec4(col + dither, 1.0);
        }
      `,
    }),
  );

  const skyDome = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(265, 28, 18)), skyDomeMat);
  skyDome.renderOrder = -20;
  root.add(skyDome);

  // 2. Orbiting Sun & Moon
  const sunGlowTex = trackTex(
    createCelestialGlowTexture('rgba(255, 248, 220, 0.98)', 'rgba(255, 212, 138, 0.45)'),
  );
  const sunMat = trackMat(
    new THREE.SpriteMaterial({
      map: sunGlowTex,
      transparent: true,
      depthWrite: false,
      fog: false,
    }),
  );
  const sunSprite = new THREE.Sprite(sunMat);
  sunSprite.scale.set(28, 28, 1);
  sunSprite.renderOrder = -15;
  root.add(sunSprite);

  const moonGlowTex = trackTex(
    createCelestialGlowTexture('rgba(240, 246, 255, 0.96)', 'rgba(164, 198, 238, 0.35)'),
  );
  const moonMat = trackMat(
    new THREE.SpriteMaterial({
      map: moonGlowTex,
      transparent: true,
      depthWrite: false,
      fog: false,
    }),
  );
  const moonSprite = new THREE.Sprite(moonMat);
  moonSprite.scale.set(20, 20, 1);
  moonSprite.renderOrder = -15;
  root.add(moonSprite);

  // 3. Rotating Chinese Celestial Sphere (tilted 35° N polar axis, spinning with in-app time)
  const celestialPoleGroup = new THREE.Group();
  celestialPoleGroup.name = 'celestial-pole-frame';
  celestialPoleGroup.rotation.x = CELESTIAL_POLE_TILT_RAD;
  root.add(celestialPoleGroup);

  const celestialSpinGroup = new THREE.Group();
  celestialSpinGroup.name = 'celestial-spin-sphere';
  celestialPoleGroup.add(celestialSpinGroup);

  const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;

  // 3a. Volumetric-Feel Milky Way Band (銀河 / 天漢) aligned to true J2000 Galactic Plane
  const milkyWayUniforms = {
    uGalacticPole: {
      value: new THREE.Vector3(
        GALACTIC_NORTH_POLE_LOCAL[0],
        GALACTIC_NORTH_POLE_LOCAL[1],
        GALACTIC_NORTH_POLE_LOCAL[2],
      ).normalize(),
    },
    uGalacticCenter: {
      value: new THREE.Vector3(
        GALACTIC_CENTER_LOCAL[0],
        GALACTIC_CENTER_LOCAL[1],
        GALACTIC_CENTER_LOCAL[2],
      ).normalize(),
    },
    uOpacity: { value: 0 },
  };

  const milkyWayMat = trackMat(
    new THREE.ShaderMaterial({
      uniforms: milkyWayUniforms,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vLocalDir;
        varying vec3 vWorldDir;
        void main() {
          vLocalDir = normalize(position);
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uGalacticPole;
        uniform vec3 uGalacticCenter;
        uniform float uOpacity;
        varying vec3 vLocalDir;
        varying vec3 vWorldDir;

        float hash31(vec3 p) {
          return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
        }

        float noise3(vec3 p) {
          vec3 i = floor(p);
          vec3 f = fract(p);
          f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
          float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
          float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
          float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
          float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
          float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
          float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
          float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
          float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
          float nx00 = mix(n000, n100, f.x);
          float nx10 = mix(n010, n110, f.x);
          float nx01 = mix(n001, n101, f.x);
          float nx11 = mix(n011, n111, f.x);
          float nxy0 = mix(nx00, nx10, f.y);
          float nxy1 = mix(nx01, nx11, f.y);
          return mix(nxy0, nxy1, f.z);
        }

        float fbm(vec3 p) {
          float sum = 0.0;
          float amp = 0.52;
          for (int i = 0; i < 4; i++) {
            sum += amp * noise3(p);
            p *= 2.05;
            amp *= 0.5;
          }
          return sum;
        }

        void main() {
          vec3 dir = normalize(vLocalDir);
          float galSin = clamp(dot(dir, uGalacticPole), -1.0, 1.0);
          float galLat = asin(galSin);

          // Domain-warped 3D isotropic star clouds (no linear pole-stretching speedlines)
          vec3 q = vec3(
            fbm(dir * 2.1 + vec3(0.4, -1.1, 0.7)),
            fbm(dir * 2.1 + vec3(3.8, 1.9, -2.3)),
            fbm(dir * 2.1 + vec3(-2.6, 2.7, 1.5))
          );
          float broadClouds = fbm(dir * 3.4 + q * 1.15);
          float medClouds = fbm(dir * 6.8 + q * 1.45);
          float fineWisps = fbm(dir * 13.0 - q * 0.90);

          // Gentle organic meander along the galactic spine
          float latOffset = (q.x - 0.5) * 0.085 + (broadClouds - 0.5) * 0.055;
          float lat = galLat + latOffset;

          // Sagittarius Galactic Center bulge & longitudinal cloud variation
          float centerDot = dot(dir, uGalacticCenter);
          float centerAlign = max(centerDot, 0.0);
          float coreProximity = pow(centerAlign, 2.2);
          float coreBulge = pow(centerAlign, 3.6) * exp(-pow((galLat + (q.y - 0.5) * 0.03) / 0.175, 2.0));

          float bandWidth = 0.145 + 0.055 * coreProximity + (broadClouds - 0.5) * 0.04;
          float coreBand = exp(-pow(lat / bandWidth, 2.0));
          float outerHalo = exp(-pow(lat / (0.39 + 0.08 * coreProximity), 2.0)) * 0.30;

          float cloudBank = smoothstep(0.25, 0.76, broadClouds * 0.60 + medClouds * 0.40);
          float wispDetail = smoothstep(0.28, 0.80, medClouds * 0.58 + fineWisps * 0.42);
          float cloudBrightness = (0.32 + 0.68 * cloudBank) * (0.72 + 0.28 * wispDetail);

          // Crooked, irregular Great Rift & branching dark dust nebulae splitting the star clouds
          float riftCenter = (q.y - 0.5) * 0.10 + (medClouds - 0.5) * 0.068;
          float mainRift = exp(-pow((lat - riftCenter) / (0.042 + 0.022 * broadClouds), 2.0));
          float forkRift = exp(-pow((lat + 0.056 - (q.z - 0.5) * 0.082) / 0.026, 2.0)) * 0.56;
          float dustPatch = smoothstep(0.30, 0.72, fbm(dir * 5.2 - q * 1.35) * 0.64 + fineWisps * 0.36);
          float riftStrength = 0.48 + 0.52 * smoothstep(-0.35, 0.65, centerDot);
          float dustAbsorb = clamp((mainRift + forkRift) * (0.36 + 0.64 * dustPatch) * riftStrength, 0.0, 0.86);

          float luminousBand = (coreBand * cloudBrightness + outerHalo * (0.62 + 0.38 * cloudBank)) * (1.0 - dustAbsorb);
          float bulgeGlow = coreBulge * (0.74 + 0.26 * wispDetail) * (1.0 - 0.50 * dustAbsorb);

          float horizonFade = smoothstep(-0.02, 0.18, normalize(vWorldDir).y);
          float strength = (luminousBand * 0.94 + bulgeGlow * 0.76) * horizonFade * uOpacity;

          vec3 edgeTint = vec3(0.15, 0.23, 0.42);
          vec3 riverTint = vec3(0.76, 0.83, 0.96);
          vec3 warmCore = vec3(0.96, 0.87, 0.74);
          vec3 col = mix(edgeTint, riverTint, clamp(coreBand * cloudBrightness * 1.15, 0.0, 1.0));
          col = mix(col, warmCore, clamp(bulgeGlow * 1.25, 0.0, 1.0));

          gl_FragColor = vec4(col * strength, strength);
        }
      `,
    }),
  );

  const milkyWayDome = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(254, 48, 32)),
    milkyWayMat,
  );
  milkyWayDome.renderOrder = -19;
  celestialSpinGroup.add(milkyWayDome);

  // 3b. Faint Chinese Constellation Connecting Lines
  const lineCoords: number[] = [];
  const lineSphereR = 240;
  for (const constellation of CHINESE_CONSTELLATIONS) {
    for (const [iA, iB] of constellation.edges) {
      const sA = constellation.stars[iA];
      const sB = constellation.stars[iB];
      const [ax, ay, az] = equatorialToLocalCartesian(sA.raHours, sA.decDeg, lineSphereR);
      const [bx, by, bz] = equatorialToLocalCartesian(sB.raHours, sB.decDeg, lineSphereR);
      lineCoords.push(ax, ay, az, bx, by, bz);
    }
  }
  const lineGeo = trackGeo(new THREE.BufferGeometry());
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));

  const lineUniforms = {
    uColor: { value: new THREE.Color(0x90bce8) },
    uOpacity: { value: 0 },
  };
  const lineMat = trackMat(
    new THREE.ShaderMaterial({
      uniforms: lineUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying float vHorizon;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vHorizon = smoothstep(0.01, 0.16, normalize(worldPos.xyz).y);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vHorizon;
        void main() {
          float a = uOpacity * vHorizon;
          if (a < 0.004) discard;
          gl_FragColor = vec4(uColor * a, a);
        }
      `,
    }),
  );
  const constellationLines = new THREE.LineSegments(lineGeo, lineMat);
  constellationLines.renderOrder = -17;
  celestialSpinGroup.add(constellationLines);

  // 3c. Fainter Flickering Background Field Stars + Ultra-Fine Milky Way Star River (5,400 stars)
  const bgStars = generateBackgroundStars(5400, 242);
  const bgPos = new Float32Array(bgStars.length * 3);
  const bgCol = new Float32Array(bgStars.length * 3);
  const bgSize = new Float32Array(bgStars.length);
  const bgAlpha = new Float32Array(bgStars.length);
  const bgPhase = new Float32Array(bgStars.length);
  const bgSpeed = new Float32Array(bgStars.length);

  for (let i = 0; i < bgStars.length; i++) {
    const s = bgStars[i];
    bgPos[i * 3] = s.x;
    bgPos[i * 3 + 1] = s.y;
    bgPos[i * 3 + 2] = s.z;
    bgCol[i * 3] = s.r;
    bgCol[i * 3 + 1] = s.g;
    bgCol[i * 3 + 2] = s.b;
    bgSize[i] = s.size * dpr;
    bgAlpha[i] = s.alpha;
    bgPhase[i] = s.twinklePhase;
    bgSpeed[i] = s.twinkleSpeed;
  }

  const fieldGeo = trackGeo(new THREE.BufferGeometry());
  fieldGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
  fieldGeo.setAttribute('aColor', new THREE.BufferAttribute(bgCol, 3));
  fieldGeo.setAttribute('aSize', new THREE.BufferAttribute(bgSize, 1));
  fieldGeo.setAttribute('aAlpha', new THREE.BufferAttribute(bgAlpha, 1));
  fieldGeo.setAttribute('aTwinklePhase', new THREE.BufferAttribute(bgPhase, 1));
  fieldGeo.setAttribute('aTwinkleSpeed', new THREE.BufferAttribute(bgSpeed, 1));

  const fieldUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uDpr: { value: dpr },
  };
  const fieldMat = trackMat(
    new THREE.ShaderMaterial({
      uniforms: fieldUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        attribute float aTwinklePhase;
        attribute float aTwinkleSpeed;
        uniform float uTime;
        uniform float uDpr;
        varying vec3 vColor;
        varying float vAlpha;
        varying float vHorizon;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vHorizon = smoothstep(-0.01, 0.14, normalize(worldPos.xyz).y);
          float w1 = sin(uTime * aTwinkleSpeed + aTwinklePhase);
          float w2 = cos(uTime * (aTwinkleSpeed * 0.58) + aTwinklePhase * 1.73);
          float w3 = sin(uTime * (aTwinkleSpeed * 1.13) + aTwinklePhase * 0.71);
          float wave = clamp(0.5 + 0.36 * w1 * w2 + 0.16 * w3, 0.0, 1.0);
          float logicalSize = aSize / max(uDpr, 1.0);
          float flickerAmp = mix(0.22, 0.52, clamp((logicalSize - 1.45) / 1.55, 0.0, 1.0));
          float flicker = (1.0 - flickerAmp) + flickerAmp * wave;
          vAlpha = aAlpha * flicker;
          vColor = aColor;
          gl_PointSize = max(aSize, 1.25);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vAlpha;
        varying float vHorizon;
        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float dist = length(uv) * 2.0;
          if (dist > 1.0) discard;
          float core = exp(-dist * dist * 3.8);
          float soft = exp(-dist * dist * 1.7) * 0.38;
          float a = (core + soft) * vAlpha * 1.85 * vHorizon * uOpacity;
          gl_FragColor = vec4(vColor * a, a);
        }
      `,
    }),
  );
  const fieldStarPoints = new THREE.Points(fieldGeo, fieldMat);
  fieldStarPoints.renderOrder = -16;
  celestialSpinGroup.add(fieldStarPoints);

  // 3d. Glowing Chinese Constellation Stars (distinct luminous halos + steady shimmer)
  const constStarSpecs = CHINESE_CONSTELLATIONS.flatMap((c) => c.stars);
  const cPos = new Float32Array(constStarSpecs.length * 3);
  const cCol = new Float32Array(constStarSpecs.length * 3);
  const cSize = new Float32Array(constStarSpecs.length);
  const cGlow = new Float32Array(constStarSpecs.length);
  const cPhase = new Float32Array(constStarSpecs.length);
  const cSpeed = new Float32Array(constStarSpecs.length);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < constStarSpecs.length; i++) {
    const star = constStarSpecs[i];
    const [sx, sy, sz] = equatorialToLocalCartesian(star.raHours, star.decDeg, 238);
    cPos[i * 3] = sx;
    cPos[i * 3 + 1] = sy;
    cPos[i * 3 + 2] = sz;

    tmpColor.setHex(star.colorHex ?? 0xedf4ff);
    cCol[i * 3] = tmpColor.r;
    cCol[i * 3 + 1] = tmpColor.g;
    cCol[i * 3 + 2] = tmpColor.b;

    const magBoost = Math.max(0.42, Math.min(1.38, (4.8 - star.mag) / 3.5));
    cSize[i] = (5.8 + magBoost * 6.0) * dpr;
    cGlow[i] = magBoost;
    cPhase[i] = (i * 1.93) % (Math.PI * 2);
    cSpeed[i] = 0.62 + ((i * 37) % 11) * 0.065;
  }

  const constStarGeo = trackGeo(new THREE.BufferGeometry());
  constStarGeo.setAttribute('position', new THREE.BufferAttribute(cPos, 3));
  constStarGeo.setAttribute('aColor', new THREE.BufferAttribute(cCol, 3));
  constStarGeo.setAttribute('aSize', new THREE.BufferAttribute(cSize, 1));
  constStarGeo.setAttribute('aGlow', new THREE.BufferAttribute(cGlow, 1));
  constStarGeo.setAttribute('aPhase', new THREE.BufferAttribute(cPhase, 1));
  constStarGeo.setAttribute('aSpeed', new THREE.BufferAttribute(cSpeed, 1));

  const constStarUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
  };
  const constStarMat = trackMat(
    new THREE.ShaderMaterial({
      uniforms: constStarUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aGlow;
        attribute float aPhase;
        attribute float aSpeed;
        uniform float uTime;
        varying vec3 vColor;
        varying float vGlow;
        varying float vTwinkle;
        varying float vHorizon;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vHorizon = smoothstep(0.0, 0.13, normalize(worldPos.xyz).y);
          float w1 = sin(uTime * aSpeed + aPhase);
          float w2 = cos(uTime * (aSpeed * 0.67) + aPhase * 1.41);
          float shimmer = clamp(0.5 + 0.35 * w1 + 0.15 * w2, 0.0, 1.0);
          float twinkle = 0.68 + 0.32 * shimmer;
          vGlow = aGlow;
          vTwinkle = twinkle;
          vColor = aColor;
          gl_PointSize = aSize * (0.91 + 0.09 * twinkle);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vGlow;
        varying float vTwinkle;
        varying float vHorizon;
        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float dist = length(uv) * 2.0;
          if (dist > 1.0) discard;
          float core = exp(-dist * dist * 18.0);
          float halo = exp(-dist * dist * 4.2);
          float ray = (exp(-abs(uv.x) * 30.0) * exp(-abs(uv.y) * 5.6) +
                       exp(-abs(uv.y) * 30.0) * exp(-abs(uv.x) * 5.6)) *
                      0.22 * smoothstep(0.75, 1.35, vGlow);
          float intensity = (core * 1.15 + halo * (0.34 + 0.22 * vGlow) + ray) * vTwinkle * vHorizon * uOpacity;
          vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(core * 0.78, 0.0, 1.0));
          gl_FragColor = vec4(col * intensity, intensity);
        }
      `,
    }),
  );
  const constellationStarPoints = new THREE.Points(constStarGeo, constStarMat);
  constellationStarPoints.renderOrder = -15;
  celestialSpinGroup.add(constellationStarPoints);

  // 3e. Faint Bilingual Chinese & English Constellation Labels (anchored at spherical centroids)
  interface ConstellationLabelEntry {
    sprite: THREE.Sprite;
    mat: THREE.SpriteMaterial;
    unitDir: readonly [number, number, number];
  }
  const constellationLabels: ConstellationLabelEntry[] = [];
  for (const constellation of CHINESE_CONSTELLATIONS) {
    const anchor = computeConstellationLabelAnchor(constellation, 236);
    const labelTex = trackTex(
      createConstellationLabelTexture(anchor.zhName, anchor.enName),
    );
    const labelMat = trackMat(
      new THREE.SpriteMaterial({
        map: labelTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: true,
        fog: false,
      }),
    );
    const sprite = new THREE.Sprite(labelMat);
    sprite.position.set(anchor.x, anchor.y, anchor.z);
    sprite.scale.set(42, 10.5, 1);
    sprite.renderOrder = -14;
    celestialSpinGroup.add(sprite);
    constellationLabels.push({ sprite, mat: labelMat, unitDir: anchor.unitDir });
  }

  // 4. Slowly Floating High-Altitude Sky Clouds (instanced puffs + veils = 2 draw calls)
  const skyCloudsGroup = new THREE.Group();
  skyCloudsGroup.name = 'sky-drifting-clouds';
  root.add(skyCloudsGroup);

  const cloudSolidMat = trackMat(
    new THREE.MeshLambertMaterial({
      color: 0xfdfaf2,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      fog: false,
    }),
  );
  const cloudVeilMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: cloudPuffTexture,
      color: 0xfdfaf2,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    }),
  );

  const puffGeo = trackGeo(new THREE.SphereGeometry(1, 12, 8));
  const veilGeo = trackGeo(new THREE.PlaneGeometry(14, 7.5));

  let cloudSeed = 918273;
  const cloudRand = () => {
    cloudSeed = (cloudSeed * 1664525 + 1013904223) >>> 0;
    return cloudSeed / 0xffffffff;
  };

  const clouds: SkyCloudCluster[] = [];
  const puffSpecs: PuffOffsetSpec[] = [];
  const cloudCount = 38;
  for (let i = 0; i < cloudCount; i++) {
    const x = (cloudRand() - 0.5) * 240;
    const z = (cloudRand() - 0.5) * 240;
    const y = 26 + cloudRand() * 18;
    const baseScale = 1.65 + cloudRand() * 1.75;
    const lobes = 4 + (i % 2);
    const puffStart = puffSpecs.length;

    for (let l = 0; l < lobes; l++) {
      const lx = (l - (lobes - 1) * 0.5) * 2.3 * baseScale * 0.56;
      const ly = (l === Math.floor(lobes / 2) ? 0.48 : (cloudRand() - 0.35) * 0.35) * baseScale;
      const lz = (cloudRand() - 0.5) * 1.45 * baseScale;
      const sx = (1.7 + cloudRand() * 0.9) * baseScale;
      const sy = (0.58 + cloudRand() * 0.32) * baseScale;
      const sz = (1.15 + cloudRand() * 0.68) * baseScale;
      puffSpecs.push({ lx, ly, lz, sx, sy, sz });
    }

    const rotY = cloudRand() * Math.PI * 2;
    clouds.push({
      x,
      y,
      z,
      rotY,
      speed: 0.9 + cloudRand() * 1.05,
      bobPhase: cloudRand() * Math.PI * 2,
      baseScale,
      puffStart,
      puffCount: lobes,
    });
  }

  const puffInstanced = new THREE.InstancedMesh(puffGeo, cloudSolidMat, puffSpecs.length);
  puffInstanced.frustumCulled = false;
  skyCloudsGroup.add(puffInstanced);

  const veilInstanced = new THREE.InstancedMesh(veilGeo, cloudVeilMat, clouds.length);
  veilInstanced.frustumCulled = false;
  skyCloudsGroup.add(veilInstanced);

  const syncCloudMatrices = (animTime: number) => {
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      const cy = c.y + Math.sin(animTime * 0.35 + c.bobPhase) * 0.45;
      _cloudPos.set(c.x, cy, c.z);
      _cloudEuler.set(0, c.rotY, 0);
      _cloudQuat.setFromEuler(_cloudEuler);
      _cloudScale.set(1, 1, 1);
      _cloudClusterMatrix.compose(_cloudPos, _cloudQuat, _cloudScale);

      for (let p = 0; p < c.puffCount; p++) {
        const spec = puffSpecs[c.puffStart + p];
        _cloudPos.set(spec.lx, spec.ly, spec.lz);
        _cloudQuat.identity();
        _cloudScale.set(spec.sx, spec.sy, spec.sz);
        _cloudLocalMatrix.compose(_cloudPos, _cloudQuat, _cloudScale);
        _cloudFinalMatrix.multiplyMatrices(_cloudClusterMatrix, _cloudLocalMatrix);
        puffInstanced.setMatrixAt(c.puffStart + p, _cloudFinalMatrix);
      }

      _cloudPos.set(0, -0.35 * c.baseScale, 0);
      _cloudEuler.set(Math.PI / 2, 0, 0);
      _cloudQuat.setFromEuler(_cloudEuler);
      const vs = c.baseScale * 0.6;
      _cloudScale.set(vs, vs, vs);
      _cloudLocalMatrix.compose(_cloudPos, _cloudQuat, _cloudScale);
      _cloudFinalMatrix.multiplyMatrices(_cloudClusterMatrix, _cloudLocalMatrix);
      veilInstanced.setMatrixAt(i, _cloudFinalMatrix);
    }
    puffInstanced.instanceMatrix.needsUpdate = true;
    veilInstanced.instanceMatrix.needsUpdate = true;
  };
  syncCloudMatrices(0);

  let driftPhase = 0;
  let celestialRotationRad = computeCelestialSiderealAngle(0);

  const update = (
    atmosphere: DayNightAtmosphere,
    dtSec: number,
    animTime: number,
    showHighClouds: boolean,
  ) => {
    // Update sky dome gradient & sun glow
    skyUniforms.uZenithColor.value.setRGB(
      atmosphere.skyZenith.r,
      atmosphere.skyZenith.g,
      atmosphere.skyZenith.b,
    );
    skyUniforms.uHorizonColor.value.setRGB(
      atmosphere.skyHorizon.r,
      atmosphere.skyHorizon.g,
      atmosphere.skyHorizon.b,
    );
    skyUniforms.uSunDir.value.set(
      atmosphere.sunDir[0],
      atmosphere.sunDir[1],
      atmosphere.sunDir[2],
    );
    skyUniforms.uSunGlowStrength.value =
      atmosphere.dayFactor * 0.3 + atmosphere.twilightFactor * 0.36;

    // Update sun & moon orbital sprites
    const orbitR = 225;
    sunSprite.position.set(
      atmosphere.sunDir[0] * orbitR,
      atmosphere.sunDir[1] * orbitR,
      atmosphere.sunDir[2] * orbitR,
    );
    sunSprite.visible = atmosphere.sunDir[1] > -0.14;
    sunMat.opacity = Math.max(0, Math.min(1, (atmosphere.sunDir[1] + 0.14) / 0.25));

    moonSprite.position.set(
      atmosphere.moonDir[0] * orbitR,
      atmosphere.moonDir[1] * orbitR,
      atmosphere.moonDir[2] * orbitR,
    );
    moonSprite.visible = atmosphere.moonDir[1] > -0.1;
    moonMat.opacity =
      Math.max(0, Math.min(1, (atmosphere.moonDir[1] + 0.1) / 0.22)) *
      (0.35 + atmosphere.nightFactor * 0.65);

    // Rotate the Chinese celestial vault strictly in accordance with the 24-hour in-app time
    celestialRotationRad = computeCelestialSiderealAngle(atmosphere.phase);
    celestialSpinGroup.rotation.y = celestialRotationRad;

    const starOp = atmosphere.starOpacity;
    celestialSpinGroup.visible = starOp > 0.015;
    if (celestialSpinGroup.visible) {
      milkyWayUniforms.uOpacity.value = starOp * 0.72;
      lineUniforms.uOpacity.value = starOp * 0.28;
      fieldUniforms.uTime.value = animTime;
      fieldUniforms.uOpacity.value = starOp * 0.96;
      constStarUniforms.uTime.value = animTime;
      constStarUniforms.uOpacity.value = starOp;

      const cosS = Math.cos(celestialRotationRad);
      const sinS = Math.sin(celestialRotationRad);
      const cosT = Math.cos(CELESTIAL_POLE_TILT_RAD);
      const sinT = Math.sin(CELESTIAL_POLE_TILT_RAD);
      for (let i = 0; i < constellationLabels.length; i++) {
        const entry = constellationLabels[i];
        const [lx, ly, lz] = entry.unitDir;
        const sz = -lx * sinS + lz * cosS;
        const worldY = ly * cosT - sz * sinT;
        const t = Math.max(0, Math.min(1, (worldY - 0.03) / (0.19 - 0.03)));
        const horizonFade = t * t * (3 - 2 * t);
        entry.sprite.visible = horizonFade > 0.01;
        entry.mat.opacity = starOp * 0.48 * horizonFade;
      }
    }

    // Update drifting sky clouds (visible in Explorer Mode; solid 3D puffs dissolve into whisper-faint veils at night)
    skyCloudsGroup.visible = showHighClouds;
    const puffDayBlend = Math.max(0, Math.min(1, (atmosphere.dayFactor - 0.08) / 0.47));
    puffInstanced.visible = puffDayBlend > 0.02;
    cloudSolidMat.color.setRGB(
      atmosphere.cloudTint.r,
      atmosphere.cloudTint.g,
      atmosphere.cloudTint.b,
    );
    cloudSolidMat.opacity = atmosphere.cloudOpacity * puffDayBlend;
    cloudVeilMat.color.setRGB(
      atmosphere.cloudTint.r,
      atmosphere.cloudTint.g,
      atmosphere.cloudTint.b,
    );
    const veilDayBlend = Math.max(0.18, puffDayBlend);
    cloudVeilMat.opacity = atmosphere.cloudOpacity * 0.5 * veilDayBlend;

    if (showHighClouds && dtSec > 0) {
      driftPhase = (driftPhase + dtSec * 0.85) % 10000;
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        c.x += c.speed * dtSec;
        c.z += c.speed * 0.18 * dtSec;
        if (c.x > 135) c.x = -135;
        if (c.z > 135) c.z = -135;
      }
      syncCloudMatrices(animTime);
    }
  };

  return {
    root,
    skyCloudsGroup,
    get driftPhase() {
      return driftPhase;
    },
    get celestialRotationRad() {
      return celestialRotationRad;
    },
    update,
    dispose: () => {
      ownedGeos.forEach((g) => g.dispose());
      ownedMats.forEach((m) => m.dispose());
      ownedTextures.forEach((t) => t.dispose());
    },
  };
}
