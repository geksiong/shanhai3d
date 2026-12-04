/**
 * 100% Procedural Web Audio API Regional Background Music (BGM) Engine.
 * Zero external audio files / zero 404s.
 *
 * Dynamically adapts scale, drone harmonics, instrument synthesis, and rhythmic feel
 * as the user travels across the Central Highlands, Inner Regional Folk Lands,
 * and Outer Exotic Lands beyond the Four Seas.
 */

import {
  evaluateBgmZone,
  midiToHz,
  type BgmInstrumentKind,
  type BgmPercussionKind,
  type BgmRegionId,
  type BgmThemeSpec,
  type BgmZoneEvaluation,
} from './bgmComposition';

export interface BgmEngineUpdate {
  x: number;
  z: number;
  enabled: boolean;
  volume: number; // 0..1
  paused: boolean;
}

export interface BgmSnapshot {
  region: BgmRegionId;
  regionNameEn: string;
  regionNameZh: string;
  styleLabel: string;
  exoticness: number;
  centralMix: number;
  isPlaying: boolean;
  effectiveGain: number;
}

export interface BgmEngine {
  unlock: () => void;
  update: (state: BgmEngineUpdate) => BgmSnapshot;
  getSnapshot: () => BgmSnapshot;
  dispose: () => void;
}

function createNoiseBuffer(ctx: AudioContext, seconds = 1.2): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

