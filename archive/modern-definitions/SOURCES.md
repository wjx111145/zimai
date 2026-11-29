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
