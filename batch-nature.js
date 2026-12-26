window.ANCIENT_BATCH.push(
  {
    id: 'river',
    witnesses: ['river-oracle', 'river-bronze'],
    title: '川',
    pinyin: 'chuān',
    shortGloss: '河流。',
    shape: '早期字形画出水流经过河道的样子，后来中间表示水流的笔画逐渐简成一线。',
    shapeMarks: { glyph: 'river-oracle', ratio: 0.5223, boxes: [
      { label: '中间的水线', x: 34, y: 7, w: 30, h: 91 },
      { label: '右侧长线', x: 64, y: 1, w: 35, h: 42 }
    ] },
    aliases: ['chuan', 'chuān', '河流', '河川', '川上', '巛'],
    parts: ['川'],
    example: { text: '子在川上曰', description: '「川」指河，「在川上」就是在河边。', citation: '《论语·子罕》「子在川上曰」章', url: 'https://zh.wikisource.org/zh/論語/子罕第九' }
  },
  {
    id: 'fire',
    witnesses: ['fire-oracle', 'fire-seal'],
    title: '火',
    pinyin: 'huǒ',
    shortGloss: '火焰。古代也用作星名。',
    shape: '甲骨文中间像火苗向上，两边常有短笔。底部多呈弧形，与早期「山」字相近，要结合文辞辨认。',
    shapeMarks: { glyph: 'fire-oracle', ratio: 1.1568, boxes: [
      { label: '中间的火苗', x: 40, y: 16, w: 32, h: 56 },
      { label: '左侧短笔', x: 17, y: 10, w: 13, h: 32 }
    ] },
    aliases: ['huo', 'huǒ', '火焰', '火灾', '火災', '心宿二', '灬'],
    parts: ['火', '灬'],
    example: { text: '火不延', description: '「延」指延续，「火不延」意为火灾不会持续。', citation: '《甲骨文合集》30774', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%81%AB' }
  }
);

// Curated 木、禾 lessons retain the existing routes.
window.ANCIENT_ENTRIES.push(
{
  "id": "tree",
  "title": "木",
  "pinyin": "mù",
  "shortGloss": "树木，也指木材。",
  "summary": "早期字形像一株树，竖立的树干连接上方的枝和下方的根。",
  "meanings": [
    {
      "id": "original",
      "type": "original",
      "label": "本义",
      "gloss": "树木，也指木材。",
      "sourceId": "cuhk-tree",
      "frame": 0
    },
    {
      "id": "attested-usage",
      "type": "usage",
      "label": "卜辞用例",
      "gloss": "埶是栽种的意思，埶木即种树。",
      "sourceId": "cuhk-tree",
      "frame": 4,
      "highlight": "埶木",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "埶木",
      "citation": "《甲骨文合集》5749",
      "sourceId": "cuhk-tree",
      "frame": 4,
      "highlight": "埶木"
    }
  ],
  "aliases": [
    "木",
    "mu",
    "mù",
    "树",
    "樹",
    "树木",
    "树根",
    "木材",
    "种树",
    "埶木"
  ],
  "parts": [
    "木"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "witnesses": [
    "tree-oracle",
    "tree-bronze",
    "tree-seal",
    "tree-clerical"
  ],
  "materialIds": [
    "0428",
    "32_E92A",
    "27_6728",
    "92_E66C",
    "商代晚期 · 木父丁爵 · 集成8477",
    "說文 · 木部",
    "西汉 · 老子甲84",
    "《甲骨文合集》5749"
  ],
  "frames": [
    {
      "id": "glyph-tree-oracle",
      "title": "一株树的形状",
      "phase": "构形",
      "description": "早期字形像一株树，竖立的树干连接上方的枝和下方的根。",
      "glyph": "tree-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "tree-oracle",
        "ratio": 1.75,
        "boxes": [
          {
            "label": "树枝",
            "x": 15,
            "y": 8,
            "w": 70,
            "h": 36
          },
          {
            "label": "树根",
            "x": 19,
            "y": 54,
            "w": 62,
            "h": 30
          }
        ]
      },
      "evidence": "JGW 0428",
      "sourceIds": [
        "cuhk-tree",
        "oracle-tree"
      ]
    },
    {
      "id": "glyph-tree-bronze",
      "title": "金文里的木",
      "phase": "字形",
      "description": "中央直画连起上下枝根。",
      "glyph": "tree-bronze",
      "visual": "character",
      "compareWith": "tree-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 木父丁爵 · 集成8477",
      "sourceIds": [
        "bronze-tree",
        "cuhk-tree"
      ]
    },
    {
      "id": "glyph-tree-seal",
      "title": "小篆里的木",
      "phase": "字形",
      "description": "小篆字形保持以竖画为主干的结构，上部枝条与下部根形相接。",
      "glyph": "tree-seal",
      "visual": "character",
      "compareWith": "tree-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文 · 木部",
      "sourceIds": [
        "seal-tree",
        "cuhk-tree"
      ]
    },
    {
      "id": "glyph-tree-clerical",
      "title": "隶书里的木",
      "phase": "字形",
      "description": "帛书上的笔势转向横向舒展，可对照小篆的写法。",
      "glyph": "tree-clerical",
      "visual": "character",
      "compareWith": "tree-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西汉 · 老子甲84",
      "sourceIds": [
        "clerical-tree",
        "cuhk-tree"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "古文字用例",
      "phase": "字义",
      "description": "埶是栽种的意思，埶木即种树。",
      "visual": "text",
      "display": "埶木",
      "highlightChar": "木",
      "evidence": "《甲骨文合集》5749",
      "citations": [
        {
          "label": "《甲骨文合集》5749",
          "sourceId": "cuhk-tree"
        }
      ],
      "sourceIds": [
        "cuhk-tree"
      ]
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-tree",
      "label": "香港中文大学《汉语多功能字库》· 木",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E6%9C%A8",
      "note": "形义解说与古文字用例。"
    },
    {
      "id": "oracle-tree",
      "label": "JGW 原始摹本 · 木",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0428.svg",
      "note": "原始数据集归字，CC BY 4.0。"
    },
    {
      "id": "bronze-tree",
      "label": "金文字形记录 · 木",
      "url": "https://www.zdic.net/hans/%E6%9C%A8/jinwen",
      "note": "字形编号 32_E92A，CC0 1.0。"
    },
    {
      "id": "seal-tree",
      "label": "小篆字形记录 · 木",
      "url": "https://www.zdic.net/hans/%E6%9C%A8/xiaozhuan",
      "note": "字形编号 27_6728，CC0 1.0。"
    },
    {
      "id": "clerical-tree",
      "label": "隶书字形记录 · 木",
      "url": "https://www.zdic.net/hans/%E6%9C%A8/lishu",
      "note": "字形编号 92_E66C，CC0 1.0。"
    }
  ]
},
{
  "id": "grain",
  "title": "禾",
  "pinyin": "hé",
  "shortGloss": "谷子，也可泛指谷物。",
  "summary": "古文字画出整株禾，上部呈禾穗与叶形，下部见茎根。",
  "meanings": [
    {
      "id": "original",
      "type": "original",
      "label": "本义",
      "gloss": "谷子，也可泛指谷物。",
      "sourceId": "cuhk-grain",
      "frame": 0
    },
    {
      "id": "attested-usage",
      "type": "usage",
      "label": "卜辞用例",
      "gloss": "卜辞占问当年能否获得谷物收成。",
      "sourceId": "example-source-grain",
      "frame": 4,
      "highlight": "今岁受禾",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "今岁受禾",
      "citation": "《甲骨文合集》28232",
      "sourceId": "example-source-grain",
      "frame": 4,
      "highlight": "今岁受禾"
    }
  ],
  "aliases": [
    "禾",
    "he",
    "hé",
    "谷物",
    "谷子",
    "穀物",
    "禾穗",
    "粟",
    "受禾"
  ],
  "parts": [
    "禾"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "witnesses": [
    "grain-oracle",
    "grain-bronze",
    "grain-seal",
    "grain-clerical"
  ],
  "materialIds": [
    "0536",
    "31_EA60",
    "27_79BE",
    "92_EFC1",
    "西周晚期 · 三年師兌簋 · 集成4318",
    "說文 · 禾部",
    "西汉 · 縱橫家書6",
    "《甲骨文合集》28232"
  ],
  "frames": [
    {
      "id": "glyph-grain-oracle",
      "title": "一株成熟的禾",
      "phase": "构形",
      "description": "古文字画出整株禾，上部呈禾穗与叶形，下部见茎根。",
      "glyph": "grain-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "grain-oracle",
        "ratio": 1.565217391304348,
        "boxes": [
          {
            "label": "禾穗",
            "x": 12,
            "y": 9,
            "w": 42,
            "h": 43
          },
          {
            "label": "茎根",
            "x": 23,
            "y": 44,
            "w": 56,
            "h": 46
          }
        ]
      },
      "evidence": "JGW 0536",
      "sourceIds": [
        "cuhk-grain",
        "oracle-grain"
      ]
    },
    {
      "id": "glyph-grain-bronze",
      "title": "金文里的禾",
      "phase": "字形",
      "description": "金文字例保留整株植物的形状，可与甲骨文的穗、茎对照。",
      "glyph": "grain-bronze",
      "visual": "character",
      "compareWith": "grain-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周晚期 · 三年師兌簋 · 集成4318",
      "sourceIds": [
        "bronze-grain",
        "cuhk-grain"
      ]
    },
    {
      "id": "glyph-grain-seal",
      "title": "小篆里的禾",
      "phase": "字形",
      "description": "小篆字例延续禾的整体结构，观察上端穗形及下部茎画。",
      "glyph": "grain-seal",
      "visual": "character",
      "compareWith": "grain-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文 · 禾部",
      "sourceIds": [
        "seal-grain",
        "cuhk-grain"
      ]
    },
    {
      "id": "glyph-grain-clerical",
      "title": "隶书里的禾",
      "phase": "字形",
      "description": "西汉帛书以较舒展的笔势书写禾字。",
      "glyph": "grain-clerical",
      "visual": "character",
      "compareWith": "grain-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西汉 · 縱橫家書6",
      "sourceIds": [
        "clerical-grain",
        "cuhk-grain"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "古文字用例",
      "phase": "字义",
      "description": "卜辞占问当年能否获得谷物收成。",
      "visual": "text",
      "display": "今岁受禾",
      "highlightChar": "禾",
      "evidence": "《甲骨文合集》28232",
      "citations": [
        {
          "label": "《甲骨文合集》28232",
          "sourceId": "example-source-grain"
        }
      ],
      "sourceIds": [
        "example-source-grain"
      ]
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-grain",
      "label": "香港中文大学《汉语多功能字库》· 禾",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%A6%BE",
      "note": "形义解说与古文字用例。"
    },
    {
      "id": "oracle-grain",
      "label": "JGW 原始摹本 · 禾",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0536.svg",
      "note": "原始数据集归字，CC BY 4.0。"
    },
    {
      "id": "bronze-grain",
      "label": "金文字形记录 · 禾",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=31.EA60",
      "note": "字形编号 31_EA60，CC0 1.0。"
    },
    {
      "id": "seal-grain",
      "label": "小篆字形记录 · 禾",
      "url": "https://www.zdic.net/hans/%E7%A6%BE/xiaozhuan",
      "note": "字形编号 27_79BE，CC0 1.0。"
    },
    {
      "id": "clerical-grain",
      "label": "隶书字形记录 · 禾",
      "url": "https://www.zdic.net/hans/%E7%A6%BE/lishu",
      "note": "字形编号 92_EFC1，CC0 1.0。"
    },
    {
      "id": "example-source-grain",
      "label": "邓飞：《一组甲骨卜辞语料中“翌”之意义推论》",
      "url": "https://wxs.swu.edu.cn/info/1024/1413.htm",
      "note": "引录《甲骨文合集》28232。"
    }
  ]
}
);

// Curated 山、雨 lessons retain original chapter IDs and source examples.
window.ANCIENT_ENTRIES.push(
{
  "id": "mountain",
  "title": "山",
  "pinyin": "shān",
  "shortGloss": "山峰、山岭。",
  "summary": "甲骨文画出几座相连的山峰，底部多较平。金文中的两侧山峰有时已不那么明显。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "山峰、山岭。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王陟山",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「陟山」指登上山冈。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "山",
    "shān",
    "shan",
    "山峰",
    "山岭",
    "山嶽",
    "山岳",
    "陟山"
  ],
  "parts": [
    "山"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》20271",
    "《甲骨文合集》7860",
    "西周早期 · 山簋 · 集成3032",
    "《说文解字》 · 山部",
    "西漢 · 老子甲後336"
  ],
  "witnesses": [
    "mountain-oracle",
    "mountain-bronze",
    "mountain-seal",
    "mountain-clerical"
  ],
  "frames": [
    {
      "id": "glyph-mountain-oracle",
      "title": "甲骨文里的「山」",
      "phase": "构形",
      "description": "甲骨文画出几座相连的山峰，底部多较平。金文中的两侧山峰有时已不那么明显。",
      "glyph": "mountain-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "mountain-oracle",
        "ratio": 1.0837,
        "boxes": [
          {
            "label": "中间的山峰",
            "x": 23,
            "y": 17,
            "w": 47,
            "h": 56
          },
          {
            "label": "相连的山脚",
            "x": 2,
            "y": 80,
            "w": 96,
            "h": 18
          }
        ]
      },
      "evidence": "《甲骨文合集》7860",
      "sourceIds": [
        "artifact-mountain-oracle",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-mountain-bronze",
      "title": "金文里的「山」",
      "phase": "字形",
      "description": "观察西周山簋上山形的轮廓，与甲骨文相连的山峰对照。",
      "glyph": "mountain-bronze",
      "visual": "character",
      "compareWith": "mountain-oracle",
      "compareCaption": "甲骨文与金文字形对照",
      "evidence": "西周早期 · 山簋 · 集成3032",
      "sourceIds": [
        "artifact-mountain-bronze",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-mountain-seal",
      "title": "小篆里的「山」",
      "phase": "字形",
      "description": "《说文》山部的篆形仍可见排列的山峰。",
      "glyph": "mountain-seal",
      "visual": "character",
      "compareWith": "mountain-bronze",
      "compareCaption": "金文与小篆字形对照",
      "evidence": "《说文解字》 · 山部",
      "sourceIds": [
        "artifact-mountain-seal",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-mountain-clerical",
      "title": "隶书里的「山」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本中的山字，可见书写笔画与小篆的不同。",
      "glyph": "mountain-clerical",
      "visual": "character",
      "compareWith": "mountain-seal",
      "compareCaption": "小篆与隶书字形对照",
      "evidence": "西漢 · 老子甲後336",
      "sourceIds": [
        "artifact-mountain-clerical",
        "form-and-meaning"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「山」",
      "phase": "字义",
      "description": "「陟山」指登上山冈。",
      "display": "王陟山",
      "visual": "text",
      "highlightChar": "山",
      "evidence": "《甲骨文合集》20271",
      "citations": [
        {
          "label": "《甲骨文合集》20271",
          "sourceId": "ancient-example"
        }
      ],
      "sourceIds": [
        "ancient-example"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "王陟山",
      "citation": "《甲骨文合集》20271",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王陟山"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 山",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B1%B1",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》20271",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B1%B1",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-mountain-oracle",
      "label": "《甲骨文合集》7860",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=43.E51F",
      "note": "中研院小學堂字形资料 · 佚67 賓組，《甲骨文合集》7860，字形 43.E51F"
    },
    {
      "id": "artifact-mountain-seal",
      "label": "《说文解字》 · 山部",
      "url": "https://www.zdic.net/hans/%E5%B1%B1/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 山部，字形 27.5C71"
    },
    {
      "id": "artifact-mountain-bronze",
      "label": "西周早期 · 山簋 · 集成3032",
      "url": "https://www.zdic.net/hans/%E5%B1%B1/jinwen",
      "note": "汉典字形资料 · 西周早期 · 山簋 · 集成3032 · 字形 33_E72F；識印固定版本字体轮廓（bronze-8.woff2，slot 0）"
    },
    {
      "id": "artifact-mountain-clerical",
      "label": "西漢 · 老子甲後336",
      "url": "https://www.zdic.net/hans/%E5%B1%B1/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後336 · 字形 93_E540；識印固定版本字体轮廓（clerical-11.woff2，slot 1）"
    }
  ]
},
{
  "id": "rain",
  "title": "雨",
  "pinyin": "yǔ · yù",
  "shortGloss": "雨水。作动词时指下雨。",
  "summary": "不少甲骨字例在上面画一条横线表示天空，下方用短笔画下落的雨滴。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "雨水。作动词时指下雨。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "今日雨",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「雨」在「今日雨」里作动词，意思是今天下雨。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "雨",
    "yǔ · yù",
    "yu",
    "yǔ",
    "yù",
    "雨滴",
    "雨水",
    "下雨",
    "今日雨"
  ],
  "parts": [
    "雨"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》9757",
    "《甲骨文合集》14542",
    "商代晚期 · 子雨己鼎 · 集成1717",
    "《说文解字》 · 雨部",
    "西漢 · 老子甲138"
  ],
  "witnesses": [
    "rain-oracle",
    "rain-bronze",
    "rain-seal",
    "rain-clerical"
  ],
  "frames": [
    {
      "id": "glyph-rain-oracle",
      "title": "甲骨文里的「雨」",
      "phase": "构形",
      "description": "不少甲骨字例在上面画一条横线表示天空，下方用短笔画下落的雨滴。",
      "glyph": "rain-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "rain-oracle",
        "ratio": 0.778,
        "boxes": [
          {
            "label": "天空横线",
            "x": 10,
            "y": 0,
            "w": 87,
            "h": 12
          },
          {
            "label": "下落的雨滴",
            "x": 1,
            "y": 50,
            "w": 98,
            "h": 49
          }
        ]
      },
      "evidence": "《甲骨文合集》14542",
      "sourceIds": [
        "artifact-rain-oracle",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-rain-bronze",
      "title": "金文里的「雨」",
      "phase": "字形",
      "description": "观察商代子雨己鼎上的雨形，上部与雨点的布局可与甲骨文对照。",
      "glyph": "rain-bronze",
      "visual": "character",
      "compareWith": "rain-oracle",
      "compareCaption": "甲骨文与金文字形对照",
      "evidence": "商代晚期 · 子雨己鼎 · 集成1717",
      "sourceIds": [
        "artifact-rain-bronze",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-rain-seal",
      "title": "小篆里的「雨」",
      "phase": "字形",
      "description": "《说文》雨部的篆形把表示天空、云与雨滴的笔画组合起来。",
      "glyph": "rain-seal",
      "visual": "character",
      "compareWith": "rain-bronze",
      "compareCaption": "金文与小篆字形对照",
      "evidence": "《说文解字》 · 雨部",
      "sourceIds": [
        "artifact-rain-seal",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-rain-clerical",
      "title": "隶书里的「雨」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本的雨字，用笔和小篆不同，可以比较外部轮廓及内部短笔。",
      "glyph": "rain-clerical",
      "visual": "character",
      "compareWith": "rain-seal",
      "compareCaption": "小篆与隶书字形对照",
      "evidence": "西漢 · 老子甲138",
      "sourceIds": [
        "artifact-rain-clerical",
        "form-and-meaning"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「雨」",
      "phase": "字义",
      "description": "「雨」在「今日雨」里作动词，意思是今天下雨。",
      "display": "今日雨",
      "visual": "text",
      "highlightChar": "雨",
      "evidence": "《甲骨文合集》9757",
      "citations": [
        {
          "label": "《甲骨文合集》9757",
          "sourceId": "ancient-example"
        }
      ],
      "sourceIds": [
        "ancient-example"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "今日雨",
      "citation": "《甲骨文合集》9757",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "今日雨"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 雨",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%9B%A8",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》9757",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%9B%A8",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-rain-oracle",
      "label": "《甲骨文合集》14542",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=43.EA49",
      "note": "中研院小學堂字形资料 · 乙7285，《甲骨文合集》14542，字形 43.EA49"
    },
    {
      "id": "artifact-rain-seal",
      "label": "《说文解字》 · 雨部",
      "url": "https://www.zdic.net/hans/%E9%9B%A8/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 雨部，字形 27.96E8"
    },
    {
      "id": "artifact-rain-bronze",
      "label": "商代晚期 · 子雨己鼎 · 集成1717",
      "url": "https://www.zdic.net/hans/%E9%9B%A8/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 子雨己鼎 · 集成1717 · 字形 33_ED61；識印固定版本字体轮廓（bronze-12.woff2，slot 0）"
    },
    {
      "id": "artifact-rain-clerical",
      "label": "西漢 · 老子甲138",
      "url": "https://www.zdic.net/hans/%E9%9B%A8/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲138 · 字形 93_F2A1；識印固定版本字体轮廓（clerical-16.woff2，slot 0）"
    }
  ]
}
);
