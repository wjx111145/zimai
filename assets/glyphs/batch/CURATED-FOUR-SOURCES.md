# 田、門、車、林：精选字形素材出处

新增 16 个字形入口均对应现有材料档案，不绘制、补笔或拼接古字。完整逐件对应表为本目录的 `curated-four-sources.json`（档案分片、字形 ID、来源地址、许可、文件校验值，以及字体导出所用字形名称、分片、槽位、真实边界）。页面登记见 `batch-glyphs.js`。

## 甲骨材料（4 个）

Qing-sheng Li、Yu-lin Bian (2026)，*Oracle Bone Glyphs: Parametric Vector Dataset (v0.3)*，[DOI:10.5281/zenodo.22467946](https://doi.org/10.5281/zenodo.22467946)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。直接引用已收入 `archive/illustrations/jgw-1203/` 的原始 SVG，未制作新的描摹；字头沿用该数据集的归字记录，不将编号解释为具体甲骨著录号，也不认为此为独立的古文字鉴定。

| 字头 | 精选 ID | 原始数据集文件 |
|---|---|---|
| 田 | field-oracle | [0979.svg](https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0979.svg) |
| 門 | gate-oracle | [0849.svg](https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0849.svg) |
| 車 | cart-oracle | [1000.svg](https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1000.svg) |
| 林 | forest-oracle | [0458.svg](https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0458.svg) |

原始文件授权声明：[随站 JGW 许可文本](../../../archive/illustrations/jgw-1203/LICENSE-DATA.txt)。

## 金文、小篆、隶书（12 个）

这些材料的档案条目没有独立图档；采用已核验的同一件字体轮廓导出为 SVG（非原始图档、非新摹本）。原字形材料来自汉典，[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。字体轮廓来自 [識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9](https://github.com/InkStain258/glyph-atlas/tree/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9) 所分发的 WOFF2，本站既有字体资料来源及转换说明见 [archive/typography/SOURCES.md](../../../archive/typography/SOURCES.md)。

| 字 | 金文材料 | 小篆材料 | 隶书材料 |
|---|---|---|---|
| 田 | bronze-34_E0A7 · 商代晚期 · 二祀弋其卣 · 集成5412 | seal-27_7530 · 說文‧田部 | clerical-94_E630 · 西漢 · 老子甲32 |
| 門 | bronze-33_EEA4 · 商代晚期 · 門且丁簋 · 集成3136 | seal-27_9580 · 說文‧門部 | clerical-93_F40B · 西漢 · 春秋事語54 |
| 車 | bronze-34_E378 · 商代晚期 · 父己車鼎 · 集成1622 | seal-27_8ECA · 說文‧車部 | clerical-94_E990 · 西漢 · 縱橫家書72 |
| 林 | bronze-32_EA53 · 商代晚期 · 林亞艅卣 · 集成5013 | seal-27_6797 · 說文‧林部 | clerical-92_E975 · 西漢 · 縱橫家書57 |

导出工具 `tools/export-curated-four-glyphs.py` 使用 FontTools 读取经 SHA-256 核验的字体，并核对固定上游版本的 Git blob 值。各字所用 WOFF2 分片的 cmap 默认字形（slot 0）对应 `archive/witness-fonts.js` 中同书体唯一核验材料。工具检查 GSUB 没有必需替换，只有可选样式槽位；因而无需猜测样式或从系统字体取字。以准确轮廓边界建立 SVG viewBox，仅翻转 Y 轴适配 SVG 坐标，不修改、补描、简化笔形或重新拟合轮廓。导出字形的原始著录、具体材料链接及固定字体来源均保留在页面元数据中。

验证及重建：

- 使用已安装 FontTools 和 Brotli 的 Python（本次实际生成使用 FontTools 4.57.0；如跨版本产生 SVG 格式差异，使用相同版本复查）：`python tools/export-curated-four-glyphs.py --check`；去掉 `--check` 可按相同来源重建 12 个 SVG 与登记表（不访问网络）。
- `node tools/test-curated-four-glyphs.cjs` 检查登记表、原档案来源、文件值及 16 个字形入口；另可在已安装 `@napi-rs/canvas` 时追加 `--native-canvas` 进行实际栅格渲染和可见像素验证。栅格测试不替代浏览器验证。
