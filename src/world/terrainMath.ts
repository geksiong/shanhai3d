import type { CameraViewPreset, RealmId, ShanHaiEntity } from '../types/atlas';
import { getInlandSeaInfluence, getRiverCarveAndBank, getShiftingSandsInfluence } from './hydrology';

export interface MountainPeakSpec {
  x: number;
  z: number;
  height: number;
  radius: number;
  sharpness?: number;
}

/**
 * Inner Continent peaks (五藏山经 & 海内经, r <= 44) forming the core landmass
 * enclosed by the Four Seas water channel (r ~ 47..57).
 */
export const INNER_CONTINENT_PEAKS: readonly MountainPeakSpec[] = [
  // Central Realm — Mount Taishi, Mount Gumi & Broad Fertile River Valleys
  { x: 0, z: 0, height: 8.8, radius: 8.2, sharpness: 2.05 }, // Mount Taishi
  { x: -10, z: 6, height: 3.9, radius: 9.0, sharpness: 1.2 }, // Denglin Grove meadow
  { x: 10, z: -6, height: 4.0, radius: 8.2, sharpness: 1.2 }, // Bifang river meadow
  { x: 4, z: 9, height: 4.0, radius: 8.4, sharpness: 1.2 }, // Paoxiao plain
  { x: -9, z: -7, height: 4.0, radius: 8.4, sharpness: 1.2 }, // Fuzhu valley
  { x: 11, z: 5, height: 3.95, radius: 8.2, sharpness: 1.2 }, // Ming She meadow
  { x: -1, z: -11, height: 7.0, radius: 6.4, sharpness: 2.0 }, // Mount Gumi
  { x: -3, z: 12, height: 3.95, radius: 8.2, sharpness: 1.2 }, // Hua She river terrace
  { x: 1.5, z: -19.8, height: 3.85, radius: 9.4, sharpness: 1.15 }, // Rolling Yellow River valley lowlands
  { x: 11.5, z: -13.5, height: 3.85, radius: 9.2, sharpness: 1.15 }, // Yellow River alluvial plain
  { x: -12.5, z: -17.2, height: 3.9, radius: 8.8, sharpness: 1.18 }, // Youze Marsh eastern rim terrace
  { x: 16, z: -12, height: 3.85, radius: 9.0, sharpness: 1.15 }, // Yellow River lower plain approaching Bohai
  { x: -20, z: 16, height: 4.15, radius: 10.6, sharpness: 1.15 }, // Red River southwestern plain
  { x: -19.5, z: 22.8, height: 4.1, radius: 8.2, sharpness: 1.15 }, // Red River lower valley alluvial terrace
  { x: -26, z: -23, height: 3.95, radius: 9.0, sharpness: 1.18 }, // Black River northwestern saddle

  // Inner West Realm — Kunlun Massif, Jade Mountain & Flat Western Shifting Sands
  { x: -30, z: -3, height: 16.0, radius: 11.6, sharpness: 2.28 }, // Mount Kunlun
  { x: -25.0, z: -13.5, height: 11.6, radius: 8.7, sharpness: 2.2 }, // Xiwangmu (Jade Mountain)
  { x: -28, z: 11, height: 9.2, radius: 7.4, sharpness: 2.08 }, // Luwu (Huaijiang Peak)
  { x: -19, z: 1, height: 7.2, radius: 6.6, sharpness: 1.98 }, // Di Jiang (Mount Tian)
  { x: -37, z: 17, height: 8.4, radius: 7.0, sharpness: 2.08 }, // Qiongqi (Mount Gui)
  { x: -35, z: -19, height: 9.4, radius: 7.0, sharpness: 2.12 }, // Kaiming
  { x: -21, z: -34, height: 3.9, radius: 9.0, sharpness: 1.15 }, // Northwestern Shifting Sands dune apron
  { x: -31, z: -28, height: 3.9, radius: 9.0, sharpness: 1.15 }, // Northwestern desert pass
  { x: -40.2, z: -11.5, height: 3.9, radius: 8.8, sharpness: 1.15 }, // Western Shifting Sands dune basin
  { x: -41.2, z: -1.5, height: 3.9, radius: 8.6, sharpness: 1.15 }, // Shifting Sands western dune corridor
  { x: -40.2, z: 10.5, height: 3.9, radius: 8.4, sharpness: 1.15 }, // Shifting Sands southwestern dune terrace
  { x: -46.8, z: 8.0, height: 3.9, radius: 8.6, sharpness: 1.15 }, // Shifting Sands far-western desert plain along Black River
  { x: -52.5, z: -6.0, height: 3.9, radius: 9.2, sharpness: 1.15 }, // Outer western Shifting Sands desert steppe
  { x: -53.0, z: 6.5, height: 3.9, radius: 9.2, sharpness: 1.15 }, // Outer southwestern Shifting Sands desert shelf
  { x: -49.5, z: 16.5, height: 3.9, radius: 8.8, sharpness: 1.15 }, // Southwestern desert plain west of Black River

  // Inner South Realm — Qingqiu & Danxue Peaks Above Southern Coastal Plains
  { x: 0, z: 26, height: 9.6, radius: 8.2, sharpness: 2.05 }, // Mount Qingqiu
  { x: -12, z: 24, height: 4.1, radius: 8.6, sharpness: 1.2 }, // Nine-Tailed Fox foothill meadow
  { x: 14, z: 25, height: 9.8, radius: 7.8, sharpness: 2.1 }, // Fenghuang (Mount Danxue approach)
  { x: 22, z: 33, height: 9.2, radius: 7.4, sharpness: 2.1 }, // Mount Danxue
  { x: -9.5, z: 39.8, height: 3.75, radius: 8.6, sharpness: 1.15 }, // Ba Snake coastal marsh
  { x: 7, z: 37, height: 4.2, radius: 7.8, sharpness: 1.28 }, // Xuan Gui southern coastal terrace

  // Inner North Realm — Mount Zhong & Northern Peaks Above Broad Steppe
  { x: -2, z: -28, height: 14.6, radius: 9.4, sharpness: 2.38 }, // Mount Zhong
  { x: -17, z: -28, height: 3.95, radius: 8.8, sharpness: 1.18 }, // Northern desert foothill plain
  { x: 15, z: -24, height: 9.4, radius: 7.4, sharpness: 2.18 }, // Jingwei (Fajiu Peak)
  { x: -11, z: -39, height: 9.5, radius: 7.0, sharpness: 2.2 }, // Bo Steed (Mount Zhongqu)
  { x: 15, z: -37, height: 9.0, radius: 6.8, sharpness: 2.2 }, // Feiyi (Mount Hunxi)
  { x: 22.5, z: -31.5, height: 9.0, radius: 7.0, sharpness: 2.2 }, // Mount Shanzhang / Zhujian / Baiye

  // Inner East Realm — Bohai Coastal Lowlands & Framing Promontories
  { x: 22.5, z: 3.0, height: 4.0, radius: 8.4, sharpness: 1.2 }, // Dang Kang eastern farmland
  { x: 26, z: -18, height: 3.95, radius: 8.4, sharpness: 1.2 }, // Bohai northern coastal headland
  { x: 25, z: 14, height: 4.1, radius: 8.2, sharpness: 1.22 }, // Fei eastern plain
  // Framing promontories partially enclosing Bohai Inland Sea like a natural classical gulf
  { x: 38, z: -15, height: 4.0, radius: 7.0, sharpness: 1.25 },
  { x: 37, z: 3, height: 4.0, radius: 7.0, sharpness: 1.25 },

  // Bestiary & Sacred Homelands — 12 Inner Continent Peaks
  { x: -24, z: 32, height: 8.8, radius: 7.0, sharpness: 2.08 }, // Mount Zhaoyao (招摇之山)
  { x: 14.5, z: 34.5, height: 8.4, radius: 6.8, sharpness: 2.08 }, // Mount Niuyang (杻阳之山)
  { x: -27.5, z: 18.0, height: 7.8, radius: 6.4, sharpness: 2.05 }, // Mount Xiaoci (小次之山)
  { x: -38.5, z: -12.5, height: 8.8, radius: 7.0, sharpness: 2.12 }, // Mount Taiqi (泰器之山)
  { x: -14.5, z: -27.5, height: 7.8, radius: 6.4, sharpness: 2.08 }, // Mount Danxun (丹熏之山)
  { x: -2.0, z: -40.5, height: 10.2, radius: 8.0, sharpness: 2.0 }, // Mount Qiaoming (谯明之山)
  { x: 27, z: -18.5, height: 7.4, radius: 6.4, sharpness: 2.05 }, // Mount Xunzhuang (栒状之山)
  { x: 37, z: 2, height: 7.6, radius: 6.4, sharpness: 2.05 }, // Mount Yuyue (余峩之山)
  { x: -11.0, z: 13.0, height: 7.4, radius: 6.2, sharpness: 2.05 }, // Mount Huo (霍山)
  { x: 12.0, z: 12.0, height: 7.8, radius: 6.4, sharpness: 2.05 }, // Mount Qingyao (青要之山)
  { x: 16.0, z: -1.0, height: 7.4, radius: 6.0, sharpness: 2.05 }, // Mount Manqu (蔓渠之山)
  { x: 6.5, z: -15.8, height: 7.2, radius: 5.8, sharpness: 2.05 }, // Mount Jinli (堇理之山)

  // Eighteen Scrolls Compendium — 4 Inner Continent Sites
  { x: -10.5, z: -14.5, height: 7.4, radius: 5.6, sharpness: 2.05 }, // Mount Shaoshi / Dishiu (少室之山 · 帝休)
  { x: -37.0, z: 6.5, height: 8.0, radius: 6.0, sharpness: 2.12 }, // Mount Zhang'e / Zheng (章莪之山 · 狰)
  { x: -23.5, z: -35.5, height: 8.2, radius: 6.6, sharpness: 2.08 }, // Mount Shaoxian / Yayu (少咸之山 · 窫窳)
  { x: 38.0, z: -11.5, height: 7.6, radius: 6.0, sharpness: 2.05 }, // Mount Geng / Zhuru (耿山 · 朱獳)

  // Mythic Pantheon Pack — 4 Inner Continent Valley & Meadow Sites
  { x: -2.5, z: 34.5, height: 4.05, radius: 7.8, sharpness: 1.2 }, // Changyou foothill
  { x: -4.0, z: 20.0, height: 3.95, radius: 7.8, sharpness: 1.18 }, // Lili meadow
  { x: 11.5, z: -31.5, height: 7.4, radius: 6.0, sharpness: 2.05 }, // Zhuhuai — Mount Beiyue (北岳之山)
  { x: 32.0, z: 16.0, height: 4.05, radius: 7.8, sharpness: 1.2 }, // Longzhi coastal terrace

  // Celestial Realms Pack — 6 Inner Continent Sites
  { x: -20.0, z: 12.0, height: 4.0, radius: 7.6, sharpness: 1.2 }, // Qinyuan slope
  { x: -14.0, z: 32.0, height: 4.05, radius: 7.8, sharpness: 1.2 }, // Yong Owl foothill
  { x: 3.8, z: -33.2, height: 4.1, radius: 7.4, sharpness: 1.22 }, // Gu — Dragon-Son valley
  { x: 4.0, z: -24.0, height: 7.8, radius: 6.2, sharpness: 2.06 }, // Mount Dai (带山 · 䑏疏 · 鵸䳜)
  { x: 20.0, z: -14.0, height: 3.95, radius: 7.6, sharpness: 1.18 }, // Lingling eastern plain
  { x: 30.0, z: 8.0, height: 4.05, radius: 7.8, sharpness: 1.2 }, // Dongdong eastern valley

  // Primordial Wonders Pack — 4 Inner Continent Sites
  { x: 0.0, z: -18.0, height: 3.95, radius: 7.8, sharpness: 1.18 }, // Shangao valley
  { x: -34.0, z: -26.0, height: 4.1, radius: 7.6, sharpness: 1.22 }, // Toulou Kunlun sand plain
  { x: -16.0, z: -20.0, height: 3.95, radius: 7.8, sharpness: 1.18 }, // Tianma meadow
  { x: 30.0, z: 24.0, height: 8.8, radius: 6.2, sharpness: 2.12 }, // Mount Kuaiji (会稽之山)

  // Ancient Sagas Pack — 4 Inner Continent Sites
  { x: 38.0, z: 12.0, height: 9.8, radius: 6.4, sharpness: 2.15 }, // Mount Taishan (东山经 · 泰山)
  { x: 22.0, z: 26.0, height: 4.0, radius: 7.6, sharpness: 1.2 }, // Qizhong Owl foothill
  { x: -8.0, z: -32.0, height: 4.0, radius: 7.6, sharpness: 1.2 }, // Baiye Pheasant steppe
  { x: -12.0, z: -1.0, height: 7.8, radius: 5.2, sharpness: 2.12 }, // Mount Pingfeng (平逢之山 · 骄虫)

  // Sacred Mountains Pack — Additional Inner Continent Peaks
  { x: -11.5, z: -8.0, height: 7.8, radius: 5.4, sharpness: 2.08 }, // Mount Gucheng (谷城之山)
  { x: -5.1, z: -4.9, height: 7.6, radius: 5.2, sharpness: 2.1 }, // Mount Ao'an (敖岸之山 · 熏池 · 夫诸)
  { x: -26.5, z: -22.8, height: 10.6, radius: 4.4, sharpness: 2.3 }, // Mount Huaijiang (槐江之山 · 英招)

  // Immortal Chronicles Pack — 1 Inner Continent Peak
  { x: -40.0, z: -2.0, height: 7.8, radius: 5.8, sharpness: 2.08 }, // Mount Qianlai / Xianyang (钱来之山 · 羬羊)

  // Shifting Sands Chronicles Pack — 3 Inner Shifting Sands Flat Desert Realms
  { x: -44.5, z: 11.0, height: 4.05, radius: 8.4, sharpness: 1.18 }, // Heshi Country (壑市之国)
  { x: -37.5, z: 25.5, height: 4.05, radius: 8.4, sharpness: 1.18 }, // Zhunduan & Xirong (埻端 · 璽蓉)
  { x: -43.5, z: 4.0, height: 4.1, radius: 8.4, sharpness: 1.18 }, // Chaoyun Country (朝雲之国)
];

