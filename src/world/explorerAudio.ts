/**
 * 100% Procedural Web Audio API Soundscape for Shan Hai Jing Explorer Mode.
 * Zero external audio files / zero 404s.
 *
 * Synthesizes:
 * - Organic footsteps synced to left/right stride (grass/earth/sandy shore) + gentle boat water-lap
 * - Spatial distance-attenuated ocean waves when near or sailing the seas
 * - Spatial distance-attenuated babbling river current when near any of the 4 sacred rivers
 * - Daytime intermittent wildlife: mountain birds, meadow crickets, and occasional mountain monkeys
 * - Nighttime ambient soundscape: cool nocturnal breeze, rhythmic night cricket chorus, distant owls & night frogs
 */

export interface ExplorerAudioUpdate {
  active: boolean;
  muted: boolean;
  seaGain: number; // 0..1
  riverGain: number; // 0..1
  dayFactor: number; // 0..1
  nightFactor: number; // 0..1
  onLand: boolean;
  elevation: number;
  dtSec: number;
}

export interface ExplorerAudioEngine {
  unlock: () => void;
  playFootstep: (elevation: number, isLeft: boolean, sprinting: boolean) => void;
  playKunpengCry: (gain: number, pan: number) => void;
  update: (state: ExplorerAudioUpdate) => void;
  readonly lastWildlifeEvent: string;
  dispose: () => void;
}

function createNoiseBuffer(ctx: AudioContext, seconds = 2.5, pink = false): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  if (!pink) {
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  // Paul Kellet refined pink noise filter for warm ocean surf & mountain wind
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }
  return buffer;
}

