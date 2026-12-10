import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Great Wilderness & Nested Realms (大荒秘录)
 * 15 mythic deities, sacred trees, and overseas nations nested inside 8 major
 * landmark hubs. Coordinates are computed deterministically around their parentHubId
 * inside expansionRegistry.ts so the base world map stays visually uncluttered.
 */
export const WILDERNESS_LEGENDS_RAW_ENTITIES: readonly ShanHaiEntity[] = [
  // ================= NESTED IN MOUNT KUNLUN (3) =================
  {
    id: 'three-azure-birds',
    catalogNumber: 'SHJ-WL01',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'mount-kunlun',
    nameEn: 'Three Azure Birds',
    nameZh: '三青鸟',
    pinyin: 'Sān Qīngniǎo',
    category: 'creature',
    realm: 'west',
    chapterZh: '海内北经 · 大荒西经',
    chapterEn: 'Classic Within the Northern Sea & Great Wilderness: West',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#2E6A73',
    omenOrNature: 'Celestial Messengers & Attendants of Xiwangmu',
    summary:
      'Three radiant azure-feathered birds perched on the western crags of Kunlun that gather celestial food and bear messages for the Queen Mother of the West.',
    historicalDescription: [
      'Named Da Li, Shao Li, and Qingniao in later Han commentaries, the Three Azure Birds are the devoted messengers stationed just north of Mount Kunlun’s terraces. Whenever Xiwangmu descends or sends word to mortal emperors, an azure bird arrives ahead as her herald.',
      'From the Tang dynasty onward, the Qingniao became one of China’s most evocative poetic metaphors for a faithful messenger bridging lovers or immortals across vast distances.',
    ],
    originalChinese:
      '西王母梯几而戴胜杖，其南有三青鸟，为西王母取食。在昆仑虚北。',
    englishTranslation:
      'The Queen Mother of the West leans upon a low table wearing her jade headdress and holding a staff; to her south stand the Three Azure Birds, who gather food for her, north of the Mound of Kunlun.',
    appearanceOrGeography:
      'Three luminous kingfisher-blue birds with crimson eyes circling Kunlun’s jade terraces.',
    culturalSignificance:
      'Enduring classical emblem of faithful envoys and auspicious celestial tidings.',
  },
  {
    id: 'yingzhao',
    catalogNumber: 'SHJ-WL02',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'mount-huaijiang',
    nameEn: 'Yingzhao',
    nameZh: '英招',
    pinyin: 'Yīngzhāo',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 槐江之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#B67A34',
    omenOrNature: 'Winged Horse-Deity of the Emperor’s Suspended Gardens',
    summary:
      'The benevolent guardian spirit of Mount Huaijiang overseeing Kunlun’s hanging gardens—possessing a horse’s body, tiger stripes, human face, and sweeping bird wings.',
    historicalDescription: [
      'Stationed on Mount Huaijiang overlooking Kunlun’s Suspended Gardens (Xuanpu), Yingzhao serves as both horticultural steward of heaven’s orchards and tireless traveler who roams the Four Seas in a single day.',
      'Together with Luwu and Kaiming, Yingzhao forms the celebrated triad of western palace guardians, combining equine swiftness with human wisdom and celestial flight.',
    ],
    originalChinese:
      '实惟帝之平圃，神英招司之，其状马身而人面，虎文而鸟翼，徇于四海，其音如榴。',
    englishTranslation:
      'In truth this is the Level Garden of the Supreme Emperor, governed by the spirit Yingzhao. He has the body of a horse and the face of a human, tiger stripes, and bird wings; he patrols the Four Seas, and his voice rings like drawn carriage bells.',
    appearanceOrGeography:
      'Tiger-striped winged steed with serene human countenance patrolling Kunlun’s outer cloud terrace.',
    culturalSignificance:
      'Beloved mythic guardian of cosmic gardens and symbol of swift protective patrol.',
  },
  {
    id: 'ruomu-tree',
    catalogNumber: 'SHJ-WL03',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'mount-kunlun',
    nameEn: 'Ruomu — Sunset Tree',
    nameZh: '若木',
    pinyin: 'Ruòmù',
    category: 'location',
    realm: 'west',
    chapterZh: '大荒北经 · 海内经',
    chapterEn: 'Classic Within the Seas & Great Wilderness',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'denglin_grove',
    accentHex: '#C64A2C',
    omenOrNature: 'Luminous Red-Blossomed Tree of the Western Sunset',
    summary:
      'The western cosmic counterpart to the Fusang solar tree—a towering tree with emerald leaves and glowing crimson blossoms whose radiance illuminates the earth at dusk.',
    historicalDescription: [
      'Just as the ten suns rise from the Fusang mulberry in the Eastern Sea, they complete their daily voyage at the westernmost peak where Ruomu spreads its azure-green leaves and red flowers. Its luminous petals cast the glowing afterglow of sunset across the western highlands.',
      'In Qu Yuan’s Encountering Sorrow (Li Sao), the poet breaks a radiant branch of Ruomu to brush the sun and prolong the twilight—cementing the tree in Chinese literary memory.',
    ],
    originalChinese:
      '大荒之中，有衡石山、九阴山、泂野之山，上有赤树，青叶赤华，名曰若木。',
    englishTranslation:
      'Amid the Great Wilderness rise Mount Hengshi, Mount Jiuyin, and Mount Jiongye; upon them stands a crimson tree with green leaves and red blossoms, named Ruomu.',
    appearanceOrGeography:
      'Radiant crimson-blossomed sacred tree crowning a sunlit western spur of the Kunlun massif.',
    culturalSignificance:
      'Western solar axis balancing Fusang in archaic Chinese light-and-time cosmology.',
  },

  // ================= NESTED IN MOUNT BUZHOU (3) =================
  {
    id: 'nuwa',
    catalogNumber: 'SHJ-WL04',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'mount-buzhou',
    nameEn: 'Nüwa',
    nameZh: '女娲',
    pinyin: 'Nǚwā',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经 · 栗广之野',
    chapterEn: 'Classic of the Great Wilderness: West',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#2E6B5C',
    omenOrNature: 'Primeval Creator & Mender of the Shattered Sky',
    summary:
      'The primordial serpent-bodied mother goddess whose ten divine spirits transformed across the western wilderness and who smelted five-colored stones to repair heaven after Mount Buzhou fell.',
    historicalDescription: [
      'In the Great Wilderness West, the Shan Hai Jing preserves one of the earliest and most mysterious mentions of Nüwa: ten spirits born from her own transformed viscera standing sentinel across the Plain of Liguang.',
      'Paired with the legend of Mount Buzhou’s collapse, Nüwa became China’s supreme creator deity—fashioning humanity from yellow earth and fusing five-colored mineral stones to seal the torn canopy of heaven.',
    ],
    originalChinese:
      '有神十人，名曰女娲之肠，化为神，处栗广之野，横道而处。',
    englishTranslation:
      'There are ten spirits called the Intestines of Nüwa, transformed into deities who dwell across the Plain of Liguang, arrayed athwart the road.',
    appearanceOrGeography:
      'Serpent-tailed sovereign goddess encircled by five-colored mineral light beside Mount Buzhou.',
    culturalSignificance:
      'Foundational creator and cosmic restorer of Chinese mythology, revered across Han tomb reliefs.',
  },
  {
    id: 'gong-gong',
    catalogNumber: 'SHJ-WL05',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'mount-buzhou',
    nameEn: 'Gong Gong',
    nameZh: '共工',
    pinyin: 'Gònggōng',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经 · 海内经',
    chapterEn: 'Classic of the Great Wilderness: West',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#294F68',
    omenOrNature: 'Titanic Water Deity Who Toppled Heaven’s Pillar',
    summary:
      'The red-haired, serpent-bodied water god who contested cosmic rule with Zhuanxu and shattered Mount Buzhou, tilting the heavens northwest and the rivers southeast.',
    historicalDescription: [
      'Descended from Emperor Yan’s lineage, Gong Gong commands torrential floods and rebellious waters. His catastrophic clash with Zhuanxu at Mount Buzhou broke the northwestern tether of heaven, unleashing the Great Flood that Yu the Great would later subdue.',
      'Even in defeat, Gong Gong commands respect in classical texts as a titanic force of nature whose terraces and attendants—such as the nine-headed Xiangliu—shaped the mythic hydrography of the north and west.',
    ],
    originalChinese:
      '共工生术器，术器首方颠，是复土穰，以处江水。共工生后土，后土生噎鸣，噎鸣生岁十有二。',
    englishTranslation:
      'Gong Gong begot Shuqi, whose square-crowned head shaped fertile earth along the river currents; Gong Gong also begot Houtu, who begot Yeming, who gave birth to the twelve months of the year.',
    appearanceOrGeography:
      'Serpent-bodied storm sovereign wreathed in dark floodwaters along Mount Buzhou’s cloven ridge.',
    culturalSignificance:
      'Central antagonist of the cosmic flood cycle and ancestor of earth-and-calendar spirits.',
  },
  {
    id: 'rushou',
    catalogNumber: 'SHJ-WL06',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'mount-you',
    nameEn: 'Rushou',
    nameZh: '蓐收',
    pinyin: 'Rùshōu',
    category: 'creature',
    realm: 'west',
    chapterZh: '海外西经 · 西次三经',
    chapterEn: 'Classic of Regions Beyond the Western Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#C59A45',
    omenOrNature: 'Autumn Deity of the Western Quadrant & Sunset Gleam',
    summary:
      'The golden-armored deity of the West and Autumn—bearing a serpent at his left ear and riding upon twin dragons while watching the sunset from Mount Yushan.',
    historicalDescription: [
      'Completing the four directional gods alongside Goumang (East), Zhurong (South), and Yuqiang (North), Rushou governs the metal element, autumn harvest, and celestial justice.',
      'In the Western Mountain Classic, Rushou dwells on Mount Yushan where the sun sets each evening, presiding over the luminous "red reflection" (fanguang) that lingers in the western sky after dusk.',
    ],
    originalChinese:
      '西方蓐收，左耳有蛇，乘两龙。又西二百九十里，曰泑山，神蓐收居之……是山也，西望日之所入，其气员，神红光之所司也。',
    englishTranslation:
      'In the West dwells Rushou, with a serpent coiled at his left ear, riding upon two dragons. Two hundred and ninety li farther west stands Mount You, dwelling of the spirit Rushou; from this peak one gazes west where the sun enters, and he presides over its glowing crimson light.',
    appearanceOrGeography:
      'Metal-and-gold deity riding twin dragons atop the sunset ridges near Mount Buzhou.',
    culturalSignificance:
      'Directional sovereign of autumn, harvest equilibrium, and sunset twilight.',
  },

  // ================= NESTED IN FUSANG TREE (2) =================
  {
    id: 'dijun-xihe',
    catalogNumber: 'SHJ-WL07',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'fusang-tree',
    nameEn: 'Di Jun & Xihe',
    nameZh: '帝俊与羲和',
    pinyin: 'Dìjùn yǔ Xīhé',
    category: 'creature',
    realm: 'east',
    chapterZh: '大荒南经 · 大荒东经',
    chapterEn: 'Classic of the Great Wilderness: East & South',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#D49A30',
    omenOrNature: 'High Solar Sovereign & Mother Who Bathes the Ten Suns',
    summary:
      'The supreme eastern sky deity Di Jun and his solar consort Xihe, who gave birth to the ten suns and bathes each golden orb in the Sweet Abyss beside the Fusang tree.',
    historicalDescription: [
      'Unique to the Shan Hai Jing among surviving early Chinese classics, Di Jun stands as the grand celestial ancestor of the eastern bird-totem clans—credited with siring the ten suns with Xihe and the twelve moons with Changxi, as well as the inventors of carriages, boats, and music.',
      'Every dawn, Xihe drives her six-dragon solar chariot from the Sweet Abyss (Ganyuan) beyond the Southeastern Sea, bathing the suns before guiding each one across heaven’s arc.',
    ],
    originalChinese:
      '东南海之外，甘水之间，有羲和之国。有女子名曰羲和，方日浴于甘渊。羲和者，帝俊之妻，生十日。',
    englishTranslation:
      'Beyond the Southeastern Sea, amid the Sweet Waters, lies the Country of Xihe. There dwells a maiden named Xihe who bathes the suns in the Sweet Abyss. Xihe is the consort of Di Jun and mother of the ten suns.',
    appearanceOrGeography:
      'Radiant solar sanctuary shimmering beside the Fusang branches and Sweet Abyss.',
    culturalSignificance:
      'Core eastern creation mythology linking astronomy, ten-day calendars, and bronze-age sky deities.',
  },
  {
    id: 'tianwu',
    catalogNumber: 'SHJ-WL08',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'fusang-tree',
    nameEn: 'Tianwu — Eight-Headed Water God',
    nameZh: '天吴',
    pinyin: 'Tiānwú',
    category: 'creature',
    realm: 'east',
    chapterZh: '海外东经 · 朝阳之谷',
    chapterEn: 'Classic of Regions Beyond the Eastern Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#2E6A6E',
    omenOrNature: 'Tiger-Bodied Water Sovereign of Morning Sun Valley',
    summary:
      'The monumental water deity of Chaoyang Valley possessing eight human heads, eight feet, eight tails, and a tiger’s body colored deep blue-green and ochre.',
    historicalDescription: [
      'Dwelling in the Morning Sun Valley directly north of the Fusang tree, Tianwu embodies the vast tidal currents of the eastern sea-coast. His eightfold anatomy—eight faces, eight legs, eight tails—evokes the eight directional winds and surging tides.',
      'Classical commentators linked Tianwu with river-god traditions across eastern China, noting his calm majesty as custodian of coastal estuaries.',
    ],
    originalChinese:
      '朝阳之谷，神曰天吴，是为水伯。在𧈢𧈢北两水间。其为兽也，八首人面，八足八尾，皆青黄。',
    englishTranslation:
      'In the Valley of the Morning Sun dwells the spirit Tianwu, Lord of the Waters. He resides north of the Nie-Nie between twin rivers. As a beast he has eight heads with human faces, eight feet, and eight tails, all patterned in blue-green and yellow.',
    appearanceOrGeography:
      'Eight-headed azure-and-gold feline water spirit guarding the tidal inlet beside Fusang.',
    culturalSignificance:
      'Archetypal coastal water sovereign reflecting eight-direction compass cosmology.',
  },

  // ================= NESTED IN LAND OF FEATHERED FOLK (2 — Beyond Southern Sea) =================
  {
    id: 'land-of-immortals',
    catalogNumber: 'SHJ-WL09',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'feathered-folk',
    nameEn: 'Land of Immortals',
    nameZh: '不死民',
    pinyin: 'Bùsǐ Mín',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经 · 大荒南经',
    chapterEn: 'Classic of Regions Beyond the Southern Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#2E5E4E',
    omenOrNature: 'Undying Southern People of the Sweet-Water Spring',
    summary:
      'A serene overseas southern country east of the Tangled-Chest People whose dark-complexioned inhabitants drink from the Red Spring and live for boundless centuries without death.',
    historicalDescription: [
      'Beyond the Southern Sea beside the winged realm of the Feathered Folk lies the fabled Land of Immortals (Busi Min), nourished by the Tree of Immortality and the luminous Red Spring.',
      'Guo Pu’s classic commentary remarks that its people are born dark-skinned, serene of temperament, and eternally long-lived—a vision that profoundly shaped early Daoist ideals of physical longevity.',
    ],
    originalChinese:
      '不死民在其东，其为人黑色，寿，不死。有不死之国，阿姓，甘木是食。',
    englishTranslation:
      'The People of Immortality dwell to its east; they are dark in complexion, enjoy boundless longevity, and never die. In the Country of Immortality, of the clan A, they nourish themselves upon the Sweet Tree.',
    appearanceOrGeography:
      'Tranquil overseas southern courtyard pavilion sheltered by evergreen groves beside the Land of Feathered Folk.',
    culturalSignificance:
      'Early literary seed of China’s quest for earthly immortality and the paradise islands.',
  },
  {
    id: 'three-headed-country',
    catalogNumber: 'SHJ-WL10',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'feathered-folk',
    nameEn: 'Three-Headed Country',
    nameZh: '三首国',
    pinyin: 'Sānshǒu Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经',
    chapterEn: 'Classic of Regions Beyond the Southern Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#7A5D3B',
    omenOrNature: 'Wondrous Southern Nation of Single Body & Three Heads',
    summary:
      'An overseas southern realm east of the Kunlun ruins whose citizens share one torso crowned by three distinct heads—one waking while another rests.',
    historicalDescription: [
      'The Overseas Southern Classic delights in cataloging remarkable human variations beyond the Four Seas. The Three-Headed Country (Sanshou Guo) sits on the southern outer island near the Feathered Folk, illustrated in virtually every Ming and Qing woodblock edition of the Shan Hai Jing.',
      'Later encyclopedias such as the Sancai Tuhui admired its people’s harmonious coordination, turning a strange distant report into a charming emblem of cooperative watchfulness.',
    ],
    originalChinese:
      '三首国在其东，其为人一身三首。一曰在凿齿东。',
    englishTranslation:
      'The Three-Headed Country lies to its east; its people have a single body and three heads. Some say it lies east of the Chisel-Tooth people.',
    appearanceOrGeography:
      'Elevated timber watch-pavilion overlooking the southern sea cliffs beside the Land of Feathered Folk.',
    culturalSignificance:
      'One of the most recognizable illustrated overseas nations in Ming-Qing Shan Hai Jing woodblocks.',
  },

  // ================= NESTED IN MOUNT YOUDU (2 — Beyond Northern Sea) =================
  {
    id: 'yuqiang',
    catalogNumber: 'SHJ-WL11',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'mount-youdu',
    nameEn: 'Yuqiang',
    nameZh: '禺强',
    pinyin: 'Yúqiáng',
    category: 'creature',
    realm: 'north',
    chapterZh: '海外北经 · 大荒北经',
    chapterEn: 'Classic of Regions Beyond the Northern Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#2D4D68',
    omenOrNature: 'Northern God of Polar Winds & Winter Seas',
    summary:
      'The avian-bodied, human-faced sovereign of the North who wears twin azure serpents at his ears and rides twin serpents to summon the winter gales.',
    historicalDescription: [
      'Dwelling on the polar islands beyond the Northern Sea around Mount Youdu, Yuqiang commands both the Northern Sea and the biting polar wind (Yufeng). Commentators note his dual epiphany: as sea deity he takes the form of a colossal whale or dark fish, while as wind deity he spreads vast feathered wings.',
      'This duality directly connects Yuqiang to the Peng bird and Kun fish of the Zhuangzi—transforming from abyssal leviathan into sky-spanning bird.',
    ],
    originalChinese:
      '北方禺强，人面鸟身，珥两青蛇，践两青蛇。',
    englishTranslation:
      'In the North dwells Yuqiang: with a human face and the body of a bird, wearing two azure serpents at his ears and treading upon two azure serpents.',
    appearanceOrGeography:
      'Winged azurite wind-spirit perched along Mount Youdu’s northern sea-crag beyond the Northern Sea.',
    culturalSignificance:
      'Sovereign of the Northern Quadrant and mythological cousin to the Kun-Peng transformation.',
  },

  // ================= NESTED IN XIANGLIU ISLE (1 — Beyond Northern Sea) =================
  {
    id: 'yu-the-great',
    catalogNumber: 'SHJ-WL12',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'xiangliu',
    nameEn: 'Yu the Great',
    nameZh: '大禹',
    pinyin: 'Dà Yǔ',
    category: 'creature',
    realm: 'north',
    chapterZh: '海外北经 · 海内经',
    chapterEn: 'Classic Beyond the Northern Sea & Classic Within the Seas',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'jade_altar',
    accentHex: '#B68A45',
    omenOrNature: 'Heroic Tamer of the Great Flood & Cartographer of the Nine Provinces',
    summary:
      'The legendary flood-taming sovereign who slew the venomous nine-headed Xiangliu beyond the Northern Sea, raised the Terrace of the Emperors, and ordered the rivers of China.',
    historicalDescription: [
      'Although the Shan Hai Jing was traditionally attributed to Yu the Great and his assistant Boyi surveying the mountains and seas after taming the deluge, Yu himself appears directly inside its pages as a tireless civilizing hero.',
      'On the outer northern flood island he overcame Xiangliu, whose toxic blood fouled the marshlands, draining the swamp into a pond and erecting the sacred Terrace of the Sovereign Emperors.',
    ],
    originalChinese:
      '禹杀相柳，其血腥，不可以树五谷种。禹厥之，三仞三沮，乃以为众帝之台，在昆仑之北，柔利之东。',
    englishTranslation:
      'Yu slew Xiangliu, whose foul blood rendered the soil unfit for the five grains. Yu dug away the tainted earth; three times to a depth of three ren it collapsed, so he transformed the basin into a pond and built the Terrace of the Emperors north of Kunlun and east of Rouli.',
    appearanceOrGeography:
      'Stepped ritual jade survey altar commemorating Yu’s flood channels beside Xiangliu’s outer northern isle.',
    culturalSignificance:
      'Traditional legendary patron of the Shan Hai Jing and archetype of selfless civic engineering.',
  },

  // ================= NESTED IN ZHULONG (1 — West of Rouli) =================
  {
    id: 'one-eyed-country',
    catalogNumber: 'SHJ-WL13',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'zhulong',
    nameEn: 'One-Eyed Country',
    nameZh: '一目国',
    pinyin: 'Yīmù Guó',
    category: 'location',
    realm: 'north',
    chapterZh: '海外北经 · 大荒北经',
    chapterEn: 'Classic of Regions Beyond the Northern Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#425A6B',
    omenOrNature: 'Northern Frontier Clan with a Single Central Eye',
    summary:
      'A famed northern kingdom west of Rouli Country descended from the Wei clan, whose people bear a single luminous eye centered in their brow.',
    historicalDescription: [
      'Positioned along the stark northwestern rim west of Rouli Country near Mount Zhangwei, the One-Eyed Country (Yimu Guo) is described in both the Overseas Northern Classic and the Great Wilderness North—where they are noted as grain-eaters of the Wei surname.',
      'Comparative mythologists often note the intriguing Eurasian parallel between the One-Eyed people of the northern steppes in the Shan Hai Jing and the Arimaspians described by Herodotus.',
    ],
    originalChinese:
      '一目国在其东，一目中其面而居。一曰有手足。有人一目，当面中生。一曰是威姓，少昊之子，食黍。',
    englishTranslation:
      'The One-Eyed Country lies to its east; a single eye rests in the center of each face. Another account says they are of the Wei surname, descendants of Shaohao, who nourish themselves on millet.',
    appearanceOrGeography:
      'Stark slate-roofed frontier hall tucked against the western flank of Mount Zhangwei west of Rouli Country.',
    culturalSignificance:
      'Celebrated northern marvel of comparative Eurasian steppe ethnography and classical woodblocks.',
  },

  // ================= NESTED IN MOUNT TAISHI (1) =================
  {
    id: 'jianmu-tree',
    catalogNumber: 'SHJ-WL14',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'mount-taishi',
    nameEn: 'Jianmu — Sky Ladder Tree',
    nameZh: '建木',
    pinyin: 'Jiànmù',
    category: 'location',
    realm: 'central',
    chapterZh: '海内南经 · 海内经',
    chapterEn: 'Classic Within the Southern Sea & Classic Within the Seas',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'fusang_tree',
    accentHex: '#2E5E4E',
    omenOrNature: 'Branchless Central Axis Tree Linking Heaven & Earth',
    summary:
      'The towering hundred-ren sacred tree rising at the exact center of the world—casting no shadow at noon and serving as the celestial stairway by which sovereigns ascend and descend.',
    historicalDescription: [
      'Standing at the cosmological pivot of the earth where noon casts neither shadow nor echo, the Jianmu ("Erect Tree") rises a hundred ren without side branches until its summit bursts into nine curling boughs and nine coiled roots.',
      'Ancient emperors such as Fuxi and the Yellow Emperor climbed Jianmu to commune directly with Heaven, before the separation of heaven and earth closed the mortal stairway.',
    ],
    originalChinese:
      '有木，青叶紫茎，玄华黄实，名曰建木，百仞无枝，有九欘，下有九枸，其实如麻，其叶如芒，大皞爰过，黄帝所为。',
    englishTranslation:
      'There stands a tree with green leaves, purple trunk, dark blossoms, and yellow fruit, named Jianmu. Rising a hundred ren without side branches, it has nine curving boughs above and nine coiled roots below; Great Hao ascended by it, and the Yellow Emperor tended it.',
    appearanceOrGeography:
      'Slender jade-and-bronze axis tree rising straight beside Mount Taishi at the center of the atlas.',
    culturalSignificance:
      'Central axis mundi of ancient Chinese cosmology connecting mortal sovereigns to the celestial court.',
  },

  // ================= NESTED IN DENGLIN GROVE (1) =================
  {
    id: 'kua-fu',
    catalogNumber: 'SHJ-WL15',
    packId: 'wilderness-legends',
    placementMode: 'nested',
    parentHubId: 'denglin-grove',
    nameEn: 'Kua Fu — Sun Chaser',
    nameZh: '夸父',
    pinyin: 'Kuāfù',
    category: 'creature',
    realm: 'central',
    chapterZh: '海外北经 · 大荒北经',
    chapterEn: 'Classic Beyond the Northern Sea & Great Wilderness: North',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#B8563A',
    omenOrNature: 'Titanic Hero Who Raced the Setting Sun',
    summary:
      'The giant descendant of Houtu who raced the sun to the edge of twilight, drank the Yellow and Wei rivers dry, and bequeathed his staff to bloom into the Denglin Peach Grove.',
    historicalDescription: [
      'Few tales in all of Chinese literature rival the tragic grandeur of Kua Fu racing the sun. Overcome by burning thirst just as he approached the solar abyss, he drained the Yellow and Wei rivers and turned north toward the Great Marsh, collapsing on the road.',
      'Even in death his heroism bore fruit for travelers to come: the wooden staff cast from his hand took root and transformed into the vast Denglin peach forest, offering shade and sweet fruit for generations.',
    ],
    originalChinese:
      '夸父与日逐走，入日；渴，欲得饮，饮于河、渭；河、渭不足，北饮大泽。未至，道渴而死。弃其杖，化为邓林。',
    englishTranslation:
      'Kua Fu raced in pursuit of the sun until he reached the place where it enters. Parched with thirst, he drank from the Yellow and Wei rivers; when they proved not enough, he strode north to drink from the Great Marsh. Before arriving, he died of thirst upon the road; casting down his staff, it transformed into the Denglin Grove.',
    appearanceOrGeography:
      'Bronze-clad titanic figure standing sentinel at the threshold of the blossoming Denglin Peach Grove.',
    culturalSignificance:
      'Enduring symbol of heroic aspiration, perseverance, and legacy turning sacrifice into shelter.',
  },
];
