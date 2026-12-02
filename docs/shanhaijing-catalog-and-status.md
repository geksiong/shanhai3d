# 《山海經》全目索引與應用實現狀態
# Shan Hai Jing — Complete Entity Catalog & Implementation Status

> This catalog indexes the realms, classics, seas, deities, mythical creatures, overseas countries & peoples, mountains, sacred landmarks/flora, and rivers extracted directly from the complete 18-scroll original Chinese text in [`shanhaijing-original-chinese.md`](./shanhaijing-original-chinese.md), cross-referenced against the **40 interactive 3D entries** currently implemented in `src/data/shanhaijing.ts`.

### Status Legend

- **Implemented (`SHJ-*`)** — Present on the 3D world map with a dedicated 3D monument, clickable marker, original Classical Chinese passage, English translation, historical commentary, personal library support, and exploration progress tracking.
- **Mentioned in Lore (`SHJ-*`)** — Appears within the Classical Chinese text or historical commentary of one or more implemented entries, but does not yet have its own standalone 3D monument.
- **Not Implemented** — Present in the original 18-scroll *Shan Hai Jing* text, not yet added to this application.

## 1. Implementation Coverage Summary

| Category | Extracted from Original 18 Scrolls | Implemented (3D + Lore) | Mentioned in Lore Only | Not Implemented |
| --- | ---: | ---: | ---: | ---: |
| Classics / Scrolls (經卷) | 18 | 5 Realms (all 5 directions represented) | — | — |
| Seas & Cosmic Regions (四海與大荒) | 9 | 4 Seas + Central Continent modeled | — | — |
| Deities, Spirits & Mythic Sovereigns (神祇與帝王) | 92 | 8 | 13 | 71 |
| Mythical Beasts (異獸) | 91 | 10 | 3 | 78 |
| Mythical Birds (珍禽) | 53 | 4 | 2 | 47 |
| Aquatic Creatures — Fish & Tortoises (奇魚靈龜) | 27 | 2 | 1 | 24 |
| Serpents & Dragons (靈蛇神龍) | 13 | 7 | 2 | 4 |
| Sacred Trees, Herbs & Notable Landmarks (神木聖地) | 25 | 3 | 5 | 17 |
| Overseas & Wilderness Countries / Peoples (諸國之民) | 124 | 2 | 3 | 119 |
| Mountains & Peaks (名山丘嶽) | 440 | 9 | 18 | 413 |
| Rivers, Marshes & Sacred Waters (江河淵澤) | 258 | 0 | 12 | 246 |

*Note: Several figures span multiple mythological roles (for example, Zhulong is both a deity and a dragon, and Mount Kunlun / Fusang / Penglai appear under both Mountains and Sacred Landmarks). Across all categories, there are **40 unique interactive 3D entries** in the app (27 creatures/deities + 13 legendary locations, 8 per realm).*

## 2. Quick Reference: All 40 Implemented App Entries

