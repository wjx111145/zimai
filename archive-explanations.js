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
  // The visual subjects are explanatory illustrations, not reconstructions of
  // historical writing. The cited JGW vector is displayed without modification.
  for (const [character, gloss, label, witness, note, noMorph = false] of [
    ['車', '车辆', '古车沿地面缓缓前行，两轮随轴转动', '1000',
      '据香港中文大学《汉语多功能字库》，甲金文字形象车，写法多变。动画展示车的意象，并非这一摹本的实际造字过程。'],
    ['竹', '竹子', '两簇青竹在微风里摇曳，竹叶轻轻下垂', '0336',
      '《说文》释竹为冬生之草。部分甲骨字形究竟释为「竹」还是「冄」，学界尚有分歧。下列摹本按 JGW 数据集归字并列，仅作字义示意，不演示造字过程。', true],
    ['米', '去壳的谷粒', '去壳谷粒从上方散落，聚在浅陶器中', '0545',
      '《说文》释米为粟实。古文字的小点可理解为谷粒，中间一画的解释有不同意见。本动画只展示谷粒，不推定中间一画的所指。'],
    ['自', '鼻子', '正面的鼻梁与鼻翼轻微起伏，淡淡气息流动', '0266',
      '《说文》释为鼻，古文字形义解说亦认作鼻子的象形。动画仅示鼻的意象，不重现古人如何造字。'],
    ['林', '树木丛生的树林', '两棵相邻的树在微风里舒展枝叶，树冠轻摆', '0458',
      '《说文》从二木解林，字库释为树木丛生。并列树木只是构形意象的示意。'],
    ['矢', '箭矢', '箭杆、箭头与箭羽清晰可见，箭矢向前飞行', '0402',
      '《说文》释为弓弩所用的矢；古文字解说可辨箭头、箭羽等形态。动画不是制作或复原古代兵器的记录。'],
    ['立', '站立', '人站稳在地面上，两臂徐徐舒展', '0767',
      '《说文》以人在地上解释「立」的构形；字库亦释为站立。动画仅作构形意象示意。'],
    ['石', '石头', '山野中的岩石被斜光照亮，显出纹理和棱角', '0684',
      '《说文》释为山石；关于早期字形，香港中文大学字库另有石磬形的解释。下列摹本按 JGW 数据集归字并列，仅作字义示意，不演示造字过程。', true]
  ]) {
    scenes[`u${character.codePointAt(0).toString(16)}`] = {
      kind: 'meaning', gloss, label, source: cuhk + encodeURIComponent(character),
      phase: noMorph ? '字义示意' : '本义', note, noMorph,
      sourceLabel: '香港中文大学《汉语多功能字库》',
      image: `archive/illustrations/jgw-1203/${witness}.svg`, witness: `oracle-${witness}`,
      glyphLabel: `${noMorph ? '档案归字摹本' : '甲骨文摹本'} · JGW ${witness}`,
      glyphUrl: `${paper}${witness}.svg`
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
