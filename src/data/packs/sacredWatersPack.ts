import type { ShanHaiEntity } from '../../types/atlas';
import { RIVER_SPEC_BY_ID } from '../../world/hydrology';

/**
 * Expansion Pack: Sacred Waters & Four Seas (四海名川)
 * - 4 canonical carved & flowing rivers (Yellow, Red, Black, Weak) terminating cleanly at shore/inland sea
 * - 3 carved Inland Seas & Marshes (Bohai Sea, Youze Jade Marsh, Great Marsh) inside the Inner Continent
 * - 4 clickable Four Seas medallions in the navigable strait encircling the Inner Continent
 * - 2 Outer Cosmic Horizons beyond the Four Seas (Great Abyss & Shifting Sands)
 */
export const SACRED_WATERS_ENTITIES: readonly ShanHaiEntity[] = [
  // ================= FLOWING CARVED 3D RIVERS (4) =================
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
];
