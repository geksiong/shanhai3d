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
  // Central Realm — Zhongshan Highlands (8 sites)
  { x: 0, z: 0, height: 7.4, radius: 10.4, sharpness: 1.9 }, // Mount Taishi
  { x: -10, z: 6, height: 5.8, radius: 7.8, sharpness: 1.85 }, // Denglin Grove
  { x: 10, z: -6, height: 6.2, radius: 7.6, sharpness: 1.95 }, // Bifang
  { x: 4, z: 9, height: 5.5, radius: 7.5, sharpness: 1.85 }, // Paoxiao
  { x: -9, z: -7, height: 6.3, radius: 7.6, sharpness: 1.95 }, // Fuzhu
  { x: 11, z: 5, height: 5.6, radius: 7.4, sharpness: 1.85 }, // Ming She
  { x: -1, z: -11, height: 6.2, radius: 7.4, sharpness: 1.9 }, // Mount Gumi
  { x: -3, z: 12, height: 5.6, radius: 7.2, sharpness: 1.8 }, // Hua She
  { x: 1.5, z: -19.8, height: 5.0, radius: 8.2, sharpness: 1.65 }, // Rolling Yellow River valley foothills
  { x: 11.5, z: -13.5, height: 4.8, radius: 7.6, sharpness: 1.65 }, // Yellow River mid-valley saddle
  { x: -12.5, z: -17.2, height: 5.1, radius: 7.6, sharpness: 1.7 }, // Youze Marsh eastern rim saddle
  { x: 16, z: -12, height: 4.8, radius: 7.8, sharpness: 1.7 }, // Yellow River lower valley approaching Bohai
  { x: -20, z: 16, height: 5.7, radius: 8.8, sharpness: 1.65 }, // Red River southwestern highland valley
  { x: -26, z: -23, height: 5.5, radius: 8.4, sharpness: 1.75 }, // Black River northwestern gorge saddle

  // Inner West Realm — Kunlun Massif, Jade Mountain & Western Ranges (6 inner sites + Shifting Sands shelf)
  { x: -30, z: -3, height: 15.6, radius: 12.2, sharpness: 2.25 }, // Mount Kunlun
  { x: -25.0, z: -13.5, height: 10.4, radius: 8.6, sharpness: 2.15 }, // Xiwangmu
  { x: -28, z: 11, height: 9.4, radius: 8.5, sharpness: 2.0 }, // Luwu
  { x: -19, z: 1, height: 7.6, radius: 7.8, sharpness: 1.9 }, // Di Jiang
  { x: -37, z: 17, height: 8.6, radius: 8.0, sharpness: 2.0 }, // Qiongqi
  { x: -35, z: -19, height: 9.4, radius: 7.8, sharpness: 2.05 }, // Kaiming
  { x: -21, z: -34, height: 5.5, radius: 7.4, sharpness: 1.6 }, // Northwestern Shifting Sands ridge
  { x: -31, z: -28, height: 5.5, radius: 7.4, sharpness: 1.6 }, // Northwestern desert pass
  { x: -40.2, z: -11.5, height: 5.5, radius: 7.4, sharpness: 1.6 }, // Western desert sand-shelf ridge
  { x: -41.2, z: -1.5, height: 5.4, radius: 7.0, sharpness: 1.6 }, // Shifting Sands western dune corridor
  { x: -40.2, z: 10.5, height: 4.8, radius: 6.6, sharpness: 1.6 }, // Shifting Sands southwestern dune terrace

  // Inner South Realm — Qingqiu Hills, Danxue Cliffs & Southern Ranges (6 inner sites)
  { x: 0, z: 26, height: 9.2, radius: 10.2, sharpness: 1.9 }, // Mount Qingqiu
  { x: -12, z: 24, height: 8.2, radius: 8.4, sharpness: 1.95 }, // Nine-Tailed Fox
  { x: 14, z: 25, height: 9.8, radius: 9.0, sharpness: 2.05 }, // Fenghuang
  { x: 22, z: 33, height: 9.0, radius: 8.2, sharpness: 2.05 }, // Mount Danxue
  { x: -9.5, z: 39.8, height: 3.95, radius: 7.4, sharpness: 1.55 }, // Ba Snake coastal marsh
  { x: 7, z: 37, height: 7.1, radius: 7.6, sharpness: 1.9 }, // Xuan Gui

  // Inner North Realm — Mount Zhong & Northern Crags (6 inner sites)
  { x: -2, z: -28, height: 14.0, radius: 10.2, sharpness: 2.35 }, // Mount Zhong
  { x: -17, z: -28, height: 6.0, radius: 7.8, sharpness: 1.95 }, // Northern ridge foothill
  { x: 15, z: -24, height: 9.4, radius: 8.2, sharpness: 2.15 }, // Jingwei
  { x: -11, z: -39, height: 9.5, radius: 7.8, sharpness: 2.15 }, // Bo Steed
  { x: 15, z: -37, height: 9.0, radius: 7.6, sharpness: 2.15 }, // Feiyi
  { x: 24, z: -30, height: 9.0, radius: 7.8, sharpness: 2.15 }, // Zhujian

  // Inner East Realm — Coastal Ridges framing the Bohai Inland Sea (2 inner sites + coastal spits)
  { x: 22.5, z: 3.0, height: 6.9, radius: 7.8, sharpness: 1.95 }, // Dang Kang
  { x: 26, z: -18, height: 5.3, radius: 7.4, sharpness: 1.85 }, // Bohai northern coastal headland
  { x: 25, z: 14, height: 7.5, radius: 7.8, sharpness: 1.95 }, // Fei
  // Framing promontories partially enclosing Bohai Inland Sea like a natural classical gulf
  { x: 38, z: -15, height: 4.9, radius: 6.2, sharpness: 1.85 },
  { x: 37, z: 3, height: 4.8, radius: 6.2, sharpness: 1.85 },

  // Bestiary & Sacred Homelands — 12 Inner Continent Peaks
  { x: -24, z: 32, height: 8.6, radius: 7.8, sharpness: 2.0 }, // Mount Zhaoyao (招摇之山)
  { x: 14.5, z: 34.5, height: 8.2, radius: 7.6, sharpness: 2.0 }, // Mount Niuyang (杻阳之山)
  { x: -27.5, z: 18.0, height: 7.6, radius: 7.2, sharpness: 1.95 }, // Mount Xiaoci (小次之山)
  { x: -38.5, z: -12.5, height: 8.2, radius: 7.8, sharpness: 2.0 }, // Mount Taiqi (泰器之山)
  { x: -14.5, z: -27.5, height: 7.8, radius: 7.2, sharpness: 2.0 }, // Mount Danxun (丹熏之山)
  { x: -2.0, z: -40.5, height: 9.8, radius: 9.0, sharpness: 1.85 }, // Mount Qiaoming (谯明之山)
  { x: 27, z: -18.5, height: 7.2, radius: 7.2, sharpness: 1.95 }, // Mount Xunzhuang (栒状之山)
  { x: 37, z: 2, height: 7.4, radius: 7.4, sharpness: 1.95 }, // Mount Yuyue (余峩之山)
  { x: -11.0, z: 13.0, height: 7.4, radius: 7.0, sharpness: 1.95 }, // Mount Huo (霍山)
  { x: 12.0, z: 12.0, height: 7.6, radius: 7.2, sharpness: 1.95 }, // Mount Qingyao (青要之山)
  { x: 16.0, z: -1.0, height: 7.2, radius: 7.0, sharpness: 1.95 }, // Mount Manqu (蔓渠之山)
  { x: 6.5, z: -15.8, height: 7.4, radius: 7.0, sharpness: 2.0 }, // Mount Jinli (堇理之山)

  // Eighteen Scrolls Compendium — 4 Inner Continent Peaks
  { x: -8.5, z: -14.5, height: 6.8, radius: 6.2, sharpness: 1.9 }, // Mount Shaoshi / Dishiu (少室之山 · 帝休)
  { x: -37.0, z: 6.5, height: 7.6, radius: 6.6, sharpness: 2.0 }, // Mount Zhang'e / Zheng (章莪之山 · 狰)
  { x: -23.5, z: -35.5, height: 8.0, radius: 7.4, sharpness: 2.0 }, // Mount Shaoxian / Yayu (少咸之山 · 窫窳)
  { x: 38.0, z: -11.5, height: 7.4, radius: 6.6, sharpness: 1.95 }, // Mount Geng / Zhuru (耿山 · 朱獳)

  // Mythic Pantheon Pack — 4 Inner Continent Peaks
  { x: -2.5, z: 34.5, height: 7.4, radius: 6.4, sharpness: 1.95 }, // Changyou (长右之山)
  { x: -4.0, z: 20.0, height: 6.8, radius: 6.0, sharpness: 1.9 }, // Lili (柜山 · 狸力)
  { x: 11.5, z: -31.5, height: 7.6, radius: 6.4, sharpness: 2.0 }, // Zhuhuai (北岳之山 · 诸怀)
  { x: 32.0, z: 16.0, height: 7.2, radius: 6.4, sharpness: 1.95 }, // Longzhi (凫丽之山 · 蠪侄)

  // Celestial Realms Pack — 6 Inner Continent Peaks
  { x: -20.0, z: 12.0, height: 7.2, radius: 5.8, sharpness: 2.0 }, // Qinyuan (昆仑之丘 · 钦原)
  { x: -14.0, z: 32.0, height: 7.4, radius: 6.2, sharpness: 1.95 }, // Yong Owl (令丘之山 · 颙)
  { x: 3.8, z: -33.2, height: 7.8, radius: 6.2, sharpness: 2.0 }, // Gu — Dragon-Son (钟山之东 · 鼓)
  { x: 4.0, z: -24.0, height: 7.4, radius: 6.0, sharpness: 1.95 }, // Huanshu (带山 · 䑏疏)
  { x: 20.0, z: -14.0, height: 7.0, radius: 5.8, sharpness: 2.0 }, // Lingling (空桑之山 · 軨軨)
  { x: 30.0, z: 8.0, height: 7.4, radius: 6.2, sharpness: 1.95 }, // Dongdong (泰山 · 狪狪)

  // Primordial Wonders Pack — 4 Inner Continent Peaks
  { x: 0.0, z: -18.0, height: 6.8, radius: 5.8, sharpness: 1.9 }, // Shangao (苦山 · 山膏)
  { x: -34.0, z: -26.0, height: 7.2, radius: 6.0, sharpness: 1.95 }, // Toulou (昆仑之丘 · 土蝼)
  { x: -16.0, z: -20.0, height: 6.8, radius: 6.0, sharpness: 1.95 }, // Tianma (马成之山 · 天马)
  { x: 30.0, z: 24.0, height: 7.6, radius: 6.6, sharpness: 2.0 }, // Mount Kuaiji (会稽之山)

  // Ancient Sagas Pack — 4 Inner Continent Peaks
  { x: 38.0, z: 12.0, height: 8.6, radius: 6.4, sharpness: 2.05 }, // Mount Taishan (东山经 · 泰山)
  { x: 22.0, z: 26.0, height: 6.8, radius: 5.8, sharpness: 1.95 }, // Qizhong Owl (复州之山 · 跂踵)
  { x: -8.0, z: -32.0, height: 7.2, radius: 6.0, sharpness: 1.95 }, // Baiye Pheasant (单张之山 · 白鵺)
  { x: -20.0, z: 38.0, height: 6.8, radius: 5.8, sharpness: 1.95 }, // Jiaochong (平逢之山 · 骄虫)

  // Immortal Chronicles Pack — 1 Inner Continent Peak
  { x: -40.0, z: -2.0, height: 7.4, radius: 6.2, sharpness: 1.95 }, // Mount Qianlai / Xianyang (钱来之山 · 羬羊)
];

