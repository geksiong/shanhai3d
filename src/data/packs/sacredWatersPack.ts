import type { ShanHaiEntity } from '../../types/atlas';
import { RIVER_SPEC_BY_ID } from '../../world/hydrology';

/**
 * Expansion Pack: Sacred Waters & Four Seas (四海名川)
 * - 25 canonical rivers (11 Inner Continent + 13 Outer Wilderness carved & flowing rivers + Weak River cloud-sea)
 * - 3 carved Inland Seas & Marshes (Bohai Sea, Youze Jade Marsh, Great Marsh) inside the Inner Continent
 * - 4 clickable Four Seas medallions in the navigable strait encircling the Inner Continent
 * - 2 Outer Cosmic Horizons beyond the Four Seas (Great Abyss & Shifting Sands)
 */
export const SACRED_WATERS_ENTITIES: readonly ShanHaiEntity[] = [
  // ================= FLOWING CARVED 3D RIVERS & CLOUD-SEA (25) =================
  {
    id: 'yellow-river',
    catalogNumber: 'SHJ-WTR01',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['yellow-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['yellow-river'].colorHex,
      width: RIVER_SPEC_BY_ID['yellow-river'].width,
    },
    nameEn: 'Yellow River',
    nameZh: '河水',
    pinyin: 'Héshuǐ',
    category: 'water',
    realm: 'central',
    chapterZh: '西次三经 · 海内西经',
    chapterEn: 'Classic of the Western Mountains, III & Inner Western Sea',
    coordinates: { x: 12.4, z: -12.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#C8A352',
    omenOrNature: 'Northeastern Sacred Current Issuing from Mount Kunlun',
    summary:
      'The primordial He River rising from Mount Kunlun’s northeastern flank, passing through Youze Jade Marsh and winding eastward across the central plain through Bohai Gulf out into the Eastern Sea.',
    historicalDescription: [
      'In the cosmological hydrography of the Shan Hai Jing, the Yellow River (called simply He, "The River") originates from the northeastern corner of Mount Kunlun—the earthly capital of the Supreme Emperor—before collecting inside the inland salt marsh of Youze.',
      'Re-emerging eastward across the Central Plains into the Bohai Gulf and onward to the Eastern Sea, the He River defined ancient Chinese imperial geography, flood-control legends of Yu the Great, and the boundary between wilderness and settled bronze-age states.',
    ],
    originalChinese:
      '河水出焉，而南流东注于无达……河水出东北隅，以行其北，西南又入渤海，又出海外，即西而北，入禹所导积石山。',
    englishTranslation:
      'The Yellow River issues forth here, flowing southward and eastward... Issuing from the northeastern corner of Kunlun, the River courses north and turns again to empty into the Bohai Sea, threading onward into the Jishi Mountain channeled by Yu the Great.',
    appearanceOrGeography:
      'Ochre-gold flowing current carved through valleys from Kunlun via Youze Marsh into Bohai Gulf and the Eastern Sea.',
    culturalSignificance:
      'Mother river of Chinese civilization and central arterial waterway of the Shan Hai Jing cosmos.',
  },
  {
    id: 'red-river',
    catalogNumber: 'SHJ-WTR02',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['red-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['red-river'].colorHex,
      width: RIVER_SPEC_BY_ID['red-river'].width,
    },
    nameEn: 'Red River',
    nameZh: '赤水',
    pinyin: 'Chìshuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '西次三经 · 大荒南经',
    chapterEn: 'Classic of the Western Mountains, III & Great Wilderness: South',
    coordinates: { x: -17.6, z: 26.2 },
    monumentStyle: 'jade_altar',
    accentHex: '#B65B46',
    omenOrNature: 'Cinnabar-Tinted River Flowing Southeast from Kunlun',
    summary:
      'The vermilion-hued river issuing from Kunlun’s southeastern flank, winding through sculpted southwestern valleys to empty cleanly into the Southern Sea.',
    historicalDescription: [
      'One of the four great directional waters radiating from Mount Kunlun, the Red River (Chishui) takes its crimson name from the cinnabar sands and vermilion mineral clays washed down from the western highlands.',
      'Along its southern reaches in the Great Wilderness classics dwell legendary spirits, the drought goddess Nüba banished north of its banks, and ancient southern kingdoms trading in jade and sacred feathers.',
    ],
    originalChinese:
      '赤水出东南隅，以行其东北，西南流注南海厌火东。',
    englishTranslation:
      'The Red River issues from the southeastern corner of Kunlun, curving northeastward before descending south and west to empty into the Southern Sea east of the Land of Fire-Eaters.',
    appearanceOrGeography:
      'Warm cinnabar-mineral river flowing through carved southwestern gorges into the Southern Sea.',
    culturalSignificance:
      'Archetypal southern sacred stream associated with solar fire, cinnabar alchemy, and the myths of the Yellow Emperor.',
  },
  {
    id: 'black-river',
    catalogNumber: 'SHJ-WTR03',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['black-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['black-river'].colorHex,
      width: RIVER_SPEC_BY_ID['black-river'].width,
    },
    nameEn: 'Black River',
    nameZh: '黑水',
    pinyin: 'Hēishuǐ',
    category: 'water',
    realm: 'north',
    chapterZh: '海内经 · 大荒西经',
    chapterEn: 'Classic Within the Seas & Great Wilderness: West',
    coordinates: { x: -21.5, z: -27.2 },
    monumentStyle: 'jade_altar',
    accentHex: '#2F5568',
    omenOrNature: 'Deep Indigo-Ink River of the Western & Northern Frontier',
    summary:
      'The somber ink-dark river descending across the northern steppe and winding inland through the lowland desert valley east of Chaoyun and the Shifting Sands to empty into the southwestern sea.',
    historicalDescription: [
      'Mentioned across the Mountain, Sea, and Great Wilderness sections alike, the Black River (Heishui) flows past the northern wilderness and Kunlun’s western marches toward the plains of Guangdu—where all grains grow wild and phoenixes sing.',
      'Classical commentators debated whether Heishui corresponded to the Nujiang, Lancang, or Ruoshui, yet in myth it marks the solemn western riverine threshold separating mortal realms from the outer wilderness.',
    ],
    originalChinese:
      '西南黑水之间，有都广之野，后稷葬焉。爰有膏菽、膏稻、膏黍、膏稷，百谷自生，冬夏播琴。',
    englishTranslation:
      'Between the courses of the southwestern Black River lies the Plain of Duguang, where Hou Ji is buried. There grow rich beans, rice, millet, and panic-grass; the hundred grains spring up of themselves, and sowing and music continue through winter and summer.',
    appearanceOrGeography:
      'Deep slate-indigo river sweeping across the northern steppe and inland western valley east of Shifting Sands to the southwestern shoreline.',
    culturalSignificance:
      'Waterway of the northern-western threshold and guardian boundary of the paradisiacal Duguang Plain.',
  },
  {
    id: 'weak-river',
    catalogNumber: 'SHJ-WTR04',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['weak-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['weak-river'].colorHex,
      width: RIVER_SPEC_BY_ID['weak-river'].width,
    },
    nameEn: 'Weak River',
    nameZh: '弱水',
    pinyin: 'Ruòshuǐ',
    category: 'water',
    realm: 'west',
    chapterZh: '大荒西经 · 海内西经',
    chapterEn: 'Classic of the Great Wilderness: West',
    coordinates: { x: -34.2, z: -4.2 },
    monumentStyle: 'jade_altar',
    accentHex: '#8CC4BC',
    omenOrNature: 'Unbuoyant Sea of Clouds Encircling Mount Kunlun’s Summit',
    summary:
      'The ethereal western mist and sea of clouds wreathed around Mount Kunlun’s upper crown—so weightless that not even a feather can remain buoyed within its drifting vapor.',
    historicalDescription: [
      'Encircling the upper precipices and abyssal rim of Mount Kunlun alongside the Mountain of Flames, the Weak River (Ruoshui) behaves more like a luminous sea of unbuoyant clouds and vapor than an ordinary lowland stream. Early commentaries explain that its ethereal current lacks the density to bear even a single floating plume—ensuring only winged immortals and spirits may traverse Kunlun’s crown.',
      'Because of this vivid motif, "three thousand li of Weak Water" entered Chinese poetry as an enduring metaphor for an impassable heavenly threshold.',
    ],
    originalChinese:
      '西海之南，流沙之滨，赤水之后，黑水之前，有大山，名曰昆仑之丘……其下有弱水之渊环之，其外有炎火之山，投物辄然。',
    englishTranslation:
      'South of the Western Sea, along the shore of the Shifting Sands, behind the Red River and before the Black River, rises the great Mount Kunlun. Around it swirls the abyss of the Weak River, and beyond stands the Mountain of Blazing Fire where anything cast bursts at once into flame.',
    appearanceOrGeography:
      'Pale celadon-jade sea of drifting mist and clouds encircling the upper ridges of Mount Kunlun.',
    culturalSignificance:
      'Canonical supernatural cloud-threshold protecting the western paradise of Kunlun and Xiwangmu.',
  },

  // ================= FOUR SEAS CHANNEL (4 — separating Inner Continent from Outer Lands) =================
  {
    id: 'eastern-sea',
    catalogNumber: 'SHJ-WTR05',
    packId: 'sacred-waters',
    placementMode: 'sea',
    nameEn: 'Eastern Sea',
    nameZh: '东海',
    pinyin: 'Dōnghǎi',
    category: 'water',
    realm: 'east',
    chapterZh: '海外东经 · 大荒东经',
    chapterEn: 'Classic of Regions Beyond the Eastern Sea',
    coordinates: { x: 71, z: 2 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#2C6A73',
    omenOrNature: 'Solar Horizon Separating Inner Peaks from Immortal Isles',
    summary:
      'The vast eastern sea channel dividing the Inner Continent from the overseas archipelago of Fusang, Penglai, Country of Gentlemen, and Mount Liubo.',
    historicalDescription: [
      'In the Four Seas (Si Hai) worldview of the Shan Hai Jing, the Eastern Sea marks the cradle of dawn, wood, and spring renewal. Beyond its waters rise the overseas islands where the ten suns bathe and virtuous kingdoms dwell.',
      'Presided over by the sea deity Yuhao—human-faced with the body of a bird and yellow serpents at his ears—the Eastern Sea inspired centuries of maritime lore and Han imperial expeditions.',
    ],
    originalChinese:
      '东海之渚中，有神，人面鸟身，珥两黄蛇，践两黄蛇，名曰禺𧈢。黄帝生禺𧈢，禺𧈢生禺京，禺京处北海，禺𧈢处东海，是为海神。',
    englishTranslation:
      'Upon an islet in the Eastern Sea dwells a deity with a human face and bird’s body, wearing two yellow serpents at his ears and treading upon two yellow serpents; his name is Yuhao. Yuhao presides over the Eastern Sea while Yujing presides over the Northern Sea—these are the gods of the seas.',
    appearanceOrGeography:
      'Shimmering malachite-turquoise strait separating the eastern mainland from the outer immortal archipelagos.',
    culturalSignificance:
      'Eastern cosmological frontier of solar birth, immortal archipelagos, and sea-god worship.',
  },
  {
    id: 'southern-sea',
    catalogNumber: 'SHJ-WTR06',
    packId: 'sacred-waters',
    placementMode: 'sea',
    nameEn: 'Southern Sea',
    nameZh: '南海',
    pinyin: 'Nánhǎi',
    category: 'water',
    realm: 'south',
    chapterZh: '海外南经 · 大荒南经',
    chapterEn: 'Classic of Regions Beyond the Southern Sea',
    coordinates: { x: 2, z: 71 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#2F6F63',
    omenOrNature: 'Warm Maritime Channel Before Feathered Kingdoms & Fire Deities',
    summary:
      'The radiant southern sea receiving the Red River and separating Mount Qingqiu from the overseas Land of Feathered Folk and Zhurong’s southern domain.',
    historicalDescription: [
      'Stretching south beneath the Cinnabar Cavern peaks and emerald Qingqiu hills, the Southern Sea (Nanhai) divides the Inner Southern Mountains from the exotic winged peoples and fire-deity realms lying beyond the sea.',
      'Ruled by the sea spirit Buting Huyu, it represents the quadrant of summer heat, vivid mineral pigments, and overseas wonder in Han-dynasty cartography.',
    ],
    originalChinese:
      '南海之渚中，有神，人面，珥两青蛇，践两赤蛇，曰不廷胡余。',
    englishTranslation:
      'Upon an islet amidst the Southern Sea dwells a spirit with a human face, wearing two azure serpents at his ears and treading upon two crimson serpents; he is called Buting Huyu.',
    appearanceOrGeography:
      'Warm jade-green ocean channel lying between Mount Qingqiu and the overseas southern islands.',
    culturalSignificance:
      'Southern quadrant of the Four Seas framework linked to warmth, immortality, and coastal wonder.',
  },
  {
    id: 'western-sea',
    catalogNumber: 'SHJ-WTR07',
    packId: 'sacred-waters',
    placementMode: 'sea',
    nameEn: 'Western Sea',
    nameZh: '西海',
    pinyin: 'Xīhǎi',
    category: 'water',
    realm: 'west',
    chapterZh: '海外西经 · 大荒西经',
    chapterEn: 'Classic of Regions Beyond the Western Sea',
    coordinates: { x: -78, z: 2 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#35546A',
    omenOrNature: 'Twilight Channel Between Kunlun & Mount Buzhou',
    summary:
      'The western sea receiving the Weak River, separating the inner massif of Mount Kunlun from the overseas wilderness peaks of Mount Buzhou and Xing Tian.',
    historicalDescription: [
      'To ancient compilers of the Shan Hai Jing, the Western Sea (Xihai) completed the symmetric ring of waters encircling the habitable inner continent, separating Mount Kunlun from the far Overseas West and Great Wilderness.',
      'Its guardian spirit Yanzi, with human visage and avian torso adorned in azure serpents, watches over the western channel where heaven meets water.',
    ],
    originalChinese:
      '西海之渚中，有神，人面鸟身，珥两青蛇，践两赤蛇，名曰弇兹。',
    englishTranslation:
      'Upon an islet amidst the Western Sea dwells a deity with a human face and bird’s body, wearing two azure serpents at his ears and treading upon two crimson serpents; his name is Yanzi.',
    appearanceOrGeography:
      'Deep azurite-slate sea channel dividing Kunlun’s western shore from the outer cliffs of Mount Buzhou and Xing Tian.',
    culturalSignificance:
      'Western boundary of classical Chinese cosmology associated with dusk, metal, and the western paradise.',
  },
  {
    id: 'northern-sea',
    catalogNumber: 'SHJ-WTR08',
    packId: 'sacred-waters',
    placementMode: 'sea',
    nameEn: 'Northern Sea',
    nameZh: '北海',
    pinyin: 'Běihǎi',
    category: 'water',
    realm: 'north',
    chapterZh: '海外北经 · 大荒北经',
    chapterEn: 'Classic of Regions Beyond the Northern Sea',
    coordinates: { x: -2, z: -71 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#243B4A',
    omenOrNature: 'Frigid Polar Strait Before Mount Youdu & Xiangliu',
    summary:
      'The shadowed northern ocean separating Mount Zhong from the outer polar islands of Mount Youdu and Xiangliu, ruled by the wind-and-sea deity Yuqiang.',
    historicalDescription: [
      'At the northern rim of the Inner Continent spreads the Northern Sea (Beihai), a frigid polar strait beyond which lie the shadowy northern islands of Mount Youdu and the flooded wilderness of Xiangliu.',
      'Guarded by the sea god Yuqiang—whose movements stir the great northern gales—it also echoes the vast dark northern ocean (Bei Ming) celebrated in the opening chapter of the Zhuangzi.',
    ],
    originalChinese:
      '北方禺强，人面鸟身，珥两青蛇，践两青蛇。北海之渚中，有神，人面鸟身，珥两青蛇，践两赤蛇，名曰禺彊。',
    englishTranslation:
      'In the North dwells Yuqiang, with a human face and bird’s body, wearing two azure serpents at his ears and treading upon two azure serpents. Upon an islet of the Northern Sea stands this sea spirit Yuqiang.',
    appearanceOrGeography:
      'Deep indigo-azurite polar sea channel separating Mount Zhong from outer Mount Youdu.',
    culturalSignificance:
      'Northern oceanic threshold of winter, polar winds, and primordial dark-water cosmology.',
  },

  // ================= OUTER HORIZONS BEYOND THE FOUR SEAS (2) =================
  {
    id: 'great-abyss',
    catalogNumber: 'SHJ-WTR09',
    packId: 'sacred-waters',
    placementMode: 'sea',
    nameEn: 'Great Abyss',
    nameZh: '大壑',
    pinyin: 'Dàhè',
    category: 'water',
    realm: 'east',
    chapterZh: '大荒东经',
    chapterEn: 'Classic of the Great Wilderness: East',
    coordinates: { x: 140.3, z: -51.7 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#1F4B58',
    omenOrNature: 'Bottomless Eastern Trench & Realm of Shaohao',
    summary:
      'The fathomless chasm far beyond the Eastern Sea and its outer islands where the waters of all under heaven drain without overflowing, serving as the celestial kingdom of Shaohao.',
    historicalDescription: [
      'Beyond the outermost islands of the Eastern Sea yawns the Great Abyss (Dahe, later called Guixu in the Liezi), a bottomless cosmic basin into which the rivers and oceans endlessly pour while keeping the world’s sea level in equilibrium.',
      'The Shan Hai Jing names this wondrous eastern chasm the kingdom of the ancient sovereign Shaohao, where the young Emperor Zhuanxu was raised and discarded his jade lute and zither.',
    ],
    originalChinese:
      '东海之外大壑，少昊之国。少昊孺帝颛顼于此，弃其琴瑟。',
    englishTranslation:
      'Beyond the Eastern Sea lies the Great Abyss, the realm of Shaohao. Here Shaohao nurtured the young Emperor Zhuanxu, who left behind his zither and lute.',
    appearanceOrGeography:
      'Deep obsidian-teal oceanic basin in the far northeastern horizon beyond Mount Liubo and Penglai.',
    culturalSignificance:
      'Mythological explanation for oceanic equilibrium and cradle of eastern sovereign-bird lineages.',
  },
  {
    id: 'shifting-sands',
    catalogNumber: 'SHJ-WTR10',
    packId: 'sacred-waters',
    placementMode: 'sea',
    nameEn: 'Shifting Sands',
    nameZh: '流沙',
    pinyin: 'Liúshā',
    category: 'water',
    realm: 'west',
    chapterZh: '海内西经 · 大荒西经',
    chapterEn: 'Classic Within the Western Sea & Great Wilderness: West',
    coordinates: { x: -48.8, z: 30.2 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#B68A45',
    omenOrNature: 'Sweeping Golden Desert Stream Issuing from Mount Zhong',
    summary:
      'A vast, sweeping desert river of golden dunes issuing from Mount Zhong, curving westward and southward past Mount Kunlun before pouring into the southwestern sea.',
    historicalDescription: [
      'In archaic Chinese geography, the Shifting Sands (Liusha)—reflecting real memory of the Taklamakan and Badain Jaran deserts—were conceived as a vast flowing sea and desert stream of moving sand.',
      'The Shan Hai Jing traces Liusha directly from Mount Zhong in the north, sweeping broadly westward and turning south past Kunlun into the southwestern sea near the Black River.',
    ],
    originalChinese:
      '流沙出钟山，西行又南行昆仑之虚，西南入海，黑水之山。',
    englishTranslation:
      'The Shifting Sands issue from Mount Zhong, sweep westward and then southward past the Mound of Kunlun, and flow southwest into the sea near the Mountain of the Black River.',
    appearanceOrGeography:
      'Broad, sweeping golden-ochre desert dune stream curving from Mount Zhong past Kunlun’s western marches into the southwestern coastal sea.',
    culturalSignificance:
      'Iconic western desert frontier of Chinese antiquity, later immortalized in Journey to the West.',
  },

  // ================= INLAND SEAS & MARSHES INSIDE THE CONTINENT (3) =================
  {
    id: 'bohai-sea',
    catalogNumber: 'SHJ-WTR11',
    packId: 'sacred-waters',
    placementMode: 'sea',
    nameEn: 'Bohai Inland Sea',
    nameZh: '渤海',
    pinyin: 'Bóhǎi',
    category: 'water',
    realm: 'east',
    chapterZh: '海内西经 · 南次三经',
    chapterEn: 'Classic Within the Western Sea & Southern Mountains',
    coordinates: { x: 29, z: -7 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#2B6870',
    omenOrNature: 'Sheltered Eastern Inner Sea Receiving the Yellow River',
    summary:
      'The classical inland sea-gulf nestled inside the eastern coastal peninsulas where the Yellow River empties after coursing across the central highlands.',
    historicalDescription: [
      'Repeatedly cited across both the Mountain Classics and Inner Sea Classics, the Bohai (literally the "Swelling Inland Sea") was ancient China’s archetypal enclosed sea—sheltered by eastern headlands yet opening toward the outer Eastern Sea.',
      'In the Shan Hai Jing, major sacred currents including the Yellow River and southern rivers pour into its turquoise waters, linking the interior mountain ranges directly to the mythic maritime world.',
    ],
    originalChinese:
      '河水出东北隅，以行其北，西南又入渤海……丹水出焉，而南流注于渤海。',
    englishTranslation:
      'The Yellow River issues from the northeastern corner of Kunlun, courses north, and turns to enter the Bohai Inland Sea... The Cinnabar River also flows out to empty into the Bohai.',
    appearanceOrGeography:
      'Sheltered malachite-turquoise inland basin cradled by eastern mountain promontories at the mouth of the Yellow River.',
    culturalSignificance:
      'Primary inland sea of classical Chinese geography bridging continental rivers and the Four Seas.',
  },
  {
    id: 'youze-marsh',
    catalogNumber: 'SHJ-WTR12',
    packId: 'sacred-waters',
    placementMode: 'sea',
    nameEn: 'Youze — Jade Salt Lake',
    nameZh: '泑泽',
    pinyin: 'Yǒuzé',
    category: 'water',
    realm: 'west',
    chapterZh: '西次三经 · 不周之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -18.2, z: -13.2 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#3A746E',
    omenOrNature: 'Subterranean-Fed Desert Salt Lake East of Mount Kunlun',
    summary:
      'The shimmering inland salt lake east of Mount Kunlun where the primordial Yellow River gathers, swirls beneath the mountains, and surges onward toward the Central Plains.',
    historicalDescription: [
      'Known historically as the mythological counterpart of Lop Nur in the Tarim Basin, Youze ("Dark-Glinting Salt Lake") holds a pivotal place in the Classic of the Western Mountains: the Yellow River pours from Kunlun into Youze’s depths, where its waters flow underground before bursting forth again toward the east.',
      'Classical Han geographers marveled that its waters neither overflowed in summer flood nor ran dry in winter drought, treating Youze as the hidden hydrological heart of the western interior.',
    ],
    originalChinese:
      '又西北三百七十里，曰不周之山……东望泑泽，河水所潜也，其源浑浑泡泡。',
    englishTranslation:
      'Three hundred and seventy li farther northwest rises Mount Buzhou... Gazing eastward lies Youze Lake, where the Yellow River sinks beneath the earth, its wellsprings surging and bubbling endlessly.',
    appearanceOrGeography:
      'High-basin turquoise-jade inland salt lake nestled in the valley between Mount Kunlun, Xiwangmu’s Jade Mountain, and Mount Zhong.',
    culturalSignificance:
      'Famous ancient inland sea linking Kunlun’s sacred springs to the historical Silk Road mystery of Lop Nur.',
  },
  {
    id: 'great-marsh',
    catalogNumber: 'SHJ-WTR13',
    packId: 'sacred-waters',
    placementMode: 'sea',
    nameEn: 'Great Marsh',
    nameZh: '大泽',
    pinyin: 'Dàzé',
    category: 'water',
    realm: 'north',
    chapterZh: '海外北经 · 大荒北经',
    chapterEn: 'Classic Beyond the Northern Sea & Great Wilderness: North',
    coordinates: { x: 7.0, z: -39.2 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#2C5C68',
    omenOrNature: 'Thousand-Li Coastal Marsh Lagoon of the Northern Shore',
    summary:
      'The vast northern coastal marshland spanning a thousand li along the Northern Sea shore—the final destination sought by the thirsty giant Kua Fu and the great moulting grounds of migratory waterbirds.',
    historicalDescription: [
      'When Kua Fu raced the sun and drank dry both the Yellow and Wei Rivers, he turned north toward this immense coastal marsh—called simply Daze ("Great Marsh") or Hanhai—though he perished upon the road before reaching its cool shores.',
      'The Great Wilderness Northern Classic adds a striking natural-history detail: measuring a thousand li across, the Great Marsh is where flocks of northern birds gather along the coast each season to shed and renew their plumage.',
    ],
    originalChinese:
      '河、渭不足，北饮大泽。未至，道渴而死……又有大泽方千里，群鸟所解。',
    englishTranslation:
      'Finding the Yellow and Wei Rivers insufficient, he turned north to drink from the Great Marsh, yet perished of thirst upon the road... There is also a Great Marsh a thousand li square, where all the flocks of birds gather to molt.',
    appearanceOrGeography:
      'Broad indigo-teal coastal marsh lagoon set along the northern shoreline east of Mount Qiaoming.',
    culturalSignificance:
      'Iconic northern coastal marsh of the Kua Fu myth and classical Chinese accounts of migratory wetlands.',
  },

  // ================= INNER CONTINENT TRIBUTARY & CLASSIC RIVERS (8) =================
  {
    id: 'yi-luo-river',
    catalogNumber: 'SHJ-WTR14',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['yi-luo-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['yi-luo-river'].colorHex,
      width: RIVER_SPEC_BY_ID['yi-luo-river'].width,
    },
    nameEn: 'Yi & Luo Rivers',
    nameZh: '伊洛之水',
    pinyin: 'Yī-Luò zhī Shuǐ',
    category: 'water',
    realm: 'central',
    chapterZh: '中次六经 · 中次二经',
    chapterEn: 'Classic of the Central Mountains, VI & II',
    coordinates: { x: 6.2, z: 5.4 },
    monumentStyle: 'jade_altar',
    accentHex: '#4E8285',
    omenOrNature: 'Twin Arterial Streams South of Mount Pingfeng',
    summary:
      'The intertwined Yi and Luo Rivers winding eastward through the Central Plains south of Mount Pingfeng and Jiaochong, past Mount Huo, Hua She, and Ming She toward the Bohai Gulf.',
    historicalDescription: [
      'In the Classic of the Central Mountains, Mount Pingfeng gazes directly southward upon the twin valleys of the Yi and Luo Rivers, the historic cradle of early Xia and Zhou royal capitals.',
      'Carving across the central basin between forested foothills and bronze-age mythic peaks, the Yi-Luo system binds the heartland’s mountains to the eastern inner gulf.',
    ],
    originalChinese:
      '平逢之山，无草木，多沙石，南望伊洛，东望谷城之山。有神焉，其状如人而二首，名曰骄虫。',
    englishTranslation:
      'Upon Mount Pingfeng, bare of grass and rich in sand and stone, one gazes southward to the Yi and Luo Rivers and eastward to Mount Gucheng. Here dwells a two-headed deity named Jiaochong.',
    appearanceOrGeography:
      'Clear jade-teal twin streams meandering eastward through central alluvial valleys toward Bohai Sea.',
    culturalSignificance:
      'Sacred heartland rivers of the Heluo cultural sphere and central benchmark of Mount Pingfeng.',
  },
  {
    id: 'hu-water',
    catalogNumber: 'SHJ-WTR15',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['hu-water'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['hu-water'].colorHex,
      width: RIVER_SPEC_BY_ID['hu-water'].width,
    },
    nameEn: 'Hu Water',
    nameZh: '湖水',
    pinyin: 'Húshuǐ',
    category: 'water',
    realm: 'central',
    chapterZh: '中次六经 · 夸父之山',
    chapterEn: 'Classic of the Central Mountains, VI (Mount Kua Fu)',
    coordinates: { x: -7.6, z: -12.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#5D8E7A',
    omenOrNature: 'Northern Tributary Issuing from Peach Blossom Grove',
    summary:
      'A clear mineral stream springing north of Kua Fu’s Denglin Peach Grove and flowing straight northward across the central pass to join the Yellow River.',
    historicalDescription: [
      'The Classic of the Central Mountains traces the Hu Water directly to the enchanted Peach Blossom Forest (Taolin) north of Mount Kua Fu, where Kua Fu’s discarded staff sprouted into a vast flowering grove.',
      'Flowing northward into the Yellow River, its pebble beds yield jade-hued stones used to carve ritual chimes.',
    ],
    originalChinese:
      '又西九十里，曰夸父之山……其北有林焉，名曰桃林，是广员三百里，其中多马。湖水出焉，而北流注于河，其中多珚玉。',
    englishTranslation:
      'Ninety li farther west rises Mount Kua Fu... To its north spreads a forest called the Peach Grove, three hundred li across and teeming with wild horses. From it issues the Hu Water, flowing north into the Yellow River.',
    appearanceOrGeography:
      'Luminous moss-jade tributary flowing north from Taolin Grove into the Yellow River.',
    culturalSignificance:
      'Canonical riverine witness to the transformation of Kua Fu’s staff into the Peach Forest.',
  },
  {
    id: 'ying-river',
    catalogNumber: 'SHJ-WTR16',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['ying-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['ying-river'].colorHex,
      width: RIVER_SPEC_BY_ID['ying-river'].width,
    },
    nameEn: 'Ying River',
    nameZh: '英水',
    pinyin: 'Yīngshuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '南山经 · 青丘之山',
    chapterEn: 'Classic of the Southern Mountains (Mount Qingqiu)',
    coordinates: { x: 1.2, z: 42.2 },
    monumentStyle: 'jade_altar',
    accentHex: '#3B7B74',
    omenOrNature: 'Emerald Stream Issuing from Mount Qingqiu',
    summary:
      'The verdant southern stream springing from the slopes of Mount Qingqiu—domain of the Nine-Tailed Fox—and winding past the Chiru’s coastal waters into the Southern Sea.',
    historicalDescription: [
      'Originating amidst the jade-and-cinnabar foothills of Mount Qingqiu in the Classic of the Southern Mountains, the Ying River pours southward into the marshy Jiyi Lagoon inhabited by the human-faced Chiru fish.',
      'According to the text, consuming the fish of its estuary protects travelers from scabies and pestilence.',
    ],
    originalChinese:
      '又东三百里，曰青丘之山，其阳多玉，其阴多青雘……英水出焉，南流注于即翼之泽。其中多赤鱬，其状如鱼而人面。',
    englishTranslation:
      'Three hundred li farther east rises Mount Qingqiu... From its slopes issues the Ying River, flowing south into the Jiyi Marsh, home to the Chiru fish with a human face.',
    appearanceOrGeography:
      'Deep malachite-teal stream descending Mount Qingqiu to the southern coastal lagoons.',
    culturalSignificance:
      'Lifeblood waterway of Mount Qingqiu linking the Nine-Tailed Fox’s homeland to the Southern Sea.',
  },
  {
    id: 'cinnabar-river',
    catalogNumber: 'SHJ-WTR17',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['cinnabar-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['cinnabar-river'].colorHex,
      width: RIVER_SPEC_BY_ID['cinnabar-river'].width,
    },
    nameEn: 'Cinnabar River',
    nameZh: '丹水',
    pinyin: 'Dānshuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '南次三经 · 丹穴之山',
    chapterEn: 'Classic of the Southern Mountains, III (Mount Danxue)',
    coordinates: { x: 20.0, z: 35.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#B65848',
    omenOrNature: 'Vermilion Stream Flowing from the Cinnabar Cavern',
    summary:
      'A mineral-rich crimson river issuing from Mount Danxue—birthplace of the Fenghuang—and descending south into the coastal bay.',
    historicalDescription: [
      'Sweeping down from the Cinnabar Cavern peaks where the Fenghuang sings of peace under heaven, the Cinnabar River (Danshui) carries bright vermilion sands and radiant water-jade along its southeastern gorge.',
      'Ancient commentators noted its bright mineral coloration and link to alchemical cinnabar veins.',
    ],
    originalChinese:
      '又东五百里，曰丹穴之山，其上多金玉。丹水出焉，而南流注于渤海。有鸟焉，其状如鸡，五采而文，名曰凤凰。',
    englishTranslation:
      'Five hundred li farther east rises Mount Danxue, rich in gold and jade. From it issues the Cinnabar River, flowing south to the sea; there dwells the five-colored bird called Fenghuang.',
    appearanceOrGeography:
      'Brick-vermilion stream curving down the southeastern ridges of Mount Danxue to the shore.',
    culturalSignificance:
      'Sacred watercourse of Mount Danxue and the Fenghuang omen tradition.',
  },
  {
    id: 'guai-river',
    catalogNumber: 'SHJ-WTR18',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['guai-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['guai-river'].colorHex,
      width: RIVER_SPEC_BY_ID['guai-river'].width,
    },
    nameEn: 'Guai River',
    nameZh: '怪水',
    pinyin: 'Guàishuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '南次二经 · 杻阳之山',
    chapterEn: 'Classic of the Southern Mountains, II (Mount Niuyang)',
    coordinates: { x: 16.2, z: 37.8 },
    monumentStyle: 'jade_altar',
    accentHex: '#3E7A82',
    omenOrNature: 'Eastern-Flowing Stream of the Xuan Gui Tortoises',
    summary:
      'The strange eastern river issuing from Mount Niuyang—haunt of the four-eared Lu Shu horse—and flowing east to coastal waters teeming with bird-headed Xuan Gui tortoises.',
    historicalDescription: [
      'Described in the Second Guide through the Southern Mountains, the Guai ("Marvelous") River springs from red-gold slopes on Mount Niuyang and turns eastward toward the coastal bay.',
      'Wearing a shell of the Xuan Gui tortoise harvested from its waters was said to preserve hearing and ward off blisters on long journeys.',
    ],
    originalChinese:
      '杻阳之山，其阳多赤金，其阴多白金……怪水出焉，而东流注于宪翼之水。其中多玄龟，其状如龟而鸟首虺尾。',
    englishTranslation:
      'Mount Niuyang yields red gold on its sunny face and silver on its shaded slope... From it issues the Guai River, flowing east into Xianyi Water, where many Xuan Gui tortoises dwell.',
    appearanceOrGeography:
      'Slate-turquoise river coursing east past southern headlands toward the coastal bay.',
    culturalSignificance:
      'Southern mountain stream housing the bird-headed Xuan Gui tortoise.',
  },
  {
    id: 'huan-river',
    catalogNumber: 'SHJ-WTR19',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['huan-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['huan-river'].colorHex,
      width: RIVER_SPEC_BY_ID['huan-river'].width,
    },
    nameEn: 'Huan River',
    nameZh: '环水',
    pinyin: 'Huánshuǐ',
    category: 'water',
    realm: 'east',
    chapterZh: '东山经 · 泰山',
    chapterEn: 'Classic of the Eastern Mountains (Mount Taishan)',
    coordinates: { x: 41.5, z: 15.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#4B8B8A',
    omenOrNature: 'Water-Jade Current Descending Eastern Mount Taishan',
    summary:
      'A sparkling eastern mountain stream rising from Mount Taishan in the Eastern Mountains and winding down rocky slopes straight into the Eastern Sea.',
    historicalDescription: [
      'In the Classic of the Eastern Mountains, Mount Taishan—patrolled by the water-summoning Dangkang boar—gives birth to the clear Huan River, whose riverbed glitters with crystalline water-jade (shuiyu).',
      'Descending steeply from the eastern massif toward the Eastern Sea, it anchors the inner eastern seaboard.',
    ],
    originalChinese:
      '又南三百里，曰泰山，其上多玉，其下多金……环水出焉，东流注于河，其中多水玉。',
    englishTranslation:
      'Three hundred li farther south rises Mount Taishan, rich in jade above and gold below... The Huan River issues here and flows eastward, abounding in crystalline water-jade.',
    appearanceOrGeography:
      'Crisp celadon-teal stream rushing southeast off Mount Taishan into the Eastern Sea.',
    culturalSignificance:
      'Eastern mountain stream celebrated for translucent quartz and water-jade.',
  },
  {
    id: 'qiao-river',
    catalogNumber: 'SHJ-WTR20',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['qiao-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['qiao-river'].colorHex,
      width: RIVER_SPEC_BY_ID['qiao-river'].width,
    },
    nameEn: 'Qiao River',
    nameZh: '谯水',
    pinyin: 'Qiáoshuǐ',
    category: 'water',
    realm: 'north',
    chapterZh: '北山经 · 谯明之山',
    chapterEn: 'Classic of the Northern Mountains (Mount Qiaoming)',
    coordinates: { x: -18.8, z: -42.2 },
    monumentStyle: 'jade_altar',
    accentHex: '#376278',
    omenOrNature: 'Western-Flowing Stream of Mount Qiaoming',
    summary:
      'The cold northern stream issuing from Mount Qiaoming—habitat of the fire-warding Menghuai—and winding westward along the rocky northern rim into the Northern Sea.',
    historicalDescription: [
      'Recorded in the Classic of the Northern Mountains, Mount Qiaoming sends the Qiao River coursing westward toward the sea, teeming with He Luo fish that bark like hounds and have one head shared by ten bodies.',
      'Its rocky northern gorge frames the approach to the Great Marsh.',
    ],
    originalChinese:
      '又北三百五十里，曰谯明之山。谯水出焉，西流注于河。其中多何罗之鱼，一首而十身，其音如吠犬。',
    englishTranslation:
      'Three hundred and fifty li farther north rises Mount Qiaoming. From it issues the Qiao River, flowing west; therein live many He Luo fish with one head and ten bodies, sounding like barking hounds.',
    appearanceOrGeography:
      'Cool steel-blue northern gorge stream flowing west from Mount Qiaoming to the shore.',
    culturalSignificance:
      'Northern frontier stream famous for the multi-bodied He Luo fish.',
  },
  {
    id: 'guan-river',
    catalogNumber: 'SHJ-WTR21',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['guan-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['guan-river'].colorHex,
      width: RIVER_SPEC_BY_ID['guan-river'].width,
    },
    nameEn: 'Guan River',
    nameZh: '观水',
    pinyin: 'Guānshuǐ',
    category: 'water',
    realm: 'west',
    chapterZh: '西山经 · 泰器之山',
    chapterEn: 'Classic of the Western Mountains (Mount Taiqi)',
    coordinates: { x: -48.4, z: -13.1 },
    monumentStyle: 'jade_altar',
    accentHex: '#4E7D86',
    omenOrNature: 'Desert-Crossing Stream of the Flying Wenyao Fish',
    summary:
      'The western mountain current springing from Mount Taiqi and carving directly westward across the golden Shifting Sands into the Western Sea.',
    historicalDescription: [
      'The Classic of the Western Mountains names the Guan ("Gazing") River as the stream that breaks westward out of Mount Taiqi—home of the soaring white-headed Wenyao flying fish—straight through the Shifting Sands.',
      'Its appearance of luminous flying fish gliding at night was hailed as a sign of a bumper harvest throughout the realm.',
    ],
    originalChinese:
      '又西百八十里，曰泰器之山，观水出焉，西流注于流沙。是多文鳐鱼，状如鲤鱼，鱼身而鸟翼，苍文而白首赤喙，常行西海，游于东海，以夜飞。',
    englishTranslation:
      'One hundred and eighty li farther west rises Mount Taiqi, whence issues the Guan River, flowing west into the Shifting Sands. It abounds in Wenyao fish with bird wings that fly by night between the Western and Eastern Seas.',
    appearanceOrGeography:
      'Cerulean-slate stream cutting through western desert sands from Mount Taiqi to the Western Sea.',
    culturalSignificance:
      'Iconic bridge between inner western peaks, the Shifting Sands, and the Western Sea.',
  },

  // ================= OUTER WILDERNESS RIVERS (13) =================
  {
    id: 'great-river',
    catalogNumber: 'SHJ-WTR22',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['great-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['great-river'].colorHex,
      width: RIVER_SPEC_BY_ID['great-river'].width,
    },
    nameEn: 'Great River',
    nameZh: '江水',
    pinyin: 'Jiāngshuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '中次九经 · 海内东经 · 大荒南经',
    chapterEn: 'Classic Within the Eastern Sea & Great Wilderness: South',
    coordinates: { x: -29.5, z: 112.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#33757D',
    omenOrNature: 'Mighty Southern Wilderness River Rising at Mount Min',
    summary:
      'The majestic Great River (Changjiang) springing from Mount Min in the outer southern highlands and sweeping northward past Mount Dongting and Emperor Shun’s grove to enter the Southern Sea.',
    historicalDescription: [
      'Paired with the Yellow River as the twin pillars of classical Chinese hydrography, the Great River (Jiang) bursts from Mount Min (Wenshan) in the outer southern lands, gathering tributary waters past Mount Dongting and Cangwu.',
      'Across both the Inner Sea East Classic and Great Wilderness South Classic, its broad jade current waters Duguang’s wild grain plains and divides ancient southern kingdoms.',
    ],
    originalChinese:
      '又东北三百里，曰岷山，江水出焉，东北流注于海，其中多良龟，多鼋……大江出汶山，北江出曼山，南江出高山。',
    englishTranslation:
      'Three hundred li farther northeast rises Mount Min, whence issues the Great River, flowing northeast to empty into the sea, abounding in fine tortoises and great softshell turtles.',
    appearanceOrGeography:
      'Broad cerulean-jade river pouring north off Mount Min through outer southern canyons past Mount Dongting into the Southern Sea.',
    culturalSignificance:
      'Sovereign river of southern Chinese myth and counterpart to the northern Yellow River.',
  },
  {
    id: 'xiang-river',
    catalogNumber: 'SHJ-WTR23',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['xiang-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['xiang-river'].colorHex,
      width: RIVER_SPEC_BY_ID['xiang-river'].width,
    },
    nameEn: 'Xiang River',
    nameZh: '湘水',
    pinyin: 'Xiāngshuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '海内东经 · 中次十二经 · 海外南经',
    chapterEn: 'Classic Within the Eastern Sea & Central Mountains, XII',
    coordinates: { x: -25.5, z: 98.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#3D8882',
    omenOrNature: 'Sacred River of the Two Xiang Goddesses & Mount Cangwu',
    summary:
      'The misty jade river curving north of Mount Cangwu and the Si Rhino, flowing northwest past Mount Dongting—domain of the Xiang River Goddesses—into the Southern Sea.',
    historicalDescription: [
      'Running north of Mount Cangwu where Emperor Shun was laid to rest and south of the Xiang Goddesses’ island peak at Dongting, the Xiang River occupies the emotional heart of Chu poetry and Shan Hai Jing lore.',
      'Whenever the two daughters of Emperor Yao played and wandered along the Xiao-Xiang confluence, storms of wind and thunder answered across the waters.',
    ],
    originalChinese:
      '湘水出舜葬东南陬，西环之，入洞庭下。一曰东南西泽……洞庭之山……帝之二女居之，是常游于江渊，澧沅之风，交潇湘之渊。',
    englishTranslation:
      'The Xiang River rises at the southeastern corner of Shun’s burial mound, curves westward, and descends beneath Mount Dongting—where the Two Daughters of the Sovereign wander where the Xiao and Xiang waters meet.',
    appearanceOrGeography:
      'Luminous malachite-jade river curving from Cangwu’s northern foothills past Dongting to the Southern Sea.',
    culturalSignificance:
      'Celebrated river of the Xiang Goddesses and Chu Elegies tradition.',
  },
  {
    id: 'outer-red-river',
    catalogNumber: 'SHJ-WTR24',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['outer-red-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['outer-red-river'].colorHex,
      width: RIVER_SPEC_BY_ID['outer-red-river'].width,
    },
    nameEn: 'Outer Red Water',
    nameZh: '南荒赤水',
    pinyin: 'Nánhuāng Chìshuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '大荒南经 · 海内西经',
    chapterEn: 'Classic of the Great Wilderness: South',
    coordinates: { x: -3.5, z: 119.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#A64E3E',
    omenOrNature: 'Great Wilderness Course of the Red River Past Fire-Eaters',
    summary:
      'The outer southern continuation of the vermilion Red River winding past the Shuangshuang beasts in the west, nurturing the immortal Sanzhu Tree on its bank, and flowing east of the Land of Fire-Eaters into the Southern Ocean.',
    historicalDescription: [
      'Repeatedly cited in the Great Wilderness South Classic, the outer Red Water demarcates the mythic geography beyond the Southern Sea: west of it roam the linked three-headed Shuangshuang, upon its bank rises the Three-Pearl Tree of immortality, and east of the Land of Fire-Eaters it empties into the outer sea.',
      'Alongside its waters sit Sanmiao’s realm and ancient southern altars.',
    ],
    originalChinese:
      '赤水出东南隅，以行其东北，西南流注南海厌火东……赤水之西，流沙之东，有兽……名曰双双。有三珠树，生赤水上。',
    englishTranslation:
      'The Red River flows past the southern wilderness to empty east of the Land of Fire-Eaters... West of Red Water and east of Shifting Sands dwell the Shuangshuang, while the Three-Pearl Tree grows upon its bank.',
    appearanceOrGeography:
      'Deep terracotta-cinnabar river sweeping eastward beneath the Sanzhu Tree and turning south past Fire-Eating Country to the Southern Ocean.',
    culturalSignificance:
      'Primary river axis of the Great Wilderness South Classic.',
  },
  {
    id: 'yu-river',
    catalogNumber: 'SHJ-WTR25',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['yu-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['yu-river'].colorHex,
      width: RIVER_SPEC_BY_ID['yu-river'].width,
    },
    nameEn: 'Yu River',
    nameZh: '郁水',
    pinyin: 'Yùshuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '海内南经 · 雕题国',
    chapterEn: 'Classic Within the Southern Sea (Tattooed-Forehead Country)',
    coordinates: { x: 53.0, z: 127.2 },
    monumentStyle: 'jade_altar',
    accentHex: '#3A7B72',
    omenOrNature: 'Fragrant Southern River Passing North of Diaoti & Heichi',
    summary:
      'The broad emerald river coursing eastward across the outer southeastern continent just north of Tattooed-Forehead (Diaoti) and Black-Teeth Countries into the Southern Ocean.',
    historicalDescription: [
      'The Classic Within the Southern Sea locates the tattooed peoples of Diaoti and the Black-Teeth Country directly north and along the course of the Yu River.',
      'Associated with tropical river basins of ancient Lingnan and Jiaozhi, its waters bridge the southern wilderness continents to the southeastern seas.',
    ],
    originalChinese:
      '郁水出湘陵南海，一日相柳……雕题国、黑齿国在其北，郁水南注之。',
    englishTranslation:
      'The Yu River emerges toward the Southern Sea... Tattooed-Forehead Country and Black-Teeth Country lie northward where the Yu River skirts their bounds.',
    appearanceOrGeography:
      'Lush emerald-jade coastal river flowing east into the southeastern ocean.',
    culturalSignificance:
      'Historic southern river linked to early Lingnan and maritime Southeast Asian geography.',
  },
  {
    id: 'zegeng-river',
    catalogNumber: 'SHJ-WTR26',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['zegeng-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['zegeng-river'].colorHex,
      width: RIVER_SPEC_BY_ID['zegeng-river'].width,
    },
    nameEn: 'Zegeng & Pang Rivers',
    nameZh: '泽更·滂水',
    pinyin: 'Zégēng · Pángshuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '大荒南经 · 泛水·泽更之水',
    chapterEn: 'Classic of the Great Wilderness: South',
    coordinates: { x: 20.2, z: 130.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#467D84',
    omenOrNature: 'Southern Polar Streams Draining Past Chisel-Tooth & Pygmy Lands',
    summary:
      'Twin southern wilderness rivers rising inland near Mount Cangwu and curving past Jiaojing and Chisel-Tooth’s marshy headlands south into the outer Southern Ocean.',
    historicalDescription: [
      'In the Great Wilderness South Classic, the Zegeng and Pang Rivers flow southward across the far southern continent past the realms of Zuochi (Chisel-Tooth) and the tiny Jiaojing people.',
      'Near their warm southern estuaries stand wind-gates where the deities of the southern pole regulate the seasonal gales.',
    ],
    originalChinese:
      '大荒之中，有山名曰融天，海水南入焉……泛水、泽更之水出焉，南流注于滂水。',
    englishTranslation:
      'Amidst the Great Wilderness rises Mount Rongtian where sea waters enter from the south... From these ridges issue the Fan and Zegeng Rivers, flowing southward into the Pang Water.',
    appearanceOrGeography:
      'Teal-slate river winding southeast past southern wilderness plains to the outer ocean.',
    culturalSignificance:
      'Southernmost Great Wilderness drainage system flanking Chisel-Tooth and Jiaojing.',
  },
  {
    id: 'rong-water',
    catalogNumber: 'SHJ-WTR27',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['rong-water'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['rong-water'].colorHex,
      width: RIVER_SPEC_BY_ID['rong-water'].width,
    },
    nameEn: 'Rong Water',
    nameZh: '荣水',
    pinyin: 'Róngshuǐ',
    category: 'water',
    realm: 'south',
    chapterZh: '大荒南经 · 娥皇之国',
    chapterEn: 'Classic of the Great Wilderness: South (Ehuang Country)',
    coordinates: { x: -52.5, z: 131.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#4C7A82',
    omenOrNature: 'Southwestern Wilderness Stream Flanking Ehuang & Mount Buting',
    summary:
      'A serene southwestern wilderness current flowing southward beside Mount Yiwang and the Country of Ehuang toward the outer southern archipelago.',
    historicalDescription: [
      'Bordering the luminous southwestern peninsula where Empress Ehuang’s descendants cultivate blue-leaved, purple-blossomed magic trees and ritual waters of Juntan, the Rong Water carves its path to the outer Southern Sea.',
      'Along its winding terraces dwell the spirits of ancient southern sovereign lineages.',
    ],
    originalChinese:
      '有娥皇之国，是生四身。有木，青叶紫华……有水四方，名曰俊坛……荣水所出，南入于海。',
    englishTranslation:
      'There lies the Country of Ehuang... Beyond its sacred four-cornered altar waters issues the Rong River, flowing southward into the sea.',
    appearanceOrGeography:
      'Slate-jade stream descending southwestern wilderness ridges past Ehuang into the sea.',
    culturalSignificance:
      'Southwestern ritual river of the Ehuang and Shun-lineage myths.',
  },
  {
    id: 'black-river-north',
    catalogNumber: 'SHJ-WTR28',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['black-river-north'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['black-river-north'].colorHex,
      width: RIVER_SPEC_BY_ID['black-river-north'].width,
    },
    nameEn: 'Youdu Black River',
    nameZh: '幽都黑水',
    pinyin: 'Yōudū Hēishuǐ',
    category: 'water',
    realm: 'north',
    chapterZh: '海内经 · 幽都之山',
    chapterEn: 'Classic Within the Seas (Mount Youdu)',
    coordinates: { x: -11.5, z: -101.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#254354',
    omenOrNature: 'Obsidian River Issuing from Shadowy Mount Youdu',
    summary:
      'The frigid ink-dark northern river issuing directly from Mount Youdu—realm of black birds, black leopards, and dark-plumed beasts—and emptying south into the Northern Sea.',
    historicalDescription: [
      'Unlike the western Black River near Kunlun, the Classic Within the Seas describes a second primordial Black River springing straight out of Mount Youdu ("Dark Capital") in the far north.',
      'Everything along its obsidian banks bears midnight coloration—black serpents, black foxes with bushy tails, and dark-winged swallows.',
    ],
    originalChinese:
      '北海之内，有山，名曰幽都之山，黑水出焉。其上有玄鸟、玄蛇、玄豹、玄虎、玄狐蓬尾。',
    englishTranslation:
      'Within the northern seas rises Mount Youdu, whence issues the Black River. Upon its slopes dwell dark birds, dark serpents, dark leopards, dark tigers, and bushy-tailed black foxes.',
    appearanceOrGeography:
      'Deep midnight-indigo channel descending Mount Youdu past Zhuanxu’s terrace into the Northern Sea.',
    culturalSignificance:
      'Northern underworld river marking the polar realm of Mount Youdu.',
  },
  {
    id: 'lian-river',
    catalogNumber: 'SHJ-WTR29',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['lian-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['lian-river'].colorHex,
      width: RIVER_SPEC_BY_ID['lian-river'].width,
    },
    nameEn: 'Lian River',
    nameZh: '㶌水',
    pinyin: 'Liánshuǐ',
    category: 'water',
    realm: 'north',
    chapterZh: '北次三经 · 王屋之山',
    chapterEn: 'Classic of the Northern Mountains, III (Mount Wangwu)',
    coordinates: { x: 13.5, z: -141.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#356074',
    omenOrNature: 'Northwestern Stream of Mount Wangwu & Great Marsh',
    summary:
      'The cold northern stream bursting from Mount Wangwu—summit famed for its wild yellow-and-black stones—and curving northwest toward the far northern polar sea.',
    historicalDescription: [
      'In the Third Guide through the Northern Mountains, Mount Wangwu stands tall above the northern ridges, sending forth the Lian River northward and westward toward Taize ("Great Marsh").',
      'Its mineral-rich slopes later became famous in the Liezi parable of the Foolish Old Man Moving Mountains.',
    ],
    originalChinese:
      '又东北二百里，曰王屋之山，是多石……㶌水出焉，而西北流注于泰泽。',
    englishTranslation:
      'Two hundred li farther northeast rises Mount Wangwu, rich in fine stones... From it issues the Lian River, flowing northwest into the Great Marsh.',
    appearanceOrGeography:
      'Crisp slate-blue northern river curving from Mount Wangwu toward the northern polar ocean.',
    culturalSignificance:
      'Northern highland river anchoring Mount Wangwu and the polar marshes.',
  },
  {
    id: 'sheng-river',
    catalogNumber: 'SHJ-WTR30',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['sheng-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['sheng-river'].colorHex,
      width: RIVER_SPEC_BY_ID['sheng-river'].width,
    },
    nameEn: 'Sheng River',
    nameZh: '绳水',
    pinyin: 'Shéngshuǐ',
    category: 'water',
    realm: 'north',
    chapterZh: '北次三经 · 碣石之山',
    chapterEn: 'Classic of the Northern Mountains, III (Mount Jieshi)',
    coordinates: { x: 78.5, z: -93.6 },
    monumentStyle: 'jade_altar',
    accentHex: '#3D6F7D',
    omenOrNature: 'Eastern Coastal Stream of Mount Jieshi',
    summary:
      'A brisk northeastern mountain current springing from Mount Jieshi—famed for its multi-hued jasper pebbles—and rushing east directly into the outer sea.',
    historicalDescription: [
      'Marking the northeastern sea-cliffs of the Third Northern Mountain Classic, Mount Jieshi sends the Sheng ("Cord") River straight eastward into the sea, leaving multicolored mineral cobbles along its estuary.',
      'Historically, Mount Jieshi stood as the celebrated coastal landmark overlooking the northeastern waters.',
    ],
    originalChinese:
      '又东三百五十里，曰碣石之山，绳水出焉，而东流注于河。其中多蒲夷之鱼，其上有玉，其下多青碧。',
    englishTranslation:
      'Three hundred and fifty li farther east rises Mount Jieshi, whence issues the Sheng River flowing eastward to empty its waters; therein swim Puyi fish, while green jasper lies below its cliffs.',
    appearanceOrGeography:
      'Cool steel-teal stream descending Mount Jieshi’s eastern sea-cliffs into the northeastern sea.',
    culturalSignificance:
      'Signature northeastern coastal river linking Mount Jieshi to the sea.',
  },
  {
    id: 'jishi-yellow-river',
    catalogNumber: 'SHJ-WTR31',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['jishi-yellow-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['jishi-yellow-river'].colorHex,
      width: RIVER_SPEC_BY_ID['jishi-yellow-river'].width,
    },
    nameEn: 'Jishi Yellow River',
    nameZh: '积石河水',
    pinyin: 'Jīshí Héshuǐ',
    category: 'water',
    realm: 'west',
    chapterZh: '海内西经 · 积石之山',
    chapterEn: 'Classic Within the Western Sea (Mount Jishi)',
    coordinates: { x: -134.0, z: -49.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#B6914B',
    omenOrNature: 'Outer Western Course Channeled by Yu at Mount Jishi',
    summary:
      'The ochre outer-wilderness reach of the Yellow River passing Mount Jishi—where Yu the Great hewed the stone gorges—and cutting straight west across the Great Western Desert into the Outer Western Sea.',
    historicalDescription: [
      'The Classic Within the Western Sea relates that after the Yellow River vanishes underground and re-emerges beyond the sea, it courses west and north into Mount Jishi ("Piled Stones"), the flood-channel carved by Yu the Great.',
      'Here its golden current threads the Great Western Shifting Sands plateau past Mount Jishi and Huangdi’s western peaks.',
    ],
    originalChinese:
      '河水出东北隅，以行其北，西南又入渤海，又出海外，即西而北，入禹所导积石山。',
    englishTranslation:
      'After entering the Bohai Sea, the Yellow River emerges again beyond the seas, running westward and northward into Mount Jishi, the gorge channeled by Yu the Great.',
    appearanceOrGeography:
      'Golden-ochre flood channel carving through western desert sands past Mount Jishi to the far Western Sea.',
    culturalSignificance:
      'Mythic overseas continuation of the Yellow River and monument to Yu the Great’s hydro-engineering.',
  },
  {
    id: 'jianghan-river',
    catalogNumber: 'SHJ-WTR32',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['jianghan-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['jianghan-river'].colorHex,
      width: RIVER_SPEC_BY_ID['jianghan-river'].width,
    },
    nameEn: 'Jianghan River',
    nameZh: '匠韩之水',
    pinyin: 'Jiànghán zhī Shuǐ',
    category: 'water',
    realm: 'west',
    chapterZh: '海内北经 · 灌题之山',
    chapterEn: 'Classic Within the Northern Sea (Mount Guanti)',
    coordinates: { x: -139.0, z: -64.3 },
    monumentStyle: 'jade_altar',
    accentHex: '#3E6B7B',
    omenOrNature: 'Northwestern Stream Issuing from Mount Guanti',
    summary:
      'A swift western current springing from Mount Guanti—home of the Nafu and Songsi—and cutting west-northwest across the outer sands into the far Western Ocean.',
    historicalDescription: [
      'Listed in the Classic Within the Northern Sea immediately beside the mountain of Guanti and the ritual cup-holding shaman of Shewu, the Jianghan River flows swiftly westward into the outer waters.',
      'Its cold current waters the northwestern rim of the Great Western Wilderness desert.',
    ],
    originalChinese:
      '蛇巫之山上有人操杯而东向立……灌题之山……匠韩之水出焉，西流注于海。',
    englishTranslation:
      'Upon Mount Shewu stands a figure facing east with a raised cup... From nearby Mount Guanti issues the Jianghan River, flowing westward into the sea.',
    appearanceOrGeography:
      'Slate-cerulean river descending Mount Guanti’s western sands to the outer Western Ocean.',
    culturalSignificance:
      'Northwestern Great Wilderness river pairing with Mount Guanti.',
  },
  {
    id: 'zhuoyu-river',
    catalogNumber: 'SHJ-WTR33',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['zhuoyu-river'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['zhuoyu-river'].colorHex,
      width: RIVER_SPEC_BY_ID['zhuoyu-river'].width,
    },
    nameEn: 'Zhuoyu River',
    nameZh: '浊浴之水',
    pinyin: 'Zhuóyù zhī Shuǐ',
    category: 'water',
    realm: 'west',
    chapterZh: '西次三经 · 阴山',
    chapterEn: 'Classic of the Western Mountains, III (Mount Yin)',
    coordinates: { x: -101.2, z: -1.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#4F7B82',
    omenOrNature: 'Southern-Flowing River of Tiangou & the Western Desert',
    summary:
      'The turbid mineral-gray stream rising near Tiangou’s Yinshan ridges and Shaman Xian’s domain, flowing southward past Shaohao’s white-sovereign terrace into the Western Sea bay.',
    historicalDescription: [
      'In the Third Guide through the Western Mountains, Mount Yin—where the celestial hound Tiangou wards off ill-fortune—sends the Zhuoyu River southward into Fan Marsh.',
      'Carving south along the outer western continental shelf, it threads the borderlands between Shaman Xian, Xuanyuan, and Shaohao.',
    ],
    originalChinese:
      '又西三百里，曰阴山。浊浴之水出焉，而南流注于蕃泽……有兽焉，其状如狸而白首，名曰天狗，其音如榴榴，可以御凶。',
    englishTranslation:
      'Three hundred li farther west rises Mount Yin. From it issues the Zhuoyu River, flowing south into Fan Marsh; there dwells a white-headed civet-like beast called Tiangou that wards off calamity.',
    appearanceOrGeography:
      'Misty slate-teal channel winding southward across the outer western shelf into the Western Sea.',
    culturalSignificance:
      'Guardian stream of the Tiangou and western desert kingdoms.',
  },
  {
    id: 'sweet-water',
    catalogNumber: 'SHJ-WTR34',
    packId: 'sacred-waters',
    placementMode: 'waterway',
    riverPath: {
      waypoints: RIVER_SPEC_BY_ID['sweet-water'].waypoints,
      colorHex: RIVER_SPEC_BY_ID['sweet-water'].colorHex,
      width: RIVER_SPEC_BY_ID['sweet-water'].width,
    },
    nameEn: 'Sweet Water',
    nameZh: '甘水',
    pinyin: 'Gānshuǐ',
    category: 'water',
    realm: 'east',
    chapterZh: '大荒南经 · 大荒东经',
    chapterEn: 'Classic of the Great Wilderness: South & East (Xihe Country)',
    coordinates: { x: 126.0, z: 50.8 },
    monumentStyle: 'jade_altar',
    accentHex: '#4A968A',
    omenOrNature: 'Sun-Bathing Stream of Xihe in the Outer Eastern Sea',
    summary:
      'The sweet, luminous spring-fed river of the eastern solar archipelago where Goddess Xihe—mother of the ten suns—bathes her radiant children beside Fusang and Tang Valley.',
    historicalDescription: [
      'The Great Wilderness Classics place the Sweet Water (Ganshui) and Sweet Abyss (Ganyuan) beyond the southeastern waters, where Xihe—consort of Di Jun—daily bathes the ten suns before sending one aloft in her six-dragon chariot.',
      'Flowing through the Fusang dawn island past the eight-headed water-god Tianwu, its waters glow with warm celadon-jade clarity.',
    ],
    originalChinese:
      '东南海之外，甘水之间，有羲和之国。有女子名曰羲和，方浴日于甘渊。羲和者，帝俊之妻，生十日。',
    englishTranslation:
      'Beyond the southeastern sea, amidst the Sweet Waters, lies the Country of Xihe. There the woman Xihe—consort of Di Jun and mother of the ten suns—daily bathes the suns in the Sweet Abyss.',
    appearanceOrGeography:
      'Luminous celadon-emerald stream winding across the eastern dawn island into the Eastern Ocean.',
    culturalSignificance:
      'Solar birth-stream of Xihe and cosmic counterpart to the Fusang Tree.',
  },
];
