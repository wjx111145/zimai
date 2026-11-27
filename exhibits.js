'use strict';

window.ANCIENT_EXHIBITS = [
  {
    id: 'mo', title: '「莫」的历代字形',
    stages: [{ glyph: 'moOracle' }, { glyph: 'moBronze' }, { glyph: 'moSeal' }, { glyph: 'moClerical' }],
    artifact: {
      image: 'assets/oracle-fragment.webp', label: '商代刻辞甲骨残片',
      source: '大都会艺术博物馆藏，23.23.5',
      url: 'https://www.metmuseum.org/art/collection/search/42037'
    },
    quiz: {
      prompt: '选择「莫」的本义', action: '猜本义', correct: 1,
      choices: ['没有人', '太阳将落', '树木茂盛'],
      explanation: '古字形把「日」放在草木间，像日落时的样子。'
    }
  },
  {
    id: 'water', title: '从水流到「水」',
    stages: [
      { visual: 'flow', label: '构形示意', caption: '中间是水流，两旁是水滴' },
      { glyph: 'waterOracle' }, { glyph: 'waterBronze' }, { glyph: 'waterSeal' }
    ],
    artifact: {
      image: 'assets/water-artifact.webp', layout: 'landscape', label: '商末至西周初青铜盉',
      source: '大都会艺术博物馆藏，46.55.1a,b',
      url: 'https://www.metmuseum.org/art/collection/search/61231'
    }
  },
  {
    id: 'qi', title: '「其」与「箕」的字形对照',
    stages: [
      { glyph: 'qiOracle' }, { glyph: 'qiBronze' }, { glyph: 'qiSeal' },
      { glyph: 'qiSeal', partner: 'jiSeal', label: '其／箕', caption: '对照「箕」上部的竹字头' }
    ],
    artifact: {
      image: 'assets/qi-artifact.webp', layout: 'portrait', label: '西周青铜簋铭文',
      source: '大都会艺术博物馆藏，1988.20.3a, b',
      url: 'https://www.metmuseum.org/art/collection/search/44514'
    }
  },
  {
    id: 'horse', title: '古字里的马',
    stages: [{ glyph: 'horse-oracle' }, { glyph: 'horse-seal' }],
    artifact: {
      image: 'assets/horse-artifact.webp', layout: 'portrait', label: '唐三彩陶马',
      source: '大都会艺术博物馆藏，1991.253.12',
      url: 'https://www.metmuseum.org/art/collection/search/42189'
    }
  },
  {
    id: 'cauldron', title: '古字里的鼎',
    stages: [{ glyph: 'cauldron-oracle' }, { glyph: 'cauldron-seal' }],
    artifact: {
      image: 'assets/cauldron-artifact.webp', layout: 'landscape', label: '商代青铜鼎',
      source: '大都会艺术博物馆藏，2001.210',
      url: 'https://www.metmuseum.org/art/collection/search/60514'
    }
  }
];