/**
 * Broad undulating continental & island-chain shelves underlying clustered outer realms
 * in the Shan Hai Jing (海外经 & 大荒经), leaving wide open bays, deep straits, and
 * isolated oceanic space for solitary islands (e.g. Kui at 7,000 li, North Pole Pillar, Women's Isle).
 */
export const OUTER_CONTINENT_SHELVES: readonly MountainPeakSpec[] = [
  // East: Penglai–LieGushe–Gentlemen–Shebishi–Giants Immortal Subcontinent
  { x: 86.0, z: -5.0, height: 4.1, radius: 16.5, sharpness: 1.25 },
  { x: 96.0, z: 4.0, height: 3.9, radius: 15.0, sharpness: 1.25 },
  // East: Tang Valley Solar Island (Fusang + Yushiqie) separated by sea strait
  { x: 103.0, z: 28.5, height: 4.0, radius: 12.0, sharpness: 1.3 },
  // East: Near-shore Wu-Gufeng Headland (low coastal Thunder Marsh + Mount Gufeng)
  { x: 58.0, z: 38.5, height: 3.6, radius: 11.2, sharpness: 1.3 },
  // Northeast: Great Wilderness Corner Peninsula (Wang Hai + Yinglong)
  { x: 88.0, z: -52.0, height: 4.2, radius: 13.0, sharpness: 1.3 },

  // South: Overseas Winged-Folk Archipelago Chain (Biyi -> Pierced Chest -> Feathered Folk -> Huantou)
  { x: 38.5, z: 83.0, height: 3.8, radius: 13.0, sharpness: 1.25 },
  { x: 35.0, z: 97.0, height: 3.9, radius: 13.5, sharpness: 1.25 },
  // South: Staggered Inner-Outer Southern Ridge (Mount Ji + Mount Luwu)
  { x: 2.0, z: 74.0, height: 4.0, radius: 13.0, sharpness: 1.3 },
  // South: Deep Southern Fire Cape (Zhurong + Crimson Maple)
  { x: -1.0, z: 104.0, height: 4.2, radius: 13.5, sharpness: 1.3 },
  // Southwest: Duguang–Xiaoyang Fertile Homeland Island
  { x: -41.0, z: 82.0, height: 4.0, radius: 13.0, sharpness: 1.28 },

  // West: Great Western Wilderness High Plateau (Buzhou + Shaman Peng + Changxi + Prince Changqin)
  { x: -88.0, z: -34.0, height: 4.6, radius: 16.5, sharpness: 1.3 },
  { x: -91.0, z: -42.0, height: 4.3, radius: 14.0, sharpness: 1.3 },
  // West: Overseas Western Chain (Erfu Wei + Xing Tian + Qigong)
  { x: -85.0, z: 2.5, height: 3.9, radius: 14.0, sharpness: 1.3 },

  // North: Northwest Twilight Massif (Zhulong + Xiangliu)
  { x: -46.0, z: -75.0, height: 4.2, radius: 13.0, sharpness: 1.3 },
  // East: Dawn Sea Bridge (Di Jun) linking Penglai–Wang Hai
  { x: 82.0, z: -34.0, height: 3.9, radius: 11.5, sharpness: 1.3 },
  // South: Cangwu–Flame Emperor Peninsula & Yanhuo Cape
  { x: -18.0, z: 96.0, height: 4.1, radius: 13.5, sharpness: 1.28 },
  { x: 20.0, z: 100.0, height: 4.0, radius: 13.0, sharpness: 1.28 },
  // West: Western Plateau extension toward Huangdi
  { x: -102.0, z: -34.0, height: 4.4, radius: 12.5, sharpness: 1.3 },
  // North: Broad Northern Wilderness Tundra Continent (Xunmu + Youdu + Nüba + Qiongqiong + Chi You + Jiliang)
  { x: -10.0, z: -87.0, height: 4.2, radius: 17.5, sharpness: 1.22 },
  { x: 14.0, z: -88.0, height: 4.2, radius: 17.5, sharpness: 1.22 },
  { x: 24.0, z: -82.0, height: 3.9, radius: 13.5, sharpness: 1.25 },
  // Celestial Realms outer cluster shelves (preserving open-ocean straits)
  { x: -100.0, z: -12.0, height: 4.2, radius: 13.5, sharpness: 1.28 }, // Shaohao–Qigong western plateau
  { x: -94.0, z: 20.0, height: 3.9, radius: 13.5, sharpness: 1.28 }, // Nuchou–Yibi western coastal ridge
  { x: -38.0, z: 92.0, height: 4.1, radius: 12.5, sharpness: 1.28 }, // Houji–Duguang southern terrace
  { x: 16.0, z: 80.0, height: 3.8, radius: 11.5, sharpness: 1.3 }, // Guilin–Pierced-Chest southern isle chain
  { x: -42.0, z: -90.0, height: 4.1, radius: 12.0, sharpness: 1.3 }, // Yanwei NW cape
  { x: 95.0, z: 42.0, height: 3.9, radius: 11.0, sharpness: 1.3 }, // Heichi eastern island
  { x: 98.0, z: -20.0, height: 3.9, radius: 11.0, sharpness: 1.3 }, // Xuangu eastern headland
];

