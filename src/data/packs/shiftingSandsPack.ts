import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Shifting Sands & Western Desert Chronicles (流沙西荒志)
 * Sixteen canonical entries explicitly situated within, beside, or beyond the
 * Shifting Sands (流沙) across the flat Inner Western dunes and the expanded
 * Great Western Wilderness desert:
 * - 14 World landmarks (3 Inner Shifting Sands nations, 11 Outer Great Western Desert realms & peaks)
 * - 2 Nested Desert Fauna (`placementMode: 'nested'` under Mount Guanti)
 */
export const SHIFTING_SANDS_PACK_ORDER = 12;

export const SHIFTING_SANDS_ENTITIES: readonly ShanHaiEntity[] = [
  // ================= INNER SHIFTING SANDS REALMS (WORLD, 3) =================
  {
    id: 'heshi',
    catalogNumber: 'SHJ-SS01',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Country of Heshi (Ravine Market in the Sands)',
    nameZh: '壑市之国',
    pinyin: 'Hèshì zhī Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海内经',
    chapterEn: 'Classic Within the Seas',
    coordinates: { x: -46.3, z: 11.5 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#C79B52',
    omenOrNature: 'Desert Bazaar Citadel Anchoring the Western Sea Within the Shifting Sands',
    summary:
      'Ancient desert market state nestled directly inside the wind-swept dunes of the inner Shifting Sands—where bronze-capped caravans exchange jade, spice, and desert salt beneath scalloped sandstone arcades.',
    historicalDescription: [
      'Recorded concisely in the Classic Within the Seas ("西海之内，流沙之中，有国名曰壑市"), Heshi ("Ravine Market") preserves memory of oasis trading settlements thriving inside the western sand sea.',
      'Across the flattened golden apron west of Kunlun, a terraced sandstone caravanserai with stepped trading pavilions and wind-bannered desert gates stands amid rippled sandbanks.',
    ],
    originalChinese: '西海之内，流沙之中，有国名曰壑市。',
    englishTranslation:
      'Within the Western Sea, amidst the Shifting Sands, there is a country named Heshi (Ravine Market).',
    appearanceOrGeography:
      'Sandstone caravanserai gate and tiered caravan bazaar terrace resting on open golden Shifting Sands.',
    culturalSignificance:
      'Iconic Shan Hai Jing witness to fortified market-oases situated deep within the inner Shifting Sands.',
  },
  {
    id: 'zhunduan',
    catalogNumber: 'SHJ-SS02',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Zhunduan & Xirong — Twin States in the Shifting Sands',
    nameZh: '埻端 · 玺蓉之国',
    pinyin: 'Zhǔnduān · Xǐróng',
    category: 'location',
    realm: 'west',
    chapterZh: '海内东经',
    chapterEn: 'Classic Within the Eastern Sea (Shifting Sands Appendix)',
    coordinates: { x: -37.5, z: 25.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#D1A963',
    omenOrNature: 'Twin Seal-Carved Desert Precincts Southeast of the Kunlun Ruins',
    summary:
      'Paired principalities recorded within the Shifting Sands southeast of the Kunlun massif—autonomous desert precincts marked by wind-carved boundary stelae and a twin imperial seal pavilion ("玺") guarding the southern dunes.',
    historicalDescription: [
      'Catalogued in the Shifting Sands appendix of Hai Nei Dong Jing ("国在流沙中者埻端、玺蓉，在昆仑虚东南。一曰海内之郡，不为郡县，在流沙中"), Zhunduan and Xirong denote ancient frontier communities outside formal commanderies.',
      'Set on the golden southwestern dune apron south of Kunlun, paired bronze boundary pillars flank a lotus-crowned jade seal shrine half-wreathed in drifted sand.',
    ],
    originalChinese:
      '国在流沙中者埻端、玺蓉，在昆仑虚东南。一曰海内之郡，不为郡县，在流沙中。',
    englishTranslation:
      'The countries situated within the Shifting Sands are Zhunduan and Xirong, southeast of the Kunlun Ruins. Some say they are inner districts that do not serve as imperial commanderies or counties, lying amidst the Shifting Sands.',
    appearanceOrGeography:
      'Twin carved sandstone boundary stelae framing a jade-sealed desert altar terrace.',
    culturalSignificance:
      'Attests to independent sand-basin polities located directly within the Shifting Sands southeast of Kunlun.',
  },
  {
    id: 'chaoyun',
    catalogNumber: 'SHJ-SS03',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Country of Chaoyun (Morning Clouds)',
    nameZh: '朝云之国',
    pinyin: 'Cháoyún zhī Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海内经',
    chapterEn: 'Classic Within the Seas',
    coordinates: { x: -46.2, z: 4.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#E0AE6A',
    omenOrNature: 'Rose-Lit Oasis Citadel Between the Shifting Sands and Black River',
    summary:
      'Sunlit desert state lying on the golden plain between the eastern margin of the Shifting Sands and the western bank of the Black River—crowned with cloud-scroll roof ridges catching dawn light over wind-rippled dunes.',
    historicalDescription: [
      'Placed immediately alongside Sizhi in the Classic Within the Seas ("流沙之东，黑水之西，有朝云之国、司彘之国"), Chaoyun marks the fertile desert borderland watered by Kunlun runoff before the sand sea deepens westward.',
      'Twin alabaster-and-vermilion watchtowers linked by a cloud-carved stone bridge overlook smooth golden dunes.',
    ],
    originalChinese: '流沙之东，黑水之西，有朝云之国、司彘之国。',
    englishTranslation:
      'East of the Shifting Sands and west of the Black River lie the Country of Chaoyun (Morning Clouds) and the Country of Sizhi.',
    appearanceOrGeography:
      'Twin cloud-corniced desert towers and alabaster terrace rising above flat sunlit sands.',
    culturalSignificance:
      'Key eastern gateway state bridging the Black River valley and the broader Shifting Sands desert.',
  },

  // ================= OUTER GREAT WESTERN DESERT LANDMARKS (WORLD, 11) =================
  {
    id: 'mount-guanti',
    catalogNumber: 'SHJ-SS04',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Mount Guanti (Desert Summit Above the Sands)',
    nameZh: '灌题之山',
    pinyin: 'Guàntí zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '北山经 · 北次一经',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -90.0, z: -58.0 },
    monumentStyle: 'zhongshan_beacon',
    accentHex: '#A67A4B',
    omenOrNature: 'Shaggy Desert Crag Overlooking Vast Shifting Sands & Lodestone Streams',
    summary:
      'Rugged sandstone peak towering along the northwestern margin of the Shifting Sands—its flanks thick with hardy desert cudrania and ailanthus trees, while below its cliffs stretch vast drifting dunes where the Nafu ox-beast and Songsi pheasant roam.',
    historicalDescription: [
      'Described vividly in Bei Ci Yi Jing ("又北三百二十里，曰灌题之山，其上多樗柘，其下多流沙，多砥。有兽焉……名曰那父。有鸟焉……名曰竦斯。匠韩之水出焉，而西流注于泑泽，其中多磁石"), Mount Guanti explicitly anchors the Shifting Sands in the Mountain Classic itself.',
      'Stepped ochre-sandstone crags rise above drifting dunes, crowned by gnarled desert timber and lodestone boulders; zooming inward reveals both Nafu and Songsi.',
    ],
    originalChinese:
      '又北三百二十里，曰灌题之山，其上多樗柘，其下多流沙，多砥。有兽焉，其状如牛而白尾，其音如訆，名曰那父。有鸟焉，其狀如雌雉而人面，见人则跃，名曰竦斯，其鸣自呼也。匠韩之水出焉，而西流注于泑泽，其中多磁石。',
    englishTranslation:
      'Three hundred and twenty li further north stands Mount Guanti. On its summit grow many ailanthus and cudrania trees; below it lie vast Shifting Sands and whetstones. There dwells a beast like an ox with a white tail named Nafu, and a bird like a hen pheasant with a human face that leaps at the sight of people, named Songsi. From here the Jianghan River flows west into Youze Marsh, rich in lodestone.',
    appearanceOrGeography:
      'Stepped golden-ochre desert peak rising directly above broad sandbanks with lodestone spurs and desert trees.',
    culturalSignificance:
      'Primary Mountain Classic anchor proving the Shifting Sands form an expansive desert floor beneath isolated western peaks; habitat of Nafu and Songsi.',
  },
  {
    id: 'mount-yanhuo',
    catalogNumber: 'SHJ-SS05',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Mount Yanhuo (Blazing Fire Mountain Beyond the Sands)',
    nameZh: '炎火之山',
    pinyin: 'Yánhuǒ zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '大荒西经',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -69.0, z: -43.5 },
    monumentStyle: 'zhongshan_beacon',
    accentHex: '#DE5B2C',
    omenOrNature: 'Volcanic Desert Peak Beyond the Weak Water Whose Crest Ignites Anything Cast Upon It',
    summary:
      'Incandescent red-basalt mountain standing in the Great Western Wilderness beyond the Weak Water and Shifting Sands rim—so fierce with subterranean fire that any object cast onto its slopes bursts instantly into flame.',
    historicalDescription: [
      'Celebrated in Da Huang Xi Jing beside the Great Kunlun and Xiwangmu passage ("西海之南，流沙之滨……其下有弱水之渊环之，其外有炎火之山，投物辄然"), Mount Yanhuo forms a fiery natural barrier around the sacred western realm.',
      'Jagged blackened sandstone-basalt crags open at a glowing magma crater ringed by flickering sculpted tongues of eternal flame.',
    ],
    originalChinese:
      '西海之南，流沙之滨，赤水之後，黑水之前，有大山，名曰昆仑之丘……其下有弱水之渊环之，其外有炎火之山，投物辄然。',
    englishTranslation:
      'South of the Western Sea, along the shore of the Shifting Sands, beyond the Red Water and before the Black Water, stands the great Mount Kunlun... Encircling its base is the Abyss of Weak Water, and beyond that stands the Mountain of Blazing Fire: whatever is thrown upon it bursts instantly into flame.',
    appearanceOrGeography:
      'Scorched volcanic desert peak glowing with fissures and towering tongues of crimson fire.',
    culturalSignificance:
      'Famous fiery outer guardian of the Shifting Sands and Weak Water perimeter.',
  },
  {
    id: 'mount-niao',
    catalogNumber: 'SHJ-SS06',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Mount Niao (Bird Mountain West of the Sands)',
    nameZh: '鸟山',
    pinyin: 'Niǎoshān',
    category: 'location',
    realm: 'west',
    chapterZh: '海内经 · 北山经',
    chapterEn: 'Classic Within the Seas & Northern Mountains',
    coordinates: { x: -117.5, z: 39.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#C99B3B',
    omenOrNature: 'Desert Massif West of the Shifting Sands Issuing Three Treasure-Bearing Streams',
    summary:
      'Towering iron-and-jade ridge rising from the far western edge of the Shifting Sands—famous in the Classic Within the Seas as the birthplace of three bright streams swirling with liquid gold, xuan-gui gems, cinnabar, silver, and iron.',
    historicalDescription: [
      'Honored in Hai Nei Jing ("流沙之西，有鸟山者，三水出焉。爰有黄金、璿瑰、丹货、银铁，皆流于此中"), and echoed in Bei Shan Jing as a peak thick with mulberry and jade, Mount Niao marks the metalliferous mountain rim west of the Great Desert.',
      'Three glowing mineral channels—golden, cinnabar-red, and jade-blue—cascade down stratified sandstone spurs capped by an archaic stone bird crest.',
    ],
    originalChinese:
      '流沙之西，有鸟山者，三水出焉。爰有黄金、璿瑰、丹货、银铁，皆流于此中。',
    englishTranslation:
      'West of the Shifting Sands stands Bird Mountain, from which three streams issue forth; therein gold, xuan-gui gems, cinnabar-ochre, silver, and iron all flow within its waters.',
    appearanceOrGeography:
      'Desert ridge carved with three glowing mineral-water chutes of gold, cinnabar, and jade.',
    culturalSignificance:
      'Principal treasure-bearing mountain boundary marking the far western reach of the Shifting Sands.',
  },
  {
    id: 'daxia',
    catalogNumber: 'SHJ-SS07',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Country of Daxia (Great Xia Beyond the Sands)',
    nameZh: '大夏之国',
    pinyin: 'Dàxià zhī Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海内东经',
    chapterEn: 'Classic Within the Eastern Sea (Shifting Sands Appendix)',
    coordinates: { x: -89.5, z: -11.5 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#D8A24A',
    omenOrNature: 'Fabled Western Oasis Kingdom Beyond the Shifting Sands',
    summary:
      'Wide sunlit kingdom set upon the flat golden expanse of the outer Shifting Sands—famed across early Chinese geography as Daxia, where monumental stepped adobe-and-timber halls anchor trade trails across the western desert.',
    historicalDescription: [
      'Named at the head of the foreign desert kingdoms in Hai Nei Dong Jing ("国在流沙外者，大夏、竖沙、居繇、月支之国"), Daxia later fused mythic geography with historical Central Asia along the Silk Road.',
      'A broad pillared ceremonial hall with twin bronze incense braziers and flat desert courtyard walls sits squarely across the level western sand plain.',
    ],
    originalChinese: '国在流沙外者，大夏、竖沙、居繇、月支之国。',
    englishTranslation:
      'The countries beyond the Shifting Sands are Daxia, Shusha, Juyao, and Yuezhi.',
    appearanceOrGeography:
      'Broad flat-desert ceremonial citadel with colonnaded ochre walls and gilded eaves.',
    culturalSignificance:
      'Celebrated Silk-Road-precursor desert kingdom in classical Chinese cartography beyond the Shifting Sands.',
  },
  {
    id: 'baiyushan',
    catalogNumber: 'SHJ-SS08',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Western Barbarian White Jade Mountain',
    nameZh: '西胡白玉山',
    pinyin: 'Xīhú Báiyùshān',
    category: 'location',
    realm: 'west',
    chapterZh: '海内东经',
    chapterEn: 'Classic Within the Eastern Sea (Shifting Sands Appendix)',
    coordinates: { x: -77.5, z: -12.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#E8EEE6',
    omenOrNature: 'Gleaming White-Jade Outcrop Rising East of Daxia in the Western Sands',
    summary:
      'Luminous white-jade quarry peak jutting cleanly above the desert floor directly east of Daxia—celebrated as the western source of translucent mutton-fat jade carried eastward across the Shifting Sands.',
    historicalDescription: [
      'Positioned explicitly by compass relation in Hai Nei Dong Jing ("西胡白玉山在大夏东，苍梧在白玉山西南，皆在流沙西，昆仑虚东南"), White Jade Mountain links desert geography to early jade routes (like Khotan).',
      'Prismatic milky-jade crystal spires pierce a sun-baked sandstone mound ringed by chiselled extraction blocks.',
    ],
    originalChinese:
      '西胡白玉山在大夏东，苍梧在白玉山西南，皆在流沙西，昆仑虚东南。',
    englishTranslation:
      'White Jade Mountain of the Western Peoples stands east of Daxia, and Cangwu lies southwest of White Jade Mountain—all situated west of the Shifting Sands.',
    appearanceOrGeography:
      'Sun-bleached sandstone outcrop crowned with towering translucent white-jade crystal prisms.',
    culturalSignificance:
      'Classical geographic witness to Silk Road jade sources set amidst the Shifting Sands.',
  },
  {
    id: 'yuezhi',
    catalogNumber: 'SHJ-SS09',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Country of Yuezhi (Moon Lineage Beyond the Sands)',
    nameZh: '月支之国',
    pinyin: 'Yuèzhī zhī Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海内东经',
    chapterEn: 'Classic Within the Eastern Sea (Shifting Sands Appendix)',
    coordinates: { x: -122.0, z: 4.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#C7D3DF',
    omenOrNature: 'Far Western Nomad-Oasis Realm Beneath the Crescent Moon Beyond the Sands',
    summary:
      'Renowned western steppe-and-desert kingdom beyond the Shifting Sands—honoring the lunar crescent above silver-trimmed pavilion roofs and fast desert-bred mounts on the far western sand plain.',
    historicalDescription: [
      'Listed among the great western peoples outside the Shifting Sands ("国在流沙外者，大夏、竖沙、居繇、月支之国"), Yuezhi stands as one of the clearest historical bridges between the Shan Hai Jing and western frontier chronicles.',
      'A silver-eaved crescent shrine flanked by desert banner poles and tethered steppe steeds rises across the western sand basin.',
    ],
    originalChinese: '国在流沙外者，大夏、竖沙、居繇、月支之国。',
    englishTranslation:
      'The countries beyond the Shifting Sands are Daxia, Shusha, Juyao, and Yuezhi.',
    appearanceOrGeography:
      'Lunar-crescent topped desert pavilion with steppe banners and sandstone courtyard on flat dunes.',
    culturalSignificance:
      'Iconic far-western nation bridging Shan Hai Jing desert lore with early Central Asian history.',
  },
  {
    id: 'fanye',
    catalogNumber: 'SHJ-SS10',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Country of Fanye (Oasis of Broad Leaves)',
    nameZh: '氾叶之国',
    pinyin: 'Fányè zhī Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海内经',
    chapterEn: 'Classic Within the Seas',
    coordinates: { x: -111.0, z: 19.5 },
    monumentStyle: 'denglin_grove',
    accentHex: '#6EA36E',
    omenOrNature: 'Verdant Broad-Leafed Oasis Rising Amidst the Arid Shifting Sands',
    summary:
      'Sheltered broad-leafed oasis kingdom flourishing west of the Shifting Sands—where jade-green canopies of desert poplars and palms shade an octagonal spring basin carved from warm ochre sandstone.',
    historicalDescription: [
      'Paired with Heshi in the Classic Within the Seas ("西海之内，流沙之西，有国名曰氾叶"), Fanye ("Overflowing Leaves") evokes lush subterranean-spring oases dotting the vast western sea of sand.',
      'Wide fan-crowned desert oasis trees cluster around a glistening turquoise spring ringed by carved sandstone terraces.',
    ],
    originalChinese: '西海之内，流沙之西，有国名曰氾叶。',
    englishTranslation:
      'Within the Western Sea, west of the Shifting Sands, there is a country named Fanye.',
    appearanceOrGeography:
      'Turquoise desert spring pool shaded by broad-leafed oasis trees on flat sand dunes.',
    culturalSignificance:
      'Celebrates life-giving desert oases hidden across the vast western expanse of the Shifting Sands.',
  },
  {
    id: 'mount-baisha',
    catalogNumber: 'SHJ-SS11',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'White Sand Mountain (Three-Hundred-Li Dune Expanse)',
    nameZh: '白沙山',
    pinyin: 'Báishāshān',
    category: 'location',
    realm: 'west',
    chapterZh: '北山经 · 北次二经',
    chapterEn: 'Classic of the Northern Mountains, II',
    coordinates: { x: -107.0, z: -24.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#EDE6D4',
    omenOrNature: 'Treeless Three-Hundred-Li Sea of Pure White Shifting Dunes & Buried White Jade',
    summary:
      'Vast, unbroken 300-li expanse of dazzling pale sand dunes utterly bare of grass, trees, birds, or beasts—beneath whose pale crescent crests springs the subterranean Wei Water rich in luminous white jade.',
    historicalDescription: [
      'Crucial proof of expansive flat deserts in the Shan Hai Jing ("又北三百五十里，曰白沙山，广员三百里，尽沙也，无草木鸟兽。鲔水出于其上，潜于其下，是多白玉"), White Sand Mountain explicitly describes a massive 300-li treeless sand desert rather than an ordinary rocky ridge.',
      'Sculpted pale-ivory barchan sand dunes crest smoothly across the Great Western desert floor, concealing a crystal-rimmed subterranean spring and seams of white jade.',
    ],
    originalChinese:
      '又北三百五十里，曰白沙山，广员三百里，尽沙也，无草木鸟兽。鲔水出于其上，潜于其下，是多白玉。',
    englishTranslation:
      'Three hundred and fifty li further north lies White Sand Mountain, three hundred li in breadth and wholly made of sand, devoid of grass, trees, birds, or beasts. The Wei Water emerges atop it and sinks beneath it, rich in white jade.',
    appearanceOrGeography:
      'Sweeping crescent dunes of pale ivory sand cradling a sunken spring seam gleaming with white jade.',
    culturalSignificance:
      'Explicitly documents vast 300-li flat treeless sand seas and disappearing desert rivers (kanat/wadi streams) in the Shan Hai Jing.',
  },
  {
    id: 'sansang',
    catalogNumber: 'SHJ-SS12',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Mount Huan & Three Branchless Mulberries',
    nameZh: '洹山 · 三桑',
    pinyin: 'Huánshān · Sānsāng',
    category: 'location',
    realm: 'west',
    chapterZh: '北山经 · 北次二经 · 海外北经',
    chapterEn: 'Northern Mountains, II & Overseas North Classic',
    coordinates: { x: -97.0, z: 35.0 },
    monumentStyle: 'fusang_tree',
    accentHex: '#8FB56B',
    omenOrNature: 'Three Towering Hundred-Ren Branchless Mulberry Pillars Across Three Hundred Li of Shifting Sands',
    summary:
      'Reached by marching three hundred li directly across the Shifting Sands, Mount Huan rises gently from the sand plain bearing the famed Three Mulberries—colossal trees soaring a hundred ren straight upward without a single horizontal bough.',
    historicalDescription: [
      'Described in both Bei Ci Er Jing ("又北水行五百里，流沙三百里，至于洹山……三桑生之，其树皆无枝，其高百仞") and Overseas North Classic ("三桑无枝……其木长百仞，无枝"), this sacred desert landmark combines explicit Shifting Sands mileage with striking surreal botany.',
      'Three monumental, smooth jade-bronze trunks rise upright side-by-side from a sand-rimmed terrace, topped only by slender terminal leaf crowns.',
    ],
    originalChinese:
      '又北水行五百里，流沙三百里，至于洹山，其上多金玉。三桑生之，其树皆无枝，其高百仞。百果树生之。其下多怪蛇。',
    englishTranslation:
      'Five hundred li north by water and three hundred li across the Shifting Sands lies Mount Huan, rich in gold and jade. There grow the Three Mulberries—trees utterly without branches, soaring a hundred ren high—together with trees of a hundred fruits and strange serpents below.',
    appearanceOrGeography:
      'Three towering straight-trunked branchless mulberry columns crowned with tight jade-leaf tufts amidst sand.',
    culturalSignificance:
      'Celebrated desert marvel quantifying a 300-li crossing over the flat Shifting Sands.',
  },
  {
    id: 'mount-busi',
    catalogNumber: 'SHJ-SS13',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Mount Busi (Deathless Mountain of the Sands)',
    nameZh: '不死之山',
    pinyin: 'Bùsǐ zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '海内经',
    chapterEn: 'Classic Within the Seas',
    coordinates: { x: -76.5, z: 11.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#5BBFA3',
    omenOrNature: 'Ever-Living Jade Sanctuary Standing Between the Shifting Sands and Black River',
    summary:
      'Sacred desert sanctuary mound situated cleanly between the Shifting Sands and the Black River—honored alongside the Tree of Immortality as a desert refuge where vital amber-and-jade springs sustain eternal life.',
    historicalDescription: [
      'Named directly in the concluding verses of Hai Nei Jing ("流沙之东，黑水之闲，有山名不死之山"), Deathless Mountain complements the overseas Land of Immortals and Tree of Immortality.',
      'Warm sandstone steps encircle a luminous teal jade chalice pool beneath an undying golden-blossomed bough on the eastern desert plain.',
    ],
    originalChinese: '流沙之东，黑水之闲，有山名不死之山。',
    englishTranslation:
      'East of the Shifting Sands, between them and the Black River, stands a mountain called the Mountain of Deathlessness.',
    appearanceOrGeography:
      'Sandstone sanctuary terrace cradling a glowing emerald spring of immortality and golden blossoms.',
    culturalSignificance:
      'Anchor of western longevity mythology framed directly between the Shifting Sands and Black River.',
  },
  {
    id: 'zhongpian',
    catalogNumber: 'SHJ-SS14',
    packId: 'shifting-sands-chronicles',
    placementMode: 'world',
    nameEn: 'Country of Zhongpian (Millet-Sowing Sons of Zhuanxu)',
    nameZh: '中䡢之国',
    pinyin: 'Zhōngpiān zhī Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '大荒北经',
    chapterEn: 'Classic of the Great Wilderness, North',
    coordinates: { x: -68.0, z: -30.5 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#D9AD4B',
    omenOrNature: 'Millet-Cultivating Desert Principality East of the Northwestern Shifting Sands',
    summary:
      'Orderly oasis-farming kingdom situated beyond the northwestern sea east of the Shifting Sands—ruled by descendants of Sovereign Zhuanxu who irrigate golden broomcorn-millet terraces across arid desert loam.',
    historicalDescription: [
      'Recorded cleanly in Da Huang Bei Jing ("西北海外，流沙之东，有国曰中䡢，颛顼之子，食黍"), Zhongpian testifies to ancient oasis agriculture at the edge of the northwestern Shifting Sands.',
      'Golden millet sheaves flank a warm mudbrick granary pavilion with bronze ritual jars beside sunken desert irrigation channels.',
    ],
    originalChinese: '西北海外，流沙之东，有国曰中䡢，颛顼之子，食黍。',
    englishTranslation:
      'Beyond the Northwestern Sea, east of the Shifting Sands, lies the Country of Zhongpian, inhabited by descendants of Zhuanxu who eat millet.',
    appearanceOrGeography:
      'Terraced ochre-and-bronze desert granary pavilion framed by golden millet sheaves.',
    culturalSignificance:
      'Connects Sovereign Zhuanxu’s northwestern lineage with desert millet oasis farming along the Shifting Sands.',
  },

  // ================= NESTED DESERT FAUNA UNDER MOUNT GUANTI (NESTED, 2) =================
  {
    id: 'nafu',
    catalogNumber: 'SHJ-SS15',
    packId: 'shifting-sands-chronicles',
    placementMode: 'nested',
    parentHubId: 'mount-guanti',
    nameEn: 'Nafu — White-Tailed Desert Ox-Beast',
    nameZh: '那父',
    pinyin: 'Nàfù',
    category: 'creature',
    realm: 'west',
    chapterZh: '北山经 · 北次一经',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -90.0, z: -58.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#E8E2D5',
    omenOrNature: 'Stout Horned Desert Ox Whose Plumed Tail Gleams Pure White Against Dark Dunes',
    summary:
      'Burly, thick-shouldered desert beast roaming the Shifting Sands beneath Mount Guanti—shaped like a wild ox with sweeping curved horns, bronze-dun hide, and a strikingly long, snow-white banner tail whose bellow echoes like a sharp human cry.',
    historicalDescription: [
      'Documented directly among the sand slopes of Mount Guanti ("其下多流沙……有兽焉，其状如牛而白尾，其音如訆，名曰那父"), the Nafu is one of the iconic desert mammals bordering the Shifting Sands.',
      'Braced atop wind-carved sandstone beside Mount Guanti, its heavy ox shoulders, sweeping ivory horns, and raised snow-white plumed tail stand out clearly against warm ochre.',
    ],
    originalChinese: '有兽焉，其状如牛而白尾，其音如訆，名曰那父。',
    englishTranslation:
      'There dwells a beast resembling an ox with a white tail; its cry sounds like a shrill shout, and it is called Nafu.',
    appearanceOrGeography:
      'Muscular desert wild ox with curved ivory horns and an unmistakable snow-white plumed tail.',
    culturalSignificance:
      'Canonical fauna native to the Shifting Sands gravel skirts beneath Mount Guanti.',
  },
  {
    id: 'songsi',
    catalogNumber: 'SHJ-SS16',
    packId: 'shifting-sands-chronicles',
    placementMode: 'nested',
    parentHubId: 'mount-guanti',
    nameEn: 'Songsi — Human-Faced Leaping Desert Pheasant',
    nameZh: '竦斯',
    pinyin: 'Sǒngsī',
    category: 'creature',
    realm: 'west',
    chapterZh: '北山经 · 北次一经',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -90.0, z: -58.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#C97B42',
    omenOrNature: 'Desert Pheasant-Spirit With a Human Face That Bounds Skyward at Sight of Travelers',
    summary:
      'Fleet-footed bird inhabiting the arid crags and Shifting Sands below Mount Guanti—bodied like a russet hen pheasant with long banded tail plumes yet bearing an expressive human face, springing high into the desert air whenever someone approaches.',
    historicalDescription: [
      'Paired with the Nafu in the Mount Guanti entry ("有鸟焉，其状如雌雉而人面，见人则跃，名曰竦斯，其鸣自呼也"), Songsi gets its very name from its leaping alarm call.',
      'Caught mid-bound above desert boulders with fanned bronze pheasant wings, banded tail feathers, and a poised human visage.',
    ],
    originalChinese:
      '有鸟焉，其状如雌雉而人面，见人则跃，名曰竦斯，其鸣自呼也。',
    englishTranslation:
      'There dwells a bird shaped like a hen pheasant with a human face; whenever it sees a person it leaps into the air. It is named Songsi, for its cry calls its own name.',
    appearanceOrGeography:
      'Leaping russet hen pheasant with barred wings, trailing plumes, and a serene sculpted human face.',
    culturalSignificance:
      'Memorable human-faced avian spirit haunting the Shifting Sands slopes of Mount Guanti.',
  },
];
