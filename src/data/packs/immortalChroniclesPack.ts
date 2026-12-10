import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Immortal Chronicles & Classic Marvels (山海仙踪群灵志)
 * Forty renowned canonical entries drawn across the Mountain, Sea, Wilderness,
 * and Within-the-Seas classics:
 * - 28 World landmarks (sacred peaks, mountain deities, overseas nations, spirit beasts)
 * - 4 Sea & Coastal prodigies (`placementMode: 'sea'`)
 * - 8 Nested Hub Inhabitants (`placementMode: 'nested'`)
 */
export const IMMORTAL_CHRONICLES_PACK_ORDER = 11;

export const IMMORTAL_CHRONICLES_ENTITIES: readonly ShanHaiEntity[] = [
  // ================= SEA & OCEANIC PRODIGIES (SEA MODE, 4) =================
  {
    id: 'yuhao',
    catalogNumber: 'SHJ-IC01',
    packId: 'immortal-chronicles',
    placementMode: 'sea',
    nameEn: 'Yuhao — Sea Patriarch & Lord of Mariners',
    nameZh: '禺号',
    pinyin: 'Yúhào',
    category: 'creature',
    realm: 'east',
    chapterZh: '大荒北经 · 海内经',
    chapterEn: 'Classic Within the Seas & Great Wilderness, North',
    coordinates: { x: 61.0, z: 11.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#3B949E',
    omenOrNature: 'Son of Di Jun & Forefather of the First Boatbuilders Upon the Eastern Deep',
    summary:
      'Born directly of Heavenly Sovereign Di Jun as sea patriarch and progenitor of Yinliang and Panyu (who forged the very first boats in human history) as well as the Danner People of the Northern Deep—rising from eastern sea currents astride a carved archaic prowed vessel.',
    historicalDescription: [
      'Chronicled in both the Classic Within the Seas ("帝俊生禺号，禺号生淫梁，淫梁生番禺，是始为舟") and Great Wilderness North Classic ("有儋耳之国，任姓，禺号子，食谷"), Yuhao anchors oceanic navigation and coastal lineage in Shan Hai Jing mythology.',
      'Set amidst turquoise eastern swells seaward of the Fusang horizon, his gilt-robed figure steadies a dragon-prowed boat ringed by curling jade waves.',
    ],
    originalChinese:
      '帝俊生禺号，禺号生淫梁，淫梁生番禺，是始为舟。……有儋耳之国，任姓，禺号子，食谷。',
    englishTranslation:
      'Di Jun begot Yuhao; Yuhao begot Yinliang; Yinliang begot Panyu, who first fashioned boats. ... There is the Country of Danner (Pendulous Ears), surnamed Ren, descendants of Yuhao who eat grain.',
    appearanceOrGeography:
      'Seaward eastern deity standing atop an archaic bronze-prowed craft amidst circling oceanic waves.',
    culturalSignificance:
      'Mythic progenitor of maritime boat-building and coastal peoples across the Eastern and Northern Seas.',
  },
  {
    id: 'tuo-alligator',
    catalogNumber: 'SHJ-IC02',
    packId: 'immortal-chronicles',
    placementMode: 'sea',
    nameEn: 'Tuo — Armored Dragon-Alligator of the Min Waters',
    nameZh: '鼍',
    pinyin: 'Tuó',
    category: 'creature',
    realm: 'south',
    chapterZh: '中次九经 · 岷山',
    chapterEn: 'Classic of the Central Mountains, IX',
    coordinates: { x: -13.0, z: 48.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#4E7D5A',
    omenOrNature: 'Heavy-Plated River & Sea Alligator Whose Hide Resounded Like Ritual War Drums',
    summary:
      'Armored amphibious reptile dwelling along the lower reaches and estuaries where the Min River meets the Southern Sea—celebrated in antiquity for its ridged emerald-bronze scutes and resonant booming roar likened to royal bronze-and-hide drums.',
    historicalDescription: [
      'Listed among the premier wonders of Mount Min and the Upper Yangzi ("岷山……江水出焉，东北流注于海，其中多良龟，多鼍"), the Tuo alligator bridged mythic dragon imagery with living river-sea fauna.',
      'Rising half-submerged over frothy southern breakers, its armored dorsal plates, heavy spiked tail, and golden jaws cleave the tidal current.',
    ],
    originalChinese:
      '岷山……江水出焉，东北流注于海，其中多良龟，多鼍。',
    englishTranslation:
      'From Mount Min issues the Great River flowing northeast into the sea; therein dwell many noble tortoises and many Tuo armored alligators.',
    appearanceOrGeography:
      'Armored jade-and-bronze river dragon-alligator lunging through curling southern sea swells.',
    culturalSignificance:
      'Classical prototype of Chinese alluvial dragon imagery and ritual drum-skin craftsmanship.',
  },
  {
    id: 'yufu',
    catalogNumber: 'SHJ-IC03',
    packId: 'immortal-chronicles',
    placementMode: 'sea',
    nameEn: 'Yufu — The Half-Paralyzed Resurrection Fish',
    nameZh: '鱼妇',
    pinyin: 'Yúfù',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -46.0, z: -32.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#6F889E',
    omenOrNature: 'Miraculous Snake-Into-Fish Metamorphosis That Revived Sovereign Zhuanxu',
    summary:
      'Eerie half-withered yet immortal oceanic creature of the Great Wilderness West—born when north winds drove vast springs from heaven, causing a serpent to transform halfway into a fish so Sovereign Zhuanxu himself revived from death.',
    historicalDescription: [
      'Preserved in one of the strangest transformation passages of the Great Wilderness West Classic ("有鱼偏枯，名曰鱼妇。颛顼死即复苏。风道北来，天乃大水泉，蛇乃化为鱼，是谓鱼妇"), Yufu fuses serpent, fish, and sovereign rebirth.',
      'Surfacing in western sea waters, one flank gleams with living azure carp scales while the opposite side trails desiccated obsidian-silver serpent coils.',
    ],
    originalChinese:
      '有鱼偏枯，名曰鱼妇。颛顼死即复苏。风道北来，天乃大水泉，蛇乃化为鱼，是谓鱼妇。颛顼死即复苏。',
    englishTranslation:
      'There is a fish withered on one side, named Yufu: when Zhuanxu died, he thereupon revived. As winds blew from the north and heaven unleashed great springs of water, a serpent transformed into a fish—this is called Yufu, and through it Zhuanxu died yet came back to life.',
    appearanceOrGeography:
      'Asymmetric serpent-fish chimera split cleanly between living scaled flanks and pale withered ribs over western waves.',
    culturalSignificance:
      'Iconic Shan Hai Jing myth of winter-to-spring resurrection tied to Sovereign Zhuanxu.',
  },
  {
    id: 'longgui',
    catalogNumber: 'SHJ-IC04',
    packId: 'immortal-chronicles',
    placementMode: 'sea',
    nameEn: 'Longgui — Dragon-Turtle of the Dike Waters',
    nameZh: '龙龟',
    pinyin: 'Lóngguī',
    category: 'creature',
    realm: 'north',
    chapterZh: '北山经 · 隄山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: 19.0, z: -53.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#3D7A68',
    omenOrNature: 'Domed Dragon-Headed Sea Tortoise Bearing Imperial Longevity & Oceanic Steadiness',
    summary:
      'Venerable northern chimera uniting a horned dragon head and whiskered snout with a hexagonal jade-carved tortoise carapace—native to the Di Waters flowing from Mount Di into the Great Marsh of the North.',
    historicalDescription: [
      'Documented directly in the First Northern Mountains Classic ("隄水出焉，而东流注于泰泽，其中多龙龟"), Longgui stands as the earliest textual attestation of China’s enduring dragon-turtle emblem.',
      'Mounted amidst northern surf coils, its heavy hex-patterned dome supports a rearing bearded dragon head facing the polar currents.',
    ],
    originalChinese:
      '隄水出焉，而东流注于泰泽，其中多龙龟。',
    englishTranslation:
      'The Di Waters issue forth from here and flow east to empty into the Great Marsh; therein dwell many Dragon-Turtles.',
    appearanceOrGeography:
      'Hexagonal-shelled sea tortoise crowned with a horned golden-whiskered dragon head rising above northern waves.',
    culturalSignificance:
      'Textual origin of the Dragon-Turtle motif symbolizing cosmic endurance and imperial stele foundations.',
  },

  // ================= NESTED HUB INHABITANTS (NESTED MODE, 8) =================
  {
    id: 'chishui-nuzi-xian',
    catalogNumber: 'SHJ-IC05',
    packId: 'immortal-chronicles',
    placementMode: 'nested',
    parentHubId: 'zhulong',
    nameEn: 'Chishui Nüzi Xian — Jade-Clad Maiden of Red Water on Mount Zhong',
    nameZh: '赤水女子献',
    pinyin: 'Chìshuǐ Nǚzǐ Xiàn',
    category: 'creature',
    realm: 'north',
    chapterZh: '大荒北经 · 钟山',
    chapterEn: 'Classic of the Great Wilderness, North',
    coordinates: { x: -54.0, z: -76.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#4E8E7D',
    omenOrNature: 'Azure-Robed Goddess Dwelling Beside Torch-Dragon Zhulong Upon Mount Zhong',
    summary:
      'Mysterious azure-garbed celestial maiden abiding upon northern Mount Zhong alongside Torch Dragon Zhulong—paired with the Drought Fury Nüba in the Great Wilderness North sky-pantheon as guardian of the crimson northern springs.',
    historicalDescription: [
      'Recorded immediately after Yellow Emperor’s daughter Ba in the Great Wilderness North Classic ("有钟山者，有女子衣青衣，名曰赤水女子献"), she anchors the sacred feminine presence upon Zhulong’s mountain.',
      'Standing calmly amidst northern basalt crags at the base of Mount Zhong, she lifts a crimson-water jade libation vessel clad in flowing azure-green robes.',
    ],
    originalChinese:
      '有钟山者，有女子衣青衣，名曰赤水女子献。',
    englishTranslation:
      'There is Mount Zhong, where dwells a maiden clad in azure robes named Chishui Nüzi Xian (Lady Xian of Red Water).',
    appearanceOrGeography:
      'Azure-robed maiden deity bearing a glowing red-water chalice perched near Torch Dragon Zhulong.',
    culturalSignificance:
      'Key figure in Mount Zhong’s archaic solar and seasonal drought-and-rain liturgy.',
  },
  {
    id: 'shuhu',
    catalogNumber: 'SHJ-IC06',
    packId: 'immortal-chronicles',
    placementMode: 'nested',
    parentHubId: 'mount-yanzhi',
    nameEn: 'Shuhu — Winged Serpent-Tailed Steed of Mount Yanzi',
    nameZh: '孰湖',
    pinyin: 'Shúhú',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次四经 · 崦嵫之山',
    chapterEn: 'Classic of the Western Mountains, IV',
    coordinates: { x: -109.0, z: 51.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#C28A48',
    omenOrNature: 'Human-Faced Winged Horse With Serpent Tail Dwelling at Sunset Peak',
    summary:
      'Distinguished composite beast haunting the sunset cliffs of Mount Yanzi—possessing the muscular torso and hooves of a mountain stallion, broad feathered wings, a composed human face, and a coiling serpent tail, famed for lifting travelers high into the air.',
    historicalDescription: [
      'Described in the Fourth Western Mountains Scroll ("有兽焉，其状马身而鸟翼，人面蛇尾，是好举人，名曰孰湖"), Shuhu bridges solar chariot steeds and guardian mountain sphinxes.',
      'Nested within the cinnabar foothills of Mount Yanzi, its arched wings and rearing hooves gleam against twilight stone.',
    ],
    originalChinese:
      '崦嵫之山……有兽焉，其状马身而鸟翼，人面蛇尾，是好举人，名曰孰湖。',
    englishTranslation:
      'Upon Mount Yanzi there is a beast shaped like a horse in body with the wings of a bird, the face of a human, and the tail of a serpent; it delights in lifting people aloft, and is named Shuhu.',
    appearanceOrGeography:
      'Rearing winged steed with calm human countenance and coiling golden serpent tail.',
    culturalSignificance:
      'Signature solar-gateway chimera of the far western sunset mountain.',
  },
  {
    id: 'aoyin',
    catalogNumber: 'SHJ-IC07',
    packId: 'immortal-chronicles',
    placementMode: 'nested',
    parentHubId: 'mount-sanwei',
    nameEn: 'Aoyin — Four-Horned Ox Beast of Mount Sanwei',
    nameZh: '𢕟𢓨',
    pinyin: 'Àoyīn',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 三危之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -84.0, z: -3.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D6D1C4',
    omenOrNature: 'Snow-White Four-Horned Ox-Beast Clad in Thatch-Like Shaggy Quills',
    summary:
      'Ferocious guardian beast prowling the flanks of Three-Peaked Mount Sanwei—resembling a massive snow-white ox crowned with four curving horns and draped in dense, rain-cape-like bristling hair, notorious for preying upon trespassers.',
    historicalDescription: [
      'Chronicled upon the home mountain of the Three Azure Birds in the Third Western Mountains Classic ("其上有兽焉，其状如牛，白身四角，其豪如披蓑，其名曰𢕟𢓨，是食人"), Aoyin embodies the peril surrounding sacred celestial sanctuaries.',
      'Crouched beside Sanwei’s triple peaks, four ivory horns curve above overlapping ivory-slate shaggy coat layers.',
    ],
    originalChinese:
      '三危之山……其上有兽焉，其状如牛，白身四角，其豪如披蓑，其名曰𢕟𢓨，是食人。',
    englishTranslation:
      'Upon Mount Sanwei there is a beast shaped like an ox with a white body, four horns, and long bristles draping like a woven rain-cloak; its name is Aoyin, and it devours humans.',
    appearanceOrGeography:
      'Massive snow-white ox beast crowned with four upturned horns and layered thatch-like shaggy dorsal fur.',
    culturalSignificance:
      'Dread guardian counterbalancing the gentle Three Azure Birds upon Mount Sanwei.',
  },
  {
    id: 'si-rhino',
    catalogNumber: 'SHJ-IC08',
    packId: 'immortal-chronicles',
    placementMode: 'nested',
    parentHubId: 'mount-cangwu',
    nameEn: 'Si — Single-Horned Azure-Black Ox of Cangwu',
    nameZh: '兕',
    pinyin: 'Sì',
    category: 'creature',
    realm: 'south',
    chapterZh: '海内南经 · 苍梧',
    chapterEn: 'Classic Within the Seas, South',
    coordinates: { x: -16.0, z: 86.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#2F4D5C',
    omenOrNature: 'Heavy-Armored Single-Horned Blue-Black Wild Ox Roaming East of Shun’s Tomb',
    summary:
      'Legendary single-horned azure-black ox-rhino roaming the southern bamboo hills east of Emperor Shun’s tomb at Cangwu and south of the Xiang Waters—prized since the Bronze Age for hide armor stronger than bronze.',
    historicalDescription: [
      'Recorded concisely in the Classic Within the Seas South ("兕在舜葬东，湘水南，其状如牛，苍黑，一角"), the Si anchors ancient southern hunting lore and ritual bronze drinking vessels.',
      'Stationed beneath Mount Cangwu’s misty summits, its broad slate-azure torso carries a single gleaming curved horn.',
    ],
    originalChinese:
      '兕在舜葬东，湘水南，其状如牛，苍黑，一角。',
    englishTranslation:
      'The Si dwells east of Emperor Shun’s burial place and south of the Xiang River; in form it resembles an ox, deep bluish-black in color, bearing a single horn.',
    appearanceOrGeography:
      'Stout bluish-black armored ox-rhinoceros bearing a single curved frontal horn.',
    culturalSignificance:
      'Archetypal Zhou-and-Han ritual emblem whose horn formed the celebrated si-gong bronze wine vessel.',
  },
  {
    id: 'lizhu-bird',
    catalogNumber: 'SHJ-IC09',
    packId: 'immortal-chronicles',
    placementMode: 'nested',
    parentHubId: 'emperor-yao',
    nameEn: 'Lizhu — Twin-Headed All-Seeing Bird of Mount Di',
    nameZh: '离朱',
    pinyin: 'Lízhū',
    category: 'creature',
    realm: 'north',
    chapterZh: '海外南经 · 海内西经 · 狄山',
    chapterEn: 'Overseas South & Within the Seas West',
    coordinates: { x: 26.0, z: -94.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#C84B31',
    omenOrNature: 'Keen-Eyed Twin-Headed Spirit Bird Guarding Sovereign Yao’s Burial Peak',
    summary:
      'Keen-sighted spirit bird haunting both Emperor Yao’s resting ground at Mount Di and the northern terraces of Kunlun—identified in later lore with the legendary sharp-eyed sage Li Lou who could spy an autumn down-feather at a hundred paces.',
    historicalDescription: [
      'Repeatedly named beside Vision-Flesh and the Three-Headed Bird in Overseas South and Within the Seas West ("狄山，帝尧葬于阳，帝喾葬于阴。爰有熊、罴、文虎、蜼、豹、离朱、视肉"), Lizhu watches tirelessly over imperial tombs.',
      'Perched near Emperor Yao’s northern shrine, three-headed and crimson-plumed crests turn outward with piercing golden eyes.',
    ],
    originalChinese:
      '狄山，帝尧葬于阳，帝喾葬于阴。爰有熊、罴、文虎、蜼、豹、离朱、视肉。',
    englishTranslation:
      'Upon Mount Di, Emperor Yao is buried on the sunny south slope and Emperor Ku on the shaded north slope; therein dwell bears, brown bears, patterned tigers, long-tailed monkeys, leopards, Lizhu birds, and Vision-Flesh.',
    appearanceOrGeography:
      'Crimson-and-gold double-crowned spirit bird with keen golden eyes perched beside Yao’s shrine.',
    culturalSignificance:
      'Proverbial symbol of supreme visual acuity in classical Chinese literature.',
  },
  {
    id: 'hanliu',
    catalogNumber: 'SHJ-IC10',
    packId: 'immortal-chronicles',
    placementMode: 'nested',
    parentHubId: 'zhuanxu',
    nameEn: 'Hanliu — Dragon-Scaled Father of Sovereign Zhuanxu',
    nameZh: '韩流',
    pinyin: 'Hánliú',
    category: 'creature',
    realm: 'north',
    chapterZh: '海内经',
    chapterEn: 'Classic Within the Seas',
    coordinates: { x: -8.0, z: -102.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#8E6A4E',
    omenOrNature: 'Long-Necked, Pig-Snouted, Dragon-Scaled Son of Changyi & Father of Zhuanxu',
    summary:
      'Extraordinary primeval patriarch linking the Yellow Emperor’s son Changyi directly to Northern Sovereign Zhuanxu—bearing a crane-tall neck, small close-set ears, human face with boar snout, shimmering qilin-scaled torso, bowed thighs, and pig hooves.',
    historicalDescription: [
      'Preserved in vivid anatomical detail within the Classic Within the Seas ("昌意降处若水，生韩流。韩流擢首、谨耳、人面、豕喙、麟身、渠股、豚止，取淖子曰阿女，生帝颛顼"), Hanliu reveals early totem-ancestor iconography.',
      'Standing beside Zhuanxu’s northern shrine, his elongated neck lifts above shimmering ochre-jade scaled armor and cloven hooves.',
    ],
    originalChinese:
      '黄帝妻嫘祖，生昌意。昌意降处若水，生韩流。韩流擢首、谨耳、人面、豕喙、麟身、渠股、豚止，取淖子曰阿女，生帝颛顼。',
    englishTranslation:
      'The Yellow Emperor wed Leizu and begot Changyi; Changyi descended to dwell by the Ruo Waters and begot Hanliu. Hanliu had an elongated neck, small ears, a human face with a pig’s snout, a dragon-scaled torso, bowed legs, and pig hooves; he wed Anü of the Zhuo clan and begot Emperor Zhuanxu.',
    appearanceOrGeography:
      'Tall-necked ancestral spirit clad in shimmering qilin scales with boar snout and cloven hooves.',
    culturalSignificance:
      'Crucial genealogical link bridging the Yellow Emperor to Zhuanxu and early chimera ancestry.',
  },
  {
    id: 'taolin-forest',
    catalogNumber: 'SHJ-IC11',
    packId: 'immortal-chronicles',
    placementMode: 'nested',
    parentHubId: 'denglin-grove',
    nameEn: 'Taolin Forest — Three-Hundred-Li Peach Blossom Wood',
    nameZh: '桃林',
    pinyin: 'Táolín',
    category: 'location',
    realm: 'central',
    chapterZh: '中次五经 · 夸父之山',
    chapterEn: 'Classic of the Central Mountains, V',
    coordinates: { x: -10.0, z: 6.0 },
    monumentStyle: 'denglin_grove',
    accentHex: '#E58A94',
    omenOrNature: 'Blossoming Peach Wood Sprung North of Kua Fu’s Mountain Where War-Horses Grazed',
    summary:
      'Sacred three-hundred-li peach-blossom wood stretching along the shaded northern flank of Mount Kua Fu beside the Lake Waters—later famed in history as the serene pasture where King Wu released his warhorses after founding Zhou.',
    historicalDescription: [
      'Described in the Fifth Central Mountains Scroll ("夸父之山……其北有林焉，名曰桃林，是广员三百里，其中多马。湖水出焉"), Taolin bridges Kua Fu’s transformed Denglin staff-grove and historical Zhou geography.',
      'Nestled beside Denglin Grove in the Central Heartlands, twin gnarled trunks burst into pink spring blossoms beside jade river waters.',
    ],
    originalChinese:
      '夸父之山……其北有林焉，名曰桃林，是广员三百里，其中多马。湖水出焉，而北流注于河，其中多㻒玉。',
    englishTranslation:
      'North of Mount Kua Fu stands a forest named Taolin (Peach Grove), measuring three hundred li across, wherein dwell many horses; from here issues the Hu Water flowing north into the Yellow River.',
    appearanceOrGeography:
      'Cluster of gnarled crimson-barked peach trees overflowing with pink blossoms above jade-pebbled spring terraces.',
    culturalSignificance:
      'Dual icon of Kua Fu’s mythic Denglin metamorphosis and King Wu’s peace pasture.',
  },
  {
    id: 'zhuyu-herb',
    catalogNumber: 'SHJ-IC12',
    packId: 'immortal-chronicles',
    placementMode: 'nested',
    parentHubId: 'mount-zhaoyao',
    nameEn: 'Zhuyu — The Hunger-Banishing Leek Blossom of Mount Zhaoyao',
    nameZh: '祝馀',
    pinyin: 'Zhùyú',
    category: 'location',
    realm: 'south',
    chapterZh: '南山经 · 招摇之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: -24.0, z: 32.0 },
    monumentStyle: 'denglin_grove',
    accentHex: '#4F9E78',
    omenOrNature: 'First Miraculous Herb of the Shan Hai Jing — Blue-Flowered Leek Curing All Hunger',
    summary:
      'Very first botanical marvel recorded in the opening paragraph of the Shan Hai Jing upon Mount Zhaoyao—resembling wild mountain chives crowned with radiant azure blossoms, granting complete freedom from hunger to anyone who tastes it.',
    historicalDescription: [
      'Appearing in the opening lines of the Southern Mountains Classic beside Migu and Xingxing ("有草焉，其狀如韭而青華，其名曰祝餘，食之不饑"), Zhuyu opens the entire herbarium of Shan Hai Jing marvels.',
      'Blooming on Mount Zhaoyao’s sunny slope, clustered jade chive blades surround glowing cerulean-blue petal bells.',
    ],
    originalChinese:
      '招摇之山……有草焉，其状如韭而青华，其名曰祝馀，食之不饥。',
    englishTranslation:
      'Upon Mount Zhaoyao grows a herb resembling wild leeks yet bearing blue-green blossoms, named Zhuyu; whoever eats of it never suffers hunger.',
    appearanceOrGeography:
      'Radiant bundle of emerald chive-like leaves crowned with glowing turquoise-azure blossoms rising from mossy stone.',
    culturalSignificance:
      'Inaugural medicinal marvel of the entire Shan Hai Jing canon.',
  },

  // ================= WORLD LANDMARKS, DEITIES & BESTIARY (WORLD MODE, 28) =================
  {
    id: 'mount-yanzhi',
    catalogNumber: 'SHJ-IC13',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Mount Yanzi — Great Western Peak of Sunset',
    nameZh: '崦嵫之山',
    pinyin: 'Yānzī zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次四经',
    chapterEn: 'Classic of the Western Mountains, IV',
    coordinates: { x: -109.0, z: 51.0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#B94734',
    omenOrNature: 'Fabled Sunset Terminus Where Solar Charioteer Xihe Lowered the Dusk Sun',
    summary:
      'Most celebrated sunset mountain of classical Chinese poetry and the terminus of the Western Mountains Classic—crowned with cinnabar-barked Danmu trees bearing melon-sized black-veined fire-warding fruit, tortoises on its south face, and jades on the north.',
    historicalDescription: [
      'Closing the Fourth Western Mountains Scroll ("西南三百六十里，曰崦嵫之山，其上多丹木，其叶如谷，其实大如瓜，赤符而黑理，食之已瘅，可以御火"), Yanzi became synonymous with the sun’s western descent in Qu Yuan’s Lisao.',
      'Towering upon the outer western horizon, twin dusk-crimson crags shelter the Danmu sunset tree beneath a sinking amber solar disk.',
    ],
    originalChinese:
      '西南三百六十里，曰崦嵫之山，其上多丹木，其叶如谷，其实大如瓜，赤符而黑理，食之已瘅，可以御火。其阳多龟，其阴多玉。',
    englishTranslation:
      'Three hundred sixty li to the southwest rises Mount Yanzi, crowned with many crimson Dan trees bearing paper-mulberry leaves and melon-sized crimson-husks veined with black—eating them cures jaundice and wards off fire; its south slope abounds in tortoises, its north in jade.',
    appearanceOrGeography:
      'Twin cinnabar-stone sunset crags cradling a red-barked Danmu tree and glowing amber setting-sun emblem.',
    culturalSignificance:
      'Canonical solar terminus immortalized from the Shan Hai Jing into Songs of Chu and Tang poetry.',
  },
  {
    id: 'mount-sanwei',
    catalogNumber: 'SHJ-IC14',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Mount Sanwei — Three-Peaked Sanctuary of the Azure Birds',
    nameZh: '三危之山',
    pinyin: 'Sānwēi zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -84.0, z: -3.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#3B7E8C',
    omenOrNature: 'Three-Spired Western Sanctuary Where the Three Azure Birds Nested',
    summary:
      'Famous three-pinnacled mountain west of China where Queen Mother of the West’s Three Azure Birds made their sacred nest—spanning a hundred li across rugged crags guarded by the Aoyin beast and three-bodied Chi owl.',
    historicalDescription: [
      'Recorded in the Third Western Mountains Scroll ("又西二百二十里，曰三危之山，三青鸟居之。是山也，广员百里"), Sanwei serves as both sacred aviary and historical Dunhuang-era frontier landmark.',
      'Three sharp granite spires pierce outward around an azure-tiled cliff roost bearing perched spirit birds.',
    ],
    originalChinese:
      '又西二百二十里，曰三危之山，三青鸟居之。是山也，广员百里。',
    englishTranslation:
      'Two hundred twenty li farther west stands Mount Sanwei, where the Three Azure Birds abide; this mountain measures one hundred li around.',
    appearanceOrGeography:
      'Triplet soaring stone pinnacles linked by jade cloud-steps and a cliffside aviary roost.',
    culturalSignificance:
      'Historical Dunhuang peak paired forever with Xiwangmu’s Three Azure Messengers.',
  },
  {
    id: 'weishi',
    catalogNumber: 'SHJ-IC15',
    packId: 'immortal-chronicles',
    placementMode: 'nested',
    parentHubId: 'mount-changliu',
    nameEn: 'Weishi — The Winged Sunset Spirit of Mount Changliu',
    nameZh: '员神磈氏',
    pinyin: 'Yuánshén Wěishì',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 长留之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -94.0, z: 22.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#D17A3E',
    omenOrNature: 'Palace Keeper of White Sovereign Shaohao Presiding Over Sunset Reflected Light',
    summary:
      'Luminous solar steward inhabiting Mount Changliu—the palace sanctuary of White Sovereign Shaohao where every beast bears patterned tails and every bird wears patterned crests—charged with governing the returning evening rays of the setting sun.',
    historicalDescription: [
      'Recorded in the Third Western Mountains Scroll ("曰长留之山，其神白帝少昊居之……实惟员神磈氏之宫。是神也，主司反景"), Weishi embodies the celestial mechanics of twilight and twilight afterglow.',
      'Rising inside a jade-and-gold solar gate on the western frontier, four sweeping dusk wings frame a bronze sun-mirror.',
    ],
    originalChinese:
      '又西二百里，曰长留之山，其神白帝少昊居之。其兽皆文尾，其鸟皆文首。是多文玉石。实惟员神磈氏之宫。是神也，主司反景。',
    englishTranslation:
      'Two hundred li farther west rises Mount Changliu, where the spirit White Sovereign Shaohao dwells; all its beasts have patterned tails and all its birds patterned heads, and patterned jade abounds. Truly it is the palace of the Round Spirit Weishi, who presides over the reflected evening rays of the sun.',
    appearanceOrGeography:
      'Four-winged twilight palace spirit holding a carved dusk mirror above patterned jade terraces.',
    culturalSignificance:
      'Guardian of sunset light within Shaohao’s western celestial court.',
  },
  {
    id: 'xiageng',
    catalogNumber: 'SHJ-IC16',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Xiageng — Headless Shield-Bearing Champion of Wushan',
    nameZh: '夏耕之尸',
    pinyin: 'Xiàgēng zhī Shī',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经 · 巫山',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -93.0, z: -34.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#943F30',
    omenOrNature: 'Unconquered Xia General Who Still Wielded Ge-Halberd & Shield After Decapitation',
    summary:
      'Heroic counterpart to Xingtian in the Great Wilderness West—a loyal warrior of the Xia dynasty slain before King Tang at Mount Zhang whose headless corpse rose upright grasping his bronze ge-halberd and battle shield before retreating to Wushan.',
    historicalDescription: [
      'Preserved in full heroic-tragic narrative ("有人无首，操戈盾立，名曰夏耕之尸。故成汤伐夏桀于章山，克之，斩耕厥前。耕既立，无首，走厥咎，乃降于巫山"), Xiageng honors unyielding martial defiance.',
      'Anchored on dark western basalt rock, his armored bronze torso grips a sweeping halberd and square shield without a head.',
    ],
    originalChinese:
      '有人无首，操戈盾立，名曰夏耕之尸。故成汤伐夏桀于章山，克之，斩耕厥前。耕既立，无首，走厥咎，乃降于巫山。',
    englishTranslation:
      'There stands a headless figure grasping a halberd and shield, named the Corpse of Xiageng. When Cheng Tang attacked Jie of Xia at Mount Zhang and conquered him, he beheaded Geng before the host; yet Geng stood upright without his head, fled his defeat, and descended to dwell on Mount Wu.',
    appearanceOrGeography:
      'Headless bronze-armored champion standing firmly with raised ge-halberd and carved battle shield.',
    culturalSignificance:
      'Southern/western historical counterpart to Xingtian bridging Shang conquest lore and mythic defiance.',
  },
  {
    id: 'tianquan',
    catalogNumber: 'SHJ-IC17',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Tianquan — Crimson Celestial Hound of Falling Stars',
    nameZh: '天犬',
    pinyin: 'Tiānquǎn',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -115.0, z: -35.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#B63226',
    omenOrNature: 'Fiery Crimson Sky-Hound Whose Meteoric Descent Foretells War',
    summary:
      'Blazing scarlet celestial hound patrolling the western heavens and Mount Yin—celebrated later in Daoist astronomy as the shooting-star omen whose crimson arc across the sky heralds approaching warfare wherever it descends.',
    historicalDescription: [
      'Chronicled concisely in the Great Wilderness West Classic ("有赤犬，名曰天犬，其所下者有兵") alongside Mount Tianmen, Tianquan links meteor omens directly to celestial canine guardian lore.',
      'Leaping along an arched scarlet comet trail upon western slate stone, its spiked ears and glowing eyes blaze with ember light.',
    ],
    originalChinese:
      '有赤犬，名曰天犬，其所下者有兵。',
    englishTranslation:
      'There is a scarlet hound named Tianquan (Celestial Hound); wherever it descends, warfare follows.',
    appearanceOrGeography:
      'Cinnabar-red celestial hound lunging forward atop a blazing meteoric ember arc.',
    culturalSignificance:
      'Classical prototype of the Heavenly Dog myth associated with comets and solar eclipses.',
  },
  {
    id: 'pingpeng',
    catalogNumber: 'SHJ-IC18',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Pingpeng — Two-Headed Guard Beast Facing Left and Right',
    nameZh: '屏蓬',
    pinyin: 'Píngpéng',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -105.0, z: -45.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#8E6D43',
    omenOrNature: 'Vigilant Quadruped Bearing Twin Heads Facing Opposite Horizons',
    summary:
      'Renowned bifrontal chimera of the Great Wilderness West whose single muscular torso sprouts two alert, horned heads at opposite ends—one keeping watch toward the east while the other scans the western horizon simultaneously.',
    historicalDescription: [
      'Recorded verbatim in the Great Wilderness West Classic ("有兽，左右有首，名曰屏蓬")—and paired closely with Juti of the Southern Wilderness—Pingpeng became a favorite emblem of split-directional vigilance.',
      'Standing atop a carved jade plinth, twin opposing beast heads snarl outward from opposite flanks of one sleek body.',
    ],
    originalChinese:
      '有兽，左右有首，名曰屏蓬。',
    englishTranslation:
      'There is a beast having a head on both its left and its right sides, named Pingpeng.',
    appearanceOrGeography:
      'Tawny two-headed quadruped with symmetrically opposing heads guarding both directions.',
    culturalSignificance:
      'Iconic Shan Hai Jing motif of double-aspect watchfulness across Han pictorial stones.',
  },
  {
    id: 'xianyang',
    catalogNumber: 'SHJ-IC19',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Xianyang — Horse-Tailed Mountain Ram of Mount Qianlai',
    nameZh: '羬羊',
    pinyin: 'Xiányáng',
    category: 'creature',
    realm: 'west',
    chapterZh: '西山经 · 钱来之山',
    chapterEn: 'Classic of the Western Mountains, I',
    coordinates: { x: -40.0, z: -2.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#E0D6C0',
    omenOrNature: 'Very First Beast of the Western Mountains Classic — Curled-Horn Mountain Sheep',
    summary:
      'Flagship beast of the inaugural Western Mountains chapter upon pine-clad Mount Qianlai—shaped like a sturdy wild mountain sheep with sweeping spiral horns and a long flowing horse tail, prized for tallow that heals chapped winter skin.',
    historicalDescription: [
      'Introduced at the threshold of the Western Mountains Classic ("西山经华山之首，曰钱来之山……有兽焉，其状如羊而馬尾，名曰羬羊，其脂可以已腊"), the Xianyang embodies practical highland zoology rendered into classic myth.',
      'Poised on rugged Huashan granite stone, spiral ivory horns curve proudly behind a sweeping cream horse-tail.',
    ],
    originalChinese:
      '西山经华山之首，曰钱来之山，其上多松，其下多洗石。有兽焉，其状如羊而马尾，名曰羬羊，其脂可以已腊。',
    englishTranslation:
      'First peak of the Huashan chain in the Western Mountains Classic is Mount Qianlai, abundant in pines above and scouring stones below. There dwells a beast shaped like a ram yet bearing a horse’s tail, named Xianyang; its fat cures chapped skin.',
    appearanceOrGeography:
      'Cream-wooled alpine ram with heavy ribbed spiral horns and a long flowing equine tail.',
    culturalSignificance:
      'Inaugural fauna of the Western Mountains Classic symbolizing Huashan alpine medicinal lore.',
  },
  {
    id: 'fuxi-bird',
    catalogNumber: 'SHJ-IC20',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Fuxi Bird — Human-Faced Cock of Mount Lutai',
    nameZh: '凫徯',
    pinyin: 'Fúxī',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次二经 · 鹿台之山',
    chapterEn: 'Classic of the Western Mountains, II',
    coordinates: { x: -67.0, z: 27.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#C4452C',
    omenOrNature: 'Human-Faced Crimson Rooster Whose Self-Calling Cry Foretells War',
    summary:
      'Startling human-faced rooster inhabiting white-jade and silver-rich Mount Lutai in the Western Mountains—strutting with a tall crimson comb, spread tail feathers, and calm human countenance, crying its own name to warn of looming battle.',
    historicalDescription: [
      'Recorded in the Second Western Mountains Scroll ("又西二百里，曰鹿台之山……有鸟焉，其状如雄鸡而人面，名曰凫徯，其鸣自叫也，见则有兵"), Fuxi stands among the classic war-herald birds of Shan Hai Jing.',
      'Perched atop silver-veined western stone, scarlet tail plumes arc behind a human face crowned by a rooster comb.',
    ],
    originalChinese:
      '又西二百里，曰鹿台之山，其上多白玉，其下多银……有鸟焉，其状如雄鸡而人面，名曰凫徯，其鸣自叫也，见则有兵。',
    englishTranslation:
      'Two hundred li farther west stands Mount Lutai, rich in white jade above and silver below. There dwells a bird shaped like a rooster yet bearing a human face, named Fuxi; it cries its own name, and whenever it appears, war breaks out.',
    appearanceOrGeography:
      'Proud crimson-and-gold plumed rooster sporting a carved human face beneath a scarlet comb.',
    culturalSignificance:
      'Classic martial-omen bird of the Western Mountain silver peaks.',
  },
  {
    id: 'kuangniao',
    catalogNumber: 'SHJ-IC21',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Kuangniao — Five-Colored Crowned Phoenix-Kin',
    nameZh: '狂鸟',
    pinyin: 'Kuángniǎo',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -78.0, z: 31.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#D88D2D',
    omenOrNature: 'Crested Five-Hued Spirit Bird of the Great Wilderness West',
    summary:
      'Radiant five-colored crested bird dwelling in the wild western expanses—wearing a lofty multi-plumed crown atop brilliant five-hue wings echoing the celestial Fenghuang yet untamed by courtly ritual.',
    historicalDescription: [
      'Brief and evocative in the Great Wilderness West Classic ("有五采之鸟，有冠，名曰狂鸟"), Kuangniao captured classical imagination as an untamed, dazzling western phoenix cousin.',
      'Lifting off a carved stone perch with fanned five-color feathers, a three-plumed golden crest crowns its head.',
    ],
    originalChinese:
      '有五采之鸟，有冠，名曰狂鸟。',
    englishTranslation:
      'There is a bird of five radiant hues wearing a royal crest, named Kuangniao.',
    appearanceOrGeography:
      'Five-colored spirit bird spreading painted wings beneath a lofty triple-plumed crest.',
    culturalSignificance:
      'Wild counterpart to the auspicious Fenghuang in Western Wilderness ornithology.',
  },
  {
    id: 'mengtu',
    catalogNumber: 'SHJ-IC22',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Mengtu — Blood-Discerning Arbiter Spirit of Ba',
    nameZh: '孟涂',
    pinyin: 'Mèngtú',
    category: 'creature',
    realm: 'south',
    chapterZh: '海内南经',
    chapterEn: 'Classic Within the Seas, South',
    coordinates: { x: -28.0, z: 87.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#A82F2B',
    omenOrNature: 'Minister of Xia King Qi Presiding Over Sacred Justice by Blood-Stained Robes',
    summary:
      'Deified judicial minister of King Qi of the Xia Dynasty presiding over the ancient people of Ba from atop Mount Dan—rendering infallible judgment when disputants stood before his altar, for the guilty party’s garment spontaneously revealed crimson blood.',
    historicalDescription: [
      'Recorded in the Classic Within the Seas South ("夏后启之臣曰孟涂，是司神于巴，人请讼于孟涂之所，其衣有血者乃执之，是请生。居山上，在丹山西"), Mengtu is one of earliest Chinese mythology’s true deities of justice.',
      'Enthroned before twin judicial stelae on cinnabar-veined stone, he lifts a vermilion robe and bronze tally seal.',
    ],
    originalChinese:
      '夏后启之臣曰孟涂，是司神于巴，人请讼于孟涂之所，其衣有血者乃执之，是请生。居山上，在丹山西。',
    englishTranslation:
      'Mengtu, minister to King Qi of Xia, served as presiding spirit over Ba. When people brought lawsuits before Mengtu’s shrine, whichever litigant’s robe bore blood was seized as guilty, for all desired life. He dwells atop a mountain west of Mount Dan.',
    appearanceOrGeography:
      'Robed magistrate spirit holding a blood-marked legal silk scroll beside twin sandstone judgment stelae.',
    culturalSignificance:
      'Earliest textual divine judge of ordeal-based jurisprudence in ancient Southwest China.',
  },
  {
    id: 'ehuang',
    catalogNumber: 'SHJ-IC23',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Ehuang — Consort of Di Jun & Ancestress of the Three-Bodied Folk',
    nameZh: '娥皇',
    pinyin: 'Éhuáng',
    category: 'creature',
    realm: 'south',
    chapterZh: '大荒南经 · 不庭之山',
    chapterEn: 'Classic of the Great Wilderness, South',
    coordinates: { x: -41.5, z: 112.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#D8A24A',
    omenOrNature: 'Heavenly Consort Upon Mount Buting Commanding Four Guardian Birds',
    summary:
      'Noble heavenly consort enshrined on Mount Buting where the Rong Waters end—associated in Shan Hai Jing’s Great Wilderness tradition with Di Jun, the Yao-surnamed Three-Bodied Kingdom eating millet, and authority commanding Four Guardian Birds.',
    historicalDescription: [
      'Chronicled in the Great Wilderness South Classic ("大荒之中，有不庭之山，荣水穷焉。有人三身，帝俊妻娥皇，生此三身之國，姚姓，黍食，使四鸟"), Ehuang preserves archaic southern royal lineage alongside Nüying.',
      'Standing over a square basin linking the Shaohe and Cong Abyss, four gilded spirit birds orbit her silk-clad figure.',
    ],
    originalChinese:
      '大荒之中，有不庭之山，荣水穷焉。有人三身，帝俊妻娥皇，生此三身之国，姚姓，黍食，使四鸟。',
    englishTranslation:
      'In the Great Wilderness stands Mount Buting, where the Rong Waters end. There dwell people with three bodies; Di Jun’s consort Ehuang gave birth to this Three-Bodied Kingdom, surnamed Yao, who eat millet and command the four birds.',
    appearanceOrGeography:
      'Crowned goddess atop a four-cornered abyssal terrace orbited by four golden spirit birds.',
    culturalSignificance:
      'Revered ancestral queen bridging Di Jun’s southern pantheon and Yao-clan heritage.',
  },
  {
    id: 'huahuai',
    catalogNumber: 'SHJ-IC24',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Huahuai — Boar-Maned Cave Spirit of Mount Yaoguang',
    nameZh: '猾褢',
    pinyin: 'Huáhuái',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次二经 · 尧光之山',
    chapterEn: 'Classic of the Southern Mountains, II',
    coordinates: { x: -46.0, z: 98.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#8E5F3E',
    omenOrNature: 'Winter-Hibernating Cave Creature Whose Timber-Chopping Cry Foretells Corvée Labor',
    summary:
      'Sturdy cave-dwelling spirit beast of jade-and-gold Mount Yaoguang—walking upright with a humanoid build crowned by stiff boar bristles, hibernating deep underground in winter and resounding like woodcutters’ axes as an omen of great public corvée works.',
    historicalDescription: [
      'Described in the Second Southern Mountains Scroll ("又东三百四十里，曰尧光之山……有兽焉，其状如人而彘鬛，穴居而冬蛰，其名曰猾褢，其音如斲木，见则县有大繇"), Huahuai personifies ancient hill-labor omens.',
      'Crouching before a carved cave arch, dark boar-bristle crests run down its broad hunched shoulders beside a stone axe-echo pillar.',
    ],
    originalChinese:
      '又东三百四十里，曰尧光之山，其阳多玉，其阴多金。有兽焉，其状如人而彘鬛，穴居而冬蛰，其名曰猾褢，其音如斲木，见则县有大繇。',
    englishTranslation:
      'Three hundred forty li farther east rises Mount Yaoguang, rich in jade on its south slope and gold on its north. There dwells a beast shaped like a human yet covered in pig bristles, dwelling in caves and hibernating in winter, named Huahuai; its voice sounds like chopping wood, and its appearance heralds great corvée levies.',
    appearanceOrGeography:
      'Hunched humanoid cave spirit wearing a stiff dorsal mane of dark boar bristles before an arched cavern.',
    culturalSignificance:
      'Vivid civic-omen beast linking woodland echoes to state labor mobilization.',
  },
  {
    id: 'lei-civet',
    catalogNumber: 'SHJ-IC25',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Lei — Maned Self-Harmonizing Civet of Mount Danyuan',
    nameZh: '类',
    pinyin: 'Lèi',
    category: 'creature',
    realm: 'south',
    chapterZh: '南山经 · 亶爰之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: -40.0, z: 69.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#A67A4B',
    omenOrNature: 'Graceful Maned Leopard-Cat Whose Essence Dispels All Jealousy',
    summary:
      'Sleek, luxuriantly maned mountain civet dwelling upon unscalable water-circled Mount Danyuan in the Southern Mountains—celebrated for embodying both yin and yang harmony within one body and curing jealousy in whoever partakes of it.',
    historicalDescription: [
      'Famous since early Han commentaries in the Opening Southern Mountains Scroll ("又东四百里，曰亶爰之山……有兽焉，其状如狸而有髦，其名曰类，自为牝牡，食者不妬"), the Lei stands at the fountainhead of Chinese literary lore on harmony.',
      'Lithe upon damp river-washed stone, a sweeping spotted coat and billowing lion-like ruff encircle its lifted head.',
    ],
    originalChinese:
      '又东四百里，曰亶爰之山，多水，无草木，不可以上。有兽焉，其状如狸而有髦，其名曰类，自为牝牡，食者不妬。',
    englishTranslation:
      'Four hundred li farther east stands Mount Danyuan, abounding in waters yet bare of vegetation and impossible to climb. There dwells a beast shaped like a leopard-cat with a flowing mane, named Lei; it contains both male and female within itself, and whoever eats of it knows no jealousy.',
    appearanceOrGeography:
      'Lithe leopard-spotted wildcat framed by a sweeping golden-ivory neck mane perched over mountain waters.',
    culturalSignificance:
      'One of the best-known curative fauna of the Southern Mountains Classic.',
  },
  {
    id: 'shuangshuang',
    catalogNumber: 'SHJ-IC26',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Shuangshuang — The Three Conjoined Azure Beasts of the South',
    nameZh: '双双',
    pinyin: 'Shuāngshuāng',
    category: 'creature',
    realm: 'south',
    chapterZh: '大荒南经',
    chapterEn: 'Classic of the Great Wilderness, South',
    coordinates: { x: -30.0, z: 100.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#3D7C72',
    omenOrNature: 'Triplet Azure-Hided Creatures Standing Forever Side by Side Between Red Water & Shifting Sands',
    summary:
      'Curious triple-bonded marvel of the Great Wilderness South—recorded where Red Water meets the Shifting Sands as three sleek azure beasts standing inseparably side-by-side in unified stride.',
    historicalDescription: [
      'Chronicled immediately after the two-headed Juti in the Great Wilderness South Classic ("南海之外，赤水之西，流沙之东……有三青兽相并，名曰双双"), Shuangshuang fascinated later naturalists and mythographers with its ironic name ("Double-Double") for a triad.',
      'Standing atop a terraced southern plinth, three aligned turquoise-azure beasts turn their watchful gaze forward together.',
    ],
    originalChinese:
      '南海之外，赤水之西，流沙之东……有三青兽相并，名曰双双。',
    englishTranslation:
      'Beyond the Southern Sea, west of the Red Water and east of the Shifting Sands, stand three azure beasts joined side by side, named Shuangshuang.',
    appearanceOrGeography:
      'Three aligned turquoise-slate beasts standing shoulder-to-shoulder on a carved coral plinth.',
    culturalSignificance:
      'Beloved symmetrical paradox beast of the Southern Wilderness.',
  },
  {
    id: 'sanzhu-tree',
    catalogNumber: 'SHJ-IC27',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Sanzhu Tree — The Three-Trunked Jewel Cypress of Red Water',
    nameZh: '三株树',
    pinyin: 'Sānzhū Shù',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经',
    chapterEn: 'Classic Overseas, South',
    coordinates: { x: -3.0, z: 88.0 },
    monumentStyle: 'fusang_tree',
    accentHex: '#59A69E',
    omenOrNature: 'Three-Stemmed Cypress-Like Sacred Tree Bearing Glowing Pearl Leaves North of Yanhuo',
    summary:
      'Radiant triple-trunked jewel tree growing along the banks of Red Water directly north of the Fire-Swallowing Country—shaped like an ancient cypress or sweeping comet, with every leaf gleaming as a translucent luminous pearl.',
    historicalDescription: [
      'Described in the Overseas South Classic ("三株树在厌火北，生赤水上，其为树如柏，叶皆为珠。一曰其为树若彗"), Sanzhu forms part of Shan Hai Jing’s jewel-flora beside the Kunlun Pearl and Langgan Trees.',
      'Three twisting red-barked trunks fan outward over red-stone riverbanks dripping with shimmering pearl-jade foliage.',
    ],
    originalChinese:
      '三株树在厌火北，生赤水上，其为树如柏，叶皆为珠。一曰其为树若彗。',
    englishTranslation:
      'The Three-Trunked Tree stands north of the Fire-Eating Country, growing beside the Red Water; shaped like a cypress, all its leaves are luminous pearls. Some say it resembles a sweeping broom-comet.',
    appearanceOrGeography:
      'Three braided trunks rising from vermilion stone, crowned with clustered luminous pearl leaves.',
    culturalSignificance:
      'Signature jewel-botanical marvel anchoring the Overseas South Red Water landscape.',
  },
  {
    id: 'sanmiao-country',
    catalogNumber: 'SHJ-IC28',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Sanmiao Country — The Three-Miao / Three-Plume Realm East of Red Water',
    nameZh: '三苗国',
    pinyin: 'Sānmiáo Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经',
    chapterEn: 'Classic Overseas, South',
    coordinates: { x: 43.0, z: 108.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#C66A3E',
    omenOrNature: 'Ancient Southern Kingdom Where Kinsfolk Always Walked Closely Together in File',
    summary:
      'Celebrated historic-mythic kingdom east of the Red Water—equated with the legendary Three-Miao confederacy and nicknamed "Three-Feathers Country"—where citizens walked closely together in mutual harmony beneath a triple-eaved southern pavilion.',
    historicalDescription: [
      'Recorded directly after the Sanzhu Tree ("三苗国在赤水东，其为人相随。一曰三毛国"), Sanmiao fuses ethnographic memory of the ancient southern confederacy with overseas cosmography.',
      'A triple-bay hillside pavilion frames three robed kinsfolk walking closely in single-file procession.',
    ],
    originalChinese:
      '三苗国在赤水东，其为人相随。一曰三毛国。',
    englishTranslation:
      'The Country of Sanmiao lies east of the Red Water; its people always walk closely following one after another. Another text calls it the Country of Three Feathers.',
    appearanceOrGeography:
      'Southern red-eaved pavilion overlooking three harmonious robed figures walking side by side.',
    culturalSignificance:
      'Historical-mythic crossroads connecting pre-Xia southern confederacies to Shan Hai Jing ethnography.',
  },
  {
    id: 'yuer',
    catalogNumber: 'SHJ-IC29',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Yuer — The Luminous Serpent-Wielding Deity of the Great River',
    nameZh: '于儿',
    pinyin: 'Yú’ér',
    category: 'creature',
    realm: 'south',
    chapterZh: '中次十二经 · 夫夫之山',
    chapterEn: 'Classic of the Central Mountains, XII',
    coordinates: { x: -4.0, z: 120.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#3D8FA0',
    omenOrNature: 'Radiant River-Abyss Deity Walking the Currents With Serpents & Celestial Glow',
    summary:
      'Luminous river deity presiding over Mount Fufu in the southern lake country—shaped in heroic human form cradling twin living serpents in his hands, plunging joyfully into deep river abysses amidst radiant golden light whenever he enters or emerges.',
    historicalDescription: [
      'Preserved in the Twelfth Central Mountains Scroll right alongside Dongting’s Xiang Goddesses ("神于儿居之，其状人身而身操两蛇，常游于江渊，出入有光"), Yuer exemplifies Yangtze river-spirit worship.',
      'Rising from rippling turquoise river coils, he holds twin sinuous jade serpents framed by a glowing solar halo.',
    ],
    originalChinese:
      '又东一百五十里，曰夫夫之山，其上多黄金……神于儿居之，其状人身而身操两蛇，常游于江渊，出入有光。',
    englishTranslation:
      'One hundred fifty li farther east rises Mount Fufu, rich in yellow gold. The spirit Yuer dwells there; shaped like a human holding two serpents, he constantly sports in the deep river abysses, radiating bright light whenever he enters or emerges.',
    appearanceOrGeography:
      'Radiant human-bodied river god emerging from swirling turquoise water cradling twin jade serpents.',
    culturalSignificance:
      'Archetypal luminous Yangtze spirit paired closely with Dongting’s Xiang Goddesses.',
  },
  {
    id: 'fengbo',
    catalogNumber: 'SHJ-IC30',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Fengbo — Sovereign Earl of the Winds',
    nameZh: '风伯',
    pinyin: 'Fēngbó',
    category: 'creature',
    realm: 'north',
    chapterZh: '中次十二经 · 风伯之山 · 大荒北经',
    chapterEn: 'Central XII & Great Wilderness North',
    coordinates: { x: 54.0, z: -94.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#6393A6',
    omenOrNature: 'Allied Wind Spirit of Chiyou Unleashing Tempests From His Sacred Mountain & Leather Bellows',
    summary:
      'Primordial Wind God summoned alongside Rain Master Yushi by Chiyou during his titanic clash with the Yellow Emperor at Zhuolu—and honored atop Mount Fengbo beside the Mangfu Grove holding billowing leather wind-bellows.',
    historicalDescription: [
      'Attested both geographically in the Twelfth Central Mountains Scroll ("又东南五十里，曰风伯之山") and mythically in Great Wilderness North ("蚩尤请风伯雨师，纵大风雨"), Fengbo stands among China’s supreme meteorological gods.',
      'Mounted over swirling carved stone wind-scrolls, he swings open a bronze-trimmed gale satchel releasing sweeping cloud spirals.',
    ],
    originalChinese:
      '蚩尤作兵伐黄帝……蚩尤请风伯雨师，纵大风雨。黄帝乃下天女曰魃，雨止，遂杀蚩尤。',
    englishTranslation:
      'Chiyou forged weapons and attacked the Yellow Emperor ... Chiyou summoned the Earl of Winds and Master of Rain, unleashing great tempests and downpours; whereupon the Yellow Emperor sent down the heavenly maiden Ba, the rain ceased, and Chiyou was slain.',
    appearanceOrGeography:
      'Billowing-caped Wind Sovereign opening an ancient gale-skin bag amid swirling cloud helices.',
    culturalSignificance:
      'Canonical Weather Deity of Chiyou’s cosmic war and later imperial altar worship.',
  },
  {
    id: 'shanhui',
    catalogNumber: 'SHJ-IC31',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Shanhui — Stone-Hurling Wind Hound of Mount Yuefa',
    nameZh: '山𤟤',
    pinyin: 'Shānhuī',
    category: 'creature',
    realm: 'north',
    chapterZh: '北山经 · 狱法之山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -34.0, z: -85.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#7A8C99',
    omenOrNature: 'Human-Faced Hound-Spirit That Hurls Boulders, Laughs at Travelers & Runs Like the Gale',
    summary:
      'Mischievous yet ominous storm beast haunting rocky Mount Yuefa—combining an agile hound body with an expressive laughing human face, darting swift as the wind while hurling boulders, heralding fierce tempests across the land.',
    historicalDescription: [
      'Described vividly in the Northern Mountains Classic ("有兽焉，其状如犬而人面，善投，见人则笑，其名山𤟤，其行如風，见则天下大风"), Shanhui’s human laughter made it a memorable northern gale spirit.',
      'Poised mid-stride over northern shale ledges, its muscular hound frame turns back to grin while raising a carved stone orb.',
    ],
    originalChinese:
      '狱法之山……有兽焉，其状如犬而人面，善投，见人则笑，其名山𤟤，其行如风，见则天下大风。',
    englishTranslation:
      'Upon Mount Yuefa dwells a beast shaped like a dog with a human face; skilled at hurling missiles, it laughs whenever it sees a person. Its name is Shanhui; it moves like the wind, and its appearance heralds great gales under heaven.',
    appearanceOrGeography:
      'Wind-carved northern hound beast with grinning human face raising a stone projectile.',
    culturalSignificance:
      'Classic wind-omen hound spirit uniting humor, agility, and gale meteorology.',
  },
  {
    id: 'changshe',
    catalogNumber: 'SHJ-IC32',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Changshe — Bristle-Clad Watch-Clapper Serpent of Mount Daxian',
    nameZh: '长蛇',
    pinyin: 'Chángshé',
    category: 'creature',
    realm: 'north',
    chapterZh: '北山经 · 大咸之山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -50.0, z: -87.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#526B56',
    omenOrNature: 'Giant Bristle-Maned Serpent Whose Rhythm Sounds Like Night-Watchmen’s Wooden Clappers',
    summary:
      'Colossal armored serpent coiling around the unscalable square jade-rich cliffs of northern Mount Daxian—covered not in smooth scales alone, but in rigid boar-like dorsal bristles, rattling through boulders with the sharp cadence of drums and night-watch clappers.',
    historicalDescription: [
      'Chronicled on steep four-sided Mount Daxian ("北二百八十里，曰大咸之山……是山也，四方，不可以上。有蛇名曰长蛇，其毛如彘豪，其音如鼓柝"), Changshe evokes uncanny nocturnal percussion.',
      'Winding around a sheer square obsidian cliff pillar, bristling quill spines flare along its thick coiling back.',
    ],
    originalChinese:
      '北二百八十里，曰大咸之山，无草木，其下多玉。是山也，四方，不可以上。有蛇名曰长蛇，其毛如彘豪，其音如鼓柝。',
    englishTranslation:
      'Two hundred eighty li north rises Mount Daxian, bare of flora and rich in jade below. This mountain is square-walled and impossible to climb; there dwells a serpent named Changshe whose hairs resemble wild boar bristles and whose voice resounds like drums and watchmen’s wooden clappers.',
    appearanceOrGeography:
      'Four-sided square crag wrapped by a giant serpent bristling with dark dorsal quills.',
    culturalSignificance:
      'Singular acoustic serpent wonder of the First Northern Mountains Classic.',
  },
  {
    id: 'mount-wangwu',
    catalogNumber: 'SHJ-IC33',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Mount Wangwu — Twin-Peak Home of the Foolish Old Man',
    nameZh: '王屋之山',
    pinyin: 'Wángwū zhī Shān',
    category: 'location',
    realm: 'north',
    chapterZh: '北次三经',
    chapterEn: 'Classic of the Northern Mountains, III',
    coordinates: { x: 10.0, z: -88.0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#6F8E75',
    omenOrNature: 'Stone-Ribbed Sovereign Peak Immortalized in Yugong Moves the Mountains',
    summary:
      'Venerable northern range famed throughout Chinese civilization—recorded in the Northern Mountains Classic as a rocky citadel pouring forth the Lian Waters northwestward toward the Great Marsh, and later immortalized alongside Mount Taihang in the parable of Yugong.',
    historicalDescription: [
      'Noted in the Third Northern Mountains Scroll ("又北百里，曰王屋之山，是多石。㶌水出焉，而西北流注于泰泽"), Wangwu stands among China’s earliest named sacred mountain ranges, revered in Daoism as the First Cave-Heaven.',
      'Twin sheer layered peaks support a Daoist roof-shaped stone sanctuary framing a clear cascade of the Lian stream.',
    ],
    originalChinese:
      '又北百里，曰王屋之山，是多石。㶌水出焉，而西北流注于泰泽。',
    englishTranslation:
      'One hundred li farther north stands Mount Wangwu, abounding in stone; from it issues the Lian River flowing northwest into the Great Marsh.',
    appearanceOrGeography:
      'Stepped twin-cliff stone citadel shaped like a king’s gable roof with spilling azure spring water.',
    culturalSignificance:
      'Real-world sacred peak bridging Shan Hai Jing geography, Yugong folklore, and Daoist cosmology.',
  },
  {
    id: 'mount-jieshi',
    catalogNumber: 'SHJ-IC34',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Mount Jieshi — Northern Coastal Crag of Jade & Cyan Jasper',
    nameZh: '碣石之山',
    pinyin: 'Jiéshí zhī Shān',
    category: 'location',
    realm: 'north',
    chapterZh: '北次三经',
    chapterEn: 'Classic of the Northern Mountains, III',
    coordinates: { x: 57.0, z: -72.0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#3A7C7C',
    omenOrNature: 'Historic Coastal Stone Monolith Rich in Fine Jade & Cyan-Green Jasper',
    summary:
      'Famous coastal sentinel peak overlooking the northern Bohai frontier—crowned in white jade, underpinned by cyan-green jasper, and giving rise to the Sheng Waters brimming with Puyi fish—later famed in Cao Cao’s "Viewing the Sea".',
    historicalDescription: [
      'Chronicled in the Third Northern Mountains Scroll ("又北五百里，曰碣石之山。绳水出焉，而东流注于河，其中多蒲夷之鱼。其上有玉，其下多青碧"), Jieshi bridges mythic hydrology with historic northern imperial tours.',
      'A towering coastal stone monolith carved with jade terrace inlays rises above lapping northern surf stones.',
    ],
    originalChinese:
      '又北五百里，曰碣石之山。绳水出焉，而东流注于河，其中多蒲夷之鱼。其上有玉，其下多青碧。',
    englishTranslation:
      'Five hundred li farther north rises Mount Jieshi; the Sheng River issues from it and flows east into the Yellow River, teeming with Puyi fish. Upon its summit lies jade, and below it abounds azure-green jasper.',
    appearanceOrGeography:
      'Sea-facing granite monolith studded with cyan-green jasper veins and summit white jade stele.',
    culturalSignificance:
      'Enduring symbol of China’s northeastern sea frontier from the Yu Tribute and Shan Hai Jing to Cao Cao.',
  },
  {
    id: 'ousi-plain',
    catalogNumber: 'SHJ-IC35',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Ousi Plain — Silk-Reeling Terrace of the Silkworm Maiden',
    nameZh: '欧丝之野',
    pinyin: 'Ōusī zhī Yě',
    category: 'location',
    realm: 'north',
    chapterZh: '海外北经',
    chapterEn: 'Classic Overseas, North',
    coordinates: { x: 37.0, z: -114.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#EAE2CE',
    omenOrNature: 'Sacred Northern Meadow Where a Kneeling Maiden Spun Golden Silk Beneath Mulberry Leaves',
    summary:
      'Poetic sericulture shrine east of the Reverse-Heeled People on the northern steppe—depicting a serene kneeling maiden leaning against a twisted mulberry trunk as luminous strands of white-and-gold silk uncoil from her hands.',
    historicalDescription: [
      'Preserved as a haunting visual vignette in the Overseas North Classic ("欧丝之野在反踵东，一女子跪据树欧丝"), Ousi is linked in ancient commentary with the ancestral Silkworm-Head Horse Maiden myth.',
      'Set beside a flourishing mulberry canopy on an ivory terrace, a kneeling silk maiden draws gleaming spun threads upward.',
    ],
    originalChinese:
      '欧丝之野在反踵东，一女子跪据树欧丝。',
    englishTranslation:
      'The Plain of Spitting Silk lies east of the Reverse-Heeled People; there a maiden kneels leaning against a mulberry tree, drawing forth silk from her mouth.',
    appearanceOrGeography:
      'Kneeling maiden beneath a lush mulberry tree drawing luminous white silk threads along a northern stone dais.',
    culturalSignificance:
      'Origin-shrine of Chinese mythic sericulture folklore and the Silkworm-Horse Maiden legend.',
  },
  {
    id: 'heyu',
    catalogNumber: 'SHJ-IC36',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Heyu — The Crimson-Tailed Swine Beast of Great Floods',
    nameZh: '合窳',
    pinyin: 'Héyǔ',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次三经 · 剡山',
    chapterEn: 'Classic of the Eastern Mountains, III',
    coordinates: { x: 73.0, z: 33.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C98A3A',
    omenOrNature: 'Yellow-Bodied Red-Tailed Boar Beast With Human Face Foretelling Deluges',
    summary:
      'Notorious flood omen beast haunting gold-and-jade Mount Shan in the Eastern Mountains—shaped like a heavy boar with a yellow torso, bright scarlet tail, and solemn human face, weeping like an infant while heralding vast inundations.',
    historicalDescription: [
      'Chronicled in the Third Eastern Mountains Scroll ("又东北二百里，曰剡山，多金玉。有兽焉，其状如彘而人面，黄身而赤尾，其名曰合窳，其音如婴儿。是兽也，食人，亦食虫蛇，见则天下大水"), Heyu embodies river-basin flood anxiety.',
      'Rooted over flood-carved eastern shale, ochre-yellow shoulders bear a solemn human visage and trailing crimson boar tail.',
    ],
    originalChinese:
      '又东北二百里，曰剡山，多金玉。有兽焉，其状如彘而人面，黄身而赤尾，其名曰合窳，其音如婴儿。是兽也，食人，亦食虫蛇，见则天下大水。',
    englishTranslation:
      'Two hundred li to the northeast rises Mount Shan, rich in gold and jade. There dwells a beast shaped like a pig yet having a human face, a yellow body, and a red tail, named Heyu; its cry sounds like an infant. It devours humans as well as reptiles and serpents, and whenever it appears, great floods overwhelm the world.',
    appearanceOrGeography:
      'Heavy ochre-yellow boar with solemn human face and flaring vermilion tail over flooded stone.',
    culturalSignificance:
      'Classic flood-warning hybrid of the Eastern Mountains bestiary.',
  },
  {
    id: 'xiaoren-country',
    catalogNumber: 'SHJ-IC37',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Xiaoren Country — The Tiny Jing People of the Eastern Seas',
    nameZh: '小人国',
    pinyin: 'Xiǎorén Guó',
    category: 'location',
    realm: 'east',
    chapterZh: '大荒东经',
    chapterEn: 'Classic of the Great Wilderness, East',
    coordinates: { x: 99.0, z: -14.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#639C88',
    omenOrNature: 'Diminutive Nine-Inch Kingdom of the Eastern Deep Living Beneath Sun-Warmed Pavilion Eaves',
    summary:
      'Enchanting kingdom of tiny nine-inch citizens—known also as the Jing People—inhabiting miniature jade-and-lacquer pavilions along the far Eastern Wilderness across the sea from the Country of Giants.',
    historicalDescription: [
      'Recorded directly in the Great Wilderness East Classic ("有小人国，名靖人") alongside the Country of Giants, Xiaoren Country illustrates Shan Hai Jing’s playful fascination with cosmic scale.',
      'A multi-tiered miniature lakeside pavilion shelters four tiny jade-robed Jing folk tending delicate reed lanterns.',
    ],
    originalChinese:
      '东海之外，大荒之中，有小人国，名靖人。',
    englishTranslation:
      'Beyond the Eastern Sea, amidst the Great Wilderness, lies the Country of Little People, named the Jing Folk.',
    appearanceOrGeography:
      'Delicate double-eaved eastern shore pavilion surrounded by four tiny robed Jing citizens.',
    culturalSignificance:
      'Polar counterpart to Great Wilderness East’s Giants, inspiring centuries of Chinese miniature lore.',
  },
  {
    id: 'ditai',
    catalogNumber: 'SHJ-IC38',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Ditai — Sovereign Master of the Five-Color Spirit Chess Stones',
    nameZh: '帝台',
    pinyin: 'Dìtái',
    category: 'creature',
    realm: 'east',
    chapterZh: '中次七经 · 鼓钟之山 · 休舆之山',
    chapterEn: 'Classic of the Central Mountains, VII',
    coordinates: { x: 68.0, z: 49.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#D89E3C',
    omenOrNature: 'Sovereign Altar-Lord Who Entertained the Hundred Spirits Upon Mount Guzhong',
    summary:
      'Revered primeval deity who feasted the Hundred Spirits on Mount Guzhong—leaving his luminous five-colored quail-egg Prayer Stones ("Ditai’s Chessmen") on Mount Xiuyu and the heartache-curing Ditai Spring on Mount Gaoqian.',
    historicalDescription: [
      'Celebrated across the Seventh and Eleventh Central Mountains Scrolls ("鼓钟之山，帝台之所以觞百神也" and "其上有石焉，名曰帝台之棋，五色而文，其状如鹑卵，帝台之石，所以祷百神者也"), Ditai anchors central mountain spirit hospitality.',
      'Before a ceremonial jade table spread with five colored speckled prayer-stones, the golden-crowned spirit raises a bronze wine goblet.',
    ],
    originalChinese:
      '鼓钟之山，帝台之所以觞百神也。……休舆之山，其上有石焉，名曰帝台之棋，五色而文，其状如鹑卵，帝台之石，所以祷百神者也，服之不蛊。',
    englishTranslation:
      'Mount Guzhong is where Sovereign Ditai feasted the hundred spirits. ... Upon Mount Xiuyu lie stones named Ditai’s Chessmen, patterned in five colors and shaped like quail eggs—these are Ditai’s stones used in praying to the hundred spirits; wearing or taking them protects against baleful spells.',
    appearanceOrGeography:
      'Crowned deity holding a ceremonial jade wine cup above an altar bearing five five-colored spirit stones.',
    culturalSignificance:
      'Primeval ritual host of the Hundred Spirits and legendary patron of sacred stone talismans.',
  },
  {
    id: 'zhen-bird',
    catalogNumber: 'SHJ-IC39',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Zhen Bird — The Venom-Plumed Pheasant of Mount Nüji',
    nameZh: '鸩',
    pinyin: 'Zhèn',
    category: 'creature',
    realm: 'east',
    chapterZh: '中次八经 · 女几之山 · 中次十一经',
    chapterEn: 'Central VIII & Central XI',
    coordinates: { x: 81.0, z: 51.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#4E396E',
    omenOrNature: 'Venomous Serpent-Eating Pheasant Whose Dropped Feathers Tainted Wine Like Venom',
    summary:
      'Infamous emerald-and-violet pheasant inhabiting jade-rich Mount Nüji and Mount Yaobi—feeding constantly on venomous snakes and poisonous beetles until even a single dropped wing-feather could turn an entire goblet lethal.',
    historicalDescription: [
      'Recorded across the Central Mountains Classic ("女几之山……其鸟多白鷮，多翟，多鸩" and "瑶碧之山……有鸟焉，其状如雉，恒食蜚，名曰鸩"), the Zhen gave its name to the classical Chinese idiom "drinking zhen-poison to quench thirst" (饮鸩止渴).',
      'Perched over amethyst-slate rock gripping a bronze wine goblet, purple-indigo pheasant plumes fan around its sharp hooked beak.',
    ],
    originalChinese:
      '女几之山，其上多玉，其下多黄金……其鸟多白鷮，多翟，多鸩。……瑶碧之山……有鸟焉，其状如雉，恒食蜚，名曰鸩。',
    englishTranslation:
      'Mount Nüji abounds in jade above and yellow gold below ... its birds include silver pheasants, long-tailed pheasants, and many Zhen birds. ... Upon Mount Yaobi dwells a bird shaped like a pheasant that perpetually feeds on venomous insects and snakes, named Zhen.',
    appearanceOrGeography:
      'Iridescent purple-emerald crested pheasant poised beside a carved bronze wine chalice.',
    culturalSignificance:
      'Source of the timeless proverb 饮鸩止渴 ("drinking poisoned wine to quench thirst").',
  },
  {
    id: 'feishe',
    catalogNumber: 'SHJ-IC40',
    packId: 'immortal-chronicles',
    placementMode: 'world',
    nameEn: 'Feishe — The Winged Cloud-Soaring Serpent of Mount Chaisang',
    nameZh: '飞蛇',
    pinyin: 'Fēishé',
    category: 'creature',
    realm: 'east',
    chapterZh: '中次十二经 · 柴桑之山',
    chapterEn: 'Classic of the Central Mountains, XII',
    coordinates: { x: 94.0, z: -34.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#598A7A',
    omenOrNature: 'Winged Fog-Riding Serpent Coiling Above Silver-Crowned Mount Chaisang',
    summary:
      'Graceful winged flying serpent dwelling alongside white snakes upon silver-and-jasper-rich Mount Chaisang—gliding effortlessly through mountain mists on sweeping cloud-membraned wings like a miniature wingless dragon.',
    historicalDescription: [
      'Documented near the close of the Central Mountains Classic ("又南九十里，曰柴桑之山，其上多银，其下多碧……多白蛇飞蛇"), Feishe echoes Xunzi’s famous proverb of the flying serpent riding mist without feet.',
      'Spiraling up a silver-veined pine spire, broad jade-and-gold wings spread wide along its sinuous crimson-emerald coils.',
    ],
    originalChinese:
      '又南九十里，曰柴桑之山，其上多银，其下多碧，多泠石、赭，其木多柳𦬊楮桑，其兽多麋鹿，多白蛇飞蛇。',
    englishTranslation:
      'Ninety li farther south stands Mount Chaisang, abundant in silver above and cyan jasper, cool-stone, and red ochre below; its beasts include elk and deer, along with many white serpents and flying serpents.',
    appearanceOrGeography:
      'Spiraling emerald-and-gold serpent spreading twin sweeping feathered wings from silver mountain rock.',
    culturalSignificance:
      'Classical winged-serpent wonder immortalized from Lushan’s Chaisang range into Xunzi’s philosophy.',
  },
];
