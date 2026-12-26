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
        description: "甲骨字形常用外框围出田地，内部纵横格线有繁简之别。",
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
        description: "《说文》以田中的纵横阡陌解释田部字形。图中是该字书收录的小篆字例。",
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
        description: "「省田」指视察田地。这一卜辞提供「田」表示农田的实际用例。",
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
      {"id":"jgw-field","label":"JGW 甲骨文矢量数据集 v0.3 · 0979","url":"https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0979.svg","note":"按数据集归字显示原始矢量摹本，CC BY 4.0。文例见所列甲骨文合集引证。"},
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
        description: "这件摹本可见左右两组相对的笔画，犹如两扇相对而立的门。",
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
        description: "这件商代晚期铜器字形著录于《集成》3136。甲骨文和金文均可见左右相对的门形，书写细节各有特色。",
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
        description: "卜辞中的「宗門」指宗庙之门；字库释为商王在该处迎接归来的将领。",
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
      {"id":"jgw-gate","label":"JGW 甲骨文矢量数据集 v0.3 · 0849","url":"https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0849.svg","note":"按数据集归字显示原始矢量摹本，CC BY 4.0。文例见所列甲骨文合集引证。"},
      {"id":"bronze-gate","label":"汉典金文字形记录 · 門","url":"https://www.zdic.net/hans/%E9%96%80/jinwen","note":"商代晚期 · 門且丁簋 · 《殷周金文集成》3136；来源编号 33_EEA4。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"shuowen-gate","label":"许慎《说文解字》· 門","url":"https://www.shuowen.org/view/7692","note":"可核对字书所载构形及释义。"},
      {"id":"seal-gate","label":"汉典小篆字形记录 · 門","url":"https://www.zdic.net/hans/%E9%96%80/xiaozhuan","note":"說文 · 門部；来源编号 27_9580。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"clerical-gate","label":"汉典隶书字形记录 · 門","url":"https://www.zdic.net/hans/%E9%96%80/lishu","note":"西汉 · 春秋事語54；来源编号 93_F40B。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"unicode-gate","label":"Unicode Unihan 简繁对应","url":"https://www.unicode.org/reports/tr38/#kSimplifiedVariant","note":"简繁对应据档案所用 Unicode 17.0.0 Unihan。"}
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
        description: "这件摹本中可以看到两侧小框和横向笔画。字库以车的形象解释早期构形，图中标出了这些清晰可辨的笔画。",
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
        description: "这件字形取自商代晚期父己車鼎，可见横向部件与竖向布局。金文常见竖置写法。此件铭文中的「車」与族氏名称有关。",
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
        description: "《说文》将「車」解释为古代的车辆。将小篆与早期字例并列，可观察字形的布局与笔画写法。",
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
        description: "卜辞中屡见「車馬」一词，这是车辆词义的实际用例。这里引用《合集》11450。",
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
      {"id":"jgw-cart","label":"JGW 甲骨文矢量数据集 v0.3 · 1000","url":"https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1000.svg","note":"按数据集归字显示原始矢量摹本，CC BY 4.0。文例见所列甲骨文合集引证。"},
      {"id":"bronze-cart","label":"汉典金文字形记录 · 車","url":"https://www.zdic.net/hans/%E8%BB%8A/jinwen","note":"商代晚期 · 父己車鼎 · 《殷周金文集成》1622；来源编号 34_E378。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"shuowen-cart","label":"许慎《说文解字》· 車","url":"https://www.shuowen.org/view/9465","note":"可核对字书所载构形及释义。"},
      {"id":"seal-cart","label":"汉典小篆字形记录 · 車","url":"https://www.zdic.net/hans/%E8%BB%8A/xiaozhuan","note":"說文 · 車部；来源编号 27_8ECA。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"clerical-cart","label":"汉典隶书字形记录 · 車","url":"https://www.zdic.net/hans/%E8%BB%8A/lishu","note":"西汉 · 縱橫家書72；来源编号 94_E990。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"unicode-cart","label":"Unicode Unihan 简繁对应","url":"https://www.unicode.org/reports/tr38/#kSimplifiedVariant","note":"简繁对应据档案所用 Unicode 17.0.0 Unihan。"}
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
        description: "这件商代晚期铜器字形著录于《集成》5013。对照甲骨字例，可以观察双木结构的不同写法。",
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
        description: "据字库释读，这句卜辞记在林地娶女子。「林」在此用作地名；括号内是通用字释读。",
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
      {"id":"jgw-forest","label":"JGW 甲骨文矢量数据集 v0.3 · 0458","url":"https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0458.svg","note":"按数据集归字显示原始矢量摹本，CC BY 4.0。文例见所列甲骨文合集引证。"},
      {"id":"bronze-forest","label":"汉典金文字形记录 · 林","url":"https://www.zdic.net/hans/%E6%9E%97/jinwen","note":"商代晚期 · 林亞艅卣 · 《殷周金文集成》5013；来源编号 32_EA53。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"shuowen-forest","label":"许慎《说文解字》· 林","url":"https://www.shuowen.org/view/3830","note":"可核对字书所载构形及释义。"},
      {"id":"seal-forest","label":"汉典小篆字形记录 · 林","url":"https://www.zdic.net/hans/%E6%9E%97/xiaozhuan","note":"說文 · 林部；来源编号 27_6797。本站以已逐件核对的历史字形字体轮廓显示。"},
      {"id":"clerical-forest","label":"汉典隶书字形记录 · 林","url":"https://www.zdic.net/hans/%E6%9E%97/lishu","note":"西汉 · 縱橫家書57；来源编号 92_E975。本站以已逐件核对的历史字形字体轮廓显示。"}
    ]
  }
);

// Curated lessons preserving the original 人、牛 catalogue routes.
window.ANCIENT_ENTRIES.push(
{
  "id": "person",
  "title": "人",
  "pinyin": "rén",
  "shortGloss": "人类的通称，也可指一个人。",
  "summary": "早期字形取人的侧面，画出站立的人和垂下的手臂。",
  "meanings": [
    {
      "id": "original",
      "type": "original",
      "label": "本义",
      "gloss": "人类的通称，也可指一个人。",
      "sourceId": "cuhk-person",
      "frame": 0
    },
    {
      "id": "attested-usage",
      "type": "usage",
      "label": "商王的自称",
      "gloss": "卜辞中的「余一人」是商王的自称。",
      "sourceId": "cuhk-person",
      "frame": 4,
      "highlight": "余一人",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "余一人",
      "citation": "《甲骨文合集》20328",
      "sourceId": "cuhk-person",
      "frame": 4,
      "highlight": "余一人"
    }
  ],
  "aliases": [
    "人",
    "rén",
    "亻",
    "ren",
    "人类",
    "侧身"
  ],
  "parts": [
    "人",
    "亻"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "witnesses": [
    "person-oracle",
    "person-bronze",
    "person-seal",
    "person-clerical"
  ],
  "materialIds": [
    "合14207",
    "乙1938反",
    "42_F47E",
    "作冊般甗",
    "集成944",
    "32_F71B",
    "說文‧人部",
    "27_4EBA",
    "縱橫家書56",
    "92_F564",
    "《甲骨文合集》20328"
  ],
  "frames": [
    {
      "id": "glyph-person-oracle",
      "title": "甲骨文中的人字",
      "phase": "构形",
      "description": "摹本用弯曲的主笔画表现侧身立姿，旁边一笔表现手臂。",
      "glyph": "person-oracle",
      "visual": "character",
      "evidence": "《甲骨文合集》14207",
      "sourceIds": [
        "oracle-person",
        "cuhk-person"
      ],
      "shapeMarks": {
        "glyph": "person-oracle",
        "ratio": 0.2108,
        "boxes": [
          {
            "label": "头部",
            "x": 35,
            "y": 0,
            "w": 26,
            "h": 20
          },
          {
            "label": "侧立身形",
            "x": 27,
            "y": 36,
            "w": 73,
            "h": 64
          }
        ]
      }
    },
    {
      "id": "glyph-person-bronze",
      "title": "金文中的人字",
      "phase": "字形",
      "description": "商代晚期作冊般甗中的人字，形体仍保留侧立身形。",
      "glyph": "person-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 作冊般甗 · 集成944 · 由已核验字体轮廓导出",
      "sourceIds": [
        "bronze-person",
        "cuhk-person"
      ],
      "compareWith": "person-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-person-seal",
      "title": "小篆中的人字",
      "phase": "字形",
      "description": "《说文》人部的小篆，主笔和旁笔连成细长的曲线。",
      "glyph": "person-seal",
      "visual": "character",
      "evidence": "《说文解字》 · 人部",
      "sourceIds": [
        "seal-person",
        "cuhk-person"
      ],
      "compareWith": "person-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-person-clerical",
      "title": "隶书中的人字",
      "phase": "字形",
      "description": "西汉帛书《纵横家书》56中的人字，笔画转为隶书的书写形态。",
      "glyph": "person-clerical",
      "visual": "character",
      "evidence": "西漢 · 縱橫家書56 · 由已核验字体轮廓导出",
      "sourceIds": [
        "clerical-person",
        "cuhk-person"
      ],
      "compareWith": "person-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "古文字用例 · 商王的自称",
      "phase": "字义",
      "description": "卜辞中的「余一人」是商王的自称。",
      "visual": "text",
      "display": "余一人",
      "highlightChar": "人",
      "evidence": "《甲骨文合集》20328",
      "citations": [
        {
          "label": "《甲骨文合集》20328",
          "sourceId": "cuhk-person"
        }
      ],
      "sourceIds": [
        "cuhk-person"
      ]
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-person",
      "label": "香港中文大学《汉语多功能字库》· 人",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E4%BA%BA",
      "note": "古文字形义及用例解说。"
    },
    {
      "id": "oracle-person",
      "label": "《甲骨文合集》14207",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=42.F47E",
      "note": "中研院小學堂字形资料 · 乙1938反 反 賓組，《甲骨文合集》14207，字形 42.F47E"
    },
    {
      "id": "bronze-person",
      "label": "商代晚期 · 作冊般甗 · 集成944 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%BA%BA/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 作冊般甗 · 集成944 · 字形 32_F71B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-7.woff2，slot 0）"
    },
    {
      "id": "seal-person",
      "label": "《说文解字》 · 人部",
      "url": "https://www.zdic.net/hans/%E4%BA%BA/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 人部，字形 27.4EBA"
    },
    {
      "id": "clerical-person",
      "label": "西漢 · 縱橫家書56 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%BA%BA/lishu",
      "note": "汉典字形资料 · 西漢 · 縱橫家書56 · 字形 92_F564；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-10.woff2，slot 0）"
    }
  ]
},
{
  "id": "ox",
  "title": "牛",
  "pinyin": "niú",
  "shortGloss": "牛。早期字形取牛头入字。",
  "summary": "早期字形取牛头入字，上方两道向外弯曲的笔画表现牛角。",
  "meanings": [
    {
      "id": "original",
      "type": "original",
      "label": "本义",
      "gloss": "牛。",
      "sourceId": "cuhk-ox",
      "frame": 0
    },
    {
      "id": "attested-usage",
      "type": "usage",
      "label": "赏赐牲畜",
      "gloss": "友簋铭文中「易」读作「赐」，「易牛三」指赏赐三头牛。",
      "sourceId": "example-ox",
      "frame": 4,
      "highlight": "易牛三",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "易牛三",
      "citation": "友簋器内底铭文",
      "sourceId": "example-ox",
      "frame": 4,
      "highlight": "易牛三"
    }
  ],
  "aliases": [
    "牛",
    "niú",
    "牛角",
    "牛头",
    "牜",
    "牲畜"
  ],
  "parts": [
    "牛",
    "牜"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "witnesses": [
    "ox-oracle",
    "ox-bronze",
    "ox-seal",
    "ox-clerical"
  ],
  "materialIds": [
    "合9525",
    "乙6964",
    "41_E431",
    "曶鼎",
    "集成2838",
    "31_E47B",
    "說文‧牛部",
    "27_725B",
    "天文雜占1.2",
    "91_E653",
    "友簋器内底铭文"
  ],
  "frames": [
    {
      "id": "glyph-ox-oracle",
      "title": "甲骨文中的牛字",
      "phase": "构形",
      "description": "甲骨字例中，上方的两道曲笔向两侧展开，与中央纵笔相接。",
      "glyph": "ox-oracle",
      "visual": "character",
      "evidence": "《甲骨文合集》9525",
      "sourceIds": [
        "oracle-ox",
        "cuhk-ox"
      ],
      "shapeMarks": {
        "glyph": "ox-oracle",
        "ratio": 0.4851,
        "boxes": [
          {
            "label": "牛角",
            "x": 0,
            "y": 0,
            "w": 98,
            "h": 49
          }
        ]
      }
    },
    {
      "id": "glyph-ox-bronze",
      "title": "金文中的牛字",
      "phase": "字形",
      "description": "西周中期曶鼎中的牛字，保留上部两角与中央纵向笔画。",
      "glyph": "ox-bronze",
      "visual": "character",
      "evidence": "西周中期 · 曶鼎 · 集成2838 · 由已核验字体轮廓导出",
      "sourceIds": [
        "bronze-ox",
        "cuhk-ox"
      ],
      "compareWith": "ox-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-ox-seal",
      "title": "小篆中的牛字",
      "phase": "字形",
      "description": "《说文》牛部的小篆，上部保留弯曲角形。",
      "glyph": "ox-seal",
      "visual": "character",
      "evidence": "《说文解字》 · 牛部",
      "sourceIds": [
        "seal-ox",
        "cuhk-ox"
      ],
      "compareWith": "ox-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-ox-clerical",
      "title": "隶书中的牛字",
      "phase": "字形",
      "description": "西汉帛书《天文杂占》1.2中的牛字，横画和纵画体现隶书的笔势。",
      "glyph": "ox-clerical",
      "visual": "character",
      "evidence": "西漢 · 天文雜占1.2 · 由已核验字体轮廓导出",
      "sourceIds": [
        "clerical-ox",
        "cuhk-ox"
      ],
      "compareWith": "ox-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "古文字用例 · 赏赐牲畜",
      "phase": "字义",
      "description": "友簋铭文中「易」读作「赐」，「易牛三」指赏赐三头牛。",
      "visual": "text",
      "display": "易牛三",
      "highlightChar": "牛",
      "evidence": "友簋器内底铭文",
      "citations": [
        {
          "label": "友簋器内底铭文",
          "sourceId": "example-ox"
        }
      ],
      "sourceIds": [
        "example-ox"
      ]
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-ox",
      "label": "香港中文大学《汉语多功能字库》· 牛",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%89%9B",
      "note": "古文字形义及用例解说。"
    },
    {
      "id": "oracle-ox",
      "label": "《甲骨文合集》9525",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=41.E431",
      "note": "中研院小學堂字形资料 · 乙6964 賓組，《甲骨文合集》9525，字形 41.E431"
    },
    {
      "id": "bronze-ox",
      "label": "西周中期 · 曶鼎 · 集成2838 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%89%9B/jinwen",
      "note": "汉典字形资料 · 西周中期 · 曶鼎 · 集成2838 · 字形 31_E47B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-6.woff2，slot 0）"
    },
    {
      "id": "seal-ox",
      "label": "《说文解字》 · 牛部",
      "url": "https://www.zdic.net/hans/%E7%89%9B/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 牛部，字形 27.725B"
    },
    {
      "id": "clerical-ox",
      "label": "西漢 · 天文雜占1.2 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%89%9B/lishu",
      "note": "汉典字形资料 · 西漢 · 天文雜占1.2 · 字形 91_E653；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-9.woff2，slot 0）"
    },
    {
      "id": "example-ox",
      "label": "国立故宫博物院 · 友簋",
      "url": "https://digitalarchive.npm.gov.tw/Collection/Detail/1401?dep=U",
      "note": "器内底铭文著录。"
    }
  ]
}
);

// 日、月：在原有物象开场和文例上补足金文、隶书及材料对照。
window.ANCIENT_ENTRIES.push(
{
  "id": "sun",
  "title": "日",
  "pinyin": "rì",
  "shortGloss": "太阳。也指白昼或一天。",
  "summary": "早期字形以外框表示日轮，框里常有一个点。甲骨上的外框有圆有方。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "sun",
      "type": "original",
      "label": "本义",
      "gloss": "太阳。",
      "examples": [
        "ancient-example"
      ]
    },
    {
      "sourceId": "form-and-meaning",
      "frame": 5,
      "highlight": "今日雨，夕雨",
      "id": "daylight",
      "type": "usage",
      "label": "白昼",
      "gloss": "与「夕」相对，指白天。",
      "examples": [
        "heji-33871"
      ]
    },
    {
      "sourceId": "form-and-meaning",
      "frame": 6,
      "highlight": "自今五日雨",
      "id": "day-unit",
      "type": "usage",
      "label": "纪时用法",
      "gloss": "以一天为单位计时。",
      "examples": [
        "heji-12314"
      ]
    }
  ],
  "aliases": [
    "日",
    "rì",
    "ri",
    "太阳",
    "白昼",
    "日蚀",
    "日食"
  ],
  "parts": [
    "日"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》11480",
    "《甲骨文合集》33871",
    "《甲骨文合集》12314",
    "《甲骨文合集》20975",
    "商代晚期 · 戈厚作兄日辛簋 · 集成3665",
    "bronze-32_EE81",
    "《说文解字》 · 日部",
    "西漢 · 老子甲138",
    "clerical-92_ED1F"
  ],
  "witnesses": [
    "sun-oracle",
    "sun-bronze",
    "sun-seal",
    "sun-clerical"
  ],
  "frames": [
    {
      "id": "glyph-sun-oracle",
      "title": "甲骨文里的「日」",
      "phase": "构形",
      "description": "早期字形以外框表示日轮，框里常有一个点。甲骨上的外框有圆有方。",
      "glyph": "sun-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "sun-oracle",
        "ratio": 1.0585,
        "boxes": [
          {
            "label": "日轮上缘",
            "x": 1,
            "y": 1,
            "w": 96,
            "h": 34
          },
          {
            "label": "框内一点",
            "x": 30,
            "y": 43,
            "w": 47,
            "h": 29
          }
        ]
      },
      "evidence": "《甲骨文合集》20975",
      "sourceIds": [
        "form-and-meaning",
        "witness-oracle"
      ]
    },
    {
      "id": "glyph-sun-bronze",
      "title": "金文里的「日」",
      "phase": "字形",
      "description": "这件商代晚期铜器上的「日」保留日轮形，所选字例内部留空，与甲骨文框内有短画的字例形成对照。",
      "glyph": "sun-bronze",
      "visual": "character",
      "compareWith": "sun-oracle",
      "compareCaption": "甲骨文与金文字形对照",
      "evidence": "商代晚期 · 戈厚作兄日辛簋 · 集成3665",
      "sourceIds": [
        "form-and-meaning",
        "witness-bronze"
      ]
    },
    {
      "id": "glyph-sun-seal",
      "title": "小篆里的「日」",
      "phase": "字形",
      "description": "《说文》日部的小篆字例有较规整的外框，上下由横画隔开。",
      "glyph": "sun-seal",
      "visual": "character",
      "compareWith": "sun-bronze",
      "compareCaption": "金文与小篆字形对照",
      "evidence": "《说文解字》 · 日部",
      "sourceIds": [
        "form-and-meaning",
        "witness-seal"
      ]
    },
    {
      "id": "glyph-sun-clerical",
      "title": "隶书里的「日」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本第138号字例中，中间横画与外框左侧相接；笔势较小篆更不规整。",
      "glyph": "sun-clerical",
      "visual": "character",
      "compareWith": "sun-seal",
      "compareCaption": "小篆与隶书字形对照",
      "evidence": "西漢 · 老子甲138",
      "sourceIds": [
        "form-and-meaning",
        "witness-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "卜辞记下的日食",
      "phase": "字义",
      "description": "「日」指太阳，「食」读作「蚀」，「日有食」即发生日食。",
      "display": "日有食",
      "visual": "text",
      "highlightChar": "日",
      "evidence": "《甲骨文合集》11480",
      "citations": [
        {
          "label": "《甲骨文合集》11480",
          "sourceId": "form-and-meaning"
        }
      ],
      "sourceIds": [
        "form-and-meaning"
      ]
    },
    {
      "id": "example-heji-33871",
      "title": "和「夕」相对的「日」",
      "phase": "字义",
      "description": "这条卜辞将白天和夜晚分开记述。",
      "display": "今日雨，夕雨",
      "visual": "text",
      "highlightChar": "日",
      "evidence": "《甲骨文合集》33871",
      "citations": [
        {
          "label": "《甲骨文合集》33871",
          "sourceId": "form-and-meaning"
        }
      ],
      "sourceIds": [
        "form-and-meaning"
      ]
    },
    {
      "id": "example-heji-12314",
      "title": "「五日」按天计时",
      "phase": "字义",
      "description": "「五日」以一天为单位，合计五天。",
      "display": "自今五日雨",
      "visual": "text",
      "highlightChar": "日",
      "evidence": "《甲骨文合集》12314",
      "citations": [
        {
          "label": "《甲骨文合集》12314",
          "sourceId": "form-and-meaning"
        }
      ],
      "sourceIds": [
        "form-and-meaning"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "日有食",
      "citation": "《甲骨文合集》11480",
      "sourceId": "form-and-meaning",
      "frame": 4,
      "highlight": "日有食"
    },
    {
      "id": "heji-33871",
      "text": "今日雨，夕雨",
      "citation": "《甲骨文合集》33871",
      "sourceId": "form-and-meaning",
      "frame": 5,
      "highlight": "今日雨，夕雨"
    },
    {
      "id": "heji-12314",
      "text": "自今五日雨",
      "citation": "《甲骨文合集》12314",
      "sourceId": "form-and-meaning",
      "frame": 6,
      "highlight": "自今五日雨"
    }
  ],
  "relations": [
    {
      "sourceId": "form-and-meaning",
      "label": "𡆠",
      "type": "字书所记异体",
      "note": "《说文解字》收为「日」的古文。"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 日",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%97%A5",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "witness-oracle",
      "label": "甲骨文字形 · 《甲骨文合集》20975",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=42.ED56",
      "note": "中研院小學堂字形资料 · 乙9067 𠂤組，《甲骨文合集》20975，字形 42.ED56"
    },
    {
      "id": "witness-bronze",
      "label": "金文字形 · 商代晚期 · 戈厚作兄日辛簋 · 集成3665",
      "url": "https://www.zdic.net/hans/%E6%97%A5/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 戈厚作兄日辛簋 · 集成3665 · 字形 32_EE81；識印固定版本字体轮廓（bronze-8.woff2，slot 0）"
    },
    {
      "id": "witness-seal",
      "label": "小篆字形 · 《说文解字》 · 日部",
      "url": "https://www.zdic.net/hans/%E6%97%A5/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 日部，字形 27.65E5"
    },
    {
      "id": "witness-clerical",
      "label": "隶书字形 · 西漢 · 老子甲138",
      "url": "https://www.zdic.net/hans/%E6%97%A5/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲138 · 字形 92_ED1F；識印固定版本字体轮廓（clerical-11.woff2，slot 1）"
    }
  ]
},
{
  "id": "moon",
  "title": "月",
  "pinyin": "yuè",
  "shortGloss": "月亮。也指历法中的月份。",
  "summary": "甲骨文和金文把月亮画成弯曲的轮廓，内侧有的加点。这个字也用来记月份。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "月亮。也指历法中的月份。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "之夕，月㞢食",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「之夕」指当天夜晚，「㞢」是「有」。「月㞢食」记的是月食。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "月",
    "yuè",
    "yue",
    "月亮",
    "月食",
    "月蚀",
    "月份",
    "月牙"
  ],
  "parts": [
    "月"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》11483正",
    "《甲骨文合集》13322",
    "商代晚期 · 二祀弋其卣 · 集成5412",
    "bronze-32_EFE7",
    "《说文解字》 · 月部",
    "西漢 · 群臣上醻題字",
    "clerical-92_EE91"
  ],
  "witnesses": [
    "moon-oracle",
    "moon-bronze",
    "moon-seal",
    "moon-clerical"
  ],
  "frames": [
    {
      "id": "glyph-moon-oracle",
      "title": "甲骨文里的「月」",
      "phase": "构形",
      "description": "甲骨文和金文把月亮画成弯曲的轮廓，内侧有的加点。这个字也用来记月份。",
      "glyph": "moon-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "moon-oracle",
        "ratio": 0.3918,
        "boxes": [
          {
            "label": "弯曲的月轮",
            "x": 0,
            "y": 27,
            "w": 48,
            "h": 56
          }
        ]
      },
      "evidence": "《甲骨文合集》13322",
      "sourceIds": [
        "form-and-meaning",
        "witness-oracle"
      ]
    },
    {
      "id": "glyph-moon-bronze",
      "title": "金文里的「月」",
      "phase": "字形",
      "description": "商代晚期铜器《集成》5412字例呈弯曲的月形，可与甲骨文并排看其轮廓和内笔。",
      "glyph": "moon-bronze",
      "visual": "character",
      "compareWith": "moon-oracle",
      "compareCaption": "甲骨文与金文字形对照",
      "evidence": "商代晚期 · 二祀弋其卣 · 集成5412",
      "sourceIds": [
        "form-and-meaning",
        "witness-bronze"
      ]
    },
    {
      "id": "glyph-moon-seal",
      "title": "小篆里的「月」",
      "phase": "字形",
      "description": "《说文》月部的小篆仍可见弯曲的外轮廓和两道内笔，下方内笔与外轮廓相接。",
      "glyph": "moon-seal",
      "visual": "character",
      "compareWith": "moon-bronze",
      "compareCaption": "金文与小篆字形对照",
      "evidence": "《说文解字》 · 月部",
      "sourceIds": [
        "form-and-meaning",
        "witness-seal"
      ]
    },
    {
      "id": "glyph-moon-clerical",
      "title": "隶书里的「月」",
      "phase": "字形",
      "description": "西汉群臣上醻题字的「月」右侧呈弯曲外轮廓，里面可见两道短竖，与小篆的内横不同。",
      "glyph": "moon-clerical",
      "visual": "character",
      "compareWith": "moon-seal",
      "compareCaption": "小篆与隶书字形对照",
      "evidence": "西漢 · 群臣上醻題字",
      "sourceIds": [
        "form-and-meaning",
        "witness-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「月」",
      "phase": "字义",
      "description": "「之夕」指当天夜晚，「㞢」是「有」。「月㞢食」记的是月食。",
      "display": "之夕，月㞢食",
      "visual": "text",
      "highlightChar": "月",
      "evidence": "《甲骨文合集》11483正",
      "citations": [
        {
          "label": "《甲骨文合集》11483正",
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
      "text": "之夕，月㞢食",
      "citation": "《甲骨文合集》11483正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "之夕，月㞢食"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 月",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9C%88",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》11483正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/ancient.php?start=470",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "witness-oracle",
      "label": "甲骨文字形 · 《甲骨文合集》13322",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=42.EEB1",
      "note": "中研院小學堂字形资料 · 京津516，《甲骨文合集》13322，字形 42.EEB1"
    },
    {
      "id": "witness-bronze",
      "label": "金文字形 · 商代晚期 · 二祀弋其卣 · 集成5412",
      "url": "https://www.zdic.net/hans/%E6%9C%88/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 二祀弋其卣 · 集成5412 · 字形 32_EFE7；識印固定版本字体轮廓（bronze-12.woff2，slot 0）"
    },
    {
      "id": "witness-seal",
      "label": "小篆字形 · 《说文解字》 · 月部",
      "url": "https://www.zdic.net/hans/%E6%9C%88/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 月部，字形 27.6708"
    },
    {
      "id": "witness-clerical",
      "label": "隶书字形 · 西漢 · 群臣上醻題字",
      "url": "https://www.zdic.net/hans/%E6%9C%88/lishu",
      "note": "汉典字形资料 · 西漢 · 群臣上醻題字 · 字形 92_EE91；識印固定版本字体轮廓（clerical-16.woff2，slot 0）"
    }
  ]
}
);


// Curated animal lessons: original object scenes, four archival witnesses, cited uses.
window.ANCIENT_ENTRIES.push(
{
  "id": "horse",
  "title": "马",
  "pinyin": "mǎ",
  "shortGloss": "马匹。",
  "summary": "甲骨文中可以辨认出马的头、颈上的鬃毛和尾巴。金文还常用几道笔画保留鬃毛的轮廓。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "马匹。",
      "type": "original"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "車馬",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「車馬」把车辆和马匹并称。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "马",
    "馬",
    "mǎ",
    "马匹",
    "车马",
    "司马"
  ],
  "parts": [
    "馬",
    "马"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》10405正",
    "20072",
    "2594",
    "33_E881",
    "27_99AC",
    "93_E75D"
  ],
  "witnesses": [
    "horse-oracle",
    "horse-bronze",
    "horse-seal",
    "horse-clerical"
  ],
  "frames": [
    {
      "id": "glyph-horse-oracle",
      "title": "甲骨文中的「馬」",
      "phase": "字形",
      "description": "甲骨字形呈马的侧面，头与颈上鬃毛容易辨认。",
      "glyph": "horse-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "horse-oracle",
        "ratio": 0.5201,
        "boxes": [
          {
            "label": "马头",
            "x": 0,
            "y": 0,
            "w": 67,
            "h": 17
          },
          {
            "label": "鬃毛",
            "x": 57,
            "y": 19,
            "w": 43,
            "h": 31
          }
        ]
      },
      "evidence": "《甲骨文合集》20072",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ]
    },
    {
      "id": "glyph-horse-bronze",
      "visual": "character",
      "glyph": "horse-bronze",
      "title": "铜器上的「馬」",
      "phase": "字形",
      "description": "铜器上的字形仍保留马的轮廓和鬃毛，线条与甲骨文的刻写有所不同。",
      "evidence": "商代晚期 · 戊寅作父丁方鼎 · 集成2594",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "horse-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-horse-seal",
      "title": "《说文》小篆「馬」",
      "phase": "字形",
      "description": "小篆用规整的笔画组织马头、鬃毛和足尾等形体。",
      "glyph": "horse-seal",
      "visual": "character",
      "compareWith": "horse-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "《说文解字》馬部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ]
    },
    {
      "id": "glyph-horse-clerical",
      "visual": "character",
      "glyph": "horse-clerical",
      "title": "帛书隶书中的「馬」",
      "phase": "字形",
      "description": "马王堆帛书目录中的早期隶书字形可与小篆对照，观察笔画的简省。",
      "evidence": "《五十二病方》目录 · 秦代著录",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "horse-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「马」",
      "phase": "字义",
      "description": "「車馬」把车辆和马匹并称。",
      "display": "車馬",
      "visual": "text",
      "highlightChar": "馬",
      "evidence": "《甲骨文合集》10405正",
      "citations": [
        {
          "label": "《甲骨文合集》10405正",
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
      "text": "車馬",
      "citation": "《甲骨文合集》10405正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "車馬"
    }
  ],
  "relations": [
    {
      "label": "馬",
      "type": "繁体",
      "note": "简体写作「马」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 馬",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%A6%AC",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》10405正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%A6%AC",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "《甲骨文合集》20072",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=43.E37B",
      "note": "中研院小學堂字形资料 · 乙192 𠂤組，《甲骨文合集》20072，字形 43.E37B"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 戊寅作父丁方鼎 · 集成2594 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%A6%AC/jinwen",
      "note": "档案材料 · 商代晚期 · 戊寅作父丁方鼎 · 集成2594 · 来源编号 33_E881；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-38.woff2，slot 0"
    },
    {
      "id": "artifact-seal",
      "label": "《说文解字》 · 馬部",
      "url": "https://www.zdic.net/hans/%E9%A6%AC/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 馬部，字形 27.99AC"
    },
    {
      "id": "artifact-clerical",
      "label": "秦 · 五十二病方.目錄 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=93.E75D",
      "note": "档案材料 · 秦 · 五十二病方.目錄 · 来源编号 93_E75D；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-53.woff2，slot 0"
    }
  ]
},
{
  "id": "sheep",
  "title": "羊",
  "pinyin": "yáng",
  "shortGloss": "羊。古文字中有借作「祥」的用法。",
  "summary": "早期的「羊」画的是带角的羊头。看上方对称的两笔，可以辨认形体里特意画出的羊角。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "animal",
      "type": "original",
      "label": "本义",
      "gloss": "指羊这种动物。",
      "examples": [
        "heji-738"
      ]
    },
    {
      "sourceId": "form-and-meaning",
      "frame": 4,
      "highlight": "不羊莫大焉",
      "id": "auspicious",
      "type": "loan",
      "label": "通读「祥」",
      "gloss": "表示吉祥。「不羊」读作「不祥」。",
      "examples": [
        "ancient-example"
      ],
      "searchMatch": {
        "terms": [
          "祥",
          "吉祥",
          "不祥"
        ],
        "label": "铭文中通读作「祥」"
      }
    }
  ],
  "aliases": [
    "羊",
    "yáng",
    "羊角"
  ],
  "parts": [
    "羊"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "中山王方壶铭文",
    "《甲骨文合集》738正",
    "19863",
    "1106",
    "31_F643",
    "27_7F8A",
    "91_F4D5"
  ],
  "witnesses": [
    "sheep-oracle",
    "sheep-bronze",
    "sheep-seal",
    "sheep-clerical"
  ],
  "frames": [
    {
      "id": "glyph-sheep-oracle",
      "title": "甲骨文中的「羊」",
      "phase": "字形",
      "description": "甲骨字形上部的对称笔画取羊头上的一双角。",
      "glyph": "sheep-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "sheep-oracle",
        "ratio": 0.6908,
        "boxes": [
          {
            "label": "羊角",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 47
          }
        ]
      },
      "evidence": "《甲骨文合集》19863",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ]
    },
    {
      "id": "glyph-sheep-bronze",
      "visual": "character",
      "glyph": "sheep-bronze",
      "title": "铜器上的「羊」",
      "phase": "字形",
      "description": "这件羊鼎上的金文字例也保留上方的角形和居中的纵向笔画。",
      "evidence": "商代晚期 · 羊鼎 · 集成1106",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "sheep-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-sheep-seal",
      "title": "《说文》小篆「羊」",
      "phase": "字形",
      "description": "小篆把羊角等构形成分组织成匀整而对称的笔画。",
      "glyph": "sheep-seal",
      "visual": "character",
      "compareWith": "sheep-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "《说文解字》羊部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ]
    },
    {
      "id": "glyph-sheep-clerical",
      "visual": "character",
      "glyph": "sheep-clerical",
      "title": "帛书隶书中的「羊」",
      "phase": "字形",
      "description": "西汉帛书字例中，规整的篆形转为舒展的隶书笔势。",
      "evidence": "西汉 · 《春秋事语》20",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "sheep-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "中山王方壶上的「不羊」",
      "phase": "字义",
      "description": "「不羊」读作「不祥」，「不羊莫大焉」意为没有比这更不祥的事。",
      "display": "不羊莫大焉",
      "visual": "text",
      "highlightChar": "羊",
      "evidence": "中山王方壶铭文",
      "citations": [
        {
          "label": "中山王方壶铭文",
          "sourceId": "ancient-example"
        }
      ],
      "sourceIds": [
        "ancient-example"
      ]
    },
    {
      "id": "example-heji-738",
      "title": "卜辞中的「三羊」",
      "phase": "字义",
      "description": "卜辞列出用作燎祭的三只羊、两头猪和三条狗。「三羊」指三只羊。",
      "display": "三羊、二豖、三犬",
      "visual": "text",
      "highlightChar": "羊",
      "evidence": "《甲骨文合集》738正",
      "citations": [
        {
          "label": "《甲骨文合集》738正",
          "sourceId": "heji-738"
        }
      ],
      "sourceIds": [
        "heji-738"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "不羊莫大焉",
      "citation": "中山王方壶铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "不羊莫大焉"
    },
    {
      "id": "heji-738",
      "text": "三羊、二豖、三犬",
      "citation": "《甲骨文合集》738正",
      "sourceId": "heji-738",
      "frame": 5,
      "highlight": "三羊、二豖、三犬"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 羊",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%BE%8A",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "中山王方壶铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%BE%8A",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "heji-738",
      "label": "《甲骨文合集》738正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%BE%8A",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "《甲骨文合集》19863",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=41.F7F3",
      "note": "中研院小學堂字形资料 · 乙146 𠂤組，《甲骨文合集》19863，字形 41.F7F3"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 羊鼎 · 集成1106 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%BE%8A/jinwen",
      "note": "档案材料 · 商代晚期 · 羊鼎 · 集成1106 · 来源编号 31_F643；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-11.woff2，slot 0"
    },
    {
      "id": "artifact-seal",
      "label": "《说文解字》 · 羊部",
      "url": "https://www.zdic.net/hans/%E7%BE%8A/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 羊部，字形 27.7F8A"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 春秋事語20 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%BE%8A/lishu",
      "note": "档案材料 · 西漢 · 春秋事語20 · 来源编号 91_F4D5；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-15.woff2，slot 0"
    }
  ]
}
);

