import * as THREE from 'three';
import type { MonumentStyle, ShanHaiEntity } from '../types/atlas';
import type { MonumentMaterialLibrary } from './sculptureMaterials';
import {
  buildRiverWaystone,
  buildSeaSculpture,
  LANDMARK_SCULPTURE_BUILDERS,
  type SculptureBuilder,
} from './models/landmarksModels';
import { BEAST_SCULPTURE_BUILDERS } from './models/beastsModels';
import { DEITY_SERPENT_SCULPTURE_BUILDERS } from './models/deitiesSerpentsModels';
import { HOMELAND_SCULPTURE_BUILDERS } from './models/homelandsModels';
import { BESTIARY_PACK_SCULPTURE_BUILDERS } from './models/bestiaryPackModels';
import { EIGHTEEN_SCROLLS_SCULPTURE_BUILDERS } from './models/eighteenScrollsModels';
import { MYTHIC_PANTHEON_SCULPTURE_BUILDERS } from './models/mythicPantheonModels';
import { CELESTIAL_REALMS_SCULPTURE_BUILDERS } from './models/celestialRealmsModels';
import { PRIMORDIAL_WONDERS_SCULPTURE_BUILDERS } from './models/primordialWondersModels';
import { ANCIENT_SAGAS_SCULPTURE_BUILDERS } from './models/ancientSagasModels';
import { HEROIC_MYTHS_SCULPTURE_BUILDERS } from './models/heroicMythsModels';
import { IMMORTAL_CHRONICLES_SCULPTURE_BUILDERS } from './models/immortalChroniclesModels';
import { SHIFTING_SANDS_SCULPTURE_BUILDERS } from './models/shiftingSandsModels';
import { SACRED_MOUNTAINS_SCULPTURE_BUILDERS } from './models/sacredMountainsModels';

export { buildRiverWaystone, buildSeaSculpture };
export type { SculptureBuilder };

/**
 * Complete registry mapping every world & nested entity ID across Core Atlas (40),
 * Great Wilderness Nested Realm (15), Bestiary & Sacred Homelands (40),
 * Eighteen Scrolls & Great Seas (31 world/nested), and Mythic Pantheon (20 world/nested)
 * to its bespoke 3D sculpture.
 */
export const BESPOKE_SCULPTURE_BUILDERS: Readonly<Record<string, SculptureBuilder>> = {
  ...LANDMARK_SCULPTURE_BUILDERS,
  ...BEAST_SCULPTURE_BUILDERS,
  ...DEITY_SERPENT_SCULPTURE_BUILDERS,
  ...HOMELAND_SCULPTURE_BUILDERS,
  ...BESTIARY_PACK_SCULPTURE_BUILDERS,
  ...EIGHTEEN_SCROLLS_SCULPTURE_BUILDERS,
  ...MYTHIC_PANTHEON_SCULPTURE_BUILDERS,
  ...CELESTIAL_REALMS_SCULPTURE_BUILDERS,
  ...PRIMORDIAL_WONDERS_SCULPTURE_BUILDERS,
  ...ANCIENT_SAGAS_SCULPTURE_BUILDERS,
  ...HEROIC_MYTHS_SCULPTURE_BUILDERS,
  ...IMMORTAL_CHRONICLES_SCULPTURE_BUILDERS,
  ...SHIFTING_SANDS_SCULPTURE_BUILDERS,
  ...SACRED_MOUNTAINS_SCULPTURE_BUILDERS,
};

/**
 * Fallback mapping from coarse MonumentStyle to a representative realistic model
 * for any future expansion entity that does not yet define a bespoke ID builder.
 */
const STYLE_FALLBACK_ID: Record<MonumentStyle, string> = {
  kunlun_citadel: 'mount-kunlun',
  fusang_tree: 'fusang-tree',
  penglai_pavilion: 'penglai-isle',
  qingqiu_shrine: 'mount-qingqiu',
  zhongshan_beacon: 'mount-zhong',
  denglin_grove: 'denglin-grove',
  broken_pillar: 'mount-buzhou',
  jade_altar: 'mount-taishi',
  overseas_pavilion: 'country-of-gentlemen',
  avian_spirit: 'fenghuang',
  serpent_deity: 'zhulong',
  guardian_beast: 'luwu',
};

/**
 * Builds the realistic, Shan Hai Jing text-faithful 3D sculpture for any entity,
 * returning both the pivoted group (bottom-center y = 0) and any sub-parts tagged
 * for lightweight ambient life animation (`userData.animRole`).
 */
export function buildEntitySculpture(
  entity: ShanHaiEntity,
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
): {
  sculpture: THREE.Group;
  height: number;
  animatedParts: THREE.Object3D[];
} {
  const builder =
    BESPOKE_SCULPTURE_BUILDERS[entity.id] ??
    BESPOKE_SCULPTURE_BUILDERS[STYLE_FALLBACK_ID[entity.monumentStyle]] ??
    BESPOKE_SCULPTURE_BUILDERS['mount-taishi'];

  const sculpture = builder(mats, castShadow);
  sculpture.name = `sculpture-${entity.id}`;

  // Collect animated parts and capture their rest transforms once at build time
  const animatedParts: THREE.Object3D[] = [];
  sculpture.traverse((obj) => {
    const role = obj.userData?.animRole as string | undefined;
    if (role) {
      obj.userData.baseY = obj.position.y;
      obj.userData.baseRotZ = obj.rotation.z;
      obj.userData.baseRotY = obj.rotation.y;
      obj.userData.phase = (animatedParts.length * 1.17 + entity.coordinates.x * 0.13) % (Math.PI * 2);
      animatedParts.push(obj);
    }
  });

  // Compute exact sculpture height so celestial finial orbs & floating labels sit cleanly above
  const bbox = new THREE.Box3().setFromObject(sculpture);
  const measuredHeight = Number.isFinite(bbox.max.y) ? Math.max(1.8, bbox.max.y) : 3.2;

  return {
    sculpture,
    height: measuredHeight,
    animatedParts,
  };
}
