# 《國語辭典簡編本》现代用字独立入口

中華民國教育部（Ministry of Education, R.O.C.）。《國語辭典簡編本》（版本編號：2014_20260929），<https://dict.concised.moe.edu.tw/>。

- 固定版原始文字数据：[官方下载页](https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html)，[ZIP](https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/download/dict_concised_2014_20260929.zip)，SHA-256: `5bab99dac44ad7a6ccdcf481e770e8aca05ede7445c4cc25b8199e0e5df64cf2`。
- 原始工作簿 `dict_concised_2014_20260929.xlsx`，工作表「辭典匯出_1150929」。每个展示条目均保留原始15列、原字词号、全部该词目音读与释义。主释义仅将 Excel 的换行格式记号呈现为正常换行；「原始资料字段」提供完整原始值。
- [CC BY-ND 3.0 Taiwan](https://creativecommons.org/licenses/by-nd/3.0/tw/) 与[官方授权说明](https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/conciseddict_10312.pdf)，原完整 PDF 保留在 `MOE-usage.pdf`，SHA-256: `0bb35da2444915b3b747e57b0b5833698b54dc439edb0e3b2873bef74bb259b6`。
- 字头选择由 `tools/build-dictionary-learner.py` 逐字审阅，复核 Unicode 17.0 `Unihan_Variants.txt` 双向映射；保持现代查询头与来源繁体字词各自独立。发、历、汇、当、冲、纤、钟、须、获、恶、脏、签等在同一现代查询页列出不同繁体来源，不将其合并成历史字形或互相替换。原始 archive、精选、已存在辞典和互见入口优先。
- 源文本只收有独立义项的查询头；组内保留来源词目完整音读与互见原文。吩、茉、乓等单独只有复词提示的简编本条目不计入本批覆盖（乓另有异体字典独立拟声义，留单独核查）；卤等歧义精确档案头保留原状。部分字的常用义可读不意味着覆盖每一历史义项。
- 复现：解压源 ZIP 不需要更改文件，准备 `tools/common-baseline.md` 所列规范数据及 `Unihan_Variants.txt`，安装 Python openpyxl；运行 `python tools/build-dictionary-learner.py SOURCE_DIR NORMS_DIR --check`。实际渲染 `node tools/test-dictionary-learner.cjs`；真实双视口 `node tools/check-browser-dictionary-learner.cjs`。

2026-12-29：两轮共收93个实际可查询一级字，其中131个来源字词/音读行，第二轮追加41字（别、囱、挣、厘、竖、奖、涣、绣、酝、厢、虚、睁、脱、盗、焕、淀、窑、绷、锈、锐、税、筝、奥、谣、摇、蜕、颓、毁、遥、韵、墙、蕴、横、踪、凛、颜、潜、橱、篱、缰、鳄）。不将账/斌等只见单字互指或复词提示当独立义项；保留卤精确历史头及鹵/滷现代歧义待后续独立路线。
