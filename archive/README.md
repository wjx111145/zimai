# 字脉材料档案

截至本次所用快照，档案有 11,885 个字头和 46,019 条有字头的字形记录，包括甲骨文 12,392 条、金文 10,665 条、小篆 10,610 条和隶书 12,352 条。档案保留原始材料编号、著录名和可查的时代信息。字头的部首及普通话读音分别取自 Unicode 17.0.0 的 `kRSUnicode` 与 `kMandarin`。读音随 Unicode 数据收录，缺项留空。

- 汉典与中央研究院小學堂的 CC0 1.0 字形记录共有 44,818 条，随每条记录保留字形的来源页。已有本地 SVG 仅在校验值与来源快照一致时接入。授权见[汉典服务条款](https://www.zdic.net/terms/)及[小學堂版权声明](https://xiaoxue.iis.sinica.edu.tw/License/License)。
- 甲骨文矢量数据集为 Qing-sheng Li 与 Yu-lin Bian 的 *Oracle Bone Glyphs: Parametric Vector Dataset* v0.3，DOI 为 `10.5281/zenodo.22467946`。随站附带 1,203 份逐字节校验的原始折线 SVG。其中 1,201 份已对应字头，另外 2 份按原编号保留在未归字材料中。授权为 CC BY 4.0。[数据集源码及数据](https://github.com/aylqs2025/oracle-bone-jgw-1203/tree/v0.3) · [随附授权文件](illustrations/jgw-1203/LICENSE-DATA.txt)
- 部首及读音采用 Unicode 数据许可。[Unihan 数据说明](https://www.unicode.org/reports/tr38/) · [随附授权文件](UNICODE-LICENSE.txt)

导入时使用 `hanzi-glyphs-svg` 的四份本地 JSONL 快照。以书体目录下的主记录为准，省去同时保存在其他层级的渲染版本。字头索引包含来源已对应单个 Unicode 汉字的记录。依材料编号检索时，编号与著录名都按快照原值核对。

## 重建

从项目目录运行以下命令。将路径指向构建所用的快照、Unicode 数据目录和学术数据集压缩包。脚本使用 Python 标准库，运行时读取本地文件。

```powershell
python tools/import-archive.py --glyphs ../../work/glyph-research --unicode ../../work/radical-data --jgw ../../work/zimai/jgw.zip
```

运行同一命令并追加 `--check` 可核对现有索引、分片与字形文件。浏览器先载入 `index.js`，进入字头档案时再载入对应分片。导入脚本独立生成档案索引与摹本，`typography` 目录存放代表字形的字体和出处。

材料卡优先使用独立摹本文件，再使用按来源逐件校验的字体字形。补录的中央研究院小學堂原图，其源页、原图地址及校验值见 [原图清单](illustrations/cc0/source-images.json)。字体分片和逐件对应关系见 [字形字体来源](typography/SOURCES.md)。

## 字书摘引及讲解

释义按原始字头对应。字页的现代释义按字头和读音展示，保留可复核的辞典释文及书证。[现代释义来源与重建说明](modern-definitions/SOURCES.md)

《说文解字》采用 [Shuowen.org 转录](https://github.com/shuowenjiezi/shuowen)，授权见 [Apache 2.0](definitions/LICENSE-APACHE-2.0.txt)。只以重文收录的字形另行显示。《康熙字典》采用 [Samson Hoi 转录](https://github.com/samsonhoi/kangxi-dictionary/tree/40f3e0d1b543c8d51af25a62f89c8108e8bf55fb)及 [Simon Wiles 页位索引](https://simonwiles.net/projects/kangxi-zidian/)。转录授权见 [MIT](definitions/LICENSE-KANGXI-MIT.txt)。互见字保留对应关系和出处。

本义动画的义项来源与目标摹本登记在 `../archive-explanations.js`。其中「㚕」小篆和「冊」甲骨文取汉典 CC0 字形 `27_E8BB`、`41_EB5E`，移除图角浅色标记后保留笔画轮廓。「㚕」的部件着色沿用源图的两个路径。跨书体动画按归档字头展示代表字形。

### 新增字义意象（車、竹、米、自、林、矢、立、石）

这八条场景沿用原始 JGW v0.3 字形矢量，不修补、不重绘古字笔画。义项和构形解说分别参照《说文解字》及香港中文大学《汉语多功能字库》的对应字页；画面是教学示意，不是历史造字过程的复原。

| 字 | JGW 原始文件编号 | 《说文解字》 | 香港中文大学字库 |
| --- | --- | --- | --- |
| 車 | 1000 | [車部](https://www.shuowen.org/view/9465) | [車](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%BB%8A) |
| 竹 | 0336 | [竹部](https://www.shuowen.org/view/2854) | [竹](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%AB%B9) |
| 米 | 0545 | [米部](https://www.shuowen.org/view/4455) | [米](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%B1%B3) |
| 自 | 0266 | [自部](https://www.shuowen.org/view/2215) | [自](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%87%AA) |
| 林 | 0458 | [林部](https://www.shuowen.org/view/3830) | [林](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9E%97) |
| 矢 | 0402 | [矢部](https://www.shuowen.org/view/3292) | [矢](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9F%A2) |
| 立 | 0767 | [立部](https://www.shuowen.org/view/6644) | [立](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%AB%8B) |
| 石 | 0684 | [石部](https://www.shuowen.org/view/5980) | [石](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9F%B3) |

「竹」的部分甲骨字例有竹、冄异释；「石」的早期字形另有石磬形解释。这两个画面仅示字义，原始归字摹本另列，不做物象向甲骨字形的变形，以免误作确凿的构形证据。「米」的中间笔画解释也不一，本义场景只示谷粒，不复原该笔的具体来历。

新增场景的数据查验：`node tools/prepare-data.cjs --check`；有 Playwright 和 Chromium 时运行 `node tools/test-archive-animation-content.cjs`（可通过 `CHROMIUM_PATH` 指定 Chromium），检查八条来源对应、字形原文件、场景绘制及透明笔形采样。无浏览器时可用已安装的 `@napi-rs/canvas`，追加 `--native-canvas` 进行实际栅格绘制检查（不等同浏览器测试）。

### 扩充六十字字义示意场景

在上批八字基础上，再增 60 字，按自然与植物（15）、动物（12）、工具与器物（14）、材料（8）、人体与行动（11）分组。字义参照档案中已逐字登记的《说文解字》条目；白话释义与场景说明见 `../archive-explanations.js`，每条均链接对应原文。场景仅为字义示意，不将物象变形为古字，不据《说文》释义推定某件甲骨摹本的造字过程。特别注意「豆」是古食器，不是豆类植物；「走」取趋行之义；「爪」取覆手之义；「井」「麥」「風」不演绎古字书中传说或其他古代解释。

甲骨摹本另列，均沿用 JGW v0.3 档案归字，不修补、不重绘。以下编号为原始文件编号，原始文件见 [JGW v0.3 数据库](https://github.com/aylqs2025/oracle-bone-jgw-1203/tree/v0.3/data/svg_polyline)（CC BY 4.0）；具体归字、链接及授权仍可通过各字档案核对。

| 场景组 | 字 | JGW 编号 | 《说文解字》 |
| --- | --- | --- | --- |
| nature | 丘 | 0621 | [丘条](https://www.shuowen.org/view/5209) |
| nature | 井 | 0384 | [井条](https://www.shuowen.org/view/3175) |
| nature | 冰 | 0827 | [冰条](https://www.shuowen.org/view/7471) |
| nature | 土 | 0970 | [土条](https://www.shuowen.org/view/8974) |
| nature | 旦 | 0506 | [旦条](https://www.shuowen.org/view/4256) |
| nature | 泉 | 0824 | [泉条](https://www.shuowen.org/view/7453) |
| nature | 谷 | 0826 | [谷条](https://www.shuowen.org/view/7462) |
| nature | 雲 | 0839 | [雲条](https://www.shuowen.org/view/7538) |
| nature | 風 | 0960 | [風条](https://www.shuowen.org/view/8932) |
| nature | 李 | 1105 | [李条](https://www.shuowen.org/view/3408) |
| nature | 杏 | 0429 | [杏条](https://www.shuowen.org/view/3406) |
| nature | 桑 | 0463 | [桑条](https://www.shuowen.org/view/3842) |
| nature | 森 | 0461 | [森条](https://www.shuowen.org/view/3838) |
| nature | 麥 | 0419 | [麥条](https://www.shuowen.org/view/3333) |
| nature | 黍 | 0544 | [黍条](https://www.shuowen.org/view/4444) |
| animals | 兔 | 0718 | [兔条](https://www.shuowen.org/view/6262) |
| animals | 熊 | 1159 | [熊条](https://www.shuowen.org/view/6380) |
| animals | 燕 | 0842 | [燕条](https://www.shuowen.org/view/7648) |
| animals | 狐 | 1150 | [狐条](https://www.shuowen.org/view/6348) |
| animals | 狼 | 0730 | [狼条](https://www.shuowen.org/view/6345) |
| animals | 虎 | 0368 | [虎条](https://www.shuowen.org/view/3102) |
| animals | 豕 | 0691 | [豕条](https://www.shuowen.org/view/6047) |
| animals | 隹 | 0273 | [隹条](https://www.shuowen.org/view/2270) |
| animals | 雀 | 0275 | [雀条](https://www.shuowen.org/view/2277) |
| animals | 雉 | 0276 | [雉条](https://www.shuowen.org/view/2280) |
| animals | 雞 | 0277 | [雞条](https://www.shuowen.org/view/2282) |
| animals | 鼠 | 1151 | [鼠条](https://www.shuowen.org/view/6359) |
| objects | 刀 | 0320 | [刀条](https://www.shuowen.org/view/2732) |
| objects | 刃 | 0331 | [刃条](https://www.shuowen.org/view/2800) |
| objects | 戈 | 0908 | [戈条](https://www.shuowen.org/view/8332) |
| objects | 斤 | 0994 | [斤条](https://www.shuowen.org/view/9427) |
| objects | 斧 | 0995 | [斧条](https://www.shuowen.org/view/9428) |
| objects | 壺 | 0756 | [壺条](https://www.shuowen.org/view/6607) |
| objects | 皿 | 0370 | [皿条](https://www.shuowen.org/view/3122) |
| objects | 盂 | 0371 | [盂条](https://www.shuowen.org/view/3123) |
| objects | 爵 | 0390 | [爵条](https://www.shuowen.org/view/3186) |
| objects | 缶 | 0401 | [缶条](https://www.shuowen.org/view/3270) |
| objects | 豆 | 0362 | [豆条](https://www.shuowen.org/view/3080) |
| objects | 鬲 | 0184 | [鬲条](https://www.shuowen.org/view/1846) |
| objects | 鼓 | 0361 | [鼓条](https://www.shuowen.org/view/2041) |
| objects | 磬 | 0685 | [磬条](https://www.shuowen.org/view/6010) |
| materials | 巾 | 0580 | [巾条](https://www.shuowen.org/view/4832) |
| materials | 帛 | 0582 | [帛条](https://www.shuowen.org/view/4905) |
| materials | 糸 | 0941 | [糸条](https://www.shuowen.org/view/8473) |
| materials | 絲 | 0953 | [絲条](https://www.shuowen.org/view/8737) |
| materials | 衣 | 0627 | [衣条](https://www.shuowen.org/view/5230) |
| materials | 角 | 0334 | [角条](https://www.shuowen.org/view/2815) |
| materials | 羽 | 0271 | [羽条](https://www.shuowen.org/view/2233) |
| materials | 玉 | 0032 | [玉条](https://www.shuowen.org/view/81) |
| human | 休 | 0454 | [休条](https://www.shuowen.org/view/3799) |
| human | 從 | 0617 | [從条](https://www.shuowen.org/view/5203) |
| human | 盥 | 0376 | [盥条](https://www.shuowen.org/view/3145) |
| human | 眉 | 0265 | [眉条](https://www.shuowen.org/view/2210) |
| human | 舌 | 0146 | [舌条](https://www.shuowen.org/view/941) |
| human | 骨 | 0315 | [骨条](https://www.shuowen.org/view/2559) |
| human | 齒 | 0136 | [齒条](https://www.shuowen.org/view/1277) |
| human | 身 | 1132 | [身条](https://www.shuowen.org/view/5226) |
| human | 走 | 1062 | [走条](https://www.shuowen.org/view/978) |
| human | 老 | 0630 | [老条](https://www.shuowen.org/view/5351) |
| human | 爪 | 0187 | [爪条](https://www.shuowen.org/view/1872) |

证据复查：`node tools/test-bulk-evidence.cjs`（可追加 `--native-canvas`，在已安装 `@napi-rs/canvas` 时实际解码并检查全部原始 SVG 的有效像素）。该测试逐字校验档案索引、分片来源及授权、字书原文链接、原始 SVG 的 Git blob 校验值、保守字义示意标记；不等同于独立古文字学鉴定或场景播放器浏览器回归测试。
