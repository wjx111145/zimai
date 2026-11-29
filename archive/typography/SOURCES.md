# 字脉字形档案 · 代表字形来源

本站的代表字形来自 [識印 · 歷代字形查詢平台](https://github.com/InkStain258/glyph-atlas/tree/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9) 的甲骨文、金文、小篆和隶书 WOFF2 字体。識印从 [hanzi-glyphs-svg](https://github.com/zhouyongh/hanzi-glyphs-svg) 收录的古文字矢量字形生成字体，构建时对轮廓等比缩放、居中，并把三次贝塞尔曲线转换为字体二次曲线。本站原样分发 WOFF2 文件，调整了加载样式表的引用路径及 CSS 字体族名称，从原项目的逐字元数据中摘取默认字形题记。

代表字形由字库为每字、每书体选出，题记只对应所显示的默认字形。具体铭文、拓片等档案条目另有逐件出处。

材料卡也使用这套字体提供的 OpenType 异体。`tools/build-witness-fonts.py` 将固定版本的字形题记与上游同书体 CSV 的著录及档案来源编号逐件核对，并检查 WOFF2 的字形替换表和轮廓。匹配表记录具体材料使用的字形序号。材料卡优先使用随档案附带的独立图片文件。

- 甲骨文的汉典、小學堂字形为 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。JGW 批为 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，署名 Qing-sheng Li and Yu-lin Bian (2026), *Oracle Bone Glyphs: Parametric Vector Dataset (v0.3)*, [doi:10.5281/zenodo.22467946](https://doi.org/10.5281/zenodo.22467946)。字形已按上文所述转换为字体轮廓。
- 金文、小篆和隶书字形为 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。字形资料授权见[汉典服务条款](https://zdic.net/terms/)与[中央研究院小學堂版权声明](https://xiaoxue.iis.sinica.edu.tw/License/License)。
- 上游字体第三方许可清单和字形构建方法见[識印第三方素材清单](https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/LICENSES/THIRD-PARTY.md)及[字体构建脚本](https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/scripts/build_glyph_fonts.py)。

固定版本收录的字形数量

- 甲骨文 2,103 字，38 个字体分片。[字形分片](https://github.com/InkStain258/glyph-atlas/tree/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/fonts) · [题记数据](https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/data/meta/oracle.js)
- 金文 3,459 字，49 个字体分片。[字形分片](https://github.com/InkStain258/glyph-atlas/tree/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/fonts) · [题记数据](https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/data/meta/bronze.js)
- 小篆 10,591 字，47 个字体分片。[字形分片](https://github.com/InkStain258/glyph-atlas/tree/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/fonts) · [题记数据](https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/data/meta/seal.js)
- 隶书 5,679 字，64 个字体分片。[字形分片](https://github.com/InkStain258/glyph-atlas/tree/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/fonts) · [题记数据](https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/data/meta/clerical.js)
