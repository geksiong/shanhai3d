import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Sacred & Referenced Mountains (山海诸山考补)
 * Nineteen canonical mountains explicitly referenced in existing entries across the
 * Classic of Mountains, Classic Within the Seas, Overseas Classics, and Great Wilderness
 * Scrolls—restoring every named summit so residents and directional sightlines anchor cleanly.
 */
export const SACRED_MOUNTAINS_ENTITIES: readonly ShanHaiEntity[] = [
  {
    id: 'mount-pingfeng',
    catalogNumber: 'SHJ-SM01',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Pingfeng — Ridge of Wild Honey',
    nameZh: '平逢之山',
    pinyin: 'Píngféng zhī Shān',
    category: 'location',
    realm: 'central',
    chapterZh: '中次六经 · 平逢之山',
    chapterEn: 'Classic of the Central Mountains, VI',
    coordinates: { x: -12.0, z: -1.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#C9963B',
    omenOrNature: 'Central Plains Limestone Bluff Overlooking the Yi & Luo Valleys',
    summary:
      'Inaugural summit of the Sixth Central Mountains Scroll overlooking the Yi and Luo rivers to the south and Mount Gucheng to the east—housing the two-headed honey-lodge deity Jiaochong within golden cliffside comb sanctuaries.',
    historicalDescription: [
      'Positioned west of Mount Taishi above the Yi-Luo confluence ("平逢之山，南望伊洛，东望谷城之山"), Mount Pingfeng forms the eastern-facing landmark sightline connecting Central China’s sacred river basins.',
      'Worshipers ascended its stepped cliffs bearing unslain roosters in bloodless apicultural rites to honor the stinging-insect sovereign Jiaochong.',
    ],
    originalChinese:
      '《中次六经》缟羝山之首，曰平逢之山，南望伊洛，东望谷城之山，无草木，无水，多沙石。有神焉，其状如人而二首，名曰骄虫，是为螫虫，实惟蜂蜜之庐。',
    englishTranslation:
      'First of the Gaodi range in the Sixth Central Classic is Mount Pingfeng, gazing south to the Yi and Luo and east to Mount Gucheng; bare of trees and streams, rich in sand and stone, it houses the two-headed spirit Jiaochong, master of the honeybee lodge.',
    appearanceOrGeography:
      'Twin-humped limestone ridge notched with golden honeycomb cliff niches overlooking Central Plains valleys.',
    culturalSignificance:
      'Anchors the Central Mountains directional sightline toward Mount Gucheng and houses Jiaochong.',
  },
  {
    id: 'mount-gucheng',
    catalogNumber: 'SHJ-SM02',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Gucheng — Valley-Citadel Peak',
    nameZh: '谷城之山',
    pinyin: 'Gǔchéng zhī Shān',
    category: 'location',
    realm: 'central',
    chapterZh: '中次六经 · 谷城之山',
    chapterEn: 'Classic of the Central Mountains, VI',
    coordinates: { x: -11.5, z: -8.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#7A8E62',
    omenOrNature: 'Walled Eastern Horizon Peak Gazed Upon from Mount Pingfeng',
    summary:
      'An eastern-flank Central Plains massif referenced directly from Mount Pingfeng ("东望谷城之山")—crowned with weathered citadel-like limestone ledges above the Luo-Yi river bend.',
    historicalDescription: [
      'Historically associated with Luoyang’s outer Gucheng ridge and classical accounts of Zhang Liang’s Yellow Stone Elder, Mount Gucheng serves in the Sixth Central Mountains Scroll as the explicit eastern horizon landmark seen from Mount Pingfeng.',
      'Stepped natural escarpments form fortress-like terraces clad in cypress scrub and pale yellow-stone crags.',
    ],
    originalChinese:
      '平逢之山，南望伊洛，东望谷城之山……谷城之山，其上多砆石，其下多金。',
    englishTranslation:
      'From Mount Pingfeng one looks south to the Yi and Luo and east toward Mount Gucheng—crowned with fine alabaster stone above and yellow gold seams below.',
    appearanceOrGeography:
      'Tiered bastion-walled sandstone peak capped with pale yellow-stone monoliths overlooking the central river valleys.',
    culturalSignificance:
      'Completes Mount Pingfeng’s explicit eastern geographic sightline in the Sixth Central Scroll.',
  },
  {
    id: 'mount-aoan',
    catalogNumber: 'SHJ-SM03',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Ao’an — Jade-Vein Peak of Xunchi',
    nameZh: '敖岸之山',
    pinyin: 'Áo’àn zhī Shān',
    category: 'location',
    realm: 'central',
    chapterZh: '中次三经 · 敖岸之山',
    chapterEn: 'Classic of the Central Mountains, III',
    coordinates: { x: -5.1, z: -4.9 },
    monumentStyle: 'jade_altar',
    accentHex: '#4E9E82',
    omenOrNature: 'Sunlit Jade & Ochre Mountain Sheltering Deity Xunchi & Four-Horned Fuzhu',
    summary:
      'Head peak of the Third Central Mountains Scroll overlooking the River-Forest to the north—bearing gleaming xunfu jade on its sunlit flank, red ochre and gold on its shade, and sheltering both Spirit Xunchi and the snow-white four-horned deer Fuzhu.',
    historicalDescription: [
      'Positioned close to the central Mount Song massif ("敖岸之山，其阳多㻬琈之玉，其阴多赭、黄金。神熏池居之……有兽焉，其状如白鹿而四角，名曰夫诸"), Mount Ao’an unites two famous Core and Saga entities on a single sacred hub.',
      'Polished emerald jade veins cleave through warm ochre foothills beside clear springs descending toward the Yellow River.',
    ],
    originalChinese:
      '《中次三经》萯山之首，曰敖岸之山，其阳多㻬琈之玉，其阴多赭、黄金。神熏池居之。是常出美玉……有兽焉，其状如白鹿而四角，名曰夫诸，见则其邑大水。',
    englishTranslation:
      'First of the Bei range in the Third Central Classic is Mount Ao’an, rich in fine jade on its sunny slope and ochre and yellow gold on its shaded slope; the spirit Xunchi dwells here, fine jade issues continually forth, and the four-horned white deer Fuzhu haunts its slopes.',
    appearanceOrGeography:
      'Luminous emerald-jade outcrop crowned with ochre-gold mineral cliffs and a carved lapidary shrine.',
    culturalSignificance:
      'Reunites resident deity Xunchi and omen stag Fuzhu on their canonical shared mountain.',
  },
  {
    id: 'mount-huaijiang',
    catalogNumber: 'SHJ-SM04',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Huaijiang — Emperor’s Level Garden',
    nameZh: '槐江之山',
    pinyin: 'Huáijiāng zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经 · 槐江之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -26.5, z: -22.8 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#B68A45',
    omenOrNature: 'Hanging Terrace Directly North of Kunlun Guarded by Yingzhao',
    summary:
      'Grand terraced peak north of Mount Kunlun ("南望昆仑，其光熊熊，其气魂魂") hosting the Supreme Emperor’s Level Garden (Pingpu), bright azure male-realgar springs, and winged horse-guardian Yingzhao.',
    historicalDescription: [
      'Positioned immediately north of Mount Kunlun along the Third Western Mountains Scroll, Mount Huaijiang commands a dazzling view southward toward Kunlun’s blazing aura while looking east toward Mount Heng and west toward Great Marsh.',
      'From its jade-tiered imperial garden terraces, winged Yingzhao rides out daily to inspect all Four Seas.',
    ],
    originalChinese:
      '又西三百二十里，曰槐江之山……实惟帝之平圃，神英招司之……南望昆仑，其光熊熊，其气魂魂。',
    englishTranslation:
      'Three hundred twenty li farther west rises Mount Huaijiang—truly the Level Garden of the Supreme Emperor, governed by the spirit Yingzhao; looking south toward Kunlun, its radiance blazes bright and its vapor surges vast.',
    appearanceOrGeography:
      'Stepped imperial garden mountain north of Kunlun framed by realgar-azure terraces and celestial gates.',
    culturalSignificance:
      'Canonical sightline peak anchoring Kunlun’s northern approach and Yingzhao’s true abode.',
  },
  {
    id: 'mount-shushu',
    catalogNumber: 'SHJ-SM05',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Shushu — Crag of Bound Minister Wei',
    nameZh: '疏属之山',
    pinyin: 'Shūshǔ zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '海内西经 · 疏属之山',
    chapterEn: 'Classic Within the Western Sea',
    coordinates: { x: -109.0, z: -73.5 },
    monumentStyle: 'broken_pillar',
    accentHex: '#7A5442',
    omenOrNature: 'Northwestern Execution Crag Where Erfu’s Minister Wei Was Fettered',
    summary:
      'A stark stone massif standing explicitly northwest of Mount Guanti ("在开题西北") and south of the Ghost Country—famous for the ancient pine and subterranean stone chamber where the Supreme Emperor chained Minister Wei after Yayu’s slaying.',
    historicalDescription: [
      'Anchored with exact compass bearings in the Classic Within the Western Sea ("在开题西北"), Mount Shushu gained lasting historical fame during the Han dynasty when Liu Xiang identified an excavated chained giant from its passage.',
      'Gnarled iron-wood pines cling beside split basalt crags ringed by bronze fetters.',
    ],
    originalChinese:
      '贰负之臣曰危，危与贰负杀窫窳。帝乃梏之疏属之山，桎其右足，反缚两手与发，系之山上木。在开题西北。',
    englishTranslation:
      'Erfu’s minister was named Wei; Wei and Erfu slew Yayu, whereupon the Emperor fettered him upon Mount Shushu, shackling his right foot and lashing both hands and hair to a tree atop the peak northwest of Kaiti (Guanti).',
    appearanceOrGeography:
      'Split dark basalt summit crowned by a twisted ancient pine and broken bronze shackle pillars.',
    culturalSignificance:
      'Fixes Wei’s exact northwest relationship to Mount Guanti and southern relationship to Ghost Country.',
  },
  {
    id: 'mount-shewu',
    catalogNumber: 'SHJ-SM06',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Shewu — Serpent-Shaman Altar Peak',
    nameZh: '蛇巫之山',
    pinyin: 'Shéwū zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '大荒西经 · 蛇巫之山',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -84.0, z: -68.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#4F7A6D',
    omenOrNature: 'Western Wilderness Peak Where Shaman-Priesthood Dances Before Xiwangmu',
    summary:
      'Sacred western ridge referenced in Great Wilderness West where one looks northward upon Xiwangmu’s altar while a green-clad shaman deity clutches crimson serpents and guards the northern desert pass.',
    historicalDescription: [
      'Positioned along the northwestern desert margin south of Mount Guanti and east of the Jianghan River ("大荒之中，有山名曰蛇巫之山，上有人操杯而东向立"), Mount Shewu preserves one of the classic’s vivid shamanic tableaux.',
      'Carved serpent-coil basalt pillars frame an eastward-facing ritual libation altar.',
    ],
    originalChinese:
      '大荒之中，有山名曰蛇巫之山，上有人操杯而东向立。一曰龟山。',
    englishTranslation:
      'Within the Great Wilderness stands a mountain named Mount Shewu (Serpent-Shaman Mountain), atop which a figure stands facing east while holding a ritual chalice.',
    appearanceOrGeography:
      'Stepped desert sandstone summit ringed by carved serpent stelae and an eastward-facing libation dais.',
    culturalSignificance:
      'Completes the western river-and-mountain network adjacent to the Jianghan River and Guanti.',
  },
  {
    id: 'mount-changliu',
    catalogNumber: 'SHJ-SM07',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Changliu — Palace of Sunset Rays',
    nameZh: '长留之山',
    pinyin: 'Chángliú zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经 · 长留之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -94.0, z: 22.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#D88D48',
    omenOrNature: 'Patterned-Jade Sanctuary of White Sovereign Shaohao & Spirit Weishi',
    summary:
      'Western dusk sanctuary two hundred li west of Mount Sanwei where White Sovereign Shaohao and sunset-steward Weishi regulate the reflected evening sunbeams—where all beasts wear patterned tails and all birds wear patterned heads.',
    historicalDescription: [
      'Elevated as a dedicated mountain hub in the Third Western Mountains Scroll ("又西二百里，曰长留之山，其神白帝少昊居之……实惟员神磈氏之宫"), Mount Changliu unites Shaohao and Weishi inside one shared jade palace summit.',
      'A carved twilight dial frames layered patterned-jade ridges catching low western light.',
    ],
    originalChinese:
      '又西二百里，曰长留之山，其神白帝少昊居之。其兽皆文尾，其鸟皆文首。是多文玉石。实惟员神磈氏之宫。是神也，主司反景。',
    englishTranslation:
      'Two hundred li farther west rises Mount Changliu, where White Sovereign Shaohao dwells; all its beasts have patterned tails and all its birds patterned heads, patterned jade abounds, and it serves as the palace of Round Spirit Weishi governing the reflected evening rays.',
    appearanceOrGeography:
      'Patterned-jade ridge crowned with a bronze sunset horizon dial and twin twilight gates.',
    culturalSignificance:
      'Unites Shaohao and Weishi on their shared Western Mountains sanctuary.',
  },
  {
    id: 'mount-yin',
    catalogNumber: 'SHJ-SM08',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Yin — Peak of the Zhuoyu Cowries & Tiangou',
    nameZh: '阴山',
    pinyin: 'Yīnshān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经 · 阴山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -70.0, z: -18.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#8E8479',
    omenOrNature: 'Western Shifting-Sands Headland Giving Birth to Zhuoyu River & Tiangou',
    summary:
      'Shadowed western peak three hundred li beyond Mount Zhang’e ("又西三百里，曰阴山")—headwaters of the Zhuoyu River pouring south into cowrie-rich Fan Marsh, and ancestral lair of the white-headed misfortune-warding guardian Tiangou.',
    historicalDescription: [
      'Seated directly west of Zheng’s Mount Zhang’e and Kunlun along the Third Western Mountains sequence, Mount Yin anchors Tiangou’s canonical mountain and water source.',
      'Slate-grey western ridge slopes shelter pale cowrie-shell basins beside clear mountain springs.',
    ],
    originalChinese:
      '又西三百里，曰阴山。浊浴之水出焉，而南流注于蕃泽，其中多文贝。有兽焉，其状如狸而白首，名曰天狗，其音如榴榴，可以御凶。',
    englishTranslation:
      'Three hundred li farther west rises Mount Yin. The Zhuoyu River issues from it and flows south into Fan Marsh abounding in patterned cowries; there dwells the white-headed guardian beast Tiangou.',
    appearanceOrGeography:
      'Dark slate western crag etched with silver springs and patterned cowrie-shell terraces.',
    culturalSignificance:
      'Restores Mount Yin as the dedicated mountain hub of Tiangou and headwater of the Zhuoyu stream.',
  },
  {
    id: 'mount-you',
    catalogNumber: 'SHJ-SM09',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount You — Peak of the Setting Sun',
    nameZh: '泑山',
    pinyin: 'Yǒushān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经 · 泑山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -120.5, z: -29.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#C65E38',
    omenOrNature: 'Westernmost Dusk Observatory Where Autumn God Rushou Watches Sunset',
    summary:
      'Western sunset sentinel ("西望日之所入，其气员，神红光之所司也")—rich in azure greenstone and crimson ochre, where Autumn Sovereign Rushou rides twin dragons to preside over the glowing orb of twilight.',
    historicalDescription: [
      'Positioned two hundred ninety li west of Mount Buzhou in the Third Western Mountains Scroll, Mount You corrects the misplacement of Rushou inside Mount Buzhou by giving the Autumn God his own true sunset peak.',
      'An open western dusk-arch frames circular red solar glow above copper-ochre cliffs.',
    ],
    originalChinese:
      '又西二百九十里，曰泑山，神蓐收居之。其上多婴短之玉，其阳多瑾瑜之玉，其阴多青雄黄。是山也，西望日之所入，其气员，神红光之所司也。',
    englishTranslation:
      'Two hundred ninety li farther west stands Mount You, where the spirit Rushou dwells; from this mountain one gazes west to where the sun enters, and its sphere of radiance is governed by the god of Crimson Light.',
    appearanceOrGeography:
      'Ochre-and-realgar cliff crest pierced by a circular bronze sunset portal facing the western sea.',
    culturalSignificance:
      'Restores Autumn God Rushou’s true canonical peak at the western threshold of dusk.',
  },
  {
    id: 'mount-chongwu',
    catalogNumber: 'SHJ-SM10',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Chongwu — Gateway to the River Source',
    nameZh: '崇吾之山',
    pinyin: 'Chóngwú zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经 · 崇吾之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -118.0, z: -22.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#6F889A',
    omenOrNature: 'Inaugural Peak of Scroll 2 Part III Shared by Stone-Throwing Jufu & Paired Manman',
    summary:
      'First mountain of the Third Western Mountains Scroll overlooking Emperor’s Lower Capital to the south and Zhongling’s marshes to the north—famous for golden beryl groves inhabited by both the stone-hurling ape Jufu and the one-winged paired ducks Manman.',
    historicalDescription: [
      'Opening one of the richest sections of the entire Shan Hai Jing ("《西次三经》之首，曰崇吾之山，在河之南"), Mount Chongwu brings together Jufu and Manman, previously scattered at distant coordinates, onto their single ancestral peak.',
      'Broad granite talus ridges overlook a dry desert boulder chute where Manman pairs take wing.',
    ],
    originalChinese:
      '《西次三经》之首，曰崇吾之山，在河之南……有兽焉，其状如禺而文臂，豹虎而善投，名曰举父。有鸟焉，其状如凫，而一翼一目，相得乃飞，名曰蛮蛮，见则天下大水。',
    englishTranslation:
      'First of the Third Western Mountains Classic is Mount Chongwu south of the River; there dwells the stone-hurling spotted ape Jufu and the single-winged paired duck Manman whose united flight foretells floods.',
    appearanceOrGeography:
      'Granite western bastion strewn with throwing boulders and carved twin-wing duck relief stones.',
    culturalSignificance:
      'Reunites Jufu and Manman on the inaugural mountain of the Kunlun-chapter sequence.',
  },
  {
    id: 'mount-ling',
    catalogNumber: 'SHJ-SM11',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Ling — Celestial Stairway of the Ten Shamans',
    nameZh: '灵山',
    pinyin: 'Língshān',
    category: 'location',
    realm: 'west',
    chapterZh: '大荒西经 · 灵山',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -128.0, z: 16.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#3A8D7B',
    omenOrNature: 'Hundred-Herb Sky-Ladder Ascended & Descended by Shaman Xian & Shaman Peng',
    summary:
      'Towering shamanic mountain in the Great Wilderness West explicitly cited across Scroll 11 and Scroll 16 as the cosmic stairway where Wu Xian, Wu Peng, and the Ten Shamans ascend and descend amid all medicinal herbs of earth.',
    historicalDescription: [
      'Celebrated as China’s foremost pharmacological peak ("十巫从此升降，百药爰在"), Mount Ling stands on the outer western ridge flanked by medicinal herb terraces and basalt sky-steps.',
      'Ten stone ritual plinths spiral up toward a mist-ringed herbal mortar altar at the summit.',
    ],
    originalChinese:
      '大荒之中，有山名曰丰沮玉门，日月所入。有灵山，巫咸、巫即、巫朌、巫彭、巫姑、巫真、巫礼、巫抵、巫谢、巫罗十巫，从此升降，百药爰在。',
    englishTranslation:
      'Amid the Great Wilderness rises Mount Ling, where Wu Xian, Wu Ji, Wu Fen, Wu Peng, Wu Gu, Wu Zhen, Wu Li, Wu Di, Wu Xie, and Wu Luo—the Ten Shamans—ascend and descend between earth and heaven, and where every healing herb abides.',
    appearanceOrGeography:
      'Spiraling ten-step stone sky-stairway peak terraced with jade herb gardens and a summit elixir mortar.',
    culturalSignificance:
      'Sacrosanct origin peak of Chinese herbal pharmacology and the Ten Shamans guild.',
  },
  {
    id: 'mount-feng',
    catalogNumber: 'SHJ-SM12',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Feng — Peak of the Nine Frost Bells',
    nameZh: '丰山',
    pinyin: 'Fēngshān',
    category: 'location',
    realm: 'south',
    chapterZh: '中次十一经 · 丰山',
    chapterEn: 'Classic of the Central Mountains, XI',
    coordinates: { x: 8.0, z: 118.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#5CA8B8',
    omenOrNature: 'Frost-Ringing Southern Mountain Shared by Spirit Gengfu & Gibbon Yonghe',
    summary:
      'Famous oak-forested peak of the Eleventh Central Mountains Scroll housing both the radiant abyssal spirit Gengfu and the scarlet-eyed gibbon Yonghe, crowned by nine bronze bells that chime spontaneously when autumn frost descends.',
    historicalDescription: [
      'Previously split cleanly in half across East and South realms, Gengfu and Yonghe are united upon their canonical southern peak ("又东南三百里，曰丰山……有兽焉，其状如猿……名曰雍和……神耕父处之，常游清泠之渊……有九钟焉，是知霜鸣").',
      'An arched jade bell-rack suspends nine frost-chime bells above the glowing Clear Cold Abyss.',
    ],
    originalChinese:
      '又东南三百里，曰丰山。有兽焉，其状如猿，赤目、赤喙、黄身，名曰雍和，见则国有大恐。神耕父处之，常游清泠之渊，出入有光……有九钟焉，是知霜鸣。',
    englishTranslation:
      'Three hundred li southeast stands Mount Feng; there dwells the yellow gibbon Yonghe, and the luminous spirit Gengfu roams the Clear Cold Abyss, while nine sacred bells upon the peak chime unbidden when frost settles.',
    appearanceOrGeography:
      'Frosted southern granite peak housing a cold cyan abyss beneath an arched rack of nine bronze chime bells.',
    culturalSignificance:
      'Resolves the split between Gengfu and Yonghe and celebrates the poetic Nine Frost Bells.',
  },
  {
    id: 'mount-gui',
    catalogNumber: 'SHJ-SM13',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Gui — Cabinet Peak of Southern Waters',
    nameZh: '柜山',
    pinyin: 'Guìshān',
    category: 'location',
    realm: 'south',
    chapterZh: '南次二经 · 柜山',
    chapterEn: 'Classic of the Southern Mountains, II',
    coordinates: { x: -10.0, z: 98.0 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#8C6239',
    omenOrNature: 'Inaugural Peak of Southern Mountains II Guarded by Lili & Human-Handed Zhu',
    summary:
      'Steep squared headland opening the Second Southern Mountains Scroll overlooking the Liu River west and Eastern Flow south—where both the earthworks swine Lili and the human-handed kite Zhu dwell side by side.',
    historicalDescription: [
      'Opening the Second Southern Scroll ("《南次二经》之首，曰柜山，西临流黄，北望诸𣬈，东望长右"), Mount Gui anchors Changyou’s western view while reuniting Lili and Zhu-bird on their shared ancestral ridge.',
      'Block-like cabinet-shaped granite cliffs rise steeply from red-ochre southern foothill terraces.',
    ],
    originalChinese:
      '《南次二经》之首，曰柜山，西临流黄，北望诸𣬈，东望长右。英水出焉……有兽焉，其状如豚，有距……其名曰狸力……有鸟焉，其状如鸱而人手……其名曰鴸。',
    englishTranslation:
      'First of the Second Southern Classic rises Mount Gui, looking east toward Changyou; the Ying River issues there, and upon its slopes dwell the spurred earthworks swine Lili and the human-handed kite Zhu.',
    appearanceOrGeography:
      'Square-shouldered cabinet-like granite bluff terraced with bronze-ochre ledges overlooking southern streams.',
    culturalSignificance:
      'Unites Lili and Zhu-bird and anchors Changyou’s canonical directional relationship.',
  },
  {
    id: 'mount-jiuyi',
    catalogNumber: 'SHJ-SM14',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Jiuyi — Nine-Doubts Peak of Emperor Shun',
    nameZh: '九嶷山',
    pinyin: 'Jiǔyí Shān',
    category: 'location',
    realm: 'south',
    chapterZh: '海内经 · 苍梧 · 九嶷山',
    chapterEn: 'Classic Within the Seas · Cangwu Abyss',
    coordinates: { x: 1.9, z: 71.5 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#4F8C7A',
    omenOrNature: 'Nine Indistinguishable Emerald Summits Marking Shun’s Resting Place',
    summary:
      'Iconic nine-peaked range rising within the Abyss of Cangwu explicitly cited by Emperor Shun’s chronicle ("苍梧之渊，其中有九嶷山，舜之所葬")—whose nine nearly identical mist-veiled crests caused travelers to doubt which summit held the sage’s tomb.',
    historicalDescription: [
      'Rising northeast of Mount Cangwu along the Changsha-Lingling borderlands in Scroll 18, Mount Jiuyi became one of South China’s supreme sacred landscapes in both Li Sao and Tang-Song poetry.',
      'Nine clustered emerald-jade pinnacles emerge around a central cloud-ringed sage stele.',
    ],
    originalChinese:
      '南方苍梧之丘，苍梧之渊，其中有九嶷山，舜之所葬，在长沙零陵界中。',
    englishTranslation:
      'In the south rise the Mound and Abyss of Cangwu, within which stands Nine-Doubts Mountain (Jiuyi), burial place of Emperor Shun on the border of Changsha and Lingling.',
    appearanceOrGeography:
      'Cluster of nine near-identical mist-crowned green-jade peaks encircling a quiet stone memorial terrace.',
    culturalSignificance:
      'Foremost sacred mountain of Shun’s southern mausoleum tradition alongside Mount Cangwu.',
  },
  {
    id: 'mount-rongtian',
    catalogNumber: 'SHJ-SM15',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Rongtian — Sky-Welding Source of the Zegeng',
    nameZh: '融天之山',
    pinyin: 'Róngtiān zhī Shān',
    category: 'location',
    realm: 'south',
    chapterZh: '南次三经 · 融天之山',
    chapterEn: 'Classic of the Southern Mountains, III',
    coordinates: { x: 15.0, z: 110.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#5F927C',
    omenOrNature: 'Southern Ridge West of Zegeng Waters Piercing Sunlit Mist',
    summary:
      'Lofty southern ridge explicitly preserved as the headwaters of the Zegeng River ("融天之山，则更之水出焉，而南流注于海")—rising immediately west of the Zegeng stream on the verdant southern sea margin.',
    historicalDescription: [
      'Restored directly alongside the southern Zegeng River already mapped in the Sacred Waters pack, Mount Rongtian anchors one of the major southern coastal watersheds in the Third Southern Mountains Scroll.',
      'Twin sunlit sandstone ridges frame a foaming mountain spring tumbling eastward toward the sea channel.',
    ],
    originalChinese:
      '又东五百里，曰融天之山，其上多苍玉，其下多金。则更之水出焉，而南流注于海。',
    englishTranslation:
      'Five hundred li farther east rises Mount Rongtian, rich in dark-green jade above and gold below; the Zegeng River issues from it and flows south into the sea.',
    appearanceOrGeography:
      'Towering dark-jade southern mountain crest cut by a sunlit spring channel descending toward the sea.',
    culturalSignificance:
      'Restores the canonical mountain source of the Zegeng River in the Southern Mountains sequence.',
  },
  {
    id: 'mount-dai',
    catalogNumber: 'SHJ-SM16',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Dai — Jasper Peak of Huanshu & Qiji',
    nameZh: '带山',
    pinyin: 'Dàishān',
    category: 'location',
    realm: 'north',
    chapterZh: '北山经 · 带山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: 4.0, z: -24.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#4E8E85',
    omenOrNature: 'Northern Mountain Shared by Unicorn Steed Huanshu & Five-Hued Crow Qiji',
    summary:
      'Northern range rich in white jade on its crest and blue-green jasper (qingbi) below—housing both the fire-warding single-horned steed Huanshu and the five-colored red-streaked crow Qiji.',
    historicalDescription: [
      'Uniting Huanshu (previously isolated in North) and Qiji (previously misplaced in East), Mount Dai restores the complete wildlife and mineral geology of the First Northern Mountains Scroll.',
      'Girdled bands of blue-green jasper encircle a terraced snow-jade crown.',
    ],
    originalChinese:
      '又北三百里，曰带山，其上多玉，其下多青碧。有兽焉，其状如马，一角有错，其名曰䑏疏，可以辟火。有鸟焉，其状如乌，五采而赤文，名曰鵸䳜……食之不疽。',
    englishTranslation:
      'Three hundred li farther north stands Mount Dai, rich in jade above and blue-green jasper below; upon it dwell the grooved-horn fire-warding steed Huanshu and the five-colored crow Qiji.',
    appearanceOrGeography:
      'Girdled mountain wrapped in bands of blue-green jasper beneath a pale northern white-jade peak.',
    culturalSignificance:
      'Resolves the East/North split between Huanshu and Qiji on their shared northern peak.',
  },
  {
    id: 'mount-shanzhang',
    catalogNumber: 'SHJ-SM17',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Shanzhang — Bare Crag of Zhujian & Baiye',
    nameZh: '单张之山',
    pinyin: 'Dānzhāng zhī Shān',
    category: 'location',
    realm: 'north',
    chapterZh: '北次二经 · 单张之山',
    chapterEn: 'Classic of the Northern Mountains, II',
    coordinates: { x: 22.5, z: -31.5 },
    monumentStyle: 'broken_pillar',
    accentHex: '#7A6858',
    omenOrNature: 'Treeless Northern Frontier Peak Shared by Roaring Zhujian & White-Winged Baiye',
    summary:
      'Stark barren ridge three hundred twenty li north in the Second Northern Mountains Scroll ("其上无草木")—wind-scoured granite home shared by the one-eyed leopard Zhujian and the white-winged healing pheasant Baiye.',
    historicalDescription: [
      'Previously represented solely by Zhujian while Baiye stood far to the west, Mount Shanzhang unifies both canonical inhabitants atop its treeless northern crag.',
      'Sharp wind-carved basalt fins jut nakedly above slate scree without a blade of grass.',
    ],
    originalChinese:
      '又北三百二十里，曰单张之山，其上无草木。有兽焉……名曰诸犍……有鸟焉，其状如雉，而文首、白翼、黄足，名曰白鵺，食之已嗌痛，可以已痸。',
    englishTranslation:
      'Three hundred twenty li farther north stands Mount Shanzhang, bare of grass and trees; upon it dwell the howling leopard Zhujian and the white-winged pheasant Baiye.',
    appearanceOrGeography:
      'Stark vegetationless slate-and-granite knife-edge ridge swept clean by northern winds.',
    culturalSignificance:
      'Unifies northern companions Zhujian and Baiye on their bare Second Northern Scroll mountain.',
  },
  {
    id: 'mount-di',
    catalogNumber: 'SHJ-SM18',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Di — Sovereign Slope of Yao & Ku',
    nameZh: '狄山',
    pinyin: 'Díshān',
    category: 'location',
    realm: 'north',
    chapterZh: '海外南经 · 大荒北经 · 狄山',
    chapterEn: 'Beyond the Southern Sea · Great Wilderness, North',
    coordinates: { x: 30.5, z: -102.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#B68A45',
    omenOrNature: 'Sacred Burial Peak With Emperor Yao on the Sunny Slope & Emperor Ku on the Shade',
    summary:
      'Celebrated burial mountain explicitly cited in the chronicles of both Emperor Yao and Emperor Ku ("狄山，帝尧葬于阳，帝喾葬于阴")—facing south toward Yao’s sunlit terrace and backed northward against Ku’s shaded slope.',
    historicalDescription: [
      'Uniting the Overseas South and Great Wilderness North traditions of the Two Sage Sovereigns, Mount Di anchors the exact north-south yin-yang alignment between Emperor Yao’s southern tomb and Emperor Ku’s northern terrace.',
      'Two opposing jade burial steps—gilded south face and frosted northern shade—crown a flat-topped sovereign mound.',
    ],
    originalChinese:
      '狄山，帝尧葬于阳，帝喾葬于阴。爰有熊、罴、文虎、蜼、豹、离朱、视肉、虖交。其范林方三百里。',
    englishTranslation:
      'Upon Mount Di, Emperor Yao rests upon the sunlit southern slope and Emperor Ku upon the shaded northern slope; there abide bears, striped tigers, leopards, Lizhu, and Shirou amid a three-hundred-li forest.',
    appearanceOrGeography:
      'Dual-aspect sovereign mountain with a golden south-facing burial dais and shadowed northern slate steps.',
    culturalSignificance:
      'Establishes the exact sunny-south / shaded-north sovereign topography shared by Yao and Ku.',
  },
  {
    id: 'mount-daxuan',
    catalogNumber: 'SHJ-SM19',
    packId: 'sacred-mountains',
    placementMode: 'world',
    nameEn: 'Mount Daxuan — Peak of the Dark Mound',
    nameZh: '大玄之山',
    pinyin: 'Dàxuán zhī Shān',
    category: 'location',
    realm: 'north',
    chapterZh: '海内经 · 大玄之山',
    chapterEn: 'Classic Within the Seas',
    coordinates: { x: 58.0, z: -112.0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#2C3F4D',
    omenOrNature: 'Obsidian Northern Peak Linked to Mount Youdu & Horse-Hooved Dingling',
    summary:
      'Far-northeastern ink-stone peak explicitly recorded in Scroll 18 right beside Mount Youdu and Dingling Country ("有幽都之山……有大玄之山……有钉灵之国")—crowned with dark xuan-basalt spires overlooking the polar sea.',
    historicalDescription: [
      'Balancing Mount Youdu across the far northeastern shore of the Northern Sea region, Mount Daxuan anchors the dark-mound peoples ("玄丘之民") and fleet horse-hooved Dingling riders of the final scroll.',
      'Tall obsidian basalt columns rise above frosted polar scree beside dark jade shrine stones.',
    ],
    originalChinese:
      '北海之内，有山，名曰幽都之山，黑水出焉……有大玄之山。有玄丘之民。有大幽之国。有赤胫之民。有钉灵之国。',
    englishTranslation:
      'Within the Northern Sea rises Mount Youdu... There stands Great Dark Mountain (Mount Daxuan), home of the People of the Dark Mound, alongside the Country of Great Darkness and the Dingling Country.',
    appearanceOrGeography:
      'Cluster of deep obsidian basalt spires emerging from frosted northeastern polar slate.',
    culturalSignificance:
      'Completes the northeastern Scroll 18 mountain sequence referenced by Mount Youdu and Dingling.',
  },
];
