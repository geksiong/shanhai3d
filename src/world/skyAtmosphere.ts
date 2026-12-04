import * as THREE from 'three';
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
  update: (
    atmosphere: DayNightAtmosphere,
    dtSec: number,
    animTime: number,
    showHighClouds: boolean,
  ) => void;
  dispose: () => void;
}

function createStarSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  grad.addColorStop(0.0, 'rgba(255, 252, 238, 1)');
  grad.addColorStop(0.28, 'rgba(235, 242, 255, 0.82)');
  grad.addColorStop(0.65, 'rgba(180, 206, 245, 0.2)');
  grad.addColorStop(1.0, 'rgba(180, 206, 245, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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

/**
 * Builds the living 24-hour sky atmosphere:
 * - Vertical gradient sky dome with soft sun/moon atmospheric glow
 * - Orbiting sun & moon discs
 * - Nighttime starfield dome
 * - 42 instanced multi-puff high-altitude clouds (2 draw calls total) drifting overhead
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
          gl_FragColor = vec4(col, 1.0);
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

  // 3. Night Starfield Dome (360 deterministic stars distributed over the upper sky hemisphere)
  const starCount = 360;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };
  for (let i = 0; i < starCount; i++) {
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(0.08 + rand() * 0.92); // upper sky hemisphere above horizon
    const r = 238;
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = r * Math.cos(phi);
    starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = rand();
    starColors[i * 3] = tint > 0.72 ? 1.0 : 0.85 + tint * 0.15;
    starColors[i * 3 + 1] = 0.88 + tint * 0.1;
    starColors[i * 3 + 2] = tint < 0.35 ? 1.0 : 0.82 + tint * 0.14;
  }
  const starGeo = trackGeo(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const starTex = trackTex(createStarSpriteTexture());
  const starMat = trackMat(
    new THREE.PointsMaterial({
      size: 3.6,
      sizeAttenuation: false,
      map: starTex,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: false,
    }),
  );
  const starPoints = new THREE.Points(starGeo, starMat);
  starPoints.renderOrder = -16;
  root.add(starPoints);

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

  const puffGeo = trackGeo(new THREE.IcosahedronGeometry(1, 1));
  const veilGeo = trackGeo(new THREE.PlaneGeometry(15, 8));

  const clouds: SkyCloudCluster[] = [];
  const puffSpecs: PuffOffsetSpec[] = [];
  const cloudCount = 42;
  for (let i = 0; i < cloudCount; i++) {
    const x = (rand() - 0.5) * 240;
    const z = (rand() - 0.5) * 240;
    const y = 17 + rand() * 17;
    const baseScale = 1.9 + rand() * 2.3;
    const lobes = 4 + (i % 2);
    const puffStart = puffSpecs.length;

    for (let l = 0; l < lobes; l++) {
      const lx = (l - (lobes - 1) * 0.5) * 2.3 * baseScale * 0.56;
      const ly = (l === Math.floor(lobes / 2) ? 0.48 : (rand() - 0.35) * 0.35) * baseScale;
      const lz = (rand() - 0.5) * 1.45 * baseScale;
      const sx = (1.7 + rand() * 0.9) * baseScale;
      const sy = (0.58 + rand() * 0.32) * baseScale;
      const sz = (1.15 + rand() * 0.68) * baseScale;
      puffSpecs.push({ lx, ly, lz, sx, sy, sz });
    }

    const rotY = rand() * Math.PI * 2;
    clouds.push({
      x,
      y,
      z,
      rotY,
      speed: 0.9 + rand() * 1.05,
      bobPhase: rand() * Math.PI * 2,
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

      // Under-veil rotated flat in XZ plane below cluster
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

    // Update nighttime stars
    starPoints.visible = atmosphere.starOpacity > 0.02;
    if (starPoints.visible) {
      starMat.opacity = atmosphere.starOpacity * (0.92 + Math.sin(animTime * 1.6) * 0.08);
      starPoints.rotation.y = animTime * 0.0025;
    }

    // Update drifting sky clouds (visible in Explorer Mode so bird's-eye Atlas stays crisp)
    skyCloudsGroup.visible = showHighClouds;
    cloudSolidMat.color.setRGB(
      atmosphere.cloudTint.r,
      atmosphere.cloudTint.g,
      atmosphere.cloudTint.b,
    );
    cloudSolidMat.opacity = atmosphere.cloudOpacity;
    cloudVeilMat.color.setRGB(
      atmosphere.cloudTint.r,
      atmosphere.cloudTint.g,
      atmosphere.cloudTint.b,
    );
    cloudVeilMat.opacity = atmosphere.cloudOpacity * 0.7;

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
    update,
    dispose: () => {
      ownedGeos.forEach((g) => g.dispose());
      ownedMats.forEach((m) => m.dispose());
      ownedTextures.forEach((t) => t.dispose());
    },
  };
}
