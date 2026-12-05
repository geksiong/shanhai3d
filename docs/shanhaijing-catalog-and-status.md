# 《山海經》全目索引與應用實現狀態
# Shan Hai Jing — Complete Entity Catalog & Implementation Status

> This catalog indexes the realms, classics, seas, deities, mythical creatures, overseas countries & peoples, mountains, sacred landmarks/flora, and rivers extracted directly from the complete 18-scroll original Chinese text in [`shanhaijing-original-chinese.md`](./shanhaijing-original-chinese.md), cross-referenced against **148 interactive 3D entries** implemented across `Core Atlas` (40), `Sacred Waters` (13), `Wilderness Legends` (15), `Bestiary & Sacred Homelands` (40), and `Eighteen Scrolls & Great Seas` (40).

### Status Legend

- **Implemented (`SHJ-*`)** — Present on the 3D world map with a dedicated 3D monument, clickable marker, original Classical Chinese passage, English translation, historical commentary, personal library support, and exploration progress tracking.
- **Mentioned in Lore (`SHJ-*`)** — Appears within the Classical Chinese text or historical commentary of one or more implemented entries, but does not yet have its own standalone 3D monument.
- **Not Implemented** — Present in the original 18-scroll *Shan Hai Jing* text, not yet added to this application.

## 1. Implementation Coverage Summary

| Category | Extracted from Original 18 Scrolls | Implemented (3D + Lore) | Mentioned in Lore Only | Not Implemented |
| --- | ---: | ---: | ---: | ---: |
| Classics / Scrolls (經卷) | 18 | 18 Scrolls represented across 5 Realms | — | — |
| Seas & Cosmic Regions (四海與大荒) | 11 | 9 Waters & Horizons modeled (`SHJ-WTR05`–`SHJ-WTR13`) | — | — |
| Deities, Spirits & Mythic Sovereigns (神祇與帝王) | 132 | 21 | 13 | 98 |
| Mythical Beasts (異獸) | 124 | 23 | 3 | 98 |
| Mythical Birds (珍禽) | 79 | 8 | 2 | 69 |
| Aquatic Creatures — Fish & Tortoises (奇魚靈龜) | 64 | 4 | 1 | 59 |
| Serpents, Dragons & Insects (靈蛇神龍與異蟲) | 20 | 7 | 2 | 11 |
| Sacred Trees, Herbs & Notable Landmarks (神木聖地) | 78 | 5 | 9 | 64 |
| Overseas & Wilderness Countries / Peoples (諸國之民) | 155 | 7 | 3 | 145 |
| Mountains & Peaks (名山丘嶽) | 529 | 26 | 19 | 484 |
| Rivers, Marshes & Sacred Waters (江河淵澤) | 291 | 15 | 10 | 266 |

*Note: Several figures span multiple mythological roles (for example, Zhulong is both a deity and a dragon, and Mount Kunlun / Fusang / Penglai appear under both Mountains and Sacred Landmarks). Across all five expansion packs, there are **148 unique interactive 3D entries** in the app: 40 Core Atlas + 13 Sacred Waters & Four Seas + 15 Great Wilderness & Nested Realms + 40 Bestiary & Sacred Homelands + 40 Eighteen Scrolls & Great Seas (87 creatures/deities + 48 legendary locations/homelands + 13 rivers/seas/marshes, including 9 oceanic creatures & sea-peoples inside the enlarged Four Seas).*

## 2. Quick Reference: All 108 Implemented App Entries

### 2.1 Core Atlas (`SHJ-W01`–`SHJ-C08` — 40 entries)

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

### 2.2 Sacred Waters & Four Seas (`SHJ-WTR01`–`SHJ-WTR13` — 13 entries)

| Catalog ID | English Name | Chinese | Type | App Realm | Source Classic | Placement | Artwork |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SHJ-WTR01` | Yellow River | 河水 | Water | central | 西次三经 · 海内西经 | `waterway` | Woodblock Emblem Plate |
| `SHJ-WTR02` | Red River | 赤水 | Water | south | 西次三经 · 大荒南经 | `waterway` | Woodblock Emblem Plate |
| `SHJ-WTR03` | Black River | 黑水 | Water | north | 海内经 · 大荒西经 | `waterway` | Woodblock Emblem Plate |
| `SHJ-WTR04` | Weak River | 弱水 | Water | west | 大荒西经 · 海内西经 | `waterway` | Woodblock Emblem Plate |
| `SHJ-WTR05` | Eastern Sea | 东海 | Water | east | 海外东经 · 大荒东经 | `sea` | Woodblock Emblem Plate |
| `SHJ-WTR06` | Southern Sea | 南海 | Water | south | 海外南经 · 大荒南经 | `sea` | Woodblock Emblem Plate |
| `SHJ-WTR07` | Western Sea | 西海 | Water | west | 海外西经 · 大荒西经 | `sea` | Woodblock Emblem Plate |
| `SHJ-WTR08` | Northern Sea | 北海 | Water | north | 海外北经 · 大荒北经 | `sea` | Woodblock Emblem Plate |
| `SHJ-WTR09` | Great Abyss | 大壑 | Water | east | 大荒东经 | `sea` | Woodblock Emblem Plate |
| `SHJ-WTR10` | Shifting Sands | 流沙 | Water | west | 海内西经 · 大荒西经 | `sea` | Woodblock Emblem Plate |
| `SHJ-WTR11` | Bohai Inland Sea | 渤海 | Water | east | 海内西经 · 南次三经 | `sea` | Woodblock Emblem Plate |
| `SHJ-WTR12` | Youze — Jade Salt Marsh | 泑泽 | Water | west | 西次三经 · 不周之山 | `sea` | Woodblock Emblem Plate |
| `SHJ-WTR13` | Great Marsh | 大泽 | Water | north | 海外北经 · 大荒北经 | `sea` | Woodblock Emblem Plate |

### 2.3 Great Wilderness & Nested Realms (`SHJ-WL01`–`SHJ-WL15` — 15 entries)

| Catalog ID | English Name | Chinese | Type | App Realm | Parent Hub | Source Classic | Artwork |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SHJ-WL01` | Three Azure Birds | 三青鸟 | Creature / Deity | west | `mount-kunlun` | 海内北经 · 大荒西经 | Woodblock Emblem Plate |
| `SHJ-WL02` | Yingzhao | 英招 | Creature / Deity | west | `mount-kunlun` | 西次三经 · 槐江之山 | Woodblock Emblem Plate |
| `SHJ-WL03` | Ruomu — Sunset Tree | 若木 | Location | west | `mount-kunlun` | 大荒北经 · 海内经 | Woodblock Emblem Plate |
| `SHJ-WL04` | Nüwa | 女娲 | Creature / Deity | west | `mount-buzhou` | 大荒西经 · 栗广之野 | Woodblock Emblem Plate |
| `SHJ-WL05` | Gong Gong | 共工 | Creature / Deity | west | `mount-buzhou` | 大荒西经 · 海内经 | Woodblock Emblem Plate |
| `SHJ-WL06` | Rushou | 蓐收 | Creature / Deity | west | `mount-buzhou` | 海外西经 · 西次三经 | Woodblock Emblem Plate |
| `SHJ-WL07` | Di Jun & Xihe | 帝俊与羲和 | Creature / Deity | east | `fusang-tree` | 大荒南经 · 大荒东经 | Woodblock Emblem Plate |
| `SHJ-WL08` | Tianwu — Eight-Headed Water God | 天吴 | Creature / Deity | east | `fusang-tree` | 海外东经 · 朝阳之谷 | Woodblock Emblem Plate |
| `SHJ-WL09` | Land of Immortals | 不死民 | Location | south | `feathered-folk` | 海外南经 · 大荒南经 | Woodblock Emblem Plate |
| `SHJ-WL10` | Three-Headed Country | 三首国 | Location | south | `feathered-folk` | 海外南经 | Woodblock Emblem Plate |
| `SHJ-WL11` | Yuqiang | 禺强 | Creature / Deity | north | `mount-youdu` | 海外北经 · 大荒北经 | Woodblock Emblem Plate |
| `SHJ-WL12` | Yu the Great | 大禹 | Creature / Deity | north | `xiangliu` | 海外北经 · 海内经 | Woodblock Emblem Plate |
| `SHJ-WL13` | One-Eyed Country | 一目国 | Location | north | `mount-youdu` | 海外北经 · 大荒北经 | Woodblock Emblem Plate |
| `SHJ-WL14` | Jianmu — Sky Ladder Tree | 建木 | Location | central | `mount-taishi` | 海内南经 · 海内经 | Woodblock Emblem Plate |
| `SHJ-WL15` | Kua Fu — Sun Chaser | 夸父 | Creature / Deity | central | `denglin-grove` | 海外北经 · 大荒北经 | Woodblock Emblem Plate |

### 2.4 Bestiary & Sacred Homelands (`SHJ-HL01`–`SHJ-HL20` & `SHJ-CR01`–`SHJ-CR20` — 40 entries)

