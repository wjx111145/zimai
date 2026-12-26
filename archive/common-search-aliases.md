# 一级规范字的简繁检索对应

此层只为单字检索提供指向实际档案字头的入口，匹配卡显示例如「规范字 · 亿 → 億」，原字头、字形、释义及出处不变。不提供转换全文、异体猜测、字义合并，也不增加原创白话释义数。

## 数据与复算

- [教育部《通用规范汉字表》官方版](https://www.moe.gov.cn/jyb_xwfb/moe_2082/siju/yywzxxgls/ztzl_yywzgfbz/201306/t20130601_186002.html)；[附表说明](https://www.moe.gov.cn/jyb_xwfb/s271/202009/t20200915_488073.html)。所下载官方 ZIP SHA256：45e2f58fc19260a0f578de3ff5e273c4d4e6b4bcdd9a1580059e191ab3c9bee3。PDF 137 页为图像扫描版，未逐字 OCR，不声称逐行核对 PDF。
- 一级字表两个编号转录逐字核对一致，附表转录见 [lqfeng/ChineseCharacters](https://github.com/lqfeng/ChineseCharacters/tree/6f6538e0ecc780c3e73d1c12ca3c7ba91fee82e1)，原仓库 Apache 2.0（[许可](https://github.com/lqfeng/ChineseCharacters/blob/6f6538e0ecc780c3e73d1c12ca3c7ba91fee82e1/LICENSE)；项目现有 Apache 2.0 文本见 [随附许可](definitions/LICENSE-APACHE-2.0.txt)）。输入文件与校验值见 [基线报告](../tools/common-baseline.md)。
- 独立复核采用 [Unicode 17.0.0 Unihan](https://www.unicode.org/Public/17.0.0/ucd/Unihan.zip) 内 Unihan_Variants.txt（SHA256 3f23cd71872633f3350875d25bd388e83b60fa71807634c9a600ec26f38a68ab），要求正反方向 kTraditionalVariant/kSimplifiedVariant 都只有唯一对应项且吻合规范附表转录。[Unicode 许可](UNICODE-LICENSE.txt)。只保留独立的字形对应事实，不分发上游原表或其编排。
- 同时要求：一级字、未有精确简体字头、无多义/保留原义标记、无既有精选别名/关系冲突、目标是有释义的实际档案字头。后续出现原简体字头或精选关系时，运行时跳过旧检索别名。多字/带标点/读音检索不启用此规则。

将基线的 a.txt、b.txt、mapping.txt 和 Unicode 的 Unihan_Variants.txt 放在同一外部目录，然后：

```sh
node tools/prepare-common-aliases.cjs SOURCE_DIRECTORY
node tools/prepare-common-aliases.cjs SOURCE_DIRECTORY --check
node tools/test-common-aliases.cjs
```

本批在 0bea832（2026-12-25 已合并）上生成 633 组（624 有现代释义、9 有独立古义释读）；以 3500 一级字为分母，直接可达的释义数据从 1854 到 2487（52.97% → 71.06%）。这是实际本地检索与归档数据验证，不等于新写的 633 条释义或上线数字；既有手动繁体映射潜在覆盖 2686 不变。

## 2026-12-26 第二次独立审读

Unicode 的 [UAX #38 3.7.1](https://www.unicode.org/reports/tr38/tr38-39.html#SCTC) 说明自指形式同时可能用于繁体，是否转换取决于语境。检索不是全文字词转换，本轮仍保留首轮 633 个严格单一对应，只另行加入人工审读的 125 个自指字：要求规范附表单一对应且无保留原义标记、Unihan 的正向仅有自身与唯一对应繁体、逆向仅有该规范字、原精确字头不存在、无既有精选别名/关系冲突、有可加载释义的实际归档目标。仍明确显示所查规范字和对应繁体，不合并义项。

独立审读使用既有 [康熙转录 MIT 固定版本](https://github.com/samsonhoi/kangxi-dictionary/tree/40f3e0d1b543c8d51af25a62f89c8108e8bf55fb)，kx_full.xlsx 的 SHA256 为 046e656c77a832f718da8e2db0759ca31cb7cb3a4b4407eb960f9f3841660420（与项目原导入文件一致）。逐一查看 147 个满足自指双向结构的规范字，未见该字头独立释义的候选仍需标准与字形冲突条件；有直接康熙字头者仅纳入明确同字/古文/俗字/省文关系且无独立不同义或异读的双礼迁麦乱画庙毡晒笔恋斋递梦衅盖断蛮属献碍辞粮。仅、扑、优、庄、灯、块、声、芦、还、园、体、佣、犹、怀、构、怜、适、胆、蚕、烛、腊、霉有独立古义、读音、额外联系或尚未厘清，暂不自动加入；多个非自身繁体或多个逆向规范字仍不纳入。审核名单固定在生成器中，不以自动去除所有自指替代逐字审读。

本分支基于 57d964b（2026-12-26 已合并），新增 125 个检索入口（124 现代、1 独立古义），合计 758 个。实际本地核对与复算：直接可达释义 2494 → 2619/3500（71.26% → 74.83%），不增加原创白话释义字数。另有本日独立古义释读分支，合并后其新增字数须另外复算。
