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

### 古义白话释读

`historical-glosses/` 是字脉独立整理的白话释读，专门补充已有古代字书释文、未收现代辞典释义的字头。释读解释的是所引用古书中的义项，不替代官方现代释义、不推定现代读音。字页分别展示白话释读、出处链接和原文；互见字、繁体对应字仍保留原始来源关系和标注。没有可靠释文的字不强行补写。

数据使用和字头档案一致的分片编号。清单 `historical-glosses/index.js` 设置 `window.ZimaiHistoricalGlossIndex = {chunks: [...]}`，只列出非空分片；每个分片将按字头索引的释读行注册到 `window.ZimaiHistoricalGlossShards[chunk]`。每行包含独立撰写的 `text` 和 `source` 对象（`kind` 为 `shuowen` 或 `supplemental`；`text`、`label`、`section`、`url` 为已收古字书释文的精确原值）。不得把单纯互见或重文字形记载当作独立字义，也不得改写教育部 CC BY-ND 辞典数据。补录后运行：

```bash
node tools/check-historical-glosses.cjs
node tools/test-historical-glosses-unit.cjs
```

校验覆盖字头、分片、现代释义缺项、原始来源逐字段对应和重复项；白话内容的语义准确性仍需对照古字书人工复核。有效清单无记录时保留待补提示；清单或分片载入失败时区分为暂时无法载入，后续进页会重试。

本义动画的义项来源与目标摹本登记在 `../archive-explanations.js`。其中「㚕」小篆和「冊」甲骨文取汉典 CC0 字形 `27_E8BB`、`41_EB5E`，移除图角浅色标记后保留笔画轮廓。「㚕」的部件着色沿用源图的两个路径。跨书体动画按归档字头展示代表字形。
