import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Primordial Wonders & Overseas Marvels (山海奇灵异域志)
 * Twenty-four celebrated canonical entries prioritizing iconic mountains, sovereigns,
 * deities, prodigy beasts, aquatic marvels, and overseas kingdoms:
 * - 16 World landmarks (Inner & Outer mountains, beasts, sovereigns & kingdoms)
 * - 4 Sea & Coastal prodigies (`placementMode: 'sea'`)
 * - 4 Nested Hub Inhabitants (`placementMode: 'nested'`)
 */
export const PRIMORDIAL_WONDERS_ENTITIES: readonly ShanHaiEntity[] = [
  // ================= CENTRAL & NORTHERN INNER HIGHLANDS =================
  {
    id: 'shangao',
    catalogNumber: 'SHJ-PW01',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Shangao — Fiery Cursing Swine',
    nameZh: '山膏',
    pinyin: 'Shāngāo',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次六经 · 苦山',
    chapterEn: 'Classic of the Central Mountains, VI',
    coordinates: { x: 0.0, z: -18.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C94432',
    omenOrNature: 'Ember-Red Curmudgeon Piglet Delighted by Reviling',
    summary:
      'A small vermilion-flaming piglet haunting the slopes of Mount Ku—bright as cinnabar fire—famous across the Central Mountains for incessantly hurling sharp insults at passersby.',
    historicalDescription: [
      'Recorded in the Sixth Scroll of the Central Mountains amidst medicinal flora like yellow-thorn (黄棘) and leafless Wu-tiao herbs, Shangao stands out as one of the sharpest personalities in the Shan Hai Jing.',
      'Classical commentators note its lively temper ("赤若丹火，善詈"), turning a modest mountain swine into an enduring literary emblem of fiery tongue and untamed mountain candor.',
    ],
    originalChinese:
      '苦山。有兽焉，名曰山膏，其状如逐，赤若丹火，善詈。',
    englishTranslation:
      'Upon Mount Ku there is a beast named Shangao; shaped like a piglet, it glows as red as cinnabar fire and loves to scold and revile.',
    appearanceOrGeography:
      'Cinnabar-red bristled mountain swine crouched upon scorched basalt with bared tusks and flame-tipped bristles.',
    culturalSignificance:
      'One of the best-loved characterful creatures of the Central Mountains Classic.',
  },
  {
    id: 'mount-taihua',
    catalogNumber: 'SHJ-PW02',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Mount Taihua & Fei-Yi Serpent',
    nameZh: '太华之山',
    pinyin: 'Tàihuá zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西山经 · 太华之山',
    chapterEn: 'Classic of the Western Mountains, I',
    coordinates: { x: -22.0, z: -6.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#7A8F99',
    omenOrNature: 'Sheer Four-Sided Western Marchmount & Drought Serpent',
    summary:
      'China’s famed sheer four-walled Western Marchmount rising five thousand fathoms as though hewn by a blade—uninhabited by ordinary birds or beasts save the six-footed, four-winged Fei-Yi drought serpent.',
    historicalDescription: [
      'Celebrated as the Grand Western Peak (西岳华山) right near the opening of the Western Mountains Classic, Mount Taihua is described with unforgettable architectural precision: "削成而四方，其高五千仞，其广十里".',
      'Around its precipitous granite cliffs coils the six-footed, four-winged Fei-Yi serpent (肥遗), whose appearance foretells great drought across the realm.',
    ],
    originalChinese:
      '太华之山，削成而四方，其高五千仞，其广十里，鸟兽莫居。有蛇焉，名曰肥遗，六足四翼，见则天下大旱。',
    englishTranslation:
      'Mount Taihua is cliff-hewn and four-sided, five thousand ren high and ten li across, uninhabited by birds or beasts. There is a serpent there named Fei-Yi with six feet and four wings; wherever seen, great drought falls upon the world.',
    appearanceOrGeography:
      'Sheer vertical four-sided granite monolith crowned by cloud pines and the coiling six-footed, four-winged Fei-Yi serpent.',
    culturalSignificance:
      'Classical geographical locus of Mount Hua (Huashan), foremost Sacred Peak of the West.',
  },
  {
    id: 'toulou',
    catalogNumber: 'SHJ-PW03',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Toulou — Four-Horned Devourer of Kunlun',
    nameZh: '土蝼',
    pinyin: 'Tǔlóu',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 昆仑之丘',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -34.0, z: -26.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#B88346',
    omenOrNature: 'Four-Horned Predator Sheep of Kunlun’s Outer Slopes',
    summary:
      'A predatory ram roaming the rocky northwestern rim of Mount Kunlun, crowned with four sweeping bronze horns and feared for devouring unwary travelers.',
    historicalDescription: [
      'Guarding the wild approaches to the Sovereign’s Lower Capital alongside the hornet-bird Qinyuan and tiger-bodied Luwu, the Toulou turns the gentle form of a mountain sheep into a formidable predator.',
      'Guo Pu and later illustrators portrayed its four spreading horns as twin pairs arching backward and forward above stone crags.',
    ],
    originalChinese:
      '昆仑之丘……有兽焉，其状如羊而四角，名曰土蝼，是食人。',
    englishTranslation:
      'Upon the Mound of Kunlun there is a beast shaped like a sheep with four horns, named Toulou; it devours human beings.',
    appearanceOrGeography:
      'Obsidian-fleeced mountain ram crowned with four sweeping ivory-and-bronze horns atop western scree.',
    culturalSignificance:
      'Famous four-horned sentinel beast of the Kunlun myth cycle.',
  },
  {
    id: 'tianma',
    catalogNumber: 'SHJ-PW04',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Tianma — Winged Celestial Hound-Steed',
    nameZh: '天马',
    pinyin: 'Tiānmǎ',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次三经 · 马成之山',
    chapterEn: 'Classic of the Northern Mountains, III',
    coordinates: { x: -16.0, z: -20.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#E8E3D8',
    omenOrNature: 'Soaring Black-Headed White Dog-Steed of Mount Macheng',
    summary:
      'A swift snow-white steed with the jet-black head of a hound perched atop patterned crags on Mount Macheng, unfurling feathered wings to soar straight into the clouds at the sight of mortals.',
    historicalDescription: [
      'Before later Han dynasties used the name Tianma for Fergana warhorses, the Northern Mountains Classic described an older sky-striding spirit: white-bodied like a swift hound yet crowned with a black head and flight wings.',
      'Its self-calling cry ("其鸣自訆") echoes across the northern mineral peaks alongside the auspicious Juju bird.',
    ],
    originalChinese:
      '马成之山，其上多文石，其阴多金玉。有兽焉，其状如白犬而黑头，见人则飞，其名曰天马，其鸣自訆。',
    englishTranslation:
      'Upon Mount Macheng are patterned stones on the heights and gold and jade on its shaded slope. There is a beast shaped like a white hound with a black head that flies upon seeing people, called Tianma; its cry calls its own name.',
    appearanceOrGeography:
      'Snow-white canine-limbed sky steed with obsidian hound head and gold-edged flight wings poised for ascent.',
    culturalSignificance:
      'Canonical Shan Hai Jing origin of the "Heavenly Horse" (Tianma) motif in Chinese iconography.',
  },
  {
    id: 'mount-kuaiji',
    catalogNumber: 'SHJ-PW05',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Mount Kuaiji — Yu the Great’s Assembly Peak',
    nameZh: '会稽之山',
    pinyin: 'Kuàijī zhī Shān',
    category: 'location',
    realm: 'east',
    chapterZh: '南次二经 · 会稽之山 · 海内东经',
    chapterEn: 'Classic of the Southern Mountains, II & Within the Seas, East',
    coordinates: { x: 30.0, z: 24.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#3C8574',
    omenOrNature: 'Four-Cornered Eastern Marchmount & Assembly Altar of Yu',
    summary:
      'The famed four-sided mountain rising near the southeastern coast rich in gold, jade, and whetstones—revered as the final assembly peak and resting ground of Yu the Great after taming the floods.',
    historicalDescription: [
      'Both the Southern Mountains Classic ("会稽之山，四方，其上多金玉，其下多砆石") and the Classic Within the Seas East ("大禹葬焉") preserve Mount Kuaiji as a hinge linking mythical cosmography to historical memory in Yue.',
      'The Shao River springs from its stone terraces, winding toward coastal lagoons beside stone memorial steles.',
    ],
    originalChinese:
      '又东五百里，曰会稽之山，四方，其上多金玉，其下多砆石。勺水出焉，而南流注于湨。',
    englishTranslation:
      'Five hundred li farther east rises Mount Kuaiji, four-sided, abounding in gold and jade on its heights and fine stone below; the Shao River issues from it and flows south into the Ju.',
    appearanceOrGeography:
      'Four-sided jade-veined terraced mountain crowned by a bronze ding-tripod altar and ritual memorial stele.',
    culturalSignificance:
      'Historic sacred mountain of Yu the Great’s covenant assembly and mausoleum tradition.',
  },

  // ================= OUTER ARCHIPELAGOS & CELEBRATED OVERSEAS MARVELS =================
  {
    id: 'mount-dongting',
    catalogNumber: 'SHJ-PW06',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Mount Dongting — Sanctuary of the Xiang Rivers',
    nameZh: '洞庭之山',
    pinyin: 'Dòngtíng zhī Shān',
    category: 'location',
    realm: 'south',
    chapterZh: '中次十二经 · 洞庭之山',
    chapterEn: 'Classic of the Central Mountains, XII',
    coordinates: { x: -18.5, z: 75.5 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#3E8F85',
    omenOrNature: 'Golden-Crested Island Peak Amid Nine Rivers & Gale Storms',
    summary:
      'A mist-ringed mountain rising where the Li, Yuan, Xiao, and Xiang waters converge—crowned in gold above and silver below, whose storm-blown waters serve as home to the Two Daughters of Yao.',
    historicalDescription: [
      'Standing at the climax of the Central Mountains Classic ("中次十二经 · 洞庭之山"), Mount Dongting anchors the poetic Chu-region landscape immortalized in Qu Yuan’s Nine Songs.',
      'Whenever the goddesses of the rivers emerge from its lakeside pavilions, rushing winds and sudden squalls ripple across the southern bays.',
    ],
    originalChinese:
      '洞庭之山。其上多黄金，其下多银铁，其木多柤梨橘櫾……帝之二女居之，是常游于江渊。澧沅之风，交潇湘之渊，是在九江之间，出入必以飘风暴雨。',
    englishTranslation:
      'Mount Dongting abounds in yellow gold on its heights and silver and iron below, with hawthorn, pear, tangerine, and pomelo trees... The Two Daughters of the Sovereign dwell there and roam the river abysses where winds of the Li and Yuan mingle with the Xiao and Xiang; their comings and goings always bring whirlwinds and driving rain.',
    appearanceOrGeography:
      'Jade-gold misted island summit topped by a lakeside waterside pavilion and golden citrus blossoms.',
    culturalSignificance:
      'Bridge between Shan Hai Jing sacred geography and the Nine Songs (九歌) poetic canon.',
  },
  {
    id: 'xiang-goddesses',
    catalogNumber: 'SHJ-PW07',
    packId: 'primordial-wonders',
    placementMode: 'nested',
    parentHubId: 'mount-dongting',
    nameEn: 'Xiang Goddesses — Two Daughters of the Sovereign',
    nameZh: '帝之二女',
    pinyin: 'Dì zhī Èrnǚ',
    category: 'creature',
    realm: 'south',
    chapterZh: '中次十二经 · 洞庭之山',
    chapterEn: 'Classic of the Central Mountains, XII',
    coordinates: { x: -15.4, z: 68.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#5BB6AA',
    omenOrNature: 'Twin River Goddesses Summoning Whirlwinds & Rain',
    summary:
      'Ehuang and Nüying, the Twin Daughters of Sovereign Yao enshrined upon Mount Dongting, gliding together across the Nine Rivers on drifting clouds while gales and rainstorms herald their passage.',
    historicalDescription: [
      'Identified by Han commentators with the Xiang River goddesses Xiangjun and Xiangfuren, the "Two Daughters of the Sovereign" represent the earliest canonical water-deity myth of south-central China.',
      'Beside Mount Dongting’s emerald cliffs, twin silk-robed figures stand poised above curling storm-wave pedestals.',
    ],
    originalChinese:
      '帝之二女居之，是常游于江渊。澧沅之风，交潇湘之渊，是在九江之间，出入必以飘风暴雨。',
    englishTranslation:
      'The Two Daughters of the Sovereign dwell there, continually roaming the river abysses amid the winds of the Li and Yuan where the Xiao and Xiang meet; whenever they go forth or return, whirlwinds and rainstorms attend them.',
    appearanceOrGeography:
      'Twin jade-and-celadon silk-robed river goddesses floating over bronze wave crests with swirling cloud ribbons.',
    culturalSignificance:
      'Celebrated origin legend of the Xiang Goddesses (湘君 · 湘夫人) and speckled-bamboo lore.',
  },
  {
    id: 'migu',
    catalogNumber: 'SHJ-PW08',
    packId: 'primordial-wonders',
    placementMode: 'nested',
    parentHubId: 'mount-zhaoyao',
    nameEn: 'Migu — Luminous Wayfinding Tree',
    nameZh: '迷穀',
    pinyin: 'Mígǔ',
    category: 'location',
    realm: 'south',
    chapterZh: '南山经 · 招摇之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: -21.7, z: 28.02 },
    monumentStyle: 'fusang_tree',
    accentHex: '#F2B84B',
    omenOrNature: 'Four-Directional Shining Mulberry That Prevents Getting Lost',
    summary:
      'The sacred black-veined paper-mulberry of Mount Zhaoyao—whose radiant blossoms illuminate all four compass quarters ("其华四照") and guide any traveler who wears a sprig.',
    historicalDescription: [
      'Appearing in the very first mountain entry of the entire Shan Hai Jing beside the Zhuyu herb and Xingxing ape on Mount Zhaoyao, Migu serves as the traveler’s guiding talisman.',
      'Its luminous blossoms shine evenly north, south, east, and west ("佩之不迷"), embodying the cartographic spirit of the atlas itself.',
    ],
    originalChinese:
      '招摇之山……有木焉，其状如谷而黑理，其华四照，其名曰迷谷，佩之不迷。',
    englishTranslation:
      'Upon Mount Zhaoyao there is a tree shaped like a paper-mulberry with black grain whose blossoms shine in all four directions; named Migu, wearing it prevents losing one’s way.',
    appearanceOrGeography:
      'Dark-barked sacred tree bearing four cardinal golden lantern blossoms shining into mist.',
    culturalSignificance:
      'Iconic wayfinding tree from the opening chapter of the entire Shan Hai Jing.',
  },
  {
    id: 'manman',
    catalogNumber: 'SHJ-PW09',
    packId: 'primordial-wonders',
    placementMode: 'nested',
    parentHubId: 'mount-chongwu',
    nameEn: 'Manman — One-Winged Paired Flood Duck',
    nameZh: '蛮蛮',
    pinyin: 'Mánmán',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 崇吾之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -118.0, z: -22.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#4E82B4',
    omenOrNature: 'Symbiotic Single-Winged Duck Flying Only in Wedded Pairs',
    summary:
      'A slate-and-azure waterfowl of Mount Chongwu possessing only a single eye and a single wing each—unable to rise alone, yet soaring high over western valleys whenever two lock wing-to-wing as one.',
    historicalDescription: [
      'Sister counterpart to the eastern Biyi birds, the Manman of Mount Chongwu is described in the Western Classic as duck-like in silhouette ("其状如凫，而一翼一目，相得乃飞").',
      'Though their united flight foretells rising floodwaters, poets adopted them alongside Biyi as a symbol of inseparable partnership.',
    ],
    originalChinese:
      '崇吾之山……有鸟焉，其状如凫，而一翼一目，相得乃飞，名曰蛮蛮，见则天下大水。',
    englishTranslation:
      'Upon Mount Chongwu there is a bird shaped like a wild duck with one wing and one eye that must join a mate before it can fly; named Manman, its appearance heralds great floods.',
    appearanceOrGeography:
      'Pair of emerald-and-indigo ducks conjoined side-by-side in flight, each displaying a single outer wing and single golden eye.',
    culturalSignificance:
      'Classic western counterpart to the Biyi lovebirds (比翼鸟).',
  },
  {
    id: 'zuochi',
    catalogNumber: 'SHJ-PW10',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Zuochi — Chisel-Tooth Giant of Shouhua',
    nameZh: '凿齿',
    pinyin: 'Záo Chǐ',
    category: 'creature',
    realm: 'south',
    chapterZh: '海外南经 · 大荒南经',
    chapterEn: 'Classic of Regions Beyond the Seas, South',
    coordinates: { x: 18.0, z: 90.0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#B6633D',
    omenOrNature: 'Tusk-Fanged Warrior Giant Slain by Archer Houyi',
    summary:
      'A towering tusk-jawed warrior wielding a heavy bronze shield across the Wilds of Shouhua, whose great upper tooth curved downward like a mason’s chisel before falling to Houyi’s bow.',
    historicalDescription: [
      'Standing just west of the Three-Headed Country in the Overseas South Classic ("三首国一日在凿齿东"), Zuochi ranks among the foremost adversaries defeated by the celestial archer Houyi.',
      'Classical sources depict him either bearing a war-shield ("凿齿持盾") or spear in fierce duel against heaven’s envoy.',
    ],
    originalChinese:
      '羿与凿齿战于寿华之野，羿射杀之。在昆仑虚东。羿持弓矢，凿齿持盾。',
    englishTranslation:
      'Houyi fought Zuochi upon the Wilds of Shouhua and slew him with an arrow; east of the Kunlun ruins, Houyi bore bow and arrows while Zuochi bore a shield.',
    appearanceOrGeography:
      'Armored warrior giant with protruding ivory chisel-tusks grasping a heavy bronze war shield and spear.',
    culturalSignificance:
      'Canonical opponent in the Great Archer Houyi’s six-monster pacification cycle.',
  },
  {
    id: 'zhou-rao',
    catalogNumber: 'SHJ-PW11',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Zhou-Rao — Noble Three-Foot Pygmy Country',
    nameZh: '周饶国',
    pinyin: 'Zhōuráo Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经 · 大荒南经',
    chapterEn: 'Classic of Regions Beyond the Seas, South',
    coordinates: { x: 52.0, z: 94.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#D1A04D',
    omenOrNature: 'Three-Footed Crowned & Girdled Citizens of Jiaorao',
    summary:
      'An orderly diminutive southern kingdom east of the Three-Headed Folk—also called Jiaoyao—where citizens measuring barely three spans walk in full court caps, ceremonial sashes, and miniature pavilions.',
    historicalDescription: [
      'Famous for its refined dignity despite tiny stature ("其为人短小，冠带"), Zhou-Rao / Jiaoyao is cited in both the Overseas South Classic and the Great Wilderness South Classic ("焦侥之国，几姓，嘉谷是食").',
      'Guo Pu remarked that though their height reached only three chi, they dwelt safely in caves and halls wearing full ceremonial attire.',
    ],
    originalChinese:
      '周饶国在其东，其为人短小，冠带。一曰焦侥国在三首东。',
    englishTranslation:
      'The Zhou-Rao Country lies east of it; its people are diminutive in stature yet wear ceremonial caps and sashes. Another account calls it the Jiaoyao Country, lying east of the Three-Headed Country.',
    appearanceOrGeography:
      'Delicate miniature courtyard pavilion attended by three-foot crowned and jade-sashed elders bearing golden grain.',
    culturalSignificance:
      'Most celebrated diminutive nation in classical Chinese geographical literature.',
  },
  {
    id: 'bingfeng',
    catalogNumber: 'SHJ-PW12',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Bingfeng — Twin-Headed Black Swine',
    nameZh: '并封',
    pinyin: 'Bìngfēng',
    category: 'creature',
    realm: 'west',
    chapterZh: '海外西经',
    chapterEn: 'Classic of Regions Beyond the Seas, West',
    coordinates: { x: -70.0, z: 14.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#353B45',
    omenOrNature: 'Symmetrical Ebony Boar Bearing Heads Fore and Aft',
    summary:
      'A sleek obsidian-black swine striding east of Shaman Xian’s sacred peak, symmetrically crowned with snarling boar heads at both front and tail ends.',
    historicalDescription: [
      'Positioned precisely east of the Seven Shamans of Shaman Xian ("并封在巫咸东"), Bingfeng belongs to the strange symmetrical prodigies of the Overseas West Classic.',
      'Ming-Qing woodblock illustrations paired Bingfeng with the northern Pingpeng (屏蓬) double-headed swine.',
    ],
    originalChinese:
      '并封在巫咸东，其状如彘，前后皆有首，黑。',
    englishTranslation:
      'Bingfeng lies east of Shaman Xian; shaped like a swine, it has a head at both front and rear, and is black.',
    appearanceOrGeography:
      'Pitch-black bristled boar statue sporting symmetrical tusked swine heads emerging from both ends of its arched spine.',
    culturalSignificance:
      'Archetypal Janus-headed creature of the Overseas Classics.',
  },
  {
    id: 'zhangfu-country',
    catalogNumber: 'SHJ-PW13',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Country of Husbands — Sword-Girdled Gentlemen',
    nameZh: '丈夫国',
    pinyin: 'Zhàngfu Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海外西经',
    chapterEn: 'Classic of Regions Beyond the Seas, West',
    coordinates: { x: -90.0, z: 42.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#5A738C',
    omenOrNature: 'Western Realm of Robed & Sword-Wearing Gentlemen',
    summary:
      'A solemn western homeland echoing the Country of Women across the sea—populated exclusively by court-robed, capped, and bronze-sword-girdled gentlemen.',
    historicalDescription: [
      'Paired in popular imagination with the Country of Women farther north, the Overseas West Classic records simply: "丈夫国在维鸟北，其为人衣冠带剑".',
      'Guo Pu recorded folk traditions that its inhabitants adopted twin sons from beneath their sleeves, turning a single verse into a mainstay of Ming fiction.',
    ],
    originalChinese:
      '丈夫国在维鸟北，其为人衣冠带剑。',
    englishTranslation:
      'The Country of Husbands lies north of the Wei Birds; its people wear ceremonial robes and caps and carry swords at their belts.',
    appearanceOrGeography:
      'Octagonal western watch-pavilion guarded by capped, long-sleeved gentlemen wearing slung jade-hilted bronze swords.',
    culturalSignificance:
      'Classical symmetrical foil to the Country of Women (女子国) and inspiration for Flowers in the Mirror.',
  },
  {
    id: 'changgu-country',
    catalogNumber: 'SHJ-PW14',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Long-Legged Country — Cloud-Striding Fishers',
    nameZh: '长股国',
    pinyin: 'Chánggǔ Guó',
    category: 'location',
    realm: 'west',
    chapterZh: '海外西经',
    chapterEn: 'Classic of Regions Beyond the Seas, West',
    coordinates: { x: -112.0, z: 2.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#638C7D',
    omenOrNature: 'Unbound-Haired Giants With Towering Shins',
    summary:
      'Also named the Country of Long Legs (长脚国), where unbound-haired marsh walkers wade effortlessly through deep western surf upon stilt-tall shins—paired in legend with the Long-Armed Folk.',
    historicalDescription: [
      'Located along the far western edge of the Overseas West Classic ("长股之国在雒棠北，被发。一曰长脚"), these towering-limbed people exemplify the mutual-aid parables of later encyclopedias.',
      'Legends describe Long-Legged islanders carrying Long-Armed companions on their shoulders so both could harvest deep-sea fish together.',
    ],
    originalChinese:
      '长股之国在雒棠北，被发。一曰长脚。',
    englishTranslation:
      'The Long-Legged Country lies north of Luotang; its people wear their hair unbound. Another account calls them the Long-Feet People.',
    appearanceOrGeography:
      'Stepped coastal stone terrace supporting an elongated, unbound-haired giant wading gracefully on towering legs.',
    culturalSignificance:
      'Renowned folklore partner to the Long-Armed Country illustrating mutual cooperation.',
  },
  {
    id: 'shenmu-country',
    catalogNumber: 'SHJ-PW15',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Deep-Eyed Country — Hand-Raised Seers',
    nameZh: '深目国',
    pinyin: 'Shēnmù Guó',
    category: 'location',
    realm: 'north',
    chapterZh: '海外北经 · 大荒北经',
    chapterEn: 'Classic of Regions Beyond the Seas, North',
    coordinates: { x: -26.0, z: -112.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#59789E',
    omenOrNature: 'Single-Eye-Bearing Fishers Lifting One Arm Skyward',
    summary:
      'A northern coastal nation standing east of Gonggong’s Terrace—whose inhabitants bear a single deep, piercing eye upon the palm of an uplifted hand or sunken brow while harvesting silver fish.',
    historicalDescription: [
      'Both the Overseas North Classic ("深目国在其东，为人深目，举一手，一曰在共工台东") and the Great Wilderness North Classic ("有人方食鱼，名曰深目民之国") highlight their unmistakable raised-hand gesture.',
      'Raised atop frosty basalt terraces west of the Hollow-Bellied Country, their raised-hand silhouette stands out sharply against northern snows.',
    ],
    originalChinese:
      '深目国在其东，为人深目，举一手，一曰在共工台东。',
    englishTranslation:
      'The Deep-Eyed Country lies east of it; its people are deep-eyed and keep one hand lifted high. Another account places it east of Gonggong’s Terrace.',
    appearanceOrGeography:
      'Frost-carved northern shrine housing a guardian figure holding one open palm bearing a glowing amber eye skyward.',
    culturalSignificance:
      'Unmistakable northern overseas folk prized in classical woodblock bestiaries.',
  },
  {
    id: 'emperor-yao',
    catalogNumber: 'SHJ-PW16',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Emperor Yao — Sovereign of the Four-Sided Terraces',
    nameZh: '帝尧',
    pinyin: 'Dì Yáo',
    category: 'creature',
    realm: 'north',
    chapterZh: '海外北经 · 帝尧台 · 海外南经 · 狄山',
    chapterEn: 'Classic of Regions Beyond the Seas, North & South',
    coordinates: { x: 26.0, z: -94.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#D8A848',
    omenOrNature: 'Virtuous Sage Sovereign of the Four-Cornered Astronomical Terraces',
    summary:
      'Sovereign Yao—foremost of the Five Sage Emperors who commissioned Xihe and Changxi to order the calendar and dispatched Houyi against calamities—honored atop twin four-sided astronomical terraces northeast of Kunlun.',
    historicalDescription: [
      'The Shan Hai Jing preserves Emperor Yao both in his resting valley beneath Red-Tree pines and at his twin square astronomical terraces ("帝尧台、帝喾台、帝丹朱台、帝舜台，各二台，台四方，在昆仑东北").',
      'Crowned in solar-jade regalia with an ivory sighting gnomon, he embodies cosmic harmony between heaven’s calendar and the northern plains.',
    ],
    originalChinese:
      '帝尧台、帝喾台、帝丹朱台、帝舜台，各二台，台四方，在昆仑东北。',
    englishTranslation:
      'Emperor Yao’s Terrace, Emperor Ku’s Terrace, Prince Danzhu’s Terrace, and Emperor Shun’s Terrace each comprise two four-sided platforms, situated northeast of Kunlun.',
    appearanceOrGeography:
      'Square-stepped imperial astronomical terrace supporting Sovereign Yao crowned with jade tassels and a celestial sighting rod.',
    culturalSignificance:
      'Pillar of China’s Five Sage Emperors tradition and calendar-founding mythology.',
  },
  {
    id: 'qiangliang',
    catalogNumber: 'SHJ-PW17',
    packId: 'primordial-wonders',
    placementMode: 'nested',
    parentHubId: 'mount-beiji-tiangui',
    nameEn: 'Qiangliang — Tiger-Headed Storm Deity',
    nameZh: '彊良',
    pinyin: 'Qiángliáng',
    category: 'creature',
    realm: 'north',
    chapterZh: '大荒北经 · 北极天柜',
    chapterEn: 'Classic of the Great Wilderness, North',
    coordinates: { x: 39.4, z: -106.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C47739',
    omenOrNature: 'Four-Hooved Tiger-Headed Thunder God Grasping Live Serpents',
    summary:
      'A fearsome weather god dwelling alongside the nine-headed Jiufeng on North Pole Heaven Pillar—tiger-headed and human-bodied, standing on four iron hooves with long elbows while gripping writhing serpents in teeth and fists.',
    historicalDescription: [
      'Paired with Jiufeng atop the polar pivot where the northern sea pours downward ("大荒之中，有山名曰北极天柜... 又有神衔蛇操蛇，其状虎首人身，四蹏长肘，名曰彊良"), Qiangliang became a central figure in late Bronze Age guardian iconography.',
      'His serpent-grasping pose echoes the ancient shamanic snake-taming emblems seen across Rushou, Zhurong, and Yuqiang.',
    ],
    originalChinese:
      '大荒之中，有山名曰北极天柜，海水北注焉……又有神衔蛇操蛇，其状虎首人身，四蹏长肘，名曰彊良。',
    englishTranslation:
      'Within the Great Wilderness stands a mountain named North Pole Heaven Pillar into which the sea waters pour north... There is also a deity gripping serpents in mouth and hands, tiger-headed with human torso, four hooves, and long elbows, named Qiangliang.',
    appearanceOrGeography:
      'Striped tiger-headed storm god atop polar basalt, clutching crimson-and-jade serpents in both hands and jaws.',
    culturalSignificance:
      'Major deity of the northern polar pillar paired with Nine-Headed Phoenix Jiufeng.',
  },
  {
    id: 'xuanniao',
    catalogNumber: 'SHJ-PW18',
    packId: 'primordial-wonders',
    placementMode: 'nested',
    parentHubId: 'mount-youdu',
    nameEn: 'Xuanniao — Primordial Black Bird of Youdu',
    nameZh: '玄鸟',
    pinyin: 'Xuánniǎo',
    category: 'creature',
    realm: 'north',
    chapterZh: '海内经 · 幽都之山 · 大荒东经',
    chapterEn: 'Classic Within the Seas & Great Wilderness, East',
    coordinates: { x: -4.3, z: -93.98 },
    monumentStyle: 'avian_spirit',
    accentHex: '#2C3446',
    omenOrNature: 'Obsidian Totemic Swallow-Phoenix of the Shang Ancestry',
    summary:
      'The lustrous obsidian-feathered spirit bird brooding above the dark peaks of Mount Youdu at the source of the Black Water—celebrated in early songs as the celestial herald whose egg gave rise to the Shang.',
    historicalDescription: [
      'The closing scroll of the Classic Within the Seas lists the dark wonders crowning Mount Youdu: "北海之内，有山，名曰幽都之山，黑水出焉。其上有玄鸟、玄蛇、玄豹、玄虎".',
      'Fused with the Book of Songs ("天命玄鸟，降而生商"), the Xuanniao stands as one of China’s oldest royal avian totems.',
    ],
    originalChinese:
      '北海之内，有山，名曰幽都之山，黑水出焉。其上有玄鸟、玄蛇、玄豹、玄虎、玄狐蓬尾。',
    englishTranslation:
      'Within the Northern Sea rises a mountain named Mount Youdu, from which the Black Water issues. Upon it dwell the Black Bird (Xuanniao), black serpents, black leopards, black tigers, and bushy-tailed black foxes.',
    appearanceOrGeography:
      'Glossy obsidian-and-gold crested swallow-phoenix spreading wide swept-back wings atop dark polar slate.',
    culturalSignificance:
      'Revered ancestral bird-totem of the Shang dynasty bridging Shan Hai Jing and Shang hymns.',
  },
  {
    id: 'shuhai',
    catalogNumber: 'SHJ-PW19',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Shuhai — Great Cosmic Pacer of Five Hundred Million Steps',
    nameZh: '竖亥',
    pinyin: 'Shùhài',
    category: 'creature',
    realm: 'east',
    chapterZh: '海外东经',
    chapterEn: 'Classic of Regions Beyond the Seas, East',
    coordinates: { x: 108.0, z: 50.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#4C9383',
    omenOrNature: 'Imperial Geographer Measuring From East Pole to West Pole',
    summary:
      'A tireless giant surveyor dispatched by the Supreme Sovereign (or Yu the Great) to pace the entire habitable world from the Eastern Pole to the Western Pole—counting 500,000,109,800 strides with bamboo tally rods in his right hand.',
    historicalDescription: [
      'Standing just south of the Black-Teeth Country in the Overseas East Classic ("在竖亥北"), Shuhai embodies humanity’s boldest ancient attempt to quantify cosmic breadth.',
      'Always sculpted grasping tally counting-rods (算) in his right hand while his left arm points north toward the Hill of Qingqiu ("右手把筭，左手指青丘北"), he marks the cartographic heart of East-Pole lore.',
    ],
    originalChinese:
      '帝命竖亥步，自东极至于西极，五亿十选九千八百步。竖亥右手把筭，左手指青丘北。一曰禹令竖亥。',
    englishTranslation:
      'The Sovereign commanded Shuhai to pace the world from the Eastern Pole to the Western Pole: five hundred million, one hundred thousand, nine thousand, eight hundred paces. Shuhai holds tally rods in his right hand and points north of Qingqiu with his left. Another account says Yu gave him the command.',
    appearanceOrGeography:
      'Striding bronze-robed giant surveyor holding a sheaf of golden tally rods in his right hand while pointing north toward Qingqiu.',
    culturalSignificance:
      'Supreme emblem of ancient Chinese geodesy and Yu’s cosmic land survey.',
  },
  {
    id: 'qingqiu-country',
    catalogNumber: 'SHJ-PW20',
    packId: 'primordial-wonders',
    placementMode: 'world',
    nameEn: 'Country of Qingqiu — Nine-Tailed Fox Homeland',
    nameZh: '青丘国',
    pinyin: 'Qīngqiū Guó',
    category: 'location',
    realm: 'east',
    chapterZh: '海外东经 · 大荒东经',
    chapterEn: 'Classic of Regions Beyond the Seas, East',
    coordinates: { x: 116.0, z: -8.0 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#4FA07E',
    omenOrNature: 'Silk-Clad Five-Grain Kingdom Where Four-Foot Nine-Tailed Foxes Dwell',
    summary:
      'A prosperous overseas civilization of silk weavers and grain cultivators rising in emerald eastern terraces north of Zhaoyang Valley—famed far and wide as the homeland of four-footed nine-tailed foxes.',
    historicalDescription: [
      'Distinct from the southern mountain Mount Qingqiu, the Overseas East Classic and Great Wilderness East Classic locate the Country of Qingqiu ("青丘国... 其人食五谷，衣丝帛。其狐四足九尾") as a cultivated island realm of virtuous serenity.',
      'Even in later dynasties, "Qingqiu" endured as the poetic classical epithet for the eastern maritime kingdoms.',
    ],
    originalChinese:
      '青丘国在其北，其人食五谷，衣丝帛。其狐四足九尾。一曰在朝阳北。',
    englishTranslation:
      'The Country of Qingqiu lies north of it; its people eat the five grains and wear woven silk, and its foxes have four feet and nine tails. Another account places it north of Zhaoyang Valley.',
    appearanceOrGeography:
      'Emerald-roofed silk-draped eastern pavilion attended by a proud carved white-gold nine-tailed fox sentinel.',
    culturalSignificance:
      'Canonical overseas kingdom pairing settled silk civilization with auspicious fox lore.',
  },

  // ================= FOUR SEAS & INLAND MARVELS (placementMode: 'sea') =================
  {
    id: 'sanzu-gui',
    catalogNumber: 'SHJ-PW21',
    packId: 'primordial-wonders',
    placementMode: 'sea',
    nameEn: 'Three-Footed Tortoise — Sanzu Gui',
    nameZh: '三足龟',
    pinyin: 'Sānzú Guī',
    category: 'creature',
    realm: 'south',
    chapterZh: '中次六经 · 大尧之山 · 狂水',
    chapterEn: 'Classic of the Central Mountains, VI',
    coordinates: { x: -10.0, z: 58.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#4E947A',
    omenOrNature: 'Sacred Hexagonal-Shelled Trio-Limbed Healing Tortoise',
    summary:
      'A sacred river-and-coast tortoise with a carved jade carapace balanced upon three sturdy clawed legs—originally dwelling in the Kuang River and revered for banishing grave illnesses and swellings.',
    historicalDescription: [
      'Related in ancient lore to the three-footed softshell (三足鳖) and Kun’s transformation myths, the Three-Footed Tortoise of Mount Dayao ("其中多三足龟，食者无大疾，可以已肿") represents cosmic tripod stability (三足鼎立).',
      'Gliding through Southern Sea shallows atop foaming wave rings, its three-footed symmetry marks it immediately apart from ordinary turtles.',
    ],
    originalChinese:
      '大尧之山……其阳狂水出焉，西南流注于伊水，其中多三足龟，食者无大疾，可以已肿。',
    englishTranslation:
      'Upon the sunlit slope of Mount Dayao issues the Kuang River flowing southwest into the Yi; within it dwell many Three-Footed Tortoises, which ward off severe maladies and cure swellings when eaten.',
    appearanceOrGeography:
      'Carved jade-bronze tortoise gliding over wave crests on three clearly visible clawed legs.',
    culturalSignificance:
      'Classic cosmic-tripod reptile symbol bridging herbal medicine and Han tomb mythology.',
  },
  {
    id: 'shuyu',
    catalogNumber: 'SHJ-PW22',
    packId: 'primordial-wonders',
    placementMode: 'sea',
    nameEn: 'Shuyu — Four-Headed Crimson Sorrow-Banishing Fish',
    nameZh: '儵鱼',
    pinyin: 'Shūyú',
    category: 'creature',
    realm: 'north',
    chapterZh: '北山经 · 带山 · 彭水',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -30.0, z: -52.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#D1553E',
    omenOrNature: 'Chicken-Fledged, Four-Headed, Six-Footed, Three-Tailed Joy Fish',
    summary:
      'One of the boldest chimeras of the Northern Seas: scarlet-plumaged like a rooster yet sporting four crested heads, six webbed feet, and three fanning tails—singing like a magpie to lift sorrow from the heart.',
    historicalDescription: [
      'Swimming out of the Peng River beside Mount Dai—the same peak home to one-horned Huanshu steeds and five-colored Qiji birds—Shuyu compresses an astonishing anatomy into one compact figure.',
      'Its benevolent blessing ("食之可以已忧") earned it enduring fame as a joyous talisman against melancholy.',
    ],
    originalChinese:
      '带山……彭水出焉，而西流注于芘湖之水，其中多儵鱼，其状如鸡而赤毛，三尾六足四首，其音如鹊，食之可以已忧。',
    englishTranslation:
      'From Mount Dai issues the Peng River flowing west into Lake Pi; within it dwell many Shuyu fish shaped like fowl with red plumage, three tails, six feet, and four heads, crying like magpies, which banish sorrow when eaten.',
    appearanceOrGeography:
      'Vermilion-feathered aquatic chimera bearing four crested heads, six paddling feet, and three splayed tail plumes.',
    culturalSignificance:
      'Celebrated sorrow-banishing prodigy showcasing Shan Hai Jing composite anatomy.',
  },
  {
    id: 'gege-fish',
    catalogNumber: 'SHJ-PW23',
    packId: 'primordial-wonders',
    placementMode: 'sea',
    nameEn: 'Gege Fish — Six-Footed Bird-Tailed Carp',
    nameZh: '鮯鮯之鱼',
    pinyin: 'Gégézhiyú',
    category: 'creature',
    realm: 'east',
    chapterZh: '东山经 · 跂踵之山 · 深泽',
    chapterEn: 'Classic of the Eastern Mountains, II',
    coordinates: { x: 55.0, z: -8.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#DF7A44',
    omenOrNature: 'Golden Carp Striding the Deep Marsh With Six Legs & Avian Tail',
    summary:
      'A crimson-gold carp of the roaring Eastern Shenze Deep Marsh sporting six paddling legs and a splayed bird-feather tail fan, loudly calling out its own doubled syllable "gege" above the breakers.',
    historicalDescription: [
      'Born inside the bubbling forty-li Deep Marsh beyond the eastern Shifting Sands beside giant sea-turtles ("其名曰深泽，其中多蠵龟。有鱼焉，其状如鲤，而六足鸟尾"), the Gege Fish turns China’s auspicious carp into an amphibia-avian wonder.',
      'Its doubled name ("鮯鮯") mimics the resonant croak heard across eastern surf.',
    ],
    originalChinese:
      '跂踵之山……有水焉，广员四十里皆涌，其名曰深泽，其中多蠵龟。有鱼焉，其状如鲤，而六足鸟尾，名曰鮯鮯之鱼，其鳴自訆。',
    englishTranslation:
      'Upon Mount Qizhong is a bubbling marsh forty li around named Deep Marsh, abounding in great sea turtles. There is a fish there shaped like a carp with six feet and a bird’s tail, named the Gege Fish, calling out its own name.',
    appearanceOrGeography:
      'Vermeil-gold scaled carp gliding on six sculpted legs with an unfurled phoenix-like feathered tail fan.',
    culturalSignificance:
      'Iconic eastern carp prodigy of Deep Marsh.',
  },
  {
    id: 'shuima',
    catalogNumber: 'SHJ-PW24',
    packId: 'primordial-wonders',
    placementMode: 'sea',
    nameEn: 'Shuima — Striped-Limbed Water Horse',
    nameZh: '水马',
    pinyin: 'Shuǐmǎ',
    category: 'creature',
    realm: 'west',
    chapterZh: '北山经 · 求如之山 · 滑水',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: -58.5, z: -24.5 },
    monumentStyle: 'guardian_beast',
    accentHex: '#467FA8',
    omenOrNature: 'Tiger-Striped Forelimbed & Ox-Tailed Sea Courser',
    summary:
      'A spirited aquatic stallion surging through western channels with bronze-barred forelimbs like a tiger’s and a tufted ox-tail, whinnying in sharp humanlike calls ("其音如呼") above white foam.',
    historicalDescription: [
      'Inhabiting the Hua River alongside smooth crimson-backed eels on Mount Qiuru ("其中多水马，其状如马，文臂牛尾，其音如呼"), the Shuima preserves an archaic river-horse archetype before hippopotamus or sea-unicorn traditions arrived.',
      'Sculpted cresting over curling Western Sea wave rings, its striped forelegs and sweeping ox-tail cut a crisp silhouette against obsidian waters.',
    ],
    originalChinese:
      '求如之山……滑水出焉，而西流注于诸毗之水……其中多水马，其状如马，文臂牛尾，其音如呼。',
    englishTranslation:
      'From Mount Qiuru issues the Hua River flowing west into the Zhupi River... Within it dwell many Water Horses shaped like horses with patterned forelimbs and ox tails, whose cry sounds like a human call.',
    appearanceOrGeography:
      'Sea-jade stallion lunging from coiled waves with gold-banded tiger forelegs and a sweeping tufted ox tail.',
    culturalSignificance:
      'Celebrated archaic "Water Horse" (水马) legend of the Northern-Western frontier.',
  },
];
