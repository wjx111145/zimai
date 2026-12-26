'use strict';

window.ANCIENT_BATCH.push(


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
    id: 'shell', title: '贝', lookup: '貝', pinyin: 'bèi', shortGloss: '海贝。古人也用贝壳作货币和赏赐物。',
    witnesses: ['shell-oracle', 'shell-seal'],
    shape: '甲骨文用贝壳的轮廓表现「貝」，里面的线条标出壳口。有些西周写法在字形下方添了两笔。',
    shapeMarks: { glyph: 'shell-oracle', ratio: 0.6586, boxes: [
      { label: '贝壳外廓', x: 0, y: 0, w: 100, h: 100 }
    ] },
    aliases: ['貝', '贝壳', '海贝', '贝币', '货币', '何尊'], parts: ['貝', '贝'],
    example: { text: '易貝卅朋', citation: '何尊器内底铭文', description: '「易」读作「赐」，「卅」是三十，「朋」是计量贝币的单位。', url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E8%B2%9D' }
  }
);
