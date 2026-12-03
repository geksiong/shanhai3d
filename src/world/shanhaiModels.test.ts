import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { ALL_ATLAS_ENTITIES } from '../data/expansionRegistry';
import { createMonumentMaterials } from './sculptureMaterials';
import {
  BESPOKE_SCULPTURE_BUILDERS,
  buildEntitySculpture,
  buildRiverWaystone,
  buildSeaSculpture,
} from './shanhaiModels';

function countTrait(root: THREE.Object3D, trait: string): number {
  let count = 0;
  root.traverse((obj) => {
    if (obj.userData?.trait === trait) count++;
  });
  return count;
}

function inspectMeshes(root: THREE.Object3D): { meshCount: number; nanVertices: number } {
  let meshCount = 0;
  let nanVertices = 0;
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      meshCount++;
      const pos = obj.geometry.getAttribute('position');
      if (pos) {
        for (let i = 0; i < pos.count; i++) {
          if (
            !Number.isFinite(pos.getX(i)) ||
            !Number.isFinite(pos.getY(i)) ||
            !Number.isFinite(pos.getZ(i))
          ) {
            nanVertices++;
          }
        }
      }
    }
  });
  return { meshCount, nanVertices };
}

test('Every world and nested Shan Hai Jing entity has a bespoke 3D sculpture builder (55/55)', () => {
  const sculpturalEntities = ALL_ATLAS_ENTITIES.filter(
    (e) => e.placementMode === 'world' || e.placementMode === 'nested',
  );
  assert.equal(sculpturalEntities.length, 55, 'Expected 40 world + 15 nested entities');

  const missingIds = sculpturalEntities
    .filter((e) => !BESPOKE_SCULPTURE_BUILDERS[e.id])
    .map((e) => e.id);
  assert.deepEqual(missingIds, [], `Missing bespoke builders for: ${missingIds.join(', ')}`);
});

test('All 55 bespoke entity sculptures build cleanly with finite geometry and bounded height', () => {
  const mats = createMonumentMaterials(null);
  try {
    const sculpturalEntities = ALL_ATLAS_ENTITIES.filter(
      (e) => e.placementMode === 'world' || e.placementMode === 'nested',
    );
    for (const entity of sculpturalEntities) {
      const { sculpture, height } = buildEntitySculpture(entity, mats, false);
      const { meshCount, nanVertices } = inspectMeshes(sculpture);

      assert.ok(
        meshCount >= 5,
        `${entity.id} should compose at least 5 sculpted meshes (got ${meshCount})`,
      );
      assert.equal(nanVertices, 0, `${entity.id} contains non-finite NaN vertex coordinates`);
      assert.ok(
        height >= 1.2 && height <= 6.2,
        `${entity.id} height ${height.toFixed(2)} out of expected [1.2, 6.2] range`,
      );
    }
  } finally {
    mats.dispose();
  }
});

test('Iconic Shan Hai Jing sculptures faithfully match canonical text anatomy counts', () => {
  const mats = createMonumentMaterials(null);
  try {
    const entityById = new Map(ALL_ATLAS_ENTITIES.map((e) => [e.id, e]));

    const expectedTraits: Array<[string, string, number]> = [
      ['nine-tailed-fox', 'foxTail', 9],
      ['luwu', 'luwuTail', 9],
      ['kaiming', 'kaimingHead', 9],
      ['xiangliu', 'xiangliuHead', 9],
      ['tianwu', 'tianwuHead', 8],
      ['tianwu', 'tianwuLeg', 8],
      ['tianwu', 'tianwuTail', 8],
      ['fusang-tree', 'sunOrb', 10],
      ['fuzhu', 'fuzhuAntler', 4],
      ['dijiang', 'dijiangLeg', 6],
      ['dijiang', 'dijiangWing', 4],
      ['ming-she', 'mingsheWing', 4],
      ['three-azure-birds', 'azureBird', 3],
      ['jianmu-tree', 'jianmuRoot', 9],
      ['jianmu-tree', 'jianmuBough', 9],
      ['mount-kunlun', 'celestialGate', 9],
      ['country-of-gentlemen', 'gentlemanTiger', 2],
      ['xing-tian', 'chestEye', 2],
      ['xing-tian', 'navelMouth', 1],
      ['xing-tian', 'battleAxe', 1],
      ['xing-tian', 'warShield', 1],
      ['paoxiao', 'underarmEye', 2],
      ['feiyi', 'feiyiBody', 2],
      ['three-headed-country', 'threeHead', 3],
    ];

    for (const [id, trait, expectedCount] of expectedTraits) {
      const entity = entityById.get(id);
      assert.ok(entity, `Entity ${id} must exist in ALL_ATLAS_ENTITIES`);
      const { sculpture } = buildEntitySculpture(entity, mats, false);
      const actual = countTrait(sculpture, trait);
      assert.equal(
        actual,
        expectedCount,
        `${id}: expected ${expectedCount} "${trait}" parts matching Shan Hai Jing text, got ${actual}`,
      );
    }
  } finally {
    mats.dispose();
  }
});

test('All 9 sea markers and the river waystone build valid finite 3D sculptures', () => {
  const mats = createMonumentMaterials(null);
  try {
    const seaEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'sea');
    assert.equal(seaEntities.length, 9, 'Expected 9 sea/inland-sea entities');

    for (const entity of seaEntities) {
      const seaGroup = buildSeaSculpture(entity, mats, false);
      const { meshCount, nanVertices } = inspectMeshes(seaGroup);
      assert.ok(meshCount >= 3, `Sea sculpture ${entity.id} should have >= 3 meshes`);
      assert.equal(nanVertices, 0, `Sea sculpture ${entity.id} has NaN vertices`);
    }

    const waystone = buildRiverWaystone(mats, false);
    const { meshCount, nanVertices } = inspectMeshes(waystone);
    assert.ok(meshCount >= 3, 'River waystone should have >= 3 meshes');
    assert.equal(nanVertices, 0, 'River waystone has NaN vertices');
  } finally {
    mats.dispose();
  }
});
