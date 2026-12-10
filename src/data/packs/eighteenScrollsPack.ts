import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Eighteen Scrolls & Great Seas Compendium (十八卷群灵四海志)
 * Forty iconic entries spanning all 18 canonical scrolls of the Shan Hai Jing:
 * - 9 Oceanic Creatures & Sea Peoples placed directly inside the enlarged Four Seas (`placementMode: 'sea'`)
 * - 28 Prominent Mountains, Kingdoms, Spirits & Sacred Flora across Inner Peaks & Outer Archipelago (`placementMode: 'world'`)
 * - 3 Inner Mountain Spirits nested inside Sacred Peaks (`placementMode: 'nested'`)
 */
export const EIGHTEEN_SCROLLS_WORLD_AND_SEA: readonly ShanHaiEntity[] = [
  // ================= SCROLL 1 · 南山经 (2 SEA ENTRIES) =================
  {
    id: 'hujiao',
    catalogNumber: 'SHJ-SC01',
    packId: 'eighteen-scrolls',
    placementMode: 'sea',
    nameEn: 'Hujiao — Tiger-Fish Serpent',
    nameZh: '虎蛟',
    pinyin: 'Hǔjiāo',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次二经 · 祷过之山',
    chapterEn: 'Classic of the Southern Mountains, II',
    coordinates: { x: 19, z: 58 },
    monumentStyle: 'serpent_deity',
    accentHex: '#B6492D',
    omenOrNature: 'Aquatic Chimera of the Yin River Where It Meets the Southern Sea',
    summary:
      'A striped marine prodigy with the armored torso of a great fish and the coiling tail of a serpent, chanting like a mandarin duck in the southern estuary.',
    historicalDescription: [
      'Emerging where the Yin River pours southward out of Mount Daoguo into the Southern Sea, the Hujiao blends feline tiger-striped markings with an undulating piscine body and long serpent tail.',
      'Classical commentators classified it among sea dragons and flood spirits, noting that its flesh heals swellings and bodily ailments.',
    ],
    originalChinese:
      '泿水出焉，而南流注于海。其中有虎蛟，其状鱼身而蛇尾，其音如鸳鸯，食者不肿，可以已痔。',
    englishTranslation:
      'The Yin River issues forth here and flows southward into the sea. Within it dwells the Hujiao, having the body of a fish and the tail of a serpent; its cry sounds like a mandarin duck, and whoever eats of it suffers no swelling.',
    appearanceOrGeography:
      'Tiger-striped marine fish-serpent coiling above the southern sea strait.',
    culturalSignificance:
      'Iconic coastal chimera bridging the Southern Mountain streams and the open Southern Sea.',
  },
  {
    id: 'chiru',
    catalogNumber: 'SHJ-SC02',
    packId: 'eighteen-scrolls',
    placementMode: 'sea',
    nameEn: 'Chiru — Human-Faced Carp',
    nameZh: '赤鱬',
    pinyin: 'Chìrú',
    category: 'creature',
    realm: 'south',
    chapterZh: '南山经 · 青丘之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: -1.5, z: 46.8 },
    monumentStyle: 'serpent_deity',
    accentHex: '#C44536',
    omenOrNature: 'Crimson-Scaled Human-Faced Fish of Qingqiu Waters',
    summary:
      'A luminous crimson carp bearing a serene human visage, swimming out from the Ying River of Mount Qingqiu into southern coastal marshes and seas.',
    historicalDescription: [
      'Appearing in the opening scroll right alongside the Nine-Tailed Fox of Mount Qingqiu, the Chiru became one of the most celebrated aquatic beings in Chinese illustrated bestiaries.',
      'Its melodic call resembles paired mandarin ducks, and ancient pharmacopoeias prized its protective virtue against skin afflictions.',
    ],
    originalChinese:
      '英水出焉，南流注于即翼之泽。其中多赤鱬，其状如鱼而人面，其音如鸳鸯，食之不疥。',
    englishTranslation:
      'The Ying River issues forth here and flows south into Jiyi Marsh. Within it abound Chiru, shaped like fish yet bearing human faces, whose voices sound like mandarin ducks—eating them prevents scabrous sores.',
    appearanceOrGeography:
      'Gleaming vermilion-and-gold fish with a calm sculpted human face gliding through southern waves.',
    culturalSignificance:
      'Prototypical Chinese mermaid-fish emblem frequently depicted in Ming and Qing woodblock editions.',
  },

  // ================= SCROLL 2 · 西山经 (2 WORLD ENTRIES) =================
  {
    id: 'zheng',
    catalogNumber: 'SHJ-SC03',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Zheng — Five-Tailed Horned Leopard',
    nameZh: '狰',
    pinyin: 'Zhēng',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 章莪之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -37.0, z: 6.5 },
    monumentStyle: 'guardian_beast',
    accentHex: '#B83B28',
    omenOrNature: 'Crimson Single-Horned Leopard Whose Roar Rings Like Struck Stone',
    summary:
      'A fierce crimson leopard prowling the mineral crags of Mount Zhang’e, crowned with a single brow-horn and sweeping five articulated tails.',
    historicalDescription: [
      'Mount Zhang’e in the Third Western Range is famed as an austere peak bare of grass and trees yet gleaming with fine jade and jasper, where only the strangest prodigies dwell alongside Bifang.',
      'Foremost among them is the Zheng—crimson-pelted like cinnabar, armed with five waving tails and a lone horn, whose voice resounds across western canyons like colliding stones.',
    ],
    originalChinese:
      '又西二百八十里，曰章莪之山，无草木，多瑶碧。所为甚怪。有兽焉，其状如赤豹，五尾一角，其音如击石，其名如狰。',
    englishTranslation:
      'Two hundred and eighty li farther west rises Mount Zhang’e, bare of plants and trees yet rich in jasper and green jade, full of marvels. There dwells a beast shaped like a crimson leopard with five tails and one horn, whose voice sounds like striking stone, called Zheng.',
    appearanceOrGeography:
      'Cinnabar-red horned leopard poised upon Mount Zhang’e with five fanned crimson tails.',
    culturalSignificance:
      'One of the most visually recognizable Western Mountain beasts in modern and classical mythologies.',
  },
  // (Tiangou moved to EIGHTEEN_SCROLLS_RAW_NESTED under mount-yin)

  // ================= SCROLL 3 · 北山经 (1 WORLD ENTRY HERE + 1 NESTED BELOW) =================
  {
    id: 'yayu',
    catalogNumber: 'SHJ-SC05',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Yayu — Slain & Revived Titan-Beast',
    nameZh: '窫窳',
    pinyin: 'Yàyǔ',
    category: 'creature',
    realm: 'north',
    chapterZh: '北山经 · 少咸之山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -23.5, z: -35.5 },
    monumentStyle: 'guardian_beast',
    accentHex: '#A63A2A',
    omenOrNature: 'Crimson Ox-Bodied, Human-Faced, Horse-Hoofed Predator of Mount Shaoxian',
    summary:
      'An infamous tragic deity-turned-monster—initially a gentle dragon-headed god slain by Erfu’s minister, then revived by the Ten Shamans only to roam northern peaks with a crimson ox body and human face.',
    historicalDescription: [
      'Across multiple classics of the Shan Hai Jing, Yayu stands at the center of one of antiquity’s greatest mythic murder-and-resurrection cycles: assassinated by Wei, chained upon Mount Shushu, and restored by Shaman Peng with elixirs of immortality.',
      'In the Northern Mountains Classic upon barren, azurespar-rich Mount Shaoxian, Yayu appears in terrifying form—red ox-torso, horse hooves, human countenance, and the deceptive cry of a weeping infant.',
    ],
    originalChinese:
      '又北二百里，曰少咸之山，无草木，多青碧。有兽焉，其状如牛，而赤身、人面、马足，名曰窫窳，其音如婴儿，是食人。',
    englishTranslation:
      'Two hundred li further north rises Mount Shaoxian, bare of grass and trees yet abundant in blue-green mineral spar. There dwells a beast shaped like an ox with a crimson body, human face, and horse’s feet, named Yayu; its cry resembles an infant, and it devours people.',
    appearanceOrGeography:
      'Crimson horned ox-frame with bronze horse hooves and a haunting sculpted human visage.',
    culturalSignificance:
      'Keystone figure uniting the murder, shamanic resurrection, and monster-transformation myths across Scrolls 3, 10, 11, and 12.',
  },

  // ================= SCROLL 4 · 东山经 (1 SEA ENTRY + 1 WORLD ENTRY) =================
  {
    id: 'zhubieyu',
    catalogNumber: 'SHJ-SC06',
    packId: 'eighteen-scrolls',
    placementMode: 'sea',
    nameEn: 'Zhubieyu — Pearl Turtle-Fish',
    nameZh: '珠蟞鱼',
    pinyin: 'Zhūbiēyú',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次一经 · 葛山',
    chapterEn: 'Classic of the Eastern Mountains, I',
    coordinates: { x: 45.5, z: 16.5 },
    monumentStyle: 'serpent_deity',
    accentHex: '#3A827A',
    omenOrNature: 'Six-Footed Pearl-Bearing Softshell Prodigy of Eastern Waters',
    summary:
      'A translucent jade-and-pearl aquatic creature shaped like an organic fleshy lung-disc with glowing eyes, six paddling limbs, and luminous pearls gleaming within.',
    historicalDescription: [
      'Where the Li River winds eastward out of barren Mount Ge into Yu Marsh and onward toward the Eastern Sea, ancient chronicles record the Zhubieyu—whose name merges "pearl" with "softshell turtle."',
      'Guo Pu’s commentary marvels at its strange four-way composite anatomy—six feet, staring eyes, sweet-and-sour flesh, and pearl-like radiance—prized for averting seasonal plagues.',
    ],
    originalChinese:
      '又南三百八十里，曰葛山之首，无草木。澧水出焉，东流注于余泽，其中多珠蟞鱼，其状如胏而有目，六足有珠，其味酸甘，食之无疠。',
    englishTranslation:
      'Three hundred and eighty li south stands the head of Mount Ge, bare of grass and trees. The Li River issues forth and flows east into Yu Marsh, filled with Zhubieyu fish shaped like fleshy discs with eyes, six feet, and pearls—sweet and sour in savor, eating them wards off pestilence.',
    appearanceOrGeography:
      'Domed jade-shell aquatic creature with six bronze flippers and glowing ocean pearls atop swirling waves.',
    culturalSignificance:
      'Celebrated eastern aquatic prodigy linking pearl diving, turtle lore, and pestilence prevention.',
  },
  {
    id: 'zhuru',
    catalogNumber: 'SHJ-SC07',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Zhuru — Fish-Winged Fox',
    nameZh: '朱獳',
    pinyin: 'Zhūrú',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次一经 · 耿山',
    chapterEn: 'Classic of the Eastern Mountains, I',
    coordinates: { x: 38.0, z: -11.5 },
    monumentStyle: 'guardian_beast',
    accentHex: '#2C6A75',
    omenOrNature: 'Fish-Winged Fox Guardian of Coastal Mount Geng',
    summary:
      'A sleek crimson-tinged fox sprouting iridescent turquoise fish-fins along its flanks above the azurespar-veined cliffs of Mount Geng.',
    historicalDescription: [
      'Perched three hundred li south along the eastern coastal ranges, barren Mount Geng abounds in aqua-blue water-jade (shuibi) and coiled serpents.',
      'When the fish-winged Zhuru cries its own name from these rocky headlands, coastal states brace for sudden alarm and civic panic.',
    ],
    originalChinese:
      '又南三百里，曰耿山，无草木，多水碧，多大蛇。有兽焉，其状如狐而鱼翼，其名曰朱獳，其鸣自訆，见则其国有恐。',
    englishTranslation:
      'Three hundred li farther south rises Mount Geng, bare of plants and trees yet rich in water-jade and great serpents. There dwells a beast shaped like a fox with fish’s wings named Zhuru; crying its own name, its sighting brings dread to the realm.',
    appearanceOrGeography:
      'Slender bronze-russet fox unfurling twin translucent turquoise fish-fin wings over coastal slate.',
    culturalSignificance:
      'Distinctive coastal omen beast of the Eastern Classic pairing fox cunning with marine fin-wings.',
  },

  // ================= SCROLL 5 · 中山经 (1 WORLD ENTRY HERE + 1 NESTED BELOW) =================
  {
    id: 'dishiu',
    catalogNumber: 'SHJ-SC08',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Dishiu — Five-Branched Tree of Peace',
    nameZh: '帝休',
    pinyin: 'Dìxiū',
    category: 'location',
    realm: 'central',
    chapterZh: '中次七经 · 少室之山',
    chapterEn: 'Classic of the Central Mountains, VII',
    coordinates: { x: -10.5, z: -14.5 },
    monumentStyle: 'denglin_grove',
    accentHex: '#C59A38',
    omenOrNature: 'Sacred Five-Way Crossroads Tree of Mount Shaoshi Banishing Anger',
    summary:
      'Growing upon twin-sister peak Mount Shaoshi beside Mount Taishi, the Dishiu splits into five radiating crossroads boughs crowned with golden blossoms and dark berries that extinguish wrath.',
    historicalDescription: [
      'Just fifty li west of Mount Taishi stands Shaoshi Mountain—the western half of Songshan, revered across the Seventh Central Classic for dense botanical life, iron, and jade.',
      'Its defining marvel is the Dishiu ("Emperor’s Rest"): poplar-leafed, splitting into five symmetric cross-branches, bearing bright yellow flowers and black fruits whose consumption calms anger into serenity.',
    ],
    originalChinese:
      '又东五十里，曰少室之山，百草木成囷。其上有木焉，其名曰帝休，叶状如杨，其枝五衢，黄华黑实，服者不怒。',
    englishTranslation:
      'Fifty li farther east rises Mount Shaoshi, where grasses and trees grow in lush clusters. Upon it stands a tree named Dishiu, with poplar-shaped leaves and branches parting five ways, bearing yellow blossoms and black fruits—partaking of it dissolves all anger.',
    appearanceOrGeography:
      'Gnarled central mountain tree fanning into five bronze boughs studded with yellow blooms and obsidian fruits.',
    culturalSignificance:
      'Beloved Songshan botanical symbol of equanimity, self-cultivation, and imperial harmony.',
  },

  // ================= SCROLL 6 · 海外南经 (2 WORLD ENTRIES) =================
  {
    id: 'biyi-birds',
    catalogNumber: 'SHJ-SC09',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Biyi — Twin-Winged Lovebirds',
    nameZh: '比翼鸟',
    pinyin: 'Bǐyìniǎo',
    category: 'creature',
    realm: 'south',
    chapterZh: '海外南经 · 西次三经',
    chapterEn: 'Classic Beyond the Southern Sea',
    coordinates: { x: 32.0, z: 85.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#2E7288',
    omenOrNature: 'Azure & Vermilion Single-Winged Birds Soaring Only as a Pair',
    summary:
      'Two radiant birds—one azure, one vermilion—each endowed with only one wing and one eye so they must fly side-by-side in inseparable harmony.',
    historicalDescription: [
      'Featured both in Mount Chongwu of the Western Classic and foremost along the Southern Overseas shore in Scroll 6, the Biyi birds captured the Chinese literary imagination for two millennia.',
      'Bo Juyi immortalized them in "Song of Everlasting Sorrow": "In heaven, let us fly as twin-winged Biyi birds; on earth, grow as intertwined boughs."',
    ],
    originalChinese:
      '比翼鸟在其东，其为鸟青、赤，两鸟比翼。一曰在南山东。',
    englishTranslation:
      'The Twin-Winged Birds dwell to the east; these birds are azure and crimson, and the two birds soar side by side joining wing to wing.',
    appearanceOrGeography:
      'Paired azure and vermilion phoenix-like songbirds poised wing-to-wing over a jade perch.',
    culturalSignificance:
      'Enduring East Asian cultural emblem of devoted partnership, fidelity, and shared flight.',
  },
  {
    id: 'pierced-chest-country',
    catalogNumber: 'SHJ-SC10',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Pierced-Chest Country',
    nameZh: '贯匈国',
    pinyin: 'Guànxiōng Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经',
    chapterEn: 'Classic Beyond the Southern Sea',
    coordinates: { x: 28.0, z: 72.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#9C5C3E',
    omenOrNature: 'Overseas Southern Realm of the Open-Hearted Folk',
    summary:
      'An overseas southern island kingdom whose people bear a circular aperture straight through their chests—honored in Han reliefs where noble elders are carried by bamboo poles.',
    historicalDescription: [
      'Recorded just east of the Archer Folk (Zai) in Scroll 6, Guanxiong ("Pierced-Chest Country") became one of the hallmark wonders of ancient Chinese ethnography and Wu Liang Shrine stone carvings.',
      'Ming commentators wryly noted that while humble citizens walked freely, high dignitaries were borne effortlessly in litters with a polished rod threaded cleanly through their chest ring.',
    ],
    originalChinese:
      '贯匈国在其东，其为人匈有窍。一曰在臷国东。',
    englishTranslation:
      'Pierced-Chest Country lies to its east; its inhabitants have an open aperture passing straight through their chests.',
    appearanceOrGeography:
      'Southern timbered overseas pavilion displaying a ceremonial bronze torso-ring guardian statue.',
    culturalSignificance:
      'Famous motif in Han funerary carvings and Qing satirical romance Jinghua Yuan ("Flowers in the Mirror").',
  },

  // ================= SCROLL 7 · 海外西经 (1 SEA ENTRY + 2 WORLD ENTRIES) =================
  {
    id: 'longyu',
    catalogNumber: 'SHJ-SC11',
    packId: 'eighteen-scrolls',
    placementMode: 'sea',
    nameEn: 'Longyu — Dragon-Fish Steed',
    nameZh: '龙鱼',
    pinyin: 'Lóngyú',
    category: 'creature',
    realm: 'west',
    chapterZh: '海外西经',
    chapterEn: 'Classic Beyond the Western Sea',
    coordinates: { x: -56.0, z: 26.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#2C7A7B',
    omenOrNature: 'Nine-Wilderness Steed of Sages in the Western Sea',
    summary:
      'A sleek amphibious dragon-scaled carp dwelling along the misty western sea-margins, bearing ancient sages aloft as they traverse all Nine Wildernesses.',
    historicalDescription: [
      'Placed in Scroll 7 just south of the White Folk and north of Zhuyao Plain, the Longyu embodies the seamless kinship between aquatic carp and sky-soaring dragons.',
      'Wait-poised with golden barbels and crimson dorsal crests, it serves as the living vessel by which perfected sages journey across seas and wildernesses alike.',
    ],
    originalChinese:
      '龙鱼陵居在其北，状如狸。一曰鰕。即有神圣乘此以行九野。一曰鳖鱼在夭野北，其为鱼也如鲤。',
    englishTranslation:
      'The Dragon-Fish dwells upon coastal shoals to the north, shaped like a wildcat—or as some say, like a great sea prawn—and divine sages mount upon it to roam all Nine Wildernesses.',
    appearanceOrGeography:
      'Azurite-and-gold crested dragon-carp surging through curling western sea waves with an ornate celestial saddle.',
    culturalSignificance:
      'Early precursor to carp-leaping-dragon-gate iconography and sage-mount traditions.',
  },
  {
    id: 'qigong-country',
    catalogNumber: 'SHJ-SC12',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Qigong — Flying-Chariot Artisans',
    nameZh: '奇肱之国',
    pinyin: 'Qígōng zhī Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海外西经',
    chapterEn: 'Classic Beyond the Western Sea',
    coordinates: { x: -110.0, z: -14.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#B68A45',
    omenOrNature: 'One-Armed, Three-Eyed Engineers of the Wind-Borne Flying Cart',
    summary:
      'A famed western island of uncanny inventors—one-armed, three-eyed, riding dappled steeds beside twin-headed yellow birds—who built wind-driven flying chariots able to ride gales across thousands of li.',
    historicalDescription: [
      'Though the terse text of Scroll 7 highlights their single arm, three eyes, dappled steeds, and companion two-headed crimson-yellow birds, Jin commentator Guo Pu preserves their crowning legend from the Bowuzhi.',
      'Riding a mechanical wind-chariot (feiche), a Qigong artisan once blew all the way east into Shang-dynasty Yuzhou during Tang’s reign, who concealed the craft until prevailing winds returned the visitor home.',
    ],
    originalChinese:
      '奇肱之国在其北，其人一臂三目，有阴有阳，乘文马。有鸟焉，两头，赤黄色，在其旁。',
    englishTranslation:
      'The Country of Qigong lies to the north; its people have one arm and three eyes, balanced in yin and yang, and ride patterned steeds. Beside them perches a two-headed bird, crimson and gold in plumage.',
    appearanceOrGeography:
      'Bronze-framed western workshop pavilion crowned with a winged wind-chariot emblem and two-headed golden bird.',
    culturalSignificance:
      'Celebrated in the history of science and literature as China’s earliest myth of wind-powered aviation.',
  },
  {
    id: 'country-of-women',
    catalogNumber: 'SHJ-SC13',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Country of Women',
    nameZh: '女子国',
    pinyin: 'Nǚzǐ Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海外西经 · 大荒西经',
    chapterEn: 'Classic Beyond the Western Sea',
    coordinates: { x: -100.0, z: 2.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#A6526A',
    omenOrNature: 'Water-Encircled Matriarchal Island Realm Beyond the Western Sea',
    summary:
      'A serene overseas western kingdom wholly encircled by shimmering jade waters and guarded by a lone arched gateway, inhabited exclusively by women.',
    historicalDescription: [
      'Situated north of the shaman mountain Dengbao in Scroll 7 and echoed in Scroll 16, the Country of Women (Nüzi Guo) stands ringed by the Yellow Pool.',
      'Classical commentators report that its citizens gaze into sacred pools to conceive daughters—a motif later transformed into the iconic "Women’s Kingdom of Western Liang" in Journey to the West.',
    ],
    originalChinese:
      '女子国在巫咸北，两女子居，水周之。一曰居一门中。',
    englishTranslation:
      'The Country of Women lies north of Shaman Xian; its women abide there, encircled all around by waters—or as one account says, dwelling within a single arched gate.',
    appearanceOrGeography:
      'Circular jade-moated courtyard island entered through a vermilion ceremonial moon-gate.',
    culturalSignificance:
      'Origin of China’s enduring literary motif of the Western Kingdom of Women.',
  },

  // ================= SCROLL 8 · 海外北经 (2 WORLD ENTRIES) =================
  {
    id: 'xunmu-tree',
    catalogNumber: 'SHJ-SC14',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Xunmu — Thousand-Li Tree',
    nameZh: '寻木',
    pinyin: 'Xúnmù',
    category: 'location',
    realm: 'north',
    chapterZh: '海外北经',
    chapterEn: 'Classic Beyond the Northern Sea',
    coordinates: { x: -18.0, z: -80.0 },
    monumentStyle: 'denglin_grove',
    accentHex: '#2E6656',
    omenOrNature: 'Colossal Northern World-Tree Towering a Thousand Li Over the River',
    summary:
      'An immense primordial tree standing upon the northern river terraces beyond the sea, stretching its emerald timber and cloud-brushing canopy a full thousand li toward heaven.',
    historicalDescription: [
      'Alongside Fusang in the east, Jianmu at the world center, and Ruomu in the west, Xunmu completes the Shan Hai Jing’s sacred arboreal quartet in the northern quadrant.',
      'Guo Pu compares its colossal girth directly with Fusang’s ancient mulberry lineage, anchoring the misty northern reaches beyond Mount Zhong.',
    ],
    originalChinese:
      '寻木长千里，在拘瘿南，生河上西北。',
    englishTranslation:
      'The Xunmu tree stretches a thousand li in height; it stands south of Gouying, rooted above the northwest reaches of the Great River.',
    appearanceOrGeography:
      'Monumental dark-jade world-tree raising layered evergreen boughs and drifting mist collars.',
    culturalSignificance:
      'Northern counterpart to Fusang, Jianmu, and Ruomu in the classical Chinese axis-mundi cosmology.',
  },
  {
    id: 'qiongqiong',
    catalogNumber: 'SHJ-SC15',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Qiongqiong — Snow-White Steppe Steed',
    nameZh: '蛩蛩',
    pinyin: 'Qióngqióng',
    category: 'creature',
    realm: 'north',
    chapterZh: '海外北经',
    chapterEn: 'Classic Beyond the Northern Sea',
    coordinates: { x: 14.0, z: -76.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C8B99B',
    omenOrNature: 'Symbiotic White Steed of the Northern Sea Margins',
    summary:
      'A swift alabaster-coated wild horse racing across northern steppes beyond the Northern Sea, celebrated across pre-Qin classics alongside its inseparable partner Juxu.',
    historicalDescription: [
      'In the closing catalog of Scroll 8, Qiongqiong shares the frozen northern pastures with the swift Taotu horse, the tiger-slaying Bo steed, and the azure Luoluo tiger.',
      'Texts from the Lüshi Chunqiu to the Shuowen praise Qiongqiong for plucking sweet herbs to feed the short-legged Juxu—and bearing Juxu swiftly upon its back whenever danger approaches, making them China’s classical parable of mutual devotion.',
    ],
    originalChinese:
      '北海内有兽，其状如马，名曰騊駼……有素兽焉，狀如马，名曰蛩蛩。',
    englishTranslation:
      'Within the Northern Sea dwells a horse-like beast called Taotu... and there is a pure white beast shaped like a horse, named Qiongqiong.',
    appearanceOrGeography:
      'Sculpted pure ivory-white steppe stallion rearing dynamically over northern basalt crags.',
    culturalSignificance:
      'Canonical symbol of mutual interdependence ("Qiongqiong and Juxu") throughout classical Chinese philosophy and poetry.',
  },

  // ================= SCROLL 9 · 海外东经 (2 WORLD ENTRIES) =================
  {
    id: 'country-of-giants',
    catalogNumber: 'SHJ-SC16',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Country of Giants',
    nameZh: '大人国',
    pinyin: 'Dàrén Guó',
    category: 'location',
    realm: 'east',
    chapterZh: '海外东经 · 大荒东经',
    chapterEn: 'Classic Beyond the Eastern Sea',
    coordinates: { x: 100.0, z: 14.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#6F5842',
    omenOrNature: 'Colossal Boat-Carvers of the Eastern Ocean Shores',
    summary:
      'An overseas eastern island settled north of Fragrant Hill where towering giants crouch along coastal cliffs to carve immense ocean-going canoes.',
    historicalDescription: [
      'Appearing in Scroll 9, Scroll 13 (Hall of Giants in the Sea), Scroll 14 (Wave-Valley Mountain), and Scroll 17 alike, the Country of Giants captures an unforgettable vignette of Bronze Age coastal life.',
      'Commentaries note that each giant’s footprint stretches several yards, yet the text pictures them peacefully seated by the tide, whittling great timber hulls for voyages across the Eastern Sea.',
    ],
    originalChinese:
      '大人国在其北，为人大，坐而削船。一曰在镸𨲠丘北。',
    englishTranslation:
      'The Country of Giants lies to the north; its inhabitants are immense in stature and sit upon the shore carving boats.',
    appearanceOrGeography:
      'Timber-framed coastal slipway where a colossal bronze giant figure shapes an ancient hollowed ocean canoe.',
    culturalSignificance:
      'Iconic contrast pair to the Diminutive Folk (Xiaoren) and vivid witness to early East Asian maritime boatbuilding.',
  },
  {
    id: 'yushiqie',
    catalogNumber: 'SHJ-SC17',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Yushiqie — Rain-Master’s Spirit',
    nameZh: '雨师妾',
    pinyin: 'Yǔshīqiè',
    category: 'creature',
    realm: 'east',
    chapterZh: '海外东经',
    chapterEn: 'Classic Beyond the Eastern Sea',
    coordinates: { x: 105.0, z: 22.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#2C5970',
    omenOrNature: 'Obsidian-Clad Rain Shamaness Wielding Azure & Crimson Serpents',
    summary:
      'Dwelling directly north of Tang Valley and the Fusang Sun-Tree, this rain-summoning spirit grasps two living serpents in her hands while turquoise and crimson snakes adorn her ears.',
    historicalDescription: [
      'Though styled a "country" in Scroll 9, Yushiqie ("Consort/Attendant of the Rain-Master") is described in the unmistakable iconography of a Shang-era rain-dance shamaness.',
      'Alternate traditions depict her holding twin turtles as she summons seasonal monsoon clouds off the Eastern Sea.',
    ],
    originalChinese:
      '雨师妾国在其北，其为人黑，两手各操一蛇，左耳有青蛇，右耳有赤蛇。一曰在十日北，为人黑身人面，各操一龟。',
    englishTranslation:
      'The realm of the Rain-Master’s Spirit lies to the north; its people are dark-complexioned, grasping a serpent in either hand, with an azure serpent in the left ear and a crimson serpent in the right.',
    appearanceOrGeography:
      'Dark-slate rain deity standing atop a storm-wave plinth, wielding coiled green and crimson serpents.',
    culturalSignificance:
      'Preserves archaic female rain-invoking ritual imagery predating the Tang-dynasty Dragon King cult.',
  },

  // ================= SCROLL 10 · 海内南经 (1 SEA ENTRY + 1 WORLD ENTRY) =================
  {
    id: 'diguo-merfolk',
    catalogNumber: 'SHJ-SC18',
    packId: 'eighteen-scrolls',
    placementMode: 'sea',
    nameEn: 'Diguo Merfolk',
    nameZh: '氐人国',
    pinyin: 'Dīrén Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海内南经 · 大荒西经',
    chapterEn: 'Classic Within the Southern Sea',
    coordinates: { x: -36, z: 52 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#35787E',
    omenOrNature: 'Sky-Ascending Human-Torsoed, Footless Merfolk of the Southern Waters',
    summary:
      'Positioned west of Jianmu in the Inner Southern Classic and descended from Flame Emperor’s grandson Lingjia, the footless Diguo merfolk glide effortlessly between ocean waves and high heaven.',
    historicalDescription: [
      'Uniting the torso, arms, and serene features of humans with a shimmering footless fish-tail, the Diguo folk belong to China’s earliest recorded mermaid peoples.',
      'Scroll 16 adds a luminous genealogical detail: begotten by Lingjia, grandson of Emperor Yan, they possess the miraculous power to ascend and descend at will between sea and sky.',
    ],
    originalChinese:
      '氐人国在建木西，其为人人面而鱼身，无足……炎帝之孙名曰灵恝，灵恝生氐人，是能上下于天。',
    englishTranslation:
      'The Country of Diguo lies west of Jianmu; its people have human faces and fish bodies, without feet... Lingjia, grandson of the Flame Emperor, fathered the Diguo people, who are able to ascend to heaven and descend again.',
    appearanceOrGeography:
      'Celadon-and-gold merfolk figure with uplifted human arms and coiled emerald fish tail rising out of southern surf.',
    culturalSignificance:
      'Canonical anchor of sky-ascending merfolk folklore in classical Chinese cosmography.',
  },
  {
    id: 'xiaoyang-giant',
    catalogNumber: 'SHJ-SC19',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Xiaoyang — Reverse-Heeled Forest Giant',
    nameZh: '枭阳国',
    pinyin: 'Xiāoyáng Guó',
    category: 'creature',
    realm: 'south',
    chapterZh: '海内南经 · 海内经',
    chapterEn: 'Classic Within the Southern Sea',
    coordinates: { x: -34.0, z: 78.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#4E5A44',
    omenOrNature: 'Laughing Bamboo-Pipe Forest Titan of the Southern Borderlands',
    summary:
      'A shaggy, long-lipped giant of the southern frontier with reversed heels, carrying a bamboo tube in its left hand—whose delighted laughter causes its upper lip to drape over its own eyes.',
    historicalDescription: [
      'Known alternately as Feifei or Gan Giant in Scroll 10 and Scroll 18, the Xiaoyang became one of medieval China’s favorite tales of southern mountain spirits.',
      'Commentators passed down a wry piece of traveler’s wisdom: whenever the creature bursts into mimic laughter upon spotting a person, its oversized upper lip flips upward over its brow—granting onlookers a moment to slip away.',
    ],
    originalChinese:
      '枭阳国在北朐之西，其为人人面长脣，黑身有毛，反踵，见人笑亦笑；左手操管。',
    englishTranslation:
      'Xiaoyang Country lies west of Beiqu; its inhabitants have human faces with long lips, dark hairy bodies, and heels turned backward; seeing someone laugh, they laugh in return, grasping a bamboo tube in their left hand.',
    appearanceOrGeography:
      'Dark-bronze forest giant holding a carved jade bamboo tube beside southern hillside boulders.',
    culturalSignificance:
      'Archetype of wildman/baboon forest lore bridging ancient ethnographic accounts and later bestiary tales.',
  },

  // ================= SCROLL 11 · 海内西经 (2 WORLD ENTRIES) =================
  {
    id: 'shaman-peng',
    catalogNumber: 'SHJ-SC20',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Shaman Peng & Ten Shamans',
    nameZh: '巫彭与十巫',
    pinyin: 'Wūpéng yǔ Shíwū',
    category: 'creature',
    realm: 'west',
    chapterZh: '海内西经 · 大荒西经',
    chapterEn: 'Classic Within the Western Sea & Mount Ling',
    coordinates: { x: -98.0, z: -22.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#3A7D6B',
    omenOrNature: 'Divine Healers Ascending Mount Ling With the Elixir of Immortality',
    summary:
      'Led by Shaman Peng and Shaman Di, the Ten Shamans ascend and descend sacred Mount Ling bearing a hundred healing herbs—and once flanked Yayu’s body holding the Elixir of Immortality.',
    historicalDescription: [
      'East of Kaiming Beast upon the outer Kunlun approaches, Six Master Shamans—Peng, Di, Yang, Lü, Fan, and Xiang—encircle the slain god Yayu with immortal elixirs to restore his life.',
      'In the Great Wilderness Western Classic, the full guild of Ten Shamans (beginning with Wu Xian and Wu Peng) climbs the sky-ladder peak of Mount Ling where all medicinal roots converge.',
    ],
    originalChinese:
      '开明东有巫彭、巫抵、巫阳、巫履、巫凡、巫相，夹窫窳之尸，皆操不死之药以距之……有灵山，巫咸、巫即、巫朌、巫彭、巫姑、巫真、巫礼、巫抵、巫谢、巫罗十巫，从此升降，百药爰在。',
    englishTranslation:
      'East of Kaiming stand Shaman Peng, Shaman Di, Shaman Yang, Shaman Lü, Shaman Fan, and Shaman Xiang flanking Yayu’s body, all holding the Elixir of Immortality to restore him... Upon Mount Ling, the Ten Shamans ascend and descend, for all medicinal herbs gather there.',
    appearanceOrGeography:
      'Ceremonial western mountain altar crowned by robed shaman Peng elevating a luminous jade elixir chalice.',
    culturalSignificance:
      'Foundational myth of Chinese herbal pharmacology, physician lineages ("Wu Peng"), and shamanic sky-travel.',
  },
  // (Wei / erfu-wei moved to EIGHTEEN_SCROLLS_RAW_NESTED under mount-shushu)

  // ================= SCROLL 12 · 海内北经 (1 SEA ENTRY + 1 WORLD ENTRY) =================
  {
    id: 'bingyi',
    catalogNumber: 'SHJ-SC22',
    packId: 'eighteen-scrolls',
    placementMode: 'sea',
    nameEn: 'Bingyi (Hebo) — River God',
    nameZh: '冰夷',
    pinyin: 'Bīngyí',
    category: 'creature',
    realm: 'north',
    chapterZh: '海内北经 · 从极之渊',
    chapterEn: 'Classic Within the Northern Sea',
    coordinates: { x: -19, z: -57 },
    monumentStyle: 'serpent_deity',
    accentHex: '#2E6C84',
    omenOrNature: 'Lord of the Three-Hundred-Fathom Congji Abyss Riding Twin Dragons',
    summary:
      'Known more widely as Hebo, Lord of the Yellow River, Bingyi holds eternal court inside the three-hundred-fathom Congji Abyss, driving twin coiling dragons across frigid northern waters.',
    historicalDescription: [
      'In the Classic Within the Northern Sea, the River God appears as Bingyi (or Fengyi)—bearing a serene human countenance yet harnessing two horned dragons beneath swirling abyssal currents.',
      'From the Songs of Chu ("Nine Songs: Hebo") onward, riding twin scaly dragons across surging waters remained the quintessential image of China’s supreme river deity.',
    ],
    originalChinese:
      '从极之渊深三百仞，维冰夷恒都焉。冰夷人面，乘两龙。一曰忠极之渊。',
    englishTranslation:
      'The Abyss of Congji plunges three hundred fathoms deep; here Bingyi forever holds his capital. Bingyi has a human face and rides upon two dragons.',
    appearanceOrGeography:
      'Robed water sovereign standing astride twin coiling azurite-jade dragons above a northern whirlpool crest.',
    culturalSignificance:
      'Canonical earliest depiction of Hebo, Lord of the Yellow River, echoed directly in Qu Yuan’s Nine Songs.',
  },
  {
    id: 'jiliang',
    catalogNumber: 'SHJ-SC23',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Jiliang — Golden-Eyed Longevity Steed',
    nameZh: '吉量',
    pinyin: 'Jíliáng',
    category: 'creature',
    realm: 'north',
    chapterZh: '海内北经 · 犬封国',
    chapterEn: 'Classic Within the Northern Sea',
    coordinates: { x: 32.0, z: -82.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C8A652',
    omenOrNature: 'Silk-White, Crimson-Maned Dappled Steed Granting a Millennium',
    summary:
      'Roaming Quanfeng Country beyond the northern marches, the rare Jiliang steed gleams with silk-white dappled flanks, a flowing vermilion mane, and eyes bright as burnished gold.',
    historicalDescription: [
      'Mentioned immediately after the Western Han Queen Mother’s northern shrines in Scroll 12, Jiliang belongs to the elite triad of Shan Hai Jing auspicious steeds alongside Chenghuang and Zouwu.',
      'Classical tribute records identify Jiliang (or Jihuang) as an emblem of peaceful sage rule—for whoever mounts its saddle is blessed with a thousand years of vigor.',
    ],
    originalChinese:
      '犬封国曰犬戎国……有文马，缟身朱鬣，目若黄金，名曰吉量，乘之寿千岁。',
    englishTranslation:
      'Quanfeng Country is also called Quanrong... There lives a patterned steed with a white-silk body, a vermilion mane, and eyes like yellow gold, named Jiliang; whoever rides it lives a thousand years.',
    appearanceOrGeography:
      'Pure ivory-white dappled horse with a sweeping cinnabar-red mane and gleaming golden eyes.',
    culturalSignificance:
      'Celebrated northern tribute-steed symbolizing long-lived sovereign harmony.',
  },

  // ================= SCROLL 13 · 海内东经 (2 SEA ENTRIES + 1 WORLD ENTRY) =================
  {
    id: 'lingyu-merfolk',
    catalogNumber: 'SHJ-SC24',
    packId: 'eighteen-scrolls',
    placementMode: 'sea',
    nameEn: 'Lingyu — Four-Limbed Sea Spirit',
    nameZh: '陵鱼',
    pinyin: 'Língyú',
    category: 'creature',
    realm: 'east',
    chapterZh: '海内东经',
    chapterEn: 'Classic Within the Eastern Sea',
    coordinates: { x: 58, z: -17 },
    monumentStyle: 'serpent_deity',
    accentHex: '#31767C',
    omenOrNature: 'Human-Faced Fish-Bodied Being With Four Limbs in the Eastern Sea',
    summary:
      'Swimming amid the misty currents between Mount Lie-Gushe and Penglai in the Eastern Sea, Lingyu unites a sculpted human head, four agile hands and feet, and a shimmering carp body.',
    historicalDescription: [
      'Appearing in the vivid maritime appendix of Scroll 13 alongside Penglai, Giant Sea Crab, and Giant Sea Bream, Lingyu became the definitive "sea-person" (hairen / jiaoren) of Chinese natural lore.',
      'Commentators also linked Lingyu to the Chu Tianwen question ("Whence comes the Lingyu?") and coastal mermaid lore whose tears crystallize into pearls.',
    ],
    originalChinese:
      '陵鱼人面，手足，鱼身，在海中。',
    englishTranslation:
      'The Lingyu has a human face, hands and feet, and the body of a fish, dwelling within the sea.',
    appearanceOrGeography:
      'Four-limbed celadon-and-gold sea-carp spirit with a serene sculpted human face arching above Eastern Sea crests.',
    culturalSignificance:
      'Cornerstone text of East Asian mermaid and jiaoren (pearl-weeping sea-folk) mythology.',
  },
  {
    id: 'giant-sea-bream',
    catalogNumber: 'SHJ-SC25',
    packId: 'eighteen-scrolls',
    placementMode: 'sea',
    nameEn: 'Giant Sea Bream — Leviathan',
    nameZh: '大鯾',
    pinyin: 'Dàbiān',
    category: 'creature',
    realm: 'east',
    chapterZh: '海内东经',
    chapterEn: 'Classic Within the Eastern Sea',
    coordinates: { x: 52, z: -35 },
    monumentStyle: 'serpent_deity',
    accentHex: '#255D6E',
    omenOrNature: 'Thousand-Li Armored Leviathan of the Open Eastern Sea',
    summary:
      'A colossal ocean leviathan prowling the deep Eastern Sea beside the Giant Sea Crab—its broad ridged back breaching the waves like a submerged azure island.',
    historicalDescription: [
      'In three terse characters ("Dabian dwells in the sea"), Scroll 13 pairs this giant sea bream directly with the Giant Sea Crab and Penglai Isle—echoing archaic accounts of thousand-li sea beasts akin to Zhuangzi’s Kun.',
      'Commentators identify it as a monumental bream-like ocean titan whose migrations stir towering swells across the Eastern Sea channel.',
    ],
    originalChinese:
      '大鯾居海中。',
    englishTranslation:
      'The Giant Sea Bream dwells within the open sea.',
    appearanceOrGeography:
      'Deep azurite-bronze leviathan bream breaching ringed white-foam swells with gilded dorsal spines.',
    culturalSignificance:
      'Canonical marine titan anchoring the oceanic zoology of the Inner Eastern Sea Classic.',
  },
  {
    id: 'lie-gushe-isle',
    catalogNumber: 'SHJ-SC26',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Mount Lie-Gushe',
    nameZh: '列姑射山',
    pinyin: 'Liègūyè Shān',
    category: 'location',
    realm: 'east',
    chapterZh: '海内东经',
    chapterEn: 'Classic Within the Eastern Sea',
    coordinates: { x: 89.0, z: -18.0 },
    monumentStyle: 'penglai_pavilion',
    accentHex: '#35746A',
    omenOrNature: 'Ring-Mountains Immortal Archipelago Amid the Eastern Sea River-Isle',
    summary:
      'A serene ring-shored archipelago rising out of the Eastern Sea beside Gushe Kingdom—immortalized by Zhuangzi as the mist-veiled sanctuary of skin-like-ice-and-snow Daoist immortals.',
    historicalDescription: [
      'Scroll 13 opens its maritime entries with Lie-Gushe standing inside the river-bound sea-isles, and notes just southwest of it the mountain-ringed Kingdom of Gushe.',
      'Zhuangzi’s opening chapter "Carefree Wandering" famously places a Perfected Immortal upon Miaogushe Mountain who inhales wind, sips morning dew, rides flying dragons beyond the Four Seas, and protects harvests from blight.',
    ],
    originalChinese:
      '列姑射在海河州中……姑射国在海中，属列姑射，西南，山环之。',
    englishTranslation:
      'Mount Lie-Gushe stands amidst the river-channel isles of the sea... The Kingdom of Gushe lies within the sea belonging to Lie-Gushe to the southwest, ringed all around by mountain peaks.',
    appearanceOrGeography:
      'Ring-cliffed white-jade and emerald sea sanctuary crowned with an octagonal frost-and-jade pavilion.',
    culturalSignificance:
      'Sacred geographical prototype behind Zhuangzi’s immortal sanctuary of Carefree Wandering.',
  },

  // ================= SCROLL 14 · 大荒东经 (1 SEA ENTRY + 2 WORLD ENTRIES) =================
  {
    id: 'giant-sea-crab',
    catalogNumber: 'SHJ-SC27',
    packId: 'eighteen-scrolls',
    placementMode: 'sea',
    nameEn: 'Giant Sea Crab',
    nameZh: '大蟹',
    pinyin: 'Dàxiè',
    category: 'creature',
    realm: 'east',
    chapterZh: '海内东经 · 大荒东经',
    chapterEn: 'Classic Within & Great Wilderness: Eastern Sea',
    coordinates: { x: 50.0, z: 32.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#A6462E',
    omenOrNature: 'Thousand-Li Armored Sovereign Crab Attended by Nüchou',
    summary:
      'A colossal scarlet-and-bronze sea crab whose shell spans a thousand li across the Eastern Sea—noted in Scroll 13 and linked in the Great Wilderness East to the mystic attendant Nüchou.',
    historicalDescription: [
      'Guo Pu cites archaic glosses claiming this legendary sea crustacean measures a full thousand li from claw to claw—so vast its shell resembles a submerged island plateau.',
      'In Scroll 14, the Great Wilderness Eastern Classic adds an intriguing mythic detail right before Fusang: "Within the sea dwells Nüchou, and Nüchou possesses the Giant Sea Crab."',
    ],
    originalChinese:
      '大蟹在海中……海内有两人，名曰女丑。女丑有大蟹。',
    englishTranslation:
      'The Giant Sea Crab dwells within the sea... Within the sea abides Nüchou, and Nüchou keeps the Giant Sea Crab.',
    appearanceOrGeography:
      'Monumental cinnabar-bronze sea crab raising twin articulated pincers and eight armored legs over swirling tides.',
    culturalSignificance:
      'Most celebrated marine crustacean titan in classical Chinese cosmography.',
  },
  {
    id: 'wang-hai',
    catalogNumber: 'SHJ-SC28',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Wang Hai — Ancestral Hero',
    nameZh: '王亥',
    pinyin: 'Wánghài',
    category: 'creature',
    realm: 'east',
    chapterZh: '大荒东经 · 困民国',
    chapterEn: 'Classic of the Great Wilderness: East',
    coordinates: { x: 84.0, z: -46.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#B6893B',
    omenOrNature: 'Pre-Dynastic Shang Ancestor Grasping Twin Birds',
    summary:
      'Holding two birds in his outstretched hands in the Eastern Great Wilderness, Wang Hai is the historic pre-dynastic Shang hero whose cattle-herding alliance and tragic betrayal by Youyi are echoed in oracle bones.',
    historicalDescription: [
      'Discovered verbatim in Anyang Shang oracle-bone inscriptions as High Ancestor Hai (Gaozu Hai), Wang Hai represents a stunning bridge between verifiable Bronze Age history and the Great Wilderness classics.',
      'Scroll 14 preserves the archaic saga: entrusting herds of oxen to the River God Hebo at Youyi, Wang Hai was slain by Youyi’s chieftain, prompting Hebo’s vengeance.',
    ],
    originalChinese:
      '有困民国，勾姓，黍食。有人曰王亥，两手操鸟，方食其头。王亥托于有易、河伯仆牛。有易杀王亥，取仆牛。',
    englishTranslation:
      'There is Kunmin Country, surnamed Gou, eaters of millet. There is a figure named Wang Hai grasping a bird in both hands... Wang Hai entrusted his cattle with Youyi and the River God; Youyi slew Wang Hai and seized his oxen.',
    appearanceOrGeography:
      'Bronze-clad ancestral Shang sovereign elevating twin sculpted birds atop a terraced oracle altar.',
    culturalSignificance:
      'Famous historical confirmation proving the Great Wilderness classics preserve authentic Shang-era oral tradition.',
  },
  {
    id: 'shebishi',
    catalogNumber: 'SHJ-SC29',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Shebishi — Great-Eared Spirit',
    nameZh: '奢比尸',
    pinyin: 'Shēbǐshī',
    category: 'creature',
    realm: 'east',
    chapterZh: '大荒东经 · 海外东经',
    chapterEn: 'Classic of the Great Wilderness: East',
    coordinates: { x: 90.0, z: 8.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#2E725A',
    omenOrNature: 'Hound-Eared Beast-Bodied Spirit Wearing Azure Serpents',
    summary:
      'A primordial eastern spirit uniting a calm human visage, oversized hound-like ears threaded with twin azure serpents, and a muscular beast’s body.',
    historicalDescription: [
      'Positioned between the Country of Giants and Country of Gentlemen in Scroll 9 and reappearing in Scroll 14, Shebishi ("Corpse/Effigy of Shebi") shares the archaic serpent-ear-ring motif of directional sea deities.',
      'In the Huainanzi, Shebi even appears alongside Chiyou and Kua Fu as an ancient guardian spirit of the northeastern quarters.',
    ],
    originalChinese:
      '有神，人面、犬耳、兽身，珥两青蛇，名曰奢比尸。',
    englishTranslation:
      'There abides a deity with a human face, hound’s ears, and the body of a beast, wearing two azure serpents at his ears; his name is Shebishi.',
    appearanceOrGeography:
      'Beast-bodied jade-and-bronze guardian spirit with tall sculpted hound-ears draped in coiled azure snakes.',
    culturalSignificance:
      'Key witness to early Shang-Chu "corpse-effigy" (shi 尸) ancestral spirit iconography.',
  },

  // ================= SCROLL 15 · 大荒南经 (2 WORLD ENTRIES) =================
  {
    id: 'fengmu-maple',
    catalogNumber: 'SHJ-SC30',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Fengmu — Maple of Chi You’s Shackles',
    nameZh: '枫木',
    pinyin: 'Fēngmù',
    category: 'location',
    realm: 'south',
    chapterZh: '大荒南经 · 宋山',
    chapterEn: 'Classic of the Great Wilderness: South',
    coordinates: { x: -8.0, z: 110.0 },
    monumentStyle: 'denglin_grove',
    accentHex: '#B63A26',
    omenOrNature: 'Blood-Crimson Sacred Maple Sprouted From War God Chi You’s Fetters',
    summary:
      'Rooted atop Mount Song in the Great Southern Wilderness beside crimson serpents, this blazing red maple grew miraculously from the discarded wooden shackles cast off when Chi You was slain.',
    historicalDescription: [
      'Scroll 15 links the northern war of Huangdi and Chi You directly to the lush southern forests: where Chi You’s wooden yoke and handcuffs were discarded atop Mount Song, they took root as the Sacred Maple (Fengmu).',
      'Later lore explains the maple’s fiery autumn crimson as the lingering martial spirit of Chi You’s blood, sacred in Chu shamanic poetry ("Summons of the Soul").',
    ],
    originalChinese:
      '有宋山者，有赤蛇，名曰育蛇。有木生山上，名曰枫木。枫木，蚩尤所弃其桎梏，是为枫木。',
    englishTranslation:
      'There rises Mount Song, where crimson serpents called Yu snakes dwell. A tree grows upon the mountain called Fengmu (Maple): where Chi You cast aside his shackles and fetters, there sprang forth the Maple Tree.',
    appearanceOrGeography:
      'Blazing crimson-foliaged ancient maple coiled by a red serpent above carved bronze shackle stones.',
    culturalSignificance:
      'Origin myth explaining the red autumn foliage of China’s sacred maple and its role in Chu shamanic ritual.',
  },
  {
    id: 'huantou',
    catalogNumber: 'SHJ-SC31',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Huantou — Winged Sea Fisher',
    nameZh: '驩头',
    pinyin: 'Huāntóu',
    category: 'creature',
    realm: 'south',
    chapterZh: '大荒南经 · 海外南经',
    chapterEn: 'Classic of the Great Wilderness: South',
    coordinates: { x: 28.0, z: 92.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#356E78',
    omenOrNature: 'Bird-Beaked, Wing-Walking Fisher Spirit Banished South',
    summary:
      'Bearing a human face prolonged into a hooked bird’s beak, Huantou walks upon twin feathered wings across coastal reefs while spearing fish from the Southern Sea.',
    historicalDescription: [
      'Revered in the Book of Documents as one of the Four Banished Chieftains alongside Gong Gong and Gun, Huandou appears vividly across Scrolls 6, 15, and 17 as an ancestral winged coastal clan.',
      'Scroll 15 paints a memorable natural scene: leaning on its wings as crutches along the southern tide, Huantou gathers sea fish and wild white millet.',
    ],
    originalChinese:
      '大荒之中，有人名曰驩头……驩头人面鸟喙，有翼，食海中鱼，杖翼而行。维宜芑苣，穋杨是食。有驩头之国。',
    englishTranslation:
      'Amid the Great Wilderness dwells one named Huantou... Huantou has a human face and a bird’s beak, with wings; he feeds upon fish from the sea, leaning upon his wings to walk.',
    appearanceOrGeography:
      'Winged beaked bronze-and-azure figure bracing itself on spread pinions while lifting a gleaming sea fish.',
    culturalSignificance:
      'Key mythological link between the Four Exiled Clans of classical statecraft and coastal totemic bird clans.',
  },

  // ================= SCROLL 16 · 大荒西经 (3 WORLD ENTRIES) =================
  {
    id: 'changxi',
    catalogNumber: 'SHJ-SC32',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Changxi — Mother of Twelve Moons',
    nameZh: '常羲',
    pinyin: 'Chángxī',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经',
    chapterEn: 'Classic of the Great Wilderness: West',
    coordinates: { x: -96.0, z: -44.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#B8B0C8',
    omenOrNature: 'Lunar Goddess Bathing the Twelve Moons in the Western Wilderness',
    summary:
      'Just as Xihe birthed and bathed the Ten Suns in the Eastern Sea, Imperial Consort Changxi gave birth to the Twelve Moons and cleanses their silver crescents in the far Western Wilderness.',
    historicalDescription: [
      'A short, jewel-like passage near the heart of Scroll 16 preserves China’s oldest lunar-calendar goddess: Di Jun’s consort Changxi (later fused with Chang’e and Heng’e).',
      'Her twelve moons mirror the twelve lunations of the ancient agricultural year, balancing the solar ten-day week governed by Xihe in the east.',
    ],
    originalChinese:
      '有女子方浴月。帝俊妻常羲，生月十二，此始浴之。',
    englishTranslation:
      'There stands a goddess in the act of bathing the moons. Changxi, consort of Di Jun, gave birth to the twelve moons, and here first bathed them.',
    appearanceOrGeography:
      'Silver-robed lunar goddess raising a glowing moon orb encircled by twelve orbital crescent moons above a jade basin.',
    culturalSignificance:
      'Primary classical counterpart to Sun Mother Xihe and foundational source for Chang’e lunar worship.',
  },
  {
    id: 'xiahou-kai',
    catalogNumber: 'SHJ-SC33',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Xiahou Kai — Bringers of Nine Songs',
    nameZh: '夏后开',
    pinyin: 'Xiàhòu Kāi',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经 · 海外西经',
    chapterEn: 'Classic of the Great Wilderness: West',
    coordinates: { x: -98.0, z: 56.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#C59A45',
    omenOrNature: 'Xia Sovereign Ascending to Heaven Upon Twin Dragons for Sacred Music',
    summary:
      'Wearing two azure serpents at his ears and riding twin dragons beneath three-tiered clouds, King Qi of Xia (Kai) ascended two-thousand-fathom Tianmu Plain to bring down the celestial Nine Debates and Nine Songs.',
    historicalDescription: [
      'Son of Yu the Great (renamed Kai in Han taboo texts avoiding Emperor Jing’s personal name Qi), Xiahou Kai stands at the threshold between mythic sovereigns and the Xia dynasty.',
      'Both Scroll 7 ("Three-tiered clouds on the Plain of Great Music") and Scroll 16 celebrate his celestial ascent and performance of the Nine Shao hymns accompanied by jade rings and feather plumes.',
    ],
    originalChinese:
      '西南海之外，赤水之南，流沙之西，有人珥两青蛇，乘两龙，名曰夏后开。开上三嫔于天，得九辩与九歌以下。此天穆之野，高二千仞，开焉得始歌九招。',
    englishTranslation:
      'Beyond the Southwestern Sea, south of the Red River and west of the Shifting Sands, one wears two azure serpents and rides two dragons, named Xiahou Kai. Three times Kai ascended as guest to Heaven and brought down the Nine Debates and Nine Songs; atop two-thousand-fathom Tianmu Plain, Kai first sang the Nine Shao.',
    appearanceOrGeography:
      'Cloud-terraced golden altar bearing sovereign Kai astride twin dragons beneath three swirling mist rings.',
    culturalSignificance:
      'Classic origin myth of Qu Yuan’s "Nine Songs" and ritual court music in the Xia tradition.',
  },
  {
    id: 'prince-changqin',
    catalogNumber: 'SHJ-SC34',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Prince Changqin — Lord of Music',
    nameZh: '太子长琴',
    pinyin: 'Tàizǐ Chángqín',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经 · 榣山',
    chapterEn: 'Classic of the Great Wilderness: West',
    coordinates: { x: -78.0, z: -50.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#4E7D73',
    omenOrNature: 'Descendant of Fire God Zhurong Who Originated Musical Modes Upon Mount Yao',
    summary:
      'Descended from Emperor Zhuanxu through Laotong and Fire Lord Zhurong, Prince Changqin abides atop fragrant Mount Yao in the Western Wilderness, where he first tuned the melodies of Heaven and Earth.',
    historicalDescription: [
      'Nestling between Mount Mang and Mount Gui in Scroll 16, Mount Yao serves as the quiet retreat of Prince Changqin ("Long Zither"), whose lineage unites cosmic fire with musical refinement.',
      'Around his jade terrace sing the three five-colored phoenixes—Huangniao, Luanniao, and Fengniao—echoing the musical wind (yuefeng) he first composed.',
    ],
    originalChinese:
      '有榣山，其上有人，号曰太子长琴。颛顼生老童，老童生祝融，祝融生太子长琴，是处榣山，始作乐风。',
    englishTranslation:
      'There rises Mount Yao; atop it abides one called Prince Changqin. Zhuanxu begot Laotong, Laotong begot Zhurong, and Zhurong begot Prince Changqin, who dwells upon Mount Yao and first originated the modes of music.',
    appearanceOrGeography:
      'Jade mountain terrace displaying Prince Changqin seated before an arched bronze-and-gold seven-string guqin zither.',
    culturalSignificance:
      'Celebrated founder of melodic modes in Chinese antiquity and centerpiece of modern Xianxia fantasy.',
  },

  // ================= SCROLL 17 · 大荒北经 (2 WORLD ENTRIES) =================
  {
    id: 'nuba',
    catalogNumber: 'SHJ-SC35',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Nüba — Azure Drought Goddess',
    nameZh: '黄帝女魃',
    pinyin: 'Huángdì Nǚbá',
    category: 'creature',
    realm: 'north',
    chapterZh: '大荒北经 · 係昆之山',
    chapterEn: 'Classic of the Great Wilderness: North',
    coordinates: { x: -22.0, z: -98.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#2E6A78',
    omenOrNature: 'Sky-Daughter Clad in Azure Robes Who Ended Chi You’s Storm',
    summary:
      'When Chi You summoned Wind Earl and Rain Master to unleash blinding gales over Zhuolu/Jizhou, Yellow Emperor called down the heavenly goddess Ba clad in azure robes—instantly halting the tempest, yet trapping her on earth where drought follows her steps.',
    historicalDescription: [
      'Standing among the most dramatic passages in Scroll 17, Yellow Emperor’s daughter Ba (Nüba) turns the tide of the mythic Battle of Jizhou after Yinglong’s floodwaters failed to overcome Chi You’s storm deities.',
      'Unable to reascend to heaven after spending her celestial radiance in battle, Ba was gently resettled north of the Red River by agricultural hero Shujun—explaining why folk rituals cry "Goddess, travel north!" during summer droughts.',
    ],
    originalChinese:
      '有人衣青衣，名曰黄帝女魃……蚩尤请风伯雨师，纵大风雨。黄帝乃下天女曰魃，雨止，遂杀蚩尤。魃不得复上，所居不雨。',
    englishTranslation:
      'There stands one clad in azure robes named Nüba, daughter of the Yellow Emperor... Chi You summoned Wind Earl and Rain Master to loose tempestuous gales and rain; the Yellow Emperor called down the heavenly maiden Ba—the storm ceased, and Chi You was slain. Yet Ba could ascend no more, and wherever she abides no rain falls.',
    appearanceOrGeography:
      'Azure-robed solar-radiant goddess framed by sun-parched golden stone rings atop Mount Xikun.',
    culturalSignificance:
      'Iconic tragic heroine of the Yellow Emperor vs. Chi You war and enduring figure in traditional rain-making prayers.',
  },
  {
    id: 'chi-you',
    catalogNumber: 'SHJ-SC36',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Chi You — Lord of Bronze & War',
    nameZh: '蚩尤',
    pinyin: 'Chīyóu',
    category: 'creature',
    realm: 'north',
    chapterZh: '大荒北经 · 大荒东经',
    chapterEn: 'Classic of the Great Wilderness: North',
    coordinates: { x: 14.0, z: -100.0 },
    monumentStyle: 'zhongshan_beacon',
    accentHex: '#9E3324',
    omenOrNature: 'Bronze-Forging Martial Sovereign Who Commanded Wind & Rain',
    summary:
      'Forger of ancient bronze halberds and leader of the Nine Li confederacy, Chi You commanded Wind Earl and Rain Master in epic battle across the northern plain of Jizhou before falling to Yinglong and Nüba.',
    historicalDescription: [
      'Paired with Yinglong in Scroll 14, Maple of Mount Song in Scroll 15, and Nüba in Scroll 17, Chi You ranks alongside the Yellow Emperor and Flame Emperor as one of the Three Ancestral Sovereigns of Chinese civilization.',
      'Far from a mere villain, later traditions venerated Chi You as the patron deity of metallurgy, military banners, and northern steppe valor.',
    ],
    originalChinese:
      '蚩尤作兵伐黄帝，黄帝乃令应龙攻之冀州之野。应龙畜水。蚩尤请风伯雨师，纵大风雨……应龙出南极，杀蚩尤与夸父。',
    englishTranslation:
      'Chi You forged weapons and marched against the Yellow Emperor; the Yellow Emperor commanded Yinglong to attack him upon the plains of Jizhou. Yinglong dammed the waters, while Chi You summoned Wind Earl and Rain Master to loose great gales and rain.',
    appearanceOrGeography:
      'Horned bronze war sovereign hoisting crossed ceremonial halberd-axes above storm-wreathed obsidian crags.',
    culturalSignificance:
      'Co-ancestor of the Three Sovereign lineages alongside Huangdi and Yandi, revered across Hmong-Miao and Han martial traditions.',
  },

  // ================= SCROLL 18 · 海内经 (1 WORLD ENTRY HERE + 1 NESTED BELOW) =================
  {
    id: 'duguang-plain',
    catalogNumber: 'SHJ-SC37',
    packId: 'eighteen-scrolls',
    placementMode: 'world',
    nameEn: 'Plain of Duguang',
    nameZh: '都广之野',
    pinyin: 'Dūguǎng zhī Yě',
    category: 'location',
    realm: 'south',
    chapterZh: '海内经',
    chapterEn: 'Classic Within the Seas',
    coordinates: { x: -48.0, z: 86.0 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#4E8256',
    omenOrNature: 'Earth-Center Paradise of Self-Sprouting Grains & Singing Phoenixes',
    summary:
      'Famed in Scroll 18 as the very center of Heaven and Earth where Agricultural Lord Hou Ji lies buried, Duguang Plain blossoms year-round with self-sowing millet, rich rice, evergreen magic grasses, and dancing phoenixes.',
    historicalDescription: [
      'Positioned between the southwestern Black Waters (also identified with the lush Chengdu Plain in Sichuan tradition), Duguang spans three hundred li as the agricultural heart of the mortal cosmos.',
      'Scroll 18 celebrates it as the homeland of Pure Maiden Su Nü and eternal paradise where Luan birds sing unbidden, Feng birds dance, and all herbs never wither in winter or summer.',
    ],
    originalChinese:
      '西南黑水之间，有都广之野，后稷葬焉。其城方三百里，盖天地之中，素女所出也。爰有膏菽、膏稻、膏黍、膏稷，百谷自生，冬夏播琴。鸾鸟自歌，凤鸟自舞。',
    englishTranslation:
      'Between the southwestern Black Waters lies the Plain of Duguang, where Hou Ji is buried. Its domain is three hundred li square—verily the center of Heaven and Earth, whence Pure Maiden Su Nü came. There rich beans, rice, millet, and panic-grass spring up of themselves; Luan birds sing of their own accord and Phoenixes dance.',
    appearanceOrGeography:
      'Golden-millet tiered terrace sanctuary flanked by evergreen spirit stalks and twin dancing golden songbirds.',
    culturalSignificance:
      'Earliest Chinese literary paradise of perpetual harvest and earth-center cosmology (often linked to ancient Shu/Chengdu).',
  },
];

/**
 * Nested Mountain Spirits & Primordial Legends from Scrolls 3, 5, and 18 (`placementMode: 'nested'`).
 * Resolving coordinates deterministically around Mount Zhong, Mount Gumi, and Mount Taishi.
 */
export const EIGHTEEN_SCROLLS_RAW_NESTED: readonly ShanHaiEntity[] = [
  // Scroll 3 · 北山经 (Nested inside Mount Zhong — 北次二经 · 景山)
  {
    id: 'suanyu',
    catalogNumber: 'SHJ-SC38',
    packId: 'eighteen-scrolls',
    placementMode: 'nested',
    parentHubId: 'mount-zhong',
    nameEn: 'Suanyu — Four-Winged Snake-Bird',
    nameZh: '酸与',
    pinyin: 'Suānyǔ',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次二经 · 景山',
    chapterEn: 'Classic of the Northern Mountains, II',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#356E78',
    omenOrNature: 'Four-Winged, Six-Eyed, Three-Footed Serpent-Bird of Mount Jing',
    summary:
      'A surreal northern marvel combining a long coiling serpent’s torso with four feathered wings, six watchful eyes, and three clawed feet, overlooking Salt-Merchant Marsh.',
    historicalDescription: [
      'Atop Mount Jing in the Second Northern Classic—rich in white jade, ochre, mountain yams, and wild Sichuan pepper—hovers the striking Suanyu.',
      'Like its eastern cousin Zhuru, its shrill cry repeats its own name ("Suanyu!") as a stark warning of impending dread across northern citadels.',
    ],
    originalChinese:
      '又南三百里，曰景山……有鸟焉，其状如蛇，而四翼、六目、三足，名曰酸与，其鸣自詨，见则其邑有恐。',
    englishTranslation:
      'Three hundred li south rises Mount Jing... There dwells a bird shaped like a serpent with four wings, six eyes, and three feet, named Suanyu; crying its own name, its sighting brings terror to the city.',
    appearanceOrGeography:
      'Coiled turquoise serpent-bird spreading four wings, six glowing eyes, and three bronze talons.',
    culturalSignificance:
      'One of the Northern Mountain Classic’s boldest composite sky-serpents.',
  },

  // Scroll 5 · 中山经 (Nested inside Mount Gumi — 中次八经 · 光山)
  {
    id: 'jimeng',
    catalogNumber: 'SHJ-SC39',
    packId: 'eighteen-scrolls',
    placementMode: 'nested',
    parentHubId: 'mount-gumi',
    nameEn: 'Jimeng — Dragon-Headed Storm God',
    nameZh: '计蒙',
    pinyin: 'Jìméng',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次八经 · 光山',
    chapterEn: 'Classic of the Central Mountains, VIII',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#2C6A75',
    omenOrNature: 'Rain-Bearing Spirit of Zhang Abyss With Human Body & Dragon Head',
    summary:
      'Presiding over radiant Mount Guang and often swimming inside the deep Zhang Abyss, the storm god Jimeng combines an upright human torso with a horned dragon’s head—every arrival and departure heralding whirlwind and downpour.',
    historicalDescription: [
      'Representing the Eighth Central Classic in the heartland highlands, Jimeng belongs to China’s archaic mountain-and-abyss weather deities who govern agricultural rain long before imperial dragon-king temples.',
      'Whenever clouds gather over central valleys, ancient chroniclers attributed the sudden gust and torrential rain to Jimeng rising from Zhang Abyss.',
    ],
    originalChinese:
      '又东百三十里，曰光山，其上多碧，其下多木。神计蒙处之，其状人身而龙首，恒游于漳渊，出入必有飘风暴雨。',
    englishTranslation:
      'One hundred and thirty li farther east rises Mount Guang, abounding in jasper above and timber below. The deity Jimeng abides here, human-bodied with a dragon’s head; ever roaming the Zhang Abyss, his coming and going inevitably bring whirlwinds and driving rain.',
    appearanceOrGeography:
      'Azurite-robed upright deity crowned with an antlered bronze dragon head above swirling storm rings.',
    culturalSignificance:
      'Primary weather-spirit archetype of the Central Mountains Classic.',
  },

  // Scroll 18 · 海内经 (Nested inside Mount Taishi — Central Altar of the Supreme Emperor)
  {
    id: 'gun-xirang',
    catalogNumber: 'SHJ-SC40',
    packId: 'eighteen-scrolls',
    placementMode: 'nested',
    parentHubId: 'mount-taishi',
    nameEn: 'Gun & Xirang — Self-Growing Soil',
    nameZh: '鲧与息壤',
    pinyin: 'Gǔn yǔ Xīrǎng',
    category: 'creature',
    realm: 'central',
    chapterZh: '海内经',
    chapterEn: 'Classic Within the Seas',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'jade_altar',
    accentHex: '#B68A45',
    omenOrNature: 'Heroic Father of Yu Bearing Heaven’s Self-Expanding Soil Against the Deluge',
    summary:
      'Closing the entire eighteen-scroll Shan Hai Jing, Gun took the Supreme Emperor’s living, self-expanding Xirang earth without waiting for imperial decree in order to stem the sky-swallowing flood—laying the foundation completed by his son Yu the Great.',
    historicalDescription: [
      'Descending from the Yellow Emperor through Luoming as White Horse Gun, Gun risked Heaven’s wrath to save suffering mortals from the Great Deluge, channeling the miraculous living earth (Xirang) that swells endlessly when cast into floodwaters.',
      'Slain upon the outskirts of Mount Yu by Fire Lord Zhurong’s decree, Gun’s undying body birthed Yu the Great—who inherited both Xirang’s earth-shaping power and the mandate to channel the Nine Provinces.',
    ],
    originalChinese:
      '洪水滔天。鲧窃帝之息壤以堙洪水，不待帝命。帝令祝融杀鲧于羽郊。鲧复生禹。帝乃命禹卒布土以定九州。',
    englishTranslation:
      'Floodwaters swelled to touch the sky. Without awaiting the Emperor’s command, Gun took the Emperor’s Xirang (Self-Growing Soil) to dam the deluge. The Emperor commanded Zhurong to slay Gun upon Yu’s outskirts; from Gun was reborn Yu, whom the Emperor then charged to spread the soil and settle the Nine Provinces.',
    appearanceOrGeography:
      'Ceremonial bronze-clad hero cradling a glowing golden-ochre mound of terraced self-growing Xirang earth.',
    culturalSignificance:
      'Grand finale of the Shan Hai Jing (Scroll 18) and foundational myth of Chinese flood heroism alongside Yu the Great.',
  },
  // Scroll 2 · 西次三经 (Nested inside Mount Yin — 阴山)
  {
    id: 'tiangou',
    catalogNumber: 'SHJ-SC04',
    packId: 'eighteen-scrolls',
    placementMode: 'nested',
    parentHubId: 'mount-yin',
    nameEn: 'Tiangou — White-Headed Guardian',
    nameZh: '天狗',
    pinyin: 'Tiāngǒu',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 阴山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#B9ABA0',
    omenOrNature: 'Protective White-Headed Wildcat of Mount Yin',
    summary:
      'Before later folklore cast it as a celestial eclipse-hound, the original Tiangou of Mount Yin was a noble white-headed wildcat-fox that wards away misfortune.',
    historicalDescription: [
      'Three hundred li west of Mount Zhang’e rises Mount Yin, whose Zhuoyu stream flows southward into shell-rich Fan Marsh.',
      'In the Shan Hai Jing’s earliest attestation, Tiangou resembles a wildcat with a snowy-white head and a resonant call like "liuliu", revered as an apotropaic talisman against calamity.',
    ],
    originalChinese:
      '又西三百里，曰阴山。浊浴之水出焉，而南流注于蕃泽，其中多文贝。有兽焉，其状如狸而白首，名曰天狗，其音如榴榴，可以御凶。',
    englishTranslation:
      'Three hundred li farther west rises Mount Yin, from which the Zhuoyu River flows south into Fan Marsh rich in patterned cowries. There dwells a beast shaped like a wildcat with a white head named Tiangou, whose cry sounds like "liuliu"—it wards off misfortune.',
    appearanceOrGeography:
      'Alabaster-headed bronze wildcat guarding a western cowrie-shell terrace on Mount Yin.',
    culturalSignificance:
      'Earliest classical source for the Tiangou mythos before its Han-era conflation with shooting stars and solar eclipses.',
  },
  // Scroll 11 · 海内西经 (Nested inside Mount Shushu — 疏属之山)
  {
    id: 'erfu-wei',
    catalogNumber: 'SHJ-SC21',
    packId: 'eighteen-scrolls',
    placementMode: 'nested',
    parentHubId: 'mount-shushu',
    nameEn: 'Wei — Chained Titan of Shushu',
    nameZh: '贰负之臣',
    pinyin: 'Èrfù zhī Chén',
    category: 'creature',
    realm: 'west',
    chapterZh: '海内西经 · 疏属之山',
    chapterEn: 'Classic Within the Western Sea',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#6F4E42',
    omenOrNature: 'Bound Accomplice Shackled by the Emperor Upon Mount Shushu',
    summary:
      'For conspiring with Erfu to murder Yayu, Minister Wei was bound forever atop Mount Shushu—his right ankle fettered and his hands and hair tied behind him to a mountain tree.',
    historicalDescription: [
      'Opening the Classic Within the Western Sea, the legend of Wei captures an unforgettable Prometheus-like tableau of cosmic punishment.',
      'During the Han dynasty, workmen excavating a stone chamber in Shangjun allegedly unearthed a giant stone-bound skeleton matching this very passage—an enigma solved from memory by the scholar Liu Xiang using the Shan Hai Jing.',
    ],
    originalChinese:
      '贰负之臣曰危，危与贰负杀窫窳。帝乃梏之疏属之山，桎其右足，反缚两手与发，系之山上木。在开题西北。',
    englishTranslation:
      'Erfu’s minister was named Wei; Wei and Erfu slew Yayu. Whereupon the Supreme Emperor fettered him upon Mount Shushu, shackling his right foot, binding both hands and hair behind his back, and lashing him to a mountain tree.',
    appearanceOrGeography:
      'Dark crag anchored by an ancient gnarled pine and bronze chains binding the kneeling titan Wei.',
    culturalSignificance:
      'Centerpiece of the famous Han dynasty archaeological anecdote proving Liu Xiang’s mastery of the Shan Hai Jing.',
  },
];
