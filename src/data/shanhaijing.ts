import type { RealmMetadata, ShanHaiEntity } from '../types/atlas';
import { getRealmCameraPreset } from '../world/terrainMath';

export const REALM_METADATA: readonly RealmMetadata[] = [
  {
    id: 'west',
    nameEn: 'West Mountains',
    nameZh: '西山经 · 大荒西经',
    directionLabel: 'West · Metal & Autumn',
    classicTitle: 'Classic of the Western Mountains & Great Wilderness',
    description:
      'High jade plateaus and cloud-piercing peaks anchored by Mount Kunlun, the broken pillar of Mount Buzhou, and the realm of Xiwangmu.',
    camera: getRealmCameraPreset('west'),
  },
  {
    id: 'south',
    nameEn: 'South Mountains',
    nameZh: '南山经 · 海外南经',
    directionLabel: 'South · Fire & Summer',
    classicTitle: 'Classic of the Southern Mountains & Overseas South',
    description:
      'Verdant malachite hills rich in cinnabar and jade, home to the Five-Colored Phoenix, Nine-Tailed Fox, Zhurong, and the coastal Land of Feathered Folk.',
    camera: getRealmCameraPreset('south'),
  },
  {
    id: 'east',
    nameEn: 'East Sea & Peaks',
    nameZh: '东山经 · 海外东经',
    directionLabel: 'East · Wood & Spring',
    classicTitle: 'Classic of the Eastern Mountains & Seas',
    description:
      'Misty archipelagos rising beyond the Eastern Sea, where the ten suns ascend from the Fusang mulberry tree and immortals dwell on Penglai and in the Country of Gentlemen.',
    camera: getRealmCameraPreset('east'),
  },
  {
    id: 'north',
    nameEn: 'North Wilderness',
    nameZh: '北山经 · 海外北经',
    directionLabel: 'North · Water & Winter',
    classicTitle: 'Classic of the Northern Mountains & Wilderness',
    description:
      'Stark azurite crags and twilight valleys around Mount Zhong, stretching beyond the Northern Sea to Zhulong, the nine-headed Xiangliu, and dark Mount Youdu.',
    camera: getRealmCameraPreset('north'),
  },
  {
    id: 'central',
    nameEn: 'Central Realm',
    nameZh: '中山经',
    directionLabel: 'Center · Earth & Pivot',
    classicTitle: 'Classic of the Central Mountains',
    description:
      'The ritual axis of ancient bronze-age cosmology anchored by Mount Taishi, sacred peach groves, omen birds of flame, and primeval water serpents.',
    camera: getRealmCameraPreset('central'),
  },
];

type RawCoreEntity = Omit<ShanHaiEntity, 'packId' | 'placementMode'> &
  Partial<Pick<ShanHaiEntity, 'placementMode'>>;

