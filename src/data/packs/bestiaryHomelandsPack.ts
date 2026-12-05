import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Bestiary & Sacred Homelands (山海百灵与故土)
 * 20 prominent mythic creatures paired with the 20 mountains, marshes, and
 * overseas kingdoms they inhabit across all Five Cardinal Realms.
 */
export const BESTIARY_HOMELANDS_HUBS: readonly ShanHaiEntity[] = [
  // ================= SOUTH REALM HOMELANDS (4) =================
  {
    id: 'mount-zhaoyao',
    catalogNumber: 'SHJ-HL01',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Zhaoyao',
    nameZh: '招摇之山',
    pinyin: 'Zhāoyáo zhī Shān',
    category: 'location',
    realm: 'south',
    chapterZh: '南次一经 · 首山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: -24, z: 32 },
    monumentStyle: 'denglin_grove',
    accentHex: '#B6893B',
    omenOrNature: 'Opening Peak of the Southern Classic — Cassia & Luminous Migou Grove',
    summary:
      'The very first mountain named in the entire Shan Hai Jing, overlooking the Western Sea and rich in cassia, gold, jade, and the luminous Migou blossoms that banish confusion.',
    historicalDescription: [
      'Mount Zhaoyao opens the entire Classic of Mountains and Seas as the head peak of the Que Mountain chain. Its slopes overlook the sea, crowned with fragrant cinnamon groves and deposits of white jade and gold.',
      'Beside the sacred cassia grows the Zhu (or Migou) herb with black veining and four-petaled blossoms whose radiance guides lost travelers so they never lose their way.',
    ],
    originalChinese:
      '南山经之首曰䧿山。其首曰招摇之山，临于西海之上，多桂，多金玉。有草焉，其状如韭而青华，其名曰祝余，食之不饥。有木焉，其状如榖而黑理，其华四照，其名曰迷榖，佩之不迷。',
    englishTranslation:
      'The head range of the Southern Mountains is called Que Mountain. Its foremost peak is Mount Zhaoyao, overlooking the Western Sea; there is abundant cassia and much gold and jade. There grows a herb called Zhuyu that staves off hunger, and a black-veined tree called Migou whose blossoms shine in all four directions—wearing it prevents one from ever losing the way.',
    appearanceOrGeography:
      'Sea-facing southern ridge terraced with gilded cassia boughs, jade outcrops, and glowing four-petaled Migou blossoms.',
    culturalSignificance:
      'Canonical opening landmark of the entire Shan Hai Jing and enduring emblem of orientation and fragrant abundance.',
  },
  {
    id: 'mount-niuyang',
    catalogNumber: 'SHJ-HL02',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Niuyang',
    nameZh: '杻阳之山',
    pinyin: 'Niǔyáng zhī Shān',
    category: 'location',
    realm: 'south',
    chapterZh: '南次一经',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: 14.5, z: 34.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#C65132',
    omenOrNature: 'Twin-Metal Ridge of Red Gold & Silver-White Ore',
    summary:
      'A mineral-rich southern mountain whose sunlit southern face gleams with red copper-gold while its shaded northern slope conceals veins of silvery white metal, cradling the Guai River.',
    historicalDescription: [
      'Situated three hundred and seventy li east along the Que chain, Mount Niuyang exemplifies early Chinese dual-aspect mineral geography, contrasting yang red gold with yin white metal.',
      'From its high terraces issues the Guai River, home to the spotted Xuan-tortoise whose shell prevents chapped skin and restores vision, while Lushu steeds chant like folk ballads along the ridges.',
    ],
    originalChinese:
      '又东三百七十里，曰杻阳之山，其阳多赤金，其阴多白金。怪水出焉，而东流注于宪翼之水。',
    englishTranslation:
      'Three hundred and seventy li further east stands Mount Niuyang. Its sunny southern slope abounds in red gold, and its shaded northern slope abounds in white metal. The Guai River issues from it and flows east into the Xianyi River.',
    appearanceOrGeography:
      'Asymmetric bronze-gold and silver-veined crag cradling a clear eastern mountain spring.',
    culturalSignificance:
      'Classical archetype of yin-yang mineral pairing and home to both the Lushu horse and Xuan-tortoise.',
  },
  {
    id: 'mount-ji',
    catalogNumber: 'SHJ-HL03',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Ji',
    nameZh: '基山',
    pinyin: 'Jī Shān',
    category: 'location',
    realm: 'south',
    chapterZh: '南次一经',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: 10.0, z: 72.0 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#3A7C63',
    omenOrNature: 'Jade-Crested Peak of Strange Timbers & Fearlessness',
    summary:
      'A verdant southern island peak rich in jade on its sunny slopes and gnarled strange timbers in its northern shadows, famed as the native range of the nine-tailed Boyi.',
    historicalDescription: [
      'Standing three hundred li east of Mount Qingqiu in the southern chain, Mount Ji pairs luminous mineral slopes with twisted ancient trees that flourish along its shaded ravines.',
      'Its ridges shelter both the four-eared Boyi sheep—whose pelt confers courage—and the single-winged Zhuanzhu birds whose broth cures malignant boils.',
    ],
    originalChinese:
      '又东三百里，曰基山，其阳多玉，其阴多怪木。有兽焉，其状如羊，九尾四耳，其目在背，其名曰猼訑，佩之不畏。',
    englishTranslation:
      'Three hundred li further east stands Mount Ji. Its sunny face holds abundant jade, and its shaded slope abounds in strange trees. There dwells a beast shaped like a sheep with nine tails, four ears, and eyes upon its back, called the Boyi; wearing its pelt banishes all fear.',
    appearanceOrGeography:
      'Jade-terrace southern island massif draped in gnarled, curling dark-barked timbers.',
    culturalSignificance:
      'Celebrated sanctuary of courage charms and curious composite fauna in the Southern Classic.',
  },
  {
    id: 'mount-luwu',
    catalogNumber: 'SHJ-HL04',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Luwu',
    nameZh: '鹿吴之山',
    pinyin: 'Lùwú zhī Shān',
    category: 'location',
    realm: 'south',
    chapterZh: '南次三经',
    chapterEn: 'Classic of the Southern Mountains, III',
    coordinates: { x: -6.0, z: 76.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#4A6E7A',
    omenOrNature: 'Barren Mineral Crag & Source of the Zegeng River',
    summary:
      'A stark, treeless stone peak of gleaming ores whose deep Zegeng stream harbors the fierce horned Gudiao.',
    historicalDescription: [
      'Located five hundred li along the Third Southern Range, Mount Luwu stands devoid of grass or timber, composed entirely of exposed metallic stone and mineral seams.',
      'Its cold Zegeng stream flows southward into the Pang River, where the eerie infant-voiced Gudiao lurks beneath the current.',
    ],
    originalChinese:
      '又东五百里，曰鹿吴之山，上無草木，多金石。泽更之水出焉，而南流注于滂水。水有兽焉，名曰蛊雕。',
    englishTranslation:
      'Five hundred li further east stands Mount Luwu, bare of plants and trees, abounding in metals and stones. The Zegeng River issues from it and flows south into the Pang River; in these waters dwells a beast named Gudiao.',
    appearanceOrGeography:
      'Stark dark-slate cliff peak veined with iron and stone above a churning southern plunge pool.',
    culturalSignificance:
      'Representative austere mineral mountain marking the transition toward the far southern seas.',
  },

  // ================= WEST REALM HOMELANDS (4) =================
  {
    id: 'mount-xiaoci',
    catalogNumber: 'SHJ-HL05',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Xiaoci',
    nameZh: '小次之山',
    pinyin: 'Xiǎocì zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次一经',
    chapterEn: 'Classic of the Western Mountains, I',
    coordinates: { x: -27.5, z: 18.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#C2593E',
    omenOrNature: 'White-Jade Summit & Red-Copper Foothills',
    summary:
      'A western fortress peak crowned with snow-pale white jade and rooted in deep veins of burnished red copper, haunted by the war-heralding Zhuyan.',
    historicalDescription: [
      'Four hundred li west along the First Western Range rises Mount Xiaoci, prized in antiquity for its stratified contrast of pure white summit jade and molten-hued red copper at its base.',
      'Here the Qu River rises and turns north into the Wei basin, while the white-headed, crimson-footed Zhuyan watches from the ridges as a portent of great armies.',
    ],
    originalChinese:
      '又西四百里，曰小次之山，其上多白玉，其下多赤铜。有兽焉，其状如猿，而白首赤足，名曰朱厌，见则大兵。',
    englishTranslation:
      'Four hundred li further west stands Mount Xiaoci; its summit abounds in white jade, and its lower slopes hold much red copper. There dwells a beast resembling an ape with a white head and crimson feet, named Zhuyan; its appearance foretells great warfare.',
    appearanceOrGeography:
      'Pale marble-capped western crag rising from burnished bronze-red copper ledges.',
    culturalSignificance:
      'Classic western omen peak uniting strategic copper metallurgy with military prophecy.',
  },
  {
    id: 'mount-taiqi',
    catalogNumber: 'SHJ-HL06',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Taiqi',
    nameZh: '泰器之山',
    pinyin: 'Tàiqì zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -38.5, z: -12.5 },
    monumentStyle: 'broken_pillar',
    accentHex: '#C28A42',
    omenOrNature: 'Sand-Border Gate & Source of the Guan River',
    summary:
      'A wind-scoured western highland overlooking the Shifting Sands where the Guan River pours forth, teeming with night-flying Wenyao carp.',
    historicalDescription: [
      'Standing one hundred and eighty li west along the Kunlun approach, Mount Taiqi channels the Guan River directly westward into the Shifting Sands.',
      'At dusk, shoals of winged Wenyao fish leap from its headwaters to soar beneath the stars all the way to the Eastern Sea.',
    ],
    originalChinese:
      '又西百八十里，曰泰器之山。观水出焉，西流注于流沙。是多文鳐鱼。',
    englishTranslation:
      'One hundred and eighty li further west rises Mount Taiqi. The Guan River issues from it and flows westward into the Shifting Sands; here flourish many Wenyao fish.',
    appearanceOrGeography:
      'Sandstone-and-jade canyon gateway carved by the westward-flowing Guan River.',
    culturalSignificance:
      'Sacred western watershed linking the Kunlun piedmont to the Shifting Sands and oceanic flight myths.',
  },
  {
    id: 'mount-yiwang',
    catalogNumber: 'SHJ-HL07',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Yiwang',
    nameZh: '翼望之山',
    pinyin: 'Yìwàng zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -74.0, z: 42.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#D1A447',
    omenOrNature: 'Far-Western Gold-and-Jade Island Peak',
    summary:
      'A wind-swept, treeless outer western peak rich in gleaming gold and jade, reached after crossing a hundred li of water and inhabited by the three-headed Qitu.',
    historicalDescription: [
      'Requiring a hundred-li crossing across western waters, Mount Yiwang rises sheer and bare of vegetation, glittering solely with metallic seams and carved jade veins.',
      'Besides the laughing three-headed crow Qitu, its cliffs also shelter the auspicious Huan beast whose single horn wards off pestilence.',
    ],
    originalChinese:
      '西水行百里，至于翼望之山，无草木，多金玉。有鸟焉，其状如乌，三首六尾而善笑，名曰鵸鵌。',
    englishTranslation:
      'Journeying westward across water for a hundred li brings one to Mount Yiwang, devoid of trees or grass, abounding in gold and jade. There lives a bird shaped like a crow with three heads and six tails that delights in laughter, named Qitu.',
    appearanceOrGeography:
      'Gilded obsidian-and-jade sea crag rising stark above western surf.',
    culturalSignificance:
      'Western maritime threshold peak guarding auspicious dream-warding and plague-averting beasts.',
  },
  {
    id: 'white-people-country',
    catalogNumber: 'SHJ-HL08',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Country of the White Folk',
    nameZh: '白民之国',
    pinyin: 'Báimín zhī Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海外西经',
    chapterEn: 'Classic Beyond the Western Sea',
    coordinates: { x: -80.0, z: 22.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#C8B99B',
    omenOrNature: 'Alabaster Overseas Kingdom & Pasture of Chenghuang',
    summary:
      'An overseas western realm north of the Dragon Fish whose pale, unbound-haired people tend the horned solar steed Chenghuang.',
    historicalDescription: [
      'Recorded in the Classic Beyond the Western Sea and further glossed as descendants of Shaohao, the inhabitants of Baimin wear pure white vestments and let their pale hair stream freely.',
      'Their sacred white-marble terraces guard the legendary Chenghuang steed, whose rider is blessed with two millennia of tranquil life.',
    ],
    originalChinese:
      '白民之国在龙鱼北，白身披发。有乘黄，其状如狐，其背上有角，乘之寿二千岁。',
    englishTranslation:
      'The Country of the White Folk lies north of the Dragon Fish; its people have white bodies and wear their hair unbound. There lives the Chenghuang, shaped like a fox with horns upon its back; whoever rides it attains a lifespan of two thousand years.',
    appearanceOrGeography:
      'Alabaster-terraced overseas pavilion with white marble balustrades and golden longevity banners.',
    culturalSignificance:
      'Renowned western utopia symbolizing longevity, purity, and imperial tribute.',
  },

  // ================= NORTH REALM HOMELANDS (4) =================
  {
    id: 'mount-danxun',
    catalogNumber: 'SHJ-HL09',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Danxun',
    nameZh: '丹熏之山',
    pinyin: 'Dānxūn zhī Shān',
    category: 'location',
    realm: 'north',
    chapterZh: '北次一经',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -14.5, z: -27.5 },
    monumentStyle: 'zhongshan_beacon',
    accentHex: '#B43E2E',
    omenOrNature: 'Cinnabar-Ochre Ridge & Cypress Sanctuary',
    summary:
      'A northern ridge fragrant with wild onions, cedar, and cypress above rich seams of crimson cinnabar pigment, home to the tail-gliding Ershu.',
    historicalDescription: [
      'Two hundred li north along the First Northern Chain, Mount Danxun supplies brilliant mineral red cinnabar (danwo) prized by ritual painters alongside dark northern cypresses.',
      'From its high branches the Ershu glides down the canyons on its broad tail, while the Xun River flows northwest to join the Tang waters.',
    ],
    originalChinese:
      '又北二百里，曰丹熏之山，其上多樗柏，其草多韭薤，多丹雘。熏水出焉，而西北流注于棠水。有兽焉，其状如鼠，而菟首麋身，其音如獆犬，以其尾飞，名曰耳鼠。',
    englishTranslation:
      'Two hundred li further north rises Mount Danxun; its heights abound in ailanthus and cypress, wild chives and scallions, and abundant cinnabar pigment. The Xun River issues from it, and there lives the Ershu, which glides upon its tail.',
    appearanceOrGeography:
      'Cinnabar-streaked crimson crag crowned with dark northern cypresses and a beacon brazier.',
    culturalSignificance:
      'Classical source of archaic ritual vermilion pigment and famed habitat of China’s gliding rodent.',
  },
  {
    id: 'mount-qiaoming',
    catalogNumber: 'SHJ-HL10',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Qiaoming',
    nameZh: '谯明之山',
    pinyin: 'Qiáomíng zhī Shān',
    category: 'location',
    realm: 'north',
    chapterZh: '北次一经',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -2.0, z: -40.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#4C7A82',
    omenOrNature: 'Treeless Realgar Crag & Headwater of the Qiao River',
    summary:
      'A steep northern mountain bare of foliage and rich in amber-gold realgar and azure stone, pouring forth the Qiao River where ten-bodied Heluo fish swim.',
    historicalDescription: [
      'Four hundred li north in the First Northern Classic, Mount Qiaoming marks a mineral watershed whose waters flow westward directly into the Yellow River.',
      'In the swirling pools of the Qiao River gather the ten-bodied Heluo fish, long sought as a medicinal delicacy to dispel swellings and abscesses.',
    ],
    originalChinese:
      '又北四百里，曰谯明之山。谯水出焉，西流注于河。其中多何罗之鱼，一首而十身，其音如吠犬，食之已痈。',
    englishTranslation:
      'Four hundred li further north stands Mount Qiaoming. The Qiao River issues from it and flows west into the Yellow River; within its waters live many Heluo fish, having one head and ten bodies, barking like hounds—eating them cures abscesses.',
    appearanceOrGeography:
      'Steep slate-and-amber stone cascade pouring spring waters down into a clear northern basin.',
    culturalSignificance:
      'Iconic northern hydrological landmark showcasing medical lore and multi-bodied aquatic prodigies.',
  },
  {
    id: 'linshi-country',
    catalogNumber: 'SHJ-HL11',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Linshi Country',
    nameZh: '林氏国',
    pinyin: 'Línshì Guó',
    category: 'location',
    realm: 'north',
    chapterZh: '海内北经',
    chapterEn: 'Classic Within the Northern Sea',
    coordinates: { x: 46.0, z: -66.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#356E5E',
    omenOrNature: 'Northern Frontier Woodland Kingdom of Zouwu',
    summary:
      'A serene forested northern realm inside the sea-border where the gentle five-colored tiger Zouwu roams and carries sages a thousand li in a single day.',
    historicalDescription: [
      'Situated near Mount Penglai and the northern sea borders in the Hai Nei Bei Jing, Linshi Country preserves ancient timber halls encircled by pines.',
      'Here dwells the Zouwu—celebrated in the Book of Songs as Zouyu—a tiger-sized five-colored marvel that eats no living flesh and treads lightly so as not to crush green grass.',
    ],
    originalChinese:
      '林氏国有珍兽，大若虎，五采毕具，尾长于身，名曰驺吾，乘之日行千里。',
    englishTranslation:
      'In Linshi Country there is a rare beast as large as a tiger, complete with all five colors, whose tail is longer than its body; it is named Zouwu, and riding it one travels a thousand li in a day.',
    appearanceOrGeography:
      'Timbered northern pavilion estate framed by five-colored silk banners and ancient pines.',
    culturalSignificance:
      'Renowned Confucian-era symbol of humane sovereignty when rulers govern without cruelty.',
  },
  {
    id: 'mount-beiji-tiangui',
    catalogNumber: 'SHJ-HL12',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'North Pole Heaven Pillar',
    nameZh: '北极天柜',
    pinyin: 'Běijí Tiānguì',
    category: 'location',
    realm: 'north',
    chapterZh: '大荒北经',
    chapterEn: 'Classic of the Great Wilderness: North',
    coordinates: { x: 44.0, z: -106.0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#3E5E7A',
    omenOrNature: 'Polar Celestial Axis Where the Northern Seas Drain',
    summary:
      'A colossal polar peak in the Great Northern Wilderness where sea-waters pour northward and the nine-headed avian deity Jiufeng perches.',
    historicalDescription: [
      'Standing at the northern rim of the Great Wilderness, North Pole Heaven Pillar (Beiji Tiangui) serves as a cosmic mooring stone around which circumpolar waters swirl.',
      'Upon its icy obsidian spires abides Jiufeng, the nine-headed human-faced bird deity revered in Chu lore.',
    ],
    originalChinese:
      '大荒之中，有山名曰北极天柜，海水北注焉。有神，九首人面鸟身，名曰九凤。',
    englishTranslation:
      'Amid the Great Wilderness rises a mountain called the North Pole Heaven Pillar, toward which the sea waters flow northward. There abides a deity with nine heads, human faces, and a bird’s body, named Jiufeng.',
    appearanceOrGeography:
      'Towering dark-indigo polar obelisk ringed by swirling azure currents and starry bronze rings.',
    culturalSignificance:
      'Arctic cosmological pillar linking Shan Hai Jing geography with ancient Chu divine astronomy.',
  },

  // ================= EAST REALM HOMELANDS (4) =================
  {
    id: 'mount-xunzhuang',
    catalogNumber: 'SHJ-HL13',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Xunzhuang',
    nameZh: '栒状之山',
    pinyin: 'Xúnzhuàng zhī Shān',
    category: 'location',
    realm: 'east',
    chapterZh: '东次一经',
    chapterEn: 'Classic of the Eastern Mountains, I',
    coordinates: { x: 27, z: -18.5 },
    monumentStyle: 'jade_altar',
    accentHex: '#2E7D67',
    omenOrNature: 'Azurespar-and-Gold Highland of the Six-Legged Congcong',
    summary:
      'An eastern highland topped with gold and jade and underlain by deep veins of blue-green azurite stone, echoing with the six-legged Congcong’s cry.',
    historicalDescription: [
      'Three hundred li south along the First Eastern Range stands Mount Xunzhuang, prized for its layered green mineral deposits (qingbi) and clear Zhi River.',
      'Its forested flanks harbor both the six-legged hound Congcong and the mountain-clearing Feiyi locust-bird.',
    ],
    originalChinese:
      '又南三百里，曰栒状之山，其上多金玉，其下多青碧石。有兽焉，其状如犬，六足，其名曰从从，其鸣自詨。',
    englishTranslation:
      'Three hundred li further south stands Mount Xunzhuang; its summit abounds in gold and jade, and its base holds abundant blue-green jasper stone. There dwells a beast shaped like a hound with six legs, named Congcong, whose cry speaks its own name.',
    appearanceOrGeography:
      'Terraced gold-and-malachite highland outcrop overlooking the northern shore of Bohai.',
    culturalSignificance:
      'Early mineralogical landmark of eastern blue-green jadeite and home to the phonetic Congcong hound.',
  },
  {
    id: 'mount-yuyue',
    catalogNumber: 'SHJ-HL14',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Yuyue',
    nameZh: '余峩之山',
    pinyin: 'Yúyú zhī Shān',
    category: 'location',
    realm: 'east',
    chapterZh: '东次二经',
    chapterEn: 'Classic of the Eastern Mountains, II',
    coordinates: { x: 37, z: 2 },
    monumentStyle: 'denglin_grove',
    accentHex: '#4B7854',
    omenOrNature: 'Catalpa & Thorn-Thicket Promontory Overlooking Bohai',
    summary:
      'A lush timbered eastern promontory overgrown with fragrant catalpa, nanmu hardwood, and thorny brambles where the clever feigning Qiuyu lurks.',
    historicalDescription: [
      'Standing three hundred and eighty li south in the Second Eastern Classic, Mount Yuyue frames the outer Bohai headland with towering nanmu and catalpa timber.',
      'Whenever travelers climb its dense bramble paths, the bird-beaked Qiuyu drops into a feigned slumber—yet its sighting warns of impending locust swarms.',
    ],
    originalChinese:
      '又南三百八十里，曰余峩之山。其上多梓枏，其下多荆𦬊。杂余之水出焉，东流注于黄水。有兽焉，其状如菟而鸟喙，鸱目蛇尾，见人则眠，名曰犰狳。',
    englishTranslation:
      'Three hundred and eighty li further south stands Mount Yuyue. Its heights abound in catalpa and nanmu timber, and its lower slopes are thick with chaste-trees and brambles. There dwells a beast shaped like a hare with a bird’s beak, owl eyes, and a serpent’s tail—upon seeing people it feigns sleep, and is called Qiuyu.',
    appearanceOrGeography:
      'Coastal timber headland covered in bronze-green catalpa canopies and gnarled rock ledges.',
    culturalSignificance:
      'Agricultural warning mountain in the Eastern Classic whose fauna signaled locust seasons.',
  },
  {
    id: 'mount-gufeng',
    catalogNumber: 'SHJ-HL15',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Gufeng',
    nameZh: '姑逢之山',
    pinyin: 'Gūféng zhī Shān',
    category: 'location',
    realm: 'east',
    chapterZh: '东次二经',
    chapterEn: 'Classic of the Eastern Mountains, II',
    coordinates: { x: 56.0, z: 44.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#C9963B',
    omenOrNature: 'Bare Southeastern Sea-Island Peak of Gold & Jade',
    summary:
      'A wind-scoured eastern island crag stripped bare of grass and trees yet gleaming with gold and jade, from whose cliffs the winged fox Bibi takes flight.',
    historicalDescription: [
      'Located three hundred li south of Mount Yuyue toward the outer sea, Mount Gufeng stands stark and mineral-pure beneath high sea winds.',
      'The winged fox Bibi glides above its golden summits crying like a wild goose, heralding parched skies and great drought.',
    ],
    originalChinese:
      '又南三百里，曰姑逢之山，无草木，多金玉。有兽焉，其状如狐而有翼，其音如鸿雁，其名曰獙獙，见则天下大旱。',
    englishTranslation:
      'Three hundred li further south stands Mount Gufeng, devoid of grass and trees, abounding in gold and jade. There dwells a beast shaped like a fox with wings, whose cry sounds like a wild goose, named Bibi; when seen, great drought sweeps the realm.',
    appearanceOrGeography:
      'Sun-bleached golden rock spire rising cleanly out of the southeastern sea channel.',
    culturalSignificance:
      'Eastern meteorological omen peak tied to drought divination and winged-canid mythology.',
  },
  {
    id: 'thunder-marsh',
    catalogNumber: 'SHJ-HL16',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Thunder Marsh',
    nameZh: '雷泽',
    pinyin: 'Léizé',
    category: 'location',
    realm: 'east',
    chapterZh: '海内东经',
    chapterEn: 'Classic Within the Eastern Sea',
    coordinates: { x: 62.0, z: 34.0 },
    monumentStyle: 'penglai_pavilion',
    accentHex: '#2A6378',
    omenOrNature: 'Storm-Crowned Sacred Marsh & Birthplace of Fuxi Myth',
    summary:
      'A sacred eastern marshland echoing with rolling thunder where the dragon-bodied, human-headed Thunder God beats upon his own resounding belly.',
    historicalDescription: [
      'Positioned west of ancient Wu in the Classic Within the Eastern Sea, Thunder Marsh is one of China’s oldest storm sanctuaries and features prominently in Han dynasty stone reliefs.',
      'Later chronicles honor Thunder Marsh as the sacred ground where Huaxu stepped into a giant footprint and gave birth to the culture hero Fuxi.',
    ],
    originalChinese:
      '雷泽中有雷神，龙身而人头，鼓其腹。在吴西。',
    englishTranslation:
      'Within Thunder Marsh abides the God of Thunder, with a dragon’s body and a human head, drumming upon his belly. It lies west of Wu.',
    appearanceOrGeography:
      'Storm-ringed azure marsh shrine crowned with bronze thunder drums and carved stone ripples.',
    culturalSignificance:
      'Foundational storm cult site in East Asian mythology linking dragon-deities with seasonal rain and Fuxi’s lineage.',
  },

  // ================= CENTRAL REALM HOMELANDS (4) =================
  {
    id: 'mount-huo',
    catalogNumber: 'SHJ-HL17',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Huo',
    nameZh: '霍山',
    pinyin: 'Huò Shān',
    category: 'location',
    realm: 'central',
    chapterZh: '中次一经',
    chapterEn: 'Classic of the Central Mountains, I',
    coordinates: { x: -11.0, z: 13.0 },
    monumentStyle: 'denglin_grove',
    accentHex: '#4F774B',
    omenOrNature: 'Paper-Mulberry Wooded Peak & Sanctuary of Carefree Peace',
    summary:
      'A serene central mountain blanketed in paper-mulberry groves whose gentle slopes shelter the maned, white-tailed wildcat Feifei.',
    historicalDescription: [
      'Forty li north of Mount Zhusheng in the First Central Classic, Mount Huo is famed not for fierce portents but for deep tranquility amid its dense gu (paper-mulberry) forests.',
      'Ancient readers treasured Mount Huo as the sole home of Feifei—a gentle feline companion whose mere presence drives away sorrow.',
    ],
    originalChinese:
      '又北四十里，曰霍山，其木多榖。有兽焉，其状如狸，而白尾有鬛，名曰朏朏，养之可以已忧。',
    englishTranslation:
      'Forty li further north stands Mount Huo, where paper-mulberry trees abound. There lives a beast resembling a wildcat with a white tail and a flowing mane, named Feifei; keeping it banishes all sorrow.',
    appearanceOrGeography:
      'Verdant central grove mountain draped in silver-green paper-mulberry boughs and stone lanterns.',
    culturalSignificance:
      'Beloved tranquil sanctuary of emotional healing and domestic harmony in the Central Classic.',
  },
  {
    id: 'mount-qingyao',
    catalogNumber: 'SHJ-HL18',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Qingyao',
    nameZh: '青要之山',
    pinyin: 'Qīngyào zhī Shān',
    category: 'location',
    realm: 'central',
    chapterZh: '中次三经',
    chapterEn: 'Classic of the Central Mountains, III',
    coordinates: { x: 12.0, z: 12.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#2E705D',
    omenOrNature: 'Secret Capital of the Supreme Emperor (帝之密都)',
    summary:
      'A jewel-like emerald central mountain reverently hailed as the Emperor’s Secret Capital, governed by the jade-voiced goddess Wuluo.',
    historicalDescription: [
      'Ten li east of Mount Aoyu in the Central Ranges, Mount Qingyao stands as an inner cosmic seat of the Supreme Emperor alongside Kunlun itself.',
      'Its slopes abound in auspicious Xun herbs that promote beauty and fertility, while the slender leopard-clad deity Wuluo keeps watch with jade ear-rings chiming like bells.',
    ],
    originalChinese:
      '又东十里，曰青要之山，实惟帝之密都……䰠武罗司之，其状人面而豹文，小要而白齿，而穿耳以鐻，其鸣如鸣玉。',
    englishTranslation:
      'Ten li further east stands Mount Qingyao, which is truly the Secret Capital of the Supreme Emperor… The spirit Wuluo presides over it; she has a human face and leopard markings, a slender waist and white teeth, wears jade rings in her ears, and her voice chimes like struck jade.',
    appearanceOrGeography:
      'Emerald-jade courtyard citadel set high on a sculpted central peak with hanging bell chimes.',
    culturalSignificance:
      'One of the holiest inner imperial mountains in the Central Classic, preserving archaic female spirit sovereignty.',
  },
  {
    id: 'mount-manqu',
    catalogNumber: 'SHJ-HL19',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Manqu',
    nameZh: '蔓渠之山',
    pinyin: 'Mànqú zhī Shān',
    category: 'location',
    realm: 'central',
    chapterZh: '中次二经',
    chapterEn: 'Classic of the Central Mountains, II',
    coordinates: { x: 16.0, z: -1.0 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#3C755A',
    omenOrNature: 'Bamboo-and-Jade Source of the Yi River',
    summary:
      'A central ridge crowned with gold and jade above tall arrow-bamboo thickets, where the famed Yi River springs forth beneath the gaze of the human-faced tiger Mafu.',
    historicalDescription: [
      'One hundred and twenty li west in the Second Central Classic, Mount Manqu marks the classical headwaters of the historic Yi River, which flows east into the Luo.',
      'Amid the dense bamboo groves beneath its mineral cliffs lurks the fierce Mafu, uniting a calm human countenance with the body of a tiger.',
    ],
    originalChinese:
      '又西一百二十里，曰蔓渠之山，其上多金玉，其下多竹箭。伊水出焉，而东流注于洛。有兽焉，其名曰马腹，其状如人面虎身，其音如婴儿，是食人。',
    englishTranslation:
      'One hundred and twenty li further west stands Mount Manqu; its summit abounds in gold and jade, and its slopes are thick with arrow-bamboo. The Yi River issues from it and flows east into the Luo. There dwells a beast called Mafu, human-faced with a tiger’s body, sounding like an infant.',
    appearanceOrGeography:
      'Emerald bamboo-terraced limestone ridge feeding a clear mountain spring toward the Luo basin.',
    culturalSignificance:
      'Historically identifiable Central Plains headwater peak linking real Yi–Luo river geography to mythic guardians.',
  },
  {
    id: 'mount-jinli',
    catalogNumber: 'SHJ-HL20',
    packId: 'bestiary-homelands',
    placementMode: 'world',
    nameEn: 'Mount Jinli',
    nameZh: '堇理之山',
    pinyin: 'Jǐnlǐ zhī Shān',
    category: 'location',
    realm: 'central',
    chapterZh: '中次十一经',
    chapterEn: 'Classic of the Central Mountains, XI',
    coordinates: { x: 6.5, z: -15.8 },
    monumentStyle: 'zhongshan_beacon',
    accentHex: '#9E402E',
    omenOrNature: 'Pine-and-Cinnabar Ridge Warding Off Pestilence',
    summary:
      'A northern-central ridge of tall pines, catalpa, gold, and crimson cinnabar veins whose evergreen branches shelter the plague-averting azure magpie Qinggeng.',
    historicalDescription: [
      'Standing one hundred li northwest in the Eleventh Central Classic, Mount Jinli joins the medicinal mineral wealth of red cinnabar with the fragrant resilience of pines and cypresses.',
      'Among its sunlit pine boughs perches Qinggeng, whose piercing call wards off pestilence from surrounding valleys.',
    ],
    originalChinese:
      '又西北一百里，曰堇理之山，其上多松柏，多美梓；其阴多丹雘，多金……有鸟焉，其状如鹊，青身白喙，白目白尾，名曰青耕，可以御疫，其鸣自叫。',
    englishTranslation:
      'One hundred li further northwest stands Mount Jinli; its heights abound in pines, cypresses, and fine catalpa, and its shaded slope holds cinnabar pigment and gold… There lives a bird resembling a magpie with an azure body and white beak, white eyes, and white tail, named Qinggeng; it wards off pestilence.',
    appearanceOrGeography:
      'Pine-crowned crimson-cinnabar watchtower ridge overlooking the northern central passes.',
    culturalSignificance:
      'Ritual healing sanctuary pairing cinnabar pharmacology with the plague-warding Qinggeng bird.',
  },
];

export const BESTIARY_HOMELANDS_RAW_CREATURES: readonly ShanHaiEntity[] = [
  // ================= SOUTH CREATURES (4) =================
  {
    id: 'xingxing',
    catalogNumber: 'SHJ-CR01',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-zhaoyao',
    nameEn: 'Xingxing',
    nameZh: '狌狌',
    pinyin: 'Xīngxīng',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次一经 · 招摇之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D8CDB8',
    omenOrNature: 'White-Eared Upright Ape — First Creature of the Shan Hai Jing',
    summary:
      'The very first beast recorded in the Shan Hai Jing: an ape-like woodland spirit with snowy white ears that crouches like a quadruped yet strides upright like a human.',
    historicalDescription: [
      'Appearing in the opening lines on Mount Zhaoyao, the Xingxing fascinated later commentators including Guo Pu and Li Shizhen, who noted its love of wine, sandals, and ability to recall past deeds without foreseeing the future.',
      'Consuming its flesh was said in archaic lore to grant extraordinary swiftness of foot.',
    ],
    originalChinese:
      '有兽焉，其状如禺而白耳，伏行人走，其名曰狌狌，食之善走。',
    englishTranslation:
      'There dwells a beast shaped like a macaque with white ears; it crawls on all fours yet walks upright like a human, and is named Xingxing—eating it makes one swift of foot.',
    appearanceOrGeography:
      'Upright-striding tawny ape with prominent long snow-white ears poised beside Mount Zhaoyao’s cassia boughs.',
    culturalSignificance:
      'Holds the historic distinction of being the inaugural fauna entry of the entire Shan Hai Jing.',
  },
  {
    id: 'lushu',
    catalogNumber: 'SHJ-CR02',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-niuyang',
    nameEn: 'Lushu',
    nameZh: '鹿蜀',
    pinyin: 'Lùshǔ',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次一经 · 杻阳之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C65132',
    omenOrNature: 'Tiger-Striped White-Headed Horse of Posterity',
    summary:
      'A noble southern steed bearing a snow-white head, golden tiger-striped hide, and a flowing crimson tail whose melodic whinny sounds like joyful folk song.',
    historicalDescription: [
      'Second only to the Xingxing in the Southern Classic, Lushu on Mount Niuyang unites equine majesty with the protective stripes of the tiger.',
      'Wearing its fur or pelt was treasured as an auspicious talisman blessing a household with thriving children and grandchildren.',
    ],
    originalChinese:
      '有兽焉，其状如马而白首，其文如虎而赤尾，其音如谣，其名曰鹿蜀，佩之宜子孫。'.replace('孫', '孙'),
    englishTranslation:
      'There dwells a beast shaped like a horse with a white head, markings like a tiger, and a red tail; its voice rings like a chanted ballad, and it is named Lushu—wearing its pelt blesses one with many descendants.',
    appearanceOrGeography:
      'Tiger-striped stallion with a pure white head and billowing cinnabar-red tail.',
    culturalSignificance:
      'Celebrated talisman of family continuity, musical grace, and auspicious beauty in Chinese bestiaries.',
  },
  {
    id: 'boyi',
    catalogNumber: 'SHJ-CR03',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-ji',
    nameEn: 'Boyi',
    nameZh: '猼訑',
    pinyin: 'Bóyí',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次一经 · 基山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#E0D2B8',
    omenOrNature: 'Nine-Tailed, Four-Eared, Back-Eyed Sheep of Fearlessness',
    summary:
      'A remarkable guardian ram of Mount Ji endowed with nine sweeping tails, four tall ears, and two watchful golden eyes set right upon its spine—banishing fear from all who wear its fleece.',
    historicalDescription: [
      'One of the most visually striking composite beasts of the Southern Mountains, the Boyi combines the gentle form of a mountain sheep with hyper-vigilant dorsal sight and nine-fold vitality.',
      'Its pelt served in ancient mythic lore as a charm against dread and night terrors.',
    ],
    originalChinese:
      '有兽焉，其状如羊，九尾四耳，其目在背，其名曰猼訑，佩之不畏。',
    englishTranslation:
      'There dwells a beast shaped like a sheep with nine tails and four ears, whose eyes sit upon its back; it is named Boyi, and wearing its hide dispels all fear.',
    appearanceOrGeography:
      'Thick-fleeced cream ram featuring four curved ears, twin gleaming dorsal eyes, and a nine-tailed fan.',
    culturalSignificance:
      'Iconic Shan Hai Jing talismanic beast symbolizing heightened awareness and unshakeable courage.',
  },
  {
    id: 'gudiao',
    catalogNumber: 'SHJ-CR04',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-luwu',
    nameEn: 'Gudiao',
    nameZh: '蛊雕',
    pinyin: 'Gǔdiāo',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次三经 · 鹿吴之山',
    chapterEn: 'Classic of the Southern Mountains, III',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#4E5B66',
    omenOrNature: 'Horned River-Raptor with an Infant’s Cry',
    summary:
      'A fierce water-dwelling predator resembling a giant eagle crowned with curved horns that lures unwary travelers in the Zegeng River with the wailing cry of a human infant.',
    historicalDescription: [
      'Unlike airborne birds of prey, the Gudiao haunts the rocky river pools beneath Mount Luwu, blurring the archaic boundary between aquatic beast and horned raptor.',
      'Its deceptive infant-like call made it one of the most chilling cautionary monsters of the Third Southern Classic.',
    ],
    originalChinese:
      '水有兽焉，名曰蛊雕，其状如雕而有角，其音如婴儿之音，是食人。',
    englishTranslation:
      'In the waters dwells a beast named Gudiao; it has the form of a great eagle yet bears horns, cries with the voice of an infant, and devours humans.',
    appearanceOrGeography:
      'Dark-plumed horned raptor poised on river-washed slate boulders with spread predatory wings.',
    culturalSignificance:
      'Signature amphibious predator of the Southern Classic, widely featured in modern fantasy and visual art.',
  },

  // ================= WEST CREATURES (4) =================
  {
    id: 'zhuyan',
    catalogNumber: 'SHJ-CR05',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-xiaoci',
    nameEn: 'Zhuyan',
    nameZh: '朱厌',
    pinyin: 'Zhūyàn',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次一经 · 小次之山',
    chapterEn: 'Classic of the Western Mountains, I',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#BE3424',
    omenOrNature: 'White-Headed, Crimson-Footed War-Portent Ape',
    summary:
      'A towering ape of Mount Xiaoci distinguished by a frost-white head and blazing cinnabar-red feet whose emergence from the western peaks heralds great warfare.',
    historicalDescription: [
      'Where Mount Zhaoyao’s Xingxing brings speed, Mount Xiaoci’s Zhuyan carries martial gravitas: later dynasties engraved its likeness on imperial warning talismans and battle banners.',
      'Its dramatic contrast of snow-white brow and scarlet feet mirrors the white jade and red copper of Mount Xiaoci itself.',
    ],
    originalChinese:
      '有兽焉，其状如猿，而白首赤足，名曰朱厌，见则大兵。',
    englishTranslation:
      'There dwells a beast shaped like an ape with a white head and crimson feet, named Zhuyan; whenever it is seen, great armies stir.',
    appearanceOrGeography:
      'Powerful muscular ape with snowy white cranium and blazing vermilion-crimson feet.',
    culturalSignificance:
      'One of the canonical military omens of the Western Mountains, famed in Ming–Qing illustrated editions.',
  },
  {
    id: 'wenyao-fish',
    catalogNumber: 'SHJ-CR06',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-taiqi',
    nameEn: 'Wenyao Fish',
    nameZh: '文鳐鱼',
    pinyin: 'Wényáo Yú',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 泰器之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#2E788E',
    omenOrNature: 'Nocturnal Flying Carp Between the Western & Eastern Seas',
    summary:
      'A luminous azure-patterned carp with a white head, crimson beak, and soaring bird wings that flies by night from the Western Sea all the way to the Eastern Sea.',
    historicalDescription: [
      'Swimming in Mount Taiqi’s Guan River before launching into twilight skies, the Wenyao Fish bridges sea and air across the breadth of the cosmos.',
      'Its voice resembles the chime of the luan-bird, and its arrival foretells bumper harvests across the land while curing madness in those who partake of it.',
    ],
    originalChinese:
      '是多文鳐鱼，状如鲤鱼，鱼身而鸟翼，苍文而白首，赤喙，常从西海游于东海，以夜飞。',
    englishTranslation:
      'Here abound many Wenyao fish: shaped like carp with a fish’s body and a bird’s wings, dark-azure markings, a white head, and a red beak; they forever travel from the Western Sea to the Eastern Sea, flying by night.',
    appearanceOrGeography:
      'Sleek azure-scaled carp with white head, scarlet beak, and outstretched feathered bird wings.',
    culturalSignificance:
      'Beloved emblem of nocturnal transcendence and abundant harvests across East Asian art.',
  },
  {
    id: 'qitu',
    catalogNumber: 'SHJ-CR07',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-yiwang',
    nameEn: 'Qitu',
    nameZh: '鵸鵌',
    pinyin: 'Qítú',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 翼望之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#2B3540',
    omenOrNature: 'Three-Headed, Six-Tailed Laughing Crow of Calm Dreams',
    summary:
      'An uncanny yet benevolent obsidian crow with three watchful heads and six sweeping tail plumes whose joyful laughter wards off nightmares and evil omens.',
    historicalDescription: [
      'Nesting on bare Mount Yiwang beyond a hundred li of western water, Qitu defies the sinister reputation of black crows by acting as a guardian against sleep paralysis (yan) and misfortune.',
      'Early Daoist and medical commentaries associated its multi-headed vigilance with unbroken mental peace through the night.',
    ],
    originalChinese:
      '有鸟焉，其状如乌，三首六尾而善笑，名曰鵸鵌，服之使人不厌，又可以御凶。',
    englishTranslation:
      'There lives a bird shaped like a crow with three heads and six tails that delights in laughter, named Qitu; wearing or keeping its feathers spares one from nightmares and wards off evil.',
    appearanceOrGeography:
      'Glossy crow-black avian spirit crowned with three alert heads and six splayed tail plumes.',
    culturalSignificance:
      'Distinguished guardian bird protecting sleepers from nightmares and dark portents.',
  },
  {
    id: 'chenghuang',
    catalogNumber: 'SHJ-CR08',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'white-people-country',
    nameEn: 'Chenghuang',
    nameZh: '乘黄',
    pinyin: 'Chénghuáng',
    category: 'creature',
    realm: 'west',
    chapterZh: '海外西经 · 白民之国',
    chapterEn: 'Classic Beyond the Western Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#DDA83F',
    omenOrNature: 'Horned Solar Fox-Steed Granting Two Millennia of Life',
    summary:
      'A radiant golden-ivory fox-steed native to the Country of the White Folk, crowned with twin swept-back horns rising cleanly from its spine; whoever rides it lives two thousand years.',
    historicalDescription: [
      'Also called Feihuang ("Flying Yellow") in Han imperial hymns, Chenghuang is said to appear in peaceful reigns when virtue reaches far overseas kingdoms.',
      'Its unique dorsal horns distinguish it immediately from the Nine-Tailed Fox of Qingqiu in classical woodblock illustrations.',
    ],
    originalChinese:
      '有乘黄，其状如狐，其背上有角，乘之寿二千岁。',
    englishTranslation:
      'There lives the Chenghuang, shaped like a fox with horns upon its back; whoever rides it lives for two thousand years.',
    appearanceOrGeography:
      'Radiant pale-gold fox-steed bearing two sweeping ivory horns sprouting symmetrically from its back.',
    culturalSignificance:
      'Classic auspicious longevity mount celebrated in Han imperial odes and cosmic painting.',
  },

  // ================= NORTH CREATURES (4) =================
  {
    id: 'ershu',
    catalogNumber: 'SHJ-CR09',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-danxun',
    nameEn: 'Ershu',
    nameZh: '耳鼠',
    pinyin: 'Ěrshǔ',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次一经 · 丹熏之山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#8D6945',
    omenOrNature: 'Hare-Headed, Tail-Gliding Antidote Beast',
    summary:
      'An agile northern marvel combining a mouse’s agility, long rabbit ears, and a deer’s torso—using its broad fan-like tail to soar effortlessly between Mount Danxun’s cliffs.',
    historicalDescription: [
      'Despite barking like a hunting hound, the Ershu is treasured in northern herbal lore because its flesh cures bloating and confers immunity against a hundred poisons.',
      'Commentators have long compared its gliding leaps to the giant flying squirrels of China’s high northern cypress forests.',
    ],
    originalChinese:
      '有兽焉，其状如鼠，而菟首麋身，其音如獆犬，以其尾飞，名曰耳鼠，食之不䐆，又可以御百毒。',
    englishTranslation:
      'There dwells a beast shaped like a mouse yet with a hare’s head and an elk’s body; it cries like a barking hound and glides using its tail, named Ershu—eating it prevents swelling and wards off a hundred poisons.',
    appearanceOrGeography:
      'Long-eared tawny glider poised mid-leap with a broad, flattened fan-tail.',
    culturalSignificance:
      'Delightful natural-history curiosity blending gliding mammal observation with poison-warding medicine.',
  },
  {
    id: 'heluo-fish',
    catalogNumber: 'SHJ-CR10',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-qiaoming',
    nameEn: 'Heluo Fish',
    nameZh: '何罗鱼',
    pinyin: 'Héluó Yú',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次一经 · 谯明之山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#3B8692',
    omenOrNature: 'Single-Headed, Ten-Bodied Barking Aquatic Prodigy',
    summary:
      'An extraordinary aquatic marvel of Mount Qiaoming’s Qiao River uniting ten sinuous fish-bodies beneath a single commanding crested head.',
    historicalDescription: [
      'With ten scaly trunks radiating like lotus petals from one crowned head, the Heluo Fish fascinated Qing scholars who debated whether archaic travelers had glimpsed a giant multi-armed cephalopod or mythic hydra-fish.',
      'Its resonant hound-like bark echoed across northern gorges, and its meat was famed as a sovereign remedy for carbuncles and swelling.',
    ],
    originalChinese:
      '其中多何罗之鱼，一首而十身，其音如吠犬，食之已痈。',
    englishTranslation:
      'Within its waters abound Heluo fish: one head with ten bodies, crying like a barking dog; eating them heals swellings and abscesses.',
    appearanceOrGeography:
      'Sculpted crest-crowned fish head branching into ten undulating jade-and-ochre fish bodies.',
    culturalSignificance:
      'One of the most iconic multi-bodied aquatic wonders of the Northern Mountains.',
  },
  {
    id: 'zouwu',
    catalogNumber: 'SHJ-CR11',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'linshi-country',
    nameEn: 'Zouwu',
    nameZh: '驺吾',
    pinyin: 'Zōuwú',
    category: 'creature',
    realm: 'north',
    chapterZh: '海内北经 · 林氏国',
    chapterEn: 'Classic Within the Northern Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D9AC4E',
    omenOrNature: 'Five-Colored Virtuous Steed-Tiger of Linshi Country',
    summary:
      'A radiant five-colored tiger-sized guardian beast whose sweeping tail exceeds its entire body length, stepping gently so as never to harm living grass while crossing a thousand li a day.',
    historicalDescription: [
      'Honored across the Book of Songs and the Shan Hai Jing alike, Zouwu embodies the Confucian ideal of power tempered by benevolence: fierce in majesty yet strictly vegetarian and gentle.',
      'Its five-colored striped pelt—cinnabar, gold, emerald, azure, and white—made it a favorite auspicious emblem on imperial screens.',
    ],
    originalChinese:
      '林氏国有珍兽，大若虎，五采毕具，尾长于身，名曰驺吾，乘之日行千里。',
    englishTranslation:
      'In Linshi Country lives a precious beast as large as a tiger, displaying all five colors, with a tail longer than its body; it is named Zouwu, and riding it one travels a thousand li in a day.',
    appearanceOrGeography:
      'Five-colored striped feline sovereign with an extra-long billowing tail longer than its torso.',
    culturalSignificance:
      'Supreme emblem of righteous, non-violent sovereignty and swift cosmic travel.',
  },
  {
    id: 'jiufeng',
    catalogNumber: 'SHJ-CR12',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-beiji-tiangui',
    nameEn: 'Jiufeng',
    nameZh: '九凤',
    pinyin: 'Jiǔfèng',
    category: 'creature',
    realm: 'north',
    chapterZh: '大荒北经 · 北极天柜',
    chapterEn: 'Classic of the Great Wilderness: North',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#C03526',
    omenOrNature: 'Nine-Headed Human-Faced Avian Deity of the Polar Pillar',
    summary:
      'A towering celestial deity perched atop the North Pole Heaven Pillar, uniting nine serene crowned human heads upon the plumed body and sweeping wings of a sacred phoenix.',
    historicalDescription: [
      'Revered by the ancient Chu people alongside the Phoenix as a nine-headed ancestral solar spirit, Jiufeng occupies the extreme northern pole where cosmic waters converge.',
      'Its nine faces gaze outward toward the eight winds and the zenith, embodying omniscient polar watchfulness.',
    ],
    originalChinese:
      '有神，九首人面鸟身，名曰九凤。',
    englishTranslation:
      'There abides a deity with nine heads, human faces, and a bird’s body, named Jiufeng.',
    appearanceOrGeography:
      'Regal five-colored winged phoenix body crowned by an arching halo of nine human deity heads.',
    culturalSignificance:
      'Major deity of ancient Chu cosmology symbolizing nine-fold solar radiance and polar guardianship.',
  },

  // ================= EAST CREATURES (4) =================
  {
    id: 'congcong',
    catalogNumber: 'SHJ-CR13',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-xunzhuang',
    nameEn: 'Congcong',
    nameZh: '从从',
    pinyin: 'Cóngcóng',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次一经 · 栒状之山',
    chapterEn: 'Classic of the Eastern Mountains, I',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#8C6239',
    omenOrNature: 'Six-Legged Eastern Hound Whose Bark Speaks Its Name',
    summary:
      'A fleet, six-legged mountain hound racing effortlessly across the malachite ledges of Mount Xunzhuang while calling out "Cong-cong!" along the ridges.',
    historicalDescription: [
      'Like Di Jiang and several primeval Shan Hai Jing beings, Congcong possesses six synchronized legs built for sure-footed speed over jagged eastern scree.',
      'Its phonetic name—literally echoing its rhythmic two-syllable baying call—preserves archaic onomatopoeic naming traditions.',
    ],
    originalChinese:
      '有兽焉，其状如犬，六足，其名曰从从，其鸣自詨。',
    englishTranslation:
      'There dwells a beast shaped like a hound with six legs, named Congcong, whose cry calls out its own name.',
    appearanceOrGeography:
      'Alert tawny hound mounted on six muscular, articulated legs.',
    culturalSignificance:
      'Classic example of archaic six-limbed mountain fauna and self-naming animal calls.',
  },
  {
    id: 'qiuyu',
    catalogNumber: 'SHJ-CR14',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-yuyue',
    nameEn: 'Qiuyu',
    nameZh: '犰狳',
    pinyin: 'Qiúyú',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次二经 · 余峩之山',
    chapterEn: 'Classic of the Eastern Mountains, II',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#B89456',
    omenOrNature: 'Bird-Beaked, Owl-Eyed, Serpent-Tailed Locust Omen',
    summary:
      'A singular hybrid creature of Mount Yuyue combining a hare’s furry body, a sharp bird beak, wide golden owl eyes, and a coiling serpent tail—feigning sleep on sight.',
    historicalDescription: [
      'When modern naturalists translated the South American armadillo into Chinese, they borrowed the ancient Shan Hai Jing name "Qiuyu" because of its burrowing, defensive posture.',
      'In the Eastern Classic, however, Qiuyu is a feathered-and-scaled chimera whose sighting forewarned eastern farmers of devastating locust plagues.',
    ],
    originalChinese:
      '有兽焉，其状如菟而鸟喙，鸱目蛇尾，见人则眠，名曰犰狳，其鸣自訆，见则螽蝗为败。',
    englishTranslation:
      'There dwells a beast shaped like a hare with a bird’s beak, owl eyes, and a serpent’s tail; seeing people it feigns sleep, and is named Qiuyu—its cry calls its own name, and its appearance foretells ruinous locust swarms.',
    appearanceOrGeography:
      'Ivory-furred hare crouched beneath a keen curved beak, glowing golden owl eyes, and a coiling emerald serpent tail.',
    culturalSignificance:
      'Notable both as an ancient agricultural omen and as the linguistic origin of the modern Chinese word for armadillo.',
  },
  {
    id: 'bibi',
    catalogNumber: 'SHJ-CR15',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-gufeng',
    nameEn: 'Bibi',
    nameZh: '獙獙',
    pinyin: 'Bìbì',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次二经 · 姑逢之山',
    chapterEn: 'Classic of the Eastern Mountains, II',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C9963B',
    omenOrNature: 'Winged Fox Herald of Great Drought',
    summary:
      'A lithe golden-ivory fox fitted with sweeping feathered wings soaring over bare Mount Gufeng, crying out like a migrating wild goose whenever great drought looms.',
    historicalDescription: [
      'Paired conceptually with the eastern drought-demon Hanba and the water-calling Fei bull, Bibi embodies parched mountain winds sweeping inland from barren coastal peaks.',
      'Its graceful combination of vulpine muzzle and broad avian wings made it an unforgettable motif in Qing bestiary woodcuts.',
    ],
    originalChinese:
      '有兽焉，其状如狐而有翼，其音如鸿雁，其名曰獙獙，见则天下大旱。',
    englishTranslation:
      'There dwells a beast shaped like a fox with wings, whose voice sounds like a wild goose, named Bibi; when seen, great drought afflicts the realm.',
    appearanceOrGeography:
      'Slender golden-ivory fox poised with sweeping, feathered flight wings raised high.',
    culturalSignificance:
      'Archetypal winged-canid drought portent of the Eastern Sea islands.',
  },
  {
    id: 'leishen',
    catalogNumber: 'SHJ-CR16',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'thunder-marsh',
    nameEn: 'Thunder God',
    nameZh: '雷神',
    pinyin: 'Léishén',
    category: 'creature',
    realm: 'east',
    chapterZh: '海内东经 · 雷泽',
    chapterEn: 'Classic Within the Eastern Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#2C6E58',
    omenOrNature: 'Dragon-Bodied Storm Deity Drumming Upon His Belly',
    summary:
      'The primordial sovereign of Thunder Marsh—coiled in glittering jade-and-indigo dragon scales beneath a stern human deity head as he strikes his own drum-like belly to awaken spring thunder.',
    historicalDescription: [
      'Before later Daoist iconography transformed Leigong into a winged bird-beaked hammer wielder, the Shan Hai Jing preserved his archaic dragon-serpent form drumming directly upon his resonant belly.',
      'His booming drumbeats summon the life-giving spring rains across the eastern plains.',
    ],
    originalChinese:
      '雷泽中有雷神，龙身而人头，鼓其腹。在吴西。',
    englishTranslation:
      'Within Thunder Marsh dwells the Thunder God, dragon-bodied and human-headed, drumming upon his belly. It lies west of Wu.',
    appearanceOrGeography:
      'Coiled emerald-and-indigo scaled dragon deity with human face, striking a golden belly-drum with twin drumsticks.',
    culturalSignificance:
      'Earliest canonical portrait of China’s Thunder Deity, directly predating later Han tomb carvings and Daoist thunder cults.',
  },

  // ================= CENTRAL CREATURES (4) =================
  {
    id: 'feifei',
    catalogNumber: 'SHJ-CR17',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-huo',
    nameEn: 'Feifei',
    nameZh: '朏朏',
    pinyin: 'Fěifěi',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次一经 · 霍山',
    chapterEn: 'Classic of the Central Mountains, I',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D1A054',
    omenOrNature: 'Maned White-Tailed Wildcat That Banishes All Sorrow',
    summary:
      'A gentle spotted wildcat of Mount Huo with a flowing neck mane and a bright snow-white tail; whoever keeps and raises it finds every grief and anxiety gently dissolved.',
    historicalDescription: [
      'In a text filled with war portents and flood beasts, Feifei stands out as one of the most endearing auspicious companions in Chinese mythology.',
      'Modern readers frequently celebrate Feifei as a spiritual guardian of solace and emotional tranquility.',
    ],
    originalChinese:
      '有兽焉，其状如狸，而白尾有鬛，名曰朏朏，养之可以已忧。',
    englishTranslation:
      'There dwells a beast resembling a leopard-cat with a white tail and a flowing mane, named Feifei; nurturing it dispels all sorrow.',
    appearanceOrGeography:
      'Graceful rosetted wildcat crowned with a sculpted mane and plush white tail.',
    culturalSignificance:
      'Cherished emblem of comfort, peace of mind, and gentle companionship in Chinese folklore.',
  },
  {
    id: 'wuluo',
    catalogNumber: 'SHJ-CR18',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-qingyao',
    nameEn: 'Wuluo',
    nameZh: '武罗',
    pinyin: 'Wǔluó',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次三经 · 青要之山',
    chapterEn: 'Classic of the Central Mountains, III',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#2E705D',
    omenOrNature: 'Jade-Chime Goddess of the Emperor’s Secret Capital',
    summary:
      'The regal mountain goddess presiding over Mount Qingyao: slender-waisted with a serene human face, leopard-patterned limbs, gleaming white teeth, and twin golden-jade ear rings that chime like jade bells.',
    historicalDescription: [
      'As custodian of the Supreme Emperor’s Secret Capital, Wuluo represents an archaic stratum of mountain goddesses who combine royal jade adornment with feline leopard majesty.',
      'Her voice—described as the ringing of suspended jade chimes—harmonized the sacred central groves.',
    ],
    originalChinese:
      '䰠武罗司之，其状人面而豹文，小要而白齿，而穿耳以鐻，其鸣如鸣玉。',
    englishTranslation:
      'The spirit Wuluo governs it; she has a human face and leopard markings, a slender waist and white teeth, wears jade rings pierced through her ears, and her voice rings like struck jade.',
    appearanceOrGeography:
      'Slender leopard-spotted mountain goddess wearing twin gleaming circular jade-and-gold ear rings.',
    culturalSignificance:
      'Premier mountain goddess of the Central Classic, bridging shamanic feline totems with courtly jade music.',
  },
  {
    id: 'mafu',
    catalogNumber: 'SHJ-CR19',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-manqu',
    nameEn: 'Mafu',
    nameZh: '馬腹'.replace('馬', '马'),
    pinyin: 'Mǎfù',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次二经 · 蔓渠之山',
    chapterEn: 'Classic of the Central Mountains, II',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#B67A34',
    omenOrNature: 'Human-Faced Tiger Guardian of the Yi River Gorge',
    summary:
      'A formidable stalking tiger of Mount Manqu’s bamboo thickets bearing a calm, stern human face while emitting eerie infant-like cries along the Yi River headwaters.',
    historicalDescription: [
      'Although its name literally reads "Horse-Belly," the classic explicitly describes Mafu as human-faced and tiger-bodied—paralleling the western mountain spirits Luwu and Kaiming.',
      'Later legend linked Mafu to River-spirit cautionary tales along the Yi–Luo valley.',
    ],
    originalChinese:
      '有兽焉，其名曰马腹，其状如人面虎身，其音如婴儿，是食人。',
    englishTranslation:
      'There dwells a beast named Mafu; it has the face of a human and the body of a tiger, cries like a human infant, and devours travelers.',
    appearanceOrGeography:
      'Prowling tiger-striped guardian beast bearing a serene sculpted human face.',
    culturalSignificance:
      'Key Central Plains example of the archaic human-faced tiger guardian archetype.',
  },
  {
    id: 'qinggeng',
    catalogNumber: 'SHJ-CR20',
    packId: 'bestiary-homelands',
    placementMode: 'nested',
    parentHubId: 'mount-jinli',
    nameEn: 'Qinggeng',
    nameZh: '青耕',
    pinyin: 'Qīnggēng',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次十一经 · 堇理之山',
    chapterEn: 'Classic of the Central Mountains, XI',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#286F86',
    omenOrNature: 'White-Beaked Azure Magpie That Wards Off Pestilence',
    summary:
      'A crisp azure-plumed magpie perched amid Mount Jinli’s pines—marked by a gleaming white beak, white eyes, and snow-white tail—whose call drives away plagues and pestilence.',
    historicalDescription: [
      'In Chinese tradition, the magpie (xique) already brings joy, and Qinggeng elevates that symbolism into an imperial guardian of public health during times of contagion.',
      'Its striking four-part color contrast of deep kingfisher-azure plumage against pure white beak, eyes, and tail made it instantly recognizable in classical illustration.',
    ],
    originalChinese:
      '有鸟焉，其状如鹊，青身白喙，白目白尾，名曰青耕，可以御疫，其鸣自叫。',
    englishTranslation:
      'There lives a bird shaped like a magpie, with an azure body, white beak, white eyes, and white tail, named Qinggeng; it can ward off pestilence, and its cry speaks its own name.',
    appearanceOrGeography:
      'Kingfisher-azure magpie distinguished by a bright ivory-white beak, white eyes, and long white tail.',
    culturalSignificance:
      'Celebrated healing bird of the Central Mountains and enduring symbol of epidemic protection.',
  },
];