| Catalog ID | English Name | Chinese | Type | App Realm | Source Classic | 3D Monument Style | Artwork |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SHJ-W01` | Mount Kunlun | 昆仑之丘 | Location | west | 西次三经 | `kunlun_citadel` | Custom Silk Painting |
| `SHJ-W02` | Xiwangmu | 西王母 | Creature / Deity | west | 西次三经 · 玉山 | `serpent_deity` | Woodblock Emblem Plate |
| `SHJ-W03` | Luwu | 陆吾 | Creature / Deity | west | 西次三经 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-W04` | Di Jiang | 帝江 | Creature / Deity | west | 西次三经 · 天山 | `serpent_deity` | Woodblock Emblem Plate |
| `SHJ-W05` | Mount Buzhou | 不周之山 | Location | west | 西次三经 · 大荒西经 | `broken_pillar` | Woodblock Emblem Plate |
| `SHJ-W06` | Xing Tian | 刑天 | Creature / Deity | west | 海外西经 · 常羊之山 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-W07` | Qiongqi | 穷奇 | Creature / Deity | west | 西次四经 · 海内北经 | `avian_spirit` | Woodblock Emblem Plate |
| `SHJ-W08` | Kaiming — Nine-Headed Guardian | 开明兽 | Creature / Deity | west | 海内西经 · 昆仑虚 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-S01` | Nine-Tailed Fox | 九尾狐 | Creature / Deity | south | 南山经 · 青丘之山 | `guardian_beast` | Custom Silk Painting |
| `SHJ-S02` | Mount Qingqiu | 青丘之山 | Location | south | 南山经 | `qingqiu_shrine` | Woodblock Emblem Plate |
| `SHJ-S03` | Fenghuang | 凤凰 | Creature / Deity | south | 南次三经 · 丹穴之山 | `avian_spirit` | Custom Silk Painting |
| `SHJ-S04` | Mount Danxue | 丹穴之山 | Location | south | 南次三经 | `jade_altar` | Woodblock Emblem Plate |
| `SHJ-S05` | Zhurong | 祝融 | Creature / Deity | south | 海外南经 | `serpent_deity` | Woodblock Emblem Plate |
| `SHJ-S06` | Ba Snake | 巴蛇 | Creature / Deity | south | 海内南经 | `serpent_deity` | Woodblock Emblem Plate |
| `SHJ-S07` | Xuan Gui — Whirling Tortoise | 旋龟 | Creature / Deity | south | 南山经 · 杻阳之山 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-S08` | Land of Feathered Folk | 羽民国 | Location | south | 海外南经 | `overseas_pavilion` | Woodblock Emblem Plate |
| `SHJ-E01` | Fusang Tree | 扶桑 | Location | east | 海外东经 · 汤谷 | `fusang_tree` | Custom Silk Painting |
| `SHJ-E02` | Penglai Isle | 蓬莱仙岛 | Location | east | 海内北经 | `penglai_pavilion` | Woodblock Emblem Plate |
| `SHJ-E03` | Yinglong | 应龙 | Creature / Deity | east | 大荒东经 | `avian_spirit` | Custom Silk Painting |
| `SHJ-E04` | Kui — Thunder Ox | 夔 | Creature / Deity | east | 大荒东经 · 流波山 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-E05` | Fei — Plague Ox | 蜚 | Creature / Deity | east | 东次四经 · 太山 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-E06` | Dang Kang | 当康 | Creature / Deity | east | 东次四经 · 钦山 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-E07` | Goumang | 句芒 | Creature / Deity | east | 海外东经 | `avian_spirit` | Woodblock Emblem Plate |
| `SHJ-E08` | Country of Gentlemen | 君子国 | Location | east | 海外东经 | `overseas_pavilion` | Woodblock Emblem Plate |
| `SHJ-N01` | Zhulong — Torch Dragon | 烛龙 | Creature / Deity | north | 大荒北经 · 钟山 | `serpent_deity` | Custom Silk Painting |
| `SHJ-N02` | Jingwei | 精卫 | Creature / Deity | north | 北次三经 · 发鸠之山 | `avian_spirit` | Woodblock Emblem Plate |
| `SHJ-N03` | Mount Zhong | 钟山 | Location | north | 海外北经 · 西次三经 | `zhongshan_beacon` | Woodblock Emblem Plate |
| `SHJ-N04` | Xiangliu | 相柳 | Creature / Deity | north | 海外北经 · 大荒北经 | `serpent_deity` | Woodblock Emblem Plate |
| `SHJ-N05` | Bo — Horned War Steed | 驳 | Creature / Deity | north | 西次二经 · 海外北经 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-N06` | Feiyi — Twin-Bodied Serpent | 肥遗 | Creature / Deity | north | 北山经 · 浑夕之山 | `serpent_deity` | Woodblock Emblem Plate |
| `SHJ-N07` | Zhujian | 诸犍 | Creature / Deity | north | 北次二经 · 单张之山 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-N08` | Mount Youdu | 幽都之山 | Location | north | 海内经 · 北海之内 | `broken_pillar` | Woodblock Emblem Plate |
| `SHJ-C01` | Mount Taishi | 太室之山 | Location | central | 中次七经 · 嵩山 | `jade_altar` | Woodblock Emblem Plate |
| `SHJ-C02` | Bifang | 毕方 | Creature / Deity | central | 西次三经 · 章莪之山 | `avian_spirit` | Woodblock Emblem Plate |
| `SHJ-C03` | Denglin — Kua Fu’s Grove | 邓林 | Location | central | 海外北经 · 大荒北经 | `denglin_grove` | Woodblock Emblem Plate |
| `SHJ-C04` | Paoxiao — Taotie | 狍鸮 | Creature / Deity | central | 北次二经 · 钩吾之山 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-C05` | Fuzhu — Four-Horned Deer | 夫诸 | Creature / Deity | central | 中次三经 · 敖岸之山 | `guardian_beast` | Woodblock Emblem Plate |
| `SHJ-C06` | Ming She — Chiming Serpent | 鸣蛇 | Creature / Deity | central | 中次二经 · 鲜山 | `avian_spirit` | Woodblock Emblem Plate |
| `SHJ-C07` | Hua She — Flood Serpent | 化蛇 | Creature / Deity | central | 中次二经 · 阳山 | `serpent_deity` | Woodblock Emblem Plate |
| `SHJ-C08` | Mount Gumi | 姑媱之山 | Location | central | 中次七经 · 瑶草 | `jade_altar` | Woodblock Emblem Plate |

## 3. Classics (18 Scrolls), Realms & Seas

### 3.1 The 18 Scrolls (《山海經》十八卷)

| Scroll | Classical Title | Section | English Title | App Realm Mapping | Implemented Entities from This Scroll |
| --- | --- | --- | --- | --- | --- |
| 卷一 | 南山經 | 五藏山經 | Classic of the Southern Mountains | South Mountains | **Represented (5)**: `SHJ-S01` 九尾狐, `SHJ-S02` 青丘之山, `SHJ-S03` 凤凰, `SHJ-S04` 丹穴之山, `SHJ-S07` 旋龟 |
| 卷二 | 西山經 | 五藏山經 | Classic of the Western Mountains | West Mountains | **Represented (9)**: `SHJ-W01` 昆仑之丘, `SHJ-W02` 西王母, `SHJ-W03` 陆吾, `SHJ-W04` 帝江, `SHJ-W05` 不周之山, `SHJ-W07` 穷奇, `SHJ-N03` 钟山, `SHJ-N05` 驳, `SHJ-C02` 毕方 |
| 卷三 | 北山經 | 五藏山經 | Classic of the Northern Mountains | North Wilderness | **Represented (4)**: `SHJ-N02` 精卫, `SHJ-N06` 肥遗, `SHJ-N07` 诸犍, `SHJ-C04` 狍鸮 |
| 卷四 | 東山經 | 五藏山經 | Classic of the Eastern Mountains | East Sea & Peaks | **Represented (2)**: `SHJ-E05` 蜚, `SHJ-E06` 当康 |
| 卷五 | 中山經 | 五藏山經 | Classic of the Central Mountains | Central Realm | **Represented (5)**: `SHJ-C01` 太室之山, `SHJ-C05` 夫诸, `SHJ-C06` 鸣蛇, `SHJ-C07` 化蛇, `SHJ-C08` 姑媱之山 |
| 卷六 | 海外南經 | 海外經 | Classic of Regions Beyond the Southern Sea | South Mountains | **Represented (2)**: `SHJ-S05` 祝融, `SHJ-S08` 羽民国 |
| 卷七 | 海外西經 | 海外經 | Classic of Regions Beyond the Western Sea | West Mountains | **Represented (1)**: `SHJ-W06` 刑天 |
| 卷八 | 海外北經 | 海外經 | Classic of Regions Beyond the Northern Sea | North Wilderness | **Represented (4)**: `SHJ-N03` 钟山, `SHJ-N04` 相柳, `SHJ-N05` 驳, `SHJ-C03` 邓林 |
| 卷九 | 海外東經 | 海外經 | Classic of Regions Beyond the Eastern Sea | East Sea & Peaks | **Represented (3)**: `SHJ-E01` 扶桑, `SHJ-E07` 句芒, `SHJ-E08` 君子国 |
| 卷十 | 海內南經 | 海內經（四方） | Classic of Regions Within the Southern Sea | South Mountains | **Represented (1)**: `SHJ-S06` 巴蛇 |
| 卷十一 | 海內西經 | 海內經（四方） | Classic of Regions Within the Western Sea | West Mountains | **Represented (1)**: `SHJ-W08` 开明兽 |
| 卷十二 | 海內北經 | 海內經（四方） | Classic of Regions Within the Northern Sea | East / North Seas | **Represented (2)**: `SHJ-W07` 穷奇, `SHJ-E02` 蓬莱仙岛 |
| 卷十三 | 海內東經 | 海內經（四方） | Classic of Regions Within the Eastern Sea | East Sea & Peaks | Not Yet Represented by Standalone Entry |
| 卷十四 | 大荒東經 | 大荒經 | Classic of the Great Wilderness: East | East Sea & Peaks | **Represented (2)**: `SHJ-E03` 应龙, `SHJ-E04` 夔 |
| 卷十五 | 大荒南經 | 大荒經 | Classic of the Great Wilderness: South | South Mountains | Not Yet Represented by Standalone Entry |
| 卷十六 | 大荒西經 | 大荒經 | Classic of the Great Wilderness: West | West Mountains | **Represented (1)**: `SHJ-W05` 不周之山 |
| 卷十七 | 大荒北經 | 大荒經 | Classic of the Great Wilderness: North | North Wilderness | **Represented (3)**: `SHJ-N01` 烛龙, `SHJ-N04` 相柳, `SHJ-C03` 邓林 |
| 卷十八 | 海內經 | 海內經（總） | Classic of Regions Within the Seas | North Wilderness / All Realms | **Represented (1)**: `SHJ-N08` 幽都之山 |

### 3.2 Seas & Cosmic Regions (四海與大荒)

| Name | Type | Description | App Representation / Status |
| --- | --- | --- | --- |
| 東海 | Four Seas | Eastern Sea (home to Penglai, Fusang, Mount Liubo) | Modeled — East Sea & Peaks realm (`SHJ-E01`–`SHJ-E08`) |
| 南海 | Four Seas | Southern Sea (bordering Mount Danxue & Feathered Folk) | Modeled — South Mountains realm (`SHJ-S01`–`SHJ-S08`) |
| 西海 | Four Seas | Western Sea (west of Mount Zhaoyao & Kunlun) | Modeled — West Mountains realm (`SHJ-W01`–`SHJ-W08`) |
| 北海 | Four Seas | Northern Sea (containing Mount Youdu & Black River) | Modeled — North Wilderness realm (`SHJ-N01`–`SHJ-N08`) |
| 渤海 | Inland Sea | Bohai / Coastal Sea receiving the Dan River | Mentioned in Lore (`SHJ-S04`, `SHJ-E02`) |
| 流沙 | Wilderness Region | Shifting Sands desert of the far West | Not Implemented (standalone landmark) |
| 大壑 | Abyssal Sea | The Great Abyss beyond the Eastern Sea (Realm of Shaohao) | Not Implemented (standalone landmark) |
| 大荒 | Outer Cosmos | The Four Great Wildernesses beyond the Four Seas | Modeled — Outer Archipelagos across all 4 cardinal realms |
| 六合／四海之內 | Cosmic Frame | The entire Six Directions & Four Seas cosmos | Modeled — Full 3D Relief World Map & Compass Ring |

## 4. Deities, Mountain Spirits & Mythic Sovereigns (神祇、山神與帝王 — 92 entries)

| Name (Chinese) | Role / Description | Source Scroll(s) | App Status |
| --- | --- | --- | --- |
| 西王母 | Queen Mother of the West | 西山經、海內西經、大荒西經 | **Implemented** (`SHJ-W02` — Xiwangmu) |
| 陸吾 | Steward of Mount Kunlun & Nine Heavens | 西山經 | **Implemented** (`SHJ-W03` — Luwu) |
| 帝江 | Faceless Spirit of Song & Dance (Mount Tian) | 西山經 | **Implemented** (`SHJ-W04` — Di Jiang) |
| 刑天 | Headless Warrior Deity | 海外西經 | **Implemented** (`SHJ-W06` — Xing Tian) |
| 祝融 | Deity of the South & Fire | 海外南經、大荒西經、海內經 | **Implemented** (`SHJ-S05` — Zhurong) |
| 句芒 | Deity of the East & Spring | 海外東經 | **Implemented** (`SHJ-E07` — Goumang) |
| 燭龍（燭陰） | Torch Dragon of Mount Zhong | 海外北經、大荒北經 | **Implemented** (`SHJ-N01` — Zhulong — Torch Dragon) |
| 相柳（相繇） | Nine-Headed Minister of Gong Gong | 海外北經、大荒北經 | **Implemented** (`SHJ-N04` — Xiangliu) |
| 黃帝 | Yellow Emperor | 西山經、大荒東經 | Mentioned in Lore (`SHJ-E04`) |
| 炎帝 | Flame Emperor (Shennong) | 北山經、大荒西經、海內經 | Mentioned in Lore (`SHJ-N02`) |
| 共工 | Water Deity Gong Gong | 海外北經、大荒西經、大荒北經、海內經 | Mentioned in Lore (`SHJ-N04`) |
| 夸父 | Sun-Chasing Giant Kua Fu | 北山經、東山經、中山經、海外北經、大荒東經、大荒北經 | Mentioned in Lore (`SHJ-E03`, `SHJ-C03`) |
| 蚩尤 | War Deity Chi You | 大荒東經、大荒南經、大荒北經 | Mentioned in Lore (`SHJ-E03`) |
| 女娃 | Daughter of Emperor Yan (became Jingwei) | 北山經 | Mentioned in Lore (`SHJ-N02`) |
| 女尸（瑤姬） | Daughter of the Emperor on Mount Gumi | 中山經 | Mentioned in Lore (`SHJ-C08`) |
| 熏池 | Mountain Deity of Mount Ao’an | 中山經 | Mentioned in Lore (`SHJ-C05`) |
| 蓐收 | Deity of the West & Autumn | 西山經、海外西經 | Not Implemented |
| 禺彊（禺京） | Deity of the North Sea & Winds | 海外北經、大荒東經、大荒北經 | Not Implemented |
| 帝俊 | Supreme Eastern Emperor Di Jun | 大荒東經、大荒南經、大荒西經、大荒北經、海內經 | Mentioned in Lore (`SHJ-E01`) |
| 帝顓頊 | Emperor Zhuanxu | 海外北經、海內東經、大荒東經、大荒南經、大荒西經、大荒北經、海內經 | Mentioned in Lore (`SHJ-W05`) |
| 帝嚳 | Emperor Ku | 海外南經、海內北經、大荒南經 | Not Implemented |
| 帝堯 | Emperor Yao | 南山經、中山經、海外南經、海外東經、海內北經、大荒南經 | Not Implemented |
| 帝舜 | Emperor Shun | 海內南經、海內北經、海內東經、大荒東經、大荒南經、海內經 | Not Implemented |
| 大禹（禹） | Yu the Great, Tamer of the Flood | 中山經、海外北經、海外東經、海內西經、大荒南經、大荒西經、大荒北經、海內經 | Mentioned in Lore (`SHJ-E03`, `SHJ-N04`) |
| 鯀 | Gun, Father of Yu who Stole Xirang Soil | 大荒南經、大荒北經、海內經 | Not Implemented |
| 女媧 | Creator Goddess Nüwa | 大荒西經 | Mentioned in Lore (`SHJ-W05`) |
| 少昊 | Sovereign of the West Shaohao | 西山經、大荒東經、大荒南經、大荒北經 | Not Implemented |
| 女魃（魃） | Drought Goddess Nüba | 大荒北經 | Not Implemented |
| 羲和 | Mother of the Ten Suns | 大荒東經、大荒南經 | Mentioned in Lore (`SHJ-E01`) |
| 常羲 | Mother of the Twelve Moons | 大荒西經 | Not Implemented |
| 羿（后羿） | Divine Archer Yi | 海外南經、海內西經、大荒南經、海內經 | Not Implemented |
| 夏后啟（夏后開） | King Qi of Xia | 海外西經、海內南經、大荒西經 | Not Implemented |
| 王亥 | Ancestral Hero Wang Hai | 大荒東經 | Not Implemented |
| 后稷 | Lord of Millet Hou Ji | 西山經、海內西經、大荒西經、海內經 | Not Implemented |
| 天吳 | Eight-Headed, Eight-Tailed Water God of Chaoyang Valley | 海外東經、大荒東經 | Not Implemented |
| 奢比尸 | Beast-Bodied, Human-Faced Spirit with Twin Serpents | 大荒東經 | Not Implemented |
| 彊良 | Tiger-Headed, Human-Bodied Spirit Holding Serpents | 大荒北經 | Not Implemented |
| 貳負 | Deity Who Slew Yayu (bound with Wei) | 海內西經、海內北經 | Not Implemented |
| 危 | Minister of Erfu | 海內西經、海內北經 | Not Implemented |
| 雷神 | Thunder God of Lei Marsh (Dragon Body, Human Head) | 海內東經 | Not Implemented |
| 英招 | Horse-Bodied, Winged Steward of the Emperor’s Garden | 西山經 | Not Implemented |
| 長乘 | Nine-Virtue Deity of Mount Gui | 西山經 | Not Implemented |
| 耆童（老童） | Son of Zhuanxu on Mount Gui | 西山經、大荒西經 | Not Implemented |
| 鼓 | Human-Faced Dragon Son of Mount Zhong’s Spirit | 西山經、北山經、中山經、海內東經、大荒東經、海內經 | Not Implemented |
| 欽䲹 | Deity Who Conspired with Gu to Slay Baojiang | 西山經 | Not Implemented |
| 葆江 | Deity Slain at Mount Kunlun | 西山經 | Not Implemented |
| 泰逢 | Auspicious Spirit of Mount He Generating Winds & Clouds | 中山經 | Not Implemented |
| 武羅 | Leopard-Tailed, Jade-Belted Deity of Mount Qingyao | 中山經 | Not Implemented |
| 計蒙 | Dragon-Headed Rain Deity of Mount Guang | 中山經 | Not Implemented |
| 耕父 | Luminous River Spirit of Mount Feng | 中山經 | Not Implemented |
| 驕蟲 | Spirit of Bees & Wasps on Mount Pingfeng | 中山經 | Not Implemented |
| 于兒 | Spirit of Mount Fu Holding Twin Serpents | 中山經 | Not Implemented |
| 帝臺 | Deity of Mount Gumu & Ritual Stone Tables | 中山經 | Not Implemented |
| 素女 | Spirit Maiden of Music & Healing | 海內經 | Not Implemented |
| 巫咸 | Master of the Ten Shamans of Mount Ling | 海外西經、大荒西經 | Not Implemented |
| 巫即 | Shaman of Mount Ling | 大荒西經 | Not Implemented |
| 巫彭 | Healing Shaman holding Elixir of Immortality | 海內西經、大荒西經 | Not Implemented |
| 巫姑 | Shaman of Mount Ling | 大荒西經 | Not Implemented |
| 巫真 | Shaman of Mount Ling | 大荒西經 | Not Implemented |
| 巫禮 | Shaman of Mount Ling | 大荒西經 | Not Implemented |
| 巫抵 | Healing Shaman | 海內西經、大荒西經 | Not Implemented |
| 巫謝 | Shaman of Mount Ling | 大荒西經 | Not Implemented |
| 巫羅 | Shaman of Mount Ling | 大荒西經 | Not Implemented |
| 巫陽 | Healing Shaman | 海內西經 | Not Implemented |
| 巫履 | Healing Shaman | 海內西經 | Not Implemented |
| 巫凡 | Healing Shaman | 海內西經 | Not Implemented |
| 巫相 | Healing Shaman | 海內西經 | Not Implemented |
| 延維（委蛇） | Twin-Headed Serpent Spirit Yanwei | 大荒南經、海內經 | Not Implemented |
| 雨師妾 | Rain-Master Spirit Holding Green & Red Serpents | 海外東經 | Not Implemented |
| 風伯 | Wind Master (assisted Chi You) | 中山經、大荒北經 | Not Implemented |
| 雨師 | Rain Master (assisted Chi You) | 海外東經、大荒北經 | Not Implemented |
| 太子長琴 | Deity of Music on Mount Yaoshan | 大荒西經 | Not Implemented |
| 重 | Deity Who Raised Heaven | 大荒南經、大荒西經 | Not Implemented |
| 黎 | Deity Who Pressed Down Earth | 大荒西經、大荒北經 | Not Implemented |
| 女丑 | Shamaness Scorched by the Ten Suns | 海外西經、大荒東經、大荒西經 | Not Implemented |
| 王子夜之尸 | Dispersed Spirit Body of Prince Ye | 海內北經 | Not Implemented |
| 據比之尸 | Broken-Necked Spirit of Jubi | 海內北經 | Not Implemented |
| 夏耕之尸 | Headless Spirit of Xia Geng (like Xing Tian) | 大荒西經 | Not Implemented |
| 豎亥 | Great Pacer Who Measured Earth from East to West | 海外東經 | Not Implemented |
| 伯夷父 | Mythic Ancestor Boyifu | 海內經 | Not Implemented |
| 帝鴻 | Ancestral Sovereign Dihong | 大荒東經 | Not Implemented |
| 娥皇 | Wife of Emperor Shun | 大荒南經 | Not Implemented |
| 帝之二女（湘君／湘夫人） | Two Daughters of Emperor Yao (Xiang River Goddesses) | 中山經 | Not Implemented |
| 冰夷（馮夷） | River God of the Yellow River | 海內北經 | Not Implemented |
| 韓流 | Father of Zhuanxu | 海內經 | Not Implemented |
| 昌意 | Son of Yellow Emperor | 海內經 | Not Implemented |
| 禺號 | Sea Deity Yuhao | 大荒北經、海內經 | Not Implemented |
| 弇茲 | Western Wind Goddess Yanzi | 大荒西經 | Not Implemented |
| 因因乎 | Southern Wind Spirit | 大荒南經 | Not Implemented |
| 折丹 | Eastern Wind Spirit | 大荒東經 | Not Implemented |
| 石夷 | Western Wind Spirit on Mount Yuyu | 大荒西經 | Not Implemented |
| 九鳳 | Nine-Headed Bird Deity of Dahuang North | 大荒北經 | Not Implemented |

## 5. Mythical Creatures (異獸、珍禽、奇魚與靈蛇)

### 5.1 Mythical Beasts (異獸 — 91 entries)

| Name (Chinese) | Source Scroll(s) | App Status |
| --- | --- | --- |
| 窮奇 | 西山經、海內北經 | **Implemented** (`SHJ-W07` — Qiongqi) |
| 諸犍 | 北山經 | **Implemented** (`SHJ-N07` — Zhujian) |
| 當康 | 東山經 | **Implemented** (`SHJ-E06` — Dang Kang) |
| 蜚 | 東山經 | **Implemented** (`SHJ-E05` — Fei — Plague Ox) |
| 夫諸 | 中山經 | **Implemented** (`SHJ-C05` — Fuzhu — Four-Horned Deer) |
| 夔 | 大荒東經 | **Implemented** (`SHJ-E04` — Kui — Thunder Ox) |
| 九尾狐 | 南山經、海外東經 | **Implemented** (`SHJ-S01` — Nine-Tailed Fox) |
| 開明獸 | 海內西經 | **Implemented** (`SHJ-W08` — Kaiming — Nine-Headed Guardian) |
| 駮（駁） | 西山經、海外北經 | **Implemented** (`SHJ-N05` — Bo — Horned War Steed) |
| 狍鴞（饕餮） | 北山經 | **Implemented** (`SHJ-C04` — Paoxiao — Taotie) |
| 雷獸 | 大荒東經 | Mentioned in Lore (`SHJ-E04`) |
| 玄豹 | 中山經、海內經 | Mentioned in Lore (`SHJ-N08`) |
| 玄虎 | 海內經 | Mentioned in Lore (`SHJ-N08`) |
| 鹿蜀 | 南山經 | Not Implemented |
| 類 | 南山經 | Not Implemented |
| 猼訑 | 南山經 | Not Implemented |
| 貍力 | 南山經 | Not Implemented |
| 猾褢 | 南山經 | Not Implemented |
| 彘 | 南山經 | Not Implemented |
| 䍺 | 南山經 | Not Implemented |
| 蠱雕 | 南山經 | Not Implemented |
| 羬羊 | 西山經 | Not Implemented |
| 毫彘 | 西山經 | Not Implemented |
| 嚻 | 西山經 | Not Implemented |
| 谿邊 | 西山經 | Not Implemented |
| 𤣎如 | 西山經 | Not Implemented |
| 朱厭 | 西山經 | Not Implemented |
| 舉父 | 西山經 | Not Implemented |
| 土螻 | 西山經 | Not Implemented |
| 狡 | 西山經 | Not Implemented |
| 天狗 | 西山經 | Not Implemented |
| 𢕟𢓨 | 西山經 | Not Implemented |
| 讙 | 西山經 | Not Implemented |
| 孰湖 | 西山經 | Not Implemented |
| 䑏疏 | 北山經 | Not Implemented |
| 孟槐 | 北山經 | Not Implemented |
| 耳鼠 | 北山經 | Not Implemented |
| 孟極 | 北山經 | Not Implemented |
| 幽鴳 | 北山經 | Not Implemented |
| 足訾 | 北山經 | Not Implemented |
| 那父 | 北山經 | Not Implemented |
| 窫窳 | 北山經、海內南經、海內西經、海內北經、海內經 | Not Implemented |
| 諸懷 | 北山經 | Not Implemented |
| 狕 | 北山經 | Not Implemented |
| 獨𤞞 | 北山經 | Not Implemented |
| 䮝 | 北山經 | Not Implemented |
| 天馬 | 北山經 | Not Implemented |
| 鶌鶋 | 北山經 | Not Implemented |
| 飛鼠 | 北山經 | Not Implemented |
| 領胡 | 北山經 | Not Implemented |
| 䍶䍶 | 北山經 | Not Implemented |
| 獂 | 北山經 | Not Implemented |
| 羆 | 北山經 | Not Implemented |
| 從從 | 東山經 | Not Implemented |
| 狪狪 | 東山經 | Not Implemented |
| 犰狳 | 東山經 | Not Implemented |
| 朱獳 | 東山經 | Not Implemented |
| 獙獙 | 東山經 | Not Implemented |
| 蠪姪 | 東山經 | Not Implemented |
| 峳峳 | 東山經 | Not Implemented |
| 妴胡 | 東山經 | Not Implemented |
| 精精 | 東山經 | Not Implemented |
| 猲狙 | 東山經 | Not Implemented |
| 合窳 | 東山經 | Not Implemented |
| 㔮 | 中山經 | Not Implemented |
| 朏朏 | 中山經 | Not Implemented |
| 蠪蛭 | 中山經 | Not Implemented |
| 馬腹 | 中山經 | Not Implemented |
| 䴦 | 中山經 | Not Implemented |
| 𤢺 | 中山經 | Not Implemented |
| 山膏 | 中山經 | Not Implemented |
| 文文 | 中山經 | Not Implemented |
| 雍和 | 中山經 | Not Implemented |
| 獜 | 中山經 | Not Implemented |
| 𤟑 | 中山經 | Not Implemented |
| 狙如 | 中山經 | Not Implemented |
| 𤝻即 | 中山經 | Not Implemented |
| 梁渠 | 中山經 | Not Implemented |
| 聞𧲂 | 中山經 | Not Implemented |
| 蛫 | 中山經 | Not Implemented |
| 騊駼 | 海外北經 | Not Implemented |
| 䟣踢 | 大荒南經 | Not Implemented |
| 屏蓬 | 大荒西經 | Not Implemented |
| 騶吾 | 海內北經 | Not Implemented |
| 乘黃 | 海外西經 | Not Implemented |
| 吉量 | 海內北經 | Not Implemented |
| 雙雙 | 大荒南經 | Not Implemented |
| 狌狌（猩猩） | 南山經、海內南經、海內經 | Not Implemented |
| 視肉 | 海外南經、海外北經、海外東經、海內西經、大荒東經、大荒南經、大荒西經、大荒北經 | Not Implemented |
| 梟陽（贛巨人） | 海內南經 | Not Implemented |
| 山𤟤 | 北山經 | Not Implemented |

### 5.2 Mythical Birds (珍禽 — 53 entries)

| Name (Chinese) | Source Scroll(s) | App Status |
| --- | --- | --- |
| 肥遺 | 西山經 | **Implemented** (`SHJ-N06` — Feiyi — Twin-Bodied Serpent) |
| 畢方 | 西山經、海外南經、海內西經 | **Implemented** (`SHJ-C02` — Bifang) |
| 精衛 | 北山經 | **Implemented** (`SHJ-N02` — Jingwei) |
| 鳳皇（鳳凰） | 南山經、海外西經、海內西經、大荒南經、大荒西經、大荒北經 | **Implemented** (`SHJ-S03` — Fenghuang) |
| 比翼鳥 | 海外南經 | Mentioned in Lore (`SHJ-S08`) |
| 玄鳥 | 大荒北經、海內經 | Mentioned in Lore (`SHJ-N08`) |
| 𪁺𩿧 | 南山經 | Not Implemented |
| 灌灌 | 南山經 | Not Implemented |
| 瞿如 | 南山經 | Not Implemented |
| 顒 | 南山經 | Not Implemented |
| 䳋渠 | 西山經 | Not Implemented |
| 櫟 | 西山經 | Not Implemented |
| 數斯 | 西山經 | Not Implemented |
| 鸚䳇 | 西山經 | Not Implemented |
| 鸞鳥 | 西山經、海外西經、海內西經、大荒南經、大荒西經、大荒北經、海內經 | Not Implemented |
| 鳧徯 | 西山經 | Not Implemented |
| 蠻蠻 | 西山經 | Not Implemented |
| 欽原 | 西山經 | Not Implemented |
| 鶉鳥 | 西山經 | Not Implemented |
| 胜遇 | 西山經 | Not Implemented |
| 鴟 | 西山經 | Not Implemented |
| 鵸鵌 | 西山經 | Not Implemented |
| 鵸䳜 | 北山經 | Not Implemented |
| 鵁 | 北山經 | Not Implemented |
| 白鵺 | 北山經 | Not Implemented |
| 竦斯 | 北山經 | Not Implemented |
| 𪄀𪃑 | 北山經 | Not Implemented |
| 嚻 | 北山經 | Not Implemented |
| 䴅 | 北山經 | Not Implemented |
| 天馬 | 北山經 | Not Implemented |
| 鶌鶋 | 北山經 | Not Implemented |
| 象蛇 | 北山經 | Not Implemented |
| 酸與 | 北山經 | Not Implemented |
| 鴣𪄶 | 北山經 | Not Implemented |
| 黃鳥 | 北山經 | Not Implemented |
| 䖪鼠 | 東山經 | Not Implemented |
| 絜鉤 | 東山經 | Not Implemented |
| 鬿雀 | 東山經 | Not Implemented |
| 鴢 | 中山經 | Not Implemented |
| 鴒䳩 | 中山經 | Not Implemented |
| 竊脂 | 中山經 | Not Implemented |
| 跂踵 | 中山經 | Not Implemented |
| 鴆 | 中山經 | Not Implemented |
| 嬰勺 | 中山經 | Not Implemented |
| 青耕 | 中山經 | Not Implemented |
| 䳅鵌 | 中山經 | Not Implemented |
| 三青鳥 | 西山經、海外西經、海外北經、海內西經、大荒東經、大荒西經、大荒北經 | Not Implemented |
| 滅蒙鳥 | 海外西經 | Not Implemented |
| 九鳳 | 大荒北經 | Not Implemented |
| 鴸 | 南山經 | Not Implemented |
| 孟鳥 | 海內北經 | Not Implemented |
| 狂鳥 | 大荒西經 | Not Implemented |
| 離朱 | 海外南經、海外北經、海內西經 | Not Implemented |

### 5.3 Aquatic Creatures — Fish & Tortoises (奇魚與靈龜 — 27 entries)

| Name (Chinese) | Source Scroll(s) | App Status |
| --- | --- | --- |
| 旋龜 | 南山經、中山經 | **Implemented** (`SHJ-S07` — Xuan Gui — Whirling Tortoise) |
| 玄龜 | 南山經 | **Implemented** (`SHJ-S07` — Xuan Gui — Whirling Tortoise) |
| 赤鱬 | 南山經 | Mentioned in Lore (`SHJ-S02`) |
| 鯥 | 南山經 | Not Implemented |
| 鰠魚 | 西山經 | Not Implemented |
| 何羅 | 北山經 | Not Implemented |
| 鰼鰼 | 北山經 | Not Implemented |
| 䰽䰽 | 北山經 | Not Implemented |
| 抄魚 | 北山經 | Not Implemented |
| 蒲夷 | 北山經 | Not Implemented |
| 鱅鱅 | 東山經 | Not Implemented |
| 堪㐨 | 東山經 | Not Implemented |
| 鮯鮯之魚 | 東山經 | Not Implemented |
| 鱃魚 | 東山經 | Not Implemented |
| 𦬊 | 東山經 | Not Implemented |
| 薄魚 | 東山經 | Not Implemented |
| 䱻魚 | 東山經 | Not Implemented |
| 脩辟 | 中山經 | Not Implemented |
| 魚婦 | 大荒西經 | Not Implemented |
| 文鰩魚 | 西山經 | Not Implemented |
| 人魚（鯢魚） | 西山經、北山經、中山經 | Not Implemented |
| 陵魚 | 海內東經 | Not Implemented |
| 虎蛟 | 南山經 | Not Implemented |
| 何羅魚 | 北山經 | Not Implemented |
| 鰼鰼之魚 | 北山經 | Not Implemented |
| 鱅鱅之魚 | 東山經 | Not Implemented |
| 脩辟魚 | 中山經 | Not Implemented |

### 5.4 Serpents & Dragons (靈蛇與神龍 — 13 entries)

| Name (Chinese) | Source Scroll(s) | App Status |
| --- | --- | --- |
| 肥遺 | 西山經、北山經 | **Implemented** (`SHJ-N06` — Feiyi — Twin-Bodied Serpent) |
| 鳴蛇 | 中山經 | **Implemented** (`SHJ-C06` — Ming She — Chiming Serpent) |
| 化蛇 | 中山經 | **Implemented** (`SHJ-C07` — Hua She — Flood Serpent) |
| 應龍 | 大荒東經、大荒北經 | **Implemented** (`SHJ-E03` — Yinglong) |
| 燭龍（燭陰） | 海外北經、大荒北經 | **Implemented** (`SHJ-N01` — Zhulong — Torch Dragon) |
| 巴蛇 | 海內南經 | **Implemented** (`SHJ-S06` — Ba Snake) |
| 相柳（相繇） | 海外北經、大荒北經 | **Implemented** (`SHJ-N04` — Xiangliu) |
| 玄蛇 | 大荒南經、海內經 | Mentioned in Lore (`SHJ-N08`) |
| 黑蛇 | 海內南經、海內經 | Mentioned in Lore (`SHJ-S06`) |
| 長蛇 | 北山經 | Not Implemented |
| 延維（委蛇） | 大荒南經、海內經 | Not Implemented |
| 琴蟲 | 大荒北經 | Not Implemented |
| 飛蛇（騰蛇） | 中山經 | Not Implemented |

## 6. Sacred Trees, Mythic Flora & Notable Landmarks (神木、仙草與聖地 — 25 entries)

| Name (Chinese) | Category | Description | Source Scroll(s) | App Status |
| --- | --- | --- | --- | --- |
| 扶桑 | Sacred Tree | Solar Mulberry of the Ten Suns in Tang Valley | 海外東經 | **Implemented** (`SHJ-E01` — Fusang Tree) |
| 鄧林 | Sacred Forest | Peach Forest born from Kua Fu’s staff | 海外北經 | **Implemented** (`SHJ-C03` — Denglin — Kua Fu’s Grove) |
| 蓬萊山 | Immortal Isle | Mountain-Island of Immortals in the Eastern Sea | 海內東經 | **Implemented** (`SHJ-E02` — Penglai Isle) |
| 湯谷 | Sacred Valley | Boiling Valley where the Ten Suns bathe | 西山經、海外東經、大荒東經 | Mentioned in Lore (`SHJ-E01`) |
| 䔄草（瑤草） | Sacred Herb | Fragrant Yellow Herb of Mount Gumi / Mount Taishi | 中山經 | Mentioned in Lore (`SHJ-C01`, `SHJ-C08`) |
| 薰華草 | Sacred Herb | Dawn-to-Dusk Blossom of the Country of Gentlemen | 海外東經 | Mentioned in Lore (`SHJ-E08`) |
| 栯木 | Sacred Tree | Crimson-Grained Tree of Mount Taishi ending jealousy | 中山經 | Mentioned in Lore (`SHJ-C01`) |
| 大人之市 | Maritime Landmark | Market of the Great Ones amidst the Sea near Penglai | 海內東經、大荒東經 | Mentioned in Lore (`SHJ-E02`) |
| 建木 | Sacred Tree | Cosmic Axis Tree at Duguang Field linking Heaven & Earth | 海內南經、海內經 | Not Implemented |
| 若木 | Sacred Tree | Luminous Western Tree where the Sun sets | 大荒北經、海內經 | Not Implemented |
| 尋木 | Sacred Tree | Thousand-li Tall Giant Tree in the Northern Wilderness | 海外北經 | Not Implemented |
| 不死樹 | Sacred Tree | Tree of Immortality of the Unaging People | 海內西經 | Not Implemented |
| 甘木 | Sacred Tree | Sweet Tree of Immortality on Mount Busi | 大荒南經 | Not Implemented |
| 沙棠 | Sacred Tree | Yellow-Blossomed Tree preventing drowning | 西山經 | Not Implemented |
| 帝休 | Sacred Tree | Five-Colored Tree of Mount Shaoshih that banishes sorrow | 中山經 | Not Implemented |
| 迷穀 | Sacred Tree | Luminous Tree of Mount Zhaoyao preventing travelers from losing their way | 南山經 | Not Implemented |
| 祝餘 | Sacred Herb | Leek-like Blue-Blossomed Herb that ends hunger | 南山經 | Not Implemented |
| 息壤 | Cosmic Substance | Self-Growing Magic Soil stolen by Gun to dam the Great Flood | 海內經 | Not Implemented |
| 視肉 | Immortal Substance | Self-Regenerating Immortal Flesh in Mythic Realms | 海外南經、海外北經、海外東經、海內西經、大荒東經、大荒南經、大荒西經、大荒北經 | Not Implemented |
| 都廣之野 | Sacred Plain | Fertile Central Paradise where Phoenixes sing and Grain grows wild | 海內經 | Not Implemented |
| 大樂之野 | Sacred Plain | Plain where King Qi performed the Nine Songs | 海外西經 | Not Implemented |
| 軒轅之丘 | Sacred Mound | Mound of the Yellow Emperor in the Overseas West | 西山經、海外西經 | Not Implemented |
| 眾帝之臺 | Sacred Terrace | Terrace raised by Yu the Great after slaying Xiangliu | 海外北經 | Not Implemented |
| 共工之臺 | Sacred Terrace | Terrace of Gong Gong where archers dare not shoot north | 海外北經、大荒北經 | Not Implemented |
| 帝臺之棋 | Sacred Relic | Five-Colored Ritual Stones of Deity Ditai | 中山經 | Not Implemented |

## 7. Overseas, Inner-Sea & Wilderness Countries & Peoples (海外、海內與大荒諸國之民 — 124 entries)

| Country / People (Chinese) | Source Scroll(s) | App Status |
| --- | --- | --- |
| 羽民國 | 海外南經、海內西經、大荒南經 | **Implemented** (`SHJ-S08` — Land of Feathered Folk) |
| 君子國 | 海外東經、大荒東經 | **Implemented** (`SHJ-E08` — Country of Gentlemen) |
| 結匈國 | 海外南經、海外西經 | Not Implemented |
| 讙頭國 | 海外南經 | Not Implemented |
| 讙朱國 | 海外南經 | Not Implemented |
| 厭火國 | 海外南經 | Not Implemented |
| 三苗國 | 海外南經 | Not Implemented |
| 三毛國 | 海外南經 | Not Implemented |
| 臷國 | 海外南經 | Not Implemented |
| 貫匈國 | 海外南經 | Not Implemented |
| 交脛國 | 海外南經 | Not Implemented |
| 穿匈國 | 海外南經 | Not Implemented |
| 反舌國 | 海外南經 | Not Implemented |
| 支舌國 | 海外南經 | Not Implemented |
| 三首國 | 海外南經 | Not Implemented |
| 長臂國 | 海外南經 | Not Implemented |
| 不死民 | 海外南經、大荒南經 | Not Implemented |
| 三身國 | 海外西經 | Not Implemented |
| 一臂國 | 海外西經 | Not Implemented |
| 奇肱國 | 海外西經 | Not Implemented |
| 丈夫國 | 海外西經、大荒西經 | Not Implemented |
| 巫咸國 | 海外西經 | Not Implemented |
| 女子國 | 海外西經、大荒西經 | Not Implemented |
| 軒轅國 | 海外西經、大荒西經 | Not Implemented |
| 白民國 | 海外西經、大荒東經、大荒西經 | Not Implemented |
| 肅慎國 | 海外西經、大荒北經 | Not Implemented |
| 長股國 | 海外西經 | Not Implemented |
| 無啓國 | 海外北經 | Mentioned in Lore (`SHJ-N03`) |
| 一目國 | 海外北經 | Not Implemented |
| 柔利國 | 海外北經 | Not Implemented |
| 留利國 | 海外北經 | Not Implemented |
| 深目國 | 海外北經 | Not Implemented |
| 無腸國 | 海外北經、大荒北經 | Not Implemented |
| 聶耳國 | 海外北經 | Not Implemented |
| 夸父國 | 海外北經 | Not Implemented |
| 拘癭國 | 海外北經 | Not Implemented |
| 利癭國 | 海外北經 | Not Implemented |
| 跂踵國 | 海外北經 | Not Implemented |
| 大人國 | 海外東經、大荒東經、大荒北經 | Not Implemented |
| 青丘國 | 海外東經、大荒東經 | Not Implemented |
| 黑齒國 | 海外東經、大荒東經 | Mentioned in Lore (`SHJ-E01`) |
| 雨師妾國 | 海外東經 | Not Implemented |
| 玄股國 | 海外東經 | Not Implemented |
| 毛民國 | 海外東經、大荒北經 | Not Implemented |
| 勞民國 | 海外東經 | Not Implemented |
| 教民 | 海外東經 | Not Implemented |
| 伯慮國 | 海內南經 | Not Implemented |
| 離耳國 | 海內南經 | Not Implemented |
| 雕題國 | 海內南經 | Not Implemented |
| 梟陽國 | 海內南經 | Not Implemented |
| 氐人國 | 海內南經、大荒西經 | Not Implemented |
| 開題國 | 海內南經、海內北經 | Not Implemented |
| 氐國 | 海內西經 | Not Implemented |
| 流黃酆氏國 | 海內西經 | Not Implemented |
| 月支國 | 海內西經 | Not Implemented |
| 犬封國 | 海內北經 | Not Implemented |
| 鬼國 | 海內北經 | Not Implemented |
| 林氏國 | 海內北經 | Not Implemented |
| 貊國 | 海內北經 | Not Implemented |
| 蓋國 | 海內東經 | Not Implemented |
| 姑射國 | 海內東經 | Not Implemented |
| 少昊國 | 大荒東經 | Not Implemented |
| 羲和國 | 大荒東經、大荒南經 | Not Implemented |
| 小人國 | 大荒東經 | Not Implemented |
| 蒍國 | 大荒東經 | Not Implemented |
| 中容國 | 大荒東經 | Not Implemented |
| 司幽國 | 大荒東經 | Not Implemented |
| 夏州國 | 大荒東經 | Not Implemented |
| 蓋余國 | 大荒東經 | Not Implemented |
| 困民國 | 大荒東經 | Not Implemented |
| 壎民國 | 大荒東經 | Not Implemented |
| 女和月母國 | 大荒東經 | Not Implemented |
| 柔僕民 | 大荒東經 | Not Implemented |
| 搖民 | 大荒東經 | Not Implemented |
| 季禺國 | 大荒南經 | Not Implemented |
| 卵民國 | 大荒南經 | Not Implemented |
| 盈民國 | 大荒南經 | Not Implemented |
| 季釐國 | 大荒南經 | Not Implemented |
| 臷民國 | 大荒南經 | Not Implemented |
| 蜮民國 | 大荒南經 | Not Implemented |
| 鼬姓國 | 大荒南經 | Not Implemented |
| 張弘國 | 大荒南經 | Not Implemented |
| 驩頭國 | 大荒南經 | Not Implemented |
| 長脛國 | 大荒西經 | Not Implemented |
| 西周國 | 大荒西經 | Not Implemented |
| 天民國 | 大荒西經 | Not Implemented |
| 北狄國 | 大荒西經 | Not Implemented |
| 沃民國 | 大荒西經 | Not Implemented |
| 寒荒國 | 大荒西經 | Not Implemented |
| 壽麻國 | 大荒西經 | Not Implemented |
| 蓋山國 | 大荒西經 | Not Implemented |
| 一臂民 | 大荒西經 | Not Implemented |
| 胡不與國 | 大荒北經 | Not Implemented |
| 叔歜國 | 大荒北經 | Not Implemented |
| 北齊國 | 大荒北經 | Not Implemented |
| 始州國 | 大荒北經 | Not Implemented |
| 儋耳國 | 大荒北經 | Not Implemented |
| 深目民國 | 大荒北經 | Not Implemented |
| 犬戎國 | 大荒北經 | Not Implemented |
| 牛黎國 | 大荒北經 | Not Implemented |
| 無繼民 | 大荒北經 | Not Implemented |
| 苗民 | 大荒北經 | Not Implemented |
| 朝雲國 | 海內經 | Not Implemented |
| 司彘國 | 海內經 | Not Implemented |
| 禺中國 | 海內經 | Not Implemented |
| 列襄國 | 海內經 | Not Implemented |
| 鹽長國 | 海內經 | Not Implemented |
| 朱卷國 | 海內經 | Not Implemented |
| 大幽國 | 海內經 | Not Implemented |
| 釘靈國 | 海內經 | Not Implemented |
| 羸民 | 海內經 | Not Implemented |
| 玄丘民 | 海內經 | Mentioned in Lore (`SHJ-N08`) |
| 赤脛民 | 海內經 | Not Implemented |
| 朝鮮 | 海內東經、海內經 | Not Implemented |
| 倭 | 海內東經 | Not Implemented |
| 匈奴 | 海內南經、海內北經 | Not Implemented |
| 列人國 | 海內南經、海內北經 | Not Implemented |
| 巴國 | 海內經 | Not Implemented |
| 天毒 | 海內經 | Not Implemented |
| 壑市 | 海內經 | Not Implemented |
| 鉅燕 | 海內東經 | Not Implemented |
| 閩 | 海內南經 | Not Implemented |
| 甌 | 海內南經 | Not Implemented |
| 周饒國（焦僥國） | 海外南經、大荒南經 | Not Implemented |

## 8. Mountains & Peaks (名山丘嶽 — 440 entries)

| Mountain / Peak (Chinese) | Source Scroll(s) | App Status |
| --- | --- | --- |
| 青丘之山 | 南山經 | **Implemented** (`SHJ-S02` — Mount Qingqiu) |
| 丹穴之山 | 南山經 | **Implemented** (`SHJ-S04` — Mount Danxue) |
| 不周之山 | 西山經 | **Implemented** (`SHJ-W05` — Mount Buzhou) |
| 鍾山 | 西山經 | **Implemented** (`SHJ-N03` — Mount Zhong) |
| 昆侖之丘（崑崙之丘） | 西山經、海內西經、大荒西經 | **Implemented** (`SHJ-W01` — Mount Kunlun) |
| 姑媱之山 | 中山經 | **Implemented** (`SHJ-C08` — Mount Gumi) |
| 泰室之山 | 中山經 | **Implemented** (`SHJ-C01` — Mount Taishi) |
| 蓬萊山 | 海內東經 | **Implemented** (`SHJ-E02` — Penglai Isle) |
| 幽都之山 | 海內經 | **Implemented** (`SHJ-N08` — Mount Youdu) |
| 杻陽之山 | 南山經 | Mentioned in Lore (`SHJ-S07`) |
| 萊山 | 西山經 | Not Implemented |
| 玉山 | 西山經、中山經 | Mentioned in Lore (`SHJ-W02`) |
| 章莪之山 | 西山經 | Mentioned in Lore (`SHJ-C02`) |
| 天山 | 西山經 | Mentioned in Lore (`SHJ-W04`) |
| 邽山 | 西山經 | Mentioned in Lore (`SHJ-W07`) |
| 單張之山 | 北山經 | Mentioned in Lore (`SHJ-N07`) |
| 渾夕之山 | 北山經 | Mentioned in Lore (`SHJ-N06`) |
| 陽山 | 北山經、中山經 | Mentioned in Lore (`SHJ-C07`) |
| 發鳩之山 | 北山經 | Mentioned in Lore (`SHJ-N02`) |
| 欽山 | 東山經 | Mentioned in Lore (`SHJ-E06`) |
| 太山 | 東山經、中山經 | Mentioned in Lore (`SHJ-E05`) |
| 鮮山 | 中山經 | Mentioned in Lore (`SHJ-C06`) |
| 敖岸之山 | 中山經 | Mentioned in Lore (`SHJ-C05`) |
| 常羊之山 | 海外西經 | Mentioned in Lore (`SHJ-W06`) |
| 凶犁土丘 | 大荒東經 | Mentioned in Lore (`SHJ-E03`) |
| 流波山 | 大荒東經 | Mentioned in Lore (`SHJ-E04`) |
| 章尾山 | 大荒北經 | Mentioned in Lore (`SHJ-N01`) |
| 大玄之山 | 海內經 | Mentioned in Lore (`SHJ-N08`) |
| 招搖之山 | 南山經 | Not Implemented |
| 堂庭之山 | 南山經 | Not Implemented |
| 猨翼之山 | 南山經 | Not Implemented |
| 亶爰之山 | 南山經 | Not Implemented |
| 基山 | 南山經 | Not Implemented |
| 箕尾之山 | 南山經、中山經 | Not Implemented |
| 柜山 | 南山經 | Not Implemented |
| 堯光之山 | 南山經 | Not Implemented |
| 羽山 | 南山經 | Not Implemented |
| 瞿父之山 | 南山經 | Not Implemented |
| 句餘之山 | 南山經 | Not Implemented |
| 浮玉之山 | 南山經 | Not Implemented |
| 成山 | 南山經 | Not Implemented |
| 會稽之山 | 南山經 | Not Implemented |
| 夷山 | 南山經 | Not Implemented |
| 僕勾之山 | 南山經 | Not Implemented |
| 咸陰之山 | 南山經 | Not Implemented |
| 洵山 | 南山經 | Not Implemented |
| 虖勺之山 | 南山經 | Not Implemented |
| 區吳之山 | 南山經、中山經 | Not Implemented |
| 鹿吳之山 | 南山經 | Not Implemented |
| 漆吳之山 | 南山經 | Not Implemented |
| 天虞之山 | 南山經 | Not Implemented |
| 禱過之山 | 南山經 | Not Implemented |
| 發爽之山 | 南山經 | Not Implemented |
| 陽夾之山 | 南山經 | Not Implemented |
| 灌湘之山 | 南山經 | Not Implemented |
| 雞山 | 南山經、中山經 | Not Implemented |
| 令丘之山 | 南山經 | Not Implemented |
| 侖者之山 | 南山經 | Not Implemented |
| 禺槀之山 | 南山經 | Not Implemented |
| 南禺之山 | 南山經 | Not Implemented |
| 錢來之山 | 西山經 | Not Implemented |
| 松果之山 | 西山經 | Not Implemented |
| 太華之山 | 西山經 | Not Implemented |
| 小華之山 | 西山經 | Not Implemented |
| 符禺之山 | 西山經 | Not Implemented |
| 石脆之山 | 西山經 | Not Implemented |
| 英山 | 西山經 | Not Implemented |
| 竹山 | 西山經、東山經 | Not Implemented |
| 羭次之山 | 西山經 | Not Implemented |
| 時山 | 西山經 | Not Implemented |
| 大時之山 | 西山經 | Not Implemented |
| 嶓塚之山 | 西山經 | Not Implemented |
| 天帝之山 | 西山經 | Not Implemented |
| 塗途之山 | 西山經 | Not Implemented |
| 黃山 | 西山經 | Not Implemented |
| 翠山 | 西山經 | Not Implemented |
| 騩山 | 西山經、中山經 | Not Implemented |
| 鈐山 | 西山經 | Not Implemented |
| 㤗冒之山 | 西山經 | Not Implemented |
| 數歷之山 | 西山經 | Not Implemented |
| 女牀之山 | 西山經 | Not Implemented |
| 龍首之山 | 西山經 | Not Implemented |
| 鹿臺之山 | 西山經 | Not Implemented |
| 鳥危之山 | 西山經 | Not Implemented |
| 小次之山 | 西山經 | Not Implemented |
| 大次之山 | 西山經 | Not Implemented |
| 薰吳之山 | 西山經 | Not Implemented |
| 厎陽之山 | 西山經 | Not Implemented |
| 眾獸之山 | 西山經 | Not Implemented |
| 皇人之山 | 西山經 | Not Implemented |
| 中皇之山 | 西山經 | Not Implemented |
| 西皇之山 | 西山經 | Not Implemented |
| 崇吾之山 | 西山經 | Not Implemented |
| 長沙之山 | 西山經 | Not Implemented |
| 峚山 | 西山經 | Not Implemented |
| 泰器之山 | 西山經 | Not Implemented |
| 槐江之山 | 西山經 | Not Implemented |
| 樂遊之山 | 西山經 | Not Implemented |
| 軒轅之丘 | 西山經 | Not Implemented |
| 積石之山 | 西山經 | Not Implemented |
| 長留之山 | 西山經 | Not Implemented |
| 陰山 | 西山經、中山經 | Not Implemented |
| 符愓之山 | 西山經 | Not Implemented |
| 三危之山 | 西山經 | Not Implemented |
| 泑山 | 西山經 | Not Implemented |
| 勞山 | 西山經 | Not Implemented |
| 罷父之山 | 西山經 | Not Implemented |
| 申山 | 西山經 | Not Implemented |
| 鳥山 | 西山經 | Not Implemented |
| 上申之山 | 西山經 | Not Implemented |
| 諸次之山 | 西山經 | Not Implemented |
| 號山 | 西山經 | Not Implemented |
| 盂山 | 西山經 | Not Implemented |
| 白於之山 | 西山經 | Not Implemented |
| 申首之山 | 西山經 | Not Implemented |
| 涇谷之山 | 西山經 | Not Implemented |
| 剛山 | 西山經 | Not Implemented |
| 英鞮之山 | 西山經 | Not Implemented |
| 中曲之山 | 西山經 | Not Implemented |
| 鳥鼠同穴之山 | 西山經 | Not Implemented |
| 崦嵫之山 | 西山經 | Not Implemented |
| 北望諸毗之山 | 西山經 | Not Implemented |
| 單狐之山 | 北山經 | Not Implemented |
| 求如之山 | 北山經 | Not Implemented |
| 帶山 | 北山經 | Not Implemented |
| 譙明之山 | 北山經 | Not Implemented |
| 涿光之山 | 北山經 | Not Implemented |
| 虢山 | 北山經 | Not Implemented |
| 丹熏之山 | 北山經 | Not Implemented |
| 石者之山 | 北山經 | Not Implemented |
| 邊春之山 | 北山經 | Not Implemented |
| 蔓聯之山 | 北山經 | Not Implemented |
| 灌題之山 | 北山經 | Not Implemented |
| 潘侯之山 | 北山經 | Not Implemented |
| 小咸之山 | 北山經 | Not Implemented |
| 大咸之山 | 北山經 | Not Implemented |
| 敦薨之山 | 北山經 | Not Implemented |
| 少咸之山 | 北山經 | Not Implemented |
| 嶽法之山 | 北山經 | Not Implemented |
| 北嶽之山 | 北山經 | Not Implemented |
| 北單之山 | 北山經 | Not Implemented |
| 羆差之山 | 北山經 | Not Implemented |
| 北鮮之山 | 北山經 | Not Implemented |
| 隄山 | 北山經 | Not Implemented |
| 管涔之山 | 北山經 | Not Implemented |
| 少陽之山 | 北山經 | Not Implemented |
| 縣雍之山 | 北山經 | Not Implemented |
| 狐岐之山 | 北山經 | Not Implemented |
| 白沙山 | 北山經 | Not Implemented |
| 爾是之山 | 北山經 | Not Implemented |
| 狂山 | 北山經 | Not Implemented |
| 諸餘之山 | 北山經 | Not Implemented |
| 敦頭之山 | 北山經 | Not Implemented |
| 鈎吾之山 | 北山經 | Not Implemented |
| 北嚻之山 | 北山經 | Not Implemented |
| 梁渠之山 | 北山經 | Not Implemented |
| 姑灌之山 | 北山經 | Not Implemented |
| 湖灌之山 | 北山經 | Not Implemented |
| 敦題之山 | 北山經 | Not Implemented |
| 太行之山 | 北山經 | Not Implemented |
| 歸山 | 北山經 | Not Implemented |
| 龍侯之山 | 北山經 | Not Implemented |
| 馬成之山 | 北山經 | Not Implemented |
| 咸山 | 北山經 | Not Implemented |
| 天池之山 | 北山經 | Not Implemented |
| 賁聞之山 | 北山經 | Not Implemented |
| 王屋之山 | 北山經 | Not Implemented |
| 教山 | 北山經 | Not Implemented |
| 發丸之山 | 北山經 | Not Implemented |
| 景山 | 北山經、中山經 | Not Implemented |
| 孟門之山 | 北山經 | Not Implemented |
| 平山 | 北山經 | Not Implemented |
| 京山 | 北山經 | Not Implemented |
| 虫尾之山 | 北山經 | Not Implemented |
| 彭毗之山 | 北山經 | Not Implemented |
| 小侯之山 | 北山經 | Not Implemented |
| 泰頭之山 | 北山經 | Not Implemented |
| 軒轅之山 | 北山經 | Not Implemented |
| 謁戾之山 | 北山經 | Not Implemented |
| 沮洳之山 | 北山經 | Not Implemented |
| 神囷之山 | 北山經 | Not Implemented |
| 少山 | 北山經 | Not Implemented |
| 錫山 | 北山經 | Not Implemented |
| 題首之山 | 北山經 | Not Implemented |
| 繡山 | 北山經 | Not Implemented |
| 松山 | 北山經 | Not Implemented |
| 敦與之山 | 北山經 | Not Implemented |
| 柘山 | 北山經 | Not Implemented |
| 維龍之山 | 北山經 | Not Implemented |
| 白馬之山 | 北山經 | Not Implemented |
| 空桑之山 | 北山經、東山經 | Not Implemented |
| 泰戲之山 | 北山經 | Not Implemented |
| 童戎之山 | 北山經 | Not Implemented |
| 高是之山 | 北山經 | Not Implemented |
| 陸山 | 北山經 | Not Implemented |
| 沂山 | 北山經 | Not Implemented |
| 燕山 | 北山經 | Not Implemented |
| 乾山 | 北山經 | Not Implemented |
| 倫山 | 北山經 | Not Implemented |
| 碣石之山 | 北山經 | Not Implemented |
| 帝都之山 | 北山經 | Not Implemented |
| 錞于毋逢之山 | 北山經 | Not Implemented |
| 西望幽都之山 | 北山經 | Not Implemented |
| 樕𧑤之山 | 東山經 | Not Implemented |
| 藟山 | 東山經 | Not Implemented |
| 栒狀之山 | 東山經 | Not Implemented |
| 勃亝之山 | 東山經 | Not Implemented |
| 番條之山 | 東山經 | Not Implemented |
| 姑兒之山 | 東山經 | Not Implemented |
| 高氏之山 | 東山經 | Not Implemented |
| 嶽山 | 東山經 | Not Implemented |
| 犲山 | 東山經 | Not Implemented |
| 獨山 | 東山經 | Not Implemented |
| 泰山 | 東山經 | Not Implemented |
| 曹夕之山 | 東山經 | Not Implemented |
| 嶧皋之山 | 東山經 | Not Implemented |
| 餘峩之山 | 東山經 | Not Implemented |
| 杜父之山 | 東山經 | Not Implemented |
| 耿山 | 東山經 | Not Implemented |
| 盧其之山 | 東山經 | Not Implemented |
| 姑射之山 | 東山經 | Not Implemented |
| 北姑射之山 | 東山經 | Not Implemented |
| 南姑射之山 | 東山經 | Not Implemented |
| 碧山 | 東山經 | Not Implemented |
| 緱氏之山 | 東山經 | Not Implemented |
| 姑逢之山 | 東山經 | Not Implemented |
| 鳧麗之山 | 東山經 | Not Implemented |
| 䃌山 | 東山經 | Not Implemented |
| 尸胡之山 | 東山經 | Not Implemented |
| 岐山 | 東山經、中山經 | Not Implemented |
| 諸鉤之山 | 東山經 | Not Implemented |
| 中父之山 | 東山經 | Not Implemented |
| 胡射之山 | 東山經 | Not Implemented |
| 孟子之山 | 東山經 | Not Implemented |
| 跂踵之山 | 東山經 | Not Implemented |
| 踇隅之山 | 東山經 | Not Implemented |
| 北號之山 | 東山經 | Not Implemented |
| 旄山 | 東山經 | Not Implemented |
| 東始之山 | 東山經 | Not Implemented |
| 女烝之山 | 東山經 | Not Implemented |
| 子桐之山 | 東山經 | Not Implemented |
| 剡山 | 東山經 | Not Implemented |
| 甘棗之山 | 中山經 | Not Implemented |
| 歷兒之山 | 中山經 | Not Implemented |
| 渠豬之山 | 中山經 | Not Implemented |
| 蔥聾之山 | 中山經 | Not Implemented |
| 涹山 | 中山經 | Not Implemented |
| 脫扈之山 | 中山經 | Not Implemented |
| 金星之山 | 中山經 | Not Implemented |
| 泰威之山 | 中山經 | Not Implemented |
| 橿谷之山 | 中山經 | Not Implemented |
| 吳林之山 | 中山經 | Not Implemented |
| 牛首之山 | 中山經 | Not Implemented |
| 霍山 | 中山經 | Not Implemented |
| 鼓鐙之山 | 中山經 | Not Implemented |
| 煇諸之山 | 中山經 | Not Implemented |
| 發視之山 | 中山經 | Not Implemented |
| 豪山 | 中山經 | Not Implemented |
| 昆吾之山 | 中山經 | Not Implemented |
| 葌山 | 中山經 | Not Implemented |
| 獨蘇之山 | 中山經 | Not Implemented |
| 蔓渠之山 | 中山經 | Not Implemented |
| 青要之山 | 中山經 | Not Implemented |
| 宜蘇之山 | 中山經 | Not Implemented |
| 和山 | 中山經 | Not Implemented |
| 鹿蹄之山 | 中山經 | Not Implemented |
| 扶豬之山 | 中山經 | Not Implemented |
| 釐山 | 中山經 | Not Implemented |
| 柄山 | 中山經 | Not Implemented |
| 白邊之山 | 中山經 | Not Implemented |
| 熊耳之山 | 中山經 | Not Implemented |
| 牡山 | 中山經 | Not Implemented |
| 讙舉之山 | 中山經 | Not Implemented |
| 苟牀之山 | 中山經 | Not Implemented |
| 縣劚之山 | 中山經 | Not Implemented |
| 條谷之山 | 中山經 | Not Implemented |
| 超山 | 中山經 | Not Implemented |
| 成侯之山 | 中山經 | Not Implemented |
| 朝歌之山 | 中山經 | Not Implemented |
| 槐山 | 中山經 | Not Implemented |
| 歷山 | 中山經 | Not Implemented |
| 尸山 | 中山經 | Not Implemented |
| 良餘之山 | 中山經 | Not Implemented |
| 蠱尾之山 | 中山經 | Not Implemented |
| 升山 | 中山經 | Not Implemented |
| 陽虛之山 | 中山經 | Not Implemented |
| 平逢之山 | 中山經 | Not Implemented |
| 縞羝之山 | 中山經 | Not Implemented |
| 廆山 | 中山經 | Not Implemented |
| 瞻諸之山 | 中山經 | Not Implemented |
| 婁涿之山 | 中山經 | Not Implemented |
| 白石之山 | 中山經 | Not Implemented |
| 榖山 | 中山經 | Not Implemented |
| 密山 | 中山經 | Not Implemented |
| 長石之山 | 中山經 | Not Implemented |
| 傅山 | 中山經 | Not Implemented |
| 橐山 | 中山經 | Not Implemented |
| 常烝之山 | 中山經 | Not Implemented |
| 夸父之山 | 中山經 | Not Implemented |
| 陽華之山 | 中山經 | Not Implemented |
| 休輿之山 | 中山經 | Not Implemented |
| 鼓鍾之山 | 中山經 | Not Implemented |
| 苦山 | 中山經 | Not Implemented |
| 堵山 | 中山經 | Not Implemented |
| 放皋之山 | 中山經 | Not Implemented |
| 大𩇵之山 | 中山經 | Not Implemented |
| 半石之山 | 中山經 | Not Implemented |
| 少室之山 | 中山經 | Not Implemented |
| 講山 | 中山經 | Not Implemented |
| 嬰梁之山 | 中山經 | Not Implemented |
| 浮戲之山 | 中山經 | Not Implemented |
| 少陘之山 | 中山經 | Not Implemented |
| 末山 | 中山經 | Not Implemented |
| 役山 | 中山經 | Not Implemented |
| 敏山 | 中山經 | Not Implemented |
| 大騩之山 | 中山經 | Not Implemented |
| 荊山 | 中山經 | Not Implemented |
| 驕山 | 中山經 | Not Implemented |
| 女几之山 | 中山經 | Not Implemented |
| 宜諸之山 | 中山經 | Not Implemented |
| 綸山 | 中山經 | Not Implemented |
| 陸䣀之山 | 中山經 | Not Implemented |
| 光山 | 中山經 | Not Implemented |
| 銅山 | 中山經 | Not Implemented |
| 美山 | 中山經 | Not Implemented |
| 大堯之山 | 中山經 | Not Implemented |
| 靈山 | 中山經 | Not Implemented |
| 龍山 | 中山經 | Not Implemented |
| 衡山 | 中山經 | Not Implemented |
| 彘山 | 中山經 | Not Implemented |
| 讙山 | 中山經 | Not Implemented |
| 仁舉之山 | 中山經 | Not Implemented |
| 師每之山 | 中山經 | Not Implemented |
| 琴鼓之山 | 中山經 | Not Implemented |
| 岷山 | 中山經 | Not Implemented |
| 崍山 | 中山經 | Not Implemented |
| 崌山 | 中山經 | Not Implemented |
| 高梁之山 | 中山經 | Not Implemented |
| 蛇山 | 中山經 | Not Implemented |
| 鬲山 | 中山經 | Not Implemented |
| 隅陽之山 | 中山經 | Not Implemented |
| 勾檷之山 | 中山經 | Not Implemented |
| 風雨之山 | 中山經 | Not Implemented |
| 熊山 | 中山經 | Not Implemented |
| 葛山 | 中山經 | Not Implemented |
| 賈超之山 | 中山經 | Not Implemented |
| 首陽之山 | 中山經 | Not Implemented |
| 虎尾之山 | 中山經 | Not Implemented |
| 繁繢之山 | 中山經 | Not Implemented |
| 勇石之山 | 中山經 | Not Implemented |
| 復州之山 | 中山經 | Not Implemented |
| 楮山 | 中山經 | Not Implemented |
| 涿山 | 中山經 | Not Implemented |
| 丙山 | 中山經 | Not Implemented |
| 翼望之山 | 中山經 | Not Implemented |
| 帝囷之山 | 中山經 | Not Implemented |
| 視山 | 中山經 | Not Implemented |
| 豐山 | 中山經 | Not Implemented |
| 兔牀之山 | 中山經 | Not Implemented |
| 皮山 | 中山經 | Not Implemented |
| 瑤碧之山 | 中山經 | Not Implemented |
| 支離之山 | 中山經 | Not Implemented |
| 祑𥮐之山 | 中山經 | Not Implemented |
| 堇理之山 | 中山經 | Not Implemented |
| 依軲之山 | 中山經 | Not Implemented |
| 即谷之山 | 中山經 | Not Implemented |
| 高前之山 | 中山經 | Not Implemented |
| 遊戲之山 | 中山經 | Not Implemented |
| 從山 | 中山經 | Not Implemented |
| 嬰䃌之山 | 中山經 | Not Implemented |
| 畢山 | 中山經 | Not Implemented |
| 樂馬之山 | 中山經 | Not Implemented |
| 葴山 | 中山經 | Not Implemented |
| 嬰山 | 中山經 | Not Implemented |
| 虎首之山 | 中山經 | Not Implemented |
| 嬰侯之山 | 中山經 | Not Implemented |
| 大孰之山 | 中山經 | Not Implemented |
| 卑山 | 中山經 | Not Implemented |
| 倚帝之山 | 中山經 | Not Implemented |
| 鯢山 | 中山經 | Not Implemented |
| 雅山 | 中山經 | Not Implemented |
| 宣山 | 中山經 | Not Implemented |
| 嫗山 | 中山經 | Not Implemented |
| 章山 | 中山經、大荒北經 | Not Implemented |
| 大支之山 | 中山經 | Not Implemented |
| 聲匈之山 | 中山經 | Not Implemented |
| 踵臼之山 | 中山經 | Not Implemented |
| 歷石之山 | 中山經 | Not Implemented |
| 求山 | 中山經 | Not Implemented |
| 丑陽之山 | 中山經 | Not Implemented |
| 奧山 | 中山經 | Not Implemented |
| 服山 | 中山經 | Not Implemented |
| 杳山 | 中山經 | Not Implemented |
| 几山 | 中山經 | Not Implemented |
| 篇遇之山 | 中山經 | Not Implemented |
| 雲山 | 中山經 | Not Implemented |
| 龜山 | 中山經 | Not Implemented |
| 風伯之山 | 中山經 | Not Implemented |
| 夫夫之山 | 中山經 | Not Implemented |
| 洞庭之山 | 中山經 | Not Implemented |
| 暴山 | 中山經 | Not Implemented |
| 即公之山 | 中山經 | Not Implemented |
| 江浮之山 | 中山經 | Not Implemented |
| 真陵之山 | 中山經 | Not Implemented |
| 陽帝之山 | 中山經 | Not Implemented |
| 柴桑之山 | 中山經 | Not Implemented |
| 榮余之山 | 中山經 | Not Implemented |
| 禾山 | 中山經 | Not Implemented |
| 封于太山 | 中山經 | Not Implemented |
| 一曰南山 | 海外南經 | Not Implemented |
| 狄山 | 海外南經 | Not Implemented |
| 一曰湯山 | 海外南經 | Not Implemented |
| 大運山 | 海外西經 | Not Implemented |
| 窮山 | 海外西經 | Not Implemented |
| 平丘 | 海外北經 | Not Implemented |
| 禹所積石之山 | 海外北經 | Not Implemented |
| 務隅之山 | 海外北經 | Not Implemented |
| 一曰閩中山 | 海內南經 | Not Implemented |
| 三天子鄣山 | 海內南經 | Not Implemented |
| 蒼梧之山 | 海內南經 | Not Implemented |
| 鴈門山 | 海內西經、海內北經 | Not Implemented |
| 西胡白玉山 | 海內西經 | Not Implemented |
| 昆侖山 | 海內西經 | Not Implemented |
| 蛇巫之山 | 海內西經 | Not Implemented |
| 一曰龜山 | 海內西經 | Not Implemented |
| 疏屬之山 | 海內西經、海內北經 | Not Implemented |
| 陽汙之山 | 海內北經 | Not Implemented |
| 會稽山 | 海內東經 | Not Implemented |
| 淮水出餘山 | 海內東經 | Not Implemented |
| 黃鳥于巫山 | 大荒南經 | Not Implemented |
| 日月山 | 大荒西經 | Not Implemented |
| 常陽之山 | 大荒西經 | Not Implemented |
| 大荒之山 | 大荒西經 | Not Implemented |
| 先檻大逢之山 | 大荒北經 | Not Implemented |
| 融父山 | 大荒北經 | Not Implemented |
| 齊州之山 | 大荒北經 | Not Implemented |
| 賴丘 | 大荒北經 | Not Implemented |
| 肇山 | 海內經 | Not Implemented |
| 陶唐之丘 | 海內經 | Not Implemented |
| 南方蒼梧之丘 | 海內經 | Not Implemented |

## 9. Rivers, Marshes & Sacred Waters (江河淵澤 — 258 entries)

| Waterway / Marsh (Chinese) | Source Scroll(s) | App Status |
| --- | --- | --- |
| 怪水 | 南山經 | Mentioned in Lore (`SHJ-S07`) |
| 英水 | 南山經、西山經 | Mentioned in Lore (`SHJ-S02`) |
| 丹水 | 南山經、西山經、北山經 | Mentioned in Lore (`SHJ-S04`) |
| 即翼之澤 | 南山經 | Mentioned in Lore (`SHJ-S02`) |
| 赤水 | 南山經、西山經、海外南經、海內西經、大荒南經、大荒西經、大荒北經、海內經 | Mentioned in Lore (`SHJ-N01`) |
| 渤海 | 南山經 | Mentioned in Lore (`SHJ-S04`) |
| 黑水 | 南山經、西山經、海內西經、大荒南經、海內經 | Mentioned in Lore (`SHJ-N08`) |
| 湯谷 | 西山經、海外東經、大荒東經 | Mentioned in Lore (`SHJ-E01`) |
| 伊水 | 北山經、中山經 | Mentioned in Lore (`SHJ-C06`, `SHJ-C07`) |
| 鮮水 | 北山經、中山經 | Mentioned in Lore (`SHJ-C06`) |
| 陽水 | 北山經、中山經 | Mentioned in Lore (`SHJ-C07`) |
| 大澤 | 西山經、北山經、海外北經、海內西經、海內北經、大荒西經、大荒北經 | Mentioned in Lore (`SHJ-C03`) |
| 麗𪊨之水 | 南山經 | Not Implemented |
| 汸水 | 南山經 | Not Implemented |
| 𨴯水 | 南山經 | Not Implemented |
| 勺水 | 南山經 | Not Implemented |
| 湨水 | 南山經 | Not Implemented |
| 洵水 | 南山經、西山經 | Not Implemented |
| 滂水 | 南山經 | Not Implemented |
| 鹿水 | 南山經 | Not Implemented |
| 澤更之水 | 南山經 | Not Implemented |
| 泿水 | 南山經 | Not Implemented |
| 汎水 | 南山經 | Not Implemented |
| 佐水 | 南山經 | Not Implemented |
| 憲翼之水 | 南山經 | Not Implemented |
| 閼之澤 | 南山經 | Not Implemented |
| 濩水 | 西山經 | Not Implemented |
| 符禺之水 | 西山經 | Not Implemented |
| 灌水 | 西山經 | Not Implemented |
| 禺水 | 西山經 | Not Implemented |
| 竹水 | 西山經 | Not Implemented |
| 漆水 | 西山經 | Not Implemented |
| 逐水 | 西山經 | Not Implemented |
| 涔水 | 西山經、北山經、東山經 | Not Implemented |
| 清水 | 西山經 | Not Implemented |
| 漢水 | 西山經 | Not Implemented |
| 嚻水 | 西山經、北山經 | Not Implemented |
| 薔水 | 西山經 | Not Implemented |
| 涂水 | 西山經 | Not Implemented |
| 盼水 | 西山經 | Not Implemented |
| 淒水 | 西山經 | Not Implemented |
| 楚水 | 西山經 | Not Implemented |
| 涇水 | 西山經 | Not Implemented |
| 苕水 | 西山經 | Not Implemented |
| 鳥危之水 | 西山經 | Not Implemented |
| 皇水 | 西山經 | Not Implemented |
| 泚水 | 西山經、北山經、東山經 | Not Implemented |
| 觀水 | 西山經 | Not Implemented |
| 丘時之水 | 西山經 | Not Implemented |
| 河水 | 西山經 | Not Implemented |
| 洋水 | 西山經 | Not Implemented |
| 桃水 | 西山經 | Not Implemented |
| 濁浴之水 | 西山經 | Not Implemented |
| 陰水 | 西山經 | Not Implemented |
| 弱水 | 西山經、海內南經、海內西經、大荒西經 | Not Implemented |
| 洱水 | 西山經 | Not Implemented |
| 區水 | 西山經 | Not Implemented |
| 辱水 | 西山經 | Not Implemented |
| 湯水 | 西山經 | Not Implemented |
| 諸次之水 | 西山經 | Not Implemented |
| 端水 | 西山經 | Not Implemented |
| 生水 | 西山經 | Not Implemented |
| 剛水 | 西山經 | Not Implemented |
| 洛水 | 西山經、中山經 | Not Implemented |
| 涴水 | 西山經 | Not Implemented |
| 濛水 | 西山經 | Not Implemented |
| 渭水 | 西山經、海外北經、海內東經 | Not Implemented |
| 招水 | 西山經 | Not Implemented |
| 諸資之水 | 西山經 | Not Implemented |
| 集獲之水 | 西山經 | Not Implemented |
| 泑水 | 西山經、北山經 | Not Implemented |
| 稷澤 | 西山經 | Not Implemented |
| 氾天之水 | 西山經 | Not Implemented |
| 醜塗之水 | 西山經 | Not Implemented |
| 蕃澤 | 西山經 | Not Implemented |
| 陵羊之澤 | 西山經 | Not Implemented |
| 漨水 | 北山經 | Not Implemented |
| 滑水 | 北山經 | Not Implemented |
| 彭水 | 北山經 | Not Implemented |
| 譙水 | 北山經 | Not Implemented |
| 魚水 | 北山經 | Not Implemented |
| 熏水 | 北山經 | Not Implemented |
| 杠水 | 北山經 | Not Implemented |
| 櫟水 | 北山經 | Not Implemented |
| 匠韓之水 | 北山經 | Not Implemented |
| 邊水 | 北山經 | Not Implemented |
| 敦薨之水 | 北山經 | Not Implemented |
| 敦水 | 北山經 | Not Implemented |
| 瀤澤之水 | 北山經 | Not Implemented |
| 諸懷之水 | 北山經 | Not Implemented |
| 隄水 | 北山經 | Not Implemented |
| 汾水 | 北山經 | Not Implemented |
| 酸水 | 北山經 | Not Implemented |
| 晋水 | 北山經 | Not Implemented |
| 勝水 | 北山經 | Not Implemented |
| 狂水 | 北山經 | Not Implemented |
| 諸餘之水 | 北山經 | Not Implemented |
| 旄水 | 北山經 | Not Implemented |
| 脩水 | 北山經 | Not Implemented |
| 湖灌之水 | 北山經 | Not Implemented |
| 决决之水 | 北山經 | Not Implemented |
| 條菅之水 | 北山經 | Not Implemented |
| 澠水 | 北山經、海內經 | Not Implemented |
| 留水 | 北山經 | Not Implemented |
| 㶌水 | 北山經 | Not Implemented |
| 教水 | 北山經 | Not Implemented |
| 高水 | 北山經 | Not Implemented |
| 薄水 | 北山經 | Not Implemented |
| 蚤林之水 | 北山經 | Not Implemented |
| 肥水 | 北山經 | Not Implemented |
| 明漳之水 | 北山經 | Not Implemented |
| 共水 | 北山經、中山經 | Not Implemented |
| 沁水 | 北山經 | Not Implemented |
| 丹林之水 | 北山經 | Not Implemented |
| 嬰侯之水 | 北山經 | Not Implemented |
| 濝水 | 北山經 | Not Implemented |
| 黃水 | 北山經、東山經 | Not Implemented |
| 滏水 | 北山經 | Not Implemented |
| 漳水 | 北山經、中山經 | Not Implemented |
| 清漳之水 | 北山經 | Not Implemented |
| 牛首之水 | 北山經 | Not Implemented |
| 景水 | 北山經 | Not Implemented |
| 洧水 | 北山經 | Not Implemented |
| 槐水 | 北山經 | Not Implemented |
| 歷聚之水 | 北山經 | Not Implemented |
| 敞鐵之水 | 北山經 | Not Implemented |
| 木馬之水 | 北山經 | Not Implemented |
| 空桑之水 | 北山經 | Not Implemented |
| 虖沱之水 | 北山經 | Not Implemented |
| 濩濩之水 | 北山經 | Not Implemented |
| 鮮于之水 | 北山經 | Not Implemented |
| 皋塗之水 | 北山經 | Not Implemented |
| 滋水 | 北山經 | Not Implemented |
| 滱水 | 北山經 | Not Implemented |
| 𨜰水 | 北山經 | Not Implemented |
| 般水 | 北山經 | Not Implemented |
| 燕水 | 北山經 | Not Implemented |
| 歷虢之水 | 北山經 | Not Implemented |
| 倫水 | 北山經 | Not Implemented |
| 繩水 | 北山經 | Not Implemented |
| 諸毗之水 | 北山經 | Not Implemented |
| 芘湖之水 | 北山經 | Not Implemented |
| 棠水 | 北山經 | Not Implemented |
| 泑澤 | 西山經、北山經 | Not Implemented |
| 櫟澤 | 北山經 | Not Implemented |
| 鴈門之水 | 北山經 | Not Implemented |
| 泰澤 | 北山經 | Not Implemented |
| 涂吾之水 | 北山經 | Not Implemented |
| 浮水 | 北山經 | Not Implemented |
| 印澤 | 北山經 | Not Implemented |
| 邛澤 | 北山經 | Not Implemented |
| 長澤 | 北山經 | Not Implemented |
| 黃澤 | 北山經 | Not Implemented |
| 牀水 | 北山經 | Not Implemented |
| 汜水 | 北山經、中山經 | Not Implemented |
| 歐水 | 北山經 | Not Implemented |
| 濁漳之水 | 北山經 | Not Implemented |
| 泰陸之水 | 北山經 | Not Implemented |
| 泜澤 | 北山經 | Not Implemented |
| 皋澤 | 北山經、東山經 | Not Implemented |
| 漊水 | 北山經 | Not Implemented |
| 漊液水 | 北山經 | Not Implemented |
| 食水 | 東山經 | Not Implemented |
| 湖水 | 東山經、中山經 | Not Implemented |
| 掛水 | 東山經 | Not Implemented |
| 減水 | 東山經、中山經 | Not Implemented |
| 姑兒之水 | 東山經 | Not Implemented |
| 諸繩之水 | 東山經 | Not Implemented |
| 濼水 | 東山經 | Not Implemented |
| 末塗之水 | 東山經 | Not Implemented |
| 環水 | 東山經 | Not Implemented |
| 激水 | 東山經 | Not Implemented |
| 嶧皋之水 | 東山經 | Not Implemented |
| 澧水 | 東山經、中山經、大荒南經 | Not Implemented |
| 雜余之水 | 東山經 | Not Implemented |
| 沙水 | 東山經 | Not Implemented |
| 原水 | 東山經 | Not Implemented |
| 蒼體之水 | 東山經 | Not Implemented |
| 石膏水 | 東山經 | Not Implemented |
| 師水 | 東山經 | Not Implemented |
| 子桐之水 | 東山經 | Not Implemented |
| 鉤水 | 東山經 | Not Implemented |
| 娶檀之水 | 東山經 | Not Implemented |
| 激女之水 | 東山經 | Not Implemented |
| 余澤 | 東山經 | Not Implemented |
| 沙澤 | 東山經 | Not Implemented |
| 展水 | 東山經 | Not Implemented |
| 鬲水 | 東山經 | Not Implemented |
| 餘如之澤 | 東山經 | Not Implemented |
| 勞水 | 東山經、中山經 | Not Implemented |
| 渠豬之水 | 中山經 | Not Implemented |
| 少水 | 中山經 | Not Implemented |
| 即魚之水 | 中山經 | Not Implemented |
| 葌水 | 中山經 | Not Implemented |
| 畛水 | 中山經 | Not Implemented |
| 正回之水 | 中山經 | Not Implemented |
| 滽滽之水 | 中山經 | Not Implemented |
| 九水 | 中山經 | Not Implemented |
| 甘水 | 中山經、大荒東經 | Not Implemented |
| 虢水 | 中山經 | Not Implemented |
| 滔雕之水 | 中山經 | Not Implemented |
| 浮濠之水 | 中山經 | Not Implemented |
| 雒水 | 中山經 | Not Implemented |
| 尸水 | 中山經 | Not Implemented |
| 龍餘之水 | 中山經 | Not Implemented |
| 黃酸之水 | 中山經 | Not Implemented |
| 㴬水 | 中山經 | Not Implemented |
| 爽水 | 中山經 | Not Implemented |
| 豪水 | 中山經 | Not Implemented |
| 穀水 | 中山經 | Not Implemented |
| 橐水 | 中山經 | Not Implemented |
| 潐水 | 中山經 | Not Implemented |
| 菑水 | 中山經 | Not Implemented |
| 楊水 | 中山經、大荒東經 | Not Implemented |
| 門水 | 中山經 | Not Implemented |
| 明水 | 中山經 | Not Implemented |
| 休水 | 中山經 | Not Implemented |
| 器難之水 | 中山經 | Not Implemented |
| 末水 | 中山經 | Not Implemented |
| 役水 | 中山經 | Not Implemented |
| 雎水 | 中山經 | Not Implemented |
| 洈水 | 中山經 | Not Implemented |
| 江水 | 中山經 | Not Implemented |
| 蒲𪈘之水 | 中山經 | Not Implemented |
| 徐之水 | 中山經 | Not Implemented |
| 宣余之水 | 中山經 | Not Implemented |
| 湍水 | 中山經 | Not Implemented |
| 貺水 | 中山經 | Not Implemented |
| 潕水 | 中山經 | Not Implemented |
| 濟水 | 中山經 | Not Implemented |
| 帝苑之水 | 中山經 | Not Implemented |
| 視水 | 中山經 | Not Implemented |
| 殺水 | 中山經 | Not Implemented |
| 淪水 | 中山經 | Not Implemented |
| 臯水 | 中山經 | Not Implemented |
| 奧水 | 中山經 | Not Implemented |
| 潏水 | 中山經 | Not Implemented |
| 玄扈之水 | 中山經 | Not Implemented |
| 榖水 | 中山經 | Not Implemented |
| 大江 | 中山經 | Not Implemented |
| 汝水 | 中山經 | Not Implemented |
| 豐水 | 中山經 | Not Implemented |
| 融水 | 大荒東經 | Not Implemented |
| 甘淵 | 大荒東經、大荒南經 | Not Implemented |
| 榮水 | 大荒南經 | Not Implemented |
| 汔水 | 大荒南經 | Not Implemented |
| 漂水 | 大荒南經 | Not Implemented |
| 白水 | 大荒南經 | Not Implemented |
| 白淵 | 大荒南經 | Not Implemented |
| 寒暑之水 | 大荒西經 | Not Implemented |
| 順水 | 大荒北經 | Not Implemented |
| 三水 | 海內經 | Not Implemented |
| 好水 | 海內經 | Not Implemented |
| 蛇水 | 海內經 | Not Implemented |
| 河水（黃河） | 西山經、海外北經、海內西經、大荒北經 | Not Implemented |
| 大壑（歸墟） | 大荒東經 | Not Implemented |
| 具區 | 南山經 | Not Implemented |
| 流沙 | 西山經、北山經、東山經、海內西經、大荒南經、大荒西經、大荒北經、海內經 | Not Implemented |

