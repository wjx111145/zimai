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
    ['stone', 'stone-oracle', '石头', '木架上的石磬受到敲击后振动', '构形'],
    ['cloud', 'cloud-oracle', '云朵', '云团在山间缓缓流动'],
    ['evening', 'evening-oracle', '傍晚', '日落后弯月渐显'],
    ['snow', 'snow-oracle', '雪花', '雪片从天空飘落'],
    ["dawn", "dawn-oracle", "天明、清晨", "日出时分，太阳逐渐升起", "构形", "form-and-meaning"],
    ["stars", "stars-oracle", "星星；点状光亮", "夜空中星点陆续明亮", "构形", "form-and-meaning"],
    ["heaven", "heaven-oracle", "人头；天空", "展开双臂的人，头顶明亮", "构形", "form-and-meaning"],
    ["stream", "stream-oracle", "河流；古时特指黄河", "河道中水流蜿蜒", "构形", "form-and-meaning"],
    ["islet", "islet-oracle", "水中的陆地；行政区域", "河中露出一块陆地，水流从两侧绕过", "构形", "form-and-meaning"],
    ["lasting", "lasting-oracle", "长久、永久", "长河向远处延展", "构形", "form-and-meaning"],
    ["brightness", "brightness-oracle", "光明；明亮；天明", "日月同现，天光逐渐明亮", "构形", "form-and-meaning"],
    ["timebranch", "timebranch-oracle", "十二地支第五位；时日", "星移天转，表现时日的流逝", "字义", "form-and-meaning"],
    ["winter", "winter-oracle", "冬季；古亦表示终结", "绳索两端打结，表现结束", "构形", "form-and-meaning"],
    ["east", "east-oracle", "东方；早期字形或表示囊袋", "装满的布囊两端束紧", "构形", "form-and-meaning"],
    ["south", "south-oracle", "南方；古文字有乐器说", "悬钟被敲响（乐器说）", "构形", "form-and-meaning"],
    ["north", "north-oracle", "北方；古时有相背之义", "两人各向一侧转身，背靠背", "构形", "form-and-meaning"],
    ["summer", "summer-oracle", "夏季；华夏", "人在烈日下仰头（夏字构形说）", "构形", "form-and-meaning"],
    ["shade", "shade-oracle", "阴天、背阴", "云遮太阳，天色转阴，鸟栖落于枝头", "字义", "weather-research"],
    ["sunny", "sunny-oracle", "向阳、明亮；山的南面、水的北面", "阳光照亮山的向阳坡", "构形", "form-and-meaning"],
    ['water', 'waterOracle', '水', '水滴落入水面，涟漪向外扩展', '本义', 'cuhk-water']
  ]);

  group('meaning-scenes-body.js', [
    ["take", "take-oracle", "拿取；取得；选取", "从器皿里拿取一条铜材", "文例示意", "ancient-example"],
    ["prostrate", "prostrate-oracle", "趴伏；俯伏；隐藏", "人伏身贴地，犬也俯卧", "字义", "form-and-meaning"],
    ["command", "command-oracle", "命令；使、让", "开口发令的人与跪坐聆听的人", "字义", "form-and-meaning"],
    ["protect", "protect-oracle", "照顾；保护；保持", "成人把孩子背在身上，用手反托护稳", "字义", "form-and-meaning"],
    ["reverse", "reverse-oracle", "相反；翻转；返回", "手从下方攀上山石突出的一角", "字义", "form-and-meaning"],
    ["receive", "receive-oracle", "接受；承受。古代也表示交付", "交递一册文书，从一手交到另一手", "文例示意", "ancient-example"],
    ["sideBySide", "sideBySide-oracle", "并列；比较；亲近", "两个朝向一致的人并列而行", "字义", "form-and-meaning"],
    ["tiptoe", "tiptoe-oracle", "踮脚而立；企望", "人抬起脚跟，用脚尖站立远望", "字义", "form-and-meaning"],
    ["elderBrother", "elderBrother-oracle", "兄长", "站立的兄长开口说话", "字义", "form-and-meaning"],
    ["youngerBrother", "youngerBrother-oracle", "弟弟；年龄较小的同辈", "木柄上的绳索逐圈缠绕", "构形", "form-and-meaning"],
    ["old", "old-oracle", "年老；老人", "长者拄杖徐行", "字义", "form-and-meaning"],
    ["seeing", "seeing-oracle", "看见；见面", "跪坐的人注视小鸟，突出眼部", "字义", "form-and-meaning"],
    ["speech", "speech-oracle", "说话；言语", "口舌张合并发出声音", "字义", "form-and-meaning"],
    ["brow", "brow-oracle", "眉毛", "眼睛上方的眉毛微微扬起", "字义", "form-and-meaning"],
    ["body", "body-oracle", "身体；自身", "侧身的人以手托住腹部", "字义", "form-and-meaning"],
    ["step", "step-oracle", "步行；脚步", "双足交替迈步", "字义", "form-and-meaning"],
    ["woman", "woman-oracle", "女子；女性", "女子屈膝坐下，双手交叠", "字义", "form-and-meaning"],
    ["child", "child-oracle", "孩子；子女", "幼儿举起双臂", "字义", "form-and-meaning"],
    ["mother", "mother-oracle", "母亲", "母亲怀抱婴儿", "字义", "form-and-meaning"],
    ["father", "father-oracle", "父亲；父辈", "手握长柄工具", "构形", "form-and-meaning"],
    ["friend", "friend-oracle", "朋友；友好", "两位朋友伸手相接，随后突出两个同向手形", "字义", "form-and-meaning"],
    ["rest", "rest-oracle", "休息；停止", "人在树荫下停步休息", "字义", "form-and-meaning"],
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
    ["minister", "minister-oracle", "臣子；君主的臣属。", "人物张大眼睛，观察眼形并转成竖向构形", "构形", "form-and-meaning"],
    ["arrow", "arrow-oracle", "箭矢；也用作誓言之义。", "陈列的古代箭矢缓缓转到竖立的轮廓", "构形", "form-and-meaning"],
    ["ancient-ge", "ancient-ge-oracle", "古代兵器名；后来也用来指战争。", "陈列的古代戈器形，光线掠过横伸的轮廓", "构形", "form-and-meaning"],
    ["spoon", "spoon-oracle", "古代取食的匙；也用来指匕首。", "手持古代饭匙从盛食器舀取谷物", "字义", "form-and-meaning"],
    ["axe", "axe-oracle", "斧头；砍伐或劈木的工具。古代也曾用作兵器。", "木工在木块旁挥斧，劈开木料", "构形", "form-and-meaning"],
    ["fine-silk", "fine-silk-oracle", "细丝；许多与丝线有关的字的部件。", "手将细丝理成一束", "构形", "form-and-meaning"],
    ["silk", "silk-oracle", "蚕吐出的细丝；也泛指纤细的线。", "两束蚕丝被理顺，垂在一起", "构形", "form-and-meaning"],
    ["strength", "strength-oracle", "力气；力量；能力。", "农人踏农具入土，借助身体力量撬动泥土", "构形", "form-and-meaning"],
    ["divination", "divination-oracle", "古时指贞卜；后也指坚守正道。", "卜兆旁陈列鼎器，手检视卜骨裂纹", "构形", "form-and-meaning"],
    ["show", "show-oracle", "显示、使人知晓；早期也是神事相关字。", "祭祀场景中的木制牌位，人物置奉供器", "构形", "form-and-meaning"],

    ["sacrifice","sacrifice-oracle","向神灵、祖先献祭","双手将祭品放到祖先祭台","构形","cuhk-sacrifice"],
    ["separate","separate-oracle","分解、离析；后来也指解除、解释","双手将牛角形部件分开","构形","cuhk-separate"],
    ["beauty","beauty-oracle","美好、好看，也可指美味","人物佩戴羽饰，作为古字构形的一种解释","构形","cuhk-beauty"],
    ["present-offering","present-offering-oracle","向人或神灵呈献礼物","双手捧礼物呈给对方","字义","cuhk-present-offering"],
    ["household","household-oracle","家居、家庭，也指一家人","屋下圈养着猪","构形","cuhk-household"],
    ["beast","beast-oracle","野兽、兽类，古文字也用作狩猎","猎人与身前的猎犬一起入林","构形","cuhk-beast"],
    ["livestock","livestock-oracle","畜养、饲养；读 chù 时指牲畜","圈栏中拴养的马低头吃草","构形","cuhk-livestock"],
    ["drive-horse","drive-horse-oracle","驱赶、驱使；古书中多指策马行进","车夫持缰驱动马前进","构形","cuhk-drive-horse"],
    ["single-bird","single-bird-oracle","一只；单独","手掌托住一只小鸟","构形","cuhk-single-bird"],
    ["single-door", "single-door-oracle", "一扇门；人家、住户。", "屋门开启，露出门后的景物", "字义", "form-and-meaning"],
    ["dipper", "dipper-oracle", "长柄舀器；容量单位；北斗星。", "长柄勺舀起水", "字义", "form-and-meaning"],
    ["wine-jar", "wine-jar-oracle", "古代盛酒器；地支第十位。", "大口酒尊", "字义", "form-and-meaning"],
    ["clay-jar", "clay-jar-oracle", "古代盛水或盛酒的器皿，也可用于敲击。", "有盖的陶罐", "字义", "form-and-meaning"],
    ["work", "work-oracle", "工匠；工作；技艺。", "工匠用工具丈量木材", "字义", "form-and-meaning"],
    ["food-vessel", "food-vessel-oracle", "古代高足盛食器；豆类植物的种子。", "打开高足食器的盖子", "字义", "form-and-meaning"],
    ["wine-vessel", "wine-vessel-oracle", "古代酒器，也指爵位。", "用有流、有鋬、三足的酒器倾酒", "字义", "form-and-meaning"],
    ["cloth", "cloth-oracle", "下垂的佩巾；布巾。", "腰间下垂的佩巾", "字义", "form-and-meaning"],
    ["jade", "jade-oracle", "玉石；珍贵、美好的事物。", "提起用绳穿缀的玉片", "字义", "form-and-meaning"],
    ["broom", "broom-oracle", "扫帚。", "束叶扫帚扫拢碎屑", "字义", "form-and-meaning"],
    ["sparrow","sparrow-oracle","麻雀，也泛指小鸟","树枝上停立的小麻雀","本义","cuhk-sparrow"],
    ["chirping","chirping-oracle","鸟叫；也指发出声响","小鸟张开鸟喙，鸣声向外传开","本义","cuhk-chirping"],
    ["rabbit","rabbit-oracle","兔子","兔子蹲伏后轻轻跃起","本义","cuhk-rabbit"],
    ["tiger","tiger-oracle","老虎","虎身上的条纹与长尾","本义","cuhk-tiger"],
    ["pig","pig-oracle","猪","猪低头行走","本义","cuhk-pig"],
    ["bug","bug-oracle","古义：毒蛇","细长的蛇在地面蜿蜒","本义","cuhk-bug"],
    ["dragon","dragon-oracle","传说中的龙","想象中的龙蜿蜒于云间","本义","cuhk-dragon"],
    ["phoenix","phoenix-oracle","传说中的神鸟","神鸟展开长尾与双翼","本义","cuhk-phoenix"],
    ["chicken","chicken-oracle","鸡","公鸡仰头鸣叫","本义","cuhk-chicken"],
    ["it","it-oracle","古义：蛇","蛇身盘曲，缓缓游动","本义","cuhk-it"],
    ['jin', 'jin-oracle', '古代伐木用的斧类工具', '手持斧类工具砍削木材', '本义', 'form-and-meaning'],
    ['bow', 'bow-oracle', '古代射箭用的弓', '握弓并拉开弓弦', '本义', 'form-and-meaning'],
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
    ['coming', 'coming-oracle', '麦株', '古文字所取麦株的茎、叶和根', '构形', 'form-and-meaning'],
    ['picking', 'picking-oracle', '采摘', '手伸向树枝摘下果实', '本义', 'form-and-meaning'],
    ["vermilion","vermilion-oracle","树桩","露出地面的树桩与树根","本义","form-and-meaning"],
    ["bundle","bundle-oracle","捆缚","绳索收紧袋子的两端","本义","form-and-meaning"],
    ["cypress","cypress-oracle","柏树","常绿柏树的枝叶随风轻摆","字义","form-and-meaning"],
    ["millet","millet-oracle","黍子","散穗下垂的黍子随风摇动","本义","form-and-meaning"],
    ["not-yet","not-yet-oracle","重枝叶","一株枝叶层叠的树","构形","form-and-meaning"],
    ["chu","chu-oracle","丛木","两丛低矮树木与荆棘","本义","form-and-meaning"],
    ["qin","qin-oracle","舂禾","双手持杵舂捣谷物的构形示意","构形","form-and-meaning"],
    ["split-wood","split-wood-oracle","劈柴","斧刃向下劈开木柴","本义","form-and-meaning"],
    ["ruo","ruo-oracle","理发","跪坐人物抬手理顺头发的构形示意","构形","form-and-meaning"],
    ["fishing-net","fishing-net-oracle","捕鱼","双手提起网兜，网中捕得鱼","本义","form-and-meaning"],
    ["discard","discard-oracle","丢弃","手倾倒筐中的破碎旧物","字义","form-and-meaning"],
    ["fodder","fodder-oracle","割草","双手束住草秆并以刈具割取，收成一把草料","本义","form-and-meaning"],
    ["pear-tree","pear-tree-oracle","杜梨","春风中的杜梨树，枝上盛开白花","字书义","form-and-meaning"],
    ["wolfberry","wolfberry-oracle","枸杞","细枝窄叶之间垂着枸杞果","字书义","form-and-meaning"],
    ["jujube","jujube-oracle","枣树","带刺的枝条上挂着圆长枣果，随风轻摆","本义","form-and-meaning"],
    ["parasol-tree","parasol-tree-oracle","桐树","梧桐高大的树冠与宽大掌裂叶随风轻摆","字义","form-and-meaning"],
    ['holding', 'holding-oracle', '执持', '手伸向禾秆，握住并提起', '构形', 'form-and-meaning']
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
