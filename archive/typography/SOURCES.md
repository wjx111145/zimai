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

## 跨书体代表字形对照

每个字页只为档案中确有材料的书体建立阶段，按甲骨文、金文、小篆、隶书顺序呈现；这是有出处的字形对照，不是对某一件材料到下一件材料的连续造字过程的复原。

在原有 21,832 个字体代表字形（字头 × 书体）基础上，补入 12 个已有独立图档而未进入代表字体的阶段：健（小篆，中央研究院小學堂，`seal-27_5065`，CC0 1.0），以及兆、匡、币、氣、片、畑、番、紟、罔、肜、驪（甲骨文，JGW 数据集归字，CC BY 4.0）。图档直接取各字的原始归档材料，不另画或变形。

正常加载字体时，优先展示已在材料字形映射表中逐件核对且唯一的默认字体字形，并链接该件材料的出处；同一件材料若有独立原图，则使用原图。未核对默认字体材料的 JGW 字形优先使用数据集独立图档，题记显示原始编号，保留数据集归字的性质；无独立图档时可采用已核对的 OpenType 异体字形，但题记与出处须同时切换到对应材料。仍无法将字体默认字形与本站具体材料逐件对应的字形，保留識印原始默认字体、题记及固定版本元数据链接，不宣称已经匹配本站某件材料。

合计覆盖 11,885 个字头、21,844 个阶段，其中 6,098 个字头有至少两种书体。字体或材料图档加载失败时，仍保留书体和出处，优先显示该书体现有独立图档；没有可用原图的阶段显示图形不可用，不以系统现代字体冒充历史字形。该统计基于现有档案及字体加载正常的情形，不代表所有已知古文字材料，也不推断未归字或缺少材料的书体。

完整档案对照选取及出处校验：`node tools/test-crossforms-data.cjs`，包括 12 个补入图档的原始 Git blob 校验、所有阶段与档案材料的书体及来源对应、字体失败时的降级规则。浏览器实际字体加载另行测试。
