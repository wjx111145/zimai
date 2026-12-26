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

window.ANCIENT_ENTRIES.push(
{
  "id": "shell",
  "title": "贝",
  "pinyin": "bèi",
  "shortGloss": "海贝。古人也用贝壳作货币和赏赐物。",
  "summary": "甲骨文用贝壳的轮廓表现「貝」，里面的线条标出壳口。有些西周写法在字形下方添了两笔。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "海贝。古人也用贝壳作货币和赏赐物。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "易貝卅朋",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「易」读作「赐」，「卅」是三十，「朋」是计量贝币的单位。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "贝",
    "貝",
    "bèi",
    "贝壳",
    "海贝",
    "贝币",
    "货币",
    "何尊"
  ],
  "parts": [
    "貝",
    "贝"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "何尊器内底铭文"
  ],
  "witnesses": [
    "shell-oracle",
    "shell-bronze",
    "shell-seal",
    "shell-clerical"
  ],
  "frames": [
    {
      "id": "glyph-shell-oracle",
      "title": "甲骨文里的「贝」",
      "phase": "构形",
      "description": "甲骨文用贝壳的轮廓表现「貝」，里面的线条标出壳口。有些西周写法在字形下方添了两笔。",
      "glyph": "shell-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "shell-oracle",
        "ratio": 0.6586,
        "boxes": [
          {
            "label": "贝壳外廓",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      },
      "evidence": "《甲骨文合集》11432",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ]
    },
    {
      "id": "glyph-shell-bronze",
      "title": "金文里的「贝」",
      "phase": "字形",
      "glyph": "shell-bronze",
      "visual": "character",
      "description": "商代晚期的戊寅作父丁方鼎上，已有贝形文字。",
      "compareWith": "shell-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 戊寅作父丁方鼎 · 集成2594 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ]
    },
    {
      "id": "glyph-shell-seal",
      "title": "小篆里的「贝」",
      "phase": "字形",
      "description": "《说文》小篆的贝字下部形成两笔，线条趋于规整。",
      "glyph": "shell-seal",
      "visual": "character",
      "compareWith": "shell-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "《说文解字》 · 貝部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ]
    },
    {
      "id": "glyph-shell-clerical",
      "title": "隶书里的「贝」",
      "phase": "字形",
      "glyph": "shell-clerical",
      "visual": "character",
      "description": "《汉印徵》著录的贝字保留上方轮廓与下部笔画。",
      "compareWith": "shell-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "漢印徵 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「贝」",
      "phase": "字义",
      "description": "「易」读作「赐」，「卅」是三十，「朋」是计量贝币的单位。",
      "display": "易貝卅朋",
      "visual": "text",
      "highlightChar": "貝",
      "evidence": "何尊器内底铭文",
      "citations": [
        {
          "label": "何尊器内底铭文",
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
      "text": "易貝卅朋",
      "citation": "何尊器内底铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "易貝卅朋"
    }
  ],
  "relations": [
    {
      "label": "貝",
      "type": "繁体",
      "note": "简体写作「贝」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 貝",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B2%9D",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "何尊器内底铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B2%9D",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "《甲骨文合集》11432",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=42.ECCA",
      "note": "中研院小學堂字形资料 · 佚835，《甲骨文合集》11432，字形 42.ECCA"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 戊寅作父丁方鼎 · 集成2594 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B2%9D/jinwen",
      "note": "档案材料 · 商代晚期 · 戊寅作父丁方鼎 · 集成2594 · 来源编号 32_ECA5；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-34.woff2，slot 0"
    },
    {
      "id": "artifact-seal",
      "label": "《说文解字》 · 貝部",
      "url": "https://www.zdic.net/hans/%E8%B2%9D/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 貝部，字形 27.8C9D"
    },
    {
      "id": "artifact-clerical",
      "label": "漢印徵 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B2%9D/lishu",
      "note": "档案材料 · 漢印徵 · 来源编号 92_EAD4；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-47.woff2，slot 0"
    }
  ]
},
{
  "id": "bow",
  "title": "弓",
  "pinyin": "gōng",
  "shortGloss": "古代射箭用的弓。",
  "summary": "甲骨文字形取弓的外形。古代文字中也用作人名、族氏名。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义",
      "gloss": "古代射箭用的弓。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "彤弓指朱漆弓。",
      "sourceId": "ancient-example",
      "examples": [
        "ancient-example"
      ],
      "frame": 4,
      "highlight": "彤弓弨兮"
    }
  ],
  "aliases": [
    "弓",
    "gōng",
    "彤弓"
  ],
  "parts": [
    "弓"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《诗经·小雅·彤弓》"
  ],
  "witnesses": [
    "bow-oracle",
    "bow-bronze",
    "bow-seal",
    "bow-clerical"
  ],
  "frames": [
    {
      "id": "glyph-bow-oracle",
      "title": "甲骨文里的「弓」",
      "phase": "构形",
      "description": "取弓的外形。古文字资料中也有用作人名的实例。",
      "glyph": "bow-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "bow-oracle",
        "ratio": 2.2666666666666666,
        "boxes": [
          {
            "label": "弓形轮廓",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      },
      "evidence": "甲骨文摹本 · JGW 0934",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ]
    },
    {
      "id": "glyph-bow-bronze",
      "title": "金文里的「弓」",
      "phase": "字形",
      "glyph": "bow-bronze",
      "visual": "character",
      "description": "商代晚期爵铭所见的弓字，取弓的外形。",
      "compareWith": "bow-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 弓止止口且己爵 · 集成8843 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ]
    },
    {
      "id": "glyph-bow-seal",
      "title": "小篆里的「弓」",
      "phase": "字形",
      "glyph": "bow-seal",
      "visual": "character",
      "description": "《说文》弓部小篆的弓字，曲折的笔画组织更规整。",
      "compareWith": "bow-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧弓部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ]
    },
    {
      "id": "glyph-bow-clerical",
      "title": "隶书里的「弓」",
      "phase": "字形",
      "glyph": "bow-clerical",
      "visual": "character",
      "description": "西汉《天文杂占》的弓字，可以与小篆对照笔势。",
      "compareWith": "bow-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 天文雜占1.2 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「弓」",
      "phase": "字义",
      "description": "彤弓指朱漆弓。诗中写收到彤弓而珍藏。",
      "display": "彤弓弨兮",
      "visual": "text",
      "highlightChar": "弓",
      "evidence": "《诗经·小雅·彤弓》",
      "citations": [
        {
          "label": "《诗经·小雅·彤弓》",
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
      "text": "彤弓弨兮",
      "citation": "《诗经·小雅·彤弓》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "彤弓弨兮"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 弓",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E5%BC%93",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·小雅·彤弓》",
      "url": "https://ctext.org/book-of-poetry/tong-gong/zh",
      "note": "古籍原文。"
    },
    {
      "id": "artifact-oracle",
      "label": "甲骨文摹本 · JGW 0934",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0934.svg",
      "note": "Qing-sheng Li and Yu-lin Bian (2026), Oracle Bone Glyphs: Parametric Vector Dataset (v0.3), doi:10.5281/zenodo.22467946 · JGW 0934"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 弓止止口且己爵 · 集成8843 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%BC%93/jinwen",
      "note": "档案材料 · 商代晚期 · 弓止止口且己爵 · 集成8843 · 来源编号 33_F5E9；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-2.woff2，slot 0"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧弓部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%BC%93/xiaozhuan",
      "note": "档案材料 · 說文‧弓部 · 来源编号 27_5F13；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 天文雜占1.2 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%BC%93/lishu",
      "note": "档案材料 · 西漢 · 天文雜占1.2 · 来源编号 94_E10D；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-4.woff2，slot 0"
    }
  ]
}
);

