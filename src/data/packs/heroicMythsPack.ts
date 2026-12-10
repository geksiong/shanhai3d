import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Heroic Sagas & Sea Spirits (山海海神百工志)
 * Twenty-four celebrated canonical entries completing the Four Sea Gods alongside
 * primordial earth deities, agricultural & musical heroes, iconic overseas nations,
 * sacred longevity flora, and classic mountain/sea fauna:
 * - 16 World landmarks (deities, longevity flora, overseas peoples & beasts)
 * - 4 Sea & Coastal prodigies (`placementMode: 'sea'`)
 * - 4 Nested Hub Inhabitants (`placementMode: 'nested'`)
 */
export const HEROIC_MYTHS_PACK_ORDER = 10;

export const HEROIC_MYTHS_ENTITIES: readonly ShanHaiEntity[] = [
  // ================= FOUR SEA GODS & OCEANIC PRODIGIES (SEA MODE) =================
  {
    id: 'yuguo',
    catalogNumber: 'SHJ-HS01',
    packId: 'heroic-myths',
    placementMode: 'sea',
    nameEn: 'Yuguo — Deity of the Eastern Sea',
    nameZh: '禺䝞',
    pinyin: 'Yúguō',
    category: 'creature',
    realm: 'east',
    chapterZh: '大荒东经 · 东海之渚',
    chapterEn: 'Classic of the Great Wilderness, East',
    coordinates: { x: 52.0, z: 12.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#D8A24A',
    omenOrNature: 'Bird-Bodied Sovereign of the Eastern Sea Wearing & Treading Yellow Serpents',
    summary:
      'Born directly of the Yellow Emperor as Lord of the Eastern Sea and ancestor of Northern Sea God Yuqiang (Yu Jing)—standing amidst eastern sea shoals with a calm human face, avian feathered wings, golden twin ear-serpents, and twin yellow serpents coiled beneath his talons.',
    historicalDescription: [
      'Recorded verbatim in the Great Wilderness East Classic ("东海之渚中，有神，人面鸟身，珥两黄蛇，践两黄蛇，名曰禺䝞……禺䝞处东海，是为海神"), Yuguo joins Yuqiang, Bulinghuyu, and Yanzi to complete all Four Sea Deities of Shan Hai Jing cosmography.',
      'Anchored over emerald eastern straits, his gilded bird-torso wings sweep outward as twin yellow serpents coil through his earlobes and rise beneath his feet.',
    ],
    originalChinese:
      '东海之渚中，有神，人面鸟身，珥两黄蛇，践两黄蛇，名曰禺䝞。黄帝生禺䝞，禺䝞生禺京，禺京处北海，禺䝞处东海，是为海神。',
    englishTranslation:
      'Amidst the shoals of the Eastern Sea stands a spirit with a human face and the body of a bird, wearing two yellow serpents in his ears and treading upon two yellow serpents, named Yuguo. The Yellow Emperor begot Yuguo, and Yuguo begot Yu Jing; Yu Jing presides over the Northern Sea while Yuguo rules the Eastern Sea as a Sea God.',
    appearanceOrGeography:
      'Human-faced winged Eastern Sea deity rising over foam-capped waves, adorned with twin golden ear-serpents and treading twin yellow sea serpents.',
    culturalSignificance:
      'Completes the canonical tetrad of the Four Sea Gods in eastern oceanic cosmography.',
  },
  {
    id: 'bulinghuyu',
    catalogNumber: 'SHJ-HS02',
    packId: 'heroic-myths',
    placementMode: 'sea',
    nameEn: 'Bulinghuyu — Deity of the Southern Sea',
    nameZh: '不廷胡余',
    pinyin: 'Bùtíng Húyú',
    category: 'creature',
    realm: 'south',
    chapterZh: '大荒南经 · 南海渚中',
    chapterEn: 'Classic of the Great Wilderness, South',
    coordinates: { x: 12.0, z: 50.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#C9483B',
    omenOrNature: 'Guardian Sea God of the Southern Channel Bearing Azure & Crimson Serpents',
    summary:
      'Archaic guardian deity enshrined amidst warm shoals of the Southern Sea—bearing twin azure serpents hooked gracefully at his ears while stepping cleanly atop twin crimson serpents riding the swells.',
    historicalDescription: [
      'Chronicled in the Great Wilderness South Classic ("南海渚中，有神，人面，珥两青蛇，践两赤蛇，曰不廷胡余"), Bulinghuyu embodies the tempest-taming authority of the southern ocean waters.',
      'Surrounded by swirling coral-tipped wave crests in the Southern Sea channel, the crimson-and-jade sea sovereign balances effortlessly upon scarlet sea serpents.',
    ],
    originalChinese:
      '南海渚中，有神，人面，珥两青蛇，践两赤蛇，曰不廷胡余。',
    englishTranslation:
      'Amidst the islets of the Southern Sea stands a spirit with a human face, wearing two green serpents in his ears and treading upon two red serpents, named Bulinghuyu.',
    appearanceOrGeography:
      'Coral-and-jade sea deity standing atop twin crimson serpents amidst rolling southern wave crests with twin azure ear-serpents.',
    culturalSignificance:
      'Canonical Southern Sea Deity paired with Yuguo, Yanzi, and Yuqiang.',
  },
  {
    id: 'yanzi',
    catalogNumber: 'SHJ-HS03',
    packId: 'heroic-myths',
    placementMode: 'sea',
    nameEn: 'Yanzi — Deity of the Western Sea',
    nameZh: '弇兹',
    pinyin: 'Yǎnzī',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒西经 · 西海陼中',
    chapterEn: 'Classic of the Great Wilderness, West',
    coordinates: { x: -62.5, z: 20.5 },
    monumentStyle: 'serpent_deity',
    accentHex: '#4E828E',
    omenOrNature: 'Winged Western Sea Spirit of Sunset Waters & Twin Serpents',
    summary:
      'Sister guardian deity presiding over dusk-lit shoals of the Western Sea—combining an austere human countenance and wide-spread bird plumage with twin azure ear-serpents and twin scarlet serpents beneath her talons.',
    historicalDescription: [
      'Preserved in the Great Wilderness West Classic ("西海陼中，有神，人面鸟身，珥两青蛇，践两赤蛇，名曰弇兹"), Yanzi watches where the sun descends into the western deep.',
      'Perched over western sea swells beyond the Shifting Sands estuary, silver-jade feathers fan behind twin azure and scarlet serpents.',
    ],
    originalChinese:
      '西海陼中，有神，人面鸟身，珥两青蛇，践两赤蛇，名曰弇兹。',
    englishTranslation:
      'Amidst the islets of the Western Sea stands a spirit with a human face and the body of a bird, wearing two green serpents in her ears and treading upon two red serpents, named Yanzi.',
    appearanceOrGeography:
      'Bird-bodied twilight sea goddess hovering above dark-indigo western waves, crowned by azure ear-serpents and scarlet underfoot serpents.',
    culturalSignificance:
      'Canonical Western Sea Deity mirroring Yuguo of the Eastern Sea across cosmic symmetry.',
  },
  {
    id: 'jiyu',
    catalogNumber: 'SHJ-HS04',
    packId: 'heroic-myths',
    placementMode: 'sea',
    nameEn: 'Jiyu — Hound-Headed Madness-Curing Fish',
    nameZh: '鮨鱼',
    pinyin: 'Jìyú',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次三经 · 北岳之山 · 诸怀之水',
    chapterEn: 'Classic of the Northern Mountains, III',
    coordinates: { x: 4.0, z: -50.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#5B7B8C',
    omenOrNature: 'Dog-Headed Northern Chimera Fish Whose Cry Resembles an Infant',
    summary:
      'Strange sea-and-river fish issuing from the Zhuhuai Waters beneath the Northern Marchmount—combining a sleek scaled carp torso with the alert head and ears of a hound, crying like an infant yet famed for curing madness.',
    historicalDescription: [
      'Recorded in the Third Northern Mountains Scroll ("诸怀之水出焉，而西流注于嚻水，其中多鮨鱼，鱼身而犬首，其音如婴儿，食之已狂"), Jiyu exemplifies Shan Hai Jing amphibious medicine beasts.',
      'Rising over chilled northern surf coils, its slate-blue canine head turns sharply above silver fish scales and flaring pectoral fins.',
    ],
    originalChinese:
      '北岳之山……诸怀之水出焉，而西流注于嚻水，其中多鮨鱼，魚身而犬首，其音如婴儿，食之已狂。',
    englishTranslation:
      'From the Northern Marchmount issues the Zhuhuai River flowing west into the Xiao Waters; therein dwell many Jiyu fish with fish bodies and dogs’ heads, sounding like infants—eating them cures madness.',
    appearanceOrGeography:
      'Slate-hound-headed chimera fish arcing gracefully from dark northern coastal breakers.',
    culturalSignificance:
      'Archetypal medicinal hybrid fish of the Northern Mountains & Waters.',
  },

  // ================= PRIMORDIAL SOVEREIGNS, EARTH DEITIES & HEROES =================
  {
    id: 'houtu',
    catalogNumber: 'SHJ-HS05',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Houtu — Sovereign Lord of the Deep Earth',
    nameZh: '后土',
    pinyin: 'Hòutǔ',
    category: 'creature',
    realm: 'north',
    chapterZh: '海内经 · 大荒北经',
    chapterEn: 'Classic Within the Seas & Great Wilderness, North',
    coordinates: { x: 2.0, z: -118.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#A67A45',
    omenOrNature: 'Son of Gong Gong, Progenitor of the Twelve Years & Grandfather of Kua Fu',
    summary:
      'Primeval Sovereign of Earth and founder of the sacred lineage linking Gong Gong to Yeming (begetter of the twelve yearly cycles) and Kua Fu—honored on square earth-altars regulating soils, seasons, and the gates of Youdu.',
    historicalDescription: [
      'Both the Classic Within the Seas ("共工生后土，后土生噎鸣，噎鸣生岁十有二") and Great Wilderness North Classic ("后土生信，信生夸父") establish Houtu as pillar of the terrestrial square opposite Heaven.',
      'Sculpted upon a nested yellow-earth square altar (社坛) wrapped by four directional jade pillars and a seasonal astrolabe ring.',
    ],
    originalChinese:
      '共工生后土，后土生噎鸣，噎鸣生岁十有二。……大荒之中，有山名曰成都载天……后土生信，信生夸父。',
    englishTranslation:
      'Gong Gong begot Houtu, and Houtu begot Yeming, who gave birth to the twelve months of the year... Within the Great Wilderness stands Chengdu-Supporting-Heaven... Houtu begot Xin, and Xin begot Kua Fu.',
    appearanceOrGeography:
      'Crowned earth sovereign seated over a tiered square yellow-earth altar framed by twelve seasonal notches.',
    culturalSignificance:
      'Foundational terrestrial deity linking timekeeping, flood lineages, and Kua Fu.',
  },
  {
    id: 'changcheng',
    catalogNumber: 'SHJ-HS06',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Changcheng — Spirit of the Nine Celestial Virtues',
    nameZh: '长乘',
    pinyin: 'Chángchéng',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 蠃母之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -124.0, z: -10.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#D1A04D',
    omenOrNature: 'Leopard-Tailed Sovereign Deity Preserving the Nine Virtues of Heaven',
    summary:
      'Noble western mountain spirit guarding waterless Mount Lulü 200 li beyond Shifting Sands—human in bearing yet trailing a spotted leopard tail and embodying all Nine Virtues of Heaven.',
    historicalDescription: [
      'Described along the Kunlun western ridge ("西水行四百里，曰流沙，二百里至于蠃母之山，神长乘司之，是天之九德也。其神状如人而犳尾"), Changcheng parallels Xiwangmu as an auspicious moral guardian of jade-and-azurite peaks.',
      'Nine glowing jade-and-gold orbital beads ring the crowned leopard-tailed spirit atop blue-stone crags.',
    ],
    originalChinese:
      '西水行四百里，曰流沙，二百里至于蠃母之山，神长乘司之，是天之九德也。其神状如人而犳尾。其上多玉，其下多青石而无水。',
    englishTranslation:
      'Four hundred li west over water lies Shifting Sands, and two hundred li farther stands Mount Lulü; the spirit Changcheng presides there, embodying the Nine Virtues of Heaven. The spirit resembles a human with a spotted leopard tail.',
    appearanceOrGeography:
      'Roam-robed deity with spotted leopard tail ringed by nine golden virtue spheres atop blue stone.',
    culturalSignificance:
      'Elevated philosophical guardian spirit of the Western Kunlun corridor.',
  },
  {
    id: 'gengfu',
    catalogNumber: 'SHJ-HS07',
    packId: 'heroic-myths',
    placementMode: 'nested',
    parentHubId: 'mount-feng',
    nameEn: 'Gengfu — Luminous Spirit of Mount Feng’s Abyss',
    nameZh: '耕父',
    pinyin: 'Gēngfù',
    category: 'creature',
    realm: 'south',
    chapterZh: '中次十一经 · 丰山 · 清泠之渊',
    chapterEn: 'Classic of the Central Mountains, XI',
    coordinates: { x: 82.0, z: 38.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#6EC1D4',
    omenOrNature: 'Radiant Water-Spirit Emergent from Clear Cold Pools Amid Nine Frost Bells',
    summary:
      'Mysterious glowing deity haunting the Clear Cold Abyss upon Mount Feng ("Abundance Mountain")—emitting eerie radiance whenever emerging or diving, accompanied by nine sacred bells that chime unbidden when frost settles.',
    historicalDescription: [
      'Featured in the celebrated Eleventh Central Mountains Scroll ("神耕父处之，常游清泠之渊，出入有光，见则其国为败。有九钟焉，是知霜鸣"), Gengfu pairs spectral water luminescence with Mount Feng’s sympathetic frost-bells.',
      'Mounted above a sapphire cold-spring pool flanked by an arched rack holding nine hung bronze frost-bells.',
    ],
    originalChinese:
      '又东南三百里，曰丰山……神耕父处之，常游清泠之渊，出入有光，见则其国为败。有九钟焉，是知霜鸣。',
    englishTranslation:
      'Three hundred li southeast rises Mount Feng... The spirit Gengfu dwells there, forever roaming the Clear Cold Abyss; radiance shines whenever he enters or emerges, and his appearance portends ruin for the realm. Upon the mountain hang nine bells that sound naturally at the coming of frost.',
    appearanceOrGeography:
      'Luminous cyan-aureoled deity hovering over a cold jade pool framed by nine hung bronze frost-bells.',
    culturalSignificance:
      'Famous poetic motif in classical Chinese literature uniting Gengfu and the Nine Frost-Knowing Bells (丰山九钟).',
  },
  {
    id: 'qitong',
    catalogNumber: 'SHJ-HS08',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Qitong — Bell-Chime Spirit of Pure-Jade Mountain',
    nameZh: '耆童',
    pinyin: 'Qítóng',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 騩山 · 大荒西经',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -106.0, z: 32.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#6CB88F',
    omenOrNature: 'Ancestor Spirit of Chong & Li Whose Voice Resonates Like Bells & Jade Chimes',
    summary:
      'Revered ancestral spirit (also titled Lao Tong, son of Zhuanxu and father of Chong and Li) dwelling atop Mount Gui—whose peak abounds purely in smooth white jade without a single common stone and whose voice rings continuously like bronze bells and stone chimes.',
    historicalDescription: [
      'Recorded in the Third Western Scroll ("又西一百九十里，曰騩山，其上多玉而无石。神耆童居之，其音常如钟磬"), Qitong bridges the lineage of Zhuanxu to the cosmic separators Chong and Li.',
      'A suspended jade stone-chime (qing) and bronze bell frame surround the pure-jade deity atop serpent-ringed slopes.',
    ],
    originalChinese:
      '又西一百九十里，曰騩山，其上多玉而无石。神耆童居之，其音常如钟磬。其下多积蛇。',
    englishTranslation:
      'One hundred ninety li farther west stands Mount Gui, abounding in jade above without common stone; the spirit Qitong dwells there, whose voice endlessly resembles bronze bells and stone chimes, while coiled serpents throng below.',
    appearanceOrGeography:
      'White-jade mountain spirit standing within a resonant chime-bell arch above coiled slope serpents.',
    culturalSignificance:
      'Canonical musical-voiced ancestor spirit linking Western Mountains worship and Great Wilderness lineages.',
  },
  {
    id: 'shujun',
    catalogNumber: 'SHJ-HS09',
    packId: 'heroic-myths',
    placementMode: 'nested',
    parentHubId: 'mount-cangwu',
    nameEn: 'Shujun — Ancestor of Plowing & Lord of Fields',
    nameZh: '叔均',
    pinyin: 'Shūjūn',
    category: 'creature',
    realm: 'south',
    chapterZh: '海内经 · 大荒南经 · 大荒西经',
    chapterEn: 'Classic Within the Seas & Great Wilderness, South',
    coordinates: { x: -18.3, z: 82.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#C79244',
    omenOrNature: 'Grandson of Houji Credited with Inventing the Ox-Drawn Plow (Tianzu)',
    summary:
      'Culture hero grandson of Houji ("Lord of Grains") and nephew of Taixi—honored across the Great Wilderness for yoking oxen to the wooden plow ("始作牛耕"), ordering the drought goddess Nüba north of the Red River, and resting eternally beside Shun upon Cangwu.',
    historicalDescription: [
      'Both the Classic Within the Seas ("稷之孙曰叔均，始作牛耕") and Great Wilderness South Classic ("赤水之东，有苍梧之野，舜与叔均之所葬也") celebrate Shujun as patron of tillage (田祖).',
      'Sculpted beside a bronze-coultered ox plow and standing ox upon the southern slope of Mount Cangwu.',
    ],
    originalChinese:
      '后稷是播百榖。稷之孙曰叔均，始作牛耕。……赤水之东，有苍梧之野，舜与叔均之所葬也。……叔均乃为田祖。',
    englishTranslation:
      'Houji sowed the hundred grains, and Houji’s grandson Shujun was the first to institute plowing with oxen... East of the Red River lies the Wilderness of Cangwu, where Shun and Shujun are laid to rest... Thereafter Shujun became Lord of the Fields.',
    appearanceOrGeography:
      'Tiller-sovereign resting by an ox-drawn wooden plow and bronze share upon Mount Cangwu.',
    culturalSignificance:
      'Canonical agricultural culture hero credited with inventing ox-plowing.',
  },
  {
    id: 'sunu',
    catalogNumber: 'SHJ-HS10',
    packId: 'heroic-myths',
    placementMode: 'nested',
    parentHubId: 'duguang-plain',
    nameEn: 'Sunü — Pure Maiden of the Cosmic Plain',
    nameZh: '素女',
    pinyin: 'Sùnǚ',
    category: 'creature',
    realm: 'south',
    chapterZh: '海内经 · 都广之野',
    chapterEn: 'Classic Within the Seas · Plain of Duguang',
    coordinates: { x: -47.9, z: 81.4 },
    monumentStyle: 'jade_altar',
    accentHex: '#E8DFCF',
    omenOrNature: 'White-Jade Goddess Born at the Center of Heaven & Earth in Duguang',
    summary:
      'Luminous white-robed goddess arising from the lush Plain of Duguang ("The Center of Heaven and Earth"), celebrated in myth as master of cosmic harmony and fifty-stringed music amid immortal winter-and-summer grasses.',
    historicalDescription: [
      'Identified directly within the fertile Plain of Duguang ("西南黑水之闲，有都广之野，后稷葬焉。其城方三百里，盖天地之中，素女所出也"), Sunü graces the center of terrestrial abundance beside singing luan and dancing fenghuang.',
      'Draped in pure alabaster silk upon Duguang Plain, the tranquil goddess cradles a gilded jade zither.',
    ],
    originalChinese:
      '西南黑水之闲，有都广之野，后稷葬焉。其城方三百里，盖天地之中，素女所出也。爰有膏菽、膏稻、膏黍、膏稷，百榖自生，冬夏播琴。鸾鸟自歌，凤鸟自儛。',
    englishTranslation:
      'Between the southwestern Black Waters lies the Plain of Duguang, where Houji is buried; its walled city spans three hundred li, truly the center of Heaven and Earth, whence Sunü came forth.',
    appearanceOrGeography:
      'Alabaster-robed celestial maiden seated harmoniously on Duguang Plain cradling a golden stringed se-zither.',
    culturalSignificance:
      'Sacred harmonic goddess anchored specifically at the cosmological center of Duguang Plain.',
  },

  // ================= SACRED LONGEVITY FLORA & OVERSEAS NATIONS =================
  {
    id: 'busi-tree',
    catalogNumber: 'SHJ-HS11',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Tree of Immortality — Evergreen of Kunlun North',
    nameZh: '不死树',
    pinyin: 'Bùsǐ Shù',
    category: 'location',
    realm: 'west',
    chapterZh: '海内西经 · 大荒南经',
    chapterEn: 'Classic Within the Seas, West · Kunlun North',
    coordinates: { x: -104.0, z: -56.0 },
    monumentStyle: 'fusang_tree',
    accentHex: '#4F9E6E',
    omenOrNature: 'Undying Sacred Evergreen North of Kaiming Guarding Longevity Springs',
    summary:
      'Famed sacred tree growing north of nine-headed Kaiming alongside the Pearl Tree, Patterned-Jade Tree, and Shirou—whose sweet blossoms grant perpetual youth and whose timber endures across centuries without decay.',
    historicalDescription: [
      'Listed prominently north of Kaiming on Kunlun ("开明北有视肉、珠树、文玉树、玗琪树、不死树") and echoed by the Immortal Folk who eat Ganmu sweet-wood, the Tree of Immortality anchors the western immortality complex.',
      'Emerald-jade boughs curl around a shimmering nectar spring while golden longevity blossoms crown the canopy.',
    ],
    originalChinese:
      '开明北有视肉、珠树、文玉树、玗琪树、不死树。凤皇、鸾鸟皆戴瞂。又有离朱、木禾、柏树、甘水、圣木曼兑。',
    englishTranslation:
      'North of Kaiming grow the Everlasting-Flesh, the Pearl Tree, the Patterned-Jade Tree, the Yuqi Gem Tree, and the Tree of Immortality; phoenixes and luan birds all wear ceremonial shields.',
    appearanceOrGeography:
      'Twisted emerald-jade evergreen canopy bearing golden longevity nectar blossoms above sweet spring terraces.',
    culturalSignificance:
      'Quintessential Taoist-precursor symbol of arboreal immortality in the Kunlun garden.',
  },
  {
    id: 'jiexiong-country',
    catalogNumber: 'SHJ-HS12',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Protruding-Chest Country',
    nameZh: '结匈国',
    pinyin: 'Jiéxiōng Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经',
    chapterEn: 'Classic of Regions Beyond the Seas, South',
    coordinates: { x: -34.0, z: 112.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#B66A43',
    omenOrNature: 'Southern Overseas Folk with Pronounced Forward-Curving Sternums',
    summary:
      'First Overseas Nation opening the Classic Beyond the Southern Sea ("结匈国在其西南，其为人结匈")—famous foil to Pierced-Chest Country, whose people exhibit proudly arched, bird-keeled chests below the Miemeng bird ridge.',
    historicalDescription: [
      'Opening Scroll 6 immediately at the southwest turn beyond the Southern Sea, Protruding-Chest Country marks the geographical gateway linking the Southern Sea peoples to Biyi Birds and Miemeng.',
      'A carved southern coastal pavilion fronts a proud bronze-skinned guardian figure displaying an arched, keeled sternum crest.',
    ],
    originalChinese:
      '结匈国在其西南，其为人结匈。南山在其东南。自此山来，虫为蛇，蛇号为鱼。灭蒙鸟在结匈国北，为鸟青，赤尾。',
    englishTranslation:
      'Protruding-Chest Country lies to the southwest; its people have prominently protruding chests. To the north of Protruding-Chest Country flies the Miemeng bird, azure with a scarlet tail.',
    appearanceOrGeography:
      'Overseas southern coastal shrine before a boldly arched, bird-keeled chest guardian statue.',
    culturalSignificance:
      'Inaugural Overseas Nation of Scroll 6 (海外南经) paired symmetrically with Pierced-Chest Country.',
  },
  {
    id: 'fanshe-country',
    catalogNumber: 'SHJ-HS13',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Reverse-Tongued Country',
    nameZh: '反舌国',
    pinyin: 'Fǎnshé Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经',
    chapterEn: 'Classic of Regions Beyond the Seas, South',
    coordinates: { x: 58.0, z: 106.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#B94D47',
    omenOrNature: 'Overseas Southern Neighbors of Immortal Folk with Curled-Back Tongues',
    summary:
      'Curious Overseas Nation resting directly east of Immortal Folk Country—whose citizens possess tongues rooted at the front and curving backward toward the throat, speaking a melodious inverted dialect understandable only among themselves.',
    historicalDescription: [
      'Recorded clearly along the eastern chain past Immortal Folk ("反舌国在其东，其为人反舌。一日支舌国在不死民东"), Reverse-Tongued Country sits on the southern road toward Kunlun Xu in variant traditions.',
      'Sculpted around a crimson-pillared acoustic pavilion housing an open-mouthed stone sentinel showing a dramatic curled-back crimson tongue.',
    ],
    originalChinese:
      '反舌国在其东，其为人反舌。一日支舌国在不死民东。',
    englishTranslation:
      'Reverse-Tongued Country lies to the east; its people have tongues that turn backward. Some say Fork-Tongued Country lies east of the Immortal Folk.',
    appearanceOrGeography:
      'Southern timber-and-vermilion acoustic pavilion beside an expressive stone figure with curled scarlet tongue.',
    culturalSignificance:
      'Iconic linguistic-wonder nation of the Overseas South geography.',
  },
  {
    id: 'sushen-country',
    catalogNumber: 'SHJ-HS14',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Sushen Country — Sage Nation of the Luotang Tree',
    nameZh: '肃慎之国',
    pinyin: 'Sùshèn zhī Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海外西经 · 大荒北经 · 不咸山',
    chapterEn: 'Classic Beyond the Seas, West & Great Wilderness',
    coordinates: { x: -116.0, z: 14.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#6F8B58',
    omenOrNature: 'Venerable Nation North of White Folk Whose Sacred Tree Yields Imperial Robes',
    summary:
      'Historic frontier sage kingdom north of White People Country and beside Mount Buxian ("Ever-Salty / Changbai")—honored for wooden-quiver arrows and the marvelous Luotang tree whose bark clothes newly enthroned sages.',
    historicalDescription: [
      'Cited in both Overseas West ("肃慎之国在白民北，有树名曰雒棠，圣人代立，于此取衣") and Great Wilderness North ("有山名曰不咸，有肃慎氏之国"), Sushen blends legendary geography with historical Northeast Asian bow-craft.',
      'Beneath the broad-canopied Luotang bark-garment tree stands a white-stone quiver monument and folded woven bark robes.',
    ],
    originalChinese:
      '肃慎之国在白民北，有树名曰雒棠，圣人代立，于此取衣。……大荒之中，有山名曰不咸，有肃慎氏之国。',
    englishTranslation:
      'Sushen Country lies north of the White People; there grows a tree called Luotang, from which succeeding sage rulers gather robes upon assuming authority.',
    appearanceOrGeography:
      'Sacred Luotang garment-bark tree shading an archaic wooden bow rack and folded sage vestments.',
    culturalSignificance:
      'Bridges mythic Shan Hai Jing overseas nations with historical Sushen archery heritage.',
  },
  {
    id: 'wuqi-country',
    catalogNumber: 'SHJ-HS15',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Wuqi Country — Earth-Dwelling Immortal Cave Folk',
    nameZh: '无启之国',
    pinyin: 'Wúqǐ zhī Guó',
    category: 'location',
    realm: 'north',
    chapterZh: '海外北经',
    chapterEn: 'Classic of Regions Beyond the Seas, North',
    coordinates: { x: -74.0, z: -96.5 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#7A6C5D',
    omenOrNature: 'Subterranean Immortal Nation East of Long-Legged Country Who Re-Emerge After 120 Years',
    summary:
      'Enigmatic northern people east of Long-Legged Country ("无启之国在长股东") living without progeny by dining on wild roots and soil—resting peacefully inside earthen chambers upon death before reviving intact after one hundred and twenty years.',
    historicalDescription: [
      'Positioned along the northern edge next to Mount Zhong ("无启之国在长股东，为人无启"), early commentator Guo Pu famously noted their longevity-revival cycle ("穴居，食土，无男女……死即埋之，其心不朽，百廿岁乃复更生").',
      'An arched stone earthen-vault mound opens onto glowing jade immortality heart-crystals resting on carved earth terraces.',
    ],
    originalChinese:
      '无启之国在长股东，为人无启。钟山之神名曰烛阴……在无启之东。',
    englishTranslation:
      'Progeny-Free Country lies east of Long-Legged Country; its people live without offspring. East of Wuqi dwells Zhuyin, the deity of Mount Zhong.',
    appearanceOrGeography:
      'Burrowed stone earth-vault sanctuary framing an eternal jade heart-gem.',
    culturalSignificance:
      'One of the earliest Chinese legends of subterranean revival and non-mortal earth folk.',
  },
  {
    id: 'siyou-country',
    catalogNumber: 'SHJ-HS16',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Kingdom of Quietude — Envoys of the Four Beasts',
    nameZh: '司幽之国',
    pinyin: 'Sīyōu zhī Guó',
    category: 'location',
    realm: 'east',
    chapterZh: '大荒东经',
    chapterEn: 'Classic of the Great Wilderness, East',
    coordinates: { x: 104.0, z: 2.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#3B6F7B',
    omenOrNature: 'Harmonic Realm Born of Yanlong Where Men & Women Live Without Marriage & Command Four Birds',
    summary:
      'Remote eastern utopia descended from Di Jun and music-inventor Yanlong—where tranquil citizens Sishi and Sinü live celibate lives eating sweet millet and roasted venison while commanding tigers, leopards, bears, and brown bears known ritually as the "Four Birds."',
    historicalDescription: [
      'Narrated in the Great Wilderness East Classic ("有司幽之国。帝俊生晏龙，晏龙生司幽，司幽生思士，不妻；思女，不夫。食黍，食兽，是使四鸟"), Siyou represents Di Jun’s meditative harmony.',
      'A serene cyan-roofed eastern pavilion framed by two golden millet sheaves and twin carved guardian beasts.',
    ],
    originalChinese:
      '有司幽之国。帝俊生晏龙，晏龙生司幽，司幽生思士，不妻；思女，不夫。食黍，食兽，是使四鸟。',
    englishTranslation:
      'There lies the Kingdom of Siyou. Di Jun begot Yanlong, and Yanlong begot Siyou; Siyou begot Sishi, who takes no wife, and Sinü, who takes no husband. They dine on millet and game, and command the Four Birds.',
    appearanceOrGeography:
      'Serene teal-and-slate pavilion flanked by millet sheaves and attendant beast guardians.',
    culturalSignificance:
      'Distinctive Great Wilderness utopian kingdom descending from music-ancestor Yanlong.',
  },
  {
    id: 'diaoti-country',
    catalogNumber: 'SHJ-HS17',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Carved-Forehead Country',
    nameZh: '雕题国',
    pinyin: 'Diāotí Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海内南经 · 郁水南',
    chapterEn: 'Classic Within the Seas, South',
    coordinates: { x: 32.0, z: 108.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#2E6F78',
    omenOrNature: 'Ancient Southern Maritime Nation South of the Yu River Marking Foreheads with Cinnabar & Indigo',
    summary:
      'Famed southern cultural nation positioned south of the Yu River alongside Bolü, Li’er, and Beiqu—honored in antiquity for inscribing azure indigo and vermilion clan motifs across their brows to ward river-dragons while diving.',
    historicalDescription: [
      'Preserved succinctly in the Classic Within the Seas South ("伯虑国、離耳国、雕题国、北朐国皆在郁水南"), Diaoti preserves authentic ancient southern Yue coastal tattooing customs inside canonical geography.',
      'An octagonal indigo-tiled stilt shrine raises an adorned carved stone mask inked with crimson-and-azure brow spirals.',
    ],
    originalChinese:
      '伯虑国、离耳国、雕题国、北朐国皆在郁水南。郁水出湘陵南海。一日相虑。',
    englishTranslation:
      'Bolü Country, Li’er Country, Diaoti (Carved-Forehead) Country, and Beiqu Country all lie south of the Yu River, which rises in Xiangling and enters the Southern Sea.',
    appearanceOrGeography:
      'Indigo-eaved southern coastal stilt shrine displaying a crimson-and-azurite carved brow totem.',
    culturalSignificance:
      'Preserves early ethnographic records of southern maritime Yue peoples.',
  },

  // ================= CELEBRATED BESTIARY: BEASTS, BIRDS & AMPHIBIOUS PRODIGIES =================
  {
    id: 'zhu-bird',
    catalogNumber: 'SHJ-HS18',
    packId: 'heroic-myths',
    placementMode: 'nested',
    parentHubId: 'mount-gui',
    nameEn: 'Zhu — Human-Handed Hawk of Exiled Scholars',
    nameZh: '鴸',
    pinyin: 'Zhū',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次二经 · 柜山',
    chapterEn: 'Classic of the Southern Mountains, II',
    coordinates: { x: -10.0, z: 98.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#8C6239',
    omenOrNature: 'Kite-Shaped Bird with Articulated Human Hands Foretelling Dismissal of Officials',
    summary:
      'Eerie raptor companion to Lili on Mount Gui ("Cabinet Peak")—feathered like a mountain kite yet sprouting unmistakable five-fingered human hands from its wings, crying out its own name "Zhu!" whenever a magistrate faces banishment.',
    historicalDescription: [
      'Featured right beside Lili in the Second Southern Mountains Scroll ("有鸟焉，其状如鸱而人手。其音如痺，其名曰鴸，名自号也，见则其县多放士"), Zhu became an enduring literary emblem of political exile.',
      'Perched atop mossy basalt blocks, tawny swept kite wings end distinctly in articulated pale human hands and five spread fingers.',
    ],
    originalChinese:
      '《南次二经》之首，曰柜山……有鸟焉，其状如鸱而人手。其音如痺，其名曰鴸，名自号也，见则其县多放士。',
    englishTranslation:
      'First of the Second Southern Classic rises Mount Gui... There dwells a bird shaped like a kite yet having human hands; its cry resembles a quail and it calls out its own name, Zhu. Wherever seen, the prefecture suffers many banished scholars.',
    appearanceOrGeography:
      'Tawny brown kite perched alertly with wings terminating in distinctly sculpted human hands.',
    culturalSignificance:
      'Classic literary omen bird of banished scholars and officials.',
  },
  {
    id: 'xiqu',
    catalogNumber: 'SHJ-HS19',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Xiqu — Azurine Infant-Voiced Fierce Bull',
    nameZh: '犀渠',
    pinyin: 'Xīqú',
    category: 'creature',
    realm: 'north',
    chapterZh: '中次六经 · 釐山',
    chapterEn: 'Classic of the Central Mountains, VI',
    coordinates: { x: -64.0, z: -84.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#3E6B84',
    omenOrNature: 'Blue-Black Horned Ox-Beast Calling Like a Baby Across Central Cliffs',
    summary:
      'Massive azurine-grey wild bull haunting jade-and-madder-rich Mount Li ("Calving Peak")—its deep blue hide glinting in dusk mist while luring travelers with the misleading cry of a human infant.',
    historicalDescription: [
      'Recorded in the Sixth Central Mountains Scroll ("又西一百二十里，曰釐山……有兽焉，其状如牛，苍身，其音如婴儿，是食人，其名曰犀渠"), Xiqu stands among the fiercest ox-chimeras of the mountain classics.',
      'Heavy slate-blue shoulders, broad curved ivory horns, and raised tail command an octagonal jade-and-stone ridge.',
    ],
    originalChinese:
      '又西一百二十里，曰釐山，其阳多玉，其阴多蒐。有兽焉，其状如牛，苍身，其音如婴儿，是食人，其名曰犀渠。',
    englishTranslation:
      'One hundred twenty li farther west lies Mount Li, rich in jade on its sunny slope and madder on its shaded slope. There dwells a beast shaped like an ox with an azurine body, sounding like an infant and devouring people, named Xiqu.',
    appearanceOrGeography:
      'Massive azurine-grey wild bull bracing curved ivory horns above craggy dark mountain stones.',
    culturalSignificance:
      'Classic acoustic-lure ox beast of the Central Mountain scrolls.',
  },
  {
    id: 'haozhi',
    catalogNumber: 'SHJ-HS20',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Haozhi — Black-Tipped White-Quilled Porcupine Boar',
    nameZh: '豪彘',
    pinyin: 'Háozhì',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次一经 · 竹山',
    chapterEn: 'Classic of the Western Mountains, I',
    coordinates: { x: -120.0, z: 26.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#DCD8CE',
    omenOrNature: 'Bristling Ivory-Spined Mountain Boar Crowned with Black-Tipped Hairpins',
    summary:
      'Fierce thicket dweller of iron-and-bamboo-rich Mount Zhu ("Bamboo Peak")—shaped like a stocky wild boar armor-plated in long, hairpin-thick white quills tipped cleanly in jet black.',
    historicalDescription: [
      'Preserved in Scroll 2 at Mount Zhu ("竹山……有兽焉，其状如豚而白毛，大如笄而黑端，名曰豪彘"), this vivid description marks one of the world’s earliest precise naturalistic portraits of the crested porcupine.',
      'Fanning ten long ivory-white dorsal spines tipped with black arrowheads over a stout boar-snouted body among sculpted bamboo shoots.',
    ],
    originalChinese:
      '又西五十二里，曰竹山，其上多乔木，其阴多铁……有兽焉，其狀如豚而白毛，大如笄而黑端，名曰豪彘。',
    englishTranslation:
      'Fifty-two li farther west rises Mount Zhu, crowned with tall timber and rich in iron below... There dwells a beast shaped like a piglet covered in white bristles thick as hairpins with black tips, named Haozhi.',
    appearanceOrGeography:
      'Armored mountain swine sporting fanned array of long white-and-black-tipped defensive quills.',
    culturalSignificance:
      'Famous ancient Chinese zoological record merging folklore and exact porcupine anatomy.',
  },
  {
    id: 'yonghe',
    catalogNumber: 'SHJ-HS21',
    packId: 'heroic-myths',
    placementMode: 'nested',
    parentHubId: 'mount-feng',
    nameEn: 'Yonghe — Scarlet-Eyed Ape of Mount Feng',
    nameZh: '雍和',
    pinyin: 'Yōnghē',
    category: 'creature',
    realm: 'south',
    chapterZh: '中次十一经 · 丰山',
    chapterEn: 'Classic of the Central Mountains, XI',
    coordinates: { x: 8.0, z: 118.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D8A23B',
    omenOrNature: 'Golden-Furred Mountain Gibbon with Crimson Eyes & Crimson Muzzle',
    summary:
      'Ominous companion marvel to Gengfu roaming the oak-and-gold ridges of Mount Feng—sleek golden-furred like a long-armed gibbon yet startling with fiery scarlet eyes and a crimson muzzle that portend terror throughout the state.',
    historicalDescription: [
      'Opened immediately on Mount Feng ahead of Gengfu ("有兽焉，其状如猿，赤目，赤喙、黄身，名曰雍和，见则国有大恐"), Yonghe ironically translates as "Harmonious Peace" despite heralding dread.',
      'Crouching upon gold-veined peak stones, the golden-coated gibbon leans forward on long braced arms with glowing ruby eyes.',
    ],
    originalChinese:
      '又东南三百里，曰丰山。有兽焉，其状如猿，赤目，赤喙、黄身，名曰雍和，见则国有大恐。',
    englishTranslation:
      'Three hundred li southeast stands Mount Feng. There dwells a beast shaped like a gibbon, with crimson eyes, a crimson mouth, and a yellow body, named Yonghe; seeing it brings great terror to the kingdom.',
    appearanceOrGeography:
      'Golden-coated long-armed mountain gibbon with striking scarlet eyes and crimson muzzle.',
    culturalSignificance:
      'Counter-ominous companion beast sharing Mount Feng with Spirit Gengfu.',
  },
  {
    id: 'lu-bullfish',
    catalogNumber: 'SHJ-HS22',
    packId: 'heroic-myths',
    placementMode: 'world',
    nameEn: 'Lu — Winged Land-Climbing Bull-Fish of Mount Di',
    nameZh: '鯥',
    pinyin: 'Lù',
    category: 'creature',
    realm: 'east',
    chapterZh: '南山经 · 柢山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: 86.0, z: 26.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#63897B',
    omenOrNature: 'Winter-Sleeping, Summer-Living Winged Serpent-Tailed Ox-Fish',
    summary:
      'Classic amphibious marvel of treeless Mount Di ("Root Peak") 300 li east of Xuan-Gui—shaped solidly like a bull yet dwelling ashore on serpentine coils, roaring like wild cattle with broad side-wings tucked below its ribs and hibernating stiffly through winter before reviving in summer.',
    historicalDescription: [
      'Positioned early in the very first scroll ("又东三百里柢山，多水，无草木。有鱼焉，其状如牛，陵居，蛇尾有翼，其羽在魼下，其音如留牛，其名曰鯥，冬死而夏生，食之无肿疾"), Lu ranks among the most celebrated hybrids of the South Classic.',
      'Grounded atop wet granite ledges, its bull-horned head flows seamlessly into green-scaled coils, twin flank-wings, and a curling serpent tail.',
    ],
    originalChinese:
      '又东三百里柢山，多水，无草木。有鱼焉，其状如牛，陵居，蛇尾有翼，其羽在魼下，其音如留牛，其名曰鯥，冬死而夏生，食之无肿疾。',
    englishTranslation:
      'Three hundred li farther east rises Mount Di, abounding in waters without trees or herbs. There dwells a fish shaped like an ox that lives upon land with a serpent tail and wings beneath its flanks, roaring like a wild bull, named Lu; it lies as dead in winter and revives in summer, and eating it cures swellings.',
    appearanceOrGeography:
      'Horned bull-fish resting ashore upon wet stones with side-flank wings and a coiling emerald serpent tail.',
    culturalSignificance:
      'Signature seasonal-hibernating ox-fish of Scroll 1 (南山经).',
  },
  {
    id: 'shengyu',
    catalogNumber: 'SHJ-HS23',
    packId: 'heroic-myths',
    placementMode: 'nested',
    parentHubId: 'xiwangmu',
    nameEn: 'Shengyu — Crimson Flood-Pheasant of Jade Mountain',
    nameZh: '胜遇',
    pinyin: 'Shèngyù',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 玉山',
    chapterEn: 'Classic of the Western Mountains, III · Mount Yu',
    coordinates: { x: -20.8, z: -11.4 },
    monumentStyle: 'avian_spirit',
    accentHex: '#C93B2B',
    omenOrNature: 'Crimson Fish-Eating Long-Tailed Pheasant Foretelling Great Floods',
    summary:
      'Companion marvel sharing Jade Mountain directly beside Xiwangmu—resembling a scarlet long-tailed mountain pheasant that feeds on river fish, cries like a ringing deer-bell ("其音如录"), and heralds overflowing waters across the realm.',
    historicalDescription: [
      'Recorded immediately alongside Xiwangmu on Mount Yu ("玉山，是西王母所居也……有鸟焉，其状如翟而赤，名曰胜遇，是食鱼，其音如录，见则其国大水"), Shengyu completes the canonical triad of Jade Mountain alongside Jiao and Shatang.',
      'Sculpted in vermilion and burnished gold plumage with a silver mountain fish clasped in its curved beak.',
    ],
    originalChinese:
      '又西三百五十里，曰玉山，是西王母所居也……有鸟焉，其状如翟而赤，名曰胜遇，是食鱼，其音如录，见则其国大水。',
    englishTranslation:
      'Three hundred fifty li farther west rises Mount Yu, where Xiwangmu dwells... There lives a bird shaped like a scarlet long-tailed pheasant named Shengyu; it feeds on fish, cries like a bronze chime, and wherever seen foretells great floods.',
    appearanceOrGeography:
      'Scarlet pheasant perched on pale Jade Mountain stone with five sweeping tail plumes and a captured silver fish.',
    culturalSignificance:
      'Completes the canonical Jade Mountain triad under Xiwangmu alongside Jiao and Shatang.',
  },
  {
    id: 'menghuai',
    catalogNumber: 'SHJ-HS24',
    packId: 'heroic-myths',
    placementMode: 'nested',
    parentHubId: 'mount-qiaoming',
    nameEn: 'Menghuai — Crimson-Bristled Badger of Mount Qiaoming',
    nameZh: '孟槐',
    pinyin: 'Mènghuái',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次二经 · 谯明之山',
    chapterEn: 'Classic of the Northern Mountains, II · Mount Qiaoming',
    coordinates: { x: -0.7, z: -44.9 },
    monumentStyle: 'guardian_beast',
    accentHex: '#BA473B',
    omenOrNature: 'Auspicious Badger-Like Beast with Crimson Spines Warding Off Misfortune',
    summary:
      'Fierce protective guardian sharing treeless Mount Qiaoming above the ten-bodied Heluo Fish—badger-shaped and briskly striding over blue-realgar ridges clad in blazing red bristles whose talismanic presence wards away evil omens ("可以御凶").',
    historicalDescription: [
      'Featured alongside the Heluo Fish in the Second Northern Mountains Scroll ("北次二经 · 谯明之山……有兽焉，其狀如貆而赤豪，其音如榴榴，名曰孟槐，可以御凶"), Menghuai turns fierce crimson bristles into a shield against calamity.',
      'Prowling beside Heluo Pool on Mount Qiaoming, its low banded badger body bristles with six swept scarlet dorsal quills.',
    ],
    originalChinese:
      '又北四百里，曰谯明之山……有兽焉，其状如貆而赤豪，其音如榴榴，名曰孟槐，可以御凶。是山也，无草木，多青雄黄。',
    englishTranslation:
      'Four hundred li farther north rises Mount Qiaoming... There dwells a beast shaped like a badger with crimson bristles, sounding "liu-liu," named Menghuai; it serves to ward off evil.',
    appearanceOrGeography:
      'Stocky striped mountain badger flaring bright crimson quills along its back.',
    culturalSignificance:
      'Canonical evil-warding companion beast of Mount Qiaoming alongside the Heluo Fish.',
  },
];