export function createExplorerAudioEngine(): ExplorerAudioEngine {
  let ctx: AudioContext | null = null;
  let masterGain: GainNode | null = null;
  let whiteBuf: AudioBuffer | null = null;
  let pinkBuf: AudioBuffer | null = null;

  // Continuous ambient bed gain nodes
  let seaGainNode: GainNode | null = null;
  let riverGainNode: GainNode | null = null;
  let nightBedGainNode: GainNode | null = null;
  let nightCricketBedGainNode: GainNode | null = null;
  let startedNodes: AudioScheduledSourceNode[] = [];

  let isMuted = false;
  let isActive = false;
  let disposed = false;
  let suspendTimer = 0;
  let prevMaster = -1;
  let prevSea = -1;
  let prevRiver = -1;
  let prevNightWind = -1;
  let prevNightCrickets = -1;

  // Randomized wildlife timers (seconds until next organic sound)
  let birdTimer = 3.2;
  let cricketTimer = 5.4;
  let monkeyTimer = 14.5;
  let owlTimer = 6.0;
  let nightFrogTimer = 9.5;
  let lastWildlifeEvent = '';

  const initContext = () => {
    if (ctx || disposed || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      ctx = new AudioCtx();
    } catch {
      return;
    }

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);

    whiteBuf = createNoiseBuffer(ctx, 2.2, false);
    pinkBuf = createNoiseBuffer(ctx, 3.0, true);

    // 1. Spatial Ocean / Sea Waves Continuous Layer (low tide swell + airy surf foam)
    const seaSrc = ctx.createBufferSource();
    seaSrc.buffer = pinkBuf;
    seaSrc.loop = true;

    const seaLowFilter = ctx.createBiquadFilter();
    seaLowFilter.type = 'lowpass';
    seaLowFilter.frequency.value = 340;
    seaLowFilter.Q.value = 0.9;

    // Slow rhythmic ocean swell LFO (~7s per rolling wave)
    const seaLfo = ctx.createOscillator();
    seaLfo.type = 'sine';
    seaLfo.frequency.value = 0.14;
    const seaLfoDepth = ctx.createGain();
    seaLfoDepth.gain.value = 175;
    seaLfo.connect(seaLfoDepth);
    seaLfoDepth.connect(seaLowFilter.frequency);

    const seaSurfFilter = ctx.createBiquadFilter();
    seaSurfFilter.type = 'bandpass';
    seaSurfFilter.frequency.value = 1150;
    seaSurfFilter.Q.value = 0.7;
    const seaSurfMix = ctx.createGain();
    seaSurfMix.gain.value = 0.14;

    seaGainNode = ctx.createGain();
    seaGainNode.gain.value = 0.0001;

    seaSrc.connect(seaLowFilter);
    seaLowFilter.connect(seaGainNode);
    seaSrc.connect(seaSurfFilter);
    seaSurfFilter.connect(seaSurfMix);
    seaSurfMix.connect(seaGainNode);
    seaGainNode.connect(masterGain);

    seaSrc.start();
    seaLfo.start();
    startedNodes.push(seaSrc, seaLfo);

    // 2. Spatial River Current Continuous Layer (bright babbling stream)
    const riverSrc = ctx.createBufferSource();
    riverSrc.buffer = whiteBuf;
    riverSrc.loop = true;

    const riverBandA = ctx.createBiquadFilter();
    riverBandA.type = 'bandpass';
    riverBandA.frequency.value = 740;
    riverBandA.Q.value = 1.6;

    const riverBandB = ctx.createBiquadFilter();
    riverBandB.type = 'bandpass';
    riverBandB.frequency.value = 1650;
    riverBandB.Q.value = 1.8;

    const riverLfo = ctx.createOscillator();
    riverLfo.type = 'sine';
    riverLfo.frequency.value = 1.15;
    const riverLfoGain = ctx.createGain();
    riverLfoGain.gain.value = 190;
    riverLfo.connect(riverLfoGain);
    riverLfoGain.connect(riverBandA.frequency);

    riverGainNode = ctx.createGain();
    riverGainNode.gain.value = 0.0001;

    const riverMixB = ctx.createGain();
    riverMixB.gain.value = 0.28;
    riverSrc.connect(riverBandA);
    riverBandA.connect(riverGainNode);
    riverSrc.connect(riverBandB);
    riverBandB.connect(riverMixB);
    riverMixB.connect(riverGainNode);
    riverGainNode.connect(masterGain);

    riverSrc.start();
    riverLfo.start();
    startedNodes.push(riverSrc, riverLfo);

    // 3. Nighttime Mountain Breeze Bed
    const nightWindSrc = ctx.createBufferSource();
    nightWindSrc.buffer = pinkBuf;
    nightWindSrc.loop = true;

    const nightWindFilter = ctx.createBiquadFilter();
    nightWindFilter.type = 'bandpass';
    nightWindFilter.frequency.value = 260;
    nightWindFilter.Q.value = 1.8;

    const windLfo = ctx.createOscillator();
    windLfo.type = 'sine';
    windLfo.frequency.value = 0.09;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 85;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(nightWindFilter.frequency);

    nightBedGainNode = ctx.createGain();
    nightBedGainNode.gain.value = 0.0001;
    nightWindSrc.connect(nightWindFilter);
    nightWindFilter.connect(nightBedGainNode);
    nightBedGainNode.connect(masterGain);

    nightWindSrc.start();
    windLfo.start();
    startedNodes.push(nightWindSrc, windLfo);

    // 4. Nighttime Soft Distant Cricket Chorus Bed (gentle rhythmic nocturnal shimmer)
    const chorusOsc = ctx.createOscillator();
    chorusOsc.type = 'sine';
    chorusOsc.frequency.value = 4180;

    const chorusPulseLfo = ctx.createOscillator();
    chorusPulseLfo.type = 'sine';
    chorusPulseLfo.frequency.value = 3.2;
    const chorusPulseAmp = ctx.createGain();
    chorusPulseAmp.gain.value = 0.45;

    const chorusMod = ctx.createGain();
    chorusMod.gain.value = 0.55;
    chorusPulseLfo.connect(chorusPulseAmp);
    chorusPulseAmp.connect(chorusMod.gain);

    nightCricketBedGainNode = ctx.createGain();
    nightCricketBedGainNode.gain.value = 0.0001;

    chorusOsc.connect(chorusMod);
    chorusMod.connect(nightCricketBedGainNode);
    nightCricketBedGainNode.connect(masterGain);

    chorusOsc.start();
    chorusPulseLfo.start();
    startedNodes.push(chorusOsc, chorusPulseLfo);
  };

  const unlock = () => {
    if (disposed || isMuted || !isActive) return;
    initContext();
    if (suspendTimer) {
      window.clearTimeout(suspendTimer);
      suspendTimer = 0;
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  };

  const canPlayOneShot = () =>
    !disposed && isActive && !isMuted && ctx !== null && masterGain !== null && ctx.state === 'running';

  // Organic footstep crunch + soft heel thud
  const playFootstep = (elevation: number, isLeft: boolean, sprinting: boolean) => {
    if (!canPlayOneShot() || !ctx || !masterGain || !whiteBuf) return;
    const now = ctx.currentTime;
    const vol = sprinting ? 0.14 : 0.095;

    // Surface texture varies by terrain elevation (sandy shore vs verdant turf vs rocky peak)
    const centerFreq = elevation < 1.1 ? 1150 : elevation < 5.0 ? 680 : 1480;
    const pitchJitter = (isLeft ? 0.94 : 1.06) * (0.94 + Math.random() * 0.12);

    // Filtered noise burst for earth/grass brush
    const noise = ctx.createBufferSource();
    noise.buffer = whiteBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq * pitchJitter, now);
    filter.Q.value = 1.6;

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(vol, now + 0.012);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(masterGain);
    noise.start(now, Math.random() * 1.2, 0.12);

    // Soft low heel impact
    const thud = ctx.createOscillator();
    thud.type = 'sine';
    thud.frequency.setValueAtTime((isLeft ? 105 : 96) * (sprinting ? 1.12 : 1), now);
    thud.frequency.exponentialRampToValueAtTime(48, now + 0.075);

    const tGain = ctx.createGain();
    tGain.gain.setValueAtTime(0.0001, now);
    tGain.gain.linearRampToValueAtTime(vol * 0.72, now + 0.008);
    tGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    thud.connect(tGain);
    tGain.connect(masterGain);
    thud.start(now);
    thud.stop(now + 0.09);
  };

  // Daytime woodland bird song (melodic 2-4 note FM chirp phrase)
  const playBirdChirp = () => {
    if (!canPlayOneShot() || !ctx || !masterGain) return;
    const now = ctx.currentTime;
    const notes = 2 + Math.floor(Math.random() * 3);
    const baseFreq = 2100 + Math.random() * 1400;

    for (let i = 0; i < notes; i++) {
      const start = now + i * (0.11 + Math.random() * 0.06);
      const dur = 0.08 + Math.random() * 0.05;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      const f0 = baseFreq * (0.9 + Math.random() * 0.25);
      const f1 = f0 * (Math.random() > 0.4 ? 1.28 : 0.78);
      osc.frequency.setValueAtTime(f0, start);
      osc.frequency.exponentialRampToValueAtTime(f1, start + dur);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.045, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      osc.connect(g);
      g.connect(masterGain);
      osc.start(start);
      osc.stop(start + dur + 0.01);
    }
    lastWildlifeEvent = 'bird';
  };

  // Meadow & nocturnal cricket stridulation chirp (3-5 crisp high pulses)
  const playCricketChirp = (louderForNight: boolean) => {
    if (!canPlayOneShot() || !ctx || !masterGain) return;
    const now = ctx.currentTime;
    const pulses = 3 + Math.floor(Math.random() * 3);
    const freq = 4050 + Math.random() * 520;
    const peak = louderForNight ? 0.032 : 0.022;

    for (let i = 0; i < pulses; i++) {
      const t0 = now + i * 0.055;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq;
      bp.Q.value = 6;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(peak, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.038);

      osc.connect(bp);
      bp.connect(g);
      g.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + 0.042);
    }
    lastWildlifeEvent = 'cricket';
  };

  // Occasional mountain monkey / gibbon valley whoop-chatter call
  const playMonkeyCall = () => {
    if (!canPlayOneShot() || !ctx || !masterGain) return;
    const now = ctx.currentTime;
    const syllables = 3 + Math.floor(Math.random() * 2);

    for (let i = 0; i < syllables; i++) {
      const t0 = now + i * 0.24;
      const dur = 0.17 + (i === syllables - 1 ? 0.16 : 0);
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';

      const fStart = 420 + i * 65;
      const fPeak = fStart * 1.85;
      const fEnd = fStart * 1.1;
      osc.frequency.setValueAtTime(fStart, t0);
      osc.frequency.exponentialRampToValueAtTime(fPeak, t0 + dur * 0.48);
      osc.frequency.exponentialRampToValueAtTime(fEnd, t0 + dur);

      // Resonant vocal formant filter for authentic gibbon/monkey timbre
      const formant = ctx.createBiquadFilter();
      formant.type = 'bandpass';
      formant.frequency.setValueAtTime(980 + i * 90, t0);
      formant.Q.value = 3.2;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.052, t0 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      osc.connect(formant);
      formant.connect(g);
      g.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }
    lastWildlifeEvent = 'monkey';
  };

  // Nighttime distant mountain owl hoot ("hoo... hoo-hoooo")
  const playNightOwl = () => {
    if (!canPlayOneShot() || !ctx || !masterGain) return;
    const now = ctx.currentTime;
    const pattern = [
      { delay: 0, dur: 0.36, f0: 365, f1: 325 },
      { delay: 0.56, dur: 0.22, f0: 350, f1: 330 },
      { delay: 0.86, dur: 0.52, f0: 345, f1: 292 },
    ];
    for (const note of pattern) {
      const t0 = now + note.delay;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.f0, t0);
      osc.frequency.exponentialRampToValueAtTime(note.f1, t0 + note.dur);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.048, t0 + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + note.dur);

      osc.connect(g);
      g.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + note.dur + 0.02);
    }
    lastWildlifeEvent = 'owl';
  };

  // Nighttime tree-frog / marsh resonant trill
  const playNightFrog = () => {
    if (!canPlayOneShot() || !ctx || !masterGain) return;
    const now = ctx.currentTime;
    const croaks = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < croaks; i++) {
      const t0 = now + i * 0.22;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(640, t0);
      osc.frequency.exponentialRampToValueAtTime(980, t0 + 0.09);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.028, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);

      osc.connect(g);
      g.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + 0.13);
    }
    lastWildlifeEvent = 'night-frog';
  };

  // Distant celestial whale-horn + aerial reed cry of the Kunpeng from the northern night sky
  const playKunpengCry = (gain: number, pan: number) => {
    lastWildlifeEvent = 'kunpeng';
    if (!canPlayOneShot() || !ctx || !masterGain) return;
    const now = ctx.currentTime;
    const clampedGain = Math.max(0.08, Math.min(0.95, gain));
    const clampedPan = Math.max(-0.9, Math.min(0.9, pan));
    const dur = 2.25;

    const cryBus = ctx.createGain();
    cryBus.gain.setValueAtTime(0.0001, now);
    cryBus.gain.linearRampToValueAtTime(0.11 * clampedGain, now + 0.36);
    cryBus.gain.exponentialRampToValueAtTime(0.058 * clampedGain, now + 1.35);
    cryBus.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    // Distance-sensitive atmospheric warmth: faint & muffled far south, richer up north
    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'lowpass';
    airFilter.frequency.setValueAtTime(360 + clampedGain * 1120, now);
    airFilter.Q.value = 1.4;
    cryBus.connect(airFilter);

    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(clampedPan, now);
      airFilter.connect(panner);
      panner.connect(masterGain);
    } else {
      airFilter.connect(masterGain);
    }

    // Deep leviathan fundamental call
    const fund = ctx.createOscillator();
    fund.type = 'triangle';
    fund.frequency.setValueAtTime(142, now);
    fund.frequency.exponentialRampToValueAtTime(206, now + 0.68);
    fund.frequency.exponentialRampToValueAtTime(124, now + dur);
    const fundGain = ctx.createGain();
    fundGain.gain.value = 0.72;
    fund.connect(fundGain);
    fundGain.connect(cryBus);
    fund.start(now);
    fund.stop(now + dur + 0.04);

    // Ethereal aerial Peng overtone sweep
    const shimmer = ctx.createOscillator();
    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(284, now);
    shimmer.frequency.exponentialRampToValueAtTime(416, now + 0.72);
    shimmer.frequency.exponentialRampToValueAtTime(246, now + dur);
    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.42;
    shimmer.connect(shimmerGain);
    shimmerGain.connect(cryBus);
    shimmer.start(now);
    shimmer.stop(now + dur + 0.04);

    // Fifth harmonic resonance
    const fifth = ctx.createOscillator();
    fifth.type = 'sine';
    fifth.frequency.setValueAtTime(426, now + 0.08);
    fifth.frequency.exponentialRampToValueAtTime(618, now + 0.8);
    fifth.frequency.exponentialRampToValueAtTime(368, now + dur - 0.1);
    const fifthGain = ctx.createGain();
    fifthGain.gain.value = 0.16;
    fifth.connect(fifthGain);
    fifthGain.connect(cryBus);
    fifth.start(now + 0.08);
    fifth.stop(now + dur);

    // Soft nocturnal wind-breath swell accompanying the cry
    if (pinkBuf) {
      const breath = ctx.createBufferSource();
      breath.buffer = pinkBuf;
      const breathBp = ctx.createBiquadFilter();
      breathBp.type = 'bandpass';
      breathBp.frequency.setValueAtTime(520, now);
      breathBp.frequency.exponentialRampToValueAtTime(860, now + 0.75);
      breathBp.frequency.exponentialRampToValueAtTime(420, now + dur);
      breathBp.Q.value = 2.4;
      const breathGain = ctx.createGain();
      breathGain.gain.value = 0.35;
      breath.connect(breathBp);
      breathBp.connect(breathGain);
      breathGain.connect(cryBus);
      breath.start(now, Math.random() * 0.8, dur);
    }
  };

  const update = (state: ExplorerAudioUpdate) => {
    isActive = state.active;
    isMuted = state.muted;

    const shouldSilence = !state.active || state.muted || document.hidden;

    if (shouldSilence) {
      if (ctx && masterGain && Math.abs(0.0001 - prevMaster) > 0.0005) {
        prevMaster = 0.0001;
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.14);
      }
      if (ctx && ctx.state === 'running' && !suspendTimer) {
        suspendTimer = window.setTimeout(() => {
          suspendTimer = 0;
          if (!disposed && ctx && ctx.state === 'running') {
            ctx.suspend().catch(() => {});
          }
        }, 320);
      }
      return;
    }

    if (suspendTimer) {
      window.clearTimeout(suspendTimer);
      suspendTimer = 0;
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (ctx && masterGain && seaGainNode && riverGainNode && nightBedGainNode && nightCricketBedGainNode) {
      const now = ctx.currentTime;
      const targetMaster = 0.85;
      if (Math.abs(targetMaster - prevMaster) > 0.001) {
        prevMaster = targetMaster;
        masterGain.gain.setTargetAtTime(targetMaster, now, 0.14);
      }

      const targetSea = Math.max(0.0001, state.seaGain * 0.09);
      const targetRiver = Math.max(0.0001, state.riverGain * 0.032);
      const targetNightWind = Math.max(0.0001, state.nightFactor * 0.032);
      const targetNightCrickets = Math.max(
        0.0001,
        state.nightFactor * (state.onLand ? 0.012 : 0.003),
      );

      if (Math.abs(targetSea - prevSea) > 0.0004) {
        prevSea = targetSea;
        seaGainNode.gain.setTargetAtTime(targetSea, now, 0.22);
      }
      if (Math.abs(targetRiver - prevRiver) > 0.0004) {
        prevRiver = targetRiver;
        riverGainNode.gain.setTargetAtTime(targetRiver, now, 0.22);
      }
      if (Math.abs(targetNightWind - prevNightWind) > 0.0004) {
        prevNightWind = targetNightWind;
        nightBedGainNode.gain.setTargetAtTime(targetNightWind, now, 0.35);
      }
      if (Math.abs(targetNightCrickets - prevNightCrickets) > 0.0004) {
        prevNightCrickets = targetNightCrickets;
        nightCricketBedGainNode.gain.setTargetAtTime(targetNightCrickets, now, 0.35);
      }
    }

    if (state.dtSec <= 0) return;

    // Schedule organic daytime vs nighttime wildlife calls
    if (state.onLand) {
      if (state.dayFactor > 0.32) {
        birdTimer -= state.dtSec;
        if (birdTimer <= 0) {
          playBirdChirp();
          birdTimer = 5.5 + Math.random() * 7.5;
        }

        monkeyTimer -= state.dtSec;
        if (monkeyTimer <= 0) {
          playMonkeyCall();
          monkeyTimer = 24.0 + Math.random() * 20.0;
        }
      }

      cricketTimer -= state.dtSec;
      if (cricketTimer <= 0) {
        const isNight = state.nightFactor > 0.45;
        playCricketChirp(isNight);
        cricketTimer = isNight ? 3.2 + Math.random() * 4.5 : 8.0 + Math.random() * 9.0;
      }
    }

    // Dedicated nocturnal wildlife (owls & night frogs)
    if (state.nightFactor > 0.35) {
      owlTimer -= state.dtSec;
      if (owlTimer <= 0) {
        playNightOwl();
        owlTimer = 10.5 + Math.random() * 12.0;
      }

      nightFrogTimer -= state.dtSec;
      if (nightFrogTimer <= 0) {
        if (state.onLand || state.riverGain > 0.15) {
          playNightFrog();
        }
        nightFrogTimer = 7.5 + Math.random() * 9.5;
      }
    }
  };

  return {
    unlock,
    playFootstep,
    playKunpengCry,
    update,
    get lastWildlifeEvent() {
      return lastWildlifeEvent;
    },
    dispose: () => {
      disposed = true;
      if (suspendTimer) {
        window.clearTimeout(suspendTimer);
        suspendTimer = 0;
      }
      for (const node of startedNodes) {
        try {
          node.stop();
        } catch {
          // Ignore already stopped nodes
        }
      }
      startedNodes = [];
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
      }
    },
  };
}
