import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Ancient Sagas & Spirit Bestiary (山海古史百兽志)
 * Twenty-four celebrated canonical entries prioritizing major sage sovereigns,
 * sky-and-earth cosmic spirits, famous sacred peaks, overseas peoples,
 * and iconic Shan Hai Jing fauna:
 * - 16 World landmarks (Inner & Outer mountains, sovereigns, deities, beasts & kingdoms)
 * - 4 Sea & Coastal prodigies (`placementMode: 'sea'`)
 * - 4 Nested Hub Inhabitants (`placementMode: 'nested'`)
 */
export const ANCIENT_SAGS_PACK_ORDER = 9;

export const ANCIENT_SAGAS_ENTITIES: readonly ShanHaiEntity[] = [
  // ================= SAGE SOVEREIGNS, COSMIC DEITIES & MOUNTAIN SPIRITS =================
  {
    id: 'emperor-ku',
    catalogNumber: 'SHJ-AS01',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Emperor Ku — High Ancestral Sovereign',
    nameZh: '帝喾',
    pinyin: 'Dì Kù',
    category: 'creature',
    realm: 'north',
    chapterZh: '海外北经 · 帝喾台 · 海外南经 · 狄山',
    chapterEn: 'Classic of Regions Beyond the Seas, North & South',
    coordinates: { x: 32.0, z: -108.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#D8A24A',
    omenOrNature: 'Third Sage Sovereign of the Four-Cornered Astronomical Terraces',
    summary:
      'High Sovereign Ku (Gaoxin)—counted among the Five Emperors alongside Yao and Shun—honored upon twin four-sided terraces northeast of Kunlun, where musicians, bears, tigers, and phoenixes attend his resting peak.',
    historicalDescription: [
      'Featured across the Overseas South, Overseas North, and Great Wilderness classics ("帝尧台、帝喾台... 各二台，台四方，在昆仑东北" and "帝喾葬于阴"), Emperor Ku links dynastic lineages of Shang, Zhou, and the five-colored birds of heaven.',
      'Stepped white-jade and bronze astronomical platforms support Sovereign Ku holding a ceremonial jade hu-tablet beside coiled astronomical rings.',
    ],
    originalChinese:
      '帝尧台、帝喾台、帝丹朱台、帝舜台，各二台，台四方，在昆仑东北。狄山，帝尧葬于阳，帝喾葬于阴。',
    englishTranslation:
      'Emperor Yao’s Terrace, Emperor Ku’s Terrace, Prince Danzhu’s Terrace, and Emperor Shun’s Terrace each form two square platforms northeast of Kunlun. Upon Mount Di, Emperor Yao rests on the sunlit slope and Emperor Ku on the shaded slope.',
    appearanceOrGeography:
      'Double square white-jade sovereign terrace supporting crowned Emperor Ku holding a jade ceremonial hu-tablet.',
    culturalSignificance:
      'Core sovereign figure uniting the Five Emperors terraces of northern cosmography.',
  },
  {
    id: 'emperor-shun',
    catalogNumber: 'SHJ-AS02',
    packId: 'ancient-sagas',
    placementMode: 'nested',
    parentHubId: 'mount-cangwu',
    nameEn: 'Emperor Shun — Sovereign of Cangwu',
    nameZh: '帝舜',
    pinyin: 'Dì Shùn',
    category: 'creature',
    realm: 'south',
    chapterZh: '海内南经 · 苍梧之山 · 大荒南经',
    chapterEn: 'Classic Within the Seas, South & Great Wilderness, South',
    coordinates: { x: -20.6, z: 86.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#4F9A84',
    omenOrNature: 'Benevolent Sage Sovereign Enshrined Upon the Sunlit Slope of Cangwu',
    summary:
      'Sovereign Yu-Shun—famed for filial piety, five-stringed music, and naming Yu the Great to quell the flood—honored directly upon the southern sunlit slope of Mount Cangwu beside speckled bamboo and green-jade terraces.',
    historicalDescription: [
      'Both the Classic Within the Seas South ("苍梧之山，帝舜葬于阳，帝丹朱葬于阴") and Great Wilderness South chronicle Shun’s resting mountain amid emerald groves and five-colored birds.',
      'Seated beside a five-stringed wooden se-zither and emerald jade screen on Mount Cangwu, Shun completes the classical triad of Yao, Ku, and Shun in the Atlas.',
    ],
    originalChinese:
      '苍梧之山，帝舜葬于阳，帝丹朱葬于阴。有鸟焉，名曰皇鸟……苍梧之渊，其中有九嶷山，舜之所葬，在长沙零陵界中。',
    englishTranslation:
      'Upon Mount Cangwu, Emperor Shun is buried on the sunlit southern slope and Danzhu on the shaded northern slope... Within the Abyss of Cangwu rises Nine-Doubts Mountain, where Shun was laid to rest.',
    appearanceOrGeography:
      'Emerald-robed sage sovereign seated beside a five-stringed zither and jade-roofed memorial pavilion on Mount Cangwu.',
    culturalSignificance:
      'Canonical southern resting locus of Sage Sovereign Shun in Jiuyi-Cangwu tradition.',
  },
  {
    id: 'chongli',
    catalogNumber: 'SHJ-AS03',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Chong & Li — Separators of Heaven and Earth',
    nameZh: '重黎',
    pinyin: 'Chóng Lí',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经 · 日月山',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -114.0, z: -44.0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#D9863B',
    omenOrNature: 'Twin Cosmic Titans Lifting the Vault of Heaven & Pressing Down the Earth',
    summary:
      'Born to Lao Tong of Zhuanxu’s line beside Sun-and-Moon Mountain at the Western Gate of Heaven, Chong and Li received the Supreme Sovereign’s command to Sever Heaven from Earth—Chong hoisting the starry firmament upward while Li braced the earth below.',
    historicalDescription: [
      'Preserved verbatim in the Great Wilderness West Classic ("帝令重献上天，令黎印下地"), this myth stands as the canonical Shan Hai Jing version of the cosmic Severance of Heaven and Earth (绝地天通).',
      'Positioned on the far western horizon beyond Mount Buzhou, twin bronze-muscled cosmic deities thrust upward at a celestial dome ring and press down onto carved stone strata.',
    ],
    originalChinese:
      '大荒之中，有山名曰日月山，天枢也……颛顼生老童，老童生重及黎，帝令重献上天，令黎印下地。下地是生噎，处于西极，以行日月星辰之行次。',
    englishTranslation:
      'Within the Great Wilderness stands Sun-and-Moon Mountain, the pivot of heaven... Zhuanxu begot Lao Tong, and Lao Tong begot Chong and Li; the Sovereign commanded Chong to heave up Heaven and Li to press down Earth.',
    appearanceOrGeography:
      'Twin cosmic titans braced between carved earth plates and an elevated starry golden sky dome at the Western Gate.',
    culturalSignificance:
      'Cornerstone cosmogonic myth of Severing Earth and Heaven (绝地天通).',
  },
  {
    id: 'xiaoming-zhuguang',
    catalogNumber: 'SHJ-AS04',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Xiaoming & Zhuguang — River-Marsh Goddesses of Light',
    nameZh: '宵明·烛光',
    pinyin: 'Xiāomíng · Zhúguāng',
    category: 'creature',
    realm: 'north',
    chapterZh: '海内北经',
    chapterEn: 'Classic Within the Seas, North',
    coordinates: { x: -10.0, z: -118.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#F3C760',
    omenOrNature: 'Twin Luminous Daughters of Shun Illuminating a Hundred-Li Marsh',
    summary:
      'Twin radiant spirits born to Shun’s consort Dengbi, dwelling beside the vast northern Great Marsh along the River—whose combined spiritual luminescence illuminates the surrounding wilderness for a hundred li around.',
    historicalDescription: [
      'Placed in the Classic Within the Seas North beside the Hundred-Li Bird Marsh ("舜妻登比氏生宵明、烛光，处河大泽，二女之灵能照此所方百里"), Xiaoming ("Night-Bright") and Zhuguang ("Torchlight") serve as northern counterparts to the southern Xiang Goddesses.',
      'Sculpted back-to-back over jade-reed marsh pools, the twin solar-crowned goddesses hold lifted radiance orbs lighting northern twilight.',
    ],
    originalChinese:
      '舜妻登比氏生宵明、烛光，处河大泽，二女之灵能照此所方百里。一曰登北氏。',
    englishTranslation:
      'Shun’s consort of the Dengbi clan gave birth to Xiaoming and Zhuguang, who dwell at the Great Marsh of the River; the radiance of the two daughters illuminates this region for a hundred li square.',
    appearanceOrGeography:
      'Twin golden-haloed goddesses rising over pale northern marsh stones lifting twin luminous orbs of hundred-li light.',
    culturalSignificance:
      'Rare luminous deity pair of the Northern Inland Classic.',
  },
  {
    id: 'jiaochong',
    catalogNumber: 'SHJ-AS05',
    packId: 'ancient-sagas',
    placementMode: 'nested',
    parentHubId: 'mount-pingfeng',
    nameEn: 'Jiaochong — Two-Headed Honey-Lodge Spirit',
    nameZh: '骄虫',
    pinyin: 'Jiāochóng',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次六经 · 平逢之山',
    chapterEn: 'Classic of the Central Mountains, VI',
    coordinates: { x: -12.0, z: -1.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#E0A43E',
    omenOrNature: 'Two-Headed Anthropomorphic Sovereign of Stinging Bees & Wild Honey',
    summary:
      'Lord of stinging insects presiding over Mount Pingfeng ("Level-Meet") above the Yi and Luo valleys—shaped like a human with two distinct heads guarding the Mountain Caves of Wild Honey.',
    historicalDescription: [
      'Standing high above the Luo basin on Mount Pingfeng, the Sixth Central Scroll identifies Jiaochong clearly ("有神焉，其状如人而二首，名曰骄虫，是为螫虫，实惟蜂蜜之庐").',
      'Guo Pu interpreted it as both captain of swarming bees and master of cliffside honeycomb sanctuaries where worshipers offered a live rooster without shedding blood.',
    ],
    originalChinese:
      '平逢之山，南望伊洛，东望谷城之山……有神焉，其状如人而二首，名曰骄虫，是为螫虫，实惟蜂蜜之庐，其祠之：用一雄鸡，穰而勿杀。',
    englishTranslation:
      'From Mount Pingfeng one gazes south to the Yi and Luo and east to Mount Gucheng... There is a spirit shaped like a human with two heads, named Jiaochong, captain of stinging insects and master of the lodge of honeybees.',
    appearanceOrGeography:
      'Amber-and-bronze two-headed guardian spirit flanked by hexagonal golden honeycomb cells and hovering bees.',
    culturalSignificance:
      'Unique patron spirit of honeycombs and apiculture folklore in the Central Classic.',
  },
  {
    id: 'xunchi',
    catalogNumber: 'SHJ-AS06',
    packId: 'ancient-sagas',
    placementMode: 'nested',
    parentHubId: 'mount-aoan',
    nameEn: 'Xunchi — Jade-Giver Spirit of Mount Ao’an',
    nameZh: '熏池',
    pinyin: 'Xūnchí',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次三经 · 敖岸之山',
    chapterEn: 'Classic of the Central Mountains, III',
    coordinates: { x: 0.0, z: -4.6 },
    monumentStyle: 'jade_altar',
    accentHex: '#5CB091',
    omenOrNature: 'Guardian Spirit Dwelling Amid Jade Crags & Four-Horned Fuzhu Peaks',
    summary:
      'The serene spirit enshrined atop Mount Ao’an at the western threshold of the Third Central Scroll—source of the finest glowing jade and close neighbor to the four-horned white deer Fuzhu.',
    historicalDescription: [
      'Opening the Third Scroll of the Central Mountains ("敖岸之山... 神熏池居之。是常出美玉"), Xunchi bridges Mount Taishi’s imperial jade altar and Mount Qingyao’s secret sanctuary of Wuluo.',
      'Sculpted rising from layered jade-veined slabs cradling raw glowing jade boulders, Xunchi presides over Central Plain lapidary lore.',
    ],
    originalChinese:
      '《中次三经》萯山之首，曰敖岸之山，其阳多㻬琈之玉，其阴多赭、黄金。神熏池居之。是常出美玉。',
    englishTranslation:
      'First of the Bei range in the Third Central Classic is Mount Ao’an, with fine xunfu jade on its sunlit slope and ochre and yellow gold on its shaded slope; the spirit Xunchi dwells there, where fine jade continually issues forth.',
    appearanceOrGeography:
      'Celadon-robed jade spirit framed by raw emerald jade monoliths atop a Central Plains mineral cairn.',
    culturalSignificance:
      'Protector deity of the Zhongshan jade-bearing peaks beside Fuzhu and Mount Taishi.',
  },

  // ================= SACRED MOUNTAINS, FLORA & OVERSEAS KINGDOMS =================
  {
    id: 'mount-taishan',
    catalogNumber: 'SHJ-AS07',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Mount Taishan — Eastern Peak of Gold & Jade',
    nameZh: '泰山',
    pinyin: 'Tàishān',
    category: 'location',
    realm: 'east',
    chapterZh: '东山经 · 泰山',
    chapterEn: 'Classic of the Eastern Mountains, I',
    coordinates: { x: 38.0, z: 12.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#4E8C75',
    omenOrNature: 'Jade-Crowned Eastern Summit & Spring of the Huan River',
    summary:
      'The renowned Eastern Peak celebrated in the First Eastern Mountains Scroll ("其上多玉，其下多金")—source of water-crystal springs along the Huan River and homeland of the pearl-bearing piglet Dongdong.',
    historicalDescription: [
      'Standing along the coastal highlands of the Eastern Classic near the Sea of Bohai ("又南三百里，曰泰山，其上多玉，其下多金... 环水出焉，东流注于江，其中多水玉"), Taishan stands at the crossroads of early mountain worship.',
      'Stepped imperial ascent stairs wind up mineral-rich granite ribs toward a bronze-roofed Fengshan zenith altar.',
    ],
    originalChinese:
      '又南三百里，曰泰山，其上多玉，其下多金。有兽焉，其状如豚而有珠，名曰狪狪，其鸣自訆。环水出焉，东流注于江，其中多水玉。',
    englishTranslation:
      'Three hundred li farther south rises Mount Taishan, abounding in jade above and gold below... The Huan River issues from it, flowing east into the Jiang and filled with water-crystal quartz.',
    appearanceOrGeography:
      'Stepped eastern granite mountain crowned with white stone imperial stairs, wind pines, and a zenith bronze terrace.',
    culturalSignificance:
      'Foremost Sacred Peak of the East anchoring Fengshan sky-ritual tradition.',
  },
  {
    id: 'mount-min',
    catalogNumber: 'SHJ-AS08',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Mount Min — Source of the Great River',
    nameZh: '岷山',
    pinyin: 'Mínshān',
    category: 'location',
    realm: 'south',
    chapterZh: '中次九经 · 岷山',
    chapterEn: 'Classic of the Central Mountains, IX',
    coordinates: { x: -22.0, z: 118.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#3D8394',
    omenOrNature: 'Cradle of the Yangtze Bearing Rhinoceros, Elephants & Great Kui-Oxen',
    summary:
      'The vast southwestern massif celebrated across the Ninth Central Scroll as the headwaters of the Great River ("江水出焉，东北流注于海")—carpeted in plum and pear orchards where rhinoceroses, elephants, and Kui-oxen roam.',
    historicalDescription: [
      'For over two millennia readers opened the Ninth Central Classic to Mount Min’s unmistakable catalog of Sichuan fauna: "其兽多犀象，多夔牛，其鸟多翰鷩", alongside tortoises and river alligators in its rushing torrents.',
      'Tall terraced emerald crags cleave around a foaming sapphire mountain cascade feeding the southern river basin.',
    ],
    originalChinese:
      '又东北三百里，曰岷山。江水出焉，东北流注于海，其中多良龟，多鼍，其上多金玉，其下多白瑉，其木多梅棠，其獸多犀象，多夔牛。',
    englishTranslation:
      'Three hundred li northeast rises Mount Min. The Great River issues from it, flowing northeast into the sea, full of fine tortoises and alligators... Its beasts abound in rhinoceroses, elephants, and Kui-oxen.',
    appearanceOrGeography:
      'Split twin alpine cliffs cradling a tumbling river gorge flanked by plum blossoms and carved jade boulders.',
    culturalSignificance:
      'Classical geographic headwaters of the Yangtze (江水) in the Shan Hai Jing.',
  },
  {
    id: 'shatang-tree',
    catalogNumber: 'SHJ-AS09',
    packId: 'ancient-sagas',
    placementMode: 'nested',
    parentHubId: 'xiwangmu',
    nameEn: 'Shatang — Unsinkable Water-Banishing Fruit Tree',
    nameZh: '沙棠',
    pinyin: 'Shātáng',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经 · 昆仑之丘',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -22.7, z: -17.48 },
    monumentStyle: 'fusang_tree',
    accentHex: '#D95838',
    omenOrNature: 'Yellow-Blossomed, Red-Fruited Pear Tree Granting Buoyancy Over Deep Floods',
    summary:
      'Growing upon the slopes of the Sovereign’s Lower Capital alongside Qinyuan and Pin-grass—bearing yellow blossoms and seedless vermilion fruit tasting like sweet plum that makes eaters unsinkable in water.',
    historicalDescription: [
      'Renowned in poetic imagery from Lüshi Chunqiu to later Chu ballads ("沙棠之木，可以御水，食之使人不溺"), Shatang was prized both as miraculous buoyant timber for celestial skiffs and life-saving fruit.',
      'Crowning Jade Mountain’s sunlit terrace beneath Xiwangmu, golden flowers cluster beside plump seedless crimson fruits.',
    ],
    originalChinese:
      '有木焉，其状如棠，黄华赤实，其味如李而无核，名曰沙棠，可以御水，食之使人不溺。',
    englishTranslation:
      'There is a tree there shaped like a pear, with yellow blossoms and red fruits tasting like pitless plums, named Shatang; it wards off floods, and eating it keeps one from drowning.',
    appearanceOrGeography:
      'Winding gnarled western orchard tree laden with bright yellow blossoms and ruby-red fruits above wave-ringed stone.',
    culturalSignificance:
      'Celebrated mythic botany motif of safe sea travel and water mastery.',
  },
  {
    id: 'guiguo-country',
    catalogNumber: 'SHJ-AS10',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Ghost Country — Single-Eyed Northern Realm',
    nameZh: '鬼国',
    pinyin: 'Guǐ Guó',
    category: 'location',
    realm: 'north',
    chapterZh: '海内北经',
    chapterEn: 'Classic Within the Seas, North',
    coordinates: { x: -42.0, z: -112.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#63768C',
    omenOrNature: 'Mist-Veiled Human-Faced, One-Eyed Denizens North of Erfu’s Minister Wei',
    summary:
      'A bleak frosted outpost standing directly north of Erfu’s bound Minister Wei ("鬼国在贰负之尸北")—inhabited by solemn human-faced figures with one luminous eye centered across the brow.',
    historicalDescription: [
      'Grouped alongside Dog-Seal Country and One-Eyed Folk across the frosty Northern Inland scroll ("鬼国在贰负之尸北，为物人面而一目"), Ghost Country bridges twilight frontier terror and later zhiguai ghost geography.',
      'Slate gables tilted at sharp northern pitch shelter a stone watchman stamped with a single glowing third eye.',
    ],
    originalChinese:
      '鬼国在贰负之尸北，为物人面而一目。一曰贰负神在其东，为物人面蛇身。',
    englishTranslation:
      'The Ghost Country lies north of the Bound Minister of Erfu; its beings have human faces with a single eye. Another account places the spirit Erfu to its east, human-faced with a serpent’s body.',
    appearanceOrGeography:
      'Charcoal slate frontier watch-hall guarded by a cloaked figure bearing one glowing frontal eye.',
    culturalSignificance:
      'Canonical northern frontier kingdom anchoring zhiguai spirit-nation lore.',
  },
  {
    id: 'sanshen-country',
    catalogNumber: 'SHJ-AS11',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Three-Bodied Country — Three Torsos Beneath One Head',
    nameZh: '三身国',
    pinyin: 'Sānshēn Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外西经 · 大荒南经',
    chapterEn: 'Overseas West & Great Wilderness, South',
    coordinates: { x: -54.0, z: 106.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#C87849',
    omenOrNature: 'Descendant Nation of Di Jun & Ehuang Sharing One Head & Three Bodies',
    summary:
      'The remarkable kindred of Di Jun and Ehuang of the Yao clan—bearing millet crops and commanding four birds—whose citizens rise with three full standing torsos united under a single crowned head.',
    historicalDescription: [
      'Mirroring the Three-Headed Country across southern seas, the Shan Hai Jing distinguishes Sanshen plainly: "一首而三身" in the Overseas West Scroll, and "帝俊妻娥皇，生此三身之国，姚姓，黍食，使四鸟" in Great Wilderness South.',
      'Positioned in the southwestern plains past Duguang, three joined robed figures stand in harmony beneath one regal crown.',
    ],
    originalChinese:
      '三身国在夏后启北，一首而三身。大荒之中……帝俊妻娥皇，生此三身之国，姚姓，黍食，使四鸟。',
    englishTranslation:
      'The Three-Bodied Country lies north of Xiahou Kai, having one head and three bodies. Within the Great Wilderness, Di Jun’s consort Ehuang gave birth to this Three-Bodied Country of the Yao surname, eating millet and commanding four birds.',
    appearanceOrGeography:
      'Southern terraced courtyard occupied by a single-headed, triple-bodied guardian figure beside sheaves of golden millet.',
    culturalSignificance:
      'Famed anatomical foil to the Three-Headed Country in Di Jun’s southern genealogy.',
  },
  {
    id: 'rouli-country',
    catalogNumber: 'SHJ-AS12',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Rouli Country — One-Armed & Inverted-Knee Folk',
    nameZh: '柔利国',
    pinyin: 'Róulì Guó',
    category: 'location',
    realm: 'north',
    chapterZh: '海外北经',
    chapterEn: 'Classic of Regions Beyond the Seas, North',
    coordinates: { x: -56.0, z: -98.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#7A8675',
    omenOrNature: 'Northern Neighbors West of Xiangliu Walking Upon Backward-Bent Knees',
    summary:
      'A striking northern kingdom standing directly between the One-Eyed Country and the nine-headed flood monster Xiangliu—its agile citizens each possess one arm and one backward-bending leg curved skyward above the knee.',
    historicalDescription: [
      'Crucial as the geographic anchor for Yu’s battle against Xiangliu ("在昆仑之北，柔利之东"), Rouli ("also called Liuli") captivates illustrators with its bold asymmetric anatomy ("为人一手一足，反膝，曲足居上").',
      'Positioned west of Xiangliu’s flood marsh along the northwest tundra, a single-armed figure balances poised on an upward-curved bronze shin.',
    ],
    originalChinese:
      '柔利国在一目东，为人一手一足，反膝，曲足居上。一云留利之國，人足反折。共工之臣曰相柳氏……在昆仑之北，柔利之東。',
    englishTranslation:
      'Rouli Country lies east of One-Eyed Country; its people have one hand and one foot with backward-bent knees curving upward above. Gonggong’s minister Xiangliu lies north of Kunlun and east of Rouli.',
    appearanceOrGeography:
      'Frosted northern stone pavilion housing a one-armed guardian balancing atop a backward-flexed leg.',
    culturalSignificance:
      'Key northern geographic landmark fixing Xiangliu’s position in Overseas North.',
  },
  {
    id: 'laomin-country',
    catalogNumber: 'SHJ-AS13',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Laomin Country — Dark-Skinned Fruit-Gatherers & Twin-Headed Bird',
    nameZh: '劳民国',
    pinyin: 'Láomín Guó',
    category: 'location',
    realm: 'east',
    chapterZh: '海外东经',
    chapterEn: 'Classic of Regions Beyond the Seas, East',
    coordinates: { x: 102.0, z: -52.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#4E5B6B',
    omenOrNature: 'Orchard-Tending Eastern Island Accompanied by a Two-Headed Bird',
    summary:
      'Located north of the Hairy Folk along the far northeastern edge of the Overseas East Scroll—where dark-complexioned islanders subsist on wild orchard fruits and berries beside a two-headed companion bird.',
    historicalDescription: [
      'Closing the catalog of eastern maritime nations right before Goumang appears ("劳民国在其北，为人黑，食果草实。有一鸟两头"), Laomin Country ("also called Jiaomin") pairs gentle agricultural foraging with a dual-headed bird emblem.',
      'North of Maomin’s coastal waters, dark obsidian pillars frame orchard boughs beneath a two-headed azure bird.',
    ],
    originalChinese:
      '劳民国在其北，其为人黑，食果草实。有一鸟两头。或曰教民。一曰在毛民北，为人面目手足尽黑。',
    englishTranslation:
      'Laomin Country lies north of it; its people are dark-skinned and eat fruits and seeded grasses, attended by a bird with two heads. Another account places it north of the Hairy Folk.',
    appearanceOrGeography:
      'Northeastern stone-timber terrace bearing orchard berries beneath a sculpted two-headed sentinel bird.',
    culturalSignificance:
      'Closing eastern-sea country of Scroll 9 immediately preceding Spirit Goumang.',
  },
  {
    id: 'quanfeng-country',
    catalogNumber: 'SHJ-AS14',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Dog-Seal Country — Quanfeng & Jade-Cup Maiden',
    nameZh: '犬封国',
    pinyin: 'Quǎnfēng Guó',
    category: 'location',
    realm: 'north',
    chapterZh: '海内北经',
    chapterEn: 'Classic Within the Seas, North',
    coordinates: { x: 16.0, z: -116.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#C98A54',
    omenOrNature: 'Also Called Dog-Rong: Canine Warriors & Kneeling Hostess Proffering Wine',
    summary:
      'Located east of Daxingbo on the frosty steppes, also called Quanrong ("Dog-Rong")—celebrated in the Classic Within the Seas for hound-featured warriors, a kneeling maiden presenting ritual wine-cups, and the thousand-year steed Jiliang.',
    historicalDescription: [
      'Recorded right beside Jiliang’s longevity lore ("犬封国曰犬戎国，状如犬。有一女子，方跪进柸食"), Quanfeng Country echoes Panhu and northwestern pastoral heritage.',
      'Beneath a northern watch-pavilion, a kneeling jade maiden raises a lacquered offering cup beside an alert golden-eyed hound sentinel.',
    ],
    originalChinese:
      '犬封国曰犬戎国，状如犬。有一女子，方跪进柸食。有文马，缟身朱鬣，目若黄金，名曰吉量，乘之壽千岁。',
    englishTranslation:
      'The Dog-Seal Country is also called the Dog-Rong Country, shaped like hounds; there is a maiden there kneeling to present vessels of food and drink, together with a patterned horse named Jiliang.',
    appearanceOrGeography:
      'Northern timber gateway where a kneeling jade maiden proffers a golden ritual cup beside a hound guardian.',
    culturalSignificance:
      'Major steppe-frontier folkloric scene linking Quanrong traditions and Jiliang.',
  },
  {
    id: 'dingling-country',
    catalogNumber: 'SHJ-AS15',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Dingling Country — Horse-Hooved Runners of the Steppe',
    nameZh: '钉灵国',
    pinyin: 'Dīnglíng Guó',
    category: 'location',
    realm: 'north',
    chapterZh: '海内经',
    chapterEn: 'Classic Within the Seas (Scroll 18)',
    coordinates: { x: 54.0, z: -84.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#8E6D4B',
    omenOrNature: 'Fleet Northern Islanders With Fur-Clad Shins & Swift Equine Hooves',
    summary:
      'Recorded near Mount Youdu in the final Classic Within the Seas—a swift-footed steppe nation whose inhabitants grow thick shaggy fur below the knee and gallop tirelessly across northern plains upon hard horse hooves.',
    historicalDescription: [
      'Blending historical memories of the ancient northern Dingling pastoralists with mythic transformation ("有钉灵之国，其民从膝已下有毛，马蹄善走"), this famous Scroll 18 entry turns cavalry speed into literal anatomy.',
      'Carved bronze horse-hooves and shaggy lower-leg greaves brace a striding steppe runner atop frosted northern stones.',
    ],
    originalChinese:
      '有大玄之山。有玄丘之民。有大幽之國。有赤胫之民。有钉灵之国，其民从膝已下有毛，马蹄善走。',
    englishTranslation:
      'There is the Country of Dingling, whose people have hair growing from the knees downward and horse hooves, excelling in swift running.',
    appearanceOrGeography:
      'Northern steppe stone altar bearing a striding scout sculpted with shaggy furred shins and gleaming bronze horse hooves.',
    culturalSignificance:
      'Famous ethnographical myth linking historical Dingling steppe riders with horse-hooved speed.',
  },

  // ================= WORLD & NESTED ICONIC BEASTS & BIRDS =================
  {
    id: 'jufu',
    catalogNumber: 'SHJ-AS16',
    packId: 'ancient-sagas',
    placementMode: 'nested',
    parentHubId: 'mount-chongwu',
    nameEn: 'Jufu — Stone-Hurling Striped Ape of Chongwu',
    nameZh: '举父',
    pinyin: 'Jǔfù',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 崇吾之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -28.0, z: 4.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C78A3E',
    omenOrNature: 'Tiger-Striped Forearmed Macaque Famous for Unerring Stone-Throwing',
    summary:
      'Also written Kuafu (豰父), a bold leopard-and-tiger-patterned mountain ape haunting Mount Chongwu along western river bends—muscular forearms streaked with tiger bars and raised aloft to hurl heavy granite boulders.',
    historicalDescription: [
      'Sharing Mount Chongwu with the paired Manman flood-ducks in Scroll 2 ("有兽焉，其状如禺而文臂，豹虎而善投，名曰举父"), Jufu stands out as one of the liveliest mountain primates in the Shan Hai Jing.',
      'Reared upright atop granite crags, its striped forearms heave a carved boulder overhead with gleaming golden eyes.',
    ],
    originalChinese:
      '崇吾之山……有兽焉，其状如禺而文臂，豹虎而善投，名曰举父。',
    englishTranslation:
      'Upon Mount Chongwu there is a beast shaped like a macaque with patterned forearms, mottled like a leopard and tiger, excelling at hurling stones, named Jufu.',
    appearanceOrGeography:
      'Leopard-spotted and tiger-forearmed mountain ape poised atop granite cliffs heaving a carved throwing stone.',
    culturalSignificance:
      'Celebrated stone-throwing primate sentinel of the Western Mountains Classic.',
  },
  {
    id: 'baiye',
    catalogNumber: 'SHJ-AS17',
    packId: 'ancient-sagas',
    placementMode: 'nested',
    parentHubId: 'mount-shanzhang',
    nameEn: 'Baiye — White-Winged Throat-Healing Pheasant',
    nameZh: '白鵺',
    pinyin: 'Báiyè',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次二经 · 单张之山',
    chapterEn: 'Classic of the Northern Mountains, II',
    coordinates: { x: -8.0, z: -32.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#E9E5DB',
    omenOrNature: 'Pattern-Crowned Snow-Winged Pheasant That Heals Throat Ailments',
    summary:
      'A dignified pheasant gliding down the barren slopes of Mount Shanzhang—marked by an ornate patterned head, snow-white pinions, and bright golden feet, prized for curing sore throats and chronic madness.',
    historicalDescription: [
      'Perched right beside the howling one-eyed leopard Zhujian ("有鸟焉，其状如雉，而文首、白翼、黄足，名曰白鵺，食之已嗌痛，可以已痸"), Baiye brings luminous white grace to the stark Northern Ranges.',
      'With sculpted snow-white spread wings and gilded crane-like pheasant feet, its crisp tricolored plumage gleams against dark slate.',
    ],
    originalChinese:
      '单张之山……有鸟焉，其状如雉，而文首、白翼、黄足，名曰白鵺，食之已嗌痛，可以已痸。',
    englishTranslation:
      'Upon Mount Shanzhang there is a bird shaped like a pheasant with a patterned head, white wings, and yellow feet, named Baiye; eating it cures throat pain and madness.',
    appearanceOrGeography:
      'Ornate-crowned pheasant perched on northern slate with broad snow-white wings and bright yellow legs.',
    culturalSignificance:
      'Prized medicinal-lore pheasant of the Second Northern Classic.',
  },
  {
    id: 'qizhong-bird',
    catalogNumber: 'SHJ-AS18',
    packId: 'ancient-sagas',
    placementMode: 'world',
    nameEn: 'Qizhong — One-Footed Boar-Tailed Plague Owl',
    nameZh: '跂踵',
    pinyin: 'Qǐzhǒng',
    category: 'creature',
    realm: 'south',
    chapterZh: '中次九经 · 复州之山',
    chapterEn: 'Classic of the Central Mountains, IX',
    coordinates: { x: 22.0, z: 26.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#8E5347',
    omenOrNature: 'Sinuous Swine-Tailed Owl Balancing on One Talon Foretelling Pestilence',
    summary:
      'An uncanny nocturnal omen haunting the gold-bearing sandalwood groves of Mount Fuzhou—owl-bodied and fierce-eyed, yet standing perched upon a single curved talon and trailing a curled pig’s tail.',
    historicalDescription: [
      'Sharing both its name and portentous presence with Mount Qizhong’s legends, the Fuzhou owl ("其状如鸮，而一足彘尾，其名曰跂踵，见则其国大疫") embodies the classical belief in single-legged spirit omens.',
      'Poised on one bronze talon atop sandalwood roots, its curled swine-tail twists visibly behind mottled owl pinions.',
    ],
    originalChinese:
      '又西二十里，曰复州之山，其木多檀，其陽多黃金。有鸟焉，其状如鴞，而一足彘尾，其名曰跂踵，见则其国大疫。',
    englishTranslation:
      'Twenty li farther west rises Mount Fuzhou, rich in sandalwood and yellow gold. There is a bird there shaped like an owl with one foot and a swine’s tail, named Qizhong; wherever it appears, great pestilence visits the state.',
    appearanceOrGeography:
      'Mottled bronze-and-umber owl balanced upon one central talon with a curlicue swine tail unfurling behind.',
    culturalSignificance:
      'Iconic single-footed pestilence omen paired against plague-banishing Bifang and Qinggeng.',
  },
  {
    id: 'qiji',
    catalogNumber: 'SHJ-AS19',
    packId: 'ancient-sagas',
    placementMode: 'nested',
    parentHubId: 'mount-dai',
    nameEn: 'Qiji — Five-Colored Red-Patterned Crow of Mount Dai',
    nameZh: '鵸䳜',
    pinyin: 'Qíjǐ',
    category: 'creature',
    realm: 'north',
    chapterZh: '北山经 · 带山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: 74.0, z: 20.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#C73F32',
    omenOrNature: 'Self-Mating Five-Hued & Crimson-Streaked Crow Banishing Carbuncles',
    summary:
      'Companion marvel to Huanshu and the Shuyu fish from Mount Dai—crow-formed yet dazzling in five iridescent colors slashed with crimson calligraphy markings, uniquely self-fertile ("自为牝牡") and protective against ulcers.',
    historicalDescription: [
      'Distinct from its three-headed Western cousin Yuyu (鵸鵌), Mount Dai’s Qiji ("其状如乌，五采而赤文，名曰鵸䳜，是自为牝牡，食之不疽") holds a special place in Taoist self-sufficiency and longevity commentary.',
      'Spread five-colored pinions rimmed in cinnabar crests crown a turquoise crag rising beyond the Eastern Sea.',
    ],
    originalChinese:
      '带山，其上多玉，其下多青碧……有鸟焉，其状如乌，五采而赤文，名曰鵸䳜，是自为牝牡，食之不疽。',
    englishTranslation:
      'Upon Mount Dai are fine jades above and blue-green jasper below... There is a bird shaped like a crow, five-colored with crimson markings, named Qiji; it is both male and female unto itself, and eating it prevents carbuncles.',
    appearanceOrGeography:
      'Sleek crow-profiled spirit bird displaying radiant five-color iridescent plumage accented by bold cinnabar streaks.',
    culturalSignificance:
      'Classic androgynous five-colored bird alongside Mount Dai’s Shuyu and Huanshu.',
  },
  {
    id: 'yingshao',
    catalogNumber: 'SHJ-AS20',
    packId: 'ancient-sagas',
    placementMode: 'nested',
    parentHubId: 'mount-danxue',
    nameEn: 'Yingshao — Red-Beaked Spoon-Tailed Magpie',
    nameZh: '婴勺',
    pinyin: 'Yīngsháo',
    category: 'creature',
    realm: 'south',
    chapterZh: '中次十一经 · 支离之山',
    chapterEn: 'Classic of the Central Mountains, XI',
    coordinates: { x: 26.6, z: 33.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#DF483B',
    omenOrNature: 'Snow-Bodied, Scarlet-Eyed Magpie Trailing a Ladle-Shaped Tail',
    summary:
      'A crisp alabaster magpie from Mount Zhili perched beside the Vermilion-Grotto highlands—strikingly painted with ruby eyes, a lacquer-red beak, and an unmistakable curved ladle-like tail ("其尾若勺").',
    historicalDescription: [
      'Standing just west of Qinggeng in the Eleventh Central Scroll ("其状如鹊，赤目、赤喙、白身，其尾若勺，其鸣自呼"), Yingshao draws immediate admiration for its minimalist snow-and-cinnabar palette and ladle tail silhouette.',
      'Sculpted perched over cinnabar rocks under Mount Danxue, its long curved snow-white spoon tail arcs high behind scarlet eyes.',
    ],
    originalChinese:
      '支离之山。济水出焉，南流注于汉。有鸟焉，其名曰婴勺，其状如鹊，赤目、赤喙、白身，其尾若勺，其鸣自呼。',
    englishTranslation:
      'Upon Mount Zhili the Ji River issues forth flowing south into the Han. There is a bird named Yingshao, shaped like a magpie with red eyes, a red beak, and a white body whose tail resembles a ladle; its call voices its own name.',
    appearanceOrGeography:
      'Snow-white sculpted magpie with glowing scarlet eyes, red beak, and wide upturned spoon-bowl tail fan.',
    culturalSignificance:
      'Beloved avian marvel from the same Central Mountains cluster as Qinggeng.',
  },

  // ================= FOUR SEAS & AQUATIC PRODIGIES (placementMode: 'sea') =================
  {
    id: 'feiyu',
    catalogNumber: 'SHJ-AS21',
    packId: 'ancient-sagas',
    placementMode: 'sea',
    nameEn: 'Feiyu — Thunderbolt-Warding Flying Piglet Fish',
    nameZh: '飞鱼',
    pinyin: 'Fēiyú',
    category: 'creature',
    realm: 'south',
    chapterZh: '中次三经 · 騩山 · 正回之水',
    chapterEn: 'Classic of the Central Mountains, III',
    coordinates: { x: -32.0, z: 60.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#D14F3A',
    omenOrNature: 'Crimson-Streaked Piglet-Shaped Glider Fish Shielding Against Lightning & Weapons',
    summary:
      'Vaulting above Southern Sea swells out of the Zhenghui River—shaped like a plump piglet striped in crimson lines with wide gliding pectoral wings ("其状如豚而赤文"), worn or eaten as a talisman rendering bearers fearless before thunderbolts and blades.',
    historicalDescription: [
      'Distinct from winged Luoyu and carp-like Wenyao, Mount Gui’s Feiyu ("其中多飞鱼，其状如豚而赤文，服之不畏雷，可以御兵") stands among China’s very earliest lightning-warding charms.',
      'Its arched red-striped body bounds cleanly between curling jade wave crests on splayed azure-gold gliding fins.',
    ],
    originalChinese:
      '騩山……正回之水出焉，而北流注于河。其中多飞鱼，其状如豚而赤文，服之不畏雷，可以御兵。',
    englishTranslation:
      'From Mount Gui issues the Zhenghui River flowing north into the River; within it dwell many Flying Fish shaped like piglets with red markings—wearing one removes fear of thunder and staves off weapons.',
    appearanceOrGeography:
      'Crimson-striped piglet-fish soaring between sea foam curls on broad bronze-edged pectoral gliding wings.',
    culturalSignificance:
      'Canonical origin of lightning-and-weapon apotropaic talisman lore.',
  },
  {
    id: 'zhenyu',
    catalogNumber: 'SHJ-AS22',
    packId: 'ancient-sagas',
    placementMode: 'sea',
    nameEn: 'Zhenyu — Needle-Beaked Plague-Bane Fish',
    nameZh: '箴鱼',
    pinyin: 'Zhēnyú',
    category: 'creature',
    realm: 'east',
    chapterZh: '东山经 · 栒状之山 · 挂水',
    chapterEn: 'Classic of the Eastern Mountains, I',
    coordinates: { x: 46.0, z: -16.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#5CA4A8',
    omenOrNature: 'Sleek Needlefish-Snouted River Marvel Banishing Epidemics',
    summary:
      'A darting silver-jade fish pouring down the Gua River past Mount Xunzhuang into the Eastern Seas—slender like a minnow yet armed with a sharp bronze sewing-needle rostrum ("其喙如箴"), eating which immunizes households against epidemic disease.',
    historicalDescription: [
      'Born at the very start of the Eastern Mountains Classic beside Mount Xunzhuang ("挂水出焉... 其中多箴鱼，其状如儵，其喙如箴，食之无疫疾"), Zhenyu links ancient Chinese ichthyology with needle-beaked garfish and protective dietetics.',
      'Its streamlined jade body slices above foaming breakers behind an unmistakable needle-fine golden beak.',
    ],
    originalChinese:
      '栒状之山……挂水出焉。而北流注于湖水。其中多箴鱼，其状如儵，其喙如箴，食之无疫疾。',
    englishTranslation:
      'From Mount Xunzhuang issues the Gua River flowing north into Lake Water; within it swim many Needle-Fish shaped like minnows with beaks sharp as sewing needles, eating which protects against pestilence.',
    appearanceOrGeography:
      'Sleek jade-and-silver needlefish curving over eastern sea spray with an elongated gilded needle snout.',
    culturalSignificance:
      'First documented halfbeak/garfish marvel of the Eastern Mountains Classic.',
  },
  {
    id: 'huayu-fish',
    catalogNumber: 'SHJ-AS23',
    packId: 'ancient-sagas',
    placementMode: 'sea',
    nameEn: 'Huayu — Crimson-Backed Eel of Mount Qiuru',
    nameZh: '滑鱼',
    pinyin: 'Huáyú',
    category: 'creature',
    realm: 'west',
    chapterZh: '北山经 · 求如之山 · 滑水',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -66.0, z: -6.5 },
    monumentStyle: 'serpent_deity',
    accentHex: '#B84435',
    omenOrNature: 'Sinuous Vermilion-Dorsal Eel Companion to the Water Horse',
    summary:
      'Companion prodigy to the striped Water Horse (Shuima) along the foaming Hua River—serpentine and supple like an eel with a blazing cinnabar-crimson spine ("其状如鳝，赤背"), calling like wooden wu-timber to cure skin warts.',
    historicalDescription: [
      'Paired beside Shuima at Mount Qiuru ("其中多滑鱼。其状如鳝，赤背，其音如梧，食之已疣"), the Huayu completes one of the Northern-Western frontier’s signature dual-marvel river chapters.',
      'Sinusoidal crimson-spined coils arc gracefully in an S-wave above Western Sea foam curls.',
    ],
    originalChinese:
      '求如之山……滑水出焉，而西流注于诸毗之水。其中多滑鱼。其状如鳝，赤背，其音如梧，食之已疣。',
    englishTranslation:
      'From Mount Qiuru issues the Hua River flowing west into the Zhupi River; within it swim many Slippery Fish shaped like eels with red backs, sounding like plane-tree wood, which cure warts when eaten.',
    appearanceOrGeography:
      'Sinuous jade-bellied eel arching in S-curves above breakers along a vivid crimson dorsal ridge.',
    culturalSignificance:
      'Iconic crimson-backed eel partner to the Mount Qiuru Water Horse.',
  },
  {
    id: 'xiupi-fish',
    catalogNumber: 'SHJ-AS24',
    packId: 'ancient-sagas',
    placementMode: 'sea',
    nameEn: 'Xiupi Fish — White-Beaked Toad-Fish of Mount Tuo',
    nameZh: '脩辟之鱼',
    pinyin: 'Xiūpì zhī Yú',
    category: 'creature',
    realm: 'north',
    chapterZh: '中次四经 · 橐山 · 橐水',
    chapterEn: 'Classic of the Central Mountains, IV',
    coordinates: { x: -34.0, z: -44.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#8EA27D',
    omenOrNature: 'Amphibious Toad-Bodied, Ivory-Beaked Spirit Fish Curing Skin Blemishes',
    summary:
      'A broad amphibious toad-fish emerging from Mount Tuo’s northern Tuo River toward the Northern Sea—warty jade-green and squat like a giant toad yet sporting a sharp snow-white beak ("状如黾而白喙") and uttering piercing owl-cries.',
    historicalDescription: [
      'Standing in the Fourth Central Scroll right before Mount Changzheng and Kuafu’s Mountain ("其中多脩辟之鱼，状如黾而白喙，其音如鸱，食之已白癣"), Xiupi exemplifies the hybrid frog-fish-bird imagery prized by commentators.',
      'Squat jade-armored flanks and splayed webbed flippers poise atop wave rings beneath an unmistakable gleaming white beak.',
    ],
    originalChinese:
      '橐山……橐水出焉，而北流注于河。其中多脩辟之鱼，状如黾而白喙，其音如鸱，食之已白癣。',
    englishTranslation:
      'From Mount Tuo issues the Tuo River flowing north into the River; within it dwell many Xiupi Fish shaped like toads with white beaks and crying like kites, which cure white ringworm when eaten.',
    appearanceOrGeography:
      'Broad jade-moss toad-fish perched on four webbed fins over waves, thrusting forward a stark snow-white beak.',
    culturalSignificance:
      'Distinctive toad-and-beak chimera of the Fourth Central Mountains Scroll.',
  },
];