| Catalog ID | English Name | Chinese | Type | App Realm | Homeland Hub / Parent | Source Classic | Artwork |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SHJ-HL01` | Mount Zhaoyao | 招摇之山 | Location | south | World Hub | 南山经 | Woodblock Emblem Plate |
| `SHJ-CR01` | Xingxing | 狌狌 | Creature | south | `mount-zhaoyao` | 南山经 · 招摇之山 | Woodblock Emblem Plate |
| `SHJ-HL02` | Mount Niuyang | 杻阳之山 | Location | south | World Hub | 南山经 | Woodblock Emblem Plate |
| `SHJ-CR02` | Lushu | 鹿蜀 | Creature | south | `mount-niuyang` | 南山经 · 杻阳之山 | Woodblock Emblem Plate |
| `SHJ-HL03` | Mount Ji | 基山 | Location | south | World Hub | 南山经 | Woodblock Emblem Plate |
| `SHJ-CR03` | Boyi | 猼訑 | Creature | south | `mount-ji` | 南山经 · 基山 | Woodblock Emblem Plate |
| `SHJ-HL04` | Mount Luwu | 鹿吴之山 | Location | south | World Hub | 南山经 | Woodblock Emblem Plate |
| `SHJ-CR04` | Gudiao | 蛊雕 | Creature | south | `mount-luwu` | 南山经 · 鹿吴之山 | Woodblock Emblem Plate |
| `SHJ-HL05` | Mount Xiaoci | 小次之山 | Location | west | World Hub | 西次二经 | Woodblock Emblem Plate |
| `SHJ-CR05` | Zhuyan | 朱厌 | Creature | west | `mount-xiaoci` | 西次二经 · 小次之山 | Woodblock Emblem Plate |
| `SHJ-HL06` | Mount Taiqi | 泰器之山 | Location | west | World Hub | 西次三经 | Woodblock Emblem Plate |
| `SHJ-CR06` | Wenyao — Winged Carp | 文鳐鱼 | Creature | west | `mount-taiqi` | 西次三经 · 泰器之山 | Woodblock Emblem Plate |
| `SHJ-HL07` | Mount Yiwang | 翼望之山 | Location | west | World Hub | 西次三经 | Woodblock Emblem Plate |
| `SHJ-CR07` | Qitu — Three-Headed Crow | 鵸鵌 | Creature | west | `mount-yiwang` | 西次三经 · 翼望之山 | Woodblock Emblem Plate |
| `SHJ-HL08` | Country of White Folk | 白民之国 | Location | west | World Hub | 海外西经 | Woodblock Emblem Plate |
| `SHJ-CR08` | Chenghuang | 乘黄 | Creature | west | `white-people-country` | 海外西经 · 白民之国 | Woodblock Emblem Plate |
| `SHJ-HL09` | Mount Danxun | 丹熏之山 | Location | north | World Hub | 北山经 | Woodblock Emblem Plate |
| `SHJ-CR09` | Ershu — Gliding Mouse | 耳鼠 | Creature | north | `mount-danxun` | 北山经 · 丹熏之山 | Woodblock Emblem Plate |
| `SHJ-HL10` | Mount Qiaoming | 谯明之山 | Location | north | World Hub | 北山经 | Woodblock Emblem Plate |
| `SHJ-CR10` | Heluo — Ten-Bodied Fish | 何罗之鱼 | Creature | north | `mount-qiaoming` | 北山经 · 谯明之山 | Woodblock Emblem Plate |
| `SHJ-HL11` | Linshi Country | 林氏国 | Location | north | World Hub | 海内北经 | Woodblock Emblem Plate |
| `SHJ-CR11` | Zouwu | 驺吾 | Creature | north | `linshi-country` | 海内北经 · 林氏国 | Woodblock Emblem Plate |
| `SHJ-HL12` | North Pole Heaven Pillar | 北极天柜 | Location | north | World Hub | 大荒北经 | Woodblock Emblem Plate |
| `SHJ-CR12` | Jiufeng — Nine-Headed Phoenix | 九凤 | Creature / Deity | north | `mount-beiji-tiangui` | 大荒北经 · 北极天柜 | Woodblock Emblem Plate |
| `SHJ-HL13` | Mount Xunzhuang | 栒状之山 | Location | east | World Hub | 东山经 | Woodblock Emblem Plate |
| `SHJ-CR13` | Congcong — Six-Legged Hound | 从从 | Creature | east | `mount-xunzhuang` | 东山经 · 栒状之山 | Woodblock Emblem Plate |
| `SHJ-HL14` | Mount Yuyue | 余峩之山 | Location | east | World Hub | 东次二经 | Woodblock Emblem Plate |
| `SHJ-CR14` | Qiuyu | 犰狳 | Creature | east | `mount-yuyue` | 东次二经 · 余峩之山 | Woodblock Emblem Plate |
| `SHJ-HL15` | Mount Gufeng | 姑逢之山 | Location | east | World Hub | 东次二经 | Woodblock Emblem Plate |
| `SHJ-CR15` | Bibi — Winged Fox | 獙獙 | Creature | east | `mount-gufeng` | 东次二经 · 姑逢之山 | Woodblock Emblem Plate |
| `SHJ-HL16` | Thunder Marsh | 雷泽 | Location | east | World Hub | 海内东经 | Woodblock Emblem Plate |
| `SHJ-CR16` | Leishen — Thunder God | 雷神 | Creature / Deity | east | `thunder-marsh` | 海内东经 · 雷泽 | Woodblock Emblem Plate |
| `SHJ-HL17` | Mount Huo | 霍山 | Location | central | World Hub | 中山经 | Woodblock Emblem Plate |
| `SHJ-CR17` | Feifei | 朏朏 | Creature | central | `mount-huo` | 中山经 · 霍山 | Woodblock Emblem Plate |
| `SHJ-HL18` | Mount Qingyao | 青要之山 | Location | central | World Hub | 中次三经 | Woodblock Emblem Plate |
| `SHJ-CR18` | Wuluo | 武罗 | Creature / Deity | central | `mount-qingyao` | 中次三经 · 青要之山 | Woodblock Emblem Plate |
| `SHJ-HL19` | Mount Manqu | 蔓渠之山 | Location | central | World Hub | 中次二经 | Woodblock Emblem Plate |
| `SHJ-CR19` | Mafu | 马腹 | Creature | central | `mount-manqu` | 中次二经 · 蔓渠之山 | Woodblock Emblem Plate |
| `SHJ-HL20` | Mount Jinli | 堇理之山 | Location | central | World Hub | 中次十一经 | Woodblock Emblem Plate |
| `SHJ-CR20` | Qinggeng — Azure Magpie | 青耕 | Creature | central | `mount-jinli` | 中次十一经 · 堇理之山 | Woodblock Emblem Plate |

## 3. Classics (18 Scrolls), Realms & Seas

### 3.1 The 18 Scrolls (《山海經》十八卷)

| Scroll | Classical Title | Section | English Title | App Realm Mapping | Implemented Entities from This Scroll |
| --- | --- | --- | --- | --- | --- |
| 卷一 | 南山經 | 五藏山經 | Classic of the Southern Mountains | South Mountains | **Represented (13)**: `SHJ-S01` 九尾狐, `SHJ-S02` 青丘之山, `SHJ-S03` 凤凰, `SHJ-S04` 丹穴之山, `SHJ-S07` 旋龟, `SHJ-HL01` 招摇之山, `SHJ-CR01` 狌狌, `SHJ-HL02` 杻阳之山, `SHJ-CR02` 鹿蜀, `SHJ-HL03` 基山, `SHJ-CR03` 猼訑, `SHJ-HL04` 鹿吴之山, `SHJ-CR04` 蛊雕 |
| 卷二 | 西山經 | 五藏山經 | Classic of the Western Mountains | West Mountains | **Represented (19)**: `SHJ-W01` 昆仑之丘, `SHJ-W02` 西王母, `SHJ-W03` 陆吾, `SHJ-W04` 帝江, `SHJ-W05` 不周之山, `SHJ-W07` 穷奇, `SHJ-N03` 钟山, `SHJ-N05` 驳, `SHJ-C02` 毕方, `SHJ-WTR01` 河水, `SHJ-WTR12` 泑泽, `SHJ-WL02` 英招, `SHJ-WL06` 蓐收, `SHJ-HL05` 小次之山, `SHJ-CR05` 朱厌, `SHJ-HL06` 泰器之山, `SHJ-CR06` 文鳐鱼, `SHJ-HL07` 翼望之山, `SHJ-CR07` 鵸鵌 |
| 卷三 | 北山經 | 五藏山經 | Classic of the Northern Mountains | North Wilderness | **Represented (8)**: `SHJ-N02` 精卫, `SHJ-N06` 肥遗, `SHJ-N07` 诸犍, `SHJ-C04` 狍鸮, `SHJ-HL09` 丹熏之山, `SHJ-CR09` 耳鼠, `SHJ-HL10` 谯明之山, `SHJ-CR10` 何罗之鱼 |
| 卷四 | 東山經 | 五藏山經 | Classic of the Eastern Mountains | East Sea & Peaks | **Represented (8)**: `SHJ-E05` 蜚, `SHJ-E06` 当康, `SHJ-HL13` 栒状之山, `SHJ-CR13` 从从, `SHJ-HL14` 余峩之山, `SHJ-CR14` 犰狳, `SHJ-HL15` 姑逢之山, `SHJ-CR15` 獙獙 |
| 卷五 | 中山經 | 五藏山經 | Classic of the Central Mountains | Central Realm | **Represented (13)**: `SHJ-C01` 太室之山, `SHJ-C05` 夫诸, `SHJ-C06` 鸣蛇, `SHJ-C07` 化蛇, `SHJ-C08` 姑媱之山, `SHJ-HL17` 霍山, `SHJ-CR17` 朏朏, `SHJ-HL18` 青要之山, `SHJ-CR18` 武罗, `SHJ-HL19` 蔓渠之山, `SHJ-CR19` 马腹, `SHJ-HL20` 堇理之山, `SHJ-CR20` 青耕 |
| 卷六 | 海外南經 | 海外經 | Classic of Regions Beyond the Southern Sea | South Mountains | **Represented (5)**: `SHJ-S05` 祝融, `SHJ-S08` 羽民国, `SHJ-WTR06` 南海, `SHJ-WL09` 不死民, `SHJ-WL10` 三首国 |
| 卷七 | 海外西經 | 海外經 | Classic of Regions Beyond the Western Sea | West Mountains | **Represented (6)**: `SHJ-W06` 刑天, `SHJ-WTR07` 西海, `SHJ-WL01` 三青鸟, `SHJ-WL06` 蓐收, `SHJ-HL08` 白民之国, `SHJ-CR08` 乘黄 |
| 卷八 | 海外北經 | 海外經 | Classic of Regions Beyond the Northern Sea | North Wilderness | **Represented (9)**: `SHJ-N03` 钟山, `SHJ-N04` 相柳, `SHJ-N05` 驳, `SHJ-C03` 邓林, `SHJ-WTR08` 北海, `SHJ-WTR13` 大泽, `SHJ-WL11` 禺强, `SHJ-WL12` 大禹, `SHJ-WL13` 一目国 |
| 卷九 | 海外東經 | 海外經 | Classic of Regions Beyond the Eastern Sea | East Sea & Peaks | **Represented (5)**: `SHJ-E01` 扶桑, `SHJ-E07` 句芒, `SHJ-E08` 君子国, `SHJ-WTR05` 东海, `SHJ-WL08` 天吴 |
| 卷十 | 海內南經 | 海內經（四方） | Classic of Regions Within the Southern Sea | South Mountains | **Represented (2)**: `SHJ-S06` 巴蛇, `SHJ-WL14` 建木 |
| 卷十一 | 海內西經 | 海內經（四方） | Classic of Regions Within the Western Sea | West Mountains | **Represented (6)**: `SHJ-W01` 昆仑之丘, `SHJ-W08` 开明兽, `SHJ-WTR04` 弱水, `SHJ-WTR10` 流沙, `SHJ-WTR11` 渤海, `SHJ-WL01` 三青鸟 |
| 卷十二 | 海內北經 | 海內經（四方） | Classic of Regions Within the Northern Sea | East / North Seas | **Represented (5)**: `SHJ-W07` 穷奇, `SHJ-E02` 蓬莱仙岛, `SHJ-WL01` 三青鸟, `SHJ-HL11` 林氏国, `SHJ-CR11` 驺吾 |
| 卷十三 | 海內東經 | 海內經（四方） | Classic of Regions Within the Eastern Sea | East Sea & Peaks | **Represented (3)**: `SHJ-E02` 蓬莱仙岛, `SHJ-HL16` 雷泽, `SHJ-CR16` 雷神 |
| 卷十四 | 大荒東經 | 大荒經 | Classic of the Great Wilderness: East | East Sea & Peaks | **Represented (4)**: `SHJ-E03` 应龙, `SHJ-E04` 夔, `SHJ-WTR09` 大壑, `SHJ-WL07` 帝俊与羲和 |
| 卷十五 | 大荒南經 | 大荒經 | Classic of the Great Wilderness: South | South Mountains | **Represented (3)**: `SHJ-WTR02` 赤水, `SHJ-WL07` 帝俊与羲和, `SHJ-WL09` 不死民 |
| 卷十六 | 大荒西經 | 大荒經 | Classic of the Great Wilderness: West | West Mountains | **Represented (4)**: `SHJ-W05` 不周之山, `SHJ-WTR04` 弱水, `SHJ-WL04` 女娲, `SHJ-WL05` 共工 |
| 卷十七 | 大荒北經 | 大荒經 | Classic of the Great Wilderness: North | North Wilderness | **Represented (7)**: `SHJ-N01` 烛龙, `SHJ-N04` 相柳, `SHJ-C03` 邓林, `SHJ-WL03` 若木, `SHJ-WL15` 夸父, `SHJ-HL12` 北极天柜, `SHJ-CR12` 九凤 |
| 卷十八 | 海內經 | 海內經（總） | Classic of Regions Within the Seas | North / Central / All Realms | **Represented (5)**: `SHJ-N08` 幽都之山, `SHJ-WTR03` 黑水, `SHJ-WL03` 若木, `SHJ-WL12` 大禹, `SHJ-WL14` 建木 |

### 3.2 Seas & Cosmic Regions (四海與大荒)

| Name | Type | Description | App Representation / Status |
| --- | --- | --- | --- |
| 東海 | Four Seas | Eastern Sea (home to Penglai, Fusang, Mount Liubo) | **Implemented** (`SHJ-WTR05` — Eastern Sea) |
| 南海 | Four Seas | Southern Sea (bordering Mount Danxue & Feathered Folk) | **Implemented** (`SHJ-WTR06` — Southern Sea) |
| 西海 | Four Seas | Western Sea (west of Mount Zhaoyao & Kunlun) | **Implemented** (`SHJ-WTR07` — Western Sea) |
| 北海 | Four Seas | Northern Sea (containing Mount Youdu & Black River) | **Implemented** (`SHJ-WTR08` — Northern Sea) |
| 渤海 | Inland Sea | Bohai / Coastal Sea receiving the Yellow & Dan Rivers | **Implemented** (`SHJ-WTR11` — Bohai Inland Sea) |
| 泑澤 | Inland Sea | Subterranean-fed Jade Salt Marsh east of Mount Kunlun | **Implemented** (`SHJ-WTR12` — Youze — Jade Salt Marsh) |
| 大澤 | Inland Sea | Thousand-li Northern Marsh sought by Kua Fu | **Implemented** (`SHJ-WTR13` — Great Marsh) |
| 流沙 | Wilderness Region | Shifting Sands desert stream issuing from Mount Zhong past Kunlun | **Implemented** (`SHJ-WTR10` — Shifting Sands) |
| 大壑 | Abyssal Sea | The Great Abyss beyond the Eastern Sea (Realm of Shaohao) | **Implemented** (`SHJ-WTR09` — Great Abyss) |
| 大荒 | Outer Cosmos | The Four Great Wildernesses beyond the Four Seas | Modeled — Outer Archipelagos across all 4 cardinal realms |
| 六合／四海之內 | Cosmic Frame | The entire Six Directions & Four Seas cosmos | Modeled — Full 3D Relief World Map & Compass Ring |

## 4. Deities, Mountain Spirits & Mythic Sovereigns (神祇、山神與帝王 — 132 entries)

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
| 共工 | Water Deity Gong Gong | 海外北經、大荒西經、大荒北經、海內經 | **Implemented** (`SHJ-WL05` — Gong Gong) |
| 夸父 | Sun-Chasing Giant Kua Fu | 北山經、東山經、中山經、海外北經、大荒東經、大荒北經 | **Implemented** (`SHJ-WL15` — Kua Fu — Sun Chaser) |
| 蚩尤 | War Deity Chi You | 大荒東經、大荒南經、大荒北經 | Mentioned in Lore (`SHJ-E03`) |
| 女娃 | Daughter of Emperor Yan (became Jingwei) | 北山經 | Mentioned in Lore (`SHJ-N02`) |
| 女尸（瑤姬） | Daughter of the Emperor on Mount Gumi | 中山經 | Mentioned in Lore (`SHJ-C08`) |
| 熏池 | Mountain Deity of Mount Ao’an | 中山經 | Mentioned in Lore (`SHJ-C05`) |
| 蓐收 | Deity of the West & Autumn | 西山經、海外西經 | **Implemented** (`SHJ-WL06` — Rushou) |
| 禺彊（禺京） | Deity of the North Sea & Winds | 海外北經、大荒東經、大荒北經 | **Implemented** (`SHJ-WL11` — Yuqiang) |
| 帝俊 | Supreme Eastern Emperor Di Jun | 大荒東經、大荒南經、大荒西經、大荒北經、海內經 | **Implemented** (`SHJ-WL07` — Di Jun & Xihe) |
| 帝顓頊 | Emperor Zhuanxu | 海外北經、海內東經、大荒東經、大荒南經、大荒西經、大荒北經、海內經 | Mentioned in Lore (`SHJ-W05`) |
| 帝嚳 | Emperor Ku | 海外南經、海內北經、大荒南經 | Not Implemented |
| 帝堯 | Emperor Yao | 南山經、中山經、海外南經、海外東經、海內北經、大荒南經 | Not Implemented |
| 帝舜 | Emperor Shun | 海內南經、海內北經、海內東經、大荒東經、大荒南經、海內經 | Not Implemented |
| 大禹（禹） | Yu the Great, Tamer of the Flood | 中山經、海外北經、海外東經、海內西經、大荒南經、大荒西經、大荒北經、海內經 | **Implemented** (`SHJ-WL12` — Yu the Great) |
| 鯀 | Gun, Father of Yu who Stole Xirang Soil | 大荒南經、大荒北經、海內經 | Not Implemented |
| 女媧 | Creator Goddess Nüwa | 大荒西經 | **Implemented** (`SHJ-WL04` — Nüwa) |
| 少昊 | Sovereign of the West Shaohao | 西山經、大荒東經、大荒南經、大荒北經 | Not Implemented |
| 女魃（魃） | Drought Goddess Nüba | 大荒北經 | Not Implemented |
| 羲和 | Mother of the Ten Suns | 大荒東經、大荒南經 | **Implemented** (`SHJ-WL07` — Di Jun & Xihe) |
| 常羲 | Mother of the Twelve Moons | 大荒西經 | Not Implemented |
| 羿（后羿） | Divine Archer Yi | 海外南經、海內西經、大荒南經、海內經 | Not Implemented |
| 夏后啟（夏后開） | King Qi of Xia | 海外西經、海內南經、大荒西經 | Not Implemented |
| 王亥 | Ancestral Hero Wang Hai | 大荒東經 | Not Implemented |
| 后稷 | Lord of Millet Hou Ji | 西山經、海內西經、大荒西經、海內經 | Not Implemented |
| 天吳 | Eight-Headed, Eight-Tailed Water God of Chaoyang Valley | 海外東經、大荒東經 | **Implemented** (`SHJ-WL08` — Tianwu — Eight-Headed Water God) |
| 奢比尸 | Beast-Bodied, Human-Faced Spirit with Twin Serpents | 大荒東經 | Not Implemented |
| 彊良 | Tiger-Headed, Human-Bodied Spirit Holding Serpents | 大荒北經 | Not Implemented |
| 貳負 | Deity Who Slew Yayu (bound with Wei) | 海內西經、海內北經 | Not Implemented |
| 危 | Minister of Erfu | 海內西經、海內北經 | Not Implemented |
| 雷神 | Thunder God of Lei Marsh (Dragon Body, Human Head) | 海內東經 | **Implemented** (`SHJ-CR16` — Leishen — Thunder God) |
| 英招 | Horse-Bodied, Winged Steward of the Emperor’s Garden | 西山經 | **Implemented** (`SHJ-WL02` — Yingzhao) |
| 長乘 | Nine-Virtue Deity of Mount Gui | 西山經 | Not Implemented |
| 耆童（老童） | Son of Zhuanxu on Mount Gui | 西山經、大荒西經 | Not Implemented |
| 鼓 | Human-Faced Dragon Son of Mount Zhong’s Spirit | 西山經、北山經、中山經、海內東經、大荒東經、海內經 | Not Implemented |
| 欽䲹 | Deity Who Conspired with Gu to Slay Baojiang | 西山經 | Not Implemented |
| 葆江 | Deity Slain at Mount Kunlun | 西山經 | Not Implemented |
| 泰逢 | Auspicious Spirit of Mount He Generating Winds & Clouds | 中山經 | Not Implemented |
| 武羅 | Leopard-Tailed, Jade-Belted Deity of Mount Qingyao | 中山經 | **Implemented** (`SHJ-CR18` — Wuluo) |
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
| 九鳳 | Nine-Headed Bird Deity of Dahuang North | 大荒北經 | **Implemented** (`SHJ-CR12` — Jiufeng — Nine-Headed Phoenix) |

| 員神磈氏 | Winged Four-Sided Spirit of Mount Changliu | 西山經 | Not Implemented |
| 江疑 | Spirit Dwelling on Mount Xunwu | 西山經 | Not Implemented |
| 紅光 | Spirit of Sunset Glow on Mount You | 西山經 | **Mentioned in Lore** (`SHJ-WL06`) |
| 神𩳁 | Spirit Dwelling on Mount Ganggus | 西山經 | Not Implemented |
| 天愚 | Mountain Spirit of Mount Nao | 中山經 | Not Implemented |
| 𧕛圍 | Mountain Deity of Mount Yinyang | 中山經 | Not Implemented |
| 涉𧕛 | Mountain Spirit of Mount Yaoyang | 中山經 | Not Implemented |
| 二八神人（十六神） | Sixteen Spirits of Daluo Plain | 海外南經 | Not Implemented |
| 女祭 | Spirit Holding Cup & Vessel in Overseas West | 海外西經 | Not Implemented |
| 女戚 | Spirit Holding Dagger-Axe & Sword in Overseas West | 海外西經 | Not Implemented |
| 大行伯 | Ancient Eastern Noble Holding Spear | 海外東經 | Not Implemented |
| 登比氏 | Mother of Xiaoming & Zhuguang | 海內北經 | Not Implemented |
| 宵明 | Luminous River Daughter of Shun | 海內北經 | Not Implemented |
| 燭光 | Luminous River Daughter of Shun | 海內北經 | Not Implemented |
| 孟涂 | Judicial Spirit of Ba People | 海內南經 | Not Implemented |
| 鑿齒 | Long-Tusked Giant Slain by Yi | 海外南經、大荒南經 | Mentioned in Lore (`SHJ-WL10`) |
| 犁𩵀之尸 | Spirit Body of Li Ling | 大荒東經 | Not Implemented |
| 𪂧（𤟇） | Spirit Son of Emperor Jun | 大荒東經 | Not Implemented |
| 不廷胡余 | Sea Deity of the Southern Sea | 大荒南經 | Mentioned in Lore (`SHJ-WTR06`) |
| 倍伐 | Spirit Descending to Min Abyss | 大荒南經 | Not Implemented |
| 炎融 | Ancestral Spirit of Fire Lineage | 大荒南經 | Not Implemented |
| 祖狀之尸 | Corpse-Spirit in Dahuang South | 大荒南經 | Not Implemented |
| 叔均 | Ancestor of Plowing & Harvests | 大荒西經、海內經 | Not Implemented |
| 台璽 | Son of Shujun & Millet Guardian | 大荒西經 | Not Implemented |
| 始均 | Descendant of Yellow Emperor | 大荒西經 | Not Implemented |
| 嘘 | Spirit of Dahuang West | 大荒西經 | Not Implemented |
| 黃姖之尸 | Spirit Body of Huangji | 大荒西經 | Not Implemented |
| 女虔 | Spirit of Dahuang West | 大荒西經 | Not Implemented |
| 季格 | Ancient Ancestral Figure | 大荒西經 | Not Implemented |
| 靈恝 | Son of Shenshu in Dahuang West | 大荒西經 | Not Implemented |
| 吳回 | Fire Official Wu Hui | 大荒西經 | Not Implemented |
| 噎鳴 | Spirit Begetting the Twelve Months | 海內經 | Mentioned in Lore (`SHJ-WL05`) |
| 黃帝女魃 | Drought Goddess Daughter of Yellow Emperor | 大荒北經 | Not Implemented |
| 赤水女子獻 | Goddess Xian in Crimson Water Garments | 大荒北經 | Not Implemented |
| 戎宣王尸 | Spirit Body of King Xuan of Rong | 大荒北經 | Not Implemented |
| 相顧之尸 | Corpse-Spirit in Inner Sea | 海內經 | Not Implemented |
| 伯陵 | Ancient Noble Ancestor | 海內經 | Not Implemented |
| 柏子高 | Immortal Ascending & Descending Between Heaven & Earth | 海內經 | Not Implemented |
| 術器 | Square-Crowned Son of Gong Gong | 海內經 | Mentioned in Lore (`SHJ-WL05`) |
| 后土 | Sovereign of Earth & Ancestor of Kua Fu | 大荒北經、海內經 | Mentioned in Lore (`SHJ-WL05`, `SHJ-WL15`) |

## 5. Mythical Creatures (異獸、珍禽、奇魚與靈蛇)

### 5.1 Mythical Beasts (異獸 — 124 entries)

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
| 鹿蜀 | 南山經 | **Implemented** (`SHJ-CR02` — Lushu) |
| 類 | 南山經 | Not Implemented |
| 猼訑 | 南山經 | **Implemented** (`SHJ-CR03` — Boyi) |
| 貍力 | 南山經 | Not Implemented |
| 猾褢 | 南山經 | Not Implemented |
| 彘 | 南山經 | Not Implemented |
| 䍺 | 南山經 | Not Implemented |
| 蠱雕 | 南山經 | **Implemented** (`SHJ-CR04` — Gudiao) |
| 羬羊 | 西山經 | Not Implemented |
| 毫彘 | 西山經 | Not Implemented |
| 嚻 | 西山經 | Not Implemented |
| 谿邊 | 西山經 | Not Implemented |
| 𤣎如 | 西山經 | Not Implemented |
| 朱厭 | 西山經 | **Implemented** (`SHJ-CR05` — Zhuyan) |
| 舉父 | 西山經 | Not Implemented |
| 土螻 | 西山經 | Not Implemented |
| 狡 | 西山經 | Not Implemented |
| 天狗 | 西山經 | Not Implemented |
| 𢕟𢓨 | 西山經 | Not Implemented |
| 讙 | 西山經 | Not Implemented |
| 孰湖 | 西山經 | Not Implemented |
| 䑏疏 | 北山經 | Not Implemented |
| 孟槐 | 北山經 | Not Implemented |
| 耳鼠 | 北山經 | **Implemented** (`SHJ-CR09` — Ershu — Gliding Mouse) |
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
| 從從 | 東山經 | **Implemented** (`SHJ-CR13` — Congcong — Six-Legged Hound) |
| 狪狪 | 東山經 | Not Implemented |
| 犰狳 | 東山經 | **Implemented** (`SHJ-CR14` — Qiuyu) |
| 朱獳 | 東山經 | Not Implemented |
| 獙獙 | 東山經 | **Implemented** (`SHJ-CR15` — Bibi — Winged Fox) |
| 蠪姪 | 東山經 | Not Implemented |
| 峳峳 | 東山經 | Not Implemented |
| 妴胡 | 東山經 | Not Implemented |
| 精精 | 東山經 | Not Implemented |
| 猲狙 | 東山經 | Not Implemented |
| 合窳 | 東山經 | Not Implemented |
| 㔮 | 中山經 | Not Implemented |
| 朏朏 | 中山經 | **Implemented** (`SHJ-CR17` — Feifei) |
| 蠪蛭 | 中山經 | Not Implemented |
| 馬腹 | 中山經 | **Implemented** (`SHJ-CR19` — Mafu) |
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
| 騶吾 | 海內北經 | **Implemented** (`SHJ-CR11` — Zouwu) |
| 乘黃 | 海外西經 | **Implemented** (`SHJ-CR08` — Chenghuang) |
| 吉量 | 海內北經 | Not Implemented |
| 雙雙 | 大荒南經 | Not Implemented |
| 狌狌（猩猩） | 南山經、海內南經、海內經 | **Implemented** (`SHJ-CR01` — Xingxing) |
| 視肉 | 海外南經、海外北經、海外東經、海內西經、大荒東經、大荒南經、大荒西經、大荒北經 | Not Implemented |
| 梟陽（贛巨人） | 海內南經 | Not Implemented |
| 山𤟤 | 北山經 | Not Implemented |

| 𤛎 | 山經異獸 | 中山經 | Not Implemented |
| 猙 | 西山經 | 西山經 | Not Implemented |
| 旄牛（犛牛） | 山經異獸 | 西山經、北山經、中山經 | Not Implemented |
| 㸲牛 | 山經異獸 | 西山經、中山經 | Not Implemented |
| 猛豹 | 山經異獸 | 南山經、西山經 | Not Implemented |
| 白鹿 | 山經異獸 | 北山經、中山經 | Not Implemented |
| 白狼 | 山經異獸 | 西山經、中山經 | Not Implemented |
| 居暨 | 山經異獸 | 北山經 | Not Implemented |
| 𩣡馬 | 山經異獸 | 北山經 | Not Implemented |
| 軨軨 | 東山經 | 東山經 | Not Implemented |
| 蛩蛩（邛邛距虛） | 海外北經 | 海外北經、海內北經 | Not Implemented |
| 并封 | 海外西經 | 海外西經 | Not Implemented |
| 兕（兕牛） | 山海經異獸 | 南山經、中山經、海內南經 | Not Implemented |
| 犀牛 | 山經異獸 | 南山經、中山經 | Not Implemented |
| 旄馬 | 山經異獸 | 西山經 | Not Implemented |
| 蜪犬 | 海內北經 | 海內北經 | Not Implemented |
| 蟜 | 海內北經 | 海內北經 | Not Implemented |
| 闒非 | 海內北經 | 海內北經 | Not Implemented |
| 環狗 | 海內北經 | 海內北經 | Not Implemented |
| 𥘯 | 海內北經 | 海內北經 | Not Implemented |
| 戎 | 海內北經 | 海內北經 | Not Implemented |
| 三騅 | 大荒南經 | 大荒南經 | Not Implemented |
| 三青馬 | 大荒西經 | 大荒西經 | Not Implemented |
| 天犬 | 大荒西經 | 大荒西經 | Not Implemented |
| 猎猎 | 大荒北經 | 大荒北經 | Not Implemented |
| 𡹤狗 | 海內經 | 海內經 | Not Implemented |
| 封豕 | 大荒經・海內經 | 大荒經 | Not Implemented |
| 犀渠 | 中山經 | 中山經 | Not Implemented |
| 𤜣狼 | 中山經 | 中山經 | Not Implemented |
| 夔牛 | 中山經 | 中山經 | Not Implemented |
| 馬腸之物 | 海內北經 | 海內北經 | Not Implemented |
| 羅羅（虎文獸） | 海外北經 | 海外北經 | Not Implemented |
| 大蟹 | 海內東經 | 海內東經 | Not Implemented |

### 5.2 Mythical Birds (珍禽 — 79 entries)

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
| 鵸鵌 | 西山經 | **Implemented** (`SHJ-CR07` — Qitu — Three-Headed Crow) |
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
| 青耕 | 中山經 | **Implemented** (`SHJ-CR20` — Qinggeng — Azure Magpie) |
| 䳅鵌 | 中山經 | Not Implemented |
| 三青鳥 | 西山經、海外西經、海外北經、海內西經、大荒東經、大荒西經、大荒北經 | **Implemented** (`SHJ-WL01` — Three Azure Birds) |
| 滅蒙鳥 | 海外西經 | Not Implemented |
| 九鳳 | 大荒北經 | **Implemented** (`SHJ-CR12` — Jiufeng — Nine-Headed Phoenix) |
| 鴸 | 南山經 | Not Implemented |
| 孟鳥 | 海內北經 | Not Implemented |
| 狂鳥 | 大荒西經 | Not Implemented |
| 離朱 | 海外南經、海外北經、海內西經 | Not Implemented |

| 橐𩇯 | 西山經 | Not Implemented |
| 鸓 | 西山經 | Not Implemented |
| 鴖 | 西山經 | Not Implemented |
| 當扈 | 西山經 | Not Implemented |
| 寓 | 北山經 | Not Implemented |
| 鵕鳥 | 中山經 | Not Implemented |
| 大鶚 | 北山經 | Not Implemented |
| 羅羅（鳥） | 西山經 | Not Implemented |
| 鳲鳩（尸鳩） | 中山經 | Not Implemented |
| 鶹 | 中山經 | Not Implemented |
| 鸜鵒 | 中山經 | Not Implemented |
| 白鷮 | 中山經 | Not Implemented |
| 赤鷩 | 中山經 | Not Implemented |
| 離俞 | 大荒西經 | Not Implemented |
| 𩿨久 | 大荒西經 | Not Implemented |
| 鵹鶘 | 大荒西經 | Not Implemented |
| 䳐鳥（𪆻鳥／維鳥） | 大荒經 | Not Implemented |
| 大鵹（少鵹） | 大荒西經 | Not Implemented |
| 皇鳥 | 大荒西經 | Not Implemented |
| 鳴鳥 | 大荒西經 | Not Implemented |
| 青鴍 | 大荒北經 | Not Implemented |
| 黃鷔 | 大荒北經 | Not Implemented |
| 𪇆鳥 | 大荒西經 | Not Implemented |
| 翳鳥 | 海內經 | Not Implemented |
| 駕鳥 | 中山經 | Not Implemented |
| 䲦鳥 | 中山經 | Not Implemented |

### 5.3 Aquatic Creatures — Fish & Tortoises (奇魚與靈龜 — 64 entries)

| Name (Chinese) | Source Scroll(s) | App Status |
| --- | --- | --- |
| 旋龜 | 南山經、中山經 | **Implemented** (`SHJ-S07` — Xuan Gui — Whirling Tortoise) |
| 玄龜 | 南山經 | **Implemented** (`SHJ-S07` — Xuan Gui — Whirling Tortoise) |
| 赤鱬 | 南山經 | Mentioned in Lore (`SHJ-S02`) |
| 鯥 | 南山經 | Not Implemented |
| 鰠魚 | 西山經 | Not Implemented |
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
| 文鰩魚 | 西山經 | **Implemented** (`SHJ-CR06` — Wenyao — Winged Carp) |
| 人魚（鯢魚） | 西山經、北山經、中山經 | Not Implemented |
| 陵魚 | 海內東經 | Not Implemented |
| 虎蛟 | 南山經 | Not Implemented |
| 何羅魚 | 北山經 | **Implemented** (`SHJ-CR10` — Heluo — Ten-Bodied Fish) |
| 鰼鰼之魚 | 北山經 | Not Implemented |
| 鱅鱅之魚 | 東山經 | Not Implemented |
| 脩辟魚 | 中山經 | Not Implemented |

| 䰷魚 | 南山經 | Not Implemented |
| 冉遺之魚 | 西山經 | Not Implemented |
| 蠃魚 | 西山經 | Not Implemented |
| 𩶯魮之魚 | 西山經 | Not Implemented |
| 鱄魚 | 南山經、中山經 | Not Implemented |
| 滑魚 | 南山經 | Not Implemented |
| 水馬 | 北山經 | Not Implemented |
| 儵魚 | 北山經、東山經 | Not Implemented |
| 赤鮭 | 北山經 | Not Implemented |
| 䱇 | 北山經 | Not Implemented |
| 䱤父之魚 | 北山經 | Not Implemented |
| 師魚 | 北山經 | Not Implemented |
| 活師 | 東山經 | Not Implemented |
| 箴魚 | 東山經 | Not Implemented |
| 鱤魚 | 東山經 | Not Implemented |
| 𧌁䗤 | 東山經 | Not Implemented |
| 珠蟞魚 | 東山經 | Not Implemented |
| 茈魚 | 東山經 | Not Implemented |
| 寐魚 | 中山經 | Not Implemented |
| 蠵龜 | 中山經 | Not Implemented |
| 鱣鮪 | 北山經、中山經 | Not Implemented |
| 豪魚 | 中山經 | Not Implemented |
| 飛魚 | 中山經 | Not Implemented |
| 三足龜 | 中山經 | Not Implemented |
| 三足鼈 | 中山經 | Not Implemented |
| 鯩魚 | 中山經 | Not Implemented |
| 鰧魚 | 中山經 | Not Implemented |
| 䱱魚 | 中山經 | Not Implemented |
| 鮫魚 | 中山經 | Not Implemented |
| 文魚 | 中山經 | Not Implemented |
| 良龜 | 中山經 | Not Implemented |
| 鼉 | 中山經 | Not Implemented |
| 䲀魚 | 中山經 | Not Implemented |
| 頡 | 海內北經 | Not Implemented |
| 龍魚（鼈魚） | 海外西經 | Not Implemented |
| 大鯾 | 海內東經 | Not Implemented |
| 鮆魚 | 南山經 | Not Implemented |
| 龍龜 | 北山經 | Not Implemented |

### 5.4 Serpents & Dragons & Insects (靈蛇、神龍與異蟲 — 20 entries)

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

| 肥𧔥 | 西山經（太華之山六足四翼蛇） | Not Implemented |
| 育蛇 | 大荒南經 | Not Implemented |
| 大青蛇 | 海外經・大荒經 | Not Implemented |
| 蝡蛇 | 海內經 | Not Implemented |
| 朱蛾 | 中山經 | Not Implemented |
| 大蠭 | 中山經 | Not Implemented |
| 蜚蛭 | 中山經 | Not Implemented |

## 6. Sacred Trees, Mythic Flora & Notable Landmarks (神木、仙草與聖地 — 78 entries)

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
| 建木 | Sacred Tree | Cosmic Axis Tree at Duguang Field linking Heaven & Earth | 海內南經、海內經 | **Implemented** (`SHJ-WL14` — Jianmu — Sky Ladder Tree) |
| 若木 | Sacred Tree | Luminous Western Tree where the Sun sets | 大荒北經、海內經 | **Implemented** (`SHJ-WL03` — Ruomu — Sunset Tree) |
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

| 文莖 | Sacred Herb | Fruit curing deafness on Mount Gaotuyao | 西山經 | Not Implemented |
| 黃雚 | Sacred Herb | Healing herb bathing skin sores | 西山經 | Not Implemented |
| 薰草 | Sacred Herb | Fragrant herb curing leprosy | 西山經 | Not Implemented |
| 蓇蓉 | Sacred Herb | Herb preventing childbirth | 西山經 | Not Implemented |
| 杜衡 | Sacred Herb | Horse-scented herb soothing boils and speed | 西山經 | Not Implemented |
| 礜 | Poisonous Mineral | White stone deadly to mice on Mount Gaoshanying | 西山經 | Not Implemented |
| 無條 | Sacred Herb | Grass curing poison on Mount Huangshan | 西山經、中山經 | Not Implemented |
| 薲草 | Sacred Herb | Fragrant swamp herb on Mount Yangdi | 西山經 | Not Implemented |
| 櫰木 | Sacred Tree | Chestnut-like tree imparting strength | 西山經 | Not Implemented |
| 籜 | Sacred Herb | Herb on Mount Jiazhao | 中山經 | Not Implemented |
| 植楮 | Sacred Herb | Soothing plant of Mount Kuang | 中山經 | Not Implemented |
| 天嬰 | Sacred Herb | Herb curing carbuncles | 中山經 | Not Implemented |
| 鬼草 | Sacred Herb | Five-colored herb easing sorrow | 中山經 | Not Implemented |
| 榮草 | Sacred Herb | Wind-soothing herb | 中山經 | Not Implemented |
| 芒草 | Poisonous Herb | Toxic fish-stunning herb | 中山經 | Not Implemented |
| 荀草 | Sacred Herb | Herb of Mount Qingyao enhancing beauty | 中山經 | Mentioned in Lore (`SHJ-HL18`) |
| 茇 | Sacred Herb | Herb on Mount Lishi | 中山經 | Not Implemented |
| 葶薴 | Sacred Herb | Fish-stunning plant | 中山經 | Not Implemented |
| 夙條 | Sacred Herb | Herb curing jaundice | 中山經 | Not Implemented |
| 焉酸 | Sacred Herb | Medicinal plant on Mount Fuxi | 中山經 | Not Implemented |
| 黃棘 | Sacred Herb | Fertility-granting herb | 中山經 | Not Implemented |
| 天楄 | Sacred Tree | Tree protecting against choking | 中山經 | Not Implemented |
| 蒙木 | Sacred Tree | Tree preventing bewilderment | 中山經 | Not Implemented |
| 牛傷 | Sacred Herb | Healing plant | 中山經 | Not Implemented |
| 嘉榮 | Sacred Herb | Thunder-warding herb | 中山經 | Not Implemented |
| 帝屋 | Sacred Tree | Tree shielding against fierce winds | 中山經 | Not Implemented |
| 亢木 | Sacred Tree | Tree nourishing sight | 中山經 | Not Implemented |
| 𦱌草 | Sacred Herb | Heart-calming herb | 中山經 | Not Implemented |
| 棃 | Sacred Tree | Tree curing madness | 中山經 | Not Implemented |
| 葪柏 | Sacred Tree | Cypress tree of Mount Min | 中山經 | Not Implemented |
| 𦵧 | Sacred Herb | Healing herb | 中山經 | Not Implemented |
| 莽草 | Toxic Herb | Poisonous herb on Mount Chaoshan | 中山經 | Not Implemented |
| 帝女之桑 | Sacred Tree | Five-foot mulberry on Mount Xuan | 中山經 | Not Implemented |
| 莽浮之林 | Sacred Forest | Great forest east of Mount Dongting | 中山經 | Not Implemented |
| 桃林 | Sacred Forest | Three-hundred-li Peach Forest | 中山經 | Not Implemented |
| 墦冢 | Sacred Mound | Grove mound | 中山經 | Not Implemented |
| 雒棠 | Sacred Tree | Tree of Western Overseas | 海外西經 | Not Implemented |
| 楓木 | Sacred Tree | Crimson maple born from Chiyou’s fetters | 大荒南經 | Not Implemented |
| 欒 | Sacred Tree | Tree bearing red fruit in Dahuang South | 大荒南經 | Not Implemented |
| 柜格之松 | Sacred Pine | Immortal pine of Sun-and-Moon Peak | 大荒西經 | Not Implemented |
| 朱木 | Sacred Tree | Red-barked tree with azure leaves | 大荒西經 | Not Implemented |
| 珠樹／文玉樹／玗琪樹／琅玕樹／三株樹 | Sacred Trees | Jeweled trees of Kunlun & Overseas South/North | 海外南經、海內西經、海外北經 | Not Implemented |
| 木禾 | Cosmic Grain | Forty-foot immortal millet stalk of Kunlun | 海內西經 | Mentioned in Lore (`SHJ-W01`) |
| 聖木（曼兌／挺木牙交） | Sacred Tree | Tree crowning Kunlun’s northern approach | 海內西經 | Not Implemented |
| 鳥秩樹／服常樹 | Sacred Trees | Trees of the Southern Wilderness | 海內南經 | Not Implemented |
| 甘柤／甘華 | Sacred Flora | Sweet-fruited & luminous floral trees | 海外北經、大荒東經 | Not Implemented |
| 歐絲之野／三桑無枝 | Sacred Silk Grove | Three branchless mulberries where silkworms spin | 海外北經 | Not Implemented |
| 帝俊竹林 | Sacred Grove | Bamboo forest of Emperor Di Jun | 大荒北經 | Not Implemented |
| 都廣之野 | Sacred Plain | Fertile Central Paradise where Phoenixes sing and Grain grows wild | 海內經 | Mentioned in Lore (`SHJ-WTR03`) |
| 天穆之野／壽華之野／沃之野／諸夭之野／栗廣之野 | Sacred Plains | Mythic plains of music, harvests, and Nüwa’s spirits | 大荒西經、海外西經 | Mentioned in Lore (`SHJ-WL04`) |
| 帝堯臺／帝嚳臺／帝丹朱臺／帝舜臺 | Sacred Terraces | Four directional imperial altars in Overseas North | 海外北經 | Not Implemented |
| 軒轅之臺 | Sacred Terrace | Two-tiered terrace of the Yellow Emperor | 海外西經 | Not Implemented |
| 琅邪臺 | Coastal Terrace | Imperial sea terrace on Bohai Gulf | 海內東經 | Not Implemented |

## 7. Overseas, Inner-Sea & Wilderness Countries & Peoples (海外、海內與大荒諸國之民 — 155 entries)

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
| 三首國 | 海外南經 | **Implemented** (`SHJ-WL10` — Three-Headed Country) |
| 長臂國 | 海外南經 | Not Implemented |
| 不死民 | 海外南經、大荒南經 | **Implemented** (`SHJ-WL09` — Land of Immortals) |
| 三身國 | 海外西經 | Not Implemented |
| 一臂國 | 海外西經 | Not Implemented |
| 奇肱國 | 海外西經 | Not Implemented |
| 丈夫國 | 海外西經、大荒西經 | Not Implemented |
| 巫咸國 | 海外西經 | Not Implemented |
| 女子國 | 海外西經、大荒西經 | Not Implemented |
| 軒轅國 | 海外西經、大荒西經 | Not Implemented |
| 白民國 | 海外西經、大荒東經、大荒西經 | **Implemented** (`SHJ-HL08` — Country of White Folk) |
| 肅慎國 | 海外西經、大荒北經 | Not Implemented |
| 長股國 | 海外西經 | Not Implemented |
| 無啓國 | 海外北經 | Mentioned in Lore (`SHJ-N03`) |
| 一目國 | 海外北經 | **Implemented** (`SHJ-WL13` — One-Eyed Country) |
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
| 林氏國 | 海內北經 | **Implemented** (`SHJ-HL11` — Linshi Country) |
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

| 北朐國 | 海內南經 | Not Implemented |
| 列陽 | 海內東經 | Not Implemented |
| 列姑射 | 海內東經 | Not Implemented |
| 都州（郁州） | 海內東經 | Not Implemented |
| 韓鴈 | 海內東經 | Not Implemented |
| 始鳩 | 海內東經 | Not Implemented |
| 轅厲 | 海內東經 | Not Implemented |
| 大楚 | 海內東經 | Not Implemented |
| 明組邑 | 海內東經 | Not Implemented |
| 大人之堂 | 大荒東經 | Not Implemented |
| 靖人 | 大荒東經 | Not Implemented |
| 嬴土之國 | 大荒東經 | Not Implemented |
| 有易 | 大荒東經 | Not Implemented |
| 巫臷民 | 大荒南經 | Not Implemented |
| 伯服 | 大荒南經 | Not Implemented |
| 張弘之國 | 大荒南經 | Not Implemented |
| 菌人 | 大荒南經 | Not Implemented |
| 淑士 | 大荒西經 | Not Implemented |
| 大夏／豎沙／居繇／埻端／璽蓉 | 海內經・大荒西經 | Not Implemented |
| 均國 | 大荒北經 | Not Implemented |
| 中䡢 | 大荒北經 | Not Implemented |
| 東胡／夷人 | 海內北經 | Not Implemented |
| 高柳 | 海內北經 | Not Implemented |
| 氐羌 | 海內經 | Not Implemented |
| 氾葉 | 海內經 | Not Implemented |
| 流黃辛氏 | 海內經 | Not Implemented |
| 鳥民 | 海內經 | Not Implemented |
| 黑人 | 海內經 | Not Implemented |
| 蜮人 | 大荒南經 | Not Implemented |
| 深目民之國 | 大荒北經 | Not Implemented |
| 焦僥之國 | 大荒南經 | Not Implemented |

## 8. Mountains & Peaks (名山丘嶽 — 529 entries)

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
| 杻陽之山 | 南山經 | **Implemented** (`SHJ-HL02` — Mount Niuyang) |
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
| 招搖之山 | 南山經 | **Implemented** (`SHJ-HL01` — Mount Zhaoyao) |
| 堂庭之山 | 南山經 | Not Implemented |
| 猨翼之山 | 南山經 | Not Implemented |
| 亶爰之山 | 南山經 | Not Implemented |
| 基山 | 南山經 | **Implemented** (`SHJ-HL03` — Mount Ji) |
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
| 鹿吳之山 | 南山經 | **Implemented** (`SHJ-HL04` — Mount Luwu) |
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
| 小次之山 | 西山經 | **Implemented** (`SHJ-HL05` — Mount Xiaoci) |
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
| 泰器之山 | 西山經 | **Implemented** (`SHJ-HL06` — Mount Taiqi) |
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
| 譙明之山 | 北山經 | **Implemented** (`SHJ-HL10` — Mount Qiaoming) |
| 涿光之山 | 北山經 | Not Implemented |
| 虢山 | 北山經 | Not Implemented |
| 丹熏之山 | 北山經 | **Implemented** (`SHJ-HL09` — Mount Danxun) |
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
| 栒狀之山 | 東山經 | **Implemented** (`SHJ-HL13` — Mount Xunzhuang) |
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
| 餘峩之山 | 東山經 | **Implemented** (`SHJ-HL14` — Mount Yuyue) |
| 杜父之山 | 東山經 | Not Implemented |
| 耿山 | 東山經 | Not Implemented |
| 盧其之山 | 東山經 | Not Implemented |
| 姑射之山 | 東山經 | Not Implemented |
| 北姑射之山 | 東山經 | Not Implemented |
| 南姑射之山 | 東山經 | Not Implemented |
| 碧山 | 東山經 | Not Implemented |
| 緱氏之山 | 東山經 | Not Implemented |
| 姑逢之山 | 東山經 | **Implemented** (`SHJ-HL15` — Mount Gufeng) |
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
| 霍山 | 中山經 | **Implemented** (`SHJ-HL17` — Mount Huo) |
| 鼓鐙之山 | 中山經 | Not Implemented |
| 煇諸之山 | 中山經 | Not Implemented |
| 發視之山 | 中山經 | Not Implemented |
| 豪山 | 中山經 | Not Implemented |
| 昆吾之山 | 中山經 | Not Implemented |
| 葌山 | 中山經 | Not Implemented |
| 獨蘇之山 | 中山經 | Not Implemented |
| 蔓渠之山 | 中山經 | **Implemented** (`SHJ-HL19` — Mount Manqu) |
| 青要之山 | 中山經 | **Implemented** (`SHJ-HL18` — Mount Qingyao) |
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
| 翼望之山 | 中山經 | **Implemented** (`SHJ-HL07` — Mount Yiwang) |
| 帝囷之山 | 中山經 | Not Implemented |
| 視山 | 中山經 | Not Implemented |
| 豐山 | 中山經 | Not Implemented |
| 兔牀之山 | 中山經 | Not Implemented |
| 皮山 | 中山經 | Not Implemented |
| 瑤碧之山 | 中山經 | Not Implemented |
| 支離之山 | 中山經 | Not Implemented |
| 祑𥮐之山 | 中山經 | Not Implemented |
| 堇理之山 | 中山經 | **Implemented** (`SHJ-HL20` — Mount Jinli) |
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

| 䧿山 | 南山經 | Not Implemented |
| 柢山 | 南山經 | Not Implemented |
| 長右之山 | 南山經 | Not Implemented |
| 非山 | 南山經 | Not Implemented |
| 丘山（東望丘山） | 南山經 | Not Implemented |
| 華山（西山經之首） | 西山經 | Not Implemented |
| 浮山 | 西山經 | Not Implemented |
| 高山 | 西山經、海內東經 | Not Implemented |
| 帝之搏獸之丘 | 西山經 | Not Implemented |
| 嶽崇之山 | 西山經 | Not Implemented |
| 𡺯崖 | 西山經 | Not Implemented |
| 蠃母之山 | 西山經 | Not Implemented |
| 恆山（恒山） | 北山經 | Not Implemented |
| 洹山 | 北山經 | Not Implemented |
| 石山 | 北山經、中山經 | Not Implemented |
| 饒山 | 北山經 | Not Implemented |
| 鴈門之山 | 北山經 | Not Implemented |
| 雞號之山 | 北山經 | Not Implemented |
| 𦍲山 | 北山經 | Not Implemented |
| 無皋之山 | 中山經 | Not Implemented |
| 薄山 | 中山經 | Not Implemented |
| 合谷之山 | 中山經 | Not Implemented |
| 濟山 | 中山經 | Not Implemented |
| 萯山 | 中山經 | Not Implemented |
| 首山 | 中山經 | Not Implemented |
| 穀城之山 | 中山經 | Not Implemented |
| 若山 | 中山經 | Not Implemented |
| 又原之山 | 中山經 | Not Implemented |
| 前山 | 中山經 | Not Implemented |
| 堯山 | 中山經 | Not Implemented |
| 梁父 | 中山經 | Not Implemented |
| 登葆山 | 海外西經 | Not Implemented |
| 镸𨲠丘（嗟丘） | 海外東經 | Not Implemented |
| 黑水之山 | 海內西經 | Mentioned in Lore (`SHJ-WTR10`) |
| 淩門之山 | 海內北經 | Not Implemented |
| 汶山 | 海內東經 | Not Implemented |
| 曼山 | 海內東經 | Not Implemented |
| 餘山 | 海內東經 | Not Implemented |
| 鮒魚之山 | 海內東經 | Not Implemented |
| 崆峒山 | 海內東經 | Not Implemented |
| 天息山 | 海內東經 | Not Implemented |
| 長城北山 | 海內東經 | Not Implemented |
| 聶都東山 | 海內東經 | Not Implemented |
| 桂陽西北山 | 海內東經 | Not Implemented |
| 洛西山 | 海內東經 | Not Implemented |
| 井陘山 | 海內東經 | Not Implemented |
| 共山 | 海內東經 | Not Implemented |
| 甘山 | 海內東經 | Not Implemented |
| 皮母地丘 | 大荒東經 | Not Implemented |
| 大言 | 大荒東經 | Not Implemented |
| 波谷山 | 大荒東經 | Not Implemented |
| 潏山 | 大荒東經 | Not Implemented |
| 合虛 | 大荒東經 | Not Implemented |
| 東口之山 | 大荒東經 | Not Implemented |
| 大阿之山 | 大荒東經 | Not Implemented |
| 明星 | 大荒東經 | Not Implemented |
| 鞠陵于天 | 大荒東經 | Not Implemented |
| 孽搖頵羝 | 大荒東經 | Not Implemented |
| 猗天蘇門 | 大荒東經 | Not Implemented |
| 綦山／搖山／䰝山／門戶山／盛山／待山 | 大荒東經 | Not Implemented |
| 壑明俊疾 | 大荒東經 | Not Implemented |
| 阿山／汜天之山／榮山／不庭之山 | 大荒南經 | Not Implemented |
| 巫山 | 大荒南經、大荒西經 | Not Implemented |
| 不姜之山／賈山／言山／登備之山／恝恝之山／蒲山／隗山／尾山 | 大荒南經 | Not Implemented |
| 去痓／襄山／重陰之山／融天 | 大荒南經 | Not Implemented |
| 蜮山／宋山／㱙塗之山／雲雨之山／苕山／宗山／姓山／壑山 | 大荒南經 | Not Implemented |
| 陳州山／東州山／白水山／岳山／申山 | 大荒南經 | Not Implemented |
| 天臺／蓋猶之山／南類之山／濕山／幕山 | 大荒南經 | Not Implemented |
| 禹攻共工國山 | 大荒西經 | Not Implemented |
| 雙山／方山／芒山／桂山 | 大荒西經、海內經 | Not Implemented |
| 榣山 | 大荒西經 | Not Implemented |
| 豐沮玉門 | 大荒西經 | Not Implemented |
| 王母之山／海山 | 大荒西經 | Not Implemented |
| 桃山／䖟山／于土山 | 大荒西經 | Not Implemented |
| 弇州之山／玄丹之山 | 大荒西經 | Not Implemented |
| 鏖鏊鉅／金門之山／炎火之山 | 大荒西經 | Not Implemented |
| 大巫山／金之山／偏句 | 大荒西經 | Not Implemented |
| 附禺之山 | 大荒北經 | Not Implemented |
| 不咸 | 大荒北經 | Not Implemented |
| 榆山／鯀攻程州之山 | 大荒北經 | Not Implemented |
| 衡天 | 大荒北經 | Not Implemented |
| 先民之山／陽山（大荒北）／順山／丹山 | 大荒北經 | Not Implemented |
| 北極天櫃 | 大荒北經 | **Implemented** (`SHJ-HL12` — North Pole Heaven Pillar) |
| 成都載天 | 大荒北經 | Not Implemented |
| 岳之山／不句／係昆之山 | 大荒北經 | Not Implemented |
| 君山／𩰿山／鮮野山／魚山 | 大荒北經 | Not Implemented |
| 衡石山／九陰山／灰野之山／泂野之山 | 大荒北經 | Mentioned in Lore (`SHJ-WL03`) |
| 巴遂山／菌山／三天子之都／九嶷山／不鉅之山 | 海內經 | Not Implemented |
| 九丘（叔得、孟盈、昆吾、黑白、赤望、參衛、武夫、神民之丘） | 海內經 | Not Implemented |

## 9. Rivers, Marshes & Sacred Waters (江河淵澤 — 291 entries)

| Waterway / Marsh (Chinese) | Source Scroll(s) | App Status |
| --- | --- | --- |
| 怪水 | 南山經 | Mentioned in Lore (`SHJ-S07`) |
| 英水 | 南山經、西山經 | Mentioned in Lore (`SHJ-S02`) |
| 丹水 | 南山經、西山經、北山經 | Mentioned in Lore (`SHJ-S04`) |
| 即翼之澤 | 南山經 | Mentioned in Lore (`SHJ-S02`) |
| 赤水 | 南山經、西山經、海外南經、海內西經、大荒南經、大荒西經、大荒北經、海內經 | **Implemented** (`SHJ-WTR02` — Red River) |
| 渤海 | 南山經 | **Implemented** (`SHJ-WTR11` — Bohai Inland Sea) |
| 黑水 | 南山經、西山經、海內西經、大荒南經、海內經 | **Implemented** (`SHJ-WTR03` — Black River) |
| 湯谷 | 西山經、海外東經、大荒東經 | Mentioned in Lore (`SHJ-E01`) |
| 伊水 | 北山經、中山經 | Mentioned in Lore (`SHJ-C06`, `SHJ-C07`) |
| 鮮水 | 北山經、中山經 | Mentioned in Lore (`SHJ-C06`) |
| 陽水 | 北山經、中山經 | Mentioned in Lore (`SHJ-C07`) |
| 大澤 | 西山經、北山經、海外北經、海內西經、海內北經、大荒西經、大荒北經 | **Implemented** (`SHJ-WTR13` — Great Marsh) |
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
| 河水 | 西山經 | **Implemented** (`SHJ-WTR01` — Yellow River) |
| 洋水 | 西山經 | Not Implemented |
| 桃水 | 西山經 | Not Implemented |
| 濁浴之水 | 西山經 | Not Implemented |
| 陰水 | 西山經 | Not Implemented |
| 弱水 | 西山經、海內南經、海內西經、大荒西經 | **Implemented** (`SHJ-WTR04` — Weak River) |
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
| 泑澤 | 西山經、北山經 | **Implemented** (`SHJ-WTR12` — Youze — Jade Salt Marsh) |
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
| 河水（黃河） | 西山經、海外北經、海內西經、大荒北經 | **Implemented** (`SHJ-WTR01` — Yellow River) |
| 大壑（歸墟） | 大荒東經 | **Implemented** (`SHJ-WTR09` — Great Abyss) |
| 具區 | 南山經 | Not Implemented |
| 流沙 | 西山經、北山經、東山經、海內西經、大荒南經、大荒西經、大荒北經、海內經 | **Implemented** (`SHJ-WTR10` — Shifting Sands) |
| 育沛（水玉產處）／麗𪊨 | 南山經 | Mentioned in Lore (`SHJ-HL01`) |
| 浴水／滛水 | 西山經 | Not Implemented |
| 鹽販之澤／少澤／海澤／湣澤／湖澤／深澤 | 北山經、東山經 | Not Implemented |
| 碧陽 | 東山經 | Not Implemented |
| 幼海 | 東山經 | Not Implemented |
| 夾水／申水／濫水／鮪水／平水／溹水／泜水 | 西山經、北山經 | Not Implemented |
| 液女之水／餘水／乳水／郁水 | 北山經、中山經 | Not Implemented |
| 交觴之水／俞隨之水／瞻水／陂水／惠水／澗水／厭染之水／𦁎姑之水 | 中山經 | Not Implemented |
| 陽狂水／來需之水／合水／太水／承水／從水／鯢水／求水 | 中山經 | Not Implemented |
| 帝臺之漿 | 中山經 | Not Implemented |
| 帝囷之水 | 中山經 | Not Implemented |
| 天井 | 中山經 | Not Implemented |
| 清泠之淵／雎漳之淵／漳淵／江淵／瀟湘之淵 | 中山經 | Not Implemented |
| 梟谷／机谷／雚谷／共谷／蛇谷／育遺谷／中谷 | 西山經、中山經 | Not Implemented |
| 朝陽之谷 | 海外東經 | Mentioned in Lore (`SHJ-WL08`) |
| 溫源谷／波谷／禺谷 | 大荒經 | Not Implemented |
| 昆侖南淵／昆侖九井 | 海內西經 | Not Implemented |
| 從極之淵（忠極之淵） | 海內北經 | Not Implemented |
| 雷澤 | 海內東經 | **Implemented** (`SHJ-HL16` — Thunder Marsh) |
| 岷三江（首江／北江／南江）／淅江／廬江／彭澤 | 海內東經 | Not Implemented |
| 淮水／湘水／沅水／贑水／西泗水／鬱水／肆水／潢水 | 海內東經 | Not Implemented |
| 溫水／灑／潁水／潕 | 海內東經 | Not Implemented |
| 鉅鹿澤／潦水／虖沲水 | 海內東經 | Not Implemented |
| 少和之淵／從淵／緡淵／俊壇 | 大荒南經 | Not Implemented |
| 青水 | 西山經、大荒南經 | Not Implemented |
| 寒暑之水 | 大荒西經 | Not Implemented |
| 三澤水（三淖） | 大荒西經 | Not Implemented |
| 赤澤水／封淵／沈淵 | 大荒北經 | Not Implemented |
| 若水／蒼梧之淵 | 海內經 | Not Implemented |
| 東海 | 海內外經 | **Implemented** (`SHJ-WTR05` — Eastern Sea) |
| 南海 | 海內外經 | **Implemented** (`SHJ-WTR06` — Southern Sea) |
| 西海 | 海內外經 | **Implemented** (`SHJ-WTR07` — Western Sea) |
| 北海 | 海內外經 | **Implemented** (`SHJ-WTR08` — Northern Sea) |
