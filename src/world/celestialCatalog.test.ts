import test from 'node:test';
import assert from 'node:assert/strict';
import {
  celestialLocalToWorldDir,
  CHINESE_CONSTELLATIONS,
  computeCelestialSiderealAngle,
  computeConstellationLabelAnchor,
  computeGalacticLatitudeRad,
  equatorialToLocalCartesian,
  generateBackgroundStars,
  MIDNIGHT_LST_HOURS,
} from './celestialCatalog';

test('CHINESE_CONSTELLATIONS catalog has valid equatorial coords and well-formed edges', () => {
  assert.ok(CHINESE_CONSTELLATIONS.length >= 18);
  const ids = new Set(CHINESE_CONSTELLATIONS.map((c) => c.id));
  for (const required of [
    'beidou',
    'beiji-gouchen',
    'zhinu',
    'hegu',
    'tianjin',
    'xin-wei',
    'shenxiu',
    'nandou',
    'tianchuan-wuju',
    'waiping',
    'tiancang',
  ]) {
    assert.ok(ids.has(required), `Missing required constellation ${required}`);
  }

  for (const c of CHINESE_CONSTELLATIONS) {
    assert.ok(c.stars.length >= 4, `${c.id} should have >= 4 stars`);
    assert.ok(c.edges.length >= 3, `${c.id} should have >= 3 edges`);
    for (const s of c.stars) {
      assert.ok(s.raHours >= 0 && s.raHours < 24, `${c.id} star ${s.name} RA out of range`);
      assert.ok(s.decDeg >= -90 && s.decDeg <= 90, `${c.id} star ${s.name} Dec out of range`);
      assert.ok(Number.isFinite(s.mag));
    }
    for (const [a, b] of c.edges) {
      assert.ok(a >= 0 && a < c.stars.length && b >= 0 && b < c.stars.length);
      assert.notEqual(a, b);
    }
  }
});

test('celestial sphere rotates smoothly with in-app time and keeps Polaris fixed in the north', () => {
  const a0 = computeCelestialSiderealAngle(0.0);
  const a6 = computeCelestialSiderealAngle(0.25);
  const a12 = computeCelestialSiderealAngle(0.5);
  const a18 = computeCelestialSiderealAngle(0.75);

  // Advancing phase by 0.25 (6 hours) rotates sidereal angle by -pi/2
  const delta = ((a6 - a0) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  assert.ok(Math.abs(delta - Math.PI * 1.5) < 1e-6, '6 hours must rotate sky by -90 degrees');
  assert.notEqual(a0, a12);
  assert.notEqual(a12, a18);

  // Star rising at RA = MIDNIGHT_LST_HOURS + 6h sits in the East (+X) at midnight,
  // then arcs to High South (+Z, +Y) 6 hours later (phase = 0.25)
  const risingRa = (MIDNIGHT_LST_HOURS + 6) % 24;
  const localDir = equatorialToLocalCartesian(risingRa, 0, 1);
  const atMidnight = celestialLocalToWorldDir(localDir, 0.0);
  assert.ok(atMidnight[0] > 0.95, `Expected rising star in East (+X), got x=${atMidnight[0].toFixed(3)}`);

  const sixHoursLater = celestialLocalToWorldDir(localDir, 0.25);
  assert.ok(
    Math.abs(sixHoursLater[0]) < 0.05 && sixHoursLater[1] > 0.78 && sixHoursLater[2] > 0.54,
    `Expected star to cross Southern meridian (+Z, +Y ~55deg), got [${sixHoursLater.map((n) => n.toFixed(2)).join(', ')}]`,
  );

  // Gouchen Yi (Polaris) remains ~35 deg above Northern horizon (-Z) throughout all phases
  const polaris = CHINESE_CONSTELLATIONS.find((c) => c.id === 'beiji-gouchen')!.stars[0];
  const polarisLocal = equatorialToLocalCartesian(polaris.raHours, polaris.decDeg, 1);
  for (const p of [0.0, 0.25, 0.5, 0.75]) {
    const w = celestialLocalToWorldDir(polarisLocal, p);
    assert.ok(w[1] > 0.54 && w[2] < -0.78, `Polaris must remain high in North at phase ${p}`);
  }
});

test('generateBackgroundStars populates fainter flickering stars concentrated along the Milky Way', () => {
  const stars = generateBackgroundStars(5400, 1);
  assert.equal(stars.length, 5400);

  let milkyBandCount = 0;
  const speeds = new Set<number>();
  for (const s of stars) {
    assert.ok(s.alpha > 0 && s.alpha < 0.75, `Field star should stay fainter than beacons: ${s.alpha}`);
    assert.ok(s.size >= 1.0 && s.size <= 3.6);
    assert.ok(s.twinkleSpeed >= 0.3 && s.twinkleSpeed <= 1.3, `Field star twinkle should be calm: ${s.twinkleSpeed}`);
    speeds.add(Math.round(s.twinkleSpeed * 100));
    const latDeg = Math.abs((computeGalacticLatitudeRad([s.x, s.y, s.z]) * 180) / Math.PI);
    if (latDeg < 26) milkyBandCount++;
  }
  assert.ok(speeds.size > 40, 'Background stars should have varied asynchronous flicker speeds');
  assert.ok(
    milkyBandCount >= stars.length * 0.50,
    `Expected Milky Way band concentration >= 50%, got ${milkyBandCount}/${stars.length}`,
  );
});

test('computeConstellationLabelAnchor places bilingual label anchors at spherical centroids clear of star beacons', () => {
  for (const c of CHINESE_CONSTELLATIONS) {
    const anchor = computeConstellationLabelAnchor(c, 236);
    assert.ok(anchor.zhName.length > 0 && anchor.enName.length > 0);
    const r = Math.hypot(anchor.x, anchor.y, anchor.z);
    assert.ok(Math.abs(r - 236) < 1e-4, `${c.id} anchor radius should match 236`);
    const uLen = Math.hypot(anchor.unitDir[0], anchor.unitDir[1], anchor.unitDir[2]);
    assert.ok(Math.abs(uLen - 1) < 1e-5);

    // Verify 0h/24h wraparound constellation (shishi-bishi spans ~23h..0.2h) stays near ~23.6h (+Z), not 12h (-Z)
    if (c.id === 'shishi-bishi') {
      assert.ok(anchor.unitDir[2] > 0.85, `shishi-bishi anchor should sit near 0h (+Z), got z=${anchor.unitDir[2]}`);
    }

    // Verify anchor maintains angular clearance from every star in its constellation
    for (const s of c.stars) {
      const sd = equatorialToLocalCartesian(s.raHours, s.decDeg, 1);
      const dot =
        anchor.unitDir[0] * sd[0] + anchor.unitDir[1] * sd[1] + anchor.unitDir[2] * sd[2];
      const angDist = Math.acos(Math.max(-1, Math.min(1, dot)));
      assert.ok(
        angDist >= 0.032,
        `${c.id} label anchor too close (${angDist.toFixed(4)} rad) to ${s.name}`,
      );
    }
  }
});