// Curated 目、耳 lessons retain the existing routes.
window.ANCIENT_ENTRIES.push(
{
  "id": "eye",
  "title": "目",
  "pinyin": "mù",
  "shortGloss": "眼睛。也可表示观看、察看。",
  "summary": "甲骨文和金文都保留了眼睛的轮廓。金文中已见把眼形竖起的写法，战国文字多沿用竖形。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "眼睛。也可表示观看、察看。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王其疒目",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「疒目」指眼睛有病，卜问的是商王的眼疾。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "目",
    "mù",
    "mu",
    "眼",
    "眼睛",
    "眼目",
    "察看"
  ],
  "parts": [
    "目"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》165正",
    "41_F45F",
    "31_F37B",
    "27_76EE",
    "91_F375",
    "京津183 · 合集2167",
    "西周早期 · 目爵 · 集成7494",
    "說文‧目部",
    "西漢 · 春秋事語21"
  ],
  "witnesses": [
    "eye-oracle",
    "eye-bronze",
    "eye-seal",
    "eye-clerical"
  ],
  "frames": [
    {
      "id": "glyph-eye-oracle",
      "title": "甲骨文里的「目」",
      "phase": "构形",
      "description": "眼形斜置，中间的弯笔表现眼睛内部的形态。",
      "glyph": "eye-oracle",
      "visual": "character",
      "evidence": "《甲骨文合集》2167",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "eye-oracle",
        "ratio": 0.7742,
        "boxes": [
          {
            "label": "斜置的眼形",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 75
          },
          {
            "label": "中间弯笔",
            "x": 50,
            "y": 15,
            "w": 17,
            "h": 39
          }
        ]
      }
    },
    {
      "id": "glyph-eye-bronze",
      "title": "金文里的「目」",
      "phase": "字形",
      "description": "目爵上的字形竖立，仍能看出眼睛的外廓和内侧的弯笔。该器铭的「目」用作族氏名。",
      "glyph": "eye-bronze",
      "visual": "character",
      "evidence": "西周早期 · 目爵 · 集成7494",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "eye-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-eye-seal",
      "title": "小篆里的「目」",
      "phase": "字形",
      "description": "眼睛的外廓写成竖长的圆角轮廓，内部变为横线。",
      "glyph": "eye-seal",
      "visual": "character",
      "evidence": "《说文解字》 · 目部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "eye-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-eye-clerical",
      "title": "隶书里的「目」",
      "phase": "字形",
      "description": "汉代简帛上的「目」已呈方整外框，内侧横画的笔势更接近今字。",
      "glyph": "eye-clerical",
      "visual": "character",
      "evidence": "西汉 · 春秋事语21",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "eye-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「目」",
      "phase": "字义",
      "description": "「疒目」指眼睛有病，卜问的是商王的眼疾。",
      "display": "王其疒目",
      "visual": "text",
      "highlightChar": "目",
      "evidence": "《甲骨文合集》165正",
      "citations": [
        {
          "label": "《甲骨文合集》165正",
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
      "text": "王其疒目",
      "citation": "《甲骨文合集》165正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王其疒目"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 目",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%9B%AE&sub=1",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》165正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9B%AE",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "《甲骨文合集》2167",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=41.F45F",
      "note": "京津183 · 合集2167 · 来源编号 41_F45F；原始摹本，CC0 1.0。"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 目爵 · 集成7494",
      "url": "https://www.zdic.net/hans/%E7%9B%AE/jinwen",
      "note": "西周早期 · 目爵 · 集成7494 · 来源编号 31_F37B；識印固定版本字体轮廓（bronze-6.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "《说文解字》 · 目部",
      "url": "https://www.zdic.net/hans/%E7%9B%AE/xiaozhuan",
      "note": "說文‧目部 · 来源编号 27_76EE；原始摹本，CC0 1.0。"
    },
    {
      "id": "artifact-clerical",
      "label": "西汉 · 春秋事语21",
      "url": "https://www.zdic.net/hans/%E7%9B%AE/lishu",
      "note": "西漢 · 春秋事語21 · 来源编号 91_F375；識印固定版本字体轮廓（clerical-9.woff2，slot 1）"
    }
  ]
},
{
  "id": "ear",
  "title": "耳",
  "pinyin": "ěr",
  "shortGloss": "耳朵。古书中也借作句末语气词。",
  "summary": "甲骨文和金文都用线条描出耳朵的形状。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "ear",
      "type": "original",
      "label": "本义",
      "gloss": "耳朵。卜辞以「疾耳」记耳朵有病。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "前言戲之耳",
      "id": "particle",
      "type": "loan",
      "label": "假借作语气词",
      "gloss": "放在句末，可表示「罢了」。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "耳",
    "ěr",
    "er",
    "耳朵",
    "听觉"
  ],
  "parts": [
    "耳"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《论语·阳货》「子之武城」章",
    "43_EC0A",
    "33_EEDE",
    "27_8033",
    "93_F4BC",
    "鐵138.2 · 合集13631",
    "商代晚期 · 危耳卣 · 集成4867",
    "說文‧耳部",
    "西漢 · 老子甲後209"
  ],
  "witnesses": [
    "ear-oracle",
    "ear-bronze",
    "ear-seal",
    "ear-clerical"
  ],
  "frames": [
    {
      "id": "glyph-ear-oracle",
      "title": "甲骨文里的「耳」",
      "phase": "构形",
      "description": "外侧弧线和内侧曲折轮廓，像耳朵的外形。",
      "glyph": "ear-oracle",
      "visual": "character",
      "evidence": "《甲骨文合集》13631",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "ear-oracle",
        "ratio": 1,
        "boxes": [
          {
            "label": "耳廓",
            "x": 24,
            "y": 5,
            "w": 50,
            "h": 91
          }
        ]
      }
    },
    {
      "id": "glyph-ear-bronze",
      "title": "金文里的「耳」",
      "phase": "字形",
      "description": "危耳卣的耳字保留弧形外廓，内部笔画写得更加分明。",
      "glyph": "ear-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 危耳卣 · 集成4867",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "ear-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-ear-seal",
      "title": "小篆里的「耳」",
      "phase": "字形",
      "description": "小篆将耳朵轮廓整理成长形，内部横线与右侧长笔相连。",
      "glyph": "ear-seal",
      "visual": "character",
      "evidence": "《说文解字》 · 耳部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "ear-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-ear-clerical",
      "title": "隶书里的「耳」",
      "phase": "字形",
      "description": "汉代帛书的耳字，内部横画和右侧长竖趋于方折，逐渐接近今天的写法。",
      "glyph": "ear-clerical",
      "visual": "character",
      "evidence": "西汉 · 老子甲後209",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "ear-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「耳」",
      "phase": "字义",
      "description": "「耳」在句末相当于「罢了」。孔子说先前的话只是开个玩笑。",
      "display": "前言戲之耳",
      "visual": "text",
      "highlightChar": "耳",
      "evidence": "《论语·阳货》「子之武城」章",
      "citations": [
        {
          "label": "《论语·阳货》「子之武城」章",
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
      "text": "前言戲之耳",
      "citation": "《论语·阳货》「子之武城」章",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "前言戲之耳"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 耳",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E8%80%B3&sub=1",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《论语·阳货》「子之武城」章",
      "url": "https://zh.wikisource.org/zh/論語/陽貨第十七",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "《甲骨文合集》13631",
      "url": "https://www.zdic.net/hans/%E8%80%B3/jiaguwen",
      "note": "鐵138.2 · 合集13631 · 来源编号 43_EC0A；原始摹本，CC0 1.0。"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 危耳卣 · 集成4867",
      "url": "https://www.zdic.net/hans/%E8%80%B3/jinwen",
      "note": "商代晚期 · 危耳卣 · 集成4867 · 来源编号 33_EEDE；識印固定版本字体轮廓（bronze-2.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "《说文解字》 · 耳部",
      "url": "https://www.zdic.net/hans/%E8%80%B3/xiaozhuan",
      "note": "說文‧耳部 · 来源编号 27_8033；原始摹本，CC0 1.0。"
    },
    {
      "id": "artifact-clerical",
      "label": "西汉 · 老子甲後209",
      "url": "https://www.zdic.net/hans/%E8%80%B3/lishu",
      "note": "西漢 · 老子甲後209 · 来源编号 93_F4BC；識印固定版本字体轮廓（clerical-2.woff2，slot 0）"
    }
  ]
}
);

