import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Celestial Marvels & Ancient Peoples (山海灵迹群国志)
 * Twenty-four canonical entries spanning the Mountain, Sea, and Great Wilderness Scrolls:
 * - 16 World landmarks (Inner peaks, Outer sovereigns & overseas nations)
 * - 4 Sea & Coastal entries (`placementMode: 'sea'`)
 * - 4 Nested Hub Inhabitants (`placementMode: 'nested'`)
 */
export const CELESTIAL_REALMS_ENTITIES: readonly ShanHaiEntity[] = [
  // ================= SCROLL 1 · 南山经 =================
  {
    id: 'yong-owl',
    catalogNumber: 'SHJ-CR01',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Yong — Four-Eyed Drought Owl',
    nameZh: '颙',
    pinyin: 'Yóng',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次三经 · 令丘之山',
    chapterEn: 'Classic of the Southern Mountains, III',
    coordinates: { x: -14.0, z: 32.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#C27438',
    omenOrNature: 'Four-Eyed Human-Faced Owl Herald of Great Drought',
    summary:
      'A tawny horned owl perching atop fire-veined Mount Lingqiu with a pale human face, four amber eyes, and tufted ears, calling out its own name before searing droughts.',
    historicalDescription: [
      'Nesting upon Mount Lingqiu where valley fires never extinguish ("中谷之火无冬夏"), the Yong combines nocturnal owl plumage with eerie human-like symmetry.',
      'Its four gleaming eyes scan sunlit southern horizons for scorched fields, serving as a stark drought counterpart to southern flood spirits.',
    ],
    originalChinese:
      '令丘之山，无草木，多火。其南有谷焉，曰中谷，条风自是出。有鸟焉，其状如枭，人面四目而有耳，其名曰颙，其鸣自号也，见则天下大旱。',
    englishTranslation:
      'Mount Lingqiu has neither grass nor trees, and abounds in fire... There is a bird there shaped like an owl, with a human face, four eyes, and ears; named Yong, it cries its own name, and where seen the realm suffers great drought.',
    appearanceOrGeography:
      'Bronze-feathered eared owl with a carved pale human mask and four glowing amber eyes.',
    culturalSignificance:
      'Canonical southern drought-augury bird illustrating early Shang-Zhou climate omen lore.',
  },
  {
    id: 'lu-fish',
    catalogNumber: 'SHJ-CR02',
    packId: 'celestial-realms',
    placementMode: 'sea',
    nameEn: 'Lu Fish — Wing-Ribbed Ox-Fish',
    nameZh: '鯥',
    pinyin: 'Lù',
    category: 'creature',
    realm: 'south',
    chapterZh: '南山经 · 柢山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: -20.0, z: 52.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#48887F',
    omenOrNature: 'Hibernating Amphibian Ox-Fish of Southern Shores',
    summary:
      'An amphibious coastal prodigy resembling a plump ox with a coiling serpent tail and feathered wings beneath its ribs, hibernating in winter and stirring in summer.',
    historicalDescription: [
      'Found along barren, water-rich Mount Di where southern slopes meet warm bays, the Lu Fish bridges terrestrial cattle and oceanic serpents.',
      'Classical herbal commentators praised its flesh as an efficacious remedy against lingering bodily swellings.',
    ],
    originalChinese:
      '柢山，多水，无草木。有鱼焉，其状如牛，陵居，蛇尾有翼，其羽在魼下，其音如留牛，其名曰鯥，冬死而夏生，食之无肿疾。',
    englishTranslation:
      'Mount Di abounds in water and lacks vegetation. There is a fish there shaped like an ox that dwells on shore slopes, with a serpent tail and wings beneath its ribs; crying like a lowing ox, it is called Lu, hibernates in winter and revives in summer, and eating it cures swellings.',
    appearanceOrGeography:
      'Jade-bronze bovine-bodied sea creature sporting rib-mounted feathered wings and a coiled serpent tail.',
    culturalSignificance:
      'Celebrated seasonal-dormancy prodigy from the opening scroll of the Mountain Classic.',
  },

  // ================= SCROLL 2 · 西山经 =================
  {
    id: 'qinyuan',
    catalogNumber: 'SHJ-CR03',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Qinyuan — Venomous Bee-Bird of Kunlun',
    nameZh: '钦原',
    pinyin: 'Qīnyuán',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 昆仑之丘',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -20.0, z: 12.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#D8A236',
    omenOrNature: 'Mandarin-Duck-Sized Stinging Guardian of Kunlun’s Flank',
    summary:
      'A fierce winged insect-bird guarding Mount Kunlun’s approaches—as large as a mandarin duck and banded like a hornet, whose sting withers ancient trees and fells beasts instantly.',
    historicalDescription: [
      'Patrolling the jade terraces outside Xiwangmu’s western sanctuary alongside Yingzhao and Luwu, Qinyuan served as a living biological barrier keeping trespassers from Kunlun.',
      'Its fusion of avian size with a hornet’s banded abdomen and barbed tail made it one of the most memorable hazards of the Western Classic.',
    ],
    originalChinese:
      '昆仑之丘……有鸟焉，其状如蜂，大如鸳鸯，名曰钦原，蠚鸟兽则死，蠚木则枯。',
    englishTranslation:
      'Upon the Mound of Kunlun there is a bird shaped like a hornet, as large as a mandarin duck, named Qinyuan; when it stings birds or beasts they perish, and when it stings trees they wither.',
    appearanceOrGeography:
      'Gold-and-obsidian banded giant hornet-bird poised with barbed stinger over Kunlun quartz.',
    culturalSignificance:
      'Iconic guardian sentinel of Mount Kunlun’s outer defenses.',
  },
  {
    id: 'gu-zhongshan',
    catalogNumber: 'SHJ-CR04',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Gu — Dragon-Son of Mount Zhong',
    nameZh: '鼓',
    pinyin: 'Gǔ',
    category: 'creature',
    realm: 'north',
    chapterZh: '西次三经 · 钟山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: 3.8, z: -33.2 },
    monumentStyle: 'serpent_deity',
    accentHex: '#B64B38',
    omenOrNature: 'Human-Faced Dragon Offspring Transformed into the Jun Hawk',
    summary:
      'The proud dragon-bodied, human-faced son of Mount Zhong who conspired with Qinpi to slay Baojiang on Kunlun’s sunny slope and was bound east of the peak in a crimson sky-whirl.',
    historicalDescription: [
      'Before later retellings merged Mount Zhong solely with Zhulong, the Western Classic preserves Gu as Zhongshan’s own tragic dragon-son ("钟山，其子曰鼓").',
      'Condemned by the Supreme Sovereign on the Cliff of Yiyao, Gu transformed into a red-footed, white-beaked Jun hawk whose appearance heralds drought.',
    ],
    originalChinese:
      '钟山，其子曰鼓，其状如人面而龙身，是与钦䲹杀葆江于昆仑之阳，帝乃戮之钟山之东曰瑶之崖。钦䲹化为大鹗……鼓亦化为鵕鸟。',
    englishTranslation:
      'Mount Zhong’s son is named Gu, resembling a human face on a dragon body; together with Qinpi he slew Baojiang on the sunlit slope of Kunlun, and the Sovereign executed them east of Mount Zhong at Yiyao Cliff, where Gu transformed into the Jun hawk.',
    appearanceOrGeography:
      'Coiling crimson-and-jade serpent-dragon rearing a solemn human deity visage atop slate crags.',
    culturalSignificance:
      'Primary mythological murder-and-metamorphosis epic linking Mount Zhong and Kunlun.',
  },
  {
    id: 'ranyi-fish',
    catalogNumber: 'SHJ-CR05',
    packId: 'celestial-realms',
    placementMode: 'sea',
    nameEn: 'Ranyi Fish — Six-Footed Dream-Warding Fish',
    nameZh: '冉遗之鱼',
    pinyin: 'Rǎnyízhīyú',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次四经 · 英鞮之山',
    chapterEn: 'Classic of the Western Mountains, IV',
    coordinates: { x: -63.5, z: 11.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#3B8A7E',
    omenOrNature: 'Serpent-Headed Aquatic Chimera Banishing Nightmares',
    summary:
      'A sleek six-footed fish from the western Marsh of Lingyang sporting a horned serpent head and keen eyes shaped like horse ears, prized for granting untroubled sleep.',
    historicalDescription: [
      'Dwelling in the Wan River as it flows north into Lingyang Marsh near the Western Sea, the Ranyi Fish unites reptile, mammal, and aquatic anatomy.',
      'Classical texts cherish it as a benign nocturnal talisman ("食之使人不眯"), driving away bad dreams and misfortune.',
    ],
    originalChinese:
      '英鞮之山……涴水出焉，而北流注于陵羊之泽。是多冉遗之鱼，鱼身蛇首六足，其目如马耳，食之使人不眯，可以御凶。',
    englishTranslation:
      'Mount Yingdi: the Wan River issues here and flows north into Lingyang Marsh. There abound Ranyi Fish, with fish bodies, serpent heads, six feet, and eyes like horse ears; eating them prevents nightmares and wards off evil.',
    appearanceOrGeography:
      'Emerald-scaled six-footed fish raising a crested serpent head with tall horse-ear eye-ridges above western surf.',
    culturalSignificance:
      'Celebrated ancient nightmare-warding prodigy of western marshland folklore.',
  },

  // ================= SCROLL 3 · 北山经 =================
  {
    id: 'huanshu',
    catalogNumber: 'SHJ-CR06',
    packId: 'celestial-realms',
    placementMode: 'nested',
    parentHubId: 'mount-dai',
    nameEn: 'Huanshu — Fire-Warding Unicorn Steed',
    nameZh: '䑏疏',
    pinyin: 'Huānshū',
    category: 'creature',
    realm: 'north',
    chapterZh: '北山经 · 带山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: 4.0, z: -24.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#E0DED4',
    omenOrNature: 'Auspicious Single-Horned Steed Repelling Wildfire',
    summary:
      'An ivory-white armored northern steed crowned with a carved spiral horn upon Mount Dai; keeping it near wards off raging fires from hearth and ridge.',
    historicalDescription: [
      'Appearing in the opening northern scroll on jade-and-stone-clad Mount Dai, Huanshu stands alongside the Bo Steed among China’s earliest canonical unicorn traditions.',
      'Guo Pu explained "一角有错" as fine engraved ridges spiraling up its single ivory horn.',
    ],
    originalChinese:
      '又北三百里，曰带山，其上多玉，其下多青碧。有兽焉，其状如马，一角有错，其名曰䑏疏，可以辟火。',
    englishTranslation:
      'Three hundred li further north is Mount Dai, rich in jade above and blue-green jasper below. There is a beast shaped like a horse with one grooved horn, named Huanshu, which wards off fire.',
    appearanceOrGeography:
      'Snow-white northern stallion raising a gilded spiral unicorn horn above jasper-veined foothills.',
    culturalSignificance:
      'Earliest fire-protection unicorn motif in Chinese mythological bestiaries.',
  },
  {
    id: 'xiuxiu-fish',
    catalogNumber: 'SHJ-CR07',
    packId: 'celestial-realms',
    placementMode: 'sea',
    nameEn: 'Xiuxiu Fish — Ten-Winged Magpie Fish',
    nameZh: '鰼鰼之鱼',
    pinyin: 'Xíxízhīyú',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次三经 · 涿光之山',
    chapterEn: 'Classic of the Northern Mountains, III',
    coordinates: { x: -24.0, z: -48.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#4E7D96',
    omenOrNature: 'Ten-Winged Fire-Shielding Prodigy of the Northern Waters',
    summary:
      'A miraculous magpie-shaped marine creature sweeping across northern swells on ten feathered wings tipped with gleaming scales, extinguishing fire wherever it flies.',
    historicalDescription: [
      'Spilling down Mount Zhuoguang’s Xiao River toward northern estuaries, the Xiuxiu pairs avian grace with aquatic armor—every scale perched neatly at the tip of a wing feather.',
      'Like Huanshu on land, Xiuxiu serves as an aquatic safeguard against conflagration ("可以御火").',
    ],
    originalChinese:
      '涿光之山，嚣水出焉，而西流注于河。其中多鰼鰼之鱼，其状如鹊而十翼，鳞皆在羽端，可以御火。',
    englishTranslation:
      'From Mount Zhuoguang the Xiao River flows west into the Yellow River. In it abound Xiuxiu Fish, shaped like magpies yet possessing ten wings with all their scales set at the feather tips; they can repel fire.',
    appearanceOrGeography:
      'Sleek black-and-pearl magpie-fish fanning ten scale-tipped wings across northern surf.',
    culturalSignificance:
      'Dazzling numerical anatomy marvel paired with Huanshu in ancient fire-warding charms.',
  },

  // ================= SCROLL 4 · 东山经 =================
  {
    id: 'lingling',
    catalogNumber: 'SHJ-CR08',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Lingling — Tiger-Striped Flood Ox',
    nameZh: '軨軨',
    pinyin: 'Línglíng',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次二经 · 空桑之山',
    chapterEn: 'Classic of the Eastern Mountains, II',
    coordinates: { x: 20.0, z: -14.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#C97B36',
    omenOrNature: 'Striped Eastern Bovine Omen of Rising Floodwaters',
    summary:
      'A broad-shouldered ox marked with blazing tiger stripes atop barren Mount Kongsang, whose resonant lowing warns eastern valleys of impending floods.',
    historicalDescription: [
      'Mount Kongsang—famous in later legend as a hollow mulberry birthplace of sage rulers—hosts this lone striped guardian above the Bohai Gulf.',
      'Its tiger-patterned hide visually links terrestrial power with seasonal monsoon deluge.',
    ],
    originalChinese:
      '东次二经之首，曰空桑之山，北临食水，东望沮吴，南望沙陵，西望湣泽。有兽焉，其状如牛而虎文，其音如钦，其名曰軨軨，其鸣自訆，见则天下大水。',
    englishTranslation:
      'First of the Second Eastern Mountain Scroll is Mount Kongsang... There is a beast there shaped like an ox with tiger stripes; its sound is like groaning, named Lingling, it calls its own name, and where seen the realm suffers great floods.',
    appearanceOrGeography:
      'Tiger-striped amber bull bracing curved horns over an eastern coastal cliff overlooking Bohai.',
    culturalSignificance:
      'Headlining creature of the Second Eastern Mountain Scroll linking Mount Kongsang to flood lore.',
  },
  {
    id: 'dongdong',
    catalogNumber: 'SHJ-CR09',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Dongdong — Pearl-Crested Boar of Mount Tai',
    nameZh: '狪狪',
    pinyin: 'Dòngdòng',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次四经 · 泰山',
    chapterEn: 'Classic of the Eastern Mountains, IV',
    coordinates: { x: 30.0, z: 8.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D8B364',
    omenOrNature: 'Luminous Pearl-Bearing Swine of Sacred Eastern Mount Tai',
    summary:
      'A stout tusked boar patrolling the gold-and-jade ridges of eastern Mount Tai while bearing a glowing white pearl set cleanly upon its brow.',
    historicalDescription: [
      'While imperial Mount Tai later became China’s supreme summit of state Feng-Shan sacrifices, in the Shan Hai Jing it first appears as a wild eastern peak guarded by the pearl-crowned Dongdong.',
      'Its luminous forehead pearl embodies the hidden mineral wealth ("上多玉，下多金") of the eastern mountains.',
    ],
    originalChinese:
      '东次四经之首，曰泰山，其上多玉，其下多金。有兽焉，其状如豚而有珠，名曰狪狪，其鸣自訆。',
    englishTranslation:
      'First of the Fourth Eastern Mountain Scroll is Mount Tai, rich in jade above and gold below. There is a beast shaped like a boar yet bearing a pearl, named Dongdong, which calls out its own name.',
    appearanceOrGeography:
      'Bronze-bristled wild boar bearing a glowing pearl crest atop stepped Mount Tai granite.',
    culturalSignificance:
      'Earliest mythological inhabitant recorded on sacred Mount Tai in classical geography.',
  },

  // ================= SCROLLS 6-9 · 海外四经 =================
  {
    id: 'jiaojing-country',
    catalogNumber: 'SHJ-CR10',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Cross-Shinned Country',
    nameZh: '交胫国',
    pinyin: 'Jiāojìngguó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经 · 交胫国',
    chapterEn: 'Classic Beyond the Southern Sea',
    coordinates: { x: 45.0, z: 79.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#3C886F',
    omenOrNature: 'Agile Curved-Limbed Islanders of the Southern Archipelago',
    summary:
      'An overseas southern island nation east of Pierced-Chest Country whose inhabitants walk and dance upon gracefully bowed, cross-ankled shins.',
    historicalDescription: [
      'Grouped among the famed bodily marvels of the Southern Sea alongside Winged Folk and Long-Armed Fishers, the Cross-Shinned Folk were later glossed by Guo Pu as supple of knee and ankle.',
      'Woodblock illustrated editions traditionally depict two tall figures striding with braided legs beside their coastal sanctuary.',
    ],
    originalChinese:
      '交胫国在其东，其为人交胫。',
    englishTranslation:
      'The Cross-Shinned Country lies to the east of them; its people have legs crossed at the shins.',
    appearanceOrGeography:
      'Southern timber-and-jade island pavilion fronted by a sculpted figure with intertwined curved shins.',
    culturalSignificance:
      'Beloved staple of Ming-Qing illustrated overseas ethnographies and world maps.',
  },
  {
    id: 'nuchou',
    catalogNumber: 'SHJ-CR11',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Nüchou — Shamaness Under Ten Suns',
    nameZh: '女丑',
    pinyin: 'Nǚchǒu',
    category: 'creature',
    realm: 'west',
    chapterZh: '海外西经 · 大荒西经',
    chapterEn: 'Beyond the Western Sea · Great Wilderness West',
    coordinates: { x: -88.0, z: 30.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#D8632B',
    omenOrNature: 'Sacred Rain-Priestess Scorched by Ten Blazing Suns',
    summary:
      'A revered western shamaness standing atop a mountain ridge south of Shaman Xian, raising her right sleeve to shield her face beneath ten relentless blazing suns.',
    historicalDescription: [
      'Scholars identify Nüchou’s dramatic sun-baked ordeal with archaic rain-making exposure rites ("暴巫"), where a sacred priestess stood under scorching skies to plead for rain.',
      'The text places Shaman Xian explicitly north of Nüchou and notes a giant sea crab beside her peak.',
    ],
    originalChinese:
      '女丑之尸，生而十日炙杀之。在丈夫北。以右手障其面。十日居上，女丑居山之上。',
    englishTranslation:
      'The remains of Nüchou: while alive she was scorched to death by the ten suns. She stands north of the Country of Husbands, shielding her face with her right hand; the ten suns blaze overhead while Nüchou stands atop the mountain.',
    appearanceOrGeography:
      'Ceremonial bronze-robed shamaness shielding her brow beneath an overhead arc of blazing solar discs.',
    culturalSignificance:
      'Vivid testimony to ancient Chinese drought-sacrificial shamanism and ten-sun mythology.',
  },
  {
    id: 'yibi-country',
    catalogNumber: 'SHJ-CR12',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'One-Armed Country',
    nameZh: '一臂国',
    pinyin: 'Yībìguó',
    category: 'location',
    realm: 'west',
    chapterZh: '海外西经 · 大荒西经',
    chapterEn: 'Beyond the Western Sea · Great Wilderness West',
    coordinates: { x: -104.0, z: 14.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#BA8B3E',
    omenOrNature: 'Single-Limbed Western Riders of One-Eyed Striped Steeds',
    summary:
      'An austere highland nation on the western frontier south of Qigong whose people possess a single arm, one eye, and one nostril, riding golden tiger-striped horses of matching symmetry.',
    historicalDescription: [
      'Positioned south of Qigong’s flying-chariot artisans and north of the Three-Bodied Folk in the Overseas Western Scroll, the One-Armed Folk are famously paired with single-sided "Qiji" beasts—two individuals cooperating side by side.',
      'Their mountain shrine celebrates symmetry and partnership across all things half-formed.',
    ],
    originalChinese:
      '一臂国在其北，一臂、一目、一鼻孔。有黄马虎文，一目而一手。',
    englishTranslation:
      'The One-Armed Country lies north of them; its people have one arm, one eye, and one nostril. There are also yellow horses with tiger stripes, having one eye and one foreleg.',
    appearanceOrGeography:
      'Highland stone terrace topped by a single-armed, single-eyed sentinel beside a tiger-striped steed.',
    culturalSignificance:
      'Classic emblem of cosmic complementarity in the Overseas Western Scroll.',
  },
  {
    id: 'wuchang-country',
    catalogNumber: 'SHJ-CR13',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Hollow-Bellied Country',
    nameZh: '无肠国',
    pinyin: 'Wúchángguó',
    category: 'location',
    realm: 'north',
    chapterZh: '海外北经 · 大荒北经',
    chapterEn: 'Beyond the Northern Sea · Great Wilderness North',
    coordinates: { x: -4.0, z: -74.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#638092',
    omenOrNature: 'Tall Northern Islanders Dwelling West of Long-Eared Folk',
    summary:
      'A tall, slender northern coastal people positioned immediately west of the Long-Eared Country, renowned in legend for living without intestines so food passes straight through.',
    historicalDescription: [
      'In the Northern Overseas Scroll, Wuchang forms a key geographical milestone linking the Deep-Eyed Country and Long-Eared Country along the northern rim.',
      'Traditional woodcuts portray tall, serene figures standing outside wind-swept slate watchtowers.',
    ],
    originalChinese:
      '无肠之国在深目东，其为人长而无肠。',
    englishTranslation:
      'The Country Without Intestines lies east of the Deep-Eyed Country; its people are tall and possess no intestines.',
    appearanceOrGeography:
      'Tall northern slate watch-pavilion paired with an elongated translucent-jade guardian figure.',
    culturalSignificance:
      'Famous northern ethnographic marvel anchoring the Overseas North geographic sequence.',
  },
  {
    id: 'heichi-country',
    catalogNumber: 'SHJ-CR14',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Black-Teeth Country',
    nameZh: '黑齿国',
    pinyin: 'Hēichǐguó',
    category: 'location',
    realm: 'east',
    chapterZh: '海外东经 · 大荒东经',
    chapterEn: 'Beyond the Eastern Sea · Great Wilderness East',
    coordinates: { x: 92.0, z: 46.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#2F6C5D',
    omenOrNature: 'Rice-Eating Eastern Folk Handling Crimson & Green Serpents',
    summary:
      'A famed maritime kingdom directly south of Fusang’s Tang Valley where dark-skinned rice farmers feast calmly while keeping one crimson and one green serpent coiled beside them.',
    historicalDescription: [
      'Used as the canonical southern compass anchor for Fusang ("汤谷上有扶桑... 在黑齿北"), Black-Teeth Country is one of the best-attested eastern nations across ancient Chinese histories.',
      'Its dual crimson and azure-green serpents mirror the shamanic snake mastery seen among Shaman Xian and Yuqiang.',
    ],
    originalChinese:
      '黑齿国在其北，为人黑，食稻啖蛇，一赤一青，在其旁。',
    englishTranslation:
      'The Black-Teeth Country lies north of them; its people are dark-skinned, eat rice and feed on serpents, keeping one red and one green snake at their side.',
    appearanceOrGeography:
      'Eastern coastal bamboo pavilion flanked by twin coiling crimson and emerald serpents over golden rice sheaves.',
    culturalSignificance:
      'Landmark maritime nation referenced in early East Asian ethnography and solar geography.',
  },
  {
    id: 'xuangu-country',
    catalogNumber: 'SHJ-CR15',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Black-Legged Country',
    nameZh: '玄股国',
    pinyin: 'Xuángǔguó',
    category: 'location',
    realm: 'east',
    chapterZh: '海外东经 · 大荒东经',
    chapterEn: 'Beyond the Eastern Sea · Great Wilderness East',
    coordinates: { x: 102.0, z: -24.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#355D7A',
    omenOrNature: 'Fish-Clad Eastern Mariners Escorted by Twin Water Birds',
    summary:
      'Sea-faring eastern islanders clad in shimmering scaled fish skins from the waist up and blackened below the knee, soaring over inlets escorted by twin winged water birds.',
    historicalDescription: [
      'Literally "Black-Thighs Country," its inhabitants sewed iridescent fish-hide garments and domesticated gulls and sea birds ("使两鸟夹之") as hunting companions.',
      'Seated among the northeastern sea islets between Penglai and Wang Hai, they reflect archaic coastal fishing cultures.',
    ],
    originalChinese:
      '玄股之国在其北，其为人衣鱼食䳼，使两鸟夹之。',
    englishTranslation:
      'The Country of Black-Thighs lies to the north; its people wear fish skins, eat water-gulls, and keep two birds flanking them under their arms.',
    appearanceOrGeography:
      'Coastal timber-and-slate sea shrine fronted by a fish-scale-robed mariner flanked by twin outstretched sea birds.',
    culturalSignificance:
      'Vivid portrait of fish-skin attire and trained hunting seabirds in ancient eastern myth.',
  },
  {
    id: 'maomin-country',
    catalogNumber: 'SHJ-CR16',
    packId: 'celestial-realms',
    placementMode: 'sea',
    nameEn: 'Hairy Folk Country',
    nameZh: '毛民国',
    pinyin: 'Máomínguó',
    category: 'location',
    realm: 'east',
    chapterZh: '海外东经 · 大荒北经',
    chapterEn: 'Beyond the Eastern Sea · Great Wilderness North',
    coordinates: { x: 66.0, z: -32.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#7A634A',
    omenOrNature: 'Fleece-Clad Archipelago Dwellers Guided by Four Birds',
    summary:
      'A reclusive island people living out amid Eastern Sea reefs, covered from brow to heel in thick golden-brown hair and attended by four soaring sea birds.',
    historicalDescription: [
      'Explicitly described in Guo Pu’s commentary as dwelling upon oceanic islands ("居大海中"), the Hairy Folk bridged mainland coastal lore and misty eastern archipelagos.',
      'In the Great Wilderness Scroll, they descend from the Yi clan, cultivate millet, and command four birds.',
    ],
    originalChinese:
      '毛民之国在其北，为人身生毛。一曰在玄股北。依姓，食黍，使四鸟。',
    englishTranslation:
      'The Country of the Hairy Folk lies north of them; its people have hair growing over their bodies. Another account places them north of Black-Thighs; of the Yi surname, they eat millet and command four birds.',
    appearanceOrGeography:
      'Sea-girt basalt island shrine topped by a fleece-cloaked guardian orbited by four gliding seabirds.',
    culturalSignificance:
      'Renowned maritime island legend featured in every major historical map of eastern seas.',
  },

  // ================= SCROLLS 10-18 · 海内 & 大荒经 =================
  {
    id: 'guilin-cassias',
    catalogNumber: 'SHJ-CR17',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Eight Cassia Trees of Guilin',
    nameZh: '桂林八树',
    pinyin: 'Guìlín Bāshù',
    category: 'location',
    realm: 'south',
    chapterZh: '海内南经 · 桂林八树',
    chapterEn: 'Classic Within the Southern Sea',
    coordinates: { x: 8.0, z: 88.0 },
    monumentStyle: 'denglin_grove',
    accentHex: '#C89238',
    omenOrNature: 'Eight Colossal Aromatic Cassia Trunks Forming an Entire Forest',
    summary:
      'Eight towering evergreen cassia trees east of Fanyu whose vast intertwined emerald boughs and golden-cinnamon blossoms suffice by themselves to form an entire sacred forest.',
    historicalDescription: [
      'Standing beside southern maritime routes in the Scroll Within the Southern Sea, these eight colossal trees became the poetic archetype of southern aromatic cassia groves.',
      'Guo Pu remarked in awe that eight trees alone constituted a forest ("八树而成林，信其大也")—a living southern counterpart to northern Xunmu.',
    ],
    originalChinese:
      '桂林八树，在番隅东。八树而成林，信其大也。',
    englishTranslation:
      'The Eight Cassia Trees of Guilin stand east of Fanyu; eight trees alone form an entire forest, bearing witness to their immense scale.',
    appearanceOrGeography:
      'Eight distinct bronze-barked cassia trunks rising around a fragrant jade terrace under golden-blossomed canopies.',
    culturalSignificance:
      'Iconic southern botanical wonder giving eternal mythic luster to the name Guilin ("Cassia Forest").',
  },
  {
    id: 'shaohao',
    catalogNumber: 'SHJ-CR18',
    packId: 'celestial-realms',
    placementMode: 'nested',
    parentHubId: 'mount-changliu',
    nameEn: 'Shaohao — White Sovereign of the West',
    nameZh: '白帝少昊',
    pinyin: 'Shàohào',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 长留之山 · 大荒东经',
    chapterEn: 'Western Mountains, III · Great Wilderness East',
    coordinates: { x: -96.0, z: -8.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#D9D6CE',
    omenOrNature: 'Autumn Sovereign Governing Evening Sunset & Avian Realms',
    summary:
      'The White Sovereign enthroned inside Wanshi Palace on Mount Changliu, regulating the slant of the setting sun while commanding patterned-plume birds and tigers.',
    historicalDescription: [
      'Appearing in both the Western Mountain Classic as Lord of Returning Sunset Rays ("主司反景") and in Great Wilderness East as founder of an eastern coastal bird kingdom who nurtured young Zhuanxu, Shaohao bridges West and East.',
      'On his western sanctuary, every bird bears patterned crowns and every beast wears patterned tails.',
    ],
    originalChinese:
      '又西二百里，曰长留之山，其神白帝少昊居之。其兽皆文尾，其鸟皆文首。是多文玉石，实惟员神磈氏之宫。是神也，主司反景。',
    englishTranslation:
      'Two hundred li further west stands Mount Changliu, where the spirit White Sovereign Shaohao dwells. All its beasts have patterned tails and all its birds patterned heads; rich in veined jade, it is the palace of Yuanshen, and this god governs the slanting evening rays.',
    appearanceOrGeography:
      'White-and-gold armored sovereign holding a sunset sundial-ring beside carved avian standards.',
    culturalSignificance:
      'One of the Five Celestial Emperors, patron of autumn, twilight rays, and the hundred-bird kingdom.',
  },
  {
    id: 'houji',
    catalogNumber: 'SHJ-CR19',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Houji — Lord of the Hundred Grains',
    nameZh: '后稷',
    pinyin: 'Hòujì',
    category: 'creature',
    realm: 'south',
    chapterZh: '海内经 · 大荒西经',
    chapterEn: 'Classic Within Seas · Great Wilderness West',
    coordinates: { x: -36.0, z: 98.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#DFA83A',
    omenOrNature: 'Ancestral Deity Who Bestowed Grain & Plowing Upon Humanity',
    summary:
      'The benevolent Sovereign of Millet resting beside lush Duguang Plain, where rich self-sowing beans, rice, broomcorn, and millet bloom effortlessly through winter and summer.',
    historicalDescription: [
      'Honored across the Shan Hai Jing as grandson/son of Di Jun (or Jiang Yuan) and founder of Zhou agriculture, Houji brought the hundred grains down from Heaven to feed mortal realms.',
      'His sacred tomb in Duguang Plain marks the cosmic center of abundance where luan birds sing of their own accord.',
    ],
    originalChinese:
      '西南黑水之间，有都广之野，后稷葬焉……帝俊生后稷，稷降以百谷。',
    englishTranslation:
      'Between the southwestern reaches of the Black River lies the Plain of Duguang, where Houji is buried... Di Jun begot Houji, and Ji sent down the hundred grains to earth.',
    appearanceOrGeography:
      'Golden-robed agrarian sovereign cradling twin jade-and-gold grain sheaves atop terraced harvest stone.',
    culturalSignificance:
      'Supreme agricultural culture-hero and revered royal ancestor in early Chinese civilization.',
  },
  {
    id: 'yanwei',
    catalogNumber: 'SHJ-CR20',
    packId: 'celestial-realms',
    placementMode: 'world',
    nameEn: 'Yanwei — Twin-Headed Purple-Robed Serpent',
    nameZh: '延维',
    pinyin: 'Yánwéi',
    category: 'creature',
    realm: 'north',
    chapterZh: '海内经 · 延维',
    chapterEn: 'Classic Within the Seas',
    coordinates: { x: -40.0, z: -96.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#7E4A8A',
    omenOrNature: 'Twin-Headed Purple-Robed Deity Conferring Supreme Hegemony',
    summary:
      'A mysterious chariot-shaft-length serpent spirit bearing human heads at both ends, clad in deep imperial purple robes and felt crowns, heralding sovereign hegemony.',
    historicalDescription: [
      'Recorded in the final scroll ("海内经") as an auspicious omen seen by Duke Huan of Qi, Yanwei ("Weishe") wears royal purple ("衣紫衣") and twin felt caps.',
      'Its symmetry—two opposite human heads crowning a single coiled purple serpent body—evokes the intertwined Fuxi-Nüwa cosmology of early stone reliefs.',
    ],
    originalChinese:
      '有神焉，人首蛇身，长如辕，左右有首，衣紫衣，冠旃冠，名曰延维，人主得而飨食之，伯天下。',
    englishTranslation:
      'There is a spirit with a human head and serpent body, long as a chariot shaft, having heads on both left and right, wearing purple robes and felt caps; named Yanwei, a ruler who sacrifices to it achieves hegemony over all under heaven.',
    appearanceOrGeography:
      'Purple-robed coiled serpent deity bearing two opposite felt-crowned human heads over dark northern jade.',
    culturalSignificance:
      'Iconic twin-headed sovereignty spirit echoed in Han funerary carvings and state augury.',
  },

  // ================= 4 NESTED HUB SATELLITES =================
  {
    id: 'guanguan',
    catalogNumber: 'SHJ-CR21',
    packId: 'celestial-realms',
    placementMode: 'nested',
    parentHubId: 'mount-qingqiu',
    nameEn: 'Guanguan — Scolding Clarity-Dove',
    nameZh: '灌灌',
    pinyin: 'Guànguàn',
    category: 'creature',
    realm: 'south',
    chapterZh: '南山经 · 青丘之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: 0.0, z: 26.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#639C89',
    omenOrNature: 'Qingqiu Dove Whose Cry & Feather Dispel Delusion',
    summary:
      'A jade-breasted mountain dove fluttering along Mount Qingqiu beside the Nine-Tailed Fox, sounding a brisk scolding call ("呵") and lending unclouded clarity to travelers.',
    historicalDescription: [
      'Named directly alongside the Nine-Tailed Fox in the very same paragraph on Mount Qingqiu, Guanguan offers mental lucidity ("佩之不惑") against southern mountain mists and illusions.',
      'Ancient scholars prized its plume as a talisman of clear judgment.',
    ],
    originalChinese:
      '青丘之山……有鸟焉，其状如鸠，其音若呵，名曰灌灌，佩之不惑。',
    englishTranslation:
      'Upon Mount Qingqiu there is a bird shaped like a turtledove whose call sounds like a sharp scolding; named Guanguan, wearing its feathers keeps one free from bewilderment.',
    appearanceOrGeography:
      'Malachite-and-pearl collared dove perched with outstretched wings atop a Mount Qingqiu jade stone.',
    culturalSignificance:
      'Canonical companion bird to the Nine-Tailed Fox of Mount Qingqiu.',
  },
  {
    id: 'shirou',
    catalogNumber: 'SHJ-CR22',
    packId: 'celestial-realms',
    placementMode: 'nested',
    parentHubId: 'mount-cangwu',
    nameEn: 'Shirou — Two-Eyed Eternal Sacred Flesh',
    nameZh: '视肉',
    pinyin: 'Shìròu',
    category: 'creature',
    realm: 'south',
    chapterZh: '大荒南经 · 苍梧 · 海外南经',
    chapterEn: 'Great Wilderness South · Beyond the Southern Sea',
    coordinates: { x: -16.0, z: 86.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#B6463C',
    omenOrNature: 'Self-Regenerating Two-Eyed Marvel Guarding Sage Tombs',
    summary:
      'A strange living crimson organism resting beside Emperor Shun’s tomb at Cangwu—shaped like an ox liver with two watchful eyes, endlessly regenerating whenever carved.',
    historicalDescription: [
      'Appearing repeatedly at sacred burial terraces across the Overseas and Great Wilderness Scrolls alongside Sweet Trees and dancing phoenixes, Shirou represents inexhaustible natural vitality.',
      'Guo Pu described it as shaped like ox liver with two eyes ("形如牛肝，有两目"), regrowing immediately after being eaten.',
    ],
    originalChinese:
      '赤水之东，有苍梧之野，舜与叔均之所葬也。爰有文贝……熊、罴、象、虎、豹、狼、视肉。',
    englishTranslation:
      'East of the Red River lies the Plain of Cangwu, where Emperor Shun and Shujun are buried; there abound patterned cowries... bears, great bears, elephants, tigers, leopards, wolves, and Shirou.',
    appearanceOrGeography:
      'Bronze ritual bowl cradling a sculpted crimson ox-liver marvel studded with two golden watching eyes.',
    culturalSignificance:
      'One of the strangest and most celebrated inexhaustible sacred-offering wonders of the Shan Hai Jing.',
  },
  {
    id: 'luan-niao',
    catalogNumber: 'SHJ-CR23',
    packId: 'celestial-realms',
    placementMode: 'nested',
    parentHubId: 'duguang-plain',
    nameEn: 'Luan Bird — Five-Colored Bird of Peace',
    nameZh: '鸾鸟',
    pinyin: 'Luánniǎo',
    category: 'creature',
    realm: 'south',
    chapterZh: '海内经 · 都广之野 · 西山经',
    chapterEn: 'Classic Within Seas · Western Mountains',
    coordinates: { x: -48.0, z: 86.0 },
    monumentStyle: 'avian_spirit',
    accentHex: '#3A948A',
    omenOrNature: 'Singing Five-Plumed Phoenix Herald of Universal Peace',
    summary:
      'A radiant five-colored pheasant-phoenix that sings spontaneously over Houji’s tomb in the Plain of Duguang, adorned with shield-and-feather patterns and heralding peace on earth.',
    historicalDescription: [
      'While the Fenghuang wears cosmic emblems of virtue, the Luan Bird ("鸾鸟自歌，凤鸟自舞") embodies celestial music—its five-note harmony inspired ancient imperial chariot bells ("鸾铃").',
      'In the Western Classic on Mount Nüchuang, its plumage sparkles in five mineral hues wherever peace reigns ("见则天下安宁").',
    ],
    originalChinese:
      '女床之山……有鸟焉，其状如翟而五采文，名曰鸾鸟，见则天下安宁……鸾鸟自歌，凤鸟自舞。',
    englishTranslation:
      'On Mount Nüchuang there is a bird shaped like a long-tailed pheasant with five-colored plumage, named Luan Bird; where it appears, all under heaven enjoys peace... The Luan bird sings of itself while the Fenghuang dances.',
    appearanceOrGeography:
      'Five-colored turquoise-crimson-and-gold crested pheasant-phoenix spreading rhythmic singing wings.',
    culturalSignificance:
      'Paired eternally with Fenghuang ("鸾凤") as China’s premier avian herald of music and peace.',
  },
  {
    id: 'yanlong',
    catalogNumber: 'SHJ-CR24',
    packId: 'celestial-realms',
    placementMode: 'nested',
    parentHubId: 'dijun',
    nameEn: 'Yanlong — Creator of Qin & Se Zithers',
    nameZh: '晏龙',
    pinyin: 'Yànlóng',
    category: 'creature',
    realm: 'east',
    chapterZh: '海内经 · 大荒东经',
    chapterEn: 'Classic Within the Seas · Great Wilderness East',
    coordinates: { x: 82.0, z: -32.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#C7923E',
    omenOrNature: 'Divine Musician Born of Di Jun Who Fashioned Ancient Zithers',
    summary:
      'The celestial musician-son of High God Di Jun at the eastern sky court, revered in the Shan Hai Jing as the inventor of the classical seven-string Qin and twenty-five-string Se zithers.',
    historicalDescription: [
      'Whereas Di Jun’s grandson Prince Changqin first composed cosmic wind-melodies on Mount Yao, the final scroll credits Di Jun’s son Yanlong directly with inventing stringed Qin and Se instruments ("晏龙是为琴瑟").',
      'Enthroned beside Di Jun’s eastern sky dais, he weaves cosmic music over the Dawn Sea.',
    ],
    originalChinese:
      '帝俊生晏龙，晏龙是为琴瑟。',
    englishTranslation:
      'Di Jun begot Yanlong, and Yanlong was the creator of the Qin and Se zithers.',
    appearanceOrGeography:
      'Jade-and-gold robed celestial minstrel cradling an inlaid carved Qin zither upon a cloud altar.',
    culturalSignificance:
      'Mythic progenitor of classical Chinese stringed court music in the Shan Hai Jing.',
  },
];