/**
 * Enlarges the Four Seas (四海) encircling the Inner Continent by radially shifting
 * all outer continents, archipelagos, shelves, and overseas horizons outward.
 */
export const FOUR_SEAS_OUTER_PUSH = 28.0;

export function expandOuterCoord(x: number, z: number, push = FOUR_SEAS_OUTER_PUSH): [number, number] {
  const r = Math.hypot(x, z);
  if (r <= 62) return [x, z];
  const scale = (r + push) / r;
  return [Number((x * scale).toFixed(1)), Number((z * scale).toFixed(1))];
}

/**
 * Broad undulating continental & island-chain shelves underlying clustered outer realms
 * in the Shan Hai Jing (海外经 & 大荒经), leaving wide open bays, deep straits, and
 * isolated oceanic space for solitary islands (e.g. Kui at 7,000 li, North Pole Pillar, Women's Isle).
 */
const BASE_OUTER_CONTINENT_SHELVES: readonly MountainPeakSpec[] = [
  // East: Penglai–LieGushe–Gentlemen–Shebishi–Giants Immortal Subcontinent
  { x: 86.0, z: -5.0, height: 3.7, radius: 17.5, sharpness: 1.15 },
  { x: 96.0, z: 4.0, height: 3.65, radius: 16.0, sharpness: 1.15 },
  // East: Tang Valley Solar Island (Fusang + Yushiqie) separated by sea strait
  { x: 103.0, z: 28.5, height: 3.7, radius: 12.5, sharpness: 1.18 },
  // East: Near-shore Wu-Gufeng Headland (low coastal Thunder Marsh + Mount Gufeng)
  { x: 58.0, z: 38.5, height: 3.55, radius: 11.6, sharpness: 1.18 },
  // Northeast: Great Wilderness Corner Peninsula (Wang Hai + Yinglong)
  { x: 88.0, z: -52.0, height: 3.75, radius: 13.5, sharpness: 1.18 },

  // South: Overseas Winged-Folk Archipelago Chain (Biyi -> Pierced Chest -> Feathered Folk -> Huantou)
  { x: 38.5, z: 83.0, height: 3.65, radius: 13.8, sharpness: 1.15 },
  { x: 35.0, z: 97.0, height: 3.7, radius: 14.0, sharpness: 1.15 },
  // South: Staggered Inner-Outer Southern Ridge (Mount Ji + Mount Luwu)
  { x: 2.0, z: 74.0, height: 3.75, radius: 13.5, sharpness: 1.18 },
  // South: Deep Southern Fire Cape (Zhurong + Crimson Maple)
  { x: -1.0, z: 104.0, height: 3.8, radius: 14.0, sharpness: 1.18 },
  // Southwest: Duguang–Xiaoyang Fertile Homeland Island
  { x: -41.0, z: 82.0, height: 3.75, radius: 13.8, sharpness: 1.15 },

  // West: Broad Contiguous Great Western Shifting Sands Desert Continent (148°..212°, keeping NW/SW ocean straits clear)
  { x: -86.0, z: -26.0, height: 3.85, radius: 20.5, sharpness: 1.12 },
  { x: -104.0, z: -28.0, height: 3.85, radius: 20.5, sharpness: 1.12 },
  { x: -94.0, z: -48.0, height: 3.8, radius: 17.0, sharpness: 1.15 },
  { x: -112.0, z: -42.0, height: 3.8, radius: 16.0, sharpness: 1.15 },
  { x: -84.0, z: 2.0, height: 3.75, radius: 18.5, sharpness: 1.12 },
  { x: -104.0, z: 2.0, height: 3.8, radius: 18.5, sharpness: 1.12 },
  { x: -92.0, z: 24.0, height: 3.75, radius: 18.5, sharpness: 1.12 },
  { x: -110.0, z: 24.0, height: 3.75, radius: 16.5, sharpness: 1.15 },
  { x: -72.0, z: -38.0, height: 3.75, radius: 13.0, sharpness: 1.15 },
  { x: -114.0, z: 40.0, height: 3.75, radius: 13.5, sharpness: 1.15 },

  // North: Northwest Twilight Massif (Zhulong + Xiangliu)
  { x: -46.0, z: -75.0, height: 3.8, radius: 13.5, sharpness: 1.18 },
  // East: Dawn Sea Bridge (Di Jun) linking Penglai–Wang Hai
  { x: 82.0, z: -34.0, height: 3.65, radius: 12.0, sharpness: 1.18 },
  // South: Cangwu–Flame Emperor Peninsula & Yanhuo Cape
  { x: -18.0, z: 96.0, height: 3.75, radius: 14.0, sharpness: 1.18 },
  { x: 20.0, z: 100.0, height: 3.7, radius: 13.5, sharpness: 1.18 },
  // North: Broad Northern Wilderness Tundra Continent (Xunmu + Youdu + Nuba + Qiongqiong + Chi You + Jiliang)
  { x: -10.0, z: -87.0, height: 3.8, radius: 18.5, sharpness: 1.15 },
  { x: 14.0, z: -88.0, height: 3.8, radius: 18.5, sharpness: 1.15 },
  { x: 24.0, z: -82.0, height: 3.7, radius: 14.0, sharpness: 1.15 },
  { x: -38.0, z: 92.0, height: 3.75, radius: 14.5, sharpness: 1.18 }, // Houji–Duguang southern terrace
  { x: -28.0, z: 100.0, height: 3.75, radius: 12.0, sharpness: 1.16 }, // Shuangshuang western Red-Water shelf
  { x: 16.0, z: 80.0, height: 3.65, radius: 12.0, sharpness: 1.18 }, // Guilin–Pierced-Chest southern isle chain
  { x: -42.0, z: -90.0, height: 3.75, radius: 12.5, sharpness: 1.18 }, // Yanwei NW cape
  { x: 95.0, z: 42.0, height: 3.65, radius: 11.5, sharpness: 1.18 }, // Heichi eastern island
  { x: 98.0, z: -20.0, height: 3.65, radius: 11.5, sharpness: 1.18 }, // Xuangu eastern headland

  // Sacred Mountains Pack & Relocated Outer Coastlines
  { x: -102.0, z: -72.0, height: 3.85, radius: 18.0, sharpness: 1.15 }, // NW Shushu–Shewu plateau
  { x: -124.0, z: -28.0, height: 3.85, radius: 17.5, sharpness: 1.15 }, // Far-west You–Chongwu shelf
  { x: -126.0, z: 14.0, height: 3.8, radius: 16.5, sharpness: 1.15 }, // Far-west Ling–Yuezhi desert shelf
  { x: -72.0, z: -94.0, height: 3.75, radius: 13.5, sharpness: 1.16 }, // NW Wuqi cape
  { x: 32.0, z: -104.0, height: 3.8, radius: 15.0, sharpness: 1.15 }, // North Di–Ku–Yao terrace
  { x: 56.0, z: -108.0, height: 3.8, radius: 14.5, sharpness: 1.15 }, // NE Daxuan polar terrace
  { x: 10.0, z: 116.0, height: 3.8, radius: 14.5, sharpness: 1.16 }, // South Feng–Rongtian peninsula
  { x: -42.0, z: 108.0, height: 3.75, radius: 13.0, sharpness: 1.16 }, // South Buting–Ehuang shelf
  { x: -18.5, z: 76.0, height: 3.7, radius: 12.0, sharpness: 1.18 }, // Dongting island shelf
];

