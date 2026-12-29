# 字脉（Zimai）

古汉字、字形流变与文例的交互字库。

**在线访问**：<https://wjx111145.github.io/zimai/>

## 项目简介

字脉是一个零构建依赖的纯前端古汉字检索与展陈站点，支持按字头、读音、部首、文例或材料编号查找古汉字，拖动时间轴观察不同时期的字形流变，并结合早期用例与历代字书释文理解本义与异体关系。

## 数据规模与权威来源

截至当前随站发布的快照（详见 [archive/README.md](archive/README.md)）：

- **字头与字形档案**：收录 **11,885** 个字头、**46,019** 条有字头字形记录
  - 甲骨文 12,392 条 · 金文 10,665 条 · 小篆 10,610 条 · 隶书 12,352 条
- **独立矢量与摹本**：随站附带 **1,203** 份逐字节校验的甲骨文原始折线 SVG（`Oracle Bone Glyphs v0.3`，DOI: `10.5281/zenodo.22467946`），以及汉典与中央研究院小學堂 CC0 摹本与历史书体字体分片。
- **字书与语言学标注**：
  - 部首与普通话读音：Unicode 17.0.0 Unihan（`kRSUnicode` / `kMandarin`）
  - 古字书释文：《说文解字》（Shuowen.org）与《康熙字典》（Samson Hoi 转录 + 同文书局页位索引）
  - 现代释义：《重編國語辭典修訂本》（按原字头与读音摘录，保留书证）
  - 古义白话释读：依据已收古字书原文独立整理，与现代辞典释义分开展示，保留逐条出处

## 主要功能

- **多维检索与分类浏览（`#/catalog`）**：支持按字头、拼音、部首、书体时期、文例与材料编号检索并分页浏览。
- **字形流变时间轴（`#/entry/<id>`）**：拖动时间轴观察甲骨文、金文、小篆、隶书各阶段的字形演变与异体对照。
- **本义意象与材料卡片**：针对精选词条与归档词条提供构形示意动画与原始著录信息，并保留每条材料的出处链接与授权说明。
- **来源审计与未归字保留（`#/sources` / `#/unidentified`）**：透明记录上游快照版本、校验值与未归字材料。

## 技术架构与目录结构

- **纯静态零构建前端**：HTML / CSS / 原生 JavaScript，无需打包工具即可通过任意静态托管（如 GitHub Pages）发布。
- **按需懒加载**：首屏仅加载核心视图与精选索引，进入字库、词条详情或查阅释义时再按分片（`archive/shards/*.js`、`archive/modern-definitions/*.js`、`archive/historical-glosses/*.js`）及字体分片（`archive/typography/*.woff2`）动态加载。
- **无障碍设计**：支持跳转正文链接、语义化地标与 ARIA 状态提示。

```text
.
├── index.html                  # 站点入口
├── app.js / motion.js          # 路由、交互逻辑与动效
├── styles.css / motion.css     # 基础排版与动效样式
├── entries.js / glyphs.js      # 精选词条与代表字形数据
├── batch-*.js / meaning-*.js   # 分类批次与本义示意场景
├── archive-*.js / archive.css  # 档案索引加载、释义渲染与视图模块
├── archive/                    # 11,885 字头分片数据、摹本、字体与授权说明
├── assets/                     # 展陈配图与精选矢量字形
└── tools/                      # Python / Node 数据导入与一致性校验脚本
```

## 本地运行与数据校验

使用任意静态文件服务器在仓库根目录启动后访问浏览器即可：

```bash
python -m http.server 8000
```

如需核对随站档案索引、分片与字形文件完整性，可参考 [archive/README.md](archive/README.md) 中的 `tools/import-archive.py --check` 说明。

## 开源许可说明

- 本站原创前端代码、样式与工具脚本采用 [MIT License](LICENSE)。
- 第三方字形摹本、矢量数据集、辞典释文、字体与 Unicode 数据各自沿用原始许可（CC0 1.0 / CC BY 4.0 / CC BY-SA 4.0 / CC BY-ND 3.0 台湾 / Apache 2.0 / MIT / Unicode License），具体归属与链接见 [archive/README.md](archive/README.md) 及站点内 `#/sources` 页面。
