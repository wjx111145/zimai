'use strict';

window.AncientMeaningCatalog = (() => {
  const scenes = new Map();
  const requests = new Map();

  function group(bundle, rows) {
    for (const [id, glyph, gloss, label, phase = '本义', sourceId] of rows) {
      scenes.set(id, { bundle, glyph, gloss, label, phase, sourceId });
    }
  }

  group('meaning-scenes-nature.js', [
    ['sun', 'sun-oracle', '太阳', '太阳升起，光线渐长'],
    ['moon', 'moon-oracle', '月亮', '弯月在夜空中缓缓移动'],
    ['mountain', 'mountain-oracle', '山峰、山岭', '几座山峰从流动的薄雾中显露'],
    ['river', 'river-oracle', '河流', '河水沿河道流动'],
    ['fire', 'fire-oracle', '火焰', '火苗向上跳动，火星升散'],
    ['rain', 'rain-oracle', '雨水', '雨滴落下，在地面积水中激起涟漪'],
    ['tree', 'tree-oracle', '树木', '一棵树在风中摆动，地面以下露出树根', '本义', 'cuhk-tree'],
    ['grain', 'grain-oracle', '谷物', '禾秆随风摆动，成熟的穗向下弯垂', '本义', 'cuhk-grain'],
    ['spring', 'spring-oracle', '泉水', '岩隙间涌出的泉水'],
    ['earth', 'earth-oracle', '土堆', '泥土聚成小丘', '构形'],
    ['stone', 'stone-oracle', '石头', '悬挂的石磬轻轻振动', '构形'],
    ['cloud', 'cloud-oracle', '云朵', '云团在山间缓缓流动'],
    ['evening', 'evening-oracle', '傍晚', '日落后弯月渐显'],
    ['snow', 'snow-oracle', '雪花', '雪片从天空飘落'],
    ['water', 'waterOracle', '水', '水滴落入水面，涟漪向外扩展', '本义', 'cuhk-water']
  ]);

  group('meaning-scenes-body.js', [
    ['person', 'person-oracle', '人类的通称', '侧身行走的人', '本义', 'cuhk-person'],
    ['large', 'large-oracle', '成年人', '展开双臂的成人'],
    ['hand', 'hand-bronze', '手掌和手指', '张开五指的手'],
    ['tongue', 'tongue-oracle', '舌头', '口中伸出舌头'],
    ['mouth', 'mouth-oracle', '嘴', '正在张合的嘴'],
    ['eye', 'eye-oracle', '眼睛', '会眨动的眼睛'],
    ['ear', 'ear-oracle', '耳朵', '接收声音的耳朵'],
    ['heart', 'heart-oracle', '心脏', '正在搏动的心脏'],
    ['foot', 'foot-bronze', '脚', '迈步时抬落的脚'],
    ['qi', 'qiOracle', '早期字形像簸箕', '簸扬谷物的簸箕', '构形', 'cuhk-qi'],
    ['ji', 'jiSeal', '簸扬谷物用的竹编器具', '簸扬谷物的簸箕', '本义', 'shuowen-ji'],
    ['dui', null, '《说文解字》释为小土山', '小土山', '字书义', 'shuowen-dui']
  ]);

  group('meaning-scenes-objects.js', [
    ['horse', 'horse-oracle', '马匹', '一匹奔跑的马'],
    ['ox', 'ox-oracle', '牛', '低头吃草的牛', '本义', 'cuhk-ox'],
    ['sheep', 'sheep-oracle', '羊', '跳起来的羊'],
    ['fish', 'fish-oracle', '鱼', '摆尾游动的鱼'],
    ['bird', 'bird-oracle', '鸟', '张翅飞行的鸟'],
    ['shell', 'shell-oracle', '海贝', '潮水中的海贝'],
    ['cauldron', 'cauldron-oracle', '古代煮食的器具', '火上煮食的鼎'],
    ['boat', 'boat-oracle', '船', '划着桨前行的船']
  ]);

  group('meaning-scenes-archive.js', [
    ['jin', 'jin-oracle', '古代伐木用的斧类工具', '古代木工器具的物象示意', '本义', 'form-and-meaning'],
    ['bow', 'bow-oracle', '古代射箭用的弓', '木弓微微弯曲，弓弦振动', '本义', 'form-and-meaning'],
    ["dog", "dog-oracle", "狗", "卷尾的狗跑动后停下", "本义", "cuhk-dog"],
    ["deer", "deer-oracle", "鹿", "长着分叉鹿角的鹿抬腿前行", "本义", "cuhk-deer"],
    ["elephant", "elephant-oracle", "大象", "大象侧身行走，长鼻向前卷起", "本义", "cuhk-elephant"],
    ["turtle", "turtle-oracle", "龟", "龟从水边爬出，慢慢伸出头", "本义", "cuhk-turtle"],
    ['field', 'field-oracle', '田地', '从田野到俯视的田地与田界', '本义', 'cuhk-field'],
    ['gate', 'gate-oracle', '门户', '两扇门扉徐徐开启', '本义', 'cuhk-gate'],
    ['cart', 'cart-oracle', '车辆', '带有车轮、车轴和车厢的木车行进', '本义', 'cuhk-cart'],
    ['stop', 'stop-oracle', '脚掌', '赤脚踏在泥地上，留下脚掌和脚趾的印迹'],
    ['again', 'again-oracle', '右手', '一只右手从侧面伸来，手指逐渐舒展'],
    ['forest', 'forest-oracle', '成片的树木', '两棵树的枝叶随风摆动', '本义', 'cuhk-forest'],
    ['bamboo', 'bamboo-oracle', '竹子', '两枝竹叶迎风摆动', '字义', 'form-and-meaning'],
    ['wheat', 'wheat-oracle', '麦子', '麦穗随风摇曳', '字义', 'form-and-meaning'],
    ['coming', 'coming-oracle', '麦株', '成熟的麦株随风轻摆', '构形', 'form-and-meaning'],
    ['picking', 'picking-oracle', '采摘', '手伸向树枝采摘果实', '本义', 'form-and-meaning'],
    ['holding', 'holding-oracle', '执持', '手握着一束禾秆', '构形', 'form-and-meaning']
  ]);

  function loadScript(path) {
    if (!requests.has(path)) {
      const script = document.createElement('script');
      script.src = path;
      requests.set(path, new Promise((resolve, reject) => {
        script.onload = resolve;
        script.onerror = () => {
          requests.delete(path);
          script.remove();
          reject(new Error(`Unable to load ${path}`));
        };
        document.head.append(script);
      }));
    }
    return requests.get(path);
  }

  async function load(id) {
    await Promise.all([loadScript('meaning-scene-player.js'), loadScript(scenes.get(id).bundle)]);
    const scene = window.ANCIENT_MEANING_SCENES?.[id];
    if (!scene?.draw || !window.AncientMeaningPlayer) throw new Error(`Missing meaning scene: ${id}`);
    return scene;
  }

  return { get: (id) => scenes.get(id), entries: () => scenes.entries(), load };
})();