export const OUTER_CONTINENT_SHELVES: readonly MountainPeakSpec[] =
  BASE_OUTER_CONTINENT_SHELVES.map((s) => {
    const [x, z] = expandOuterCoord(s.x, s.z);
    return { ...s, x, z, radius: Number((s.radius * 1.16).toFixed(2)) };
  });

/**
 * Outer Continents, Island Chains & Solitary Oceanic Peaks BEYOND the enlarged Four Seas
 * (海外经 & 大荒经). True sacred mountains keep dramatic relief while overseas countries,
 * groves, plains, and steppe dwellers rest across calm, broad coastal plains & deserts.
 */
const BASE_OUTER_ISLAND_PEAKS: readonly MountainPeakSpec[] = [
  // ================= EAST: Immortal Subcontinent, Solar Isle, Wu Headland, NE Cape, Lone Kui =================
  { x: 76.0, z: -12.0, height: 9.2, radius: 8.6, sharpness: 2.05 }, // Penglai Isle
  { x: 89.0, z: -18.0, height: 8.6, radius: 8.2, sharpness: 2.0 }, // Mount Lie-Gushe
  { x: 92.0, z: -3.0, height: 3.9, radius: 12.0, sharpness: 1.15 }, // Country of Gentlemen (flat coastal plateau)
  { x: 80.0, z: 3.0, height: 3.9, radius: 10.6, sharpness: 1.15 }, // Goumang Isle plain
  { x: 90.0, z: 8.0, height: 3.95, radius: 10.2, sharpness: 1.18 }, // Shebishi (south of Country of Gentlemen)
  { x: 100.0, z: 14.0, height: 3.9, radius: 11.4, sharpness: 1.15 }, // Country of Giants (flat plain)

  { x: 101.0, z: 35.0, height: 4.05, radius: 11.8, sharpness: 1.18 }, // Fusang Sun-Tree Isle (hub)
  { x: 105.0, z: 22.0, height: 4.0, radius: 10.8, sharpness: 1.18 }, // Rain-Master's Spirit plain

  { x: 62.0, z: 34.0, height: 3.7, radius: 11.6, sharpness: 1.18 }, // Thunder Marsh (hub, low coastal wetland)
  { x: 56.0, z: 44.0, height: 8.8, radius: 8.8, sharpness: 1.98 }, // Mount Gufeng (hub)

  { x: 84.0, z: -46.0, height: 4.05, radius: 10.6, sharpness: 1.18 }, // Wang Hai plateau
  { x: 92.0, z: -58.0, height: 9.6, radius: 9.0, sharpness: 2.08 }, // Yinglong — Xiongli Mound (NE Corner)

  // Solitary remote sea crag "7,000 li into the Eastern Sea"
  { x: 120.0, z: 7.0, height: 10.6, radius: 9.6, sharpness: 2.1 }, // Kui — Mount Liubo

  // ================= SOUTH: Winged Archipelago, Inner Ridge, Fire Cape, SW Duguang =================
  { x: 10.0, z: 72.0, height: 8.8, radius: 8.8, sharpness: 1.95 }, // Mount Ji (hub)
  { x: -6.0, z: 76.0, height: 9.0, radius: 8.8, sharpness: 1.95 }, // Mount Luwu (hub)

  { x: 32.0, z: 85.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Twin-Winged Birds (Biyi)
  { x: 28.0, z: 72.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Pierced-Chest Country
  { x: 42.0, z: 96.0, height: 3.95, radius: 11.8, sharpness: 1.15 }, // Land of Feathered Folk (hub)
  { x: 28.0, z: 92.0, height: 3.95, radius: 10.8, sharpness: 1.15 }, // Huantou

  { x: 6.0, z: 98.0, height: 9.6, radius: 8.8, sharpness: 2.05 }, // Zhurong — Fire Cape
  { x: -8.0, z: 110.0, height: 4.3, radius: 10.6, sharpness: 1.25 }, // Crimson Maple terrace

  { x: -34.0, z: 78.0, height: 3.95, radius: 11.0, sharpness: 1.15 }, // Xiaoyang Giant
  { x: -48.0, z: 86.0, height: 3.9, radius: 13.0, sharpness: 1.12 }, // Plain of Duguang (都广之野)

  // ================= WEST: Buzhou Plateau, Broad Flat Shifting Sands Plains, Lone Yiwang, SW Tianmu =================
  { x: -84.0, z: -30.0, height: 13.8, radius: 10.4, sharpness: 2.15 }, // Mount Buzhou (hub)
  { x: -98.0, z: -22.0, height: 3.9, radius: 11.2, sharpness: 1.12 }, // Shaman Peng (flat desert plain)
  { x: -96.0, z: -44.0, height: 3.9, radius: 11.2, sharpness: 1.12 }, // Changxi Lunar Desert Pool
  { x: -78.0, z: -50.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Prince Changqin desert plain

  { x: -86.0, z: 6.0, height: 9.0, radius: 8.6, sharpness: 2.05 }, // Xing Tian — Mount Changyang
  { x: -110.0, z: -14.0, height: 3.9, radius: 11.6, sharpness: 1.12 }, // Qigong Country
  { x: -80.0, z: 22.0, height: 3.9, radius: 12.2, sharpness: 1.12 }, // Country of White Folk (hub)
  { x: -100.0, z: 2.0, height: 3.9, radius: 12.0, sharpness: 1.12 }, // Country of Women
  { x: -70.0, z: -18.0, height: 9.0, radius: 8.0, sharpness: 2.04 }, // Mount Yin (阴山 · 天狗)

  // Solitary western sea-crossing crag & far-SW Tianmu Plain
  { x: -74.0, z: 42.0, height: 10.0, radius: 9.8, sharpness: 1.95 }, // Mount Yiwang (hub, lone sea crag)
  { x: -98.0, z: 56.0, height: 3.95, radius: 13.5, sharpness: 1.12 }, // Xiahou Kai — Tianmu Plain (天穆之野)

  // ================= NORTH: NW Twilight Isle, Northern Tundra Plains, Polar Mountain Pillars =================
  { x: -54.0, z: -76.0, height: 11.8, radius: 8.8, sharpness: 2.2 }, // Zhulong — Mount Zhangwei
  { x: -38.0, z: -74.0, height: 3.75, radius: 11.8, sharpness: 1.15 }, // Xiangliu — Coastal Flood Marsh (hub)

  { x: -18.0, z: -80.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Xunmu Giant Tree plain
  { x: -2.0, z: -90.0, height: 12.4, radius: 9.8, sharpness: 2.12 }, // Mount Youdu (hub)
  { x: 14.0, z: -76.0, height: 3.9, radius: 10.8, sharpness: 1.15 }, // Qiongqiong Steed steppe
  { x: -22.0, z: -98.0, height: 4.15, radius: 10.6, sharpness: 1.18 }, // Nüba tundra terrace
  { x: 14.0, z: -100.0, height: 4.25, radius: 10.8, sharpness: 1.2 }, // Chi You battlefield plain
  { x: 32.0, z: -82.0, height: 3.9, radius: 10.8, sharpness: 1.15 }, // Jiliang Longevity Steed steppe

  // Bridge isle toward Penglai & extreme isolated northern polar drain pillar
  { x: 46.0, z: -66.0, height: 4.05, radius: 12.0, sharpness: 1.18 }, // Linshi Country (hub)
  { x: 44.0, z: -106.0, height: 11.2, radius: 9.8, sharpness: 2.02 }, // North Pole Heaven Pillar (hub)

  // ================= MYTHIC PANTHEON: 11 OUTER SITES =================
  { x: 82.0, z: -32.0, height: 4.2, radius: 10.4, sharpness: 1.2 }, // Di Jun — Dawn Sea terrace
  { x: 112.0, z: 22.0, height: 4.1, radius: 10.2, sharpness: 1.18 }, // Houyi — Eastern Archers' terrace
  { x: -1.0, z: 107.0, height: 3.9, radius: 11.2, sharpness: 1.15 }, // Fire-Eating Country
  { x: -16.0, z: 86.0, height: 9.4, radius: 8.8, sharpness: 2.05 }, // Mount Cangwu
  { x: -20.0, z: 104.0, height: 4.2, radius: 10.6, sharpness: 1.2 }, // Yandi — Flame Emperor southern plain
  { x: -86.0, z: -19.0, height: 3.95, radius: 11.2, sharpness: 1.15 }, // Country of Xuanyuan
  { x: -86.0, z: 16.0, height: 3.95, radius: 11.0, sharpness: 1.15 }, // Kingdom of Shaman Xian
  { x: -74.0, z: -34.0, height: 9.4, radius: 8.2, sharpness: 2.08 }, // Mount Jishi
  { x: -106.0, z: -34.0, height: 9.8, radius: 8.6, sharpness: 2.1 }, // Huangdi — Yellow Emperor Summit
  { x: 22.0, z: -76.0, height: 3.9, radius: 10.6, sharpness: 1.15 }, // Long-Eared Country
  { x: -8.0, z: -102.0, height: 4.25, radius: 10.8, sharpness: 1.2 }, // Zhuanxu — Sovereign of the North terrace

  // ================= CELESTIAL REALMS: 10 OUTER SITES =================
  { x: -96.0, z: -8.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Shaohao — White Sovereign desert terrace
  { x: -88.0, z: 30.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Nüchou — Shamaness Under Ten Suns
  { x: -104.0, z: 14.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // One-Armed Country
  { x: -36.0, z: 98.0, height: 3.9, radius: 12.0, sharpness: 1.12 }, // Houji — Lord of the Hundred Grains (Duguang basin)
  { x: 45.0, z: 79.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Cross-Shinned Country
  { x: 8.0, z: 88.0, height: 3.9, radius: 11.2, sharpness: 1.15 }, // Eight Cassia Trees of Guilin
  { x: -4.0, z: -74.0, height: 3.9, radius: 10.8, sharpness: 1.15 }, // Hollow-Bellied Country
  { x: -40.0, z: -96.0, height: 4.15, radius: 10.6, sharpness: 1.2 }, // Yanwei — Twin-Headed Serpent steppe
  { x: 92.0, z: 46.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Black-Teeth Country
  { x: 102.0, z: -24.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Black-Legged Country

  // ================= PRIMORDIAL WONDERS: 11 OUTER SITES =================
  { x: -18.5, z: 75.5, height: 9.2, radius: 8.8, sharpness: 2.0 }, // Mount Dongting (hub, 洞庭之山)
  { x: -118.0, z: -22.0, height: 8.4, radius: 8.0, sharpness: 2.02 }, // Mount Chongwu (崇吾之山 · 举父 · 蛮蛮)
  { x: 18.0, z: 90.0, height: 4.0, radius: 10.4, sharpness: 1.18 }, // Zuochi — Chisel-Tooth Giant plain
  { x: 52.0, z: 94.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Zhou-Rao Country
  { x: -70.0, z: 14.0, height: 3.9, radius: 10.8, sharpness: 1.15 }, // Bingfeng — western desert fringe
  { x: -90.0, z: 42.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Country of Husbands (丈夫国)
  { x: -112.0, z: 2.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Long-Legged Country (长股国)
  { x: -26.0, z: -112.0, height: 3.95, radius: 11.6, sharpness: 1.15 }, // Deep-Eyed Country (深目国)
  { x: 26.0, z: -94.0, height: 4.2, radius: 10.8, sharpness: 1.2 }, // Emperor Yao — Four-Sided Plain Terrace
  { x: 108.0, z: 50.0, height: 4.0, radius: 10.6, sharpness: 1.18 }, // Shuhai — Great Cosmic Pacer
  { x: 116.0, z: -8.0, height: 3.95, radius: 11.6, sharpness: 1.15 }, // Country of Qingqiu (青丘国)

  // ================= ANCIENT SAGAS: 10 OUTER SITES =================
  { x: -114.0, z: -44.0, height: 3.9, radius: 11.0, sharpness: 1.12 }, // Chongli (desert terrace)
  { x: -54.0, z: 106.0, height: 3.9, radius: 11.2, sharpness: 1.15 }, // Three-Bodied Country (三身国)
  { x: -22.0, z: 118.0, height: 10.2, radius: 8.8, sharpness: 2.08 }, // Mount Min (岷山)
  { x: 32.0, z: -108.5, height: 4.2, radius: 10.6, sharpness: 1.2 }, // Emperor Ku — High Sovereign Terrace
  { x: -10.0, z: -118.0, height: 4.05, radius: 10.6, sharpness: 1.18 }, // Xiaoming & Zhuguang polar shore
  { x: -42.0, z: -112.0, height: 3.95, radius: 11.0, sharpness: 1.15 }, // Ghost Country (鬼国)
  { x: -56.0, z: -98.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Rouli Country (柔利国)
  { x: 16.0, z: -116.0, height: 3.9, radius: 11.2, sharpness: 1.15 }, // Dog-Seal Country (犬封国)
  { x: 54.0, z: -84.0, height: 3.9, radius: 10.8, sharpness: 1.15 }, // Dingling Country (钉灵国)
  { x: 102.0, z: -52.0, height: 3.9, radius: 10.0, sharpness: 1.15 }, // Laomin Country (劳民国)

  // ================= HEROIC MYTHS: 12 OUTER SITES =================
  { x: 104.0, z: 2.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Kingdom of Quietude (司幽之国)
  { x: 86.0, z: 26.0, height: 4.1, radius: 9.8, sharpness: 1.18 }, // Lu — Ox-Fish coastal rise
  { x: 58.0, z: 106.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Reverse-Tongued Country (反舌国)
  { x: 32.0, z: 108.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Carved-Forehead Country (雕题国)
  { x: -34.0, z: 112.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Protruding-Chest Country (结匈国)
  { x: 8.0, z: 118.0, height: 8.6, radius: 8.2, sharpness: 2.04 }, // Mount Feng (丰山 · 耕父 · 雍和)
  { x: -10.0, z: 98.0, height: 8.4, radius: 8.2, sharpness: 2.02 }, // Mount Gui (柜山 · 狸力 · 鴸)
  { x: -116.0, z: 14.0, height: 3.9, radius: 11.2, sharpness: 1.12 }, // Sushen Country (肃慎之国)
  { x: -124.0, z: -10.0, height: 8.4, radius: 8.0, sharpness: 2.02 }, // Changcheng (蠃母之山 · 长乘)
  { x: -106.0, z: 32.0, height: 3.95, radius: 11.0, sharpness: 1.12 }, // Qitong (desert oasis plain)
  { x: -120.0, z: 26.0, height: 3.9, radius: 11.0, sharpness: 1.12 }, // Haozhi Porcupine (western sands)
  { x: -104.0, z: -56.0, height: 3.9, radius: 11.2, sharpness: 1.12 }, // Tree of Immortality (不死树)
  { x: 2.0, z: -118.0, height: 4.2, radius: 10.4, sharpness: 1.2 }, // Houtu — Earth Sovereign plain
  { x: -74.0, z: -96.5, height: 3.9, radius: 10.8, sharpness: 1.15 }, // Wuqi Country (无启之国)
  { x: -64.0, z: -84.0, height: 4.15, radius: 10.0, sharpness: 1.18 }, // Xiqu Bull northern meadow

  // ================= IMMORTAL CHRONICLES: 27 OUTER SITES =================
  { x: -109.0, z: 51.0, height: 10.6, radius: 9.0, sharpness: 2.08 }, // Mount Yanzhi (崦嵫之山, hub)
  { x: -84.0, z: -3.0, height: 10.4, radius: 8.8, sharpness: 2.08 }, // Mount Sanwei (三危之山, hub)
  { x: -94.0, z: 22.0, height: 8.6, radius: 8.2, sharpness: 2.04 }, // Mount Changliu (长留之山 · 少昊 · 员神磈氏)
  { x: -93.0, z: -34.0, height: 3.9, radius: 11.2, sharpness: 1.12 }, // Xia Geng (夏耕之尸, desert basin)
  { x: -115.0, z: -35.0, height: 3.9, radius: 11.2, sharpness: 1.12 }, // Tianquan — Crimson Heavenly Hound (天犬)
  { x: -105.0, z: -45.0, height: 3.9, radius: 11.2, sharpness: 1.12 }, // Pingpeng — Double-Headed Swine (屏蓬)
  { x: -67.0, z: 27.0, height: 4.1, radius: 10.0, sharpness: 1.18 }, // Fuxi — Lutai foothill
  { x: -78.0, z: 31.0, height: 3.9, radius: 10.6, sharpness: 1.12 }, // Kuangniao — Crowned Bird (狂鸟)
  { x: -28.0, z: 87.0, height: 4.0, radius: 10.2, sharpness: 1.18 }, // Mengtu — Judicial Spirit of Ba
  { x: -41.5, z: 112.0, height: 7.8, radius: 7.6, sharpness: 2.02 }, // Ehuang — Mount Buting (不庭之山 · 娥皇)
  { x: -46.0, z: 98.0, height: 7.8, radius: 7.6, sharpness: 2.02 }, // Huahuai — Mount Yaoguang (尧光之山 · 猾褢)
  { x: -40.0, z: 69.0, height: 4.15, radius: 10.0, sharpness: 1.18 }, // Lei Civet southern meadow
  { x: -30.0, z: 100.0, height: 4.0, radius: 11.2, sharpness: 1.15 }, // Shuangshuang — Azure Beasts (west of Red Water)
  { x: -3.0, z: 88.0, height: 3.95, radius: 11.0, sharpness: 1.15 }, // Sanzhu Tree — Pearl-Leaved Cypress (三株树)
  { x: 43.0, z: 108.0, height: 3.9, radius: 11.0, sharpness: 1.15 }, // Three-Miao Country (三苗国)
  { x: -4.0, z: 120.0, height: 4.2, radius: 10.2, sharpness: 1.2 }, // Yu'er — Southern Abyss plain
  { x: 54.0, z: -94.0, height: 4.1, radius: 10.2, sharpness: 1.18 }, // Fengbo — Wind Master steppe
  { x: -34.0, z: -85.0, height: 4.15, radius: 10.0, sharpness: 1.18 }, // Shanhui northern steppe
  { x: -50.0, z: -87.0, height: 4.15, radius: 10.0, sharpness: 1.18 }, // Changshe northern plain
  { x: 10.0, z: -88.0, height: 10.0, radius: 8.2, sharpness: 2.08 }, // Mount Wangwu (王屋之山)
  { x: 57.0, z: -72.0, height: 9.6, radius: 8.2, sharpness: 2.08 }, // Mount Jieshi (碣石之山)
  { x: 37.0, z: -114.0, height: 3.95, radius: 13.4, sharpness: 1.12 }, // Ousi Plain — Silk-Spinning Maiden (欧丝之野)
  { x: 73.0, z: 33.0, height: 4.15, radius: 9.8, sharpness: 1.18 }, // Heyu eastern valley
  { x: 99.0, z: -14.0, height: 3.9, radius: 10.8, sharpness: 1.15 }, // Country of Little Folk — Jingren (小人国 · 靖人)
  { x: 68.0, z: 49.0, height: 8.6, radius: 8.0, sharpness: 2.02 }, // Ditai — Mount Gudeng (鼓镫之山 · 帝台)
  { x: 81.0, z: 51.0, height: 4.15, radius: 9.8, sharpness: 1.18 }, // Zhen Bird eastern bluff
  { x: 94.0, z: -34.0, height: 4.15, radius: 10.0, sharpness: 1.18 }, // Feishe northeastern terrace

  // ================= SHIFTING SANDS CHRONICLES: 11 OUTER DESERT SITES =================
  { x: -90.0, z: -58.0, height: 8.6, radius: 8.4, sharpness: 2.02 }, // Mount Guanti (灌題之山, hub)
  { x: -69.0, z: -43.5, height: 8.4, radius: 7.8, sharpness: 2.02 }, // Mount Yanhuo (炎火之山)
  { x: -117.5, z: 39.0, height: 8.4, radius: 8.4, sharpness: 2.0 }, // Mount Niao (鳥山)
  { x: -89.5, z: -11.5, height: 3.9, radius: 11.6, sharpness: 1.12 }, // Daxia Country (大夏之国)
  { x: -77.5, z: -12.5, height: 4.0, radius: 11.0, sharpness: 1.15 }, // White Jade Mountain (西胡白玉山)
  { x: -122.0, z: 4.0, height: 3.95, radius: 12.0, sharpness: 1.12 }, // Yuezhi Country (月支之国)
  { x: -111.0, z: 19.5, height: 3.9, radius: 11.6, sharpness: 1.12 }, // Fanye Country (氾葉之国)
  { x: -107.0, z: -24.5, height: 3.95, radius: 12.4, sharpness: 1.12 }, // White Sand Mountain (白沙山)
  { x: -97.0, z: 35.0, height: 3.9, radius: 11.6, sharpness: 1.12 }, // Three Mulberries of Mount Huan (洹山 · 三桑)
  { x: -76.5, z: 11.0, height: 8.6, radius: 7.8, sharpness: 2.02 }, // Deathless Mountain (不死之山)
  { x: -68.0, z: -30.5, height: 3.95, radius: 10.8, sharpness: 1.15 }, // Zhongpian Country (中䡢之国)

  // ================= SACRED MOUNTAINS PACK: 8 ADDITIONAL OUTER PEAKS =================
  { x: -109.0, z: -73.5, height: 8.6, radius: 8.2, sharpness: 2.04 }, // Mount Shushu (疏属之山 · 贰负之臣)
  { x: -84.0, z: -68.0, height: 8.4, radius: 7.8, sharpness: 2.02 }, // Mount Shewu (蛇巫之山)
  { x: -120.5, z: -29.0, height: 9.0, radius: 8.4, sharpness: 2.06 }, // Mount You (泑山 · 蓐收)
  { x: -128.0, z: 16.0, height: 9.2, radius: 8.6, sharpness: 2.06 }, // Mount Ling (灵山)
  { x: 1.9, z: 71.5, height: 9.2, radius: 8.4, sharpness: 2.04 }, // Mount Jiuyi (九嶷山)
  { x: 15.0, z: 110.0, height: 8.4, radius: 7.8, sharpness: 2.02 }, // Mount Rongtian (融天之山)
  { x: 30.5, z: -102.0, height: 8.8, radius: 8.2, sharpness: 2.04 }, // Mount Di (狄山)
  { x: 58.0, z: -112.0, height: 9.4, radius: 8.6, sharpness: 2.06 }, // Mount Daxuan (大玄之山)
];

export const OUTER_ISLAND_PEAKS: readonly MountainPeakSpec[] = BASE_OUTER_ISLAND_PEAKS.map((p) => {
  const [x, z] = expandOuterCoord(p.x, p.z);
  return { ...p, x, z, radius: Number((p.radius * 1.12).toFixed(2)) };
});

export const MASSIF_PEAKS: readonly MountainPeakSpec[] = [
  ...INNER_CONTINENT_PEAKS,
  ...OUTER_ISLAND_PEAKS,
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function pseudoNoise2D(x: number, z: number): number {
  const s1 = Math.sin(x * 0.19 + z * 0.13) * Math.cos(z * 0.21 - x * 0.1);
  const s2 = Math.sin(x * 0.41 - z * 0.31) * 0.4;
  const s3 = Math.cos(x * 0.78 + z * 0.69) * 0.16;
  return s1 * 0.65 + s2 + s3;
}

/**
 * Multi-octave ridged multifractal crease noise [0..1] giving mountains serrated rock spines & gullies.
 */
function ridgedNoise2D(x: number, z: number): number {
  const r1 = 1 - Math.abs(Math.sin(x * 0.16 + z * 0.12 + 0.42 * Math.cos(z * 0.11 - x * 0.09)));
  const r2 = 1 - Math.abs(Math.sin(x * 0.34 - z * 0.27 + 0.35 * Math.sin(x * 0.22 + z * 0.18)));
  const r3 = 1 - Math.abs(Math.cos(x * 0.68 + z * 0.61));
  return r1 * r1 * 0.56 + r2 * r2 * 0.29 + r3 * r3 * 0.15;
}

function evaluatePeaks(x: number, z: number, peaks: readonly MountainPeakSpec[]): number {
  let maxPeak = 0;
  let softSum = 0;

  for (let i = 0; i < peaks.length; i++) {
    const p = peaks[i];
    const dx = x - p.x;
    const dz = z - p.z;
    const distSq = dx * dx + dz * dz;
    const rSq = p.radius * p.radius;
    if (distSq < rSq * 5.2) {
      const d = Math.sqrt(distSq) / p.radius;
      const angle = Math.atan2(dz, dx);
      const basePhase = i * 1.6180339 + p.x * 0.07 + p.z * 0.05;

      // Broad weathered summit crown tapering into steep radial alpine spines and dry foothills
      const ridgeCrest = 1 - Math.abs(Math.sin(angle + basePhase));
      const spurCrest = 1 - Math.abs(Math.sin(angle * 1.5 + basePhase * 1.37));
      const flankBlend = Math.min(1, d / 0.22);
      const ridgeStretch = 1 + flankBlend * (0.28 * ridgeCrest + 0.16 * spurCrest);
      const effectiveD = d / ridgeStretch;

      const crownD = effectiveD * (1 - 0.62 * Math.exp(-effectiveD * effectiveD * 14.0));
      const shapedD = (crownD * crownD) / Math.sqrt(crownD * crownD + 0.068);
      const sharpness = p.sharpness ?? 1.9;
      const decay = 0.88 + sharpness * 0.42;
      const cragShape = 0.71 * Math.exp(-shapedD * decay) + 0.29 * Math.exp(-d * d * 0.94);
      const contrib = p.height * cragShape;
      if (contrib > maxPeak) maxPeak = contrib;
      softSum += contrib;
    }
  }

  return maxPeak * 0.8 + Math.min(softSum, maxPeak * 1.38) * 0.2;
}

export interface PlainPlateauSpec {
  x: number;
  z: number;
  rx: number;
  rz: number;
  rotation?: number;
  targetHeight: number;
  strength: number;
}

/**
 * Broad alluvial river valleys, coastal wetlands, fertile plains (都广之野, 欧丝之野, 天穆之野),
 * overseas country plateaus, and desert dune basins that level the terrain into gentle,
 * walkable flatlands while letting true sacred mountain peaks stand out dramatically.
 */
const BASE_PLAIN_AND_PLATEAU_ZONES: readonly PlainPlateauSpec[] = [
  // Inner Continent Broad Plains, Meadows & River Valleys (flattens valleys while tall peaks pierce cleanly)
  { x: 4.0, z: -1.0, rx: 41.0, rz: 41.0, targetHeight: 1.62, strength: 0.9 }, // Wide Central-South-East-North alluvial base plain
  { x: 10.0, z: -14.5, rx: 14.5, rz: 9.0, rotation: 0.12, targetHeight: 1.58, strength: 0.92 }, // Yellow River alluvial plain
  { x: -11.0, z: 5.5, rx: 11.0, rz: 9.5, rotation: -0.15, targetHeight: 1.62, strength: 0.92 }, // Denglin meadowlands
  { x: 24.5, z: -3.0, rx: 13.0, rz: 16.0, targetHeight: 1.58, strength: 0.88 }, // Bohai coastal lowland
  { x: -7.5, z: 34.5, rx: 14.0, rz: 9.0, targetHeight: 1.58, strength: 0.9 }, // Southern coastal marsh meadow

  // Inner Western Shifting Sands (流沙) Broad Expanded Desert Plain (extending miles west past Black River to Western Sea)
  { x: -46.5, z: -2.0, rx: 24.5, rz: 31.5, rotation: 0.08, targetHeight: 1.72, strength: 0.94 },
  { x: -26.0, z: -29.5, rx: 16.5, rz: 9.5, rotation: -0.15, targetHeight: 1.75, strength: 0.9 },

  // Outer Southwest: Plain of Duguang (都广之野) fertile basin
  { x: -42.0, z: 87.5, rx: 22.0, rz: 20.0, rotation: 0.1, targetHeight: 1.72, strength: 0.94 },

  // Outer East: Broad Coastal Plains, Thunder Marsh Wetland & Gentlemen/Giants/Fusang/Northeastern lowlands
  { x: 62.0, z: 34.0, rx: 13.0, rz: 11.5, targetHeight: 1.6, strength: 0.92 },
  { x: 93.0, z: 2.0, rx: 26.0, rz: 30.0, rotation: -0.06, targetHeight: 1.72, strength: 0.92 },
  { x: 103.0, z: 29.0, rx: 14.5, rz: 15.0, targetHeight: 1.78, strength: 0.9 },
  { x: 85.0, z: -40.0, rx: 18.0, rz: 18.0, targetHeight: 1.75, strength: 0.88 },

  // Outer South: Overseas Winged-Folk, Miao & Coastal Plains
  { x: 38.0, z: 92.0, rx: 24.0, rz: 24.0, rotation: 0.08, targetHeight: 1.72, strength: 0.92 },
  { x: -4.0, z: 94.0, rx: 28.0, rz: 24.0, targetHeight: 1.75, strength: 0.88 },

  // Outer North: Ousi Plain (欧丝之野), Broad Northern Tundra Steppe & Xiangliu Flood Marsh
  { x: 37.0, z: -114.0, rx: 16.0, rz: 14.0, targetHeight: 1.75, strength: 0.94 },
  { x: 6.0, z: -92.0, rx: 52.0, rz: 26.0, targetHeight: 1.78, strength: 0.9 },
  { x: -38.0, z: -74.0, rx: 13.0, rz: 11.0, targetHeight: 1.62, strength: 0.92 },

  // Outer West: Vast Flat Great Western Wilderness Shifting Sands Desert Plain & Tianmu Plain (天穆之野)
  { x: -100.5, z: -25.5, rx: 39.0, rz: 44.0, rotation: 0.06, targetHeight: 1.72, strength: 0.94 },
  { x: -101.0, z: 21.5, rx: 35.5, rz: 32.0, rotation: -0.06, targetHeight: 1.72, strength: 0.94 },
  { x: -98.0, z: 56.0, rx: 16.0, rz: 14.0, targetHeight: 1.82, strength: 0.94 },
];

export const PLAIN_AND_PLATEAU_ZONES: readonly PlainPlateauSpec[] =
  BASE_PLAIN_AND_PLATEAU_ZONES.map((zone) => {
    if (Math.hypot(zone.x, zone.z) <= 62) return zone;
    const [x, z] = expandOuterCoord(zone.x, zone.z);
    return {
      ...zone,
      x,
      z,
      rx: Number((zone.rx * 1.22).toFixed(1)),
      rz: Number((zone.rz * 1.22).toFixed(1)),
    };
  });

function evaluatePlainsAndPlateaus(
  x: number,
  z: number,
  rawLand: number,
): { weight: number; targetHeight: number } {
  let maxWeight = 0;
  let weightedTarget = 0;
  let weightSum = 0;

  // Preserve true steep sacred mountains rising prominently out of plains (rawLand >= 5.2),
  // while leveling all lowland shelves (< 5.2) into expansive flat plains and deserts.
  const mountainRespect = 1 - smoothstep(5.0, 7.6, rawLand);
  if (mountainRespect <= 0.005) {
    return { weight: 0, targetHeight: 0 };
  }

  for (let i = 0; i < PLAIN_AND_PLATEAU_ZONES.length; i++) {
    const zone = PLAIN_AND_PLATEAU_ZONES[i];
    const dx = x - zone.x;
    const dz = z - zone.z;
    const rot = zone.rotation ?? 0;
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);
    const lx = dx * cosR - dz * sinR;
    const lz = dx * sinR + dz * cosR;

    const ellipDist = Math.hypot(lx / zone.rx, lz / zone.rz);
    if (ellipDist < 1.1) {
      const w = (1 - smoothstep(0.42, 1.1, ellipDist)) * zone.strength * mountainRespect;
      if (w > maxWeight) maxWeight = w;
      weightedTarget += zone.targetHeight * w;
      weightSum += w;
    }
  }

  if (maxWeight <= 0.001 || weightSum <= 0.001) {
    return { weight: 0, targetHeight: 0 };
  }
  return {
    weight: Math.min(0.95, maxWeight),
    targetHeight: weightedTarget / weightSum,
  };
}

/**
 * Uncarved continental & outer-island elevation before riverbed / inland-sea excavation.
 * Useful for detecting true coastlines where rivers should dissolve into the sea.
 */
export function getUncarvedTerrainHeight(x: number, z: number): number {
  const radialDist = Math.hypot(x, z);
  const theta = Math.atan2(z, x);

  // Organic multi-harmonic coastline distortion with broad expanded western Shifting Sands desert plain
  const westAngDiff = Math.atan2(Math.sin(theta - Math.PI), Math.cos(theta - Math.PI));
  const westShelfBoost = 13.6 * Math.exp(-(westAngDiff * westAngDiff) / (0.62 * 0.62));
  const rawCoastNoise =
    2.4 * Math.sin(theta * 3 + 0.72) +
    1.6 * Math.cos(theta * 5 - 1.15) +
    1.0 * Math.sin(theta * 7 + 1.9) +
    0.75 * pseudoNoise2D(x * 0.28, z * 0.28);
  const innerCoastWarp = Math.max(-3.6, Math.min(3.4, rawCoastNoise));

  // Inner continent drops into the Four Seas channel across an irregular organic coastline
  const innerStart = 42.6 + innerCoastWarp + westShelfBoost;
  const innerEnd = 48.2 + innerCoastWarp * 0.78 + westShelfBoost;
  const innerFalloff = Math.max(0, Math.min(1, 1 - Math.max(0, radialDist - innerStart) / (innerEnd - innerStart)));
  const innerLand = Math.max(3.74, evaluatePeaks(x, z, INNER_CONTINENT_PEAKS)) * innerFalloff;

  // Outer continents, archipelagos & lone seamounts beyond the Four Seas (no circular outer cutoff ring)
  const outerWarp =
    1.8 * Math.sin(theta * 4 - 0.8) +
    1.2 * Math.cos(theta * 7 + 1.4) +
    0.85 * pseudoNoise2D(x * 0.22, z * 0.22);
  const clampedOuterWarp = Math.max(-2.6, Math.min(2.8, outerWarp));
  const westOuterPush = 7.4 * Math.exp(-(westAngDiff * westAngDiff) / (0.56 * 0.56));
  const outerChannelMask = smoothstep(
    89.5 + clampedOuterWarp * 0.45 + westOuterPush,
    94.5 + clampedOuterWarp * 0.45 + westOuterPush,
    radialDist,
  );
  const shelfH = evaluatePeaks(x, z, OUTER_CONTINENT_SHELVES);
  const peakH = evaluatePeaks(x, z, OUTER_ISLAND_PEAKS);
  const outerLand = (shelfH * 0.28 + Math.max(shelfH, peakH) * 0.85) * outerChannelMask;

  const rawLand = Math.max(innerLand, outerLand);
  // Keep coastal noise active down to sea level for crinkled coves and tidal promontories
  const coastPresence = smoothstep(-2.4, 0.5, rawLand - 2.1);
  // Only flatten where solid landmass already exists above shoreline so open straits stay submerged
  const plainLandGate = smoothstep(-0.2, 0.85, rawLand - 2.1);
  const plain = evaluatePlainsAndPlateaus(x, z, rawLand);
  const flatWeight = plain.weight * plainLandGate;

  // Keep craggy ridge noise strictly confined to real mountains (never lowlands/plains/deserts)
  const mountainPresence = smoothstep(4.6, 8.2, rawLand) * (1 - flatWeight * 0.92);
  const detail =
    pseudoNoise2D(x, z) * (0.36 * coastPresence * (1 - flatWeight * 0.84) + 0.16 * mountainPresence);
  const crags = (ridgedNoise2D(x, z) - 0.36) * 1.55 * mountainPresence;

  let h = rawLand - 2.1 + detail + crags;
  if (flatWeight > 0.001) {
    const gentleUndulation = pseudoNoise2D(x * 0.52, z * 0.52) * 0.1;
    h = h * (1 - flatWeight) + (plain.targetHeight + gentleUndulation) * flatWeight;
  }
  if (h > 1.4 && flatWeight < 0.55) {
    h += Math.sin(h * 1.7) * 0.08 * (1 - flatWeight / 0.55);
  }
  return Math.max(-2.5, h);
}

/**
 * Deterministic elevation function shared across the 3D terrain mesh,
 * carved riverbeds, Shifting Sands desert trough & wind-rippled dunes, three inland sea basins,
 * outer islands, landmark placement, instanced groves, and unit tests.
 */
export function getTerrainHeight(x: number, z: number): number {
  const uncarved = getUncarvedTerrainHeight(x, z);
  let h = uncarved;

  // Carve inland seas inside the Inner Continent
  const rSq = x * x + z * z;
  const inland = rSq < 60 * 60
    ? getInlandSeaInfluence(x, z)
    : { carveDepth: 0, shoreFactor: 0, insideBasin: false };
  if (inland.carveDepth > 0) {
    h -= inland.carveDepth;
  }

  // Carve directional river valleys across BOTH the Inner Continent and Outer Wilderness Lands
  const river = getRiverCarveAndBank(x, z);
  if (river.carveDepth > 0) {
    const inlandFloor = !inland.insideBasin && uncarved > 0.45
      ? 0.14 * smoothstep(0.45, 0.95, uncarved)
      : -2.5;
    h = Math.max(inlandFloor, h - river.carveDepth);
  }

  // Apply Shifting Sands desert trough (inner continent stream) and subtle wind-blown dune ripples across western desert plains
  const sands = getShiftingSandsInfluence(x, z);
  if (rSq < 60 * 60 && sands.carveDepth > 0) {
    const sandsFloor = uncarved > 0.55 ? 0.26 * (1 - smoothstep(38, 56.0, Math.sqrt(rSq))) : -2.5;
    h = Math.max(sandsFloor, h - sands.carveDepth);
  }
  if (sands.sandFactor > 0.1 && uncarved > 0.45 && h > 0.4) {
    const duneFlatness = 1 - smoothstep(3.8, 7.8, h);
    const duneWave = Math.sin(x * 0.42 + z * 0.28 + Math.cos(z * 0.14) * 1.1) * 0.13;
    h += duneWave * sands.sandFactor * duneFlatness;
  }

  if (h < -2.5) {
    h = -2.5;
  }
  return h;
}

/**
 * Classical Qinglu Shanshui (Blue-and-Green Mineral Pigment) RGB values in [0, 1],
 * enriched with warm ochre riverbanks, broad western Shifting Sands desert gold, and emerald-silt shorelines.
 */
export function getTerrainColor(x: number, z: number, height: number): [number, number, number] {
  const n = pseudoNoise2D(x * 0.45, z * 0.45) * 0.026;
  const ridgeShade = (ridgedNoise2D(x * 0.85, z * 0.85) - 0.5) * 0.055;
  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

  let r: number;
  let g: number;
  let b: number;

  if (height < -0.1) {
    r = 0.11 + n;
    g = 0.24 + n;
    b = 0.27 + n;
  } else if (height < 1.35) {
    const t = Math.max(0, Math.min(1, (height + 0.1) / 1.45));
    r = 0.62 * (1 - t) + 0.34 * t + n;
    g = 0.51 * (1 - t) + 0.42 * t + n;
    b = 0.32 * (1 - t) + 0.26 * t + n;
  } else if (height < 4.9) {
    const t = (height - 1.35) / 3.55;
    const northShift = z < -20 ? 0.055 : 0;
    r = 0.34 * (1 - t) + 0.11 * t - northShift * 0.5 + n + ridgeShade * 0.4;
    g = 0.42 * (1 - t) + 0.33 * t - northShift * 0.25 + n + ridgeShade * 0.4;
    b = 0.26 * (1 - t) + 0.24 * t + northShift * 0.85 + n + ridgeShade * 0.4;
  } else if (height < 8.6) {
    const t = (height - 4.9) / 3.7;
    r = 0.11 * (1 - t) + 0.14 * t + n + ridgeShade;
    g = 0.33 * (1 - t) + 0.25 * t + n + ridgeShade * 0.9;
    b = 0.24 * (1 - t) + 0.33 * t + n + ridgeShade * 0.8;
  } else {
    const t = Math.max(0, Math.min(1, (height - 8.6) / 3.8));
    r = 0.14 * (1 - t) + 0.72 * t + ridgeShade * 0.5;
    g = 0.25 * (1 - t) + 0.69 * t + ridgeShade * 0.5;
    b = 0.33 * (1 - t) + 0.63 * t + ridgeShade * 0.5;
  }

  // Blend crisp sculpted earth banks & wet riverbed silt across both Inner Continent and Outer Wilderness
  if (height >= -0.2) {
    const river = getRiverCarveAndBank(x, z);
    if (river.bankFactor > 0.04) {
      const bf = Math.min(0.85, river.bankFactor * 0.78);
      const isWetBed = height < 0.48;
      const bankR = isWetBed ? 0.27 : height < 2.2 ? 0.56 : 0.34;
      const bankG = isWetBed ? 0.24 : height < 2.2 ? 0.46 : 0.42;
      const bankB = isWetBed ? 0.19 : height < 2.2 ? 0.30 : 0.27;
      r = r * (1 - bf) + bankR * bf;
      g = g * (1 - bf) + bankG * bf;
      b = b * (1 - bf) + bankB * bf;
    }

    if (x * x + z * z < 60 * 60) {
      const inland = getInlandSeaInfluence(x, z);
      if (inland.shoreFactor > 0.05 && height < 1.6) {
        const sf = inland.shoreFactor * 0.48;
        r = r * (1 - sf) + 0.59 * sf;
        g = g * (1 - sf) + 0.52 * sf;
        b = b * (1 - sf) + 0.35 * sf;
      }
    }
  }

  // Paint broad Shifting Sands (流沙) golden desert dunes across inner & outer western dry lands
  if (height >= -0.15) {
    const sands = getShiftingSandsInfluence(x, z);
    if (sands.sandFactor > 0.03) {
      // Let soaring alpine summits (Kunlun, Buzhou) break through the desert sea with mineral stone peaks
      const summitFade = 1 - smoothstep(5.8, 9.4, height);
      const effectiveSand = Math.max(sands.streamFactor, sands.sandFactor * summitFade);
      if (effectiveSand > 0.03) {
        const sf = Math.min(0.92, effectiveSand * 0.96);
        const duneRipple = Math.sin(x * 0.52 + z * 0.38 + Math.cos(z * 0.14) * 1.1) * 0.042;
        const sandR = 0.78 + duneRipple;
        const sandG = 0.61 + duneRipple * 0.78;
        const sandB = 0.33 + duneRipple * 0.42;
        r = r * (1 - sf) + sandR * sf;
        g = g * (1 - sf) + sandG * sf;
        b = b * (1 - sf) + sandB * sf;
      }
    }
  }

  // Coastal wetland & reed-marsh mineral silt tint around coastal marshes
  if (height >= -0.25 && height < 2.6) {
    const [tmX, tmZ] = expandOuterCoord(62.0, 34.0);
    const [xlX, xlZ] = expandOuterCoord(-38.0, -74.0);
    const marshZones: ReadonlyArray<readonly [number, number, number]> = [
      [7.0, -39.2, 8.2], // Great Marsh coastal lagoon
      [tmX, tmZ, 9.8], // Thunder Marsh wetland
      [-9.5, 39.8, 7.2], // Ba Snake southern coastal marsh
      [xlX, xlZ, 9.2], // Xiangliu northern flood marsh
    ];
    let marshWeight = 0;
    for (let i = 0; i < marshZones.length; i++) {
      const [mx, mz, mr] = marshZones[i];
      const d = Math.hypot(x - mx, z - mz);
      if (d < mr) {
        const w = (1 - smoothstep(mr * 0.28, mr, d)) * (1 - smoothstep(1.3, 2.55, height));
        if (w > marshWeight) marshWeight = w;
      }
    }
    if (marshWeight > 0.03) {
      const mw = marshWeight * 0.55;
      r = r * (1 - mw) + 0.16 * mw;
      g = g * (1 - mw) + 0.36 * mw;
      b = b * (1 - mw) + 0.28 * mw;
    }
  }

  return [clamp01(r), clamp01(g), clamp01(b)];
}

export const WORLD_OVERVIEW_CAMERA: CameraViewPreset = {
  position: [3, 194, 286],
  target: [0, 1.5, 4],
};

export function getRealmCameraPreset(realm: RealmId | 'all'): CameraViewPreset {
  switch (realm) {
    case 'central':
      return { position: [10, 30, 32], target: [0, 2.8, 1] };
    case 'west':
      return { position: [-20, 68, 66], target: [-82, 4.5, -4] };
    case 'south':
      return { position: [4, 70, 162], target: [0, 3.2, 76] };
    case 'east':
      return { position: [162, 70, 64], target: [80, 3.0, -2] };
    case 'north':
      return { position: [6, 70, -14], target: [-4, 4.4, -80] };
    case 'all':
    default:
      return WORLD_OVERVIEW_CAMERA;
  }
}

export function getFilteredAtlasCameraPreset(
  entities: readonly ShanHaiEntity[],
  explicitRealm: RealmId | 'all',
): CameraViewPreset {
  if (explicitRealm !== 'all') {
    return getRealmCameraPreset(explicitRealm);
  }
  if (entities.length === 0) {
    return WORLD_OVERVIEW_CAMERA;
  }
  const firstRealm = entities[0].realm;
  const allSameRealm = entities.every((e) => e.realm === firstRealm);
  return allSameRealm ? getRealmCameraPreset(firstRealm) : WORLD_OVERVIEW_CAMERA;
}

/**
 * Deterministically positions a nested satellite around its parent landmark hub
 * using golden-offset radial angles so satellites bloom cleanly without overlapping.
 */
export function computeNestedSatelliteCoords(
  hubCoords: { x: number; z: number },
  index: number,
  total: number,
  radius = 4.6,
  startAngle = Math.PI * 0.28,
): { x: number; z: number } {
  const safeTotal = Math.max(1, total);
  const angle = startAngle + (index / safeTotal) * Math.PI * 2;
  const x = Number((hubCoords.x + Math.cos(angle) * radius).toFixed(2));
  const z = Number((hubCoords.z + Math.sin(angle) * radius).toFixed(2));
  return { x, z };
}

export function getHubDiveCameraPreset(hub: ShanHaiEntity): CameraViewPreset {
  const { x, z } = hub.coordinates;
  const h = hub.placementMode === 'sea' ? 0.2 : Math.max(0.4, getTerrainHeight(x, z));
  return {
    position: [x + 6.5, h + 11.4, z + 15.2],
    target: [x, h + 1.4, z],
  };
}

export function getEntityCameraPreset(entity: ShanHaiEntity): CameraViewPreset {
  const { x, z } = entity.coordinates;

  if (entity.placementMode === 'sea') {
    const dirLen = Math.max(1, Math.hypot(x, z));
    // For inland seas (inside inner continent), view gently from the south-southeast
    if (dirLen < 42) {
      return {
        position: [x + 7, 19, z + 16],
        target: [x, 0.3, z],
      };
    }
    const pullX = (x / dirLen) * 14;
    const pullZ = (z / dirLen) * 14;
    return {
      position: [x + pullX * 0.65 + 4, 22, z + pullZ * 0.65 + 15],
      target: [x, 0.5, z],
    };
  }

  if (entity.placementMode === 'waterway') {
    const h = Math.max(0.3, getTerrainHeight(x, z));
    return {
      position: [x + 9, h + 21, z + 21],
      target: [x, h + 0.8, z],
    };
  }

  if (entity.placementMode === 'nested') {
    const h = Math.max(0.4, getTerrainHeight(x, z));
    return {
      position: [x + 3.4, h + 6.8, z + 7.6],
      target: [x, h + 1.4, z],
    };
  }

  const h = Math.max(0.4, getTerrainHeight(x, z));
  const angle = Math.atan2(z + 22, x + 8);
  const dist = 9.2;
  const offsetX = Math.cos(angle) * dist * 0.34 + 3.2;
  const offsetZ = Math.abs(Math.sin(angle)) * dist * 0.4 + 6.6;

  return {
    position: [x + offsetX, h + 7.2, z + offsetZ],
    target: [x, h + 1.9, z],
  };
}
