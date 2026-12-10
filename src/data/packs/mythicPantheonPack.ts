import type { ShanHaiEntity } from '../../types/atlas';

/**
 * Expansion Pack: Sovereigns, Kingdoms & Bestiary Pantheon (山海帝灵邦国志)
 * Twenty-four iconic canonical entries spanning all 18 scrolls:
 * - 16 World landmarks (Inner & Outer mountains, overseas peoples, primordial sovereigns)
 * - 4 Sea & Coastal entries (`placementMode: 'sea'`)
 * - 4 Nested Hub Inhabitants (`placementMode: 'nested'`)
 */
export const MYTHIC_PANTHEON_WORLD_AND_SEA: readonly ShanHaiEntity[] = [
  // ================= SCROLL 1 · 南山经 =================
  {
    id: 'changyou',
    catalogNumber: 'SHJ-MP01',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Changyou — Four-Eared Flood Ape',
    nameZh: '长右',
    pinyin: 'Chángyòu',
    category: 'creature',
    realm: 'south',
    chapterZh: '南山经 · 长右之山',
    chapterEn: 'Classic of the Southern Mountains, I',
    coordinates: { x: -2.5, z: 34.5 },
    monumentStyle: 'guardian_beast',
    accentHex: '#6F8E9B',
    omenOrNature: 'Omen of Great Regional Floods',
    summary:
      'A pale four-eared macaque-like ape haunting barren water-rich Mount Changyou; its mournful groan heralds rising inundations across the surrounding counties.',
    historicalDescription: [
      'Appearing in the very first scroll of the Mountain Classic, Changyou is one of the earliest calamity-foretelling beasts of the Shan Hai Jing.',
      'Unlike ferocious monsters, it acts as a barometer of monsoon waters, perched atop wet stone crags listening with four keen ears to distant river surges.',
    ],
    originalChinese:
      '长右之山，无草木，多水。有兽焉，其状如禺而四耳，其名长右，其音如吟，见则郡县大水。',
    englishTranslation:
      'Mount Changyou has neither grass nor trees, yet abounds in water. There is a beast there resembling an ape with four ears; it is called Changyou, its cry sounds like a sighing chant, and where it is seen the counties suffer great floods.',
    appearanceOrGeography:
      'Silver-furred four-eared mountain ape crouched upon a glistening wet-stone crag.',
    culturalSignificance:
      'Canonical southern flood-augury spirit linked to ancient river-watch traditions.',
  },
  {
    id: 'lili',
    catalogNumber: 'SHJ-MP02',
    packId: 'mythic-pantheon',
    placementMode: 'nested',
    parentHubId: 'mount-gui',
    nameEn: 'Lili — Spurred Earthworks Swine',
    nameZh: '狸力',
    pinyin: 'Lílì',
    category: 'creature',
    realm: 'south',
    chapterZh: '南次二经 · 柜山',
    chapterEn: 'Classic of the Southern Mountains, II',
    coordinates: { x: -4.0, z: 20.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#8C6239',
    omenOrNature: 'Herald of Great Dikes & Earthworks',
    summary:
      'A stout piglet-shaped burrowing creature armed with sharp cock-spurs on its heels, barking like a hound whenever kingdoms undertake massive embankments and canals.',
    historicalDescription: [
      'Commentators note that Lili’s stiff spurs equip it for digging deep subterranean burrows, making it the mythic omen of hydraulic engineering and earth-moving labor ("土功").',
      'Its sighting beside Mount Gui’s rocky rivers marked seasons of dike-building and levee repair across the southern valleys.',
    ],
    originalChinese:
      '柜山……有兽焉，其状如豚，有距，其音如狗吠，其名曰狸力，见则其县多土功。',
    englishTranslation:
      'On Mount Gui there is a beast shaped like a piglet with rooster spurs; its voice sounds like a barking dog, and its name is Lili—wherever it appears, the district undertakes many earthworks.',
    appearanceOrGeography:
      'Armored boar-snouted burrower braced with gleaming bronze heel-spurs atop terraced earth.',
    culturalSignificance:
      'Folkloric herald of levee construction, trenching, and flood-control labor.',
  },

  // ================= SCROLL 2 · 西山经 =================
  {
    id: 'jiao',
    catalogNumber: 'SHJ-MP03',
    packId: 'mythic-pantheon',
    placementMode: 'nested',
    parentHubId: 'xiwangmu',
    nameEn: 'Jiao — Horned Harvest Hound',
    nameZh: '狡',
    pinyin: 'Jiǎo',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 玉山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -25.0, z: -13.5 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D49E48',
    omenOrNature: 'Auspicious Beast of Abundant Grain Harvests',
    summary:
      'A lithe hound marked with leopard spots and crowned with sweeping ox horns on Mount Yu, whose bark brings overflowing harvests to the realm.',
    historicalDescription: [
      'Dwelling beside Xiwangmu’s Jade Mountain (玉山), the Jiao stands in auspicious contrast to western beasts of war, pairing speed and vigilance with agricultural abundance ("大穰").',
      'Later bestiaries admired its hybrid grace—canine muzzle, spotted coat, and twin crescent horns.',
    ],
    originalChinese:
      '玉山，是西王母所居也……有兽焉，其状如犬而豹文，其角如牛，其名曰狡，其音如吠犬，见则其国大穰。',
    englishTranslation:
      'Mount Yu is where Xiwangmu dwells... There is a beast there shaped like a hound with leopard markings and horns like an ox; called Jiao, it barks like a dog, and where it is seen the kingdom enjoys a bountiful harvest.',
    appearanceOrGeography:
      'Leopard-dappled western hound wearing curved ivory ox-horns beside jade boulders.',
    culturalSignificance:
      'Cherished harvest-omen guardian paired with the Queen Mother’s Jade Mountain.',
  },
  {
    id: 'luoyu',
    catalogNumber: 'SHJ-MP04',
    packId: 'mythic-pantheon',
    placementMode: 'sea',
    nameEn: 'Luoyu — Winged Flood Fish',
    nameZh: '蠃鱼',
    pinyin: 'Luǒyú',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次四经 · 邽山',
    chapterEn: 'Classic of the Western Mountains, IV',
    coordinates: { x: -61.5, z: -13.5 },
    monumentStyle: 'avian_spirit',
    accentHex: '#3E8F98',
    omenOrNature: 'Flying Sea-Fish Herald of Rising Waters',
    summary:
      'A gleaming azure fish fitted with feathered bird wings, skimming the Western Sea with calls like mandarin ducks whenever floodwaters swell.',
    historicalDescription: [
      'Swimming out from Mount Gui’s Meng River toward the western waters, Luoyu bridges sky and sea just like the famed Wenyao flying fish.',
      'Classical scholars grouped it among winged oceanic prodigies whose airborne leaps signal seasonal torrential rains.',
    ],
    originalChinese:
      '蒙水出焉，南流注于洋水，其中多黄贝；蠃鱼，鱼身而鸟翼，音如鸳鸯，见则其邑大水。',
    englishTranslation:
      'The Meng River issues forth here and flows south into the Yang River, full of yellow cowries and Luoyu—having the body of a fish and wings of a bird, crying like mandarin ducks, whose appearance brings great floods to the city.',
    appearanceOrGeography:
      'Indigo-scaled leaping fish spreading broad feathered wings above western waves.',
    culturalSignificance:
      'One of the earliest Chinese depictions of flying-fish flood spirits.',
  },

  // ================= SCROLL 3 & 4 · 北山经 · 东山经 =================
  {
    id: 'zhuhuai',
    catalogNumber: 'SHJ-MP05',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Zhuhuai — Four-Horned Ox of the North',
    nameZh: '诸怀',
    pinyin: 'Zhūhuái',
    category: 'creature',
    realm: 'north',
    chapterZh: '北山经 · 北岳之山',
    chapterEn: 'Classic of the Northern Mountains, I',
    coordinates: { x: 11.5, z: -31.5 },
    monumentStyle: 'guardian_beast',
    accentHex: '#435563',
    omenOrNature: 'Fierce Four-Horned Beast of Northern Peaks',
    summary:
      'A massive obsidian-coated ox haunting the thorn-clad slopes of Northern Peak, armed with four curving horns, steady human eyes, and bristled boar ears.',
    historicalDescription: [
      'Crying like a migrating wild goose across frozen valleys, Zhuhuai exemplifies the grim, predatory fauna recorded in the Northern Mountain Classic.',
      'Its eerie human gaze beneath four iron-tipped horns made it a staple of Tang and Song illustrated woodcuts.',
    ],
    originalChinese:
      '北岳之山，多枳棘刚木。有兽焉，其状如牛，而四角、人目、彘耳，其名曰诸怀，其音如鸣雁，是食人。',
    englishTranslation:
      'Northern Peak abounds in thorny brambles and hardwood. There is a beast there shaped like an ox, yet with four horns, human eyes, and boar ears; named Zhuhuai, its cry sounds like a wild goose, and it devours humans.',
    appearanceOrGeography:
      'Massive slate-hided bull crowned with four ivory horns, human-set eyes, and bristled ears.',
    culturalSignificance:
      'Signature northern chimera linking alpine cold lands with fierce wild-ox lore.',
  },
  {
    id: 'renyu',
    catalogNumber: 'SHJ-MP06',
    packId: 'mythic-pantheon',
    placementMode: 'sea',
    nameEn: 'Renyu — Four-Footed Child-Voice Fish',
    nameZh: '人鱼',
    pinyin: 'Rényú',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次三经 · 决决之水',
    chapterEn: 'Classic of the Northern Mountains, III',
    coordinates: { x: 27.0, z: -46.8 },
    monumentStyle: 'serpent_deity',
    accentHex: '#4B8B8C',
    omenOrNature: 'Four-Limbed Aquatic Prodigy of the Northern Sea',
    summary:
      'A sleek four-legged aquatic salamander-fish gliding through cold northern waters while uttering plaintive cries like an infant child.',
    historicalDescription: [
      'Unlike European mermaids, the Shan Hai Jing’s "Renyu" ("Human-Fish") is clearly described as resembling a giant salamander (䱱鱼) with four clawed feet and an uncanny infant cry.',
      'Ancient naturalists such as Guo Pu noted its resemblance to riverine giant salamanders whose fat fueled eternal lamps in imperial tombs.',
    ],
    originalChinese:
      '决决之水出焉，而东流注于河。其中多人鱼，其状如䱱鱼，四足，其音如婴儿，食之无痴疾。',
    englishTranslation:
      'The Juejue River issues forth here and flows east into the Yellow River. In it abound Renyu, resembling giant salamanders with four feet and voices like infants; eating them wards off mental stupor.',
    appearanceOrGeography:
      'Emerald-indigo four-limbed salamander-fish arching through northern coastal swells.',
    culturalSignificance:
      'Famous ancient zoological legend later conflated with eternal-flame lamp lore.',
  },
  {
    id: 'longzhi',
    catalogNumber: 'SHJ-MP07',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Longzhi — Nine-Headed Nine-Tailed Fox',
    nameZh: '蠪侄',
    pinyin: 'Lóngzhí',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次二经 · 凫丽之山',
    chapterEn: 'Classic of the Eastern Mountains, II',
    coordinates: { x: 32.0, z: 16.0 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#A63A2E',
    omenOrNature: 'Dread Eastern Counterpart to the Nine-Tailed Fox',
    summary:
      'A fearsome cinnabar-furred fox crouching atop Mount Fuli with nine watchful heads, nine billowing tails, and razor-sharp tiger claws.',
    historicalDescription: [
      'Whereas the Nine-Tailed Fox of Mount Qingqiu evolved into an auspicious omen of virtue, Longzhi of the Eastern Mountains retained the archaic, terrifying aspect of nine-fold fox demons.',
      'Luring travelers with a deceptive infant-like wail, it tears prey with heavy tiger-like paws.',
    ],
    originalChinese:
      '凫丽之山……有兽焉，其状如狐，而九尾、九首、虎爪，名曰蠪侄，其音如婴儿，是食人。',
    englishTranslation:
      'On Mount Fuli there is a beast shaped like a fox, yet with nine tails, nine heads, and tiger claws; named Longzhi, it cries like a newborn infant and devours humans.',
    appearanceOrGeography:
      'Cinnabar-and-ochre fox monster rearing nine crowned vulpine heads and nine fanned tails.',
    culturalSignificance:
      'Crucial textual foil revealing the dual auspicious/demonic heritage of nine-tailed foxes.',
  },
  {
    id: 'bohu-fish',
    catalogNumber: 'SHJ-MP08',
    packId: 'mythic-pantheon',
    placementMode: 'sea',
    nameEn: 'Bohu — Single-Eyed Drought Carp',
    nameZh: '薄鱼',
    pinyin: 'Bóyú',
    category: 'creature',
    realm: 'east',
    chapterZh: '东次三经 · 女蒸之山',
    chapterEn: 'Classic of the Eastern Mountains, III',
    coordinates: { x: 46.8, z: -27.0 },
    monumentStyle: 'serpent_deity',
    accentHex: '#C98A3C',
    omenOrNature: 'One-Eyed Marine Omen of Scorching Drought',
    summary:
      'A golden-scaled sturgeon-carp sporting a single glowing cyclopean eye upon its brow, surfacing in the Eastern Sea with a hoarse retching cry before great droughts.',
    historicalDescription: [
      'Swimming where the Bo River empties eastward into the sea beyond Mount Nüzheng, Bohu reversed the usual water-spirit rule by heralding parched skies rather than floods.',
      'Classical illustrators emphasized its lone gleaming eye set atop an armored sturgeon snout.',
    ],
    originalChinese:
      '薄水出焉，而东南流注于海。其中多薄鱼，其状如鳣鱼而一目，其音如欧，见则天下大旱。',
    englishTranslation:
      'The Bo River issues forth here and flows southeast into the sea. Within it abound Bohu, resembling sturgeon with a single eye; their voice sounds like retching, and where seen the realm suffers great drought.',
    appearanceOrGeography:
      'Bronze-gold armored sturgeon-carp crowned with one luminous golden eye above coastal waves.',
    culturalSignificance:
      'Rare marine drought omen balancing coastal flood-beast mythology.',
  },

  // ================= SCROLLS 6-9 · 海外四经 =================
  {
    id: 'changbi-country',
    catalogNumber: 'SHJ-MP09',
    packId: 'mythic-pantheon',
    placementMode: 'sea',
    nameEn: 'Long-Armed Country',
    nameZh: '长臂国',
    pinyin: 'Chángbìguó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经 · 大荒南经',
    chapterEn: 'Beyond the Southern Sea · Great Wilderness South',
    coordinates: { x: 27.0, z: 46.8 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#2F7D85',
    omenOrNature: 'Coastal Mariners Plunging Long Arms into Sea Shallows',
    summary:
      'Coastal island dwellers along the southern and eastern sea fringe whose extraordinarily long arms reach deep beneath coastal waves to snatch twin fish with ease.',
    historicalDescription: [
      'Positioned in Overseas South right beside the Huantou winged fishers, the Long-Armed Folk exemplify maritime adaptation in the Shan Hai Jing.',
      'Guo Pu noted they wade barefoot in tidal shallows, extending arms measuring twenty feet down into clear coastal pools.',
    ],
    originalChinese:
      '长臂国在其东，捕鱼水中，两手各操一鱼。',
    englishTranslation:
      'The Country of Long Arms lies to the east; they catch fish right in the water, clutching a fish in each hand.',
    appearanceOrGeography:
      'Bronze-limbed coastal fisher standing on a sea-rock reef with two sweeping arms grasping shimmering fish.',
    culturalSignificance:
      'One of the best-known overseas peoples depicted across woodblock atlases and Korean-Chinese world maps.',
  },
  {
    id: 'yanhuo-country',
    catalogNumber: 'SHJ-MP10',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Fire-Eating Country',
    nameZh: '厌火国',
    pinyin: 'Yànhuǒguó',
    category: 'location',
    realm: 'south',
    chapterZh: '海外南经 · 厌火国',
    chapterEn: 'Classic Beyond the Southern Sea',
    coordinates: { x: -1.0, z: 107.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#D44D27',
    omenOrNature: 'Volcanic Southern Folk Breathing Living Embers',
    summary:
      'Obsidian-skinned beast-bodied people inhabiting the Southern Fire Cape beside Zhurong, famed for kindling charcoal and breathing bright flames from their mouths.',
    historicalDescription: [
      'Positioned just south of the Three-Headed Country and Huantou, the Fire-Eaters embody the torrid volcanic extremities of southern cosmology.',
      'Early commentators glossed "厌火" as being sated on glowing coals, thriving where ordinary mortals perished from heat.',
    ],
    originalChinese:
      '厌火国在其国南，兽身黑色，生火出其口中。',
    englishTranslation:
      'The Fire-Eating Country lies to the south of them; its people have beast-like black bodies, and living fire issues forth from their mouths.',
    appearanceOrGeography:
      'Basalt fire-shrine crowned by an obsidian guardian statue exhaling bright crimson flames.',
    culturalSignificance:
      'Iconic southern ember-breathing nation symbolizing solar-fire dominion.',
  },
  {
    id: 'xuanyuan-country',
    catalogNumber: 'SHJ-MP11',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Country of Xuanyuan',
    nameZh: '轩辕之国',
    pinyin: 'Xuānyuánzhīguó',
    category: 'location',
    realm: 'west',
    chapterZh: '海外西经 · 大荒西经',
    chapterEn: 'Beyond the Western Sea · Great Wilderness West',
    coordinates: { x: -86.0, z: -19.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#C79B44',
    omenOrNature: 'Eight-Hundred-Year Serpent-Tailed Lineage of the West',
    summary:
      'An ancient western realm at the edge of Mount Qiong where human-faced inhabitants bear coiled serpent tails curling cleanly above their heads and live at least eight centuries.',
    historicalDescription: [
      'Bearing the personal clan name of the Yellow Emperor (Xuanyuan), this kingdom lies north of the Country of Women upon the high western plateau.',
      'Their longevity—even the shortest-lived reaching 800 years—linked western serpent-bodied ancestry with immortality lore.',
    ],
    originalChinese:
      '轩辕之国在此穷山之际，其不寿者八百岁。在女子国北。人面蛇身，尾交首上。',
    englishTranslation:
      'The Country of Xuanyuan sits at the margin of this remote mountain; even its shortest-lived people reach eight hundred years. It lies north of the Country of Women; they have human faces and serpent bodies, with tails coiling above their heads.',
    appearanceOrGeography:
      'Gilded jade pavilion guarded by a human-faced sovereign whose emerald serpent tail loops overhead.',
    culturalSignificance:
      'Key mythic link between the Yellow Emperor’s clan title and primordial serpent-bodied deities.',
  },
  {
    id: 'shaman-xian',
    catalogNumber: 'SHJ-MP12',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Kingdom of Shaman Xian',
    nameZh: '巫咸国',
    pinyin: 'Wūxiánguó',
    category: 'location',
    realm: 'west',
    chapterZh: '海外西经 · 登葆山',
    chapterEn: 'Classic Beyond the Western Sea',
    coordinates: { x: -86.0, z: 16.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#3B7A62',
    omenOrNature: 'Sacred Stairway of Heaven Where Shamans Ascend',
    summary:
      'A revered western shamanic sanctuary upon Mount Dengbao where Shaman Xian and ritual priests ascend and descend between heaven and earth holding green and red serpents.',
    historicalDescription: [
      'Shaman Xian stood alongside Shaman Peng among the supreme ritualists of High Antiquity, famed in divination, medicine, and celestial communication.',
      'Mount Dengbao functioned as a western cosmic axis—a ladder of sacred ascent beside the overseas western mountains.',
    ],
    originalChinese:
      '巫咸国在女丑北，右手操青蛇，左手操赤蛇。在登葆山，群巫所从上下也。',
    englishTranslation:
      'The Kingdom of Shaman Xian lies north of Nüchou; in the right hand they hold a green serpent, and in the left hand a crimson serpent. They dwell on Mount Dengbao, the peak up and down which the host of shamans ascend and descend.',
    appearanceOrGeography:
      'Stepped jade Mount Dengbao altar crowned by a ritual priest bearing azure and vermilion serpents.',
    culturalSignificance:
      'Foundational source for early Chinese shamanism (巫), cosmic ladders, and serpent-divination rites.',
  },
  {
    id: 'nieer-country',
    catalogNumber: 'SHJ-MP13',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Long-Eared Country',
    nameZh: '聂耳之国',
    pinyin: 'Nièěrzhīguó',
    category: 'location',
    realm: 'north',
    chapterZh: '海外北经 · 聂耳之国',
    chapterEn: 'Classic Beyond the Northern Sea',
    coordinates: { x: 22.0, z: -76.0 },
    monumentStyle: 'overseas_pavilion',
    accentHex: '#9E5838',
    omenOrNature: 'Sea-Cliff Dwellers Cradling Waist-Length Ears & Twin Tigers',
    summary:
      'Dwellers of a rocky headland jutting into the Northern Sea who hold up their massive waist-length ears in both hands while commanding twin striped tigers.',
    historicalDescription: [
      'Unlike wandering steppe tribes, the text explicitly notes their island home "hanging above the sea waters" ("县居海水中"), surrounded by oceanic marvels.',
      'Their mastery over paired striped tigers symbolizes fearless northern vigilance along icy coastal cliffs.',
    ],
    originalChinese:
      '聂耳之国在无肠国东，使两文虎，为人两手聂其耳。县居海水中，及水所出入奇物。',
    englishTranslation:
      'The Long-Eared Country lies east of the Hollow-Bellied Country; they command two striped tigers and hold their great ears up with both hands. They dwell suspended over the sea waters amidst strange marine marvels.',
    appearanceOrGeography:
      'Coastal northern stone sanctuary flanked by twin striped tigers and an ear-cradling guardian statue.',
    culturalSignificance:
      'Perennially popular illustrated overseas marvel uniting coastal sea-cliff lore and tiger mastery.',
  },

  // ================= SCROLLS 10-13 · 海内四经 =================
  {
    id: 'mount-cangwu',
    catalogNumber: 'SHJ-MP14',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Mount Cangwu — Twin Peaks of Shun',
    nameZh: '苍梧之山',
    pinyin: 'Cāngwúzhīshān',
    category: 'location',
    realm: 'south',
    chapterZh: '海内南经 · 大荒南经',
    chapterEn: 'Within the Southern Sea · Great Wilderness South',
    coordinates: { x: -16.0, z: 86.0 },
    monumentStyle: 'qingqiu_shrine',
    accentHex: '#2F6E57',
    omenOrNature: 'Sacred Southern Burial Peaks Where Phoenixes Dance',
    summary:
      'Mist-wreathed twin emerald peaks in the southern wilderness where Sage Emperor Shun rests upon the sunlit slope and Danzhu rests in shadow while phoenixes sing.',
    historicalDescription: [
      'Revered in both the Sea Classic and Great Wilderness Classic as Emperor Shun’s final resting place in the south ("帝舜葬于阳"), Mount Cangwu became a touchstone of royal pilgrimage and elegiac poetry.',
      'In the Great Wilderness, paired crimson and luan birds gather spontaneously in the Plain of Cangwu to chant and dance.',
    ],
    originalChinese:
      '苍梧之山，帝舜葬于阳，帝丹朱葬于阴。',
    englishTranslation:
      'Mount Cangwu: on its sunlit southern slope Emperor Shun is buried, and on its shadowed northern slope Emperor Danzhu is buried.',
    appearanceOrGeography:
      'Twin lush malachite-cypress mountain crags linked by an imperial stone terrace and gilded fenghuang finials.',
    culturalSignificance:
      'Most celebrated southern sage-burial shrine in classical Chinese poetry from Qu Yuan onward.',
  },
  {
    id: 'mount-jishi',
    catalogNumber: 'SHJ-MP15',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Mount Jishi — River’s Stone Gate',
    nameZh: '积石之山',
    pinyin: 'Jīshízhīshān',
    category: 'location',
    realm: 'west',
    chapterZh: '海内西经 · 西次三经',
    chapterEn: 'Within the Western Sea · Western Mountains, III',
    coordinates: { x: -74.0, z: -34.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#637A86',
    omenOrNature: 'Subterranean Floodgate Where Yu Channeled the Yellow River',
    summary:
      'A towering western gorge of stacked monoliths pierced by a carved stone portal where the hidden Yellow River surges out again toward Yu’s great floodway.',
    historicalDescription: [
      'Linking the subterranean channels of Kunlun and the outer western marches, Mount Jishi was famously cleaved open by Yu the Great ("禹所导积石山") to tame the primordial deluge.',
      'Its stone gate ("石门") stands as one of the premier hydrological landmarks of classical geography.',
    ],
    originalChinese:
      '积石之山，其下有石门，河水冒以西流。',
    englishTranslation:
      'Mount Jishi: beneath it stands a Stone Gate from which the Yellow River surges forth and flows westward.',
    appearanceOrGeography:
      'Stacked granite monolith peaks framing a monumental carved archway spilling crystal torrents.',
    culturalSignificance:
      'Keystone monument of Yu the Great’s river-channeling epic across classical Chinese history.',
  },

  // ================= SCROLLS 14-18 · 大荒经 & 海内经 (SOVEREIGNS & HEROES) =================
  {
    id: 'huangdi',
    catalogNumber: 'SHJ-MP16',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Huangdi — The Yellow Emperor',
    nameZh: '黄帝',
    pinyin: 'Huángdì',
    category: 'creature',
    realm: 'west',
    chapterZh: '大荒北经 · 西次三经 · 海内经',
    chapterEn: 'Great Wilderness North · Western Mountains · Classic Within Seas',
    coordinates: { x: -106.0, z: -34.0 },
    monumentStyle: 'kunlun_citadel',
    accentHex: '#DFA83C',
    omenOrNature: 'Primordial Sovereign of Earth, Jade & Celestial Order',
    summary:
      'The supreme Yellow Emperor enthroned atop the western highlands where his jade-cream rites nourished heaven and earth and his winged dragons quelled Chi You’s rebellion.',
    historicalDescription: [
      'Across the Shan Hai Jing, Huangdi appears as the cosmic organizer who harvests Mount Mi’s white jade cream, summons Yinglong and Nüba to defeat Chi You, and fathers ancestral lineages across the realm.',
      'Seated beside Kunlun’s western horizon, he embodies central-to-western imperial majesty, jade craft, and cosmic harmony.',
    ],
    originalChinese:
      '天地鬼神，是食是飨；君子服之，以御不祥……黄帝乃下天女曰魃，雨止，遂杀蚩尤。',
    englishTranslation:
      'Heaven, earth, ghosts, and spirits feast upon the jade offerings; the noble wear them to ward off ill fortune... Then Huangdi sent down the celestial maiden Ba, the storm ceased, and Chi You was slain.',
    appearanceOrGeography:
      'Enthroned sovereign in imperial gold-and-jade robes raising a ceremonial gui-tablet beneath a dragon canopy.',
    culturalSignificance:
      'Venerated primordial cultural ancestor across Chinese historiography and mythic statecraft.',
  },
  {
    id: 'yandi-shennong',
    catalogNumber: 'SHJ-MP17',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Yandi — The Flame Emperor',
    nameZh: '炎帝',
    pinyin: 'Yándì',
    category: 'creature',
    realm: 'south',
    chapterZh: '北次三经 · 大荒西经 · 海内经',
    chapterEn: 'Northern Mountains · Great Wilderness · Classic Within Seas',
    coordinates: { x: -20.0, z: 104.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#D14526',
    omenOrNature: 'Southern Ancestor of Fire, Medicinal Herbs & Grain',
    summary:
      'The radiant Flame Emperor towering upon the Southern Fire Cape, father of Jingwei and lord of crimson fire, medicinal flora, and early husbandry.',
    historicalDescription: [
      'Honored throughout the Shan Hai Jing as the ancestor of Zhurong’s fiery line and father of Princess Nüwa (Jingwei) as well as goddess Yaocao, Yandi links fire mastery with herbal healing and the Red River.',
      'His lineage anchors southern agriculture and bronze-cauldron medicine lore.',
    ],
    originalChinese:
      '炎帝之妻，赤水之子听訞生炎居，炎居生节并……炎帝之少女，名曰女娃。',
    englishTranslation:
      'Yandi’s consort Tingyao, daughter of the Red River, bore Yanju, who begot Jiebing... And Yandi’s youngest daughter was named Nüwa.',
    appearanceOrGeography:
      'Flame-crowned sovereign clutching golden five-grain stalks and an ember-lit medicinal tripod cauldron.',
    culturalSignificance:
      'Co-ancestor alongside the Yellow Emperor ("炎黄"), patron of fire, medicine, and farming.',
  },
  {
    id: 'zhuanxu',
    catalogNumber: 'SHJ-MP18',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Zhuanxu — Sovereign of the Northern Void',
    nameZh: '颛顼',
    pinyin: 'Zhuānxū',
    category: 'creature',
    realm: 'north',
    chapterZh: '大荒西经 · 海外北经 · 海内经',
    chapterEn: 'Great Wilderness West · Overseas North · Classic Within Seas',
    coordinates: { x: -8.0, z: -102.0 },
    monumentStyle: 'zhongshan_beacon',
    accentHex: '#356D88',
    omenOrNature: 'Sovereign Who Severed Heaven from Earth & Regulated Stars',
    summary:
      'Grandson of Huangdi and sovereign of the northern pole who commanded Chong and Li to lift Heaven upward and press Earth downward, setting sun, moon, and stars in order.',
    historicalDescription: [
      'Associated both with Shaohao’s coastal tutelage at the Great Abyss and with the northern burial peak Mount Fuyu ("附禺之山"), Zhuanxu presides over celestial calendars and solemn ancestral rites.',
      'His cosmic separation of Heaven and Earth remains one of the profoundest creation acts in early Chinese myth.',
    ],
    originalChinese:
      '帝令重献上天，令黎邛下地……大荒之中，有山名曰附禺之山，帝颛顼与九嫔葬焉。',
    englishTranslation:
      'The Sovereign commanded Chong to lift up Heaven and Li to press down Earth... Within the Great Wilderness stands Mount Fuyu, where Emperor Zhuanxu and his Nine Consorts are buried.',
    appearanceOrGeography:
      'Dark-jade robed northern sovereign holding a revolving celestial armillary ring separating sky and earth discs.',
    culturalSignificance:
      'Arch-architect of cosmic boundaries, polar astronomy, and northern dynastic lineage.',
  },
  {
    id: 'dijun',
    catalogNumber: 'SHJ-MP19',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Di Jun — High Sky Sovereign of the East',
    nameZh: '帝俊',
    pinyin: 'Dìjùn',
    category: 'creature',
    realm: 'east',
    chapterZh: '大荒东经 · 大荒南经 · 海内经',
    chapterEn: 'Great Wilderness East & South · Classic Within Seas',
    coordinates: { x: 82.0, z: -32.0 },
    monumentStyle: 'fusang_tree',
    accentHex: '#E0AA3E',
    omenOrNature: 'Celestial Father of Ten Suns, Twelve Moons & Sacred Arts',
    summary:
      'Supreme High God of the Great Wilderness Scrolls—husband to sun-mother Xihe and moon-mother Changxi, patron of agriculture, music, and Archer Yi’s crimson bow.',
    historicalDescription: [
      'Rediscovered by modern scholars as the preeminent celestial deity unique to the Shan Hai Jing’s later scrolls, Di Jun stands behind an astonishing constellation of myths.',
      'On earth he befriended wild phoenixes and bestowed cultural gifts—bamboo groves, singing chimes, ox-plows, and heroic bows—upon humanity.',
    ],
    originalChinese:
      '帝俊生后稷……帝俊有子八人，是始为歌舞……帝俊赐羿彤弓素矰，以扶下国。',
    englishTranslation:
      'Di Jun begot Houji... Di Jun had eight sons who first created song and dance... Di Jun bestowed upon Yi a vermilion bow and white-corded arrows to succor the realms below.',
    appearanceOrGeography:
      'Radiant eastern sky-sovereign framing twin orbiting sun and moon disks above an ivory-jade altar.',
    culturalSignificance:
      'Defining high-god figure of the Shan Hai Jing, eclipsing even later imperial pantheons in mythic breadth.',
  },
  {
    id: 'houyi',
    catalogNumber: 'SHJ-MP20',
    packId: 'mythic-pantheon',
    placementMode: 'world',
    nameEn: 'Houyi — Celestial Archer of the Crimson Bow',
    nameZh: '后羿',
    pinyin: 'Hòuyì',
    category: 'creature',
    realm: 'east',
    chapterZh: '海内经 · 海外南经',
    chapterEn: 'Classic Within Seas · Beyond the Southern Sea',
    coordinates: { x: 112.0, z: 22.0 },
    monumentStyle: 'fusang_tree',
    accentHex: '#C93A2B',
    omenOrNature: 'Heroic Marksman Who Ended the Ten-Sun Scorch & Terrors',
    summary:
      'The peerless divine archer sent down by Di Jun with a lacquered vermilion bow and white-corded arrows to deliver humanity from celestial excess and monstrous scourges.',
    historicalDescription: [
      'Positioned near the Eastern Sea’s Tang Valley where the ten sun-birds rise, Houyi connects the Shan Hai Jing’s cosmic sun-tree lore with his celebrated triumph over Zuochi and cosmic droughts.',
      'Classical tradition celebrates both his martial prowess and his tragic mortal fate beyond Mount Kunlun.',
    ],
    originalChinese:
      '帝俊赐羿彤弓素矰，以扶下国，羿是始去恤下地之百艰。',
    englishTranslation:
      'Di Jun bestowed upon Yi a vermilion bow and white-corded arrows to aid the nations below, and thus Yi went forth to relieve the hundred hardships of the lower earth.',
    appearanceOrGeography:
      'Armored eastern hero drawing a sweeping vermilion bow aimed skyward at blazing sun-orb targets.',
    culturalSignificance:
      'China’s archetypal hero-archer immortalized across solar, lunar, and flood-relief myths.',
  },

  // ================= 4 NESTED SATELLITES ON EXISTING SACRED HUBS =================
  {
    id: 'huan',
    catalogNumber: 'SHJ-MP21',
    packId: 'mythic-pantheon',
    placementMode: 'nested',
    parentHubId: 'mount-yiwang',
    nameEn: 'Huan — One-Eyed Three-Tailed Fox-Cat',
    nameZh: '讙',
    pinyin: 'Huān',
    category: 'creature',
    realm: 'west',
    chapterZh: '西次三经 · 翼望之山',
    chapterEn: 'Classic of the Western Mountains, III',
    coordinates: { x: -74.0, z: 42.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D17837',
    omenOrNature: 'Vocal Mimic Guardian Ward of Mount Yiwang',
    summary:
      'A keen-voiced fox-cat of Mount Yiwang bearing a single golden eye and three sweeping tails, capable of mimicking a hundred beasts and banishing terror and fever.',
    historicalDescription: [
      'Sharing windswept Mount Yiwang with the three-headed nine-tailed Qitu bird, Huan acts as a protective talismanic creature rather than an ill omen.',
      'Its polyphonic voice ("如夺百声") made it one of the most vividly imagined bestiary guardians in western mountain lore.',
    ],
    originalChinese:
      '翼望之山……有兽焉，其状如狸，一目而三尾，名曰讙，其音如夺百声，是可以御凶，服之已瘅。',
    englishTranslation:
      'On Mount Yiwang there is a beast shaped like a wildcat with one eye and three tails; named Huan, its cry outmatches a hundred voices—it wards off ill omen and cures feverish chills.',
    appearanceOrGeography:
      'Ochre-crimson wildcat crowned with one gleaming golden eye and three plumed tails.',
    culturalSignificance:
      'Beloved protective spirit of the Western Mountain Classic.',
  },
  {
    id: 'mengji',
    catalogNumber: 'SHJ-MP22',
    packId: 'mythic-pantheon',
    placementMode: 'nested',
    parentHubId: 'mount-zhong',
    nameEn: 'Mengji — Ambush White Leopard',
    nameZh: '孟极',
    pinyin: 'Mèngjí',
    category: 'creature',
    realm: 'north',
    chapterZh: '北次三经 · 石者之山',
    chapterEn: 'Classic of the Northern Mountains, III',
    coordinates: { x: -2.0, z: -28.0 },
    monumentStyle: 'guardian_beast',
    accentHex: '#D9D3C4',
    omenOrNature: 'Stealthy Snow-Pelt Predator of Northern Crags',
    summary:
      'A sleek white-coated leopard marked with dark brow-stripes that crouches silent in northern crags and calls out its own name across snowy passes.',
    historicalDescription: [
      'Recorded in the third northern mountain scroll alongside jade-bearing valleys, Mengji exemplifies snow-camouflaged alpine fauna.',
      'Its habit of hiding flat against limestone ledges while echoing "Meng-ji" made it memorable across bestiary compendia.',
    ],
    originalChinese:
      '石者之山……有兽焉，其状如豹，而文题白身，名曰孟极，是善伏，其鸣自呼。',
    englishTranslation:
      'On Mount Shizhe there is a beast shaped like a leopard, yet with a patterned brow and pure white body; named Mengji, it excels at crouching in ambush and cries out its own name.',
    appearanceOrGeography:
      'Crouching snowy-white leopard with striped forehead poised atop dark northern slate.',
    culturalSignificance:
      'Classic emblem of northern mountain stealth and alpine wildlife.',
  },
  {
    id: 'taifeng',
    catalogNumber: 'SHJ-MP23',
    packId: 'mythic-pantheon',
    placementMode: 'nested',
    parentHubId: 'mount-qingyao',
    nameEn: 'Taifeng — Auspicious Spirit of Mount He',
    nameZh: '泰逢',
    pinyin: 'Tàiféng',
    category: 'creature',
    realm: 'central',
    chapterZh: '中次七经 · 和山',
    chapterEn: 'Classic of the Central Mountains, VII',
    coordinates: { x: 12.0, z: 12.0 },
    monumentStyle: 'jade_altar',
    accentHex: '#E0AF42',
    omenOrNature: 'Auspicious Deity Stirring Heaven-and-Earth Qi in Radiance',
    summary:
      'A luminous Central Mountain deity shaped like a noble lord with a sweeping tiger tail, riding cloud-chariots surrounded by golden light across sunlit southern slopes.',
    historicalDescription: [
      'Unlike fierce guardian monsters, Taifeng is explicitly titled an "Auspicious God" ("吉神") governing atmospheric harmony along the Luo and He mountain valleys.',
      'Whenever Taifeng moves between heaven and earth, his chariot stirs vital qi and fills the ridges with clear radiance.',
    ],
    originalChinese:
      '和山……吉神泰逢司之，其状如人而虎尾，是好居于萯山之阳，出入有光。泰逢神动天地气也。',
    englishTranslation:
      'Mount He is governed by the auspicious spirit Taifeng, who resembles a human with a tiger’s tail; he delights to dwell on the sunlit slope of Mount Fu, coming and going in radiance, for Taifeng stirs the vital breath of heaven and earth.',
    appearanceOrGeography:
      'Gold-haloed Central deity bearing a striped tiger tail atop cloud-scrolled bronze wheels.',
    culturalSignificance:
      'Rare named weather-and-harmony god at the spiritual heart of the Central Mountains.',
  },
  {
    id: 'dinusang',
    catalogNumber: 'SHJ-MP24',
    packId: 'mythic-pantheon',
    placementMode: 'nested',
    parentHubId: 'mount-taishi',
    nameEn: 'Imperial Maiden’s Mulberry',
    nameZh: '帝女桑',
    pinyin: 'Dìnǚsāng',
    category: 'location',
    realm: 'central',
    chapterZh: '中次五经 · 宣山',
    chapterEn: 'Classic of the Central Mountains, V',
    coordinates: { x: 0.0, z: 0.0 },
    monumentStyle: 'denglin_grove',
    accentHex: '#D8A236',
    omenOrNature: 'Sacred Four-Branched Silk Mulberry of the Central Axis',
    summary:
      'A colossal fifty-foot sacred mulberry upon Mount Xuan whose four radiating boughs bear crimson-veined leaves, golden blossoms, and turquoise calyxes.',
    historicalDescription: [
      'Dedicated to the Sovereign’s Daughter who embodied sericulture and royal textiles in Central China, this giant mulberry stands among the classic’s grandest botanical wonders.',
      'Its crimson-veined leaves and golden blooms echo the five-element symbolism of the Central Highlands.',
    ],
    originalChinese:
      '宣山……其上有桑焉，大五十尺，其枝四衢，其叶大尺余，赤理、黄华、青柎，名曰帝女之桑。',
    englishTranslation:
      'Upon Mount Xuan stands a mulberry fifty chi in girth; its branches spread in four directions, and its foot-wide leaves have crimson veins, yellow blossoms, and jade-green calyxes—it is called the Mulberry of the Emperor’s Daughter.',
    appearanceOrGeography:
      'Towering red-veined sacred mulberry spreading four cardinal boughs crowned with golden blooms.',
    culturalSignificance:
      'Celebrated central botanical monument linking royal sericulture with world-tree symbolism.',
  },
];

export const MYTHIC_PANTHEON_ENTITIES: readonly ShanHaiEntity[] =
  MYTHIC_PANTHEON_WORLD_AND_SEA;
