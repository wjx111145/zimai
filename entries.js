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

window.ANCIENT_ENTRIES.push(
{
  "id": "vermilion",
  "title": "朱",
  "pinyin": "zhū",
  "shortGloss": "树干或树桩的古字；后来表示红色。",
  "summary": "早期朱字在木形中加标记，指示树干、树根一带，后来借作赤色。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "树干或树桩的古字；后来表示红色。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "赤色的蔽膝，是古人衣前的服饰。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "朱巿",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "朱",
    "zhū"
  ],
  "parts": [
    "朱"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0435",
    "oracle-0435",
    "西周中期 · 戈冬方鼎 · 集成2789 · 由已核验字体轮廓导出",
    "bronze-32_E96D",
    "說文‧木部 · 由已核验字体轮廓导出",
    "seal-27_6731",
    "西漢 · 孫子23 · 由已核验字体轮廓导出",
    "clerical-92_E76C"
  ],
  "witnesses": [
    "vermilion-oracle",
    "vermilion-bronze",
    "vermilion-seal",
    "vermilion-clerical"
  ],
  "frames": [
    {
      "id": "glyph-vermilion-oracle",
      "title": "甲骨文里的「朱」",
      "phase": "构形",
      "description": "树形中部有横画，指向树干。",
      "visual": "character",
      "glyph": "vermilion-oracle",
      "evidence": "档案归字摹本 · JGW 0435",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "vermilion-oracle",
        "ratio": 0.6944444444444444,
        "boxes": [
          {
            "label": "树形",
            "x": 12,
            "y": 9,
            "w": 76,
            "h": 84
          },
          {
            "label": "干中横画",
            "x": 23,
            "y": 44,
            "w": 53,
            "h": 7
          }
        ]
      }
    },
    {
      "id": "glyph-vermilion-bronze",
      "title": "金文里的「朱」",
      "phase": "字形",
      "description": "金文中部横画仍明显。",
      "visual": "character",
      "glyph": "vermilion-bronze",
      "evidence": "西周中期 · 戈冬方鼎 · 集成2789 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "vermilion-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-vermilion-seal",
      "title": "小篆里的「朱」",
      "phase": "字形",
      "description": "小篆保留木形中的横画。",
      "visual": "character",
      "glyph": "vermilion-seal",
      "evidence": "說文‧木部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "vermilion-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-vermilion-clerical",
      "title": "隶书里的「朱」",
      "phase": "字形",
      "description": "隶书笔画趋于横平竖直。",
      "visual": "character",
      "glyph": "vermilion-clerical",
      "evidence": "西漢 · 孫子23 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "vermilion-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「朱」",
      "phase": "字义",
      "description": "赤色的蔽膝，是古人衣前的服饰。",
      "display": "朱巿",
      "visual": "text",
      "highlightChar": "朱",
      "evidence": "毛公鼎",
      "citations": [
        {
          "label": "毛公鼎",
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
      "text": "朱巿",
      "citation": "毛公鼎",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "朱巿"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 朱",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9C%B1",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "毛公鼎",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9C%B1",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0435",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0435.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「朱」，编号 0435；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 戈冬方鼎 · 集成2789 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9C%B1/jinwen",
      "note": "汉典字形资料 · 西周中期 · 戈冬方鼎 · 集成2789 · 字形 32_E96D；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-13.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧木部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9C%B1/xiaozhuan",
      "note": "汉典字形资料 · 說文‧木部 · 字形 27_6731；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-6.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 孫子23 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9C%B1/lishu",
      "note": "汉典字形资料 · 西漢 · 孫子23 · 字形 92_E76C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-18.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "bundle",
  "title": "束",
  "pinyin": "shù",
  "shortGloss": "捆扎；成束的东西。",
  "summary": "甲金文的束一般解释为扎住囊袋的两端，也有字形被理解为捆绑柴薪。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "捆扎；成束的东西。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "赐给你一张弓和一束箭。束在这里是量词。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "易女弓一、矢束",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "束",
    "shù"
  ],
  "parts": [
    "束"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0473",
    "oracle-0473",
    "西周早期 · 束父辛鼎 · 集成1659 · 由已核验字体轮廓导出",
    "bronze-32_EC3E",
    "說文‧束部 · 由已核验字体轮廓导出",
    "seal-27_675F",
    "東漢 · 武威醫簡88甲 · 由已核验字体轮廓导出",
    "clerical-92_EA57"
  ],
  "witnesses": [
    "bundle-oracle",
    "bundle-bronze",
    "bundle-seal",
    "bundle-clerical"
  ],
  "frames": [
    {
      "id": "glyph-bundle-oracle",
      "title": "甲骨文里的「束」",
      "phase": "构形",
      "description": "上下均有结扎状线条，呈捆缚之形。",
      "visual": "character",
      "glyph": "bundle-oracle",
      "evidence": "档案归字摹本 · JGW 0473",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "bundle-oracle",
        "ratio": 0.4444444444444444,
        "boxes": [
          {
            "label": "上端结扎形",
            "x": 24,
            "y": 8,
            "w": 58,
            "h": 37
          },
          {
            "label": "下部形体",
            "x": 22,
            "y": 48,
            "w": 60,
            "h": 40
          }
        ]
      }
    },
    {
      "id": "glyph-bundle-bronze",
      "title": "金文里的「束」",
      "phase": "字形",
      "description": "金文字形延续结扎的结构。",
      "visual": "character",
      "glyph": "bundle-bronze",
      "evidence": "西周早期 · 束父辛鼎 · 集成1659 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "bundle-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-bundle-seal",
      "title": "小篆里的「束」",
      "phase": "字形",
      "description": "《说文》束部字形中间围束。",
      "visual": "character",
      "glyph": "bundle-seal",
      "evidence": "說文‧束部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "bundle-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-bundle-clerical",
      "title": "隶书里的「束」",
      "phase": "字形",
      "description": "东汉医简中的字形转为隶书笔势。",
      "visual": "character",
      "glyph": "bundle-clerical",
      "evidence": "東漢 · 武威醫簡88甲 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "bundle-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「束」",
      "phase": "字义",
      "description": "赐给你一张弓和一束箭。束在这里是量词。",
      "display": "易女弓一、矢束",
      "visual": "text",
      "highlightChar": "束",
      "evidence": "不其簋",
      "citations": [
        {
          "label": "不其簋",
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
      "text": "易女弓一、矢束",
      "citation": "不其簋",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "易女弓一、矢束"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 束",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9D%9F",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "不其簋",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9D%9F",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0473",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0473.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「束」，编号 0473；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 束父辛鼎 · 集成1659 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%9F/jinwen",
      "note": "汉典字形资料 · 西周早期 · 束父辛鼎 · 集成1659 · 字形 32_EC3E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-9.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧束部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%9F/xiaozhuan",
      "note": "汉典字形资料 · 說文‧束部 · 字形 27_675F；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "東漢 · 武威醫簡88甲 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%9F/lishu",
      "note": "汉典字形资料 · 東漢 · 武威醫簡88甲 · 字形 92_EA57；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-12.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "cypress",
  "title": "柏",
  "pinyin": "bǎi",
  "shortGloss": "柏树，一种常绿树。",
  "summary": "柏为形声字，木示意树木，白表声；古书中也有借作伯、迫的用法。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "柏树，一种常绿树。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "到了寒冷的时节，才知道松柏最后凋谢。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "歲寒，然後知松柏之後彫也",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "柏",
    "bǎi"
  ],
  "parts": [
    "柏"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0433",
    "oracle-0433",
    "西周晚期 · 叔釗父甗 頁 · 新收656 · 由已核验字体轮廓导出",
    "bronze-36_EE5D",
    "說文‧木部 · 由已核验字体轮廓导出",
    "seal-27_67CF",
    "西漢 · 老子甲後270 · 由已核验字体轮廓导出",
    "clerical-92_E74A"
  ],
  "witnesses": [
    "cypress-oracle",
    "cypress-bronze",
    "cypress-seal",
    "cypress-clerical"
  ],
  "frames": [
    {
      "id": "glyph-cypress-oracle",
      "title": "甲骨文里的「柏」",
      "phase": "构形",
      "description": "这件摹本上方白形、下方木形。",
      "visual": "character",
      "glyph": "cypress-oracle",
      "evidence": "档案归字摹本 · JGW 0433",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "cypress-oracle",
        "ratio": 0.5151515151515151,
        "boxes": [
          {
            "label": "上方白形",
            "x": 19,
            "y": 10,
            "w": 53,
            "h": 38
          },
          {
            "label": "下方木形",
            "x": 20,
            "y": 52,
            "w": 64,
            "h": 40
          }
        ]
      }
    },
    {
      "id": "glyph-cypress-bronze",
      "title": "金文里的「柏」",
      "phase": "字形",
      "description": "金文的白与木构件组合。",
      "visual": "character",
      "glyph": "cypress-bronze",
      "evidence": "西周晚期 · 叔釗父甗 頁 · 新收656 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "cypress-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-cypress-seal",
      "title": "小篆里的「柏」",
      "phase": "字形",
      "description": "《说文》柏字木旁表义，白旁表声。",
      "visual": "character",
      "glyph": "cypress-seal",
      "evidence": "說文‧木部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "cypress-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-cypress-clerical",
      "title": "隶书里的「柏」",
      "phase": "字形",
      "description": "隶书中左右结构更加规整。",
      "visual": "character",
      "glyph": "cypress-clerical",
      "evidence": "西漢 · 老子甲後270 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "cypress-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「柏」",
      "phase": "字义",
      "description": "到了寒冷的时节，才知道松柏最后凋谢。",
      "display": "歲寒，然後知松柏之後彫也",
      "visual": "text",
      "highlightChar": "柏",
      "evidence": "《论语·子罕》",
      "citations": [
        {
          "label": "《论语·子罕》",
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
      "text": "歲寒，然後知松柏之後彫也",
      "citation": "《论语·子罕》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "歲寒，然後知松柏之後彫也"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 柏",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9F%8F",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《论语·子罕》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9F%8F",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0433",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0433.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「柏」，编号 0433；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 叔釗父甗 頁 · 新收656 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9F%8F/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 叔釗父甗 頁 · 新收656 · 字形 36_EE5D；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-0.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧木部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9F%8F/xiaozhuan",
      "note": "汉典字形资料 · 說文‧木部 · 字形 27_67CF；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-0.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後270 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9F%8F/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後270 · 字形 92_E74A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-0.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "millet",
  "title": "黍",
  "pinyin": "shǔ",
  "shortGloss": "黍子，一种煮熟后有黏性的谷物。",
  "summary": "甲骨黍字的散垂穗形表现黍的特点；后期字形常有水状部件。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "黍子，一种煮熟后有黏性的谷物。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "黍、粱、稻、麦四种谷物。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "黍梁稻麥",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "黍",
    "shǔ"
  ],
  "parts": [
    "黍"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0544",
    "oracle-0544",
    "西周 · 仲𠭯父盤 三代／十七／十 · 由已核验字体轮廓导出",
    "bronze-32_F358",
    "說文‧黍部 · 由已核验字体轮廓导出",
    "seal-27_9ECD",
    "秦 · 五十二病方239 · 由已核验字体轮廓导出",
    "clerical-92_F0E9"
  ],
  "witnesses": [
    "millet-oracle",
    "millet-bronze",
    "millet-seal",
    "millet-clerical"
  ],
  "frames": [
    {
      "id": "glyph-millet-oracle",
      "title": "甲骨文里的「黍」",
      "phase": "构形",
      "description": "多枝斜垂的小穗围绕主茎。",
      "visual": "character",
      "glyph": "millet-oracle",
      "evidence": "档案归字摹本 · JGW 0544",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "millet-oracle",
        "ratio": 0.7714285714285715,
        "boxes": [
          {
            "label": "散垂穗形",
            "x": 12,
            "y": 7,
            "w": 76,
            "h": 59
          }
        ]
      }
    },
    {
      "id": "glyph-millet-bronze",
      "title": "金文里的「黍」",
      "phase": "字形",
      "description": "金文中黍形已有简化，构形仍保留植物特征。",
      "visual": "character",
      "glyph": "millet-bronze",
      "evidence": "西周 · 仲𠭯父盤 三代／十七／十 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "millet-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-millet-seal",
      "title": "小篆里的「黍」",
      "phase": "字形",
      "description": "小篆呈现禾形与下方的水状笔画。",
      "visual": "character",
      "glyph": "millet-seal",
      "evidence": "說文‧黍部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "millet-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-millet-clerical",
      "title": "隶书里的「黍」",
      "phase": "字形",
      "description": "帛书所见隶书字形点画趋于分明。",
      "visual": "character",
      "glyph": "millet-clerical",
      "evidence": "秦 · 五十二病方239 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "millet-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「黍」",
      "phase": "字义",
      "description": "黍、粱、稻、麦四种谷物。",
      "display": "黍梁稻麥",
      "visual": "text",
      "highlightChar": "黍",
      "evidence": "仲𠭯父盤",
      "citations": [
        {
          "label": "仲𠭯父盤",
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
      "text": "黍梁稻麥",
      "citation": "仲𠭯父盤",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "黍梁稻麥"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 黍",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%BB%8D",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "仲𠭯父盤",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%BB%8D",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0544",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0544.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「黍」，编号 0544；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周 · 仲𠭯父盤 三代／十七／十 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BB%8D/jinwen",
      "note": "汉典字形资料 · 西周 · 仲𠭯父盤 三代／十七／十 · 字形 32_F358；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-9.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧黍部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BB%8D/xiaozhuan",
      "note": "汉典字形资料 · 說文‧黍部 · 字形 27_9ECD；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "秦 · 五十二病方239 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BB%8D/lishu",
      "note": "汉典字形资料 · 秦 · 五十二病方239 · 字形 92_F0E9；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-12.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "dawn",
  "title": "旦",
  "pinyin": "dàn",
  "shortGloss": "天明、清晨",
  "summary": "早期字形表现太阳初升。下部也有释作丁声符的解释，至小篆写成日下一横。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "天明、清晨",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "辛亥日清晨下了大雨。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "辛亥旦大雨",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "旦",
    "dàn"
  ],
  "parts": [
    "旦"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0506",
    "oracle-0506",
    "西周晚期 · 頌鼎 · 集成2829 · 由已核验字体轮廓导出",
    "bronze-32_EECB",
    "說文‧旦部 · 由已核验字体轮廓导出",
    "seal-27_65E6",
    "西漢 · 孫臏11.3 · 由已核验字体轮廓导出",
    "clerical-92_EE01"
  ],
  "witnesses": [
    "dawn-oracle",
    "dawn-bronze",
    "dawn-seal",
    "dawn-clerical"
  ],
  "frames": [
    {
      "id": "glyph-dawn-oracle",
      "title": "甲骨文里的「旦」",
      "phase": "构形",
      "description": "早期字形表现太阳初升。下部也有释作丁声符的解释，至小篆写成日下一横。",
      "visual": "character",
      "glyph": "dawn-oracle",
      "evidence": "档案归字摹本 · JGW 0506",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "dawn-oracle",
        "ratio": 0.8076923076923077,
        "boxes": [
          {
            "label": "日形",
            "x": 12,
            "y": 9,
            "w": 72,
            "h": 43
          },
          {
            "label": "下部构件",
            "x": 31,
            "y": 57,
            "w": 57,
            "h": 35
          }
        ]
      }
    },
    {
      "id": "glyph-dawn-bronze",
      "title": "金文里的「旦」",
      "phase": "字形",
      "description": "金文实例可以和甲骨写法并列观察。",
      "visual": "character",
      "glyph": "dawn-bronze",
      "evidence": "西周晚期 · 頌鼎 · 集成2829 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "dawn-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-dawn-seal",
      "title": "小篆里的「旦」",
      "phase": "字形",
      "description": "《说文》所收小篆实例，字形线条规整。",
      "visual": "character",
      "glyph": "dawn-seal",
      "evidence": "說文‧旦部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "dawn-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-dawn-clerical",
      "title": "隶书里的「旦」",
      "phase": "字形",
      "description": "孫臏11.3所收字形，观察横竖笔画在隶书中的写法。",
      "visual": "character",
      "glyph": "dawn-clerical",
      "evidence": "西漢 · 孫臏11.3 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "dawn-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「旦」",
      "phase": "字义",
      "description": "辛亥日清晨下了大雨。",
      "display": "辛亥旦大雨",
      "visual": "text",
      "highlightChar": "旦",
      "evidence": "《甲骨文合集》21025",
      "citations": [
        {
          "label": "《甲骨文合集》21025",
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
      "text": "辛亥旦大雨",
      "citation": "《甲骨文合集》21025",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "辛亥旦大雨"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 旦",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%97%A6",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》21025",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%97%A6",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0506",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0506.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「旦」，编号 0506；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 頌鼎 · 集成2829 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%97%A6/jinwen",
      "note": "汉典字形资料 · 字形 32_EECB；識印固定版本字体轮廓（bronze-1.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧旦部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%97%A6/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_65E6；識印固定版本字体轮廓（seal-0.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 孫臏11.3 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%97%A6/lishu",
      "note": "汉典字形资料 · 字形 92_EE01；識印固定版本字体轮廓（clerical-2.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "stars",
  "title": "星",
  "pinyin": "xīng",
  "shortGloss": "星星；点状光亮",
  "summary": "甲骨星形与晶相近，众星分列；又有加生为声的写法。《说文》收曐，并以星为省体。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "星星；点状光亮",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "庚辰这天晴朗，此处星读作晴。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "庚辰星",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "星",
    "xīng"
  ],
  "parts": [
    "星"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0144",
    "oracle-0144",
    "西周 · 麓伯星父簋 · 由已核验字体轮廓导出",
    "bronze-32_EFDA",
    "說文‧晶部 · 由已核验字体轮廓导出",
    "seal-27_E5AD",
    "西漢 · 老子乙前43上 · 由已核验字体轮廓导出",
    "clerical-92_EE73"
  ],
  "witnesses": [
    "stars-oracle",
    "stars-bronze",
    "stars-seal",
    "stars-clerical"
  ],
  "frames": [
    {
      "id": "glyph-stars-oracle",
      "title": "甲骨文里的「星」",
      "phase": "构形",
      "description": "甲骨星形与晶相近，众星分列；又有加生为声的写法。《说文》收曐，并以星为省体。",
      "visual": "character",
      "glyph": "stars-oracle",
      "evidence": "档案归字摹本 · JGW 0144",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "stars-oracle",
        "ratio": 0.7142857142857143,
        "boxes": [
          {
            "label": "上部星点",
            "x": 31,
            "y": 7,
            "w": 36,
            "h": 30
          },
          {
            "label": "其余星点组",
            "x": 12,
            "y": 38,
            "w": 77,
            "h": 57
          }
        ]
      }
    },
    {
      "id": "glyph-stars-bronze",
      "title": "金文里的「星」",
      "phase": "字形",
      "description": "金文实例可以和甲骨写法并列观察。",
      "visual": "character",
      "glyph": "stars-bronze",
      "evidence": "西周 · 麓伯星父簋 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "stars-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-stars-seal",
      "title": "小篆里的「星」",
      "phase": "字形",
      "description": "《说文》所收小篆实例，字形线条规整。",
      "visual": "character",
      "glyph": "stars-seal",
      "evidence": "說文‧晶部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "stars-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-stars-clerical",
      "title": "隶书里的「星」",
      "phase": "字形",
      "description": "老子乙前43上所收字形，观察横竖笔画在隶书中的写法。",
      "visual": "character",
      "glyph": "stars-clerical",
      "evidence": "西漢 · 老子乙前43上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "stars-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「星」",
      "phase": "字义",
      "description": "庚辰这天晴朗，此处星读作晴。",
      "display": "庚辰星",
      "visual": "text",
      "highlightChar": "星",
      "evidence": "《甲骨文合集》15625反",
      "citations": [
        {
          "label": "《甲骨文合集》15625反",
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
      "text": "庚辰星",
      "citation": "《甲骨文合集》15625反",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "庚辰星"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 星",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%98%9F",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》15625反",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%98%9F",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0144",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0144.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「星」，编号 0144；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周 · 麓伯星父簋 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%98%9F/jinwen",
      "note": "汉典字形资料 · 字形 32_EFDA；識印固定版本字体轮廓（bronze-11.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧晶部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%98%9F/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_E5AD；識印固定版本字体轮廓（seal-5.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前43上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%98%9F/lishu",
      "note": "汉典字形资料 · 字形 92_EE73；識印固定版本字体轮廓（clerical-14.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "heaven",
  "title": "天",
  "pinyin": "tiān",
  "shortGloss": "人头；天空",
  "summary": "早期字形突出正面人体的头部，后由头顶至高处引申为天空。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "人头；天空",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "商王的头部没有患病，此处天指头部。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "弗疾朕天",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "天",
    "tiān"
  ],
  "parts": [
    "天"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0003",
    "oracle-0003",
    "商代晚期 · 天鼎 · 集成991 · 由已核验字体轮廓导出",
    "bronze-31_E035",
    "說文‧一部 · 由已核验字体轮廓导出",
    "seal-27_5929",
    "秦 · 秦詔權 · 由已核验字体轮廓导出",
    "clerical-91_E01C"
  ],
  "witnesses": [
    "heaven-oracle",
    "heaven-bronze",
    "heaven-seal",
    "heaven-clerical"
  ],
  "frames": [
    {
      "id": "glyph-heaven-oracle",
      "title": "甲骨文里的「天」",
      "phase": "构形",
      "description": "早期字形突出正面人体的头部，后由头顶至高处引申为天空。",
      "visual": "character",
      "glyph": "heaven-oracle",
      "evidence": "档案归字摹本 · JGW 0003",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "heaven-oracle",
        "ratio": 0.7567567567567568,
        "boxes": [
          {
            "label": "头顶标记",
            "x": 16,
            "y": 4,
            "w": 68,
            "h": 17
          },
          {
            "label": "正面人形",
            "x": 10,
            "y": 24,
            "w": 80,
            "h": 69
          }
        ]
      }
    },
    {
      "id": "glyph-heaven-bronze",
      "title": "金文里的「天」",
      "phase": "字形",
      "description": "金文实例可以和甲骨写法并列观察。",
      "visual": "character",
      "glyph": "heaven-bronze",
      "evidence": "商代晚期 · 天鼎 · 集成991 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "heaven-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-heaven-seal",
      "title": "小篆里的「天」",
      "phase": "字形",
      "description": "《说文》所收小篆实例，字形线条规整。",
      "visual": "character",
      "glyph": "heaven-seal",
      "evidence": "說文‧一部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "heaven-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-heaven-clerical",
      "title": "隶书里的「天」",
      "phase": "字形",
      "description": "秦詔權所收字形，观察横竖笔画在隶书中的写法。",
      "visual": "character",
      "glyph": "heaven-clerical",
      "evidence": "秦 · 秦詔權 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "heaven-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「天」",
      "phase": "字义",
      "description": "商王的头部没有患病，此处天指头部。",
      "display": "弗疾朕天",
      "visual": "text",
      "highlightChar": "天",
      "evidence": "《甲骨文合集》20975",
      "citations": [
        {
          "label": "《甲骨文合集》20975",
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
      "text": "弗疾朕天",
      "citation": "《甲骨文合集》20975",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "弗疾朕天"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 天",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%A9",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》20975",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%A9",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0003",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0003.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「天」，编号 0003；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 天鼎 · 集成991 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%A9/jinwen",
      "note": "汉典字形资料 · 字形 31_E035；識印固定版本字体轮廓（bronze-9.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧一部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%A9/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_5929；識印固定版本字体轮廓（seal-4.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "秦 · 秦詔權 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%A9/lishu",
      "note": "汉典字形资料 · 字形 91_E01C；識印固定版本字体轮廓（clerical-13.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "stream",
  "title": "河",
  "pinyin": "hé",
  "shortGloss": "河流；古时特指黄河",
  "summary": "早期从水，配合声符；小篆整理为水旁和可声。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "河流；古时特指黄河",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "王将渡过黄河。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王其涉河",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "河",
    "hé"
  ],
  "parts": [
    "河"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0773",
    "oracle-0773",
    "西周中期 · 同簋蓋 · 集成4270 · 由已核验字体轮廓导出",
    "bronze-33_EBEE",
    "說文‧水部 · 由已核验字体轮廓导出",
    "seal-27_6CB3",
    "西漢 · 縱橫家書154 · 由已核验字体轮廓导出",
    "clerical-93_EE8F"
  ],
  "witnesses": [
    "stream-oracle",
    "stream-bronze",
    "stream-seal",
    "stream-clerical"
  ],
  "frames": [
    {
      "id": "glyph-stream-oracle",
      "title": "甲骨文里的「河」",
      "phase": "构形",
      "description": "早期从水，配合声符；小篆整理为水旁和可声。",
      "visual": "character",
      "glyph": "stream-oracle",
      "evidence": "档案归字摹本 · JGW 0773",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "stream-oracle",
        "ratio": 0.6363636363636364,
        "boxes": [
          {
            "label": "水与声符",
            "x": 7,
            "y": 7,
            "w": 86,
            "h": 86
          }
        ]
      }
    },
    {
      "id": "glyph-stream-bronze",
      "title": "金文里的「河」",
      "phase": "字形",
      "description": "金文实例可以和甲骨写法并列观察。",
      "visual": "character",
      "glyph": "stream-bronze",
      "evidence": "西周中期 · 同簋蓋 · 集成4270 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "stream-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-stream-seal",
      "title": "小篆里的「河」",
      "phase": "字形",
      "description": "《说文》所收小篆实例，字形线条规整。",
      "visual": "character",
      "glyph": "stream-seal",
      "evidence": "說文‧水部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "stream-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-stream-clerical",
      "title": "隶书里的「河」",
      "phase": "字形",
      "description": "縱橫家書154所收字形，观察横竖笔画在隶书中的写法。",
      "visual": "character",
      "glyph": "stream-clerical",
      "evidence": "西漢 · 縱橫家書154 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "stream-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「河」",
      "phase": "字义",
      "description": "王将渡过黄河。",
      "display": "王其涉河",
      "visual": "text",
      "highlightChar": "河",
      "evidence": "《甲骨文合集》5225",
      "citations": [
        {
          "label": "《甲骨文合集》5225",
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
      "text": "王其涉河",
      "citation": "《甲骨文合集》5225",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王其涉河"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 河",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%B2%B3",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》5225",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%B2%B3",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0773",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0773.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「河」，编号 0773；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 同簋蓋 · 集成4270 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%B2%B3/jinwen",
      "note": "汉典字形资料 · 字形 33_EBEE；識印固定版本字体轮廓（bronze-3.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧水部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%B2%B3/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_6CB3；識印固定版本字体轮廓（seal-1.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 縱橫家書154 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%B2%B3/lishu",
      "note": "汉典字形资料 · 字形 93_EE8F；識印固定版本字体轮廓（clerical-4.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "islet",
  "title": "州",
  "pinyin": "zhōu",
  "shortGloss": "水中的陆地；行政区域",
  "summary": "古字表现河道环绕一块陆地，后来也用于区域和地名。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "水中的陆地；行政区域",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "州族有逃亡的罪隶，州为族名。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "州臣㞢逃",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "州",
    "zhōu"
  ],
  "parts": [
    "州"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0823",
    "oracle-0823",
    "商代晚期 · 州戈 · 集成10727 · 由已核验字体轮廓导出",
    "bronze-33_ECAC",
    "說文‧川部 · 由已核验字体轮廓导出",
    "seal-27_5DDE",
    "西漢 · 古地圖 · 由已核验字体轮廓导出",
    "clerical-93_F22E"
  ],
  "witnesses": [
    "islet-oracle",
    "islet-bronze",
    "islet-seal",
    "islet-clerical"
  ],
  "frames": [
    {
      "id": "glyph-islet-oracle",
      "title": "甲骨文里的「州」",
      "phase": "构形",
      "description": "古字表现河道环绕一块陆地，后来也用于区域和地名。",
      "visual": "character",
      "glyph": "islet-oracle",
      "evidence": "档案归字摹本 · JGW 0823",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "islet-oracle",
        "ratio": 0.5333333333333333,
        "boxes": [
          {
            "label": "中央陆地",
            "x": 37,
            "y": 31,
            "w": 31,
            "h": 25
          },
          {
            "label": "两侧水流",
            "x": 9,
            "y": 7,
            "w": 84,
            "h": 86
          }
        ]
      }
    },
    {
      "id": "glyph-islet-bronze",
      "title": "金文里的「州」",
      "phase": "字形",
      "description": "金文实例可以和甲骨写法并列观察。",
      "visual": "character",
      "glyph": "islet-bronze",
      "evidence": "商代晚期 · 州戈 · 集成10727 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "islet-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-islet-seal",
      "title": "小篆里的「州」",
      "phase": "字形",
      "description": "《说文》所收小篆实例，字形线条规整。",
      "visual": "character",
      "glyph": "islet-seal",
      "evidence": "說文‧川部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "islet-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-islet-clerical",
      "title": "隶书里的「州」",
      "phase": "字形",
      "description": "古地圖所收字形，观察横竖笔画在隶书中的写法。",
      "visual": "character",
      "glyph": "islet-clerical",
      "evidence": "西漢 · 古地圖 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "islet-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「州」",
      "phase": "字义",
      "description": "州族有逃亡的罪隶，州为族名。",
      "display": "州臣㞢逃",
      "visual": "text",
      "highlightChar": "州",
      "evidence": "《甲骨文合集》849正",
      "citations": [
        {
          "label": "《甲骨文合集》849正",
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
      "text": "州臣㞢逃",
      "citation": "《甲骨文合集》849正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "州臣㞢逃"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 州",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B7%9E",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》849正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B7%9E",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0823",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0823.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「州」，编号 0823；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 州戈 · 集成10727 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B7%9E/jinwen",
      "note": "汉典字形资料 · 字形 33_ECAC；識印固定版本字体轮廓（bronze-13.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧川部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B7%9E/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_5DDE；識印固定版本字体轮廓（seal-6.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 古地圖 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B7%9E/lishu",
      "note": "汉典字形资料 · 字形 93_F22E；識印固定版本字体轮廓（clerical-17.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "lasting",
  "title": "永",
  "pinyin": "yǒng",
  "shortGloss": "长久、永久",
  "summary": "早期字形常释为长河与支流，也有解释为人在水中游动；金文已常用作长久义。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "长久、永久",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "愿长久珍藏并使用此器。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "萬年永寶用",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "永",
    "yǒng"
  ],
  "parts": [
    "永"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0825",
    "oracle-0825",
    "西周早期 · 𨓏作且丁鼎 · 集成2310 · 由已核验字体轮廓导出",
    "bronze-33_ECB8",
    "說文‧永部 · 由已核验字体轮廓导出",
    "seal-27_6C38",
    "西漢 · 博邑家鼎 · 由已核验字体轮廓导出",
    "clerical-93_F253"
  ],
  "witnesses": [
    "lasting-oracle",
    "lasting-bronze",
    "lasting-seal",
    "lasting-clerical"
  ],
  "frames": [
    {
      "id": "glyph-lasting-oracle",
      "title": "甲骨文里的「永」",
      "phase": "构形",
      "description": "早期字形常释为长河与支流，也有解释为人在水中游动；金文已常用作长久义。",
      "visual": "character",
      "glyph": "lasting-oracle",
      "evidence": "档案归字摹本 · JGW 0825",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "lasting-oracle",
        "ratio": 0.6470588235294118,
        "boxes": [
          {
            "label": "蜿蜒分支的线条",
            "x": 7,
            "y": 7,
            "w": 86,
            "h": 86
          }
        ]
      }
    },
    {
      "id": "glyph-lasting-bronze",
      "title": "金文里的「永」",
      "phase": "字形",
      "description": "金文实例可以和甲骨写法并列观察。",
      "visual": "character",
      "glyph": "lasting-bronze",
      "evidence": "西周早期 · 𨓏作且丁鼎 · 集成2310 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "lasting-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-lasting-seal",
      "title": "小篆里的「永」",
      "phase": "字形",
      "description": "《说文》所收小篆实例，字形线条规整。",
      "visual": "character",
      "glyph": "lasting-seal",
      "evidence": "說文‧永部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "lasting-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-lasting-clerical",
      "title": "隶书里的「永」",
      "phase": "字形",
      "description": "博邑家鼎所收字形，观察横竖笔画在隶书中的写法。",
      "visual": "character",
      "glyph": "lasting-clerical",
      "evidence": "西漢 · 博邑家鼎 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "lasting-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「永」",
      "phase": "字义",
      "description": "愿长久珍藏并使用此器。",
      "display": "萬年永寶用",
      "visual": "text",
      "highlightChar": "永",
      "evidence": "免簋铭文",
      "citations": [
        {
          "label": "免簋铭文",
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
      "text": "萬年永寶用",
      "citation": "免簋铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "萬年永寶用"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 永",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%B0%B8",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "免簋铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%B0%B8",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0825",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0825.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「永」，编号 0825；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 𨓏作且丁鼎 · 集成2310 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%B0%B8/jinwen",
      "note": "汉典字形资料 · 字形 33_ECB8；識印固定版本字体轮廓（bronze-12.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧永部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%B0%B8/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_6C38；識印固定版本字体轮廓（seal-6.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 博邑家鼎 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%B0%B8/lishu",
      "note": "汉典字形资料 · 字形 93_F253；識印固定版本字体轮廓（clerical-16.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push({
  "id": "work",
  "title": "工",
  "pinyin": "gōng",
  "shortGloss": "工匠；工作；技艺。",
  "summary": "早期字形像一种工具，其具体用途有曲尺或建筑工具等说法，后来用于工匠、工巧等义。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "工匠；工作；技艺。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的工表示一种身份，可能指工匠或低级官吏。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "多工",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "工",
    "gōng"
  ],
  "parts": [
    "工"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0341",
    "西周早期 · 木工冊作匕戊鼎 · 集成2246 · 由已核验字体轮廓导出",
    "說文‧工部 · 由已核验字体轮廓导出",
    "西漢 · 老子乙前7上 · 由已核验字体轮廓导出",
    "《甲骨文合集》19433"
  ],
  "witnesses": [
    "work-oracle",
    "work-bronze",
    "work-seal",
    "work-clerical"
  ],
  "frames": [
    {
      "id": "glyph-work-oracle",
      "title": "甲骨文里的「工」",
      "phase": "构形",
      "description": "早期字形像一种工具，其具体用途有曲尺或建筑工具等说法，后来用于工匠、工巧等义。",
      "glyph": "work-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0341",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "work-oracle",
        "ratio": 1.2857142857142858,
        "boxes": [
          {
            "label": "工具形",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-work-bronze",
      "title": "金文里的「工」",
      "phase": "字形",
      "description": "此件金文字形见于西周早期 · 木工冊作匕戊鼎 · 集成2246。",
      "glyph": "work-bronze",
      "visual": "character",
      "evidence": "西周早期 · 木工冊作匕戊鼎 · 集成2246 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "work-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-work-seal",
      "title": "小篆里的「工」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "work-seal",
      "visual": "character",
      "evidence": "說文‧工部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "work-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-work-clerical",
      "title": "隶书里的「工」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "work-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子乙前7上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "work-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「工」",
      "phase": "字义",
      "description": "这里的工表示一种身份，可能指工匠或低级官吏。",
      "display": "多工",
      "visual": "text",
      "highlightChar": "工",
      "evidence": "《甲骨文合集》19433",
      "citations": [
        {
          "label": "《甲骨文合集》19433",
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
      "text": "多工",
      "citation": "《甲骨文合集》19433",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "多工"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 工",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B7%A5",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》19433",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B7%A5",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0341",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0341.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「工」，编号 0341；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 木工冊作匕戊鼎 · 集成2246 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B7%A5/jinwen",
      "note": "汉典字形资料 · 西周早期 · 木工冊作匕戊鼎 · 集成2246 · 字形 32_E27D；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-2.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧工部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B7%A5/xiaozhuan",
      "note": "汉典字形资料 · 說文‧工部 · 字形 27_5DE5；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子乙前7上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B7%A5/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前7上 · 字形 92_E183；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-4.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "food-vessel",
  "title": "豆",
  "pinyin": "dòu",
  "shortGloss": "古代高足盛食器；豆类植物的种子。",
  "summary": "早期的豆是一种有高足和底座的食器，后来借作豆类的名称。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古代高足盛食器；豆类植物的种子。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "乍读作作，这里指周生制作了盛食用的礼器。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "周生乍尊豆",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "豆",
    "dòu"
  ],
  "parts": [
    "豆"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0362",
    "商代晚期 · 宰甫卣 · 集成5395 · 由已核验字体轮廓导出",
    "說文‧豆部 · 由已核验字体轮廓导出",
    "秦 · 足臂灸經2 · 由已核验字体轮廓导出",
    "周生豆"
  ],
  "witnesses": [
    "food-vessel-oracle",
    "food-vessel-bronze",
    "food-vessel-seal",
    "food-vessel-clerical"
  ],
  "frames": [
    {
      "id": "glyph-food-vessel-oracle",
      "title": "甲骨文里的「豆」",
      "phase": "构形",
      "description": "早期的豆是一种有高足和底座的食器，后来借作豆类的名称。",
      "glyph": "food-vessel-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0362",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "food-vessel-oracle",
        "ratio": 1.2916666666666667,
        "boxes": [
          {
            "label": "食器轮廓",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-food-vessel-bronze",
      "title": "金文里的「豆」",
      "phase": "字形",
      "description": "此件金文字形见于商代晚期 · 宰甫卣 · 集成5395。",
      "glyph": "food-vessel-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 宰甫卣 · 集成5395 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "food-vessel-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-food-vessel-seal",
      "title": "小篆里的「豆」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "food-vessel-seal",
      "visual": "character",
      "evidence": "說文‧豆部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "food-vessel-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-food-vessel-clerical",
      "title": "隶书里的「豆」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "food-vessel-clerical",
      "visual": "character",
      "evidence": "秦 · 足臂灸經2 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "food-vessel-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「豆」",
      "phase": "字义",
      "description": "乍读作作，这里指周生制作了盛食用的礼器。",
      "display": "周生乍尊豆",
      "visual": "text",
      "highlightChar": "豆",
      "evidence": "周生豆",
      "citations": [
        {
          "label": "周生豆",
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
      "text": "周生乍尊豆",
      "citation": "周生豆",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "周生乍尊豆"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 豆",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B1%86",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "周生豆",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B1%86",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0362",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0362.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「豆」，编号 0362；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 宰甫卣 · 集成5395 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%86/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 宰甫卣 · 集成5395 · 字形 32_E463；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧豆部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%86/xiaozhuan",
      "note": "汉典字形资料 · 說文‧豆部 · 字形 27_8C46；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "秦 · 足臂灸經2 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=92.E2C6",
      "note": "汉典字形资料 · 秦 · 足臂灸經2 · 字形 92_E2C6；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-2.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "wine-vessel",
  "title": "爵",
  "pinyin": "jué",
  "shortGloss": "古代酒器，也指爵位。",
  "summary": "商周爵常有流、鋬及三足，早期的爵字取酒器的外形，由礼器名称引申出爵位。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古代酒器，也指爵位。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "此处爵用作酒器名称。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "其爵用",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "爵",
    "jué"
  ],
  "parts": [
    "爵"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0390",
    "西周早期 · 爵寶彝爵 · 集成8823 · 由已核验字体轮廓导出",
    "說文‧鬯部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲後262 · 由已核验字体轮廓导出",
    "《甲骨文合集》24506"
  ],
  "witnesses": [
    "wine-vessel-oracle",
    "wine-vessel-bronze",
    "wine-vessel-seal",
    "wine-vessel-clerical"
  ],
  "frames": [
    {
      "id": "glyph-wine-vessel-oracle",
      "title": "甲骨文里的「爵」",
      "phase": "构形",
      "description": "商周爵常有流、鋬及三足，早期的爵字取酒器的外形，由礼器名称引申出爵位。",
      "glyph": "wine-vessel-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0390",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "wine-vessel-oracle",
        "ratio": 1.3333333333333333,
        "boxes": [
          {
            "label": "酒器轮廓",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-wine-vessel-bronze",
      "title": "金文里的「爵」",
      "phase": "字形",
      "description": "此件金文字形见于西周早期 · 爵寶彝爵 · 集成8823。",
      "glyph": "wine-vessel-bronze",
      "visual": "character",
      "evidence": "西周早期 · 爵寶彝爵 · 集成8823 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "wine-vessel-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-wine-vessel-seal",
      "title": "小篆里的「爵」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "wine-vessel-seal",
      "visual": "character",
      "evidence": "說文‧鬯部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "wine-vessel-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-wine-vessel-clerical",
      "title": "隶书里的「爵」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "wine-vessel-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲後262 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "wine-vessel-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「爵」",
      "phase": "字义",
      "description": "此处爵用作酒器名称。",
      "display": "其爵用",
      "visual": "text",
      "highlightChar": "爵",
      "evidence": "《甲骨文合集》24506",
      "citations": [
        {
          "label": "《甲骨文合集》24506",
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
      "text": "其爵用",
      "citation": "《甲骨文合集》24506",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "其爵用"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 爵",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%88%B5",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》24506",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%88%B5",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0390",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0390.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「爵」，编号 0390；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 爵寶彝爵 · 集成8823 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%88%B5/jinwen",
      "note": "汉典字形资料 · 西周早期 · 爵寶彝爵 · 集成8823 · 字形 32_E68C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-5.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧鬯部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%88%B5/xiaozhuan",
      "note": "汉典字形资料 · 說文‧鬯部 · 字形 27_7235；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-2.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲後262 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%88%B5/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後262 · 字形 92_E3E0；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-7.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "cloth",
  "title": "巾",
  "pinyin": "jīn",
  "shortGloss": "下垂的佩巾；布巾。",
  "summary": "甲金文字形像下垂的佩巾。金文中也借作巿，指盖在衣裳上的服饰。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "下垂的佩巾；布巾。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的巾读为巿，指红色的蔽膝服饰。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "赤巾",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "巾",
    "jīn"
  ],
  "parts": [
    "巾"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0580",
    "西周中期 · 曶壺蓋 · 集成9728 · 由已核验字体轮廓导出",
    "說文‧巾部 · 由已核验字体轮廓导出",
    "西漢 · 一號墓竹簡19 · 由已核验字体轮廓导出",
    "曶壺"
  ],
  "witnesses": [
    "cloth-oracle",
    "cloth-bronze",
    "cloth-seal",
    "cloth-clerical"
  ],
  "frames": [
    {
      "id": "glyph-cloth-oracle",
      "title": "甲骨文里的「巾」",
      "phase": "构形",
      "description": "甲金文字形像下垂的佩巾。金文中也借作巿，指盖在衣裳上的服饰。",
      "glyph": "cloth-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0580",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "cloth-oracle",
        "ratio": 1.75,
        "boxes": [
          {
            "label": "佩巾形",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-cloth-bronze",
      "title": "金文里的「巾」",
      "phase": "字形",
      "description": "此件金文字形见于西周中期 · 曶壺蓋 · 集成9728。",
      "glyph": "cloth-bronze",
      "visual": "character",
      "evidence": "西周中期 · 曶壺蓋 · 集成9728 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "cloth-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-cloth-seal",
      "title": "小篆里的「巾」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "cloth-seal",
      "visual": "character",
      "evidence": "說文‧巾部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "cloth-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-cloth-clerical",
      "title": "隶书里的「巾」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "cloth-clerical",
      "visual": "character",
      "evidence": "西漢 · 一號墓竹簡19 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "cloth-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「巾」",
      "phase": "字义",
      "description": "这里的巾读为巿，指红色的蔽膝服饰。",
      "display": "赤巾",
      "visual": "text",
      "highlightChar": "巾",
      "evidence": "曶壺",
      "citations": [
        {
          "label": "曶壺",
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
      "text": "赤巾",
      "citation": "曶壺",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "赤巾"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 巾",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B7%BE",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "曶壺",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B7%BE",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0580",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0580.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「巾」，编号 0580；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周中期 · 曶壺蓋 · 集成9728 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B7%BE/jinwen",
      "note": "汉典字形资料 · 西周中期 · 曶壺蓋 · 集成9728 · 字形 32_F69C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-4.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧巾部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B7%BE/xiaozhuan",
      "note": "汉典字形资料 · 說文‧巾部 · 字形 27_5DFE；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-2.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 一號墓竹簡19 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B7%BE/lishu",
      "note": "汉典字形资料 · 西漢 · 一號墓竹簡19 · 字形 92_F4BE；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-6.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "jade",
  "title": "玉",
  "pinyin": "yù",
  "shortGloss": "玉石；珍贵、美好的事物。",
  "summary": "甲骨文像丝线串起数片玉石。早期金文及小篆的玉形似王，后来增加区别点画。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "玉石；珍贵、美好的事物。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "易读作赐，铭文记赐予五类玉器。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "易玉五品",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "玉",
    "yù"
  ],
  "parts": [
    "玉"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0032",
    "西周早期 · 鳳作且癸簋 · 集成3712 · 由已核验字体轮廓导出",
    "說文‧玉部 · 由已核验字体轮廓导出",
    "西漢 · 滿城漢墓玉人 · 由已核验字体轮廓导出",
    "穆公鼎"
  ],
  "witnesses": [
    "jade-oracle",
    "jade-bronze",
    "jade-seal",
    "jade-clerical"
  ],
  "frames": [
    {
      "id": "glyph-jade-oracle",
      "title": "甲骨文里的「玉」",
      "phase": "构形",
      "description": "甲骨文像丝线串起数片玉石。早期金文及小篆的玉形似王，后来增加区别点画。",
      "glyph": "jade-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0032",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "jade-oracle",
        "ratio": 1.8636363636363635,
        "boxes": [
          {
            "label": "串联玉片",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-jade-bronze",
      "title": "金文里的「玉」",
      "phase": "字形",
      "description": "此件金文字形见于西周早期 · 鳳作且癸簋 · 集成3712。",
      "glyph": "jade-bronze",
      "visual": "character",
      "evidence": "西周早期 · 鳳作且癸簋 · 集成3712 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "jade-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-jade-seal",
      "title": "小篆里的「玉」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "jade-seal",
      "visual": "character",
      "evidence": "說文‧玉部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "jade-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-jade-clerical",
      "title": "隶书里的「玉」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "jade-clerical",
      "visual": "character",
      "evidence": "西漢 · 滿城漢墓玉人 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "jade-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「玉」",
      "phase": "字义",
      "description": "易读作赐，铭文记赐予五类玉器。",
      "display": "易玉五品",
      "visual": "text",
      "highlightChar": "玉",
      "evidence": "穆公鼎",
      "citations": [
        {
          "label": "穆公鼎",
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
      "text": "易玉五品",
      "citation": "穆公鼎",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "易玉五品"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 玉",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%8E%89",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "穆公鼎",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%8E%89",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0032",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0032.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「玉」，编号 0032；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 鳳作且癸簋 · 集成3712 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%8E%89/jinwen",
      "note": "汉典字形资料 · 西周早期 · 鳳作且癸簋 · 集成3712 · 字形 31_E21C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-12.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧玉部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%8E%89/xiaozhuan",
      "note": "汉典字形资料 · 說文‧玉部 · 字形 27_7389；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-6.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 滿城漢墓玉人 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=91.E18E",
      "note": "汉典字形资料 · 西漢 · 滿城漢墓玉人 · 字形 91_E18E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-16.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "broom",
  "title": "帚",
  "pinyin": "zhǒu",
  "shortGloss": "扫帚。",
  "summary": "早期字形取长叶植物捆成的扫帚形象，甲金文也常借作婦。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "扫帚。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "帚读作婦，㞢读作有，记妇好有子。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "帚好㞢子",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "帚",
    "zhǒu"
  ],
  "parts": [
    "帚"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0581",
    "商代晚期 · 大黽帚方鼎 · 集成1711 · 由已核验字体轮廓导出",
    "說文‧巾部 · 由已核验字体轮廓导出",
    "西漢 · 天文雜占2.6 · 由已核验字体轮廓导出",
    "《甲骨文合集》94"
  ],
  "witnesses": [
    "broom-oracle",
    "broom-bronze",
    "broom-seal",
    "broom-clerical"
  ],
  "frames": [
    {
      "id": "glyph-broom-oracle",
      "title": "甲骨文里的「帚」",
      "phase": "构形",
      "description": "早期字形取长叶植物捆成的扫帚形象，甲金文也常借作婦。",
      "glyph": "broom-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0581",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "broom-oracle",
        "ratio": 1.5909090909090908,
        "boxes": [
          {
            "label": "帚形",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-broom-bronze",
      "title": "金文里的「帚」",
      "phase": "字形",
      "description": "此件金文字形见于商代晚期 · 大黽帚方鼎 · 集成1711。",
      "glyph": "broom-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 大黽帚方鼎 · 集成1711 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "broom-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-broom-seal",
      "title": "小篆里的「帚」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "broom-seal",
      "visual": "character",
      "evidence": "說文‧巾部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "broom-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-broom-clerical",
      "title": "隶书里的「帚」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "broom-clerical",
      "visual": "character",
      "evidence": "西漢 · 天文雜占2.6 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "broom-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「帚」",
      "phase": "字义",
      "description": "帚读作婦，㞢读作有，记妇好有子。",
      "display": "帚好㞢子",
      "visual": "text",
      "highlightChar": "帚",
      "evidence": "《甲骨文合集》94",
      "citations": [
        {
          "label": "《甲骨文合集》94",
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
      "text": "帚好㞢子",
      "citation": "《甲骨文合集》94",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "帚好㞢子"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 帚",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B8%9A",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》94",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B8%9A",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0581",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0581.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「帚」，编号 0581；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 大黽帚方鼎 · 集成1711 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B8%9A/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 大黽帚方鼎 · 集成1711 · 字形 32_F6B4；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-13.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧巾部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B8%9A/xiaozhuan",
      "note": "汉典字形资料 · 說文‧巾部 · 字形 27_5E1A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-6.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 天文雜占2.6 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B8%9A/lishu",
      "note": "汉典字形资料 · 西漢 · 天文雜占2.6 · 字形 92_F510；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-18.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push(
{
  "id": "brow",
  "title": "眉",
  "pinyin": "méi",
  "shortGloss": "眉毛。",
  "summary": "甲骨、金文把眉毛与眼睛合画，突出眼睛上方的眉。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "眉毛。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这一天整天下雨；眉在这里借作彌，表示终日。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "𢆶(茲)雨眉(彌)日",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "眉",
    "méi"
  ],
  "parts": [
    "眉"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "鐵73.1 賓組 · 合4503",
    "oracle-41_F500",
    "西周中期 · 各口凵鼎 · 集成2705",
    "bronze-31_F3C9",
    "說文‧眉部",
    "seal-27_7709",
    "東漢 · 孔彪碑",
    "clerical-91_F3CE"
  ],
  "witnesses": [
    "brow-oracle",
    "brow-bronze",
    "brow-seal",
    "brow-clerical"
  ],
  "frames": [
    {
      "id": "glyph-brow-oracle",
      "title": "甲骨文里的「眉」",
      "phase": "构形",
      "description": "甲骨、金文把眉毛与眼睛合画，突出眼睛上方的眉。",
      "visual": "character",
      "glyph": "brow-oracle",
      "evidence": "鐵73.1 賓組 · 合4503",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "brow-oracle",
        "ratio": 1.3235974304068523,
        "boxes": [
          {
            "label": "眉与眼的组合",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-brow-bronze",
      "title": "金文里的「眉」",
      "phase": "字形",
      "description": "西周中期 · 各口凵鼎 · 集成2705中的「眉」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "brow-bronze",
      "evidence": "西周中期 · 各口凵鼎 · 集成2705",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "brow-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-brow-seal",
      "title": "小篆里的「眉」",
      "phase": "字形",
      "description": "說文‧眉部中的「眉」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "brow-seal",
      "evidence": "說文‧眉部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "brow-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-brow-clerical",
      "title": "隶书里的「眉」",
      "phase": "字形",
      "description": "東漢 · 孔彪碑中的「眉」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "brow-clerical",
      "evidence": "東漢 · 孔彪碑",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "brow-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「眉」",
      "phase": "字义",
      "description": "这一天整天下雨；眉在这里借作彌，表示终日。",
      "display": "𢆶(茲)雨眉(彌)日",
      "visual": "text",
      "highlightChar": "眉",
      "evidence": "《甲骨文合集》27931",
      "citations": [
        {
          "label": "《甲骨文合集》27931",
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
      "text": "𢆶(茲)雨眉(彌)日",
      "citation": "《甲骨文合集》27931",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "𢆶(茲)雨眉(彌)日"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 眉",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9C%89",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》27931",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9C%89",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "鐵73.1 賓組 · 合4503",
      "url": "https://www.zdic.net/hans/%E7%9C%89/jiaguwen",
      "note": "汉典字形资料 · 鐵73.1 賓組 · 合4503 · 字形 41_F500；識印固定版本字体轮廓（oracle-5.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 各口凵鼎 · 集成2705",
      "url": "https://www.zdic.net/hans/%E7%9C%89/jinwen",
      "note": "汉典字形资料 · 西周中期 · 各口凵鼎 · 集成2705 · 字形 31_F3C9；識印固定版本字体轮廓（bronze-6.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧眉部",
      "url": "https://www.zdic.net/hans/%E7%9C%89/xiaozhuan",
      "note": "汉典字形资料 · 說文‧眉部 · 字形 27_7709；識印固定版本字体轮廓（seal-3.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "東漢 · 孔彪碑",
      "url": "https://www.zdic.net/hans/%E7%9C%89/lishu",
      "note": "汉典字形资料 · 東漢 · 孔彪碑 · 字形 91_F3CE；識印固定版本字体轮廓（clerical-8.woff2，slot 1）"
    }
  ]
},
{
  "id": "body",
  "title": "身",
  "pinyin": "shēn",
  "shortGloss": "身体；自身。",
  "summary": "早期身字在人形腹部突出半圆，有时加点指示肚脐；由腹部引申为身体。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "身体；自身。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "商王腹部有疾。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王疾身",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "身",
    "shēn"
  ],
  "parts": [
    "身"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "合13669 賓組 · 合13669",
    "oracle-44_E23B",
    "西周早期 · 獻簋 · 集成4205",
    "bronze-33_E10A",
    "說文‧身部",
    "seal-27_8EAB",
    "西漢 · 老子甲16",
    "clerical-93_E0BF"
  ],
  "witnesses": [
    "body-oracle",
    "body-bronze",
    "body-seal",
    "body-clerical"
  ],
  "frames": [
    {
      "id": "glyph-body-oracle",
      "title": "甲骨文里的「身」",
      "phase": "构形",
      "description": "早期身字在人形腹部突出半圆，有时加点指示肚脐；由腹部引申为身体。",
      "visual": "character",
      "glyph": "body-oracle",
      "evidence": "合13669 賓組 · 合13669",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "body-oracle",
        "ratio": 0.3315238464521132,
        "boxes": [
          {
            "label": "侧身腹部",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-body-bronze",
      "title": "金文里的「身」",
      "phase": "字形",
      "description": "西周早期 · 獻簋 · 集成4205中的「身」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "body-bronze",
      "evidence": "西周早期 · 獻簋 · 集成4205",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "body-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-body-seal",
      "title": "小篆里的「身」",
      "phase": "字形",
      "description": "說文‧身部中的「身」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "body-seal",
      "evidence": "說文‧身部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "body-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-body-clerical",
      "title": "隶书里的「身」",
      "phase": "字形",
      "description": "西漢 · 老子甲16中的「身」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "body-clerical",
      "evidence": "西漢 · 老子甲16",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "body-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「身」",
      "phase": "字义",
      "description": "商王腹部有疾。",
      "display": "王疾身",
      "visual": "text",
      "highlightChar": "身",
      "evidence": "《甲骨文合集》822正",
      "citations": [
        {
          "label": "《甲骨文合集》822正",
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
      "text": "王疾身",
      "citation": "《甲骨文合集》822正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王疾身"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 身",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%BA%AB",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》822正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%BA%AB",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "合13669 賓組 · 合13669",
      "url": "https://www.zdic.net/hans/%E8%BA%AB/jiaguwen",
      "note": "汉典字形资料 · 合13669 賓組 · 合13669 · 字形 44_E23B；識印固定版本字体轮廓（oracle-8.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 獻簋 · 集成4205",
      "url": "https://www.zdic.net/hans/%E8%BA%AB/jinwen",
      "note": "汉典字形资料 · 西周早期 · 獻簋 · 集成4205 · 字形 33_E10A；識印固定版本字体轮廓（bronze-8.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧身部",
      "url": "https://www.zdic.net/hans/%E8%BA%AB/xiaozhuan",
      "note": "汉典字形资料 · 說文‧身部 · 字形 27_8EAB；識印固定版本字体轮廓（seal-4.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲16",
      "url": "https://www.zdic.net/hans/%E8%BA%AB/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲16 · 字形 93_E0BF；識印固定版本字体轮廓（clerical-11.woff2，slot 0）"
    }
  ]
},
{
  "id": "step",
  "title": "步",
  "pinyin": "bù",
  "shortGloss": "步行；脚步。",
  "summary": "甲骨、金文由两个足形组成，像左右脚一前一后踏出。古代两脚各进一次称一步。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "步行；脚步。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "今日不要步行。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "今日勿步",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "步",
    "bù"
  ],
  "parts": [
    "步"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "鐵22.2 賓組 · 合19249",
    "oracle-41_E7D2",
    "戰國晚期 · 兆域圖銅版 · 集成10478",
    "bronze-31_E73A",
    "說文‧步部",
    "seal-27_6B65",
    "西漢 · 孫子133",
    "clerical-91_E874"
  ],
  "witnesses": [
    "step-oracle",
    "step-bronze",
    "step-seal",
    "step-clerical"
  ],
  "frames": [
    {
      "id": "glyph-step-oracle",
      "title": "甲骨文里的「步」",
      "phase": "构形",
      "description": "甲骨、金文由两个足形组成，像左右脚一前一后踏出。古代两脚各进一次称一步。",
      "visual": "character",
      "glyph": "step-oracle",
      "evidence": "鐵22.2 賓組 · 合19249",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "step-oracle",
        "ratio": 0.25266384778012685,
        "boxes": [
          {
            "label": "前后两个足形",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-step-bronze",
      "title": "金文里的「步」",
      "phase": "字形",
      "description": "戰國晚期 · 兆域圖銅版 · 集成10478中的「步」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "step-bronze",
      "evidence": "戰國晚期 · 兆域圖銅版 · 集成10478",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "step-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-step-seal",
      "title": "小篆里的「步」",
      "phase": "字形",
      "description": "說文‧步部中的「步」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "step-seal",
      "evidence": "說文‧步部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "step-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-step-clerical",
      "title": "隶书里的「步」",
      "phase": "字形",
      "description": "西漢 · 孫子133中的「步」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "step-clerical",
      "evidence": "西漢 · 孫子133",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "step-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「步」",
      "phase": "字义",
      "description": "今日不要步行。",
      "display": "今日勿步",
      "visual": "text",
      "highlightChar": "步",
      "evidence": "《甲骨文合集》17154",
      "citations": [
        {
          "label": "《甲骨文合集》17154",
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
      "text": "今日勿步",
      "citation": "《甲骨文合集》17154",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "今日勿步"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 步",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%AD%A5",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》17154",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%AD%A5",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "鐵22.2 賓組 · 合19249",
      "url": "https://www.zdic.net/hans/%E6%AD%A5/jiaguwen",
      "note": "汉典字形资料 · 鐵22.2 賓組 · 合19249 · 字形 41_E7D2；識印固定版本字体轮廓（oracle-0.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "戰國晚期 · 兆域圖銅版 · 集成10478",
      "url": "https://www.zdic.net/hans/%E6%AD%A5/jinwen",
      "note": "汉典字形资料 · 戰國晚期 · 兆域圖銅版 · 集成10478 · 字形 31_E73A；識印固定版本字体轮廓（bronze-0.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧步部",
      "url": "https://www.zdic.net/hans/%E6%AD%A5/xiaozhuan",
      "note": "汉典字形资料 · 說文‧步部 · 字形 27_6B65；識印固定版本字体轮廓（seal-0.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 孫子133",
      "url": "https://www.zdic.net/hans/%E6%AD%A5/lishu",
      "note": "汉典字形资料 · 西漢 · 孫子133 · 字形 91_E874；識印固定版本字体轮廓（clerical-1.woff2，slot 0）"
    }
  ]
},
{
  "id": "woman",
  "title": "女",
  "pinyin": "nǚ",
  "shortGloss": "女子；女性。",
  "summary": "早期女字呈屈膝坐姿、双手交叠的人形。古文字女、母二字有时互用。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "女子；女性。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "女指妇女，与士、羊、牛并列。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "士女羊牛",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "女",
    "nǚ"
  ],
  "parts": [
    "女"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "鐵164.1 · 合3091",
    "oracle-43_EC67",
    "西周早期 · 龏作又母辛鬲 · 集成688",
    "bronze-33_F00B",
    "說文‧女部",
    "seal-27_5973",
    "西漢 · 老子甲後212",
    "clerical-93_F6D6"
  ],
  "witnesses": [
    "woman-oracle",
    "woman-bronze",
    "woman-seal",
    "woman-clerical"
  ],
  "frames": [
    {
      "id": "glyph-woman-oracle",
      "title": "甲骨文里的「女」",
      "phase": "构形",
      "description": "早期女字呈屈膝坐姿、双手交叠的人形。古文字女、母二字有时互用。",
      "visual": "character",
      "glyph": "woman-oracle",
      "evidence": "鐵164.1 · 合3091",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "woman-oracle",
        "ratio": 0.3600775193798449,
        "boxes": [
          {
            "label": "屈膝与交手人形",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-woman-bronze",
      "title": "金文里的「女」",
      "phase": "字形",
      "description": "西周早期 · 龏作又母辛鬲 · 集成688中的「女」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "woman-bronze",
      "evidence": "西周早期 · 龏作又母辛鬲 · 集成688",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "woman-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-woman-seal",
      "title": "小篆里的「女」",
      "phase": "字形",
      "description": "說文‧女部中的「女」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "woman-seal",
      "evidence": "說文‧女部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "woman-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-woman-clerical",
      "title": "隶书里的「女」",
      "phase": "字形",
      "description": "西漢 · 老子甲後212中的「女」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "woman-clerical",
      "evidence": "西漢 · 老子甲後212",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "woman-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「女」",
      "phase": "字义",
      "description": "女指妇女，与士、羊、牛并列。",
      "display": "士女羊牛",
      "visual": "text",
      "highlightChar": "女",
      "evidence": "师㝨簋铭文",
      "citations": [
        {
          "label": "师㝨簋铭文",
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
      "text": "士女羊牛",
      "citation": "师㝨簋铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "士女羊牛"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 女",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A5%B3",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "师㝨簋铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A5%B3",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "鐵164.1 · 合3091",
      "url": "https://www.zdic.net/hans/%E5%A5%B3/jiaguwen",
      "note": "汉典字形资料 · 鐵164.1 · 合3091 · 字形 43_EC67；識印固定版本字体轮廓（oracle-6.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 龏作又母辛鬲 · 集成688",
      "url": "https://www.zdic.net/hans/%E5%A5%B3/jinwen",
      "note": "汉典字形资料 · 西周早期 · 龏作又母辛鬲 · 集成688 · 字形 33_F00B；識印固定版本字体轮廓（bronze-6.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧女部",
      "url": "https://www.zdic.net/hans/%E5%A5%B3/xiaozhuan",
      "note": "汉典字形资料 · 說文‧女部 · 字形 27_5973；識印固定版本字体轮廓（seal-3.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後212",
      "url": "https://www.zdic.net/hans/%E5%A5%B3/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後212 · 字形 93_F6D6；識印固定版本字体轮廓（clerical-9.woff2，slot 2）"
    }
  ]
},
{
  "id": "child",
  "title": "子",
  "pinyin": "zǐ",
  "shortGloss": "孩子；子女。",
  "summary": "子字早期多种写法均取幼儿形象，头部较大、双手伸出。后来字义引申为尊称。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "孩子；子女。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "指怀孕。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "有子",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "子",
    "zǐ"
  ],
  "parts": [
    "子"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "前4.29.4 𠂤賓間 · 合3122",
    "oracle-43_E6CC",
    "西周晚期 · 六年召伯虎簋 · 集成4293",
    "bronze-34_E869",
    "說文‧子部",
    "seal-27_5B50",
    "西漢 · 老子甲36",
    "clerical-94_ECC4"
  ],
  "witnesses": [
    "child-oracle",
    "child-bronze",
    "child-seal",
    "child-clerical"
  ],
  "frames": [
    {
      "id": "glyph-child-oracle",
      "title": "甲骨文里的「子」",
      "phase": "构形",
      "description": "子字早期多种写法均取幼儿形象，头部较大、双手伸出。后来字义引申为尊称。",
      "visual": "character",
      "glyph": "child-oracle",
      "evidence": "前4.29.4 𠂤賓間 · 合3122",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "child-oracle",
        "ratio": 0.3744186046511628,
        "boxes": [
          {
            "label": "幼儿头与手",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-child-bronze",
      "title": "金文里的「子」",
      "phase": "字形",
      "description": "西周晚期 · 六年召伯虎簋 · 集成4293中的「子」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "child-bronze",
      "evidence": "西周晚期 · 六年召伯虎簋 · 集成4293",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "child-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-child-seal",
      "title": "小篆里的「子」",
      "phase": "字形",
      "description": "說文‧子部中的「子」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "child-seal",
      "evidence": "說文‧子部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "child-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-child-clerical",
      "title": "隶书里的「子」",
      "phase": "字形",
      "description": "西漢 · 老子甲36中的「子」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "child-clerical",
      "evidence": "西漢 · 老子甲36",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "child-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「子」",
      "phase": "字义",
      "description": "指怀孕。",
      "display": "有子",
      "visual": "text",
      "highlightChar": "子",
      "evidence": "《甲骨文合集》94",
      "citations": [
        {
          "label": "《甲骨文合集》94",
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
      "text": "有子",
      "citation": "《甲骨文合集》94",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "有子"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 子",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AD%90",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》94",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AD%90",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "前4.29.4 𠂤賓間 · 合3122",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=43.E6CC",
      "note": "汉典字形资料 · 前4.29.4 𠂤賓間 · 合3122 · 字形 43_E6CC；識印固定版本字体轮廓（oracle-13.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 六年召伯虎簋 · 集成4293",
      "url": "https://www.zdic.net/hans/%E5%AD%90/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 六年召伯虎簋 · 集成4293 · 字形 34_E869；識印固定版本字体轮廓（bronze-13.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧子部",
      "url": "https://www.zdic.net/hans/%E5%AD%90/xiaozhuan",
      "note": "汉典字形资料 · 說文‧子部 · 字形 27_5B50；識印固定版本字体轮廓（seal-6.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲36",
      "url": "https://www.zdic.net/hans/%E5%AD%90/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲36 · 字形 94_ECC4；識印固定版本字体轮廓（clerical-18.woff2，slot 0）"
    }
  ]
},
{
  "id": "mother",
  "title": "母",
  "pinyin": "mǔ",
  "shortGloss": "母亲。",
  "summary": "母在女形上添两点表示哺育，与女字有分化关系。古文母也借作毋，表示不要。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "母亲。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "年幼时就离开父母。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "少去母父",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "母",
    "mǔ"
  ],
  "parts": [
    "母"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲230 𠂤組 · 合19951",
    "oracle-43_ECB4",
    "商代晚期 · 司母戊方鼎 · 集成1706",
    "bronze-33_F14C",
    "說文‧女部",
    "seal-27_6BCD",
    "西漢 · 老子甲29",
    "clerical-93_F70F"
  ],
  "witnesses": [
    "mother-oracle",
    "mother-bronze",
    "mother-seal",
    "mother-clerical"
  ],
  "frames": [
    {
      "id": "glyph-mother-oracle",
      "title": "甲骨文里的「母」",
      "phase": "构形",
      "description": "母在女形上添两点表示哺育，与女字有分化关系。古文母也借作毋，表示不要。",
      "visual": "character",
      "glyph": "mother-oracle",
      "evidence": "甲230 𠂤組 · 合19951",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "mother-oracle",
        "ratio": 0.3838697169445522,
        "boxes": [
          {
            "label": "女形与点画",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-mother-bronze",
      "title": "金文里的「母」",
      "phase": "字形",
      "description": "商代晚期 · 司母戊方鼎 · 集成1706中的「母」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "mother-bronze",
      "evidence": "商代晚期 · 司母戊方鼎 · 集成1706",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "mother-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-mother-seal",
      "title": "小篆里的「母」",
      "phase": "字形",
      "description": "說文‧女部中的「母」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "mother-seal",
      "evidence": "說文‧女部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "mother-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-mother-clerical",
      "title": "隶书里的「母」",
      "phase": "字形",
      "description": "西漢 · 老子甲29中的「母」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "mother-clerical",
      "evidence": "西漢 · 老子甲29",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "mother-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「母」",
      "phase": "字义",
      "description": "年幼时就离开父母。",
      "display": "少去母父",
      "visual": "text",
      "highlightChar": "母",
      "evidence": "哀成弔鼎铭文",
      "citations": [
        {
          "label": "哀成弔鼎铭文",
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
      "text": "少去母父",
      "citation": "哀成弔鼎铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "少去母父"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 母",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%AF%8D",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "哀成弔鼎铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%AF%8D",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲230 𠂤組 · 合19951",
      "url": "https://www.zdic.net/hans/%E6%AF%8D/jiaguwen",
      "note": "汉典字形资料 · 甲230 𠂤組 · 合19951 · 字形 43_ECB4；識印固定版本字体轮廓（oracle-6.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 司母戊方鼎 · 集成1706",
      "url": "https://www.zdic.net/hans/%E6%AF%8D/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 司母戊方鼎 · 集成1706 · 字形 33_F14C；識印固定版本字体轮廓（bronze-6.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧女部",
      "url": "https://www.zdic.net/hans/%E6%AF%8D/xiaozhuan",
      "note": "汉典字形资料 · 說文‧女部 · 字形 27_6BCD；識印固定版本字体轮廓（seal-3.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲29",
      "url": "https://www.zdic.net/hans/%E6%AF%8D/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲29 · 字形 93_F70F；識印固定版本字体轮廓（clerical-9.woff2，slot 0）"
    }
  ]
},
{
  "id": "father",
  "title": "父",
  "pinyin": "fù",
  "shortGloss": "父亲；父辈。",
  "summary": "甲金文以手持物来表示父辈，所持物有斧、杖等解释，此处用持杖示意。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "父亲；父辈。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "向三位父辈举行祰祭。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "告于三父",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "父",
    "fù"
  ],
  "parts": [
    "父"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲795 歷組 · 合32053",
    "oracle-41_EED8",
    "西周中期 · 甚諆鼎 · 集成2410",
    "bronze-31_EEF5",
    "說文‧又部",
    "seal-27_7236",
    "西漢 · 老子甲14",
    "clerical-91_F0B4"
  ],
  "witnesses": [
    "father-oracle",
    "father-bronze",
    "father-seal",
    "father-clerical"
  ],
  "frames": [
    {
      "id": "glyph-father-oracle",
      "title": "甲骨文里的「父」",
      "phase": "构形",
      "description": "甲金文以手持物来表示父辈，所持物有斧、杖等解释，此处用持杖示意。",
      "visual": "character",
      "glyph": "father-oracle",
      "evidence": "甲795 歷組 · 合32053",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "father-oracle",
        "ratio": 0.36836875548377357,
        "boxes": [
          {
            "label": "手与所持之物",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-father-bronze",
      "title": "金文里的「父」",
      "phase": "字形",
      "description": "西周中期 · 甚諆鼎 · 集成2410中的「父」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "father-bronze",
      "evidence": "西周中期 · 甚諆鼎 · 集成2410",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "father-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-father-seal",
      "title": "小篆里的「父」",
      "phase": "字形",
      "description": "說文‧又部中的「父」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "father-seal",
      "evidence": "說文‧又部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "father-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-father-clerical",
      "title": "隶书里的「父」",
      "phase": "字形",
      "description": "西漢 · 老子甲14中的「父」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "father-clerical",
      "evidence": "西漢 · 老子甲14",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "father-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「父」",
      "phase": "字义",
      "description": "向三位父辈举行祰祭。",
      "display": "告于三父",
      "visual": "text",
      "highlightChar": "父",
      "evidence": "《甲骨文合集》2330",
      "citations": [
        {
          "label": "《甲骨文合集》2330",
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
      "text": "告于三父",
      "citation": "《甲骨文合集》2330",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "告于三父"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 父",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%88%B6",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》2330",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%88%B6",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲795 歷組 · 合32053",
      "url": "https://www.zdic.net/hans/%E7%88%B6/jiaguwen",
      "note": "汉典字形资料 · 甲795 歷組 · 合32053 · 字形 41_EED8；識印固定版本字体轮廓（oracle-2.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 甚諆鼎 · 集成2410",
      "url": "https://www.zdic.net/hans/%E7%88%B6/jinwen",
      "note": "汉典字形资料 · 西周中期 · 甚諆鼎 · 集成2410 · 字形 31_EEF5；識印固定版本字体轮廓（bronze-2.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧又部",
      "url": "https://www.zdic.net/hans/%E7%88%B6/xiaozhuan",
      "note": "汉典字形资料 · 說文‧又部 · 字形 27_7236；識印固定版本字体轮廓（seal-1.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲14",
      "url": "https://www.zdic.net/hans/%E7%88%B6/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲14 · 字形 91_F0B4；識印固定版本字体轮廓（clerical-3.woff2，slot 0）"
    }
  ]
},
{
  "id": "friend",
  "title": "友",
  "pinyin": "yǒu",
  "shortGloss": "朋友；友好。",
  "summary": "早期友字由两个同向手形组合，表示友好交往；又也兼有表音作用。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "朋友；友好。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "你们的同僚和友伴。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "乃寮與乃友",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "友",
    "yǒu"
  ],
  "parts": [
    "友"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲3063 賓組 · 合18144",
    "oracle-41_EFE7",
    "西周早期 · 麥方鼎 · 集成2706",
    "bronze-31_F007",
    "說文‧又部",
    "seal-27_53CB",
    "西漢 · 老子乙前145下",
    "clerical-91_F11B"
  ],
  "witnesses": [
    "friend-oracle",
    "friend-bronze",
    "friend-seal",
    "friend-clerical"
  ],
  "frames": [
    {
      "id": "glyph-friend-oracle",
      "title": "甲骨文里的「友」",
      "phase": "构形",
      "description": "早期友字由两个同向手形组合，表示友好交往；又也兼有表音作用。",
      "visual": "character",
      "glyph": "friend-oracle",
      "evidence": "甲3063 賓組 · 合18144",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "friend-oracle",
        "ratio": 0.5255813953488372,
        "boxes": [
          {
            "label": "两个手形",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-friend-bronze",
      "title": "金文里的「友」",
      "phase": "字形",
      "description": "西周早期 · 麥方鼎 · 集成2706中的「友」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "friend-bronze",
      "evidence": "西周早期 · 麥方鼎 · 集成2706",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "friend-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-friend-seal",
      "title": "小篆里的「友」",
      "phase": "字形",
      "description": "說文‧又部中的「友」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "friend-seal",
      "evidence": "說文‧又部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "friend-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-friend-clerical",
      "title": "隶书里的「友」",
      "phase": "字形",
      "description": "西漢 · 老子乙前145下中的「友」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "friend-clerical",
      "evidence": "西漢 · 老子乙前145下",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "friend-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「友」",
      "phase": "字义",
      "description": "你们的同僚和友伴。",
      "display": "乃寮與乃友",
      "visual": "text",
      "highlightChar": "友",
      "evidence": "令方彝铭文",
      "citations": [
        {
          "label": "令方彝铭文",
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
      "text": "乃寮與乃友",
      "citation": "令方彝铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "乃寮與乃友"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 友",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%8B",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "令方彝铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%8B",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲3063 賓組 · 合18144",
      "url": "https://www.zdic.net/hans/%E5%8F%8B/jiaguwen",
      "note": "汉典字形资料 · 甲3063 賓組 · 合18144 · 字形 41_EFE7；識印固定版本字体轮廓（oracle-11.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 麥方鼎 · 集成2706",
      "url": "https://www.zdic.net/hans/%E5%8F%8B/jinwen",
      "note": "汉典字形资料 · 西周早期 · 麥方鼎 · 集成2706 · 字形 31_F007；識印固定版本字体轮廓（bronze-12.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧又部",
      "url": "https://www.zdic.net/hans/%E5%8F%8B/xiaozhuan",
      "note": "汉典字形资料 · 說文‧又部 · 字形 27_53CB；識印固定版本字体轮廓（seal-6.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前145下",
      "url": "https://www.zdic.net/hans/%E5%8F%8B/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前145下 · 字形 91_F11B；識印固定版本字体轮廓（clerical-16.woff2，slot 0）"
    }
  ]
},
{
  "id": "rest",
  "title": "休",
  "pinyin": "xiū",
  "shortGloss": "休息；停止。",
  "summary": "甲骨、金文把人和木组合，表现人在树荫下背靠树干休息。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "休息；停止。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "周王结束宴饮，然后射箭。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王休匽(宴)，乃射",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "休",
    "xiū"
  ],
  "parts": [
    "休"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲55 · 合8163",
    "oracle-42_EAD6",
    "西周早期 · 舍父鼎 · 集成2629",
    "bronze-32_E9FC",
    "說文‧木部",
    "seal-27_4F11",
    "西漢 · 老子甲後283",
    "clerical-92_E920"
  ],
  "witnesses": [
    "rest-oracle",
    "rest-bronze",
    "rest-seal",
    "rest-clerical"
  ],
  "frames": [
    {
      "id": "glyph-rest-oracle",
      "title": "甲骨文里的「休」",
      "phase": "构形",
      "description": "甲骨、金文把人和木组合，表现人在树荫下背靠树干休息。",
      "visual": "character",
      "glyph": "rest-oracle",
      "evidence": "甲55 · 合8163",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "rest-oracle",
        "ratio": 0.5269767441860466,
        "boxes": [
          {
            "label": "人与树",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-rest-bronze",
      "title": "金文里的「休」",
      "phase": "字形",
      "description": "西周早期 · 舍父鼎 · 集成2629中的「休」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "rest-bronze",
      "evidence": "西周早期 · 舍父鼎 · 集成2629",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "rest-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-rest-seal",
      "title": "小篆里的「休」",
      "phase": "字形",
      "description": "說文‧木部中的「休」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "rest-seal",
      "evidence": "說文‧木部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "rest-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-rest-clerical",
      "title": "隶书里的「休」",
      "phase": "字形",
      "description": "西漢 · 老子甲後283中的「休」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "rest-clerical",
      "evidence": "西漢 · 老子甲後283",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "rest-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「休」",
      "phase": "字义",
      "description": "周王结束宴饮，然后射箭。",
      "display": "王休匽(宴)，乃射",
      "visual": "text",
      "highlightChar": "休",
      "evidence": "噩侯鼎铭文",
      "citations": [
        {
          "label": "噩侯鼎铭文",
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
      "text": "王休匽(宴)，乃射",
      "citation": "噩侯鼎铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王休匽(宴)，乃射"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 休",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BC%91",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "噩侯鼎铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BC%91",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲55 · 合8163",
      "url": "https://www.zdic.net/hans/%E4%BC%91/jiaguwen",
      "note": "汉典字形资料 · 甲55 · 合8163 · 字形 42_EAD6；識印固定版本字体轮廓（oracle-10.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 舍父鼎 · 集成2629",
      "url": "https://www.zdic.net/hans/%E4%BC%91/jinwen",
      "note": "汉典字形资料 · 西周早期 · 舍父鼎 · 集成2629 · 字形 32_E9FC；識印固定版本字体轮廓（bronze-11.woff2，slot 1）"
    },
    {
      "id": "witness-2",
      "label": "說文‧木部",
      "url": "https://www.zdic.net/hans/%E4%BC%91/xiaozhuan",
      "note": "汉典字形资料 · 說文‧木部 · 字形 27_4F11；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後283",
      "url": "https://www.zdic.net/hans/%E4%BC%91/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後283 · 字形 92_E920；識印固定版本字体轮廓（clerical-14.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "brightness",
  "title": "明",
  "pinyin": "míng",
  "shortGloss": "光明；明亮；天明",
  "summary": "甲骨文有日月相合、月照窗牖等写法，所示归字形含弯月及日形，意在表现光明。《说文》收朙，明为古文。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "光明；明亮；天明",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "乙巳这日天刚亮时下雨。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "乙巳明雨",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "明",
    "míng"
  ],
  "parts": [
    "明"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0518",
    "oracle-0518",
    "西周早期 · 戒作方廾官鬲 · 集成566 · 由已核验字体轮廓导出",
    "bronze-32_F0AB",
    "說文‧明部 · 由已核验字体轮廓导出",
    "seal-27_F062",
    "西漢 · 老子乙前1上 · 由已核验字体轮廓导出",
    "clerical-92_EEED"
  ],
  "witnesses": [
    "brightness-oracle",
    "brightness-bronze",
    "brightness-seal",
    "brightness-clerical"
  ],
  "frames": [
    {
      "id": "glyph-brightness-oracle",
      "title": "甲骨文里的「明」",
      "phase": "构形",
      "description": "甲骨文有日月相合、月照窗牖等写法，所示归字形含弯月及日形，意在表现光明。《说文》收朙，明为古文。",
      "visual": "character",
      "glyph": "brightness-oracle",
      "evidence": "档案归字摹本 · JGW 0518",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "brightness-oracle",
        "ratio": 0.696969696969697,
        "boxes": [
          {
            "label": "月和日形",
            "x": 7,
            "y": 7,
            "w": 86,
            "h": 86
          }
        ]
      }
    },
    {
      "id": "glyph-brightness-bronze",
      "title": "金文里的「明」",
      "phase": "字形",
      "description": "金文实例可以和甲骨写法并列观察。",
      "visual": "character",
      "glyph": "brightness-bronze",
      "evidence": "西周早期 · 戒作方廾官鬲 · 集成566 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "brightness-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-brightness-seal",
      "title": "小篆里的「明」",
      "phase": "字形",
      "description": "《说文》所收小篆实例，字形线条规整。",
      "visual": "character",
      "glyph": "brightness-seal",
      "evidence": "說文‧明部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "brightness-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-brightness-clerical",
      "title": "隶书里的「明」",
      "phase": "字形",
      "description": "老子乙前1上所收字形，观察横竖笔画在隶书中的写法。",
      "visual": "character",
      "glyph": "brightness-clerical",
      "evidence": "西漢 · 老子乙前1上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "brightness-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「明」",
      "phase": "字义",
      "description": "乙巳这日天刚亮时下雨。",
      "display": "乙巳明雨",
      "visual": "text",
      "highlightChar": "明",
      "evidence": "《甲骨文合集》481",
      "citations": [
        {
          "label": "《甲骨文合集》481",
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
      "text": "乙巳明雨",
      "citation": "《甲骨文合集》481",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "乙巳明雨"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 明",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%98%8E",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》481",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%98%8E",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0518",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0518.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「明」，编号 0518；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 戒作方廾官鬲 · 集成566 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%98%8E/jinwen",
      "note": "汉典字形资料 · 字形 32_F0AB；識印固定版本字体轮廓（bronze-6.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧明部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%98%8E/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_F062；識印固定版本字体轮廓（seal-3.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前1上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%98%8E/lishu",
      "note": "汉典字形资料 · 字形 92_EEED；識印固定版本字体轮廓（clerical-9.woff2，slot 1）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "timebranch",
  "title": "辰",
  "pinyin": "chén",
  "shortGloss": "十二地支第五位；时日",
  "summary": "早期辰形有大贝农具和短柄除草器两种解释；甲骨金文已用作地支，后来也表示时日。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "十二地支第五位；时日",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "四月的日辰为丁未。隹读作唯。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "隹四月辰在丁未",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "辰",
    "chén"
  ],
  "parts": [
    "辰"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1045",
    "oracle-1045",
    "西周早期 · 臣辰父乙鼎 · 集成2004 · 由已核验字体轮廓导出",
    "bronze-34_E9AC",
    "說文‧辰部 · 由已核验字体轮廓导出",
    "seal-27_8FB0",
    "西漢 · 老子乙前43上 · 由已核验字体轮廓导出",
    "clerical-94_ED58"
  ],
  "witnesses": [
    "timebranch-oracle",
    "timebranch-bronze",
    "timebranch-seal",
    "timebranch-clerical"
  ],
  "frames": [
    {
      "id": "glyph-timebranch-oracle",
      "title": "甲骨文里的「辰」",
      "phase": "构形",
      "description": "早期辰形有大贝农具和短柄除草器两种解释；甲骨金文已用作地支，后来也表示时日。",
      "visual": "character",
      "glyph": "timebranch-oracle",
      "evidence": "档案归字摹本 · JGW 1045",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "timebranch-oracle",
        "ratio": 0.7575757575757576,
        "boxes": [
          {
            "label": "辰的早期器形",
            "x": 7,
            "y": 7,
            "w": 86,
            "h": 86
          }
        ]
      }
    },
    {
      "id": "glyph-timebranch-bronze",
      "title": "金文里的「辰」",
      "phase": "字形",
      "description": "金文实例可以和甲骨写法并列观察。",
      "visual": "character",
      "glyph": "timebranch-bronze",
      "evidence": "西周早期 · 臣辰父乙鼎 · 集成2004 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "timebranch-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-timebranch-seal",
      "title": "小篆里的「辰」",
      "phase": "字形",
      "description": "《说文》所收小篆实例，字形线条规整。",
      "visual": "character",
      "glyph": "timebranch-seal",
      "evidence": "說文‧辰部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "timebranch-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-timebranch-clerical",
      "title": "隶书里的「辰」",
      "phase": "字形",
      "description": "老子乙前43上所收字形，观察横竖笔画在隶书中的写法。",
      "visual": "character",
      "glyph": "timebranch-clerical",
      "evidence": "西漢 · 老子乙前43上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "timebranch-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「辰」",
      "phase": "字义",
      "description": "四月的日辰为丁未。隹读作唯。",
      "display": "隹四月辰在丁未",
      "visual": "text",
      "highlightChar": "辰",
      "evidence": "宜侯夨簋铭文",
      "citations": [
        {
          "label": "宜侯夨簋铭文",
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
      "text": "隹四月辰在丁未",
      "citation": "宜侯夨簋铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "隹四月辰在丁未"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 辰",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%BE%B0",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "宜侯夨簋铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%BE%B0",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 1045",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1045.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「辰」，编号 1045；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 臣辰父乙鼎 · 集成2004 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%BE%B0/jinwen",
      "note": "汉典字形资料 · 字形 34_E9AC；識印固定版本字体轮廓（bronze-0.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧辰部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%BE%B0/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_8FB0；識印固定版本字体轮廓（seal-0.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前43上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%BE%B0/lishu",
      "note": "汉典字形资料 · 字形 94_ED58；識印固定版本字体轮廓（clerical-1.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "not-yet",
  "title": "未",
  "pinyin": "wèi",
  "shortGloss": "还没有；地支的第八位。",
  "summary": "早期未字的形体如树木多层枝叶，后来借作地支与否定副词。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "还没有；地支的第八位。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "我年少即位，智识还未开通。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "寡人幼踵，未通智",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "未",
    "wèi"
  ],
  "parts": [
    "未"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1049",
    "oracle-1049",
    "商代晚期 · 大黽婦未于方鼎 · 集成1905 · 由已核验字体轮廓导出",
    "bronze-34_EA2C",
    "說文‧未部 · 由已核验字体轮廓导出",
    "seal-27_672A",
    "西漢 · 老子甲141 · 由已核验字体轮廓导出",
    "clerical-94_EDA6"
  ],
  "witnesses": [
    "not-yet-oracle",
    "not-yet-bronze",
    "not-yet-seal",
    "not-yet-clerical"
  ],
  "frames": [
    {
      "id": "glyph-not-yet-oracle",
      "title": "甲骨文里的「未」",
      "phase": "构形",
      "description": "上部枝叶形与下部木形相连。",
      "visual": "character",
      "glyph": "not-yet-oracle",
      "evidence": "档案归字摹本 · JGW 1049",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "not-yet-oracle",
        "ratio": 0.5526315789473685,
        "boxes": [
          {
            "label": "上部枝叶形",
            "x": 17,
            "y": 9,
            "w": 62,
            "h": 37
          },
          {
            "label": "下部木形",
            "x": 14,
            "y": 46,
            "w": 71,
            "h": 45
          }
        ]
      }
    },
    {
      "id": "glyph-not-yet-bronze",
      "title": "金文里的「未」",
      "phase": "字形",
      "description": "商代晚期金文字形保留层叠结构。",
      "visual": "character",
      "glyph": "not-yet-bronze",
      "evidence": "商代晚期 · 大黽婦未于方鼎 · 集成1905 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "not-yet-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-not-yet-seal",
      "title": "小篆里的「未」",
      "phase": "字形",
      "description": "小篆字形仍有上下层枝画。",
      "visual": "character",
      "glyph": "not-yet-seal",
      "evidence": "說文‧未部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "not-yet-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-not-yet-clerical",
      "title": "隶书里的「未」",
      "phase": "字形",
      "description": "帛书隶书的笔画趋于平直。",
      "visual": "character",
      "glyph": "not-yet-clerical",
      "evidence": "西漢 · 老子甲141 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "not-yet-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「未」",
      "phase": "字义",
      "description": "我年少即位，智识还未开通。",
      "display": "寡人幼踵，未通智",
      "visual": "text",
      "highlightChar": "未",
      "evidence": "中山王鼎",
      "citations": [
        {
          "label": "中山王鼎",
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
      "text": "寡人幼踵，未通智",
      "citation": "中山王鼎",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "寡人幼踵，未通智"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 未",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9C%AA",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "中山王鼎",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9C%AA",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 1049",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1049.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「未」，编号 1049；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 大黽婦未于方鼎 · 集成1905 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9C%AA/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 大黽婦未于方鼎 · 集成1905 · 字形 34_EA2C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-10.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧未部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9C%AA/xiaozhuan",
      "note": "汉典字形资料 · 說文‧未部 · 字形 27_672A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-5.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲141 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9C%AA/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲141 · 字形 94_EDA6；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-13.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "chu",
  "title": "楚",
  "pinyin": "chǔ",
  "shortGloss": "丛生的树木；古代楚国。",
  "summary": "早期楚字以林表义，以疋表声；是丛生树木之意，也用作地名和国名。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "丛生的树木；古代楚国。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "在楚地。这里楚用作地名。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "于楚",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "楚",
    "chǔ"
  ],
  "parts": [
    "楚"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0459",
    "oracle-0459",
    "西周晚期 · 益公鐘 · 集成16 · 由已核验字体轮廓导出",
    "bronze-32_EAB5",
    "說文‧林部 · 由已核验字体轮廓导出",
    "seal-27_695A",
    "西漢 · 老子甲153 · 由已核验字体轮廓导出",
    "clerical-92_E995"
  ],
  "witnesses": [
    "chu-oracle",
    "chu-bronze",
    "chu-seal",
    "chu-clerical"
  ],
  "frames": [
    {
      "id": "glyph-chu-oracle",
      "title": "甲骨文里的「楚」",
      "phase": "构形",
      "description": "两株木形在上，下方是疋形。",
      "visual": "character",
      "glyph": "chu-oracle",
      "evidence": "档案归字摹本 · JGW 0459",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "chu-oracle",
        "ratio": 0.6,
        "boxes": [
          {
            "label": "双木形",
            "x": 15,
            "y": 8,
            "w": 73,
            "h": 35
          },
          {
            "label": "下部疋形",
            "x": 30,
            "y": 43,
            "w": 52,
            "h": 48
          }
        ]
      }
    },
    {
      "id": "glyph-chu-bronze",
      "title": "金文里的「楚」",
      "phase": "字形",
      "description": "西周晚期金文延续林与疋的构形。",
      "visual": "character",
      "glyph": "chu-bronze",
      "evidence": "西周晚期 · 益公鐘 · 集成16 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "chu-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-chu-seal",
      "title": "小篆里的「楚」",
      "phase": "字形",
      "description": "小篆字形上林下疋。",
      "visual": "character",
      "glyph": "chu-seal",
      "evidence": "說文‧林部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "chu-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-chu-clerical",
      "title": "隶书里的「楚」",
      "phase": "字形",
      "description": "西汉帛书隶书的笔画更齐整。",
      "visual": "character",
      "glyph": "chu-clerical",
      "evidence": "西漢 · 老子甲153 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "chu-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「楚」",
      "phase": "字义",
      "description": "在楚地。这里楚用作地名。",
      "display": "于楚",
      "visual": "text",
      "highlightChar": "楚",
      "evidence": "《甲骨文合集》29984",
      "citations": [
        {
          "label": "《甲骨文合集》29984",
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
      "text": "于楚",
      "citation": "《甲骨文合集》29984",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "于楚"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 楚",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A5%9A",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》29984",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A5%9A",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0459",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0459.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「楚」，编号 0459；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 益公鐘 · 集成16 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%A5%9A/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 益公鐘 · 集成16 · 字形 32_EAB5；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧林部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%A5%9A/xiaozhuan",
      "note": "汉典字形资料 · 說文‧林部 · 字形 27_695A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-0.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲153 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%A5%9A/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲153 · 字形 92_E995；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-1.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "qin",
  "title": "秦",
  "pinyin": "qín",
  "shortGloss": "古国名、朝代名。字形或与舂搗禾谷有关。",
  "summary": "甲金文秦字的双手、杵、禾形组合，可能表示舂禾脱粒；古代也用作国名。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古国名、朝代名。字形或与舂搗禾谷有关。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "秦晋从此开始会盟交好。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "秦晉焉始會好",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "秦",
    "qín"
  ],
  "parts": [
    "秦"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0542",
    "oracle-0542",
    "商代晚期 · 史秦鬲 · 集成468 · 由已核验字体轮廓导出",
    "bronze-32_F345",
    "說文‧禾部 · 由已核验字体轮廓导出",
    "seal-27_79E6",
    "西漢 · 春秋事語34 · 由已核验字体轮廓导出",
    "clerical-92_F0A8"
  ],
  "witnesses": [
    "qin-oracle",
    "qin-bronze",
    "qin-seal",
    "qin-clerical"
  ],
  "frames": [
    {
      "id": "glyph-qin-oracle",
      "title": "甲骨文里的「秦」",
      "phase": "构形",
      "description": "上方形体可解释为双手持杵，下方可见两株禾形。",
      "visual": "character",
      "glyph": "qin-oracle",
      "evidence": "档案归字摹本 · JGW 0542",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "qin-oracle",
        "ratio": 0.5945945945945946,
        "boxes": [
          {
            "label": "持杵形",
            "x": 12,
            "y": 3,
            "w": 64,
            "h": 48
          },
          {
            "label": "禾形",
            "x": 16,
            "y": 49,
            "w": 72,
            "h": 43
          }
        ]
      }
    },
    {
      "id": "glyph-qin-bronze",
      "title": "金文里的「秦」",
      "phase": "字形",
      "description": "商代金文的秦字保留舂禾构件。",
      "visual": "character",
      "glyph": "qin-bronze",
      "evidence": "商代晚期 · 史秦鬲 · 集成468 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "qin-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-qin-seal",
      "title": "小篆里的「秦」",
      "phase": "字形",
      "description": "小篆从禾，《说文》释作舂的省形。",
      "visual": "character",
      "glyph": "qin-seal",
      "evidence": "說文‧禾部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "qin-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-qin-clerical",
      "title": "隶书里的「秦」",
      "phase": "字形",
      "description": "西汉书写中结构转为隶书笔势。",
      "visual": "character",
      "glyph": "qin-clerical",
      "evidence": "西漢 · 春秋事語34 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "qin-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「秦」",
      "phase": "字义",
      "description": "秦晋从此开始会盟交好。",
      "display": "秦晉焉始會好",
      "visual": "text",
      "highlightChar": "秦",
      "evidence": "《清华简·繫年》简39",
      "citations": [
        {
          "label": "《清华简·繫年》简39",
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
      "text": "秦晉焉始會好",
      "citation": "《清华简·繫年》简39",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "秦晉焉始會好"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 秦",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A7%A6",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《清华简·繫年》简39",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A7%A6",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0542",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0542.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「秦」，编号 0542；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 史秦鬲 · 集成468 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%A6/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 史秦鬲 · 集成468 · 字形 32_F345；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-7.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧禾部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%A6/xiaozhuan",
      "note": "汉典字形资料 · 說文‧禾部 · 字形 27_79E6；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 春秋事語34 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%A6/lishu",
      "note": "汉典字形资料 · 西漢 · 春秋事語34 · 字形 92_F0A8；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-10.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "rabbit",
  "title": "兔",
  "pinyin": "tù",
  "shortGloss": "兔子。",
  "summary": "古文字像侧身蹲伏的兔，短尾上翘；后来尾部演为点画。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "兔子。",
      "sourceId": "cuhk-rabbit",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "卜问王是否要去追捕兔子。",
      "sourceId": "cuhk-rabbit",
      "frame": 4,
      "highlight": "王其往逐兔",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "兔",
    "tu"
  ],
  "parts": [
    "兔"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0718",
    "西周晚期 · 圅皇父鼎 · 集成2548 · 由已核验字体轮廓导出",
    "說文‧兔部 · 由已核验字体轮廓导出",
    "西漢 · 一號墓木牌18 · 由已核验字体轮廓导出",
    "《甲骨文合集》14295"
  ],
  "witnesses": [
    "rabbit-oracle",
    "rabbit-bronze",
    "rabbit-seal",
    "rabbit-clerical"
  ],
  "frames": [
    {
      "id": "glyph-rabbit-oracle",
      "title": "甲骨文里的「兔」",
      "phase": "构形",
      "description": "古文字像侧身蹲伏的兔，短尾上翘；后来尾部演为点画。",
      "glyph": "rabbit-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "rabbit-oracle",
        "ratio": 0.7222222222222222,
        "boxes": [
          {
            "label": "头身轮廓",
            "x": 24,
            "y": 9,
            "w": 65,
            "h": 79
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0718",
      "sourceIds": [
        "cuhk-rabbit",
        "artifact-rabbit-oracle"
      ]
    },
    {
      "id": "glyph-rabbit-bronze",
      "title": "金文里的「兔」",
      "phase": "字形",
      "description": "观察西周晚期 · 圅皇父鼎 · 集成2548中的兔字，与甲骨字形并列辨识。",
      "glyph": "rabbit-bronze",
      "visual": "character",
      "compareWith": "rabbit-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周晚期 · 圅皇父鼎 · 集成2548 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-rabbit",
        "artifact-rabbit-bronze"
      ]
    },
    {
      "id": "glyph-rabbit-seal",
      "title": "小篆里的「兔」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "rabbit-seal",
      "visual": "character",
      "compareWith": "rabbit-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧兔部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-rabbit",
        "artifact-rabbit-seal"
      ]
    },
    {
      "id": "glyph-rabbit-clerical",
      "title": "隶书里的「兔」",
      "phase": "字形",
      "description": "隶书材料中的兔字表现出平直笔画与不同的书写布局。",
      "glyph": "rabbit-clerical",
      "visual": "character",
      "compareWith": "rabbit-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 一號墓木牌18 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-rabbit",
        "artifact-rabbit-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「兔」",
      "phase": "字义",
      "description": "卜问王是否要去追捕兔子。",
      "display": "王其往逐兔",
      "visual": "text",
      "highlightChar": "兔",
      "evidence": "《甲骨文合集》14295",
      "citations": [
        {
          "label": "《甲骨文合集》14295",
          "sourceId": "cuhk-rabbit"
        }
      ],
      "sourceIds": [
        "cuhk-rabbit"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "王其往逐兔",
      "citation": "《甲骨文合集》14295",
      "sourceId": "cuhk-rabbit",
      "frame": 4,
      "highlight": "王其往逐兔"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-rabbit",
      "label": "香港中文大学《汉语多功能字库》· 兔",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%85%94",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-rabbit-oracle",
      "label": "档案归字摹本 · JGW 0718",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0718.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「兔」，编号 0718；原始 SVG 未改动"
    },
    {
      "id": "artifact-rabbit-bronze",
      "label": "西周晚期 · 圅皇父鼎 · 集成2548 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%85%94/jinwen",
      "note": "档案材料 · 西周晚期 · 圅皇父鼎 · 集成2548 · 字形 34_F431；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-9.woff2，slot 0）"
    },
    {
      "id": "artifact-rabbit-seal",
      "label": "說文‧兔部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%85%94/xiaozhuan",
      "note": "档案材料 · 說文‧兔部 · 字形 27_5154；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-5.woff2，slot 0）"
    },
    {
      "id": "artifact-rabbit-clerical",
      "label": "西漢 · 一號墓木牌18 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%85%94/lishu",
      "note": "档案材料 · 西漢 · 一號墓木牌18 · 字形 93_E894；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-13.woff2，slot 0）"
    }
  ]
},
{
  "id": "tiger",
  "title": "虎",
  "pinyin": "hǔ",
  "shortGloss": "老虎。",
  "summary": "古文字取虎的侧身，头、足、尾与身上的斑纹是辨识线索。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "老虎。",
      "sourceId": "cuhk-tiger",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "遘遇老虎；又读作有。",
      "sourceId": "cuhk-tiger",
      "frame": 4,
      "highlight": "遘又虎",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "虎",
    "hu"
  ],
  "parts": [
    "虎"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0368",
    "西周中期 · 戈冬方鼎 · 集成2824 · 由已核验字体轮廓导出",
    "說文‧虎部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲後425 · 由已核验字体轮廓导出",
    "《甲骨文合集》28300"
  ],
  "witnesses": [
    "tiger-oracle",
    "tiger-bronze",
    "tiger-seal",
    "tiger-clerical"
  ],
  "frames": [
    {
      "id": "glyph-tiger-oracle",
      "title": "甲骨文里的「虎」",
      "phase": "构形",
      "description": "古文字取虎的侧身，头、足、尾与身上的斑纹是辨识线索。",
      "glyph": "tiger-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "tiger-oracle",
        "ratio": 0.6285714285714286,
        "boxes": [
          {
            "label": "虎身斑纹",
            "x": 34,
            "y": 30,
            "w": 42,
            "h": 44
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0368",
      "sourceIds": [
        "cuhk-tiger",
        "artifact-tiger-oracle"
      ]
    },
    {
      "id": "glyph-tiger-bronze",
      "title": "金文里的「虎」",
      "phase": "字形",
      "description": "观察西周中期 · 戈冬方鼎 · 集成2824中的虎字，与甲骨字形并列辨识。",
      "glyph": "tiger-bronze",
      "visual": "character",
      "compareWith": "tiger-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周中期 · 戈冬方鼎 · 集成2824 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-tiger",
        "artifact-tiger-bronze"
      ]
    },
    {
      "id": "glyph-tiger-seal",
      "title": "小篆里的「虎」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "tiger-seal",
      "visual": "character",
      "compareWith": "tiger-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧虎部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-tiger",
        "artifact-tiger-seal"
      ]
    },
    {
      "id": "glyph-tiger-clerical",
      "title": "隶书里的「虎」",
      "phase": "字形",
      "description": "隶书材料中的虎字表现出平直笔画与不同的书写布局。",
      "glyph": "tiger-clerical",
      "visual": "character",
      "compareWith": "tiger-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子甲後425 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-tiger",
        "artifact-tiger-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「虎」",
      "phase": "字义",
      "description": "遘遇老虎；又读作有。",
      "display": "遘又虎",
      "visual": "text",
      "highlightChar": "虎",
      "evidence": "《甲骨文合集》28300",
      "citations": [
        {
          "label": "《甲骨文合集》28300",
          "sourceId": "cuhk-tiger"
        }
      ],
      "sourceIds": [
        "cuhk-tiger"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "遘又虎",
      "citation": "《甲骨文合集》28300",
      "sourceId": "cuhk-tiger",
      "frame": 4,
      "highlight": "遘又虎"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-tiger",
      "label": "香港中文大学《汉语多功能字库》· 虎",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%99%8E",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-tiger-oracle",
      "label": "档案归字摹本 · JGW 0368",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0368.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「虎」，编号 0368；原始 SVG 未改动"
    },
    {
      "id": "artifact-tiger-bronze",
      "label": "西周中期 · 戈冬方鼎 · 集成2824 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%99%8E/jinwen",
      "note": "档案材料 · 西周中期 · 戈冬方鼎 · 集成2824 · 字形 32_E4B9；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-3.woff2，slot 0）"
    },
    {
      "id": "artifact-tiger-seal",
      "label": "說文‧虎部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%99%8E/xiaozhuan",
      "note": "档案材料 · 說文‧虎部 · 字形 27_864E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0）"
    },
    {
      "id": "artifact-tiger-clerical",
      "label": "西漢 · 老子甲後425 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%99%8E/lishu",
      "note": "档案材料 · 西漢 · 老子甲後425 · 字形 92_E2F4；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-5.woff2，slot 0）"
    }
  ]
},
{
  "id": "pig",
  "title": "豕",
  "pinyin": "shǐ",
  "shortGloss": "猪。",
  "summary": "古文字表现侧立的猪，腹部肥厚，尾形多向下；与犬形的区别在尾部和腹线。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "猪。",
      "sourceId": "cuhk-pig",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "烹煮猪肉所用的鼎。",
      "sourceId": "cuhk-pig",
      "frame": 4,
      "highlight": "豕鼎",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "豕",
    "shi"
  ],
  "parts": [
    "豕"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0691",
    "西周晚期 · 圅皇父鼎 · 集成2548 · 由已核验字体轮廓导出",
    "說文‧豕部 · 由已核验字体轮廓导出",
    "西漢 · 武威簡.有司1 · 由已核验字体轮廓导出",
    "圅皇父鼎 · 《殷周金文集成》2548"
  ],
  "witnesses": [
    "pig-oracle",
    "pig-bronze",
    "pig-seal",
    "pig-clerical"
  ],
  "frames": [
    {
      "id": "glyph-pig-oracle",
      "title": "甲骨文里的「豕」",
      "phase": "构形",
      "description": "古文字表现侧立的猪，腹部肥厚，尾形多向下；与犬形的区别在尾部和腹线。",
      "glyph": "pig-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "pig-oracle",
        "ratio": 0.65625,
        "boxes": [
          {
            "label": "猪的侧身",
            "x": 17,
            "y": 12,
            "w": 67,
            "h": 78
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0691",
      "sourceIds": [
        "cuhk-pig",
        "artifact-pig-oracle"
      ]
    },
    {
      "id": "glyph-pig-bronze",
      "title": "金文里的「豕」",
      "phase": "字形",
      "description": "观察西周晚期 · 圅皇父鼎 · 集成2548中的豕字，与甲骨字形并列辨识。",
      "glyph": "pig-bronze",
      "visual": "character",
      "compareWith": "pig-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周晚期 · 圅皇父鼎 · 集成2548 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-pig",
        "artifact-pig-bronze"
      ]
    },
    {
      "id": "glyph-pig-seal",
      "title": "小篆里的「豕」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "pig-seal",
      "visual": "character",
      "compareWith": "pig-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧豕部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-pig",
        "artifact-pig-seal"
      ]
    },
    {
      "id": "glyph-pig-clerical",
      "title": "隶书里的「豕」",
      "phase": "字形",
      "description": "隶书材料中的豕字表现出平直笔画与不同的书写布局。",
      "glyph": "pig-clerical",
      "visual": "character",
      "compareWith": "pig-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 武威簡.有司1 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-pig",
        "artifact-pig-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「豕」",
      "phase": "字义",
      "description": "烹煮猪肉所用的鼎。",
      "display": "豕鼎",
      "visual": "text",
      "highlightChar": "豕",
      "evidence": "圅皇父鼎 · 《殷周金文集成》2548",
      "citations": [
        {
          "label": "圅皇父鼎 · 《殷周金文集成》2548",
          "sourceId": "cuhk-pig"
        }
      ],
      "sourceIds": [
        "cuhk-pig"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "豕鼎",
      "citation": "圅皇父鼎 · 《殷周金文集成》2548",
      "sourceId": "cuhk-pig",
      "frame": 4,
      "highlight": "豕鼎"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-pig",
      "label": "香港中文大学《汉语多功能字库》· 豕",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B1%95",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-pig-oracle",
      "label": "档案归字摹本 · JGW 0691",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0691.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「豕」，编号 0691；原始 SVG 未改动"
    },
    {
      "id": "artifact-pig-bronze",
      "label": "西周晚期 · 圅皇父鼎 · 集成2548 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%95/jinwen",
      "note": "档案材料 · 西周晚期 · 圅皇父鼎 · 集成2548 · 字形 33_E7FE；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-17.woff2，slot 0）"
    },
    {
      "id": "artifact-pig-seal",
      "label": "說文‧豕部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%95/xiaozhuan",
      "note": "档案材料 · 說文‧豕部 · 字形 27_8C55；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-11.woff2，slot 0）"
    },
    {
      "id": "artifact-pig-clerical",
      "label": "西漢 · 武威簡.有司1 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%95/lishu",
      "note": "档案材料 · 西漢 · 武威簡.有司1 · 字形 93_E706；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-25.woff2，slot 0）"
    }
  ]
},
{
  "id": "bug",
  "title": "虫",
  "pinyin": "chóng · huǐ",
  "shortGloss": "今指昆虫等；古义为毒蛇，读 huǐ。",
  "summary": "早期虫字取蛇形，头部突出、身体细长；后来又作为许多虫类字的意符。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "今指昆虫等；古义为毒蛇，读 huǐ。",
      "sourceId": "cuhk-bug",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "虫指蛇一类动物，古人以匕形比作游水的虫。",
      "sourceId": "cuhk-bug",
      "frame": 4,
      "highlight": "出斿水虫",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "虫",
    "chong",
    "hui"
  ],
  "parts": [
    "虫"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0955",
    "西周早期 · 虫日作旅鼎 · 集成2175 · 由已核验字体轮廓导出",
    "說文‧虫部 · 由已核验字体轮廓导出",
    "西漢 · 老子乙前88上 · 由已核验字体轮廓导出",
    "魚顛匕铭文"
  ],
  "witnesses": [
    "bug-oracle",
    "bug-bronze",
    "bug-seal",
    "bug-clerical"
  ],
  "frames": [
    {
      "id": "glyph-bug-oracle",
      "title": "甲骨文里的「虫」",
      "phase": "构形",
      "description": "早期虫字取蛇形，头部突出、身体细长；后来又作为许多虫类字的意符。",
      "glyph": "bug-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "bug-oracle",
        "ratio": 0.5333333333333333,
        "boxes": [
          {
            "label": "蛇头",
            "x": 22,
            "y": 11,
            "w": 42,
            "h": 31
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0955",
      "sourceIds": [
        "cuhk-bug",
        "artifact-bug-oracle"
      ]
    },
    {
      "id": "glyph-bug-bronze",
      "title": "金文里的「虫」",
      "phase": "字形",
      "description": "观察西周早期 · 虫日作旅鼎 · 集成2175中的虫字，与甲骨字形并列辨识。",
      "glyph": "bug-bronze",
      "visual": "character",
      "compareWith": "bug-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 虫日作旅鼎 · 集成2175 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-bug",
        "artifact-bug-bronze"
      ]
    },
    {
      "id": "glyph-bug-seal",
      "title": "小篆里的「虫」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "bug-seal",
      "visual": "character",
      "compareWith": "bug-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧虫部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-bug",
        "artifact-bug-seal"
      ]
    },
    {
      "id": "glyph-bug-clerical",
      "title": "隶书里的「虫」",
      "phase": "字形",
      "description": "隶书材料中的虫字表现出平直笔画与不同的书写布局。",
      "glyph": "bug-clerical",
      "visual": "character",
      "compareWith": "bug-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子乙前88上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-bug",
        "artifact-bug-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「虫」",
      "phase": "字义",
      "description": "虫指蛇一类动物，古人以匕形比作游水的虫。",
      "display": "出斿水虫",
      "visual": "text",
      "highlightChar": "虫",
      "evidence": "魚顛匕铭文",
      "citations": [
        {
          "label": "魚顛匕铭文",
          "sourceId": "cuhk-bug"
        }
      ],
      "sourceIds": [
        "cuhk-bug"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "出斿水虫",
      "citation": "魚顛匕铭文",
      "sourceId": "cuhk-bug",
      "frame": 4,
      "highlight": "出斿水虫"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-bug",
      "label": "香港中文大学《汉语多功能字库》· 虫",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%99%AB",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-bug-oracle",
      "label": "档案归字摹本 · JGW 0955",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0955.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「虫」，编号 0955；原始 SVG 未改动"
    },
    {
      "id": "artifact-bug-bronze",
      "label": "西周早期 · 虫日作旅鼎 · 集成2175 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%99%AB/jinwen",
      "note": "档案材料 · 西周早期 · 虫日作旅鼎 · 集成2175 · 字形 33_F7C4；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-1.woff2，slot 0）"
    },
    {
      "id": "artifact-bug-seal",
      "label": "說文‧虫部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%99%AB/xiaozhuan",
      "note": "档案材料 · 說文‧虫部 · 字形 27_866B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-0.woff2，slot 0）"
    },
    {
      "id": "artifact-bug-clerical",
      "label": "西漢 · 老子乙前88上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%99%AB/lishu",
      "note": "档案材料 · 西漢 · 老子乙前88上 · 字形 94_E3BF；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-1.woff2，slot 0）"
    }
  ]
},
{
  "id": "dragon",
  "title": "龙",
  "pinyin": "lóng",
  "shortGloss": "传说中的龙。",
  "summary": "早期字形取龙的想象形态，常见大首及弯曲长身，后来逐渐线条化。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "传说中的龙。",
      "sourceId": "cuhk-dragon",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "在凡田制作土龙祈雨，卜问是否有雨；乍、又分别读作作、有。",
      "sourceId": "cuhk-dragon",
      "frame": 4,
      "highlight": "其乍龍于凡田，又雨",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "龙",
    "龍",
    "long"
  ],
  "parts": [
    "龍"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0843",
    "西周中期 · ˍ鼎 · 集成2696 · 由已核验字体轮廓导出",
    "說文‧龍部 · 由已核验字体轮廓导出",
    "西漢 · 縱橫家書188 · 由已核验字体轮廓导出",
    "《甲骨文合集》29990"
  ],
  "witnesses": [
    "dragon-oracle",
    "dragon-bronze",
    "dragon-seal",
    "dragon-clerical"
  ],
  "frames": [
    {
      "id": "glyph-dragon-oracle",
      "title": "甲骨文里的「龍」",
      "phase": "构形",
      "description": "早期字形取龙的想象形态，常见大首及弯曲长身，后来逐渐线条化。",
      "glyph": "dragon-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "dragon-oracle",
        "ratio": 0.5454545454545454,
        "boxes": [
          {
            "label": "盘曲长身",
            "x": 32,
            "y": 34,
            "w": 50,
            "h": 58
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0843",
      "sourceIds": [
        "cuhk-dragon",
        "artifact-dragon-oracle"
      ]
    },
    {
      "id": "glyph-dragon-bronze",
      "title": "金文里的「龍」",
      "phase": "字形",
      "description": "观察西周中期 · ˍ鼎 · 集成2696中的龍字，与甲骨字形并列辨识。",
      "glyph": "dragon-bronze",
      "visual": "character",
      "compareWith": "dragon-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周中期 · ˍ鼎 · 集成2696 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-dragon",
        "artifact-dragon-bronze"
      ]
    },
    {
      "id": "glyph-dragon-seal",
      "title": "小篆里的「龍」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "dragon-seal",
      "visual": "character",
      "compareWith": "dragon-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧龍部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-dragon",
        "artifact-dragon-seal"
      ]
    },
    {
      "id": "glyph-dragon-clerical",
      "title": "隶书里的「龍」",
      "phase": "字形",
      "description": "隶书材料中的龍字表现出平直笔画与不同的书写布局。",
      "glyph": "dragon-clerical",
      "visual": "character",
      "compareWith": "dragon-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 縱橫家書188 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-dragon",
        "artifact-dragon-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「龍」",
      "phase": "字义",
      "description": "在凡田制作土龙祈雨，卜问是否有雨；乍、又分别读作作、有。",
      "display": "其乍龍于凡田，又雨",
      "visual": "text",
      "highlightChar": "龍",
      "evidence": "《甲骨文合集》29990",
      "citations": [
        {
          "label": "《甲骨文合集》29990",
          "sourceId": "cuhk-dragon"
        }
      ],
      "sourceIds": [
        "cuhk-dragon"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "其乍龍于凡田，又雨",
      "citation": "《甲骨文合集》29990",
      "sourceId": "cuhk-dragon",
      "frame": 4,
      "highlight": "其乍龍于凡田，又雨"
    }
  ],
  "relations": [
    {
      "label": "龍",
      "type": "繁体",
      "note": "繁体写作「龍」。",
      "sourceId": "cuhk-dragon"
    }
  ],
  "sources": [
    {
      "id": "cuhk-dragon",
      "label": "香港中文大学《汉语多功能字库》· 龍",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%BE%8D",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-dragon-oracle",
      "label": "档案归字摹本 · JGW 0843",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0843.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「龍」，编号 0843；原始 SVG 未改动"
    },
    {
      "id": "artifact-dragon-bronze",
      "label": "西周中期 · ˍ鼎 · 集成2696 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=31.ED41",
      "note": "档案材料 · 西周中期 · ˍ鼎 · 集成2696 · 字形 31_ED41；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-39.woff2，slot 0）"
    },
    {
      "id": "artifact-dragon-seal",
      "label": "說文‧龍部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BE%8D/xiaozhuan",
      "note": "档案材料 · 說文‧龍部 · 字形 27_9F8D；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-36.woff2，slot 0）"
    },
    {
      "id": "artifact-dragon-clerical",
      "label": "西漢 · 縱橫家書188 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BE%8D/lishu",
      "note": "档案材料 · 西漢 · 縱橫家書188 · 字形 93_F336；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-54.woff2，slot 0）"
    }
  ]
},
{
  "id": "phoenix",
  "title": "凤",
  "pinyin": "fèng",
  "shortGloss": "传说中的神鸟。",
  "summary": "早期字形突出鸟冠和羽尾，后加凡为声符；小篆以鸟和凡组合。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "传说中的神鸟。",
      "sourceId": "cuhk-phoenix",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "凤凰飞翔，众羽振动。",
      "sourceId": "cuhk-phoenix",
      "frame": 4,
      "highlight": "鳳皇于飛，翽翽其羽",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "凤",
    "鳳",
    "feng"
  ],
  "parts": [
    "鳳"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0297",
    "商代晚期 · 鳳𡛟刀又觶 考古94.5 · 由已核验字体轮廓导出",
    "說文‧鳥部 · 由已核验字体轮廓导出",
    "西漢 · 五鳳熨斗 · 由已核验字体轮廓导出",
    "《诗经·大雅·卷阿》"
  ],
  "witnesses": [
    "phoenix-oracle",
    "phoenix-bronze",
    "phoenix-seal",
    "phoenix-clerical"
  ],
  "frames": [
    {
      "id": "glyph-phoenix-oracle",
      "title": "甲骨文里的「鳳」",
      "phase": "构形",
      "description": "早期字形突出鸟冠和羽尾，后加凡为声符；小篆以鸟和凡组合。",
      "glyph": "phoenix-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "phoenix-oracle",
        "ratio": 0.6388888888888888,
        "boxes": [
          {
            "label": "冠羽",
            "x": 24,
            "y": 10,
            "w": 34,
            "h": 18
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0297",
      "sourceIds": [
        "cuhk-phoenix",
        "artifact-phoenix-oracle"
      ]
    },
    {
      "id": "glyph-phoenix-bronze",
      "title": "金文里的「鳳」",
      "phase": "字形",
      "description": "观察商代晚期 · 鳳𡛟刀又觶 考古94.5中的鳳字，与甲骨字形并列辨识。",
      "glyph": "phoenix-bronze",
      "visual": "character",
      "compareWith": "phoenix-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 鳳𡛟刀又觶 考古94.5 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-phoenix",
        "artifact-phoenix-bronze"
      ]
    },
    {
      "id": "glyph-phoenix-seal",
      "title": "小篆里的「鳳」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "phoenix-seal",
      "visual": "character",
      "compareWith": "phoenix-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧鳥部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-phoenix",
        "artifact-phoenix-seal"
      ]
    },
    {
      "id": "glyph-phoenix-clerical",
      "title": "隶书里的「鳳」",
      "phase": "字形",
      "description": "隶书材料中的鳳字表现出平直笔画与不同的书写布局。",
      "glyph": "phoenix-clerical",
      "visual": "character",
      "compareWith": "phoenix-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 五鳳熨斗 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-phoenix",
        "artifact-phoenix-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「鳳」",
      "phase": "字义",
      "description": "凤凰飞翔，众羽振动。",
      "display": "鳳皇于飛，翽翽其羽",
      "visual": "text",
      "highlightChar": "鳳",
      "evidence": "《诗经·大雅·卷阿》",
      "citations": [
        {
          "label": "《诗经·大雅·卷阿》",
          "sourceId": "cuhk-phoenix"
        }
      ],
      "sourceIds": [
        "cuhk-phoenix"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "鳳皇于飛，翽翽其羽",
      "citation": "《诗经·大雅·卷阿》",
      "sourceId": "cuhk-phoenix",
      "frame": 4,
      "highlight": "鳳皇于飛，翽翽其羽"
    }
  ],
  "relations": [
    {
      "label": "鳳",
      "type": "繁体",
      "note": "繁体写作「鳳」。",
      "sourceId": "cuhk-phoenix"
    }
  ],
  "sources": [
    {
      "id": "cuhk-phoenix",
      "label": "香港中文大学《汉语多功能字库》· 鳳",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%B3%B3",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-phoenix-oracle",
      "label": "档案归字摹本 · JGW 0297",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0297.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「鳳」，编号 0297；原始 SVG 未改动"
    },
    {
      "id": "artifact-phoenix-bronze",
      "label": "商代晚期 · 鳳𡛟刀又觶 考古94.5 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B3%B3/jinwen",
      "note": "档案材料 · 商代晚期 · 鳳𡛟刀又觶 考古94.5 · 字形 35_F7E3；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-39.woff2，slot 0）"
    },
    {
      "id": "artifact-phoenix-seal",
      "label": "說文‧鳥部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B3%B3/xiaozhuan",
      "note": "档案材料 · 說文‧鳥部 · 字形 27_9CF3；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-35.woff2，slot 0）"
    },
    {
      "id": "artifact-phoenix-clerical",
      "label": "西漢 · 五鳳熨斗 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B3%B3/lishu",
      "note": "档案材料 · 西漢 · 五鳳熨斗 · 字形 91_F52F；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-54.woff2，slot 0）"
    }
  ]
},
{
  "id": "chicken",
  "title": "鸡",
  "pinyin": "jī",
  "shortGloss": "鸡。",
  "summary": "早期字形以鸡冠与喙表现鸡形；后添奚作声符，小篆从隹、奚声。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "鸡。",
      "sourceId": "cuhk-chicken",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "十二月甲午日鸡鸣时，喜出生。",
      "sourceId": "cuhk-chicken",
      "frame": 4,
      "highlight": "十二月甲午雞鳴時，喜產",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "鸡",
    "雞",
    "ji"
  ],
  "parts": [
    "雞"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0277",
    "商代晚期 · 串雞父丁豆 · 集成4658 · 由已核验字体轮廓导出",
    "說文‧隹部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲65 · 由已核验字体轮廓导出",
    "《睡虎地秦简·编年记》简45"
  ],
  "witnesses": [
    "chicken-oracle",
    "chicken-bronze",
    "chicken-seal",
    "chicken-clerical"
  ],
  "frames": [
    {
      "id": "glyph-chicken-oracle",
      "title": "甲骨文里的「雞」",
      "phase": "构形",
      "description": "早期字形以鸡冠与喙表现鸡形；后添奚作声符，小篆从隹、奚声。",
      "glyph": "chicken-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "chicken-oracle",
        "ratio": 0.75,
        "boxes": [
          {
            "label": "头身轮廓",
            "x": 12,
            "y": 12,
            "w": 76,
            "h": 76
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0277",
      "sourceIds": [
        "cuhk-chicken",
        "artifact-chicken-oracle"
      ]
    },
    {
      "id": "glyph-chicken-bronze",
      "title": "金文里的「雞」",
      "phase": "字形",
      "description": "观察商代晚期 · 串雞父丁豆 · 集成4658中的雞字，与甲骨字形并列辨识。",
      "glyph": "chicken-bronze",
      "visual": "character",
      "compareWith": "chicken-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 串雞父丁豆 · 集成4658 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-chicken",
        "artifact-chicken-bronze"
      ]
    },
    {
      "id": "glyph-chicken-seal",
      "title": "小篆里的「雞」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "chicken-seal",
      "visual": "character",
      "compareWith": "chicken-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧隹部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-chicken",
        "artifact-chicken-seal"
      ]
    },
    {
      "id": "glyph-chicken-clerical",
      "title": "隶书里的「雞」",
      "phase": "字形",
      "description": "隶书材料中的雞字表现出平直笔画与不同的书写布局。",
      "glyph": "chicken-clerical",
      "visual": "character",
      "compareWith": "chicken-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子甲65 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-chicken",
        "artifact-chicken-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「雞」",
      "phase": "字义",
      "description": "十二月甲午日鸡鸣时，喜出生。",
      "display": "十二月甲午雞鳴時，喜產",
      "visual": "text",
      "highlightChar": "雞",
      "evidence": "《睡虎地秦简·编年记》简45",
      "citations": [
        {
          "label": "《睡虎地秦简·编年记》简45",
          "sourceId": "cuhk-chicken"
        }
      ],
      "sourceIds": [
        "cuhk-chicken"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "十二月甲午雞鳴時，喜產",
      "citation": "《睡虎地秦简·编年记》简45",
      "sourceId": "cuhk-chicken",
      "frame": 4,
      "highlight": "十二月甲午雞鳴時，喜產"
    }
  ],
  "relations": [
    {
      "label": "雞",
      "type": "繁体",
      "note": "繁体写作「雞」。",
      "sourceId": "cuhk-chicken"
    }
  ],
  "sources": [
    {
      "id": "cuhk-chicken",
      "label": "香港中文大学《汉语多功能字库》· 雞",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%9B%9E",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-chicken-oracle",
      "label": "档案归字摹本 · JGW 0277",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0277.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「雞」，编号 0277；原始 SVG 未改动"
    },
    {
      "id": "artifact-chicken-bronze",
      "label": "商代晚期 · 串雞父丁豆 · 集成4658 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9B%9E/jinwen",
      "note": "档案材料 · 商代晚期 · 串雞父丁豆 · 集成4658 · 字形 34_EE9B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-37.woff2，slot 0）"
    },
    {
      "id": "artifact-chicken-seal",
      "label": "說文‧隹部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9B%9E/xiaozhuan",
      "note": "档案材料 · 說文‧隹部 · 字形 27_96DE；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-33.woff2，slot 0）"
    },
    {
      "id": "artifact-chicken-clerical",
      "label": "西漢 · 老子甲65 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9B%9E/lishu",
      "note": "档案材料 · 西漢 · 老子甲65 · 字形 91_F478；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-51.woff2，slot 0）"
    }
  ]
},
{
  "id": "it",
  "title": "它",
  "pinyin": "tā",
  "shortGloss": "现代用作代词；早期字形是蛇。",
  "summary": "古文字表现一条较粗的蛇，是蛇字的初文；后来借作其他之义，再逐渐用作代词。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "现代用作代词；早期字形是蛇。",
      "sourceId": "cuhk-it",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "别处山上的石头可以用来琢磨玉器；它表示其他。",
      "sourceId": "cuhk-it",
      "frame": 4,
      "highlight": "它山之石，可以攻玉",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "它",
    "ta"
  ],
  "parts": [
    "它"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0961",
    "戰國晚期 · 楚王酓出月釶鼎 · 集成2479 · 由已核验字体轮廓导出",
    "說文‧它部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲後345 · 由已核验字体轮廓导出",
    "《诗经·小雅·鹤鸣》"
  ],
  "witnesses": [
    "it-oracle",
    "it-bronze",
    "it-seal",
    "it-clerical"
  ],
  "frames": [
    {
      "id": "glyph-it-oracle",
      "title": "甲骨文里的「它」",
      "phase": "构形",
      "description": "古文字表现一条较粗的蛇，是蛇字的初文；后来借作其他之义，再逐渐用作代词。",
      "glyph": "it-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "it-oracle",
        "ratio": 0.6,
        "boxes": [
          {
            "label": "蛇的轮廓",
            "x": 12,
            "y": 8,
            "w": 76,
            "h": 80
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0961",
      "sourceIds": [
        "cuhk-it",
        "artifact-it-oracle"
      ]
    },
    {
      "id": "glyph-it-bronze",
      "title": "金文里的「它」",
      "phase": "字形",
      "description": "观察戰國晚期 · 楚王酓出月釶鼎 · 集成2479中的它字，与甲骨字形并列辨识。",
      "glyph": "it-bronze",
      "visual": "character",
      "compareWith": "it-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "戰國晚期 · 楚王酓出月釶鼎 · 集成2479 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-it",
        "artifact-it-bronze"
      ]
    },
    {
      "id": "glyph-it-seal",
      "title": "小篆里的「它」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "it-seal",
      "visual": "character",
      "compareWith": "it-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧它部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-it",
        "artifact-it-seal"
      ]
    },
    {
      "id": "glyph-it-clerical",
      "title": "隶书里的「它」",
      "phase": "字形",
      "description": "隶书材料中的它字表现出平直笔画与不同的书写布局。",
      "glyph": "it-clerical",
      "visual": "character",
      "compareWith": "it-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子甲後345 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-it",
        "artifact-it-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「它」",
      "phase": "字义",
      "description": "别处山上的石头可以用来琢磨玉器；它表示其他。",
      "display": "它山之石，可以攻玉",
      "visual": "text",
      "highlightChar": "它",
      "evidence": "《诗经·小雅·鹤鸣》",
      "citations": [
        {
          "label": "《诗经·小雅·鹤鸣》",
          "sourceId": "cuhk-it"
        }
      ],
      "sourceIds": [
        "cuhk-it"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "它山之石，可以攻玉",
      "citation": "《诗经·小雅·鹤鸣》",
      "sourceId": "cuhk-it",
      "frame": 4,
      "highlight": "它山之石，可以攻玉"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-it",
      "label": "香港中文大学《汉语多功能字库》· 它",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AE%83",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-it-oracle",
      "label": "档案归字摹本 · JGW 0961",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0961.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「它」，编号 0961；原始 SVG 未改动"
    },
    {
      "id": "artifact-it-bronze",
      "label": "戰國晚期 · 楚王酓出月釶鼎 · 集成2479 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=33.F5A0",
      "note": "档案材料 · 戰國晚期 · 楚王酓出月釶鼎 · 集成2479 · 字形 33_F5A0；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-9.woff2，slot 0）"
    },
    {
      "id": "artifact-it-seal",
      "label": "說文‧它部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%83/xiaozhuan",
      "note": "档案材料 · 說文‧它部 · 字形 27_5B83；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-it-clerical",
      "label": "西漢 · 老子甲後345 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%83/lishu",
      "note": "档案材料 · 西漢 · 老子甲後345 · 字形 94_E46C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-12.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "elderBrother",
  "title": "兄",
  "pinyin": "xiōng",
  "shortGloss": "兄长。",
  "summary": "早期兄字由口和人形组合，一种解释认为表示兄长开口督率弟辈。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "兄长。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "保护我们的兄弟。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "保吾兄弟",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "兄",
    "xiōng"
  ],
  "parts": [
    "兄"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲2292 · 合20014",
    "oracle-42_F7C7",
    "商代晚期 · 爿片子兄戊父癸鼎 · 集成2019",
    "bronze-33_E415",
    "說文‧兄部",
    "seal-27_5144",
    "西漢 · 老子甲後191",
    "clerical-93_E2A7"
  ],
  "witnesses": [
    "elderBrother-oracle",
    "elderBrother-bronze",
    "elderBrother-seal",
    "elderBrother-clerical"
  ],
  "frames": [
    {
      "id": "glyph-elderBrother-oracle",
      "title": "甲骨文里的「兄」",
      "phase": "构形",
      "description": "早期兄字由口和人形组合，一种解释认为表示兄长开口督率弟辈。",
      "visual": "character",
      "glyph": "elderBrother-oracle",
      "evidence": "甲2292 · 合20014",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "elderBrother-oracle",
        "ratio": 0.30507065669160427,
        "boxes": [
          {
            "label": "口和人形",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-elderBrother-bronze",
      "title": "金文里的「兄」",
      "phase": "字形",
      "description": "商代晚期 · 爿片子兄戊父癸鼎 · 集成2019中的「兄」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "elderBrother-bronze",
      "evidence": "商代晚期 · 爿片子兄戊父癸鼎 · 集成2019",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "elderBrother-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-elderBrother-seal",
      "title": "小篆里的「兄」",
      "phase": "字形",
      "description": "說文‧兄部中的「兄」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "elderBrother-seal",
      "evidence": "說文‧兄部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "elderBrother-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-elderBrother-clerical",
      "title": "隶书里的「兄」",
      "phase": "字形",
      "description": "西漢 · 老子甲後191中的「兄」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "elderBrother-clerical",
      "evidence": "西漢 · 老子甲後191",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "elderBrother-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「兄」",
      "phase": "字义",
      "description": "保护我们的兄弟。",
      "display": "保吾兄弟",
      "visual": "text",
      "highlightChar": "兄",
      "evidence": "齐侯鎛铭文",
      "citations": [
        {
          "label": "齐侯鎛铭文",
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
      "text": "保吾兄弟",
      "citation": "齐侯鎛铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "保吾兄弟"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 兄",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%85%84",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "齐侯鎛铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%85%84",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲2292 · 合20014",
      "url": "https://www.zdic.net/hans/%E5%85%84/jiaguwen",
      "note": "汉典字形资料 · 甲2292 · 合20014 · 字形 42_F7C7；識印固定版本字体轮廓（oracle-10.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 爿片子兄戊父癸鼎 · 集成2019",
      "url": "https://www.zdic.net/hans/%E5%85%84/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 爿片子兄戊父癸鼎 · 集成2019 · 字形 33_E415；識印固定版本字体轮廓（bronze-11.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧兄部",
      "url": "https://www.zdic.net/hans/%E5%85%84/xiaozhuan",
      "note": "汉典字形资料 · 說文‧兄部 · 字形 27_5144；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後191",
      "url": "https://www.zdic.net/hans/%E5%85%84/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後191 · 字形 93_E2A7；識印固定版本字体轮廓（clerical-14.woff2，slot 0）"
    }
  ]
},
{
  "id": "youngerBrother",
  "title": "弟",
  "pinyin": "dì",
  "shortGloss": "弟弟；年龄较小的同辈。",
  "summary": "早期字形像绳索缠绕在木柄上，有次序的意思；后用来表示兄弟之弟。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "弟弟；年龄较小的同辈。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "以礼物奉养兄弟。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "用亯孝于兄弟",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "弟",
    "dì"
  ],
  "parts": [
    "弟"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "乙484 子組 · 合21722",
    "oracle-42_EA30",
    "西周中期 · 豦簋 · 集成4167",
    "bronze-32_E90B",
    "說文‧弟部",
    "seal-27_5F1F",
    "西漢 · 老子甲後250",
    "clerical-92_E624"
  ],
  "witnesses": [
    "youngerBrother-oracle",
    "youngerBrother-bronze",
    "youngerBrother-seal",
    "youngerBrother-clerical"
  ],
  "frames": [
    {
      "id": "glyph-youngerBrother-oracle",
      "title": "甲骨文里的「弟」",
      "phase": "构形",
      "description": "早期字形像绳索缠绕在木柄上，有次序的意思；后用来表示兄弟之弟。",
      "visual": "character",
      "glyph": "youngerBrother-oracle",
      "evidence": "乙484 子組 · 合21722",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "youngerBrother-oracle",
        "ratio": 0.36224602029155023,
        "boxes": [
          {
            "label": "木柄与缠绕线条",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-youngerBrother-bronze",
      "title": "金文里的「弟」",
      "phase": "字形",
      "description": "西周中期 · 豦簋 · 集成4167中的「弟」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "youngerBrother-bronze",
      "evidence": "西周中期 · 豦簋 · 集成4167",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "youngerBrother-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-youngerBrother-seal",
      "title": "小篆里的「弟」",
      "phase": "字形",
      "description": "說文‧弟部中的「弟」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "youngerBrother-seal",
      "evidence": "說文‧弟部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "youngerBrother-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-youngerBrother-clerical",
      "title": "隶书里的「弟」",
      "phase": "字形",
      "description": "西漢 · 老子甲後250中的「弟」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "youngerBrother-clerical",
      "evidence": "西漢 · 老子甲後250",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "youngerBrother-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「弟」",
      "phase": "字义",
      "description": "以礼物奉养兄弟。",
      "display": "用亯孝于兄弟",
      "visual": "text",
      "highlightChar": "弟",
      "evidence": "殳季良父壶铭文",
      "citations": [
        {
          "label": "殳季良父壶铭文",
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
      "text": "用亯孝于兄弟",
      "citation": "殳季良父壶铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "用亯孝于兄弟"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 弟",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%BC%9F",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "殳季良父壶铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%BC%9F",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "乙484 子組 · 合21722",
      "url": "https://www.zdic.net/hans/%E5%BC%9F/jiaguwen",
      "note": "汉典字形资料 · 乙484 子組 · 合21722 · 字形 42_EA30；識印固定版本字体轮廓（oracle-1.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 豦簋 · 集成4167",
      "url": "https://www.zdic.net/hans/%E5%BC%9F/jinwen",
      "note": "汉典字形资料 · 西周中期 · 豦簋 · 集成4167 · 字形 32_E90B；識印固定版本字体轮廓（bronze-1.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧弟部",
      "url": "https://www.zdic.net/hans/%E5%BC%9F/xiaozhuan",
      "note": "汉典字形资料 · 說文‧弟部 · 字形 27_5F1F；識印固定版本字体轮廓（seal-0.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後250",
      "url": "https://www.zdic.net/hans/%E5%BC%9F/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後250 · 字形 92_E624；識印固定版本字体轮廓（clerical-2.woff2，slot 0）"
    }
  ]
},
{
  "id": "old",
  "title": "老",
  "pinyin": "lǎo",
  "shortGloss": "年老；老人。",
  "summary": "早期老字像驼背长发、手持杖的人，金文的手杖形态有变化。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "年老；老人。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "我已年老。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "余老",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "老",
    "lǎo"
  ],
  "parts": [
    "老"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "後2.35.2 𠂤組 · 合21054",
    "oracle-42_F6C5",
    "春秋中期 · 𦅫鎛 · 集成271",
    "bronze-33_E17D",
    "說文‧老部",
    "seal-27_8001",
    "西漢 · 老子乙205下",
    "clerical-93_E1BD"
  ],
  "witnesses": [
    "old-oracle",
    "old-bronze",
    "old-seal",
    "old-clerical"
  ],
  "frames": [
    {
      "id": "glyph-old-oracle",
      "title": "甲骨文里的「老」",
      "phase": "构形",
      "description": "早期老字像驼背长发、手持杖的人，金文的手杖形态有变化。",
      "visual": "character",
      "glyph": "old-oracle",
      "evidence": "後2.35.2 𠂤組 · 合21054",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "old-oracle",
        "ratio": 0.3413926631364339,
        "boxes": [
          {
            "label": "老人持杖形",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-old-bronze",
      "title": "金文里的「老」",
      "phase": "字形",
      "description": "春秋中期 · 𦅫鎛 · 集成271中的「老」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "old-bronze",
      "evidence": "春秋中期 · 𦅫鎛 · 集成271",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "old-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-old-seal",
      "title": "小篆里的「老」",
      "phase": "字形",
      "description": "說文‧老部中的「老」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "old-seal",
      "evidence": "說文‧老部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "old-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-old-clerical",
      "title": "隶书里的「老」",
      "phase": "字形",
      "description": "西漢 · 老子乙205下中的「老」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "old-clerical",
      "evidence": "西漢 · 老子乙205下",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "old-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「老」",
      "phase": "字义",
      "description": "我已年老。",
      "display": "余老",
      "visual": "text",
      "highlightChar": "老",
      "evidence": "五年召白虎𣪕铭文",
      "citations": [
        {
          "label": "五年召白虎𣪕铭文",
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
      "text": "余老",
      "citation": "五年召白虎𣪕铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "余老"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 老",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%80%81",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "五年召白虎𣪕铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%80%81",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "後2.35.2 𠂤組 · 合21054",
      "url": "https://www.zdic.net/hans/%E8%80%81/jiaguwen",
      "note": "汉典字形资料 · 後2.35.2 𠂤組 · 合21054 · 字形 42_F6C5；識印固定版本字体轮廓（oracle-5.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "春秋中期 · 𦅫鎛 · 集成271",
      "url": "https://www.zdic.net/hans/%E8%80%81/jinwen",
      "note": "汉典字形资料 · 春秋中期 · 𦅫鎛 · 集成271 · 字形 33_E17D；識印固定版本字体轮廓（bronze-5.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧老部",
      "url": "https://www.zdic.net/hans/%E8%80%81/xiaozhuan",
      "note": "汉典字形资料 · 說文‧老部 · 字形 27_8001；識印固定版本字体轮廓（seal-2.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙205下",
      "url": "https://www.zdic.net/hans/%E8%80%81/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙205下 · 字形 93_E1BD；識印固定版本字体轮廓（clerical-7.woff2，slot 0）"
    }
  ]
},
{
  "id": "seeing",
  "title": "见",
  "pinyin": "jiàn",
  "shortGloss": "看见；见面。",
  "summary": "早期見字由目与跪坐人形构成，突出眼睛，表示看见。后世规范简体为见。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "看见；见面。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "诸侯在宗周朝见。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "侯見于宗周",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "見",
    "jiàn"
  ],
  "parts": [
    "見"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲2124 賓組 · 合339",
    "oracle-42_F821",
    "西周早期 · 見作甗 · 集成818",
    "bronze-33_E455",
    "說文‧見部",
    "seal-27_898B",
    "西漢 · 老子甲後179",
    "clerical-93_E2CB"
  ],
  "witnesses": [
    "seeing-oracle",
    "seeing-bronze",
    "seeing-seal",
    "seeing-clerical"
  ],
  "frames": [
    {
      "id": "glyph-seeing-oracle",
      "title": "甲骨文里的「見」",
      "phase": "构形",
      "description": "早期見字由目与跪坐人形构成，突出眼睛，表示看见。后世规范简体为见。",
      "visual": "character",
      "glyph": "seeing-oracle",
      "evidence": "甲2124 賓組 · 合339",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "seeing-oracle",
        "ratio": 0.3622093023255814,
        "boxes": [
          {
            "label": "眼睛与人形",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-seeing-bronze",
      "title": "金文里的「見」",
      "phase": "字形",
      "description": "西周早期 · 見作甗 · 集成818中的「見」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "seeing-bronze",
      "evidence": "西周早期 · 見作甗 · 集成818",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "seeing-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-seeing-seal",
      "title": "小篆里的「見」",
      "phase": "字形",
      "description": "說文‧見部中的「見」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "seeing-seal",
      "evidence": "說文‧見部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "seeing-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-seeing-clerical",
      "title": "隶书里的「見」",
      "phase": "字形",
      "description": "西漢 · 老子甲後179中的「見」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "seeing-clerical",
      "evidence": "西漢 · 老子甲後179",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "seeing-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「見」",
      "phase": "字义",
      "description": "诸侯在宗周朝见。",
      "display": "侯見于宗周",
      "visual": "text",
      "highlightChar": "見",
      "evidence": "麥方尊铭文",
      "citations": [
        {
          "label": "麥方尊铭文",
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
      "text": "侯見于宗周",
      "citation": "麥方尊铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "侯見于宗周"
    }
  ],
  "relations": [{"label":"見","type":"繁体","note":"繁体写作「見」。","sourceId":"form-and-meaning"}],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 見",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%A6%8B",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "麥方尊铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%A6%8B",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲2124 賓組 · 合339",
      "url": "https://www.zdic.net/hans/%E8%A6%8B/jiaguwen",
      "note": "汉典字形资料 · 甲2124 賓組 · 合339 · 字形 42_F821；識印固定版本字体轮廓（oracle-27.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 見作甗 · 集成818",
      "url": "https://www.zdic.net/hans/%E8%A6%8B/jinwen",
      "note": "汉典字形资料 · 西周早期 · 見作甗 · 集成818 · 字形 33_E455；識印固定版本字体轮廓（bronze-33.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧見部",
      "url": "https://www.zdic.net/hans/%E8%A6%8B/xiaozhuan",
      "note": "汉典字形资料 · 說文‧見部 · 字形 27_898B；識印固定版本字体轮廓（seal-29.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後179",
      "url": "https://www.zdic.net/hans/%E8%A6%8B/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後179 · 字形 93_E2CB；識印固定版本字体轮廓（clerical-45.woff2，slot 0）"
    }
  ]
},
{
  "id": "speech",
  "title": "言",
  "pinyin": "yán",
  "shortGloss": "说话；言语。",
  "summary": "早期言字似舌形上加横画，一种解释认为横画指示语言出自口舌。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "说话；言语。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这件事说起来容易，做起来却很难。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "此易言而難行也",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "言",
    "yán"
  ],
  "parts": [
    "言"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲499 · 合30697",
    "oracle-41_EC87",
    "西周早期 · 伯矩鼎 · 集成2456",
    "bronze-31_EB9E",
    "說文‧言部",
    "seal-27_8A00",
    "西漢 · 老子乙前2下",
    "clerical-91_ECC7"
  ],
  "witnesses": [
    "speech-oracle",
    "speech-bronze",
    "speech-seal",
    "speech-clerical"
  ],
  "frames": [
    {
      "id": "glyph-speech-oracle",
      "title": "甲骨文里的「言」",
      "phase": "构形",
      "description": "早期言字似舌形上加横画，一种解释认为横画指示语言出自口舌。",
      "visual": "character",
      "glyph": "speech-oracle",
      "evidence": "甲499 · 合30697",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "speech-oracle",
        "ratio": 0.36548923196484884,
        "boxes": [
          {
            "label": "舌形与横画",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-speech-bronze",
      "title": "金文里的「言」",
      "phase": "字形",
      "description": "西周早期 · 伯矩鼎 · 集成2456中的「言」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "speech-bronze",
      "evidence": "西周早期 · 伯矩鼎 · 集成2456",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "speech-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-speech-seal",
      "title": "小篆里的「言」",
      "phase": "字形",
      "description": "說文‧言部中的「言」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "speech-seal",
      "evidence": "說文‧言部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "speech-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-speech-clerical",
      "title": "隶书里的「言」",
      "phase": "字形",
      "description": "西漢 · 老子乙前2下中的「言」字形。观察与前一阶段构件和笔画的变化。",
      "visual": "character",
      "glyph": "speech-clerical",
      "evidence": "西漢 · 老子乙前2下",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "speech-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「言」",
      "phase": "字义",
      "description": "这件事说起来容易，做起来却很难。",
      "display": "此易言而難行也",
      "visual": "text",
      "highlightChar": "言",
      "evidence": "中山王鼎铭文",
      "citations": [
        {
          "label": "中山王鼎铭文",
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
      "text": "此易言而難行也",
      "citation": "中山王鼎铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "此易言而難行也"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 言",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%A8%80",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "中山王鼎铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%A8%80",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲499 · 合30697",
      "url": "https://www.zdic.net/hans/%E8%A8%80/jiaguwen",
      "note": "汉典字形资料 · 甲499 · 合30697 · 字形 41_EC87；識印固定版本字体轮廓（oracle-10.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 伯矩鼎 · 集成2456",
      "url": "https://www.zdic.net/hans/%E8%A8%80/jinwen",
      "note": "汉典字形资料 · 西周早期 · 伯矩鼎 · 集成2456 · 字形 31_EB9E；識印固定版本字体轮廓（bronze-11.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧言部",
      "url": "https://www.zdic.net/hans/%E8%A8%80/xiaozhuan",
      "note": "汉典字形资料 · 說文‧言部 · 字形 27_8A00；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前2下",
      "url": "https://www.zdic.net/hans/%E8%A8%80/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前2下 · 字形 91_ECC7；識印固定版本字体轮廓（clerical-15.woff2，slot 1）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "winter",
  "title": "冬",
  "pinyin": "dōng",
  "shortGloss": "冬季；古亦表示终结",
  "summary": "早期冬、终同字，一说为绳索两端打结，表示终结。后来以冬专表四季之末，终表示终结。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "冬季；古亦表示终结",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "冬季第一个月。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "孟冬",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "冬",
    "dōng"
  ],
  "parts": [
    "冬"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0828",
    "oracle-0828",
    "戰國中期 · 陳璋方壺 · 集成9703 · 由已核验字体轮廓导出",
    "bronze-33_ED60",
    "說文‧仌部 · 由已核验字体轮廓导出",
    "seal-27_51AC",
    "西漢 · 老子甲138 · 由已核验字体轮廓导出",
    "clerical-93_F286"
  ],
  "witnesses": [
    "winter-oracle",
    "winter-bronze",
    "winter-seal",
    "winter-clerical"
  ],
  "frames": [
    {
      "id": "glyph-winter-oracle",
      "title": "甲骨文里的「冬」",
      "phase": "构形",
      "description": "早期冬、终同字，一说为绳索两端打结，表示终结。后来以冬专表四季之末，终表示终结。",
      "visual": "character",
      "glyph": "winter-oracle",
      "evidence": "档案归字摹本 · JGW 0828",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "winter-oracle",
        "ratio": 0.8,
        "boxes": [
          {
            "label": "绳索及两端",
            "x": 7,
            "y": 7,
            "w": 86,
            "h": 86
          }
        ]
      }
    },
    {
      "id": "glyph-winter-bronze",
      "title": "金文里的「冬」",
      "phase": "字形",
      "description": "金文实例可以和甲骨写法并列观察。",
      "visual": "character",
      "glyph": "winter-bronze",
      "evidence": "戰國中期 · 陳璋方壺 · 集成9703 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "winter-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-winter-seal",
      "title": "小篆里的「冬」",
      "phase": "字形",
      "description": "《说文》所收小篆实例，字形线条规整。",
      "visual": "character",
      "glyph": "winter-seal",
      "evidence": "說文‧仌部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "winter-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-winter-clerical",
      "title": "隶书里的「冬」",
      "phase": "字形",
      "description": "老子甲138所收字形，观察横竖笔画在隶书中的写法。",
      "visual": "character",
      "glyph": "winter-clerical",
      "evidence": "西漢 · 老子甲138 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "winter-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「冬」",
      "phase": "字义",
      "description": "冬季第一个月。",
      "display": "孟冬",
      "visual": "text",
      "highlightChar": "冬",
      "evidence": "陳璋方壺铭文",
      "citations": [
        {
          "label": "陳璋方壺铭文",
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
      "text": "孟冬",
      "citation": "陳璋方壺铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "孟冬"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 冬",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%86%AC",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "陳璋方壺铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%86%AC",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0828",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0828.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「冬」，编号 0828；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "戰國中期 · 陳璋方壺 · 集成9703 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%86%AC/jinwen",
      "note": "汉典字形资料 · 字形 33_ED60；識印固定版本字体轮廓（bronze-1.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧仌部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%86%AC/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_51AC；識印固定版本字体轮廓（seal-1.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲138 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%86%AC/lishu",
      "note": "汉典字形资料 · 字形 93_F286；識印固定版本字体轮廓（clerical-2.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push({
  "id": "single-door",
  "title": "户",
  "pinyin": "hù",
  "shortGloss": "一扇门；人家、住户。",
  "summary": "早期户字像一扇门，由门的意义引申为住家。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "一扇门；人家、住户。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的户表示家门。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "不出於戶",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "戶",
    "hù",
    "户"
  ],
  "parts": [
    "戶"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲589 · 合33098 · 由已核验字体轮廓导出",
    "商代晚期 · 聿作父乙簋 · 集成4144 · 由已核验字体轮廓导出",
    "說文‧戶部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲20 · 由已核验字体轮廓导出",
    "马王堆帛书《老子》甲本"
  ],
  "witnesses": [
    "single-door-oracle",
    "single-door-bronze",
    "single-door-seal",
    "single-door-clerical"
  ],
  "frames": [
    {
      "id": "glyph-single-door-oracle",
      "title": "甲骨文里的「戶」",
      "phase": "构形",
      "description": "早期户字像一扇门，由门的意义引申为住家。",
      "glyph": "single-door-oracle",
      "visual": "character",
      "evidence": "甲589 · 合33098 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "single-door-oracle",
        "ratio": 1.631922443289824,
        "boxes": [
          {
            "label": "单扇门形",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-single-door-bronze",
      "title": "金文里的「戶」",
      "phase": "字形",
      "description": "此件金文字形见于商代晚期 · 聿作父乙簋 · 集成4144。",
      "glyph": "single-door-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 聿作父乙簋 · 集成4144 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "single-door-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-single-door-seal",
      "title": "小篆里的「戶」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "single-door-seal",
      "visual": "character",
      "evidence": "說文‧戶部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "single-door-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-single-door-clerical",
      "title": "隶书里的「戶」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "single-door-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲20 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "single-door-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「戶」",
      "phase": "字义",
      "description": "这里的户表示家门。",
      "display": "不出於戶",
      "visual": "text",
      "highlightChar": "戶",
      "evidence": "马王堆帛书《老子》甲本",
      "citations": [
        {
          "label": "马王堆帛书《老子》甲本",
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
      "text": "不出於戶",
      "citation": "马王堆帛书《老子》甲本",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "不出於戶"
    }
  ],
  "relations": [
    {
      "label": "戶",
      "type": "繁体",
      "note": "繁体写作「戶」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 戶",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%88%B6",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "马王堆帛书《老子》甲本",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%88%B6",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "甲589 · 合33098 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%88%B6/jiaguwen",
      "note": "汉典字形资料 · 甲589 · 合33098 · 字形 43_EBE7；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，oracle-22.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 聿作父乙簋 · 集成4144 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%88%B6/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 聿作父乙簋 · 集成4144 · 字形 34_F483；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-25.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧戶部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%88%B6/xiaozhuan",
      "note": "汉典字形资料 · 說文‧戶部 · 字形 27_6236；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-19.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲20 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%88%B6/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲20 · 字形 93_F3EA；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-33.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "dipper",
  "title": "斗",
  "pinyin": "dǒu",
  "shortGloss": "长柄舀器；容量单位；北斗星。",
  "summary": "早期斗字像长柄勺，后用于容量单位和北斗星名。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "长柄舀器；容量单位；北斗星。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的斗和升是容量单位。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "一斗七升",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "斗",
    "dǒu"
  ],
  "parts": [
    "斗"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲3249 · 由已核验字体轮廓导出",
    "春秋中期 · 秦公簋 · 集成4315 · 由已核验字体轮廓导出",
    "說文‧斗部 · 由已核验字体轮廓导出",
    "西漢 · 老子乙前5上 · 由已核验字体轮廓导出",
    "秦公簋 · 集成4315"
  ],
  "witnesses": [
    "dipper-oracle",
    "dipper-bronze",
    "dipper-seal",
    "dipper-clerical"
  ],
  "frames": [
    {
      "id": "glyph-dipper-oracle",
      "title": "甲骨文里的「斗」",
      "phase": "构形",
      "description": "早期斗字像长柄勺，后用于容量单位和北斗星名。",
      "glyph": "dipper-oracle",
      "visual": "character",
      "evidence": "甲3249 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "dipper-oracle",
        "ratio": 2.46754126110876,
        "boxes": [
          {
            "label": "舀器形",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-dipper-bronze",
      "title": "金文里的「斗」",
      "phase": "字形",
      "description": "此件金文字形见于春秋中期 · 秦公簋 · 集成4315。",
      "glyph": "dipper-bronze",
      "visual": "character",
      "evidence": "春秋中期 · 秦公簋 · 集成4315 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "dipper-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-dipper-seal",
      "title": "小篆里的「斗」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "dipper-seal",
      "visual": "character",
      "evidence": "說文‧斗部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "dipper-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-dipper-clerical",
      "title": "隶书里的「斗」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "dipper-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子乙前5上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "dipper-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「斗」",
      "phase": "字义",
      "description": "这里的斗和升是容量单位。",
      "display": "一斗七升",
      "visual": "text",
      "highlightChar": "斗",
      "evidence": "秦公簋 · 集成4315",
      "citations": [
        {
          "label": "秦公簋 · 集成4315",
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
      "text": "一斗七升",
      "citation": "秦公簋 · 集成4315",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "一斗七升"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 斗",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%96%97",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "秦公簋 · 集成4315",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%96%97",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "甲3249 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%96%97/jiaguwen",
      "note": "汉典字形资料 · 甲3249 · 字形 43_EEB3；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，oracle-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-bronze",
      "label": "春秋中期 · 秦公簋 · 集成4315 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%96%97/jinwen",
      "note": "汉典字形资料 · 春秋中期 · 秦公簋 · 集成4315 · 字形 34_E360；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧斗部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%96%97/xiaozhuan",
      "note": "汉典字形资料 · 說文‧斗部 · 字形 27_6597；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子乙前5上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%96%97/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前5上 · 字形 94_E95E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-2.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "wine-jar",
  "title": "酉",
  "pinyin": "yǒu",
  "shortGloss": "古代盛酒器；地支第十位。",
  "summary": "酉的早期字形像大口酒尊，后来借作地支名称。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古代盛酒器；地支第十位。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "才读作在；辛酉是干支日期。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "才五月既望辛酉",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "酉",
    "yǒu"
  ],
  "parts": [
    "酉"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1051",
    "商代晚期 · 酉乙鼎 · 集成1285 · 由已核验字体轮廓导出",
    "說文‧酉部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲後385 · 由已核验字体轮廓导出",
    "士上卣"
  ],
  "witnesses": [
    "wine-jar-oracle",
    "wine-jar-bronze",
    "wine-jar-seal",
    "wine-jar-clerical"
  ],
  "frames": [
    {
      "id": "glyph-wine-jar-oracle",
      "title": "甲骨文里的「酉」",
      "phase": "构形",
      "description": "酉的早期字形像大口酒尊，后来借作地支名称。",
      "glyph": "wine-jar-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 1051",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "wine-jar-oracle",
        "ratio": 1.44,
        "boxes": [
          {
            "label": "酒尊轮廓",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-wine-jar-bronze",
      "title": "金文里的「酉」",
      "phase": "字形",
      "description": "此件金文字形见于商代晚期 · 酉乙鼎 · 集成1285。",
      "glyph": "wine-jar-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 酉乙鼎 · 集成1285 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "wine-jar-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-wine-jar-seal",
      "title": "小篆里的「酉」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "wine-jar-seal",
      "visual": "character",
      "evidence": "說文‧酉部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "wine-jar-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-wine-jar-clerical",
      "title": "隶书里的「酉」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "wine-jar-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲後385 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "wine-jar-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「酉」",
      "phase": "字义",
      "description": "才读作在；辛酉是干支日期。",
      "display": "才五月既望辛酉",
      "visual": "text",
      "highlightChar": "酉",
      "evidence": "士上卣",
      "citations": [
        {
          "label": "士上卣",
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
      "text": "才五月既望辛酉",
      "citation": "士上卣",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "才五月既望辛酉"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 酉",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%85%89",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "士上卣",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%85%89",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 1051",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1051.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3 (DOI:10.5281/zenodo.22467946)，编号 1051"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 酉乙鼎 · 集成1285 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%85%89/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 酉乙鼎 · 集成1285 · 字形 34_EA63；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-12.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧酉部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%85%89/xiaozhuan",
      "note": "汉典字形资料 · 說文‧酉部 · 字形 27_9149；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-6.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲後385 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%85%89/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後385 · 字形 94_EDCD；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-16.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "clay-jar",
  "title": "缶",
  "pinyin": "fǒu",
  "shortGloss": "古代盛水或盛酒的器皿，也可用于敲击。",
  "summary": "缶的早期字形像带盖容器，也有制陶工具简化之说。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古代盛水或盛酒的器皿，也可用于敲击。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的缶指器皿名。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "蔡侯朱之缶",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "缶",
    "fǒu"
  ],
  "parts": [
    "缶"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0401",
    "商代晚期 · 小臣午口方鼎 · 集成2653 · 由已核验字体轮廓导出",
    "說文‧缶部 · 由已核验字体轮廓导出",
    "西漢 · 乘輿缶 · 由已核验字体轮廓导出",
    "蔡侯朱缶"
  ],
  "witnesses": [
    "clay-jar-oracle",
    "clay-jar-bronze",
    "clay-jar-seal",
    "clay-jar-clerical"
  ],
  "frames": [
    {
      "id": "glyph-clay-jar-oracle",
      "title": "甲骨文里的「缶」",
      "phase": "构形",
      "description": "缶的早期字形像带盖容器，也有制陶工具简化之说。",
      "glyph": "clay-jar-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0401",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "clay-jar-oracle",
        "ratio": 1.4090909090909092,
        "boxes": [
          {
            "label": "容器形",
            "x": 0,
            "y": 0,
            "w": 100,
            "h": 100
          }
        ]
      }
    },
    {
      "id": "glyph-clay-jar-bronze",
      "title": "金文里的「缶」",
      "phase": "字形",
      "description": "此件金文字形见于商代晚期 · 小臣午口方鼎 · 集成2653。",
      "glyph": "clay-jar-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 小臣午口方鼎 · 集成2653 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "clay-jar-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-clay-jar-seal",
      "title": "小篆里的「缶」",
      "phase": "字形",
      "description": "《说文》所收小篆字例，呈现规整的篆书线条。",
      "glyph": "clay-jar-seal",
      "visual": "character",
      "evidence": "說文‧缶部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "clay-jar-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-clay-jar-clerical",
      "title": "隶书里的「缶」",
      "phase": "字形",
      "description": "这一件隶书材料展示隶变后的字形。",
      "glyph": "clay-jar-clerical",
      "visual": "character",
      "evidence": "西漢 · 乘輿缶 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "clay-jar-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「缶」",
      "phase": "字义",
      "description": "这里的缶指器皿名。",
      "display": "蔡侯朱之缶",
      "visual": "text",
      "highlightChar": "缶",
      "evidence": "蔡侯朱缶",
      "citations": [
        {
          "label": "蔡侯朱缶",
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
      "text": "蔡侯朱之缶",
      "citation": "蔡侯朱缶",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "蔡侯朱之缶"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 缶",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%BC%B6",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "蔡侯朱缶",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%BC%B6",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0401",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0401.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3 (DOI:10.5281/zenodo.22467946)，编号 0401"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 小臣午口方鼎 · 集成2653 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%BC%B6/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 小臣午口方鼎 · 集成2653 · 字形 32_E76A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-17.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧缶部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%BC%B6/xiaozhuan",
      "note": "汉典字形资料 · 說文‧缶部 · 字形 27_7F36；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-10.woff2，slot 0），非原始图档"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 乘輿缶 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%BC%B6/lishu",
      "note": "汉典字形资料 · 西漢 · 乘輿缶 · 字形 92_E4B1；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-25.woff2，slot 0），非原始图档"
    }
  ]
});

window.ANCIENT_ENTRIES.push(
{
  "id": "split-wood",
  "title": "析",
  "pinyin": "xī",
  "shortGloss": "劈开；分开；辨析。",
  "summary": "析字由木与斤构成，表示用斧斤剖木，后引申为分解、辨别。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "劈开；分开；辨析。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "怎样劈柴呢？没有斧子就办不到。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "析薪如之何？匪斧不克",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "析",
    "xī"
  ],
  "parts": [
    "析"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0452",
    "oracle-0452",
    "商代晚期 · 枚父丙卣 · 集成4936 · 由已核验字体轮廓导出",
    "bronze-32_E988",
    "說文‧木部 · 由已核验字体轮廓导出",
    "seal-27_6790",
    "西漢 · 相馬經5上 · 由已核验字体轮廓导出",
    "clerical-92_E910"
  ],
  "witnesses": [
    "split-wood-oracle",
    "split-wood-bronze",
    "split-wood-seal",
    "split-wood-clerical"
  ],
  "frames": [
    {
      "id": "glyph-split-wood-oracle",
      "title": "甲骨文里的「析」",
      "phase": "构形",
      "description": "木形旁边有斧斤形，表现剖木。",
      "visual": "character",
      "glyph": "split-wood-oracle",
      "evidence": "档案归字摹本 · JGW 0452",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "split-wood-oracle",
        "ratio": 0.6052631578947368,
        "boxes": [
          {
            "label": "左侧木形",
            "x": 12,
            "y": 10,
            "w": 46,
            "h": 77
          },
          {
            "label": "右侧斤形",
            "x": 48,
            "y": 10,
            "w": 37,
            "h": 83
          }
        ]
      }
    },
    {
      "id": "glyph-split-wood-bronze",
      "title": "金文里的「析」",
      "phase": "字形",
      "description": "金文仍以木与斤构成。",
      "visual": "character",
      "glyph": "split-wood-bronze",
      "evidence": "商代晚期 · 枚父丙卣 · 集成4936 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "split-wood-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-split-wood-seal",
      "title": "小篆里的「析」",
      "phase": "字形",
      "description": "小篆字形保留木与斤的组合。",
      "visual": "character",
      "glyph": "split-wood-seal",
      "evidence": "說文‧木部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "split-wood-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-split-wood-clerical",
      "title": "隶书里的「析」",
      "phase": "字形",
      "description": "西汉书写中的斧斤与木形转为隶书笔势。",
      "visual": "character",
      "glyph": "split-wood-clerical",
      "evidence": "西漢 · 相馬經5上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "split-wood-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「析」",
      "phase": "字义",
      "description": "怎样劈柴呢？没有斧子就办不到。",
      "display": "析薪如之何？匪斧不克",
      "visual": "text",
      "highlightChar": "析",
      "evidence": "《诗经·齐风·南山》",
      "citations": [
        {
          "label": "《诗经·齐风·南山》",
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
      "text": "析薪如之何？匪斧不克",
      "citation": "《诗经·齐风·南山》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "析薪如之何？匪斧不克"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 析",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9E%90",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·齐风·南山》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9E%90",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0452",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0452.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「析」，编号 0452；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 枚父丙卣 · 集成4936 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=32.E988",
      "note": "汉典字形资料 · 商代晚期 · 枚父丙卣 · 集成4936 · 字形 32_E988；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-10.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧木部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9E%90/xiaozhuan",
      "note": "汉典字形资料 · 說文‧木部 · 字形 27_6790；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-5.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 相馬經5上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9E%90/lishu",
      "note": "汉典字形资料 · 西漢 · 相馬經5上 · 字形 92_E910；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-14.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "ruo",
  "title": "若",
  "pinyin": "ruò",
  "shortGloss": "顺从；如此；像。",
  "summary": "早期若字表现跪坐的人以双手整理头发，一般理解为使之柔顺；后来字形与择菜之若合流。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "顺从；如此；像。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "王这样说。若在这里表示如此。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王若曰",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "若",
    "ruò"
  ],
  "parts": [
    "若"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0044",
    "oracle-0044",
    "商代晚期 · 亞若癸鼎 · 集成2400 · 由已核验字体轮廓导出",
    "bronze-32_EB1D",
    "說文‧艸部 · 由已核验字体轮廓导出",
    "seal-27_82E5",
    "秦 · 五十二病方234 · 由已核验字体轮廓导出",
    "clerical-91_E476"
  ],
  "witnesses": [
    "ruo-oracle",
    "ruo-bronze",
    "ruo-seal",
    "ruo-clerical"
  ],
  "frames": [
    {
      "id": "glyph-ruo-oracle",
      "title": "甲骨文里的「若」",
      "phase": "构形",
      "description": "人跪坐，双手向上整理发丝。",
      "visual": "character",
      "glyph": "ruo-oracle",
      "evidence": "档案归字摹本 · JGW 0044",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "ruo-oracle",
        "ratio": 0.5476190476190477,
        "boxes": [
          {
            "label": "上伸双手与披发",
            "x": 14,
            "y": 6,
            "w": 72,
            "h": 52
          },
          {
            "label": "下部跪坐形",
            "x": 18,
            "y": 57,
            "w": 50,
            "h": 38
          }
        ]
      }
    },
    {
      "id": "glyph-ruo-bronze",
      "title": "金文里的「若」",
      "phase": "字形",
      "description": "商代晚期金文仍保留人物构形。",
      "visual": "character",
      "glyph": "ruo-bronze",
      "evidence": "商代晚期 · 亞若癸鼎 · 集成2400 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "ruo-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-ruo-seal",
      "title": "小篆里的「若」",
      "phase": "字形",
      "description": "《说文》若部字形从艸、右。",
      "visual": "character",
      "glyph": "ruo-seal",
      "evidence": "說文‧艸部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "ruo-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-ruo-clerical",
      "title": "隶书里的「若」",
      "phase": "字形",
      "description": "帛书中的字形转为隶书笔势。",
      "visual": "character",
      "glyph": "ruo-clerical",
      "evidence": "秦 · 五十二病方234 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "ruo-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「若」",
      "phase": "字义",
      "description": "王这样说。若在这里表示如此。",
      "display": "王若曰",
      "visual": "text",
      "highlightChar": "若",
      "evidence": "《甲骨文合集》32156",
      "citations": [
        {
          "label": "《甲骨文合集》32156",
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
      "text": "王若曰",
      "citation": "《甲骨文合集》32156",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王若曰"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 若",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%8B%A5",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》32156",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%8B%A5",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0044",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0044.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「若」，编号 0044；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 亞若癸鼎 · 集成2400 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%8B%A5/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 亞若癸鼎 · 集成2400 · 字形 32_EB1D；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-8.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧艸部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%8B%A5/xiaozhuan",
      "note": "汉典字形资料 · 說文‧艸部 · 字形 27_82E5；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "秦 · 五十二病方234 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=91.E476",
      "note": "汉典字形资料 · 秦 · 五十二病方234 · 字形 91_E476；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-11.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "sparrow",
  "title": "雀",
  "pinyin": "què",
  "shortGloss": "麻雀，也泛指小鸟。",
  "summary": "古文字以小和隹组合，表示小鸟；小也有表音作用。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "麻雀，也泛指小鸟。",
      "sourceId": "cuhk-sparrow",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "谁说雀没有尖嘴？怎么能穿破我的屋子？",
      "sourceId": "cuhk-sparrow",
      "frame": 4,
      "highlight": "誰謂雀無角，何以穿我屋？",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "雀",
    "que"
  ],
  "parts": [
    "雀"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0275",
    "西周早期 · 亞雀父己卣 · 集成5162 · 由已核验字体轮廓导出",
    "說文‧隹部 · 由已核验字体轮廓导出",
    "魏晉 · 咸會等字殘石東漢至 · 由已核验字体轮廓导出",
    "《诗经·召南·行露》"
  ],
  "witnesses": [
    "sparrow-oracle",
    "sparrow-bronze",
    "sparrow-seal",
    "sparrow-clerical"
  ],
  "frames": [
    {
      "id": "glyph-sparrow-oracle",
      "title": "甲骨文里的「雀」",
      "phase": "构形",
      "description": "古文字以小和隹组合，表示小鸟；小也有表音作用。",
      "glyph": "sparrow-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "sparrow-oracle",
        "ratio": 0.5405405405405406,
        "boxes": [
          {
            "label": "小鸟轮廓",
            "x": 15,
            "y": 10,
            "w": 74,
            "h": 80
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0275",
      "sourceIds": [
        "cuhk-sparrow",
        "artifact-sparrow-oracle"
      ]
    },
    {
      "id": "glyph-sparrow-bronze",
      "title": "金文里的「雀」",
      "phase": "字形",
      "description": "观察西周早期 · 亞雀父己卣 · 集成5162中的雀字，与甲骨字形并列辨识。",
      "glyph": "sparrow-bronze",
      "visual": "character",
      "compareWith": "sparrow-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 亞雀父己卣 · 集成5162 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-sparrow",
        "artifact-sparrow-bronze"
      ]
    },
    {
      "id": "glyph-sparrow-seal",
      "title": "小篆里的「雀」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "sparrow-seal",
      "visual": "character",
      "compareWith": "sparrow-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧隹部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-sparrow",
        "artifact-sparrow-seal"
      ]
    },
    {
      "id": "glyph-sparrow-clerical",
      "title": "隶书里的「雀」",
      "phase": "字形",
      "description": "隶书材料中的雀字表现出平直笔画与不同的书写布局。",
      "glyph": "sparrow-clerical",
      "visual": "character",
      "compareWith": "sparrow-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "魏晉 · 咸會等字殘石東漢至 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-sparrow",
        "artifact-sparrow-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「雀」",
      "phase": "字义",
      "description": "谁说雀没有尖嘴？怎么能穿破我的屋子？",
      "display": "誰謂雀無角，何以穿我屋？",
      "visual": "text",
      "highlightChar": "雀",
      "evidence": "《诗经·召南·行露》",
      "citations": [
        {
          "label": "《诗经·召南·行露》",
          "sourceId": "cuhk-sparrow"
        }
      ],
      "sourceIds": [
        "cuhk-sparrow"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "誰謂雀無角，何以穿我屋？",
      "citation": "《诗经·召南·行露》",
      "sourceId": "cuhk-sparrow",
      "frame": 4,
      "highlight": "誰謂雀無角，何以穿我屋？"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-sparrow",
      "label": "香港中文大学《汉语多功能字库》· 雀",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%9B%80",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-sparrow-oracle",
      "label": "档案归字摹本 · JGW 0275",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0275.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「雀」，编号 0275；原始 SVG 未改动"
    },
    {
      "id": "artifact-sparrow-bronze",
      "label": "西周早期 · 亞雀父己卣 · 集成5162 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9B%80/jinwen",
      "note": "档案材料 · 西周早期 · 亞雀父己卣 · 集成5162 · 字形 35_F73A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-7.woff2，slot 0）"
    },
    {
      "id": "artifact-sparrow-seal",
      "label": "說文‧隹部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9B%80/xiaozhuan",
      "note": "档案材料 · 說文‧隹部 · 字形 27_96C0；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-sparrow-clerical",
      "label": "魏晉 · 咸會等字殘石東漢至 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9B%80/lishu",
      "note": "档案材料 · 魏晉 · 咸會等字殘石東漢至 · 字形 91_F46E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-10.woff2，slot 0）"
    }
  ]
},
{
  "id": "chirping",
  "title": "鸣",
  "pinyin": "míng",
  "shortGloss": "鸟叫；也指发出声响。",
  "summary": "早期字形以鸟或鸡配口形表现鸣叫，部分字形着重上仰张开的鸟嘴。",
  "meanings": [
    {
      "id": "definition",
      "label": "本义与今义",
      "gloss": "鸟叫；也指发出声响。",
      "sourceId": "cuhk-chirping",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的鸣表示钟鸣，声音宏大。",
      "sourceId": "cuhk-chirping",
      "frame": 4,
      "highlight": "元鳴孔諻",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "鸣",
    "鳴",
    "ming"
  ],
  "parts": [
    "鳴"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0299",
    "春秋晚期 · 蔡侯紐鐘 · 集成210 · 由已核验字体轮廓导出",
    "說文‧鳥部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲133 · 由已核验字体轮廓导出",
    "王孫遺者鐘铭文"
  ],
  "witnesses": [
    "chirping-oracle",
    "chirping-bronze",
    "chirping-seal",
    "chirping-clerical"
  ],
  "frames": [
    {
      "id": "glyph-chirping-oracle",
      "title": "甲骨文里的「鳴」",
      "phase": "构形",
      "description": "早期字形以鸟或鸡配口形表现鸣叫，部分字形着重上仰张开的鸟嘴。",
      "glyph": "chirping-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "chirping-oracle",
        "ratio": 0.6857142857142857,
        "boxes": [
          {
            "label": "鸟与口形",
            "x": 12,
            "y": 9,
            "w": 77,
            "h": 81
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0299",
      "sourceIds": [
        "cuhk-chirping",
        "artifact-chirping-oracle"
      ]
    },
    {
      "id": "glyph-chirping-bronze",
      "title": "金文里的「鳴」",
      "phase": "字形",
      "description": "观察春秋晚期 · 蔡侯紐鐘 · 集成210中的鳴字，与甲骨字形并列辨识。",
      "glyph": "chirping-bronze",
      "visual": "character",
      "compareWith": "chirping-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "春秋晚期 · 蔡侯紐鐘 · 集成210 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-chirping",
        "artifact-chirping-bronze"
      ]
    },
    {
      "id": "glyph-chirping-seal",
      "title": "小篆里的「鳴」",
      "phase": "字形",
      "description": "《说文》字形与前一书体并列，可观察笔画的规整方式。",
      "glyph": "chirping-seal",
      "visual": "character",
      "compareWith": "chirping-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧鳥部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-chirping",
        "artifact-chirping-seal"
      ]
    },
    {
      "id": "glyph-chirping-clerical",
      "title": "隶书里的「鳴」",
      "phase": "字形",
      "description": "隶书材料中的鳴字表现出平直笔画与不同的书写布局。",
      "glyph": "chirping-clerical",
      "visual": "character",
      "compareWith": "chirping-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子甲133 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-chirping",
        "artifact-chirping-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「鳴」",
      "phase": "字义",
      "description": "这里的鸣表示钟鸣，声音宏大。",
      "display": "元鳴孔諻",
      "visual": "text",
      "highlightChar": "鳴",
      "evidence": "王孫遺者鐘铭文",
      "citations": [
        {
          "label": "王孫遺者鐘铭文",
          "sourceId": "cuhk-chirping"
        }
      ],
      "sourceIds": [
        "cuhk-chirping"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "元鳴孔諻",
      "citation": "王孫遺者鐘铭文",
      "sourceId": "cuhk-chirping",
      "frame": 4,
      "highlight": "元鳴孔諻"
    }
  ],
  "relations": [
    {
      "label": "鳴",
      "type": "繁体",
      "note": "繁体写作「鳴」。",
      "sourceId": "cuhk-chirping"
    }
  ],
  "sources": [
    {
      "id": "cuhk-chirping",
      "label": "香港中文大学《汉语多功能字库》· 鳴",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%B3%B4",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-chirping-oracle",
      "label": "档案归字摹本 · JGW 0299",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0299.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「鳴」，编号 0299；原始 SVG 未改动"
    },
    {
      "id": "artifact-chirping-bronze",
      "label": "春秋晚期 · 蔡侯紐鐘 · 集成210 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B3%B4/jinwen",
      "note": "档案材料 · 春秋晚期 · 蔡侯紐鐘 · 集成210 · 字形 31_F67C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-39.woff2，slot 0）"
    },
    {
      "id": "artifact-chirping-seal",
      "label": "說文‧鳥部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B3%B4/xiaozhuan",
      "note": "档案材料 · 說文‧鳥部 · 字形 27_9CF4；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-35.woff2，slot 0）"
    },
    {
      "id": "artifact-chirping-clerical",
      "label": "西漢 · 老子甲133 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%B3%B4/lishu",
      "note": "档案材料 · 西漢 · 老子甲133 · 字形 91_F575；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-54.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "east",
  "title": "东",
  "pinyin": "dōng",
  "shortGloss": "东方；早期字形或表示囊袋",
  "summary": "甲骨、金文的東形，一种解释是装满物品的囊袋，两端以绳收束；先秦已借作方位词。《说文》的日木会意说是另一种解释。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "东方；早期字形或表示囊袋",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "东方土地获得丰收。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "東土受年",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "东",
    "東",
    "dōng"
  ],
  "parts": [
    "東"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0456",
    "oracle-0456",
    "西周早期 · 臣卿鼎 · 集成2595 · 由已核验字体轮廓导出",
    "bronze-32_EA43",
    "說文‧東部 · 由已核验字体轮廓导出",
    "seal-27_6771",
    "西漢 · 古地圖 · 由已核验字体轮廓导出",
    "clerical-92_E964"
  ],
  "witnesses": [
    "east-oracle",
    "east-bronze",
    "east-seal",
    "east-clerical"
  ],
  "frames": [
    {
      "id": "glyph-east-oracle",
      "title": "甲骨文里的「東」",
      "phase": "构形",
      "description": "东形像囊袋，上下收束。",
      "visual": "character",
      "glyph": "east-oracle",
      "evidence": "档案归字摹本 · JGW 0456",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "east-oracle",
        "ratio": 0.5,
        "boxes": [
          {
            "label": "上端束结",
            "x": 24,
            "y": 8,
            "w": 48,
            "h": 20
          },
          {
            "label": "囊袋主体",
            "x": 15,
            "y": 30,
            "w": 69,
            "h": 48
          },
          {
            "label": "下端束结",
            "x": 31,
            "y": 78,
            "w": 38,
            "h": 14
          }
        ]
      }
    },
    {
      "id": "glyph-east-bronze",
      "title": "金文里的「東」",
      "phase": "字形",
      "description": "西周早期臣卿鼎字形中仍可辨袋身及上下收束。",
      "visual": "character",
      "glyph": "east-bronze",
      "evidence": "西周早期 · 臣卿鼎 · 集成2595 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "east-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-east-seal",
      "title": "小篆里的「東」",
      "phase": "字形",
      "description": "《说文》东部小篆，中央笔画整理为规整的线条。",
      "visual": "character",
      "glyph": "east-seal",
      "evidence": "說文‧東部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "east-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-east-clerical",
      "title": "隶书里的「東」",
      "phase": "字形",
      "description": "西汉古地图所录地名字形，线条趋平直。",
      "visual": "character",
      "glyph": "east-clerical",
      "evidence": "西漢 · 古地圖 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "east-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「東」",
      "phase": "字义",
      "description": "东方土地获得丰收。",
      "display": "東土受年",
      "visual": "text",
      "highlightChar": "東",
      "evidence": "《甲骨文合集》9735",
      "citations": [
        {
          "label": "《甲骨文合集》9735",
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
      "text": "東土受年",
      "citation": "《甲骨文合集》9735",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "東土受年"
    }
  ],
  "relations": [
    {
      "type": "繁体",
      "label": "東",
      "note": "规范简体写作东。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 東",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9D%B1",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》9735",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9D%B1",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0456",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0456.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「東」，编号 0456；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 臣卿鼎 · 集成2595 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%B1/jinwen",
      "note": "汉典字形资料 · 字形 32_EA43；識印固定版本字体轮廓（bronze-26.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧東部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%B1/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_6771；識印固定版本字体轮廓（seal-21.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 古地圖 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%B1/lishu",
      "note": "汉典字形资料 · 字形 92_E964；識印固定版本字体轮廓（clerical-35.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "south",
  "title": "南",
  "pinyin": "nán",
  "shortGloss": "南方；古文字有乐器说",
  "summary": "一种解释认为南的早期字形像口向下、中空的钟镈类乐器，借作方位词。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "南方；古文字有乐器说",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "南方的土地获得好收成。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "南土受年",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "南",
    "nán"
  ],
  "parts": [
    "南"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0470",
    "oracle-0470",
    "西周早期 · 叔黽作南宮鼎 · 集成2342 · 由已核验字体轮廓导出",
    "bronze-32_EBE5",
    "說文‧𣎵部 · 由已核验字体轮廓导出",
    "seal-27_5357",
    "西漢 · 縱橫家書59 · 由已核验字体轮廓导出",
    "clerical-92_E9FB"
  ],
  "witnesses": [
    "south-oracle",
    "south-bronze",
    "south-seal",
    "south-clerical"
  ],
  "frames": [
    {
      "id": "glyph-south-oracle",
      "title": "甲骨文里的「南」",
      "phase": "构形",
      "description": "早期所示字形上部收束，下部中空，有学者据此释作钟类乐器。",
      "visual": "character",
      "glyph": "south-oracle",
      "evidence": "档案归字摹本 · JGW 0470",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "south-oracle",
        "ratio": 0.6285714285714286,
        "boxes": [
          {
            "label": "悬挂部",
            "x": 31,
            "y": 7,
            "w": 37,
            "h": 32
          },
          {
            "label": "中空器体",
            "x": 17,
            "y": 40,
            "w": 66,
            "h": 50
          }
        ]
      }
    },
    {
      "id": "glyph-south-bronze",
      "title": "金文里的「南」",
      "phase": "字形",
      "description": "西周金文字例显示中部的轮廓及内部横画。",
      "visual": "character",
      "glyph": "south-bronze",
      "evidence": "西周早期 · 叔黽作南宮鼎 · 集成2342 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "south-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-south-seal",
      "title": "小篆里的「南」",
      "phase": "字形",
      "description": "《说文》所收小篆形成更加规整的轮廓。",
      "visual": "character",
      "glyph": "south-seal",
      "evidence": "說文‧𣎵部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "south-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-south-clerical",
      "title": "隶书里的「南」",
      "phase": "字形",
      "description": "西汉纵横家书59的隶书实例如图。",
      "visual": "character",
      "glyph": "south-clerical",
      "evidence": "西漢 · 縱橫家書59 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "south-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「南」",
      "phase": "字义",
      "description": "南方的土地获得好收成。",
      "display": "南土受年",
      "visual": "text",
      "highlightChar": "南",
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
      "text": "南土受年",
      "citation": "《甲骨文合集》36975",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "南土受年"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 南",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8D%97",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》36975",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8D%97",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0470",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0470.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「南」，编号 0470；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 叔黽作南宮鼎 · 集成2342 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8D%97/jinwen",
      "note": "汉典字形资料 · 字形 32_EBE5；識印固定版本字体轮廓（bronze-6.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧𣎵部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8D%97/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_5357；識印固定版本字体轮廓（seal-3.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 縱橫家書59 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8D%97/lishu",
      "note": "汉典字形资料 · 字形 92_E9FB；識印固定版本字体轮廓（clerical-9.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "north",
  "title": "北",
  "pinyin": "běi",
  "shortGloss": "北方；古时有相背之义",
  "summary": "早期字形像两个背对背的人，是背的初文。后来用于北方；背字进一步表示身体后面的意思。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "北方；古时有相背之义",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "询问雨是否从北方来。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "其自北來雨",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "北",
    "běi"
  ],
  "parts": [
    "北"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0620",
    "oracle-0620",
    "西周中期 · 七年趞曹鼎 · 集成2783 · 由已核验字体轮廓导出",
    "bronze-33_E0B2",
    "說文‧北部 · 由已核验字体轮廓导出",
    "seal-27_5317",
    "西漢 · 縱橫家書67 · 由已核验字体轮廓导出",
    "clerical-93_E01A"
  ],
  "witnesses": [
    "north-oracle",
    "north-bronze",
    "north-seal",
    "north-clerical"
  ],
  "frames": [
    {
      "id": "glyph-north-oracle",
      "title": "甲骨文里的「北」",
      "phase": "构形",
      "description": "甲骨文左右人形彼此相背。",
      "visual": "character",
      "glyph": "north-oracle",
      "evidence": "档案归字摹本 · JGW 0620",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "north-oracle",
        "ratio": 0.7941176470588235,
        "boxes": [
          {
            "label": "背向左的人",
            "x": 10,
            "y": 9,
            "w": 36,
            "h": 82
          },
          {
            "label": "背向右的人",
            "x": 48,
            "y": 9,
            "w": 42,
            "h": 83
          }
        ]
      }
    },
    {
      "id": "glyph-north-bronze",
      "title": "金文里的「北」",
      "phase": "字形",
      "description": "七年趞曹鼎的北形仍有两个人相背的构形线索。",
      "visual": "character",
      "glyph": "north-bronze",
      "evidence": "西周中期 · 七年趞曹鼎 · 集成2783 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "north-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-north-seal",
      "title": "小篆里的「北」",
      "phase": "字形",
      "description": "小篆《说文》北部，两个人形的线条渐趋整齐。",
      "visual": "character",
      "glyph": "north-seal",
      "evidence": "說文‧北部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "north-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-north-clerical",
      "title": "隶书里的「北」",
      "phase": "字形",
      "description": "西汉纵横家书67中笔画趋于平直。",
      "visual": "character",
      "glyph": "north-clerical",
      "evidence": "西漢 · 縱橫家書67 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "north-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「北」",
      "phase": "字义",
      "description": "询问雨是否从北方来。",
      "display": "其自北來雨",
      "visual": "text",
      "highlightChar": "北",
      "evidence": "《甲骨文合集》12870甲",
      "citations": [
        {
          "label": "《甲骨文合集》12870甲",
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
      "text": "其自北來雨",
      "citation": "《甲骨文合集》12870甲",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "其自北來雨"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 北",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8C%97",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》12870甲",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8C%97",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0620",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0620.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「北」，编号 0620；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 七年趞曹鼎 · 集成2783 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8C%97/jinwen",
      "note": "汉典字形资料 · 字形 33_E0B2；識印固定版本字体轮廓（bronze-0.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧北部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8C%97/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_5317；識印固定版本字体轮廓（seal-0.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 縱橫家書67 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8C%97/lishu",
      "note": "汉典字形资料 · 字形 93_E01A；識印固定版本字体轮廓（clerical-0.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "receive",
  "title": "受",
  "pinyin": "shòu",
  "shortGloss": "接受；承受。古代也表示交付。",
  "summary": "甲金文从两个手形「又」与中间的「舟」，舟也兼有表音作用，表现由一手交付另一手。后来「授」分化为授予，「受」多表示接受。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "接受；承受。古代也表示交付。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "接过册命文书，佩带着走出。这里的受表示接受。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "受冊佩以出",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "受",
    "shòu"
  ],
  "parts": [
    "受"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "戩47.7 𠂤歷間 · 合33071",
    "oracle-42_E1CF",
    "西周晚期 · 善夫山鼎 · 集成2825",
    "bronze-31_F75E",
    "說文‧𠬪部",
    "seal-27_53D7",
    "東漢 · 史晨碑",
    "clerical-91_F621"
  ],
  "witnesses": [
    "receive-oracle",
    "receive-bronze",
    "receive-seal",
    "receive-clerical"
  ],
  "frames": [
    {
      "id": "glyph-receive-oracle",
      "title": "甲骨文里的「受」",
      "phase": "构形",
      "description": "合33071字例，两手分别由上、下靠近，中间可辨长形的舟。",
      "visual": "character",
      "glyph": "receive-oracle",
      "evidence": "戩47.7 𠂤歷間 · 合33071",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "receive-oracle",
        "ratio": 0.6906976744186046,
        "boxes": [
          {
            "label": "上方手形",
            "x": 23,
            "y": 2,
            "w": 40,
            "h": 39
          },
          {
            "label": "中间舟形",
            "x": 5,
            "y": 38,
            "w": 90,
            "h": 29
          },
          {
            "label": "下方手形",
            "x": 0,
            "y": 66,
            "w": 52,
            "h": 31
          }
        ]
      }
    },
    {
      "id": "glyph-receive-bronze",
      "title": "金文里的「受」",
      "phase": "字形",
      "description": "善夫山鼎集成2825的受字，保留交付关系；铭文有受冊佩以出。",
      "visual": "character",
      "glyph": "receive-bronze",
      "evidence": "西周晚期 · 善夫山鼎 · 集成2825",
      "sourceIds": [
        "form-and-meaning",
        "witness-1",
        "ancient-example"
      ],
      "compareWith": "receive-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-receive-seal",
      "title": "小篆里的「受」",
      "phase": "字形",
      "description": "《说文》释「受，相付也。从𠬪，舟省声」，两手之间的舟形已简化。",
      "visual": "character",
      "glyph": "receive-seal",
      "evidence": "說文‧𠬪部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "receive-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-receive-clerical",
      "title": "隶书里的「受」",
      "phase": "字形",
      "description": "东汉史晨碑实际字例，碑文中写「受任符守」，表示接受任命。",
      "visual": "character",
      "glyph": "receive-clerical",
      "evidence": "東漢 · 史晨碑",
      "sourceIds": [
        "form-and-meaning",
        "witness-3",
        "clerical-example"
      ],
      "compareWith": "receive-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「受」",
      "phase": "字义",
      "description": "接过册命文书，佩带着走出。这里的受表示接受。",
      "display": "受冊佩以出",
      "visual": "text",
      "highlightChar": "受",
      "evidence": "善夫山鼎，《殷周金文集成》2825",
      "citations": [
        {
          "label": "善夫山鼎，《殷周金文集成》2825",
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
      "text": "受冊佩以出",
      "citation": "善夫山鼎，《殷周金文集成》2825",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "受冊佩以出"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 受",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%97",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "善夫山鼎，《殷周金文集成》2825",
      "url": "https://www.cl.ntu.edu.tw/uploads/root/%E4%B8%AD%E5%9C%8B%E6%96%87%E5%AD%B8%E7%A0%94%E7%A9%B6/40-1.pdf#page=39",
      "note": "引文与释读。"
    },
    {
      "id": "clerical-example",
      "label": "中央研究院《汉代石刻集成》· 史晨碑",
      "url": "https://w9.ihp.sinica.edu.tw/wenwu/posts/291",
      "note": "原碑释文。"
    },
    {
      "id": "witness-0",
      "label": "戩47.7 𠂤歷間 · 合33071",
      "url": "https://www.zdic.net/hans/%E5%8F%97/jiaguwen",
      "note": "汉典字形资料 · 戩47.7 𠂤歷間 · 合33071 · 字形 42_E1CF；識印固定版本字体轮廓（oracle-8.woff2，slot 6）"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 善夫山鼎 · 集成2825",
      "url": "https://www.zdic.net/hans/%E5%8F%97/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 善夫山鼎 · 集成2825 · 字形 31_F75E；識印固定版本字体轮廓（bronze-8.woff2，slot 3）"
    },
    {
      "id": "witness-2",
      "label": "說文‧𠬪部",
      "url": "https://www.zdic.net/hans/%E5%8F%97/xiaozhuan",
      "note": "汉典字形资料 · 說文‧𠬪部 · 字形 27_53D7；識印固定版本字体轮廓（seal-4.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "東漢 · 史晨碑",
      "url": "https://www.zdic.net/hans/%E5%8F%97/lishu",
      "note": "汉典字形资料 · 東漢 · 史晨碑 · 字形 91_F621；識印固定版本字体轮廓（clerical-12.woff2，slot 2）"
    }
  ]
},
{
  "id": "sideBySide",
  "title": "比",
  "pinyin": "bǐ",
  "shortGloss": "并列；比较；亲近。",
  "summary": "甲金文取两个人同向并排的形象，表示并列、亲近。早期比与从构形相近，比的人形多向右，从的人形多向左。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "并列；比较；亲近。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "用你的队伍协助毛父。此处比表示辅佐。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "以乃𠂤(師)左比毛父",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "比",
    "bǐ"
  ],
  "parts": [
    "比"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "京都1822 · 合2450",
    "oracle-42_F609",
    "西周早期 · 比甗 · 集成913",
    "bronze-33_E0AB",
    "說文‧比部",
    "seal-27_6BD4",
    "西漢 · 老子甲36",
    "clerical-93_E00A"
  ],
  "witnesses": [
    "sideBySide-oracle",
    "sideBySide-bronze",
    "sideBySide-seal",
    "sideBySide-clerical"
  ],
  "frames": [
    {
      "id": "glyph-sideBySide-oracle",
      "title": "甲骨文里的「比」",
      "phase": "构形",
      "description": "合2450的两个并列人形，构形与从相近。",
      "visual": "character",
      "glyph": "sideBySide-oracle",
      "evidence": "京都1822 · 合2450",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "sideBySide-oracle",
        "ratio": 0.9449185415050426,
        "boxes": [
          {
            "label": "一个人形",
            "x": 0,
            "y": 4,
            "w": 48,
            "h": 94
          },
          {
            "label": "另一人形",
            "x": 50,
            "y": 4,
            "w": 48,
            "h": 94
          }
        ]
      }
    },
    {
      "id": "glyph-sideBySide-bronze",
      "title": "金文里的「比」",
      "phase": "字形",
      "description": "西周比甗上的比字，两个人形的并列关系仍可见。",
      "visual": "character",
      "glyph": "sideBySide-bronze",
      "evidence": "西周早期 · 比甗 · 集成913",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "sideBySide-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-sideBySide-seal",
      "title": "小篆里的「比」",
      "phase": "字形",
      "description": "《说文》小篆比，字书释密也。",
      "visual": "character",
      "glyph": "sideBySide-seal",
      "evidence": "說文‧比部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "sideBySide-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-sideBySide-clerical",
      "title": "隶书里的「比」",
      "phase": "字形",
      "description": "西汉老子甲36字例，比较前后两种写法的人形笔画变化。",
      "visual": "character",
      "glyph": "sideBySide-clerical",
      "evidence": "西漢 · 老子甲36",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "sideBySide-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「比」",
      "phase": "字义",
      "description": "用你的队伍协助毛父。此处比表示辅佐。",
      "display": "以乃𠂤(師)左比毛父",
      "visual": "text",
      "highlightChar": "比",
      "evidence": "班簋铭文",
      "citations": [
        {
          "label": "班簋铭文",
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
      "text": "以乃𠂤(師)左比毛父",
      "citation": "班簋铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "以乃𠂤(師)左比毛父"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 比",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%AF%94",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "班簋铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%AF%94",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "京都1822 · 合2450",
      "url": "https://www.zdic.net/hans/%E6%AF%94/jiaguwen",
      "note": "汉典字形资料 · 京都1822 · 合2450 · 字形 42_F609；識印固定版本字体轮廓（oracle-0.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 比甗 · 集成913",
      "url": "https://www.zdic.net/hans/%E6%AF%94/jinwen",
      "note": "汉典字形资料 · 西周早期 · 比甗 · 集成913 · 字形 33_E0AB；識印固定版本字体轮廓（bronze-0.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧比部",
      "url": "https://www.zdic.net/hans/%E6%AF%94/xiaozhuan",
      "note": "汉典字形资料 · 說文‧比部 · 字形 27_6BD4；識印固定版本字体轮廓（seal-0.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲36",
      "url": "https://www.zdic.net/hans/%E6%AF%94/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲36 · 字形 93_E00A；識印固定版本字体轮廓（clerical-0.woff2，slot 0）"
    }
  ]
},
{
  "id": "tiptoe",
  "title": "企",
  "pinyin": "qǐ",
  "shortGloss": "踮脚而立；企望。",
  "summary": "古文字在人形下面突出足部，表现人抬起脚跟、用脚尖站立。由踮脚远望引申为盼望。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "踮脚而立；企望。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "日夜翘首盼望归来；企表示踮起脚尖而望。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "日夜企而望歸",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "企",
    "qǐ"
  ],
  "parts": [
    "企"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "前5.27.6 賓組 · 合9480",
    "oracle-42_F48F",
    "商代晚期 · 癸企爵 · 集成8060",
    "bronze-34_ECD1",
    "說文‧人部",
    "seal-27_4F01",
    "東漢 · 魯峻碑",
    "clerical-92_F585"
  ],
  "witnesses": [
    "tiptoe-oracle",
    "tiptoe-bronze",
    "tiptoe-seal",
    "tiptoe-clerical"
  ],
  "frames": [
    {
      "id": "glyph-tiptoe-oracle",
      "title": "甲骨文里的「企」",
      "phase": "构形",
      "description": "合9480甲骨字形，人形下方的足部是辨识线索。",
      "visual": "character",
      "glyph": "tiptoe-oracle",
      "evidence": "前5.27.6 賓組 · 合9480",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "tiptoe-oracle",
        "ratio": 0.4665889212827989,
        "boxes": [
          {
            "label": "人形",
            "x": 25,
            "y": 0,
            "w": 67,
            "h": 71
          },
          {
            "label": "足形",
            "x": 0,
            "y": 62,
            "w": 99,
            "h": 37
          }
        ]
      }
    },
    {
      "id": "glyph-tiptoe-bronze",
      "title": "金文里的「企」",
      "phase": "字形",
      "description": "商代晚期癸企爵字例，显示足形逐渐与人形分离的特点。",
      "visual": "character",
      "glyph": "tiptoe-bronze",
      "evidence": "商代晚期 · 癸企爵 · 集成8060",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "tiptoe-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-tiptoe-seal",
      "title": "小篆里的「企」",
      "phase": "字形",
      "description": "《说文》小篆企，释举踵也。",
      "visual": "character",
      "glyph": "tiptoe-seal",
      "evidence": "說文‧人部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "tiptoe-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-tiptoe-clerical",
      "title": "隶书里的「企」",
      "phase": "字形",
      "description": "东汉鲁峻碑字例，足部已经写成隶书笔画。",
      "visual": "character",
      "glyph": "tiptoe-clerical",
      "evidence": "東漢 · 魯峻碑",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "tiptoe-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「企」",
      "phase": "字义",
      "description": "日夜翘首盼望归来；企表示踮起脚尖而望。",
      "display": "日夜企而望歸",
      "visual": "text",
      "highlightChar": "企",
      "evidence": "《汉书·高帝纪上》",
      "citations": [
        {
          "label": "《汉书·高帝纪上》",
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
      "text": "日夜企而望歸",
      "citation": "《汉书·高帝纪上》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "日夜企而望歸"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 企",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BC%81",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《汉书·高帝纪上》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BC%81",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "前5.27.6 賓組 · 合9480",
      "url": "https://www.zdic.net/hans/%E4%BC%81/jiaguwen",
      "note": "汉典字形资料 · 前5.27.6 賓組 · 合9480 · 字形 42_F48F；識印固定版本字体轮廓（oracle-6.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 癸企爵 · 集成8060",
      "url": "https://www.zdic.net/hans/%E4%BC%81/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 癸企爵 · 集成8060 · 字形 34_ECD1；識印固定版本字体轮廓（bronze-7.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧人部",
      "url": "https://www.zdic.net/hans/%E4%BC%81/xiaozhuan",
      "note": "汉典字形资料 · 說文‧人部 · 字形 27_4F01；識印固定版本字体轮廓（seal-3.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "東漢 · 魯峻碑",
      "url": "https://www.zdic.net/hans/%E4%BC%81/lishu",
      "note": "汉典字形资料 · 東漢 · 魯峻碑 · 字形 92_F585；識印固定版本字体轮廓（clerical-10.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "fishing-net",
  "title": "渔",
  "pinyin": "yú",
  "shortGloss": "捕捞鱼虾；从事捕鱼。",
  "summary": "早期漁的写法多样，有鱼、水、双手或网等构件，表达捕鱼；后来常写成从水、鱼。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "捕捞鱼虾；从事捕鱼。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "在大池中捕鱼。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "漁于大池",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "渔",
    "漁",
    "yú"
  ],
  "parts": [
    "漁"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0841",
    "oracle-0841",
    "西周中期 · 遹簋 · 集成4207 · 由已核验字体轮廓导出",
    "bronze-33_EDF3",
    "說文‧鱻部 · 由已核验字体轮廓导出",
    "seal-27_E9D0",
    "西漢 · 老子甲後429 · 由已核验字体轮廓导出",
    "clerical-93_F325"
  ],
  "witnesses": [
    "fishing-net-oracle",
    "fishing-net-bronze",
    "fishing-net-seal",
    "fishing-net-clerical"
  ],
  "frames": [
    {
      "id": "glyph-fishing-net-oracle",
      "title": "甲骨文里的「漁」",
      "phase": "构形",
      "description": "这件摹本有相邻的鱼状形体；其他甲骨异体还有手与网。",
      "visual": "character",
      "glyph": "fishing-net-oracle",
      "evidence": "档案归字摹本 · JGW 0841",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "fishing-net-oracle",
        "ratio": 0.8125,
        "boxes": [
          {
            "label": "左侧鱼形",
            "x": 12,
            "y": 12,
            "w": 40,
            "h": 60
          },
          {
            "label": "右侧形体",
            "x": 52,
            "y": 9,
            "w": 38,
            "h": 82
          }
        ]
      }
    },
    {
      "id": "glyph-fishing-net-bronze",
      "title": "金文里的「漁」",
      "phase": "字形",
      "description": "遹簋的漁字可见水、鱼及双手形的组合。",
      "visual": "character",
      "glyph": "fishing-net-bronze",
      "evidence": "西周中期 · 遹簋 · 集成4207 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "fishing-net-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-fishing-net-seal",
      "title": "小篆里的「漁」",
      "phase": "字形",
      "description": "《说文》所录篆文漁从鱼、水。",
      "visual": "character",
      "glyph": "fishing-net-seal",
      "evidence": "說文‧鱻部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "fishing-net-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-fishing-net-clerical",
      "title": "隶书里的「漁」",
      "phase": "字形",
      "description": "马王堆帛书的字形转为较平直的隶书笔势。",
      "visual": "character",
      "glyph": "fishing-net-clerical",
      "evidence": "西漢 · 老子甲後429 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "fishing-net-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「漁」",
      "phase": "字义",
      "description": "在大池中捕鱼。",
      "display": "漁于大池",
      "visual": "text",
      "highlightChar": "漁",
      "evidence": "遹簋（《集成》4207）",
      "citations": [
        {
          "label": "遹簋（《集成》4207）",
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
      "text": "漁于大池",
      "citation": "遹簋（《集成》4207）",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "漁于大池"
    }
  ],
  "relations": [
    {
      "label": "漁",
      "type": "繁体",
      "note": "繁体写作「漁」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 漁",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%BC%81",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "遹簋（《集成》4207）",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%BC%81",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0841",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0841.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「漁」，编号 0841；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 遹簋 · 集成4207 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%BC%81/jinwen",
      "note": "汉典字形资料 · 西周中期 · 遹簋 · 集成4207 · 字形 33_EDF3；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-28.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧鱻部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%BC%81/xiaozhuan",
      "note": "汉典字形资料 · 說文‧鱻部 · 字形 27_E9D0；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-23.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後429 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%BC%81/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後429 · 字形 93_F325；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-37.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "discard",
  "title": "弃",
  "pinyin": "qì",
  "shortGloss": "丢弃；放弃。",
  "summary": "早期棄的构形常被解释为双手用簸箕弃婴，后来泛指丢弃。开场演示倒去旧物这一通用字义。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "丢弃；放弃。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里以「早弃群臣」委婉表示先王早逝。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "早棄群臣",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "弃",
    "棄",
    "qì"
  ],
  "parts": [
    "棄"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0300",
    "oracle-0300",
    "西周晚期 · 散氏盤 · 集成10176 · 由已核验字体轮廓导出",
    "bronze-31_F6B0",
    "說文‧𠦒部 · 由已核验字体轮廓导出",
    "seal-27_68C4",
    "西漢 · 縱橫家書39 · 由已核验字体轮廓导出",
    "clerical-91_F5BA"
  ],
  "witnesses": [
    "discard-oracle",
    "discard-bronze",
    "discard-seal",
    "discard-clerical"
  ],
  "frames": [
    {
      "id": "glyph-discard-oracle",
      "title": "甲骨文里的「棄」",
      "phase": "构形",
      "description": "上部是倒子形，下方有簸箕和双手形。",
      "visual": "character",
      "glyph": "discard-oracle",
      "evidence": "档案归字摹本 · JGW 0300",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "discard-oracle",
        "ratio": 0.7027027027027027,
        "boxes": [
          {
            "label": "上方倒子形",
            "x": 31,
            "y": 8,
            "w": 43,
            "h": 35
          },
          {
            "label": "下部簸箕形",
            "x": 27,
            "y": 43,
            "w": 54,
            "h": 35
          },
          {
            "label": "双手形",
            "x": 12,
            "y": 65,
            "w": 76,
            "h": 28
          }
        ]
      }
    },
    {
      "id": "glyph-discard-bronze",
      "title": "金文里的「棄」",
      "phase": "字形",
      "description": "西周晚期金文仍有倒子、簸箕状构件与手形。",
      "visual": "character",
      "glyph": "discard-bronze",
      "evidence": "西周晚期 · 散氏盤 · 集成10176 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "discard-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-discard-seal",
      "title": "小篆里的「棄」",
      "phase": "字形",
      "description": "《说文》以棄为捐弃，记录了早期的相关构形。",
      "visual": "character",
      "glyph": "discard-seal",
      "evidence": "說文‧𠦒部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "discard-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-discard-clerical",
      "title": "隶书里的「棄」",
      "phase": "字形",
      "description": "西汉帛书中的棄字使用隶书笔画。",
      "visual": "character",
      "glyph": "discard-clerical",
      "evidence": "西漢 · 縱橫家書39 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "discard-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「棄」",
      "phase": "字义",
      "description": "这里以「早弃群臣」委婉表示先王早逝。",
      "display": "早棄群臣",
      "visual": "text",
      "highlightChar": "棄",
      "evidence": "中山王鼎",
      "citations": [
        {
          "label": "中山王鼎",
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
      "text": "早棄群臣",
      "citation": "中山王鼎",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "早棄群臣"
    }
  ],
  "relations": [
    {
      "label": "棄",
      "type": "繁体",
      "note": "繁体写作「棄」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 棄",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A3%84",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "中山王鼎",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A3%84",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0300",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0300.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「棄」，编号 0300；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 散氏盤 · 集成10176 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%A3%84/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 散氏盤 · 集成10176 · 字形 31_F6B0；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-27.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧𠦒部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%A3%84/xiaozhuan",
      "note": "汉典字形资料 · 說文‧𠦒部 · 字形 27_68C4；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-21.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 縱橫家書39 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%A3%84/lishu",
      "note": "汉典字形资料 · 西漢 · 縱橫家書39 · 字形 91_F5BA；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-35.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "fodder",
  "title": "刍",
  "pinyin": "chú",
  "shortGloss": "割草；喂养牲畜的草料。",
  "summary": "芻字早期由手形和草木形组合，可解释为用手割取或折取草；后用作草料。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "割草；喂养牲畜的草料。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "公家的草料半石。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "公芻半石",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "刍",
    "芻",
    "chú"
  ],
  "parts": [
    "芻"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0046",
    "oracle-0046",
    "西周晚期 · 散氏盤 · 集成10176 · 由已核验字体轮廓导出",
    "bronze-31_E31E",
    "說文‧艸部 · 由已核验字体轮廓导出",
    "seal-27_82BB",
    "西漢 · 老子甲101 · 由已核验字体轮廓导出",
    "clerical-91_E48B"
  ],
  "witnesses": [
    "fodder-oracle",
    "fodder-bronze",
    "fodder-seal",
    "fodder-clerical"
  ],
  "frames": [
    {
      "id": "glyph-fodder-oracle",
      "title": "甲骨文里的「芻」",
      "phase": "构形",
      "description": "早期构形有草木状线条与手形相接。",
      "visual": "character",
      "glyph": "fodder-oracle",
      "evidence": "档案归字摹本 · JGW 0046",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "fodder-oracle",
        "ratio": 0.55,
        "boxes": [
          {
            "label": "左侧草木形",
            "x": 16,
            "y": 8,
            "w": 44,
            "h": 64
          },
          {
            "label": "右侧手形",
            "x": 35,
            "y": 21,
            "w": 50,
            "h": 70
          }
        ]
      }
    },
    {
      "id": "glyph-fodder-bronze",
      "title": "金文里的「芻」",
      "phase": "字形",
      "description": "西周晚期金文延续了割草相关结构。",
      "visual": "character",
      "glyph": "fodder-bronze",
      "evidence": "西周晚期 · 散氏盤 · 集成10176 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "fodder-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-fodder-seal",
      "title": "小篆里的「芻」",
      "phase": "字形",
      "description": "《说文》以芻为割草，并释作束草形。",
      "visual": "character",
      "glyph": "fodder-seal",
      "evidence": "說文‧艸部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "fodder-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-fodder-clerical",
      "title": "隶书里的「芻」",
      "phase": "字形",
      "description": "西汉帛书的笔画已具隶书形态。",
      "visual": "character",
      "glyph": "fodder-clerical",
      "evidence": "西漢 · 老子甲101 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "fodder-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「芻」",
      "phase": "字义",
      "description": "公家的草料半石。",
      "display": "公芻半石",
      "visual": "text",
      "highlightChar": "芻",
      "evidence": "公芻權",
      "citations": [
        {
          "label": "公芻權",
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
      "text": "公芻半石",
      "citation": "公芻權",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "公芻半石"
    }
  ],
  "relations": [
    {
      "label": "芻",
      "type": "繁体",
      "note": "繁体写作「芻」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 芻",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%8A%BB",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "公芻權",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%8A%BB",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0046",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0046.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「芻」，编号 0046；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 散氏盤 · 集成10176 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%8A%BB/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 散氏盤 · 集成10176 · 字形 31_E31E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-32.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧艸部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%8A%BB/xiaozhuan",
      "note": "汉典字形资料 · 說文‧艸部 · 字形 27_82BB；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-27.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲101 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%8A%BB/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲101 · 字形 91_E48B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-44.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "pear-tree",
  "title": "杜",
  "pinyin": "dù",
  "shortGloss": "杜梨，即甘棠；也用于地名、姓氏。",
  "summary": "甲金文杜字木为意符、土为声符；古字书将它释为甘棠，即杜梨。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "杜梨，即甘棠；也用于地名、姓氏。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "把唐地的民众迁到杜地。杜在这里是地名。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "遷其民于杜",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "杜",
    "dù"
  ],
  "parts": [
    "杜"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0430",
    "oracle-0430",
    "西周中期 · 倗生簋 · 集成4263 · 由已核验字体轮廓导出",
    "bronze-32_E937",
    "說文‧木部 · 由已核验字体轮廓导出",
    "seal-27_675C",
    "西漢 · 杜陽鼎 · 由已核验字体轮廓导出",
    "clerical-92_E6BA"
  ],
  "witnesses": [
    "pear-tree-oracle",
    "pear-tree-bronze",
    "pear-tree-seal",
    "pear-tree-clerical"
  ],
  "frames": [
    {
      "id": "glyph-pear-tree-oracle",
      "title": "甲骨文里的「杜」",
      "phase": "构形",
      "description": "此件甲骨摹本的土形在木形左边。",
      "visual": "character",
      "glyph": "pear-tree-oracle",
      "evidence": "档案归字摹本 · JGW 0430",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "pear-tree-oracle",
        "ratio": 0.7941176470588235,
        "boxes": [
          {
            "label": "左侧土形",
            "x": 13,
            "y": 20,
            "w": 40,
            "h": 43
          },
          {
            "label": "右侧木形",
            "x": 43,
            "y": 10,
            "w": 45,
            "h": 82
          }
        ]
      }
    },
    {
      "id": "glyph-pear-tree-bronze",
      "title": "金文里的「杜」",
      "phase": "字形",
      "description": "西周中期金文有木与土的组合。",
      "visual": "character",
      "glyph": "pear-tree-bronze",
      "evidence": "西周中期 · 倗生簋 · 集成4263 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "pear-tree-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-pear-tree-seal",
      "title": "小篆里的「杜」",
      "phase": "字形",
      "description": "小篆以木表义、土表声。",
      "visual": "character",
      "glyph": "pear-tree-seal",
      "evidence": "說文‧木部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "pear-tree-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-pear-tree-clerical",
      "title": "隶书里的「杜」",
      "phase": "字形",
      "description": "西汉隶书的木和土趋于规范化。",
      "visual": "character",
      "glyph": "pear-tree-clerical",
      "evidence": "西漢 · 杜陽鼎 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "pear-tree-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「杜」",
      "phase": "字义",
      "description": "把唐地的民众迁到杜地。杜在这里是地名。",
      "display": "遷其民于杜",
      "visual": "text",
      "highlightChar": "杜",
      "evidence": "《竹书纪年》卷下",
      "citations": [
        {
          "label": "《竹书纪年》卷下",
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
      "text": "遷其民于杜",
      "citation": "《竹书纪年》卷下",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "遷其民于杜"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 杜",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9D%9C",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《竹书纪年》卷下",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9D%9C",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0430",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0430.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「杜」，编号 0430；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 倗生簋 · 集成4263 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%9C/jinwen",
      "note": "汉典字形资料 · 西周中期 · 倗生簋 · 集成4263 · 字形 32_E937；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧木部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%9C/xiaozhuan",
      "note": "汉典字形资料 · 說文‧木部 · 字形 27_675C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 杜陽鼎 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%9C/lishu",
      "note": "汉典字形资料 · 西漢 · 杜陽鼎 · 字形 92_E6BA；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-2.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "wolfberry",
  "title": "杞",
  "pinyin": "qǐ",
  "shortGloss": "枸杞；古代国名。",
  "summary": "杞字以木表义、己表声，古字书所释为枸杞；甲骨、金文又用于地名或国名。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "枸杞；古代国名。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "鸟停在茂密的枸杞丛中。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "集于苞杞",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "杞",
    "qǐ"
  ],
  "parts": [
    "杞"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0432",
    "oracle-0432",
    "商代晚期 · 亞酉凶兇杞婦卣 · 集成5097 · 由已核验字体轮廓导出",
    "bronze-32_E946",
    "說文‧木部 · 由已核验字体轮廓导出",
    "seal-27_675E",
    "漢印徵 · 由已核验字体轮廓导出",
    "clerical-92_E71F"
  ],
  "witnesses": [
    "wolfberry-oracle",
    "wolfberry-bronze",
    "wolfberry-seal",
    "wolfberry-clerical"
  ],
  "frames": [
    {
      "id": "glyph-wolfberry-oracle",
      "title": "甲骨文里的「杞」",
      "phase": "构形",
      "description": "木形在上、己形在下。",
      "visual": "character",
      "glyph": "wolfberry-oracle",
      "evidence": "档案归字摹本 · JGW 0432",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "wolfberry-oracle",
        "ratio": 0.5882352941176471,
        "boxes": [
          {
            "label": "上部木形",
            "x": 20,
            "y": 9,
            "w": 66,
            "h": 56
          },
          {
            "label": "下部己形",
            "x": 21,
            "y": 65,
            "w": 63,
            "h": 26
          }
        ]
      }
    },
    {
      "id": "glyph-wolfberry-bronze",
      "title": "金文里的「杞」",
      "phase": "字形",
      "description": "金文有将木、己调整为左右布局的写法。",
      "visual": "character",
      "glyph": "wolfberry-bronze",
      "evidence": "商代晚期 · 亞酉凶兇杞婦卣 · 集成5097 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "wolfberry-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-wolfberry-seal",
      "title": "小篆里的「杞」",
      "phase": "字形",
      "description": "《说文》杞为枸杞，小篆从木、己声。",
      "visual": "character",
      "glyph": "wolfberry-seal",
      "evidence": "說文‧木部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "wolfberry-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-wolfberry-clerical",
      "title": "隶书里的「杞」",
      "phase": "字形",
      "description": "隶书形体笔画趋于平直。",
      "visual": "character",
      "glyph": "wolfberry-clerical",
      "evidence": "漢印徵 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "wolfberry-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「杞」",
      "phase": "字义",
      "description": "鸟停在茂密的枸杞丛中。",
      "display": "集于苞杞",
      "visual": "text",
      "highlightChar": "杞",
      "evidence": "《诗经·小雅·四牡》",
      "citations": [
        {
          "label": "《诗经·小雅·四牡》",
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
      "text": "集于苞杞",
      "citation": "《诗经·小雅·四牡》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "集于苞杞"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 杞",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9D%9E",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·小雅·四牡》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%9D%9E",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0432",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0432.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「杞」，编号 0432；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 亞酉凶兇杞婦卣 · 集成5097 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%9E/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 亞酉凶兇杞婦卣 · 集成5097 · 字形 32_E946；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-16.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧木部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%9E/xiaozhuan",
      "note": "汉典字形资料 · 說文‧木部 · 字形 27_675E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-9.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "漢印徵 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%9D%9E/lishu",
      "note": "汉典字形资料 · 漢印徵 · 字形 92_E71F；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-23.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push({
  "id": "fine-silk",
  "title": "糸",
  "pinyin": "mì",
  "shortGloss": "细丝；许多与丝线有关的字的部件。",
  "summary": "早期糸字像一束细丝，束的两端露出线头；后来常作为丝线相关字的部件。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "细丝；许多与丝线有关的字的部件。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "糸在这件铭文中是族名。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "糸父壬",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "糸",
    "mì"
  ],
  "parts": [
    "糸"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0941",
    "西周早期 · 系父壬爵 · 集成8665 · 由已核验字体轮廓导出",
    "說文‧糸部 · 由已核验字体轮廓导出",
    "西漢 · 居延簡甲270 · 由已核验字体轮廓导出",
    "系父壬爵 · 集成8665"
  ],
  "witnesses": [
    "fine-silk-oracle",
    "fine-silk-bronze",
    "fine-silk-seal",
    "fine-silk-clerical"
  ],
  "frames": [
    {
      "id": "glyph-fine-silk-oracle",
      "title": "甲骨文里的「糸」",
      "phase": "构形",
      "description": "甲骨文摹本里，中间的线条聚成两段束状，两端各有散开的线头。",
      "glyph": "fine-silk-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0941",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "fine-silk-oracle",
        "ratio": 2.25,
        "boxes": [
          {
            "label": "中部束丝",
            "x": 21,
            "y": 22,
            "w": 54,
            "h": 50
          },
          {
            "label": "线头",
            "x": 17,
            "y": 6,
            "w": 65,
            "h": 21
          }
        ]
      }
    },
    {
      "id": "glyph-fine-silk-bronze",
      "title": "金文里的「糸」",
      "phase": "字形",
      "description": "金文所见的糸仍保留束丝的构形。",
      "glyph": "fine-silk-bronze",
      "visual": "character",
      "evidence": "西周早期 · 系父壬爵 · 集成8665 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "fine-silk-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-fine-silk-seal",
      "title": "小篆里的「糸」",
      "phase": "字形",
      "description": "《说文》糸部小篆，线条匀称连贯。",
      "glyph": "fine-silk-seal",
      "visual": "character",
      "evidence": "說文‧糸部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "fine-silk-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-fine-silk-clerical",
      "title": "隶书里的「糸」",
      "phase": "字形",
      "description": "西汉简牍中的糸，线条渐趋平直。",
      "glyph": "fine-silk-clerical",
      "visual": "character",
      "evidence": "西漢 · 居延簡甲270 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "fine-silk-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「糸」",
      "phase": "字义",
      "description": "糸在这件铭文中是族名。",
      "display": "糸父壬",
      "visual": "text",
      "highlightChar": "糸",
      "evidence": "系父壬爵 · 集成8665",
      "citations": [
        {
          "label": "系父壬爵 · 集成8665",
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
      "text": "糸父壬",
      "citation": "系父壬爵 · 集成8665",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "糸父壬"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 糸",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%B3%B8",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "系父壬爵 · 集成8665",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%B3%B8",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0941",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0941.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「糸」，编号 0941；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 系父壬爵 · 集成8665 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B3%B8/jinwen",
      "note": "汉典字形资料 · 西周早期 · 系父壬爵 · 集成8665 · 字形 33_F693；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-17.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧糸部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B3%B8/xiaozhuan",
      "note": "汉典字形资料 · 說文‧糸部 · 字形 27_7CF8；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-11.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 居延簡甲270 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B3%B8/lishu",
      "note": "汉典字形资料 · 西漢 · 居延簡甲270 · 字形 94_E195；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-25.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "silk",
  "title": "丝",
  "pinyin": "sī",
  "shortGloss": "蚕吐出的细丝；也泛指纤细的线。",
  "summary": "甲金文的絲由两个糸形并列组成，表现两束细丝，本义是丝线。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "蚕吐出的细丝；也泛指纤细的线。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的絲指蚕丝，束丝是成束的丝线。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "用匹馬束絲",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "丝",
    "絲",
    "sī"
  ],
  "parts": [
    "絲"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0953",
    "西周早期 · 商尊 · 集成5997 · 由已核验字体轮廓导出",
    "說文‧絲部 · 由已核验字体轮廓导出",
    "西漢 · 相馬經20下 · 由已核验字体轮廓导出",
    "曶鼎"
  ],
  "witnesses": [
    "silk-oracle",
    "silk-bronze",
    "silk-seal",
    "silk-clerical"
  ],
  "frames": [
    {
      "id": "glyph-silk-oracle",
      "title": "甲骨文里的「絲」",
      "phase": "构形",
      "description": "这一甲骨文摹本中，左右两束交错的线形并列。",
      "glyph": "silk-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0953",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "silk-oracle",
        "ratio": 1.5909090909090908,
        "boxes": [
          {
            "label": "左束丝",
            "x": 10,
            "y": 9,
            "w": 42,
            "h": 83
          },
          {
            "label": "右束丝",
            "x": 53,
            "y": 7,
            "w": 40,
            "h": 82
          }
        ]
      }
    },
    {
      "id": "glyph-silk-bronze",
      "title": "金文里的「絲」",
      "phase": "字形",
      "description": "商尊上的金文字例也表现并列丝束。",
      "glyph": "silk-bronze",
      "visual": "character",
      "evidence": "西周早期 · 商尊 · 集成5997 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "silk-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-silk-seal",
      "title": "小篆里的「絲」",
      "phase": "字形",
      "description": "《说文》丝部小篆，从二糸，笔画变得规整。",
      "glyph": "silk-seal",
      "visual": "character",
      "evidence": "說文‧絲部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "silk-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-silk-clerical",
      "title": "隶书里的「絲」",
      "phase": "字形",
      "description": "西汉隶书中的絲仍保留左右并列的结构。",
      "glyph": "silk-clerical",
      "visual": "character",
      "evidence": "西漢 · 相馬經20下 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "silk-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「絲」",
      "phase": "字义",
      "description": "这里的絲指蚕丝，束丝是成束的丝线。",
      "display": "用匹馬束絲",
      "visual": "text",
      "highlightChar": "絲",
      "evidence": "曶鼎",
      "citations": [
        {
          "label": "曶鼎",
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
      "text": "用匹馬束絲",
      "citation": "曶鼎",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "用匹馬束絲"
    }
  ],
  "relations": [
    {
      "label": "絲",
      "type": "繁体",
      "note": "繁体写作「絲」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 絲",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%B5%B2",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "曶鼎",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%B5%B2",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0953",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0953.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「絲」，编号 0953；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 商尊 · 集成5997 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B5%B2/jinwen",
      "note": "汉典字形资料 · 西周早期 · 商尊 · 集成5997 · 字形 33_F7BD；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-31.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧絲部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B5%B2/xiaozhuan",
      "note": "汉典字形资料 · 說文‧絲部 · 字形 27_7D72；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-26.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 相馬經20下 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B5%B2/lishu",
      "note": "汉典字形资料 · 西漢 · 相馬經20下 · 字形 94_E3AF；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-41.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "strength",
  "title": "力",
  "pinyin": "lì",
  "shortGloss": "力气；力量；能力。",
  "summary": "力的早期字形常释作古代发土农具；使用农具耕地需要力气，后来用来表示力量与功劳。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "力气；力量；能力。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的力表示功劳、功绩。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "嘉其力",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "力",
    "lì"
  ],
  "parts": [
    "力"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0986",
    "戰國早期 · 𠫑羌鐘 · 集成161 · 由已核验字体轮廓导出",
    "說文‧力部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲161 · 由已核验字体轮廓导出",
    "中山王鼎"
  ],
  "witnesses": [
    "strength-oracle",
    "strength-bronze",
    "strength-seal",
    "strength-clerical"
  ],
  "frames": [
    {
      "id": "glyph-strength-oracle",
      "title": "甲骨文里的「力」",
      "phase": "构形",
      "description": "早期摹本折曲的线形，有学者解释为发土农具的柄和刃。",
      "glyph": "strength-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0986",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "strength-oracle",
        "ratio": 2.357142857142857,
        "boxes": [
          {
            "label": "农具形",
            "x": 16,
            "y": 6,
            "w": 70,
            "h": 87
          }
        ]
      }
    },
    {
      "id": "glyph-strength-bronze",
      "title": "金文里的「力」",
      "phase": "字形",
      "description": "战国早期钟铭中的力字是后来的书体实例。",
      "glyph": "strength-bronze",
      "visual": "character",
      "evidence": "戰國早期 · 𠫑羌鐘 · 集成161 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "strength-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-strength-seal",
      "title": "小篆里的「力」",
      "phase": "字形",
      "description": "《说文》力部小篆，折曲的字形更规整。",
      "glyph": "strength-seal",
      "visual": "character",
      "evidence": "說文‧力部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "strength-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-strength-clerical",
      "title": "隶书里的「力」",
      "phase": "字形",
      "description": "西汉隶书中的力呈现较平直的笔画。",
      "glyph": "strength-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲161 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "strength-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「力」",
      "phase": "字义",
      "description": "这里的力表示功劳、功绩。",
      "display": "嘉其力",
      "visual": "text",
      "highlightChar": "力",
      "evidence": "中山王鼎",
      "citations": [
        {
          "label": "中山王鼎",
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
      "text": "嘉其力",
      "citation": "中山王鼎",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "嘉其力"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 力",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8A%9B",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "中山王鼎",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8A%9B",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0986",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0986.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「力」，编号 0986；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "戰國早期 · 𠫑羌鐘 · 集成161 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8A%9B/jinwen",
      "note": "汉典字形资料 · 戰國早期 · 𠫑羌鐘 · 集成161 · 字形 34_E189；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-5.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧力部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8A%9B/xiaozhuan",
      "note": "汉典字形资料 · 說文‧力部 · 字形 27_529B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-2.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲161 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8A%9B/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲161 · 字形 94_E6C2；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-7.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "divination",
  "title": "贞",
  "pinyin": "zhēn",
  "shortGloss": "古时指贞卜；后也指坚守正道。",
  "summary": "早期贞字借鼎字表示貞卜，后来加象卜兆的卜形。鼎形的简化与贝形接近，逐渐成为貞的写法。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古时指贞卜；后也指坚守正道。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的貞是卜辞语词，另有校验、试验之释。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "貞，戊有石",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "贞",
    "貞",
    "zhēn"
  ],
  "parts": [
    "貞"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0251",
    "西周晚期 · 散氏盤 · 集成10176 · 由已核验字体轮廓导出",
    "說文‧卜部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲126 · 由已核验字体轮廓导出",
    "《甲骨文合集》7695正"
  ],
  "witnesses": [
    "divination-oracle",
    "divination-bronze",
    "divination-seal",
    "divination-clerical"
  ],
  "frames": [
    {
      "id": "glyph-divination-oracle",
      "title": "甲骨文里的「貞」",
      "phase": "构形",
      "description": "这件归字摹本的下方有器形，上方有近卜兆的折线。",
      "glyph": "divination-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0251",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "divination-oracle",
        "ratio": 1.75,
        "boxes": [
          {
            "label": "卜形",
            "x": 26,
            "y": 6,
            "w": 44,
            "h": 32
          },
          {
            "label": "器形",
            "x": 14,
            "y": 30,
            "w": 73,
            "h": 62
          }
        ]
      }
    },
    {
      "id": "glyph-divination-bronze",
      "title": "金文里的「貞」",
      "phase": "字形",
      "description": "西周晚期散氏盘上的貞字是金文实例。",
      "glyph": "divination-bronze",
      "visual": "character",
      "evidence": "西周晚期 · 散氏盤 · 集成10176 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "divination-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-divination-seal",
      "title": "小篆里的「貞」",
      "phase": "字形",
      "description": "《说文》卜部小篆，貞的器形部分已接近贝形。",
      "glyph": "divination-seal",
      "visual": "character",
      "evidence": "說文‧卜部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "divination-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-divination-clerical",
      "title": "隶书里的「貞」",
      "phase": "字形",
      "description": "西汉帛书所见隶书实例仍保留上下结构。",
      "glyph": "divination-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲126 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "divination-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「貞」",
      "phase": "字义",
      "description": "这里的貞是卜辞语词，另有校验、试验之释。",
      "display": "貞，戊有石",
      "visual": "text",
      "highlightChar": "貞",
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
  "relations": [
    {
      "label": "貞",
      "type": "繁体",
      "note": "繁体写作「貞」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 貞",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B2%9E",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》7695正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9F%B3",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0251",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0251.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「貞」，编号 0251；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周晚期 · 散氏盤 · 集成10176 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B2%9E/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 散氏盤 · 集成10176 · 字形 31_F2B7；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-34.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧卜部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B2%9E/xiaozhuan",
      "note": "汉典字形资料 · 說文‧卜部 · 字形 27_8C9E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-30.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲126 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B2%9E/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲126 · 字形 91_F32C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-47.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "show",
  "title": "示",
  "pinyin": "shì",
  "shortGloss": "显示、使人知晓；早期也是神事相关字。",
  "summary": "示的早期构形解释不一，一说像祭祀时的神主牌位或木石之表。后来用于显示、示意等义。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "显示、使人知晓；早期也是神事相关字。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的示是显示、使人看见的意思。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "邦利器不可以示人",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "示",
    "shì"
  ],
  "parts": [
    "示"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0009",
    "商代晚期 · 示卣 · 集成4797 · 由已核验字体轮廓导出",
    "說文‧示部 · 由已核验字体轮廓导出",
    "西漢 · 孫臏4 · 由已核验字体轮廓导出",
    "马王堆帛书《老子》乙本"
  ],
  "witnesses": [
    "show-oracle",
    "show-bronze",
    "show-seal",
    "show-clerical"
  ],
  "frames": [
    {
      "id": "glyph-show-oracle",
      "title": "甲骨文里的「示」",
      "phase": "构形",
      "description": "此甲骨文摹本呈上方横画与下垂竖画。一种解释是神主牌位之形。",
      "glyph": "show-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0009",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "show-oracle",
        "ratio": 1.3703703703703705,
        "boxes": [
          {
            "label": "上方横画",
            "x": 10,
            "y": 5,
            "w": 79,
            "h": 27
          },
          {
            "label": "竖形",
            "x": 42,
            "y": 28,
            "w": 20,
            "h": 66
          }
        ]
      }
    },
    {
      "id": "glyph-show-bronze",
      "title": "金文里的「示」",
      "phase": "字形",
      "description": "商代晚期示卣的金文见证该字在青铜器铭文中的书写。",
      "glyph": "show-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 示卣 · 集成4797 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "show-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-show-seal",
      "title": "小篆里的「示」",
      "phase": "字形",
      "description": "《说文》示部小篆，竖画和分开的下部笔画较规整。",
      "glyph": "show-seal",
      "visual": "character",
      "evidence": "說文‧示部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "show-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-show-clerical",
      "title": "隶书里的「示」",
      "phase": "字形",
      "description": "西汉简牍中的示呈现隶书的笔形。",
      "glyph": "show-clerical",
      "visual": "character",
      "evidence": "西漢 · 孫臏4 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "show-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「示」",
      "phase": "字义",
      "description": "这里的示是显示、使人看见的意思。",
      "display": "邦利器不可以示人",
      "visual": "text",
      "highlightChar": "示",
      "evidence": "马王堆帛书《老子》乙本",
      "citations": [
        {
          "label": "马王堆帛书《老子》乙本",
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
      "text": "邦利器不可以示人",
      "citation": "马王堆帛书《老子》乙本",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "邦利器不可以示人"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 示",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A4%BA",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "马王堆帛书《老子》乙本",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A4%BA",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0009",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0009.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「示」，编号 0009；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 示卣 · 集成4797 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A4%BA/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 示卣 · 集成4797 · 字形 34_EF0D；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-8.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧示部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A4%BA/xiaozhuan",
      "note": "汉典字形资料 · 說文‧示部 · 字形 27_793A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 孫臏4 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A4%BA/lishu",
      "note": "汉典字形资料 · 西漢 · 孫臏4 · 字形 91_E097；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-11.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push(
{
  "id": "summer",
  "title": "夏",
  "pinyin": "xià",
  "shortGloss": "夏季；华夏",
  "summary": "一种解释认为早期字形由日与突出头部的人形组成，像人在烈日下抬头；秦系文字可省去日形。也用于华夏和国族称谓。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "夏季；华夏",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "金文用夏指华夏、中原人群。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "虩事蠻夏",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "夏",
    "xià"
  ],
  "parts": [
    "夏"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "鐵10.2 何組 · 合29418 · 由已核验字体轮廓导出",
    "oracle-42_EDEE",
    "春秋中期 · 秦公簋 · 集成4315 · 由已核验字体轮廓导出",
    "bronze-32_E8F0",
    "說文‧夊部 · 由已核验字体轮廓导出",
    "seal-27_590F",
    "西漢 · 老子甲後392 · 由已核验字体轮廓导出",
    "clerical-92_E5ED"
  ],
  "witnesses": [
    "summer-oracle",
    "summer-bronze",
    "summer-seal",
    "summer-clerical"
  ],
  "frames": [
    {
      "id": "glyph-summer-oracle",
      "title": "甲骨文里的「夏」",
      "phase": "构形",
      "description": "甲骨档案字例展示日形与人形的组合。",
      "visual": "character",
      "glyph": "summer-oracle",
      "evidence": "鐵10.2 何組 · 合29418 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "summer-oracle",
        "ratio": 0.362824990298797,
        "boxes": [
          {
            "label": "日与人形组合",
            "x": 8,
            "y": 7,
            "w": 84,
            "h": 85
          }
        ]
      }
    },
    {
      "id": "glyph-summer-bronze",
      "title": "金文里的「夏」",
      "phase": "字形",
      "description": "春秋中期秦公簋上的夏字保留人形构件。",
      "visual": "character",
      "glyph": "summer-bronze",
      "evidence": "春秋中期 · 秦公簋 · 集成4315 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "summer-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-summer-seal",
      "title": "小篆里的「夏」",
      "phase": "字形",
      "description": "《说文》夊部写法从页、夊及两手。",
      "visual": "character",
      "glyph": "summer-seal",
      "evidence": "說文‧夊部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "summer-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-summer-clerical",
      "title": "隶书里的「夏」",
      "phase": "字形",
      "description": "西汉老子甲後392的隶书写法。",
      "visual": "character",
      "glyph": "summer-clerical",
      "evidence": "西漢 · 老子甲後392 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "summer-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「夏」",
      "phase": "字义",
      "description": "金文用夏指华夏、中原人群。",
      "display": "虩事蠻夏",
      "visual": "text",
      "highlightChar": "夏",
      "evidence": "秦公簋铭文",
      "citations": [
        {
          "label": "秦公簋铭文",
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
      "text": "虩事蠻夏",
      "citation": "秦公簋铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "虩事蠻夏"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 夏",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%8F",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "秦公簋铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%8F",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "鐵10.2 何組 · 合29418 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%8F/jiaguwen",
      "note": "汉典字形资料 · 字形 42_EDEE；識印固定版本字体轮廓（oracle-10.woff2，slot 0）。"
    },
    {
      "id": "witness-1",
      "label": "春秋中期 · 秦公簋 · 集成4315 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%8F/jinwen",
      "note": "汉典字形资料 · 字形 32_E8F0；識印固定版本字体轮廓（bronze-10.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧夊部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%8F/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_590F；識印固定版本字体轮廓（seal-5.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後392 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%8F/lishu",
      "note": "汉典字形资料 · 字形 92_E5ED；識印固定版本字体轮廓（clerical-14.woff2，slot 1）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "shade",
  "title": "阴",
  "pinyin": "yīn",
  "shortGloss": "阴天、背阴；山北、水南。",
  "summary": "卜辞里的阴可指阴天，早期写法上部像倒口，下部为隹，其构形有不同解释。后世陰从阜、侌声，也表示背向阳光的山北、水南。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "阴天、背阴；山北、水南。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "壬日是阴天，没有下雨。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "壬陰不雨",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "阴",
    "陰",
    "yīn"
  ],
  "parts": [
    "陰"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "乙18 𠂤組 · 合21013 · 由已核验字体轮廓导出",
    "oracle-41_F77A",
    "春秋早期 · 㠱伯子妊父盨 · 集成4443 · 由已核验字体轮廓导出",
    "bronze-34_E40C",
    "說文‧阜部 · 由已核验字体轮廓导出",
    "seal-27_9670",
    "西漢 · 老子乙前12下 · 由已核验字体轮廓导出",
    "clerical-94_EA63"
  ],
  "witnesses": [
    "shade-oracle",
    "shade-bronze",
    "shade-seal",
    "shade-clerical"
  ],
  "frames": [
    {
      "id": "glyph-shade-oracle",
      "title": "甲骨文里的「陰」",
      "phase": "构形",
      "description": "此归字形上部近倒口，下部隹形；古文字学者对具体构意有不同解释。卜辞已用以表示阴天。",
      "visual": "character",
      "glyph": "shade-oracle",
      "evidence": "乙18 𠂤組 · 合21013 · 由已核验字体轮廓导出",
      "sourceIds": [
        "weather-research",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "shade-oracle",
        "ratio": 0.42790697674418604,
        "boxes": [
          {
            "label": "上部倒口形",
            "x": 18,
            "y": 7,
            "w": 61,
            "h": 32
          },
          {
            "label": "下部隹形",
            "x": 15,
            "y": 42,
            "w": 72,
            "h": 49
          }
        ]
      }
    },
    {
      "id": "glyph-shade-bronze",
      "title": "金文里的「陰」",
      "phase": "字形",
      "description": "春秋早期盨上的阴形可见阜旁与声符。",
      "visual": "character",
      "glyph": "shade-bronze",
      "evidence": "春秋早期 · 㠱伯子妊父盨 · 集成4443 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "shade-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-shade-seal",
      "title": "小篆里的「陰」",
      "phase": "字形",
      "description": "《说文》阜部小篆，从阜、侌声。",
      "visual": "character",
      "glyph": "shade-seal",
      "evidence": "說文‧阜部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "shade-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-shade-clerical",
      "title": "隶书里的「陰」",
      "phase": "字形",
      "description": "西汉帛书老子乙前12下字形。",
      "visual": "character",
      "glyph": "shade-clerical",
      "evidence": "西漢 · 老子乙前12下 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "shade-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「陰」",
      "phase": "字义",
      "description": "壬日是阴天，没有下雨。",
      "display": "壬陰不雨",
      "visual": "text",
      "highlightChar": "陰",
      "evidence": "《甲骨文合集》11845",
      "citations": [
        {
          "label": "《甲骨文合集》11845",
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
      "text": "壬陰不雨",
      "citation": "《甲骨文合集》11845",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "壬陰不雨"
    }
  ],
  "relations": [
    {
      "type": "繁体",
      "label": "陰",
      "note": "规范简体写作阴。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 陰",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%99%B0",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》11845",
      "url": "https://case.ntu.edu.tw/blog/?p=45509",
      "note": "江柏毅（2025），卜辞文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "乙18 𠂤組 · 合21013 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%B0/jiaguwen",
      "note": "汉典字形资料 · 字形 41_F77A；識印固定版本字体轮廓（oracle-28.woff2，slot 0）。"
    },
    {
      "id": "witness-1",
      "label": "春秋早期 · 㠱伯子妊父盨 · 集成4443 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%B0/jinwen",
      "note": "汉典字形资料 · 字形 34_E40C；識印固定版本字体轮廓（bronze-37.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧阜部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%B0/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_9670；識印固定版本字体轮廓（seal-33.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前12下 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%B0/lishu",
      "note": "汉典字形资料 · 字形 94_EA63；識印固定版本字体轮廓（clerical-51.woff2，slot 0）。"
    },
    {
      "id": "weather-research",
      "label": "江柏毅 · 甲骨文里的阴晴天气（2025）",
      "url": "https://case.ntu.edu.tw/blog/?p=45509",
      "note": "早期倒口符号与隹形、天气义及不同构形解释。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "sunny",
  "title": "阳",
  "pinyin": "yáng",
  "shortGloss": "向阳、明亮；山的南面、水的北面",
  "summary": "早期阳形从阜，昜亦表声，像太阳光照山坡。古义是向阳的山南、水北。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "向阳、明亮；山的南面、水的北面",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "在洛水的北边。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "于洛之陽",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "阳",
    "陽",
    "yáng"
  ],
  "parts": [
    "陽"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1006",
    "oracle-1006",
    "西周中期 · 永盂 · 集成10322 · 由已核验字体轮廓导出",
    "bronze-34_E412",
    "說文‧阜部 · 由已核验字体轮廓导出",
    "seal-27_967D",
    "西漢 · 縱橫家書7 · 由已核验字体轮廓导出",
    "clerical-94_EA75"
  ],
  "witnesses": [
    "sunny-oracle",
    "sunny-bronze",
    "sunny-seal",
    "sunny-clerical"
  ],
  "frames": [
    {
      "id": "glyph-sunny-oracle",
      "title": "甲骨文里的「陽」",
      "phase": "构形",
      "description": "早期字形左为阜形，右边可见日及光线形象。",
      "visual": "character",
      "glyph": "sunny-oracle",
      "evidence": "档案归字摹本 · JGW 1006",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "sunny-oracle",
        "ratio": 0.7931034482758621,
        "boxes": [
          {
            "label": "阜形",
            "x": 10,
            "y": 8,
            "w": 35,
            "h": 84
          },
          {
            "label": "日与光线",
            "x": 46,
            "y": 8,
            "w": 44,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-sunny-bronze",
      "title": "金文里的「陽」",
      "phase": "字形",
      "description": "西周中期永盂的金文展示阜与声符组合。",
      "visual": "character",
      "glyph": "sunny-bronze",
      "evidence": "西周中期 · 永盂 · 集成10322 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "sunny-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-sunny-seal",
      "title": "小篆里的「陽」",
      "phase": "字形",
      "description": "《说文》阜部小篆，从阜、昜声。",
      "visual": "character",
      "glyph": "sunny-seal",
      "evidence": "說文‧阜部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "sunny-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-sunny-clerical",
      "title": "隶书里的「陽」",
      "phase": "字形",
      "description": "西汉纵横家书7中的隶书写法。",
      "visual": "character",
      "glyph": "sunny-clerical",
      "evidence": "西漢 · 縱橫家書7 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "sunny-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「陽」",
      "phase": "字义",
      "description": "在洛水的北边。",
      "display": "于洛之陽",
      "visual": "text",
      "highlightChar": "陽",
      "evidence": "虢季子白盘铭文",
      "citations": [
        {
          "label": "虢季子白盘铭文",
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
      "text": "于洛之陽",
      "citation": "虢季子白盘铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "于洛之陽"
    }
  ],
  "relations": [
    {
      "type": "繁体",
      "label": "陽",
      "note": "规范简体写作阳。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 陽",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%99%BD",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "虢季子白盘铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%99%BD",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 1006",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1006.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「陽」，编号 1006；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 永盂 · 集成10322 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%BD/jinwen",
      "note": "汉典字形资料 · 字形 34_E412；識印固定版本字体轮廓（bronze-37.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧阜部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%BD/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_967D；識印固定版本字体轮廓（seal-33.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 縱橫家書7 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%BD/lishu",
      "note": "汉典字形资料 · 字形 94_EA75；識印固定版本字体轮廓（clerical-51.woff2，slot 1）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "household",
  "title": "家",
  "pinyin": "jiā",
  "shortGloss": "家居、家庭，也指一家人。",
  "summary": "甲骨、金文把屋顶与豕形组合，表现家居饲养牲畜的解释；也有从豭省声的分析。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "家居、家庭，也指一家人。",
      "sourceId": "cuhk-household",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "辅佐王室，惠及万民。这里的家指王家、朝廷。",
      "sourceId": "cuhk-household",
      "frame": 4,
      "highlight": "諫辪王家，惠于萬民",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "家",
    "jia"
  ],
  "parts": [
    "宀",
    "豕"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0550",
    "商代晚期 · 小臣午口方鼎 · 集成2653 · 由已核验字体轮廓导出",
    "說文‧宀部 · 由已核验字体轮廓导出",
    "西漢 · 一號墓漆案187 · 由已核验字体轮廓导出",
    "克鼎铭文"
  ],
  "witnesses": [
    "household-oracle",
    "household-bronze",
    "household-seal",
    "household-clerical"
  ],
  "frames": [
    {
      "id": "glyph-household-oracle",
      "title": "甲骨文里的「家」",
      "phase": "构形",
      "description": "甲骨、金文把屋顶与豕形组合，表现家居饲养牲畜的解释；也有从豭省声的分析。",
      "glyph": "household-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "household-oracle",
        "ratio": 0.7586206896551724,
        "boxes": [
          {
            "label": "屋下豕形",
            "x": 12,
            "y": 10,
            "w": 75,
            "h": 80
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0550",
      "sourceIds": [
        "cuhk-household",
        "artifact-household-oracle"
      ]
    },
    {
      "id": "glyph-household-bronze",
      "title": "金文里的「家」",
      "phase": "字形",
      "description": "观察商代晚期 · 小臣午口方鼎 · 集成2653的字形，与甲骨字形实例对照。",
      "glyph": "household-bronze",
      "visual": "character",
      "compareWith": "household-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 小臣午口方鼎 · 集成2653 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-household",
        "artifact-household-bronze"
      ]
    },
    {
      "id": "glyph-household-seal",
      "title": "小篆里的「家」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "household-seal",
      "visual": "character",
      "compareWith": "household-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧宀部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-household",
        "artifact-household-seal"
      ]
    },
    {
      "id": "glyph-household-clerical",
      "title": "隶书里的「家」",
      "phase": "字形",
      "description": "隶书材料中的家字线条平直化，笔画书写布局不同。",
      "glyph": "household-clerical",
      "visual": "character",
      "compareWith": "household-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 一號墓漆案187 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-household",
        "artifact-household-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「家」",
      "phase": "字义",
      "description": "辅佐王室，惠及万民。这里的家指王家、朝廷。",
      "display": "諫辪王家，惠于萬民",
      "visual": "text",
      "highlightChar": "家",
      "evidence": "克鼎铭文",
      "citations": [
        {
          "label": "克鼎铭文",
          "sourceId": "cuhk-household"
        }
      ],
      "sourceIds": [
        "cuhk-household"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "諫辪王家，惠于萬民",
      "citation": "克鼎铭文",
      "sourceId": "cuhk-household",
      "frame": 4,
      "highlight": "諫辪王家，惠于萬民"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-household",
      "label": "香港中文大学《汉语多功能字库》· 家",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AE%B6",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-household-oracle",
      "label": "档案归字摹本 · JGW 0550",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0550.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「家」，编号 0550；原始 SVG 未改动"
    },
    {
      "id": "artifact-household-bronze",
      "label": "商代晚期 · 小臣午口方鼎 · 集成2653 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%B6/jinwen",
      "note": "档案材料 · 商代晚期 · 小臣午口方鼎 · 集成2653 · 字形 32_F374；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-4.woff2，slot 0）"
    },
    {
      "id": "artifact-household-seal",
      "label": "說文‧宀部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%B6/xiaozhuan",
      "note": "档案材料 · 說文‧宀部 · 字形 27_5BB6；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-2.woff2，slot 0）"
    },
    {
      "id": "artifact-household-clerical",
      "label": "西漢 · 一號墓漆案187 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%B6/lishu",
      "note": "档案材料 · 西漢 · 一號墓漆案187 · 字形 92_F193；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-5.woff2，slot 1）"
    }
  ]
},
{
  "id": "beast",
  "title": "兽",
  "pinyin": "shòu",
  "shortGloss": "野兽、兽类，古文字也用作狩猎。",
  "summary": "甲骨、金文常从单形与犬，通常理解为携带工具和猎犬外出狩猎；后来也指所猎禽兽。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "野兽、兽类，古文字也用作狩猎。",
      "sourceId": "cuhk-beast",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "王来到这里狩猎，来自豆麓。獸在这里是狩猎的意思。",
      "sourceId": "cuhk-beast",
      "frame": 4,
      "highlight": "王來獸，自豆彔",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "兽",
    "獸",
    "shou"
  ],
  "parts": [
    "單",
    "犬"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1022",
    "商代晚期 · 宰甫卣 · 集成5395 · 由已核验字体轮廓导出",
    "說文‧嘼部 · 由已核验字体轮廓导出",
    "秦 · 五十二病方235 · 由已核验字体轮廓导出",
    "宰甫卣 · 《殷周金文集成》5395"
  ],
  "witnesses": [
    "beast-oracle",
    "beast-bronze",
    "beast-seal",
    "beast-clerical"
  ],
  "frames": [
    {
      "id": "glyph-beast-oracle",
      "title": "甲骨文里的「獸」",
      "phase": "构形",
      "description": "甲骨、金文常从单形与犬，通常理解为携带工具和猎犬外出狩猎；后来也指所猎禽兽。",
      "glyph": "beast-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "beast-oracle",
        "ratio": 0.5675675675675675,
        "boxes": [
          {
            "label": "工具与犬形",
            "x": 12,
            "y": 8,
            "w": 75,
            "h": 82
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 1022",
      "sourceIds": [
        "cuhk-beast",
        "artifact-beast-oracle"
      ]
    },
    {
      "id": "glyph-beast-bronze",
      "title": "金文里的「獸」",
      "phase": "字形",
      "description": "观察商代晚期 · 宰甫卣 · 集成5395的字形，与甲骨字形实例对照。",
      "glyph": "beast-bronze",
      "visual": "character",
      "compareWith": "beast-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 宰甫卣 · 集成5395 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-beast",
        "artifact-beast-bronze"
      ]
    },
    {
      "id": "glyph-beast-seal",
      "title": "小篆里的「獸」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "beast-seal",
      "visual": "character",
      "compareWith": "beast-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧嘼部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-beast",
        "artifact-beast-seal"
      ]
    },
    {
      "id": "glyph-beast-clerical",
      "title": "隶书里的「獸」",
      "phase": "字形",
      "description": "隶书材料中的獸字线条平直化，笔画书写布局不同。",
      "glyph": "beast-clerical",
      "visual": "character",
      "compareWith": "beast-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "秦 · 五十二病方235 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-beast",
        "artifact-beast-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「獸」",
      "phase": "字义",
      "description": "王来到这里狩猎，来自豆麓。獸在这里是狩猎的意思。",
      "display": "王來獸，自豆彔",
      "visual": "text",
      "highlightChar": "獸",
      "evidence": "宰甫卣 · 《殷周金文集成》5395",
      "citations": [
        {
          "label": "宰甫卣 · 《殷周金文集成》5395",
          "sourceId": "cuhk-beast"
        }
      ],
      "sourceIds": [
        "cuhk-beast"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "王來獸，自豆彔",
      "citation": "宰甫卣 · 《殷周金文集成》5395",
      "sourceId": "cuhk-beast",
      "frame": 4,
      "highlight": "王來獸，自豆彔"
    }
  ],
  "relations": [
    {
      "label": "獸",
      "type": "繁体",
      "note": "繁体写作「獸」。",
      "sourceId": "cuhk-beast"
    }
  ],
  "sources": [
    {
      "id": "cuhk-beast",
      "label": "香港中文大学《汉语多功能字库》· 獸",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%8D%B8",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-beast-oracle",
      "label": "档案归字摹本 · JGW 1022",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1022.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「獸」，编号 1022；原始 SVG 未改动"
    },
    {
      "id": "artifact-beast-bronze",
      "label": "商代晚期 · 宰甫卣 · 集成5395 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%8D%B8/jinwen",
      "note": "档案材料 · 商代晚期 · 宰甫卣 · 集成5395 · 字形 34_E609；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-29.woff2，slot 0）"
    },
    {
      "id": "artifact-beast-seal",
      "label": "說文‧嘼部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%8D%B8/xiaozhuan",
      "note": "档案材料 · 說文‧嘼部 · 字形 27_7378；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-24.woff2，slot 0）"
    },
    {
      "id": "artifact-beast-clerical",
      "label": "秦 · 五十二病方235 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=94.EBFC",
      "note": "档案材料 · 秦 · 五十二病方235 · 字形 94_EBFC；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-38.woff2，slot 0）"
    }
  ]
},
{
  "id": "livestock",
  "title": "畜",
  "pinyin": "xù · chù",
  "shortGloss": "畜养、饲养；读 chù 时指牲畜。",
  "summary": "早期畜字以绳索形和田、园囿组合，常释为将动物拴养在圈地中。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "畜养、饲养；读 chù 时指牲畜。",
      "sourceId": "cuhk-livestock",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "王饲养马匹。",
      "sourceId": "cuhk-livestock",
      "frame": 4,
      "highlight": "王畜馬",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "畜",
    "xu",
    "chu"
  ],
  "parts": [
    "幺",
    "田"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1193",
    "春秋中期 · 秦公簋 · 集成4315 · 由已核验字体轮廓导出",
    "說文‧田部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲127 · 由已核验字体轮廓导出",
    "《甲骨文合集》29415"
  ],
  "witnesses": [
    "livestock-oracle",
    "livestock-bronze",
    "livestock-seal",
    "livestock-clerical"
  ],
  "frames": [
    {
      "id": "glyph-livestock-oracle",
      "title": "甲骨文里的「畜」",
      "phase": "构形",
      "description": "早期畜字以绳索形和田、园囿组合，常释为将动物拴养在圈地中。",
      "glyph": "livestock-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "livestock-oracle",
        "ratio": 0.5675675675675675,
        "boxes": [
          {
            "label": "绳索与围地",
            "x": 14,
            "y": 8,
            "w": 72,
            "h": 82
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 1193",
      "sourceIds": [
        "cuhk-livestock",
        "artifact-livestock-oracle"
      ]
    },
    {
      "id": "glyph-livestock-bronze",
      "title": "金文里的「畜」",
      "phase": "字形",
      "description": "观察春秋中期 · 秦公簋 · 集成4315的字形，与甲骨字形实例对照。",
      "glyph": "livestock-bronze",
      "visual": "character",
      "compareWith": "livestock-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "春秋中期 · 秦公簋 · 集成4315 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-livestock",
        "artifact-livestock-bronze"
      ]
    },
    {
      "id": "glyph-livestock-seal",
      "title": "小篆里的「畜」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "livestock-seal",
      "visual": "character",
      "compareWith": "livestock-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧田部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-livestock",
        "artifact-livestock-seal"
      ]
    },
    {
      "id": "glyph-livestock-clerical",
      "title": "隶书里的「畜」",
      "phase": "字形",
      "description": "隶书材料中的畜字线条平直化，笔画书写布局不同。",
      "glyph": "livestock-clerical",
      "visual": "character",
      "compareWith": "livestock-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子甲127 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-livestock",
        "artifact-livestock-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「畜」",
      "phase": "字义",
      "description": "王饲养马匹。",
      "display": "王畜馬",
      "visual": "text",
      "highlightChar": "畜",
      "evidence": "《甲骨文合集》29415",
      "citations": [
        {
          "label": "《甲骨文合集》29415",
          "sourceId": "cuhk-livestock"
        }
      ],
      "sourceIds": [
        "cuhk-livestock"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "王畜馬",
      "citation": "《甲骨文合集》29415",
      "sourceId": "cuhk-livestock",
      "frame": 4,
      "highlight": "王畜馬"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-livestock",
      "label": "香港中文大学《汉语多功能字库》· 畜",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%95%9C",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-livestock-oracle",
      "label": "档案归字摹本 · JGW 1193",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1193.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「畜」，编号 1193；原始 SVG 未改动"
    },
    {
      "id": "artifact-livestock-bronze",
      "label": "春秋中期 · 秦公簋 · 集成4315 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%95%9C/jinwen",
      "note": "档案材料 · 春秋中期 · 秦公簋 · 集成4315 · 字形 34_E0E2；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-11.woff2，slot 0）"
    },
    {
      "id": "artifact-livestock-seal",
      "label": "說文‧田部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%95%9C/xiaozhuan",
      "note": "档案材料 · 說文‧田部 · 字形 27_755C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-5.woff2，slot 0）"
    },
    {
      "id": "artifact-livestock-clerical",
      "label": "西漢 · 老子甲127 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%95%9C/lishu",
      "note": "档案材料 · 西漢 · 老子甲127 · 字形 94_E68A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-15.woff2，slot 0）"
    }
  ]
},
{
  "id": "drive-horse",
  "title": "驱",
  "pinyin": "qū",
  "shortGloss": "驱赶、驱使；古书中多指策马行进。",
  "summary": "驅的后期字形从马、区声。甲骨摹本依档案归字，比对可观察早期马形。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "驱赶、驱使；古书中多指策马行进。",
      "sourceId": "cuhk-drive-horse",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "你有车马，却不驾驭奔驰。驅表示策马前进。",
      "sourceId": "cuhk-drive-horse",
      "frame": 4,
      "highlight": "子有車馬，弗馳弗驅",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "驱",
    "驅",
    "qu"
  ],
  "parts": [
    "馬",
    "區"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0706",
    "西周晚期 · 多友鼎 · 集成2835 · 由已核验字体轮廓导出",
    "說文‧馬部 · 由已核验字体轮廓导出",
    "西漢 · 老子乙前30下 · 由已核验字体轮廓导出",
    "《诗经·唐风·山有枢》"
  ],
  "witnesses": [
    "drive-horse-oracle",
    "drive-horse-bronze",
    "drive-horse-seal",
    "drive-horse-clerical"
  ],
  "frames": [
    {
      "id": "glyph-drive-horse-oracle",
      "title": "甲骨文里的「驅」",
      "phase": "构形",
      "description": "驅的后期字形从马、区声。甲骨摹本依档案归字，比对可观察早期马形。",
      "glyph": "drive-horse-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "drive-horse-oracle",
        "ratio": 0.717948717948718,
        "boxes": [
          {
            "label": "早期归字形",
            "x": 10,
            "y": 7,
            "w": 82,
            "h": 84
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0706",
      "sourceIds": [
        "cuhk-drive-horse",
        "artifact-drive-horse-oracle"
      ]
    },
    {
      "id": "glyph-drive-horse-bronze",
      "title": "金文里的「驅」",
      "phase": "字形",
      "description": "观察西周晚期 · 多友鼎 · 集成2835的字形，与甲骨字形实例对照。",
      "glyph": "drive-horse-bronze",
      "visual": "character",
      "compareWith": "drive-horse-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周晚期 · 多友鼎 · 集成2835 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-drive-horse",
        "artifact-drive-horse-bronze"
      ]
    },
    {
      "id": "glyph-drive-horse-seal",
      "title": "小篆里的「驅」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "drive-horse-seal",
      "visual": "character",
      "compareWith": "drive-horse-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧馬部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-drive-horse",
        "artifact-drive-horse-seal"
      ]
    },
    {
      "id": "glyph-drive-horse-clerical",
      "title": "隶书里的「驅」",
      "phase": "字形",
      "description": "隶书材料中的驅字线条平直化，笔画书写布局不同。",
      "glyph": "drive-horse-clerical",
      "visual": "character",
      "compareWith": "drive-horse-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子乙前30下 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-drive-horse",
        "artifact-drive-horse-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「驅」",
      "phase": "字义",
      "description": "你有车马，却不驾驭奔驰。驅表示策马前进。",
      "display": "子有車馬，弗馳弗驅",
      "visual": "text",
      "highlightChar": "驅",
      "evidence": "《诗经·唐风·山有枢》",
      "citations": [
        {
          "label": "《诗经·唐风·山有枢》",
          "sourceId": "cuhk-drive-horse"
        }
      ],
      "sourceIds": [
        "cuhk-drive-horse"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "子有車馬，弗馳弗驅",
      "citation": "《诗经·唐风·山有枢》",
      "sourceId": "cuhk-drive-horse",
      "frame": 4,
      "highlight": "子有車馬，弗馳弗驅"
    }
  ],
  "relations": [
    {
      "label": "驅",
      "type": "繁体",
      "note": "繁体写作「驅」。",
      "sourceId": "cuhk-drive-horse"
    }
  ],
  "sources": [
    {
      "id": "cuhk-drive-horse",
      "label": "香港中文大学《汉语多功能字库》· 驅",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%A9%85",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-drive-horse-oracle",
      "label": "档案归字摹本 · JGW 0706",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0706.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「驅」，编号 0706；原始 SVG 未改动"
    },
    {
      "id": "artifact-drive-horse-bronze",
      "label": "西周晚期 · 多友鼎 · 集成2835 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%A9%85/jinwen",
      "note": "档案材料 · 西周晚期 · 多友鼎 · 集成2835 · 字形 31_F17D；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-38.woff2，slot 0）"
    },
    {
      "id": "artifact-drive-horse-seal",
      "label": "說文‧馬部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%A9%85/xiaozhuan",
      "note": "档案材料 · 說文‧馬部 · 字形 27_9A45；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-34.woff2，slot 0）"
    },
    {
      "id": "artifact-drive-horse-clerical",
      "label": "西漢 · 老子乙前30下 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%A9%85/lishu",
      "note": "档案材料 · 西漢 · 老子乙前30下 · 字形 93_E7E8；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-53.woff2，slot 0）"
    }
  ]
},
{
  "id": "single-bird",
  "title": "隻",
  "pinyin": "zhī",
  "shortGloss": "一只；单独。早期字形表示手持一鸟。",
  "summary": "甲骨、金文和小篆以手形与短尾鸟的形象组合，常解释为捕获，后来也用作量词。量词义简化为只，与表示仅仅的只须分辨。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "一只；单独。早期字形表示手持一鸟。",
      "sourceId": "cuhk-single-bird",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "形体孤单，只有自己的影子。隻表示单独。",
      "sourceId": "cuhk-single-bird",
      "frame": 4,
      "highlight": "形單影隻",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "隻",
    "zhi"
  ],
  "parts": [
    "隹",
    "又"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0274",
    "商代晚期 · 隻卣 · 集成4788 · 由已核验字体轮廓导出",
    "說文‧隹部 · 由已核验字体轮廓导出",
    "西漢 · 端君五斗壺 · 由已核验字体轮廓导出",
    "韩愈《祭十二郎文》"
  ],
  "witnesses": [
    "single-bird-oracle",
    "single-bird-bronze",
    "single-bird-seal",
    "single-bird-clerical"
  ],
  "frames": [
    {
      "id": "glyph-single-bird-oracle",
      "title": "甲骨文里的「隻」",
      "phase": "构形",
      "description": "甲骨、金文和小篆以手形与短尾鸟的形象组合，常解释为捕获，后来也用作量词。量词义简化为只，与表示仅仅的只须分辨。",
      "glyph": "single-bird-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "single-bird-oracle",
        "ratio": 0.5428571428571428,
        "boxes": [
          {
            "label": "鸟与手形",
            "x": 10,
            "y": 8,
            "w": 78,
            "h": 82
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0274",
      "sourceIds": [
        "cuhk-single-bird",
        "artifact-single-bird-oracle"
      ]
    },
    {
      "id": "glyph-single-bird-bronze",
      "title": "金文里的「隻」",
      "phase": "字形",
      "description": "观察商代晚期 · 隻卣 · 集成4788的字形，与甲骨字形实例对照。",
      "glyph": "single-bird-bronze",
      "visual": "character",
      "compareWith": "single-bird-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 隻卣 · 集成4788 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-single-bird",
        "artifact-single-bird-bronze"
      ]
    },
    {
      "id": "glyph-single-bird-seal",
      "title": "小篆里的「隻」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "single-bird-seal",
      "visual": "character",
      "compareWith": "single-bird-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧隹部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-single-bird",
        "artifact-single-bird-seal"
      ]
    },
    {
      "id": "glyph-single-bird-clerical",
      "title": "隶书里的「隻」",
      "phase": "字形",
      "description": "隶书材料中的隻字线条平直化，笔画书写布局不同。",
      "glyph": "single-bird-clerical",
      "visual": "character",
      "compareWith": "single-bird-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 端君五斗壺 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-single-bird",
        "artifact-single-bird-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「隻」",
      "phase": "字义",
      "description": "形体孤单，只有自己的影子。隻表示单独。",
      "display": "形單影隻",
      "visual": "text",
      "highlightChar": "隻",
      "evidence": "韩愈《祭十二郎文》",
      "citations": [
        {
          "label": "韩愈《祭十二郎文》",
          "sourceId": "cuhk-single-bird"
        }
      ],
      "sourceIds": [
        "cuhk-single-bird"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "形單影隻",
      "citation": "韩愈《祭十二郎文》",
      "sourceId": "cuhk-single-bird",
      "frame": 4,
      "highlight": "形單影隻"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-single-bird",
      "label": "香港中文大学《汉语多功能字库》· 隻",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%9A%BB",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-single-bird-oracle",
      "label": "档案归字摹本 · JGW 0274",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0274.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「隻」，编号 0274；原始 SVG 未改动"
    },
    {
      "id": "artifact-single-bird-bronze",
      "label": "商代晚期 · 隻卣 · 集成4788 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9A%BB/jinwen",
      "note": "档案材料 · 商代晚期 · 隻卣 · 集成4788 · 字形 31_F5D3；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-37.woff2，slot 0）"
    },
    {
      "id": "artifact-single-bird-seal",
      "label": "說文‧隹部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9A%BB/xiaozhuan",
      "note": "档案材料 · 說文‧隹部 · 字形 27_96BB；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-33.woff2，slot 0）"
    },
    {
      "id": "artifact-single-bird-clerical",
      "label": "西漢 · 端君五斗壺 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9A%BB/lishu",
      "note": "档案材料 · 西漢 · 端君五斗壺 · 字形 91_F464；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-51.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "command",
  "title": "令",
  "pinyin": "lìng",
  "shortGloss": "命令；使、让。",
  "summary": "古文字从倒置口形「亼」与跪坐人形「卩」，表现发令者向跪听的人发号施令。「命」与「令」早期相通。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "命令；使、让。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "王向太保下达命令。此处令是名词，指所发出的指令。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王降征令于大保",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "令",
    "lìng"
  ],
  "parts": [
    "令"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲597 歷組 · 合32870",
    "oracle-43_E09A",
    "商代晚期 · 戍B180鼎 · 集成2694",
    "bronze-33_E60B",
    "說文‧卩部",
    "seal-27_4EE4",
    "西漢 · 老子甲後355",
    "clerical-93_E481"
  ],
  "witnesses": [
    "command-oracle",
    "command-bronze",
    "command-seal",
    "command-clerical"
  ],
  "frames": [
    {
      "id": "glyph-command-oracle",
      "title": "甲骨文里的「令」",
      "phase": "构形",
      "description": "合32870卜辞里的令字，以倒置口形与跪坐人形表现发令。",
      "visual": "character",
      "glyph": "command-oracle",
      "evidence": "甲597 歷組 · 合32870",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "command-oracle",
        "ratio": 0.25062015503875973,
        "boxes": [
          {
            "label": "上方倒口形",
            "x": 5,
            "y": 0,
            "w": 87,
            "h": 30
          },
          {
            "label": "下方跪坐人形",
            "x": 0,
            "y": 34,
            "w": 98,
            "h": 65
          }
        ]
      }
    },
    {
      "id": "glyph-command-bronze",
      "title": "金文里的「令」",
      "phase": "字形",
      "description": "商代晚期戍B180鼎集成2694的令字，倒口与下方人形仍能辨识。",
      "visual": "character",
      "glyph": "command-bronze",
      "evidence": "商代晚期 · 戍B180鼎 · 集成2694",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "command-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-command-seal",
      "title": "小篆里的「令」",
      "phase": "字形",
      "description": "《说文》小篆令释「发号也。从亼、卪」。",
      "visual": "character",
      "glyph": "command-seal",
      "evidence": "說文‧卩部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "command-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-command-clerical",
      "title": "隶书里的「令」",
      "phase": "字形",
      "description": "西汉老子甲后355的令字，比较小篆与隶书笔画的区别。",
      "visual": "character",
      "glyph": "command-clerical",
      "evidence": "西漢 · 老子甲後355",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "command-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「令」",
      "phase": "字义",
      "description": "王向太保下达命令。此处令是名词，指所发出的指令。",
      "display": "王降征令于大保",
      "visual": "text",
      "highlightChar": "令",
      "evidence": "大保簋铭文",
      "citations": [
        {
          "label": "大保簋铭文",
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
      "text": "王降征令于大保",
      "citation": "大保簋铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王降征令于大保"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 令",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BB%A4",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "大保簋铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BB%A4",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲597 歷組 · 合32870",
      "url": "https://www.zdic.net/hans/%E4%BB%A4/jiaguwen",
      "note": "汉典字形资料 · 甲597 歷組 · 合32870 · 字形 43_E09A；識印固定版本字体轮廓（oracle-5.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 戍B180鼎 · 集成2694",
      "url": "https://www.zdic.net/hans/%E4%BB%A4/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 戍B180鼎 · 集成2694 · 字形 33_E60B；識印固定版本字体轮廓（bronze-5.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧卩部",
      "url": "https://www.zdic.net/hans/%E4%BB%A4/xiaozhuan",
      "note": "汉典字形资料 · 說文‧卩部 · 字形 27_4EE4；識印固定版本字体轮廓（seal-3.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後355",
      "url": "https://www.zdic.net/hans/%E4%BB%A4/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後355 · 字形 93_E481；識印固定版本字体轮廓（clerical-8.woff2，slot 1）"
    }
  ]
},
{
  "id": "protect",
  "title": "保",
  "pinyin": "bǎo",
  "shortGloss": "照顾；保护；保持。",
  "summary": "早期保字由成人与背负的小孩构成。金文有手托扶孩子的形象。由背负孩子的照料动作引申为保养、保护。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "照顾；保护；保持。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "庇佑我们周邦。此处保指保佑、护持。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "臨保我有周",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "保",
    "bǎo"
  ],
  "parts": [
    "保"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "後2.14.8 𠂤組 · 合21494",
    "oracle-42_F50D",
    "西周早期 · 大盂鼎 · 集成2837",
    "bronze-32_F745",
    "說文‧人部",
    "seal-27_4FDD",
    "西漢 · 居延簡甲359B",
    "clerical-92_F579"
  ],
  "witnesses": [
    "protect-oracle",
    "protect-bronze",
    "protect-seal",
    "protect-clerical"
  ],
  "frames": [
    {
      "id": "glyph-protect-oracle",
      "title": "甲骨文里的「保」",
      "phase": "构形",
      "description": "合21494字例，较小的幼儿形与成人形相连，显示背负关系。",
      "visual": "character",
      "glyph": "protect-oracle",
      "evidence": "後2.14.8 𠂤組 · 合21494",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "protect-oracle",
        "ratio": 0.45269733019358394,
        "boxes": [
          {
            "label": "背负的小孩",
            "x": 0,
            "y": 7,
            "w": 50,
            "h": 84
          },
          {
            "label": "成人形",
            "x": 47,
            "y": 0,
            "w": 52,
            "h": 99
          }
        ]
      }
    },
    {
      "id": "glyph-protect-bronze",
      "title": "金文里的「保」",
      "phase": "字形",
      "description": "西周早期大盂鼎集成2837字例，比较成人与孩子的组合。",
      "visual": "character",
      "glyph": "protect-bronze",
      "evidence": "西周早期 · 大盂鼎 · 集成2837",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "protect-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-protect-seal",
      "title": "小篆里的「保」",
      "phase": "字形",
      "description": "《说文》小篆保释养也，部件逐渐笔画化。",
      "visual": "character",
      "glyph": "protect-seal",
      "evidence": "說文‧人部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "protect-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-protect-clerical",
      "title": "隶书里的「保」",
      "phase": "字形",
      "description": "西汉居延简甲359B的保字，楷体保的基本轮廓逐渐显现。",
      "visual": "character",
      "glyph": "protect-clerical",
      "evidence": "西漢 · 居延簡甲359B",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "protect-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「保」",
      "phase": "字义",
      "description": "庇佑我们周邦。此处保指保佑、护持。",
      "display": "臨保我有周",
      "visual": "text",
      "highlightChar": "保",
      "evidence": "毛公鼎铭文",
      "citations": [
        {
          "label": "毛公鼎铭文",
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
      "text": "臨保我有周",
      "citation": "毛公鼎铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "臨保我有周"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 保",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BF%9D",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "毛公鼎铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BF%9D",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "後2.14.8 𠂤組 · 合21494",
      "url": "https://www.zdic.net/hans/%E4%BF%9D/jiaguwen",
      "note": "汉典字形资料 · 後2.14.8 𠂤組 · 合21494 · 字形 42_F50D；識印固定版本字体轮廓（oracle-0.woff2，slot 7）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 大盂鼎 · 集成2837",
      "url": "https://www.zdic.net/hans/%E4%BF%9D/jinwen",
      "note": "汉典字形资料 · 西周早期 · 大盂鼎 · 集成2837 · 字形 32_F745；識印固定版本字体轮廓（bronze-0.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧人部",
      "url": "https://www.zdic.net/hans/%E4%BF%9D/xiaozhuan",
      "note": "汉典字形资料 · 說文‧人部 · 字形 27_4FDD；識印固定版本字体轮廓（seal-0.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 居延簡甲359B",
      "url": "https://www.zdic.net/hans/%E4%BF%9D/lishu",
      "note": "汉典字形资料 · 西漢 · 居延簡甲359B · 字形 92_F579；識印固定版本字体轮廓（clerical-0.woff2，slot 3）"
    }
  ]
},
{
  "id": "reverse",
  "title": "反",
  "pinyin": "fǎn",
  "shortGloss": "相反；翻转；返回。",
  "summary": "早期反字由山石厓形「厂」与手形「又」组成。一种解释认为表现以手攀崖，后引申为翻转、相反等义，也借作返。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "相反；翻转；返回。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "完成受册仪式后返回献上璋。这里的反用作返回。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "反(返)入璋章",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "反",
    "fǎn"
  ],
  "parts": [
    "反"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "前2.4.1 黃組 · 合36537",
    "oracle-41_EF73",
    "西周晚期 · 善夫山鼎 · 集成2825",
    "bronze-31_EFD8",
    "說文‧又部",
    "seal-27_53CD",
    "西漢 · 老子甲91",
    "clerical-91_F0F2"
  ],
  "witnesses": [
    "reverse-oracle",
    "reverse-bronze",
    "reverse-seal",
    "reverse-clerical"
  ],
  "frames": [
    {
      "id": "glyph-reverse-oracle",
      "title": "甲骨文里的「反」",
      "phase": "构形",
      "description": "合36537的反字，从厂形和手形。一种解释把它读作攀援的动作。",
      "visual": "character",
      "glyph": "reverse-oracle",
      "evidence": "前2.4.1 黃組 · 合36537",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "reverse-oracle",
        "ratio": 0.4662994794819029,
        "boxes": [
          {
            "label": "厂：山石崖形",
            "x": 0,
            "y": 0,
            "w": 85,
            "h": 83
          },
          {
            "label": "又：手形",
            "x": 30,
            "y": 10,
            "w": 69,
            "h": 88
          }
        ]
      }
    },
    {
      "id": "glyph-reverse-bronze",
      "title": "金文里的「反」",
      "phase": "字形",
      "description": "西周晚期善夫山鼎集成2825的反字，铭文中借作返，表示返回。",
      "visual": "character",
      "glyph": "reverse-bronze",
      "evidence": "西周晚期 · 善夫山鼎 · 集成2825",
      "sourceIds": [
        "form-and-meaning",
        "witness-1",
        "ancient-example"
      ],
      "compareWith": "reverse-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-reverse-seal",
      "title": "小篆里的「反」",
      "phase": "字形",
      "description": "《说文》对于小篆反释覆也。",
      "visual": "character",
      "glyph": "reverse-seal",
      "evidence": "說文‧又部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "reverse-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-reverse-clerical",
      "title": "隶书里的「反」",
      "phase": "字形",
      "description": "西汉老子甲91字例，字形逐渐变成隶书的折笔。",
      "visual": "character",
      "glyph": "reverse-clerical",
      "evidence": "西漢 · 老子甲91",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "reverse-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「反」",
      "phase": "字义",
      "description": "完成受册仪式后返回献上璋。这里的反用作返回。",
      "display": "反(返)入璋章",
      "visual": "text",
      "highlightChar": "反",
      "evidence": "善夫山鼎，《殷周金文集成》2825",
      "citations": [
        {
          "label": "善夫山鼎，《殷周金文集成》2825",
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
      "text": "反(返)入璋章",
      "citation": "善夫山鼎，《殷周金文集成》2825",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "反(返)入璋章"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 反",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%8D",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "善夫山鼎，《殷周金文集成》2825",
      "url": "https://www.fdgwz.org.cn/forum/ewebeditor/uploadfile/2013/04/26/20130426095041166.pdf#page=21",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "前2.4.1 黃組 · 合36537",
      "url": "https://www.zdic.net/hans/%E5%8F%8D/jiaguwen",
      "note": "汉典字形资料 · 前2.4.1 黃組 · 合36537 · 字形 41_EF73；識印固定版本字体轮廓（oracle-2.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 善夫山鼎 · 集成2825",
      "url": "https://www.zdic.net/hans/%E5%8F%8D/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 善夫山鼎 · 集成2825 · 字形 31_EFD8；識印固定版本字体轮廓（bronze-2.woff2，slot 4）"
    },
    {
      "id": "witness-2",
      "label": "說文‧又部",
      "url": "https://www.zdic.net/hans/%E5%8F%8D/xiaozhuan",
      "note": "汉典字形资料 · 說文‧又部 · 字形 27_53CD；識印固定版本字体轮廓（seal-1.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲91",
      "url": "https://www.zdic.net/hans/%E5%8F%8D/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲91 · 字形 91_F0F2；識印固定版本字体轮廓（clerical-3.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "jujube",
  "title": "枣",
  "pinyin": "zǎo",
  "shortGloss": "枣树及其果实；酸枣。",
  "summary": "古文字棗的两组朿形上下重叠，表现枣树多刺；古人区分棗与并排两个朿形的棘。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "枣树及其果实；酸枣。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "八月打枣，十月收割稻谷。枣指枣树果实。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "八月剝棗，十月穫稻",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "枣",
    "棗",
    "zǎo"
  ],
  "parts": [
    "棗"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    ".23.10 合17444 賓組 · 續6",
    "oracle-45_EA1A",
    "戰國晚期 · 宜無戟 · 集成11112",
    "bronze-32_F17F",
    "說文‧朿部",
    "seal-27_68D7",
    "秦 · 五十二病方242",
    "clerical-92_EF73"
  ],
  "witnesses": [
    "jujube-oracle",
    "jujube-bronze",
    "jujube-seal",
    "jujube-clerical"
  ],
  "frames": [
    {
      "id": "glyph-jujube-oracle",
      "title": "甲骨文里的「棗」",
      "phase": "构形",
      "description": "此件甲骨字形可见两组上下重叠的枝刺形。",
      "visual": "character",
      "glyph": "jujube-oracle",
      "evidence": ".23.10 合17444 賓組 · 續6",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "jujube-oracle",
        "ratio": 0.3372093023255814,
        "boxes": [
          {
            "label": "上部朿形",
            "x": 10,
            "y": 0,
            "w": 80,
            "h": 49
          },
          {
            "label": "下部朿形",
            "x": 10,
            "y": 49,
            "w": 80,
            "h": 50
          }
        ]
      }
    },
    {
      "id": "glyph-jujube-bronze",
      "title": "金文里的「棗」",
      "phase": "字形",
      "description": "战国金文仍有上下叠置的枝木结构。",
      "visual": "character",
      "glyph": "jujube-bronze",
      "evidence": "戰國晚期 · 宜無戟 · 集成11112",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "jujube-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-jujube-seal",
      "title": "小篆里的「棗」",
      "phase": "字形",
      "description": "小篆从重朿，两组朿上下排列。",
      "visual": "character",
      "glyph": "jujube-seal",
      "evidence": "說文‧朿部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "jujube-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-jujube-clerical",
      "title": "隶书里的「棗」",
      "phase": "字形",
      "description": "秦代帛书笔画更接近隶书形态。",
      "visual": "character",
      "glyph": "jujube-clerical",
      "evidence": "秦 · 五十二病方242",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "jujube-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「棗」",
      "phase": "字义",
      "description": "八月打枣，十月收割稻谷。枣指枣树果实。",
      "display": "八月剝棗，十月穫稻",
      "visual": "text",
      "highlightChar": "棗",
      "evidence": "《诗经·豳风·七月》",
      "citations": [
        {
          "label": "《诗经·豳风·七月》",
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
      "text": "八月剝棗，十月穫稻",
      "citation": "《诗经·豳风·七月》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "八月剝棗，十月穫稻"
    }
  ],
  "relations": [
    {
      "label": "棗",
      "type": "繁体",
      "note": "繁体写作「棗」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 棗",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A3%97",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·豳风·七月》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A3%97",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": ".23.10 合17444 賓組 · 續6",
      "url": "https://www.zdic.net/hans/%E6%A3%97/jiaguwen",
      "note": "汉典字形资料 · .23.10 合17444 賓組 · 續6 · 字形 45_EA1A；識印固定版本字体轮廓（oracle-23.woff2，slot 0）"
    },
    {
      "id": "witness-1",
      "label": "戰國晚期 · 宜無戟 · 集成11112",
      "url": "https://www.zdic.net/hans/%E6%A3%97/jinwen",
      "note": "汉典字形资料 · 戰國晚期 · 宜無戟 · 集成11112 · 字形 32_F17F；識印固定版本字体轮廓（bronze-27.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧朿部",
      "url": "https://www.zdic.net/hans/%E6%A3%97/xiaozhuan",
      "note": "汉典字形资料 · 說文‧朿部 · 字形 27_68D7；識印固定版本字体轮廓（seal-21.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "秦 · 五十二病方242",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=92.EF73",
      "note": "汉典字形资料 · 秦 · 五十二病方242 · 字形 92_EF73；識印固定版本字体轮廓（clerical-35.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "parasol-tree",
  "title": "桐",
  "pinyin": "tóng",
  "shortGloss": "桐树，如梧桐、泡桐、油桐等。",
  "summary": "甲金文桐字由木形与同形声符组合，指桐树；古代诗文中的桐常指梧桐。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "桐树，如梧桐、泡桐、油桐等。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "在桐地留宿，没有灾祸。桐在这里是地名。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "于桐宿，亡災",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "桐",
    "tóng"
  ],
  "parts": [
    "桐"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "乙9067 𠂤組 · 合20975",
    "oracle-42_EB11",
    "西周晚期 · 翏生盨 · 集成4459",
    "bronze-32_E966",
    "說文‧木部",
    "seal-27_6850",
    "西漢 · 老子乙前100下",
    "clerical-92_E73B"
  ],
  "witnesses": [
    "parasol-tree-oracle",
    "parasol-tree-bronze",
    "parasol-tree-seal",
    "parasol-tree-clerical"
  ],
  "frames": [
    {
      "id": "glyph-parasol-tree-oracle",
      "title": "甲骨文里的「桐」",
      "phase": "构形",
      "description": "此件甲骨摹本的木形在上，同形在下；早期同字有从口或不从口的不同形体。",
      "visual": "character",
      "glyph": "parasol-tree-oracle",
      "evidence": "乙9067 𠂤組 · 合20975",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "parasol-tree-oracle",
        "ratio": 0.32118999533944387,
        "boxes": [
          {
            "label": "上部木形",
            "x": 10,
            "y": 0,
            "w": 80,
            "h": 50
          },
          {
            "label": "下部同形",
            "x": 9,
            "y": 52,
            "w": 82,
            "h": 47
          }
        ]
      }
    },
    {
      "id": "glyph-parasol-tree-bronze",
      "title": "金文里的「桐」",
      "phase": "字形",
      "description": "西周晚期金文将木形与同形上下组合。",
      "visual": "character",
      "glyph": "parasol-tree-bronze",
      "evidence": "西周晚期 · 翏生盨 · 集成4459",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "parasol-tree-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-parasol-tree-seal",
      "title": "小篆里的「桐」",
      "phase": "字形",
      "description": "小篆的木、同为左右结构。",
      "visual": "character",
      "glyph": "parasol-tree-seal",
      "evidence": "說文‧木部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "parasol-tree-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-parasol-tree-clerical",
      "title": "隶书里的「桐」",
      "phase": "字形",
      "description": "西汉帛书的桐字呈隶书形态。",
      "visual": "character",
      "glyph": "parasol-tree-clerical",
      "evidence": "西漢 · 老子乙前100下",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "parasol-tree-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「桐」",
      "phase": "字义",
      "description": "在桐地留宿，没有灾祸。桐在这里是地名。",
      "display": "于桐宿，亡災",
      "visual": "text",
      "highlightChar": "桐",
      "evidence": "《屯南》2152",
      "citations": [
        {
          "label": "《屯南》2152",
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
      "text": "于桐宿，亡災",
      "citation": "《屯南》2152",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "于桐宿，亡災"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 桐",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A1%90",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《屯南》2152",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A1%90",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "乙9067 𠂤組 · 合20975",
      "url": "https://www.zdic.net/hans/%E6%A1%90/jiaguwen",
      "note": "汉典字形资料 · 乙9067 𠂤組 · 合20975 · 字形 42_EB11；識印固定版本字体轮廓（oracle-9.woff2，slot 0）"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 翏生盨 · 集成4459",
      "url": "https://www.zdic.net/hans/%E6%A1%90/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 翏生盨 · 集成4459 · 字形 32_E966；識印固定版本字体轮廓（bronze-9.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧木部",
      "url": "https://www.zdic.net/hans/%E6%A1%90/xiaozhuan",
      "note": "汉典字形资料 · 說文‧木部 · 字形 27_6850；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前100下",
      "url": "https://www.zdic.net/hans/%E6%A1%90/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前100下 · 字形 92_E73B；識印固定版本字体轮廓（clerical-13.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push({
  "id": "arrow",
  "title": "矢",
  "pinyin": "shǐ",
  "shortGloss": "箭矢；也用作誓言之义。",
  "summary": "矢的古文字取箭矢的外形。箭头、箭身与末端的羽形是理解早期字形的线索。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "箭矢；也用作誓言之义。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "卜辞记录物品，其中矢指箭矢；原辞残缺。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "圅五十，矢……",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "矢",
    "shǐ"
  ],
  "parts": [
    "矢"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0402",
    "西周早期 · 小盂鼎 · 集成2839 · 由已核验字体轮廓导出",
    "說文‧矢部 · 由已核验字体轮廓导出",
    "西漢 · 武威簡.燕禮51 · 由已核验字体轮廓导出",
    "《甲骨文合集》36481正"
  ],
  "witnesses": [
    "arrow-oracle",
    "arrow-bronze",
    "arrow-seal",
    "arrow-clerical"
  ],
  "frames": [
    {
      "id": "glyph-arrow-oracle",
      "title": "甲骨文里的「矢」",
      "phase": "构形",
      "description": "此甲骨文摹本，上端为箭头形，中部为竖长线，下端有交错的线形。",
      "glyph": "arrow-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0402",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "arrow-oracle",
        "ratio": 2.176470588235294,
        "boxes": [
          {
            "label": "箭头形",
            "x": 16,
            "y": 6,
            "w": 69,
            "h": 31
          },
          {
            "label": "末端",
            "x": 20,
            "y": 60,
            "w": 57,
            "h": 32
          }
        ]
      }
    },
    {
      "id": "glyph-arrow-bronze",
      "title": "金文里的「矢」",
      "phase": "字形",
      "description": "西周早期小盂鼎上的矢字为金文字例。",
      "glyph": "arrow-bronze",
      "visual": "character",
      "evidence": "西周早期 · 小盂鼎 · 集成2839 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "arrow-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-arrow-seal",
      "title": "小篆里的「矢」",
      "phase": "字形",
      "description": "《说文》矢部小篆，笔画逐渐规整。",
      "glyph": "arrow-seal",
      "visual": "character",
      "evidence": "說文‧矢部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "arrow-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-arrow-clerical",
      "title": "隶书里的「矢」",
      "phase": "字形",
      "description": "西汉武威礼仪简所见隶书矢字。",
      "glyph": "arrow-clerical",
      "visual": "character",
      "evidence": "西漢 · 武威簡.燕禮51 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "arrow-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「矢」",
      "phase": "字义",
      "description": "卜辞记录物品，其中矢指箭矢；原辞残缺。",
      "display": "圅五十，矢……",
      "visual": "text",
      "highlightChar": "矢",
      "evidence": "《甲骨文合集》36481正",
      "citations": [
        {
          "label": "《甲骨文合集》36481正",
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
      "text": "圅五十，矢……",
      "citation": "《甲骨文合集》36481正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "圅五十，矢……"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 矢",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9F%A2",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》36481正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9F%A2",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0402",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0402.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「矢」，编号 0402；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 小盂鼎 · 集成2839 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%9F%A2/jinwen",
      "note": "汉典字形资料 · 西周早期 · 小盂鼎 · 集成2839 · 字形 32_E784；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-8.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧矢部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%9F%A2/xiaozhuan",
      "note": "汉典字形资料 · 說文‧矢部 · 字形 27_77E2；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 武威簡.燕禮51 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%9F%A2/lishu",
      "note": "汉典字形资料 · 西漢 · 武威簡.燕禮51 · 字形 92_E4C7；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-11.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "ancient-ge",
  "title": "戈",
  "pinyin": "gē",
  "shortGloss": "古代兵器名；后来也用来指战争。",
  "summary": "戈的古字表现有长柄的横刃兵器形象，甲金文的具体写法各异。后来干戈、息戈等词的戈也与战争有关。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古代兵器名；后来也用来指战争。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这句话表示停息武事和战争。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "偃武息戈",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "戈",
    "gē"
  ],
  "parts": [
    "戈"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0908",
    "商代晚期 · 戈鼎 · 集成1206 · 由已核验字体轮廓导出",
    "說文‧戈部 · 由已核验字体轮廓导出",
    "漢印徵 · 由已核验字体轮廓导出",
    "《后汉书·公孙述传》"
  ],
  "witnesses": [
    "ancient-ge-oracle",
    "ancient-ge-bronze",
    "ancient-ge-seal",
    "ancient-ge-clerical"
  ],
  "frames": [
    {
      "id": "glyph-ancient-ge-oracle",
      "title": "甲骨文里的「戈」",
      "phase": "构形",
      "description": "甲骨文摹本呈横画和斜长线相交的形态。",
      "glyph": "ancient-ge-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0908",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "ancient-ge-oracle",
        "ratio": 1.5217391304347827,
        "boxes": [
          {
            "label": "横伸的轮廓",
            "x": 10,
            "y": 9,
            "w": 79,
            "h": 37
          },
          {
            "label": "斜长线",
            "x": 33,
            "y": 35,
            "w": 57,
            "h": 57
          }
        ]
      }
    },
    {
      "id": "glyph-ancient-ge-bronze",
      "title": "金文里的「戈」",
      "phase": "字形",
      "description": "商代晚期戈鼎铭文的戈是另一件古文字实例。",
      "glyph": "ancient-ge-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 戈鼎 · 集成1206 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "ancient-ge-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-ancient-ge-seal",
      "title": "小篆里的「戈」",
      "phase": "字形",
      "description": "《说文》戈部小篆表现出规整的长画与交叉短画。",
      "glyph": "ancient-ge-seal",
      "visual": "character",
      "evidence": "說文‧戈部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "ancient-ge-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-ancient-ge-clerical",
      "title": "隶书里的「戈」",
      "phase": "字形",
      "description": "汉印所见的戈呈隶书字形。",
      "glyph": "ancient-ge-clerical",
      "visual": "character",
      "evidence": "漢印徵 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "ancient-ge-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「戈」",
      "phase": "字义",
      "description": "这句话表示停息武事和战争。",
      "display": "偃武息戈",
      "visual": "text",
      "highlightChar": "戈",
      "evidence": "《后汉书·公孙述传》",
      "citations": [
        {
          "label": "《后汉书·公孙述传》",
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
      "text": "偃武息戈",
      "citation": "《后汉书·公孙述传》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "偃武息戈"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 戈",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%88%88",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《后汉书·公孙述传》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%88%88",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0908",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0908.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「戈」，编号 0908；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 戈鼎 · 集成1206 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%88%88/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 戈鼎 · 集成1206 · 字形 33_F33A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-2.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧戈部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%88%88/xiaozhuan",
      "note": "汉典字形资料 · 說文‧戈部 · 字形 27_6208；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "漢印徵 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%88%88/lishu",
      "note": "汉典字形资料 · 漢印徵 · 字形 93_F82B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-3.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "spoon",
  "title": "匕",
  "pinyin": "bǐ",
  "shortGloss": "古代取食的匙；也用来指匕首。",
  "summary": "匕的早期构形有匍伏或侧卧人形说，也有匕匙象形说；甲金文中已见与妣、匕匙相关的不同用法。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古代取食的匙；也用来指匕首。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "乍读作作，铭文中的匕是盛取食物的匙。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "仲柟父乍匕，永寶用",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "匕",
    "bǐ"
  ],
  "parts": [
    "匕"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0615",
    "西周中期 · 微伯𤼈匕 · 集成972 · 由已核验字体轮廓导出",
    "說文‧匕部 · 由已核验字体轮廓导出",
    "西漢 · 武威簡.有司10 · 由已核验字体轮廓导出",
    "仲柟父匕"
  ],
  "witnesses": [
    "spoon-oracle",
    "spoon-bronze",
    "spoon-seal",
    "spoon-clerical"
  ],
  "frames": [
    {
      "id": "glyph-spoon-oracle",
      "title": "甲骨文里的「匕」",
      "phase": "构形",
      "description": "该摹本由折曲的长形和上部短笔组成。有关取象有不同解释。",
      "glyph": "spoon-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0615",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "spoon-oracle",
        "ratio": 2.1875,
        "boxes": [
          {
            "label": "折曲的轮廓",
            "x": 17,
            "y": 6,
            "w": 67,
            "h": 87
          }
        ]
      }
    },
    {
      "id": "glyph-spoon-bronze",
      "title": "金文里的「匕」",
      "phase": "字形",
      "description": "西周中期微伯𤼈匕的金文是器物铭文字例。",
      "glyph": "spoon-bronze",
      "visual": "character",
      "evidence": "西周中期 · 微伯𤼈匕 · 集成972 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "spoon-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-spoon-seal",
      "title": "小篆里的「匕」",
      "phase": "字形",
      "description": "《说文》匕部小篆，笔画较简洁。",
      "glyph": "spoon-seal",
      "visual": "character",
      "evidence": "說文‧匕部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "spoon-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-spoon-clerical",
      "title": "隶书里的「匕」",
      "phase": "字形",
      "description": "西汉武威简的匕为隶书书写实例。",
      "glyph": "spoon-clerical",
      "visual": "character",
      "evidence": "西漢 · 武威簡.有司10 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "spoon-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「匕」",
      "phase": "字义",
      "description": "乍读作作，铭文中的匕是盛取食物的匙。",
      "display": "仲柟父乍匕，永寶用",
      "visual": "text",
      "highlightChar": "匕",
      "evidence": "仲柟父匕",
      "citations": [
        {
          "label": "仲柟父匕",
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
      "text": "仲柟父乍匕，永寶用",
      "citation": "仲柟父匕",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "仲柟父乍匕，永寶用"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 匕",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8C%95",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "仲柟父匕",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8C%95",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0615",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0615.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「匕」，编号 0615；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周中期 · 微伯𤼈匕 · 集成972 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8C%95/jinwen",
      "note": "汉典字形资料 · 西周中期 · 微伯𤼈匕 · 集成972 · 字形 33_E068；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-14.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧匕部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8C%95/xiaozhuan",
      "note": "汉典字形资料 · 說文‧匕部 · 字形 27_5315；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-7.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 武威簡.有司10 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8C%95/lishu",
      "note": "汉典字形资料 · 西漢 · 武威簡.有司10 · 字形 92_F815；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-18.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "axe",
  "title": "斧",
  "pinyin": "fǔ",
  "shortGloss": "斧头；砍伐或劈木的工具。古代也曾用作兵器。",
  "summary": "甲骨文的斧有象形写法，后来常写作从斤、父声的形声字。金文与小篆可见由这些部件组成的字形。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "斧头；砍伐或劈木的工具。古代也曾用作兵器。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的斧用于人名。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "公子土斧",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "斧",
    "fǔ"
  ],
  "parts": [
    "斧"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0995",
    "春秋 · 呂大叔斧 · 集成11787 · 由已核验字体轮廓导出",
    "說文‧斤部 · 由已核验字体轮廓导出",
    "西漢 · 孫臏19 · 由已核验字体轮廓导出",
    "公孙灶壶"
  ],
  "witnesses": [
    "axe-oracle",
    "axe-bronze",
    "axe-seal",
    "axe-clerical"
  ],
  "frames": [
    {
      "id": "glyph-axe-oracle",
      "title": "甲骨文里的「斧」",
      "phase": "构形",
      "description": "此甲骨文归字摹本呈左右组合形态，可见早期复合构形。",
      "glyph": "axe-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0995",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "axe-oracle",
        "ratio": 1.434782608695652,
        "boxes": [
          {
            "label": "左侧形体",
            "x": 10,
            "y": 8,
            "w": 42,
            "h": 82
          },
          {
            "label": "右侧形体",
            "x": 52,
            "y": 18,
            "w": 43,
            "h": 75
          }
        ]
      }
    },
    {
      "id": "glyph-axe-bronze",
      "title": "金文里的「斧」",
      "phase": "字形",
      "description": "春秋时期呂大叔斧的金文是斧字的实例。",
      "glyph": "axe-bronze",
      "visual": "character",
      "evidence": "春秋 · 呂大叔斧 · 集成11787 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "axe-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-axe-seal",
      "title": "小篆里的「斧」",
      "phase": "字形",
      "description": "《说文》斤部小篆，从斤，父声。",
      "glyph": "axe-seal",
      "visual": "character",
      "evidence": "說文‧斤部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "axe-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-axe-clerical",
      "title": "隶书里的「斧」",
      "phase": "字形",
      "description": "西汉银雀山竹简《孙膑兵法》中的斧为隶书字例。",
      "glyph": "axe-clerical",
      "visual": "character",
      "evidence": "西漢 · 孫臏19 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "axe-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「斧」",
      "phase": "字义",
      "description": "这里的斧用于人名。",
      "display": "公子土斧",
      "visual": "text",
      "highlightChar": "斧",
      "evidence": "公孙灶壶",
      "citations": [
        {
          "label": "公孙灶壶",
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
      "text": "公子土斧",
      "citation": "公孙灶壶",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "公子土斧"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 斧",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%96%A7",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "公孙灶壶",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%96%A7",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0995",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0995.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「斧」，编号 0995；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "春秋 · 呂大叔斧 · 集成11787 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%96%A7/jinwen",
      "note": "汉典字形资料 · 春秋 · 呂大叔斧 · 集成11787 · 字形 34_E330；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-2.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧斤部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%96%A7/xiaozhuan",
      "note": "汉典字形资料 · 說文‧斤部 · 字形 27_65A7；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 孫臏19 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%96%A7/lishu",
      "note": "汉典字形资料 · 西漢 · 孫臏19 · 字形 94_E921；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-3.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "minister",
  "title": "臣",
  "pinyin": "chén",
  "shortGloss": "臣子；君主的臣属。",
  "summary": "早期臣字常释作竖立的眼睛、张目直视的形象，后借作奴隶、臣僚等义。表示瞪视的字后来多写作瞋。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "臣子；君主的臣属。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "此处小臣是职官名，命众人耕作。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "小臣令眾黍",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "臣",
    "chén"
  ],
  "parts": [
    "臣"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0219",
    "西周早期 · 臣辰父乙鼎 · 集成2004 · 由已核验字体轮廓导出",
    "說文‧臣部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲後395 · 由已核验字体轮廓导出",
    "《甲骨文合集》12"
  ],
  "witnesses": [
    "minister-oracle",
    "minister-bronze",
    "minister-seal",
    "minister-clerical"
  ],
  "frames": [
    {
      "id": "glyph-minister-oracle",
      "title": "甲骨文里的「臣」",
      "phase": "构形",
      "description": "这件归字摹本为竖长的折线轮廓，中部另有短画；有学者把甲金文臣形解释为竖立的眼睛。",
      "glyph": "minister-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0219",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "minister-oracle",
        "ratio": 1.7619047619047619,
        "boxes": [
          {
            "label": "竖向轮廓",
            "x": 11,
            "y": 8,
            "w": 76,
            "h": 86
          },
          {
            "label": "中部短画",
            "x": 13,
            "y": 36,
            "w": 61,
            "h": 36
          }
        ]
      }
    },
    {
      "id": "glyph-minister-bronze",
      "title": "金文里的「臣」",
      "phase": "字形",
      "description": "西周早期臣辰父乙鼎铭文的臣是金文实例。",
      "glyph": "minister-bronze",
      "visual": "character",
      "evidence": "西周早期 · 臣辰父乙鼎 · 集成2004 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "minister-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-minister-seal",
      "title": "小篆里的「臣」",
      "phase": "字形",
      "description": "《说文》臣部小篆，竖向眼形写得较规整。",
      "glyph": "minister-seal",
      "visual": "character",
      "evidence": "說文‧臣部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "minister-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-minister-clerical",
      "title": "隶书里的「臣」",
      "phase": "字形",
      "description": "西汉马王堆帛书《老子》中的臣字，是隶书实例。",
      "glyph": "minister-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲後395 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "minister-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「臣」",
      "phase": "字义",
      "description": "此处小臣是职官名，命众人耕作。",
      "display": "小臣令眾黍",
      "visual": "text",
      "highlightChar": "臣",
      "evidence": "《甲骨文合集》12",
      "citations": [
        {
          "label": "《甲骨文合集》12",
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
      "text": "小臣令眾黍",
      "citation": "《甲骨文合集》12",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "小臣令眾黍"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 臣",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%87%A3",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》12",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%87%A3",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0219",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0219.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「臣」，编号 0219；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 臣辰父乙鼎 · 集成2004 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%87%A3/jinwen",
      "note": "汉典字形资料 · 西周早期 · 臣辰父乙鼎 · 集成2004 · 字形 31_F145；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-0.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧臣部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%87%A3/xiaozhuan",
      "note": "汉典字形资料 · 說文‧臣部 · 字形 27_81E3；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-0.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲後395 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%87%A3/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後395 · 字形 91_F1AA；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-1.woff2，slot 1）"
    }
  ]
});

window.ANCIENT_ENTRIES.push(
{
  "id": "take",
  "title": "取",
  "pinyin": "qǔ",
  "shortGloss": "拿取；取得；选取。",
  "summary": "甲金文由耳形和手形「又」构成，学者联系古代以耳计功的习惯解释其构形。取的字义后来扩展至一般的取得、选择等。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "拿取；取得；选取。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "选取良好的铜材；取在这里表示选取。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "取厥吉金",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "取",
    "qǔ"
  ],
  "parts": [
    "取"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲145 · 合20571",
    "oracle-41_EFBF",
    "春秋早期 · 晉姜鼎 · 集成2826",
    "bronze-35_F234",
    "說文‧又部",
    "seal-27_53D6",
    "西漢 · 老子甲49",
    "clerical-91_F10D"
  ],
  "witnesses": [
    "take-oracle",
    "take-bronze",
    "take-seal",
    "take-clerical"
  ],
  "frames": [
    {
      "id": "glyph-take-oracle",
      "title": "甲骨文里的「取」",
      "phase": "构形",
      "description": "合20571甲骨字例，耳形与手形是构形线索。",
      "visual": "character",
      "glyph": "take-oracle",
      "evidence": "甲145 · 合20571",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "take-oracle",
        "ratio": 1.4953462207221029,
        "boxes": [
          {
            "label": "又：手形",
            "x": 0,
            "y": 14,
            "w": 57,
            "h": 84
          },
          {
            "label": "耳形",
            "x": 53,
            "y": 0,
            "w": 46,
            "h": 94
          }
        ]
      }
    },
    {
      "id": "glyph-take-bronze",
      "title": "金文里的「取」",
      "phase": "字形",
      "description": "春秋早期晋姜鼎集成2826的取字，铭文中「取厥吉金」表示选取良好的铜材。",
      "visual": "character",
      "glyph": "take-bronze",
      "evidence": "春秋早期 · 晉姜鼎 · 集成2826",
      "sourceIds": [
        "form-and-meaning",
        "witness-1",
        "ancient-example"
      ],
      "compareWith": "take-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-take-seal",
      "title": "小篆里的「取」",
      "phase": "字形",
      "description": "《说文》小篆取，释捕取也，从又从耳。",
      "visual": "character",
      "glyph": "take-seal",
      "evidence": "說文‧又部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "take-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-take-clerical",
      "title": "隶书里的「取」",
      "phase": "字形",
      "description": "西汉老子甲49所载取字，从耳与又的轮廓仍可观察。",
      "visual": "character",
      "glyph": "take-clerical",
      "evidence": "西漢 · 老子甲49",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "take-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「取」",
      "phase": "字义",
      "description": "选取良好的铜材；取在这里表示选取。",
      "display": "取厥吉金",
      "visual": "text",
      "highlightChar": "取",
      "evidence": "晋姜鼎，《殷周金文集成》2826",
      "citations": [
        {
          "label": "晋姜鼎，《殷周金文集成》2826",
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
      "text": "取厥吉金",
      "citation": "晋姜鼎，《殷周金文集成》2826",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "取厥吉金"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 取",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%96",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "晋姜鼎，《殷周金文集成》2826",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%96",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲145 · 合20571",
      "url": "https://www.zdic.net/hans/%E5%8F%96/jiaguwen",
      "note": "汉典字形资料 · 甲145 · 合20571 · 字形 41_EFBF；識印固定版本字体轮廓（oracle-7.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "春秋早期 · 晉姜鼎 · 集成2826",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=35.F234",
      "note": "汉典字形资料 · 春秋早期 · 晉姜鼎 · 集成2826 · 字形 35_F234；識印固定版本字体轮廓（bronze-7.woff2，slot 6）"
    },
    {
      "id": "witness-2",
      "label": "說文‧又部",
      "url": "https://www.zdic.net/hans/%E5%8F%96/xiaozhuan",
      "note": "汉典字形资料 · 說文‧又部 · 字形 27_53D6；識印固定版本字体轮廓（seal-4.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲49",
      "url": "https://www.zdic.net/hans/%E5%8F%96/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲49 · 字形 91_F10D；識印固定版本字体轮廓（clerical-10.woff2，slot 0）"
    }
  ]
},
{
  "id": "prostrate",
  "title": "伏",
  "pinyin": "fú",
  "shortGloss": "趴伏；俯伏；隐藏。",
  "summary": "甲骨文字形像一人伏地，金文加入犬形。对增加犬形的解释有不同说法，但都与趴伏相关。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "趴伏；俯伏；隐藏。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "臣恭敬地思念、考虑；伏在这里表示谦恭。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "臣伏念",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "伏",
    "fú"
  ],
  "parts": [
    "伏"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "合14295 歷間 · 合14295",
    "oracle-44_E239",
    "西周早期 · 史伏作父乙尊 · 集成5897",
    "bronze-32_F817",
    "說文‧人部",
    "seal-27_4F0F",
    "東漢 · 史晨碑",
    "clerical-92_F777"
  ],
  "witnesses": [
    "prostrate-oracle",
    "prostrate-bronze",
    "prostrate-seal",
    "prostrate-clerical"
  ],
  "frames": [
    {
      "id": "glyph-prostrate-oracle",
      "title": "甲骨文里的「伏」",
      "phase": "构形",
      "description": "合14295甲骨字例，形似俯伏的人。",
      "visual": "character",
      "glyph": "prostrate-oracle",
      "evidence": "合14295 歷間 · 合14295",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "prostrate-oracle",
        "ratio": 0.7298951048951049,
        "boxes": [
          {
            "label": "俯身人形",
            "x": 2,
            "y": 0,
            "w": 96,
            "h": 99
          }
        ]
      }
    },
    {
      "id": "glyph-prostrate-bronze",
      "title": "金文里的「伏」",
      "phase": "字形",
      "description": "西周早期史伏作父乙尊集成5897的伏字，增加了犬形。",
      "visual": "character",
      "glyph": "prostrate-bronze",
      "evidence": "西周早期 · 史伏作父乙尊 · 集成5897",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "prostrate-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-prostrate-seal",
      "title": "小篆里的「伏」",
      "phase": "字形",
      "description": "《说文》小篆伏，从人从犬。",
      "visual": "character",
      "glyph": "prostrate-seal",
      "evidence": "說文‧人部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "prostrate-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-prostrate-clerical",
      "title": "隶书里的「伏」",
      "phase": "字形",
      "description": "东汉史晨碑所载伏字，碑文「臣伏念」以伏表示恭敬。",
      "visual": "character",
      "glyph": "prostrate-clerical",
      "evidence": "東漢 · 史晨碑",
      "sourceIds": [
        "form-and-meaning",
        "witness-3",
        "ancient-example"
      ],
      "compareWith": "prostrate-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「伏」",
      "phase": "字义",
      "description": "臣恭敬地思念、考虑；伏在这里表示谦恭。",
      "display": "臣伏念",
      "visual": "text",
      "highlightChar": "伏",
      "evidence": "史晨碑，东汉建宁二年",
      "citations": [
        {
          "label": "史晨碑，东汉建宁二年",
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
      "text": "臣伏念",
      "citation": "史晨碑，东汉建宁二年",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "臣伏念"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 伏",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BC%8F",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "史晨碑，东汉建宁二年",
      "url": "https://w9.ihp.sinica.edu.tw/wenwu/posts/291",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "合14295 歷間 · 合14295",
      "url": "https://www.zdic.net/hans/%E4%BC%8F/jiaguwen",
      "note": "汉典字形资料 · 合14295 歷間 · 合14295 · 字形 44_E239；識印固定版本字体轮廓（oracle-2.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 史伏作父乙尊 · 集成5897",
      "url": "https://www.zdic.net/hans/%E4%BC%8F/jinwen",
      "note": "汉典字形资料 · 西周早期 · 史伏作父乙尊 · 集成5897 · 字形 32_F817；識印固定版本字体轮廓（bronze-2.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧人部",
      "url": "https://www.zdic.net/hans/%E4%BC%8F/xiaozhuan",
      "note": "汉典字形资料 · 說文‧人部 · 字形 27_4F0F；識印固定版本字体轮廓（seal-1.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "東漢 · 史晨碑",
      "url": "https://www.zdic.net/hans/%E4%BC%8F/lishu",
      "note": "汉典字形资料 · 東漢 · 史晨碑 · 字形 92_F777；識印固定版本字体轮廓（clerical-3.woff2，slot 2）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "sacrifice",
  "title": "祭",
  "pinyin": "jì",
  "shortGloss": "向神灵、祖先献祭。",
  "summary": "甲骨字形把手与肉形组合，表示手持牲肉献祭；后期增加表示神主祭牌的示形，强调祭祀。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "向神灵、祖先献祭。",
      "sourceId": "cuhk-sacrifice",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "用来祭祀我的先祖。",
      "sourceId": "cuhk-sacrifice",
      "frame": 4,
      "highlight": "以祭我皇祖",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "祭",
    "ji"
  ],
  "parts": [
    "又",
    "肉",
    "示"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0017",
    "西周 · 史喜鼎 · 集成2473 · 由已核验字体轮廓导出",
    "說文‧示部 · 由已核验字体轮廓导出",
    "西漢 · 縱橫家書195 · 由已核验字体轮廓导出",
    "欒書缶铭文"
  ],
  "witnesses": [
    "sacrifice-oracle",
    "sacrifice-bronze",
    "sacrifice-seal",
    "sacrifice-clerical"
  ],
  "frames": [
    {
      "id": "glyph-sacrifice-oracle",
      "title": "甲骨文里的「祭」",
      "phase": "构形",
      "description": "甲骨字形把手与肉形组合，表示手持牲肉献祭；后期增加表示神主祭牌的示形，强调祭祀。",
      "glyph": "sacrifice-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "sacrifice-oracle",
        "ratio": 0.675,
        "boxes": [
          {
            "label": "手持祭物",
            "x": 10,
            "y": 9,
            "w": 78,
            "h": 82
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0017",
      "sourceIds": [
        "cuhk-sacrifice",
        "artifact-sacrifice-oracle"
      ]
    },
    {
      "id": "glyph-sacrifice-bronze",
      "title": "金文里的「祭」",
      "phase": "字形",
      "description": "观察西周 · 史喜鼎 · 集成2473的字形，与甲骨字形实例对照。",
      "glyph": "sacrifice-bronze",
      "visual": "character",
      "compareWith": "sacrifice-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周 · 史喜鼎 · 集成2473 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-sacrifice",
        "artifact-sacrifice-bronze"
      ]
    },
    {
      "id": "glyph-sacrifice-seal",
      "title": "小篆里的「祭」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "sacrifice-seal",
      "visual": "character",
      "compareWith": "sacrifice-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧示部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-sacrifice",
        "artifact-sacrifice-seal"
      ]
    },
    {
      "id": "glyph-sacrifice-clerical",
      "title": "隶书里的「祭」",
      "phase": "字形",
      "description": "隶书材料中的祭字线条平直化，笔画书写布局不同。",
      "glyph": "sacrifice-clerical",
      "visual": "character",
      "compareWith": "sacrifice-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 縱橫家書195 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-sacrifice",
        "artifact-sacrifice-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「祭」",
      "phase": "字义",
      "description": "用来祭祀我的先祖。",
      "display": "以祭我皇祖",
      "visual": "text",
      "highlightChar": "祭",
      "evidence": "欒書缶铭文",
      "citations": [
        {
          "label": "欒書缶铭文",
          "sourceId": "cuhk-sacrifice"
        }
      ],
      "sourceIds": [
        "cuhk-sacrifice"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "以祭我皇祖",
      "citation": "欒書缶铭文",
      "sourceId": "cuhk-sacrifice",
      "frame": 4,
      "highlight": "以祭我皇祖"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-sacrifice",
      "label": "香港中文大学《汉语多功能字库》· 祭",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A5%AD",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-sacrifice-oracle",
      "label": "档案归字摹本 · JGW 0017",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0017.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「祭」，编号 0017；原始 SVG 未改动"
    },
    {
      "id": "artifact-sacrifice-bronze",
      "label": "西周 · 史喜鼎 · 集成2473 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A5%AD/jinwen",
      "note": "档案材料 · 西周 · 史喜鼎 · 集成2473 · 字形 31_E0E6；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-4.woff2，slot 0）"
    },
    {
      "id": "artifact-sacrifice-seal",
      "label": "說文‧示部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A5%AD/xiaozhuan",
      "note": "档案材料 · 說文‧示部 · 字形 27_796D；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-2.woff2，slot 0）"
    },
    {
      "id": "artifact-sacrifice-clerical",
      "label": "西漢 · 縱橫家書195 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A5%AD/lishu",
      "note": "档案材料 · 西漢 · 縱橫家書195 · 字形 91_E106；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-5.woff2，slot 0）"
    }
  ]
},
{
  "id": "separate",
  "title": "解",
  "pinyin": "jiě",
  "shortGloss": "分解、离析；后来也指解除、解释。",
  "summary": "甲骨文所见牛角、牛形和双手的构件常释为分离牛角；后来手形有改为刀形的写法。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "分解、离析；后来也指解除、解释。",
      "sourceId": "cuhk-separate",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "国人丧失意志，人心离散。原简的沮字按释读写出。",
      "sourceId": "cuhk-separate",
      "frame": 4,
      "highlight": "邦人其𣻐（沮）志解體",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "解",
    "jie"
  ],
  "parts": [
    "角",
    "牛",
    "刀"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0335",
    "西周早期 · 解子甗 · 集成874 · 由已核验字体轮廓导出",
    "說文‧角部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲100 · 由已核验字体轮廓导出",
    "《上博竹书八·王居》简3"
  ],
  "witnesses": [
    "separate-oracle",
    "separate-bronze",
    "separate-seal",
    "separate-clerical"
  ],
  "frames": [
    {
      "id": "glyph-separate-oracle",
      "title": "甲骨文里的「解」",
      "phase": "构形",
      "description": "甲骨文所见牛角、牛形和双手的构件常释为分离牛角；后来手形有改为刀形的写法。",
      "glyph": "separate-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "separate-oracle",
        "ratio": 0.5945945945945946,
        "boxes": [
          {
            "label": "牛角与手形",
            "x": 12,
            "y": 7,
            "w": 76,
            "h": 86
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0335",
      "sourceIds": [
        "cuhk-separate",
        "artifact-separate-oracle"
      ]
    },
    {
      "id": "glyph-separate-bronze",
      "title": "金文里的「解」",
      "phase": "字形",
      "description": "观察西周早期 · 解子甗 · 集成874的字形，与甲骨字形实例对照。",
      "glyph": "separate-bronze",
      "visual": "character",
      "compareWith": "separate-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 解子甗 · 集成874 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-separate",
        "artifact-separate-bronze"
      ]
    },
    {
      "id": "glyph-separate-seal",
      "title": "小篆里的「解」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "separate-seal",
      "visual": "character",
      "compareWith": "separate-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧角部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-separate",
        "artifact-separate-seal"
      ]
    },
    {
      "id": "glyph-separate-clerical",
      "title": "隶书里的「解」",
      "phase": "字形",
      "description": "隶书材料中的解字线条平直化，笔画书写布局不同。",
      "glyph": "separate-clerical",
      "visual": "character",
      "compareWith": "separate-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子甲100 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-separate",
        "artifact-separate-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「解」",
      "phase": "字义",
      "description": "国人丧失意志，人心离散。原简的沮字按释读写出。",
      "display": "邦人其𣻐（沮）志解體",
      "visual": "text",
      "highlightChar": "解",
      "evidence": "《上博竹书八·王居》简3",
      "citations": [
        {
          "label": "《上博竹书八·王居》简3",
          "sourceId": "cuhk-separate"
        }
      ],
      "sourceIds": [
        "cuhk-separate"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "邦人其𣻐（沮）志解體",
      "citation": "《上博竹书八·王居》简3",
      "sourceId": "cuhk-separate",
      "frame": 4,
      "highlight": "邦人其𣻐（沮）志解體"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-separate",
      "label": "香港中文大学《汉语多功能字库》· 解",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%A7%A3",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-separate-oracle",
      "label": "档案归字摹本 · JGW 0335",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0335.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「解」，编号 0335；原始 SVG 未改动"
    },
    {
      "id": "artifact-separate-bronze",
      "label": "西周早期 · 解子甗 · 集成874 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%A7%A3/jinwen",
      "note": "档案材料 · 西周早期 · 解子甗 · 集成874 · 字形 32_E0C7；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-4.woff2，slot 0）"
    },
    {
      "id": "artifact-separate-seal",
      "label": "說文‧角部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%A7%A3/xiaozhuan",
      "note": "档案材料 · 說文‧角部 · 字形 27_89E3；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-2.woff2，slot 0）"
    },
    {
      "id": "artifact-separate-clerical",
      "label": "西漢 · 老子甲100 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%A7%A3/lishu",
      "note": "档案材料 · 西漢 · 老子甲100 · 字形 92_E04C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-6.woff2，slot 0）"
    }
  ]
},
{
  "id": "beauty",
  "title": "美",
  "pinyin": "měi",
  "shortGloss": "美好、好看，也可指美味。",
  "summary": "一种古文字解释认为早期美字画出人佩戴角或羽毛等头饰，表现审美；《说文》则以羊大释美甘。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "美好、好看，也可指美味。",
      "sourceId": "cuhk-beauty",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "美好与丑恶，两者相差多少？",
      "sourceId": "cuhk-beauty",
      "frame": 4,
      "highlight": "美與惡，其相去何若？",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "美",
    "mei"
  ],
  "parts": [
    "大",
    "羊"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0290",
    "西周早期 · 美爵 · 集成9087 · 由已核验字体轮廓导出",
    "說文‧羊部 · 由已核验字体轮廓导出",
    "秦 · 五十二病方234 · 由已核验字体轮廓导出",
    "《马王堆帛书·老子甲本》第128行"
  ],
  "witnesses": [
    "beauty-oracle",
    "beauty-bronze",
    "beauty-seal",
    "beauty-clerical"
  ],
  "frames": [
    {
      "id": "glyph-beauty-oracle",
      "title": "甲骨文里的「美」",
      "phase": "构形",
      "description": "一种古文字解释认为早期美字画出人佩戴角或羽毛等头饰，表现审美；《说文》则以羊大释美甘。",
      "glyph": "beauty-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "beauty-oracle",
        "ratio": 0.6666666666666666,
        "boxes": [
          {
            "label": "人形与头饰",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 82
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0290",
      "sourceIds": [
        "cuhk-beauty",
        "artifact-beauty-oracle"
      ]
    },
    {
      "id": "glyph-beauty-bronze",
      "title": "金文里的「美」",
      "phase": "字形",
      "description": "观察西周早期 · 美爵 · 集成9087的字形，与甲骨字形实例对照。",
      "glyph": "beauty-bronze",
      "visual": "character",
      "compareWith": "beauty-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 美爵 · 集成9087 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-beauty",
        "artifact-beauty-bronze"
      ]
    },
    {
      "id": "glyph-beauty-seal",
      "title": "小篆里的「美」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "beauty-seal",
      "visual": "character",
      "compareWith": "beauty-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧羊部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-beauty",
        "artifact-beauty-seal"
      ]
    },
    {
      "id": "glyph-beauty-clerical",
      "title": "隶书里的「美」",
      "phase": "字形",
      "description": "隶书材料中的美字线条平直化，笔画书写布局不同。",
      "glyph": "beauty-clerical",
      "visual": "character",
      "compareWith": "beauty-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "秦 · 五十二病方234 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-beauty",
        "artifact-beauty-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「美」",
      "phase": "字义",
      "description": "美好与丑恶，两者相差多少？",
      "display": "美與惡，其相去何若？",
      "visual": "text",
      "highlightChar": "美",
      "evidence": "《马王堆帛书·老子甲本》第128行",
      "citations": [
        {
          "label": "《马王堆帛书·老子甲本》第128行",
          "sourceId": "cuhk-beauty"
        }
      ],
      "sourceIds": [
        "cuhk-beauty"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "美與惡，其相去何若？",
      "citation": "《马王堆帛书·老子甲本》第128行",
      "sourceId": "cuhk-beauty",
      "frame": 4,
      "highlight": "美與惡，其相去何若？"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-beauty",
      "label": "香港中文大学《汉语多功能字库》· 美",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%BE%8E",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-beauty-oracle",
      "label": "档案归字摹本 · JGW 0290",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0290.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「美」，编号 0290；原始 SVG 未改动"
    },
    {
      "id": "artifact-beauty-bronze",
      "label": "西周早期 · 美爵 · 集成9087 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%BE%8E/jinwen",
      "note": "档案材料 · 西周早期 · 美爵 · 集成9087 · 字形 31_F65C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-6.woff2，slot 0）"
    },
    {
      "id": "artifact-beauty-seal",
      "label": "說文‧羊部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%BE%8E/xiaozhuan",
      "note": "档案材料 · 說文‧羊部 · 字形 27_7F8E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-3.woff2，slot 0）"
    },
    {
      "id": "artifact-beauty-clerical",
      "label": "秦 · 五十二病方234 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=91.F4F7",
      "note": "档案材料 · 秦 · 五十二病方234 · 字形 91_F4F7；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-8.woff2，slot 0）"
    }
  ]
},
{
  "id": "present-offering",
  "title": "献",
  "pinyin": "xiàn",
  "shortGloss": "向人或神灵呈献礼物。",
  "summary": "早期獻字以鬳形器具和犬组合，献食之义与甗等礼器有关；甲骨文用义尚不明确，金文已有进献的例子。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "向人或神灵呈献礼物。",
      "sourceId": "cuhk-present-offering",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "呈上丝帛。",
      "sourceId": "cuhk-present-offering",
      "frame": 4,
      "highlight": "獻帛",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "献",
    "獻",
    "xian"
  ],
  "parts": [
    "鬳",
    "犬"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0726",
    "戰國早期 · 齊陳曼簠 · 集成4595 · 由已核验字体轮廓导出",
    "說文‧犬部 · 由已核验字体轮廓导出",
    "西漢 · 縱橫家書277 · 由已核验字体轮廓导出",
    "羌伯簋铭文"
  ],
  "witnesses": [
    "present-offering-oracle",
    "present-offering-bronze",
    "present-offering-seal",
    "present-offering-clerical"
  ],
  "frames": [
    {
      "id": "glyph-present-offering-oracle",
      "title": "甲骨文里的「獻」",
      "phase": "构形",
      "description": "早期獻字以鬳形器具和犬组合，献食之义与甗等礼器有关；甲骨文用义尚不明确，金文已有进献的例子。",
      "glyph": "present-offering-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "present-offering-oracle",
        "ratio": 0.6666666666666666,
        "boxes": [
          {
            "label": "器形与犬形",
            "x": 10,
            "y": 8,
            "w": 80,
            "h": 82
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0726",
      "sourceIds": [
        "cuhk-present-offering",
        "artifact-present-offering-oracle"
      ]
    },
    {
      "id": "glyph-present-offering-bronze",
      "title": "金文里的「獻」",
      "phase": "字形",
      "description": "观察戰國早期 · 齊陳曼簠 · 集成4595的字形，与甲骨字形实例对照。",
      "glyph": "present-offering-bronze",
      "visual": "character",
      "compareWith": "present-offering-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "戰國早期 · 齊陳曼簠 · 集成4595 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-present-offering",
        "artifact-present-offering-bronze"
      ]
    },
    {
      "id": "glyph-present-offering-seal",
      "title": "小篆里的「獻」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "present-offering-seal",
      "visual": "character",
      "compareWith": "present-offering-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧犬部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-present-offering",
        "artifact-present-offering-seal"
      ]
    },
    {
      "id": "glyph-present-offering-clerical",
      "title": "隶书里的「獻」",
      "phase": "字形",
      "description": "隶书材料中的獻字线条平直化，笔画书写布局不同。",
      "glyph": "present-offering-clerical",
      "visual": "character",
      "compareWith": "present-offering-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 縱橫家書277 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-present-offering",
        "artifact-present-offering-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「獻」",
      "phase": "字义",
      "description": "呈上丝帛。",
      "display": "獻帛",
      "visual": "text",
      "highlightChar": "獻",
      "evidence": "羌伯簋铭文",
      "citations": [
        {
          "label": "羌伯簋铭文",
          "sourceId": "cuhk-present-offering"
        }
      ],
      "sourceIds": [
        "cuhk-present-offering"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "獻帛",
      "citation": "羌伯簋铭文",
      "sourceId": "cuhk-present-offering",
      "frame": 4,
      "highlight": "獻帛"
    }
  ],
  "relations": [
    {
      "label": "獻",
      "type": "繁体",
      "note": "繁体写作「獻」。",
      "sourceId": "cuhk-present-offering"
    }
  ],
  "sources": [
    {
      "id": "cuhk-present-offering",
      "label": "香港中文大学《汉语多功能字库》· 獻",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%8D%BB",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-present-offering-oracle",
      "label": "档案归字摹本 · JGW 0726",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0726.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「獻」，编号 0726；原始 SVG 未改动"
    },
    {
      "id": "artifact-present-offering-bronze",
      "label": "戰國早期 · 齊陳曼簠 · 集成4595 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%8D%BB/jinwen",
      "note": "档案材料 · 戰國早期 · 齊陳曼簠 · 集成4595 · 字形 33_E925；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-29.woff2，slot 0）"
    },
    {
      "id": "artifact-present-offering-seal",
      "label": "說文‧犬部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%8D%BB/xiaozhuan",
      "note": "档案材料 · 說文‧犬部 · 字形 27_737B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-24.woff2，slot 0）"
    },
    {
      "id": "artifact-present-offering-clerical",
      "label": "西漢 · 縱橫家書277 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%8D%BB/lishu",
      "note": "档案材料 · 西漢 · 縱橫家書277 · 字形 93_E916；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-38.woff2，slot 1）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "crossLegs",
  "title": "交",
  "pinyin": "jiāo",
  "shortGloss": "交叉；结交；往来。",
  "summary": "交的甲金文构形像一人展开手臂、双腿交叉，本义是交叉，后来引申为交往、结交。部分旧释作交的甲骨字形与黄有关，须按归字材料辨认。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "交叉；结交；往来。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "志向相同的人互相交往。此处交表示人与人之间的来往。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "同方而交",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "交",
    "jiāo"
  ],
  "parts": [
    "交"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲961 · 合20799",
    "oracle-43_E6D4",
    "商代晚期 · 交鼎 · 集成2459",
    "bronze-33_EA56",
    "說文‧交部",
    "seal-27_4EA4",
    "西漢 · 老子甲後195",
    "clerical-93_EB56"
  ],
  "witnesses": [
    "crossLegs-oracle",
    "crossLegs-bronze",
    "crossLegs-seal",
    "crossLegs-clerical"
  ],
  "frames": [
    {
      "id": "glyph-crossLegs-oracle",
      "title": "甲骨文里的「交」",
      "phase": "构形",
      "description": "合20799字例，从张开的上肢和交叉的下肢观察构形。",
      "visual": "character",
      "glyph": "crossLegs-oracle",
      "evidence": "甲961 · 合20799",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "crossLegs-oracle",
        "ratio": 0.3827806864456079,
        "boxes": [
          {
            "label": "张开的人形",
            "x": 12,
            "y": 0,
            "w": 75,
            "h": 44
          },
          {
            "label": "交叉的双腿",
            "x": 14,
            "y": 42,
            "w": 88,
            "h": 56
          }
        ]
      }
    },
    {
      "id": "glyph-crossLegs-bronze",
      "title": "金文里的「交」",
      "phase": "字形",
      "description": "商代晚期交鼎集成2459的交字，与甲骨文人形相比较。",
      "visual": "character",
      "glyph": "crossLegs-bronze",
      "evidence": "商代晚期 · 交鼎 · 集成2459",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "crossLegs-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-crossLegs-seal",
      "title": "小篆里的「交」",
      "phase": "字形",
      "description": "《说文》小篆交释交胫也，从大象交形。",
      "visual": "character",
      "glyph": "crossLegs-seal",
      "evidence": "說文‧交部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "crossLegs-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-crossLegs-clerical",
      "title": "隶书里的「交」",
      "phase": "字形",
      "description": "西汉老子甲后195的交字，交叉的下部逐渐写成隶书笔画。",
      "visual": "character",
      "glyph": "crossLegs-clerical",
      "evidence": "西漢 · 老子甲後195",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "crossLegs-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「交」",
      "phase": "字义",
      "description": "志向相同的人互相交往。此处交表示人与人之间的来往。",
      "display": "同方而交",
      "visual": "text",
      "highlightChar": "交",
      "evidence": "《上博竹书一·性情论》简25-26",
      "citations": [
        {
          "label": "《上博竹书一·性情论》简25-26",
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
      "text": "同方而交",
      "citation": "《上博竹书一·性情论》简25-26",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "同方而交"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 交",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BA%A4",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《上博竹书一·性情论》简25-26",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%BA%A4",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲961 · 合20799",
      "url": "https://www.zdic.net/hans/%E4%BA%A4/jiaguwen",
      "note": "汉典字形资料 · 甲961 · 合20799 · 字形 43_E6D4；識印固定版本字体轮廓（oracle-4.woff2，slot 4）"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 交鼎 · 集成2459",
      "url": "https://www.zdic.net/hans/%E4%BA%A4/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 交鼎 · 集成2459 · 字形 33_EA56；識印固定版本字体轮廓（bronze-4.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧交部",
      "url": "https://www.zdic.net/hans/%E4%BA%A4/xiaozhuan",
      "note": "汉典字形资料 · 說文‧交部 · 字形 27_4EA4；識印固定版本字体轮廓（seal-2.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後195",
      "url": "https://www.zdic.net/hans/%E4%BA%A4/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後195 · 字形 93_EB56；識印固定版本字体轮廓（clerical-6.woff2，slot 0）"
    }
  ]
},
{
  "id": "flank",
  "title": "夹",
  "pinyin": "jiā",
  "shortGloss": "从两侧夹持；扶持。",
  "summary": "早期夾字由中央人形与两侧的人形组成。有学者理解为一人腋下夹住两人，也有学者认为是两人在两侧夹持一人；两种解释均与夹持相关。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "从两侧夹持；扶持。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "能够辅佐先王安定四方；夹在此为辅佐。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "克夾詔先王奠四方",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "夾",
    "夹",
    "jiā"
  ],
  "parts": [
    "夾"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "河669 出組 · 合24239",
    "oracle-43_E650",
    "西周早期 · 大盂鼎 · 集成2837",
    "bronze-33_E9FB",
    "說文‧大部",
    "seal-27_593E",
    "西漢 · 老子甲後427",
    "clerical-93_EAFF"
  ],
  "witnesses": [
    "flank-oracle",
    "flank-bronze",
    "flank-seal",
    "flank-clerical"
  ],
  "frames": [
    {
      "id": "glyph-flank-oracle",
      "title": "甲骨文里的「夾」",
      "phase": "构形",
      "description": "合24239甲骨字例，中央大形旁边另有人形。",
      "visual": "character",
      "glyph": "flank-oracle",
      "evidence": "河669 出組 · 合24239",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "flank-oracle",
        "ratio": 0.41334944125641804,
        "boxes": [
          {
            "label": "中央大形",
            "x": 36,
            "y": 0,
            "w": 42,
            "h": 99
          },
          {
            "label": "左侧人形",
            "x": 0,
            "y": 40,
            "w": 30,
            "h": 59
          },
          {
            "label": "右侧人形",
            "x": 70,
            "y": 40,
            "w": 29,
            "h": 59
          }
        ]
      }
    },
    {
      "id": "glyph-flank-bronze",
      "title": "金文里的「夾」",
      "phase": "字形",
      "description": "西周大盂鼎集成2837的夾字，铭文中夾用于辅佐义。",
      "visual": "character",
      "glyph": "flank-bronze",
      "evidence": "西周早期 · 大盂鼎 · 集成2837",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "flank-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-flank-seal",
      "title": "小篆里的「夾」",
      "phase": "字形",
      "description": "《说文》小篆夾释持也，从大侠二人。",
      "visual": "character",
      "glyph": "flank-seal",
      "evidence": "說文‧大部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "flank-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-flank-clerical",
      "title": "隶书里的「夾」",
      "phase": "字形",
      "description": "西汉老子甲后427字例，组成部分逐渐规整。",
      "visual": "character",
      "glyph": "flank-clerical",
      "evidence": "西漢 · 老子甲後427",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "flank-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「夾」",
      "phase": "字义",
      "description": "能够辅佐先王安定四方；夹在此为辅佐。",
      "display": "克夾詔先王奠四方",
      "visual": "text",
      "highlightChar": "夾",
      "evidence": "禹鼎铭文",
      "citations": [
        {
          "label": "禹鼎铭文",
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
      "text": "克夾詔先王奠四方",
      "citation": "禹鼎铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "克夾詔先王奠四方"
    }
  ],
  "relations": [
    {
      "label": "夾",
      "type": "繁体",
      "note": "繁体写作「夾」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 夾",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%BE",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "禹鼎铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%BE",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "河669 出組 · 合24239",
      "url": "https://www.zdic.net/hans/%E5%A4%BE/jiaguwen",
      "note": "汉典字形资料 · 河669 出組 · 合24239 · 字形 43_E650；識印固定版本字体轮廓（oracle-20.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 大盂鼎 · 集成2837",
      "url": "https://www.zdic.net/hans/%E5%A4%BE/jinwen",
      "note": "汉典字形资料 · 西周早期 · 大盂鼎 · 集成2837 · 字形 33_E9FB；識印固定版本字体轮廓（bronze-23.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧大部",
      "url": "https://www.zdic.net/hans/%E5%A4%BE/xiaozhuan",
      "note": "汉典字形资料 · 說文‧大部 · 字形 27_593E；識印固定版本字体轮廓（seal-17.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後427",
      "url": "https://www.zdic.net/hans/%E5%A4%BE/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後427 · 字形 93_EAFF；識印固定版本字体轮廓（clerical-31.woff2，slot 1）"
    }
  ]
},
{
  "id": "sprint",
  "title": "奔",
  "pinyin": "bēn",
  "shortGloss": "奔跑；急走；奔波。",
  "summary": "奔的金文上部像扬臂奔跑的人，下部多个足形表现步履迅速，后来足形转变为类似屮的笔画。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "奔跑；急走；奔波。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "效不敢不长久地为公奔走，称扬公的恩惠；此处奔走表示奔忙、操劳。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "效不敢不萬年夙夜奔走揚公休",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "奔",
    "bēn"
  ],
  "parts": [
    "奔"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "拾12.17 𠂤賓間 · 合13764",
    "oracle-42_EE3B",
    "西周中期 · 效卣 · 集成5433",
    "bronze-33_EA51",
    "說文‧夭部",
    "seal-27_5954",
    "西漢 · 天文雜占末.下",
    "clerical-93_EB4E"
  ],
  "witnesses": [
    "sprint-oracle",
    "sprint-bronze",
    "sprint-seal",
    "sprint-clerical"
  ],
  "frames": [
    {
      "id": "glyph-sprint-oracle",
      "title": "甲骨文里的「奔」",
      "phase": "构形",
      "description": "合13764的归字字例，上有人形而下有足形；金文的多个足形更明确。",
      "visual": "character",
      "glyph": "sprint-oracle",
      "evidence": "拾12.17 𠂤賓間 · 合13764",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "sprint-oracle",
        "ratio": 0.40232558139534885,
        "boxes": [
          {
            "label": "奔行人形",
            "x": 0,
            "y": 0,
            "w": 90,
            "h": 75
          },
          {
            "label": "下方足形",
            "x": 48,
            "y": 54,
            "w": 52,
            "h": 45
          }
        ]
      }
    },
    {
      "id": "glyph-sprint-bronze",
      "title": "金文里的「奔」",
      "phase": "字形",
      "description": "西周中期效卣集成5433字例，跑步的人形与下部足形联系；效卣铭文有奔走一词。",
      "visual": "character",
      "glyph": "sprint-bronze",
      "evidence": "西周中期 · 效卣 · 集成5433",
      "sourceIds": [
        "form-and-meaning",
        "witness-1",
        "ancient-example"
      ],
      "compareWith": "sprint-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-sprint-seal",
      "title": "小篆里的「奔」",
      "phase": "字形",
      "description": "《说文》小篆奔释走也，古文字的多个足形已转为较规整的笔画。",
      "visual": "character",
      "glyph": "sprint-seal",
      "evidence": "說文‧夭部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "sprint-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-sprint-clerical",
      "title": "隶书里的「奔」",
      "phase": "字形",
      "description": "西汉天文杂占末下的奔字，保留上部人形及下部多笔的书写结构。",
      "visual": "character",
      "glyph": "sprint-clerical",
      "evidence": "西漢 · 天文雜占末.下",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "sprint-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「奔」",
      "phase": "字义",
      "description": "效不敢不长久地为公奔走，称扬公的恩惠；此处奔走表示奔忙、操劳。",
      "display": "效不敢不萬年夙夜奔走揚公休",
      "visual": "text",
      "highlightChar": "奔",
      "evidence": "效卣，《殷周金文集成》5433",
      "citations": [
        {
          "label": "效卣，《殷周金文集成》5433",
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
      "text": "效不敢不萬年夙夜奔走揚公休",
      "citation": "效卣，《殷周金文集成》5433",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "效不敢不萬年夙夜奔走揚公休"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 奔",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A5%94",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "效卣，《殷周金文集成》5433",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A5%94",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "拾12.17 𠂤賓間 · 合13764",
      "url": "https://www.zdic.net/hans/%E5%A5%94/jiaguwen",
      "note": "汉典字形资料 · 拾12.17 𠂤賓間 · 合13764 · 字形 42_EE3B；識印固定版本字体轮廓（oracle-0.woff2，slot 4）"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 效卣 · 集成5433",
      "url": "https://www.zdic.net/hans/%E5%A5%94/jinwen",
      "note": "汉典字形资料 · 西周中期 · 效卣 · 集成5433 · 字形 33_EA51；識印固定版本字体轮廓（bronze-0.woff2，slot 1）"
    },
    {
      "id": "witness-2",
      "label": "說文‧夭部",
      "url": "https://www.zdic.net/hans/%E5%A5%94/xiaozhuan",
      "note": "汉典字形资料 · 說文‧夭部 · 字形 27_5954；識印固定版本字体轮廓（seal-0.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 天文雜占末.下",
      "url": "https://www.zdic.net/hans/%E5%A5%94/lishu",
      "note": "汉典字形资料 · 西漢 · 天文雜占末.下 · 字形 93_EB4E；識印固定版本字体轮廓（clerical-0.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "three",
  "title": "三",
  "pinyin": "sān",
  "shortGloss": "数字三；亦常指多次或多种。",
  "summary": "早期三字由三道横画累计表示数目。徐中舒认为这些横画象算筹。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "数字三；亦常指多次或多种。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "三头牛，三表示数目。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "三牛",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "三",
    "sān"
  ],
  "parts": [
    "三"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0030",
    "oracle-0030",
    "西周早期 · 中作且癸鼎 · 集成2458 · 由已核验字体轮廓导出",
    "bronze-31_E166",
    "說文‧三部 · 由已核验字体轮廓导出",
    "seal-27_4E09",
    "西漢 · 老子甲25 · 由已核验字体轮廓导出",
    "clerical-91_E158"
  ],
  "witnesses": [
    "three-oracle",
    "three-bronze",
    "three-seal",
    "three-clerical"
  ],
  "frames": [
    {
      "id": "glyph-three-oracle",
      "title": "甲骨文里的「三」",
      "phase": "构形",
      "description": "早期摹本有三道横画，直接表示三。",
      "visual": "character",
      "glyph": "three-oracle",
      "evidence": "档案归字摹本 · JGW 0030",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "three-oracle",
        "ratio": 1.2173913043478262,
        "boxes": [
          {
            "label": "第一横",
            "x": 12,
            "y": 9,
            "w": 76,
            "h": 17
          },
          {
            "label": "第二横",
            "x": 12,
            "y": 39,
            "w": 76,
            "h": 17
          },
          {
            "label": "第三横",
            "x": 12,
            "y": 72,
            "w": 76,
            "h": 17
          }
        ]
      }
    },
    {
      "id": "glyph-three-bronze",
      "title": "金文里的「三」",
      "phase": "字形",
      "description": "西周早期中作且癸鼎铭文的三仍为三道横画。",
      "visual": "character",
      "glyph": "three-bronze",
      "evidence": "西周早期 · 中作且癸鼎 · 集成2458 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "three-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-three-seal",
      "title": "小篆里的「三」",
      "phase": "字形",
      "description": "《说文》三部小篆保持三道横画。",
      "visual": "character",
      "glyph": "three-seal",
      "evidence": "說文‧三部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "three-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-three-clerical",
      "title": "隶书里的「三」",
      "phase": "字形",
      "description": "西汉老子甲25的隶书三，横画较平直。",
      "visual": "character",
      "glyph": "three-clerical",
      "evidence": "西漢 · 老子甲25 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "three-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「三」",
      "phase": "字义",
      "description": "三头牛，三表示数目。",
      "display": "三牛",
      "visual": "text",
      "highlightChar": "三",
      "evidence": "《甲骨文合集》10109",
      "citations": [
        {
          "label": "《甲骨文合集》10109",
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
      "text": "三牛",
      "citation": "《甲骨文合集》10109",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "三牛"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 三",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%B8%89",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》10109",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%B8%89",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0030",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0030.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「三」，编号 0030；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 中作且癸鼎 · 集成2458 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%B8%89/jinwen",
      "note": "汉典字形资料 · 字形 31_E166；識印固定版本字体轮廓（bronze-8.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧三部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%B8%89/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_4E09；識印固定版本字体轮廓（seal-4.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲25 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%B8%89/lishu",
      "note": "汉典字形资料 · 字形 91_E158；識印固定版本字体轮廓（clerical-11.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "outside",
  "title": "外",
  "pinyin": "wài",
  "shortGloss": "外面；与内相对。",
  "summary": "《汉语多功能字库》提到早期外与卜形有关，一说以卜兆的竖画分内外，后加月或夕形；已用于内外及称谓等义。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "外面；与内相对。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "命你治理邦家内外。女读作汝，辥读作乂。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "命女辥我邦我家內外",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "外",
    "wài"
  ],
  "parts": [
    "外"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "前1.5.2 · 合35570 · 由已核验字体轮廓导出",
    "oracle-42_EF58",
    "西周早期 · 靜簋 · 集成4273 · 由已核验字体轮廓导出",
    "bronze-32_F0FB",
    "說文‧夕部 · 由已核验字体轮廓导出",
    "seal-27_5916",
    "新莽 · 新嘉量 · 由已核验字体轮廓导出",
    "clerical-92_EF1E"
  ],
  "witnesses": [
    "outside-oracle",
    "outside-bronze",
    "outside-seal",
    "outside-clerical"
  ],
  "frames": [
    {
      "id": "glyph-outside-oracle",
      "title": "甲骨文里的「外」",
      "phase": "构形",
      "description": "合35570字例显示档案归字外的甲骨写法。一种解释以兆干作为内外分界。",
      "visual": "character",
      "glyph": "outside-oracle",
      "evidence": "前1.5.2 · 合35570 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "outside-oracle",
        "ratio": 0.495582095349063,
        "boxes": [
          {
            "label": "早期归字形",
            "x": 10,
            "y": 6,
            "w": 80,
            "h": 88
          }
        ]
      }
    },
    {
      "id": "glyph-outside-bronze",
      "title": "金文里的「外」",
      "phase": "字形",
      "description": "西周早期静簋中的外字可见相关构件组合。",
      "visual": "character",
      "glyph": "outside-bronze",
      "evidence": "西周早期 · 靜簋 · 集成4273 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "outside-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-outside-seal",
      "title": "小篆里的「外」",
      "phase": "字形",
      "description": "小篆从夕、卜，月与夕早期有相通用法。",
      "visual": "character",
      "glyph": "outside-seal",
      "evidence": "說文‧夕部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "outside-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-outside-clerical",
      "title": "隶书里的「外」",
      "phase": "字形",
      "description": "新莽新嘉量中所见的隶书外字。",
      "visual": "character",
      "glyph": "outside-clerical",
      "evidence": "新莽 · 新嘉量 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "outside-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「外」",
      "phase": "字义",
      "description": "命你治理邦家内外。女读作汝，辥读作乂。",
      "display": "命女辥我邦我家內外",
      "visual": "text",
      "highlightChar": "外",
      "evidence": "毛公鼎铭文",
      "citations": [
        {
          "label": "毛公鼎铭文",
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
      "text": "命女辥我邦我家內外",
      "citation": "毛公鼎铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "命女辥我邦我家內外"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 外",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%96",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "毛公鼎铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%96",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "前1.5.2 · 合35570 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%96/jiaguwen",
      "note": "汉典字形资料 · 字形 42_EF58；識印固定版本字体轮廓（oracle-9.woff2，slot 0）。"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 靜簋 · 集成4273 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%96/jinwen",
      "note": "汉典字形资料 · 字形 32_F0FB；識印固定版本字体轮廓（bronze-9.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧夕部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%96/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_5916；識印固定版本字体轮廓（seal-5.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "新莽 · 新嘉量 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%96/lishu",
      "note": "汉典字形资料 · 字形 92_EF1E；識印固定版本字体轮廓（clerical-13.woff2，slot 1）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "wild",
  "title": "野",
  "pinyin": "yě",
  "shortGloss": "郊外、荒野；田野。",
  "summary": "野的早期写法有埜，从林与土会意，表示郊野。后有加予声及从田、土的写法。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "郊外、荒野；田野。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "送行至郊外。袁读作远；今本《诗经·燕燕》作「遠送于野」。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "袁送于野",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "野",
    "yě"
  ],
  "parts": [
    "野"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0978",
    "oracle-0978",
    "西周晚期 · 大克鼎 · 集成2836 · 由已核验字体轮廓导出",
    "bronze-34_E09E",
    "說文‧里部 · 由已核验字体轮廓导出",
    "seal-27_91CE",
    "西漢 · 老子甲後225 · 由已核验字体轮廓导出",
    "clerical-94_E620"
  ],
  "witnesses": [
    "wild-oracle",
    "wild-bronze",
    "wild-seal",
    "wild-clerical"
  ],
  "frames": [
    {
      "id": "glyph-wild-oracle",
      "title": "甲骨文里的「野」",
      "phase": "构形",
      "description": "归字摹本的两木形之间可见土形。",
      "visual": "character",
      "glyph": "wild-oracle",
      "evidence": "档案归字摹本 · JGW 0978",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "wild-oracle",
        "ratio": 0.7575757575757576,
        "boxes": [
          {
            "label": "两侧树形",
            "x": 8,
            "y": 8,
            "w": 82,
            "h": 82
          },
          {
            "label": "中央土形",
            "x": 38,
            "y": 31,
            "w": 24,
            "h": 28
          }
        ]
      }
    },
    {
      "id": "glyph-wild-bronze",
      "title": "金文里的「野」",
      "phase": "字形",
      "description": "西周晚期大克鼎的金文实例保留林土构形线索。",
      "visual": "character",
      "glyph": "wild-bronze",
      "evidence": "西周晚期 · 大克鼎 · 集成2836 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "wild-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-wild-seal",
      "title": "小篆里的「野」",
      "phase": "字形",
      "description": "《说文》载里部小篆字例，可见土、田及声符的整理。",
      "visual": "character",
      "glyph": "wild-seal",
      "evidence": "說文‧里部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "wild-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-wild-clerical",
      "title": "隶书里的「野」",
      "phase": "字形",
      "description": "西汉老子甲後225中的隶书字例。",
      "visual": "character",
      "glyph": "wild-clerical",
      "evidence": "西漢 · 老子甲後225 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "wild-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「野」",
      "phase": "字义",
      "description": "送行至郊外。袁读作远；今本《诗经·燕燕》作「遠送于野」。",
      "display": "袁送于野",
      "visual": "text",
      "highlightChar": "野",
      "evidence": "马王堆帛书《五行》第16行",
      "citations": [
        {
          "label": "马王堆帛书《五行》第16行",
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
      "text": "袁送于野",
      "citation": "马王堆帛书《五行》第16行",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "袁送于野"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 野",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%87%8E",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "马王堆帛书《五行》第16行",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%87%8E",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0978",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0978.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「野」，编号 0978；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 大克鼎 · 集成2836 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%87%8E/jinwen",
      "note": "汉典字形资料 · 字形 34_E09E；識印固定版本字体轮廓（bronze-11.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧里部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%87%8E/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_91CE；識印固定版本字体轮廓（seal-5.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後225 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%87%8E/lishu",
      "note": "汉典字形资料 · 字形 94_E620；識印固定版本字体轮廓（clerical-15.woff2，slot 1）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "dream",
  "title": "梦",
  "pinyin": "mèng",
  "shortGloss": "睡梦；做梦；引申为梦想。",
  "summary": "甲骨文的梦字呈爿形及人的眼手等形态，一种解释是表示人睡着做梦。金文及后世字形加夕，表示梦常发生于夜晚。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "睡梦；做梦；引申为梦想。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "从前庄周梦见自己变成蝴蝶。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "昔者莊周夢為胡蝶",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "梦",
    "夢",
    "mèng"
  ],
  "parts": [
    "夢"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0572",
    "oracle-0572",
    "西周中期 · 卯簋蓋 · 集成4327 · 由已核验字体轮廓导出",
    "bronze-34_F38A",
    "說文‧夕部 · 由已核验字体轮廓导出",
    "seal-27_5922",
    "西漢 · 老子乙前84上 · 由已核验字体轮廓导出",
    "clerical-92_EF14"
  ],
  "witnesses": [
    "dream-oracle",
    "dream-bronze",
    "dream-seal",
    "dream-clerical"
  ],
  "frames": [
    {
      "id": "glyph-dream-oracle",
      "title": "甲骨文里的「夢」",
      "phase": "构形",
      "description": "此归字摹本有人及爿的组合，一说表现梦中眼手活动。",
      "visual": "character",
      "glyph": "dream-oracle",
      "evidence": "档案归字摹本 · JGW 0572",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "dream-oracle",
        "ratio": 0.7142857142857143,
        "boxes": [
          {
            "label": "人形及头部",
            "x": 9,
            "y": 7,
            "w": 57,
            "h": 84
          },
          {
            "label": "爿形",
            "x": 67,
            "y": 22,
            "w": 26,
            "h": 59
          }
        ]
      }
    },
    {
      "id": "glyph-dream-bronze",
      "title": "金文里的「夢」",
      "phase": "字形",
      "description": "西周中期卯簋盖的金文实例，字形已经有变化。",
      "visual": "character",
      "glyph": "dream-bronze",
      "evidence": "西周中期 · 卯簋蓋 · 集成4327 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "dream-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-dream-seal",
      "title": "小篆里的「夢」",
      "phase": "字形",
      "description": "《说文》载夢小篆，从夕，瞢省声。",
      "visual": "character",
      "glyph": "dream-seal",
      "evidence": "說文‧夕部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "dream-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-dream-clerical",
      "title": "隶书里的「夢」",
      "phase": "字形",
      "description": "西汉老子乙前84上的隶书实例。",
      "visual": "character",
      "glyph": "dream-clerical",
      "evidence": "西漢 · 老子乙前84上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "dream-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「夢」",
      "phase": "字义",
      "description": "从前庄周梦见自己变成蝴蝶。",
      "display": "昔者莊周夢為胡蝶",
      "visual": "text",
      "highlightChar": "夢",
      "evidence": "《庄子·齐物论》",
      "citations": [
        {
          "label": "《庄子·齐物论》",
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
      "text": "昔者莊周夢為胡蝶",
      "citation": "《庄子·齐物论》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "昔者莊周夢為胡蝶"
    }
  ],
  "relations": [
    {
      "type": "繁体",
      "label": "夢",
      "note": "规范简体写作梦。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 夢",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%A2",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《庄子·齐物论》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%A4%A2",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0572",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0572.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「夢」，编号 0572；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 卯簋蓋 · 集成4327 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%A2/jinwen",
      "note": "汉典字形资料 · 字形 34_F38A；識印固定版本字体轮廓（bronze-23.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧夕部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%A2/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_5922；識印固定版本字体轮廓（seal-17.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前84上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%A4%A2/lishu",
      "note": "汉典字形资料 · 字形 92_EF14；識印固定版本字体轮廓（clerical-30.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "piglet",
  "title": "豚",
  "pinyin": "tún",
  "shortGloss": "小猪。",
  "summary": "甲骨字形由肉与豕组成，金文有增添手形的写法。古书也用豚指小猪。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "小猪。",
      "sourceId": "cuhk-piglet",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "十五头小猪，这里指用作祭品的小猪。",
      "sourceId": "cuhk-piglet",
      "frame": 4,
      "highlight": "十五豚",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "豚",
    "tun"
  ],
  "parts": [
    "肉",
    "豕"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0697",
    "西周早期 · 亞豚作父乙鼎 · 集成2315 · 由已核验字体轮廓导出",
    "說文‧豚部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲後407 · 由已核验字体轮廓导出",
    "《甲骨文合集》29537"
  ],
  "witnesses": [
    "piglet-oracle",
    "piglet-bronze",
    "piglet-seal",
    "piglet-clerical"
  ],
  "frames": [
    {
      "id": "glyph-piglet-oracle",
      "title": "甲骨文里的「豚」",
      "phase": "构形",
      "description": "甲骨字形由肉与豕组成，金文有增添手形的写法。古书也用豚指小猪。",
      "glyph": "piglet-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "piglet-oracle",
        "ratio": 0.675,
        "boxes": [
          {
            "label": "豕形与肉形",
            "x": 10,
            "y": 9,
            "w": 82,
            "h": 82
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0697",
      "sourceIds": [
        "cuhk-piglet",
        "artifact-piglet-oracle"
      ]
    },
    {
      "id": "glyph-piglet-bronze",
      "title": "金文里的「豚」",
      "phase": "字形",
      "description": "观察西周早期 · 亞豚作父乙鼎 · 集成2315的字形，与甲骨字形实例对照。",
      "glyph": "piglet-bronze",
      "visual": "character",
      "compareWith": "piglet-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 亞豚作父乙鼎 · 集成2315 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-piglet",
        "artifact-piglet-bronze"
      ]
    },
    {
      "id": "glyph-piglet-seal",
      "title": "小篆里的「豚」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "piglet-seal",
      "visual": "character",
      "compareWith": "piglet-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧豚部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-piglet",
        "artifact-piglet-seal"
      ]
    },
    {
      "id": "glyph-piglet-clerical",
      "title": "隶书里的「豚」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "piglet-clerical",
      "visual": "character",
      "compareWith": "piglet-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子甲後407 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-piglet",
        "artifact-piglet-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「豚」",
      "phase": "字义",
      "description": "十五头小猪，这里指用作祭品的小猪。",
      "display": "十五豚",
      "visual": "text",
      "highlightChar": "豚",
      "evidence": "《甲骨文合集》29537",
      "citations": [
        {
          "label": "《甲骨文合集》29537",
          "sourceId": "cuhk-piglet"
        }
      ],
      "sourceIds": [
        "cuhk-piglet"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "十五豚",
      "citation": "《甲骨文合集》29537",
      "sourceId": "cuhk-piglet",
      "frame": 4,
      "highlight": "十五豚"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-piglet",
      "label": "香港中文大学《汉语多功能字库》· 豚",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B1%9A",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-piglet-oracle",
      "label": "档案归字摹本 · JGW 0697",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0697.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「豚」，编号 0697；原始 SVG 未改动"
    },
    {
      "id": "artifact-piglet-bronze",
      "label": "西周早期 · 亞豚作父乙鼎 · 集成2315 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%9A/jinwen",
      "note": "档案材料 · 西周早期 · 亞豚作父乙鼎 · 集成2315 · 字形 33_E812；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-16.woff2，slot 0）"
    },
    {
      "id": "artifact-piglet-seal",
      "label": "說文‧豚部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%9A/xiaozhuan",
      "note": "档案材料 · 說文‧豚部 · 字形 27_EDAA；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-9.woff2，slot 0）"
    },
    {
      "id": "artifact-piglet-clerical",
      "label": "西漢 · 老子甲後407 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%9A/lishu",
      "note": "档案材料 · 西漢 · 老子甲後407 · 字形 93_E721；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-23.woff2，slot 0）"
    }
  ]
},
{
  "id": "pursue",
  "title": "逐",
  "pinyin": "zhú",
  "shortGloss": "追赶、驱逐，也表示依次。",
  "summary": "早期逐字以足形和豕形组合，表现追赶动物；也有用兔、鹿作动物部件的写法。战国以后多见从辵从豕。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "追赶、驱逐，也表示依次。",
      "sourceId": "cuhk-pursue",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "追赶猪并取得猎获；隻在这里读作获。",
      "sourceId": "cuhk-pursue",
      "frame": 4,
      "highlight": "逐豕，隻",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "逐",
    "zhu"
  ],
  "parts": [
    "辵",
    "豕"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0118",
    "西周早期 · 遂𢼄諆鼎 · 集成2375 · 由已核验字体轮廓导出",
    "說文‧辵部 · 由已核验字体轮廓导出",
    "西漢 · 縱橫家書40 · 由已核验字体轮廓导出",
    "《甲骨文合集》10228正"
  ],
  "witnesses": [
    "pursue-oracle",
    "pursue-bronze",
    "pursue-seal",
    "pursue-clerical"
  ],
  "frames": [
    {
      "id": "glyph-pursue-oracle",
      "title": "甲骨文里的「逐」",
      "phase": "构形",
      "description": "早期逐字以足形和豕形组合，表现追赶动物；也有用兔、鹿作动物部件的写法。战国以后多见从辵从豕。",
      "glyph": "pursue-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "pursue-oracle",
        "ratio": 0.6216216216216216,
        "boxes": [
          {
            "label": "足形与兽形",
            "x": 9,
            "y": 8,
            "w": 82,
            "h": 83
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0118",
      "sourceIds": [
        "cuhk-pursue",
        "artifact-pursue-oracle"
      ]
    },
    {
      "id": "glyph-pursue-bronze",
      "title": "金文里的「逐」",
      "phase": "字形",
      "description": "观察西周早期 · 遂𢼄諆鼎 · 集成2375的字形，与甲骨字形实例对照。",
      "glyph": "pursue-bronze",
      "visual": "character",
      "compareWith": "pursue-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 遂𢼄諆鼎 · 集成2375 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-pursue",
        "artifact-pursue-bronze"
      ]
    },
    {
      "id": "glyph-pursue-seal",
      "title": "小篆里的「逐」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "pursue-seal",
      "visual": "character",
      "compareWith": "pursue-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧辵部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-pursue",
        "artifact-pursue-seal"
      ]
    },
    {
      "id": "glyph-pursue-clerical",
      "title": "隶书里的「逐」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "pursue-clerical",
      "visual": "character",
      "compareWith": "pursue-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 縱橫家書40 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-pursue",
        "artifact-pursue-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「逐」",
      "phase": "字义",
      "description": "追赶猪并取得猎获；隻在这里读作获。",
      "display": "逐豕，隻",
      "visual": "text",
      "highlightChar": "逐",
      "evidence": "《甲骨文合集》10228正",
      "citations": [
        {
          "label": "《甲骨文合集》10228正",
          "sourceId": "cuhk-pursue"
        }
      ],
      "sourceIds": [
        "cuhk-pursue"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "逐豕，隻",
      "citation": "《甲骨文合集》10228正",
      "sourceId": "cuhk-pursue",
      "frame": 4,
      "highlight": "逐豕，隻"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-pursue",
      "label": "香港中文大学《汉语多功能字库》· 逐",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%80%90",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-pursue-oracle",
      "label": "档案归字摹本 · JGW 0118",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0118.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「逐」，编号 0118；原始 SVG 未改动"
    },
    {
      "id": "artifact-pursue-bronze",
      "label": "西周早期 · 遂𢼄諆鼎 · 集成2375 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%80%90/jinwen",
      "note": "档案材料 · 西周早期 · 遂𢼄諆鼎 · 集成2375 · 字形 31_E8C4；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-13.woff2，slot 0）"
    },
    {
      "id": "artifact-pursue-seal",
      "label": "說文‧辵部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%80%90/xiaozhuan",
      "note": "档案材料 · 說文‧辵部 · 字形 27_9010；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-6.woff2，slot 0）"
    },
    {
      "id": "artifact-pursue-clerical",
      "label": "西漢 · 縱橫家書40 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%80%90/lishu",
      "note": "档案材料 · 西漢 · 縱橫家書40 · 字形 91_EA08；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-18.woff2，slot 0）"
    }
  ]
},
{
  "id": "teeth",
  "title": "齿",
  "pinyin": "chǐ",
  "shortGloss": "牙齿，也可引申指年龄、年资。",
  "summary": "甲骨、商周金文用口形包住牙齿，战国阶段常加之或止作声符。《说文》分析为象口齿形、止声。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "牙齿，也可引申指年龄、年资。",
      "sourceId": "cuhk-teeth",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "卜问妇好是否不会有牙病；帚读作妇。",
      "sourceId": "cuhk-teeth",
      "frame": 4,
      "highlight": "帚好弗疾齒",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "齿",
    "齒",
    "chi"
  ],
  "parts": [
    "口",
    "止"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0136",
    "戰國晚期 · 中山王昔壺 · 集成9735 · 由已核验字体轮廓导出",
    "說文‧齒部 · 由已核验字体轮廓导出",
    "西漢 · 老子乙前151下 · 由已核验字体轮廓导出",
    "《甲骨文合集》773甲"
  ],
  "witnesses": [
    "teeth-oracle",
    "teeth-bronze",
    "teeth-seal",
    "teeth-clerical"
  ],
  "frames": [
    {
      "id": "glyph-teeth-oracle",
      "title": "甲骨文里的「齒」",
      "phase": "构形",
      "description": "甲骨、商周金文用口形包住牙齿，战国阶段常加之或止作声符。《说文》分析为象口齿形、止声。",
      "glyph": "teeth-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "teeth-oracle",
        "ratio": 0.9166666666666666,
        "boxes": [
          {
            "label": "口中牙齿",
            "x": 9,
            "y": 10,
            "w": 82,
            "h": 80
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0136",
      "sourceIds": [
        "cuhk-teeth",
        "artifact-teeth-oracle"
      ]
    },
    {
      "id": "glyph-teeth-bronze",
      "title": "金文里的「齒」",
      "phase": "字形",
      "description": "观察戰國晚期 · 中山王昔壺 · 集成9735的字形，与甲骨字形实例对照。",
      "glyph": "teeth-bronze",
      "visual": "character",
      "compareWith": "teeth-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "戰國晚期 · 中山王昔壺 · 集成9735 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-teeth",
        "artifact-teeth-bronze"
      ]
    },
    {
      "id": "glyph-teeth-seal",
      "title": "小篆里的「齒」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "teeth-seal",
      "visual": "character",
      "compareWith": "teeth-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧齒部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-teeth",
        "artifact-teeth-seal"
      ]
    },
    {
      "id": "glyph-teeth-clerical",
      "title": "隶书里的「齒」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "teeth-clerical",
      "visual": "character",
      "compareWith": "teeth-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子乙前151下 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-teeth",
        "artifact-teeth-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「齒」",
      "phase": "字义",
      "description": "卜问妇好是否不会有牙病；帚读作妇。",
      "display": "帚好弗疾齒",
      "visual": "text",
      "highlightChar": "齒",
      "evidence": "《甲骨文合集》773甲",
      "citations": [
        {
          "label": "《甲骨文合集》773甲",
          "sourceId": "cuhk-teeth"
        }
      ],
      "sourceIds": [
        "cuhk-teeth"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "帚好弗疾齒",
      "citation": "《甲骨文合集》773甲",
      "sourceId": "cuhk-teeth",
      "frame": 4,
      "highlight": "帚好弗疾齒"
    }
  ],
  "relations": [
    {
      "label": "齒",
      "type": "繁体",
      "note": "繁体写作「齒」。",
      "sourceId": "cuhk-teeth"
    }
  ],
  "sources": [
    {
      "id": "cuhk-teeth",
      "label": "香港中文大学《汉语多功能字库》· 齒",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%BD%92",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-teeth-oracle",
      "label": "档案归字摹本 · JGW 0136",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0136.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「齒」，编号 0136；原始 SVG 未改动"
    },
    {
      "id": "artifact-teeth-bronze",
      "label": "戰國晚期 · 中山王昔壺 · 集成9735 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BD%92/jinwen",
      "note": "档案材料 · 戰國晚期 · 中山王昔壺 · 集成9735 · 字形 31_EA35；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-39.woff2，slot 0）"
    },
    {
      "id": "artifact-teeth-seal",
      "label": "說文‧齒部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BD%92/xiaozhuan",
      "note": "档案材料 · 說文‧齒部 · 字形 27_9F52；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-36.woff2，slot 0）"
    },
    {
      "id": "artifact-teeth-clerical",
      "label": "西漢 · 老子乙前151下 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BD%92/lishu",
      "note": "档案材料 · 西漢 · 老子乙前151下 · 字形 91_EB98；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-54.woff2，slot 0）"
    }
  ]
},
{
  "id": "blood",
  "title": "血",
  "pinyin": "xuè · xiě",
  "shortGloss": "血液；早期还指祭祀所用的血。",
  "summary": "早期血字从器皿，皿中一圈或一点表示血液，《说文》释作祭祀所荐的牲血。部分金文字例又借作恤。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "血液；早期还指祭祀所用的血。",
      "sourceId": "cuhk-blood",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "古代血祭用三只羊，反映血字的祭祀用义。",
      "sourceId": "cuhk-blood",
      "frame": 4,
      "highlight": "血三羊",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "血",
    "xue",
    "xie"
  ],
  "parts": [
    "皿"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0378",
    "戰國早期 · 陳逆簠 · 集成4630 · 由已核验字体轮廓导出",
    "說文‧血部 · 由已核验字体轮廓导出",
    "西漢 · 天文雜占1.4 · 由已核验字体轮廓导出",
    "《甲骨文合集》22231"
  ],
  "witnesses": [
    "blood-oracle",
    "blood-bronze",
    "blood-seal",
    "blood-clerical"
  ],
  "frames": [
    {
      "id": "glyph-blood-oracle",
      "title": "甲骨文里的「血」",
      "phase": "构形",
      "description": "早期血字从器皿，皿中一圈或一点表示血液，《说文》释作祭祀所荐的牲血。部分金文字例又借作恤。",
      "glyph": "blood-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "blood-oracle",
        "ratio": 0.8214285714285714,
        "boxes": [
          {
            "label": "器中血形",
            "x": 10,
            "y": 7,
            "w": 82,
            "h": 86
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0378",
      "sourceIds": [
        "cuhk-blood",
        "artifact-blood-oracle"
      ]
    },
    {
      "id": "glyph-blood-bronze",
      "title": "金文里的「血」",
      "phase": "字形",
      "description": "观察戰國早期 · 陳逆簠 · 集成4630的字形，与甲骨字形实例对照。",
      "glyph": "blood-bronze",
      "visual": "character",
      "compareWith": "blood-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "戰國早期 · 陳逆簠 · 集成4630 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-blood",
        "artifact-blood-bronze"
      ]
    },
    {
      "id": "glyph-blood-seal",
      "title": "小篆里的「血」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "blood-seal",
      "visual": "character",
      "compareWith": "blood-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧血部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-blood",
        "artifact-blood-seal"
      ]
    },
    {
      "id": "glyph-blood-clerical",
      "title": "隶书里的「血」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "blood-clerical",
      "visual": "character",
      "compareWith": "blood-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 天文雜占1.4 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-blood",
        "artifact-blood-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「血」",
      "phase": "字义",
      "description": "古代血祭用三只羊，反映血字的祭祀用义。",
      "display": "血三羊",
      "visual": "text",
      "highlightChar": "血",
      "evidence": "《甲骨文合集》22231",
      "citations": [
        {
          "label": "《甲骨文合集》22231",
          "sourceId": "cuhk-blood"
        }
      ],
      "sourceIds": [
        "cuhk-blood"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "血三羊",
      "citation": "《甲骨文合集》22231",
      "sourceId": "cuhk-blood",
      "frame": 4,
      "highlight": "血三羊"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-blood",
      "label": "香港中文大学《汉语多功能字库》· 血",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%A1%80",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-blood-oracle",
      "label": "档案归字摹本 · JGW 0378",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0378.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「血」，编号 0378；原始 SVG 未改动"
    },
    {
      "id": "artifact-blood-bronze",
      "label": "戰國早期 · 陳逆簠 · 集成4630 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=101.F842",
      "note": "档案材料 · 戰國早期 · 陳逆簠 · 集成4630 · 字形 101_F842；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-11.woff2，slot 0）"
    },
    {
      "id": "artifact-blood-seal",
      "label": "說文‧血部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%A1%80/xiaozhuan",
      "note": "档案材料 · 說文‧血部 · 字形 27_8840；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-5.woff2，slot 0）"
    },
    {
      "id": "artifact-blood-clerical",
      "label": "西漢 · 天文雜占1.4 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%A1%80/lishu",
      "note": "档案材料 · 西漢 · 天文雜占1.4 · 字形 92_E37A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-15.woff2，slot 1）"
    }
  ]
},
{
  "id": "silkworm-shu",
  "title": "蜀",
  "pinyin": "shǔ",
  "shortGloss": "古蜀国，今也指四川；《说文》还以葵中蠶解释蜀。",
  "summary": "甲金文已用作蜀国名，早期形义有不同解释。《说文》以卷曲的蠶虫形解字，后有蠋分化表示此类虫。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "古蜀国，今也指四川；《说文》还以葵中蠶解释蜀。",
      "sourceId": "cuhk-silkworm-shu",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "掌管緐、蜀、巢等国，此处蜀表示国名。",
      "sourceId": "cuhk-silkworm-shu",
      "frame": 4,
      "highlight": "秉緐、蜀、巢",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "蜀",
    "shu"
  ],
  "parts": [
    "虫",
    "目"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0956",
    "西周早期 · 班簋 · 集成4341 · 由已核验字体轮廓导出",
    "說文‧虫部 · 由已核验字体轮廓导出",
    "西漢 · 二年酒鋗 · 由已核验字体轮廓导出",
    "班簋铭文"
  ],
  "witnesses": [
    "silkworm-shu-oracle",
    "silkworm-shu-bronze",
    "silkworm-shu-seal",
    "silkworm-shu-clerical"
  ],
  "frames": [
    {
      "id": "glyph-silkworm-shu-oracle",
      "title": "甲骨文里的「蜀」",
      "phase": "构形",
      "description": "甲金文已用作蜀国名，早期形义有不同解释。《说文》以卷曲的蠶虫形解字，后有蠋分化表示此类虫。",
      "glyph": "silkworm-shu-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "silkworm-shu-oracle",
        "ratio": 0.8,
        "boxes": [
          {
            "label": "归字摹本轮廓",
            "x": 10,
            "y": 8,
            "w": 82,
            "h": 84
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0956",
      "sourceIds": [
        "cuhk-silkworm-shu",
        "artifact-silkworm-shu-oracle"
      ]
    },
    {
      "id": "glyph-silkworm-shu-bronze",
      "title": "金文里的「蜀」",
      "phase": "字形",
      "description": "观察西周早期 · 班簋 · 集成4341的字形，与甲骨字形实例对照。",
      "glyph": "silkworm-shu-bronze",
      "visual": "character",
      "compareWith": "silkworm-shu-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 班簋 · 集成4341 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-silkworm-shu",
        "artifact-silkworm-shu-bronze"
      ]
    },
    {
      "id": "glyph-silkworm-shu-seal",
      "title": "小篆里的「蜀」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "silkworm-shu-seal",
      "visual": "character",
      "compareWith": "silkworm-shu-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧虫部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-silkworm-shu",
        "artifact-silkworm-shu-seal"
      ]
    },
    {
      "id": "glyph-silkworm-shu-clerical",
      "title": "隶书里的「蜀」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "silkworm-shu-clerical",
      "visual": "character",
      "compareWith": "silkworm-shu-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 二年酒鋗 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-silkworm-shu",
        "artifact-silkworm-shu-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「蜀」",
      "phase": "字义",
      "description": "掌管緐、蜀、巢等国，此处蜀表示国名。",
      "display": "秉緐、蜀、巢",
      "visual": "text",
      "highlightChar": "蜀",
      "evidence": "班簋铭文",
      "citations": [
        {
          "label": "班簋铭文",
          "sourceId": "cuhk-silkworm-shu"
        }
      ],
      "sourceIds": [
        "cuhk-silkworm-shu"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "秉緐、蜀、巢",
      "citation": "班簋铭文",
      "sourceId": "cuhk-silkworm-shu",
      "frame": 4,
      "highlight": "秉緐、蜀、巢"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-silkworm-shu",
      "label": "香港中文大学《汉语多功能字库》· 蜀",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%9C%80",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-silkworm-shu-oracle",
      "label": "档案归字摹本 · JGW 0956",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0956.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「蜀」，编号 0956；原始 SVG 未改动"
    },
    {
      "id": "artifact-silkworm-shu-bronze",
      "label": "西周早期 · 班簋 · 集成4341 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%9C%80/jinwen",
      "note": "档案材料 · 西周早期 · 班簋 · 集成4341 · 字形 33_F7D4；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-9.woff2，slot 0）"
    },
    {
      "id": "artifact-silkworm-shu-seal",
      "label": "說文‧虫部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%9C%80/xiaozhuan",
      "note": "档案材料 · 說文‧虫部 · 字形 27_8700；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-silkworm-shu-clerical",
      "label": "西漢 · 二年酒鋗 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%9C%80/lishu",
      "note": "档案材料 · 西漢 · 二年酒鋗 · 字形 94_E3EB；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-12.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "burning-woods",
  "title": "焚",
  "pinyin": "fén",
  "shortGloss": "燃烧、焚烧。",
  "summary": "早期焚字以林形与火形组合，表示林木或草地燃烧，后来泛指焚烧。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "燃烧、焚烧。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "最终将无法带走的缴获车辆焚烧。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "卒焚",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "焚",
    "fén"
  ],
  "parts": [
    "焚"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0740",
    "oracle-0740",
    "西周晚期 · 多友鼎 · 集成2835 · 由已核验字体轮廓导出",
    "bronze-33_E978",
    "說文‧火部 · 由已核验字体轮廓导出",
    "seal-27_711A",
    "曹魏 · 魏受禪表 · 由已核验字体轮廓导出",
    "clerical-93_EA06"
  ],
  "witnesses": [
    "burning-woods-oracle",
    "burning-woods-bronze",
    "burning-woods-seal",
    "burning-woods-clerical"
  ],
  "frames": [
    {
      "id": "glyph-burning-woods-oracle",
      "title": "甲骨文里的「焚」",
      "phase": "构形",
      "description": "此件甲骨摹本有两组树形及下方火形。",
      "visual": "character",
      "glyph": "burning-woods-oracle",
      "evidence": "档案归字摹本 · JGW 0740",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "burning-woods-oracle",
        "ratio": 0.7714285714285715,
        "boxes": [
          {
            "label": "上部林形",
            "x": 14,
            "y": 7,
            "w": 74,
            "h": 57
          },
          {
            "label": "下方火形",
            "x": 14,
            "y": 63,
            "w": 74,
            "h": 29
          }
        ]
      }
    },
    {
      "id": "glyph-burning-woods-bronze",
      "title": "金文里的「焚」",
      "phase": "字形",
      "description": "西周晚期金文延续林与火的组合；多友鼎中的焚与烧毁车辆有关。",
      "visual": "character",
      "glyph": "burning-woods-bronze",
      "evidence": "西周晚期 · 多友鼎 · 集成2835 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "burning-woods-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-burning-woods-seal",
      "title": "小篆里的「焚」",
      "phase": "字形",
      "description": "小篆以火与木形组合。",
      "visual": "character",
      "glyph": "burning-woods-seal",
      "evidence": "說文‧火部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "burning-woods-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-burning-woods-clerical",
      "title": "隶书里的「焚」",
      "phase": "字形",
      "description": "曹魏碑刻字形的笔画趋于平直。",
      "visual": "character",
      "glyph": "burning-woods-clerical",
      "evidence": "曹魏 · 魏受禪表 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "burning-woods-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「焚」",
      "phase": "字义",
      "description": "最终将无法带走的缴获车辆焚烧。",
      "display": "卒焚",
      "visual": "text",
      "highlightChar": "焚",
      "evidence": "多友鼎（《集成》2835）",
      "citations": [
        {
          "label": "多友鼎（《集成》2835）",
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
      "text": "卒焚",
      "citation": "多友鼎（《集成》2835）",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "卒焚"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 焚",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%84%9A",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "多友鼎（《集成》2835）",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%84%9A",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0740",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0740.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「焚」，编号 0740；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 多友鼎 · 集成2835 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%84%9A/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 多友鼎 · 集成2835 · 字形 33_E978；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-2.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧火部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%84%9A/xiaozhuan",
      "note": "汉典字形资料 · 說文‧火部 · 字形 27_711A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "曹魏 · 魏受禪表 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%84%9A/lishu",
      "note": "汉典字形资料 · 曹魏 · 魏受禪表 · 字形 93_EA06；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-3.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "cai-carve",
  "title": "蔡",
  "pinyin": "cài",
  "shortGloss": "古国名、姓氏；古文字中有刻、减、放散等借用。",
  "summary": "甲金文蔡的部分形体像大形及肢部切割标记，有学者从切割义解释。《说文》以蔡为草名、祭声。金文中也通作契刻。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古国名、姓氏；古文字中有刻、减、放散等借用。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "把文字清楚地刻在壶上，时时察看，蔡读作契，意为刻。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "明蔡之於壺而時觀焉",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "蔡",
    "cài"
  ],
  "parts": [
    "蔡"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0042",
    "oracle-0042",
    "西周中期 · 𠭯鐘 · 集成91 · 由已核验字体轮廓导出",
    "bronze-31_E304",
    "說文‧艸部 · 由已核验字体轮廓导出",
    "seal-27_8521",
    "西漢 · 老子甲131 · 由已核验字体轮廓导出",
    "clerical-91_E416"
  ],
  "witnesses": [
    "cai-carve-oracle",
    "cai-carve-bronze",
    "cai-carve-seal",
    "cai-carve-clerical"
  ],
  "frames": [
    {
      "id": "glyph-cai-carve-oracle",
      "title": "甲骨文里的「蔡」",
      "phase": "构形",
      "description": "此件甲骨摹本有人形以及肢部附加的线条。",
      "visual": "character",
      "glyph": "cai-carve-oracle",
      "evidence": "档案归字摹本 · JGW 0042",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "cai-carve-oracle",
        "ratio": 0.6666666666666666,
        "boxes": [
          {
            "label": "上方人形",
            "x": 19,
            "y": 8,
            "w": 68,
            "h": 53
          },
          {
            "label": "下部附加笔画",
            "x": 13,
            "y": 65,
            "w": 67,
            "h": 27
          }
        ]
      }
    },
    {
      "id": "glyph-cai-carve-bronze",
      "title": "金文里的「蔡」",
      "phase": "字形",
      "description": "西周中期金文可见早期形体结构。",
      "visual": "character",
      "glyph": "cai-carve-bronze",
      "evidence": "西周中期 · 𠭯鐘 · 集成91 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "cai-carve-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-cai-carve-seal",
      "title": "小篆里的「蔡」",
      "phase": "字形",
      "description": "《说文》以艸表义、祭表声收录小篆。",
      "visual": "character",
      "glyph": "cai-carve-seal",
      "evidence": "說文‧艸部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "cai-carve-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-cai-carve-clerical",
      "title": "隶书里的「蔡」",
      "phase": "字形",
      "description": "西汉帛书的蔡字逐渐使用隶书笔画。",
      "visual": "character",
      "glyph": "cai-carve-clerical",
      "evidence": "西漢 · 老子甲131 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "cai-carve-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「蔡」",
      "phase": "字义",
      "description": "把文字清楚地刻在壶上，时时察看，蔡读作契，意为刻。",
      "display": "明蔡之於壺而時觀焉",
      "visual": "text",
      "highlightChar": "蔡",
      "evidence": "中山王方壶",
      "citations": [
        {
          "label": "中山王方壶",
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
      "text": "明蔡之於壺而時觀焉",
      "citation": "中山王方壶",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "明蔡之於壺而時觀焉"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 蔡",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%94%A1",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "中山王方壶",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%94%A1",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0042",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0042.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「蔡」，编号 0042；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 𠭯鐘 · 集成91 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%94%A1/jinwen",
      "note": "汉典字形资料 · 西周中期 · 𠭯鐘 · 集成91 · 字形 31_E304；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-0.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧艸部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%94%A1/xiaozhuan",
      "note": "汉典字形资料 · 說文‧艸部 · 字形 27_8521；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-0.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲131 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%94%A1/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲131 · 字形 91_E416；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-1.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push({
  "id": "clan",
  "title": "氏",
  "pinyin": "shì",
  "shortGloss": "姓氏；氏族。古时也用于称呼。",
  "summary": "早期氏字的取象有不同说法，郭沫若认为是匙的初文。金文中已见表示姓的分支、氏族以及已婚妇人的称呼。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "姓氏；氏族。古时也用于称呼。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "乍读作作，𣪕读作簋。这件铭文表示乎为姞氏制作宝簋，氏连在姓之后作为称呼。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "乎乍姞氏寶𣪕",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "氏",
    "shì"
  ],
  "parts": [
    "氏"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0906",
    "西周 · ＿弔多父盤 總集08.4786 · 由已核验字体轮廓导出",
    "說文‧氏部 · 由已核验字体轮廓导出",
    "西漢 · 縱橫家書107 · 由已核验字体轮廓导出",
    "乎簋"
  ],
  "witnesses": [
    "clan-oracle",
    "clan-bronze",
    "clan-seal",
    "clan-clerical"
  ],
  "frames": [
    {
      "id": "glyph-clan-oracle",
      "title": "甲骨文里的「氏」",
      "phase": "构形",
      "description": "这件甲骨文字例为曲折的轮廓；早期构形有匕匙说。",
      "glyph": "clan-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0906",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "clan-oracle",
        "ratio": 1.8421052631578947,
        "boxes": [
          {
            "label": "折曲轮廓",
            "x": 13,
            "y": 7,
            "w": 72,
            "h": 87
          }
        ]
      }
    },
    {
      "id": "glyph-clan-bronze",
      "title": "金文里的「氏」",
      "phase": "字形",
      "description": "西周多父盘铭文中的氏，是另一件金文字例。",
      "glyph": "clan-bronze",
      "visual": "character",
      "evidence": "西周 · ＿弔多父盤 總集08.4786 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "clan-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-clan-seal",
      "title": "小篆里的「氏」",
      "phase": "字形",
      "description": "《说文》氏部小篆。",
      "glyph": "clan-seal",
      "visual": "character",
      "evidence": "說文‧氏部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "clan-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-clan-clerical",
      "title": "隶书里的「氏」",
      "phase": "字形",
      "description": "西汉帛书中的氏呈现隶书笔形。",
      "glyph": "clan-clerical",
      "visual": "character",
      "evidence": "西漢 · 縱橫家書107 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "clan-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「氏」",
      "phase": "字义",
      "description": "乍读作作，𣪕读作簋。这件铭文表示乎为姞氏制作宝簋，氏连在姓之后作为称呼。",
      "display": "乎乍姞氏寶𣪕",
      "visual": "text",
      "highlightChar": "氏",
      "evidence": "乎簋",
      "citations": [
        {
          "label": "乎簋",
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
      "text": "乎乍姞氏寶𣪕",
      "citation": "乎簋",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "乎乍姞氏寶𣪕"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 氏",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%B0%8F",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "乎簋",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%B0%8F",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0906",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0906.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「氏」，编号 0906；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周 · ＿弔多父盤 總集08.4786 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%B0%8F/jinwen",
      "note": "汉典字形资料 · 西周 · ＿弔多父盤 總集08.4786 · 字形 33_F2BA；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-8.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧氏部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%B0%8F/xiaozhuan",
      "note": "汉典字形资料 · 說文‧氏部 · 字形 27_6C0F；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 縱橫家書107 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%B0%8F/lishu",
      "note": "汉典字形资料 · 西漢 · 縱橫家書107 · 字形 93_F81B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-12.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "reply",
  "title": "对",
  "pinyin": "duì",
  "shortGloss": "回答；面对；相对；正确。",
  "summary": "對的甲金文构形有多种解释，一种说法认为与持工具闢地分疆有关。古代铭文和简帛中已有答谢、应答用法。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "回答；面对；相对；正确。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里的對就是回答，伊尹回答说。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "伊尹對曰",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "对",
    "對",
    "duì"
  ],
  "parts": [
    "對"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0168",
    "西周早期 · 𤯍方鼎 · 集成2614 · 由已核验字体轮廓导出",
    "說文‧丵部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲後392 · 由已核验字体轮廓导出",
    "马王堆帛书《老子》甲本卷后古佚书第362行"
  ],
  "witnesses": [
    "reply-oracle",
    "reply-bronze",
    "reply-seal",
    "reply-clerical"
  ],
  "frames": [
    {
      "id": "glyph-reply-oracle",
      "title": "甲骨文里的「對」",
      "phase": "构形",
      "description": "这件甲骨文归字摹本可见左侧带分叉的轮廓及右侧折线。其取象有不同解释。",
      "glyph": "reply-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0168",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "reply-oracle",
        "ratio": 1.3214285714285714,
        "boxes": [
          {
            "label": "左侧构件",
            "x": 11,
            "y": 9,
            "w": 55,
            "h": 85
          },
          {
            "label": "右侧构件",
            "x": 59,
            "y": 7,
            "w": 36,
            "h": 79
          }
        ]
      }
    },
    {
      "id": "glyph-reply-bronze",
      "title": "金文里的「對」",
      "phase": "字形",
      "description": "西周早期方鼎铭文呈现对应的金文字形。",
      "glyph": "reply-bronze",
      "visual": "character",
      "evidence": "西周早期 · 𤯍方鼎 · 集成2614 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "reply-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-reply-seal",
      "title": "小篆里的「對」",
      "phase": "字形",
      "description": "《说文》丵部收该字的小篆形式。",
      "glyph": "reply-seal",
      "visual": "character",
      "evidence": "說文‧丵部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "reply-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-reply-clerical",
      "title": "隶书里的「對」",
      "phase": "字形",
      "description": "西汉帛书的對呈现隶书线条。",
      "glyph": "reply-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲後392 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "reply-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「對」",
      "phase": "字义",
      "description": "这里的對就是回答，伊尹回答说。",
      "display": "伊尹對曰",
      "visual": "text",
      "highlightChar": "對",
      "evidence": "马王堆帛书《老子》甲本卷后古佚书第362行",
      "citations": [
        {
          "label": "马王堆帛书《老子》甲本卷后古佚书第362行",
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
      "text": "伊尹對曰",
      "citation": "马王堆帛书《老子》甲本卷后古佚书第362行",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "伊尹對曰"
    }
  ],
  "relations": [
    {
      "label": "對",
      "type": "繁体",
      "note": "繁体写作「對」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 對",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B0%8D",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "马王堆帛书《老子》甲本卷后古佚书第362行",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B0%8D",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0168",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0168.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「對」，编号 0168；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 𤯍方鼎 · 集成2614 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B0%8D/jinwen",
      "note": "汉典字形资料 · 西周早期 · 𤯍方鼎 · 集成2614 · 字形 31_EC9F；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-24.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧丵部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B0%8D/xiaozhuan",
      "note": "汉典字形资料 · 說文‧丵部 · 字形 27_F341；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-18.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲後392 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B0%8D/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後392 · 字形 91_EF2B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-31.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "round-rim",
  "title": "员",
  "pinyin": "yuán",
  "shortGloss": "人员；成员。早期亦作圆形之圆。",
  "summary": "甲金文上部圆形、下部鼎形。一种解释是借圆形标示鼎的圆口，表示圆形；后来人员之义常用員，并分化出圓。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "人员；成员。早期亦作圆形之圆。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里員读作圆，形容天为圆形。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "員者天也",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "员",
    "員",
    "yuán"
  ],
  "parts": [
    "員"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0480",
    "西周早期 · 員父尊 · 集成5861 · 由已核验字体轮廓导出",
    "說文‧員部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲後302 · 由已核验字体轮廓导出",
    "马王堆帛书《却穀食气》第6行"
  ],
  "witnesses": [
    "round-rim-oracle",
    "round-rim-bronze",
    "round-rim-seal",
    "round-rim-clerical"
  ],
  "frames": [
    {
      "id": "glyph-round-rim-oracle",
      "title": "甲骨文里的「員」",
      "phase": "构形",
      "description": "摹本上方为近圆形轮廓，下部器形中有交错的线条。",
      "glyph": "round-rim-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0480",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "round-rim-oracle",
        "ratio": 1.6,
        "boxes": [
          {
            "label": "上方近圆形",
            "x": 24,
            "y": 8,
            "w": 46,
            "h": 29
          },
          {
            "label": "下方器形",
            "x": 14,
            "y": 31,
            "w": 73,
            "h": 61
          }
        ]
      }
    },
    {
      "id": "glyph-round-rim-bronze",
      "title": "金文里的「員」",
      "phase": "字形",
      "description": "西周早期員父尊上的員，是金文书写实例。",
      "glyph": "round-rim-bronze",
      "visual": "character",
      "evidence": "西周早期 · 員父尊 · 集成5861 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "round-rim-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-round-rim-seal",
      "title": "小篆里的「員」",
      "phase": "字形",
      "description": "《说文》員部小篆，器形部分已写得接近贝。",
      "glyph": "round-rim-seal",
      "visual": "character",
      "evidence": "說文‧員部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "round-rim-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-round-rim-clerical",
      "title": "隶书里的「員」",
      "phase": "字形",
      "description": "西汉帛书的員字呈现隶书笔形。",
      "glyph": "round-rim-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲後302 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "round-rim-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「員」",
      "phase": "字义",
      "description": "这里員读作圆，形容天为圆形。",
      "display": "員者天也",
      "visual": "text",
      "highlightChar": "員",
      "evidence": "马王堆帛书《却穀食气》第6行",
      "citations": [
        {
          "label": "马王堆帛书《却穀食气》第6行",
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
      "text": "員者天也",
      "citation": "马王堆帛书《却穀食气》第6行",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "員者天也"
    }
  ],
  "relations": [
    {
      "label": "員",
      "type": "繁体",
      "note": "繁体写作「員」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 員",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%93%A1",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "马王堆帛书《却穀食气》第6行",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%93%A1",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0480",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0480.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「員」，编号 0480；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 員父尊 · 集成5861 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%93%A1/jinwen",
      "note": "汉典字形资料 · 西周早期 · 員父尊 · 集成5861 · 字形 32_EC95；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-22.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧員部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%93%A1/xiaozhuan",
      "note": "汉典字形资料 · 說文‧員部 · 字形 27_54E1；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-17.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲後302 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%93%A1/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後302 · 字形 92_EACE；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-30.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "offering",
  "title": "将",
  "pinyin": "jiāng / jiàng",
  "shortGloss": "将要；率领；古时也有奉献之义。",
  "summary": "战国將字的構形有学者解释为将肉类置于几案之上，表示陈列、奉献。《说文》则释为将帅。字也用于将要、率领等义。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "将要；率领；古时也有奉献之义。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "郑玄笺解释将为奉。诗句中的将与享相联系，表示奉献。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "我將我享",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "将",
    "將",
    "jiāng / jiàng"
  ],
  "parts": [
    "將"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1076",
    "戰國晚期 · 中山王昔壺 · 集成9735 · 由已核验字体轮廓导出",
    "說文‧寸部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲80 · 由已核验字体轮廓导出",
    "《诗经·周颂·我将》"
  ],
  "witnesses": [
    "offering-oracle",
    "offering-bronze",
    "offering-seal",
    "offering-clerical"
  ],
  "frames": [
    {
      "id": "glyph-offering-oracle",
      "title": "甲骨文里的「將」",
      "phase": "构形",
      "description": "这件甲骨文归字摹本可见竖长轮廓和右侧短线，作为早期归字实例。",
      "glyph": "offering-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 1076",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "offering-oracle",
        "ratio": 1.8181818181818181,
        "boxes": [
          {
            "label": "竖向形体",
            "x": 14,
            "y": 7,
            "w": 44,
            "h": 86
          },
          {
            "label": "右侧形体",
            "x": 52,
            "y": 21,
            "w": 39,
            "h": 72
          }
        ]
      }
    },
    {
      "id": "glyph-offering-bronze",
      "title": "金文里的「將」",
      "phase": "字形",
      "description": "战国晚期中山王壶上的將字见证当时书写。",
      "glyph": "offering-bronze",
      "visual": "character",
      "evidence": "戰國晚期 · 中山王昔壺 · 集成9735 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "offering-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-offering-seal",
      "title": "小篆里的「將」",
      "phase": "字形",
      "description": "《说文》寸部小篆。",
      "glyph": "offering-seal",
      "visual": "character",
      "evidence": "說文‧寸部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "offering-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-offering-clerical",
      "title": "隶书里的「將」",
      "phase": "字形",
      "description": "西汉帛书中的將字呈现隶书笔形。",
      "glyph": "offering-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子甲80 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "offering-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「將」",
      "phase": "字义",
      "description": "郑玄笺解释将为奉。诗句中的将与享相联系，表示奉献。",
      "display": "我將我享",
      "visual": "text",
      "highlightChar": "將",
      "evidence": "《诗经·周颂·我将》",
      "citations": [
        {
          "label": "《诗经·周颂·我将》",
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
      "text": "我將我享",
      "citation": "《诗经·周颂·我将》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "我將我享"
    }
  ],
  "relations": [
    {
      "label": "將",
      "type": "繁体",
      "note": "繁体写作「將」。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 將",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B0%87",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·周颂·我将》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B0%87",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 1076",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1076.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「將」，编号 1076；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "戰國晚期 · 中山王昔壺 · 集成9735 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B0%87/jinwen",
      "note": "汉典字形资料 · 戰國晚期 · 中山王昔壺 · 集成9735 · 字形 31_F199；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-24.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧寸部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B0%87/xiaozhuan",
      "note": "汉典字形资料 · 說文‧寸部 · 字形 27_5C07；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-18.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子甲80 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B0%87/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲80 · 字形 91_F213；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-31.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "toll",
  "title": "政",
  "pinyin": "zhèng",
  "shortGloss": "政治、政事；古时也写作征收或征伐的征。",
  "summary": "政的早期構形通常从正、从攴，正兼声。金文里政有征伐、征收、政事等用法。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "政治、政事；古时也写作征收或征伐的征。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里政读作征，见到金节则不征收，属于古代通行及征收制度的记载。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "見其金節則毋政",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "政",
    "zhèng"
  ],
  "parts": [
    "政"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0235",
    "西周早期 · 班簋 · 集成4341 · 由已核验字体轮廓导出",
    "說文‧攴部 · 由已核验字体轮廓导出",
    "西漢 · 孫臏110 · 由已核验字体轮廓导出",
    "鄂君啟舟節"
  ],
  "witnesses": [
    "toll-oracle",
    "toll-bronze",
    "toll-seal",
    "toll-clerical"
  ],
  "frames": [
    {
      "id": "glyph-toll-oracle",
      "title": "甲骨文里的「政」",
      "phase": "构形",
      "description": "甲骨文摹本呈上下折线与右侧笔画。",
      "glyph": "toll-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0235",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "toll-oracle",
        "ratio": 1.75,
        "boxes": [
          {
            "label": "左部折线",
            "x": 16,
            "y": 10,
            "w": 49,
            "h": 70
          },
          {
            "label": "右部形体",
            "x": 56,
            "y": 15,
            "w": 37,
            "h": 77
          }
        ]
      }
    },
    {
      "id": "glyph-toll-bronze",
      "title": "金文里的「政」",
      "phase": "字形",
      "description": "西周早期班簋的政字，是金文字例。",
      "glyph": "toll-bronze",
      "visual": "character",
      "evidence": "西周早期 · 班簋 · 集成4341 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "toll-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-toll-seal",
      "title": "小篆里的「政」",
      "phase": "字形",
      "description": "《说文》攴部小篆，正与攴的结构较清楚。",
      "glyph": "toll-seal",
      "visual": "character",
      "evidence": "說文‧攴部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "toll-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-toll-clerical",
      "title": "隶书里的「政」",
      "phase": "字形",
      "description": "西汉《孙膑兵法》竹简中的政字呈现隶书笔形。",
      "glyph": "toll-clerical",
      "visual": "character",
      "evidence": "西漢 · 孫臏110 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "toll-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「政」",
      "phase": "字义",
      "description": "这里政读作征，见到金节则不征收，属于古代通行及征收制度的记载。",
      "display": "見其金節則毋政",
      "visual": "text",
      "highlightChar": "政",
      "evidence": "鄂君啟舟節",
      "citations": [
        {
          "label": "鄂君啟舟節",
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
      "text": "見其金節則毋政",
      "citation": "鄂君啟舟節",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "見其金節則毋政"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 政",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%94%BF",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "鄂君啟舟節",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%94%BF",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0235",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0235.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「政」，编号 0235；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 班簋 · 集成4341 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%94%BF/jinwen",
      "note": "汉典字形资料 · 西周早期 · 班簋 · 集成4341 · 字形 31_F1ED；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-13.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧攴部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%94%BF/xiaozhuan",
      "note": "汉典字形资料 · 說文‧攴部 · 字形 27_653F；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-6.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 孫臏110 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%94%BF/lishu",
      "note": "汉典字形资料 · 西漢 · 孫臏110 · 字形 91_F26A；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-17.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push(
{
  "id": "extend",
  "title": "延",
  "pinyin": "yán",
  "shortGloss": "延伸；持续；延长。",
  "summary": "甲骨文和早期金文中使用的「𢓊」与延相通，表现人在路上行走。后来表示远行、长久、延续；春秋金文的道路构件由彳逐渐拉长。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "延伸；持续；延长。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "使我的德行得以延续；延在这里表长久。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "𢓊(延)永余德",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "延",
    "yán"
  ],
  "parts": [
    "延"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "乙3002 · 合3204",
    "oracle-41_E86D",
    "春秋晚期 · 蔡侯紐鐘 · 集成217",
    "bronze-31_E9EE",
    "說文‧㢟部",
    "seal-27_5EF6",
    "西漢 · 居延簡甲143",
    "clerical-91_EB58"
  ],
  "witnesses": [
    "extend-oracle",
    "extend-bronze",
    "extend-seal",
    "extend-clerical"
  ],
  "frames": [
    {
      "id": "glyph-extend-oracle",
      "title": "甲骨文里的「延」",
      "phase": "构形",
      "description": "合3204的档案字例，较早写法与𢓊形相通，注意表示道路和足的部分。",
      "visual": "character",
      "glyph": "extend-oracle",
      "evidence": "乙3002 · 合3204",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "extend-oracle",
        "ratio": 0.7186046511627907,
        "boxes": [
          {
            "label": "道路构件",
            "x": 0,
            "y": 0,
            "w": 42,
            "h": 93
          },
          {
            "label": "足形等构件",
            "x": 39,
            "y": 31,
            "w": 60,
            "h": 68
          }
        ]
      }
    },
    {
      "id": "glyph-extend-bronze",
      "title": "金文里的「延」",
      "phase": "字形",
      "description": "春秋晚期蔡侯纽钟集成217，表示道路的笔画出现延长、转折。",
      "visual": "character",
      "glyph": "extend-bronze",
      "evidence": "春秋晚期 · 蔡侯紐鐘 · 集成217",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "extend-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-extend-seal",
      "title": "小篆里的「延」",
      "phase": "字形",
      "description": "《说文》小篆延释长行也，从㢟丿声。",
      "visual": "character",
      "glyph": "extend-seal",
      "evidence": "說文‧㢟部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "extend-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-extend-clerical",
      "title": "隶书里的「延」",
      "phase": "字形",
      "description": "西汉居延简甲143，廴状笔画逐渐平直。",
      "visual": "character",
      "glyph": "extend-clerical",
      "evidence": "西漢 · 居延簡甲143",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "extend-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「延」",
      "phase": "字义",
      "description": "使我的德行得以延续；延在这里表长久。",
      "display": "𢓊(延)永余德",
      "visual": "text",
      "highlightChar": "延",
      "evidence": "王孙钟铭文",
      "citations": [
        {
          "label": "王孙钟铭文",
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
      "text": "𢓊(延)永余德",
      "citation": "王孙钟铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "𢓊(延)永余德"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 延",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%BB%B6",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "王孙钟铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%BB%B6",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "乙3002 · 合3204",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=41.E86D",
      "note": "汉典字形资料 · 乙3002 · 合3204 · 字形 41_E86D；識印固定版本字体轮廓（oracle-10.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "春秋晚期 · 蔡侯紐鐘 · 集成217",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=31.E9EE",
      "note": "汉典字形资料 · 春秋晚期 · 蔡侯紐鐘 · 集成217 · 字形 31_E9EE；識印固定版本字体轮廓（bronze-11.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧㢟部",
      "url": "https://www.zdic.net/hans/%E5%BB%B6/xiaozhuan",
      "note": "汉典字形资料 · 說文‧㢟部 · 字形 27_5EF6；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 居延簡甲143",
      "url": "https://www.zdic.net/hans/%E5%BB%B6/lishu",
      "note": "汉典字形资料 · 西漢 · 居延簡甲143 · 字形 91_EB58；識印固定版本字体轮廓（clerical-15.woff2，slot 0）"
    }
  ]
},
{
  "id": "peril",
  "title": "危",
  "pinyin": "wēi",
  "shortGloss": "高而令人畏惧；危险。",
  "summary": "关于危的构形，战国文字可见人立于山顶，一种解释是表现高处令人忧惧，后泛指危险。甲骨文、金文阶段有档案归字字例，形体与战国写法有所不同。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "高而令人畏惧；危险。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "世代作为周朝的护卫；危在此借为衛。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "世乍(作)周危(衛)",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "危",
    "wēi"
  ],
  "parts": [
    "危"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "乙6700 賓組 · 合6484",
    "oracle-45_E28B",
    "商代晚期 · 危馬觚考古學報08.3",
    "bronze-37_F766",
    "說文‧危部",
    "seal-27_5371",
    "西漢 · 老子甲後354",
    "clerical-93_E680"
  ],
  "witnesses": [
    "peril-oracle",
    "peril-bronze",
    "peril-seal",
    "peril-clerical"
  ],
  "frames": [
    {
      "id": "glyph-peril-oracle",
      "title": "甲骨文里的「危」",
      "phase": "构形",
      "description": "合6484甲骨归字字例。据档案展示早期形态，可与后世山崖、人形写法对照。",
      "visual": "character",
      "glyph": "peril-oracle",
      "evidence": "乙6700 賓組 · 合6484",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "peril-oracle",
        "ratio": 0.5214926658639691,
        "boxes": [
          {
            "label": "早期归字形体",
            "x": 1,
            "y": 0,
            "w": 98,
            "h": 98
          }
        ]
      }
    },
    {
      "id": "glyph-peril-bronze",
      "title": "金文里的「危」",
      "phase": "字形",
      "description": "商代晚期危马觚（《考古学报》2008年第3期）铭文字例，展示另一阶段归字形态。",
      "visual": "character",
      "glyph": "peril-bronze",
      "evidence": "商代晚期 · 危馬觚考古學報08.3",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "peril-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-peril-seal",
      "title": "小篆里的「危」",
      "phase": "字形",
      "description": "《说文》小篆危释在高而惧也，从厃、自卪止之。",
      "visual": "character",
      "glyph": "peril-seal",
      "evidence": "說文‧危部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "peril-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-peril-clerical",
      "title": "隶书里的「危」",
      "phase": "字形",
      "description": "西汉老子甲后354的危字，线条趋为隶书形态。",
      "visual": "character",
      "glyph": "peril-clerical",
      "evidence": "西漢 · 老子甲後354",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "peril-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「危」",
      "phase": "字义",
      "description": "世代作为周朝的护卫；危在此借为衛。",
      "display": "世乍(作)周危(衛)",
      "visual": "text",
      "highlightChar": "危",
      "evidence": "《清华简二·系年》简15",
      "citations": [
        {
          "label": "《清华简二·系年》简15",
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
      "text": "世乍(作)周危(衛)",
      "citation": "《清华简二·系年》简15",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "世乍(作)周危(衛)"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 危",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8D%B1",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《清华简二·系年》简15",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8D%B1",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "乙6700 賓組 · 合6484",
      "url": "https://www.zdic.net/hans/%E5%8D%B1/jiaguwen",
      "note": "汉典字形资料 · 乙6700 賓組 · 合6484 · 字形 45_E28B；識印固定版本字体轮廓（oracle-9.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 危馬觚考古學報08.3",
      "url": "https://www.zdic.net/hans/%E5%8D%B1/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 危馬觚考古學報08.3 · 字形 37_F766；識印固定版本字体轮廓（bronze-10.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧危部",
      "url": "https://www.zdic.net/hans/%E5%8D%B1/xiaozhuan",
      "note": "汉典字形资料 · 說文‧危部 · 字形 27_5371；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後354",
      "url": "https://www.zdic.net/hans/%E5%8D%B1/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後354 · 字形 93_E680；識印固定版本字体轮廓（clerical-13.woff2，slot 0）"
    }
  ]
},
{
  "id": "allTogether",
  "title": "皆",
  "pinyin": "jiē",
  "shortGloss": "都；全都。",
  "summary": "皆的早期甲骨构形初义尚不明确，有不同释形。金文有从二人、从甘的写法，字义已可表示俱、都。《说文》释皆为俱词。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "都；全都。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "诸侯全都前来祝贺；皆表示全部。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "者(諸)侯皆賀",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "皆",
    "jiē"
  ],
  "parts": [
    "皆"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "後2.23.10 無名組 · 合30453",
    "oracle-41_E68E",
    "戰國晚期 · 中山王昔鼎 · 集成2840",
    "bronze-31_F4A5",
    "說文‧𦣹部",
    "seal-27_7686",
    "西漢 · 老子甲24",
    "clerical-91_F3E2"
  ],
  "witnesses": [
    "allTogether-oracle",
    "allTogether-bronze",
    "allTogether-seal",
    "allTogether-clerical"
  ],
  "frames": [
    {
      "id": "glyph-allTogether-oracle",
      "title": "甲骨文里的「皆」",
      "phase": "构形",
      "description": "合30453甲骨归字字例，观察较早的复杂构件，甲骨构形解释尚有不同。",
      "visual": "character",
      "glyph": "allTogether-oracle",
      "evidence": "後2.23.10 無名組 · 合30453",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "allTogether-oracle",
        "ratio": 0.38186946795058846,
        "boxes": [
          {
            "label": "较早的复杂构件",
            "x": 0,
            "y": 0,
            "w": 98,
            "h": 75
          },
          {
            "label": "下部口形",
            "x": 1,
            "y": 73,
            "w": 98,
            "h": 26
          }
        ]
      }
    },
    {
      "id": "glyph-allTogether-bronze",
      "title": "金文里的「皆」",
      "phase": "字形",
      "description": "战国晚期中山王鼎集成2840字例。铭文有「谋虑皆从」，用皆表示全都。",
      "visual": "character",
      "glyph": "allTogether-bronze",
      "evidence": "戰國晚期 · 中山王昔鼎 · 集成2840",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "allTogether-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-allTogether-seal",
      "title": "小篆里的「皆」",
      "phase": "字形",
      "description": "《说文》小篆皆释俱词也，从比从白。",
      "visual": "character",
      "glyph": "allTogether-seal",
      "evidence": "說文‧𦣹部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "allTogether-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-allTogether-clerical",
      "title": "隶书里的「皆」",
      "phase": "字形",
      "description": "西汉老子甲24的隶书字例，上下结构逐渐平直。",
      "visual": "character",
      "glyph": "allTogether-clerical",
      "evidence": "西漢 · 老子甲24",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "allTogether-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「皆」",
      "phase": "字义",
      "description": "诸侯全都前来祝贺；皆表示全部。",
      "display": "者(諸)侯皆賀",
      "visual": "text",
      "highlightChar": "皆",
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
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "者(諸)侯皆賀",
      "citation": "中山王方壶铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "者(諸)侯皆賀"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 皆",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9A%86",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "中山王方壶铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9A%86",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "後2.23.10 無名組 · 合30453",
      "url": "https://www.zdic.net/hans/%E7%9A%86/jiaguwen",
      "note": "汉典字形资料 · 後2.23.10 無名組 · 合30453 · 字形 41_E68E；識印固定版本字体轮廓（oracle-4.woff2，slot 0）"
    },
    {
      "id": "witness-1",
      "label": "戰國晚期 · 中山王昔鼎 · 集成2840",
      "url": "https://www.zdic.net/hans/%E7%9A%86/jinwen",
      "note": "汉典字形资料 · 戰國晚期 · 中山王昔鼎 · 集成2840 · 字形 31_F4A5；識印固定版本字体轮廓（bronze-4.woff2，slot 1）"
    },
    {
      "id": "witness-2",
      "label": "說文‧𦣹部",
      "url": "https://www.zdic.net/hans/%E7%9A%86/xiaozhuan",
      "note": "汉典字形资料 · 說文‧𦣹部 · 字形 27_7686；識印固定版本字体轮廓（seal-2.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲24",
      "url": "https://www.zdic.net/hans/%E7%9A%86/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲24 · 字形 91_F3E2；識印固定版本字体轮廓（clerical-6.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push({
  "id": "crowned",
  "title": "皇",
  "pinyin": "huáng",
  "shortGloss": "皇帝、君主；古时也有盛大、美丽等义。",
  "summary": "皇的早期构形有冠冕、火光、日光等解释。有一种解释据良渚的三叉形玉冠饰，认为字上部表现羽饰冠冕。古书中皇也用作冠冕名。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "皇帝、君主；古时也有盛大、美丽等义。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "皇在这里指冠冕。郑玄注释皇为冕属，并提到画羽为饰。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "有虞氏皇而祭",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "皇",
    "huáng"
  ],
  "parts": [
    "皇"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "後2.19.3 𠂤賓間 · 合6960 · 由已核验字体轮廓导出",
    "商代晚期 · 萬鼎 · 集成1134 · 由已核验字体轮廓导出",
    "說文‧王部 · 由已核验字体轮廓导出",
    "西漢 · 老子乙前86上 · 由已核验字体轮廓导出",
    "《礼记·王制》"
  ],
  "witnesses": [
    "crowned-oracle",
    "crowned-bronze",
    "crowned-seal",
    "crowned-clerical"
  ],
  "frames": [
    {
      "id": "glyph-crowned-oracle",
      "title": "甲骨文里的「皇」",
      "phase": "构形",
      "description": "这件甲骨文见于合集6960，上部可见向上伸出的分叉形笔画，另有组合构件。冠冕是关于其构形的一种解释。",
      "glyph": "crowned-oracle",
      "visual": "character",
      "evidence": "後2.19.3 𠂤賓間 · 合6960 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "crowned-oracle",
        "ratio": 1.4576271186440677,
        "boxes": [
          {
            "label": "上方分叉",
            "x": 45,
            "y": 5,
            "w": 47,
            "h": 50
          },
          {
            "label": "下方构件",
            "x": 10,
            "y": 54,
            "w": 60,
            "h": 40
          }
        ]
      }
    },
    {
      "id": "glyph-crowned-bronze",
      "title": "金文里的「皇」",
      "phase": "字形",
      "description": "商代晚期萬鼎上的皇字为金文实例。",
      "glyph": "crowned-bronze",
      "visual": "character",
      "evidence": "商代晚期 · 萬鼎 · 集成1134 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "crowned-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-crowned-seal",
      "title": "小篆里的「皇」",
      "phase": "字形",
      "description": "《说文》王部小篆，笔画与组合结构逐渐规整。",
      "glyph": "crowned-seal",
      "visual": "character",
      "evidence": "說文‧王部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "crowned-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-crowned-clerical",
      "title": "隶书里的「皇」",
      "phase": "字形",
      "description": "西汉帛书《老子》乙本中的皇字为隶书见证。",
      "glyph": "crowned-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子乙前86上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "crowned-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「皇」",
      "phase": "字义",
      "description": "皇在这里指冠冕。郑玄注释皇为冕属，并提到画羽为饰。",
      "display": "有虞氏皇而祭",
      "visual": "text",
      "highlightChar": "皇",
      "evidence": "《礼记·王制》",
      "citations": [
        {
          "label": "《礼记·王制》",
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
      "text": "有虞氏皇而祭",
      "citation": "《礼记·王制》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "有虞氏皇而祭"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 皇",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9A%87",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《礼记·王制》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9A%87",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "後2.19.3 𠂤賓間 · 合6960 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%9A%87/jiaguwen",
      "note": "汉典字形资料 · 後2.19.3 𠂤賓間 · 合6960 · 字形 45_F2D9；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，oracle-3.woff2，slot 0）"
    },
    {
      "id": "artifact-bronze",
      "label": "商代晚期 · 萬鼎 · 集成1134 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%9A%87/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 萬鼎 · 集成1134 · 字形 31_E1C9；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-3.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧王部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%9A%87/xiaozhuan",
      "note": "汉典字形资料 · 說文‧王部 · 字形 27_7687；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-2.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子乙前86上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%9A%87/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前86上 · 字形 91_E17E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-5.woff2，slot 1）"
    }
  ]
});

window.ANCIENT_ENTRIES.push(
{
  "id": "high",
  "title": "高",
  "pinyin": "gāo",
  "shortGloss": "高；高大的楼台；引申为高尚等。",
  "summary": "早期高字表现筑于高台基上的楼观，借高楼表高的意思。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "高；高大的楼台；引申为高尚等。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "台室建筑应该崇高宽敞，此处高指高度。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "臺室則崇高",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "高",
    "gāo"
  ],
  "parts": [
    "高"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0405",
    "oracle-0405",
    "西周早期 · 亞高作父癸簋 · 集成3655 · 由已核验字体轮廓导出",
    "bronze-32_E7FE",
    "說文‧高部 · 由已核验字体轮廓导出",
    "seal-27_9AD8",
    "西漢 · 老子甲57 · 由已核验字体轮廓导出",
    "clerical-92_E517"
  ],
  "witnesses": [
    "high-oracle",
    "high-bronze",
    "high-seal",
    "high-clerical"
  ],
  "frames": [
    {
      "id": "glyph-high-oracle",
      "title": "甲骨文里的「高」",
      "phase": "构形",
      "description": "早期摹本以楼观、台基的形象表现高。",
      "visual": "character",
      "glyph": "high-oracle",
      "evidence": "档案归字摹本 · JGW 0405",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "high-oracle",
        "ratio": 0.5833333333333334,
        "boxes": [
          {
            "label": "上部楼观",
            "x": 17,
            "y": 5,
            "w": 68,
            "h": 52
          },
          {
            "label": "下部台基",
            "x": 11,
            "y": 62,
            "w": 78,
            "h": 32
          }
        ]
      }
    },
    {
      "id": "glyph-high-bronze",
      "title": "金文里的「高」",
      "phase": "字形",
      "description": "西周早期亚高作父癸簋字例中可见建筑形线索。",
      "visual": "character",
      "glyph": "high-bronze",
      "evidence": "西周早期 · 亞高作父癸簋 · 集成3655 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "high-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-high-seal",
      "title": "小篆里的「高」",
      "phase": "字形",
      "description": "《说文》高部小篆结构规整。",
      "visual": "character",
      "glyph": "high-seal",
      "evidence": "說文‧高部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "high-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-high-clerical",
      "title": "隶书里的「高」",
      "phase": "字形",
      "description": "西汉老子甲57字形趋于平直。",
      "visual": "character",
      "glyph": "high-clerical",
      "evidence": "西漢 · 老子甲57 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "high-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「高」",
      "phase": "字义",
      "description": "台室建筑应该崇高宽敞，此处高指高度。",
      "display": "臺室則崇高",
      "visual": "text",
      "highlightChar": "高",
      "evidence": "马王堆帛书老子甲本卷后古佚书",
      "citations": [
        {
          "label": "马王堆帛书老子甲本卷后古佚书",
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
      "text": "臺室則崇高",
      "citation": "马王堆帛书老子甲本卷后古佚书",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "臺室則崇高"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 高",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%AB%98",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "马王堆帛书老子甲本卷后古佚书",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%AB%98",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0405",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0405.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「高」，编号 0405；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 亞高作父癸簋 · 集成3655 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%AB%98/jinwen",
      "note": "汉典字形资料 · 字形 32_E7FE；識印固定版本字体轮廓（bronze-2.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧高部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%AB%98/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_9AD8；識印固定版本字体轮廓（seal-1.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲57 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%AB%98/lishu",
      "note": "汉典字形资料 · 字形 92_E517；識印固定版本字体轮廓（clerical-3.woff2，slot 1）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "eaves",
  "title": "宇",
  "pinyin": "yǔ",
  "shortGloss": "屋檐、屋宇；后来表示空间。",
  "summary": "古宇字从宀、于声，宀形表示屋顶，本义为屋宇、屋边。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "屋檐、屋宇；后来表示空间。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "宇誨读为訏謨，指宏大的谋划。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "井帥宇誨",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "宇",
    "yǔ"
  ],
  "parts": [
    "宇"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1123",
    "oracle-1123",
    "西周中期 · 史墻盤 · 集成10175 · 由已核验字体轮廓导出",
    "bronze-32_F3D3",
    "說文‧宀部 · 由已核验字体轮廓导出",
    "seal-27_5B87",
    "東漢 · 開通褒斜道刻石 · 由已核验字体轮廓导出",
    "clerical-92_F1D4"
  ],
  "witnesses": [
    "eaves-oracle",
    "eaves-bronze",
    "eaves-seal",
    "eaves-clerical"
  ],
  "frames": [
    {
      "id": "glyph-eaves-oracle",
      "title": "甲骨文里的「宇」",
      "phase": "构形",
      "description": "早期归字摹本见屋盖与声符写法。",
      "visual": "character",
      "glyph": "eaves-oracle",
      "evidence": "档案归字摹本 · JGW 1123",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "eaves-oracle",
        "ratio": 0.75,
        "boxes": [
          {
            "label": "屋盖",
            "x": 10,
            "y": 5,
            "w": 81,
            "h": 32
          },
          {
            "label": "下方声符",
            "x": 24,
            "y": 40,
            "w": 55,
            "h": 54
          }
        ]
      }
    },
    {
      "id": "glyph-eaves-bronze",
      "title": "金文里的「宇」",
      "phase": "字形",
      "description": "西周中期史墙盘的宇字，从宀、于声。",
      "visual": "character",
      "glyph": "eaves-bronze",
      "evidence": "西周中期 · 史墻盤 · 集成10175 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "eaves-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-eaves-seal",
      "title": "小篆里的「宇」",
      "phase": "字形",
      "description": "《说文》宀部，宇释屋边，从宀于声。",
      "visual": "character",
      "glyph": "eaves-seal",
      "evidence": "說文‧宀部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "eaves-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-eaves-clerical",
      "title": "隶书里的「宇」",
      "phase": "字形",
      "description": "东汉开通褒斜道刻石的隶书字例。",
      "visual": "character",
      "glyph": "eaves-clerical",
      "evidence": "東漢 · 開通褒斜道刻石 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "eaves-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「宇」",
      "phase": "字义",
      "description": "宇誨读为訏謨，指宏大的谋划。",
      "display": "井帥宇誨",
      "visual": "text",
      "highlightChar": "宇",
      "evidence": "史墙盘铭文",
      "citations": [
        {
          "label": "史墙盘铭文",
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
      "text": "井帥宇誨",
      "citation": "史墙盘铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "井帥宇誨"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 宇",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AE%87",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "史墙盘铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AE%87",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 1123",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1123.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「宇」，编号 1123；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 史墻盤 · 集成10175 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%87/jinwen",
      "note": "汉典字形资料 · 字形 32_F3D3；識印固定版本字体轮廓（bronze-12.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧宀部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%87/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_5B87；識印固定版本字体轮廓（seal-6.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "東漢 · 開通褒斜道刻石 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%87/lishu",
      "note": "汉典字形资料 · 字形 92_F1D4；識印固定版本字体轮廓（clerical-16.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "land",
  "title": "陆",
  "pinyin": "lù",
  "shortGloss": "陆地；古指大土山、高平地。",
  "summary": "甲骨文的陆形从阜与圥，阜表示山陵，圥表声；本义高土山，后来引申为陆地。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "陆地；古指大土山、高平地。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "鸿雁逐渐飞到土山上。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "鴻漸于陸",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "陆",
    "陸",
    "lù"
  ],
  "parts": [
    "陸"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    ".30.7 合36825 黃組 · 續3 · 由已核验字体轮廓导出",
    "oracle-45_F1A9",
    "商代晚期 · 陸冊父乙卣 · 集成5052 · 由已核验字体轮廓导出",
    "bronze-34_E41C",
    "說文‧阜部 · 由已核验字体轮廓导出",
    "seal-27_9678",
    "西漢 · 江陵九號漢墓木牘1 · 由已核验字体轮廓导出",
    "clerical-94_EA8C"
  ],
  "witnesses": [
    "land-oracle",
    "land-bronze",
    "land-seal",
    "land-clerical"
  ],
  "frames": [
    {
      "id": "glyph-land-oracle",
      "title": "甲骨文里的「陸」",
      "phase": "构形",
      "description": "档案归字形为阜和两个圥形的组合；现存卜辞残缺。",
      "visual": "character",
      "glyph": "land-oracle",
      "evidence": ".30.7 合36825 黃組 · 續3 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "land-oracle",
        "ratio": 0.41356589147286826,
        "boxes": [
          {
            "label": "阜旁及圥形",
            "x": 9,
            "y": 8,
            "w": 81,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-land-bronze",
      "title": "金文里的「陸」",
      "phase": "字形",
      "description": "商代晚期陸冊父乙卣是归字实例。",
      "visual": "character",
      "glyph": "land-bronze",
      "evidence": "商代晚期 · 陸冊父乙卣 · 集成5052 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "land-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-land-seal",
      "title": "小篆里的「陸」",
      "phase": "字形",
      "description": "《说文》阜部小篆，陆释高平地。",
      "visual": "character",
      "glyph": "land-seal",
      "evidence": "說文‧阜部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "land-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-land-clerical",
      "title": "隶书里的「陸」",
      "phase": "字形",
      "description": "西汉江陵九号汉墓木牍1字形。",
      "visual": "character",
      "glyph": "land-clerical",
      "evidence": "西漢 · 江陵九號漢墓木牘1 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "land-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「陸」",
      "phase": "字义",
      "description": "鸿雁逐渐飞到土山上。",
      "display": "鴻漸于陸",
      "visual": "text",
      "highlightChar": "陸",
      "evidence": "上博楚竹书《周易》简50",
      "citations": [
        {
          "label": "上博楚竹书《周易》简50",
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
      "text": "鴻漸于陸",
      "citation": "上博楚竹书《周易》简50",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "鴻漸于陸"
    }
  ],
  "relations": [
    {
      "type": "繁体",
      "label": "陸",
      "note": "规范简体写作陆。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 陸",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%99%B8",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "上博楚竹书《周易》简50",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%99%B8",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": ".30.7 合36825 黃組 · 續3 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%B8/jiaguwen",
      "note": "汉典字形资料 · 字形 45_F1A9；識印固定版本字体轮廓（oracle-28.woff2，slot 0）。"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 陸冊父乙卣 · 集成5052 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%B8/jinwen",
      "note": "汉典字形资料 · 字形 34_E41C；識印固定版本字体轮廓（bronze-37.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧阜部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%B8/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_9678；識印固定版本字体轮廓（seal-33.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 江陵九號漢墓木牘1 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%B8/lishu",
      "note": "汉典字形资料 · 字形 94_EA8C；識印固定版本字体轮廓（clerical-51.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "descend",
  "title": "降",
  "pinyin": "jiàng",
  "shortGloss": "下降；降落；另一读音为降服。",
  "summary": "早期降字从阜与两个脚趾向下的止形，表现自山陵下行。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "下降；降落；另一读音为降服。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "降与陟相对，表示下山和登山。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "降陟",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "降",
    "jiàng"
  ],
  "parts": [
    "降"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1010",
    "oracle-1010",
    "西周早期 · 大保簋 · 集成4140 · 由已核验字体轮廓导出",
    "bronze-34_E436",
    "說文‧阜部 · 由已核验字体轮廓导出",
    "seal-27_964D",
    "西漢 · 老子乙前10下 · 由已核验字体轮廓导出",
    "clerical-94_EAC4"
  ],
  "witnesses": [
    "descend-oracle",
    "descend-bronze",
    "descend-seal",
    "descend-clerical"
  ],
  "frames": [
    {
      "id": "glyph-descend-oracle",
      "title": "甲骨文里的「降」",
      "phase": "构形",
      "description": "归字摹本从阜及足形，足趾朝下。",
      "visual": "character",
      "glyph": "descend-oracle",
      "evidence": "档案归字摹本 · JGW 1010",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "descend-oracle",
        "ratio": 0.625,
        "boxes": [
          {
            "label": "阜形",
            "x": 8,
            "y": 6,
            "w": 40,
            "h": 88
          },
          {
            "label": "两下行足形",
            "x": 52,
            "y": 8,
            "w": 40,
            "h": 85
          }
        ]
      }
    },
    {
      "id": "glyph-descend-bronze",
      "title": "金文里的「降」",
      "phase": "字形",
      "description": "西周早期大保簋的降字可见相关构件。",
      "visual": "character",
      "glyph": "descend-bronze",
      "evidence": "西周早期 · 大保簋 · 集成4140 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "descend-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-descend-seal",
      "title": "小篆里的「降」",
      "phase": "字形",
      "description": "《说文》阜部小篆，降释下，从阜夅声。",
      "visual": "character",
      "glyph": "descend-seal",
      "evidence": "說文‧阜部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "descend-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-descend-clerical",
      "title": "隶书里的「降」",
      "phase": "字形",
      "description": "西汉老子乙前10下字例的隶写。",
      "visual": "character",
      "glyph": "descend-clerical",
      "evidence": "西漢 · 老子乙前10下 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "descend-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「降」",
      "phase": "字义",
      "description": "降与陟相对，表示下山和登山。",
      "display": "降陟",
      "visual": "text",
      "highlightChar": "降",
      "evidence": "《甲骨文合集》15377",
      "citations": [
        {
          "label": "《甲骨文合集》15377",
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
      "text": "降陟",
      "citation": "《甲骨文合集》15377",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "降陟"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 降",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%99%8D",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》15377",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%99%8D",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 1010",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1010.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「降」，编号 1010；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 大保簋 · 集成4140 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%8D/jinwen",
      "note": "汉典字形资料 · 字形 34_E436；識印固定版本字体轮廓（bronze-4.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧阜部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%8D/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_964D；識印固定版本字体轮廓（seal-2.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前10下 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%99%8D/lishu",
      "note": "汉典字形资料 · 字形 94_EAC4；識印固定版本字体轮廓（clerical-6.woff2，slot 1）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "distant",
  "title": "远",
  "pinyin": "yuǎn",
  "shortGloss": "距离遥远；时间久远。",
  "summary": "古文字遠从彳或辵、袁声，道路或行走的部件表现路途遥远。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "距离遥远；时间久远。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "商王前往远处打猎。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王其田遠",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "远",
    "遠",
    "yuǎn"
  ],
  "parts": [
    "遠"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1068",
    "oracle-1068",
    "西周中期 · 史墻盤 · 集成10175 · 由已核验字体轮廓导出",
    "bronze-31_E8C7",
    "說文‧辵部 · 由已核验字体轮廓导出",
    "seal-27_9060",
    "西漢 · 老子甲20 · 由已核验字体轮廓导出",
    "clerical-91_EA34"
  ],
  "witnesses": [
    "distant-oracle",
    "distant-bronze",
    "distant-seal",
    "distant-clerical"
  ],
  "frames": [
    {
      "id": "glyph-distant-oracle",
      "title": "甲骨文里的「遠」",
      "phase": "构形",
      "description": "早期归字摹本可见道路或行走与声符组合。",
      "visual": "character",
      "glyph": "distant-oracle",
      "evidence": "档案归字摹本 · JGW 1068",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "distant-oracle",
        "ratio": 0.8529411764705882,
        "boxes": [
          {
            "label": "行走与声符组合",
            "x": 8,
            "y": 8,
            "w": 84,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-distant-bronze",
      "title": "金文里的「遠」",
      "phase": "字形",
      "description": "西周中期史墙盘的远字从辵相关构件。",
      "visual": "character",
      "glyph": "distant-bronze",
      "evidence": "西周中期 · 史墻盤 · 集成10175 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "distant-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-distant-seal",
      "title": "小篆里的「遠」",
      "phase": "字形",
      "description": "《说文》辵部小篆，远释辽，从辵袁声。",
      "visual": "character",
      "glyph": "distant-seal",
      "evidence": "說文‧辵部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "distant-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-distant-clerical",
      "title": "隶书里的「遠」",
      "phase": "字形",
      "description": "西汉老子甲20隶书写法。",
      "visual": "character",
      "glyph": "distant-clerical",
      "evidence": "西漢 · 老子甲20 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "distant-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「遠」",
      "phase": "字义",
      "description": "商王前往远处打猎。",
      "display": "王其田遠",
      "visual": "text",
      "highlightChar": "遠",
      "evidence": "《屯南》3759",
      "citations": [
        {
          "label": "《屯南》3759",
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
      "text": "王其田遠",
      "citation": "《屯南》3759",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "王其田遠"
    }
  ],
  "relations": [
    {
      "type": "繁体",
      "label": "遠",
      "note": "规范简体写作远。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 遠",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%81%A0",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《屯南》3759",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%81%A0",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 1068",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1068.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「遠」，编号 1068；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周中期 · 史墻盤 · 集成10175 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%81%A0/jinwen",
      "note": "汉典字形资料 · 字形 31_E8C7；識印固定版本字体轮廓（bronze-35.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧辵部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%81%A0/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_9060；識印固定版本字体轮廓（seal-31.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲20 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%81%A0/lishu",
      "note": "汉典字形资料 · 字形 91_EA34；識印固定版本字体轮廓（clerical-49.woff2，slot 1）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "song-house",
  "title": "宋",
  "pinyin": "sòng",
  "shortGloss": "古国名、姓氏。古字形为屋下木形。",
  "summary": "宋早期宀木组合含义未定。一种解释为木梁柱组成的居宅，另一种解释为屋中神主。甲金文实际用例多见地名、人名、国名。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古国名、姓氏。古字形为屋下木形。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "到宋地去。宋在这个卜辞中是地名。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "往宋",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "宋",
    "sòng"
  ],
  "parts": [
    "宋"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0564",
    "oracle-0564",
    "西周早期 · 臣衛父辛尊 · 集成5987 · 由已核验字体轮廓导出",
    "bronze-32_F5AD",
    "說文‧宀部 · 由已核验字体轮廓导出",
    "seal-27_5B8B",
    "西漢 · 春秋事語78 · 由已核验字体轮廓导出",
    "clerical-92_F319"
  ],
  "witnesses": [
    "song-house-oracle",
    "song-house-bronze",
    "song-house-seal",
    "song-house-clerical"
  ],
  "frames": [
    {
      "id": "glyph-song-house-oracle",
      "title": "甲骨文里的「宋」",
      "phase": "构形",
      "description": "甲骨宋的外部是屋顶形，里面是木形。",
      "visual": "character",
      "glyph": "song-house-oracle",
      "evidence": "档案归字摹本 · JGW 0564",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "song-house-oracle",
        "ratio": 0.5833333333333334,
        "boxes": [
          {
            "label": "上部宀形",
            "x": 16,
            "y": 8,
            "w": 69,
            "h": 48
          },
          {
            "label": "屋中木形",
            "x": 22,
            "y": 28,
            "w": 57,
            "h": 65
          }
        ]
      }
    },
    {
      "id": "glyph-song-house-bronze",
      "title": "金文里的「宋」",
      "phase": "字形",
      "description": "西周早期金文保留宀与木的组合。",
      "visual": "character",
      "glyph": "song-house-bronze",
      "evidence": "西周早期 · 臣衛父辛尊 · 集成5987 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "song-house-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-song-house-seal",
      "title": "小篆里的「宋」",
      "phase": "字形",
      "description": "《说文》释宋为居，从宀、从木。",
      "visual": "character",
      "glyph": "song-house-seal",
      "evidence": "說文‧宀部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "song-house-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-song-house-clerical",
      "title": "隶书里的「宋」",
      "phase": "字形",
      "description": "西汉竹帛书中的宋字已采用隶书写法。",
      "visual": "character",
      "glyph": "song-house-clerical",
      "evidence": "西漢 · 春秋事語78 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "song-house-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「宋」",
      "phase": "字义",
      "description": "到宋地去。宋在这个卜辞中是地名。",
      "display": "往宋",
      "visual": "text",
      "highlightChar": "宋",
      "evidence": "《甲骨文合集》20240",
      "citations": [
        {
          "label": "《甲骨文合集》20240",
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
      "text": "往宋",
      "citation": "《甲骨文合集》20240",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "往宋"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 宋",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AE%8B",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》20240",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AE%8B",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0564",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0564.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「宋」，编号 0564；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 臣衛父辛尊 · 集成5987 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%8B/jinwen",
      "note": "汉典字形资料 · 西周早期 · 臣衛父辛尊 · 集成5987 · 字形 32_F5AD；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-9.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧宀部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%8B/xiaozhuan",
      "note": "汉典字形资料 · 說文‧宀部 · 字形 27_5B8B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 春秋事語78 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AE%8B/lishu",
      "note": "汉典字形资料 · 西漢 · 春秋事語78 · 字形 92_F319；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-12.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "rope-making",
  "title": "索",
  "pinyin": "suǒ",
  "shortGloss": "绳索；索取；寻求。",
  "summary": "早期索字与搓丝成绳有关，有学者据双手、丝绳形解释为制作绳索；后来又表示绳索和索求。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "绳索；索取；寻求。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "晚上搓绳。这里索是制作绳索的意思。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "宵爾索綯",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "索",
    "suǒ"
  ],
  "parts": [
    "索"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0469",
    "oracle-0469",
    "西周晚期 · 輔師𠭰簋 · 集成4286 · 由已核验字体轮廓导出",
    "bronze-33_F7B3",
    "說文‧𣎵部 · 由已核验字体轮廓导出",
    "seal-27_7D22",
    "西漢 · 老子甲後207 · 由已核验字体轮廓导出",
    "clerical-92_E9F0"
  ],
  "witnesses": [
    "rope-making-oracle",
    "rope-making-bronze",
    "rope-making-seal",
    "rope-making-clerical"
  ],
  "frames": [
    {
      "id": "glyph-rope-making-oracle",
      "title": "甲骨文里的「索」",
      "phase": "构形",
      "description": "这个甲骨摹本有中央绳线形和交结状线条。",
      "visual": "character",
      "glyph": "rope-making-oracle",
      "evidence": "档案归字摹本 · JGW 0469",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "rope-making-oracle",
        "ratio": 0.4444444444444444,
        "boxes": [
          {
            "label": "中央纵线",
            "x": 41,
            "y": 7,
            "w": 24,
            "h": 84
          },
          {
            "label": "交结线条",
            "x": 22,
            "y": 27,
            "w": 56,
            "h": 45
          }
        ]
      }
    },
    {
      "id": "glyph-rope-making-bronze",
      "title": "金文里的「索」",
      "phase": "字形",
      "description": "早期金文有素形与双手形组合的写法。",
      "visual": "character",
      "glyph": "rope-making-bronze",
      "evidence": "西周晚期 · 輔師𠭰簋 · 集成4286 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "rope-making-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-rope-making-seal",
      "title": "小篆里的「索」",
      "phase": "字形",
      "description": "《说文》以可作绳索的茎叶释索，小篆包含糸形。",
      "visual": "character",
      "glyph": "rope-making-seal",
      "evidence": "說文‧𣎵部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "rope-making-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-rope-making-clerical",
      "title": "隶书里的「索」",
      "phase": "字形",
      "description": "西汉帛书索字采用隶书笔势。",
      "visual": "character",
      "glyph": "rope-making-clerical",
      "evidence": "西漢 · 老子甲後207 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "rope-making-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「索」",
      "phase": "字义",
      "description": "晚上搓绳。这里索是制作绳索的意思。",
      "display": "宵爾索綯",
      "visual": "text",
      "highlightChar": "索",
      "evidence": "《诗经·豳风·七月》",
      "citations": [
        {
          "label": "《诗经·豳风·七月》",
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
      "text": "宵爾索綯",
      "citation": "《诗经·豳风·七月》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "宵爾索綯"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 索",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%B4%A2",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·豳风·七月》",
      "url": "https://zh.wikisource.org/zh-hant/%E8%A9%A9%E7%B6%93/%E4%B8%83%E6%9C%88",
      "note": "传世诗篇文例。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0469",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0469.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「索」，编号 0469；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周晚期 · 輔師𠭰簋 · 集成4286 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B4%A2/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 輔師𠭰簋 · 集成4286 · 字形 33_F7B3；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-9.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧𣎵部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B4%A2/xiaozhuan",
      "note": "汉典字形资料 · 說文‧𣎵部 · 字形 27_7D22；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲後207 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B4%A2/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲後207 · 字形 92_E9F0；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-12.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "transformFigure",
  "title": "化",
  "pinyin": "huà",
  "shortGloss": "变化；改变；教化。",
  "summary": "甲金文常由朝向相反的人形组成。一种解释认为以一正一倒的人形表现颠倒变化，构形本义仍有讨论。《说文》释化为教行也。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "变化；改变；教化。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "中子化辅佐楚王；化在这里用作人名。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "中子化用保楚王",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "化",
    "huà"
  ],
  "parts": [
    "化"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "菁6.1 賓組 · 合137",
    "oracle-45_EBED",
    "春秋 · 中子化盤 · 集成10137",
    "bronze-33_E067",
    "說文‧𠤎部",
    "seal-27_5316",
    "西漢 · 老子甲42",
    "clerical-92_F80D"
  ],
  "witnesses": [
    "transformFigure-oracle",
    "transformFigure-bronze",
    "transformFigure-seal",
    "transformFigure-clerical"
  ],
  "frames": [
    {
      "id": "glyph-transformFigure-oracle",
      "title": "甲骨文里的「化」",
      "phase": "构形",
      "description": "合137的甲骨字例，观察相对的两个人形。",
      "visual": "character",
      "glyph": "transformFigure-oracle",
      "evidence": "菁6.1 賓組 · 合137",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "transformFigure-oracle",
        "ratio": 0.35214669051878356,
        "boxes": [
          {
            "label": "倒向的人形",
            "x": 0,
            "y": 50,
            "w": 45,
            "h": 49
          },
          {
            "label": "正向的人形",
            "x": 54,
            "y": 0,
            "w": 45,
            "h": 75
          }
        ]
      }
    },
    {
      "id": "glyph-transformFigure-bronze",
      "title": "金文里的「化」",
      "phase": "字形",
      "description": "春秋中子化盘集成10137的化字，铭文里中子化是人名。",
      "visual": "character",
      "glyph": "transformFigure-bronze",
      "evidence": "春秋 · 中子化盤 · 集成10137",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "transformFigure-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-transformFigure-seal",
      "title": "小篆里的「化」",
      "phase": "字形",
      "description": "《说文》小篆化，从𠤎从人，𠤎亦声。",
      "visual": "character",
      "glyph": "transformFigure-seal",
      "evidence": "說文‧𠤎部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "transformFigure-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-transformFigure-clerical",
      "title": "隶书里的「化」",
      "phase": "字形",
      "description": "西汉老子甲42的化字，左右人形逐渐写为平直的隶书笔画。",
      "visual": "character",
      "glyph": "transformFigure-clerical",
      "evidence": "西漢 · 老子甲42",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "transformFigure-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「化」",
      "phase": "字义",
      "description": "中子化辅佐楚王；化在这里用作人名。",
      "display": "中子化用保楚王",
      "visual": "text",
      "highlightChar": "化",
      "evidence": "中子化盘，《殷周金文集成》10137",
      "citations": [
        {
          "label": "中子化盘，《殷周金文集成》10137",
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
      "text": "中子化用保楚王",
      "citation": "中子化盘，《殷周金文集成》10137",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "中子化用保楚王"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 化",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8C%96",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "中子化盘，《殷周金文集成》10137",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8C%96",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "菁6.1 賓組 · 合137",
      "url": "https://www.zdic.net/hans/%E5%8C%96/jiaguwen",
      "note": "汉典字形资料 · 菁6.1 賓組 · 合137 · 字形 45_EBED；識印固定版本字体轮廓（oracle-3.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "春秋 · 中子化盤 · 集成10137",
      "url": "https://www.zdic.net/hans/%E5%8C%96/jinwen",
      "note": "汉典字形资料 · 春秋 · 中子化盤 · 集成10137 · 字形 33_E067；識印固定版本字体轮廓（bronze-3.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧𠤎部",
      "url": "https://www.zdic.net/hans/%E5%8C%96/xiaozhuan",
      "note": "汉典字形资料 · 說文‧𠤎部 · 字形 27_5316；識印固定版本字体轮廓（seal-1.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲42",
      "url": "https://www.zdic.net/hans/%E5%8C%96/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲42 · 字形 92_F80D；識印固定版本字体轮廓（clerical-5.woff2，slot 1）"
    }
  ]
},
{
  "id": "nurture",
  "title": "育",
  "pinyin": "yù",
  "shortGloss": "生育；养育；培育。",
  "summary": "育的早期字形常与毓联系，甲金文字形表现生子的构形。小篆育从𠫓（倒子形），肉声，后来由生育引申为养育、培育。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "生育；养育；培育。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "生下孩子再哺育、养育，育表示养。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "載生載育",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "育",
    "yù"
  ],
  "parts": [
    "育"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲722 · 合27320",
    "oracle-43_F7C2",
    "商代晚期 · 毓且丁卣 · 集成5396",
    "bronze-34_E944",
    "說文‧𠫓部",
    "seal-27_80B2",
    "東漢 · 禮器碑陰",
    "clerical-94_ED19"
  ],
  "witnesses": [
    "nurture-oracle",
    "nurture-bronze",
    "nurture-seal",
    "nurture-clerical"
  ],
  "frames": [
    {
      "id": "glyph-nurture-oracle",
      "title": "甲骨文里的「育」",
      "phase": "构形",
      "description": "合27320的早期归字字例，古文字与毓的构形有关。",
      "visual": "character",
      "glyph": "nurture-oracle",
      "evidence": "甲722 · 合27320",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "nurture-oracle",
        "ratio": 0.45430008587903326,
        "boxes": [
          {
            "label": "与毓相关的早期构形",
            "x": 1,
            "y": 0,
            "w": 98,
            "h": 99
          }
        ]
      }
    },
    {
      "id": "glyph-nurture-bronze",
      "title": "金文里的「育」",
      "phase": "字形",
      "description": "商代晚期毓且丁卣集成5396中的毓形，是育字相关早期形态。",
      "visual": "character",
      "glyph": "nurture-bronze",
      "evidence": "商代晚期 · 毓且丁卣 · 集成5396",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "nurture-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-nurture-seal",
      "title": "小篆里的「育」",
      "phase": "字形",
      "description": "《说文》小篆育释养子使作善也，构件从𠫓、肉声。",
      "visual": "character",
      "glyph": "nurture-seal",
      "evidence": "說文‧𠫓部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "nurture-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-nurture-clerical",
      "title": "隶书里的「育」",
      "phase": "字形",
      "description": "东汉礼器碑阴的育字，笔画转为隶书学习字例。",
      "visual": "character",
      "glyph": "nurture-clerical",
      "evidence": "東漢 · 禮器碑陰",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "nurture-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「育」",
      "phase": "字义",
      "description": "生下孩子再哺育、养育，育表示养。",
      "display": "載生載育",
      "visual": "text",
      "highlightChar": "育",
      "evidence": "《诗经·大雅·生民》",
      "citations": [
        {
          "label": "《诗经·大雅·生民》",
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
      "text": "載生載育",
      "citation": "《诗经·大雅·生民》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "載生載育"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 育",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%82%B2",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·大雅·生民》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%82%B2",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲722 · 合27320",
      "url": "https://www.zdic.net/hans/%E8%82%B2/jiaguwen",
      "note": "汉典字形资料 · 甲722 · 合27320 · 字形 43_F7C2；識印固定版本字体轮廓（oracle-12.woff2，slot 2）"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 毓且丁卣 · 集成5396",
      "url": "https://www.zdic.net/hans/%E8%82%B2/jinwen",
      "note": "汉典字形资料 · 商代晚期 · 毓且丁卣 · 集成5396 · 字形 34_E944；識印固定版本字体轮廓（bronze-12.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧𠫓部",
      "url": "https://www.zdic.net/hans/%E8%82%B2/xiaozhuan",
      "note": "汉典字形资料 · 說文‧𠫓部 · 字形 27_80B2；識印固定版本字体轮廓（seal-6.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "東漢 · 禮器碑陰",
      "url": "https://www.zdic.net/hans/%E8%82%B2/lishu",
      "note": "汉典字形资料 · 東漢 · 禮器碑陰 · 字形 94_ED19；識印固定版本字体轮廓（clerical-16.woff2，slot 1）"
    }
  ]
},
{
  "id": "catchUp",
  "title": "及",
  "pinyin": "jí",
  "shortGloss": "追上；到达；涉及。",
  "summary": "古文字及由人形和手形组成，表现后方的手追及前面的人，本义是追上，后来引申为到达、涉及。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "追上；到达；涉及。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "未能追上。及是追及的意思。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "弗及",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "及",
    "jí"
  ],
  "parts": [
    "及"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲209 賓組 · 合20348",
    "oracle-41_EF4F",
    "西周早期 · 保卣 · 集成5415",
    "bronze-31_EFA4",
    "說文‧又部",
    "seal-27_53CA",
    "西漢 · 老子甲16",
    "clerical-91_F0DD"
  ],
  "witnesses": [
    "catchUp-oracle",
    "catchUp-bronze",
    "catchUp-seal",
    "catchUp-clerical"
  ],
  "frames": [
    {
      "id": "glyph-catchUp-oracle",
      "title": "甲骨文里的「及」",
      "phase": "构形",
      "description": "合20348的甲骨字例，人形和后伸的手形组合。",
      "visual": "character",
      "glyph": "catchUp-oracle",
      "evidence": "甲209 賓組 · 合20348",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "catchUp-oracle",
        "ratio": 0.2678294573643411,
        "boxes": [
          {
            "label": "上部人形",
            "x": 1,
            "y": 0,
            "w": 95,
            "h": 56
          },
          {
            "label": "下部手形",
            "x": 0,
            "y": 49,
            "w": 99,
            "h": 50
          }
        ]
      }
    },
    {
      "id": "glyph-catchUp-bronze",
      "title": "金文里的「及」",
      "phase": "字形",
      "description": "西周早期保卣集成5415的及字，铭文中及与前往、参与有关。",
      "visual": "character",
      "glyph": "catchUp-bronze",
      "evidence": "西周早期 · 保卣 · 集成5415",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "catchUp-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-catchUp-seal",
      "title": "小篆里的「及」",
      "phase": "字形",
      "description": "《说文》小篆及释逮也，从又从人。",
      "visual": "character",
      "glyph": "catchUp-seal",
      "evidence": "說文‧又部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "catchUp-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-catchUp-clerical",
      "title": "隶书里的「及」",
      "phase": "字形",
      "description": "西汉老子甲16的及字，笔画逐渐形成隶书形态。",
      "visual": "character",
      "glyph": "catchUp-clerical",
      "evidence": "西漢 · 老子甲16",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "catchUp-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「及」",
      "phase": "字义",
      "description": "未能追上。及是追及的意思。",
      "display": "弗及",
      "visual": "text",
      "highlightChar": "及",
      "evidence": "《甲骨文合集》31798",
      "citations": [
        {
          "label": "《甲骨文合集》31798",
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
      "text": "弗及",
      "citation": "《甲骨文合集》31798",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "弗及"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 及",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%8A",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》31798",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8F%8A",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲209 賓組 · 合20348",
      "url": "https://www.zdic.net/hans/%E5%8F%8A/jiaguwen",
      "note": "汉典字形资料 · 甲209 賓組 · 合20348 · 字形 41_EF4F；識印固定版本字体轮廓（oracle-3.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 保卣 · 集成5415",
      "url": "https://www.zdic.net/hans/%E5%8F%8A/jinwen",
      "note": "汉典字形资料 · 西周早期 · 保卣 · 集成5415 · 字形 31_EFA4；識印固定版本字体轮廓（bronze-4.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧又部",
      "url": "https://www.zdic.net/hans/%E5%8F%8A/xiaozhuan",
      "note": "汉典字形资料 · 說文‧又部 · 字形 27_53CA；識印固定版本字体轮廓（seal-2.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲16",
      "url": "https://www.zdic.net/hans/%E5%8F%8A/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲16 · 字形 91_F0DD；識印固定版本字体轮廓（clerical-5.woff2，slot 1）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "fowl",
  "title": "禽",
  "pinyin": "qín",
  "shortGloss": "鸟兽；古文字又用为擒获。",
  "summary": "早期字形像带柄的捕猎用网，借来表示擒获。后来加今为声符，金文中已见这种组合。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "鸟兽；古文字又用为擒获。",
      "sourceId": "cuhk-fowl",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "捕获鹿五十六只，禽读作擒。",
      "sourceId": "cuhk-fowl",
      "frame": 4,
      "highlight": "禽鹿五十又六",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "禽",
    "qin"
  ],
  "parts": [
    "今"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1020",
    "西周早期 · 大祝禽方鼎 · 集成1938 · 由已核验字体轮廓导出",
    "說文‧禸部 · 由已核验字体轮廓导出",
    "西漢 · 春秋事語79 · 由已核验字体轮廓导出",
    "《甲骨文合集》10308"
  ],
  "witnesses": [
    "fowl-oracle",
    "fowl-bronze",
    "fowl-seal",
    "fowl-clerical"
  ],
  "frames": [
    {
      "id": "glyph-fowl-oracle",
      "title": "甲骨文里的「禽」",
      "phase": "构形",
      "description": "早期字形像带柄的捕猎用网，借来表示擒获。后来加今为声符，金文中已见这种组合。",
      "glyph": "fowl-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "fowl-oracle",
        "ratio": 0.6111111111111112,
        "boxes": [
          {
            "label": "带柄网形",
            "x": 10,
            "y": 9,
            "w": 82,
            "h": 82
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 1020",
      "sourceIds": [
        "cuhk-fowl",
        "artifact-fowl-oracle"
      ]
    },
    {
      "id": "glyph-fowl-bronze",
      "title": "金文里的「禽」",
      "phase": "字形",
      "description": "观察西周早期 · 大祝禽方鼎 · 集成1938的字形，与甲骨字形实例对照。",
      "glyph": "fowl-bronze",
      "visual": "character",
      "compareWith": "fowl-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 大祝禽方鼎 · 集成1938 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-fowl",
        "artifact-fowl-bronze"
      ]
    },
    {
      "id": "glyph-fowl-seal",
      "title": "小篆里的「禽」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "fowl-seal",
      "visual": "character",
      "compareWith": "fowl-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧禸部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-fowl",
        "artifact-fowl-seal"
      ]
    },
    {
      "id": "glyph-fowl-clerical",
      "title": "隶书里的「禽」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "fowl-clerical",
      "visual": "character",
      "compareWith": "fowl-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 春秋事語79 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-fowl",
        "artifact-fowl-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「禽」",
      "phase": "字义",
      "description": "捕获鹿五十六只，禽读作擒。",
      "display": "禽鹿五十又六",
      "visual": "text",
      "highlightChar": "禽",
      "evidence": "《甲骨文合集》10308",
      "citations": [
        {
          "label": "《甲骨文合集》10308",
          "sourceId": "cuhk-fowl"
        }
      ],
      "sourceIds": [
        "cuhk-fowl"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "禽鹿五十又六",
      "citation": "《甲骨文合集》10308",
      "sourceId": "cuhk-fowl",
      "frame": 4,
      "highlight": "禽鹿五十又六"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-fowl",
      "label": "香港中文大学《汉语多功能字库》· 禽",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A6%BD",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-fowl-oracle",
      "label": "档案归字摹本 · JGW 1020",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1020.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「禽」，编号 1020；原始 SVG 未改动"
    },
    {
      "id": "artifact-fowl-bronze",
      "label": "西周早期 · 大祝禽方鼎 · 集成1938 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A6%BD/jinwen",
      "note": "档案材料 · 西周早期 · 大祝禽方鼎 · 集成1938 · 字形 34_E51D；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-7.woff2，slot 0）"
    },
    {
      "id": "artifact-fowl-seal",
      "label": "說文‧禸部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A6%BD/xiaozhuan",
      "note": "档案材料 · 說文‧禸部 · 字形 27_79BD；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-fowl-clerical",
      "label": "西漢 · 春秋事語79 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A6%BD/lishu",
      "note": "档案材料 · 西漢 · 春秋事語79 · 字形 94_EBCD；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-10.woff2，slot 0）"
    }
  ]
},
{
  "id": "sacrifice-animal",
  "title": "牲",
  "pinyin": "shēng",
  "shortGloss": "祭祀用的牲畜；泛指牲畜。",
  "summary": "金文从牛、生声；古代祭牲常包括牛、羊、豕。《说文》释为牛之完全者。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "祭祀用的牲畜；泛指牲畜。",
      "sourceId": "cuhk-sacrifice-animal",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "明公在京宫以牲畜举行祭祀。",
      "sourceId": "cuhk-sacrifice-animal",
      "frame": 4,
      "highlight": "明公用牲于京宮",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "牲",
    "sheng"
  ],
  "parts": [
    "牛",
    "生"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0071",
    "西周早期 · 小盂鼎 · 集成2839 · 由已核验字体轮廓导出",
    "說文‧牛部 · 由已核验字体轮廓导出",
    "西漢 · 武威簡.特牲1 · 由已核验字体轮廓导出",
    "夨令方尊铭文"
  ],
  "witnesses": [
    "sacrifice-animal-oracle",
    "sacrifice-animal-bronze",
    "sacrifice-animal-seal",
    "sacrifice-animal-clerical"
  ],
  "frames": [
    {
      "id": "glyph-sacrifice-animal-oracle",
      "title": "甲骨文里的「牲」",
      "phase": "构形",
      "description": "金文从牛、生声；古代祭牲常包括牛、羊、豕。《说文》释为牛之完全者。",
      "glyph": "sacrifice-animal-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "sacrifice-animal-oracle",
        "ratio": 0.9117647058823529,
        "boxes": [
          {
            "label": "早期归字形",
            "x": 9,
            "y": 8,
            "w": 82,
            "h": 83
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0071",
      "sourceIds": [
        "cuhk-sacrifice-animal",
        "artifact-sacrifice-animal-oracle"
      ]
    },
    {
      "id": "glyph-sacrifice-animal-bronze",
      "title": "金文里的「牲」",
      "phase": "字形",
      "description": "观察西周早期 · 小盂鼎 · 集成2839的字形，与甲骨字形实例对照。",
      "glyph": "sacrifice-animal-bronze",
      "visual": "character",
      "compareWith": "sacrifice-animal-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周早期 · 小盂鼎 · 集成2839 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-sacrifice-animal",
        "artifact-sacrifice-animal-bronze"
      ]
    },
    {
      "id": "glyph-sacrifice-animal-seal",
      "title": "小篆里的「牲」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "sacrifice-animal-seal",
      "visual": "character",
      "compareWith": "sacrifice-animal-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧牛部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-sacrifice-animal",
        "artifact-sacrifice-animal-seal"
      ]
    },
    {
      "id": "glyph-sacrifice-animal-clerical",
      "title": "隶书里的「牲」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "sacrifice-animal-clerical",
      "visual": "character",
      "compareWith": "sacrifice-animal-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 武威簡.特牲1 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-sacrifice-animal",
        "artifact-sacrifice-animal-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「牲」",
      "phase": "字义",
      "description": "明公在京宫以牲畜举行祭祀。",
      "display": "明公用牲于京宮",
      "visual": "text",
      "highlightChar": "牲",
      "evidence": "夨令方尊铭文",
      "citations": [
        {
          "label": "夨令方尊铭文",
          "sourceId": "cuhk-sacrifice-animal"
        }
      ],
      "sourceIds": [
        "cuhk-sacrifice-animal"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "明公用牲于京宮",
      "citation": "夨令方尊铭文",
      "sourceId": "cuhk-sacrifice-animal",
      "frame": 4,
      "highlight": "明公用牲于京宮"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-sacrifice-animal",
      "label": "香港中文大学《汉语多功能字库》· 牲",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%89%B2",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-sacrifice-animal-oracle",
      "label": "档案归字摹本 · JGW 0071",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0071.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「牲」，编号 0071；原始 SVG 未改动"
    },
    {
      "id": "artifact-sacrifice-animal-bronze",
      "label": "西周早期 · 小盂鼎 · 集成2839 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%89%B2/jinwen",
      "note": "档案材料 · 西周早期 · 小盂鼎 · 集成2839 · 字形 31_E488；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-8.woff2，slot 0）"
    },
    {
      "id": "artifact-sacrifice-animal-seal",
      "label": "說文‧牛部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%89%B2/xiaozhuan",
      "note": "档案材料 · 說文‧牛部 · 字形 27_7272；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-4.woff2，slot 0）"
    },
    {
      "id": "artifact-sacrifice-animal-clerical",
      "label": "西漢 · 武威簡.特牲1 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%89%B2/lishu",
      "note": "档案材料 · 西漢 · 武威簡.特牲1 · 字形 91_E680；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-11.woff2，slot 0）"
    }
  ]
},
{
  "id": "wing",
  "title": "翼",
  "pinyin": "yì",
  "shortGloss": "翅膀、羽翼，也可表示辅佐、护持。",
  "summary": "早期字形像一只翅膀，金文另有添加飞、非构件的写法，小篆从羽、异声。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "翅膀、羽翼，也可表示辅佐、护持。",
      "sourceId": "cuhk-wing",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "鸟用翅膀覆盖、保护他。",
      "sourceId": "cuhk-wing",
      "frame": 4,
      "highlight": "鳥覆翼之",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "翼",
    "yi"
  ],
  "parts": [
    "羽",
    "異"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0330",
    "商代晚期 · 六祀弋其卣 · 集成5414 · 由已核验字体轮廓导出",
    "說文‧飛部 · 由已核验字体轮廓导出",
    "西漢 · 孫臏159 · 由已核验字体轮廓导出",
    "《诗经·大雅·生民》"
  ],
  "witnesses": [
    "wing-oracle",
    "wing-bronze",
    "wing-seal",
    "wing-clerical"
  ],
  "frames": [
    {
      "id": "glyph-wing-oracle",
      "title": "甲骨文里的「翼」",
      "phase": "构形",
      "description": "早期字形像一只翅膀，金文另有添加飞、非构件的写法，小篆从羽、异声。",
      "glyph": "wing-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "wing-oracle",
        "ratio": 0.6216216216216216,
        "boxes": [
          {
            "label": "羽翼形",
            "x": 9,
            "y": 10,
            "w": 82,
            "h": 80
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0330",
      "sourceIds": [
        "cuhk-wing",
        "artifact-wing-oracle"
      ]
    },
    {
      "id": "glyph-wing-bronze",
      "title": "金文里的「翼」",
      "phase": "字形",
      "description": "观察商代晚期 · 六祀弋其卣 · 集成5414的字形，与甲骨字形实例对照。",
      "glyph": "wing-bronze",
      "visual": "character",
      "compareWith": "wing-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 六祀弋其卣 · 集成5414 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-wing",
        "artifact-wing-bronze"
      ]
    },
    {
      "id": "glyph-wing-seal",
      "title": "小篆里的「翼」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "wing-seal",
      "visual": "character",
      "compareWith": "wing-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧飛部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-wing",
        "artifact-wing-seal"
      ]
    },
    {
      "id": "glyph-wing-clerical",
      "title": "隶书里的「翼」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "wing-clerical",
      "visual": "character",
      "compareWith": "wing-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 孫臏159 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-wing",
        "artifact-wing-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「翼」",
      "phase": "字义",
      "description": "鸟用翅膀覆盖、保护他。",
      "display": "鳥覆翼之",
      "visual": "text",
      "highlightChar": "翼",
      "evidence": "《诗经·大雅·生民》",
      "citations": [
        {
          "label": "《诗经·大雅·生民》",
          "sourceId": "cuhk-wing"
        }
      ],
      "sourceIds": [
        "cuhk-wing"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "鳥覆翼之",
      "citation": "《诗经·大雅·生民》",
      "sourceId": "cuhk-wing",
      "frame": 4,
      "highlight": "鳥覆翼之"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-wing",
      "label": "香港中文大学《汉语多功能字库》· 翼",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%BF%BC",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-wing-oracle",
      "label": "档案归字摹本 · JGW 0330",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0330.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「翼」，编号 0330；原始 SVG 未改动"
    },
    {
      "id": "artifact-wing-bronze",
      "label": "商代晚期 · 六祀弋其卣 · 集成5414 · 由已核验字体轮廓导出",
      "url": "https://xiaoxue.iis.sinica.edu.tw/char/?fontcode=32.EEB5",
      "note": "档案材料 · 商代晚期 · 六祀弋其卣 · 集成5414 · 字形 32_EEB5；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-12.woff2，slot 0）"
    },
    {
      "id": "artifact-wing-seal",
      "label": "說文‧飛部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%BF%BC/xiaozhuan",
      "note": "档案材料 · 說文‧飛部 · 字形 27_F112；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-6.woff2，slot 0）"
    },
    {
      "id": "artifact-wing-clerical",
      "label": "西漢 · 孫臏159 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%BF%BC/lishu",
      "note": "档案材料 · 西漢 · 孫臏159 · 字形 93_F34F；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-16.woff2，slot 0）"
    }
  ]
},
{
  "id": "leopard",
  "title": "豹",
  "pinyin": "bào",
  "shortGloss": "豹子；豹类动物。",
  "summary": "甲骨字形像侧身的豹，圆点表示身上斑纹。金文转为从豸、勺声的形声字。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "豹子；豹类动物。",
      "sourceId": "cuhk-leopard",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "指豹子的皮毛。",
      "sourceId": "cuhk-leopard",
      "frame": 4,
      "highlight": "豹皮",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "豹",
    "bao"
  ],
  "parts": [
    "豸",
    "勺"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "鐵62.3 賓組 · 合3306 · 由已核验字体轮廓导出",
    "西周中期 · 師酉鼎 頁 · 新收1098 · 由已核验字体轮廓导出",
    "說文‧豸部 · 由已核验字体轮廓导出",
    "漢印徵 · 由已核验字体轮廓导出",
    "殿敖簋盖铭文"
  ],
  "witnesses": [
    "leopard-oracle",
    "leopard-bronze",
    "leopard-seal",
    "leopard-clerical"
  ],
  "frames": [
    {
      "id": "glyph-leopard-oracle",
      "title": "甲骨文里的「豹」",
      "phase": "构形",
      "description": "甲骨字形像侧身的豹，圆点表示身上斑纹。金文转为从豸、勺声的形声字。",
      "glyph": "leopard-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "leopard-oracle",
        "ratio": 0.3806884480746791,
        "boxes": [
          {
            "label": "带斑点兽形",
            "x": 8,
            "y": 8,
            "w": 84,
            "h": 84
          }
        ]
      },
      "evidence": "鐵62.3 賓組 · 合3306 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-leopard",
        "artifact-leopard-oracle"
      ]
    },
    {
      "id": "glyph-leopard-bronze",
      "title": "金文里的「豹」",
      "phase": "字形",
      "description": "观察西周中期 · 師酉鼎 頁 · 新收1098的字形，与甲骨字形实例对照。",
      "glyph": "leopard-bronze",
      "visual": "character",
      "compareWith": "leopard-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周中期 · 師酉鼎 頁 · 新收1098 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-leopard",
        "artifact-leopard-bronze"
      ]
    },
    {
      "id": "glyph-leopard-seal",
      "title": "小篆里的「豹」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "leopard-seal",
      "visual": "character",
      "compareWith": "leopard-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧豸部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-leopard",
        "artifact-leopard-seal"
      ]
    },
    {
      "id": "glyph-leopard-clerical",
      "title": "隶书里的「豹」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "leopard-clerical",
      "visual": "character",
      "compareWith": "leopard-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "漢印徵 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-leopard",
        "artifact-leopard-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「豹」",
      "phase": "字义",
      "description": "指豹子的皮毛。",
      "display": "豹皮",
      "visual": "text",
      "highlightChar": "豹",
      "evidence": "殿敖簋盖铭文",
      "citations": [
        {
          "label": "殿敖簋盖铭文",
          "sourceId": "cuhk-leopard"
        }
      ],
      "sourceIds": [
        "cuhk-leopard"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "豹皮",
      "citation": "殿敖簋盖铭文",
      "sourceId": "cuhk-leopard",
      "frame": 4,
      "highlight": "豹皮"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-leopard",
      "label": "香港中文大学《汉语多功能字库》· 豹",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B1%B9",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-leopard-oracle",
      "label": "鐵62.3 賓組 · 合3306 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%B9/jiaguwen",
      "note": "档案材料 · 鐵62.3 賓組 · 合3306 · 字形 42_E5AC；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，oracle-0.woff2，slot 0）"
    },
    {
      "id": "artifact-leopard-bronze",
      "label": "西周中期 · 師酉鼎 頁 · 新收1098 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%B9/jinwen",
      "note": "档案材料 · 西周中期 · 師酉鼎 頁 · 新收1098 · 字形 37_F7F1；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-0.woff2，slot 0）"
    },
    {
      "id": "artifact-leopard-seal",
      "label": "說文‧豸部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%B9/xiaozhuan",
      "note": "档案材料 · 說文‧豸部 · 字形 27_8C79；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-0.woff2，slot 0）"
    },
    {
      "id": "artifact-leopard-clerical",
      "label": "漢印徵 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%B1%B9/lishu",
      "note": "档案材料 · 漢印徵 · 字形 93_E726；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-0.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push({
  "id": "classic",
  "title": "典",
  "pinyin": "diǎn",
  "shortGloss": "典籍、典章；常法、规范。",
  "summary": "典的古文字常释为册和承物基座的组合，表示把简册放在基座上，后引申为典册、典章等义。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "典籍、典章；常法、规范。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "尚读作常，典常表示长久遵行的常法。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "永為典尚",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "典",
    "diǎn"
  ],
  "parts": [
    "典"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0339",
    "西周晚期 · 六年召伯虎簋 · 集成4293 · 由已核验字体轮廓导出",
    "說文‧丌部 · 由已核验字体轮廓导出",
    "漢印徵 · 由已核验字体轮廓导出",
    "陳侯敦"
  ],
  "witnesses": [
    "classic-oracle",
    "classic-bronze",
    "classic-seal",
    "classic-clerical"
  ],
  "frames": [
    {
      "id": "glyph-classic-oracle",
      "title": "甲骨文里的「典」",
      "phase": "构形",
      "description": "该甲骨文摹本可见成组的竖画与横画，下部有横向及侧面线条。",
      "glyph": "classic-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0339",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "classic-oracle",
        "ratio": 0.9642857142857143,
        "boxes": [
          {
            "label": "简册形",
            "x": 12,
            "y": 8,
            "w": 78,
            "h": 56
          },
          {
            "label": "下部横画",
            "x": 29,
            "y": 65,
            "w": 42,
            "h": 27
          }
        ]
      }
    },
    {
      "id": "glyph-classic-bronze",
      "title": "金文里的「典」",
      "phase": "字形",
      "description": "西周晚期六年召伯虎簋的典为金文实例。",
      "glyph": "classic-bronze",
      "visual": "character",
      "evidence": "西周晚期 · 六年召伯虎簋 · 集成4293 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "classic-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-classic-seal",
      "title": "小篆里的「典」",
      "phase": "字形",
      "description": "《说文》丌部小篆，册与基座的构形较清楚。",
      "glyph": "classic-seal",
      "visual": "character",
      "evidence": "說文‧丌部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "classic-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-classic-clerical",
      "title": "隶书里的「典」",
      "phase": "字形",
      "description": "汉印征收录的隶书典字，线条逐渐规整。",
      "glyph": "classic-clerical",
      "visual": "character",
      "evidence": "漢印徵 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "classic-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「典」",
      "phase": "字义",
      "description": "尚读作常，典常表示长久遵行的常法。",
      "display": "永為典尚",
      "visual": "text",
      "highlightChar": "典",
      "evidence": "陳侯敦",
      "citations": [
        {
          "label": "陳侯敦",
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
      "text": "永為典尚",
      "citation": "陳侯敦",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "永為典尚"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 典",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%85%B8",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "陳侯敦",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%85%B8",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0339",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0339.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「典」，编号 0339；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周晚期 · 六年召伯虎簋 · 集成4293 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%85%B8/jinwen",
      "note": "汉典字形资料 · 西周晚期 · 六年召伯虎簋 · 集成4293 · 字形 32_E22E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-1.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧丌部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%85%B8/xiaozhuan",
      "note": "汉典字形资料 · 說文‧丌部 · 字形 27_5178；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "漢印徵 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%85%B8/lishu",
      "note": "汉典字形资料 · 漢印徵 · 字形 92_E156；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-2.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "drum",
  "title": "鼓",
  "pinyin": "gǔ",
  "shortGloss": "鼓，为一种打击乐器；也指打鼓、敲奏。",
  "summary": "鼓的古文字中可见鼓形、手形及持鼓槌的形体，表现手持鼓槌击鼓的动作。鼓还可以表示敲奏其他打击乐器。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "鼓，为一种打击乐器；也指打鼓、敲奏。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "金文鼓指敲奏，铭文表达长久敲奏并保用此钟。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "永保鼓之",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "鼓",
    "gǔ"
  ],
  "parts": [
    "鼓"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0361",
    "春秋晚期 · 王孫遺者鐘 · 集成261 · 由已核验字体轮廓导出",
    "說文‧鼓部 · 由已核验字体轮廓导出",
    "西漢 · 老子乙前94下 · 由已核验字体轮廓导出",
    "王孫遺者鐘 · 集成261"
  ],
  "witnesses": [
    "drum-oracle",
    "drum-bronze",
    "drum-seal",
    "drum-clerical"
  ],
  "frames": [
    {
      "id": "glyph-drum-oracle",
      "title": "甲骨文里的「鼓」",
      "phase": "构形",
      "description": "甲骨文中左侧有竖立的鼓形，右侧可见鼓槌及手形。",
      "glyph": "drum-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0361",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "drum-oracle",
        "ratio": 1.48,
        "boxes": [
          {
            "label": "鼓形",
            "x": 11,
            "y": 8,
            "w": 51,
            "h": 57
          },
          {
            "label": "手与槌形",
            "x": 57,
            "y": 16,
            "w": 38,
            "h": 77
          }
        ]
      }
    },
    {
      "id": "glyph-drum-bronze",
      "title": "金文里的「鼓」",
      "phase": "字形",
      "description": "春秋晚期王孙遗者钟上的鼓，为金文用字实例。",
      "glyph": "drum-bronze",
      "visual": "character",
      "evidence": "春秋晚期 · 王孫遺者鐘 · 集成261 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "drum-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-drum-seal",
      "title": "小篆里的「鼓」",
      "phase": "字形",
      "description": "《说文》鼓部小篆，鼓形与动作构件并列。",
      "glyph": "drum-seal",
      "visual": "character",
      "evidence": "說文‧鼓部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "drum-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-drum-clerical",
      "title": "隶书里的「鼓」",
      "phase": "字形",
      "description": "西汉帛书里的鼓呈现隶书笔形。",
      "glyph": "drum-clerical",
      "visual": "character",
      "evidence": "西漢 · 老子乙前94下 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "drum-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「鼓」",
      "phase": "字义",
      "description": "金文鼓指敲奏，铭文表达长久敲奏并保用此钟。",
      "display": "永保鼓之",
      "visual": "text",
      "highlightChar": "鼓",
      "evidence": "王孫遺者鐘 · 集成261",
      "citations": [
        {
          "label": "王孫遺者鐘 · 集成261",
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
      "text": "永保鼓之",
      "citation": "王孫遺者鐘 · 集成261",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "永保鼓之"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 鼓",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%BC%93",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "王孫遺者鐘 · 集成261",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%BC%93",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0361",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0361.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「鼓」，编号 0361；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "春秋晚期 · 王孫遺者鐘 · 集成261 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BC%93/jinwen",
      "note": "汉典字形资料 · 春秋晚期 · 王孫遺者鐘 · 集成261 · 字形 32_E452；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-3.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧鼓部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BC%93/xiaozhuan",
      "note": "汉典字形资料 · 說文‧鼓部 · 字形 27_9F13；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 老子乙前94下 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%BC%93/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前94下 · 字形 92_E2B2；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-4.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push({
  "id": "boundary",
  "title": "封",
  "pinyin": "fēng",
  "shortGloss": "划定疆界；封授；封存、封闭。",
  "summary": "封的古文字常释为在土上植木，后增加手旁，表现用手植木作为地界标志。金文已见封疆、封存等义。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "划定疆界；封授；封存、封闭。",
      "frame": 0,
      "sourceId": "form-and-meaning"
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "这里封指封授，提到周公受封于鲁。",
      "frame": 4,
      "sourceId": "ancient-example",
      "highlight": "周公之封於魯",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "封",
    "fēng"
  ],
  "parts": [
    "封"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0973",
    "西周早期 · 康侯丰鼎 · 集成2153 · 由已核验字体轮廓导出",
    "說文‧土部 · 由已核验字体轮廓导出",
    "西漢 · 縱橫家書24 · 由已核验字体轮廓导出",
    "《孟子·告子下》"
  ],
  "witnesses": [
    "boundary-oracle",
    "boundary-bronze",
    "boundary-seal",
    "boundary-clerical"
  ],
  "frames": [
    {
      "id": "glyph-boundary-oracle",
      "title": "甲骨文里的「封」",
      "phase": "构形",
      "description": "这件摹本左部有向上伸展的树形与下部横画，右侧有曲折线形。",
      "glyph": "boundary-oracle",
      "visual": "character",
      "evidence": "档案归字摹本 · JGW 0973",
      "sourceIds": [
        "form-and-meaning",
        "artifact-oracle"
      ],
      "shapeMarks": {
        "glyph": "boundary-oracle",
        "ratio": 1.5,
        "boxes": [
          {
            "label": "植木形",
            "x": 10,
            "y": 7,
            "w": 57,
            "h": 83
          },
          {
            "label": "右侧线形",
            "x": 57,
            "y": 8,
            "w": 38,
            "h": 68
          }
        ]
      }
    },
    {
      "id": "glyph-boundary-bronze",
      "title": "金文里的「封」",
      "phase": "字形",
      "description": "西周早期康侯丰鼎上的封，为金文实例。",
      "glyph": "boundary-bronze",
      "visual": "character",
      "evidence": "西周早期 · 康侯丰鼎 · 集成2153 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-bronze"
      ],
      "compareWith": "boundary-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-boundary-seal",
      "title": "小篆里的「封」",
      "phase": "字形",
      "description": "《说文》土部小篆，树形与土、手相关构件的写法发生变化。",
      "glyph": "boundary-seal",
      "visual": "character",
      "evidence": "說文‧土部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-seal"
      ],
      "compareWith": "boundary-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-boundary-clerical",
      "title": "隶书里的「封」",
      "phase": "字形",
      "description": "西汉帛书中的封呈现隶书笔形。",
      "glyph": "boundary-clerical",
      "visual": "character",
      "evidence": "西漢 · 縱橫家書24 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "artifact-clerical"
      ],
      "compareWith": "boundary-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「封」",
      "phase": "字义",
      "description": "这里封指封授，提到周公受封于鲁。",
      "display": "周公之封於魯",
      "visual": "text",
      "highlightChar": "封",
      "evidence": "《孟子·告子下》",
      "citations": [
        {
          "label": "《孟子·告子下》",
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
      "text": "周公之封於魯",
      "citation": "《孟子·告子下》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "周公之封於魯"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 封",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B0%81",
      "note": "形义解说及用例。"
    },
    {
      "id": "ancient-example",
      "label": "《孟子·告子下》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B0%81",
      "note": "引文与释读见该字条。"
    },
    {
      "id": "artifact-oracle",
      "label": "档案归字摹本 · JGW 0973",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0973.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「封」，编号 0973；原始 SVG 未改动"
    },
    {
      "id": "artifact-bronze",
      "label": "西周早期 · 康侯丰鼎 · 集成2153 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B0%81/jinwen",
      "note": "汉典字形资料 · 西周早期 · 康侯丰鼎 · 集成2153 · 字形 34_E040；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-2.woff2，slot 0）"
    },
    {
      "id": "artifact-seal",
      "label": "說文‧土部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B0%81/xiaozhuan",
      "note": "汉典字形资料 · 說文‧土部 · 字形 27_5C01；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-1.woff2，slot 0）"
    },
    {
      "id": "artifact-clerical",
      "label": "西漢 · 縱橫家書24 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%B0%81/lishu",
      "note": "汉典字形资料 · 西漢 · 縱橫家書24 · 字形 94_E564；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-3.woff2，slot 0）"
    }
  ]
});

window.ANCIENT_ENTRIES.push(
{
  "id": "yearcycle",
  "title": "岁",
  "pinyin": "suì",
  "shortGloss": "年、年岁；古称岁星。",
  "summary": "早期岁字假借戉形，后有加点或从步的写法；年岁之推移可用一轮收获季节表示。后来也用于岁星。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "年、年岁；古称岁星。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "百年之后，岁表示年。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "百歲之外",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "岁",
    "歲",
    "suì"
  ],
  "parts": [
    "歲"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "餘1.1 賓組 · 合13475 · 由已核验字体轮廓导出",
    "oracle-41_E807",
    "西周早期 · 利簋 · 集成4131 · 由已核验字体轮廓导出",
    "bronze-31_E73B",
    "說文‧步部 · 由已核验字体轮廓导出",
    "seal-27_6B72",
    "西漢 · 縱橫家書67 · 由已核验字体轮廓导出",
    "clerical-91_E87A"
  ],
  "witnesses": [
    "yearcycle-oracle",
    "yearcycle-bronze",
    "yearcycle-seal",
    "yearcycle-clerical"
  ],
  "frames": [
    {
      "id": "glyph-yearcycle-oracle",
      "title": "甲骨文里的「歲」",
      "phase": "构形",
      "description": "合13475的岁字来自早期甲骨档案，形体与戉形有关。",
      "visual": "character",
      "glyph": "yearcycle-oracle",
      "evidence": "餘1.1 賓組 · 合13475 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "yearcycle-oracle",
        "ratio": 0.6557891389605341,
        "boxes": [
          {
            "label": "归字形",
            "x": 8,
            "y": 7,
            "w": 84,
            "h": 86
          }
        ]
      }
    },
    {
      "id": "glyph-yearcycle-bronze",
      "title": "金文里的「歲」",
      "phase": "字形",
      "description": "西周早期利簋的金文实例，字形有演化。",
      "visual": "character",
      "glyph": "yearcycle-bronze",
      "evidence": "西周早期 · 利簋 · 集成4131 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "yearcycle-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-yearcycle-seal",
      "title": "小篆里的「歲」",
      "phase": "字形",
      "description": "《说文》步部小篆，岁解释为岁星，从步、戌声。",
      "visual": "character",
      "glyph": "yearcycle-seal",
      "evidence": "說文‧步部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "yearcycle-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-yearcycle-clerical",
      "title": "隶书里的「歲」",
      "phase": "字形",
      "description": "西汉纵横家书67隶书字例。",
      "visual": "character",
      "glyph": "yearcycle-clerical",
      "evidence": "西漢 · 縱橫家書67 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "yearcycle-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「歲」",
      "phase": "字义",
      "description": "百年之后，岁表示年。",
      "display": "百歲之外",
      "visual": "text",
      "highlightChar": "歲",
      "evidence": "敬事天王钟铭文",
      "citations": [
        {
          "label": "敬事天王钟铭文",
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
      "text": "百歲之外",
      "citation": "敬事天王钟铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "百歲之外"
    }
  ],
  "relations": [
    {
      "type": "繁体",
      "label": "歲",
      "note": "规范简体写作岁。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 歲",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%AD%B2",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "敬事天王钟铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%AD%B2",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "餘1.1 賓組 · 合13475 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%AD%B2/jiaguwen",
      "note": "汉典字形资料 · 字形 41_E807；識印固定版本字体轮廓（oracle-23.woff2，slot 0）。"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 利簋 · 集成4131 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%AD%B2/jinwen",
      "note": "汉典字形资料 · 字形 31_E73B；識印固定版本字体轮廓（bronze-27.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧步部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%AD%B2/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_6B72；識印固定版本字体轮廓（seal-22.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 縱橫家書67 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E6%AD%B2/lishu",
      "note": "汉典字形资料 · 字形 91_E87A；識印固定版本字体轮廓（clerical-36.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "youngest",
  "title": "季",
  "pinyin": "jì",
  "shortGloss": "排行最小者；四季。",
  "summary": "甲金文季从禾、子，一种解释认为矮小的禾与幼儿共同表现幼小；古代可指排行最末者。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "排行最小者；四季。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "为排行最小的姜姓女子铸尊鬲。乍读作作。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "乍季姜尊鬲",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "季",
    "jì"
  ],
  "parts": [
    "季"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1039",
    "oracle-1039",
    "商代晚期 · 亞酉凶兇季作兄己鼎 · 集成2335 · 由已核验字体轮廓导出",
    "bronze-34_E8EE",
    "說文‧子部 · 由已核验字体轮廓导出",
    "seal-27_5B63",
    "西漢 · 武威簡.特牲23 · 由已核验字体轮廓导出",
    "clerical-94_ECDF"
  ],
  "witnesses": [
    "youngest-oracle",
    "youngest-bronze",
    "youngest-seal",
    "youngest-clerical"
  ],
  "frames": [
    {
      "id": "glyph-youngest-oracle",
      "title": "甲骨文里的「季」",
      "phase": "构形",
      "description": "甲骨摹本可见禾形和子形的组合。",
      "visual": "character",
      "glyph": "youngest-oracle",
      "evidence": "档案归字摹本 · JGW 1039",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "youngest-oracle",
        "ratio": 0.55,
        "boxes": [
          {
            "label": "禾形",
            "x": 7,
            "y": 5,
            "w": 86,
            "h": 45
          },
          {
            "label": "子形",
            "x": 17,
            "y": 47,
            "w": 65,
            "h": 47
          }
        ]
      }
    },
    {
      "id": "glyph-youngest-bronze",
      "title": "金文里的「季」",
      "phase": "字形",
      "description": "商代晚期季作兄己鼎铭文的季字实例。",
      "visual": "character",
      "glyph": "youngest-bronze",
      "evidence": "商代晚期 · 亞酉凶兇季作兄己鼎 · 集成2335 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "youngest-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-youngest-seal",
      "title": "小篆里的「季」",
      "phase": "字形",
      "description": "《说文》子部小篆，季释少称，从子、稚省。",
      "visual": "character",
      "glyph": "youngest-seal",
      "evidence": "說文‧子部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "youngest-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-youngest-clerical",
      "title": "隶书里的「季」",
      "phase": "字形",
      "description": "西汉武威简特牲23隶书写法。",
      "visual": "character",
      "glyph": "youngest-clerical",
      "evidence": "西漢 · 武威簡.特牲23 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "youngest-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「季」",
      "phase": "字义",
      "description": "为排行最小的姜姓女子铸尊鬲。乍读作作。",
      "display": "乍季姜尊鬲",
      "visual": "text",
      "highlightChar": "季",
      "evidence": "奠羌白鬲铭文",
      "citations": [
        {
          "label": "奠羌白鬲铭文",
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
      "text": "乍季姜尊鬲",
      "citation": "奠羌白鬲铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "乍季姜尊鬲"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 季",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AD%A3",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "奠羌白鬲铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%AD%A3",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 1039",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1039.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「季」，编号 1039；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 亞酉凶兇季作兄己鼎 · 集成2335 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AD%A3/jinwen",
      "note": "汉典字形资料 · 字形 34_E8EE；識印固定版本字体轮廓（bronze-4.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧子部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AD%A3/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_5B63；識印固定版本字体轮廓（seal-2.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 武威簡.特牲23 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%AD%A3/lishu",
      "note": "汉典字形资料 · 字形 94_ECDF；識印固定版本字体轮廓（clerical-5.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "autumn",
  "title": "秋",
  "pinyin": "qiū",
  "shortGloss": "秋季；收获的时节。",
  "summary": "古文字有以秋虫形表示秋天的解释，后来的字形加入禾。秌是《说文》所录的秋字写法，课程保留该真实异体字例。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "秋季；收获的时节。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "今年秋天获得好收成，吉利。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "今秋受年吉",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "秋",
    "秌",
    "qiū"
  ],
  "parts": [
    "秌"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "鐵153.2 · 合11542 · 由已核验字体轮廓导出",
    "oracle-43_F1FB",
    "商代晚期 · 亞秋舟爵 · 集成8782 · 由已核验字体轮廓导出",
    "bronze-34_EE9D",
    "說文‧禾部 · 由已核验字体轮廓导出",
    "seal-27_79CB",
    "西漢 · 老子乙前85下 · 由已核验字体轮廓导出",
    "clerical-92_F09D"
  ],
  "witnesses": [
    "autumn-oracle",
    "autumn-bronze",
    "autumn-seal",
    "autumn-clerical"
  ],
  "frames": [
    {
      "id": "glyph-autumn-oracle",
      "title": "甲骨文里的「秌」",
      "phase": "构形",
      "description": "合11542归字摹本与秋字档案共享，常解释为蟋蟀等秋虫。",
      "visual": "character",
      "glyph": "autumn-oracle",
      "evidence": "鐵153.2 · 合11542 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "autumn-oracle",
        "ratio": 0.6701451092798281,
        "boxes": [
          {
            "label": "秋虫形",
            "x": 8,
            "y": 6,
            "w": 84,
            "h": 88
          }
        ]
      }
    },
    {
      "id": "glyph-autumn-bronze",
      "title": "金文里的「秌」",
      "phase": "字形",
      "description": "商代晚期亞秋舟爵的金文字例也见于秋字档案。",
      "visual": "character",
      "glyph": "autumn-bronze",
      "evidence": "商代晚期 · 亞秋舟爵 · 集成8782 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "autumn-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-autumn-seal",
      "title": "小篆里的「秌」",
      "phase": "字形",
      "description": "《说文》禾部的秌形，是秋的古字书写法，从禾。",
      "visual": "character",
      "glyph": "autumn-seal",
      "evidence": "說文‧禾部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "autumn-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-autumn-clerical",
      "title": "隶书里的「秌」",
      "phase": "字形",
      "description": "西汉老子乙前85下的秌隶书字例，保留异体。",
      "visual": "character",
      "glyph": "autumn-clerical",
      "evidence": "西漢 · 老子乙前85下 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "autumn-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「秌」",
      "phase": "字义",
      "description": "今年秋天获得好收成，吉利。",
      "display": "今秋受年吉",
      "visual": "text",
      "highlightChar": "秌",
      "evidence": "《屯南》620",
      "citations": [
        {
          "label": "《屯南》620",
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
      "text": "今秋受年吉",
      "citation": "《屯南》620",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "今秋受年吉"
    }
  ],
  "relations": [
    {
      "type": "异体",
      "label": "秌",
      "note": "《说文》禾部所录秋的写法为秌。",
      "sourceId": "form-and-meaning"
    }
  ],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 秋（《说文》秌）",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A7%8B",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《屯南》620",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%A7%8B",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "鐵153.2 · 合11542 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%8C/jiaguwen",
      "note": "汉典字形资料 · 字形 43_F1FB；識印固定版本字体轮廓（oracle-25.woff2，slot 0）。"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 亞秋舟爵 · 集成8782 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%8C/jinwen",
      "note": "汉典字形资料 · 字形 34_EE9D；識印固定版本字体轮廓（bronze-30.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧禾部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%8C/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_79CB；識印固定版本字体轮廓（seal-25.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前85下 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%A7%8C/lishu",
      "note": "汉典字形资料 · 字形 92_F09D；識印固定版本字体轮廓（clerical-40.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "observe-tree",
  "title": "相",
  "pinyin": "xiāng · xiàng",
  "shortGloss": "看、观察；互相；辅佐。",
  "summary": "早期相字以木、目组合，表示用眼观察树木，后来引申为相互、辅佐等义。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "看、观察；互相；辅佐。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "看那老鼠，也有皮。相在这里表示观察。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "相鼠有皮",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "相",
    "xiāng · xiàng"
  ],
  "parts": [
    "相"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "簠雜89 賓組 · 合2824",
    "oracle-41_F490",
    "西周早期 · 相侯簋 · 集成4136",
    "bronze-31_F3A8",
    "說文‧目部",
    "seal-27_76F8",
    "西漢 · 壽成室鼎",
    "clerical-91_F39E"
  ],
  "witnesses": [
    "observe-tree-oracle",
    "observe-tree-bronze",
    "observe-tree-seal",
    "observe-tree-clerical"
  ],
  "frames": [
    {
      "id": "glyph-observe-tree-oracle",
      "title": "甲骨文里的「相」",
      "phase": "构形",
      "description": "这件甲骨档案字例左边是木形，右边是目形。",
      "visual": "character",
      "glyph": "observe-tree-oracle",
      "evidence": "簠雜89 賓組 · 合2824",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "observe-tree-oracle",
        "ratio": 0.5936575052854122,
        "boxes": [
          {
            "label": "左侧木形",
            "x": 0,
            "y": 3,
            "w": 48,
            "h": 94
          },
          {
            "label": "右侧眼形",
            "x": 45,
            "y": 27,
            "w": 55,
            "h": 58
          }
        ]
      }
    },
    {
      "id": "glyph-observe-tree-bronze",
      "title": "金文里的「相」",
      "phase": "字形",
      "description": "西周早期金文仍保留木、目两个构件。",
      "visual": "character",
      "glyph": "observe-tree-bronze",
      "evidence": "西周早期 · 相侯簋 · 集成4136",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "observe-tree-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-observe-tree-seal",
      "title": "小篆里的「相」",
      "phase": "字形",
      "description": "小篆木、目分列，字形规整。",
      "visual": "character",
      "glyph": "observe-tree-seal",
      "evidence": "說文‧目部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "observe-tree-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-observe-tree-clerical",
      "title": "隶书里的「相」",
      "phase": "字形",
      "description": "西汉铭文隶书的木、目使用较平直的线条。",
      "visual": "character",
      "glyph": "observe-tree-clerical",
      "evidence": "西漢 · 壽成室鼎",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "observe-tree-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「相」",
      "phase": "字义",
      "description": "看那老鼠，也有皮。相在这里表示观察。",
      "display": "相鼠有皮",
      "visual": "text",
      "highlightChar": "相",
      "evidence": "《诗经·鄘风·相鼠》",
      "citations": [
        {
          "label": "《诗经·鄘风·相鼠》",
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
      "text": "相鼠有皮",
      "citation": "《诗经·鄘风·相鼠》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "相鼠有皮"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 相",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9B%B8",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·鄘风·相鼠》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%9B%B8",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "簠雜89 賓組 · 合2824",
      "url": "https://www.zdic.net/hans/%E7%9B%B8/jiaguwen",
      "note": "汉典字形资料 · 簠雜89 賓組 · 合2824 · 字形 41_F490；識印固定版本字体轮廓（oracle-10.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 相侯簋 · 集成4136",
      "url": "https://www.zdic.net/hans/%E7%9B%B8/jinwen",
      "note": "汉典字形资料 · 西周早期 · 相侯簋 · 集成4136 · 字形 31_F3A8；識印固定版本字体轮廓（bronze-10.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧目部",
      "url": "https://www.zdic.net/hans/%E7%9B%B8/xiaozhuan",
      "note": "汉典字形资料 · 說文‧目部 · 字形 27_76F8；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 壽成室鼎",
      "url": "https://www.zdic.net/hans/%E7%9B%B8/lishu",
      "note": "汉典字形资料 · 西漢 · 壽成室鼎 · 字形 91_F39E；識印固定版本字体轮廓（clerical-14.woff2，slot 1）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "mugwort",
  "title": "蒿",
  "pinyin": "hāo",
  "shortGloss": "蒿草，如青蒿、白蒿等。",
  "summary": "蒿字从艸、高声，表示草名；早期字形有用木形代草形的写法，卜辞亦有借作施肥的例子。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "蒿草，如青蒿、白蒿等。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "鹿在野地吃蒿草。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "食野之蒿",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "蒿",
    "hāo"
  ],
  "parts": [
    "蒿"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "掇2.24 無名組 · 合29375",
    "oracle-41_E30F",
    "西周早期 · 德方鼎 · 集成2661",
    "bronze-31_E336",
    "說文‧艸部",
    "seal-27_84BF",
    "秦 · 五十二病方246",
    "clerical-91_E4F9"
  ],
  "witnesses": [
    "mugwort-oracle",
    "mugwort-bronze",
    "mugwort-seal",
    "mugwort-clerical"
  ],
  "frames": [
    {
      "id": "glyph-mugwort-oracle",
      "title": "甲骨文里的「蒿」",
      "phase": "构形",
      "description": "这件《合集》29375甲骨字例上部有两组枝木形笔画，下部近高形。",
      "visual": "character",
      "glyph": "mugwort-oracle",
      "evidence": "掇2.24 無名組 · 合29375",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "mugwort-oracle",
        "ratio": 0.4476889863465258,
        "boxes": [
          {
            "label": "上部枝木形",
            "x": 9,
            "y": 1,
            "w": 82,
            "h": 32
          },
          {
            "label": "下部高形",
            "x": 0,
            "y": 28,
            "w": 100,
            "h": 70
          }
        ]
      }
    },
    {
      "id": "glyph-mugwort-bronze",
      "title": "金文里的「蒿」",
      "phase": "字形",
      "description": "西周早期金文以多个草木状构件与高形组合。",
      "visual": "character",
      "glyph": "mugwort-bronze",
      "evidence": "西周早期 · 德方鼎 · 集成2661",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "mugwort-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-mugwort-seal",
      "title": "小篆里的「蒿」",
      "phase": "字形",
      "description": "小篆从艸、高声。",
      "visual": "character",
      "glyph": "mugwort-seal",
      "evidence": "說文‧艸部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "mugwort-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-mugwort-clerical",
      "title": "隶书里的「蒿」",
      "phase": "字形",
      "description": "秦代帛书的蒿字呈隶书笔势。",
      "visual": "character",
      "glyph": "mugwort-clerical",
      "evidence": "秦 · 五十二病方246",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "mugwort-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「蒿」",
      "phase": "字义",
      "description": "鹿在野地吃蒿草。",
      "display": "食野之蒿",
      "visual": "text",
      "highlightChar": "蒿",
      "evidence": "《诗经·小雅·鹿鸣》",
      "citations": [
        {
          "label": "《诗经·小雅·鹿鸣》",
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
      "text": "食野之蒿",
      "citation": "《诗经·小雅·鹿鸣》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "食野之蒿"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 蒿",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%92%BF",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·小雅·鹿鸣》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%92%BF",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "掇2.24 無名組 · 合29375",
      "url": "https://www.zdic.net/hans/%E8%92%BF/jiaguwen",
      "note": "汉典字形资料 · 掇2.24 無名組 · 合29375 · 字形 41_E30F；識印固定版本字体轮廓（oracle-14.woff2，slot 3）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 德方鼎 · 集成2661",
      "url": "https://www.zdic.net/hans/%E8%92%BF/jinwen",
      "note": "汉典字形资料 · 西周早期 · 德方鼎 · 集成2661 · 字形 31_E336；識印固定版本字体轮廓（bronze-15.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧艸部",
      "url": "https://www.zdic.net/hans/%E8%92%BF/xiaozhuan",
      "note": "汉典字形资料 · 說文‧艸部 · 字形 27_84BF；識印固定版本字体轮廓（seal-8.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "秦 · 五十二病方246",
      "url": "https://www.zdic.net/hans/%E8%92%BF/lishu",
      "note": "汉典字形资料 · 秦 · 五十二病方246 · 字形 91_E4F9；識印固定版本字体轮廓（clerical-20.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "escape-rabbit",
  "title": "逸",
  "pinyin": "yì",
  "shortGloss": "逃逸、奔跑；也可指隐逸、安逸。",
  "summary": "早期表示逃离有足脱拘具的字形。金文逸有辵与兔的组合，可理解为兔子迅速跑开。甲骨摹本依档案归字列出。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "逃逸、奔跑；也可指隐逸、安逸。",
      "sourceId": "cuhk-escape-rabbit",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "在速杞作战，随国军队失利，随侯逃走。",
      "sourceId": "cuhk-escape-rabbit",
      "frame": 4,
      "highlight": "戰于速杞，隨師敗績，隨侯逸",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "逸",
    "yi"
  ],
  "parts": [
    "辵",
    "兔"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0719",
    "春秋早期 · 秦子矛 · 集成11547 · 由已核验字体轮廓导出",
    "說文‧兔部 · 由已核验字体轮廓导出",
    "漢印徵 · 由已核验字体轮廓导出",
    "《左传·桓公八年》"
  ],
  "witnesses": [
    "escape-rabbit-oracle",
    "escape-rabbit-bronze",
    "escape-rabbit-seal",
    "escape-rabbit-clerical"
  ],
  "frames": [
    {
      "id": "glyph-escape-rabbit-oracle",
      "title": "甲骨文里的「逸」",
      "phase": "构形",
      "description": "早期表示逃离有足脱拘具的字形。金文逸有辵与兔的组合，可理解为兔子迅速跑开。甲骨摹本依档案归字列出。",
      "glyph": "escape-rabbit-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "escape-rabbit-oracle",
        "ratio": 0.6052631578947368,
        "boxes": [
          {
            "label": "早期归字形",
            "x": 10,
            "y": 9,
            "w": 82,
            "h": 82
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0719",
      "sourceIds": [
        "cuhk-escape-rabbit",
        "artifact-escape-rabbit-oracle"
      ]
    },
    {
      "id": "glyph-escape-rabbit-bronze",
      "title": "金文里的「逸」",
      "phase": "字形",
      "description": "观察春秋早期 · 秦子矛 · 集成11547的字形，与甲骨字形实例对照。",
      "glyph": "escape-rabbit-bronze",
      "visual": "character",
      "compareWith": "escape-rabbit-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "春秋早期 · 秦子矛 · 集成11547 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-escape-rabbit",
        "artifact-escape-rabbit-bronze"
      ]
    },
    {
      "id": "glyph-escape-rabbit-seal",
      "title": "小篆里的「逸」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "escape-rabbit-seal",
      "visual": "character",
      "compareWith": "escape-rabbit-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧兔部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-escape-rabbit",
        "artifact-escape-rabbit-seal"
      ]
    },
    {
      "id": "glyph-escape-rabbit-clerical",
      "title": "隶书里的「逸」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "escape-rabbit-clerical",
      "visual": "character",
      "compareWith": "escape-rabbit-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "漢印徵 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-escape-rabbit",
        "artifact-escape-rabbit-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「逸」",
      "phase": "字义",
      "description": "在速杞作战，随国军队失利，随侯逃走。",
      "display": "戰于速杞，隨師敗績，隨侯逸",
      "visual": "text",
      "highlightChar": "逸",
      "evidence": "《左传·桓公八年》",
      "citations": [
        {
          "label": "《左传·桓公八年》",
          "sourceId": "cuhk-escape-rabbit"
        }
      ],
      "sourceIds": [
        "cuhk-escape-rabbit"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "戰于速杞，隨師敗績，隨侯逸",
      "citation": "《左传·桓公八年》",
      "sourceId": "cuhk-escape-rabbit",
      "frame": 4,
      "highlight": "戰于速杞，隨師敗績，隨侯逸"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-escape-rabbit",
      "label": "香港中文大学《汉语多功能字库》· 逸",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%80%B8",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-escape-rabbit-oracle",
      "label": "档案归字摹本 · JGW 0719",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0719.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「逸」，编号 0719；原始 SVG 未改动"
    },
    {
      "id": "artifact-escape-rabbit-bronze",
      "label": "春秋早期 · 秦子矛 · 集成11547 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%80%B8/jinwen",
      "note": "档案材料 · 春秋早期 · 秦子矛 · 集成11547 · 字形 33_E90E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-11.woff2，slot 0）"
    },
    {
      "id": "artifact-escape-rabbit-seal",
      "label": "說文‧兔部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%80%B8/xiaozhuan",
      "note": "档案材料 · 說文‧兔部 · 字形 27_9038；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-6.woff2，slot 0）"
    },
    {
      "id": "artifact-escape-rabbit-clerical",
      "label": "漢印徵 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%80%B8/lishu",
      "note": "档案材料 · 漢印徵 · 字形 93_E89C；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-15.woff2，slot 0）"
    }
  ]
},
{
  "id": "observe",
  "title": "观",
  "pinyin": "guān · guàn",
  "shortGloss": "观看、观察；读 guàn 时也指楼观、道观。",
  "summary": "早期曾用雈、雚来表示观。金文觀从見、雚声，表示仔细观看；后来也指供远眺的楼台。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "观看、观察；读 guàn 时也指楼观、道观。",
      "sourceId": "cuhk-observe",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "把文字清楚地刻在壶上，常常观看；蔡读作契。",
      "sourceId": "cuhk-observe",
      "frame": 4,
      "highlight": "明蔡之於壺而時觀焉",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "观",
    "觀",
    "guan"
  ],
  "parts": [
    "見",
    "雚"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0651",
    "西周中期 · 效卣 · 集成5433 · 由已核验字体轮廓导出",
    "說文‧見部 · 由已核验字体轮廓导出",
    "西漢 · 老子甲35 · 由已核验字体轮廓导出",
    "中山王方壶铭文"
  ],
  "witnesses": [
    "observe-oracle",
    "observe-bronze",
    "observe-seal",
    "observe-clerical"
  ],
  "frames": [
    {
      "id": "glyph-observe-oracle",
      "title": "甲骨文里的「觀」",
      "phase": "构形",
      "description": "早期曾用雈、雚来表示观。金文觀从見、雚声，表示仔细观看；后来也指供远眺的楼台。",
      "glyph": "observe-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "observe-oracle",
        "ratio": 0.6341463414634146,
        "boxes": [
          {
            "label": "早期归字形",
            "x": 10,
            "y": 8,
            "w": 82,
            "h": 83
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0651",
      "sourceIds": [
        "cuhk-observe",
        "artifact-observe-oracle"
      ]
    },
    {
      "id": "glyph-observe-bronze",
      "title": "金文里的「觀」",
      "phase": "字形",
      "description": "观察西周中期 · 效卣 · 集成5433的字形，与甲骨字形实例对照。",
      "glyph": "observe-bronze",
      "visual": "character",
      "compareWith": "observe-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "西周中期 · 效卣 · 集成5433 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-observe",
        "artifact-observe-bronze"
      ]
    },
    {
      "id": "glyph-observe-seal",
      "title": "小篆里的「觀」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "observe-seal",
      "visual": "character",
      "compareWith": "observe-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧見部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-observe",
        "artifact-observe-seal"
      ]
    },
    {
      "id": "glyph-observe-clerical",
      "title": "隶书里的「觀」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "observe-clerical",
      "visual": "character",
      "compareWith": "observe-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 老子甲35 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-observe",
        "artifact-observe-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「觀」",
      "phase": "字义",
      "description": "把文字清楚地刻在壶上，常常观看；蔡读作契。",
      "display": "明蔡之於壺而時觀焉",
      "visual": "text",
      "highlightChar": "觀",
      "evidence": "中山王方壶铭文",
      "citations": [
        {
          "label": "中山王方壶铭文",
          "sourceId": "cuhk-observe"
        }
      ],
      "sourceIds": [
        "cuhk-observe"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "明蔡之於壺而時觀焉",
      "citation": "中山王方壶铭文",
      "sourceId": "cuhk-observe",
      "frame": 4,
      "highlight": "明蔡之於壺而時觀焉"
    }
  ],
  "relations": [
    {
      "label": "觀",
      "type": "繁体",
      "note": "繁体写作「觀」。",
      "sourceId": "cuhk-observe"
    }
  ],
  "sources": [
    {
      "id": "cuhk-observe",
      "label": "香港中文大学《汉语多功能字库》· 觀",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%A7%80",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-observe-oracle",
      "label": "档案归字摹本 · JGW 0651",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0651.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「觀」，编号 0651；原始 SVG 未改动"
    },
    {
      "id": "artifact-observe-bronze",
      "label": "西周中期 · 效卣 · 集成5433 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%A7%80/jinwen",
      "note": "档案材料 · 西周中期 · 效卣 · 集成5433 · 字形 33_E468；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-33.woff2，slot 0）"
    },
    {
      "id": "artifact-observe-seal",
      "label": "說文‧見部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%A7%80/xiaozhuan",
      "note": "档案材料 · 說文‧見部 · 字形 27_89C0；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-29.woff2，slot 0）"
    },
    {
      "id": "artifact-observe-clerical",
      "label": "西漢 · 老子甲35 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E8%A7%80/lishu",
      "note": "档案材料 · 西漢 · 老子甲35 · 字形 93_E2DA；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-45.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "supportLift",
  "title": "承",
  "pinyin": "chéng",
  "shortGloss": "承托；承受；继承。",
  "summary": "甲金文承由跪坐人形和两手形组成，表现双手捧托一个人，本义是奉托、抬高。后来引申为承受、承继。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "承托；承受；继承。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "伯懋父承受王命，承在此表示接受、担任。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "白懋父承王令(命)",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "承",
    "chéng"
  ],
  "parts": [
    "承"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "後2.30.12 𠂤賓間 · 合9175",
    "oracle-41_ECEB",
    "西周早期 · 匽侯簋 · 集成3614",
    "bronze-33_E309",
    "說文‧手部",
    "seal-27_627F",
    "西漢 · 老子乙前115下",
    "clerical-93_F5D7"
  ],
  "witnesses": [
    "supportLift-oracle",
    "supportLift-bronze",
    "supportLift-seal",
    "supportLift-clerical"
  ],
  "frames": [
    {
      "id": "glyph-supportLift-oracle",
      "title": "甲骨文里的「承」",
      "phase": "构形",
      "description": "合9175的甲骨字例，观察人形与下方双手形的组合。",
      "visual": "character",
      "glyph": "supportLift-oracle",
      "evidence": "後2.30.12 𠂤賓間 · 合9175",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "supportLift-oracle",
        "ratio": 0.5017109634551494,
        "boxes": [
          {
            "label": "上部跪坐的人形",
            "x": 14,
            "y": 0,
            "w": 65,
            "h": 58
          },
          {
            "label": "下部两手形",
            "x": 0,
            "y": 40,
            "w": 99,
            "h": 59
          }
        ]
      }
    },
    {
      "id": "glyph-supportLift-bronze",
      "title": "金文里的「承」",
      "phase": "字形",
      "description": "西周早期匽侯簋集成3614的承字，人形和手形构成仍可见。",
      "visual": "character",
      "glyph": "supportLift-bronze",
      "evidence": "西周早期 · 匽侯簋 · 集成3614",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "supportLift-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-supportLift-seal",
      "title": "小篆里的「承」",
      "phase": "字形",
      "description": "《说文》小篆承释奉也、受也，从手、卪、𠬞。",
      "visual": "character",
      "glyph": "supportLift-seal",
      "evidence": "說文‧手部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "supportLift-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-supportLift-clerical",
      "title": "隶书里的「承」",
      "phase": "字形",
      "description": "西汉老子乙前115下字例，成分写成隶书笔画。",
      "visual": "character",
      "glyph": "supportLift-clerical",
      "evidence": "西漢 · 老子乙前115下",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "supportLift-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「承」",
      "phase": "字义",
      "description": "伯懋父承受王命，承在此表示接受、担任。",
      "display": "白懋父承王令(命)",
      "visual": "text",
      "highlightChar": "承",
      "evidence": "小臣［言逨］簋铭文",
      "citations": [
        {
          "label": "小臣［言逨］簋铭文",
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
      "text": "白懋父承王令(命)",
      "citation": "小臣［言逨］簋铭文",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "白懋父承王令(命)"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 承",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%89%BF",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "小臣［言逨］簋铭文",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%89%BF",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "後2.30.12 𠂤賓間 · 合9175",
      "url": "https://www.zdic.net/hans/%E6%89%BF/jiaguwen",
      "note": "汉典字形资料 · 後2.30.12 𠂤賓間 · 合9175 · 字形 41_ECEB；識印固定版本字体轮廓（oracle-1.woff2，slot 0）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 匽侯簋 · 集成3614",
      "url": "https://www.zdic.net/hans/%E6%89%BF/jinwen",
      "note": "汉典字形资料 · 西周早期 · 匽侯簋 · 集成3614 · 字形 33_E309；識印固定版本字体轮廓（bronze-1.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧手部",
      "url": "https://www.zdic.net/hans/%E6%89%BF/xiaozhuan",
      "note": "汉典字形资料 · 說文‧手部 · 字形 27_627F；識印固定版本字体轮廓（seal-0.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前115下",
      "url": "https://www.zdic.net/hans/%E6%89%BF/lishu",
      "note": "汉典字形资料 · 西漢 · 老子乙前115下 · 字形 93_F5D7；識印固定版本字体轮廓（clerical-1.woff2，slot 0）"
    }
  ]
},
{
  "id": "blowAir",
  "title": "吹",
  "pinyin": "chuī",
  "shortGloss": "用口出气；吹奏。",
  "summary": "吹从口、欠，表现张口的人出气。《说文》释出气也。后来引申为吹奏乐器等用法。甲骨文、金文也有用作名称的实例。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "用口出气；吹奏。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "我有美好的宾客，弹瑟、吹笙。吹在此表示吹奏。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "我有嘉賓，鼓瑟吹笙",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "吹",
    "chuī"
  ],
  "parts": [
    "吹"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲2974 𠂤賓間 · 合9359",
    "oracle-41_E52B",
    "西周早期 · 吹作木虍妊鼎 · 集成2179",
    "bronze-33_E480",
    "說文‧口部",
    "seal-27_5439",
    "西漢 · 武威簡.士相見12",
    "clerical-91_E6F9"
  ],
  "witnesses": [
    "blowAir-oracle",
    "blowAir-bronze",
    "blowAir-seal",
    "blowAir-clerical"
  ],
  "frames": [
    {
      "id": "glyph-blowAir-oracle",
      "title": "甲骨文里的「吹」",
      "phase": "构形",
      "description": "合9359的甲骨字例，观察人形的口部与旁边的附加口形。",
      "visual": "character",
      "glyph": "blowAir-oracle",
      "evidence": "甲2974 𠂤賓間 · 合9359",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "blowAir-oracle",
        "ratio": 1.010868755195047,
        "boxes": [
          {
            "label": "张口的人形",
            "x": 0,
            "y": 0,
            "w": 64,
            "h": 99
          },
          {
            "label": "口形",
            "x": 69,
            "y": 6,
            "w": 30,
            "h": 41
          }
        ]
      }
    },
    {
      "id": "glyph-blowAir-bronze",
      "title": "金文里的「吹」",
      "phase": "字形",
      "description": "西周早期《集成》2179鼎铭所见的吹字，展示金文写法。",
      "visual": "character",
      "glyph": "blowAir-bronze",
      "evidence": "西周早期 · 吹作木虍妊鼎 · 集成2179",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "blowAir-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-blowAir-seal",
      "title": "小篆里的「吹」",
      "phase": "字形",
      "description": "《说文》小篆吹，从欠从口。",
      "visual": "character",
      "glyph": "blowAir-seal",
      "evidence": "說文‧口部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "blowAir-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-blowAir-clerical",
      "title": "隶书里的「吹」",
      "phase": "字形",
      "description": "西汉武威简士相见12字例，逐渐采用平直的隶书笔画。",
      "visual": "character",
      "glyph": "blowAir-clerical",
      "evidence": "西漢 · 武威簡.士相見12",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "blowAir-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「吹」",
      "phase": "字义",
      "description": "我有美好的宾客，弹瑟、吹笙。吹在此表示吹奏。",
      "display": "我有嘉賓，鼓瑟吹笙",
      "visual": "text",
      "highlightChar": "吹",
      "evidence": "《诗经·小雅·鹿鸣》",
      "citations": [
        {
          "label": "《诗经·小雅·鹿鸣》",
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
      "text": "我有嘉賓，鼓瑟吹笙",
      "citation": "《诗经·小雅·鹿鸣》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "我有嘉賓，鼓瑟吹笙"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 吹",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%90%B9",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·小雅·鹿鸣》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%90%B9",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲2974 𠂤賓間 · 合9359",
      "url": "https://www.zdic.net/hans/%E5%90%B9/jiaguwen",
      "note": "汉典字形资料 · 甲2974 𠂤賓間 · 合9359 · 字形 41_E52B；識印固定版本字体轮廓（oracle-1.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 吹作木虍妊鼎 · 集成2179",
      "url": "https://www.zdic.net/hans/%E5%90%B9/jinwen",
      "note": "汉典字形资料 · 西周早期 · 吹作木虍妊鼎 · 集成2179 · 字形 33_E480；識印固定版本字体轮廓（bronze-1.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧口部",
      "url": "https://www.zdic.net/hans/%E5%90%B9/xiaozhuan",
      "note": "汉典字形资料 · 說文‧口部 · 字形 27_5439；識印固定版本字体轮廓（seal-0.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 武威簡.士相見12",
      "url": "https://www.zdic.net/hans/%E5%90%B9/lishu",
      "note": "汉典字形资料 · 西漢 · 武威簡.士相見12 · 字形 91_E6F9；識印固定版本字体轮廓（clerical-1.woff2，slot 0）"
    }
  ]
},
{
  "id": "crossroads",
  "title": "行",
  "pinyin": "xíng",
  "shortGloss": "道路；行走；实行。",
  "summary": "古文字的行取四通八达的路口形，本义是道路，后来引申为行走、通行、行为、行列等。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "道路；行走；实行。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "在路上相遇；这里的行指道路。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "遘才(在)行",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "行",
    "xíng"
  ],
  "parts": [
    "行"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "甲323 · 合25579",
    "oracle-41_EA80",
    "西周早期 · 行父辛觶 · 集成6305",
    "bronze-31_E9F1",
    "說文‧行部",
    "seal-27_884C",
    "西漢 · 老子甲26",
    "clerical-91_EB60"
  ],
  "witnesses": [
    "crossroads-oracle",
    "crossroads-bronze",
    "crossroads-seal",
    "crossroads-clerical"
  ],
  "frames": [
    {
      "id": "glyph-crossroads-oracle",
      "title": "甲骨文里的「行」",
      "phase": "构形",
      "description": "合25579甲骨字例，形似交会的道路。",
      "visual": "character",
      "glyph": "crossroads-oracle",
      "evidence": "甲323 · 合25579",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "crossroads-oracle",
        "ratio": 0.6236428848390849,
        "boxes": [
          {
            "label": "左侧道路形",
            "x": 0,
            "y": 0,
            "w": 47,
            "h": 98
          },
          {
            "label": "右侧道路形",
            "x": 53,
            "y": 0,
            "w": 46,
            "h": 99
          }
        ]
      }
    },
    {
      "id": "glyph-crossroads-bronze",
      "title": "金文里的「行」",
      "phase": "字形",
      "description": "西周早期行父辛觶集成6305的行字，可与甲骨道路构形相对照。",
      "visual": "character",
      "glyph": "crossroads-bronze",
      "evidence": "西周早期 · 行父辛觶 · 集成6305",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "crossroads-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-crossroads-seal",
      "title": "小篆里的「行」",
      "phase": "字形",
      "description": "《说文》小篆行释人之步趋也，从彳从亍。",
      "visual": "character",
      "glyph": "crossroads-seal",
      "evidence": "說文‧行部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "crossroads-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-crossroads-clerical",
      "title": "隶书里的「行」",
      "phase": "字形",
      "description": "西汉老子甲26字例，道路构件化为隶书线条。",
      "visual": "character",
      "glyph": "crossroads-clerical",
      "evidence": "西漢 · 老子甲26",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "crossroads-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「行」",
      "phase": "字义",
      "description": "在路上相遇；这里的行指道路。",
      "display": "遘才(在)行",
      "visual": "text",
      "highlightChar": "行",
      "evidence": "《屯南》2718",
      "citations": [
        {
          "label": "《屯南》2718",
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
      "text": "遘才(在)行",
      "citation": "《屯南》2718",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "遘才(在)行"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 行",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%A1%8C",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《屯南》2718",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%A1%8C",
      "note": "引文与释读。"
    },
    {
      "id": "witness-0",
      "label": "甲323 · 合25579",
      "url": "https://www.zdic.net/hans/%E8%A1%8C/jiaguwen",
      "note": "汉典字形资料 · 甲323 · 合25579 · 字形 41_EA80；識印固定版本字体轮廓（oracle-10.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 行父辛觶 · 集成6305",
      "url": "https://www.zdic.net/hans/%E8%A1%8C/jinwen",
      "note": "汉典字形资料 · 西周早期 · 行父辛觶 · 集成6305 · 字形 31_E9F1；識印固定版本字体轮廓（bronze-11.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧行部",
      "url": "https://www.zdic.net/hans/%E8%A1%8C/xiaozhuan",
      "note": "汉典字形资料 · 說文‧行部 · 字形 27_884C；識印固定版本字体轮廓（seal-5.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲26",
      "url": "https://www.zdic.net/hans/%E8%A1%8C/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲26 · 字形 91_EB60；識印固定版本字体轮廓（clerical-14.woff2，slot 1）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "one",
  "title": "一",
  "pinyin": "yī",
  "shortGloss": "数目一；第一；单独。",
  "summary": "甲骨文、金文、小篆以一横记录抽象数字一。后也有加注声符的弌等繁文。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "数目一；第一；单独。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "一头牛。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "一牛",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "一",
    "yī"
  ],
  "parts": [
    "一"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0001",
    "oracle-0001",
    "西周早期 · 我方鼎 · 集成2763 · 由已核验字体轮廓导出",
    "bronze-31_E000",
    "說文‧一部 · 由已核验字体轮廓导出",
    "seal-27_4E00",
    "西漢 · 老子甲5 · 由已核验字体轮廓导出",
    "clerical-91_E001"
  ],
  "witnesses": [
    "one-oracle",
    "one-bronze",
    "one-seal",
    "one-clerical"
  ],
  "frames": [
    {
      "id": "glyph-one-oracle",
      "title": "甲骨文里的「一」",
      "phase": "构形",
      "description": "甲骨归字摹本的一道横画表示数字一。",
      "visual": "character",
      "glyph": "one-oracle",
      "evidence": "档案归字摹本 · JGW 0001",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "one-oracle",
        "ratio": 3.75,
        "boxes": [
          {
            "label": "一横",
            "x": 5,
            "y": 8,
            "w": 90,
            "h": 84
          }
        ]
      }
    },
    {
      "id": "glyph-one-bronze",
      "title": "金文里的「一」",
      "phase": "字形",
      "description": "西周早期我方鼎的一仍为一道横画。",
      "visual": "character",
      "glyph": "one-bronze",
      "evidence": "西周早期 · 我方鼎 · 集成2763 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "one-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-one-seal",
      "title": "小篆里的「一」",
      "phase": "字形",
      "description": "《说文》一部小篆保留一横。",
      "visual": "character",
      "glyph": "one-seal",
      "evidence": "說文‧一部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "one-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-one-clerical",
      "title": "隶书里的「一」",
      "phase": "字形",
      "description": "西汉老子甲5的隶书一。",
      "visual": "character",
      "glyph": "one-clerical",
      "evidence": "西漢 · 老子甲5 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "one-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「一」",
      "phase": "字义",
      "description": "一头牛。",
      "display": "一牛",
      "visual": "text",
      "highlightChar": "一",
      "evidence": "《甲骨文合集》21575",
      "citations": [
        {
          "label": "《甲骨文合集》21575",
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
      "text": "一牛",
      "citation": "《甲骨文合集》21575",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "一牛"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 一",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%B8%80",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》21575",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%B8%80",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0001",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0001.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「一」，编号 0001；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 我方鼎 · 集成2763 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%B8%80/jinwen",
      "note": "汉典字形资料 · 字形 31_E000；識印固定版本字体轮廓（bronze-11.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧一部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%B8%80/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_4E00；識印固定版本字体轮廓（seal-5.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲5 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%B8%80/lishu",
      "note": "汉典字形资料 · 字形 91_E001；識印固定版本字体轮廓（clerical-15.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "eight",
  "title": "八",
  "pinyin": "bā",
  "shortGloss": "数目八；古字也表示分开。",
  "summary": "八的早期两笔相背，许慎释为分別相背之形；古代假借为数词八。作为构件一般保留相背之意。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "数目八；古字也表示分开。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "八只狗，八只羊。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "八犬，八羊",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "八",
    "bā"
  ],
  "parts": [
    "八"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0057",
    "oracle-0057",
    "西周早期 · 旂鼎 · 集成2670 · 由已核验字体轮廓导出",
    "bronze-31_E3A9",
    "說文‧八部 · 由已核验字体轮廓导出",
    "seal-27_516B",
    "西漢 · 一號墓竹簡68 · 由已核验字体轮廓导出",
    "clerical-91_E5C7"
  ],
  "witnesses": [
    "eight-oracle",
    "eight-bronze",
    "eight-seal",
    "eight-clerical"
  ],
  "frames": [
    {
      "id": "glyph-eight-oracle",
      "title": "甲骨文里的「八」",
      "phase": "构形",
      "description": "甲骨摹本两道斜笔相背。",
      "visual": "character",
      "glyph": "eight-oracle",
      "evidence": "档案归字摹本 · JGW 0057",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "eight-oracle",
        "ratio": 1.0,
        "boxes": [
          {
            "label": "左侧",
            "x": 5,
            "y": 5,
            "w": 39,
            "h": 90
          },
          {
            "label": "右侧",
            "x": 56,
            "y": 5,
            "w": 39,
            "h": 90
          }
        ]
      }
    },
    {
      "id": "glyph-eight-bronze",
      "title": "金文里的「八」",
      "phase": "字形",
      "description": "西周早期旂鼎金文字例。",
      "visual": "character",
      "glyph": "eight-bronze",
      "evidence": "西周早期 · 旂鼎 · 集成2670 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "eight-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-eight-seal",
      "title": "小篆里的「八」",
      "phase": "字形",
      "description": "《说文》八部小篆，表示两物相背。",
      "visual": "character",
      "glyph": "eight-seal",
      "evidence": "說文‧八部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "eight-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-eight-clerical",
      "title": "隶书里的「八」",
      "phase": "字形",
      "description": "西汉一号墓竹简68的隶书八。",
      "visual": "character",
      "glyph": "eight-clerical",
      "evidence": "西漢 · 一號墓竹簡68 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "eight-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「八」",
      "phase": "字义",
      "description": "八只狗，八只羊。",
      "display": "八犬，八羊",
      "visual": "text",
      "highlightChar": "八",
      "evidence": "《甲骨文合集》371正",
      "citations": [
        {
          "label": "《甲骨文合集》371正",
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
      "text": "八犬，八羊",
      "citation": "《甲骨文合集》371正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "八犬，八羊"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 八",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%85%AB",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》371正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%85%AB",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0057",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0057.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「八」，编号 0057；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周早期 · 旂鼎 · 集成2670 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%85%AB/jinwen",
      "note": "汉典字形资料 · 字形 31_E3A9；識印固定版本字体轮廓（bronze-0.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧八部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%85%AB/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_516B；識印固定版本字体轮廓（seal-0.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 一號墓竹簡68 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%85%AB/lishu",
      "note": "汉典字形资料 · 字形 91_E5C7；識印固定版本字体轮廓（clerical-0.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "ten",
  "title": "十",
  "pinyin": "shí",
  "shortGloss": "数目十；十个单位组成一组。",
  "summary": "甲骨文和早期金文十常作一竖。其本源有针形、算数记号等不同解释；后来竖画中部出现圆点，逐渐展开为横画。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "数目十；十个单位组成一组。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "十头圈养的祭牲。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "十牢",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "十",
    "shí"
  ],
  "parts": [
    "十"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0155",
    "oracle-0155",
    "商代晚期 · 小臣艅犀尊 · 集成5990 · 由已核验字体轮廓导出",
    "bronze-31_EB21",
    "說文‧十部 · 由已核验字体轮廓导出",
    "seal-27_5341",
    "西漢 · 老子甲25 · 由已核验字体轮廓导出",
    "clerical-91_EC5D"
  ],
  "witnesses": [
    "ten-oracle",
    "ten-bronze",
    "ten-seal",
    "ten-clerical"
  ],
  "frames": [
    {
      "id": "glyph-ten-oracle",
      "title": "甲骨文里的「十」",
      "phase": "构形",
      "description": "甲骨归字摹本为竖画。",
      "visual": "character",
      "glyph": "ten-oracle",
      "evidence": "档案归字摹本 · JGW 0155",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "ten-oracle",
        "ratio": 0.21052631578947367,
        "boxes": [
          {
            "label": "竖画",
            "x": 8,
            "y": 4,
            "w": 84,
            "h": 92
          }
        ]
      }
    },
    {
      "id": "glyph-ten-bronze",
      "title": "金文里的「十」",
      "phase": "字形",
      "description": "商代晚期小臣艅犀尊金文字例。",
      "visual": "character",
      "glyph": "ten-bronze",
      "evidence": "商代晚期 · 小臣艅犀尊 · 集成5990 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "ten-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-ten-seal",
      "title": "小篆里的「十」",
      "phase": "字形",
      "description": "《说文》十部小篆，可见相交的横竖画。",
      "visual": "character",
      "glyph": "ten-seal",
      "evidence": "說文‧十部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "ten-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-ten-clerical",
      "title": "隶书里的「十」",
      "phase": "字形",
      "description": "西汉老子甲25隶书十。",
      "visual": "character",
      "glyph": "ten-clerical",
      "evidence": "西漢 · 老子甲25 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "ten-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「十」",
      "phase": "字义",
      "description": "十头圈养的祭牲。",
      "display": "十牢",
      "visual": "text",
      "highlightChar": "十",
      "evidence": "《甲骨文合集》29572",
      "citations": [
        {
          "label": "《甲骨文合集》29572",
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
      "text": "十牢",
      "citation": "《甲骨文合集》29572",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "十牢"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 十",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8D%81",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》29572",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8D%81",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0155",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0155.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「十」，编号 0155；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 小臣艅犀尊 · 集成5990 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8D%81/jinwen",
      "note": "汉典字形资料 · 字形 31_EB21；識印固定版本字体轮廓（bronze-8.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧十部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8D%81/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_5341；識印固定版本字体轮廓（seal-4.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲25 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E5%8D%81/lishu",
      "note": "汉典字形资料 · 字形 91_EC5D；識印固定版本字体轮廓（clerical-11.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "nine",
  "title": "九",
  "pinyin": "jiǔ",
  "shortGloss": "数目九；亦指数量极多；古字可指肘。",
  "summary": "甲骨文九与肘形相通，学者多认为本象屈曲手臂，称手肘；后假借表示数字九。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "数目九；亦指数量极多；古字可指肘。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "手肘患病；九在此读作肘。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "疾九",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "九",
    "jiǔ"
  ],
  "parts": [
    "九"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 1019",
    "oracle-1019",
    "商代晚期 · 戌嗣子鼎 · 集成2708 · 由已核验字体轮廓导出",
    "bronze-34_E4F9",
    "說文‧九部 · 由已核验字体轮廓导出",
    "seal-27_4E5D",
    "西漢 · 老子乙前126上 · 由已核验字体轮廓导出",
    "clerical-94_EBBA"
  ],
  "witnesses": [
    "nine-oracle",
    "nine-bronze",
    "nine-seal",
    "nine-clerical"
  ],
  "frames": [
    {
      "id": "glyph-nine-oracle",
      "title": "甲骨文里的「九」",
      "phase": "构形",
      "description": "甲骨摹本弯曲形可联系肘的早期写法。",
      "visual": "character",
      "glyph": "nine-oracle",
      "evidence": "档案归字摹本 · JGW 1019",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "nine-oracle",
        "ratio": 0.5294117647058824,
        "boxes": [
          {
            "label": "弯曲手臂形",
            "x": 7,
            "y": 5,
            "w": 86,
            "h": 90
          }
        ]
      }
    },
    {
      "id": "glyph-nine-bronze",
      "title": "金文里的「九」",
      "phase": "字形",
      "description": "商代晚期戌嗣……子鼎金文归字实例。",
      "visual": "character",
      "glyph": "nine-bronze",
      "evidence": "商代晚期 · 戌嗣子鼎 · 集成2708 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "nine-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-nine-seal",
      "title": "小篆里的「九」",
      "phase": "字形",
      "description": "《说文》九部小篆，解释为屈曲究尽之形。",
      "visual": "character",
      "glyph": "nine-seal",
      "evidence": "說文‧九部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "nine-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-nine-clerical",
      "title": "隶书里的「九」",
      "phase": "字形",
      "description": "西汉老子乙前126上隶书九。",
      "visual": "character",
      "glyph": "nine-clerical",
      "evidence": "西漢 · 老子乙前126上 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "nine-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「九」",
      "phase": "字义",
      "description": "手肘患病；九在此读作肘。",
      "display": "疾九",
      "visual": "text",
      "highlightChar": "九",
      "evidence": "《甲骨文合集》13677正",
      "citations": [
        {
          "label": "《甲骨文合集》13677正",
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
      "text": "疾九",
      "citation": "《甲骨文合集》13677正",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "疾九"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 九",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%B9%9D",
      "note": "形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《甲骨文合集》13677正",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E4%B9%9D",
      "note": "文例与释读。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 1019",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1019.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「九」，编号 1019；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "商代晚期 · 戌嗣子鼎 · 集成2708 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%B9%9D/jinwen",
      "note": "汉典字形资料 · 字形 34_E4F9；識印固定版本字体轮廓（bronze-4.woff2，slot 0）。"
    },
    {
      "id": "witness-2",
      "label": "說文‧九部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%B9%9D/xiaozhuan",
      "note": "汉典字形资料 · 字形 27_4E5D；識印固定版本字体轮廓（seal-2.woff2，slot 0）。"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子乙前126上 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E4%B9%9D/lishu",
      "note": "汉典字形资料 · 字形 94_EBBA；識印固定版本字体轮廓（clerical-6.woff2，slot 0）。"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "sack-one-mouth",
  "title": "橐",
  "pinyin": "tuó",
  "shortGloss": "袋子，古人称有底的小袋为橐。",
  "summary": "古书中以有底、从一端束口的袋子为橐，与无底、两端系束的囊区分。早期橐字以囊袋状形体和系束笔画组合。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "袋子，古人称有底的小袋为橐。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "把行路的粮食装进袋子里，橐与囊是不同的袋具。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "于橐于囊",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "橐",
    "tuó"
  ],
  "parts": [
    "橐"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "燕403 賓組 · 合9430",
    "oracle-42_EB31",
    "商代晚期或西周早期 · 東父乙尊 · 集成5615",
    "bronze-34_F141",
    "說文‧㯻部",
    "seal-27_6A50",
    "西漢 · 老子甲102",
    "clerical-92_EA5D"
  ],
  "witnesses": [
    "sack-one-mouth-oracle",
    "sack-one-mouth-bronze",
    "sack-one-mouth-seal",
    "sack-one-mouth-clerical"
  ],
  "frames": [
    {
      "id": "glyph-sack-one-mouth-oracle",
      "title": "甲骨文里的「橐」",
      "phase": "构形",
      "description": "此件归字甲骨摹本呈囊袋状，中部外形封合，两个端部有交叉笔画。",
      "visual": "character",
      "glyph": "sack-one-mouth-oracle",
      "evidence": "燕403 賓組 · 合9430",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "sack-one-mouth-oracle",
        "ratio": 0.25452196382428943,
        "boxes": [
          {
            "label": "中部袋形",
            "x": 3,
            "y": 20,
            "w": 94,
            "h": 54
          },
          {
            "label": "上端交结形",
            "x": 10,
            "y": 1,
            "w": 80,
            "h": 23
          },
          {
            "label": "下方分岔笔画",
            "x": 10,
            "y": 74,
            "w": 80,
            "h": 25
          }
        ]
      }
    },
    {
      "id": "glyph-sack-one-mouth-bronze",
      "title": "金文里的「橐」",
      "phase": "字形",
      "description": "商周金文实例内部有交错的线条。",
      "visual": "character",
      "glyph": "sack-one-mouth-bronze",
      "evidence": "商代晚期或西周早期 · 東父乙尊 · 集成5615",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "sack-one-mouth-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-sack-one-mouth-seal",
      "title": "小篆里的「橐」",
      "phase": "字形",
      "description": "小篆橐形中部围合，下部木状笔画。",
      "visual": "character",
      "glyph": "sack-one-mouth-seal",
      "evidence": "說文‧㯻部",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "sack-one-mouth-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-sack-one-mouth-clerical",
      "title": "隶书里的「橐」",
      "phase": "字形",
      "description": "西汉帛书橐字转为隶书笔画。",
      "visual": "character",
      "glyph": "sack-one-mouth-clerical",
      "evidence": "西漢 · 老子甲102",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "sack-one-mouth-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「橐」",
      "phase": "字义",
      "description": "把行路的粮食装进袋子里，橐与囊是不同的袋具。",
      "display": "于橐于囊",
      "visual": "text",
      "highlightChar": "橐",
      "evidence": "《诗经·大雅·公刘》",
      "citations": [
        {
          "label": "《诗经·大雅·公刘》",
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
      "text": "于橐于囊",
      "citation": "《诗经·大雅·公刘》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "于橐于囊"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 橐",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A9%90",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《诗经·大雅·公刘》",
      "url": "https://github.com/chinese-poetry/chinese-poetry/blob/master/%E8%AF%97%E7%BB%8F/shijing.json",
      "note": "传世诗篇文例。"
    },
    {
      "id": "witness-0",
      "label": "燕403 賓組 · 合9430",
      "url": "https://www.zdic.net/hans/%E6%A9%90/jiaguwen",
      "note": "汉典字形资料 · 燕403 賓組 · 合9430 · 字形 42_EB31；識印固定版本字体轮廓（oracle-15.woff2，slot 1）"
    },
    {
      "id": "witness-1",
      "label": "商代晚期或西周早期 · 東父乙尊 · 集成5615",
      "url": "https://www.zdic.net/hans/%E6%A9%90/jinwen",
      "note": "汉典字形资料 · 商代晚期或西周早期 · 東父乙尊 · 集成5615 · 字形 34_F141；識印固定版本字体轮廓（bronze-16.woff2，slot 0）"
    },
    {
      "id": "witness-2",
      "label": "說文‧㯻部",
      "url": "https://www.zdic.net/hans/%E6%A9%90/xiaozhuan",
      "note": "汉典字形资料 · 說文‧㯻部 · 字形 27_6A50；識印固定版本字体轮廓（seal-9.woff2，slot 0）"
    },
    {
      "id": "witness-3",
      "label": "西漢 · 老子甲102",
      "url": "https://www.zdic.net/hans/%E6%A9%90/lishu",
      "note": "汉典字形资料 · 西漢 · 老子甲102 · 字形 92_EA5D；識印固定版本字体轮廓（clerical-23.woff2，slot 0）"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "gui-vessel",
  "title": "簋",
  "pinyin": "guǐ",
  "shortGloss": "古代盛装煮熟谷物的圆形食器，也用于礼仪。",
  "summary": "早期簋的形体与皀、𣪘等古字相关；小篆加竹、皿表器具。青铜簋多见圆腹、圈足，部分器物下有方座。",
  "meanings": [
    {
      "id": "definition",
      "label": "释义",
      "gloss": "古代盛装煮熟谷物的圆形食器，也用于礼仪。",
      "sourceId": "form-and-meaning",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "凡有祭祀，供备簠与簋等盛放谷物的器皿。",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "凡祭祀，共簠簋",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "簋",
    "guǐ"
  ],
  "parts": [
    "簋"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0224",
    "oracle-0224",
    "西周 · 兄丰簋 · 集成3630 · 由已核验字体轮廓导出",
    "bronze-32_E0E6",
    "說文‧竹部 · 由已核验字体轮廓导出",
    "seal-27_7C0B",
    "東漢 · 孔宙碑 · 由已核验字体轮廓导出",
    "clerical-92_E0D8"
  ],
  "witnesses": [
    "gui-vessel-oracle",
    "gui-vessel-bronze",
    "gui-vessel-seal",
    "gui-vessel-clerical"
  ],
  "frames": [
    {
      "id": "glyph-gui-vessel-oracle",
      "title": "甲骨文里的「簋」",
      "phase": "构形",
      "description": "早期档案归字摹本中可看到器皿状主体和旁边的线条。",
      "visual": "character",
      "glyph": "gui-vessel-oracle",
      "evidence": "档案归字摹本 · JGW 0224",
      "sourceIds": [
        "form-and-meaning",
        "witness-0"
      ],
      "shapeMarks": {
        "glyph": "gui-vessel-oracle",
        "ratio": 0.5853658536585366,
        "boxes": [
          {
            "label": "左侧食器状形",
            "x": 14,
            "y": 20,
            "w": 42,
            "h": 63
          },
          {
            "label": "右侧附加形",
            "x": 52,
            "y": 12,
            "w": 36,
            "h": 83
          }
        ]
      }
    },
    {
      "id": "glyph-gui-vessel-bronze",
      "title": "金文里的「簋」",
      "phase": "字形",
      "description": "西周金文实例可见传统皀、𣪘一类器形。",
      "visual": "character",
      "glyph": "gui-vessel-bronze",
      "evidence": "西周 · 兄丰簋 · 集成3630 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-1"
      ],
      "compareWith": "gui-vessel-oracle",
      "compareCaption": "甲骨文与金文字形实例对照"
    },
    {
      "id": "glyph-gui-vessel-seal",
      "title": "小篆里的「簋」",
      "phase": "字形",
      "description": "小篆增加竹、皿等表食器的构件。",
      "visual": "character",
      "glyph": "gui-vessel-seal",
      "evidence": "說文‧竹部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-2"
      ],
      "compareWith": "gui-vessel-bronze",
      "compareCaption": "金文与小篆字形实例对照"
    },
    {
      "id": "glyph-gui-vessel-clerical",
      "title": "隶书里的「簋」",
      "phase": "字形",
      "description": "东汉碑刻簋字使用隶书写法。",
      "visual": "character",
      "glyph": "gui-vessel-clerical",
      "evidence": "東漢 · 孔宙碑 · 由已核验字体轮廓导出",
      "sourceIds": [
        "form-and-meaning",
        "witness-3"
      ],
      "compareWith": "gui-vessel-seal",
      "compareCaption": "小篆与隶书字形实例对照"
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「簋」",
      "phase": "字义",
      "description": "凡有祭祀，供备簠与簋等盛放谷物的器皿。",
      "display": "凡祭祀，共簠簋",
      "visual": "text",
      "highlightChar": "簋",
      "evidence": "《周礼·舍人》",
      "citations": [
        {
          "label": "《周礼·舍人》",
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
      "text": "凡祭祀，共簠簋",
      "citation": "《周礼·舍人》",
      "sourceId": "ancient-example",
      "frame": 4,
      "highlight": "凡祭祀，共簠簋"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "form-and-meaning",
      "label": "香港中文大学《汉语多功能字库》· 簋",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%B0%8B",
      "note": "古文字形义解说。"
    },
    {
      "id": "ancient-example",
      "label": "《周礼·舍人》",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%B0%8B",
      "note": "字库所录文例及其来源。"
    },
    {
      "id": "witness-0",
      "label": "档案归字摹本 · JGW 0224",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0224.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「簋」，编号 0224；原始 SVG 未改动"
    },
    {
      "id": "witness-1",
      "label": "西周 · 兄丰簋 · 集成3630 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B0%8B/jinwen",
      "note": "汉典字形资料 · 西周 · 兄丰簋 · 集成3630 · 字形 32_E0E6；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-17.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-2",
      "label": "說文‧竹部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B0%8B/xiaozhuan",
      "note": "汉典字形资料 · 說文‧竹部 · 字形 27_7C0B；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-11.woff2，slot 0），非原始图档"
    },
    {
      "id": "witness-3",
      "label": "東漢 · 孔宙碑 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E7%B0%8B/lishu",
      "note": "汉典字形资料 · 東漢 · 孔宙碑 · 字形 92_E0D8；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-25.woff2，slot 0），非原始图档"
    }
  ]
}
);

window.ANCIENT_ENTRIES.push(
{
  "id": "gathering-birds",
  "title": "集",
  "pinyin": "jí",
  "shortGloss": "聚集、集合，古书中也指鸟群在树上栖息。",
  "summary": "《说文》以雧的群鸟聚于木上解释集合，并列集为省体。部分甲骨归字形为鸟在树上，因文辞残缺，其确切释读仍有讨论。",
  "meanings": [
    {
      "id": "definition",
      "label": "古义和今义",
      "gloss": "聚集、集合，古书中也指鸟群在树上栖息。",
      "sourceId": "cuhk-gathering-birds",
      "frame": 0
    },
    {
      "id": "usage-ancient-example",
      "label": "文例",
      "gloss": "黄鸟飞翔后聚集在灌木上。",
      "sourceId": "cuhk-gathering-birds",
      "frame": 4,
      "highlight": "黃鳥于飛，集於灌木",
      "examples": [
        "ancient-example"
      ]
    }
  ],
  "aliases": [
    "集",
    "ji"
  ],
  "parts": [
    "隹",
    "木"
  ],
  "periods": [
    "甲骨文",
    "金文",
    "小篆",
    "隶书"
  ],
  "materialIds": [
    "档案归字摹本 · JGW 0295",
    "商代晚期 · 小集母乙觶 · 集成6450 · 由已核验字体轮廓导出",
    "說文‧雥部 · 由已核验字体轮廓导出",
    "西漢 · 居延簡甲630 · 由已核验字体轮廓导出",
    "《诗经·周南·葛覃》"
  ],
  "witnesses": [
    "gathering-birds-oracle",
    "gathering-birds-bronze",
    "gathering-birds-seal",
    "gathering-birds-clerical"
  ],
  "frames": [
    {
      "id": "glyph-gathering-birds-oracle",
      "title": "甲骨文里的「集」",
      "phase": "构形",
      "description": "《说文》以雧的群鸟聚于木上解释集合，并列集为省体。部分甲骨归字形为鸟在树上，因文辞残缺，其确切释读仍有讨论。",
      "glyph": "gathering-birds-oracle",
      "visual": "character",
      "shapeMarks": {
        "glyph": "gathering-birds-oracle",
        "ratio": 0.6111111111111112,
        "boxes": [
          {
            "label": "归字形中的鸟木组合",
            "x": 9,
            "y": 8,
            "w": 82,
            "h": 83
          }
        ]
      },
      "evidence": "档案归字摹本 · JGW 0295",
      "sourceIds": [
        "cuhk-gathering-birds",
        "artifact-gathering-birds-oracle"
      ]
    },
    {
      "id": "glyph-gathering-birds-bronze",
      "title": "金文里的「集」",
      "phase": "字形",
      "description": "观察商代晚期 · 小集母乙觶 · 集成6450的字形，与甲骨字形实例对照。",
      "glyph": "gathering-birds-bronze",
      "visual": "character",
      "compareWith": "gathering-birds-oracle",
      "compareCaption": "甲骨文与金文字形实例对照",
      "evidence": "商代晚期 · 小集母乙觶 · 集成6450 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-gathering-birds",
        "artifact-gathering-birds-bronze"
      ]
    },
    {
      "id": "glyph-gathering-birds-seal",
      "title": "小篆里的「集」",
      "phase": "字形",
      "description": "《说文》所收小篆写法和前一书体并列，可以观察构件的排列。",
      "glyph": "gathering-birds-seal",
      "visual": "character",
      "compareWith": "gathering-birds-bronze",
      "compareCaption": "金文与小篆字形实例对照",
      "evidence": "說文‧雥部 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-gathering-birds",
        "artifact-gathering-birds-seal"
      ]
    },
    {
      "id": "glyph-gathering-birds-clerical",
      "title": "隶书里的「集」",
      "phase": "字形",
      "description": "观察隶书写法的笔画与布局，与小篆字形实例对照。",
      "glyph": "gathering-birds-clerical",
      "visual": "character",
      "compareWith": "gathering-birds-seal",
      "compareCaption": "小篆与隶书字形实例对照",
      "evidence": "西漢 · 居延簡甲630 · 由已核验字体轮廓导出",
      "sourceIds": [
        "cuhk-gathering-birds",
        "artifact-gathering-birds-clerical"
      ]
    },
    {
      "id": "example-ancient-example",
      "title": "文例里的「集」",
      "phase": "字义",
      "description": "黄鸟飞翔后聚集在灌木上。",
      "display": "黃鳥于飛，集於灌木",
      "visual": "text",
      "highlightChar": "集",
      "evidence": "《诗经·周南·葛覃》",
      "citations": [
        {
          "label": "《诗经·周南·葛覃》",
          "sourceId": "cuhk-gathering-birds"
        }
      ],
      "sourceIds": [
        "cuhk-gathering-birds"
      ]
    }
  ],
  "examples": [
    {
      "id": "ancient-example",
      "text": "黃鳥于飛，集於灌木",
      "citation": "《诗经·周南·葛覃》",
      "sourceId": "cuhk-gathering-birds",
      "frame": 4,
      "highlight": "黃鳥于飛，集於灌木"
    }
  ],
  "relations": [],
  "sources": [
    {
      "id": "cuhk-gathering-birds",
      "label": "香港中文大学《汉语多功能字库》· 集",
      "url": "https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%9B%86",
      "note": "形义解说及文例释读。"
    },
    {
      "id": "artifact-gathering-birds-oracle",
      "label": "档案归字摹本 · JGW 0295",
      "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0295.svg",
      "note": "Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「集」，编号 0295；原始 SVG 未改动"
    },
    {
      "id": "artifact-gathering-birds-bronze",
      "label": "商代晚期 · 小集母乙觶 · 集成6450 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9B%86/jinwen",
      "note": "档案材料 · 商代晚期 · 小集母乙觶 · 集成6450 · 字形 31_F66E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，bronze-4.woff2，slot 0）"
    },
    {
      "id": "artifact-gathering-birds-seal",
      "label": "說文‧雥部 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9B%86/xiaozhuan",
      "note": "档案材料 · 說文‧雥部 · 字形 27_F122；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，seal-2.woff2，slot 0）"
    },
    {
      "id": "artifact-gathering-birds-clerical",
      "label": "西漢 · 居延簡甲630 · 由已核验字体轮廓导出",
      "url": "https://www.zdic.net/hans/%E9%9B%86/lishu",
      "note": "档案材料 · 西漢 · 居延簡甲630 · 字形 91_F51E；由已核验字体轮廓导出（識印固定版本 ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9，clerical-5.woff2，slot 0）"
    }
  ]
}
);
