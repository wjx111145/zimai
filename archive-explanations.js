'use strict';

window.ZimaiArchiveExplanations = (() => {
  const cuhk = 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=';
  const paper = 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/';
  const illustration = 'archive/illustrations/explanations/';
  const scenes = {};
  for (const [character, gloss, label, witness] of [
    ['田', '农田', '俯看田地，庄稼随风起伏，田间小路纵横相交', '0979'],
    ['門', '门', '两扇木门从中间向两侧打开', '0849'],
    ['弓', '射箭用的弓', '木弓微微弯曲，弓弦振动', '0934'],
    ['又', '右手', '一只右手从侧面伸来，手指逐渐舒展', '0196'],
    ['犬', '狗', '一只卷尾的狗从侧面跑过，停下抬头摇尾', '0720'],
    ['止', '脚掌', '赤脚踏在泥地上，留下脚掌和脚趾的印迹', '0097'],
    ['鹿', '鹿', '长着分叉鹿角的鹿抬腿前行', '0710'],
    ['象', '大象', '大象侧身行走，长鼻向前卷起', '0701'],
    ['龜', '龟', '龟从水边爬出，慢慢伸出头', '0962']
  ]) {
    scenes[`u${character.codePointAt(0).toString(16)}`] = {
      kind: 'meaning', gloss, label, source: cuhk + encodeURIComponent(character),
      image: `archive/illustrations/jgw-1203/${witness}.svg`, witness: `oracle-${witness}`,
      glyphLabel: `甲骨文摹本 · JGW ${witness}`, glyphUrl: `${paper}${witness}.svg`
    };
  }
  scenes.u518a = {
    kind: 'meaning', gloss: '编联成册的竹简', label: '两道编绳依次穿过并排的竹简',
    source: cuhk + encodeURIComponent('冊'), image: `${illustration}ce-oracle.svg`, witness: 'oracle-41_EB5E',
    glyphLabel: '甲骨文摹本 · 《甲骨文合集》20338', glyphUrl: 'https://www.zdic.net/hans/%F0%A0%95%8B/jiaguwen'
  };
  scenes.u3695 = {
    kind: 'structure', gloss: '大。', reading: 'bì · fú', image: `${illustration}fu-seal.svg`, witness: 'seal-27_E8BB',
    source: 'https://www.shuowen.org/view/6578', readingSource: 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=81970',
    glyphLabel: '小篆摹本 · 《说文》大部', glyphUrl: 'https://www.zdic.net/hans/%E3%9A%95/xiaozhuan',
    parts: [['大', '形符，关联“大”义', `${illustration}fu-da.svg`], ['弗', '声符，《说文》称“弗声”', `${illustration}fu-fu.svg`]]
  };
  return scenes;
})();
