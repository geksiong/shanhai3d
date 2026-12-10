import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeKunpengAudioSpatial,
  createInitialKunpengState,
  evaluateKunpengFlightPose,
  isKunpengSpottedInView,
  KUNPENG_APPEAR_SECONDS,
  matchesKunpengQuery,
  stepKunpengState,
} from './kunpengLogic';

test('matchesKunpengQuery detects Chinese, pinyin, and folkloric keywords without false positives', () => {
  assert.equal(matchesKunpengQuery('鲲鹏'), true);
  assert.equal(matchesKunpengQuery('鲲'), true);
  assert.equal(matchesKunpengQuery('鹏'), true);
  assert.equal(matchesKunpengQuery('kunpeng'), true);
  assert.equal(matchesKunpengQuery('Kun Peng'), true);
  assert.equal(matchesKunpengQuery('big fish'), true);
  assert.equal(matchesKunpengQuery('Zhuangzi'), true);
  assert.equal(matchesKunpengQuery('逍遥游'), true);

  assert.equal(matchesKunpengQuery(''), false);
  assert.equal(matchesKunpengQuery('   '), false);
  assert.equal(matchesKunpengQuery('phoenix'), false);
  assert.equal(matchesKunpengQuery('kunlun'), false);
  assert.equal(matchesKunpengQuery('jiuweihu'), false);
});

test('Kunpeng stays dormant by day and appears randomly at night to soar across the northern sky', () => {
  const fixedRng = () => 0.25;
  let state = createInitialKunpengState(false, fixedRng);
  assert.equal(state.phase, 'dormant');
  assert.equal(state.opacity, 0);

  // Daytime steps keep Kunpeng dormant
  for (let i = 0; i < 120; i++) {
    const res = stepKunpengState(state, 0.25, 0.05, false, false, fixedRng);
    state = res.state;
    assert.equal(state.phase, 'dormant');
    assert.equal(res.emittedCry, false);
  }

  // Nighttime advances random dormancy countdown until Kunpeng manifests
  let sawAppearing = false;
  let sawFlying = false;
  let sawCry = false;
  for (let i = 0; i < 240; i++) {
    const res = stepKunpengState(state, 0.25, 0.9, false, false, fixedRng);
    state = res.state;
    if (state.phase === 'appearing') sawAppearing = true;
    if (state.phase === 'flying') sawFlying = true;
    if (res.emittedCry) sawCry = true;
    if (state.phase === 'flying') {
      assert.ok(state.z < -30, `Expected northern sky z < -30, got ${state.z}`);
      assert.ok(state.y > 24, `Expected high sky altitude y > 24, got ${state.y}`);
      assert.equal(state.opacity, 1);
    }
    if (sawFlying && sawCry) break;
  }

  assert.equal(sawAppearing, true);
  assert.equal(sawFlying, true);
  assert.equal(sawCry, true);

  // Eventually disappears after its flight window or when dawn arrives
  const dawnRes = stepKunpengState(state, 0.2, 0.1, false, false, fixedRng);
  assert.equal(dawnRes.state.phase, 'disappearing');

  let vanished = dawnRes.state;
  for (let i = 0; i < 30; i++) {
    vanished = stepKunpengState(vanished, 0.25, 0.1, false, false, fixedRng).state;
  }
  assert.equal(vanished.phase, 'dormant');
  assert.equal(vanished.opacity, 0);
});

test('Kunpeng prompt-spawn override activates immediately once night falls and smoothly fades in', () => {
  const fixedRng = () => 0.5;
  let state = createInitialKunpengState(true, fixedRng);
  state = stepKunpengState(state, 0.25, 0.9, false, true, fixedRng).state;
  state = stepKunpengState(state, 0.25, 0.9, false, true, fixedRng).state;
  assert.equal(state.phase, 'appearing');

  let elapsed = 0;
  while (elapsed < KUNPENG_APPEAR_SECONDS + 0.5) {
    state = stepKunpengState(state, 0.25, 0.9, false, true, fixedRng).state;
    elapsed += 0.25;
  }
  assert.equal(state.phase, 'flying');
  assert.equal(state.opacity, 1);
});

test('Kunpeng flight curve remains smoothly bounded in the northern sky across a full orbit', () => {
  for (let s = 0; s < 120; s++) {
    const pose = evaluateKunpengFlightPose(s * 0.5, 1.1);
    assert.ok(pose.z < -30 && pose.z > -125, `z=${pose.z} out of northern sky bounds`);
    assert.ok(pose.x > -60 && pose.x < 60, `x=${pose.x} out of bounds`);
    assert.ok(pose.y > 24 && pose.y < 45, `y=${pose.y} out of bounds`);
  }
});

test('Kunpeng spatial cry is faint in the south and grows stronger as the explorer rushes north', () => {
  const southAudio = computeKunpengAudioSpatial(6, 19, Math.PI, 0, -78);
  const midAudio = computeKunpengAudioSpatial(0, -30, Math.PI, 0, -78);
  const northAudio = computeKunpengAudioSpatial(0, -72, Math.PI, 0, -78);

  assert.ok(southAudio.gain < 0.3, `Expected faint south gain < 0.3, got ${southAudio.gain}`);
  assert.ok(midAudio.gain > southAudio.gain);
  assert.ok(northAudio.gain > midAudio.gain);
  assert.equal(southAudio.isNearNorth, false);
  assert.equal(northAudio.isNearNorth, true);

  // Stereo pan reflects east (+X) vs west (-X) offset when facing north (cameraYaw = 0 -> forward = -Z)
  const panRight = computeKunpengAudioSpatial(0, -40, 0, 40, -80);
  const panLeft = computeKunpengAudioSpatial(0, -40, 0, -40, -80);
  assert.ok(panRight.pan > 0.2);
  assert.ok(panLeft.pan < -0.2);
});

test('isKunpengSpottedInView detects when the explorer looks up toward Kunpeng in the northern sky', () => {
  const kunpeng = { x: 0, y: 34, z: -78, opacity: 1 };
  // Explorer at (0, 2, -40) looking north and upward
  const lookingAt = isKunpengSpottedInView(0, 2, -40, 0, 0.64, -0.76, kunpeng);
  assert.equal(lookingAt, true);

  // Looking strictly horizontally north from mid-north without tilting skyward should not falsely spot high-altitude Kunpeng
  const lookingFlat = isKunpengSpottedInView(0, 2, -40, 0, 0, -1, kunpeng);
  assert.equal(lookingFlat, false);

  // Looking south away from Kunpeng
  const lookingAway = isKunpengSpottedInView(0, 2, -40, 0, 0, 1, kunpeng);
  assert.equal(lookingAway, false);

  // Invisible / faded out
  assert.equal(isKunpengSpottedInView(0, 2, -40, 0, 0.64, -0.76, { ...kunpeng, opacity: 0.1 }), false);
});
