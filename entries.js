window.ANCIENT_BATCH = [];
window.ANCIENT_ENTRIES = [
  {
    id: "mo",
    title: "莫",
    pinyin: "mò · mù",
    shortGloss: "太阳将落，天色将暗。",
    summary: "古人曾用「莫」表示日落。这个字后来也借作否定用语，日暮的意思逐渐由「暮」承担。",
    meanings: [
      { id: "dusk", type: "original", label: "本义", gloss: "太阳将落，天色将暗。作时间名词时也指傍晚。",
        sourceId: "shuowen-mo", frame: 1, examples: ["shuowen-dusk", "heji-29807"] },
      { id: "time-ending", type: "extended", label: "引申义", gloss: "时间将尽。",
        sourceId: "maoshi", frame: 5, highlight: "岁亦莫止", examples: ["caiwei-year"] },
      { id: "nobody", type: "loan", label: "假借义", gloss: "没有人。",
        sourceId: "maoshi", frame: 5, highlight: "莫知我哀", examples: ["caiwei-grief"] },
      { id: "tomb", type: "loan", label: "铭文借义", gloss: "散氏盘的定界铭文中，「莫」借作「墓」。",
        sourceId: "cuhk-mo", frame: 2, examples: ["san-pan"] }
    ],
    examples: [
      { id: "shuowen-dusk", text: "日且冥也", citation: "《说文解字》卷一茻部", sourceId: "shuowen-mo", frame: 3 },
      { id: "heji-29807", text: "其莫不冓雨", citation: "《甲骨文合集》29807", sourceId: "cuhk-mo", frame: 1 },
      { id: "caiwei-year", text: "岁亦莫止", citation: "《诗经·小雅·采薇》首章", sourceId: "maoshi", frame: 5, highlight: "岁亦莫止" },
      { id: "caiwei-grief", text: "莫知我哀", citation: "《诗经·小雅·采薇》末章", sourceId: "maoshi", frame: 5, highlight: "莫知我哀" },
      { id: "san-pan", text: "以西至于𨾊莫", citation: "散氏盘铭文，《殷周金文集成》10176", sourceId: "cuhk-mo", frame: 2 }
    ],
    aliases: ["莫", "暮", "𦶛", "mo", "mu", "mò", "mù", "日", "艹", "艸", "茻", "草", "大", "林", "日落", "采薇"],
    parts: ["日", "艹", "艸", "茻", "大"],
    periods: ["甲骨文", "金文", "小篆", "隶书"],
    witnesses: ["moOracle", "moBronzeAlt", "moBronze", "moSeal", "moClerical"],
    materialIds: ["29807", "甲骨文合集29807", "合集29807", "4057", "京津4057", "散氏盘", "散氏盤", "10176", "孙子123", "孫子123", "91.E588"],
    frames: [
      {
        id: "sunset",
        title: "落日入草木",
        phase: "构形",
        description: "一些甲骨字例把「日」放在草木之间，让人联想到天色渐暗的傍晚。",
        visual: "sunset",
        evidence: "构形示意据甲骨文的「日」和草木部件。",
        sourceIds: ["cuhk-mo", "shuowen-mo"]
      },
      {
        id: "oracle",
        title: "甲骨中的「莫」",
        phase: "字形",
        description: "摹本取自《京津》4057。《甲骨文合集》29807 的「其莫不冓雨」用「莫」表示傍晚。",
        glyph: "moOracle",
        visual: "character",
        annotation: "mo-components",
        evidence: "卜辞例证见《甲骨文合集》29807。",
        sourceIds: ["cuhk-mo"]
      },
      {
        id: "san-pan",
        title: "散氏盘上的「莫」",
        phase: "字形",
        description: "金文多见「日」在草木间的结构。散氏盘铭文里的这个「莫」借作「墓」，出现在一段记述地界的文字里。",
        glyph: "moBronze",
        visual: "character",
        evidence: "散氏盘，《殷周金文集成》10176。",
        sourceIds: ["cuhk-mo", "npm-san"]
      },
      {
        id: "seal",
        title: "小篆里仍有落日",
        phase: "字形",
        description: "《说文解字》把「莫」收在茻部，用「日且冥也」解释它，也就是太阳将落、天色将暗。",
        glyph: "moSeal",
        visual: "character",
        evidence: "《说文解字》卷一茻部。",
        sourceIds: ["shuowen-mo", "cuhk-mo"]
      },
      {
        id: "clerical",
        title: "汉简里的隶书",
        phase: "字形",
        description: "秦汉时期，「莫」的下部逐渐写得接近「大」。将这件西汉隶书字例和小篆并排看，可以观察下部笔画的变化。",
        glyph: "moClerical",
        visual: "character",
        compareWith: "moSeal",
        compareCaption: "对照下部笔画",
        compareFocus: "lower",
        evidence: "西汉《孙子》123，小学堂字形 91.E588。",
        sourceIds: ["sinica-lishu", "cuhk-mo"]
      },
      {
        id: "caiwei",
        title: "一首诗里的两个「莫」",
        phase: "字义",
        description: "《采薇》里，「岁亦莫止」指一年快要过完，「莫知我哀」指无人理解我的悲哀。后一句用了「莫」的借义。",
        visual: "text",
        display: "岁亦莫止\n莫知我哀",
        evidence: "《诗经·小雅·采薇》首章与末章。",
        citations: [{ label: "《诗经·小雅·采薇》首章", sourceId: "maoshi" }, { label: "《诗经·小雅·采薇》末章", sourceId: "maoshi" }],
        sourceIds: ["maoshi", "cuhk-mo"]
      }
    ],
    relations: [
      { id: "mu", label: "暮", type: "古今字", note: "表日暮时古作「莫」，后来加「日」分化出「暮」。", sourceId: "cuhk-mo" },
      { label: "𦶛", type: "篆形隶定", note: "港中大字库以此形记录《说文》茻部字头，关联到今字「莫」。", sourceId: "cuhk-mo" }
    ],
    sources: [
      { id: "cuhk-mo", label: "香港中文大学《汉语多功能字库》· 莫", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%8E%AB", note: "汇录甲骨、金文和小篆字形，注明铭辞及释义。" },
      { id: "npm-san", label: "台北故宫博物院 · 散盘", url: "https://digitalarchive.npm.gov.tw/Collection/Detail?dep=U&id=1462", note: "可查器物照片、完整铭文著录以及定界记事。" },
      { id: "shuowen-mo", label: "许慎《说文解字》卷一 · 莫", url: "https://www.shuowen.org/view/701", note: "茻部字条，可对读大徐本正文与段注。" },
      { id: "maoshi", label: "《毛诗正义》卷九 · 采薇", url: "https://zh.wikisource.org/zh/毛詩正義/卷九", note: "首章「莫」训晚，末章「莫」释作无人。" },
      { id: "sinica-lishu", label: "中央研究院《小学堂隶变资料库》", url: "https://xiaoxue.iis.sinica.edu.tw/lishu", note: "查「莫」可检索西汉《孙子》123 的隶书字形，字形编号 91.E588。" }
    ]
  },
  {
    id: "mu",
    title: "暮",
    pinyin: "mù",
    shortGloss: "日落时分，傍晚。",
    summary: "在「莫」下加一个「日」，形成「暮」，用来表示傍晚。这个意思也可引申到一季、一年或一生的末尾。",
    meanings: [
      { id: "dusk", type: "original", label: "本义", gloss: "日落时分，傍晚。",
        sourceId: "moe-mu", frame: 1, highlight: "暮投石壕村", examples: ["shihouli"] },
      { id: "ending", type: "extended", label: "引申义", gloss: "季节、年岁或人生的末尾。",
        sourceId: "moe-mu", frame: 1, highlight: "暮春、岁暮、暮年", examples: ["endings"] }
    ],
    examples: [
      { id: "shihouli", text: "暮投石壕村", citation: "杜甫《石壕吏》", sourceId: "shihouli", frame: 1, highlight: "暮投石壕村" },
      { id: "endings", text: "暮春、岁暮、暮年", citation: "参见《异体字字典》「暮」条", sourceId: "moe-mu", frame: 1, highlight: "暮春、岁暮、暮年" }
    ],
    aliases: ["暮", "莫", "mu", "mù", "日", "艹", "暮年", "暮春", "日落", "傍晚"],
    parts: ["莫", "日", "艹"],
    periods: ["传世字书", "楷书"],
    materialIds: ["A01819", "A01819-001"],
    frames: [
      {
        id: "added-sun",
        title: "在「莫」下面加一个「日」",
        phase: "构形",
        description: "「莫」借作否定用语后，人们在它的下方再加一个「日」，用「暮」来写日落的意思。",
        visual: "comparison",
        display: "莫 → 暮",
        addedPart: "日",
        evidence: "楷字对照据《异体字字典》「暮」条。",
        sourceIds: ["moe-mu", "cuhk-mu"]
      },
      {
        id: "dusk-and-ending",
        title: "从傍晚到暮年",
        phase: "字义",
        description: "「暮投石壕村」说的是傍晚投宿。「暮春」「暮年」把一天将尽的意思延伸到季节末尾或人的晚年。",
        visual: "text",
        display: "暮投石壕村\n暮春、岁暮、暮年",
        evidence: "诗句见杜甫《石壕吏》，引申义见《异体字字典》「暮」条。",
        citations: [{ label: "杜甫《石壕吏》", sourceId: "shihouli" }, { label: "释义参见《异体字字典》「暮」条", sourceId: "moe-mu" }],
        sourceIds: ["shihouli", "moe-mu"]
      }
    ],
    relations: [
      { id: "mo", label: "莫", type: "古文异体", note: "《异体字字典》在「日暮」义下把「莫」列为「暮」的古文异体。「莫」也另作字头。",
        sourceId: "moe-mu-mo", materialId: "A01819-001" }
    ],
    sources: [
      { id: "cuhk-mu", label: "香港中文大学《汉语多功能字库》· 暮", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9A%AE", note: "说明从「莫」分化出的过程及「暮」的引申义。" },
      { id: "moe-mu", label: "教育部《异体字字典》· 暮", url: "https://dict.variants.moe.edu.tw/dictView.jsp?ID=20114", note: "解释楷书构形，列出「莫」等相关异体。" },
      { id: "moe-mu-mo", label: "教育部《异体字字典》· 莫（暮）", url: "https://dict.variants.moe.edu.tw/dictView.jsp?ID=20115", note: "异体字号 A01819-001，收录「莫」表日暮的研订说明及文献依据。" },
      { id: "shihouli", label: "杜甫《石壕吏》", url: "https://zh.wikisource.org/zh/石壕吏", note: "「暮投石壕村」中的「暮」指傍晚。" }
    ]
  },
  {
    id: "dui",
    title: "𠂤",
    pinyin: "duī",
    shortGloss: "小土山。",
    summary: "《说文解字》解释「𠂤」是小土山。在一些甲骨卜辞和青铜器铭文中，这种写法还可读作「師」。",
    meanings: [
      { id: "mound", type: "dictionary", label: "字书义", gloss: "小土山。徐铉等校注记当时俗体作「堆」。",
        sourceId: "shuowen-dui", frame: 2, examples: ["shuowen-mound"] },
      { id: "army", type: "reading", label: "卜辞用例", gloss: "读作「師」，指军队。", sourceId: "cuhk-dui", frame: 0, examples: ["heji-5356"],
        searchMatch: { terms: ["師", "师"], label: "卜辞中读作「師」" } },
      { id: "capital", type: "reading", label: "铭文用例", gloss: "「京𠂤」读作「京師」，指国都。",
        sourceId: "cuhk-dui", frame: 1, examples: ["duoyou-ding"] }
    ],
    examples: [
      { id: "shuowen-mound", text: "小𨸏也", citation: "《说文解字》卷十四𠂤部", sourceId: "shuowen-dui", frame: 2 },
      { id: "heji-5356", text: "王宿𠂤", citation: "《甲骨文合集》5356", sourceId: "cuhk-dui", frame: 0 },
      { id: "duoyou-ding", text: "京𠂤", citation: "多友鼎铭文", sourceId: "cuhk-dui", frame: 1 }
    ],
    aliases: ["𠂤", "堆", "師", "师", "殿", "阜", "𨸏", "丿", "dui", "duī", "u+200a4", "200a4", "土山"],
    parts: ["丿", "𠂤"],
    periods: ["甲骨文", "金文", "小篆"],
    materialIds: ["24272", "甲骨文合集24272", "合集24272", "5356", "甲骨文合集5356", "合集5356", "子犯钟", "子犯鐘", "NA1010", "多友鼎"],
    frames: [
      {
        id: "oracle",
        title: "甲骨中的「𠂤」",
        phase: "释读",
        description: "摹本取自《甲骨文合集》24272。《甲骨文合集》5356 的「王宿𠂤」一句中，「𠂤」读作「師」，指军队。",
        glyph: "duiOracle",
        visual: "character",
        evidence: "甲骨文例证见《甲骨文合集》5356。",
        sourceIds: ["cuhk-dui"]
      },
      {
        id: "bronze",
        title: "金文中的「𠂤」",
        phase: "字形",
        description: "图中的字形见于子犯钟。另有多友鼎铭文用「𠂤」写「京師」的「師」，「京師」指国都。",
        glyph: "duiBronze",
        visual: "character",
        evidence: "金文例证见多友鼎铭文。",
        sourceIds: ["cuhk-dui"]
      },
      {
        id: "seal",
        title: "《说文》里的小土山",
        phase: "字义",
        description: "《说文》用「小𨸏也」解释它，意思是小土山。徐铉等人的校注说，当时俗体写作「堆」。",
        glyph: "duiSeal",
        visual: "character",
        evidence: "《说文解字》卷十四𠂤部及大徐本校注。",
        sourceIds: ["shuowen-dui"]
      }
    ],
    relations: [
      { label: "堆", type: "字书所记俗体", note: "徐铉等校注《说文》时，在小土山这个义项下记作「今俗作堆」。", sourceId: "shuowen-dui" },
      { label: "師", type: "出土材料释读", note: "在表示军队或「京師」的具体文例中可这样读。", sourceId: "cuhk-dui" },
      { label: "殿", type: "通假", note: "裘锡圭把《合集》10405正里的「庭𠂤」读为「庭殿」。", sourceId: "cuhk-dui", materialId: "10405正" }
    ],
    sources: [
      { id: "cuhk-dui", label: "香港中文大学《汉语多功能字库》· 甲骨部件「𠂤」", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%F0%A0%82%A4", note: "记录不同的甲骨字形及「師」「殿」等释读，列举卜辞和铭文。" },
      { id: "shuowen-dui", label: "许慎《说文解字》卷十四 · 𠂤", url: "https://www.shuowen.org/view/9567", note: "载许慎释义和徐铉等人关于「堆」的校注。" }
    ]
  },
  {
    id: "water",
    title: "水",
    pinyin: "shuǐ",
    shortGloss: "古字形像流水，两旁的短笔像水滴。",
    summary: "甲骨文用中间弯曲的长线画水流，用两旁的短笔画水滴。金文也保留了流水的形象。",
    meanings: [
      { id: "water", type: "original", label: "本义", gloss: "水。古文字形描画流水。", sourceId: "cuhk-water", frame: 0 },
      { id: "flood", type: "usage", label: "卜辞用例", gloss: "「大水」指水灾。",
        sourceId: "cuhk-water", frame: 3, highlight: "其㞢（有）大水", examples: ["heji-10150"] }
    ],
    examples: [
      { id: "heji-10150", text: "其㞢（有）大水", citation: "《甲骨文合集》10150", sourceId: "cuhk-water", frame: 3, highlight: "其㞢（有）大水" },
      { id: "tong-gui", text: "玄水", citation: "同簋铭文", sourceId: "cuhk-water", frame: 1 }
    ],
    aliases: ["水", "shui", "shuǐ", "流水", "水滴", "水灾", "大水", "玄水", "氵"],
    parts: ["水", "氵"],
    periods: ["甲骨文", "金文", "小篆"],
    witnesses: ["waterOracle", "waterBronze", "waterSeal"],
    materialIds: ["10150", "合集10150", "甲骨文合集10150", "22288", "合集22288", "乙8697", "4330", "沈子它簋", "同簋"],
    frames: [
      {
        id: "oracle",
        title: "中间是水流，两旁是水滴",
        phase: "构形",
        description: "图中是《合集》22288 的字形。中间两条弯曲的长线描画水流，两旁的短笔像水滴。不同字例的笔画数会有变化。",
        glyph: "waterOracle",
        visual: "character",
        shapeMarks: { glyph: "waterOracle", ratio: 0.6458, boxes: [
          { label: "水流", x: 29, y: 0, w: 55, h: 100 },
          { label: "水滴", x: 0, y: 25, w: 18, h: 25 }
        ] },
        evidence: "甲骨文构形释读见港中大字库「水」条。",
        sourceIds: ["cuhk-water"]
      },
      {
        id: "bronze",
        title: "金文中的流水形",
        phase: "字形",
        description: "图中是沈子它簋盖铭文里的字形。该铭文「水」可读作「乞」。另一件铜器同簋铭文中的「玄水」则指水名。",
        glyph: "waterBronze",
        visual: "character",
        evidence: "《殷周金文集成》4330。水名用例另见同簋。",
        sourceIds: ["shen-gui", "cuhk-water"]
      },
      {
        id: "seal",
        title: "《说文》用流水解释小篆",
        phase: "字形",
        description: "《说文》解释小篆字形时，从水流并行的形象出发。可以和甲骨文的中央水流、两旁短笔对照起来看。",
        glyph: "waterSeal",
        visual: "character",
        evidence: "许慎《说文解字》卷十一水部。",
        sourceIds: ["shuowen-water", "cuhk-water"]
      },
      {
        id: "flood",
        title: "卜辞中记录的「大水」",
        phase: "字义",
        description: "《甲骨文合集》10150 中的「㞢」释为「有」。「其㞢（有）大水」占问会不会发生水灾。",
        visual: "text",
        display: "其㞢（有）大水",
        evidence: "《甲骨文合集》10150。",
        citations: [{ label: "《甲骨文合集》10150", sourceId: "cuhk-water" }],
        sourceIds: ["cuhk-water"]
      }
    ],
    relations: [
      { label: "氵", type: "作部件时的写法", note: "「水」常以「氵」出现在合体字左侧，如「河」「海」。", sourceId: "cuhk-water" }
    ],
    sources: [
      { id: "cuhk-water", label: "香港中文大学《汉语多功能字库》· 水", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%B0%B4", note: "收录甲骨文、金文等字例，释读水灾卜辞与同簋铭文。" },
      { id: "shuowen-water", label: "许慎《说文解字》卷十一 · 水", url: "https://www.shuowen.org/view/6948", note: "收录水部小篆和许慎对并流水形的解释。" },
      { id: "shen-gui", label: "《释西周金文的“沈子”和〈逸周书·皇门〉的“沈人”》", url: "https://www.ctwx.tsinghua.edu.cn/__local/E/8A/9C/D6F82120298ED15DE4429681CF4_61CDD6B7_9C788.pdf?e=.pdf", note: "据《殷周金文集成》4330 录沈子它簋铭文。" }
    ]
  },
  {
    id: "qi",
    title: "其",
    pinyin: "qí · jī",
    shortGloss: "常作代词或语气词。古字形像簸箕。",
    summary: "「其」的早期字形像簸箕。甲骨卜辞中已用「其」表示推测等语气，后来另加「竹」写成「箕」。",
    meanings: [
      { id: "basket-form", type: "form", label: "构形取象", gloss: "早期字形像簸箕，是「箕」的初文。", sourceId: "cuhk-qi", frame: 0 },
      { id: "mood", type: "loan", label: "假借作语气词", gloss: "表示推测、期望等语气。",
        sourceId: "cuhk-qi", frame: 2, highlight: "今日其雨", examples: ["heji-00006", "boxi"] },
      { id: "pronoun", type: "loan", label: "假借作代词", gloss: "可指前文提到的人或物。", sourceId: "cuhk-qi", frame: 1, examples: ["zhongshan-hu"] }
    ],
    examples: [
      { id: "heji-00006", text: "今日其雨", citation: "《甲骨文合集》00006", sourceId: "cuhk-qi", frame: 2, highlight: "今日其雨" },
      { id: "boxi", text: "其雨其雨", citation: "《诗经·卫风·伯兮》", sourceId: "shijing-boxi", frame: 2, highlight: "其雨其雨" },
      { id: "zhongshan-hu", text: "天子不忘其有勋", citation: "中山王方壶铭文", sourceId: "zhongshan-hu", frame: 1 }
    ],
    aliases: ["其", "qi", "qí", "ji", "jī", "𠀠", "簸箕", "语气词", "代词", "其雨", "伯兮"],
    parts: ["其"],
    periods: ["甲骨文", "金文", "小篆"],
    witnesses: ["qiOracle", "qiBronze", "qiSeal"],
    materialIds: ["00006", "合集00006", "甲骨文合集00006", "1285", "合集1285", "乙3400", "260", "宗周钟", "㝬钟", "中山王壶", "中山王壺"],
    frames: [
      {
        id: "oracle",
        title: "早期字形像簸箕",
        phase: "构形",
        description: "《甲骨文合集》1285 的「其」像簸箕。《甲骨文合集》00006 有「今日其雨」一语，借「其」表示推测的语气。",
        glyph: "qiOracle",
        visual: "character",
        evidence: "「其」为「箕」初文的解释见港中大字库。",
        sourceIds: ["cuhk-qi", "cuhk-ji"]
      },
      {
        id: "bronze",
        title: "铭文用「其」指代前文",
        phase: "字义",
        description: "图中是宗周钟铭文的「其」。这件器物的铭文里用「其」表达祈愿，另一件器物中山王方壶则留有「其」作代词的例子。",
        glyph: "qiBronze",
        visual: "character",
        evidence: "宗周钟《集成》260。代词用例另见中山王方壶。",
        sourceIds: ["zongzhou-bell", "zhongshan-hu", "cuhk-qi"]
      },
      {
        id: "mood",
        title: "「今日其雨」中的语气词",
        phase: "字义",
        description: "《甲骨文合集》00006 的「今日其雨」占问当天会不会下雨。《诗经·卫风·伯兮》的「其雨其雨」表达对下雨的期待。",
        visual: "text",
        display: "今日其雨\n其雨其雨",
        evidence: "《甲骨文合集》00006 与《诗经·卫风·伯兮》。",
        citations: [{ label: "《甲骨文合集》00006", sourceId: "cuhk-qi" }, { label: "《诗经·卫风·伯兮》", sourceId: "shijing-boxi" }],
        sourceIds: ["cuhk-qi", "shijing-boxi"]
      },
      {
        id: "added-bamboo",
        title: "加上「竹」，写成「箕」",
        phase: "字形",
        description: "「其」用作虚词后，器物的意思后来用加了「竹」的「箕」来写。「竹」把新字形和竹编器具联系起来。",
        visual: "comparison",
        display: "其 → 箕",
        addedPart: "竹",
        evidence: "《说文解字》箕部及港中大字库「箕」条。",
        sourceIds: ["shuowen-ji", "cuhk-ji"]
      }
    ],
    relations: [
      { id: "ji", label: "箕", type: "分化字", note: "后加「竹」来表示簸箕，与用作虚词的「其」分开。", sourceId: "cuhk-ji" },
      { label: "𠀠", type: "古字写法", note: "《说文》把这个字形列为「箕」的古文。", sourceId: "cuhk-ji" }
    ],
    sources: [
      { id: "cuhk-qi", label: "香港中文大学《汉语多功能字库》· 其", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%85%B6", note: "说明早期簸箕形，列举甲骨卜辞和金文中的虚词用法。" },
      { id: "cuhk-ji", label: "香港中文大学《汉语多功能字库》· 箕", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%AE%95", note: "记载「其」和「箕」的写法关系。" },
      { id: "zongzhou-bell", label: "台北故宫博物院·宗周钟", url: "https://digitalarchive.npm.gov.tw/opendata/Pub/Detail/1464?dep=U&mode=full", note: "收录宗周钟的器物照片和铭文释文。" },
      { id: "zhongshan-hu", label: "故宫博物院所载中山王方壶铭文释文", url: "https://www.dpm.org.cn/Uploads/pdf/1582/T00082_00.pdf", note: "第82页录方壶铭文「天子不忘其有勋」。" },
      { id: "shuowen-ji", label: "许慎《说文解字》· 箕", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/searchShuowen.php?field=1%2C2%2C3%2C4%2C5%2C6%2C7&q=%E7%AE%95", note: "可查箕部关于构形的原文与古文字形。" },
      { id: "shijing-boxi", label: "《诗经》· 伯兮", url: "https://www.shidianguji.com/zh/book/CADAL02042954/chapter/1l7pj5dd1g4ky", note: "《诗经疏略》所录〈伯兮〉原文及讲解。" }
    ]
  },
  {
    id: "ji",
    title: "箕",
    pinyin: "jī",
    shortGloss: "簸箕，可用来簸扬谷物。也作星宿名。",
    summary: "早期的簸箕形写作「其」。后来加「竹」形成「箕」。《诗经》也用「箕」称呼箕宿。",
    meanings: [
      { id: "basket", type: "original", label: "本义", gloss: "用来簸扬谷物的簸箕。", sourceId: "shuowen-ji", frame: 1, examples: ["shuowen-basket"] },
      { id: "constellation", type: "usage", label: "星宿名", gloss: "箕宿。以簸箕为名的星宿。",
        sourceId: "maoshi-dadong", frame: 2, highlight: "维南有箕", examples: ["dadong-first", "dadong-second"] }
    ],
    examples: [
      { id: "shuowen-basket", text: "箕，簸也", citation: "《说文解字》箕部", sourceId: "shuowen-ji", frame: 1 },
      { id: "dadong-first", text: "维南有箕", citation: "《诗经·小雅·大东》", sourceId: "maoshi-dadong", frame: 2, highlight: "维南有箕" },
      { id: "dadong-second", text: "不可以簸扬", citation: "《诗经·小雅·大东》", sourceId: "maoshi-dadong", frame: 2, highlight: "不可以簸扬" }
    ],
    aliases: ["箕", "ji", "jī", "其", "𠀠", "𠔋", "𠔝", "簸箕", "箕星", "箕宿", "南箕", "大东"],
    parts: ["竹", "其"],
    periods: ["小篆", "传世字书"],
    witnesses: ["jiSeal"],
    materialIds: [],
    frames: [
      {
        id: "added-bamboo",
        title: "「箕」由「其」加竹分化",
        phase: "构形",
        description: "早期「其」的字形像簸箕。后来在字形上方加「竹」，用「箕」来表示这种器具。",
        visual: "comparison",
        display: "其 → 箕",
        addedPart: "竹",
        evidence: "古字和后起字的关系见港中大字库「其」「箕」条。",
        sourceIds: ["cuhk-ji", "cuhk-qi"]
      },
      {
        id: "seal",
        title: "「箕」是簸扬谷物的器具",
        phase: "字义",
        description: "《说文》在箕部收录这一小篆字形，并以簸扬的用途解释「箕」。把谷物放进箕中簸动，可以分离谷粒和较轻的杂物。",
        glyph: "jiSeal",
        visual: "character",
        evidence: "《说文解字》箕部。",
        sourceIds: ["shuowen-ji", "cuhk-ji"]
      },
      {
        id: "constellation",
        title: "「箕」也用来称呼星宿",
        phase: "字义",
        description: "《诗经·小雅·大东》的「箕」指天上的箕宿。诗人说它不能用来簸扬，点出星宿与簸箕同名。",
        visual: "text",
        display: "维南有箕\n不可以簸扬",
        evidence: "《诗经·小雅·大东》，参见《毛诗正义》卷十三。",
        citations: [{ label: "《诗经·小雅·大东》", sourceId: "maoshi-dadong" }, { label: "《诗经·小雅·大东》", sourceId: "maoshi-dadong" }],
        sourceIds: ["maoshi-dadong"]
      }
    ],
    relations: [
      { id: "qi", label: "其", type: "早期写法", note: "早期簸箕形写作「其」。《说文》记录了古文写法。", sourceId: "cuhk-ji" },
      { label: "𠀠", type: "字书所记异体", note: "《说文》称此形为「古文箕省」。", sourceId: "cuhk-ji" },
      { label: "𠔋", type: "字书所记异体", note: "《说文》将其列为「箕」的古文。", sourceId: "cuhk-ji" },
      { label: "𠔝", type: "字书所记异体", note: "《说文》将其列为「箕」的籀文。", sourceId: "cuhk-ji" }
    ],
    sources: [
      { id: "cuhk-ji", label: "香港中文大学《汉语多功能字库》· 箕", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%AE%95", note: "说明从古字形到加「竹」写法的关系，也收录相关异体。" },
      { id: "cuhk-qi", label: "香港中文大学《汉语多功能字库》· 其", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%85%B6", note: "说明「其」的古字形及其虚词用法。" },
      { id: "shuowen-ji", label: "许慎《说文解字》· 箕", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/searchShuowen.php?field=1%2C2%2C3%2C4%2C5%2C6%2C7&q=%E7%AE%95", note: "可查箕部关于构形的原文。" },
      { id: "maoshi-dadong", label: "《毛诗正义》卷十三 · 大东", url: "https://zh.wikisource.org/wiki/%E6%AF%9B%E8%A9%A9%E6%AD%A3%E7%BE%A9/%E5%8D%B7%E5%8D%81%E4%B8%89", note: "录〈大东〉原文及箕星相关注疏。" }
    ]
  },
  {
    id: "dispute-19564",
    title: "《合集》19564",
    kind: "material",
    certainty: "disputed",
    pinyin: "",
    shortGloss: "同一处残辞可合释为「李」，也可分释为「來」「子」。",
    summary: "《甲骨文合集》19564 的残辞可合释为「李」，也有人分释为「來」「子」两字。分歧在于这两个形体是否属于一个字。",
    readings: [
      { id: "one-character", label: "合释为「李」", gloss: "季旭昇将「來」和「子」视为同一个字的部件。", sourceId: "cuhk-li", frame: 0 },
      { id: "two-characters", label: "分释为「來」「子」", gloss: "另一说分作相邻的两字。卜辞残缺，现有上下文难以确定切分。", sourceId: "cuhk-li", frame: 1 }
    ],
    aliases: ["李", "來", "来", "子", "來子", "来子", "li", "lai", "zi", "19564", "待考", "残辞"],
    parts: ["來", "子"],
    periods: ["甲骨文"],
    materialIds: ["19564", "甲骨文合集19564", "合集19564"],
    frames: [
      {
        id: "one-character",
        title: "合读为一字",
        phase: "释读",
        readingLabel: "合释作「李」",
        description: "季旭昇将「來」形和「子」形看作一个字的组成部分，合在一起释作「李」。",
        glyph: "disputed19564",
        visual: "comparison",
        evidence: "《甲骨文合集》19564，合释说见港中大字库。",
        sourceIds: ["cuhk-li", "sinica-obm"]
      },
      {
        id: "two-characters",
        title: "拆读为两字",
        phase: "释读",
        readingLabel: "分释作「來」「子」",
        description: "另一种释读把「來」形和「子」形看成相邻的两个字。卜辞残缺，缺少足够的上下文来判定切分。",
        glyph: "disputed19564",
        visual: "comparison",
        evidence: "《甲骨文合集》19564，分释说见港中大字库。",
        sourceIds: ["cuhk-li", "sinica-obm"]
      }
    ],
    relations: [
      { label: "李", type: "候选释读", note: "按一字切分，合释为「李」。", sourceId: "cuhk-li" },
      { label: "來／子", type: "候选释读", note: "按两字切分，分别释为「來」「子」。", sourceId: "cuhk-li" }
    ],
    sources: [
      { id: "cuhk-li", label: "香港中文大学《汉语多功能字库》· 甲骨部件「來」", url: "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E4%BE%86&sub=1", note: "「李」条并列两种释读，说明争议与卜辞残缺有关。" },
      { id: "sinica-obm", label: "中央研究院《甲骨文合集材料来源表》", url: "https://xiaoxue.iis.sinica.edu.tw/obm/", note: "输入合集号 19564 可按著录号追查材料。" }
    ]
  }
];

// 精选字条：以可核对的摹本实例和文例构成讲解，不推定单线演变。
window.ANCIENT_ENTRIES.push(
  {
    id: "field",
    title: "田",
    pinyin: "tián",
    shortGloss: "农田、田地。",
    summary: "甲金文字形常将一块田地划分成许多小格，象田畴与其间交错的田埂、道路。古书中也用「田」表示狩猎。",
    meanings: [
      {"id":"original","type":"original","label":"本义","gloss":"农田、田地。","sourceId":"cuhk-field","frame":0},
      {"id":"attested-usage","type":"usage","label":"卜辞用例","gloss":"占问商王视察田地。","sourceId":"cuhk-field","frame":4,"highlight":"王其省田","examples":["example-oracle"]}
    ],
    examples: [
      {"id":"example-oracle","text":"王其省田","citation":"《甲骨文合集》28628","sourceId":"cuhk-field","frame":4,"highlight":"王其省田"}
    ],
    aliases: ["田","田地","农田","田亩","耕地","tián","tian","田猎"],
    parts: ["田"],
    periods: ["甲骨文","金文","小篆","隶书"],
    witnesses: ["field-oracle","field-bronze","field-seal","field-clerical"],
    materialIds: ["0979","JGW 0979","《甲骨文合集》28628","合集28628","二祀弋其卣","集成5412","34_E0A7","說文‧田部","27_7530","老子甲32","94_E630"],
    frames: [
      {
        id: "oracle",
        title: "纵横格线划分田地",
        phase: "构形",
        description: "甲骨字形中的格线有繁简之别，不能据一件摹本推定田地的实际布局。",
        glyph: "field-oracle",
        visual: "character",
        shapeMarks: { glyph: "field-oracle", ratio: 0.7, boxes: [
          {"label":"田内格线","x":27,"y":15,"w":35,"h":73},
          {"label":"边界线","x":76,"y":14,"w":9,"h":74}
        ] },
        evidence: "JGW 0979；形义解说见港中大字库「田」条。",
        sourceIds: ["cuhk-field","jgw-field"]
      },
      {
        id: "bronze",
        title: "金文中的田畴格线",
        phase: "字形",
        description: "这件商代晚期铜器字形取自《集成》5412。可与甲骨文一起观察田块边界和内部笔画的安排；不同材料的格线数量并不完全一样。",
        glyph: "field-bronze",
        visual: "character",
        compareWith: "field-oracle",
        compareCaption: "甲骨文与金文字形实例对照",
        evidence: "商代晚期 · 二祀弋其卣 · 《殷周金文集成》5412",
        sourceIds: ["bronze-field","cuhk-field"]
      },
      {
        id: "seal",
        title: "《说文》田部的小篆",
        phase: "字形",
        description: "《说文》以田中的纵横阡陌解释田部字形。图中为该字书的小篆字例，并非前一件铜器字形的直接改写。",
        glyph: "field-seal",
        visual: "character",
        compareWith: "field-bronze",
        compareCaption: "金文与小篆字形实例对照",
        evidence: "說文 · 田部",
        sourceIds: ["shuowen-field","seal-field","cuhk-field"]
      },
      {
        id: "clerical",
        title: "西汉帛书中的田字",
        phase: "字形",
        description: "西汉《老子》甲本的这个字形见档案编号94_E630。将它与小篆并列，观察外框与内部笔画的书写差别。",
        glyph: "field-clerical",
        visual: "character",
        compareWith: "field-seal",
        compareCaption: "小篆与隶书字形实例对照",
        evidence: "西汉 · 老子甲32",
        sourceIds: ["clerical-field","cuhk-field"]
      },
      {
        id: "attested-example",
        title: "古文字用例 · 卜辞用例",
        phase: "字义",
        description: "「省田」指视察田地。这一卜辞提供「田」表示农田的实际用例。此处文例与上文摹本独立引证，不将二者视为同一件材料。",
        visual: "text",
        display: "王其省田",
        highlightChar: "田",
        evidence: "《甲骨文合集》28628",
        citations: [{"label":"《甲骨文合集》28628","sourceId":"cuhk-field"}],
        sourceIds: ["cuhk-field"]
      }
    ],
    relations: [],
    sources: [
      {"id":"cuhk-field","label":"香港中文大学《汉语多功能字库》· 田","url":"https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%94%B0","note":"形义解说及《甲骨文合集》28628的释读。"},
      {"id":"jgw-field","label":"JGW 甲骨文矢量数据集 v0.3 · 0979","url":"https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0979.svg","note":"按数据集归字显示原始矢量摹本，CC BY 4.0。此处不指定为下文所引卜辞的字形。"},
      {"id":"bronze-field","label":"汉典金文字形记录 · 田","url":"https://www.zdic.net/hans/%E7%94%B0/jinwen","note":"商代晚期 · 二祀弋其卣 · 《殷周金文集成》5412；来源编号 34_E0A7。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"shuowen-field","label":"许慎《说文解字》· 田","url":"https://www.shuowen.org/view/9125","note":"可核对字书所载构形及释义。"},
      {"id":"seal-field","label":"汉典小篆字形记录 · 田","url":"https://www.zdic.net/hans/%E7%94%B0/xiaozhuan","note":"說文 · 田部；来源编号 27_7530。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"clerical-field","label":"汉典隶书字形记录 · 田","url":"https://www.zdic.net/hans/%E7%94%B0/lishu","note":"西汉 · 老子甲32；来源编号 94_E630。本站以已逐件核对的历史字形字体轮廓显示。"}
    ]
  },
  {
    id: "gate",
    title: "門",
    pinyin: "mén",
    shortGloss: "门，两扇门扉。",
    summary: "甲骨文和金文常取双扇门的形象，有些早期字例在门上还加出门楣。历代书写形式并不只有一种。",
    meanings: [
      {"id":"original","type":"original","label":"本义","gloss":"门，供人出入的门户。","sourceId":"cuhk-gate","frame":0},
      {"id":"attested-usage","type":"usage","label":"卜辞用例","gloss":"宗门指宗庙的门。","sourceId":"cuhk-gate","frame":4,"highlight":"王于宗門逆羌","examples":["example-oracle"]}
    ],
    examples: [
      {"id":"example-oracle","text":"王于宗門逆羌","citation":"《甲骨文合集》32035","sourceId":"cuhk-gate","frame":4,"highlight":"王于宗門逆羌"}
    ],
    aliases: ["門","门","门扇","门口","大门","mén","men","宗门"],
    parts: ["門","门"],
    periods: ["甲骨文","金文","小篆","隶书"],
    witnesses: ["gate-oracle","gate-bronze","gate-seal","gate-clerical"],
    materialIds: ["0849","JGW 0849","《甲骨文合集》32035","合集32035","門且丁簋","集成3136","33_EEA4","說文‧門部","27_9580","春秋事語54","93_F40B"],
    frames: [
      {
        id: "oracle",
        title: "左右相对的两扇门",
        phase: "构形",
        description: "这件摹本可见左右两组相对的笔画；不把它当作某一座古代建筑的复原图。",
        glyph: "gate-oracle",
        visual: "character",
        shapeMarks: { glyph: "gate-oracle", ratio: 0.6875, boxes: [
          {"label":"左门扇","x":15,"y":22,"w":29,"h":50},
          {"label":"右门扇","x":56,"y":22,"w":30,"h":50}
        ] },
        evidence: "JGW 0849；形义解说见港中大字库「門」条。",
        sourceIds: ["cuhk-gate","jgw-gate"]
      },
      {
        id: "bronze",
        title: "金文中的门户形",
        phase: "字形",
        description: "这件商代晚期铜器字形著录于《集成》3136。可以从左右相对的部分观察与甲骨字例的相似和不同，不推定二者之间有直接承袭关系。",
        glyph: "gate-bronze",
        visual: "character",
        compareWith: "gate-oracle",
        compareCaption: "甲骨文与金文字形实例对照",
        evidence: "商代晚期 · 門且丁簋 · 《殷周金文集成》3136",
        sourceIds: ["bronze-gate","cuhk-gate"]
      },
      {
        id: "seal",
        title: "《说文》門部的小篆",
        phase: "字形",
        description: "《说文》从两扇门户解释「門」。战国以来曾有装饰性增笔的写法，可见同一个字并不只有一种形状。",
        glyph: "gate-seal",
        visual: "character",
        compareWith: "gate-bronze",
        compareCaption: "金文与小篆字形实例对照",
        evidence: "說文 · 門部",
        sourceIds: ["shuowen-gate","seal-gate","cuhk-gate"]
      },
      {
        id: "clerical",
        title: "西汉帛书中的門字",
        phase: "字形",
        description: "这件隶书字例取自西汉《春秋事语》54。比较小篆和帛书字形，观察两侧笔画的书写方式。",
        glyph: "gate-clerical",
        visual: "character",
        compareWith: "gate-seal",
        compareCaption: "小篆与隶书字形实例对照",
        evidence: "西汉 · 春秋事語54",
        sourceIds: ["clerical-gate","cuhk-gate"]
      },
      {
        id: "attested-example",
        title: "古文字用例 · 卜辞用例",
        phase: "字义",
        description: "卜辞中的「宗門」指宗庙之门；字库释为商王在该处迎接归来的将领。此处文例与上文摹本独立引证，不将二者视为同一件材料。",
        visual: "text",
        display: "王于宗門逆羌",
        highlightChar: "門",
        evidence: "《甲骨文合集》32035",
        citations: [{"label":"《甲骨文合集》32035","sourceId":"cuhk-gate"}],
        sourceIds: ["cuhk-gate"]
      }
    ],
    relations: [{"label":"门","type":"简体","note":"今简体写作「门」。","sourceId":"unicode-gate"}],
    sources: [
      {"id":"cuhk-gate","label":"香港中文大学《汉语多功能字库》· 門","url":"https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%96%80","note":"形义解说及《甲骨文合集》32035的释读。"},
      {"id":"jgw-gate","label":"JGW 甲骨文矢量数据集 v0.3 · 0849","url":"https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0849.svg","note":"按数据集归字显示原始矢量摹本，CC BY 4.0。此处不指定为下文所引卜辞的字形。"},
      {"id":"bronze-gate","label":"汉典金文字形记录 · 門","url":"https://www.zdic.net/hans/%E9%96%80/jinwen","note":"商代晚期 · 門且丁簋 · 《殷周金文集成》3136；来源编号 33_EEA4。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"shuowen-gate","label":"许慎《说文解字》· 門","url":"https://www.shuowen.org/view/7692","note":"可核对字书所载构形及释义。"},
      {"id":"seal-gate","label":"汉典小篆字形记录 · 門","url":"https://www.zdic.net/hans/%E9%96%80/xiaozhuan","note":"說文 · 門部；来源编号 27_9580。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"clerical-gate","label":"汉典隶书字形记录 · 門","url":"https://www.zdic.net/hans/%E9%96%80/lishu","note":"西汉 · 春秋事語54；来源编号 93_F40B。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"unicode-gate","label":"Unicode Unihan 简繁对应","url":"https://www.unicode.org/reports/tr38/#kSimplifiedVariant","note":"简繁对应据档案所用 Unicode 17.0.0 Unihan；不作为古文字构形的证据。"}
    ]
  },
  {
    id: "cart",
    title: "車",
    pinyin: "chē",
    shortGloss: "车辆。早期字形取象于车。",
    summary: "早期「車」的画法多样，有的画出车轮、车轴、车厢、车辕等部件；金文常将车形竖置书写。",
    meanings: [
      {"id":"original","type":"original","label":"本义","gloss":"车辆。","sourceId":"cuhk-cart","frame":0},
      {"id":"attested-usage","type":"usage","label":"卜辞用例","gloss":"卜辞记述车与马。","sourceId":"cuhk-cart","frame":4,"highlight":"車馬","examples":["example-oracle"]}
    ],
    examples: [
      {"id":"example-oracle","text":"車馬","citation":"《甲骨文合集》11450","sourceId":"cuhk-cart","frame":4,"highlight":"車馬"}
    ],
    aliases: ["車","车","车辆","车轮","车轴","车马","chē","che","古车"],
    parts: ["車","车"],
    periods: ["甲骨文","金文","小篆","隶书"],
    witnesses: ["cart-oracle","cart-bronze","cart-seal","cart-clerical"],
    materialIds: ["1000","JGW 1000","《甲骨文合集》11450","合集11450","父己車鼎","集成1622","34_E378","說文‧車部","27_8ECA","縱橫家書72","94_E990"],
    frames: [
      {
        id: "oracle",
        title: "两侧小框与横向笔画",
        phase: "构形",
        description: "这件摹本中可以看到两侧小框和横向笔画。字库以车的形象解释早期构形；这里只标记看得见的线条，不逐笔推定其对应的车轮、车轴等部件。",
        glyph: "cart-oracle",
        visual: "character",
        shapeMarks: { glyph: "cart-oracle", ratio: 0.5185185185, boxes: [
          {"label":"左侧小框","x":16,"y":37,"w":24,"h":16},
          {"label":"右侧小框","x":64,"y":37,"w":24,"h":16},
          {"label":"横向笔画","x":10,"y":42,"w":80,"h":5}
        ] },
        evidence: "JGW 1000；形义解说见港中大字库「車」条。",
        sourceIds: ["cuhk-cart","jgw-cart"]
      },
      {
        id: "bronze",
        title: "铜器上的車形",
        phase: "字形",
        description: "这件字形取自商代晚期父己車鼎，可见横向部件与竖向布局。金文常见竖置写法。此件著录中的「車」与族氏名称有关，不能将它直接当成车辆的铭文用例。",
        glyph: "cart-bronze",
        visual: "character",
        compareWith: "cart-oracle",
        compareCaption: "甲骨文与金文字形实例对照",
        evidence: "商代晚期 · 父己車鼎 · 《殷周金文集成》1622",
        sourceIds: ["bronze-cart","cuhk-cart"]
      },
      {
        id: "seal",
        title: "《说文》車部的小篆",
        phase: "字形",
        description: "《说文》将「車」解释为古代的车辆。小篆字例和早期字例可作笔画对照，但不等于每一笔都有固定的车身部件对应。",
        glyph: "cart-seal",
        visual: "character",
        compareWith: "cart-bronze",
        compareCaption: "金文与小篆字形实例对照",
        evidence: "說文 · 車部",
        sourceIds: ["shuowen-cart","seal-cart","cuhk-cart"]
      },
      {
        id: "clerical",
        title: "西汉帛书中的車字",
        phase: "字形",
        description: "这件隶书写法见西汉《纵横家书》72。隶变后仍常保留车形竖写的布局，笔画的书写方式与篆文有所不同。",
        glyph: "cart-clerical",
        visual: "character",
        compareWith: "cart-seal",
        compareCaption: "小篆与隶书字形实例对照",
        evidence: "西汉 · 縱橫家書72",
        sourceIds: ["clerical-cart","cuhk-cart"]
      },
      {
        id: "attested-example",
        title: "古文字用例 · 卜辞用例",
        phase: "字义",
        description: "卜辞中屡见「車馬」一词，这是车辆词义的实际用例。这里引用《合集》11450。此处文例与上文摹本独立引证，不将二者视为同一件材料。",
        visual: "text",
        display: "車馬",
        highlightChar: "車",
        evidence: "《甲骨文合集》11450",
        citations: [{"label":"《甲骨文合集》11450","sourceId":"cuhk-cart"}],
        sourceIds: ["cuhk-cart"]
      }
    ],
    relations: [{"label":"车","type":"简体","note":"今简体写作「车」。","sourceId":"unicode-cart"}],
    sources: [
      {"id":"cuhk-cart","label":"香港中文大学《汉语多功能字库》· 車","url":"https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E8%BB%8A","note":"形义解说及《甲骨文合集》11450的释读。"},
      {"id":"jgw-cart","label":"JGW 甲骨文矢量数据集 v0.3 · 1000","url":"https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1000.svg","note":"按数据集归字显示原始矢量摹本，CC BY 4.0。此处不指定为下文所引卜辞的字形。"},
      {"id":"bronze-cart","label":"汉典金文字形记录 · 車","url":"https://www.zdic.net/hans/%E8%BB%8A/jinwen","note":"商代晚期 · 父己車鼎 · 《殷周金文集成》1622；来源编号 34_E378。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"shuowen-cart","label":"许慎《说文解字》· 車","url":"https://www.shuowen.org/view/9465","note":"可核对字书所载构形及释义。"},
      {"id":"seal-cart","label":"汉典小篆字形记录 · 車","url":"https://www.zdic.net/hans/%E8%BB%8A/xiaozhuan","note":"說文 · 車部；来源编号 27_8ECA。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"clerical-cart","label":"汉典隶书字形记录 · 車","url":"https://www.zdic.net/hans/%E8%BB%8A/lishu","note":"西汉 · 縱橫家書72；来源编号 94_E990。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"unicode-cart","label":"Unicode Unihan 简繁对应","url":"https://www.unicode.org/reports/tr38/#kSimplifiedVariant","note":"简繁对应据档案所用 Unicode 17.0.0 Unihan；不作为古文字构形的证据。"}
    ]
  },
  {
    id: "forest",
    title: "林",
    pinyin: "lín",
    shortGloss: "树木丛生之处。",
    summary: "字形由两个「木」并排而成，用两株树会意树木丛生。甲骨文还常将「林」写作地名。",
    meanings: [
      {"id":"original","type":"original","label":"本义","gloss":"树林，树木丛生之处。","sourceId":"cuhk-forest","frame":0},
      {"id":"attested-usage","type":"usage","label":"卜辞地名","gloss":"「林」在此处用作地名。","sourceId":"cuhk-forest","frame":4,"highlight":"乎（呼）取（娶）女于林","examples":["example-oracle"]}
    ],
    examples: [
      {"id":"example-oracle","text":"乎（呼）取（娶）女于林","citation":"《甲骨文合集》9471正","sourceId":"cuhk-forest","frame":4,"highlight":"乎（呼）取（娶）女于林"}
    ],
    aliases: ["林","树林","森林","两木","木","lín","lin","林木","林方"],
    parts: ["木","林"],
    periods: ["甲骨文","金文","小篆","隶书"],
    witnesses: ["forest-oracle","forest-bronze","forest-seal","forest-clerical"],
    materialIds: ["0458","JGW 0458","《甲骨文合集》9471正","合集9471正","林亞艅卣","集成5013","32_EA53","說文‧林部","27_6797","縱橫家書57","92_E975"],
    frames: [
      {
        id: "oracle",
        title: "两组并立的木形",
        phase: "构形",
        description: "摹本里左右可见两组树干和枝状笔画，形态与高低不完全相同。",
        glyph: "forest-oracle",
        visual: "character",
        shapeMarks: { glyph: "forest-oracle", ratio: 0.7714285714, boxes: [
          {"label":"左木","x":11,"y":17,"w":44,"h":58},
          {"label":"右木","x":45,"y":9,"w":44,"h":82}
        ] },
        evidence: "JGW 0458；形义解说见港中大字库「林」条。",
        sourceIds: ["cuhk-forest","jgw-forest"]
      },
      {
        id: "bronze",
        title: "金文里的两个木形",
        phase: "字形",
        description: "这件商代晚期铜器字形著录于《集成》5013。对照甲骨字例，可以观察双木结构的不同写法。铜器名称中的「林」不能据此简单当作森林的普通名词用例。",
        glyph: "forest-bronze",
        visual: "character",
        compareWith: "forest-oracle",
        compareCaption: "甲骨文与金文字形实例对照",
        evidence: "商代晚期 · 林亞艅卣 · 《殷周金文集成》5013",
        sourceIds: ["bronze-forest","cuhk-forest"]
      },
      {
        id: "seal",
        title: "《说文》林部的小篆",
        phase: "字形",
        description: "《说文》从两个「木」解释「林」，即树木丛生之义。小篆保留并列结构，可与较早的字形实例对照。",
        glyph: "forest-seal",
        visual: "character",
        compareWith: "forest-bronze",
        compareCaption: "金文与小篆字形实例对照",
        evidence: "說文 · 林部",
        sourceIds: ["shuowen-forest","seal-forest","cuhk-forest"]
      },
      {
        id: "clerical",
        title: "西汉帛书中的林字",
        phase: "字形",
        description: "这件隶书字例见西汉《纵横家书》57。观察帛书与小篆的两组木形如何以不同的笔势书写。",
        glyph: "forest-clerical",
        visual: "character",
        compareWith: "forest-seal",
        compareCaption: "小篆与隶书字形实例对照",
        evidence: "西汉 · 縱橫家書57",
        sourceIds: ["clerical-forest","cuhk-forest"]
      },
      {
        id: "attested-example",
        title: "古文字用例 · 卜辞地名",
        phase: "字义",
        description: "据字库释读，这句卜辞记在林地娶女子。「林」在此是地名，并非直接以树林义使用；括号内是通用字释读。此处文例与上文摹本独立引证，不将二者视为同一件材料。",
        visual: "text",
        display: "乎（呼）取（娶）女于林",
        highlightChar: "林",
        evidence: "《甲骨文合集》9471正",
        citations: [{"label":"《甲骨文合集》9471正","sourceId":"cuhk-forest"}],
        sourceIds: ["cuhk-forest"]
      }
    ],
    relations: [],
    sources: [
      {"id":"cuhk-forest","label":"香港中文大学《汉语多功能字库》· 林","url":"https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E6%9E%97","note":"形义解说及《甲骨文合集》9471正的释读。"},
      {"id":"jgw-forest","label":"JGW 甲骨文矢量数据集 v0.3 · 0458","url":"https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0458.svg","note":"按数据集归字显示原始矢量摹本，CC BY 4.0。此处不指定为下文所引卜辞的字形。"},
      {"id":"bronze-forest","label":"汉典金文字形记录 · 林","url":"https://www.zdic.net/hans/%E6%9E%97/jinwen","note":"商代晚期 · 林亞艅卣 · 《殷周金文集成》5013；来源编号 32_EA53。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"shuowen-forest","label":"许慎《说文解字》· 林","url":"https://www.shuowen.org/view/3830","note":"可核对字书所载构形及释义。"},
      {"id":"seal-forest","label":"汉典小篆字形记录 · 林","url":"https://www.zdic.net/hans/%E6%9E%97/xiaozhuan","note":"說文 · 林部；来源编号 27_6797。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"clerical-forest","label":"汉典隶书字形记录 · 林","url":"https://www.zdic.net/hans/%E6%9E%97/lishu","note":"西汉 · 縱橫家書57；来源编号 92_E975。本站以已逐件核对的历史字形字体轮廓显示。"}
    ]
  }
);