// Curated 大、泉、土、石 lessons.
window.ANCIENT_ENTRIES.push(
{
  "id": "large",
  "title": "大",
  "pinyin": "dà",
  "shortGloss": "成年人。引申为大小的「大」。",
  "summary": "古文字画出成人正面站立的样子，两臂分别垂在身侧。由成人比孩童年长、身量高，引申出「大」义。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "adult",
      "type": "original",
      "label": "本义",
      "gloss": "成年人，与小孩相对。"
    },
    {
      "sourceId": "form-and-meaning",
      "frame": 4,
      "highlight": "大鐘八聿",
      "id": "size",
      "type": "extended",
      "label": "引申义",
      "gloss": "形容体量、范围等大。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "大",
    "dà",
    "da",
    "成人",
    "大小"
  ],
  "parts": [
    "大"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "郘钟铭文",
    "《甲骨文合集》31198",
    "商代晚期 · 大禾方鼎 · 集成1472",
    "《说文解字》 · 大部",
    "新莽 · 新嘉量二"
  ],
  "witnesses": [
    "large-oracle",
    "large-bronze",
    "large-seal",
    "large-clerical"
  ],
  "frames": [
    {
      "id": "glyph-large-oracle",
      "title": "甲骨文里的「大」",
      "phase": "构形",
      "description": "古文字画出成人正面站立的样子，两臂分别垂在身侧。由成人比孩童年长、身量高，引申出「大」义。",
      "glyph": "large-oracle",
      "visual": "character",
      "evidence": "《甲骨文合集》31198",
      "sourceIds": [
        "artifact-large-oracle",
        "form-and-meaning"
      ],
      "shapeMarks": {
        "glyph": "large-oracle",
        "ratio": 0.4569,
        "boxes": [
          {
            "label": "两臂",
            "x": 0,
            "y": 24,
            "w": 100,
            "h": 29
          },
          {
            "label": "两腿",
            "x": 17,
            "y": 54,
            "w": 71,
            "h": 46
          }
        ]
      }
    },
    {
      "id": "glyph-large-bronze",
      "title": "金文里的「大」",
      "phase": "字形",
      "description": "商代晚期大禾方鼎的字形延续正面人形。",
      "glyph": "large-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 大禾方鼎 · 集成1472",
      "sourceIds": [
        "artifact-large-bronze",
        "form-and-meaning"
      ],
      "compareWith": "large-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-large-seal",
      "title": "小篆里的「大」",
      "phase": "字形",
      "description": "小篆里的大仍表现展开的手臂和双腿。",
      "glyph": "large-seal",
      "visual": "character",
      "evidence": "《说文解字》 · 大部",
      "sourceIds": [
        "artifact-large-seal",
        "form-and-meaning"
      ],
      "compareWith": "large-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-large-clerical",
      "title": "隶书里的「大」",
      "phase": "字形",
      "description": "新莽新嘉量上的大字展示隶书笔势。",
      "glyph": "large-clerical",
      "visual": "character",
      "evidence": "新莽 · 新嘉量二",
      "sourceIds": [
        "artifact-large-clerical",
        "form-and-meaning"
      ],
      "compareWith": "large-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「大」",
      "phase": "字义",
      "description": "「大」在「大鐘」里形容钟的体量。",
      "display": "大鐘八聿",
      "visual": "text",
      "highlightChar": "大",
      "evidence": "郘钟铭文",
      "citations": [
        {
          "label": "郘钟铭文",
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
      "text": "大鐘八聿",
      "citation": "郘钟铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "大鐘八聿"
    }
  ],
  "relations": [
    {
      "sourceId": "form-and-meaning",
      "label": "亣",
      "type": "字书所记异体",
      "note": "《说文解字》「大」条称它为古文，「亣」条称它为籀文。"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 大",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%A7",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "郘钟铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%A7",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-large-oracle",
      "label": "《甲骨文合集》31198",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=43.E63D",
      "note": "中研院小學堂字形资料 · 京津3857 無名組，《甲骨文合集》31198，字形 43.E63D"
    },
    {
      "id": "artifact-large-bronze",
      "label": "商代晚期 · 大禾方鼎 · 集成1472",
      "url": "https://www.zdic.net/hans/%E5%A4%A7/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 大禾方鼎 · 集成1472 · 字形 33_E9C8；識印固定版本字体轮廓（bronze-1.woff2，slot 0）"
    },
    {
      "id": "artifact-large-seal",
      "label": "《说文解字》 · 大部",
      "url": "https://www.zdic.net/hans/%E5%A4%A7/xiaozhuan",
      "note": "汉典字形资料 · 《说文解字》 · 大部，字形 27.5927"
    },
    {
      "id": "artifact-large-clerical",
      "label": "新莽 · 新嘉量二",
      "url": "https://www.zdic.net/hans/%E5%A4%A7/lishu",
      "note": "汉典字形资料 · 新莽 · 新嘉量二 · 字形 93_EAE2；識印固定版本字体轮廓（clerical-2.woff2，slot 1）"
    }
  ]
},
{
  "id": "spring",
  "title": "泉",
  "pinyin": "quán",
  "shortGloss": "泉水，泉源。",
  "summary": "港中大字库解释，甲金文的泉字表现水自岩穴或石缝流出。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "泉水，泉源。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "泉水流入淇河。",
      "sourceId": "ancient-example",
      "frame": 4,
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "泉",
    "quán",
    "quan",
    "泉水",
    "泉源"
  ],
  "parts": [
    "泉"
  ],
  "materialIds": [
    "《诗经·邶风·泉水》",
    "档案归字摹本 · JGW 0824",
    "戰國 · 商鞅量 · 集成10372",
    "說文‧泉部",
    "西漢 · 橐泉宮行鐙"
  ],
  "frames": [
    {
      "id": "glyph-spring-oracle",
      "title": "甲骨文里的「泉」",
      "phase": "构形",
      "description": "港中大字库解释，甲金文的泉字表现水自岩穴或石缝流出。",
      "glyph": "spring-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0824",
      "sourceIds": [
        "artifact-spring-oracle",
        "form-and-meaning"
      ],
      "shapeMarks": {
        "glyph": "spring-oracle",
        "ratio": 0.6875,
        "boxes": [
          {
            "label": "上部出水处",
            "x": 15,
            "y": 5,
            "w": 70,
            "h": 32
          },
          {
            "label": "向下的水线",
            "x": 17,
            "y": 40,
            "w": 70,
            "h": 55
          }
        ]
      }
    },
    {
      "id": "glyph-spring-bronze",
      "title": "金文里的「泉」",
      "phase": "字形",
      "description": "战国商鞅量上的泉字可见古文字的出水形态。",
      "glyph": "spring-bronze",
      "visual": "character",
      "evidence": "戰國 · 商鞅量 · 集成10372",
      "sourceIds": [
        "artifact-spring-bronze",
        "form-and-meaning"
      ],
      "compareWith": "spring-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-spring-seal",
      "title": "小篆里的「泉」",
      "phase": "字形",
      "description": "《说文》泉部以流出成川形来解释字形。",
      "glyph": "spring-seal",
      "visual": "character",
      "evidence": "說文‧泉部",
      "sourceIds": [
        "artifact-spring-seal",
        "form-and-meaning"
      ],
      "compareWith": "spring-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-spring-clerical",
      "title": "隶书里的「泉」",
      "phase": "字形",
      "description": "西汉橐泉宫行镫的泉字呈现隶书的书写笔势。",
      "glyph": "spring-clerical",
      "visual": "character",
      "evidence": "西漢 · 橐泉宮行鐙",
      "sourceIds": [
        "artifact-spring-clerical",
        "form-and-meaning"
      ],
      "compareWith": "spring-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「泉」",
      "phase": "字义",
      "description": "泉水流入淇河。",
      "display": "毖彼泉水，亦流于淇",
      "visual": "text",
      "highlightChar": "泉",
      "evidence": "《诗经·邶风·泉水》",
      "citations": [
        {
          "label": "《诗经·邶风·泉水》",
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
      "text": "毖彼泉水，亦流于淇",
      "citation": "《诗经·邶风·泉水》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "毖彼泉水，亦流于淇"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 泉",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%B3%89",
      "note": "形义解说与文例。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·邶风·泉水》",
      "url": "https://zh.wikisource.org/wiki/詩經/泉水",
      "note": "引文及释读。"
    },
    {
      "id": "artifact-spring-oracle",
      "label": "档案归字摹本 · JGW 0824",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0824.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「泉」，编号 0824；原始 SVG 未改动"
    },
    {
      "id": "artifact-spring-bronze",
      "label": "戰國 · 商鞅量 · 集成10372",
      "url": "https://www.zdic.net/hans/%E6%B3%89/jinwen",
      "note": "汉典字形资料 · 戰國 · 商鞅量 · 集成10372 · 字形 38_E75F；識印固定版本字体轮廓（bronze-7.woff2，slot 1）"
    },
    {
      "id": "artifact-spring-seal",
      "label": "說文‧泉部",
      "url": "https://www.zdic.net/hans/%E6%B3%89/xiaozhuan",
      "note": "汉典字形资料 · 說文‧泉部 · 字形 27_6CC9；識印固定版本字体轮廓（seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-spring-clerical",
      "label": "西漢 · 橐泉宮行鐙",
      "url": "https://www.zdic.net/hans/%E6%B3%89/lishu",
      "note": "汉典字形资料 · 西漢 · 橐泉宮行鐙 · 字形 93_F236；識印固定版本字体轮廓（clerical-10.woff2，slot 0）"
    }
  ],
  "witnesses": [
    "spring-oracle",
    "spring-bronze",
    "spring-seal",
    "spring-clerical"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ]
},
{
  "id": "earth",
  "title": "土",
  "pinyin": "tǔ",
  "shortGloss": "土堆，引申为土地。",
  "summary": "一种解释认为古文字表现地面隆起的土块；另一种解释认为与祭祀土地的神主有关。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "土堆，引申为土地。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "占问西土的收成，判断为吉。",
      "sourceId": "ancient-example",
      "frame": 4,
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "土",
    "tǔ",
    "tu",
    "土地",
    "土堆"
  ],
  "parts": [
    "土"
  ],
  "materialIds": [
    "《甲骨文合集》36975",
    "档案归字摹本 · JGW 0970",
    "春秋早期 · 元戈 · 集成10809",
    "說文‧土部",
    "西漢 · 老子甲57"
  ],
  "frames": [
    {
      "id": "glyph-earth-oracle",
      "title": "甲骨文里的「土」",
      "phase": "构形",
      "description": "一种解释认为古文字表现地面隆起的土块；另一种解释认为与祭祀土地的神主有关。",
      "glyph": "earth-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0970",
      "sourceIds": [
        "artifact-earth-oracle",
        "form-and-meaning"
      ],
      "shapeMarks": {
        "glyph": "earth-oracle",
        "ratio": 0.7857142857142857,
        "boxes": [
          {
            "label": "隆起的形体",
            "x": 24,
            "y": 13,
            "w": 53,
            "h": 68
          },
          {
            "label": "底部横线",
            "x": 12,
            "y": 79,
            "w": 75,
            "h": 12
          }
        ]
      }
    },
    {
      "id": "glyph-earth-bronze",
      "title": "金文里的「土」",
      "phase": "字形",
      "description": "春秋元戈的土字可与甲骨字例的轮廓对照。",
      "glyph": "earth-bronze",
      "visual": "character",
      "evidence": "春秋早期 · 元戈 · 集成10809",
      "sourceIds": [
        "artifact-earth-bronze",
        "form-and-meaning"
      ],
      "compareWith": "earth-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-earth-seal",
      "title": "小篆里的「土」",
      "phase": "字形",
      "description": "小篆的土字有上下横画。",
      "glyph": "earth-seal",
      "visual": "character",
      "evidence": "說文‧土部",
      "sourceIds": [
        "artifact-earth-seal",
        "form-and-meaning"
      ],
      "compareWith": "earth-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-earth-clerical",
      "title": "隶书里的「土」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本的土字可见隶书笔势。",
      "glyph": "earth-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲57",
      "sourceIds": [
        "artifact-earth-clerical",
        "form-and-meaning"
      ],
      "compareWith": "earth-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「土」",
      "phase": "字义",
      "description": "占问西土的收成，判断为吉。",
      "display": "西土受年，吉",
      "visual": "text",
      "highlightChar": "土",
      "evidence": "《甲骨文合集》36975",
      "citations": [
        {
          "label": "《甲骨文合集》36975",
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
      "text": "西土受年，吉",
      "citation": "《甲骨文合集》36975",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "西土受年，吉"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 土",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%9C%9F",
      "note": "形义解说与文例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》36975",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%9C%9F",
      "note": "引文及释读。"
    },
    {
      "id": "artifact-earth-oracle",
      "label": "档案归字摹本 · JGW 0970",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0970.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「土」，编号 0970；原始 SVG 未改动"
    },
    {
      "id": "artifact-earth-bronze",
      "label": "春秋早期 · 元戈 · 集成10809",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=31.E7D8",
      "note": "汉典字形资料 · 春秋早期 · 元戈 · 集成10809 · 字形 31_E7D8；識印固定版本字体轮廓（bronze-9.woff2，slot 0）"
    },
    {
      "id": "artifact-earth-seal",
      "label": "說文‧土部",
      "url": "https://www.zdic.net/hans/%E5%9C%9F/xiaozhuan",
      "note": "汉典字形资料 · 說文‧土部 · 字形 27_571F；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "artifact-earth-clerical",
      "label": "西漢 · 老子甲57",
      "url": "https://www.zdic.net/hans/%E5%9C%9F/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲57 · 字形 94_E4C7；識印固定版本字体轮廓（clerical-13.woff2，slot 1）"
    }
  ],
  "witnesses": [
    "earth-oracle",
    "earth-bronze",
    "earth-seal",
    "earth-clerical"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ]
},
{
  "id": "stone",
  "title": "石",
  "pinyin": "shí",
  "shortGloss": "石头；又可作重量单位。",
  "summary": "早期字形有学者解释为石磬，后来出现附加的口形；《说文》则释为山石。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "石头；又可作重量单位。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "卜辞中的石字按港中大字库释读作石头。",
      "sourceId": "ancient-example",
      "frame": 4,
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "石",
    "shí",
    "shi",
    "石头",
    "石磬"
  ],
  "parts": [
    "石"
  ],
  "materialIds": [
    "《甲骨文合集》7695正",
    "档案归字摹本 · JGW 0684",
    "西周中期 · 己侯貉子簋蓋 · 集成3977",
    "說文‧石部",
    "西漢 · 老子乙前43上"
  ],
  "frames": [
    {
      "id": "glyph-stone-oracle",
      "title": "甲骨文里的「石」",
      "phase": "构形",
      "description": "早期字形有学者解释为石磬，后来出现附加的口形；《说文》则释为山石。",
      "glyph": "stone-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0684",
      "sourceIds": [
        "artifact-stone-oracle",
        "form-and-meaning"
      ],
      "shapeMarks": {
        "glyph": "stone-oracle",
        "ratio": 0.7428571428571429,
        "boxes": [
          {
            "label": "上部曲折笔画",
            "x": 16,
            "y": 5,
            "w": 72,
            "h": 35
          },
          {
            "label": "左下框形",
            "x": 12,
            "y": 35,
            "w": 40,
            "h": 40
          }
        ]
      }
    },
    {
      "id": "glyph-stone-bronze",
      "title": "金文里的「石」",
      "phase": "字形",
      "description": "西周己侯貉子簋盖上的石字可对照甲骨字形。",
      "glyph": "stone-bronze",
      "visual": "character",
      "evidence": "西周中期 · 己侯貉子簋蓋 · 集成3977",
      "sourceIds": [
        "artifact-stone-bronze",
        "form-and-meaning"
      ],
      "compareWith": "stone-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-stone-seal",
      "title": "小篆里的「石」",
      "phase": "字形",
      "description": "《说文》以山石解释小篆字形。",
      "glyph": "stone-seal",
      "visual": "character",
      "evidence": "說文‧石部",
      "sourceIds": [
        "artifact-stone-seal",
        "form-and-meaning"
      ],
      "compareWith": "stone-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-stone-clerical",
      "title": "隶书里的「石」",
      "phase": "字形",
      "description": "西汉帛书《老子》乙本的石字展示书写笔势。",
      "glyph": "stone-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子乙前43上",
      "sourceIds": [
        "artifact-stone-clerical",
        "form-and-meaning"
      ],
      "compareWith": "stone-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「石」",
      "phase": "字义",
      "description": "卜辞中的石字按港中大字库释读作石头。",
      "display": "貞，戊有石",
      "visual": "text",
      "highlightChar": "石",
      "evidence": "《甲骨文合集》7695正",
      "citations": [
        {
          "label": "《甲骨文合集》7695正",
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
      "text": "貞，戊有石",
      "citation": "《甲骨文合集》7695正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "貞，戊有石"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 石",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9F%B3",
      "note": "形义解说与文例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》7695正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9F%B3",
      "note": "引文及释读。"
    },
    {
      "id": "artifact-stone-oracle",
      "label": "档案归字摹本 · JGW 0684",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0684.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「石」，编号 0684；原始 SVG 未改动"
    },
    {
      "id": "artifact-stone-bronze",
      "label": "西周中期 · 己侯貉子簋蓋 · 集成3977",
      "url": "https://www.zdic.net/hans/%E7%9F%B3/jinwen",
      "note": "汉典字形资料 · 西周中期 · 己侯貉子簋蓋 · 集成3977 · 字形 33_E7B2；識印固定版本字体轮廓（bronze-8.woff2，slot 0）"
    },
    {
      "id": "artifact-stone-seal",
      "label": "說文‧石部",
      "url": "https://www.zdic.net/hans/%E7%9F%B3/xiaozhuan",
      "note": "汉典字形资料 · 說文‧石部 · 字形 27_77F3；識印固定版本字体轮廓（seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-stone-clerical",
      "label": "西漢 · 老子乙前43上",
      "url": "https://www.zdic.net/hans/%E7%9F%B3/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前43上 · 字形 93_E689；識印固定版本字体轮廓（clerical-11.woff2，slot 0）"
    }
  ],
  "witnesses": [
    "stone-oracle",
    "stone-bronze",
    "stone-seal",
    "stone-clerical"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ]
}
);

// Curated 足、止、又: four source-linked scripts with existing scene artwork.
window.ANCIENT_ENTRIES.push(
{
  "id": "foot",
  "title": "足",
  "pinyin": "zú",
  "shortGloss": "脚。也表示足够。",
  "summary": "「足」的早期构形可见脚掌与上部形体。部分甲骨文字形与「正」相近，金文上部常见围合形，下部为「止」。",
  "meanings": [
    {
      "sourceId": "form-and-meaning",
      "frame": 0,
      "id": "definition",
      "label": "释义",
      "gloss": "脚。也表示足够。"
    },
    {
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "則忠敬不足",
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「不足」指不够。上文说君主不亲近大臣，大臣的忠心和恭敬便会不足。",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "足",
    "zú",
    "止",
    "zu",
    "脚",
    "脚趾",
    "足够"
  ],
  "parts": [
    "足",
    "止"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《上海博物馆藏战国楚竹书（一）·缁衣》简11",
    "甲骨文档案归字摹本 · JGW 0137",
    "西周中期 · 𤼈鐘 · 集成248",
    "說文‧足部",
    "西漢 · 老子甲20"
  ],
  "witnesses": [
    "foot-oracle",
    "foot-bronze",
    "foot-seal",
    "foot-clerical"
  ],
  "frames": [
    {
      "id": "glyph-foot-oracle",
      "title": "甲骨文里的「足」",
      "phase": "构形",
      "description": "JGW 0137 档案归入「足」；下部呈脚掌形，上部围合形与「正」的部分早期写法相近。",
      "glyph": "foot-oracle",
      "visual": "character",
      "evidence": "甲骨文档案归字摹本 · JGW 0137",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "foot-oracle",
        "ratio": 0.5945945945945946,
        "boxes": [
          {
            "label": "围合形",
            "x": 13,
            "y": 8,
            "w": 72,
            "h": 37
          },
          {
            "label": "下部止形",
            "x": 13,
            "y": 45,
            "w": 62,
            "h": 47
          }
        ]
      }
    },
    {
      "id": "glyph-foot-bronze",
      "title": "金文里的「足」",
      "phase": "字形",
      "description": "西周𤼈鐘的足字，上部收拢为圆形，下部保留「止」形。",
      "glyph": "foot-bronze",
      "visual": "character",
      "evidence": "西周中期 · 𤼈鐘 · 集成248",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "shapeMarks": {
        "glyph": "foot-bronze",
        "ratio": 1,
        "boxes": [
          {
            "label": "上部圆形",
            "x": 25,
            "y": 6,
            "w": 47,
            "h": 23
          },
          {
            "label": "下部止形",
            "x": 27,
            "y": 32,
            "w": 47,
            "h": 62
          }
        ]
      }
    },
    {
      "id": "glyph-foot-seal",
      "title": "小篆里的「足」",
      "phase": "字形",
      "description": "《说文》足部的小篆把上下部件连写，保留足与止的构形线索。",
      "glyph": "foot-seal",
      "visual": "character",
      "evidence": "說文‧足部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "foot-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-foot-clerical",
      "title": "隶书里的「足」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本中的足字，笔画转折趋平直。",
      "glyph": "foot-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲20",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "foot-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「足」",
      "phase": "字义",
      "description": "「不足」指不够。上文说君主不亲近大臣，大臣的忠心和恭敬便会不足。",
      "display": "則忠敬不足",
      "visual": "text",
      "highlightChar": "足",
      "evidence": "《上海博物馆藏战国楚竹书（一）·缁衣》简11",
      "citations": [
        {
          "label": "《上海博物馆藏战国楚竹书（一）·缁衣》简11",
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
      "text": "則忠敬不足",
      "citation": "《上海博物馆藏战国楚竹书（一）·缁衣》简11",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "則忠敬不足"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 足",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B6%B3",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《上海博物馆藏战国楚竹书（一）·缁衣》简11",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B6%B3",
      "note": "引文或释读参见所链接资料。"
    },
    {
      "id": "artifact-oracle",
      "label": "甲骨文档案归字摹本 · JGW 0137",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0137.svg",
      "note": "档案字形编号 0137 · CC-BY-4.0"
    },
    {
      "id": "artifact-bronze",
      "label": "西周中期 · 𤼈鐘 · 集成248",
      "url": "https://www.zdic.net/hans/%E8%B6%B3/jinwen",
      "note": "档案字形编号 31_EA40 · CC0-1.0"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧足部",
      "url": "https://www.zdic.net/hans/%E8%B6%B3/xiaozhuan",
      "note": "档案字形编号 27_8DB3 · CC0-1.0"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲20",
      "url": "https://www.zdic.net/hans/%E8%B6%B3/lishu",
      "note": "档案字形编号 91_EBB5 · CC0-1.0"
    }
  ]
},
{
  "id": "stop",
  "title": "止",
  "pinyin": "zhǐ",
  "shortGloss": "脚掌；后来也表示停止。",
  "summary": "古文字取脚掌的形象，是「趾」的初文。后来也用于停止。",
  "aliases": [
    "止",
    "zhi",
    "zhǐ",
    "脚掌",
    "停止"
  ],
  "parts": [
    "止"
  ],
  "relations": [],
  "meanings": [
    {
      "id": "definition",
      "label": "本义",
      "gloss": "脚掌。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "知道适可而止，就不会陷入危险。这里的「止」指停止。",
      "frame": 4,
      "sourceId": "ancient-example",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 止",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%AD%A2",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "马王堆帛书《老子》甲本·德经",
      "url": "https://ctext.org/text.pl?if=gb&node=82995&remap=gb&show=parallel",
      "note": "文例及释读。"
    },
    {
      "id": "artifact-oracle",
      "label": "甲骨文档案归字摹本 · JGW 0097",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0097.svg",
      "note": "档案字形编号 0097 · CC-BY-4.0"
    },
    {
      "id": "artifact-bronze",
      "label": "西周晚期 · 琱生簋 · 集成4292",
      "url": "https://www.zdic.net/hans/%E6%AD%A2/jinwen",
      "note": "档案字形编号 31_E707 · CC0-1.0"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧止部",
      "url": "https://www.zdic.net/hans/%E6%AD%A2/xiaozhuan",
      "note": "档案字形编号 27_6B62 · CC0-1.0"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲17",
      "url": "https://www.zdic.net/hans/%E6%AD%A2/lishu",
      "note": "档案字形编号 91_E83B · CC0-1.0"
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "知止不殆",
      "citation": "马王堆帛书《老子》甲本·德经",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "知止不殆"
    }
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "witnesses": [
    "stop-oracle",
    "stop-bronze",
    "stop-seal",
    "stop-clerical"
  ],
  "frames": [
    {
      "id": "glyph-stop-oracle",
      "title": "甲骨文里的「止」",
      "phase": "构形",
      "description": "早期字形像一只脚掌，脚趾向上展开。",
      "glyph": "stop-oracle",
      "visual": "character",
      "evidence": "甲骨文档案归字摹本 · JGW 0097",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "stop-oracle",
        "ratio": 0.6285714285714286,
        "boxes": [
          {
            "label": "脚掌形",
            "x": 13,
            "y": 10,
            "w": 74,
            "h": 82
          }
        ]
      }
    },
    {
      "id": "glyph-stop-bronze",
      "title": "金文里的「止」",
      "phase": "字形",
      "description": "西周琱生簋上的止字，脚掌与脚趾线条用铸刻笔画表达。",
      "glyph": "stop-bronze",
      "visual": "character",
      "evidence": "西周晚期 · 琱生簋 · 集成4292",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "stop-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-stop-seal",
      "title": "小篆里的「止」",
      "phase": "字形",
      "description": "《说文》止部的小篆，保留分叉的脚趾和向下延伸的主体。",
      "glyph": "stop-seal",
      "visual": "character",
      "evidence": "說文‧止部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "stop-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-stop-clerical",
      "title": "隶书里的「止」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本的止字，用隶书笔势组织原来的分支。",
      "glyph": "stop-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲17",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "stop-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「止」",
      "phase": "字义",
      "description": "知道适可而止，就不会陷入危险。这里的「止」指停止。",
      "display": "知止不殆",
      "visual": "text",
      "highlightChar": "止",
      "evidence": "马王堆帛书《老子》甲本·德经",
      "citations": [
        {
          "label": "马王堆帛书《老子》甲本·德经",
          "sourceId": "ancient-example"
        }
      ],
      "sourceIds": [
        "ancient-example"
      ]
    }
  ],
  "materialIds": [
    "马王堆帛书《老子》甲本·德经",
    "甲骨文档案归字摹本 · JGW 0097",
    "西周晚期 · 琱生簋 · 集成4292",
    "說文‧止部",
    "西漢 · 老子甲17"
  ]
},
{
  "id": "again",
  "title": "又",
  "pinyin": "yòu",
  "shortGloss": "右手；借作再次、更加等义。",
  "summary": "古文字取右手侧面的轮廓；后来又用作表示再次的虚词。",
  "aliases": [
    "又",
    "you",
    "yòu",
    "右手",
    "再次"
  ],
  "parts": [
    "又"
  ],
  "relations": [],
  "meanings": [
    {
      "id": "definition",
      "label": "本义",
      "gloss": "右手。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "又读作「佑」，指辅佐、帮助王。",
      "frame": 4,
      "sourceId": "ancient-example",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 又",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%88",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "天亡簋铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E6%89%8B&sub=1",
      "note": "文例及释读。"
    },
    {
      "id": "artifact-oracle",
      "label": "甲骨文档案归字摹本 · JGW 0196",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0196.svg",
      "note": "档案字形编号 0196 · CC-BY-4.0"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 又尊 · 集成5449",
      "url": "https://www.zdic.net/hans/%E5%8F%88/jinwen",
      "note": "档案字形编号 31_EEB5 · CC0-1.0"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧又部",
      "url": "https://www.zdic.net/hans/%E5%8F%88/xiaozhuan",
      "note": "档案字形编号 27_53C8 · CC0-1.0"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 天文雜占1.4",
      "url": "https://www.zdic.net/hans/%E5%8F%88/lishu",
      "note": "档案字形编号 91_F09D · CC0-1.0"
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "天亡又王",
      "citation": "天亡簋铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "天亡又王"
    }
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "witnesses": [
    "again-oracle",
    "again-bronze",
    "again-seal",
    "again-clerical"
  ],
  "frames": [
    {
      "id": "glyph-again-oracle",
      "title": "甲骨文里的「又」",
      "phase": "构形",
      "description": "早期字形取右手侧面的轮廓，手指伸出，腕部延伸。",
      "glyph": "again-oracle",
      "visual": "character",
      "evidence": "甲骨文档案归字摹本 · JGW 0196",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "again-oracle",
        "ratio": 0.3902439024390244,
        "boxes": [
          {
            "label": "手指形",
            "x": 19,
            "y": 6,
            "w": 57,
            "h": 50
          },
          {
            "label": "腕部线条",
            "x": 60,
            "y": 52,
            "w": 23,
            "h": 41
          }
        ]
      }
    },
    {
      "id": "glyph-again-bronze",
      "title": "金文里的「又」",
      "phase": "字形",
      "description": "商代晚期又尊上的又字，用铸刻线条表现手形。",
      "glyph": "again-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 又尊 · 集成5449",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "again-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-again-seal",
      "title": "小篆里的「又」",
      "phase": "字形",
      "description": "《说文》又部小篆的手指与手腕笔画经过规整。",
      "glyph": "again-seal",
      "visual": "character",
      "evidence": "說文‧又部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "again-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-again-clerical",
      "title": "隶书里的「又」",
      "phase": "字形",
      "description": "西汉帛书《天文杂占》中的又字，笔画转折渐显隶书特点。",
      "glyph": "again-clerical",
      "visual": "character",
      "evidence": "西漢 · 天文雜占1.4",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "again-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「又」",
      "phase": "字义",
      "description": "又读作「佑」，指辅佐、帮助王。",
      "display": "天亡又王",
      "visual": "text",
      "highlightChar": "又",
      "evidence": "天亡簋铭文",
      "citations": [
        {
          "label": "天亡簋铭文",
          "sourceId": "ancient-example"
        }
      ],
      "sourceIds": [
        "ancient-example"
      ]
    }
  ],
  "materialIds": [
    "天亡簋铭文",
    "甲骨文档案归字摹本 · JGW 0196",
    "商代晚期 · 又尊 · 集成5449",
    "說文‧又部",
    "西漢 · 天文雜占1.4"
  ]
}
);

// Curated wildlife lessons retain original archival scenes and archival routes.
window.ANCIENT_ENTRIES.push(
{
  "id": "dog",
  "title": "犬",
  "pinyin": "quǎn",
  "shortGloss": "狗。",
  "summary": "甲骨与金文字形取狗的侧面，常见长尾与足部。竖写的字形将足转向一侧。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义",
      "gloss": "狗。",
      "sourceId": "cuhk-dog",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "王命令员掌管犬只。",
      "sourceId": "cuhk-dog",
      "frame": 4,
      "highlight": "王令員執犬",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "犬",
    "狗",
    "犬只",
    "犭",
    "quan"
  ],
  "parts": [
    "犬"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0720",
    "西周早期或中期 · 員方鼎 · 集成2695 · 由已核验字体轮廓导出",
    "說文‧犬部 · 由已核验字体轮廓导出",
    "秦 · 五十二病方.目錄 · 由已核验字体轮廓导出",
    "員方鼎 · 《殷周金文集成》2695"
  ],
  "witnesses": [
    "dog-oracle",
    "dog-bronze",
    "dog-seal",
    "dog-clerical"
  ],
  "frames": [
    {
      "id": "glyph-dog-oracle",
      "title": "甲骨文里的「犬」",
      "phase": "构形",
      "description": "甲骨与金文字形取狗的侧面，常见长尾与足部。竖写的字形将足转向一侧。",
      "glyph": "dog-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "dog-oracle",
        "ratio": 0.575,
        "boxes": [
          {
            "label": "尾部",
            "x": 45,
            "y": 65,
            "w": 44,
            "h": 27
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0720",
      "sourceIds": [
        "cuhk-dog",
        "artifact-dog-oracle"
      ]
    },
    {
      "id": "glyph-dog-bronze",
      "title": "金文里的「犬」",
      "phase": "字形",
      "description": "員方鼎上的犬字仍保有侧立的兽形。",
      "glyph": "dog-bronze",
      "visual": "character",
      "compareWith": "dog-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期或中期 · 員方鼎 · 集成2695 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-dog",
        "artifact-dog-bronze"
      ]
    },
    {
      "id": "glyph-dog-seal",
      "title": "小篆里的「犬」",
      "phase": "字形",
      "description": "《说文》犬部的小篆将兽形组织成较规整的线条。",
      "glyph": "dog-seal",
      "visual": "character",
      "compareWith": "dog-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧犬部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-dog",
        "artifact-dog-seal"
      ]
    },
    {
      "id": "glyph-dog-clerical",
      "title": "隶书里的「犬」",
      "phase": "字形",
      "description": "《五十二病方》目录里的犬字可以与小篆并列观察笔画。",
      "glyph": "dog-clerical",
      "visual": "character",
      "compareWith": "dog-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "秦 · 五十二病方.目錄 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-dog",
        "artifact-dog-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「犬」",
      "phase": "字义",
      "description": "王命令员掌管犬只。",
      "display": "王令員執犬",
      "visual": "text",
      "highlightChar": "犬",
      "evidence": "員方鼎 · 《殷周金文集成》2695",
      "citations": [
        {
          "label": "員方鼎 · 《殷周金文集成》2695",
          "sourceId": "cuhk-dog"
        }
      ],
      "sourceIds": [
        "cuhk-dog"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "王令員執犬",
      "citation": "員方鼎 · 《殷周金文集成》2695",
      "sourceId": "cuhk-dog",
      "frame": 4,
      "highlight": "王令員執犬"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-dog",
      "label": "香港中文大学《汉语多功能字库》· 犬",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%8A%AC&sub=1",
      "note": "形义解说及所列文例释读。"
    },
    {
      "id": "artifact-dog-oracle",
      "label": "档案归字摹本 · JGW 0720",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0720.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「犬」，编号 0720；原始 SVG 未改动"
    },
    {
      "id": "artifact-dog-bronze",
      "label": "西周早期或中期 · 員方鼎 · 集成2695 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%8A%AC/jinwen",
      "note": "档案材料 · 西周早期或中期 · 員方鼎 · 集成2695 · 字形 33_E912；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-7.woff2，slot 0）"
    },
    {
      "id": "artifact-dog-seal",
      "label": "說文‧犬部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%8A%AC/xiaozhuan",
      "note": "档案材料 · 說文‧犬部 · 字形 27_72AC；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-dog-clerical",
      "label": "秦 · 五十二病方.目錄 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=93.E8A4",
      "note": "档案材料 · 秦 · 五十二病方.目錄 · 字形 93_E8A4；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-10.woff2，slot 0）"
    }
  ]
},
{
  "id": "deer",
  "title": "鹿",
  "pinyin": "lù",
  "shortGloss": "鹿，一种头上生角的兽。",
  "summary": "早期鹿字描绘带角的鹿，鹿角和身躯是常见的构形要素。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义",
      "gloss": "鹿，一种头上生角的兽。",
      "sourceId": "cuhk-deer",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「隻」读作「获」，记录捕获五只鹿。",
      "sourceId": "cuhk-deer",
      "frame": 4,
      "highlight": "隻鹿五",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "鹿",
    "鹿角",
    "逐鹿",
    "lu"
  ],
  "parts": [
    "鹿"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0710",
    "西周早期 · 命簋 · 集成4112 · 由已核验字体轮廓导出",
    "說文‧鹿部 · 由已核验字体轮廓导出",
    "西漢 · 一號墓木牌7 · 由已核验字体轮廓导出",
    "《甲骨文合集》10410正"
  ],
  "witnesses": [
    "deer-oracle",
    "deer-bronze",
    "deer-seal",
    "deer-clerical"
  ],
  "frames": [
    {
      "id": "glyph-deer-oracle",
      "title": "甲骨文里的「鹿」",
      "phase": "构形",
      "description": "早期鹿字描绘带角的鹿，鹿角和身躯是常见的构形要素。",
      "glyph": "deer-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "deer-oracle",
        "ratio": 0.725,
        "boxes": [
          {
            "label": "鹿角",
            "x": 9,
            "y": 9,
            "w": 49,
            "h": 36
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0710",
      "sourceIds": [
        "cuhk-deer",
        "artifact-deer-oracle"
      ]
    },
    {
      "id": "glyph-deer-bronze",
      "title": "金文里的「鹿」",
      "phase": "字形",
      "description": "西周命簋上的鹿字提供了金文实例，可比对鹿角与躯干的安排。",
      "glyph": "deer-bronze",
      "visual": "character",
      "compareWith": "deer-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 命簋 · 集成4112 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-deer",
        "artifact-deer-bronze"
      ]
    },
    {
      "id": "glyph-deer-seal",
      "title": "小篆里的「鹿」",
      "phase": "字形",
      "description": "《说文》鹿部的小篆将兽形收束为篆书线条。",
      "glyph": "deer-seal",
      "visual": "character",
      "compareWith": "deer-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧鹿部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-deer",
        "artifact-deer-seal"
      ]
    },
    {
      "id": "glyph-deer-clerical",
      "title": "隶书里的「鹿」",
      "phase": "字形",
      "description": "马王堆一号墓木牌上的鹿字可观察隶书的笔画组织。",
      "glyph": "deer-clerical",
      "visual": "character",
      "compareWith": "deer-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 一號墓木牌7 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-deer",
        "artifact-deer-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「鹿」",
      "phase": "字义",
      "description": "「隻」读作「获」，记录捕获五只鹿。",
      "display": "隻鹿五",
      "visual": "text",
      "highlightChar": "鹿",
      "evidence": "《甲骨文合集》10410正",
      "citations": [
        {
          "label": "《甲骨文合集》10410正",
          "sourceId": "cuhk-deer"
        }
      ],
      "sourceIds": [
        "cuhk-deer"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "隻鹿五",
      "citation": "《甲骨文合集》10410正",
      "sourceId": "cuhk-deer",
      "frame": 4,
      "highlight": "隻鹿五"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-deer",
      "label": "香港中文大学《汉语多功能字库》· 鹿",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%B9%BF&sub=1",
      "note": "形义解说及所列文例释读。"
    },
    {
      "id": "artifact-deer-oracle",
      "label": "档案归字摹本 · JGW 0710",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0710.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「鹿」，编号 0710；原始 SVG 未改动"
    },
    {
      "id": "artifact-deer-bronze",
      "label": "西周早期 · 命簋 · 集成4112 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B9%BF/jinwen",
      "note": "档案材料 · 西周早期 · 命簋 · 集成4112 · 字形 33_E8F0；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-5.woff2，slot 0）"
    },
    {
      "id": "artifact-deer-seal",
      "label": "說文‧鹿部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B9%BF/xiaozhuan",
      "note": "档案材料 · 說文‧鹿部 · 字形 27_9E7F；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-3.woff2，slot 0）"
    },
    {
      "id": "artifact-deer-clerical",
      "label": "西漢 · 一號墓木牌7 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B9%BF/lishu",
      "note": "档案材料 · 西漢 · 一號墓木牌7 · 字形 93_E856；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-8.woff2，slot 0）"
    }
  ]
},
{
  "id": "elephant",
  "title": "象",
  "pinyin": "xiàng",
  "shortGloss": "大象，后来也表示形象、抽象等。",
  "summary": "早期象字表现大象侧身的轮廓，突出它的长鼻。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义",
      "gloss": "大象，后来也表示形象、抽象等。",
      "sourceId": "cuhk-elephant",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「隻」读作「获」，表示捕获大象。",
      "sourceId": "cuhk-elephant",
      "frame": 4,
      "highlight": "隻象",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "象",
    "大象",
    "形象",
    "xiang"
  ],
  "parts": [
    "象"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0701",
    "商代晚期 · 象且辛鼎 · 集成1512 · 由已核验字体轮廓导出",
    "說文‧象部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲101 · 由已核验字体轮廓导出",
    "《甲骨文合集》10222"
  ],
  "witnesses": [
    "elephant-oracle",
    "elephant-bronze",
    "elephant-seal",
    "elephant-clerical"
  ],
  "frames": [
    {
      "id": "glyph-elephant-oracle",
      "title": "甲骨文里的「象」",
      "phase": "构形",
      "description": "早期象字表现大象侧身的轮廓，突出它的长鼻。",
      "glyph": "elephant-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "elephant-oracle",
        "ratio": 0.65,
        "boxes": [
          {
            "label": "长鼻与头部",
            "x": 12,
            "y": 8,
            "w": 80,
            "h": 29
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0701",
      "sourceIds": [
        "cuhk-elephant",
        "artifact-elephant-oracle"
      ]
    },
    {
      "id": "glyph-elephant-bronze",
      "title": "金文里的「象」",
      "phase": "字形",
      "description": "商代晚期象且辛鼎的字形是金文中的动物形象。",
      "glyph": "elephant-bronze",
      "visual": "character",
      "compareWith": "elephant-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 象且辛鼎 · 集成1512 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-elephant",
        "artifact-elephant-bronze"
      ]
    },
    {
      "id": "glyph-elephant-seal",
      "title": "小篆里的「象」",
      "phase": "字形",
      "description": "《说文》象部的小篆保留了长鼻与兽体的构形。",
      "glyph": "elephant-seal",
      "visual": "character",
      "compareWith": "elephant-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧象部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-elephant",
        "artifact-elephant-seal"
      ]
    },
    {
      "id": "glyph-elephant-clerical",
      "title": "隶书里的「象」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本的象字呈现隶书的书写形式。",
      "glyph": "elephant-clerical",
      "visual": "character",
      "compareWith": "elephant-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子甲101 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-elephant",
        "artifact-elephant-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「象」",
      "phase": "字义",
      "description": "「隻」读作「获」，表示捕获大象。",
      "display": "隻象",
      "visual": "text",
      "highlightChar": "象",
      "evidence": "《甲骨文合集》10222",
      "citations": [
        {
          "label": "《甲骨文合集》10222",
          "sourceId": "cuhk-elephant"
        }
      ],
      "sourceIds": [
        "cuhk-elephant"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "隻象",
      "citation": "《甲骨文合集》10222",
      "sourceId": "cuhk-elephant",
      "frame": 4,
      "highlight": "隻象"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-elephant",
      "label": "香港中文大学《汉语多功能字库》· 象",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E8%B1%A1&sub=1",
      "note": "形义解说及所列文例释读。"
    },
    {
      "id": "artifact-elephant-oracle",
      "label": "档案归字摹本 · JGW 0701",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0701.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「象」，编号 0701；原始 SVG 未改动"
    },
    {
      "id": "artifact-elephant-bronze",
      "label": "商代晚期 · 象且辛鼎 · 集成1512 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%A1/jinwen",
      "note": "档案材料 · 商代晚期 · 象且辛鼎 · 集成1512 · 字形 33_E87E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-10.woff2，slot 0）"
    },
    {
      "id": "artifact-elephant-seal",
      "label": "說文‧象部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%A1/xiaozhuan",
      "note": "档案材料 · 說文‧象部 · 字形 27_8C61；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-5.woff2，slot 0）"
    },
    {
      "id": "artifact-elephant-clerical",
      "label": "西漢 · 老子甲101 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%A1/lishu",
      "note": "档案材料 · 西漢 · 老子甲101 · 字形 93_E747；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-14.woff2，slot 0）"
    }
  ]
},
{
  "id": "turtle",
  "title": "龟",
  "pinyin": "guī",
  "shortGloss": "龟，有坚硬的甲壳。",
  "summary": "甲金文常画出龟的头、甲壳、足和尾，有俯视与侧视两种构形。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义",
      "gloss": "龟，有坚硬的甲壳。",
      "sourceId": "cuhk-turtle",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "说的是用龟进行占卜。",
      "sourceId": "cuhk-turtle",
      "frame": 4,
      "highlight": "用龜",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "龜",
    "龟",
    "龟甲",
    "龟卜",
    "gui"
  ],
  "parts": [
    "龜"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0962",
    "西周早期 · 龜父丙鼎 · 集成1569 · 由已核验字体轮廓导出",
    "說文‧龜部 · 由已核验字体轮廓导出",
    "西漢 · 居延簡甲115 · 由已核验字体轮廓导出",
    "《甲骨文合集》9001"
  ],
  "witnesses": [
    "turtle-oracle",
    "turtle-bronze",
    "turtle-seal",
    "turtle-clerical"
  ],
  "frames": [
    {
      "id": "glyph-turtle-oracle",
      "title": "甲骨文里的「龜」",
      "phase": "构形",
      "description": "甲金文常画出龟的头、甲壳、足和尾，有俯视与侧视两种构形。",
      "glyph": "turtle-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "turtle-oracle",
        "ratio": 0.71875,
        "boxes": [
          {
            "label": "甲壳",
            "x": 31,
            "y": 34,
            "w": 47,
            "h": 47
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0962",
      "sourceIds": [
        "cuhk-turtle",
        "artifact-turtle-oracle"
      ]
    },
    {
      "id": "glyph-turtle-bronze",
      "title": "金文里的「龜」",
      "phase": "字形",
      "description": "西周龜父丙鼎上的龜字提供金文中的龟形实例。",
      "glyph": "turtle-bronze",
      "visual": "character",
      "compareWith": "turtle-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 龜父丙鼎 · 集成1569 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-turtle",
        "artifact-turtle-bronze"
      ]
    },
    {
      "id": "glyph-turtle-seal",
      "title": "小篆里的「龜」",
      "phase": "字形",
      "description": "《说文》龜部的小篆将甲壳和四肢的线条组织为篆体。",
      "glyph": "turtle-seal",
      "visual": "character",
      "compareWith": "turtle-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧龜部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-turtle",
        "artifact-turtle-seal"
      ]
    },
    {
      "id": "glyph-turtle-clerical",
      "title": "隶书里的「龜」",
      "phase": "字形",
      "description": "西汉居延简甲115的龜字可与小篆比较笔画组合。",
      "glyph": "turtle-clerical",
      "visual": "character",
      "compareWith": "turtle-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 居延簡甲115 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-turtle",
        "artifact-turtle-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「龜」",
      "phase": "字义",
      "description": "说的是用龟进行占卜。",
      "display": "用龜",
      "visual": "text",
      "highlightChar": "龜",
      "evidence": "《甲骨文合集》9001",
      "citations": [
        {
          "label": "《甲骨文合集》9001",
          "sourceId": "cuhk-turtle"
        }
      ],
      "sourceIds": [
        "cuhk-turtle"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "用龜",
      "citation": "《甲骨文合集》9001",
      "sourceId": "cuhk-turtle",
      "frame": 4,
      "highlight": "用龜"
    }
  ],
  "relations": [
    {
      "label": "龜",
      "type": "繁体",
      "note": "繁体写作「龜」。",
      "sourceId": "cuhk-turtle"
    }
  ],
  "sources": [
    {
      "id": "cuhk-turtle",
      "label": "香港中文大学《汉语多功能字库》· 龜",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%BE%9C&sub=1",
      "note": "形义解说及所列文例释读。"
    },
    {
      "id": "artifact-turtle-oracle",
      "label": "档案归字摹本 · JGW 0962",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0962.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「龜」，编号 0962；原始 SVG 未改动"
    },
    {
      "id": "artifact-turtle-bronze",
      "label": "西周早期 · 龜父丙鼎 · 集成1569 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BE%9C/jinwen",
      "note": "档案材料 · 西周早期 · 龜父丙鼎 · 集成1569 · 字形 33_F80A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-39.woff2，slot 0）"
    },
    {
      "id": "artifact-turtle-seal",
      "label": "說文‧龜部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BE%9C/xiaozhuan",
      "note": "档案材料 · 說文‧龜部 · 字形 27_9F9C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-36.woff2，slot 0）"
    },
    {
      "id": "artifact-turtle-clerical",
      "label": "西漢 · 居延簡甲115 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BE%9C/lishu",
      "note": "档案材料 · 西漢 · 居延簡甲115 · 字形 94_E480；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-54.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "bamboo",
  "title": "竹",
  "pinyin": "zhú",
  "shortGloss": "竹子。",
  "summary": "竹的古文字常取竹枝与叶片的形态。部分甲骨字形在竹、冄之间有不同释读。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "竹子。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "用细长的竹竿在淇水垂钓。籊籊，形容竹竿细长。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "籊籊竹竿，以釣于淇",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "竹",
    "zhu",
    "zhú",
    "竹子",
    "竹竿"
  ],
  "parts": [
    "竹"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0336",
    "oracle-0336",
    "戰國晚期 · 妾子𧊒壺 · 集成9734 · 由已核验字体轮廓导出",
    "bronze-32_E0CD",
    "說文‧竹部 · 由已核验字体轮廓导出",
    "seal-27_7AF9",
    "西漢 · 一號墓竹簡283 · 由已核验字体轮廓导出",
    "clerical-92_E061"
  ],
  "witnesses": [
    "bamboo-oracle",
    "bamboo-bronze",
    "bamboo-seal",
    "bamboo-clerical"
  ],
  "frames": [
    {
      "id": "glyph-bamboo-oracle",
      "title": "甲骨文里的「竹」",
      "phase": "构形",
      "description": "JGW 0336 归在竹字下，枝叶状线条相连。这类甲骨字形也有释作冄的意见。",
      "visual": "character",
      "glyph": "bamboo-oracle",
      "evidence": "档案归字摹本 · JGW 0336",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "bamboo-oracle",
        "ratio": 0.9333333333333333,
        "boxes": [
          {
            "label": "枝叶状线条",
            "x": 14,
            "y": 13,
            "w": 72,
            "h": 76
          }
        ]
      }
    },
    {
      "id": "glyph-bamboo-bronze",
      "title": "金文里的「竹」",
      "phase": "字形",
      "description": "战国晚期壶铭中的字形，保留枝叶状的线条。",
      "visual": "character",
      "glyph": "bamboo-bronze",
      "evidence": "戰國晚期 · 妾子𧊒壺 · 集成9734 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "bamboo-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-bamboo-seal",
      "title": "小篆里的「竹」",
      "phase": "字形",
      "description": "《说文》竹部的字形可看出左右呼应的结构。",
      "visual": "character",
      "glyph": "bamboo-seal",
      "evidence": "說文‧竹部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "bamboo-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-bamboo-clerical",
      "title": "隶书里的「竹」",
      "phase": "字形",
      "description": "西汉一号墓竹简中的竹字，笔形逐渐接近后来的写法。",
      "visual": "character",
      "glyph": "bamboo-clerical",
      "evidence": "西漢 · 一號墓竹簡283 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "bamboo-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「竹」",
      "phase": "字义",
      "description": "用细长的竹竿在淇水垂钓。籊籊，形容竹竿细长。",
      "display": "籊籊竹竿，以釣于淇",
      "visual": "text",
      "highlightChar": "竹",
      "evidence": "《诗经·卫风·竹竿》",
      "citations": [
        {
          "label": "《诗经·卫风·竹竿》",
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
      "text": "籊籊竹竿，以釣于淇",
      "citation": "《诗经·卫风·竹竿》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "籊籊竹竿，以釣于淇"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 竹",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%AB%B9",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·卫风·竹竿》",
      "url": "https://ctext.org/book-of-poetry/zhu-gan/zh",
      "note": "传世诗篇文例。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0336",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0336.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「竹」，编号 0336；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "戰國晚期 · 妾子𧊒壺 · 集成9734 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%AB%B9/jinwen",
      "note": "汉典字形资料 · 戰國晚期 · 妾子𧊒壺 · 集成9734 · 字形 32_E0CD；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-13.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧竹部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%AB%B9/xiaozhuan",
      "note": "汉典字形资料 · 說文‧竹部 · 字形 27_7AF9；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-6.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 一號墓竹簡283 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%AB%B9/lishu",
      "note": "汉典字形资料 · 西漢 · 一號墓竹簡283 · 字形 92_E061；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-18.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "wheat",
  "title": "麦",
  "pinyin": "mài",
  "shortGloss": "麦子；麦类谷物。",
  "summary": "古文字麥由來与足形构件组成。來原取麦株的形象，此后來常表示来往，麥则成为表示麦类谷物的字。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "麦子；麦类谷物。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "走在田野上，麦子长得十分茂盛。芃芃，形容草木生长繁盛。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "我行其野，芃芃其麥",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "麥",
    "麦",
    "mai",
    "mài",
    "麦子",
    "小麦"
  ],
  "parts": [
    "麥"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0419",
    "oracle-0419",
    "西周早期 · 麥方鼎 · 集成2706 · 由已核验字体轮廓导出",
    "bronze-32_E8E9",
    "說文‧麥部 · 由已核验字体轮廓导出",
    "seal-27_9EA5",
    "西漢 · 一號墓竹簡203 · 由已核验字体轮廓导出",
    "clerical-92_E5B6"
  ],
  "witnesses": [
    "wheat-oracle",
    "wheat-bronze",
    "wheat-seal",
    "wheat-clerical"
  ],
  "frames": [
    {
      "id": "glyph-wheat-oracle",
      "title": "甲骨文里的「麥」",
      "phase": "构形",
      "description": "甲骨字形上部有麦株状的來，下部可见足形构件。",
      "visual": "character",
      "glyph": "wheat-oracle",
      "evidence": "档案归字摹本 · JGW 0419",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "wheat-oracle",
        "ratio": 0.5277777777777778,
        "boxes": [
          {
            "label": "麦株状的來",
            "x": 17,
            "y": 11,
            "w": 67,
            "h": 47
          },
          {
            "label": "足形构件",
            "x": 21,
            "y": 58,
            "w": 58,
            "h": 33
          }
        ]
      }
    },
    {
      "id": "glyph-wheat-bronze",
      "title": "金文里的「麥」",
      "phase": "字形",
      "description": "西周早期麥方鼎上的麥字，仍能辨出上下两组构件。",
      "visual": "character",
      "glyph": "wheat-bronze",
      "evidence": "西周早期 · 麥方鼎 · 集成2706 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "wheat-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-wheat-seal",
      "title": "小篆里的「麥」",
      "phase": "字形",
      "description": "《说文》麥部的小篆把上部和下部组织得更加整齐。",
      "visual": "character",
      "glyph": "wheat-seal",
      "evidence": "說文‧麥部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "wheat-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-wheat-clerical",
      "title": "隶书里的「麥」",
      "phase": "字形",
      "description": "西汉一号墓竹简中的麥字，线条呈隶书笔势。",
      "visual": "character",
      "glyph": "wheat-clerical",
      "evidence": "西漢 · 一號墓竹簡203 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "wheat-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「麥」",
      "phase": "字义",
      "description": "走在田野上，麦子长得十分茂盛。芃芃，形容草木生长繁盛。",
      "display": "我行其野，芃芃其麥",
      "visual": "text",
      "highlightChar": "麥",
      "evidence": "《诗经·鄘风·载驰》",
      "citations": [
        {
          "label": "《诗经·鄘风·载驰》",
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
      "text": "我行其野，芃芃其麥",
      "citation": "《诗经·鄘风·载驰》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "我行其野，芃芃其麥"
    }
  ],
  "relations": [{"label":"麥","type":"繁体","note":"繁体写作「麥」。","sourceId":"form-and-meaning"}],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 麥",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E4%BE%86",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·鄘风·载驰》",
      "url": "https://ctext.org/book-of-poetry/odes-of-yong/zh",
      "note": "传世诗篇文例。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0419",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0419.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「麥」，编号 0419；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 麥方鼎 · 集成2706 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BA%A5/jinwen",
      "note": "汉典字形资料 · 西周早期 · 麥方鼎 · 集成2706 · 字形 32_E8E9；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-39.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧麥部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BA%A5/xiaozhuan",
      "note": "汉典字形资料 · 說文‧麥部 · 字形 27_9EA5；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-36.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 一號墓竹簡203 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BA%A5/lishu",
      "note": "汉典字形资料 · 西漢 · 一號墓竹簡203 · 字形 92_E5B6；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-54.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "jin",
  "title": "斤",
  "pinyin": "jīn",
  "shortGloss": "古代伐木工具，后来也借作重量单位。",
  "summary": "甲骨文「斤」取古代斧类工具的外形，后来借为表示重量的字。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义",
      "gloss": "古代伐木用的斧类工具。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "place",
      "label": "文例",
      "gloss": "金文所记的地名。",
      "frame": 4,
      "sourceId": "place-example",
      "examples": [
        "place-example"
      ]
    },
    {
      "id": "weight",
      "label": "假借义",
      "gloss": "重量单位。",
      "frame": 5,
      "sourceId": "weight-example",
      "examples": [
        "weight-example"
      ]
    }
  ],
  "aliases": [
    "斤",
    "jīn",
    "斤两"
  ],
  "parts": [
    "斤"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "集成2674",
    "马王堆帛书《养生方》141行"
  ],
  "witnesses": [
    "jin-oracle",
    "jin-bronze",
    "jin-seal",
    "jin-clerical"
  ],
  "frames": [
    {
      "id": "glyph-jin-oracle",
      "title": "甲骨文里的「斤」",
      "phase": "构形",
      "description": "JGW 0994 摹本呈古代工具轮廓。",
      "glyph": "jin-oracle",
      "visual": "character",
      "evidence": "甲骨文摹本 · JGW 0994",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "jin-oracle",
        "ratio": 1.9411764705882353,
        "boxes": [
          {
            "label": "工具轮廓",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-jin-bronze",
      "title": "金文里的「斤」",
      "phase": "字形",
      "description": "西周早期征人鼎上所见的斤字，形体已有分写变化。",
      "glyph": "jin-bronze",
      "visual": "character",
      "evidence": "西周早期 · 征人鼎 · 集成2674 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "jin-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-jin-seal",
      "title": "小篆里的「斤」",
      "phase": "字形",
      "description": "《说文》斤部小篆的笔画更规整。",
      "glyph": "jin-seal",
      "visual": "character",
      "evidence": "說文‧斤部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "jin-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-jin-clerical",
      "title": "隶书里的「斤」",
      "phase": "字形",
      "description": "秦代权衡器所见的斤字，在权衡铭文中表示重量。",
      "glyph": "jin-clerical",
      "visual": "character",
      "evidence": "秦 · 廿六年詔十六斤權 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "jin-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-place-example",
      "title": "文例里的「斤」",
      "phase": "字义",
      "description": "才读作在，这里的斤是地名。",
      "display": "才斤",
      "visual": "text",
      "highlightChar": "斤",
      "evidence": "征人鼎 · 集成2674",
      "citations": [
        {
          "label": "征人鼎 · 集成2674",
          "sourceId": "place-example"
        }
      ],
      "sourceIds": [
        "place-example"
      ]
    },
    {
      "id": "example-weight-example",
      "title": "文例里的「斤」",
      "phase": "字义",
      "description": "此处的斤用于称量。",
      "display": "用石膏一斤少半",
      "visual": "text",
      "highlightChar": "斤",
      "evidence": "马王堆帛书《养生方》141行",
      "citations": [
        {
          "label": "马王堆帛书《养生方》141行",
          "sourceId": "weight-example"
        }
      ],
      "sourceIds": [
        "weight-example"
      ]
    }
  ],
  "examples": [
    {
      "id": "place-example",
      "text": "才斤",
      "citation": "征人鼎 · 集成2674",
      "sourceId": "place-example",
      "frame": 4,
      "highlight": "才斤"
    },
    {
      "id": "weight-example",
      "text": "用石膏一斤少半",
      "citation": "马王堆帛书《养生方》141行",
      "sourceId": "weight-example",
      "frame": 5,
      "highlight": "用石膏一斤少半"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 斤",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E6%96%A4",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "place-example",
      "label": "征人鼎 · 集成2674",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E6%96%A4",
      "note": "引文及释读见斤字条。"
    },
    {
      "id": "weight-example",
      "label": "马王堆帛书《养生方》141行",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E6%96%A4",
      "note": "引文及释读见斤字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "甲骨文摹本 · JGW 0994",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0994.svg",
      "note": "Qing-sheng Li and Yu-lin Bian (2026), Oracle Bone Glyphs: Parametric Vector Dataset (v0.3), doi:10.5281/zenodo.22467946 · JGW 0994"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 征人鼎 · 集成2674 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%96%A4/jinwen",
      "note": "档案材料 · 西周早期 · 征人鼎 · 集成2674 · 来源编号 34_E32E；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-4.woff2，slot 0"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧斤部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%96%A4/xiaozhuan",
      "note": "档案材料 · 說文‧斤部 · 来源编号 27_65A4；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-2.woff2，slot 0"
    },
    {
      "id": "artifact-clerical",
      "label": "秦 · 廿六年詔十六斤權 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=94.E90D",
      "note": "档案材料 · 秦 · 廿六年詔十六斤權 · 来源编号 94_E90D；識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-6.woff2，slot 0"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push({
  "id": "tongue",
  "title": "舌",
  "pinyin": "shé",
  "shortGloss": "舌头；可引申指说话。",
  "summary": "舌是口中的器官，与尝味和说话有关。古字从张口伸舌取象，分叉形态亦有蛇舌之说。",
  "aliases": [
    "舌",
    "she",
    "shé",
    "舌头",
    "舌尖"
  ],
  "parts": [
    "舌"
  ],
  "relations": [],
  "meanings": [
    {
      "id": "definition",
      "label": "本义",
      "gloss": "口中的舌头。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "「多舌」指话说得多，舌头的意义延伸到说话。",
      "frame": 4,
      "sourceId": "ancient-example",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 舌",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%88%8C",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "睡虎地秦简",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%88%8C",
      "note": "多舌释读。"
    },
    {
      "id": "artifact-oracle",
      "label": "甲骨文档案归字摹本 · JGW 0146",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0146.svg",
      "note": "档案字形编号 0146 · CC-BY-4.0"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 舌方鼎 · 集成1220",
      "url": "https://www.zdic.net/hans/%E8%88%8C/jinwen",
      "note": "档案字形编号 34_F074 · CC0-1.0"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧舌部",
      "url": "https://www.zdic.net/hans/%E8%88%8C/xiaozhuan",
      "note": "档案字形编号 27_820C · CC0-1.0"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 居延簡乙286.19B",
      "url": "https://www.zdic.net/hans/%E8%88%8C/lishu",
      "note": "档案字形编号 91_EC26 · CC0-1.0"
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "多舌",
      "citation": "睡虎地秦简",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "多舌"
    }
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "witnesses": [
    "tongue-oracle",
    "tongue-bronze",
    "tongue-seal",
    "tongue-clerical"
  ],
  "frames": [
    {
      "id": "glyph-tongue-oracle",
      "title": "甲骨文里的「舌」",
      "phase": "构形",
      "description": "早期字形中可辨口形和伸出的舌形；舌尖开叉的形状也有取象于蛇舌的解释。",
      "glyph": "tongue-oracle",
      "visual": "character",
      "evidence": "甲骨文档案归字摹本 · JGW 0146",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "tongue-oracle",
        "ratio": 0.5,
        "boxes": [
          {
            "label": "伸出的舌形",
            "x": 21,
            "y": 8,
            "w": 60,
            "h": 57
          },
          {
            "label": "下部口形",
            "x": 17,
            "y": 65,
            "w": 66,
            "h": 28
          }
        ]
      }
    },
    {
      "id": "glyph-tongue-bronze",
      "title": "金文里的「舌」",
      "phase": "字形",
      "description": "商代晚期舌方鼎的字例仍保留口形和舌形的构形关系。",
      "glyph": "tongue-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 舌方鼎 · 集成1220",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "tongue-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-tongue-seal",
      "title": "小篆里的「舌」",
      "phase": "字形",
      "description": "《说文》舌部小篆的上下部分收束成较为规范的笔画。",
      "glyph": "tongue-seal",
      "visual": "character",
      "evidence": "說文‧舌部",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "tongue-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-tongue-clerical",
      "title": "隶书里的「舌」",
      "phase": "字形",
      "description": "西汉居延简乙286.19B中的舌字，用较平直的笔画书写。",
      "glyph": "tongue-clerical",
      "visual": "character",
      "evidence": "西漢 · 居延簡乙286.19B",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "tongue-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「舌」",
      "phase": "字义",
      "description": "「多舌」指话说得多，舌头的意义延伸到说话。",
      "display": "多舌",
      "visual": "text",
      "highlightChar": "舌",
      "evidence": "睡虎地秦简",
      "citations": [
        {
          "label": "睡虎地秦简",
          "sourceId": "ancient-example"
        }
      ],
      "sourceIds": [
        "ancient-example"
      ]
    }
  ],
  "materialIds": [
    "睡虎地秦简",
    "甲骨文档案归字摹本 · JGW 0146",
    "商代晚期 · 舌方鼎 · 集成1220",
    "說文‧舌部",
    "西漢 · 居延簡乙286.19B"
  ]
});

// Curated 云、夕、雪 lessons.
window.ANCIENT_ENTRIES.push(
{
  "id": "cloud",
  "title": "云",
  "pinyin": "yún",
  "shortGloss": "云朵；又借作说话。",
  "summary": "甲骨文上部有横画，下部是曲折的形体。下部的构形解释有云气下垂、声符等不同意见；后来加雨旁写作雲。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "云朵；又借作说话。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "占问这片云是否会带来雨。",
      "sourceId": "ancient-example",
      "frame": 4,
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "云",
    "yún",
    "yun",
    "雲",
    "云朵",
    "言云"
  ],
  "parts": [
    "云"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》13386",
    "甲256 𠂤組 · 合20985",
    "春秋晚期 · 姑發聑反劍 · 集成11718",
    "說文‧雲部",
    "漢印徵"
  ],
  "witnesses": [
    "cloud-oracle",
    "cloud-bronze",
    "cloud-seal",
    "cloud-clerical"
  ],
  "frames": [
    {
      "id": "glyph-cloud-oracle",
      "title": "甲骨文里的「云」",
      "phase": "构形",
      "description": "甲骨文上部有横画，下部是曲折的形体。下部的构形解释有云气下垂、声符等不同意见；后来加雨旁写作雲。",
      "glyph": "cloud-oracle",
      "visual": "character",
      "evidence": "甲256 𠂤組 · 合20985",
      "sourceIds": [
        "artifact-cloud-oracle",
        "form-and-meaning"
      ],
      "shapeMarks": {
        "glyph": "cloud-oracle",
        "ratio": 0.8073757210447858,
        "boxes": [
          {
            "label": "上方横画",
            "x": 12,
            "y": 0,
            "w": 79,
            "h": 29
          },
          {
            "label": "下部曲折形",
            "x": 0,
            "y": 31,
            "w": 100,
            "h": 69
          }
        ]
      }
    },
    {
      "id": "glyph-cloud-bronze",
      "title": "金文里的「云」",
      "phase": "字形",
      "description": "春秋晚期剑铭的云字用作语气助词，是云字的另一种用法。",
      "glyph": "cloud-bronze",
      "visual": "character",
      "evidence": "春秋晚期 · 姑發聑反劍 · 集成11718",
      "sourceIds": [
        "artifact-cloud-bronze",
        "form-and-meaning"
      ],
      "compareWith": "cloud-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-cloud-seal",
      "title": "小篆里的「云」",
      "phase": "字形",
      "description": "《说文》雲部收录古文云，省去雨旁。",
      "glyph": "cloud-seal",
      "visual": "character",
      "evidence": "說文‧雲部",
      "sourceIds": [
        "artifact-cloud-seal",
        "form-and-meaning"
      ],
      "compareWith": "cloud-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-cloud-clerical",
      "title": "隶书里的「云」",
      "phase": "字形",
      "description": "《汉印征》所载云字可与小篆对照其书写笔势。",
      "glyph": "cloud-clerical",
      "visual": "character",
      "evidence": "漢印徵",
      "sourceIds": [
        "artifact-cloud-clerical",
        "form-and-meaning"
      ],
      "compareWith": "cloud-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「云」",
      "phase": "字义",
      "description": "占问这片云是否会带来雨。",
      "display": "𢆶（茲）云其雨",
      "visual": "text",
      "highlightChar": "云",
      "evidence": "《甲骨文合集》13386",
      "citations": [
        {
          "label": "《甲骨文合集》13386",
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
      "text": "𢆶（茲）云其雨",
      "citation": "《甲骨文合集》13386",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "𢆶（茲）云其雨"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 云",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BA%91",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》13386",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BA%91",
      "note": "引文与释读。"
    },
    {
      "id": "artifact-cloud-oracle",
      "label": "甲256 𠂤組 · 合20985",
      "url": "https://www.zdic.net/hans/%E4%BA%91/jiaguwen",
      "note": "汉典字形资料 · 甲256 𠂤組 · 合20985 · 字形 43_EAE3；識印固定版本字体轮廓（oracle-12.woff2，slot 0）"
    },
    {
      "id": "artifact-cloud-bronze",
      "label": "春秋晚期 · 姑發聑反劍 · 集成11718",
      "url": "https://www.zdic.net/hans/%E4%BA%91/jinwen",
      "note": "汉典字形资料 · 春秋晚期 · 姑發聑反劍 · 集成11718 · 字形 38_E8CE；識印固定版本字体轮廓（bronze-12.woff2，slot 0）"
    },
    {
      "id": "artifact-cloud-seal",
      "label": "說文‧雲部",
      "url": "https://www.zdic.net/hans/%E4%BA%91/xiaozhuan",
      "note": "汉典字形资料 · 說文‧雲部 · 字形 27_96F2；識印固定版本字体轮廓（seal-6.woff2，slot 0）"
    },
    {
      "id": "artifact-cloud-clerical",
      "label": "漢印徵",
      "url": "https://www.zdic.net/hans/%E4%BA%91/lishu",
      "note": "汉典字形资料 · 漢印徵 · 字形 93_F2DF；識印固定版本字体轮廓（clerical-16.woff2，slot 0）"
    }
  ]
},
{
  "id": "evening",
  "title": "夕",
  "pinyin": "xī",
  "shortGloss": "傍晚，日落月出之时。",
  "summary": "早期月与夕常共用月形，点画有无未必区分两字。后来两者字形分化，夕表示傍晚。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "傍晚，日落月出之时。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "占问王在傍晚外出。",
      "sourceId": "ancient-example",
      "frame": 4,
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "夕",
    "xī",
    "xi",
    "傍晚",
    "日暮",
    "夕阳"
  ],
  "parts": [
    "夕"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》6647正",
    "甲616 無名組 · 合30014",
    "西周中期 · 𤼈鐘 · 集成246",
    "說文‧夕部",
    "秦 · 五十二病方.目錄"
  ],
  "witnesses": [
    "evening-oracle",
    "evening-bronze",
    "evening-seal",
    "evening-clerical"
  ],
  "frames": [
    {
      "id": "glyph-evening-oracle",
      "title": "甲骨文里的「夕」",
      "phase": "构形",
      "description": "早期月与夕常共用月形，点画有无未必区分两字。后来两者字形分化，夕表示傍晚。",
      "glyph": "evening-oracle",
      "visual": "character",
      "evidence": "甲616 無名組 · 合30014",
      "sourceIds": [
        "artifact-evening-oracle",
        "form-and-meaning"
      ],
      "shapeMarks": {
        "glyph": "evening-oracle",
        "ratio": 0.5508453619901511,
        "boxes": [
          {
            "label": "弯月形",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-evening-bronze",
      "title": "金文里的「夕」",
      "phase": "字形",
      "description": "西周𤼈钟上的夕字是金文中的月形字例。",
      "glyph": "evening-bronze",
      "visual": "character",
      "evidence": "西周中期 · 𤼈鐘 · 集成246",
      "sourceIds": [
        "artifact-evening-bronze",
        "form-and-meaning"
      ],
      "compareWith": "evening-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-evening-seal",
      "title": "小篆里的「夕」",
      "phase": "字形",
      "description": "《说文》夕部以半见的月解释小篆字形。",
      "glyph": "evening-seal",
      "visual": "character",
      "evidence": "說文‧夕部",
      "sourceIds": [
        "artifact-evening-seal",
        "form-and-meaning"
      ],
      "compareWith": "evening-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-evening-clerical",
      "title": "隶书里的「夕」",
      "phase": "字形",
      "description": "《五十二病方》目录所载夕字展现隶书笔势。",
      "glyph": "evening-clerical",
      "visual": "character",
      "evidence": "秦 · 五十二病方.目錄",
      "sourceIds": [
        "artifact-evening-clerical",
        "form-and-meaning"
      ],
      "compareWith": "evening-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「夕」",
      "phase": "字义",
      "description": "占问王在傍晚外出。",
      "display": "王夕出",
      "visual": "text",
      "highlightChar": "夕",
      "evidence": "《甲骨文合集》6647正",
      "citations": [
        {
          "label": "《甲骨文合集》6647正",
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
      "text": "王夕出",
      "citation": "《甲骨文合集》6647正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王夕出"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 夕",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%95",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》6647正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%95",
      "note": "引文与释读。"
    },
    {
      "id": "artifact-evening-oracle",
      "label": "甲616 無名組 · 合30014",
      "url": "https://www.zdic.net/hans/%E5%A4%95/jiaguwen",
      "note": "汉典字形资料 · 甲616 無名組 · 合30014 · 字形 42_EF2A；識印固定版本字体轮廓（oracle-10.woff2，slot 0）"
    },
    {
      "id": "artifact-evening-bronze",
      "label": "西周中期 · 𤼈鐘 · 集成246",
      "url": "https://www.zdic.net/hans/%E5%A4%95/jinwen",
      "note": "汉典字形资料 · 西周中期 · 𤼈鐘 · 集成246 · 字形 32_F0D5；識印固定版本字体轮廓（bronze-10.woff2，slot 0）"
    },
    {
      "id": "artifact-evening-seal",
      "label": "說文‧夕部",
      "url": "https://www.zdic.net/hans/%E5%A4%95/xiaozhuan",
      "note": "汉典字形资料 · 說文‧夕部 · 字形 27_5915；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "artifact-evening-clerical",
      "label": "秦 · 五十二病方.目錄",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=92.EF03",
      "note": "汉典字形资料 · 秦 · 五十二病方.目錄 · 字形 92_EF03；識印固定版本字体轮廓（clerical-14.woff2，slot 0）"
    }
  ]
},
{
  "id": "snow",
  "title": "雪",
  "pinyin": "xuě",
  "shortGloss": "雪花，下雪。",
  "summary": "甲骨文的雪表现从天而降的雪片，常见雨形与下部点画。下部声符的解释存在不同意见。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "雪花，下雪。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "卜辞里的雨雪即下雪。",
      "sourceId": "ancient-example",
      "frame": 4,
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "雪",
    "xuě",
    "xue",
    "雪花",
    "下雪"
  ],
  "parts": [
    "雪"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "《甲骨文合集》34039",
    "乙199 𠂤組 · 合20914",
    "西周晚期 · 伯盨父簋 文物08.8",
    "說文‧雨部",
    "西漢 · 老子乙前88上"
  ],
  "witnesses": [
    "snow-oracle",
    "snow-bronze",
    "snow-seal",
    "snow-clerical"
  ],
  "frames": [
    {
      "id": "glyph-snow-oracle",
      "title": "甲骨文里的「雪」",
      "phase": "构形",
      "description": "甲骨文的雪表现从天而降的雪片，常见雨形与下部点画。下部声符的解释存在不同意见。",
      "glyph": "snow-oracle",
      "visual": "character",
      "evidence": "乙199 𠂤組 · 合20914",
      "sourceIds": [
        "artifact-snow-oracle",
        "form-and-meaning"
      ],
      "shapeMarks": {
        "glyph": "snow-oracle",
        "ratio": 0.5078534031413613,
        "boxes": [
          {
            "label": "上方轮廓",
            "x": 16,
            "y": 0,
            "w": 78,
            "h": 39
          },
          {
            "label": "下落的点画",
            "x": 0,
            "y": 43,
            "w": 100,
            "h": 57
          }
        ]
      }
    },
    {
      "id": "glyph-snow-bronze",
      "title": "金文里的「雪」",
      "phase": "字形",
      "description": "西周晚期簋铭中的雪字可观察上下部分的组合。",
      "glyph": "snow-bronze",
      "visual": "character",
      "evidence": "西周晚期 · 伯盨父簋 文物08.8",
      "sourceIds": [
        "artifact-snow-bronze",
        "form-and-meaning"
      ],
      "compareWith": "snow-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-snow-seal",
      "title": "小篆里的「雪」",
      "phase": "字形",
      "description": "《说文》雨部收录䨮，作为雪字的篆形。",
      "glyph": "snow-seal",
      "visual": "character",
      "evidence": "說文‧雨部",
      "sourceIds": [
        "artifact-snow-seal",
        "form-and-meaning"
      ],
      "compareWith": "snow-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-snow-clerical",
      "title": "隶书里的「雪」",
      "phase": "字形",
      "description": "西汉帛书《老子》乙本卷前的雪字以隶书笔势呈现。",
      "glyph": "snow-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子乙前88上",
      "sourceIds": [
        "artifact-snow-clerical",
        "form-and-meaning"
      ],
      "compareWith": "snow-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「雪」",
      "phase": "字义",
      "description": "卜辞里的雨雪即下雪。",
      "display": "雨雪",
      "visual": "text",
      "highlightChar": "雪",
      "evidence": "《甲骨文合集》34039",
      "citations": [
        {
          "label": "《甲骨文合集》34039",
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
      "text": "雨雪",
      "citation": "《甲骨文合集》34039",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "雨雪"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 雪",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%9B%AA",
      "note": "形义解说和古文字用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》34039",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%9B%AA",
      "note": "引文与释读。"
    },
    {
      "id": "artifact-snow-oracle",
      "label": "乙199 𠂤組 · 合20914",
      "url": "https://www.zdic.net/hans/%E9%9B%AA/jiaguwen",
      "note": "汉典字形资料 · 乙199 𠂤組 · 合20914 · 字形 43_EABF；識印固定版本字体轮廓（oracle-10.woff2，slot 0）"
    },
    {
      "id": "artifact-snow-bronze",
      "label": "西周晚期 · 伯盨父簋 文物08.8",
      "url": "https://www.zdic.net/hans/%E9%9B%AA/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 伯盨父簋 文物08.8 · 字形 38_E87A；識印固定版本字体轮廓（bronze-11.woff2，slot 0）"
    },
    {
      "id": "artifact-snow-seal",
      "label": "說文‧雨部",
      "url": "https://www.zdic.net/hans/%E9%9B%AA/xiaozhuan",
      "note": "汉典字形资料 · 說文‧雨部 · 字形 27_96EA；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "artifact-snow-clerical",
      "label": "西漢 · 老子乙前88上",
      "url": "https://www.zdic.net/hans/%E9%9B%AA/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前88上 · 字形 93_F2BA；識印固定版本字体轮廓（clerical-15.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "coming",
  "title": "来",
  "pinyin": "lái",
  "shortGloss": "来的意思是从别处到这里。早期也指麦类谷物。",
  "summary": "古文字來像一株麦子，后来常借作到来之义；麦类谷物则多写成麥。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "来的意思是从别处到这里。早期也指麦类谷物。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "赐给我们麦类谷物；來在这里表示麦子。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "貽我來牟",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "來",
    "来",
    "lai",
    "lái",
    "往来"
  ],
  "parts": [
    "來"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0418",
    "oracle-0418",
    "商代晚期 · 作冊般甗 · 集成944 · 由已核验字体轮廓导出",
    "bronze-32_E8DA",
    "說文‧來部 · 由已核验字体轮廓导出",
    "seal-27_4F86",
    "西漢 · 老子甲79 · 由已核验字体轮廓导出",
    "clerical-92_E5AD"
  ],
  "witnesses": [
    "coming-oracle",
    "coming-bronze",
    "coming-seal",
    "coming-clerical"
  ],
  "frames": [
    {
      "id": "glyph-coming-oracle",
      "title": "甲骨文里的「來」",
      "phase": "构形",
      "description": "甲骨來字的直线和两侧斜线呈植物茎叶的形态。",
      "visual": "character",
      "glyph": "coming-oracle",
      "evidence": "档案归字摹本 · JGW 0418",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "coming-oracle",
        "ratio": 0.5945945945945946,
        "boxes": [
          {
            "label": "麦株形",
            "x": 18,
            "y": 19,
            "w": 64,
            "h": 70
          }
        ]
      }
    },
    {
      "id": "glyph-coming-bronze",
      "title": "金文里的「來」",
      "phase": "字形",
      "description": "商代晚期作冊般甗中的來字，仍具中轴与侧枝。",
      "visual": "character",
      "glyph": "coming-bronze",
      "evidence": "商代晚期 · 作冊般甗 · 集成944 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "coming-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-coming-seal",
      "title": "小篆里的「來」",
      "phase": "字形",
      "description": "《说文》來部的字形有对称的笔画。",
      "visual": "character",
      "glyph": "coming-seal",
      "evidence": "說文‧來部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "coming-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-coming-clerical",
      "title": "隶书里的「來」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本的來字产生隶书笔势。",
      "visual": "character",
      "glyph": "coming-clerical",
      "evidence": "西漢 · 老子甲79 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "coming-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「來」",
      "phase": "字义",
      "description": "赐给我们麦类谷物；來在这里表示麦子。",
      "display": "貽我來牟",
      "visual": "text",
      "highlightChar": "來",
      "evidence": "《诗经·周颂·思文》",
      "citations": [
        {
          "label": "《诗经·周颂·思文》",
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
      "text": "貽我來牟",
      "citation": "《诗经·周颂·思文》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "貽我來牟"
    }
  ],
  "relations": [{"label":"來","type":"繁体","note":"繁体写作「來」。","sourceId":"form-and-meaning"}],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 來",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E4%BE%86",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·周颂·思文》",
      "url": "https://ctext.org/book-of-poetry/si-wen/zh",
      "note": "传世诗篇文例。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0418",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0418.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「來」，编号 0418；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 作冊般甗 · 集成944 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%BE%86/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 作冊般甗 · 集成944 · 字形 32_E8DA；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-20.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧來部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%BE%86/xiaozhuan",
      "note": "汉典字形资料 · 說文‧來部 · 字形 27_4F86；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-15.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲79 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%BE%86/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲79 · 字形 92_E5AD；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-28.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "picking",
  "title": "采",
  "pinyin": "cǎi",
  "shortGloss": "采摘；选取。",
  "summary": "甲金文采，多以爪（手）与木或果组合，表示采摘。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "采摘；选取。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "反复采摘卷耳这种植物。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "采采卷耳",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "采",
    "cai",
    "cǎi",
    "采摘"
  ],
  "parts": [
    "采"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0451",
    "oracle-0451",
    "西周早期 · 遣卣 · 集成5402 · 由已核验字体轮廓导出",
    "bronze-32_E9D8",
    "說文‧木部 · 由已核验字体轮廓导出",
    "seal-27_91C7",
    "西漢 · 老子甲32 · 由已核验字体轮廓导出",
    "clerical-92_E8FB"
  ],
  "witnesses": [
    "picking-oracle",
    "picking-bronze",
    "picking-seal",
    "picking-clerical"
  ],
  "frames": [
    {
      "id": "glyph-picking-oracle",
      "title": "甲骨文里的「采」",
      "phase": "构形",
      "description": "归字摹本中的采表现上下部相连的构形。甲金文采常以手取树上果实来表意。",
      "visual": "character",
      "glyph": "picking-oracle",
      "evidence": "档案归字摹本 · JGW 0451",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "picking-oracle",
        "ratio": 0.5555555555555556,
        "boxes": [
          {
            "label": "上下构形",
            "x": 25,
            "y": 11,
            "w": 50,
            "h": 79
          }
        ]
      }
    },
    {
      "id": "glyph-picking-bronze",
      "title": "金文里的「采」",
      "phase": "字形",
      "description": "西周早期遣卣的采字，呈现手形与树木的构形线索。",
      "visual": "character",
      "glyph": "picking-bronze",
      "evidence": "西周早期 · 遣卣 · 集成5402 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "picking-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-picking-seal",
      "title": "小篆里的「采」",
      "phase": "字形",
      "description": "《说文》小篆中，上部爪、下部木的组织趋于稳定。",
      "visual": "character",
      "glyph": "picking-seal",
      "evidence": "說文‧木部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "picking-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-picking-clerical",
      "title": "隶书里的「采」",
      "phase": "字形",
      "description": "西汉帛书《老子》甲本采字的笔势趋向隶化。",
      "visual": "character",
      "glyph": "picking-clerical",
      "evidence": "西漢 · 老子甲32 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "picking-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「采」",
      "phase": "字义",
      "description": "反复采摘卷耳这种植物。",
      "display": "采采卷耳",
      "visual": "text",
      "highlightChar": "采",
      "evidence": "《诗经·周南·卷耳》",
      "citations": [
        {
          "label": "《诗经·周南·卷耳》",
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
      "text": "采采卷耳",
      "citation": "《诗经·周南·卷耳》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "采采卷耳"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 采",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%88%AA&sub=1",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·周南·卷耳》",
      "url": "https://ctext.org/book-of-poetry/juan-er-/zh",
      "note": "传世诗篇文例。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0451",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0451.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「采」，编号 0451；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 遣卣 · 集成5402 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%87%87/jinwen",
      "note": "汉典字形资料 · 西周早期 · 遣卣 · 集成5402 · 字形 32_E9D8；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-0.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧木部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%87%87/xiaozhuan",
      "note": "汉典字形资料 · 說文‧木部 · 字形 27_91C7；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-0.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲32 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%87%87/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲32 · 字形 92_E8FB；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-1.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "holding",
  "title": "秉",
  "pinyin": "bǐng",
  "shortGloss": "持、握；秉持。",
  "summary": "秉早期字形从又从禾，呈现用手持禾的形象，可表示执持。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "持、握；秉持。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "恭敬地秉持美好的德行。此处秉表示持守。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "穆穆秉元明德",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "秉",
    "bing",
    "bǐng",
    "秉持",
    "执持"
  ],
  "parts": [
    "秉"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0205",
    "oracle-0205",
    "商代晚期 · 聑秉毌鼎 · 集成1763 · 由已核验字体轮廓导出",
    "bronze-31_EFC2",
    "說文‧又部 · 由已核验字体轮廓导出",
    "seal-27_79C9",
    "西漢 · 蒼頡篇35 · 由已核验字体轮廓导出",
    "clerical-91_F0EC"
  ],
  "witnesses": [
    "holding-oracle",
    "holding-bronze",
    "holding-seal",
    "holding-clerical"
  ],
  "frames": [
    {
      "id": "glyph-holding-oracle",
      "title": "甲骨文里的「秉」",
      "phase": "构形",
      "description": "甲骨秉字取禾与手的形象，表现执持。",
      "visual": "character",
      "glyph": "holding-oracle",
      "evidence": "档案归字摹本 · JGW 0205",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "holding-oracle",
        "ratio": 0.5897435897435898,
        "boxes": [
          {
            "label": "禾与手的组合",
            "x": 17,
            "y": 10,
            "w": 66,
            "h": 81
          }
        ]
      }
    },
    {
      "id": "glyph-holding-bronze",
      "title": "金文里的「秉」",
      "phase": "字形",
      "description": "商代晚期聑秉毌鼎的秉字中仍保留禾与手的构件。",
      "visual": "character",
      "glyph": "holding-bronze",
      "evidence": "商代晚期 · 聑秉毌鼎 · 集成1763 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "holding-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-holding-seal",
      "title": "小篆里的「秉」",
      "phase": "字形",
      "description": "《说文》又部的小篆，手形与禾茎相交。",
      "visual": "character",
      "glyph": "holding-seal",
      "evidence": "說文‧又部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "holding-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-holding-clerical",
      "title": "隶书里的「秉」",
      "phase": "字形",
      "description": "西汉《蒼頡篇》简文的秉字，笔画趋向隶书。",
      "visual": "character",
      "glyph": "holding-clerical",
      "evidence": "西漢 · 蒼頡篇35 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "holding-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「秉」",
      "phase": "字义",
      "description": "恭敬地秉持美好的德行。此处秉表示持守。",
      "display": "穆穆秉元明德",
      "visual": "text",
      "highlightChar": "秉",
      "evidence": "虢弔鐘铭文",
      "citations": [
        {
          "label": "虢弔鐘铭文",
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
      "text": "穆穆秉元明德",
      "citation": "虢弔鐘铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "穆穆秉元明德"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 秉",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A7%89",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "虢弔鐘铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A7%89",
      "note": "传世诗篇文例。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0205",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0205.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「秉」，编号 0205；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 聑秉毌鼎 · 集成1763 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%89/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 聑秉毌鼎 · 集成1763 · 字形 31_EFC2；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-0.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧又部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%89/xiaozhuan",
      "note": "汉典字形资料 · 說文‧又部 · 字形 27_79C9；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-0.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 蒼頡篇35 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%89/lishu",
      "note": "汉典字形资料 · 西漢 · 蒼頡篇35 · 字形 91_F0EC；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-0.woff2，slot 0），非原始图档"
    }
  ]
}
);
