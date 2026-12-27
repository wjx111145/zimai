# 今释来源

中華民國教育部（Ministry of Education, R.O.C.）。《重編國語辭典修訂本》（版本編號：2015_20260929）。[辞典网站](https://dict.revised.moe.edu.tw/) · [该版文字资料库](https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_reviseddict_download.html)

资料采用创用 CC 姓名标示－禁止改作 3.0 台湾版。[授权条款](https://creativecommons.org/licenses/by-nd/3.0/tw/legalcode) · [原版公眾授權使用說明](MOE-usage.pdf)

编入字脉档案的原字头，保留所选辞典条目的完整资料列和釋義栏。页面显示该栏原文和数据中对应的读音，保留原繁体、义项次序及书证。整栏只指向其他字头、词条或读音的记录，以及含有无法在网页准确显示的私用区字形的记录，暂不编入。辞典正文兼收古今词义，有同一个字的不同读音时分条显示。

㐭、㐁和㚕为字脉自行撰写的释文。㐭的字音、仓房义和「㐭／廩」的字形关系依据王初庆研订的教育部《異體字字典》㐭条，并参校《重編國語辭典修訂本》廩条及《說文解字》㐭条。[《異體字字典》㐭条](https://dict.variants.moe.edu.tw/dictView.jsp?ID=57796) · [《重編國語辭典修訂本》廩条](https://dict.revised.moe.edu.tw/dictView.jsp?ID=3658&la=0&powerMode=0) · [《說文解字》㐭条](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/searchShuowen.php?field=1&q=%E3%90%AD)

㐁的两个读音和各自所对应的词义参考《異體字字典》㐁条。㚕的含义和声符据《說文解字》，读音参照《異體字字典》㚕条。[《異體字字典》㐁条](https://dict.variants.moe.edu.tw/dictView.jsp?ID=78524) · [《異體字字典》㚕条](https://dict.variants.moe.edu.tw/dictView.jsp?ID=81970) · [《說文解字》㚕条](https://www.shuowen.org/view/6578)

## 重建

将上述文字资料库 ZIP 和原始授权说明 PDF 下载到本地。从项目目录执行以下命令，追加 `--check` 可核对现有文件。

```powershell
python tools/import-modern-definitions.py --source <辞典原始ZIP> --guide <原始授权说明PDF>
```

今释分片沿用字头档案索引里的分片编号。页面打开某个字头时读取其对应的释义文件。

输入文件 SHA-256 分别为 `65a24fff76d0fbfa078541f39761bb9f302bdf7ad6bb48be4ce1052d1b49f609`（`dict_revised_2015_20260929.zip`）和 `0854656a196d3f2583f1e931c3cb4f2d0d7821dacb2d6b80ee5fc9d0563b86b9`（`reviseddict_10312.pdf`）。

## 一级规范字的独立辞典入口

当单字在真实档案及精选字条没有精确入口、没有已核验简繁检索入口时，查字结果提供单独的「辞典释义」卡，阅读本辞典原文，不显示书体、摹本或古义动画。直接链接使用 `#/dictionary/<Unicode 十六进制>`，与 `#/entry/` 历史档案和精选阅读器分离。不参与部首、部件或书体筛选，不替换既有字头或原始释义；后续入库的真实字头、精选及检索别名优先。原辞典页面链接、版本、完整釋義、读音与许可随页展示。生成数据保留选录的完整 A–R 列，未翻译、删改词义或以辞典条目充当独立古义释读。

复用现有辞典源读取及互见/私用字形排除规则。原输入 ZIP 的 SHA256 与本页原版本完全相同；一级字表及规范附表采用 [覆盖基线的固定输入](../../tools/common-baseline.md)，Unihan_Variants.txt 来自 Unicode 17.0.0，SHA256 3f23cd71872633f3350875d25bd388e83b60fa71807634c9a600ec26f38a68ab。优先原词典精确字头，只有规范附表与 Unihan 正反唯一对应、无多义/原义保留且对应繁体未在历史档案中时，才提供单独繁体原文入口，并明确显示对应字。没有把多个繁体合并为一个古义。

外部输入目录准备既有基线 `a.txt/b.txt/mapping.txt`、上述 `Unihan_Variants.txt` 与固定原辞典 ZIP（命名 `dict.zip`）后：

```sh
python tools/build-dictionary-only.py SOURCE_DIRECTORY
python tools/build-dictionary-only.py SOURCE_DIRECTORY --check
node tools/test-dictionary-only.cjs
```

生成器与回归验收基线 main e83f940ffae8：新增独立辞典入口 613 个一级字（476 个原辞典精确字头、137 个单一对应繁体），703 条完整辞典原始列，分16个懒加载分片。原释义可查询覆盖 2668/3500，另加613个独立辞典入口，合计 3281/3500（93.74%），不改变历史档案覆盖、古义释读或动画数量。统计为本地真实检索卡及原文深链接测试通过的数据，不是公开上线数字。

### 明确单字辞典互见

在原辞典精确字头只给出单一「X」的異體字。或同「X」。时，另外核对该目标的实际辞典释义。仅在官方规范附表无冲突、无保留原义/多义标记，且 Unihan 17.0 去掉原查询字自指后只余一个传统对应、目标反向唯一对应查询字时，建立该独立辞典互见记录。原字头互见行及对应目标的完整原始释义列同时展示，各自链接辞典原字头；标题标为「辞典互见」，不当作历史档案的简繁归字、古义释读。目标必须有实际词性标明的单字释义，不使用只有「參見某词」的目标，不以复合词原文计入单字释义覆盖。已有真实档案、精选字头及核验检索别名优先，运行时保护不变。

与2026-12-27待审独立辞典入口及精选动画联审：原217个一级缺口中新增65个直接辞典互见入口，65个完整原互见行、78条完整目标释义原列，8懒加载分片；无新写古义，无改写辞典原文。保守排除开→幵、术→朮、园→圓（与现代规范映射冲突），历等多义、芦/汹等仅有组词指引及纯读音互见。原输入目录、哈希和同版辞典同上。运行：

```sh
python tools/build-dictionary-xref.py SOURCE_DIRECTORY
python tools/build-dictionary-xref.py SOURCE_DIRECTORY --check
node tools/test-dictionary-xref.cjs
```
