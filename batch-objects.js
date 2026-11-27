'use strict';

window.ANCIENT_BATCH.push(
  {
    id: 'horse', title: '马', lookup: '馬', pinyin: 'mǎ', shortGloss: '马匹。',
    witnesses: ['horse-oracle', 'horse-seal'],
    shape: '甲骨文中可以辨认出马的头、颈上的鬃毛和尾巴。金文还常用几道笔画保留鬃毛的轮廓。',
    shapeMarks: { glyph: 'horse-oracle', ratio: 0.5201, boxes: [
      { label: '马头', x: 0, y: 0, w: 67, h: 17 },
      { label: '鬃毛', x: 57, y: 19, w: 43, h: 31 }
    ] },
    aliases: ['馬', '马匹', '车马', '司马'], parts: ['馬', '马'],
    example: { text: '車馬', citation: '《甲骨文合集》10405正', description: '「車馬」把车辆和马匹并称。', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%A6%AC' }
  },
  {
    id: 'ox', title: '牛', pinyin: 'niú', shortGloss: '牛。早期字形取牛头入字。',
    witnesses: ['ox-oracle', 'ox-seal'],
    shape: '从正面看牛头，最容易辨认的是两只向外弯的角。甲骨文和金文的「牛」用上方弯曲的笔画表现牛角。',
    shapeMarks: { glyph: 'ox-oracle', ratio: 0.4851, boxes: [
      { label: '牛角', x: 0, y: 0, w: 98, h: 49 }
    ] },
    aliases: ['牛角', '牛头', '牜', '牲畜'], parts: ['牛', '牜'],
    example: { text: '易牛三', citation: '友簋器内底铭文', description: '「易」读作「赐」，「易牛三」指赏赐三头牛。', url: 'https://digitalarchive.npm.gov.tw/Collection/Detail/1401?dep=U' }
  },
  {
    id: 'sheep', title: '羊', pinyin: 'yáng', shortGloss: '羊。古文字中有借作「祥」的用法。',
    witnesses: ['sheep-oracle', 'sheep-seal'],
    shape: '早期的「羊」画的是带角的羊头。看上方对称的两笔，可以辨认形体里特意画出的羊角。',
    shapeMarks: { glyph: 'sheep-oracle', ratio: 0.6908, boxes: [
      { label: '羊角', x: 0, y: 0, w: 100, h: 47 }
    ] },
    aliases: ['羊角'], parts: ['羊'],
    meanings: [
      { id: 'animal', type: 'original', label: '本义', gloss: '指羊这种动物。', frame: 0, examples: ['heji-738'] },
      { id: 'auspicious', type: 'loan', label: '通读「祥」', gloss: '表示吉祥。「不羊」读作「不祥」。',
        examples: ['ancient-example'], searchMatch: { terms: ['祥', '吉祥', '不祥'], label: '铭文中通读作「祥」' } }
    ],
    examples: [
      { id: 'ancient-example', text: '不羊莫大焉', citation: '中山王方壶铭文', title: '中山王方壶上的「不羊」',
        description: '「不羊」读作「不祥」，「不羊莫大焉」意为没有比这更不祥的事。',
        url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%BE%8A' },
      { id: 'heji-738', text: '三羊、二豖、三犬', citation: '《甲骨文合集》738正', title: '卜辞中的「三羊」',
        description: '卜辞列出用作燎祭的三只羊、两头猪和三条狗。「三羊」指三只羊。',
        url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%BE%8A' }
    ]
  },
  {
    id: 'fish', title: '鱼', lookup: '魚', pinyin: 'yú', shortGloss: '鱼类。古文字中也有用作捕捞的例子。',
    witnesses: ['fish-oracle', 'fish-bronze'],
    shape: '甲骨文和金文的「魚」容易看出鱼头、鱼身和尾巴。春秋战国以后，有的写法把鱼尾写得接近「火」的四散形。',
    shapeMarks: { glyph: 'fish-oracle', ratio: 0.6164, boxes: [
      { label: '鱼身', x: 0, y: 19, w: 100, h: 48 },
      { label: '鱼尾', x: 23, y: 68, w: 70, h: 32 }
    ] },
    aliases: ['魚', '捕鱼', '漁', '渔', '鱼尾'], parts: ['魚', '鱼'],
    example: { text: '不其网魚', citation: '《甲骨文合集》16203', description: '「网魚」指用网捕鱼，「魚」指捕捞的对象。', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%AD%9A' }
  },
  {
    id: 'bird', title: '鸟', lookup: '鳥', pinyin: 'niǎo', shortGloss: '鸟类。早期字形呈现鸟的侧面。',
    witnesses: ['bird-oracle', 'bird-seal'],
    shape: '早期「鳥」取鸟的侧面，从一些字例里能辨认出喙和尾巴。形体里靠下的爪后来可以写成四点。',
    shapeMarks: { glyph: 'bird-oracle', ratio: 0.4667, boxes: [
      { label: '鸟头与喙', x: 4, y: 0, w: 96, h: 26 }
    ] },
    aliases: ['鳥', '飞禽', '雏鸟', '隹'], parts: ['鳥', '鸟'],
    example: { text: '乎取生芻鳥', citation: '《甲骨文合集》116正', description: '「乎」读作「呼」。港中大字库把「生芻鳥」释为活的雏鸟。', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E7%94%9F&sub=1' }
  },
  {
    id: 'shell', title: '贝', lookup: '貝', pinyin: 'bèi', shortGloss: '海贝。古人也用贝壳作货币和赏赐物。',
    witnesses: ['shell-oracle', 'shell-seal'],
    shape: '甲骨文用贝壳的轮廓表现「貝」，里面的线条标出壳口。有些西周写法在字形下方添了两笔。',
    shapeMarks: { glyph: 'shell-oracle', ratio: 0.6586, boxes: [
      { label: '贝壳外廓', x: 0, y: 0, w: 100, h: 100 }
    ] },
    aliases: ['貝', '贝壳', '海贝', '贝币', '货币', '何尊'], parts: ['貝', '贝'],
    example: { text: '易貝卅朋', citation: '何尊器内底铭文', description: '「易」读作「赐」，「卅」是三十，「朋」是计量贝币的单位。', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B2%9D' }
  },
  {
    id: 'cauldron', title: '鼎', pinyin: 'dǐng', shortGloss: '古代煮食或盛放食物的器具。',
    witnesses: ['cauldron-oracle', 'cauldron-seal'],
    shape: '早期「鼎」用器身、耳和足表现鼎的外形。古代的鼎有多种式样，字例里的轮廓也随之有别。',
    shapeMarks: { glyph: 'cauldron-oracle', ratio: 0.7736, boxes: [
      { label: '鼎耳', x: 14, y: 0, w: 72, h: 25 },
      { label: '鼎足', x: 0, y: 59, w: 100, h: 41 }
    ] },
    aliases: ['青铜鼎', '三足', '圆鼎', '礼器', '貞', '贞'], parts: ['鼎'],
    example: { text: '新異鼎', citation: '《甲骨文合集》31000，刘兴隆释读', description: '按刘兴隆的释读，「新異鼎」是新铸而出色的鼎。', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/oraclePiece.php?piece=%E9%BC%8E' }
  },
  {
    id: 'boat', title: '舟', pinyin: 'zhōu', shortGloss: '船。早期字形取自木船。',
    witnesses: ['boat-oracle', 'boat-seal'],
    shape: '早期「舟」画出木船的长形外廓。有些字里的「舟」旁，后来因为形近而和「月」旁混写。',
    shapeMarks: { glyph: 'boat-oracle', ratio: 0.3918, boxes: [
      { label: '船体轮廓', x: 0, y: 0, w: 100, h: 100 }
    ] },
    aliases: ['木船', '船舶', '乘舟', '舟船', '鄂君啟舟節', '鄂君启舟节'], parts: ['舟'],
    example: { text: '汎彼柏舟，亦汎其流', citation: '《诗经·邶风·柏舟》首章', description: '「柏舟」是柏木做的船。开头两句写船随水漂流。', url: 'https://zh.wikisource.org/zh-hant/詩經/柏舟_(邶風)' }
  }
);