export function createBgmEngine(): BgmEngine {
  let ctx: AudioContext | null = null;
  let masterGain: GainNode | null = null;
  let musicBus: GainNode | null = null;
  let reverbSend: GainNode | null = null;
  let reverbReturn: GainNode | null = null;

  // Smoothly crossfading continuous harmonic drone bed
  let droneRootOsc: OscillatorNode | null = null;
  let droneFifthOsc: OscillatorNode | null = null;
  let droneOvertoneOsc: OscillatorNode | null = null;
  let droneOvertoneGain: GainNode | null = null;
  let droneFilter: BiquadFilterNode | null = null;
  let droneMasterGain: GainNode | null = null;
  let noiseBuf: AudioBuffer | null = null;
  let startedNodes: AudioScheduledSourceNode[] = [];

  let schedulerTimer = 0;
  let suspendTimer = 0;
  let nextStepTime = 0;
  let stepIndex = 0;
  let phraseCycle = 0;
  let disposed = false;

  let currentZone: BgmZoneEvaluation = evaluateBgmZone(0, 0);
  let lastEnabled = true;
  let lastVolume = 0.55;
  let lastPaused = false;
  let lastEffectiveGain = 0;

  // Cached audio parameter targets to avoid spamming setTargetAtTime at 60-120Hz
  let prevTargetGain = -1;
  let prevDroneRegion: BgmRegionId | null = null;
  let prevReverbMix = -1;
  let prevDroneHz = -1;
  let prevFifthHz = -1;
  let prevOvertoneHz = -1;
  let prevOvertoneGain = -1;
  let prevFilterHz = -1;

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

    // Warm archival mastering filter to eliminate harsh digital highs
    const warmLowpass = ctx.createBiquadFilter();
    warmLowpass.type = 'lowpass';
    warmLowpass.frequency.value = 5200;
    warmLowpass.Q.value = 0.6;
    warmLowpass.connect(masterGain);

    musicBus = ctx.createGain();
    musicBus.gain.value = 1.0;
    musicBus.connect(warmLowpass);

    // Dual-tap temple/mountain reverb send
    reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.38;

    reverbReturn = ctx.createGain();
    reverbReturn.gain.value = 0.42;
    reverbReturn.connect(warmLowpass);

    const delayL = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.21;
    const delayR = ctx.createDelay(1.0);
    delayR.delayTime.value = 0.34;
    const fbFilter = ctx.createBiquadFilter();
    fbFilter.type = 'lowpass';
    fbFilter.frequency.value = 2100;
    const fbGain = ctx.createGain();
    fbGain.gain.value = 0.32;

    reverbSend.connect(delayL);
    reverbSend.connect(delayR);
    delayL.connect(fbFilter);
    delayR.connect(fbFilter);
    fbFilter.connect(fbGain);
    fbGain.connect(delayL);
    delayL.connect(reverbReturn);
    delayR.connect(reverbReturn);

    // Continuous harmonic drone bed that morphs smoothly as the traveler crosses realms
    droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = currentZone.theme.droneBrightnessHz;
    droneFilter.Q.value = 1.1;

    droneMasterGain = ctx.createGain();
    droneMasterGain.gain.value = 0.14;
    droneFilter.connect(droneMasterGain);
    droneMasterGain.connect(musicBus);
    droneMasterGain.connect(reverbSend);

    droneRootOsc = ctx.createOscillator();
    droneRootOsc.type = 'triangle';
    droneRootOsc.frequency.value = midiToHz(currentZone.theme.droneMidi);
    const rootMix = ctx.createGain();
    rootMix.gain.value = 0.62;
    droneRootOsc.connect(rootMix);
    rootMix.connect(droneFilter);

    droneFifthOsc = ctx.createOscillator();
    droneFifthOsc.type = 'sine';
    droneFifthOsc.frequency.value = midiToHz(currentZone.theme.droneFifthMidi);
    const fifthMix = ctx.createGain();
    fifthMix.gain.value = 0.44;
    droneFifthOsc.connect(fifthMix);
    fifthMix.connect(droneFilter);

    droneOvertoneOsc = ctx.createOscillator();
    droneOvertoneOsc.type = 'sine';
    droneOvertoneOsc.frequency.value = midiToHz(currentZone.theme.rootMidi + 12);
    droneOvertoneGain = ctx.createGain();
    droneOvertoneGain.gain.value = currentZone.theme.overtoneGain;
    droneOvertoneOsc.connect(droneOvertoneGain);
    droneOvertoneGain.connect(droneFilter);

    droneRootOsc.start();
    droneFifthOsc.start();
    droneOvertoneOsc.start();
    startedNodes.push(droneRootOsc, droneFifthOsc, droneOvertoneOsc);

    noiseBuf = createNoiseBuffer(ctx, 1.2);
    nextStepTime = ctx.currentTime + 0.08;
  };

  const startScheduler = () => {
    if (schedulerTimer || disposed) return;
    schedulerTimer = window.setInterval(scheduleSteps, 120);
  };

  const stopScheduler = () => {
    if (schedulerTimer) {
      window.clearInterval(schedulerTimer);
      schedulerTimer = 0;
    }
  };

  const scaleDegreeToHz = (theme: BgmThemeSpec, degree: number, octaveShift = 0): number => {
    const scale = theme.scaleIntervals;
    const len = scale.length;
    const wrappedIdx = ((degree % len) + len) % len;
    const oct = Math.floor(degree / len) + octaveShift;
    return midiToHz(theme.rootMidi + scale[wrappedIdx] + oct * 12);
  };

  const playInstrumentNote = (
    instrument: BgmInstrumentKind,
    freq: number,
    time: number,
    dur: number,
    vel: number,
  ) => {
    if (!ctx || !musicBus || !reverbSend) return;

    const noteOut = ctx.createGain();
    noteOut.connect(musicBus);
    noteOut.connect(reverbSend);

    switch (instrument) {
      case 'guqin': {
        // Warm classical plucked silk string with subtle pitch slide settle
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.type = 'sine';
        osc2.type = 'triangle';
        osc1.frequency.setValueAtTime(freq * 1.028, time);
        osc1.frequency.exponentialRampToValueAtTime(freq, time + 0.065);
        osc2.frequency.setValueAtTime(freq * 2.0, time);

        const h2Gain = ctx.createGain();
        h2Gain.gain.value = 0.22;

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2400, time);
        lp.frequency.exponentialRampToValueAtTime(620, time + dur);

        noteOut.gain.setValueAtTime(0.0001, time);
        noteOut.gain.linearRampToValueAtTime(0.24 * vel, time + 0.014);
        noteOut.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.45);

        osc1.connect(lp);
        osc2.connect(h2Gain);
        h2Gain.connect(lp);
        lp.connect(noteOut);
        osc1.onended = () => {
          noteOut.disconnect();
        };
        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + dur * 1.5);
        osc2.stop(time + dur * 1.5);
        break;
      }

      case 'banhu': {
        // Resonant northwestern folk bowed spike fiddle
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq * 0.985, time);
        osc.frequency.linearRampToValueAtTime(freq, time + 0.05);

        const formant = ctx.createBiquadFilter();
        formant.type = 'bandpass';
        formant.frequency.setValueAtTime(1180, time);
        formant.Q.value = 2.4;

        noteOut.gain.setValueAtTime(0.0001, time);
        noteOut.gain.linearRampToValueAtTime(0.2 * vel, time + 0.045);
        noteOut.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.05);

        osc.connect(formant);
        formant.connect(noteOut);
        osc.onended = () => {
          noteOut.disconnect();
        };
        osc.start(time);
        osc.stop(time + dur * 1.1);
        break;
      }

      case 'dizi': {
        // Lyrical bamboo flute with gentle breath onset and delicate vibrato
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);

        const vib = ctx.createOscillator();
        vib.type = 'sine';
        vib.frequency.value = 5.2;
        const vibDepth = ctx.createGain();
        vibDepth.gain.value = freq * 0.008;
        vib.connect(vibDepth);
        vibDepth.connect(osc.frequency);

        const h2 = ctx.createOscillator();
        h2.type = 'sine';
        h2.frequency.setValueAtTime(freq * 2, time);
        const h2Gain = ctx.createGain();
        h2Gain.gain.value = 0.14;

        noteOut.gain.setValueAtTime(0.0001, time);
        noteOut.gain.linearRampToValueAtTime(0.18 * vel, time + 0.055);
        noteOut.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.12);

        osc.connect(noteOut);
        h2.connect(h2Gain);
        h2Gain.connect(noteOut);
        osc.onended = () => {
          noteOut.disconnect();
        };
        osc.start(time);
        h2.start(time);
        vib.start(time);
        osc.stop(time + dur * 1.16);
        h2.stop(time + dur * 1.16);
        vib.stop(time + dur * 1.16);
        break;
      }

      case 'guzheng': {
        // Crisp plucked zither with bright attack cascading into silk sustain
        const oscA = ctx.createOscillator();
        const oscB = ctx.createOscillator();
        oscA.type = 'triangle';
        oscB.type = 'sawtooth';
        oscA.frequency.setValueAtTime(freq, time);
        oscB.frequency.setValueAtTime(freq * 1.002, time);

        const mixB = ctx.createGain();
        mixB.gain.value = 0.25;

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(3600, time);
        lp.frequency.exponentialRampToValueAtTime(840, time + dur * 1.1);

        noteOut.gain.setValueAtTime(0.0001, time);
        noteOut.gain.linearRampToValueAtTime(0.22 * vel, time + 0.009);
        noteOut.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.25);

        oscA.connect(lp);
        oscB.connect(mixB);
        mixB.connect(lp);
        lp.connect(noteOut);
        oscA.onended = () => {
          noteOut.disconnect();
        };
        oscA.start(time);
        oscB.start(time);
        oscA.stop(time + dur * 1.3);
        oscB.stop(time + dur * 1.3);
        break;
      }

      case 'matouqin': {
        // Deep expressive horsehead fiddle
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq * 0.99, time);
        osc.frequency.linearRampToValueAtTime(freq, time + 0.09);

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(980, time);
        lp.Q.value = 1.6;

        noteOut.gain.setValueAtTime(0.0001, time);
        noteOut.gain.linearRampToValueAtTime(0.21 * vel, time + 0.085);
        noteOut.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.25);

        osc.connect(lp);
        lp.connect(noteOut);
        osc.onended = () => {
          noteOut.disconnect();
        };
        osc.start(time);
        osc.stop(time + dur * 1.3);
        break;
      }

      case 'oud': {
        // Double-course plucked Silk Road lute
        const oscA = ctx.createOscillator();
        const oscB = ctx.createOscillator();
        oscA.type = 'sawtooth';
        oscB.type = 'triangle';
        oscA.frequency.setValueAtTime(freq, time);
        oscB.frequency.setValueAtTime(freq * 1.0035, time);

        const bp = ctx.createBiquadFilter();
        bp.type = 'lowpass';
        bp.frequency.setValueAtTime(2200, time);
        bp.frequency.exponentialRampToValueAtTime(560, time + dur * 0.9);
        bp.Q.value = 1.8;

        noteOut.gain.setValueAtTime(0.0001, time);
        noteOut.gain.linearRampToValueAtTime(0.2 * vel, time + 0.01);
        noteOut.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.05);

        oscA.connect(bp);
        oscB.connect(bp);
        bp.connect(noteOut);
        oscA.onended = () => {
          noteOut.disconnect();
        };
        oscA.start(time);
        oscB.start(time);
        oscA.stop(time + dur * 1.1);
        oscB.stop(time + dur * 1.1);
        break;
      }

      case 'gamelan': {
        // Paired beating bronze metallophone partials
        const partials: Array<[number, number]> = [
          [1.0, 0.65],
          [1.0055, 0.55],
          [2.012, 0.22],
          [2.76, 0.09],
        ];
        noteOut.gain.setValueAtTime(0.0001, time);
        noteOut.gain.linearRampToValueAtTime(0.18 * vel, time + 0.008);
        noteOut.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.65);

        for (let idx = 0; idx < partials.length; idx++) {
          const [ratio, amp] = partials[idx];
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq * ratio, time);
          const pGain = ctx.createGain();
          pGain.gain.value = amp;
          osc.connect(pGain);
          pGain.connect(noteOut);
          if (idx === partials.length - 1) {
            osc.onended = () => {
              noteOut.disconnect();
            };
          }
          osc.start(time);
          osc.stop(time + dur * 1.7);
        }
        break;
      }

      case 'koto': {
        // Radiant pelagic island koto / solar chime
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.type = 'triangle';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(freq, time);
        osc2.frequency.setValueAtTime(freq * 3.0, time);

        const chimeGain = ctx.createGain();
        chimeGain.gain.value = 0.14;

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(4200, time);
        lp.frequency.exponentialRampToValueAtTime(1100, time + dur * 1.3);

        noteOut.gain.setValueAtTime(0.0001, time);
        noteOut.gain.linearRampToValueAtTime(0.2 * vel, time + 0.011);
        noteOut.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.55);

        osc1.connect(lp);
        osc2.connect(chimeGain);
        chimeGain.connect(lp);
        lp.connect(noteOut);
        osc1.onended = () => {
          noteOut.disconnect();
        };
        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + dur * 1.6);
        osc2.stop(time + dur * 1.6);
        break;
      }

      case 'overtone': {
        // Crystalline arctic overtone harmonic & resonant breath
        const fund = ctx.createOscillator();
        const over = ctx.createOscillator();
        fund.type = 'sine';
        over.type = 'sine';
        fund.frequency.setValueAtTime(freq * 0.5, time);
        over.frequency.setValueAtTime(freq * 2.0, time);

        const overGain = ctx.createGain();
        overGain.gain.value = 0.36;

        noteOut.gain.setValueAtTime(0.0001, time);
        noteOut.gain.linearRampToValueAtTime(0.16 * vel, time + 0.11);
        noteOut.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.75);

        fund.connect(noteOut);
        over.connect(overGain);
        overGain.connect(noteOut);
        fund.onended = () => {
          noteOut.disconnect();
        };
        fund.start(time);
        over.start(time);
        fund.stop(time + dur * 1.8);
        over.stop(time + dur * 1.8);
        break;
      }
    }
  };

  const playPercussionHit = (
    percussion: BgmPercussionKind,
    time: number,
    accent: 'H' | 'L',
  ) => {
    if (!ctx || !musicBus || !reverbSend) return;
    const vel = accent === 'H' ? 1.0 : 0.48;

    if (percussion === 'bianzhong' || percussion === 'gong') {
      const baseHz = percussion === 'gong' ? 132 : 392;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.11 * vel, time + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, time + (percussion === 'gong' ? 2.1 : 1.35));
      g.connect(musicBus);
      g.connect(reverbSend);

      const ratios = percussion === 'gong' ? [1.0, 1.49, 2.04] : [1.0, 2.41];
      for (const ratio of ratios) {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseHz * ratio, time);
        osc.connect(g);
        osc.start(time);
        osc.stop(time + 2.2);
      }
      return;
    }

    if (percussion === 'woodblock') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(accent === 'H' ? 920 : 1140, time);
      osc.frequency.exponentialRampToValueAtTime(760, time + 0.055);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.075 * vel, time + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.075);
      osc.connect(g);
      g.connect(musicBus);
      osc.start(time);
      osc.stop(time + 0.085);
      return;
    }

    // Frame drum, Daf, or Shaman drum
    const isShaman = percussion === 'shaman_drum';
    const isDaf = percussion === 'daf';
    const fStart = isShaman ? 96 : isDaf && accent === 'L' ? 210 : 128;
    const fEnd = isShaman ? 42 : 58;
    const decay = isShaman ? 0.36 : 0.19;

    const drum = ctx.createOscillator();
    drum.type = 'sine';
    drum.frequency.setValueAtTime(fStart, time);
    drum.frequency.exponentialRampToValueAtTime(fEnd, time + decay);

    const dGain = ctx.createGain();
    dGain.gain.setValueAtTime(0.0001, time);
    dGain.gain.linearRampToValueAtTime((isShaman ? 0.16 : 0.12) * vel, time + 0.008);
    dGain.gain.exponentialRampToValueAtTime(0.0001, time + decay);

    drum.connect(dGain);
    dGain.connect(musicBus);
    drum.start(time);
    drum.stop(time + decay + 0.02);

    if (isDaf && accent === 'L' && noiseBuf) {
      const jingle = ctx.createBufferSource();
      jingle.buffer = noiseBuf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 3800;
      const jGain = ctx.createGain();
      jGain.gain.setValueAtTime(0.0001, time);
      jGain.gain.linearRampToValueAtTime(0.032, time + 0.006);
      jGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.09);
      jingle.connect(hp);
      hp.connect(jGain);
      jGain.connect(musicBus);
      jingle.start(time, 0, 0.1);
    }
  };

  function scheduleSteps() {
    if (disposed || !ctx || ctx.state !== 'running') return;
    if (!lastEnabled || lastVolume <= 0.001 || lastPaused || document.hidden) {
      nextStepTime = ctx.currentTime + 0.08;
      return;
    }

    const theme = currentZone.theme;
    const stepSec = 60 / theme.bpm / 2; // eighth-note grid
    const horizon = ctx.currentTime + 0.25;

    if (nextStepTime < ctx.currentTime - 0.1) {
      nextStepTime = ctx.currentTime + 0.04;
    }

    while (nextStepTime < horizon) {
      const idx = stepIndex % 16;
      const melDeg = theme.melodyPattern[idx];
      const counterDeg = theme.counterPattern[idx];
      const perc = theme.percussionPattern[idx];

      if (melDeg >= 0) {
        // Gentle octave lift every alternate 16-step phrase for organic flow
        const lift = phraseCycle % 2 === 1 && idx >= 8 && idx <= 11 ? 1 : 0;
        const hz = scaleDegreeToHz(theme, melDeg, lift);
        const noteDur = stepSec * (idx % 4 === 0 ? 1.8 : 1.25);
        playInstrumentNote(theme.leadInstrument, hz, nextStepTime, noteDur, 0.92);
      }

      if (counterDeg >= 0) {
        const counterHz = scaleDegreeToHz(theme, counterDeg, -1);
        const counterInst: BgmInstrumentKind =
          currentZone.exoticness > 0.55 ? 'gamelan' : 'guqin';
        playInstrumentNote(counterInst, counterHz, nextStepTime, stepSec * 1.9, 0.45);
      }

      if (perc !== '') {
        playPercussionHit(theme.percussion, nextStepTime, perc);
      }

      nextStepTime += stepSec;
      stepIndex = (stepIndex + 1) % 16;
      if (stepIndex === 0) {
        phraseCycle += 1;
      }
    }
  }

  const buildSnapshot = (): BgmSnapshot => {
    const isPlaying =
      !disposed &&
      lastEnabled &&
      lastVolume > 0.001 &&
      !lastPaused &&
      ctx !== null &&
      ctx.state === 'running';
    return {
      region: currentZone.primaryRegion,
      regionNameEn: currentZone.theme.nameEn,
      regionNameZh: currentZone.theme.nameZh,
      styleLabel: currentZone.theme.styleLabel,
      exoticness: currentZone.exoticness,
      centralMix: currentZone.centralMix,
      isPlaying,
      effectiveGain: lastEffectiveGain,
    };
  };

  const unlock = () => {
    if (disposed || !lastEnabled || lastVolume <= 0.001) return;
    initContext();
    if (suspendTimer) {
      window.clearTimeout(suspendTimer);
      suspendTimer = 0;
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (ctx && !lastPaused && !document.hidden) {
      startScheduler();
    }
  };

  const update = (state: BgmEngineUpdate): BgmSnapshot => {
    currentZone = evaluateBgmZone(state.x, state.z);
    lastEnabled = state.enabled;
    lastVolume = Math.max(0, Math.min(1, state.volume));
    lastPaused = state.paused;

    const shouldSilence = !lastEnabled || lastVolume <= 0.001 || lastPaused || document.hidden;
    const targetGain = shouldSilence ? 0.0001 : Math.pow(lastVolume, 1.35) * 0.42;
    lastEffectiveGain = shouldSilence ? 0 : targetGain;

    if (shouldSilence) {
      stopScheduler();
      if (ctx && masterGain && Math.abs(targetGain - prevTargetGain) > 0.0002) {
        prevTargetGain = targetGain;
        masterGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.12);
      }
      if (ctx && ctx.state === 'running' && !suspendTimer) {
        suspendTimer = window.setTimeout(() => {
          suspendTimer = 0;
          if (!disposed && ctx && ctx.state === 'running') {
            ctx.suspend().catch(() => {});
          }
        }, 320);
      }
      return buildSnapshot();
    }

    if (suspendTimer) {
      window.clearTimeout(suspendTimer);
      suspendTimer = 0;
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (ctx) {
      startScheduler();
    }

    if (
      ctx &&
      masterGain &&
      reverbSend &&
      droneRootOsc &&
      droneFifthOsc &&
      droneOvertoneOsc &&
      droneOvertoneGain &&
      droneFilter
    ) {
      const now = ctx.currentTime;
      const theme = currentZone.theme;

      if (Math.abs(targetGain - prevTargetGain) > 0.0005) {
        prevTargetGain = targetGain;
        masterGain.gain.setTargetAtTime(targetGain, now, 0.16);
      }

      if (prevDroneRegion !== currentZone.primaryRegion || Math.abs(theme.reverbMix - prevReverbMix) > 0.005) {
        prevDroneRegion = currentZone.primaryRegion;
        prevReverbMix = theme.reverbMix;
        reverbSend.gain.setTargetAtTime(theme.reverbMix, now, 0.55);
      }

      const droneHz = midiToHz(theme.droneMidi);
      const fifthHz = midiToHz(theme.droneFifthMidi);
      const overtoneHz = midiToHz(theme.rootMidi + 12 + (currentZone.exoticness > 0.65 ? 1 : 0));

      if (Math.abs(droneHz - prevDroneHz) > 0.05) {
        prevDroneHz = droneHz;
        droneRootOsc.frequency.setTargetAtTime(droneHz, now, 0.85);
      }
      if (Math.abs(fifthHz - prevFifthHz) > 0.05) {
        prevFifthHz = fifthHz;
        droneFifthOsc.frequency.setTargetAtTime(fifthHz, now, 0.85);
      }
      if (Math.abs(overtoneHz - prevOvertoneHz) > 0.05) {
        prevOvertoneHz = overtoneHz;
        droneOvertoneOsc.frequency.setTargetAtTime(overtoneHz, now, 0.95);
      }
      if (Math.abs(theme.overtoneGain - prevOvertoneGain) > 0.002) {
        prevOvertoneGain = theme.overtoneGain;
        droneOvertoneGain.gain.setTargetAtTime(theme.overtoneGain, now, 0.75);
      }
      if (Math.abs(theme.droneBrightnessHz - prevFilterHz) > 1) {
        prevFilterHz = theme.droneBrightnessHz;
        droneFilter.frequency.setTargetAtTime(theme.droneBrightnessHz, now, 0.75);
      }
    }

    return buildSnapshot();
  };

  return {
    unlock,
    update,
    getSnapshot: buildSnapshot,
    dispose: () => {
      disposed = true;
      stopScheduler();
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
