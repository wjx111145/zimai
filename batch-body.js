window.ANCIENT_BATCH.push(
  {
    id: "person",
    witnesses: ["person-oracle", "person-seal"],
    title: "人",
    pinyin: "rén",
    shortGloss: "人类的通称，也可指一个人。",
    shape: "早期字形取人的侧面，画出站立的人和下垂的手臂。",
    shapeMarks: { glyph: "person-oracle", ratio: 0.2108, boxes: [
      { label: "头部", x: 35, y: 0, w: 26, h: 20 },
      { label: "侧立身形", x: 27, y: 36, w: 73, h: 64 }
    ] },
    aliases: ["人", "亻", "ren", "rén", "人类", "侧身"],
    parts: ["人", "亻"],
    example: {
      text: "余一人",
      description: "「余一人」是商王的自称。",
      citation: "《甲骨文合集》20328",
      url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E4%BA%BA"
    }
  },
  {
    id: "large",
    witnesses: ["large-oracle", "large-seal"],
    title: "大",
    pinyin: "dà",
    shortGloss: "成年人。引申为大小的「大」。",
    shape: "古文字画出成人正面站立的样子，两臂分别垂在身侧。由成人比孩童年长、身量高，引申出「大」义。",
    shapeMarks: { glyph: "large-oracle", ratio: 0.4569, boxes: [
      { label: "两臂", x: 0, y: 24, w: 100, h: 29 },
      { label: "两腿", x: 17, y: 54, w: 71, h: 46 }
    ] },
    aliases: ["大", "da", "dà", "成人", "大小"],
    parts: ["大"],
    relations: [{
      label: "亣", type: "字书所记异体",
      note: "《说文解字》「大」条称它为古文，「亣」条称它为籀文。"
    }],
    meanings: [
      { id: "adult", type: "original", label: "本义", gloss: "成年人，与小孩相对。", frame: 0 },
      { id: "size", type: "extended", label: "引申义", gloss: "形容体量、范围等大。", examples: ["ancient-example"] }
    ],
    example: {
      text: "大鐘八聿",
      description: "「大」在「大鐘」里形容钟的体量。",
      citation: "郘钟铭文",
      url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%A7"
    }
  },
  {
    id: "hand",
    witnesses: ["hand-bronze", "hand-seal"],
    title: "手",
    pinyin: "shǒu",
    shortGloss: "手掌和手指。也可表示手持。",
    shape: "甲骨文多用画了三根手指的「又」形来表示手。金文「手」常画出五指和相连的手臂。",
    shapeMarks: { glyph: "hand-bronze", ratio: 1, boxes: [
      { label: "分叉的手指", x: 25, y: 3, w: 50, h: 64 },
      { label: "腕部", x: 35, y: 61, w: 16, h: 35 }
    ] },
    aliases: ["手", "扌", "又", "shou", "shǒu", "手掌", "手指"],
    parts: ["手", "扌"],
    example: {
      text: "耳、目、鼻、口、手、足六者",
      description: "「手」与耳、目、鼻、口和足并列，指身体的手部。",
      citation: "《郭店楚简·五行》简45",
      url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%89%8B"
    }
  },
  {
    id: "mouth",
    witnesses: ["mouth-oracle", "mouth-bronze"],
    title: "口",
    pinyin: "kǒu",
    shortGloss: "嘴。",
    shape: "早期字形用一圈线条勾出张开的嘴。甲骨卜辞里已有指口部的用例。",
    shapeMarks: { glyph: "mouth-oracle", ratio: 0.7274, boxes: [
      { label: "口形轮廓", x: 0, y: 58, w: 89, h: 42 }
    ] },
    aliases: ["口", "kou", "kǒu", "嘴", "嘴巴", "张口"],
    parts: ["口"],
    example: {
      text: "疾口",
      description: "「疾口」表示口部患病，「口」指人的嘴。",
      citation: "《甲骨文合集》13642",
      url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%A3"
    }
  },
  {
    id: "eye",
    witnesses: ["eye-oracle", "eye-seal"],
    title: "目",
    pinyin: "mù",
    shortGloss: "眼睛。也可表示观看、察看。",
    shape: "甲骨文和金文都保留了眼睛的轮廓。金文中已见把眼形竖起的写法，战国文字多沿用竖形。",
    shapeMarks: { glyph: "eye-oracle", ratio: 0.7742, boxes: [
      { label: "斜置的眼形", x: 0, y: 0, w: 100, h: 75 },
      { label: "中间弯笔", x: 50, y: 15, w: 17, h: 39 }
    ] },
    aliases: ["目", "mu", "mù", "眼", "眼睛", "眼目", "察看"],
    parts: ["目"],
    example: {
      text: "王其疒目",
      description: "「疒目」指眼睛有病，卜问的是商王的眼疾。",
      citation: "《甲骨文合集》165正",
      url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9B%AE"
    }
  },
  {
    id: "ear",
    witnesses: ["ear-oracle", "ear-seal"],
    title: "耳",
    pinyin: "ěr",
    shortGloss: "耳朵。古书中也借作句末语气词。",
    shape: "甲骨文和金文都用线条描出耳朵的形状。",
    shapeMarks: { glyph: "ear-oracle", ratio: 1, boxes: [
      { label: "耳廓", x: 24, y: 5, w: 50, h: 91 }
    ] },
    aliases: ["耳", "er", "ěr", "耳朵", "听觉"],
    parts: ["耳"],
    meanings: [
      { id: "ear", type: "original", label: "本义", gloss: "耳朵。卜辞以「疾耳」记耳朵有病。", frame: 0 },
      { id: "particle", type: "loan", label: "假借作语气词", gloss: "放在句末，可表示「罢了」。", examples: ["ancient-example"] }
    ],
    example: {
      text: "前言戲之耳",
      description: "「耳」在句末相当于「罢了」。孔子说先前的话只是开个玩笑。",
      citation: "《论语·阳货》「子之武城」章",
      url: "https://zh.wikisource.org/zh/論語/陽貨第十七"
    }
  },
  {
    id: "heart",
    witnesses: ["heart-oracle", "heart-seal"],
    title: "心",
    pinyin: "xīn",
    shortGloss: "心脏。也表示心思、想法。",
    shape: "甲骨、金文和篆文都取象于心脏。早期金文有的画出瓣膜，春秋以后下方的尾笔逐渐拉长。",
    shapeMarks: { glyph: "heart-oracle", ratio: 1, boxes: [
      { label: "心形外廓", x: 18, y: 4, w: 63, h: 92 },
      { label: "下端尖笔", x: 44, y: 74, w: 20, h: 22 }
    ] },
    aliases: ["心", "忄", "⺗", "xin", "xīn", "心脏", "心思"],
    parts: ["心", "忄", "⺗"],
    example: {
      text: "王有心征",
      description: "「有心」指有某种打算，「有心征」就是有意征伐。",
      citation: "《甲骨文合集》6928，按通用字释读",
      url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%BF%83"
    }
  },
  {
    id: "foot",
    witnesses: ["foot-bronze", "foot-seal"],
    title: "足",
    pinyin: "zú",
    shortGloss: "脚。也表示足够。",
    shape: "甲骨文字形下端的「止」像脚，上连腿部。西周金文有把上部简化成圆形的写法。",
    shapeMarks: { glyph: "foot-bronze", ratio: 1, boxes: [
      { label: "上部圆形", x: 25, y: 6, w: 47, h: 23 },
      { label: "下部止形", x: 27, y: 32, w: 47, h: 62 }
    ] },
    aliases: ["足", "止", "zu", "zú", "脚", "脚趾", "足够"],
    parts: ["足", "止"],
    example: {
      text: "則忠敬不足",
      description: "「不足」指不够。上文说君主不亲近大臣，大臣的忠心和恭敬便会不足。",
      citation: "《上海博物馆藏战国楚竹书（一）·缁衣》简11",
      url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B6%B3"
    }
  }
);
