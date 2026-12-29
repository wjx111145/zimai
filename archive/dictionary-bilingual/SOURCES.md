# CC-CEDICT 现代用字白话释读

CC-CEDICT，由 MDBG 出版并由社区贡献者维护，承续 Paul Andrew Denisowski 于 1997、1998 年的 CEDICT；数据源版本 1.0，导出时间 **2026-12-28T09:15:13Z**（原始头部记录 125680 行）。

- 官方项目：https://cc-cedict.org/wiki/start ；[官方下载页面](https://www.mdbg.net/chinese/dictionary?page=cc-cedict)，[ZIP](https://www.mdbg.net/chinese/export/cedict/cedict_1_0_ts_utf-8_mdbg.zip)。该官方下载会更新，以下固定哈希用于复现本批次。
- ZIP SHA-256 `9d2d076eacdb4e28a250b43e031ef04d664db3991c6a7edfae4eda4ad26743e4`；原文件 `cedict_ts.u8` SHA-256 `0c4bfe13d02e4f0583c56eb8abd196246ffc61a0cbde54a18ad47b813e4c17e8`。
- [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/)（CC BY-SA 4.0）。本目录的 CC-CEDICT 摘录、数据结构化与中文释读均按同一 CC BY-SA 4.0 授权；中文释读由字脉据相应英文义项独立整理，是对原资料的改编，并非原辞典中文原文。
- `source-extract.txt` 保留原版头部、选定的全部 30 个原始词条行（完整繁简字头、原拼音与全部英文释义；仅换行符由 CRLF 改为 LF），摘录 SHA-256 `18cc5019b237bd442ec856e10e2ef892267b57bed09eed80b82f1b81298375f1`，页面亦可逐项查阅。变体互见保留但不单独用于统计。着按原始简体字头精确提取，只列 zhāo、zháo、zhe、zhuó，不混入著作的 zhù 义。
- 逐字交叉对照 Unicode 17.0 Unihan `kDefinition`、现有教育部辞典资料及现代用字。15 个字为原先没有独立释义的实际查询头：乓、汹、卧、矾、账、净、叁、挎、咪、艳、凄、着、羡、碱、膨。其余单字只有组词提示或互见资料的候选，如玛、吩、茉、狰、斌，仍不计作独立释义。
- 与旧的历史字头、精选动画、原 CC BY-ND 辞典入口分层；例如历史卤及著不被重定向。此批为现代白话释读，不计入独立古义释读数。

复现：运行 `python tools/build-dictionary-bilingual.py path/to/cedict_1_0_ts_utf-8_mdbg.zip --check`。实际页面测试 `node tools/test-dictionary-bilingual.cjs`，实际双视口 `node tools/check-browser-dictionary-bilingual.cjs`。