// Curated 心、舟 lessons preserve their original player routes.
window.ANCIENT_ENTRIES.push(
{
  "id": "heart",
  "title": "心",
  "pinyin": "xīn",
  "shortGloss": "心脏。也表示心思、想法。",
  "summary": "早期字形象心脏，甲骨文的外廓下端相连。金文笔形渐繁，小篆保留心形，隶书改为便于书写的笔画。心也引申为心思、想法。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "心脏。也表示心思、想法。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王有心征",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「有心」指有某种打算，「有心征」就是有意征伐。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "心",
    "xīn",
    "忄",
    "⺗",
    "xin",
    "心脏",
    "心思"
  ],
  "parts": [
    "心",
    "忄",
    "⺗"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》6928，按通用字释读",
    "《甲骨文合集》6（甲3510，宾组）",
    "42_ECBF",
    "春秋中期 · 𦅫鎛 · 集成271",
    "bronze-33_EB49",
    "《说文解字》心部",
    "27_5FC3",
    "西汉 · 老子甲24",
    "clerical-93_EC45"
  ],
  "witnesses": [
    "heart-oracle",
    "heart-bronze",
    "heart-seal",
    "heart-clerical"
  ],
  "frames": [
    {
      "id": "glyph-heart-oracle",
      "title": "甲骨文里的「心」",
      "phase": "构形",
      "description": "《甲骨文合集》6的「心」字表现心形外廓与下端尖笔。",
      "glyph": "heart-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "heart-oracle",
        "ratio": 1,
        "boxes": [
          {
            "label": "心形外廓",
            "x": 18,
            "y": 4,
            "w": 63,
            "h": 92
          },
          {
            "label": "下端尖笔",
            "x": 44,
            "y": 74,
            "w": 20,
            "h": 22
          }
        ]
      },
      "evidence": "《甲骨文合集》6（甲3510，宾组）",
      "sourceIds": [
        "artifact-oracle",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-heart-bronze",
      "title": "金文里的「心」",
      "phase": "字形",
      "description": "「心」在金文中仍取心脏之形。这件春秋中期铜器字形可与甲骨文相对照。",
      "glyph": "heart-bronze",
      "visual": "character",
      "evidence": "春秋中期 · 𦅫鎛 · 集成271",
      "sourceIds": [
        "artifact-bronze",
        "form-and-meaning"
      ],
      "compareWith": "heart-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-heart-seal",
      "title": "小篆里的「心」",
      "phase": "字形",
      "description": "《说文》将「心」列为独立字部，篆字依旧可辨心形轮廓。",
      "glyph": "heart-seal",
      "visual": "character",
      "compareWith": "heart-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "《说文解字》心部",
      "sourceIds": [
        "artifact-seal",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-heart-clerical",
      "title": "隶书里的「心」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本24中的字形，体现了隶书的书写笔势。",
      "glyph": "heart-clerical",
      "visual": "character",
      "evidence": "西汉 · 老子甲24",
      "sourceIds": [
        "artifact-clerical",
        "form-and-meaning"
      ],
      "compareWith": "heart-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「心」",
      "phase": "字义",
      "description": "「有心」指有某种打算，「有心征」就是有意征伐。",
      "display": "王有心征",
      "visual": "text",
      "highlightChar": "心",
      "evidence": "《甲骨文合集》6928，按通用字释读",
      "citations": [
        {
          "label": "《甲骨文合集》6928，按通用字释读",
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
      "text": "王有心征",
      "citation": "《甲骨文合集》6928，按通用字释读",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王有心征"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 心",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%BF%83",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》6928，按通用字释读",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%BF%83",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "《甲骨文合集》6（甲3510，宾组）",
      "url": "https://www.zdic.net/hans/%E5%BF%83/jiaguwen",
      "note": "汉典字形资料 · 甲3510 賓組，《甲骨文合集》6，字形 42.ECBF"
    },
    {
      "id": "artifact-bronze",
      "label": "春秋中期 · 𦅫鎛 · 集成271",
      "url": "https://www.zdic.net/hans/%E5%BF%83/jinwen",
      "note": "汉典字形资料 · 春秋中期 · 𦅫鎛 · 集成271 · 字形 33_EB49；識印固定版本字体轮廓（bronze-10.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "《说文解字》心部",
      "url": "https://www.zdic.net/hans/%E5%BF%83/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 心部，字形 27.5FC3"
    },
    {
      "id": "artifact-clerical",
      "label": "西汉 · 老子甲24",
      "url": "https://www.zdic.net/hans/%E5%BF%83/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲24 · 字形 93_EC45；識印固定版本字体轮廓（clerical-14.woff2，slot 1）"
    }
  ]
},
{
  "id": "boat",
  "title": "舟",
  "pinyin": "zhōu",
  "shortGloss": "船。早期字形取自木船。",
  "summary": "早期「舟」取象于木船，长形外廓十分醒目。金文、小篆延续船形，隶书采用更为简便的书写笔势。有些字里的舟旁后来与月旁混写。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "船。早期字形取自木船。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "汎彼柏舟，亦汎其流",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「柏舟」是柏木做的船。开头两句写船随水漂流。",
      "examples": [
        "ancient-example"
      ]
    },
    {
      "sourceId": "boat-pass-usage",
      "frame": 5,
      "highlight": "屯三舟為一航",
      "id": "usage-boat-pass",
      "label": "金文用例",
      "gloss": "三艘船组成一组航行。",
      "examples": [
        "bronze-boat-pass"
      ]
    }
  ],
  "aliases": [
    "舟",
    "zhōu",
    "木船",
    "船舶",
    "乘舟",
    "舟船",
    "鄂君啟舟節",
    "鄂君启舟节"
  ],
  "parts": [
    "舟"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《诗经·邶风·柏舟》首章",
    "《甲骨文合集》11463（京津2439）",
    "42_F6F3",
    "商代晚期 · 舟丏父丁卣 · 集成5073",
    "bronze-33_E317",
    "《说文解字》舟部",
    "27_821F",
    "西汉 · 縱橫家書169",
    "clerical-93_E25B",
    "鄂君啟舟節",
    "集成12113"
  ],
  "witnesses": [
    "boat-oracle",
    "boat-bronze",
    "boat-seal",
    "boat-clerical"
  ],
  "frames": [
    {
      "id": "glyph-boat-oracle",
      "title": "甲骨文里的「舟」",
      "phase": "构形",
      "description": "京津2439的「舟」以长形外廓表现船体。",
      "glyph": "boat-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "boat-oracle",
        "ratio": 0.3918,
        "boxes": [
          {
            "label": "船体轮廓",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      },
      "evidence": "《甲骨文合集》11463（京津2439）",
      "sourceIds": [
        "artifact-oracle",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-boat-bronze",
      "title": "金文里的「舟」",
      "phase": "字形",
      "description": "商代晚期舟丏父丁卣上的「舟」，保留早期取象于船的构形。",
      "glyph": "boat-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 舟丏父丁卣 · 集成5073",
      "sourceIds": [
        "artifact-bronze",
        "form-and-meaning"
      ],
      "compareWith": "boat-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-boat-seal",
      "title": "小篆里的「舟」",
      "phase": "字形",
      "description": "《说文》列「舟」为独立字部，篆文字形仍保留船形特点。",
      "glyph": "boat-seal",
      "visual": "character",
      "compareWith": "boat-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "《说文解字》舟部",
      "sourceIds": [
        "artifact-seal",
        "form-and-meaning"
      ]
    },
    {
      "id": "glyph-boat-clerical",
      "title": "隶书里的「舟」",
      "phase": "字形",
      "description": "西汉帛书《纵横家书》169中的舟字表现出隶书的笔画形态。",
      "glyph": "boat-clerical",
      "visual": "character",
      "evidence": "西汉 · 縱橫家書169",
      "sourceIds": [
        "artifact-clerical",
        "form-and-meaning"
      ],
      "compareWith": "boat-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「舟」",
      "phase": "字义",
      "description": "「柏舟」是柏木做的船。开头两句写船随水漂流。",
      "display": "汎彼柏舟，亦汎其流",
      "visual": "text",
      "highlightChar": "舟",
      "evidence": "《诗经·邶风·柏舟》首章",
      "citations": [
        {
          "label": "《诗经·邶风·柏舟》首章",
          "sourceId": "ancient-example"
        }
      ],
      "sourceIds": [
        "ancient-example"
      ]
    },
    {
      "id": "example-bronze-boat-pass",
      "title": "古文字用例 · 舟节铭文",
      "phase": "字义",
      "description": "战国舟节中这段文字规定集合三艘船为一航，用于水路运输。",
      "display": "屯三舟為一航",
      "visual": "text",
      "highlightChar": "舟",
      "evidence": "鄂君啟舟節铭文（集成12113），按通用字释读",
      "citations": [
        {
          "label": "鄂君啟舟節铭文（集成12113），按通用字释读",
          "sourceId": "boat-pass-usage"
        }
      ],
      "sourceIds": [
        "boat-pass-usage"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "汎彼柏舟，亦汎其流",
      "citation": "《诗经·邶风·柏舟》首章",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "汎彼柏舟，亦汎其流"
    },
    {
      "id": "bronze-boat-pass",
      "text": "屯三舟為一航",
      "citation": "鄂君啟舟節铭文（集成12113），按通用字释读",
      "sourceId": "boat-pass-usage",
      "frame": 5,
      "highlight": "屯三舟為一航"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 舟",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%88%9F",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·邶风·柏舟》首章",
      "url": "https://zh.wikisource.org/zh-hant/詩經/柏舟_(邶風)",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "《甲骨文合集》11463（京津2439）",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=42.F6F3",
      "note": "中研院小學堂字形资料 · 京津2439，《甲骨文合集》11463，字形 42.F6F3"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 舟丏父丁卣 · 集成5073",
      "url": "https://www.zdic.net/hans/%E8%88%9F/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 舟丏父丁卣 · 集成5073 · 字形 33_E317；識印固定版本字体轮廓（bronze-13.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "《说文解字》舟部",
      "url": "https://www.zdic.net/hans/%E8%88%9F/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 舟部，字形 27.821F"
    },
    {
      "id": "artifact-clerical",
      "label": "西汉 · 縱橫家書169",
      "url": "https://www.zdic.net/hans/%E8%88%9F/lishu",
      "note": "汉典字形资料 · 西漢 · 縱橫家書169 · 字形 93_E25B；識印固定版本字体轮廓（clerical-17.woff2，slot 0）"
    },
    {
      "id": "boat-pass-usage",
      "label": "香港中文大学《汉语多功能字库》· 舟节铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E8%88%9F&sub=1",
      "note": "鄂君啟舟節铭文及释读。"
    }
  ]
}
);

// Curated 鳥、鼎: retain legacy lesson and chapter IDs.
window.ANCIENT_ENTRIES.push(
{
  "id": "bird",
  "title": "鸟",
  "pinyin": "niǎo",
  "shortGloss": "鸟类。早期字形呈现鸟的侧面。",
  "summary": "早期「鳥」取鸟的侧面，从一些字例里能辨认出喙和尾巴。形体里靠下的爪后来可以写成四点。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "鸟类。早期字形呈现鸟的侧面。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "乎取生芻鳥",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「乎」读作「呼」。港中大字库把「生芻鳥」释为活的雏鸟。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "鸟",
    "鳥",
    "niǎo",
    "飞禽",
    "雏鸟",
    "隹"
  ],
  "parts": [
    "鳥",
    "鸟"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》116正",
    "《甲骨文合集》11498",
    "西周早期 · 鳥壬侜鼎 · 集成2176 · 由已核验字体轮廓导出",
    "《说文解字》 · 鳥部",
    "西漢 · 老子甲36 · 由已核验字体轮廓导出"
  ],
  "witnesses": [
    "bird-oracle",
    "bird-bronze",
    "bird-seal",
    "bird-clerical"
  ],
  "frames": [
    {
      "id": "glyph-bird-oracle",
      "title": "甲骨文里的「鸟」",
      "phase": "构形",
      "description": "早期「鳥」取鸟的侧面，从一些字例里能辨认出喙和尾巴。形体里靠下的爪后来可以写成四点。",
      "glyph": "bird-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "bird-oracle",
        "ratio": 0.4667,
        "boxes": [
          {
            "label": "鸟头与喙",
            "x": 4,
            "y": 0,
            "w": 96,
            "h": 26
          }
        ]
      },
      "evidence": "《甲骨文合集》11498",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ]
    },
    {
      "id": "glyph-bird-bronze",
      "title": "金文里的「鸟」",
      "phase": "字形",
      "glyph": "bird-bronze",
      "visual": "character",
      "evidence": "西周早期 · 鳥壬侜鼎 · 集成2176 · 由已核验字体轮廓导出",
      "description": "西周早期鳥壬侜鼎上的鳥字，可与甲骨文的鸟头、鸟身和尾部对照。",
      "compareWith": "bird-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ]
    },
    {
      "id": "glyph-bird-seal",
      "title": "小篆里的「鸟」",
      "phase": "字形",
      "description": "《说文》鳥部收录的小篆，线条以篆书的笔势组织。",
      "glyph": "bird-seal",
      "visual": "character",
      "compareWith": "bird-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "《说文解字》 · 鳥部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ]
    },
    {
      "id": "glyph-bird-clerical",
      "title": "隶书里的「鸟」",
      "phase": "字形",
      "glyph": "bird-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲36 · 由已核验字体轮廓导出",
      "description": "西汉帛书《老子》甲本的鳥字，呈现隶书笔势。",
      "compareWith": "bird-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「鸟」",
      "phase": "字义",
      "description": "「乎」读作「呼」。港中大字库把「生芻鳥」释为活的雏鸟。",
      "display": "乎取生芻鳥",
      "visual": "text",
      "highlightChar": "鳥",
      "evidence": "《甲骨文合集》116正",
      "citations": [
        {
          "label": "《甲骨文合集》116正",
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
      "text": "乎取生芻鳥",
      "citation": "《甲骨文合集》116正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "乎取生芻鳥"
    }
  ],
  "relations": [
    {
      "label": "鳥",
      "type": "繁体",
      "note": "简体写作「鸟」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 鳥",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%B3%A5",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》116正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%94%9F&sub=1",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "《甲骨文合集》11498",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=42.E076",
      "note": "中研院小學堂字形资料 · 乙6672 賓組，《甲骨文合集》11498，字形 42.E076"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 鳥壬侜鼎 · 集成2176 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B3%A5/jinwen",
      "note": "档案材料 · 西周早期 · 鳥壬侜鼎 · 集成2176 · 来源编号 31_F674；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-39.woff2，slot 0"
    },
    {
      "id": "artifact-seal",
      "label": "《说文解字》 · 鳥部",
      "url": "https://www.zdic.net/hans/%E9%B3%A5/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 鳥部，字形 27.9CE5"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲36 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B3%A5/lishu",
      "note": "档案材料 · 西漢 · 老子甲36 · 来源编号 91_F522；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-54.woff2，slot 0"
    }
  ]
},
{
  "id": "cauldron",
  "title": "鼎",
  "pinyin": "dǐng",
  "shortGloss": "古代煮食或盛放食物的器具。",
  "summary": "早期「鼎」用器身、耳和足表现鼎的外形。古代的鼎有多种式样，字例里的轮廓也随之有别。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "古代煮食或盛放食物的器具。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "新異鼎",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "按刘兴隆的释读，「新異鼎」是新铸而出色的鼎。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "鼎",
    "dǐng",
    "青铜鼎",
    "三足",
    "圆鼎",
    "礼器",
    "貞",
    "贞"
  ],
  "parts": [
    "鼎"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》31000，刘兴隆释读",
    "《甲骨文合集》20577",
    "商代晚期 · 鼎方彝 · 集成9837 · 由已核验字体轮廓导出",
    "《说文解字》 · 鼎部",
    "西漢 · 老子甲後428 · 由已核验字体轮廓导出"
  ],
  "witnesses": [
    "cauldron-oracle",
    "cauldron-bronze",
    "cauldron-seal",
    "cauldron-clerical"
  ],
  "frames": [
    {
      "id": "glyph-cauldron-oracle",
      "title": "甲骨文里的「鼎」",
      "phase": "构形",
      "description": "早期「鼎」用器身、耳和足表现鼎的外形。古代的鼎有多种式样，字例里的轮廓也随之有别。",
      "glyph": "cauldron-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "cauldron-oracle",
        "ratio": 0.7736,
        "boxes": [
          {
            "label": "鼎耳",
            "x": 14,
            "y": 0,
            "w": 72,
            "h": 25
          },
          {
            "label": "鼎足",
            "x": 0,
            "y": 59,
            "w": 100,
            "h": 41
          }
        ]
      },
      "evidence": "《甲骨文合集》20577",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ]
    },
    {
      "id": "glyph-cauldron-bronze",
      "title": "金文里的「鼎」",
      "phase": "字形",
      "glyph": "cauldron-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 鼎方彝 · 集成9837 · 由已核验字体轮廓导出",
      "description": "商代晚期鼎方彝上的鼎字，用古文字的线条表现容器形态。",
      "compareWith": "cauldron-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ]
    },
    {
      "id": "glyph-cauldron-seal",
      "title": "小篆里的「鼎」",
      "phase": "字形",
      "description": "《说文》鼎部的小篆保留器形的构字线索，笔画组织更规整。",
      "glyph": "cauldron-seal",
      "visual": "character",
      "compareWith": "cauldron-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "《说文解字》 · 鼎部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ]
    },
    {
      "id": "glyph-cauldron-clerical",
      "title": "隶书里的「鼎」",
      "phase": "字形",
      "glyph": "cauldron-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲後428 · 由已核验字体轮廓导出",
      "description": "西汉帛书《老子》甲本后部的鼎字，可与小篆对照笔势。",
      "compareWith": "cauldron-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「鼎」",
      "phase": "字义",
      "description": "按刘兴隆的释读，「新異鼎」是新铸而出色的鼎。",
      "display": "新異鼎",
      "visual": "text",
      "highlightChar": "鼎",
      "evidence": "《甲骨文合集》31000，刘兴隆释读",
      "citations": [
        {
          "label": "《甲骨文合集》31000，刘兴隆释读",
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
      "text": "新異鼎",
      "citation": "《甲骨文合集》31000，刘兴隆释读",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "新異鼎"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 鼎",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%BC%8E",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》31000，刘兴隆释读",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%BC%8E",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "《甲骨文合集》20577",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=42.F068",
      "note": "中研院小學堂字形资料 · 乙9073 𠂤組，《甲骨文合集》20577，字形 42.F068"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 鼎方彝 · 集成9837 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BC%8E/jinwen",
      "note": "档案材料 · 商代晚期 · 鼎方彝 · 集成9837 · 来源编号 32_F181；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-1.woff2，slot 0"
    },
    {
      "id": "artifact-seal",
      "label": "《说文解字》 · 鼎部",
      "url": "https://www.zdic.net/hans/%E9%BC%8E/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 鼎部，字形 27.9F0E"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲後428 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BC%8E/lishu",
      "note": "档案材料 · 西漢 · 老子甲後428 · 来源编号 92_EF96；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-2.woff2，slot 0"
    }
  ]
}
);