/**
 * Outer Continents, Island Chains & Solitary Oceanic Peaks BEYOND the enlarged Four Seas
 * (海外经 & 大荒经), clustered by canonical Shan Hai Jing geographical clues.
 */
export const OUTER_ISLAND_PEAKS: readonly MountainPeakSpec[] = [
  // ================= EAST: Immortal Subcontinent, Solar Isle, Wu Headland, NE Cape, Lone Kui =================
  { x: 76.0, z: -12.0, height: 9.2, radius: 9.6, sharpness: 2.0 }, // Penglai Isle
  { x: 89.0, z: -18.0, height: 8.6, radius: 9.4, sharpness: 1.95 }, // Mount Lie-Gushe
  { x: 92.0, z: -3.0, height: 7.8, radius: 9.8, sharpness: 1.8 }, // Country of Gentlemen
  { x: 80.0, z: 3.0, height: 7.6, radius: 9.2, sharpness: 1.9 }, // Goumang Isle
  { x: 90.0, z: 8.0, height: 8.6, radius: 9.4, sharpness: 1.95 }, // Shebishi (south of Country of Gentlemen)
  { x: 100.0, z: 14.0, height: 8.4, radius: 9.6, sharpness: 1.9 }, // Country of Giants (south of Shebishi)

  { x: 101.0, z: 35.0, height: 8.4, radius: 10.6, sharpness: 1.8 }, // Fusang Sun-Tree Isle (hub)
  { x: 105.0, z: 22.0, height: 8.4, radius: 9.6, sharpness: 1.95 }, // Rain-Master's Spirit (north of Fusang)

  { x: 62.0, z: 34.0, height: 3.95, radius: 11.4, sharpness: 1.45 }, // Thunder Marsh (hub, low coastal wetland)
  { x: 56.0, z: 44.0, height: 8.8, radius: 10.4, sharpness: 1.85 }, // Mount Gufeng (hub)

  { x: 84.0, z: -46.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Wang Hai
  { x: 92.0, z: -58.0, height: 9.8, radius: 10.2, sharpness: 2.05 }, // Yinglong — Xiongli Mound (NE Corner)

  // Solitary remote sea crag "7,000 li into the Eastern Sea"
  { x: 120.0, z: 7.0, height: 10.2, radius: 10.8, sharpness: 2.05 }, // Kui — Mount Liubo

  // ================= SOUTH: Winged Archipelago, Inner Ridge, Fire Cape, SW Duguang =================
  { x: 10.0, z: 72.0, height: 8.8, radius: 10.4, sharpness: 1.85 }, // Mount Ji (hub)
  { x: -6.0, z: 76.0, height: 9.0, radius: 10.4, sharpness: 1.85 }, // Mount Luwu (hub)

  { x: 32.0, z: 85.0, height: 8.4, radius: 9.6, sharpness: 1.95 }, // Twin-Winged Birds (Biyi)
  { x: 28.0, z: 72.0, height: 8.4, radius: 9.8, sharpness: 1.9 }, // Pierced-Chest Country (west of Cross-Shinned)
  { x: 42.0, z: 96.0, height: 8.6, radius: 10.8, sharpness: 1.78 }, // Land of Feathered Folk (hub)
  { x: 28.0, z: 92.0, height: 8.6, radius: 9.8, sharpness: 1.95 }, // Huantou (north of Fire-Eating Country)

  { x: 6.0, z: 98.0, height: 9.4, radius: 10.0, sharpness: 2.0 }, // Zhurong — Fire Cape
  { x: -8.0, z: 110.0, height: 9.2, radius: 10.2, sharpness: 1.95 }, // Crimson Maple of Mount Song

  { x: -34.0, z: 78.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Xiaoyang Giant
  { x: -48.0, z: 86.0, height: 8.6, radius: 10.4, sharpness: 1.85 }, // Plain of Duguang

  // ================= WEST: Buzhou Plateau, Overseas Chain, Moated Isle, Lone Yiwang, Far SW Tianmu =================
  { x: -84.0, z: -30.0, height: 13.4, radius: 11.4, sharpness: 2.05 }, // Mount Buzhou (hub)
  { x: -98.0, z: -22.0, height: 9.6, radius: 10.0, sharpness: 2.0 }, // Shaman Peng — Mount Ling
  { x: -96.0, z: -44.0, height: 9.4, radius: 10.0, sharpness: 1.98 }, // Changxi Lunar Pool
  { x: -78.0, z: -50.0, height: 9.4, radius: 10.0, sharpness: 1.98 }, // Prince Changqin — Mount Yao

  { x: -72.0, z: -2.0, height: 9.0, radius: 9.8, sharpness: 2.0 }, // Erfu's Minister Wei — Mount Shushu
  { x: -86.0, z: 6.0, height: 9.2, radius: 10.0, sharpness: 1.98 }, // Xing Tian — Mount Changyang
  { x: -110.0, z: -14.0, height: 9.0, radius: 10.0, sharpness: 1.92 }, // Qigong Country (north of One-Armed)
  { x: -80.0, z: 22.0, height: 9.2, radius: 11.2, sharpness: 1.78 }, // Country of White Folk (hub, north of Longyu)
  { x: -100.0, z: 2.0, height: 9.2, radius: 10.4, sharpness: 1.88 }, // Country of Women (north of Shaman Xian)
  { x: -70.0, z: -18.0, height: 9.0, radius: 9.8, sharpness: 1.98 }, // Mount Yin / Tiangou (west of Zhang'e)

  // Solitary western sea-crossing crag & far-SW Tianmu Plain
  { x: -74.0, z: 42.0, height: 9.8, radius: 11.4, sharpness: 1.8 }, // Mount Yiwang (hub, lone sea crag)
  { x: -98.0, z: 56.0, height: 10.0, radius: 10.8, sharpness: 1.95 }, // Xiahou Kai — Tianmu Plain

  // ================= NORTH: NW Twilight Isle, Northern Tundra Continent, NE Bridge, Extreme Arctic Pillar =================
  { x: -54.0, z: -76.0, height: 11.2, radius: 10.0, sharpness: 2.1 }, // Zhulong — Mount Zhangwei
  { x: -38.0, z: -74.0, height: 4.6, radius: 11.2, sharpness: 1.55 }, // Xiangliu — Coastal Flood Marsh (hub)

  { x: -18.0, z: -80.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Xunmu Giant Tree
  { x: -2.0, z: -90.0, height: 12.0, radius: 11.2, sharpness: 2.0 }, // Mount Youdu (hub)
  { x: 14.0, z: -76.0, height: 8.6, radius: 9.6, sharpness: 1.92 }, // Qiongqiong Steed
  { x: -22.0, z: -98.0, height: 9.6, radius: 10.0, sharpness: 2.0 }, // Nüba — Drought Goddess
  { x: 14.0, z: -100.0, height: 10.0, radius: 10.2, sharpness: 2.05 }, // Chi You — War Deity
  { x: 32.0, z: -82.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Jiliang Longevity Steed

  // Bridge isle toward Penglai & extreme isolated northern polar drain pillar
  { x: 46.0, z: -66.0, height: 9.4, radius: 11.2, sharpness: 1.78 }, // Linshi Country (hub)
  { x: 44.0, z: -106.0, height: 10.8, radius: 11.4, sharpness: 1.88 }, // North Pole Heaven Pillar (hub, lone polar peak)

  // ================= MYTHIC PANTHEON: 11 OUTER PEAKS =================
  { x: 82.0, z: -32.0, height: 9.4, radius: 9.8, sharpness: 2.0 }, // Di Jun — High Sky Sovereign
  { x: 112.0, z: 22.0, height: 9.2, radius: 9.8, sharpness: 1.98 }, // Houyi — Celestial Archer
  { x: 18.0, z: 106.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Fire-Eating Country (south of Huantou)
  { x: -16.0, z: 86.0, height: 9.4, radius: 10.2, sharpness: 2.0 }, // Mount Cangwu
  { x: -20.0, z: 104.0, height: 9.6, radius: 10.2, sharpness: 2.0 }, // Yandi — Flame Emperor
  { x: -86.0, z: -19.0, height: 9.2, radius: 9.8, sharpness: 1.95 }, // Country of Xuanyuan
  { x: -86.0, z: 16.0, height: 8.8, radius: 9.6, sharpness: 1.95 }, // Kingdom of Shaman Xian
  { x: -74.0, z: -34.0, height: 9.6, radius: 9.8, sharpness: 2.0 }, // Mount Jishi
  { x: -106.0, z: -34.0, height: 10.6, radius: 10.4, sharpness: 2.05 }, // Huangdi — Yellow Emperor
  { x: 22.0, z: -76.0, height: 8.4, radius: 9.4, sharpness: 1.95 }, // Long-Eared Country
  { x: -8.0, z: -102.0, height: 10.2, radius: 10.4, sharpness: 2.0 }, // Zhuanxu — Sovereign of the North

  // ================= CELESTIAL REALMS: 10 OUTER PEAKS =================
  { x: -96.0, z: -8.0, height: 9.8, radius: 10.0, sharpness: 2.0 }, // Shaohao — White Sovereign
  { x: -88.0, z: 30.0, height: 9.0, radius: 9.8, sharpness: 1.95 }, // Nüchou — Shamaness Under Ten Suns
  { x: -104.0, z: 14.0, height: 9.0, radius: 9.8, sharpness: 1.95 }, // One-Armed Country (south of Qigong)
  { x: -36.0, z: 98.0, height: 9.4, radius: 10.2, sharpness: 1.98 }, // Houji — Lord of the Hundred Grains
  { x: 45.0, z: 79.0, height: 8.6, radius: 9.6, sharpness: 1.95 }, // Cross-Shinned Country (east of Pierced-Chest)
  { x: 8.0, z: 88.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Eight Cassia Trees of Guilin
  { x: -4.0, z: -74.0, height: 8.8, radius: 9.6, sharpness: 1.95 }, // Hollow-Bellied Country
  { x: -40.0, z: -96.0, height: 9.6, radius: 10.0, sharpness: 2.0 }, // Yanwei — Twin-Headed Serpent
  { x: 92.0, z: 46.0, height: 8.6, radius: 9.6, sharpness: 1.95 }, // Black-Teeth Country
  { x: 102.0, z: -24.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Black-Legged Country

  // ================= PRIMORDIAL WONDERS: 11 OUTER PEAKS =================
  { x: -20.0, z: 68.0, height: 9.0, radius: 10.4, sharpness: 1.88 }, // Mount Dongting (hub, 洞庭之山)
  { x: -118.0, z: -22.0, height: 9.0, radius: 9.8, sharpness: 1.95 }, // Manman — One-Winged Duck (崇吾之山 · 蛮蛮)
  { x: 18.0, z: 90.0, height: 8.8, radius: 9.8, sharpness: 1.98 }, // Zuochi — Chisel-Tooth Giant (凿齿)
  { x: 52.0, z: 94.0, height: 8.6, radius: 9.6, sharpness: 1.92 }, // Zhou-Rao Country (east of Three-Headed Country)
  { x: -70.0, z: 14.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Bingfeng — Twin-Headed Black Swine (并封)
  { x: -90.0, z: 42.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Country of Husbands (丈夫国)
  { x: -112.0, z: 2.0, height: 9.0, radius: 10.0, sharpness: 1.95 }, // Long-Legged Country (长股国)
  { x: -26.0, z: -112.0, height: 9.2, radius: 10.0, sharpness: 1.98 }, // Deep-Eyed Country (深目国)
  { x: 26.0, z: -94.0, height: 10.0, radius: 10.2, sharpness: 2.0 }, // Emperor Yao — Four-Sided Terraces (帝尧)
  { x: 108.0, z: 50.0, height: 9.0, radius: 9.8, sharpness: 1.98 }, // Shuhai — Great Cosmic Pacer (竖亥)
  { x: 116.0, z: -8.0, height: 8.8, radius: 9.8, sharpness: 1.95 }, // Country of Qingqiu (青丘国)

  // ================= ANCIENT SAGAS: 11 OUTER PEAKS =================
  { x: -114.0, z: -44.0, height: 9.6, radius: 10.0, sharpness: 1.95 }, // Chongli — Heaven & Earth Separators (重黎)
  { x: -54.0, z: 106.0, height: 9.0, radius: 9.8, sharpness: 1.95 }, // Three-Bodied Country (三身国)
  { x: -22.0, z: 118.0, height: 9.6, radius: 10.0, sharpness: 1.98 }, // Mount Min (岷山)
  { x: 40.0, z: -90.0, height: 9.8, radius: 10.0, sharpness: 2.0 }, // Emperor Ku — High Sovereign Terrace (帝喾)
  { x: -10.0, z: -118.0, height: 9.2, radius: 9.8, sharpness: 1.95 }, // Xiaoming & Zhuguang (宵明·烛光)
  { x: -42.0, z: -112.0, height: 9.0, radius: 9.6, sharpness: 1.95 }, // Ghost Country (鬼国)
  { x: -56.0, z: -98.0, height: 8.8, radius: 9.6, sharpness: 1.95 }, // Rouli Country (柔利国)
  { x: 16.0, z: -116.0, height: 9.0, radius: 9.8, sharpness: 1.95 }, // Dog-Seal Country (犬封国)
  { x: 54.0, z: -84.0, height: 8.8, radius: 9.4, sharpness: 1.95 }, // Dingling Country (钉灵国)
  { x: 102.0, z: -52.0, height: 8.6, radius: 7.4, sharpness: 1.95 }, // Laomin Country (劳民国)
  { x: 74.0, z: 20.0, height: 8.4, radius: 9.2, sharpness: 1.92 }, // Qiji Crow (带山 · 鵸䳜)

  // ================= HEROIC MYTHS: 16 OUTER PEAKS =================
  { x: 104.0, z: 2.0, height: 8.8, radius: 9.4, sharpness: 1.95 }, // Kingdom of Quietude (司幽之国)
  { x: 86.0, z: 26.0, height: 8.6, radius: 9.2, sharpness: 1.95 }, // Lu — Ox-Fish of Mount Di (柢山 · 鯥)
  { x: 82.0, z: 38.0, height: 9.0, radius: 9.2, sharpness: 1.98 }, // Gengfu — Mount Feng (丰山 · 耕父)
  { x: 58.0, z: 106.0, height: 8.8, radius: 9.4, sharpness: 1.95 }, // Reverse-Tongued Country (反舌国)
  { x: 32.0, z: 108.0, height: 8.8, radius: 9.4, sharpness: 1.95 }, // Carved-Forehead Country (雕题国)
  { x: -34.0, z: 112.0, height: 8.8, radius: 9.6, sharpness: 1.95 }, // Protruding-Chest Country (结匈国)
  { x: 8.0, z: 118.0, height: 8.8, radius: 9.6, sharpness: 1.95 }, // Yonghe — Ape of Mount Feng (丰山 · 雍和)
  { x: -10.0, z: 98.0, height: 8.6, radius: 9.2, sharpness: 1.95 }, // Zhu Bird (柜山 · 鴸)
  { x: -116.0, z: 14.0, height: 9.0, radius: 9.6, sharpness: 1.95 }, // Sushen Country (肃慎之国)
  { x: -124.0, z: -10.0, height: 9.4, radius: 9.8, sharpness: 1.98 }, // Changcheng (蠃母之山 · 长乘)
  { x: -106.0, z: 32.0, height: 9.2, radius: 9.6, sharpness: 1.98 }, // Qitong (騩山 · 耆童)
  { x: -120.0, z: 26.0, height: 8.8, radius: 9.4, sharpness: 1.95 }, // Haozhi Porcupine (竹山 · 豪彘)
  { x: -104.0, z: -56.0, height: 9.2, radius: 9.4, sharpness: 1.95 }, // Tree of Immortality (不死树)
  { x: 2.0, z: -118.0, height: 9.8, radius: 9.8, sharpness: 2.0 }, // Houtu — Earth Sovereign (后土)
  { x: 26.0, z: -108.0, height: 9.0, radius: 9.2, sharpness: 1.95 }, // Wuqi Country (无启之国)
  { x: -64.0, z: -84.0, height: 9.0, radius: 9.2, sharpness: 1.95 }, // Xiqu Bull (釐山 · 犀渠)

  // ================= IMMORTAL CHRONICLES: 27 OUTER PEAKS =================
  { x: -109.0, z: 51.0, height: 10.0, radius: 10.4, sharpness: 1.98 }, // Mount Yanzhi (崦嵫之山, hub)
  { x: -84.0, z: -3.0, height: 9.8, radius: 10.2, sharpness: 2.0 }, // Mount Sanwei (三危之山, hub)
  { x: -94.0, z: 22.0, height: 9.2, radius: 9.6, sharpness: 1.98 }, // Weishi — Mount Changliu (长留之山 · 员神磈氏)
  { x: -93.0, z: -34.0, height: 9.2, radius: 9.6, sharpness: 1.98 }, // Xia Geng (夏耕之尸)
  { x: -115.0, z: -35.0, height: 9.0, radius: 9.4, sharpness: 1.95 }, // Tianquan — Crimson Heavenly Hound (天犬)
  { x: -105.0, z: -45.0, height: 8.8, radius: 9.4, sharpness: 1.95 }, // Pingpeng — Double-Headed Swine (屏蓬)
  { x: -67.0, z: 27.0, height: 8.8, radius: 9.2, sharpness: 1.95 }, // Fuxi — Mount Lutai (鹿台之山 · 凫徯)
  { x: -78.0, z: 31.0, height: 8.6, radius: 9.2, sharpness: 1.95 }, // Kuangniao — Crowned Bird (狂鸟)
  { x: -28.0, z: 87.0, height: 9.0, radius: 9.4, sharpness: 1.95 }, // Mengtu — Judicial Spirit of Ba (孟涂)
  { x: -45.0, z: 111.0, height: 9.2, radius: 9.6, sharpness: 1.98 }, // Ehuang — Mount Buting (不庭之山 · 娥皇)
  { x: -46.0, z: 98.0, height: 9.0, radius: 9.6, sharpness: 1.95 }, // Huahuai — Mount Yaoguang (尧光之山 · 猾褢)
  { x: -40.0, z: 69.0, height: 8.8, radius: 9.2, sharpness: 1.95 }, // Lei Civet — Mount Danyuan (亶爰之山 · 类)
  { x: 19.0, z: 78.0, height: 8.8, radius: 9.2, sharpness: 1.95 }, // Shuangshuang — Azure Beasts (双双)
  { x: -3.0, z: 88.0, height: 9.0, radius: 9.4, sharpness: 1.95 }, // Sanzhu Tree — Pearl-Leaved Cypress (三株树)
  { x: 43.0, z: 108.0, height: 8.8, radius: 9.4, sharpness: 1.95 }, // Three-Miao Country (三苗国)
  { x: -4.0, z: 120.0, height: 9.2, radius: 9.6, sharpness: 1.98 }, // Yu'er — Mount Fu Abyss (夫夫之山 · 于儿)
  { x: 54.0, z: -94.0, height: 9.4, radius: 9.6, sharpness: 1.98 }, // Fengbo — Wind Master (风伯)
  { x: -34.0, z: -85.0, height: 9.0, radius: 9.4, sharpness: 1.95 }, // Shanhui — Mount Yufa (狱法之山 · 山𤟤)
  { x: -50.0, z: -87.0, height: 9.0, radius: 9.4, sharpness: 1.95 }, // Changshe — Mount Daxian (大咸之山 · 长蛇)
  { x: 10.0, z: -88.0, height: 9.4, radius: 9.8, sharpness: 1.98 }, // Mount Wangwu (王屋之山)
  { x: 57.0, z: -72.0, height: 9.2, radius: 9.6, sharpness: 1.98 }, // Mount Jieshi (碣石之山)
  { x: 37.0, z: -114.0, height: 8.8, radius: 9.4, sharpness: 1.95 }, // Ousi Plain — Silk-Spinning Maiden (欧丝之野)
  { x: 73.0, z: 33.0, height: 8.8, radius: 9.2, sharpness: 1.95 }, // Heyu — Mount Shan (剡山 · 合窳)
  { x: 99.0, z: -14.0, height: 8.8, radius: 9.2, sharpness: 1.95 }, // Country of Little Folk — Jingren (小人国 · 靖人)
  { x: 68.0, z: 49.0, height: 9.4, radius: 9.6, sharpness: 1.98 }, // Ditai — Mount Gudeng (鼓镫之山 · 帝台)
  { x: 81.0, z: 51.0, height: 8.8, radius: 9.2, sharpness: 1.95 }, // Zhen Bird — Mount Nüji (女几之山 · 鸩)
  { x: 94.0, z: -34.0, height: 9.0, radius: 9.4, sharpness: 1.95 }, // Feishe — Mount Chaisang (柴桑之山 · 飞蛇)
];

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

/**
 * Uncarved continental & outer-island elevation before riverbed / inland-sea excavation.
 * Useful for detecting true coastlines where rivers should dissolve into the sea.
 */
export function getUncarvedTerrainHeight(x: number, z: number): number {
  const radialDist = Math.hypot(x, z);
  const theta = Math.atan2(z, x);

  // Organic multi-harmonic coastline distortion creating bays, coves, and rocky capes
  const westShelfBoost = 3.2 * Math.exp(-Math.pow(Math.cos((theta - 0.05) * 0.5), 2) * 3.0);
  const rawInnerWarp =
    2.9 * Math.sin(theta * 3 + 0.72) +
    2.1 * Math.cos(theta * 5 - 1.15) +
    1.3 * Math.sin(theta * 7 + 1.9) +
    0.9 * pseudoNoise2D(x * 0.28, z * 0.28) +
    westShelfBoost;
  const innerCoastWarp = Math.max(-5.2, Math.min(3.6, rawInnerWarp));

  // Inner continent drops into the Four Seas channel across an irregular organic coastline
  const innerStart = 41.6 + innerCoastWarp;
  const innerEnd = 47.6 + innerCoastWarp * 0.78;
  const innerFalloff = Math.max(0, Math.min(1, 1 - Math.max(0, radialDist - innerStart) / (innerEnd - innerStart)));
  const innerLand = evaluatePeaks(x, z, INNER_CONTINENT_PEAKS) * innerFalloff;

  // Outer continents, archipelagos & lone seamounts beyond the Four Seas (no circular outer cutoff ring)
  const outerWarp =
    1.8 * Math.sin(theta * 4 - 0.8) +
    1.2 * Math.cos(theta * 7 + 1.4) +
    0.85 * pseudoNoise2D(x * 0.22, z * 0.22);
  const clampedOuterWarp = Math.max(-2.6, Math.min(2.8, outerWarp));
  const outerChannelMask = smoothstep(61.5 + clampedOuterWarp * 0.45, 66.5 + clampedOuterWarp * 0.45, radialDist);
  const shelfH = evaluatePeaks(x, z, OUTER_CONTINENT_SHELVES);
  const peakH = evaluatePeaks(x, z, OUTER_ISLAND_PEAKS);
  const outerLand = (shelfH * 0.42 + Math.max(shelfH, peakH) * 0.82) * outerChannelMask;

  const rawLand = Math.max(innerLand, outerLand);
  // Keep coastal noise active down to sea level for crinkled coves and tidal promontories
  const coastPresence = smoothstep(-2.4, 0.5, rawLand - 2.1);
  const mountainPresence = smoothstep(2.4, 8.2, rawLand);

  const detail = pseudoNoise2D(x, z) * (0.44 * coastPresence + 0.16 * mountainPresence);
  const crags = (ridgedNoise2D(x, z) - 0.36) * 1.45 * mountainPresence;

  let h = rawLand - 2.1 + detail + crags;
  if (h > 1.4) {
    h += Math.sin(h * 1.7) * 0.08;
  }
  return Math.max(-2.5, h);
}

/**
 * Deterministic elevation function shared across the 3D terrain mesh,
 * carved riverbeds, Shifting Sands desert trough, three inland sea basins, outer islands,
 * landmark placement, instanced groves, and unit tests.
 */
export function getTerrainHeight(x: number, z: number): number {
  const uncarved = getUncarvedTerrainHeight(x, z);
  let h = uncarved;

  // Carve inland seas, river valleys, and the Shifting Sands trough inside the Inner Continent
  const rSq = x * x + z * z;
  if (rSq < 51 * 51) {
    const inland = getInlandSeaInfluence(x, z);
    if (inland.carveDepth > 0) {
      h -= inland.carveDepth;
    }

    const river = getRiverCarveAndBank(x, z);
    if (river.carveDepth > 0) {
      const radial = Math.sqrt(rSq);
      const inlandFloor = !inland.insideBasin && uncarved > 0.35
        ? 0.18 * (1 - smoothstep(26, 40, radial))
        : -2.5;
      h = Math.max(inlandFloor, h - river.carveDepth);
    }

    const sands = getShiftingSandsInfluence(x, z);
    if (sands.carveDepth > 0) {
      const sandsFloor = uncarved > 0.35 ? 0.22 * (1 - smoothstep(32, 45, Math.sqrt(rSq))) : -2.5;
      h = Math.max(sandsFloor, h - sands.carveDepth);
    }
  }

  if (h < -2.5) {
    h = -2.5;
  }
  return h;
}

/**
 * Classical Qinglu Shanshui (Blue-and-Green Mineral Pigment) RGB values in [0, 1],
 * enriched with warm ochre riverbanks, Shifting Sands desert gold, and emerald-silt shorelines.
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

  // Blend natural sandy-silt banks, inland sea shores, and golden Shifting Sands desert corridor
  if (height >= -0.2 && x * x + z * z < 50 * 50) {
    const river = getRiverCarveAndBank(x, z);
    if (river.bankFactor > 0.04) {
      const bf = river.bankFactor * 0.58;
      const bankR = height < 2.2 ? 0.58 : 0.32;
      const bankG = height < 2.2 ? 0.5 : 0.44;
      const bankB = height < 2.2 ? 0.34 : 0.28;
      r = r * (1 - bf) + bankR * bf;
      g = g * (1 - bf) + bankG * bf;
      b = b * (1 - bf) + bankB * bf;
    }

    const inland = getInlandSeaInfluence(x, z);
    if (inland.shoreFactor > 0.05 && height < 1.6) {
      const sf = inland.shoreFactor * 0.48;
      r = r * (1 - sf) + 0.59 * sf;
      g = g * (1 - sf) + 0.52 * sf;
      b = b * (1 - sf) + 0.35 * sf;
    }

    const sands = getShiftingSandsInfluence(x, z);
    if (sands.sandFactor > 0.04) {
      const sf = Math.min(0.92, sands.sandFactor * 0.96);
      const duneRipple = Math.sin(x * 0.65 + z * 0.55) * 0.036;
      const sandR = 0.78 + duneRipple;
      const sandG = 0.62 + duneRipple * 0.8;
      const sandB = 0.34 + duneRipple * 0.4;
      r = r * (1 - sf) + sandR * sf;
      g = g * (1 - sf) + sandG * sf;
      b = b * (1 - sf) + sandB * sf;
    }
  }

  // Coastal wetland & reed-marsh mineral silt tint around coastal marshes
  if (height >= -0.25 && height < 2.6) {
    const marshZones: ReadonlyArray<readonly [number, number, number]> = [
      [7.0, -39.2, 8.2], // Great Marsh coastal lagoon
      [62.0, 34.0, 8.5], // Thunder Marsh wetland
      [-9.5, 39.8, 7.2], // Ba Snake southern coastal marsh
      [-38.0, -74.0, 8.0], // Xiangliu northern flood marsh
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
  position: [3, 152, 224],
  target: [0, 1.5, 4],
};

export function getRealmCameraPreset(realm: RealmId | 'all'): CameraViewPreset {
  switch (realm) {
    case 'central':
      return { position: [10, 30, 32], target: [0, 2.8, 1] };
    case 'west':
      return { position: [-16, 58, 54], target: [-60, 4.5, -4] };
    case 'south':
      return { position: [4, 60, 128], target: [0, 3.2, 58] };
    case 'east':
      return { position: [126, 60, 52], target: [60, 3.0, -2] };
    case 'north':
      return { position: [6, 60, -10], target: [-4, 4.4, -62] };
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
