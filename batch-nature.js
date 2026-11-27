window.ANCIENT_BATCH.push(
  {
    id: 'sun',
    witnesses: ['sun-oracle', 'sun-seal'],
    title: '日',
    pinyin: 'rì',
    shortGloss: '太阳。也指白昼或一天。',
    shape: '早期字形以外框表示日轮，框里常有一个点。甲骨上的外框有圆有方。',
    shapeMarks: { glyph: 'sun-oracle', ratio: 1.0585, boxes: [
      { label: '日轮上缘', x: 1, y: 1, w: 96, h: 34 },
      { label: '框内一点', x: 30, y: 43, w: 47, h: 29 }
    ] },
    aliases: ['ri', 'rì', '太阳', '白昼', '日蚀', '日食'],
    parts: ['日'],
    relations: [{ label: '𡆠', type: '字书所记异体', note: '《说文解字》收为「日」的古文。' }],
    meanings: [
      { id: 'sun', type: 'original', label: '本义', gloss: '太阳。', frame: 0, examples: ['ancient-example'] },
      { id: 'daylight', type: 'usage', label: '白昼', gloss: '与「夕」相对，指白天。', examples: ['heji-33871'] },
      { id: 'day-unit', type: 'usage', label: '纪时用法', gloss: '以一天为单位计时。', examples: ['heji-12314'] }
    ],
    examples: [
      { id: 'ancient-example', text: '日有食', description: '「日」指太阳，「食」读作「蚀」，「日有食」即发生日食。',
        citation: '《甲骨文合集》11480', title: '卜辞记下的日食', sourceId: 'form-and-meaning' },
      { id: 'heji-33871', text: '今日雨，夕雨', description: '这条卜辞将白天和夜晚分开记述。',
        citation: '《甲骨文合集》33871', title: '和「夕」相对的「日」', sourceId: 'form-and-meaning' },
      { id: 'heji-12314', text: '自今五日雨', description: '「五日」以一天为单位，合计五天。',
        citation: '《甲骨文合集》12314', title: '「五日」按天计时', sourceId: 'form-and-meaning' }
    ]
  },
  {
    id: 'moon',
    witnesses: ['moon-oracle', 'moon-seal'],
    title: '月',
    pinyin: 'yuè',
    shortGloss: '月亮。也指历法中的月份。',
    shape: '甲骨文和金文把月亮画成弯曲的轮廓，内侧有的加点。这个字也用来记月份。',
    shapeMarks: { glyph: 'moon-oracle', ratio: 0.3918, boxes: [
      { label: '弯曲的月轮', x: 0, y: 27, w: 48, h: 56 }
    ] },
    aliases: ['yue', 'yuè', '月亮', '月食', '月蚀', '月份', '月牙'],
    parts: ['月'],
    example: { text: '之夕，月㞢食', description: '「之夕」指当天夜晚，「㞢」是「有」。「月㞢食」记的是月食。', citation: '《甲骨文合集》11483正', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/ancient.php?start=470' }
  },
  {
    id: 'mountain',
    witnesses: ['mountain-oracle', 'mountain-seal'],
    title: '山',
    pinyin: 'shān',
    shortGloss: '山峰、山岭。',
    shape: '甲骨文画出几座相连的山峰，底部多较平。金文中的两侧山峰有时已不那么明显。',
    shapeMarks: { glyph: 'mountain-oracle', ratio: 1.0837, boxes: [
      { label: '中间的山峰', x: 23, y: 17, w: 47, h: 56 },
      { label: '相连的山脚', x: 2, y: 80, w: 96, h: 18 }
    ] },
    aliases: ['shan', 'shān', '山峰', '山岭', '山嶽', '山岳', '陟山'],
    parts: ['山'],
    example: { text: '王陟山', description: '「陟山」指登上山冈。', citation: '《甲骨文合集》20271', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%B1%B1' }
  },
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
  },
  {
    id: 'rain',
    witnesses: ['rain-oracle', 'rain-seal'],
    title: '雨',
    pinyin: 'yǔ · yù',
    shortGloss: '雨水。作动词时指下雨。',
    shape: '不少甲骨字例在上面画一条横线表示天空，下方用短笔画下落的雨滴。',
    shapeMarks: { glyph: 'rain-oracle', ratio: 0.7780, boxes: [
      { label: '天空横线', x: 10, y: 0, w: 87, h: 12 },
      { label: '下落的雨滴', x: 1, y: 50, w: 98, h: 49 }
    ] },
    aliases: ['yu', 'yǔ', 'yù', '雨滴', '雨水', '下雨', '今日雨'],
    parts: ['雨'],
    example: { text: '今日雨', description: '「雨」在「今日雨」里作动词，意思是今天下雨。', citation: '《甲骨文合集》9757', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%9B%A8' }
  },
  {
    id: 'tree',
    witnesses: ['tree-oracle', 'tree-seal'],
    title: '木',
    pinyin: 'mù',
    shortGloss: '树木。也指木材。',
    shape: '甲骨文和金文画出一棵树，中间是树干，枝条向上生长，树根在下方分开。',
    shapeMarks: { glyph: 'tree-oracle', ratio: 1, boxes: [
      { label: '向上的枝条', x: 36, y: 10, w: 26, h: 37 },
      { label: '分开的树根', x: 37, y: 67, w: 26, h: 26 }
    ] },
    aliases: ['mu', 'mù', '树', '樹', '树木', '树根', '木材', '种树', '埶木'],
    parts: ['木'],
    example: { text: '埶木', description: '「埶」指栽种，「木」指树。「埶木」就是种树。', citation: '《甲骨文合集》5749', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E6%9C%A8' }
  },
  {
    id: 'grain',
    witnesses: ['grain-oracle', 'grain-seal'],
    title: '禾',
    pinyin: 'hé',
    shortGloss: '谷子，也可泛指谷物。',
    shape: '甲骨文画出整株禾，上方可见下垂的穗和叶，下方是茎和根。金文和小篆大体延续这个结构。',
    shapeMarks: { glyph: 'grain-oracle', ratio: 0.5315, boxes: [
      { label: '下垂的禾穗', x: 0, y: 0, w: 52, h: 46 },
      { label: '下部的根', x: 35, y: 71, w: 55, h: 29 }
    ] },
    aliases: ['he', 'hé', '谷物', '谷子', '穀物', '禾穗', '粟', '受禾'],
    parts: ['禾'],
    example: { text: '今岁受禾', description: '「今岁」是今年，「受禾」指获得谷物收成。', citation: '《甲骨文合集》28232', url: 'https://wxs.swu.edu.cn/info/1024/1413.htm' }
  }
);