const RAW_CORE_ENTITIES: readonly RawCoreEntity[] = [
  // ================= WEST MOUNTAINS & GREAT WILDERNESS WEST (8) =================
  {
    id: 'mount-kunlun',
    catalogNumber: 'SHJ-W01',
    nameEn: 'Mount Kunlun',
    nameZh: '昆仑之丘',
    pinyin: 'Kūnlún zhī Qiū',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -30, z: -3 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#C59A45',
    omenOrNature: 'Earthly Capital of the Supreme Emperor',
    summary:
      'The cosmic pillar of western mythology, an eight-hundred-li terraced mountain serving as the terrestrial palace of Di.',
    historicalDescription: [
      'In early Chinese cosmology compiled between the Warring States and Han dynasties, Mount Kunlun stands as the axis mundi linking heaven and earth. Rising ten thousand ren above the western plains, its summit holds nine gates watched by the divine beast Kaiming and nourished by the Yellow, Red, Weak, and Black Rivers.',
      'Later Daoist geography fused the archaic Kunlun of the Shan Hai Jing with the western paradise of immortality. Pilgrims and emperors alike revered its jade terraces, grain stalks forty feet tall, and tree of life whose fruit conferred longevity upon those who reached its cloud-ringed cliffs.',
    ],
    originalChinese:
      '西南四百里，曰昆仑之丘，是实惟帝之下都，神陆吾司之。其神状虎身而九尾，人面而虎爪；是神也，司天之九部及帝之囿时。',
    englishTranslation:
      'Four hundred li to the southwest lies the Mound of Kunlun. In truth, this is the terrestrial capital of the Supreme Emperor, governed by the spirit Luwu. This deity has the body of a tiger with nine tails, a human face, and tiger claws; he oversees the nine celestial departments and the seasons of the Emperor’s gardens.',
    appearanceOrGeography:
      'Terraced jade massif encircled by four sacred rivers, nine celestial gates, and golden cloud pavilions.',
    culturalSignificance:
      'Primary cosmological center of ancient Chinese myth and ancestral homeland of immortal lore.',
    illustrationPath: '/src/assets/images/shanhai_kunlun_1796191534879.jpg',
    illustrationCaption:
      'Plate I — Mount Kunlun in mineral malachite and azurite pigment on aged silk.',
  },
  {
    id: 'xiwangmu',
    catalogNumber: 'SHJ-W02',
    nameEn: 'Xiwangmu',
    nameZh: '西王母',
    pinyin: 'Xīwángmǔ',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 玉山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -25, z: -13.5 },
    monumentStyle: 'serpent_deity',
    accentHex: '#9A6C3A',
    omenOrNature: 'Sovereign of Epidemics & Celestial Punishments',
    summary:
      'The archaic Queen Mother of the West dwelling in Jade Mountain, bearing tiger fangs, a leopard tail, and a jade headdress.',
    historicalDescription: [
      'Before she evolved into the serene Daoist empress of the peaches of immortality during the Six Dynasties, the Shan Hai Jing records Xiwangmu in her primordial shamanic form. Seated atop Jade Mountain, she wields dominion over heaven’s five afflictions and pestilences, attended by three azure birds that gather her sustenance.',
      'Scholars view this fiercely wild iconography—leopard tail, whistling roar, tangled hair crowned with a sheng spindle ornament—as evidence of deep bronze-age totem traditions along China’s western frontier.',
    ],
    originalChinese:
      '又西三百五十里，曰玉山，是西王母所居也。西王母其状如人，豹尾虎齿而善啸，蓬发戴胜，是司天之厉及五残。',
    englishTranslation:
      'Three hundred and fifty li farther west stands Jade Mountain, the dwelling of the Queen Mother of the West. In form she resembles a human, yet possesses a leopard’s tail and tiger’s fangs, and excels at whistling roars. With disheveled hair crowned by a jade ornament, she presides over heaven’s plagues and the five fatal punishments.',
    appearanceOrGeography:
      'Human form with leopard tail, tiger teeth, and ritual sheng headdress atop Jade Mountain.',
    culturalSignificance:
      'One of China’s oldest attested female deities, bridging prehistoric totemic spirits and imperial Daoism.',
  },
  {
    id: 'luwu',
    catalogNumber: 'SHJ-W03',
    nameEn: 'Luwu',
    nameZh: '陆吾',
    pinyin: 'Lùwú',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -28, z: 11 },
    monumentStyle: 'guardian_beast',
    accentHex: '#B66F35',
    omenOrNature: 'Steward of the Nine Heavens & Seasonal Order',
    summary:
      'The nine-tailed, tiger-bodied mountain deity entrusted with guarding Mount Kunlun and regulating the turning of the seasons.',
    historicalDescription: [
      'Luwu embodies the ancient Chinese synthesis of feline sovereignty and astronomical stewardship. Stationed directly on the approaches to Kunlun, he commands both the nine divisions of the heavens and the seasonal rhythms of the Supreme Emperor’s sacred parklands.',
      'Traditional commentators such as Guo Pu (276–324 CE) linked Luwu with Jianwu, the mountain spirit of Taishan, noting how territorial mountain guardians frequently merged tiger imagery with human facial features to denote moral intelligence.',
    ],
    originalChinese:
      '神陆吾司之。其神状虎身而九尾，人面而虎爪；是神也，司天之九部及帝之囿时。',
    englishTranslation:
      'The spirit Luwu governs this domain. His form has the body of a tiger with nine tails, a human countenance, and tiger claws; this deity administers the nine regions of heaven and the seasonal times of the Emperor’s gardens.',
    appearanceOrGeography:
      'Feline torso with nine sweeping tails, sculpted human face, and gleaming bronze-clawed paws.',
    culturalSignificance:
      'Protector of cosmic order and custodian of the boundary between mortal geography and heaven.',
  },
  {
    id: 'dijiang',
    catalogNumber: 'SHJ-W04',
    nameEn: 'Di Jiang',
    nameZh: '帝江',
    pinyin: 'Dìjiāng',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 天山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -19, z: 1 },
    monumentStyle: 'serpent_deity',
    accentHex: '#A62B22',
    omenOrNature: 'Faceless Spirit of Primordial Song & Dance',
    summary:
      'A glowing vermilion celestial being of Mount Tian with six feet, four wings, and no facial features, master of music and dance.',
    historicalDescription: [
      'Residing on Mount Tian amid veins of gold and jade, Di Jiang is among the most enigmatic entities in the entire classic. Shaped like a golden-red pouch glowing like cinnabar fire, it possesses neither eyes nor mouth, yet perceives the cosmos through pure harmonic resonance.',
      'Linguists and mythologists have long identified Di Jiang with Hundun, the primordial sovereign of undifferentiated chaos celebrated in the Zhuangzi—a being whose wholeness is expressed through rhythm rather than sensory division.',
    ],
    originalChinese:
      '又西三百五十里，曰天山，多金玉，有青雄黄。有神焉，其状如黄囊，赤如丹火，六足四翼，浑敦无面目，是识歌舞，实惟帝江也。',
    englishTranslation:
      'Three hundred and fifty li farther west rises Mount Tian, abundant in gold, jade, and blue realgar. A spirit dwells there shaped like a yellow pouch, glowing crimson as cinnabar fire, with six feet and four wings. Undifferentiated and without face or eyes, it knows song and dance—this is truly Di Jiang.',
    appearanceOrGeography:
      'Luminous cinnabar-and-gold form with six legs, four outstretched wings, and seamless featureless head.',
    culturalSignificance:
      'Archetype of primordial wholeness (Hundun) and sacred musical harmony in Daoist philosophy.',
  },
  {
    id: 'mount-buzhou',
    catalogNumber: 'SHJ-W05',
    nameEn: 'Mount Buzhou',
    nameZh: '不周之山',
    pinyin: 'Bùzhōu zhī Shān',
    category: 'location',
    realm: 'west',
    chapterZh: '西次三经 · 大荒西经',
    chapterEn: 'Classic of the Great Wilderness: West',
    coordinates: { x: -84.0, z: -30.0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#35546A',
    omenOrNature: 'Shattered Northwestern Pillar of Heaven',
    summary:
      'The incomplete, wind-riven mountain beyond the northwestern wilderness where Gong Gong struck heaven’s pillar, tilting sky and rivers alike.',
    historicalDescription: [
      'Named "Incomplete" (Buzhou), this towering northwestern range marks a permanent scar in Chinese cosmogony. When the water deity Gong Gong clashed with Zhuanxu for cosmic supremacy, he dashed his head against Mount Buzhou in fury, snapping the sky’s tether and buckling the earth’s southeastern cords.',
      'Ever since, the sun, moon, and stars drift toward the northwest while China’s great rivers—the Yellow and Yangtze—flow relentlessly southeast toward the sea, until Nüwa smelted five-colored stones to mend the torn vault above.',
    ],
    originalChinese:
      '西北海之外，大荒之隅，有山而不合，名曰不周负子。',
    englishTranslation:
      'Beyond the Northwestern Sea, at the corner of the Great Wilderness, stands a mountain whose peak does not close together; it is named Buzhou Fuzi.',
    appearanceOrGeography:
      'Cloven dark-azurite massif split at its summit, swept by perpetual northwestern gales.',
    culturalSignificance:
      'Foundational etiological myth explaining China’s continental slope, celestial rotation, and Nüwa’s repair of heaven.',
  },
  {
    id: 'xing-tian',
    catalogNumber: 'SHJ-W06',
    nameEn: 'Xing Tian',
    nameZh: '刑天',
    pinyin: 'Xíngtiān',
    category: 'creature',
    realm: 'west',
    chapterZh: '海外西经 · 常羊之山',
    chapterEn: 'Classic of Regions Beyond the Western Sea',
    coordinates: { x: -86.0, z: 6.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#A62B22',
    omenOrNature: 'Indomitable Headless Warrior Deity',
    summary:
      'The defiant giant who challenged the Supreme Emperor, lost his head at Mount Changyang, and fought on using his breasts as eyes and navel as mouth.',
    historicalDescription: [
      'Xing Tian’s brief passage in the Overseas Western Classic inspired centuries of Chinese poetry, most famously Tao Yuanming’s verses praising his "fierce spirit that endures forever." Beheaded after daring to contest cosmic sovereignty with Di, he refused defeat, transforming his own torso into a living visage.',
      'Brandishing his bronze battle-axe (qi) and shield (gan) in war-dance, Xing Tian stands alongside Jingwei and Kua Fu as part of the great mythic triad of unyielding defiance against overwhelming celestial power.',
    ],
    originalChinese:
      '刑天与帝至此争神，帝断其首，葬之常羊之山，乃以乳为目，以脐为口，操干戚以舞。',
    englishTranslation:
      'Xing Tian came here to contend with the Supreme Emperor for divine mastery. The Emperor severed his head and buried it at Mount Changyang; yet Xing Tian made his breasts into eyes and his navel into a mouth, and continued to dance brandishing shield and battle-axe.',
    appearanceOrGeography:
      'Towering headless warrior torso wielding a ritual bronze battle-axe and lacquered shield.',
    culturalSignificance:
      'Iconic emblem of indomitable courage and refusal to surrender in Chinese literary tradition.',
  },
  {
    id: 'qiongqi',
    catalogNumber: 'SHJ-W07',
    nameEn: 'Qiongqi',
    nameZh: '穷奇',
    pinyin: 'Qióngqí',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次四经 · 海内北经',
    chapterEn: 'Classic of the Western Mountains, IV',
    coordinates: { x: -37, z: 17 },
    monumentStyle: 'avian_spirit',
    accentHex: '#7A3E2A',
    omenOrNature: 'Winged Tiger of Inverted Justice',
    summary:
      'One of the Four Perils—a fierce winged tiger-like beast with porcupine quills that devours the upright and rewards the deceitful.',
    historicalDescription: [
      'The Shan Hai Jing preserves two vivid portraits of Qiongqi: in the Western Mountains it resembles an ox clad in hedgehog quills that barks like a hound, while in the Inner Northern Sea it takes the form of a colossal winged tiger.',
      'Classical moralists numbered Qiongqi among the Four Perils (Si Xiong) alongside Taotie, Hundun, and Taowu. Whenever it overheard two people quarreling, it devoured the honest party and brought wild game as a gift to the wicked—an allegory of chaotic inversion.',
    ],
    originalChinese:
      '又西二百六十里，曰邽山。其上有兽焉，其状如牛，猬毛，名曰穷奇，音如獋狗，是食人。',
    englishTranslation:
      'Two hundred and sixty li farther west stands Mount Gui. Upon it dwells a beast shaped like an ox covered in hedgehog quills, named Qiongqi; its voice sounds like a howling dog, and it devours people.',
    appearanceOrGeography:
      'Winged feline-bovine predator armored in bristling quills across western mountain passes.',
    culturalSignificance:
      'One of the Four Perils of classical mythology, symbolizing moral inversion and untamed frontier chaos.',
  },
  {
    id: 'kaiming',
    catalogNumber: 'SHJ-W08',
    nameEn: 'Kaiming — Nine-Headed Guardian',
    nameZh: '开明兽',
    pinyin: 'Kāimíng Shòu',
    category: 'creature',
    realm: 'west',
    chapterZh: '海内西经 · 昆仑虚',
    chapterEn: 'Classic of Regions Within the Western Sea',
    coordinates: { x: -35, z: -19 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C59A45',
    omenOrNature: 'Watchman of Kunlun’s Nine Gates',
    summary:
      'A colossal tiger-bodied guardian crowned with nine wise human faces standing watch east of Mount Kunlun’s celestial threshold.',
    historicalDescription: [
      'While Luwu administers the heavens and gardens of Kunlun, Kaiming serves as the fortress’s unblinking sentinel. With nine human heads facing eastward across the mortal world, no spirit or pilgrim can approach the Emperor’s earthly palace unseen.',
      'During the Han dynasty, Kaiming’s regal form appeared frequently on tomb murals and bronze mirrors alongside Xiwangmu, guiding departed souls safely through the western gates of paradise.',
    ],
    originalChinese:
      '昆仑南渊深三百仞。开明兽身大类虎而九首，皆人面，东向立昆仑上。',
    englishTranslation:
      'The southern abyss of Kunlun is three hundred ren deep. The beast Kaiming has a massive body like a tiger and nine heads, all with human faces; it stands atop Kunlun gazing toward the east.',
    appearanceOrGeography:
      'Monumental tiger-bodied sentinel bearing nine calm, forward-gazing human heads.',
    culturalSignificance:
      'Sacred threshold guardian of immortality and imperial tomb art across the Han world.',
  },

  // ================= SOUTH MOUNTAINS & OVERSEAS SOUTH (8) =================
  {
    id: 'nine-tailed-fox',
    catalogNumber: 'SHJ-S01',
    nameEn: 'Nine-Tailed Fox',
    nameZh: '九尾狐',
    pinyin: 'Jiǔwěihú',
    category: 'creature',
    realm: 'south',
    chapterZh: '南山经 · 青丘之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: -12, z: 24 },
    monumentStyle: 'guardian_beast',
    accentHex: '#A62B22',
    omenOrNature: 'Auspicious Omen of Royal Virtue & Protection',
    summary:
      'The legendary nine-tailed beast of Mount Qingqiu whose cry echoes a human infant and whose vitality wards off malevolent sorcery.',
    historicalDescription: [
      'The Shan Hai Jing contains the earliest surviving literary portrait of the Nine-Tailed Fox. Far from the later folkloric trickster of Tang and Qing tales, the Han-era Nine-Tailed Fox was revered as a supreme auspicious portent appearing only when a ruler governed with radiant virtue—its nine tails symbolizing abundant progeny and dynastic longevity.',
      'Yet the text preserves an older, uncanny layer of wilderness awe: the creature cries like a newborn child and can devour unwary travelers, while consuming its flesh grants immunity against gu venom and dark enchantments.',
    ],
    originalChinese:
      '又东三百里，曰青丘之山，其阳多玉，其阴多青雘。有兽焉，其状如狐而九尾，其音如婴儿，能食人，食者不蛊。',
    englishTranslation:
      'Three hundred li to the east lies Mount Qingqiu. Its sunlit southern slope abounds in jade, and its shaded northern slope holds green mineral pigment. A beast dwells here shaped like a fox with nine tails; its cry sounds like a human infant. It can devour people, yet whoever eats of it becomes immune to venomous sorcery.',
    appearanceOrGeography:
      'Ivory-furred fox with nine sweeping cinnabar-tipped tails roaming mossy malachite ridges.',
    culturalSignificance:
      'Enduring East Asian mythological icon carved on Han stone reliefs beside Xiwangmu as a symbol of celestial favor.',
    illustrationPath: '/src/assets/images/shanhai_nine_tailed_fox_1796191536307.jpg',
    illustrationCaption:
      'Plate II — Nine-Tailed Fox of Mount Qingqiu, gongbi ink and mineral pigment study.',
  },
  {
    id: 'mount-qingqiu',
    catalogNumber: 'SHJ-S02',
    nameEn: 'Mount Qingqiu',
    nameZh: '青丘之山',
    pinyin: 'Qīngqiū zhī Shān',
    category: 'location',
    realm: 'south',
    chapterZh: '南山经',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: 0, z: 26 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#2E5E4E',
    omenOrNature: 'Verdant Hills of Jade & Mineral Malachite',
    summary:
      'The fabled Green Hills of the South where jade gleams on sunlit slopes, malachite veins line the northern cliffs, and the Ying River flows.',
    historicalDescription: [
      'Mount Qingqiu is one of the most celebrated geographical motifs in the Classic of Mountains and Seas, appearing both in the Southern Mountains and again in the Overseas Eastern Classic as a serene country of gentle customs.',
      'Its mineralogical precision—distinguishing sunlight-facing jade (yang) from shade-facing green pigment stone (yin)—reflects the Shan Hai Jing’s dual identity as both a sacred bestiary and an archaic treatise on mineral prospecting and ritual offerings.',
    ],
    originalChinese:
      '青丘之山，其阳多玉，其阴多青雘……英水出焉，南流注于即翼之泽。其中多赤鱬，其状如鱼而人面，其音如鸳鸯，食之不疥。',
    englishTranslation:
      'On Mount Qingqiu, the southern slope holds abundant jade and the northern slope abounds in green azurite-malachite pigment. The Ying River rises here and flows south into the Jiyi Marsh, teeming with crimson Chiru fish that have human faces and cry like mandarin ducks.',
    appearanceOrGeography:
      'Terraced emerald-jade hills bisected by clear mineral springs and vermilion timber shrines.',
    culturalSignificance:
      'Literary archetype of southern pastoral mystery and mineral wealth across two millennia of poetry.',
  },
  {
    id: 'fenghuang',
    catalogNumber: 'SHJ-S03',
    nameEn: 'Fenghuang',
    nameZh: '凤凰',
    pinyin: 'Fènghuáng',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次三经 · 丹穴之山',
    chapterEn: 'Classic of the Southern Mountains, III',
    coordinates: { x: 14, z: 25 },
    monumentStyle: 'avian_spirit',
    accentHex: '#B33524',
    omenOrNature: 'Herald of Universal Peace & Five Virtues',
    summary:
      'The sovereign five-colored bird of Mount Danxue whose plumage bears natural calligraphic patterns of Virtue, Righteousness, Propriety, Benevolence, and Trust.',
    historicalDescription: [
      'Dwelling in the Cinnabar Cavern Mountain overlooking the Southern Sea, the Fenghuang is the supreme auspicious bird of Chinese civilization. The Shan Hai Jing meticulously maps the five cardinal Confucian and cosmic virtues directly onto its body—head, wings, back, breast, and belly—rendering the bird a living scripture of moral harmony.',
      'Self-sustaining in song and dance, the Fenghuang appears only when the realm rests in peace. Unlike the Western phoenix of fire and rebirth, the Fenghuang embodies balance between yin and yang, wind and music, and celestial legitimacy.',
    ],
    originalChinese:
      '又东五百里，曰丹穴之山，其上多金玉。有鸟焉，其状如鸡，五采而文，名曰凤凰，首文曰德，翼文曰义，背文曰礼，膺文曰仁，腹文曰信。是鸟也，饮食自然，自歌自舞，见则天下安宁。',
    englishTranslation:
      'Five hundred li to the east rises Mount Danxue, crowned with gold and jade. A bird dwells there shaped like a pheasant, adorned in five radiant colors, named Fenghuang. The markings on its head read Virtue; on its wings, Righteousness; on its back, Propriety; on its breast, Benevolence; and on its belly, Trust. It eats and drinks freely, singing and dancing of itself; whenever it appears, all under heaven knows peace.',
    appearanceOrGeography:
      'Five-colored crested bird of cinnabar, malachite, azurite, ivory, and mineral gold perched on vermilion cliffs.',
    culturalSignificance:
      'Supreme emblem of imperial virtue, peace, and musical harmony in Chinese art and ritual.',
    illustrationPath: '/src/assets/images/shanhai_fenghuang_1796191539662.jpg',
    illustrationCaption:
      'Plate III — Five-Colored Fenghuang of Mount Danxue, triptych silk panel.',
  },
  {
    id: 'mount-danxue',
    catalogNumber: 'SHJ-S04',
    nameEn: 'Mount Danxue',
    nameZh: '丹穴之山',
    pinyin: 'Dānxué zhī Shān',
    category: 'location',
    realm: 'south',
    chapterZh: '南次三经',
    chapterEn: 'Classic of the Southern Mountains, III',
    coordinates: { x: 22, z: 33 },
    monumentStyle: 'jade_altar',
    accentHex: '#A62B22',
    omenOrNature: 'Cinnabar Cavern Peak of the Southern Sea',
    summary:
      'The vermilion-veined sacred peak rising above the Southern Sea, source of the Dan River and ancestral sanctuary of the Fenghuang.',
    historicalDescription: [
      'Situated along the southeastern coastline of the Southern Mountain Classic, Mount Danxue ("Cinnabar Cavern") was prized in antiquity both as the birthplace of the auspicious Fenghuang and as a ridge gleaming with veins of gold, jade, and cinnabar ore.',
      'In early Daoist alchemy, cinnabar (dansha) symbolized solar fire and spiritual refinement—explaining why the radiant bird of peace chooses these sun-drenched southern cliffs as its perennial roost.',
    ],
    originalChinese:
      '又东五百里，曰丹穴之山，其上多金玉。丹水出焉，而南流注于渤海。',
    englishTranslation:
      'Five hundred li farther east stands Mount Danxue, rich upon its heights in gold and jade. The Cinnabar River rises here and flows southward into the sea.',
    appearanceOrGeography:
      'Sunlit crimson-and-jade cliffs cascading down to warm southern waters.',
    culturalSignificance:
      'Mythic homeland of the Fenghuang and classical emblem of southern solar alchemy.',
  },
  {
    id: 'zhurong',
    catalogNumber: 'SHJ-S05',
    nameEn: 'Zhurong',
    nameZh: '祝融',
    pinyin: 'Zhùróng',
    category: 'creature',
    realm: 'south',
    chapterZh: '海外南经',
    chapterEn: 'Classic of Regions Beyond the Southern Sea',
    coordinates: { x: 6.0, z: 98.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#C64028',
    omenOrNature: 'Sovereign Deity of Southern Fire & Summer',
    summary:
      'The fire god presiding over the Southern Quadrant—possessing a beast’s body and a human countenance, riding forth upon twin dragons.',
    historicalDescription: [
      'In the cosmological schema of the Four Directions in the Overseas Classics, Zhurong governs the fiery South just as Goumang governs the wooden East. Descended from Emperor Yan’s lineage and later revered as the ancestral patron of the State of Chu, Zhurong brought the disciplined hearth-fire that separates human civilization from raw wilderness.',
      'In other chapters of the Shan Hai Jing, Zhurong also executes heavenly decree upon Mount Yushan, standing as both luminous bringer of warmth and stern guardian of celestial law.',
    ],
    originalChinese:
      '南方祝融，兽身人面，乘两龙。',
    englishTranslation:
      'In the South dwells Zhurong: with the body of a beast and the face of a human, he rides upon two dragons.',
    appearanceOrGeography:
      'Flame-crowned deity with beast’s torso and human face mounted atop two coiled dragons.',
    culturalSignificance:
      'Patron fire deity of southern China, the Chu kingdom, and summer solstice rites.',
  },
  {
    id: 'ba-snake',
    catalogNumber: 'SHJ-S06',
    nameEn: 'Ba Snake',
    nameZh: '巴蛇',
    pinyin: 'Bāshé',
    category: 'creature',
    realm: 'south',
    chapterZh: '海内南经',
    chapterEn: 'Classic of Regions Within the Southern Sea',
    coordinates: { x: -9.5, z: 39.8 },
    monumentStyle: 'serpent_deity',
    accentHex: '#235A4A',
    omenOrNature: 'Elephant-Swallowing Giant Serpent',
    summary:
      'A gargantuan blue-black and crimson-scaled serpent of the southern jungles that swallows whole elephants and disgorges their bones after three years.',
    historicalDescription: [
      'Recorded in the Inner Southern Sea Classic, the Ba Snake gave birth to the enduring Chinese idiom "a snake trying to swallow an elephant" (人心不足蛇吞象), symbolizing boundless appetite. Yet the original text treats it with the cool awe of natural history, noting its healing properties for abdominal ailments.',
      'Modern historians connect the Ba Snake to the ancient Ba people of Sichuan and the giant pythons once inhabiting China’s subtropical river basins during the Holocene warm period.',
    ],
    originalChinese:
      '巴蛇食象，三岁而出其骨，君子服之，无心腹之疾。其为蛇青黄赤黑。一曰黑蛇青首，在犀牛西。',
    englishTranslation:
      'The Ba Snake devours elephants, casting forth their bones after three years. A noble person who wears or ingests it suffers no ailments of heart or abdomen. Its scales are azure, yellow, crimson, and black; some say it is a black serpent with a green head, dwelling west of the rhinoceros.',
    appearanceOrGeography:
      'Colossal iridescent serpent of malachite, ochre, crimson, and ink scales coiled through southern river marshes.',
    culturalSignificance:
      'Source of one of China’s most famous proverbs and ancient totemic emblem of the Ba region.',
  },
  {
    id: 'xuan-gui',
    catalogNumber: 'SHJ-S07',
    nameEn: 'Xuan Gui — Whirling Tortoise',
    nameZh: '旋龟',
    pinyin: 'Xuánguī',
    category: 'creature',
    realm: 'south',
    chapterZh: '南山经 · 杻阳之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: 7, z: 37 },
    monumentStyle: 'guardian_beast',
    accentHex: '#5A6D4A',
    omenOrNature: 'Bird-Headed, Serpent-Tailed River Tortoise',
    summary:
      'An unusual hybrid tortoise of the Guai River with a bird’s head and snake’s tail whose resonant voice sounds like splitting wood.',
    historicalDescription: [
      'Appearing in the very opening chapter of the Shan Hai Jing, the Xuan Gui exemplifies the classic’s fascination with composite river creatures endowed with talismanic virtue. Wearing its likeness protects a traveler against deafness and heals calloused feet along mountain trails.',
      'Mythologists note that its striking union of tortoise shell and serpent tail directly anticipates Xuanwu—the Dark Warrior of the North in later Daoist Four-Symbol cosmology.',
    ],
    originalChinese:
      '怪水出焉，而东流注于宪翼之水。其中多玄龟，其状如龟而鸟首虺尾，其名曰旋龟，其音如判木，佩之不聋，可以为底。',
    englishTranslation:
      'The Guai River rises here and flows eastward into the Xianyi River. It teems with dark tortoises shaped like turtles yet with bird heads and viper tails; named Xuan Gui, their cry rings like split wood. Wearing one prevents deafness and heals calloused soles.',
    appearanceOrGeography:
      'Dark-shelled river tortoise with sharp avian beak and coiling serpent tail.',
    culturalSignificance:
      'Early morphological ancestor of the iconic tortoise-and-serpent Xuanwu emblem.',
  },
  {
    id: 'feathered-folk',
    catalogNumber: 'SHJ-S08',
    nameEn: 'Land of Feathered Folk',
    nameZh: '羽民国',
    pinyin: 'Yǔmín Guó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经',
    chapterEn: 'Classic of Regions Beyond the Southern Sea',
    coordinates: { x: 42.0, z: 96.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#3C7268',
    omenOrNature: 'Coastal Kingdom of Winged Immortals',
    summary:
      'An overseas southern kingdom southeast of Mie Meng whose long-headed, winged inhabitants hatch from eggs and glide effortlessly across coastal cliffs.',
    historicalDescription: [
      'The Overseas Classics catalog dozens of wondrous distant peoples dwelling along the margins of the Four Seas. Among the most beloved is the Country of Feathered Folk (Yumingguo), whose people grow shimmering plumage across their shoulders and cheeks—capable of soaring short distances above the turquoise waves.',
      'Later Daoist seekers explicitly adopted the term "Feathered Guest" (Yuke) and "Feathered One" (Yuren) as poetic names for transcendents who shed mortal weight to roam the clouds.',
    ],
    originalChinese:
      '羽民国在其东南，其为人长头，身生羽。一曰在比翼鸟东南，其为人长颊。',
    englishTranslation:
      'The Country of Feathered Folk lies to its southeast. Its people have elongated heads and feathers growing upon their bodies; some say it lies southeast of the One-Winged Birds, and its inhabitants have long cheeks.',
    appearanceOrGeography:
      'Misty southern coastal headland dotted with elevated sea-cliff timber halls.',
    culturalSignificance:
      'Direct inspiration for the classical Daoist iconography of winged xian immortals on Han bronze mirrors.',
  },

  // ================= EAST MOUNTAINS & OVERSEAS EAST (8) =================
  {
    id: 'fusang-tree',
    catalogNumber: 'SHJ-E01',
    nameEn: 'Fusang Tree',
    nameZh: '扶桑',
    pinyin: 'Fúsāng',
    category: 'location',
    realm: 'east',
    chapterZh: '海外东经 · 汤谷',
    chapterEn: 'Classic of Regions Beyond the Eastern Sea',
    coordinates: { x: 101.0, z: 35.0 },
    monumentStyle: 'fusang_tree',
    accentHex: '#C88D2A',
    omenOrNature: 'Solar Roost of the Ten Suns',
    summary:
      'The colossal twin-trunked mulberry tree rising from the boiling Valley of Tang in the Eastern Sea, where the ten suns bathe and ascend in turn.',
    historicalDescription: [
      'Beyond the Eastern Sea lies the Valley of Tang, a luminous abyss where the ten golden sun-birds—children of Di Jun and the solar goddess Xihe—rest upon the Fusang tree. Nine suns perch along its lower branches while one ascends from its highest bough to cross the sky, maintaining the orderly cycle of a ten-day archaic week.',
      'Archaeological discoveries of towering cast-bronze spirit trees at Sanxingdui in Sichuan—complete with bronze birds perched across nine branches—dramatically confirm that the Fusang solar tree reflects an authentic Bronze Age ritual cosmology.',
    ],
    originalChinese:
      '汤谷上有扶桑，十日所浴，在黑齿北。居水中，有大木，九日居下枝，一日居上枝。',
    englishTranslation:
      'Above the Valley of Tang stands the Fusang tree, where the ten suns bathe, north of the Land of Black Teeth. Standing amidst the waters is this colossal tree: nine suns dwell upon its lower branches, while one sun rests upon the uppermost branch.',
    appearanceOrGeography:
      'Monumental bronze-barked mulberry tree rooted in a turquoise sea crag, bearing ten luminous solar spheres.',
    culturalSignificance:
      'Cornerstone of archaic Chinese solar mythology and calendar reckoning, echoed in Bronze Age ritual bronzes.',
    illustrationPath: '/src/assets/images/shanhai_fusang_1796191540187.jpg',
    illustrationCaption:
      'Plate IV — The Fusang Solar Mulberry rising from the Eastern Sea.',
  },
  {
    id: 'penglai-isle',
    catalogNumber: 'SHJ-E02',
    nameEn: 'Penglai Isle',
    nameZh: '蓬莱仙岛',
    pinyin: 'Pénglái Xiāndǎo',
    category: 'location',
    realm: 'east',
    chapterZh: '海内北经',
    chapterEn: 'Classic of Regions Within the Northern Sea',
    coordinates: { x: 76.0, z: -12.0 },
    monumentStyle: 'penglai_pavilion',
    accentHex: '#2C6A73',
    omenOrNature: 'Misty Sea Mountain of the Immortals',
    summary:
      'The fabled mountain-island rising out of the Bohai Eastern Sea where white-clad immortals inhabit palaces of gold and silver.',
    historicalDescription: [
      'Briefly anchored in the Shan Hai Jing as "Mount Penglai standing amid the sea," this eastern archipelago ignited the imagination of China’s first empires. Both the First Emperor Qin Shi Huang and Emperor Wu of Han dispatched fleets into the eastern mists seeking its elixirs of longevity.',
      'In classical landscape architecture and garden design, the triad of Penglai, Fangzhang, and Yingzhou became the blueprint for every imperial lake garden—an island peak rising out of tranquil waters to symbolize transcendence.',
    ],
    originalChinese:
      '蓬莱山在海中。大人之市在海中。',
    englishTranslation:
      'Mount Penglai rises amidst the sea. Near it, the Market of the Great Ones stands upon the waters.',
    appearanceOrGeography:
      'Precipitous jade sea-stacks veiled in shifting clouds, crowned with cantilevered timber pavilions.',
    culturalSignificance:
      'Archetypal paradise of immortality that shaped imperial gardens, Daoist pilgrimage, and maritime folklore.',
  },
  {
    id: 'yinglong',
    catalogNumber: 'SHJ-E03',
    nameEn: 'Yinglong',
    nameZh: '应龙',
    pinyin: 'Yìnglóng',
    category: 'creature',
    realm: 'east',
    chapterZh: '大荒东经',
    chapterEn: 'Classic of the Great Wilderness: East',
    coordinates: { x: 92.0, z: -58.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#3B6F62',
    omenOrNature: 'Winged Dragon of Rain & River Channels',
    summary:
      'The primordial feathered dragon who defeated Chi You and Kua Fu, later dragging its tail across the flooded earth to carve river channels for Yu the Great.',
    historicalDescription: [
      'Yinglong is the noblest warrior-dragon of early Chinese myth. In the Great Wilderness classics, it fights alongside the Yellow Emperor during the primordial wars against Chi You and the drought spirits, summoning torrential rainstorms to turn the tide of battle.',
      'Exhausted after those cosmic struggles, Yinglong could no longer ascend to heaven and retreated to the misty southern and eastern river basins—accounting, according to the text, for why the southern lands receive abundant rain whenever a clay effigy of Yinglong is shaped in drought.',
    ],
    originalChinese:
      '大荒东北隅中，有山名曰凶犁土丘。应龙处南极，杀蚩尤与夸父，不得复上，故下数旱，旱而为应龙之状，乃得大雨。',
    englishTranslation:
      'In the northeastern corner of the Great Wilderness stands a peak named Xiongli Mound. The winged dragon Yinglong dwelt at the southern extremity; having slain Chi You and Kua Fu, it could not ascend again to heaven, and thus droughts often afflict the earth below. Yet when people fashion the likeness of Yinglong during drought, heavy rains descend.',
    appearanceOrGeography:
      'Scaled golden-emerald dragon equipped with broad feathered wings gliding through storm clouds.',
    culturalSignificance:
      'Foundational ancestor of Chinese rain-making ritual and hydro-engineering mythology.',
    illustrationPath: '/src/assets/images/shanhai_yinglong_1796191541401.jpg',
    illustrationCaption:
      'Plate V — Yinglong summoning rain over emerald mountain rivers, silk scroll.',
  },
  {
    id: 'kui',
    catalogNumber: 'SHJ-E04',
    nameEn: 'Kui — Thunder Ox',
    nameZh: '夔',
    pinyin: 'Kuí',
    category: 'creature',
    realm: 'east',
    chapterZh: '大荒东经 · 流波山',
    chapterEn: 'Classic of the Great Wilderness: East',
    coordinates: { x: 120.0, z: 7.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#2C5970',
    omenOrNature: 'One-Legged Storm Spirit of the Eastern Sea',
    summary:
      'The hornless azure storm-ox of Mount Liubo whose eyes blaze like sun and moon and whose hide became the Yellow Emperor’s thunderous war-drum.',
    historicalDescription: [
      'Inhabiting Mount Liubo seven thousand li out in the Eastern Sea, Kui rises from the waves wrapped in tempests and rainfall. Its single leg and gleaming blue-gray hide became one of the most iconic motifs cast onto Shang and Zhou ritual bronzes (the Kui-dragon band).',
      'When the Yellow Emperor captured Kui and stretched its hide over a war-drum struck with the bone of the Thunder Beast, the reverberation carried five hundred li, stunning the armies of Chi You and bringing awe across all under heaven.',
    ],
    originalChinese:
      '东海中有流波山，入海七千里。其上有兽，状如牛，苍身而无角，一足，出入水则必风雨，其光如日月，其声如雷，其名曰夔。黄帝得之，以其皮为鼓，橛以雷兽之骨，声闻五百里，以威天下。',
    englishTranslation:
      'In the Eastern Sea stands Mount Liubo, seven thousand li from shore. Upon it dwells a beast shaped like an ox, with an azure-gray body, no horns, and a single leg. Whenever it enters or leaves the sea, wind and rain surely follow; its radiance equals sun and moon, and its voice rolls like thunder. Its name is Kui. The Yellow Emperor captured it, made a drum from its hide, and struck it with the Thunder Beast’s bone; its sound carried five hundred li to awe the world.',
    appearanceOrGeography:
      'Single-legged azure storm-ox wreathed in sea mist and lightning atop a solitary sea crag.',
    culturalSignificance:
      'Mythological counterpart to the archaic Kui motif of Bronze Age vessels and imperial ritual drums.',
  },
  {
    id: 'fei',
    catalogNumber: 'SHJ-E05',
    nameEn: 'Fei — Plague Ox',
    nameZh: '蜚',
    pinyin: 'Fěi',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次四经 · 太山',
    chapterEn: 'Classic of the Eastern Mountains, IV',
    coordinates: { x: 25, z: 14 },
    monumentStyle: 'guardian_beast',
    accentHex: '#6E5A47',
    omenOrNature: 'One-Eyed Herald of Drought & Pestilence',
    summary:
      'A white-headed, single-eyed ox with a serpent’s tail dwelling on Mount Tai; wherever it wades, rivers dry up, and wherever it treads, grass withers.',
    historicalDescription: [
      'Recorded in the fourth book of the Eastern Mountains, Fei represents the ancient dread of epidemic and ecological blight. Unlike malevolent demons, Fei acts almost like an involuntary force of nature—its very footsteps desiccate soil and evaporate streams.',
      'Commentators noted how the Shan Hai Jing’s rigorous cataloging of baleful omens served an apotropaic purpose: by naming and visualizing a portent of plague, ancient ritual specialists could recognize its signs and perform timely purification sacrifices.',
    ],
    originalChinese:
      '又东二百里，曰太山，上多金玉桢木。有兽焉，其状如牛而白首，一目而蛇尾，其名曰蜚。行水则竭，行草则死，见则天下大疫。',
    englishTranslation:
      'Two hundred li farther east rises Mount Tai, rich in gold, jade, and privet trees. A beast dwells there shaped like an ox with a white head, one eye, and a serpent’s tail, named Fei. When it walks through water, the stream dries up; when it treads upon grass, the grass withers; whenever it appears, great pestilence sweeps the world.',
    appearanceOrGeography:
      'Dark-bodied ox with stark white head, single cyclopean eye, and trailing viper tail.',
    culturalSignificance:
      'Classic emblem of ecological omen lore in Warring States divination and natural philosophy.',
  },
  {
    id: 'dang-kang',
    catalogNumber: 'SHJ-E06',
    nameEn: 'Dang Kang',
    nameZh: '当康',
    pinyin: 'Dāngkāng',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次四经 · 钦山',
    chapterEn: 'Classic of the Eastern Mountains, IV',
    coordinates: { x: 22.5, z: 3 },
    monumentStyle: 'guardian_beast',
    accentHex: '#8E7342',
    omenOrNature: 'Auspicious Boar of Bountiful Harvests',
    summary:
      'A gentle, tusked boar-like creature of Mount Qin whose joyful cry pronounces its own name and announces an abundant harvest across the land.',
    historicalDescription: [
      'Positioned in the very same eastern mountain range as the ominous Fei, Dang Kang offers a heartwarming agricultural counterbalance. Resembling a young wild boar with curved ivory tusks, it emerges only when grain fields are poised for rich autumn abundance.',
      'Its name literally echoes the ancient phrasing for "peace and abundance" (kangning), making Dang Kang one of the most cherished auspicious motifs in folk prints and agrarian festivals.',
    ],
    originalChinese:
      '钦山，多金玉而无石……有兽焉，其状如豚而有牙，其名曰当康，其鸣自叫，见则天下大穰。',
    englishTranslation:
      'Mount Qin abounds in gold and jade yet has no ordinary stone. A beast dwells there shaped like a pig with tusks, named Dang Kang; its cry calls out its own name, and whenever it is seen, all under heaven enjoys a bountiful harvest.',
    appearanceOrGeography:
      'Stout golden-ochre boar with curved ivory tusks roaming terraced eastern foothills.',
    culturalSignificance:
      'Beloved agrarian portent of bumper harvests, prosperity, and rural tranquility.',
  },
  {
    id: 'goumang',
    catalogNumber: 'SHJ-E07',
    nameEn: 'Goumang',
    nameZh: '句芒',
    pinyin: 'Gōumáng',
    category: 'creature',
    realm: 'east',
    chapterZh: '海外东经',
    chapterEn: 'Classic of Regions Beyond the Eastern Sea',
    coordinates: { x: 80.0, z: 3.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#2E6A52',
    omenOrNature: 'Deity of Spring, Sprouting Wood & Longevity',
    summary:
      'The avian-bodied, human-faced god of the East who rides two dragons and presides over spring germination and mortal lifespan.',
    historicalDescription: [
      'Goumang is the luminous counterpart to Zhurong in the directional pantheon of the Overseas Classics. Holding a compass-square to measure the sprouting of trees and crops, he awakens the earth each spring—and in historical chronicles like the Mozi, he famously grants decades of additional life to righteous rulers.',
      'His hybrid form—a bird’s body paired with a serene human face—links him directly to the ancient Eastern Yi peoples’ solar-bird totems along the Shandong and Yellow Sea coasts.',
    ],
    originalChinese:
      '东方句芒，鸟身人面，乘两龙。',
    englishTranslation:
      'In the East dwells Goumang: with the body of a bird and the face of a human, he rides upon two dragons.',
    appearanceOrGeography:
      'Emerald-feathered avian spirit with human countenance guiding twin eastern sea dragons.',
    culturalSignificance:
      'Lord of Spring and Wood in the Five Phases system and divine arbiter of longevity.',
  },
  {
    id: 'country-of-gentlemen',
    catalogNumber: 'SHJ-E08',
    nameEn: 'Country of Gentlemen',
    nameZh: '君子国',
    pinyin: 'Jūnzǐ Guó',
    category: 'location',
    realm: 'east',
    chapterZh: '海外东经',
    chapterEn: 'Classic of Regions Beyond the Eastern Sea',
    coordinates: { x: 92.0, z: -3.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#2E5E4E',
    omenOrNature: 'Utopian Realm of Courtesy & Gentle Tigers',
    summary:
      'A celebrated overseas kingdom in the Eastern Sea whose scholarly inhabitants wear formal robes and swords, yield humbly to one another, and walk beside tame striped tigers.',
    historicalDescription: [
      'Long before Thomas More coined "Utopia," the Overseas Eastern Classic imagined the Country of Gentlemen: a serene island society where rivalry is unknown and even fierce tigers grow docile under the moral grace of its citizens.',
      'Centuries later, the Qing novelist Li Ruzhen made the Country of Gentlemen the centerpiece of his satirical masterpiece Flowers in the Mirror (Jinghuayuan), where merchants politely argue to pay higher prices and accept lower profits out of pure courtesy.',
    ],
    originalChinese:
      '君子国在其北，衣冠带剑，食兽，使二大虎在旁，其人好让不争。有薰华草，朝生夕死。',
    englishTranslation:
      'The Country of Gentlemen lies to its north. Its people wear formal caps, robes, and swords, eat wild beasts, and keep two great tigers at their side; they love to yield and never contend. There grows the fragrant Xunhua blossom, which blooms at dawn and fades at dusk.',
    appearanceOrGeography:
      'Harmonious island citadel of cedar halls, morning blossoms, and tranquil sea terraces.',
    culturalSignificance:
      'Enduring East Asian ideal of civil courtesy and moral harmony across classical literature.',
  },

  // ================= NORTH MOUNTAINS & OVERSEAS NORTH (8) =================
  {
    id: 'zhulong',
    catalogNumber: 'SHJ-N01',
    nameEn: 'Zhulong — Torch Dragon',
    nameZh: '烛龙',
    pinyin: 'Zhúlóng',
    category: 'creature',
    realm: 'north',
    chapterZh: '大荒北经 · 章尾山',
    chapterEn: 'Classic of the Great Wilderness: North',
    coordinates: { x: -54.0, z: -76.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#B63322',
    omenOrNature: 'Celestial Sovereign of Day, Night & Seasons',
    summary:
      'The thousand-li crimson serpent deity with a human face whose open eyes create daylight, whose closed eyes bring night, and whose breath commands winter and summer.',
    historicalDescription: [
      'Known also as Zhuyin (Torch Shadow), Zhulong presides over the sunless northern horizon beyond the Red Waters. Neither eating, sleeping, nor breathing in mortal rhythm, its sheer bodily presence drives the fundamental dualities of time: waking is day, slumber is night, inhaling summons summer, and exhaling unleashes winter gales.',
      'Historians of religion note Zhulong’s profound resemblance to polar solar phenomena—its crimson coiled body stretching a thousand li across dark northern peaks like the aurora illuminating the arctic twilight.',
    ],
    originalChinese:
      '西北海之外，赤水之北，有章尾山。有神，人面蛇身而赤，直目正乘，其瞑乃晦，其视乃明，不食不寝不息，风雨是谒。是烛九阴，是谓烛龙。',
    englishTranslation:
      'Beyond the Northwestern Sea, north of the Red River, rises Mount Zhangwei. A deity dwells there with a human face, a crimson serpent’s body, and vertical eyes set along its brow. When it closes its eyes, darkness falls; when it looks forth, daylight shines. It neither eats, sleeps, nor breathes, and summons wind and rain. It illuminates the Nine Shades—and is called the Torch Dragon.',
    appearanceOrGeography:
      'Immense scarlet-scaled serpent coiled around dark azurite crags, crowned with a radiant solar halo.',
    culturalSignificance:
      'Towering cosmic deity of time, weather, and polar illumination in the Chuci and Shan Hai Jing.',
    illustrationPath: '/src/assets/images/shanhai_zhulong_1796191537717.jpg',
    illustrationCaption:
      'Plate VI — Zhulong illuminating Mount Zhong, mineral pigment on antique silk.',
  },
  {
    id: 'jingwei',
    catalogNumber: 'SHJ-N02',
    nameEn: 'Jingwei',
    nameZh: '精卫',
    pinyin: 'Jīngwèi',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次三经 · 发鸠之山',
    chapterEn: 'Classic of the Northern Mountains, III',
    coordinates: { x: 15, z: -24 },
    monumentStyle: 'avian_spirit',
    accentHex: '#2E6270',
    omenOrNature: 'Spirit of Unyielding Resolve',
    summary:
      'The speckled-crowned bird of Mount Fajiu—reborn from the drowned daughter of Emperor Yan—eternally carrying twigs and stones to fill the Eastern Sea.',
    historicalDescription: [
      'Among the most moving tragic myths in classical literature, Jingwei was once Nüwa, the youngest daughter of the Flame Emperor Yandi. Drowned while swimming in the Eastern Sea, her indomitable spirit transformed into a slender bird with white beak and vermilion feet whose mournful cry pronounces her own name.',
      'From the poet Tao Yuanming onward, "Jingwei filling the sea" (精卫填海) became China’s quintessential emblem of quiet, unbending perseverance in the face of seemingly impossible odds.',
    ],
    originalChinese:
      '又北二百里，曰发鸠之山，其上多柘木，有鸟焉，其状如乌，文首，白喙，赤足，名曰精卫，其鸣自詨。是炎帝之少女，名曰女娃。女娃游于东海，溺而不返，故为精卫，常衔西山之木石，以堙于东海。',
    englishTranslation:
      'Two hundred li farther north stands Mount Fajiu, covered in cudrania trees. A bird dwells there shaped like a crow, with a patterned head, white beak, and crimson feet, named Jingwei, calling out its own name. She was the youngest daughter of Emperor Yan, named Nüwa. While swimming in the Eastern Sea, she drowned and never returned; thus she became Jingwei, forever carrying twigs and stones from the Western Mountains to fill up the Eastern Sea.',
    appearanceOrGeography:
      'Slender dark-plumed bird with patterned crown, ivory beak, and vermilion feet perched above mountain streams.',
    culturalSignificance:
      'Timeless cultural metaphor for steadfast determination and spiritual transcendence over grief.',
  },
  {
    id: 'mount-zhong',
    catalogNumber: 'SHJ-N03',
    nameEn: 'Mount Zhong',
    nameZh: '钟山',
    pinyin: 'Zhōngshān',
    category: 'location',
    realm: 'north',
    chapterZh: '西次三经 · 海外北经',
    chapterEn: 'Classic of the Western Mountains, III & North',
    coordinates: { x: -2, z: -28 },
    monumentStyle: 'zhongshan_beacon',
    accentHex: '#24465A',
    omenOrNature: 'Twilight Citadel of the Far North',
    summary:
      'The stark northern massif standing at the threshold of eternal dusk, home to the Torch Dragon and veined with dark mineral iron and jade.',
    historicalDescription: [
      'Mount Zhong marks the extreme northern boundary of the habitable cosmos in the Shan Hai Jing. Cast in indigo shadow where the sun’s path never reaches, its towering precipices rely on the open gaze of Zhulong for light and warmth.',
      'Early commentators connected Mount Zhong to ancient northern bronze-smelting peaks and sacred bell-shaped ridges—a dramatic counterpoint to the sunlit splendor of Kunlun in the West.',
    ],
    originalChinese:
      '钟山之神，名曰烛阴，视为昼，瞑为夜，吹为冬，呼为夏，不饮，不食，不息，息为风。身长千里。在无启之东。',
    englishTranslation:
      'The deity of Mount Zhong is named Zhuyin. When its eyes open it is day; when they close it is night. Its exhalation is winter; its breath is summer. It neither drinks, eats, nor breathes—yet whenever it draws breath, great winds arise. Its body stretches a thousand li, east of the Land of Wuqi.',
    appearanceOrGeography:
      'Steep, snow-dusted azurite cliffs crowned by an ancient bronze-and-obsidian beacon cairn.',
    culturalSignificance:
      'Cosmic anchor of the northern cardinal axis and mythic seat of celestial meteorology.',
  },
  {
    id: 'xiangliu',
    catalogNumber: 'SHJ-N04',
    nameEn: 'Xiangliu',
    nameZh: '相柳',
    pinyin: 'Xiāngliǔ',
    category: 'creature',
    realm: 'north',
    chapterZh: '海外北经 · 大荒北经',
    chapterEn: 'Classic of Regions Beyond the Northern Sea',
    coordinates: { x: -38.0, z: -74.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#3A5A4A',
    omenOrNature: 'Nine-Headed Venomous Flood Serpent',
    summary:
      'The nine-headed serpent minister of Gong Gong able to devour nine hills at once, whose poisonous blood soaked the northern plains until Yu the Great sealed it beneath a vast earthen terrace.',
    historicalDescription: [
      'A formidable adversary during Yu the Great’s flood-control labors, Xiangliu embodied the destructive, brackish backwaters of uncontrolled inundation. Its nine human-faced serpent heads ravaged nine mountain valleys simultaneously, turning every spring it touched into bitter, toxic mire.',
      'Even after Yu slew Xiangliu, its blood rendered the soil unfit for five grains. Yu dug down to drain the tainted waters and raised the Terrace of All Emperors above the site—preserving the memory of ancient river-taming struggles.',
    ],
    originalChinese:
      '共工之臣曰相柳氏，九首，以食于九山。相柳之所抵，厥为泽溪。禹杀相柳，其血腥，不可以树五谷种。禹厥之，三仞三沮，乃以为众帝之台。',
    englishTranslation:
      'Gong Gong’s minister was named Xiangliu; he had nine heads and fed upon nine mountains at once. Wherever Xiangliu struck, marshes and gullies opened. Yu slew Xiangliu, yet its blood was so rank that no five grains could grow there. Yu excavated the earth, and though it collapsed three times, he raised the Terrace of the Many Emperors upon it.',
    appearanceOrGeography:
      'Massive coiled dark-emerald serpent branching into nine fierce human-faced heads.',
    culturalSignificance:
      'Primary flood-myth antagonist of Yu the Great and parallel to multi-headed hydra motifs in world mythology.',
  },
  {
    id: 'bo-steed',
    catalogNumber: 'SHJ-N05',
    nameEn: 'Bo — Horned War Steed',
    nameZh: '驳',
    pinyin: 'Bó',
    category: 'creature',
    realm: 'north',
    chapterZh: '西次二经 · 海外北经',
    chapterEn: 'Classic of the Western Mountains, II & Overseas North',
    coordinates: { x: -11, z: -39 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C2B295',
    omenOrNature: 'Tiger-Devouring Single-Horned White Horse',
    summary:
      'A gleaming white steed with a black tail, single ivory horn, tiger fangs, and claws whose voice thunders like a war-drum and who preys upon tigers and leopards.',
    historicalDescription: [
      'Appearing in both the Western Mountains (Mount Zhongqu) and the Overseas Northern Sea, Bo reverses every expectation of a gentle equine herbivore. Armed with feline teeth and a single piercing horn, it hunts apex predators across the northern steppes and protects travelers from warfare.',
      'Later imperial scholars frequently compared Bo to the auspicious Qilin and Western unicorn, celebrating it as an unyielding guardian of righteous defense.',
    ],
    originalChinese:
      '有兽焉，其状如马而白身黑尾，一角，虎牙爪，音如鼓音，其名曰驳，是食虎豹，可以御兵。',
    englishTranslation:
      'A beast dwells there shaped like a horse with a white body and black tail, a single horn, and tiger fangs and claws; its voice resounds like a drum. Named Bo, it devours tigers and leopards, and keeping one wards off the perils of warfare.',
    appearanceOrGeography:
      'Ivory-coated single-horned steed with midnight-black tail standing proudly on windswept northern ridges.',
    culturalSignificance:
      'Classical Chinese martial guardian beast and cousin to East Asian unicorn lore.',
  },
  {
    id: 'feiyi',
    catalogNumber: 'SHJ-N06',
    nameEn: 'Feiyi — Twin-Bodied Serpent',
    nameZh: '肥遗',
    pinyin: 'Féiyí',
    category: 'creature',
    realm: 'north',
    chapterZh: '北山经 · 浑夕之山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: 15, z: -37 },
    monumentStyle: 'serpent_deity',
    accentHex: '#A87D3A',
    omenOrNature: 'Six-Footed, Four-Winged Omen of Great Drought',
    summary:
      'A twin-bodied, single-headed serpent (and in western accounts, a six-footed, four-winged viper) whose emergence foretells severe continental drought.',
    historicalDescription: [
      'The Shan Hai Jing describes Feiyi across both the Northern and Western Mountain Classics with striking symmetry: on Mount Hunxi it has one head splitting into two sinuous bodies, while on Mount Taihua it sprouts six legs and four wings.',
      'In agrarian North China, where summer monsoons dictated survival, drought portents like Feiyi were carefully documented alongside rain-summoning dragons like Yinglong to form a complete mythological meteorology.',
    ],
    originalChinese:
      '又北百一十里，曰浑夕之山，无草木，多铜玉……有蛇一首两身，名曰肥遗，见则其国大旱。',
    englishTranslation:
      'One hundred and ten li farther north stands Mount Hunxi, devoid of grass and trees yet rich in copper and jade. A serpent dwells there with one head and two bodies, named Feiyi; whenever it appears, great drought afflicts the realm.',
    appearanceOrGeography:
      'Twin-bodied ochre-and-bronze serpent winding across barren copper-veined northern slopes.',
    culturalSignificance:
      'Key meteorological omen beast linking copper-bearing mountains to seasonal drought divination.',
  },
  {
    id: 'zhujian',
    catalogNumber: 'SHJ-N07',
    nameEn: 'Zhujian',
    nameZh: '诸犍',
    pinyin: 'Zhūjiān',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次二经 · 单张之山',
    chapterEn: 'Classic of the Northern Mountains, II',
    placementMode: 'nested',
    parentHubId: 'mount-shanzhang',
    coordinates: { x: 24, z: -30 },
    monumentStyle: 'guardian_beast',
    accentHex: '#7A5038',
    omenOrNature: 'One-Eyed Roaring Leopard of Mount Danzhang',
    summary:
      'A long-tailed leopard-like beast with a human head, ox ears, and a single eye; it roars while striding across ridges and carries its own tail in its mouth while resting.',
    historicalDescription: [
      'Mount Danzhang stands bare of vegetation on the northeastern frontier, yet teems with vivid chimeric beasts. Zhujian is among the most whimsically memorable portraits in the Northern Mountains—balancing terrifying feline strength with the endearing habit of holding its oversized tail between its teeth whenever it naps.',
      'Its detailed behavioral note ("walks while holding its tail in its mouth; curls it up when resting") showcases how the Shan Hai Jing’s authors observed mythical creatures with the attentive eye of field naturalists.',
    ],
    originalChinese:
      '又北三百二十里，曰单张之山，其上无草木。有兽焉，其状如豹而长尾，人首而牛耳，一目，名曰诸犍，善吒，行则衔其尾，居则蟠其尾。',
    englishTranslation:
      'Three hundred and twenty li farther north stands Mount Danzhang, barren of grass and trees. A beast dwells there shaped like a leopard with a long tail, a human head, ox ears, and a single eye, named Zhujian. Skilled at fierce roaring, it holds its tail in its mouth while walking and coils its tail around itself while resting.',
    appearanceOrGeography:
      'Long-tailed spotted mountain guardian with single gazing eye and curved ox ears.',
    culturalSignificance:
      'Celebrated example of the Shan Hai Jing’s blend of uncanny anatomy and lively animal behavior.',
  },
  {
    id: 'mount-youdu',
    catalogNumber: 'SHJ-N08',
    nameEn: 'Mount Youdu',
    nameZh: '幽都之山',
    pinyin: 'Yōudū zhī Shān',
    category: 'location',
    realm: 'north',
    chapterZh: '海内经 · 北海之内',
    chapterEn: 'Classic of Regions Within the Seas',
    coordinates: { x: -2.0, z: -90.0 },
    monumentStyle: 'broken_pillar',
    accentHex: '#1F313D',
    omenOrNature: 'Dark Capital of the Northern Underworld',
    summary:
      'The ink-black mountain deep within the Northern Sea where the Black River springs forth and dark birds, dark serpents, and dark leopards guard the realm of shades.',
    historicalDescription: [
      'At the farthest northern rim of the classic rises Mount Youdu—the "Dark Capital." Every living creature inhabiting its valleys wears obsidian plumage or jet-black fur, matching the traditional Chinese color association of North with Water, Winter, and deep ink-black (xuan).',
      'In the Songs of Chu (Chuci), the poet warns wandering souls not to descend into Youdu, guarded by the horned Earth Lord Tubo—establishing Mount Youdu as China’s earliest literary vision of the northern underworld.',
    ],
    originalChinese:
      '北海之内，有山，名曰幽都之山，黑水出焉。其上有玄鸟、玄蛇、玄豹、玄虎、玄狐蓬尾。有大玄之山。有玄丘之民。',
    englishTranslation:
      'Within the Northern Sea stands a mountain named Mount Youdu, from which the Black River issues forth. Upon it dwell black birds, black serpents, black leopards, black tigers, and bushy-tailed black foxes. Near it rises Great Dark Mountain, home to the People of the Dark Mound.',
    appearanceOrGeography:
      'Pitch-azurite northern summit ringed by dark obsidian columns and black-water ravines.',
    culturalSignificance:
      'Oldest attested geography of the northern spirit-realm in pre-imperial Chinese religion.',
  },

  // ================= CENTRAL MOUNTAINS (8) =================
  {
    id: 'mount-taishi',
    catalogNumber: 'SHJ-C01',
    nameEn: 'Mount Taishi',
    nameZh: '太室之山',
    pinyin: 'Tàishì zhī Shān',
    category: 'location',
    realm: 'central',
    chapterZh: '中次七经 · 嵩山',
    chapterEn: 'Classic of the Central Mountains, VII',
    coordinates: { x: 0, z: 0 },
    monumentStyle: 'jade_altar',
    accentHex: '#9A7432',
    omenOrNature: 'Sacred Central Pivot of Heaven & Earth',
    summary:
      'The principal eastern massif of sacred Mount Song at the heart of the Central Plains, crowned with ancient cypresses, white jade, and auspicious herbs.',
    historicalDescription: [
      'Known historically as the main summit of Songshan—the Central Sacred Peak (Zhongyue) of China’s Five Great Mountains—Mount Taishi anchors the geographic center of the entire Shan Hai Jing cosmos.',
      'Imperial astronomers measured the shadow of the summer solstice from its foothills to define the "Center of Heaven and Earth," while its slopes held sacred cedar groves and the medicinal Yumu plant said to soothe all sorrow.',
    ],
    originalChinese:
      '又东三十里，曰太室之山。其上有木焉，叶状如梨而赤理，其名曰栯木，服者不妒。有草焉，其状如葌，白华黑实，泽如蘡薁，其名曰䔄草，服之不昧。上多美石。',
    englishTranslation:
      'Thirty li farther east rises Mount Taishi. Upon it grows a tree with pear-like leaves and crimson grain named Yumu; whoever wears it knows no jealousy. There also grows an herb with white blossoms and glossy black berries named Yao grass; eating it keeps the mind ever clear. Its summit abounds in fine jade-stones.',
    appearanceOrGeography:
      'Central stone plateau crowned with a stepped ritual jade bi-disc altar overlooking all four cardinal directions.',
    culturalSignificance:
      'Geographic and ritual center of China’s Five Sacred Peaks (Songshan) and Bronze Age solstice observation.',
  },
  {
    id: 'bifang',
    catalogNumber: 'SHJ-C02',
    nameEn: 'Bifang',
    nameZh: '毕方',
    pinyin: 'Bìfāng',
    category: 'creature',
    realm: 'central',
    chapterZh: '西次三经 · 章莪之山',
    chapterEn: 'Classic of the Central & Western Mountains',
    coordinates: { x: 10, z: -6 },
    monumentStyle: 'avian_spirit',
    accentHex: '#C64028',
    omenOrNature: 'One-Legged Omen of Uncanny Fire',
    summary:
      'An azure-plumed, single-legged crane with vermilion markings and a white beak whose cry heralds mysterious wildfires across the realm.',
    historicalDescription: [
      'Inhabiting bare mineral peaks devoid of grass or trees, Bifang stands out as one of the sharpest visual inventions of early Chinese natural myth. Perched gracefully on a single slender leg, its deep blue feathers streaked with cinnabar red mimic the blue core and scarlet crest of an ember.',
      'In later Han dynasty accounts such as the Huainanzi, Bifang was associated with wood-essence fire spirits and served as an attendant beside the Yellow Emperor’s chariot during grand celestial processions.',
    ],
    originalChinese:
      '有鸟焉，其状如鹤，一足，赤文青质而白喙，名曰毕方，其鸣自叫也，见则其邑有讹火。',
    englishTranslation:
      'A bird dwells there shaped like a crane, with a single leg, crimson markings upon azure plumage, and a white beak. Named Bifang, its cry calls out its own name; wherever it is seen, uncanny fires break out in the settlements.',
    appearanceOrGeography:
      'One-legged crane-like spirit bird with azurite body feathers, vermilion markings, and ivory beak.',
    culturalSignificance:
      'Classical emblem of elemental fire vigilance and one of the most celebrated woodblock illustrations of the Ming editions.',
  },
  {
    id: 'denglin-grove',
    catalogNumber: 'SHJ-C03',
    nameEn: 'Denglin — Kua Fu’s Grove',
    nameZh: '邓林',
    pinyin: 'Dènglín',
    category: 'location',
    realm: 'central',
    chapterZh: '海外北经 · 大荒北经',
    chapterEn: 'Classic of the Central Highlands & Northern Wilderness',
    coordinates: { x: -10, z: 6 },
    monumentStyle: 'denglin_grove',
    accentHex: '#B66A5A',
    omenOrNature: 'Sacred Peach Forest Born of Heroic Sacrifice',
    summary:
      'The sprawling, blossom-laden peach forest that sprang forth where the sun-chasing giant Kua Fu cast down his staff at the moment of his passing.',
    historicalDescription: [
      'When the giant Kua Fu raced the descending sun across the sky to measure its light, he drank dry both the Yellow and Wei Rivers in his burning thirst. Collapsing before he could reach the Great Marsh, he dropped his wooden staff—which instantaneously took root and blossomed into Denglin, a verdant peach orchard stretching thousands of li.',
      'For generations of travelers and scholars, Denglin transformed Kua Fu’s tragedy into a monument of generosity: a shade-giving sanctuary nourishing all future wayfarers who dare to pursue the horizon.',
    ],
    originalChinese:
      '夸父与日逐走，入日；渴，欲得饮，饮于河、渭；河、渭不足，北饮大泽。未至，道渴而死。弃其杖，化为邓林。',
    englishTranslation:
      'Kua Fu raced in pursuit of the sun until he entered its very light. Consumed by thirst, he sought to drink and drained both the Yellow and Wei Rivers. Finding them insufficient, he headed north toward the Great Marsh, yet perished of thirst upon the road. The staff he cast aside transformed into the forest of Denglin.',
    appearanceOrGeography:
      'Sunlit central valley filled with ancient gnarled peach trees, blossom canopies, and a carved memorial altar.',
    culturalSignificance:
      'Iconic myth of human aspiration and the enduring legacy of striving beyond mortal limits.',
  },
  {
    id: 'paoxiao',
    catalogNumber: 'SHJ-C04',
    nameEn: 'Paoxiao — Taotie',
    nameZh: '狍鸮',
    pinyin: 'Páoxiāo',
    category: 'creature',
    realm: 'central',
    chapterZh: '北次二经 · 钩吾之山',
    chapterEn: 'Classic of the Central & Northern Mountains',
    coordinates: { x: 4, z: 9 },
    monumentStyle: 'guardian_beast',
    accentHex: '#7A5B3A',
    omenOrNature: 'Bronze-Age Guardian of Appetite & Ritual Warning',
    summary:
      'The archaic beast of Mount Gouwu with a ram’s body, human face, tiger fangs, and eyes set beneath its armpits—identified by commentators as the ritual Taotie.',
    historicalDescription: [
      'The Shan Hai Jing describes Paoxiao with eerie sculptural precision: a sheep’s body crowned by a human face, tiger teeth, human nails, and eyes staring out from beneath its armpits. Guo Pu explicitly equated this creature with the Taotie motif cast onto Shang and Zhou dynasty ritual bronze ding cauldrons.',
      'Far from mere ornament, the staring mask of the Taotie warned ancient rulers against insatiable greed while mediating the sacred threshold between ancestral spirits and the ritual banquet.',
    ],
    originalChinese:
      '钩吾之山，其上多玉，其下多铜。有兽焉，其状如羊身人面，其目在腋下，虎齿人爪，其音如婴儿，名曰狍鸮，是食人。',
    englishTranslation:
      'Upon Mount Gouwu, jade abounds on the heights and copper lies beneath. A beast dwells there with the body of a sheep and the face of a human; its eyes are set beneath its armpits, it has tiger fangs and human nails, and its cry resembles an infant. Named Paoxiao, it devours people.',
    appearanceOrGeography:
      'Curved-horned archaic guardian rendered in patinated ritual bronze and carved jade reliefs.',
    culturalSignificance:
      'Direct literary counterpart to the iconic Taotie zoomorphic mask of Shang and Zhou ritual bronzes.',
  },
  {
    id: 'fuzhu',
    catalogNumber: 'SHJ-C05',
    nameEn: 'Fuzhu — Four-Horned Deer',
    nameZh: '夫诸',
    pinyin: 'Fūzhū',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次三经 · 敖岸之山',
    chapterEn: 'Classic of the Central Mountains, III',
    placementMode: 'nested',
    parentHubId: 'mount-aoan',
    coordinates: { x: -9, z: -7 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D1C7B2',
    omenOrNature: 'Graceful White Deer Foretelling Great Floods',
    summary:
      'A serene, snow-white four-horned deer inhabiting Mount Ao’an; despite its gentle beauty, its sudden appearance warns nearby valleys of rising floodwaters.',
    historicalDescription: [
      'Standing in poetic contrast to fearsome flood monsters like Xiangliu, Fuzhu is one of the most delicate creatures in the Central Mountains. Pure white with four branching antlers, it carries no malice—yet its silent descent from the hills signals that rivers are about to overflow their banks.',
      'In modern and classical visual arts alike, Fuzhu’s serene four-antlered silhouette has made it a favorite emblem of water’s quiet, dual nature: life-giving yet inexorable.',
    ],
    originalChinese:
      '又东十里，曰敖岸之山，其阳多㻬琈之玉，其阴多赭、黄金。神熏池居之。是常出美玉。北望河林，其状如蒨如举。有兽焉，其状如白鹿而四角，名曰夫诸，见则其邑大水。',
    englishTranslation:
      'Ten li farther east stands Mount Ao’an, rich in jade on its southern slope and red ochre and gold on its northern side. A beast dwells there shaped like a white deer with four horns, named Fuzhu; wherever it appears, great floods inundate the district.',
    appearanceOrGeography:
      'Luminous white stag crowned with four delicate jade-tipped antlers on mossy river hills.',
    culturalSignificance:
      'Iconic symbol of flood vigilance and serene hydrological warning in the Central Plains.',
  },
  {
    id: 'ming-she',
    catalogNumber: 'SHJ-C06',
    nameEn: 'Ming She — Chiming Serpent',
    nameZh: '鸣蛇',
    pinyin: 'Míngshé',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次二经 · 鲜山',
    chapterEn: 'Classic of the Central Mountains, II',
    coordinates: { x: 11, z: 5 },
    monumentStyle: 'avian_spirit',
    accentHex: '#8E6D3B',
    omenOrNature: 'Four-Winged Serpent Whose Voice Rings Like Chimes',
    summary:
      'A four-winged serpent of the Xian River whose resonant call rings like struck stone chimes (qing), warning the settlements of approaching drought.',
    historicalDescription: [
      'Emerging from the golden-sanded Xian River in the Central Mountains, the Chiming Serpent combines avian wings with a serpentine body and an unmistakable musical voice echoing the ritual jade stone chimes of Zhou court orchestras.',
      'Paired in the very same chapter with the flood-bringing Hua Snake, Ming She reflects the ancient Central Plains balance between drought and deluge along the tributaries of the Yellow River.',
    ],
    originalChinese:
      '鲜水出焉，而北流注于伊水。其中多鸣蛇，其状如蛇而四翼，其音如磬，见则其邑大旱。',
    englishTranslation:
      'The Xian River rises here and flows north into the Yi River. In its waters dwell many Chiming Serpents, shaped like snakes yet with four wings; their voice rings like ritual stone chimes, and wherever they appear, severe drought strikes the district.',
    appearanceOrGeography:
      'Four-winged gilded bronze serpent gliding over clear central mountain tributaries.',
    culturalSignificance:
      'Memorable acoustic myth linking ritual jade chime music with weather portents.',
  },
  {
    id: 'hua-she',
    catalogNumber: 'SHJ-C07',
    nameEn: 'Hua She — Flood Serpent',
    nameZh: '化蛇',
    pinyin: 'Huàshé',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次二经 · 阳山',
    chapterEn: 'Classic of the Central Mountains, II',
    coordinates: { x: -3, z: 12 },
    monumentStyle: 'serpent_deity',
    accentHex: '#2F636B',
    omenOrNature: 'Human-Faced, Winged Water Spirit of Deluge',
    summary:
      'A strange amphibian spirit of the Yang River with a human face, jackal’s body, and bird wings that slithers like a snake and cries like a scolding voice, bringing sudden floods.',
    historicalDescription: [
      'Living in the river ravines of Mount Yang just south of the ancient capital region, Hua She blends four distinct realms—human visage, canine limbs, avian wings, and serpentine gait—to evoke the sudden, uncanny transformation of a calm stream into a raging torrent.',
      'Its name ("Transforming Serpent") hints at seasonal metamorphosis, echoing ancient Chinese natural philosophy in which river creatures shift form as yin waters swell.',
    ],
    originalChinese:
      '阳水出焉，而北流注于伊水。其中多化蛇，其状如人面而豺身，鸟翼而蛇行，其音如叱呼，见则其邑大水。',
    englishTranslation:
      'The Yang River rises here and flows northward into the Yi River. In its waters dwells the Hua Snake, with a human face, a jackal’s body, and bird wings, moving like a serpent; its voice sounds like a sharp shout, and whenever it is seen, great floods strike the settlement.',
    appearanceOrGeography:
      'Winged riverine creature of slate-teal and bronze coiling through central mountain gorges.',
    culturalSignificance:
      'Classic Yellow River basin water-spirit warning against seasonal valley flash floods.',
  },
  {
    id: 'mount-gumi',
    catalogNumber: 'SHJ-C08',
    nameEn: 'Mount Gumi',
    nameZh: '姑媱之山',
    pinyin: 'Gūyáo zhī Shān',
    category: 'location',
    realm: 'central',
    chapterZh: '中次七经 · 瑶草',
    chapterEn: 'Classic of the Central Mountains, VII',
    coordinates: { x: -1, z: -11 },
    monumentStyle: 'jade_altar',
    accentHex: '#B68A45',
    omenOrNature: 'Mountain of Emperor Yan’s Daughter & Fragrant Yao Herb',
    summary:
      'The luminous central peak where Emperor Yan’s daughter Yaoji transformed into the golden-blossomed Yao herb whose wearer becomes beloved by all.',
    historicalDescription: [
      'Along the southern ridge of the Central Mountains stands Mount Gumi, site of one of the most tender metamorphosis myths in the entire Shan Hai Jing. When the imperial maiden Yaoji passed away before marriage, her spirit did not vanish—it bloomed forth as the immortal Yao grass with overlapping leaves, yellow flowers, and delicate dodder-like fruit.',
      'Centuries later, the poet Song Yu drew upon this myth in the famous Rhapsody on the Goddess of Mount Wu (Gaotang Fu), making Yaoji the immortal muse of drifting clouds and morning rain.',
    ],
    originalChinese:
      '又东二百里，曰姑媱之山。帝女死焉，其名曰女尸，化为䔄草，其叶胥成，其华黄，其实如菟丘，服之媚于人。',
    englishTranslation:
      'Two hundred li farther east rises Mount Gumi. The Emperor’s daughter passed away there—named Nüshi—and transformed into the Yao herb. Its leaves grow in layered pairs, its blossoms are golden yellow, and its fruit resembles dodder seed; whoever wears it wins the affection of all.',
    appearanceOrGeography:
      'Fragrant terraced central ridge crowned with golden-blossomed groves and a jade memorial shrine.',
    culturalSignificance:
      'Origin of the Goddess of Mount Wu literary tradition and China’s quintessential floral metamorphosis myth.',
  },
];

export const CORE_ATLAS_ENTITIES: readonly ShanHaiEntity[] = RAW_CORE_ENTITIES.map((entity) => ({
  ...entity,
  packId: 'core-atlas',
  placementMode: (entity as Partial<ShanHaiEntity>).placementMode ?? 'world',
}));

export const REALM_LOOKUP: Record<string, RealmMetadata> = Object.fromEntries(
  REALM_METADATA.map((r) => [r.id, r]),
);
