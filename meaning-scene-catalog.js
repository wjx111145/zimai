'use strict';

window.AncientMeaningCatalog = (() => {
  const scenes = new Map();
  const requests = new Map();

  function group(bundle, rows) {
    for (const [id, glyph, gloss, label, phase = '本义', sourceId] of rows) {
      scenes.set(id, { bundle, glyph, gloss, label, phase, sourceId });
    }
  }

  group('meaning-scenes-objects.js', [
    ["cloud-vapour", "cloud-vapour-oracle", "云气；气息，空气。", "云雾从山涧升起，呈舒展的云气", "本义", "form-and-meaning"],
    ["cinnabar-mine", "cinnabar-mine-oracle", "朱砂；朱红色。", "岩层中露出朱砂矿石，采出后盛在器内", "字书义", "form-and-meaning"],
    ["spindle-turn", "spindle-turn-oracle", "专一，独占；专门。古形有转动纺轮之说。", "手转纺锤，细丝逐渐绕紧", "构形示意", "form-and-meaning"],
    ["wide-hall", "wide-hall-oracle", "宽广；广大；早期指大屋。", "宽敞厅堂的屋盖下露出连续柱列和开阔地面", "构形", "form-and-meaning"],
    ["basin-profile", "basin-profile-oracle", "凡是；总括；平常。早期形体有侧立盥盘一说。", "浅盘从平放转为侧立，露出盘缘和圈足", "构形示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-objects.js', [
    ["charcoal-brazier", "charcoal-brazier-oracle", "古指火炉、饭器；今多用作姓。", "有透气孔的古炉中炭火泛红，热气上升", "构形示意", "form-and-meaning"],
    ["linked-threads", "linked-threads-oracle", "联结，连续；引申为世系、系统。", "一双手把两根丝绳系成相连接的结", "构形", "form-and-meaning"],
    ["written-law", "written-law-oracle", "法律、法令；规律；音律。", "执笔在简册上写令，成卷文书待颁行", "构形", "form-and-meaning"],
    ["earthen-foundation", "earthen-foundation-oracle", "墙基、基础；引申为起始、根本。", "将箕中泥土倒入基槽，砌成平稳墙基", "构形示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-objects.js', [
    ["opposed-wings", "opposed-wings-oracle", "不是，不对；错误、违背。早期形体象左右翅膀。", "鸟背朝观者，左右翼同时相背展开", "构形", "form-and-meaning"],
    ["basin-polish", "basin-polish-oracle", "种类、样式；古亦用作盘。", "手持工具轻敲侧立盥盘，示意盘形与攴旁", "构形示意", "form-and-meaning"],
    ["resonant-drum", "resonant-drum-oracle", "鼓声；盛大、众多的样子；也用作姓氏。", "鼓面受敲击，连续声波向外扩散", "构形", "form-and-meaning"],
    ["harmonious-family", "harmonious-family-oracle", "和乐，安宁，健康；古亦借作糠。", "家人围坐分享食物，表现安乐的家中场景", "文例示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-objects.js', [
    ["deep-pool", "deep-pool-oracle", "深水潭；深厚。", "近岸浅水通向幽深潭心，水底渐暗", "构形", "form-and-meaning"],
    ["suburban-farm", "suburban-farm-oracle", "郊外的田地；古有掌农务的甸人。", "郊外田畴中，农人沿田垄播下种子", "构形示意", "form-and-meaning"],
    ["full-grain-head", "full-grain-head-oracle", "端庄温和；恭敬美好。早期形体有成熟禾穗之说。", "近景饱满禾穗受谷粒重量压弯下垂", "构形示意", "form-and-meaning"],
    ["huai-river-walk", "huai-river-walk-oracle", "淮河，古称淮水。", "人在宽阔河岸漫步，示意合41762所记到淮地", "文例示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-objects.js', [
    ["head-first", "head-first-oracle", "开始，第一；古义为头。", "侧身人物抬头，头部轮廓清晰显现", "构形", "form-and-meaning"],
    ["merchant-cowries", "merchant-cowries-oracle", "经商、商人；姓氏。古亦借作价格。", "商人开匣存入贝币，示意一种早期构形解释", "构形示意", "form-and-meaning"],
    ["companion-cups", "companion-cups-oracle", "搭配，匹配；配偶。", "两人对坐，斟于两杯，示意伴饮说", "构形示意", "form-and-meaning"],
    ["thousand-counters", "thousand-counters-oracle", "数目，十个百；引申为众多。", "十块计数板各排一百粒，依次呈现共一千粒", "字义示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-objects.js', [
    ["great-bell", "great-bell-oracle", "平常；用。早期亦指大钟，后写作鏞。", "架上大型悬钟受到木槌轻击，钟声传出", "字义示意", "form-and-meaning"],
    ["savory-fish", "savory-fish-oracle", "古国名；姓氏；迟钝。古文字也用作美好。", "把完整鲜鱼盛于大盘，示意器中盛鱼构形说", "构形示意", "form-and-meaning"],
    ["spreading-water", "spreading-water-oracle", "蔓延、扩展；多余。古文字有水流溢出之说。", "水漫出沟渠，向道路交叉处与两侧扩展", "构形示意", "form-and-meaning"],
    ["shading-eyes", "shading-eyes-oracle", "长远；柔美；延展。", "人物双手抬至眉上遮光，向远处张望", "构形示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-nature.js', [
    ["field-frontier", "field-frontier-oracle", "田地之间的界限；引申为疆界、疆土。", "两块耕地之间留出田埂，并用石块标出界线", "字义", "form-and-meaning"],
    ["lamplit-silk", "lamplit-silk-oracle", "古可指细小；后来引申为隐匿、幽暗、幽静。", "灯火照亮两缕细丝（据早期从火的构形解释）", "构形", "form-and-meaning"],
    ["jade-immersion", "jade-immersion-oracle", "读 chén 时古可指沉没或沉物祭河；今常用作姓氏 Shěn。", "玉璧从水面上落入水下（《左传》沉玉文例）", "文例示意", "ancient-example"],
    ["indigo-hue", "indigo-hue-oracle", "青色，古代常指蓝、绿一类颜色；也可指黑色或年轻。", "蓝草旁的染缸里提起染成青蓝色的布", "文例示意", "ancient-example"],
    ["wind-center", "wind-center-oracle", "中央、中间；内部。另读 zhòng，指达到或符合目标。", "四向基准中央竖立有飘带的测风标杆", "构形", "form-and-meaning"],
    ["walled-settlement", "walled-settlement-oracle", "人聚居的地方；都邑、城邑。", "方形土城围住屋舍，居民走进城门", "构形", "form-and-meaning"],
    ["double-flame", "double-flame-oracle", "火焰、炎热；今也用于医学中的发炎。", "两处柴火各自燃烧，火焰向上翻动", "构形", "form-and-meaning"],
    ["new-residence", "new-residence-oracle", "居所、住所；居住。", "携带行囊的人走向一处住所", "字义", "form-and-meaning"],
    ["ford-river", "ford-river-oracle", "徒步渡水；后来引申为经过、牵涉。", "人在浅水处一步步走过河道", "构形", "form-and-meaning"],
    ["ancestral-hall", "ancestral-hall-oracle", "祭祀祖先的宗庙；引申为祖宗、宗族、宗派。", "宗庙中将神主置于祭台上", "构形", "form-and-meaning"],
    ["dwelling-room", "dwelling-room-oracle", "供人居住的屋室；也指家室。", "人走入有铺席和储物筐的屋室", "构形", "form-and-meaning"],
    ["settled-kneel", "settled-kneel-oracle", "安稳坐下、安居；引申为安静、安定。", "屋下的人弯曲腿部，坐稳在脚后跟上", "构形", "form-and-meaning"],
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
    ["three", "three-oracle", "数字三；亦常指多次或多种。", "一根、两根、三根算筹依次摆放（数目示意）", "构形", "form-and-meaning"],
    ["outside", "outside-oracle", "外面；与内相对。", "人从院门内走到院门外", "字义", "form-and-meaning"],
    ["wild", "wild-oracle", "郊外、荒野；田野。", "村落之外，两树之间旷野铺开", "构形", "form-and-meaning"],
    ["dream", "dream-oracle", "睡梦；做梦；引申为梦想。", "人夜间躺卧，梦中浮现蝴蝶（《庄子》文例示意）", "文例示意", "ancient-example"],
    ["high", "high-oracle", "高；高大的楼台；引申为高尚等。", "高台基上的楼观，与平地建筑比照", "构形", "form-and-meaning"],
    ["eaves", "eaves-oracle", "屋檐、屋宇；后来表示空间。", "屋檐伸出墙外，雨水从檐边滴落", "构形", "form-and-meaning"],
    ["land", "land-oracle", "陆地；古指大土山、高平地。", "水边高起的平土山，鸿雁飞到陆上（文例示意）", "构形", "form-and-meaning"],
    ["descend", "descend-oracle", "下降；降落；另一读音为降服。", "人沿山坡一步步向下走，留下两个足印", "构形", "form-and-meaning"],
    ["distant", "distant-oracle", "距离遥远；时间久远。", "行人沿长路走向远山，身影逐渐缩小", "字义", "form-and-meaning"],
    ["yearcycle", "yearcycle-oracle", "年、年岁；古称岁星。", "同一块田经过播种、生长、秋收，表现一年", "字义", "form-and-meaning"],
    ["youngest", "youngest-oracle", "排行最小者；四季。", "矮小禾苗与排行最小的幼儿（一说）", "构形", "form-and-meaning"],
    ["autumn", "autumn-oracle", "秋季；收获的时节。", "秋夜成熟禾谷旁的蟋蟀振翅鸣叫（一说）", "构形", "form-and-meaning"],
    ["one", "one-oracle", "数目一；第一；单独。", "一枚计数石在刻痕旁，一道横画表示一", "构形", "form-and-meaning"],
    ["eight", "eight-oracle", "数目八；古字也表示分开。", "两枚木片向相反方向分开，示意两物相背", "构形", "form-and-meaning"],
    ["ten", "ten-oracle", "数目十；十个单位组成一组。", "十根计数筹两列累积，最后收为一束（十进位示意）", "字义", "form-and-meaning"],
    ["nine", "nine-oracle", "数目九；亦指数量极多；古字可指肘。", "手臂由伸展至弯曲，突出肘部", "构形", "form-and-meaning"],
    ["initial-cloth", "initial-cloth-oracle", "裁衣的衣料和刀", "衣料平铺，手持裁刀沿衣片边缘裁开。", "构形示意", "form-and-meaning"],
    ["overflow", "overflow-oracle", "水满溢", "水逐渐注满器皿，水面升高并顺器壁流下。", "构形示意", "form-and-meaning"],
    ["close-vessel", "close-vessel-oracle", "器盖相合", "手将陶器盖与器口相对，慢慢盖合。", "构形示意", "form-and-meaning"],
    ["filled-ladle", "filled-ladle-oracle", "用斗盛粮", "长柄勺舀取谷物并提起，勺内仍有谷物。", "构形示意", "form-and-meaning"],
    ["lightning-stroke", "lightning-stroke-oracle", "云间闪电", "云层间的曲折电光逐渐显出分枝。", "构形示意", "form-and-meaning"],
    ["cracking-shell", "cracking-shell-oracle", "甲骨卜兆", "龟甲上出现主裂纹及横向分枝。", "构形示意", "form-and-meaning"],
    ["body-pattern", "body-pattern-oracle", "胸前纹饰", "直立人物胸前逐渐出现交错纹样。", "构形示意", "form-and-meaning"],
    ["straight-gaze", "straight-gaze-oracle", "直视前方", "人物的视线直接落在对面的目标上，与弯曲视线路径对照。", "构形示意", "form-and-meaning"],
    ["count-hundred", "count-hundred-oracle", "十组十枚计数石", "十列每列十枚计数石，合为一百。", "字义", "form-and-meaning"],
    ["few-grains", "few-grains-oracle", "少量谷粒", "取走多数谷粒，盘中留下少量谷粒。", "字义", "form-and-meaning"],
    ["many-meat", "many-meat-oracle", "两块肉叠置", "先放置一块肉，再将另一块置入同一盘，示意二肉的构形解释。", "构形示意", "form-and-meaning"],
    ["six-sheep", "six-sheep-oracle", "六只羊", "六只羊依次聚于草地，示意古代六羊的数量。", "文例示意", "ancient-example"],
    ['water', 'waterOracle', '水', '水滴落入水面，涟漪向外扩展', '本义', 'cuhk-water']
  ]);

  group('meaning-scenes-body.js', [
    ["lookDownRiver", "lookDownRiver-oracle", "俯视；面对；临近；到达。", "人在河岸边俯身看向脚下的川水。", "构形示意", "form-and-meaning"],
    ["woodHarvest", "woodHarvest-oracle", "砍伐；征伐；夸耀。", "林中已砍倒的树干与树桩，工人移走木料，展示砍伐之义。", "文例示意", "form-and-meaning"],
    ["farJourney", "farJourney-oracle", "远行；征讨；征收。", "带着行囊的远行者越过山岗，走向远处的聚落。", "构形示意", "form-and-meaning"],
    ["feastFinished", "feastFinished-oracle", "都；全部；完毕。", "宴席上的人放下杯子，席间饮用的三只杯全部空了。", "文例示意", "form-and-meaning"],
    ["lastWeave", "lastWeave-oracle", "结束；最终；终究。", "织布人将织完的布边收线系结，表现结束。", "构形示意", "form-and-meaning"],
    ["ritualArchery", "ritualArchery-oracle", "射箭；发射；古代礼射。", "古代礼射场地中，箭落在立起的非人物箭靶上。", "文例示意", "form-and-meaning"],
    ["brokenVessel", "brokenVessel-oracle", "损坏；失败；衰败。", "器皿受击后碎裂，手持的棍棒与鼎形相合。", "构形示意", "form-and-meaning"],
    ["smoothHair", "smoothHair-oracle", "理顺；顺从；顺利。", "梳子从发根向发梢移动，把散乱的头发理顺。", "义项示意", "form-and-meaning"],
    ["hostGuest", "hostGuest-oracle", "驾御；治理；侍奉、接待。", "主人将饮具递给来宾，招待宾客。", "文例示意", "form-and-meaning"],
    ["terraceTemple", "terraceTemple-oracle", "接近；到达；成就。", "人沿台阶走至高台上的宗庙建筑。", "构形示意", "form-and-meaning"],
    ["dispatchLetter", "dispatchLetter-oracle", "派遣；遣送；打发。", "主人将书册交给使者，指示去处，使者携带书册离开。", "义项示意", "form-and-meaning"],
    ["elephantWork", "elephantWork-oracle", "做；成为；为了。", "人伸手引导大象，大象以长鼻卷起木料。", "构形示意", "form-and-meaning"],
    ["weighGrain", "weighGrain-oracle", "衡量；数量；容量。", "用悬挂式衡器比较一袋谷物和砝码的轻重。", "义项示意", "form-and-meaning"],
    ["completeWall", "completeWall-oracle", "完成；成就；成为。", "筑墙人砌上最后一块砖，修成完整的墙。", "义项示意", "form-and-meaning"],
    ["chaseTraveler", "chaseTraveler-oracle", "追赶；追溯；追思。", "后方行人加快脚步追上前方掉落帽子的行人。", "构形示意", "form-and-meaning"],
    ["meetOpposite", "meetOpposite-oracle", "迎接；相反；不顺。", "两位旅人从道路的两端相向行走，见面互相问候。", "构形示意", "form-and-meaning"],
    ["birdForward", "birdForward-oracle", "向前；进步；进献。", "短尾鸟一跳一跳向前，留下连续足印。", "构形示意", "form-and-meaning"],
    ["roadDoubt", "roadDoubt-oracle", "疑惑；怀疑。", "拄杖行人来到分岔路口，左右张望而停步。", "构形示意", "form-and-meaning"],
    ["brideArrival", "brideArrival-oracle", "回来；归还；旧时也指女子出嫁。", "新娘随迎亲队伍到新居，门前有人举手迎接。", "文例示意", "form-and-meaning"],
    ["passageClear", "passageClear-oracle", "到达；通行；通达；往来。", "行人沿桥跨过河水，示意道路畅通、到达。", "文例示意", "form-and-meaning"],
    ["uprightPath", "uprightPath-oracle", "品德；德行；恩惠。", "行人把捡到的布袋送还失主（德行义示意）。", "义项示意", "form-and-meaning"],
    ["oldOwl", "oldOwl-oracle", "旧的；从前的；久远。", "猫头鹰夜间在树枝上转头，展示早期雈形。", "构形示意", "form-and-meaning"],
    ["clearMeal", "clearMeal-oracle", "撤除；贯通；彻底。", "饭后的手将三足炊器从旧位置撤去。", "构形示意", "form-and-meaning"],
    ["turnBanner", "turnBanner-oracle", "旋转；回返；旋绕。", "一人看着飘动旌旗，沿旗旁的弯道转身。", "构形示意", "form-and-meaning"],
    ["twistedCord", "twistedCord-oracle", "率领；全、皆；比率。", "粗麻绳上的多股纤维被拧紧，四周可见细丝。", "构形示意", "form-and-meaning"],
    ["steamingRice", "steamingRice-oracle", "曾经；又、乃；姓氏。", "蒸锅下层烧水，上层竹箅托住米饭，水蒸汽穿过锅箅升起。", "构形示意", "form-and-meaning"],
    ["infantCrown", "infantCrown-oracle", "小孩、幼儿；也用于人名和词尾。", "幼儿扎着两个总角髻；早期字形另有头囟未合的解释。", "构形解释示意", "form-and-meaning"],
    ["drumJoy", "drumJoy-oracle", "喜乐、欢悦。", "众人击鼓唱歌，欢悦庆祝。", "构形示意", "form-and-meaning"],
    ["offeringFoodYi", "offeringFoodYi-oracle", "古指陈肉于俎；佳肴、祭名；后指适宜。", "两块熟肉放置在高脚俎案上，示意陈肉之义。", "构形示意", "form-and-meaning"],
    ["tasteSpoon", "tasteSpoon-oracle", "味道甘美；引申为主旨、旨意。", "人拿勺舀起食物品尝，示意甘美之义及匙入口的构形解释。", "构形解释示意", "form-and-meaning"],
    ["evenGrain", "evenGrain-oracle", "整齐、一致；古国名。", "三株谷禾的穗顶呈现齐平之状。", "构形解释示意", "form-and-meaning"],
    ["droopingGrain", "droopingGrain-oracle", "弯曲、下垂；积聚，后引申委托。", "成熟谷穗在重力下弯曲、随风下垂。", "构形示意", "form-and-meaning"],
    ['gain-shell','gain-shell-oracle','取得、得到；可以；合适','路旁手伸向贝币，手指握住贝币并提起','构形','form-and-meaning'],
    ['offer-lamb','offer-lamb-oracle','古指进献食物；今常指羞耻','古人抱一只羊前往礼台，示意进献的早期构形','构形','form-and-meaning'],
    ['water-mirror','water-mirror-oracle','察看、监视；古指在盛水器中照看容颜','人俯身在盛水鉴中照看自己的倒影','构形','form-and-meaning'],
    ['head-hair','head-hair-oracle','头；首领；最初、第一','侧面人头与梳理头发的动作，强调头部轮廓','构形','form-and-meaning'],
    ['night-lodging','night-lodging-oracle','住宿、过夜；也指长久、平素','屋中人铺席后卧下休息','构形','form-and-meaning'],
    ['thunderstorm','thunderstorm-oracle','雷；雷声','云团间闪电短暂出现，雷声以波纹向外扩散','构形示意','form-and-meaning'],
    ['lidded-hu','lidded-hu-oracle','古代盛酒水的容器','带盖双耳、大腹圈足的壶，盖子提起并显示水面','构形','form-and-meaning'],
    ['black-sheep','black-sheep-oracle','黑色；昏暗；与白相对','一黑一白两只羊并行，以毛色对照示意甲骨卜辞的黑羊','文例示意','ancient-example'],
    ['ritual-dance','ritual-dance-oracle','跳舞；舞蹈；挥舞','人物双手执牛尾饰物，踏步旋身，表现早期舞姿','构形','form-and-meaning'],
    ['eating-food','eating-food-oracle','吃、进食；食物','近景中手执勺从盛食器舀饭送入口中','构形','form-and-meaning'],
    ["sealextra-record", "sealextra-record-oracle", "记录史事的官职；历史、史籍。", "史官在几案上执笔记录简册", "字书义", "form-and-meaning"],
    ["sealextra-clear", "sealextra-clear-oracle", "古可指劳作、开荒；后来表示忽然或暂时。", "人持农事刀具清理树木低枝并收束枝条", "构形示意", "form-and-meaning"],
    ["sealextra-farm", "sealextra-farm-oracle", "耕作、农事；从事农业。", "田间双手持农事工具清除土中杂草", "构形示意", "form-and-meaning"],
    ["sealextra-buy", "sealextra-buy-oracle", "买入、购买物品。", "买家将贝交给售者，接过装在网袋里的谷物", "字义示意", "form-and-meaning"],
    ["sealextra-feast", "sealextra-feast-oracle", "古指相向共食、饗宴；引申为家乡、乡里。", "两位客人相对跪坐，用手持小勺从同一盛粮器取食", "构形", "form-and-meaning"],
    ["sealextra-guard", "sealextra-guard-oracle", "保护、守卫；也是古国名和姓氏。", "两位守卫沿城邑外的道路行走，护卫城门", "构形示意", "form-and-meaning"],
    ["sealextra-clerk", "sealextra-clerk-oracle", "官吏、办理公务的人员。", "官吏核查盛粮器和登记的简册，向办事人说明", "字义示意", "form-and-meaning"],
    ["sealextra-two", "sealextra-two-oracle", "数目二；第二。", "两根竹筹依次放在案上，表示数目二", "构形示意", "form-and-meaning"],
    ["sealextra-five", "sealextra-five-oracle", "数目五；第五。", "五枚玉环依次排开，表现赐玉五件的数量", "字义示意", "form-and-meaning"],
    ["sealextra-lost", "sealextra-lost-oracle", "逃亡；丢失；死亡。古借为无。", "羊从牧栏走出而不见，牧人前去找寻（亡羊文例）", "文例示意", "ancient-example"],
    ["sealextra-sweet", "sealextra-sweet-oracle", "甘甜、美味；甘愿。", "人将甜果送入口中，突出嘴与口中物", "构形示意", "form-and-meaning"],
    ["sealextra-right", "sealextra-right-oracle", "右手；右边；古同佑，辅助。", "面对观者的人伸出自己的右手拿起碗", "构形示意", "form-and-meaning"],
    ["sealextra-grow", "sealextra-grow-oracle", "出生、生长；活的。", "泥土里的种子萌芽向上生长，新叶展开", "构形", "form-and-meaning"],
    ["sealextra-together", "sealextra-together-oracle", "共同；古表示恭敬捧持、供奉。", "两只手左右合拢，稳稳托起一件祭器", "构形示意", "form-and-meaning"],
    ["sealextra-light", "sealextra-light-oracle", "光明、照耀；荣光。", "屋内跪坐者受到上方灯盏的光照", "构形示意", "form-and-meaning"],
    ["sealextra-nose", "sealextra-nose-oracle", "鼻子；引申为自己、从。", "面部特写，手指轻触鼻尖，突出鼻形", "构形", "form-and-meaning"],
    ["sealextra-red", "sealextra-red-oracle", "红色、赤红。", "炉火燃烧，旁边红色布帛受光映照", "构形示意", "form-and-meaning"],
    ["sealextra-using", "sealextra-using-oracle", "持携、提带；引申为用、凭借等。", "成人伸手从地面提起有把陶罐", "构形示意", "form-and-meaning"],
    ["sealextra-nai", "sealextra-nai-oracle", "于是、才；古作第二人称及其物主代词。", "人手抛出绳索，绳身在空中自然展开（一种构形解释）", "构形示意", "form-and-meaning"],
    ["sealextra-mao", "sealextra-mao-oracle", "十二地支第四位；可用于纪日、纪时。", "十二个纪日记号依次前移，第四个位置高亮，示意井鼎的辛卯日", "字义示意", "form-and-meaning"],
    ["sealextra-small", "sealextra-small-oracle", "细小；体积或程度小。", "三枚细小砂粒与旁边较大的石块对照", "构形示意", "form-and-meaning"],
    ["sealextra-hill", "sealextra-hill-oracle", "土丘、小山；也用作姓氏和地名。", "低平草地上凸起两座小土丘，薄雾逐渐消散", "构形", "form-and-meaning"],
    ["sealextra-dead", "sealextra-dead-oracle", "死亡；消亡、失去生命。", "跪坐者低头悼念遗骨，示意早期构形的一种解释", "构形示意", "form-and-meaning"],
    ["sealextra-armpits", "sealextra-armpits-oracle", "古形指腋下；借为也、又。", "人展开双臂，两侧腋下逐渐亮起", "构形", "form-and-meaning"],
    ["sealextra-running", "sealextra-running-oracle", "古指奔跑；后来也指步行。", "跑者挥动手臂，双脚轮替蹬地奔跑", "构形", "form-and-meaning"],
    ["sealextra-leave", "sealextra-leave-oracle", "离去；去除、废除。", "年少者离开门前的父母，走向远处", "文例示意", "ancient-example"],
    ["orderedSlips", "orderedSlips-oracle", "有条理；古为思、论的初文。", "竹简从散乱到整齐排序，示意有条理的意思。", "构形解释示意", "form-and-meaning"],
    ["luxuryDisplay", "luxuryDisplay-oracle", "张大；奢侈；现代也作誇的简化字，表示称赞。", "华丽器皿和层叠丝帛，表现古代夸的奢华义。", "构形示意", "form-and-meaning"],
    ["earthenHeight", "earthenHeight-oracle", "高、高远；传说中的古帝王名。", "土丘层层堆叠，形成高而顶部平展的土台。", "构形示意", "form-and-meaning"],
    ["relayCarriage", "relayCarriage-oracle", "古指驿站车马；传递、传授；也读 zhuàn，指传记。", "驿车驶抵传舍，候在站门的行人手持简札。", "构形解释示意", "form-and-meaning"],
    ["paceBehind", "paceBehind-oracle", "落后，后面；后代。", "行人因脚边被绳索绊住而停下，同伴走在前面，示意落后。", "构形解释示意", "form-and-meaning"],
    ["pairedAntlers", "pairedAntlers-oracle", "成双、成对；引申美丽。", "一只鹿转头，清楚显出一对分叉鹿角。", "构形示意", "form-and-meaning"],
    ["liftBurden", "liftBurden-oracle", "古指肩负；能、胜任、战胜、完成。", "将沉重袋子抬到肩头，表现承担与能够胜任。", "构形解释示意", "form-and-meaning"],
    ["carveJadeGrid", "carveJadeGrid-oracle", "古有雕琢、美密之义；周遍、环绕；古国名、姓氏。", "细工在玉片上琢刻纵横花纹，表现雕琢玉器的解释。", "构形示意", "form-and-meaning"],
    ["restAtInn", "restAtInn-oracle", "弯曲、曲折；宛如；古代也通馆，指住处。", "旅客在馆舍内屈膝卧下，寓意早期住宿与后世屈曲义。", "构形示意", "form-and-meaning"],
    ["craftImitation", "craftImitation-oracle", "效法、仿照；成效。", "工匠示范装饰泥坯，学徒照着做出相同花纹。", "构形解释示意", "form-and-meaning"],
    ["pairedVessels", "pairedVessels-oracle", "相配、辅佐；差错；明亮、清爽。", "一个人两侧抱着两只相似器皿，表现左右相配的构形解释。", "构形解释示意", "form-and-meaning"],
    ["thoughtfulMind", "thoughtfulMind-oracle", "思念、心念、念诵。", "人物低首双手合于胸前，回想远方亲人，表现思念义。", "构形示意", "form-and-meaning"],
    ["teachWisdom", "teachWisdom-oracle", "智慧、知识；古代通知，表示知道、了解。", "长辈利用简册向孩子讲解天象，孩子指向其中的图案。", "构形示意", "form-and-meaning"],
    ["nimbleWeave", "nimbleWeave-oracle", "敏捷、勤勉、反应迅速。", "织者迅速连续穿过经线，表现手脚灵活敏捷。", "构形示意", "form-and-meaning"],
    ["handBump", "handBump-oracle", "古有赘疣、肉瘤义；尤其，超乎寻常；过失。", "手掌与手背转向观看，突出手背上无伤口的小突起。", "构形解释示意", "form-and-meaning"],
    ["sweepServant", "sweepServant-oracle", "仆役、仆人；古代为侍从职称。", "侍从拿簸箕收集杂物，清扫室内地面。", "构形示意", "form-and-meaning"],
    ["servantPosture", "servantPosture-oracle", "古代指奴隶、奴仆。", "一人屈膝、双手交于身后，另一人示意其劳作。", "构形示意", "form-and-meaning"],
    ["campGroup", "campGroup-oracle", "军队、军师；教师、师长；古代官名。", "众人集结在高出平地的土丘附近，示意古代师的集体义。", "构形解释示意", "form-and-meaning"],
    ["reciteLow", "reciteLow-oracle", "现在、当前；古有吟的早期构形解释。", "低头轻声吟诵的构形解释。", "构形解释示意", "form-and-meaning"],
    ["attendIllness", "attendIllness-oracle", "快速、急速；疾病、病痛。", "病人卧在榻上，旁人端碗照料；用疾病义作开场。", "构形示意", "form-and-meaning"],
    ["answerYes", "answerYes-oracle", "应答声；语气词；只有、唯独。", "说话者向倾听的人询问，对方点头回答「唯」；鸟形仅作声符说明。", "构形示意", "form-and-meaning"],
    ["auspiciousBeast", "auspiciousBeast-oracle", "福庆、吉庆、庆贺。", "描画古代传说中带美丽纹饰的神兽廌，表现早期纹样的构形解释。", "构形解释示意", "form-and-meaning"],
    ["handledService", "handledService-oracle", "低微；谦卑、顺从。", "人持有柄工具打理工作台，示意一种持具执事的构形解释。", "构形示意", "form-and-meaning"],
    ["levelMeasure", "levelMeasure-oracle", "平坦、平等；古也用作地名及称谓。", "用标准量器将两份谷物调整为相同容量，演示夷的平、均平义。", "义项示意", "form-and-meaning"],
    ["ministerYi", "ministerYi-oracle", "伊姓、人名、水名；古汉语中也作人称代词。", "古代臣子持册向君主说明事务，示意伊尹的辅政含义。", "义项示意", "form-and-meaning"],
    ["simpleHut", "simpleHut-oracle", "古指房舍；借作第一人称代词“我”；今也表示剩余。", "在简易木架上铺设茅草屋顶，展示房舍构形。", "构形示意", "form-and-meaning"],
    ["sleeveRitual", "sleeveRitual-oracle", "古代主持巫术、祭祀的人；也作地名。", "巫者在祭台前舒展双袖舞动，据《说文》有关巫舞的释义示意。", "义项示意", "form-and-meaning"],
    ["middleFrame", "middleFrame-oracle", "中央、中间；古也指终止、鲜明。", "一人走到框架中间，左右间距相等，据《说文》的中央解释示意。", "字义示意", "form-and-meaning"],
    ["familyName", "familyName-oracle", "标志家族的称号；姓氏。", "两个家族在同一场合各自围聚在母亲和孩子身边，展示血缘家族关系。", "义项示意", "form-and-meaning"],
    ["hornedAdornment", "hornedAdornment-oracle", "姜姓；今也用作薑的简化字。", "古装女子对镜戴上羊角状头饰，展示一种古字构形解释。", "构形示意", "form-and-meaning"],
    ["littleSister", "littleSister-oracle", "同父母、年龄比自己小的女子；妹妹。", "年长的姐姐陪个头更小的妹妹一起走，牵住小手。", "义项示意", "form-and-meaning"],
    ["listenVoices", "listenVoices-oracle", "听见，听闻；听从、接受。", "两个人先后说话，坐在近处的听者把耳朵朝向声源。", "构形", "form-and-meaning"],
    ["inspectPottery", "inspectPottery-oracle", "看、观察、审视；看待。", "匠人把陶器拿近眼前，仔细察看器口和纹饰。", "义项示意", "form-and-meaning"],
    ["bindHairWife", "bindHairWife-oracle", "妻子、配偶；古也指把女儿嫁给别人，读 qì。", "长发女子自己用双手整理束起头发（据李孝定的束发说示意）。", "构形示意", "form-and-meaning"],
    ["appointRuler", "appointRuler-oracle", "命令、指派；授予；生命、寿命。", "礼仪中册命文书从主事者手中传递给受命者，示意古代任命。", "文例示意", "form-and-meaning"],
    ["answerThenGo", "answerThenGo-oracle", "随从、顺从；前往；像、如同；假如。", "一人向女子说明去处，她应答后朝建筑物走去（前往义示意）。", "义项示意", "form-and-meaning"],
    ["carryResponsibility", "carryResponsibility-oracle", "承担、担当；职责、委任。", "负重行人沿长路艰难前行，取《论语》“任重而道远”的比喻意义。", "文例示意", "form-and-meaning"],
    ["leadFirst", "leadFirst-oracle", "先行；时间或次序在前；祖先。", "队列暂时停步，前面一人先迈开脚步，突出先行。", "构形", "form-and-meaning"],
    ["roomEcho", "roomEcho-oracle", "朝向、方向。早期也有回声之义。", "人在空屋里发声，声响碰到墙面后回转（据一种回响构形说）。", "构形示意", "form-and-meaning"],
    ["grandchildLine", "grandchildLine-oracle", "儿子的儿子；泛指后代。", "爷爷、父亲和小孙儿共同拉着一根连续丝绳，示意子孙相续。", "构形示意", "form-and-meaning"],
    ["guardHouse", "guardHouse-oracle", "守卫、保护；遵守；古代也称地方官。", "守屋人将手扶在门闩上看守居室（据一种守护居室的构形说）。", "构形示意", "form-and-meaning"],
    ["tenDayCycle", "tenDayCycle-oracle", "十日为一旬。", "日轮升落，以十枚石子依次记十日，展示一旬的计时意义。", "义项示意", "form-and-meaning"],
    ["branchBreak", "branchBreak-oracle", "折断；弯折；损失。", "人将柳条弯折成两段，旁边是用柳条编成的菜园围栏。", "文例示意", "form-and-meaning"],
    ["divertWater", "divertWater-oracle", "拉、牵；引导、引入；引用。古义为开弓。", "河水经过分水口被引进田间支渠，示意古文引河水的说法。", "文例示意", "form-and-meaning"],
    ["officeRecords", "officeRecords-oracle", "事情；职事、事务；从事、事奉。", "办理事务的人接过书册，在案上记录待办职事。", "字义示意", "form-and-meaning"],
    ["returnHome", "returnHome-oracle", "返回、恢复；再一次。这里解释復义。", "行人从土室出发去取水，随后沿原路返回，表示往复与归来。", "构形示意", "form-and-meaning"],
    ["inviteArrival", "inviteArrival-oracle", "速度快；迅速；古义又指招请、邀请。", "主人看到三位来访客人走近门前，伸手迎接，示意不速之客文例。", "文例示意", "form-and-meaning"],
    ["rainPrayer", "rainPrayer-oracle", "祈求、祈祷；祈愿。", "人在田边礼敬穀物与祭台，示意《诗经》祈求降雨的场景。", "文例示意", "form-and-meaning"],
    ["searchMetal", "searchMetal-oracle", "求取、寻找；请求；要求。", "人在盛金属料的浅盘里寻找，挑起一块察看（金文文例示意）。", "文例示意", "form-and-meaning"],
    ["sewByLamplight", "sewByLamplight-oracle", "辛苦；劳作；慰劳。", "两盏灯照着衣物，手持针线不断缝合衣襟（一种早期构形解释）。", "构形示意", "form-and-meaning"],
    ["reachShelter", "reachShelter-oracle", "分别、各自；古义为来到、到达。", "脚朝石洞口迈去，从洞外来到洞口，示意古义到来。", "构形", "form-and-meaning"],
    ["journeyGoal", "journeyGoal-oracle", "正直、正确；正月；古亦表示远行、征。", "行人循路背着行囊朝一座城邑前行，示意足趾向目的地前进。", "构形", "form-and-meaning"],
    ["ritualHandwash", "ritualHandwash-oracle", "洗手；泛指洗涤。也指古代洗手的器皿。", "匜中水流落到伸出的双手上，污水落入下方青铜盘。", "构形示意", "form-and-meaning"],
    ["enterInside", "enterInside-oracle", "进去；进入；也可指交纳、收纳。", "俯视一位行人从门外循路进入院内。", "字义示意", "form-and-meaning"],
    ["grainHarvest", "grainHarvest-oracle", "割取禾谷；锋利；有利，利益，顺利。", "人手握住成熟禾秆，另一手割禾，禾秆离开根茬，表现收成。", "构形", "form-and-meaning"],
    ["finishedMeal", "finishedMeal-oracle", "已经；既然；古义为吃完饭。", "跪坐在空食器前的人抬起头，转向食器的另一侧。", "构形", "form-and-meaning"],
    ["toMeal", "toMeal-oracle", "靠近；就；当时、立刻。古义为就食。", "跪坐的人面向盛食器，抬手舀取食物；与既的转头背向相对。", "构形", "form-and-meaning"],
    ["royal-emblem", "royal-emblem-oracle", "君王、国王；居首。读 wàng 时指称王、统治。", "王者在仪式中执持权威的象征物（构形示意）。", "构形示意", "form-and-meaning"],
    ["rice-pestle", "rice-pestle-oracle", "地支第七位；正午、中午；古文字也表示舂米的杵。", "手执木杵在臼中舂谷，突出木杵这一物象。", "构形", "form-and-meaning"],
    ["top-food-stand", "top-food-stand-oracle", "而且、尚且、暂且；古字可表示俎，也常借作祖。", "俯视带横格的长方形俎面，手将食物陈放其上。", "构形", "form-and-meaning"],
    ["four-rods", "four-rods-oracle", "数字四。", "四根算筹逐根放到桌上，表现数目四。", "构形", "form-and-meaning"],
    ["permission-gate", "permission-gate-oracle", "可以、允许、可能；也用于表示转折或约数。", "主人开门让来客进入，表现许可。", "字义示意", "form-and-meaning"],
    ["earth-stake", "earth-stake-oracle", "才能、才干；刚刚；古文字中常写作在的意思。", "手将木桩立在地上，表现一种构形解释。", "构形示意", "form-and-meaning"],
    ["ancient-handle", "ancient-handle-oracle", "一定、必须；古文字中也有柄的用义。", "以旧式木柄作器物示意，突出长柄这一古义。", "构形示意", "form-and-meaning"],
    ["adult-hairpin", "adult-hairpin-oracle", "成年男子；丈夫；读 fú 时也可作语气词。", "男子束起头发，手将发簪横插于发髻。", "构形示意", "form-and-meaning"],
    ["seedling-plot", "seedling-plot-oracle", "古指田圃；也用于男子美称、人名、姓氏，今亦指刚刚。", "方形田畦中幼苗生长，表现苗圃。", "构形", "form-and-meaning"],
    ["cannot-restore", "cannot-restore-oracle", "不、没有，古代常见的否定词。", "破损陶器的两片尝试相合又分开，表示不能恢复。", "字义示意", "form-and-meaning"],
    ["flower-calyx", "flower-calyx-oracle", "不、没有；古亦通否。", "花朵展开露出承托花瓣的花萼（构形说）。", "构形示意", "form-and-meaning"],
    ["square-town", "square-town-oracle", "天干第四位；成年男子；量词。", "俯视方形墙垣围成的聚落，示意城邑平面的一种构形解释。", "构形示意", "form-and-meaning"],
    ["between-people", "between-people-oracle", "介于两者之间；居间、介绍；古也指铠甲。", "人走到两人之间停下，表现居间。", "构形示意", "form-and-meaning"],
    ["clay-urn", "clay-urn-oracle", "公开、公平、公共；古作尊称，也可指诸侯。", "广口深腹的陶瓮盛入谷物（瓮器说）。", "构形示意", "form-and-meaning"],
    ["prohibit", "prohibit-oracle", "不要、不可；古文字也表分割、断绝。", "一人抬手阻止另一人取物，表示不要。", "字义示意", "form-and-meaning"],
    ["square-vessel", "square-vessel-oracle", "方形；方向、地方、方国；刚刚。", "四方形青铜容器，表现早期方形的用义。", "字义示意", "form-and-meaning"],
    ["old-solid", "old-solid-oracle", "古代、久远；古文字也用于坚固一义。", "人物举起盾形物（坚固的构形解释）。", "构形示意", "form-and-meaning"],
    ["head-armor", "head-armor-oracle", "甲胄、护身的甲；天干第一位；居首。", "人物头上显出古代头盔，表现甲的构形说。", "构形示意", "form-and-meaning"],
    ["white-horse", "white-horse-oracle", "白色；明白、陈说；古也可读为伯。", "白色马匹徐徐行进（白马文例的色义）。", "字义示意", "form-and-meaning"],
    ["govern-office", "govern-office-oracle", "主管、掌管；主管某项事务的机构或官职。", "主持者将食物分给另一人，表现职司和分配的意思。", "字义示意", "form-and-meaning"],
    ["village-folk", "village-folk-oracle", "百姓、人民；古文字也有奴隶的用义。", "村中百姓劳作、携带物品，表现人民这一古老用义。", "字义示意", "form-and-meaning"],
    ["call-person", "call-person-oracle", "呼唤、召见；招引；读 Shào 时可作姓氏。", "人物伸手招呼另一人走近，表现宣召、呼唤。", "字义示意", "form-and-meaning"],
    ["good-fortune", "good-fortune-oracle", "吉祥、吉利、善；古也用于纪日称初吉。", "双手在礼器上方捧持玉圭，示意祥瑞的一种构形说。", "构形示意", "form-and-meaning"],
    ["cross-chamber", "cross-chamber-oracle", "次、第二；古作官称或氏族徽号。繁体亞。", "俯视带棺木的十字形墓室木构（构形说）。", "构形示意", "form-and-meaning"],
    ["rememberFather", "rememberFather-oracle", "父亲，古多指已逝父亲；考量、考察。", "后人向悬钟致敬，回想与父亲相处的场景（据兮仲钟文例示意）。", "文例示意", "form-and-meaning"],
    ["playTogether", "playTogether-oracle", "好、美好；亲善、喜爱。", "母亲与孩子坐在一起，把小球轻轻滚给对方（一种亲爱构形说）。", "构形", "form-and-meaning"],
    ["followWalk", "followWalk-oracle", "跟从、跟随；从某处开始。", "两位行人保持前后距离，沿同一条山路同向前行。", "构形", "form-and-meaning"],
    ["youngChild", "youngChild-oracle", "幼小、年幼；幼儿。", "递送食物时，小孩子也接到自己的一份，示意「勿遗寿幼」文例。", "文例示意", "form-and-meaning"],
    ["digStake", "digStake-oracle", "叔父；排行较幼者；古书也表示拾取。", "用双手握住尖木杙，向地中挖开松土（一种构形解释）。", "构形", "form-and-meaning"],
    ["filialSupport", "filialSupport-oracle", "孝敬、善待父母与长辈。", "年轻人两手稳稳托住长者臂膀，陪长者慢慢向前走。", "构形", "form-and-meaning"],
    ["sweepingWoman", "sweepingWoman-oracle", "妇人、妇女；妻子或儿媳。", "古代妇人手持束枝扫帚，把散落的碎叶扫成一小堆。", "构形", "form-and-meaning"],
    ["leaveCave", "leaveCave-oracle", "走出、离开、外出；产生、出现。", "人一步步从幽暗的岩洞走出，走到洞外亮处。", "构形", "form-and-meaning"],
    ["leftHand", "leftHand-oracle", "左边、左手；古又表辅佐。", "俯视自己的双手，左侧手抬起、右侧手仍放在桌上。", "构形", "form-and-meaning"],
    ["farmMan", "farmMan-oracle", "男子；儿子。古代亦是爵名。", "人在划分清楚的田垄中脚踏耒耜翻土（一种构形说）。", "构形", "form-and-meaning"],
    ["cutDivide", "cutDivide-oracle", "分开、切分、分配；份额、职分。", "刀切开完整果实，双手把切开的两半向两侧推开。", "构形", "form-and-meaning"],
    ["palmDown", "palmDown-oracle", "向下覆手；指甲、鸟兽的爪。", "手掌由平举转向下覆，弯指拿起一枚果实。", "构形", "form-and-meaning"],
    ["doorQuestion", "doorQuestion-oracle", "询问；问候；疑问。", "访客来到门前，向门内的主人询问", "字义示意", "form-and-meaning"],
    ["nodAssent", "nodAssent-oracle", "应允；允许；诚信；确实。", "一人提出请求，听者点头答应，突出头部俯仰", "构形示意", "form-and-meaning"],
    ["rulingLord", "rulingLord-oracle", "君主；国君；对人的尊称。", "居于席上的君主手持象征权责的杖，向前来听令的人发言", "构形示意", "form-and-meaning"],
    ["learnRods", "learnRods-oracle", "学习；学问；学校。", "少年在案上用两手摆弄、交叉排列筹策，练习计数", "构形示意", "form-and-meaning"],
    ["teachRods", "teachRods-oracle", "教导；教育；教化。", "成人用木杆指点排列的筹策，儿童照样摆放另一组筹策", "构形示意", "form-and-meaning"],
    ["selfName", "selfName-oracle", "名字；命名；名声。", "月夜两人相遇，来客开口、指向自己以表明身份", "构形示意", "form-and-meaning"],
    ["reportNews", "reportNews-oracle", "告诉；报告；祭告；告诫。", "来报者向听者指点远处林间的鹿，表现稟告发现（《屯南》997）", "文例示意", "ancient-example"],
    ["inquire", "inquire-oracle", "询问；审问；消息。", "一人开口讯问，对面跪坐的人作答（《合集》36389）", "文例示意", "ancient-example"],
    ["sageListen", "sageListen-oracle", "听闻而通达；圣贤；圣明。", "听者侧耳，听取对面的人的话语，突出耳与口", "构形示意", "form-and-meaning"],
    ["hearSound", "hearSound-oracle", "听见；听说；消息；名声。", "一人静声掩口、侧耳去听远处的钟响", "构形示意", "form-and-meaning"],
    ["supportLift", "supportLift-oracle", "承托；承受；继承", "双手从下方承托并抬起一个人", "构形示意", "form-and-meaning"],
    ["blowAir", "blowAir-oracle", "用口出气；吹奏", "人撮口吹气，掌中的轻羽随气流飞起", "字义示意", "form-and-meaning"],
    ["crossroads", "crossroads-oracle", "道路；行走；实行", "行人从相交的两条道路走到路口相会", "构形示意", "form-and-meaning"],
    ["transformFigure", "transformFigure-oracle", "变化；改变；教化", "用两个人形木偶的正立与倒置示意一种构形解释", "构形示意", "form-and-meaning"],
    ["nurture", "nurture-oracle", "生育；养育；培育", "成人用手扶稳孩子，让孩子练习迈步成长", "文例示意", "ancient-example"],
    ["catchUp", "catchUp-oracle", "追上；到达；涉及", "后面的人加快步子追上前人，伸手轻触肩膀", "构形示意", "form-and-meaning"],
    ["extend", "extend-oracle", "延伸；持续；延长", "行人沿连续延伸的山路远行", "构形示意", "form-and-meaning"],
    ["peril", "peril-oracle", "高而令人畏惧；危险", "人在山崖边缘低头望见陡坡", "构形示意", "form-and-meaning"],
    ["allTogether", "allTogether-oracle", "都；全都", "几位宾客一同向主人行礼祝贺", "文例示意", "ancient-example"],
    ["crossLegs", "crossLegs-oracle", "交叉；结交；往来", "人展开双臂，把双腿在身前交叉", "构形示意", "form-and-meaning"],
    ["flank", "flank-oracle", "从两侧夹持；扶持", "两位伙伴在左右两侧扶持中间的人", "构形示意", "form-and-meaning"],
    ["sprint", "sprint-oracle", "奔跑；急走；奔波", "人在地面迅速奔跑，留下连续的足迹", "构形示意", "form-and-meaning"],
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
    ['airy-corridor','airy-corridor-oracle','良好、美善','半穴居房屋两端入口通风的构形示意','构形','form-and-meaning'],
    ['flood-memory','flood-memory-oracle','过去、往日','洪水与日形的构形示意','构形','form-and-meaning'],
    ['walk-toward','walk-toward-oracle','前去、到达','行人沿道路前往远处房舍','构形','form-and-meaning'],
    ['settled-home','settled-home-oracle','安定','人走进房屋中安顿下来','构形','form-and-meaning'],
    ['official-hall','official-hall-oracle','官署、官职','官员在厅堂中议事的字义示意','字义','form-and-meaning'],
    ['serve-plate','serve-plate-oracle','服事','人捧食盘服事的构形示意','构形','form-and-meaning'],
    ['high-platform','high-platform-oracle','高大的楼台','人沿木阶登上高处楼台','构形','form-and-meaning'],
    ['thickness','thickness-oracle','醇厚；厚重','窖藏酒坛的构形示意','构形','form-and-meaning'],
    ['spring-growth','spring-growth-oracle','春季','春日暖阳下草木发芽舒展','构形','form-and-meaning'],
    ['weeping-willow','weeping-willow-oracle','柳树','水边柳条低垂，细长叶随风摇动','本义','form-and-meaning'],
    ['animal-horn','animal-horn-oracle','兽角','牛头俯仰，弯曲的角被突出显示','构形','form-and-meaning'],
    ['herd-cattle','herd-cattle-oracle','放牧牲畜','牧人持牧杖，引导牛向草地走去','构形','form-and-meaning'],
    ['feather','feather-oracle','鸟的羽毛','两根有羽轴和羽枝的长羽随风飘落','构形','form-and-meaning'],
    ['well','well-oracle','水井','井栏四木横竖相交，井内水桶被提起','构形','form-and-meaning'],
    ['cattle-pen','cattle-pen-oracle','牲畜栏圈','牛在木栏圈中，圈门缓缓合上','构形','form-and-meaning'],
    ['harvest-year','harvest-year-oracle','年成、谷物收成；年岁','弯腰的人负着收获的禾谷向前走','构形','form-and-meaning'],
    ['go-forth','go-forth-oracle','前往；代词、助词','一只脚抬离原来地面，向前迈出','构形','form-and-meaning'],
    ['garment','garment-oracle','上衣；衣服','衣襟交叠的上衣悬挂摆动','构形','form-and-meaning'],
    ['slip-book','slip-book-oracle','简册；书册','两道编绳连缀简札，简册缓缓展开','构形','form-and-meaning'],
    ['utility-knife','utility-knife-oracle','刀具','盛着果物的案上摆放日用刀具','构形','form-and-meaning'],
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
    ["basin-water","basin-water-oracle","盛水、盛物的敞口器皿，形状不一。","方、圆两种盂盛水，水的形状随器皿而变","文例示意","ancient-example"],
    ["shang-star","shang-star-oracle","商代国名；古代五音之一；今指交换买卖、商人或商量。","高台燃薪，星空呈现大火星（依据祭星构形说）","构形示意","form-and-meaning"],
    ["jade-rites","jade-rites-oracle","礼仪、礼节；古指祭祀礼；社会行为准则，也指礼品。","礼仪活动中呈上成对的玉，与鼓同列","构形示意","form-and-meaning"],
    ["lid-union","lid-union-oracle","huì：会合、相会；会谈，能够。kuài：汇总核算。","人们从两边走来，在一处相聚（铭文会合之义）","文例示意","ancient-example"],
    ["household-peace","household-peace-oracle","níng：安宁，安静；nìng：宁愿，宁可。","有室有食，人在屋下安坐进食","构形示意","form-and-meaning"],
    ["abundant-tone","abundant-tone-oracle","丰盛，丰富；厚大，茂盛。早期金文也以此状钟鼓之声。","把收获的谷物倒进粮筐，谷物越积越满（丰年文例）","文例示意","ancient-example"],
    ["distant-gaze","distant-gaze-oracle","向远处看；希望；古代又指月满的月相。","站在高处抬手遮额，望向远方屋舍","构形示意","form-and-meaning"],
    ["household-steward","household-steward-oracle","主持、治理；古代管理王家事务的官职；另指宰割。","屋内掌事的人核对简册，将它交给随从","字义示意","form-and-meaning"],
    ["pouring-wine","pouring-wine-oracle","酒，酿制的饮料。古代可由不同谷物酿造。","酒器缓缓倾斜，液体流入有足酒杯","本义","form-and-meaning"],
    ["spring-rite","spring-rite-oracle","祭祀；古特指春祭；也指祭祀先祖的祠堂。","春祭礼中呈上玉璧与折叠的帛","字书义","form-and-meaning"],
    ["music-strings","music-strings-oracle","yuè：音乐、乐器；lè：快乐、喜爱。","手拨弦乐器的弦，弦在木质琴身上振动","构形示意","form-and-meaning"],
    ["offerings-variety","offerings-variety-oracle","众多、种类；等级；今指物品、品类或品尝。","把三只盛不同食物的祭皿排在一起","构形示意","form-and-meaning"],
    ["blessing-offering","blessing-offering-oracle","福气，得到的福佑；也指赐福、保佑。","双手把盛物的礼器送至祭台以祈福","字义示意","form-and-meaning"],
    ["ritual-ghost","ritual-ghost-oracle","鬼魂，鬼怪；古代也用于鬼神、方国名或人名。","巨首、屈身的人形，示意古字形中的异于常人形象","构形示意","form-and-meaning"],
    ["morning-call", "morning-call-oracle", "繁荣、兴盛；光明；古文字有高声呼唱之义的解释。", "太阳渐渐升起，一人立在村旁高处，手拢在嘴边高声呼唤村民。", "构形示意", "form-and-meaning"],
    ["grant-cowries", "grant-cowries-oracle", "变化、更换；容易；古代也记录赏赐之义。", "将两串贝币从上方递入接受者的手掌，表现卜辞所记赏赐两朋贝。", "文例示意", "ancient-example"],
    ["prepare-tripod", "prepare-tripod-oracle", "准备、备齐；具有；各种器具；整套。", "双手握住盛满食物的鼎的两耳，将鼎从台面上提起，表现备具食物。", "构形示意", "form-and-meaning"],
    ["self-reference", "self-reference-oracle", "自己；第一人称代词，指说话者，也可指我们。", "说话的人把手从外侧转到自己的胸前，指示自己。", "字义示意", "form-and-meaning"],
    ["refuse-offer", "refuse-offer-oracle", "表示不、不是、否定；读 pǐ 时指不顺、闭塞。", "来人递上杯子，另一人轻轻摇头、举手拒绝，杯子随即收回。", "字义示意", "form-and-meaning"],
    ["make-vessel", "make-vessel-oracle", "制作、劳作；兴起、发生；作品、写作。", "双手配合转动陶轮，让泥坯逐渐成形为器皿。", "字义示意", "form-and-meaning"],
    ["bull-mu", "bull-mu-oracle", "雄性的动物，特别是雄性家畜；与牝相对。", "成年雄牛在圈栏前走动，后方母牛带着小牛，表示雄性牲畜。", "本义", "form-and-meaning"],
    ["wrapped-person", "wrapped-person-oracle", "凭借，顺应；原因；因为，因而。", "从上方看，人在铺开的布衣上，将两边布料拉拢裹住身体（一种构形解释）。", "构形示意", "form-and-meaning"],
    ["stopping-here", "stopping-here-oracle", "这个，这里；与彼相对；古时也有止的解释。", "人在路边近处的石头旁停步，手指脚边这个地方。", "构形示意", "form-and-meaning"],
    ["arrive-landmark", "arrive-landmark-oracle", "到达；直到；最高、极端；至于。", "行人沿岸边道路走到湖畔地标处，表现散氏盘铭文中的到达。", "文例示意", "ancient-example"],
    ["equal-measures", "equal-measures-oracle", "共同，一起；相同，一样；使相同。", "把两只形状、装量一致的量器放到天平两边，横梁回到水平，表现同度量。", "文例示意", "ancient-example"],
    ["hairpin-woman", "hairpin-woman-oracle", "每一个，各个；常常。古文字还可表示母，或借作敏、悔等。", "已梳起发髻的女子把发簪插入头发里，表现头上的笄与女性形。", "构形", "form-and-meaning"],
    ["eldest-brother", "eldest-brother-oracle", "兄弟之中最年长的人；伯父；古代爵位名。", "三兄弟依长幼站成一列，父亲先把盛粮的食器递给年长的大哥。", "字义示意", "form-and-meaning"],
    ["repeat-bowing", "repeat-bowing-oracle", "又一次，第二次；两次；接续。", "同一人先跪拜一次、起身、再俯身行礼，依次添一枚计数石。", "文例示意", "ancient-example"],
    ["being-present", "being-present-oracle", "存在、处于；位于某处或某时；正在。", "院落里一人停留在屋前，另一人沿路走来，表现处于一个地方。", "字义示意", "form-and-meaning"],
    ["holding-meat", "holding-meat-oracle", "持有、拥有；存在；与无相对。", "手指扣住盘中熟肉的边缘，将它拿起，表现手中持有。", "构形示意", "form-and-meaning"],
    ["bent-vessel", "bent-vessel-oracle", "弯曲；曲折；读 qǔ 时指乐曲等。", "竹篾编成弯曲的容器，手倾倒谷物，谷粒落在折曲的承物处（一种器物说）。", "构形示意", "form-and-meaning"],
    ["woven-mesh", "woven-mesh-oracle", "网具、交错的绳网；网络；也用作动词。", "两手向外张开绳网，清楚显示交错的网线和网结。", "本义", "form-and-meaning"],
    ["shouldering-load", "shouldering-load-oracle", "古义为担、负荷；后用于疑问代词，表示什么、哪里、为什么；也用作姓氏。", "行人肩上担着扁担，两边挂有实物篮筐，一手扶着扁担缓步前行。", "本义", "form-and-meaning"],
    ["market-stalls", "market-stalls-oracle", "买卖货物的市场、集市；城市；交易。", "街市中许多货摊，有谷物、果蔬，人们传递盛谷的篮筐", "字义", "form-and-meaning"],
    ["handled-bucket", "handled-bucket-oracle", "使用、施行；功用；古时也用为桶。", "手握住木桶侧把，水流入木桶，再将盛水的桶提起", "构形", "form-and-meaning"],
    ["sealing-press", "sealing-press-oracle", "按压；用印章留下印记；印章，也指痕迹。", "用印章按压束缚文书的封泥，提起印章后留下痕迹", "文例示意", "ancient-example"],
    ["waist-braid", "waist-braid-oracle", "腰带；佩戴、携带；连带。", "衣带上的交织纹理与两端流苏，双手在腰前束带打结", "构形", "form-and-meaning"],
    ["stored-treasure", "stored-treasure-oracle", "珍宝、珍贵的事物；珍爱、珍重。", "屋内的木箱收藏贝壳、玉璧和玉珠，手将玉珠串放入", "构形", "form-and-meaning"],
    ["raise-pillar", "raise-pillar-oracle", "树立、建立；建造；设立。", "建造者扶住斜倚的木柱，把它竖立在柱础上", "构形", "form-and-meaning"],
    ["granary-storage", "granary-storage-oracle", "储藏谷物的仓库，后来也泛指存放物资的库房。", "屋顶、开启的仓门和粮坑，谷物被倒入仓内", "本义", "form-and-meaning"],
    ["vessel-honoring", "vessel-honoring-oracle", "放置、陈设礼器；酒器；尊重、尊贵。", "双手托住盛酒礼器并向上捧奉", "构形", "form-and-meaning"],
    ["ritual-setting", "ritual-setting-oracle", "将礼品陈设供奉；祭奠；引申为安定、奠定。", "双手把酒樽放在低几案上供奉，然后离开", "构形", "form-and-meaning"],
    ["gathering-birds","gathering-birds-oracle","聚集、集合，古书中也指鸟群在树上栖息","多只黄色鸟儿从各处飞到树枝上栖止","字义","cuhk-gathering-birds"],
    ["escape-rabbit","escape-rabbit-oracle","逃逸、奔跑；也可指隐逸、安逸","一只兔子越过开口迅速逃走","构形","cuhk-escape-rabbit"],
    ["observe","observe-oracle","观看、观察；读 guàn 时也指楼观、道观","人在台上抬手眺望枝头的鸟","字义","cuhk-observe"],
    ["fowl","fowl-oracle","鸟兽；古文字又用为擒获","手持古代网形器具，示意捕获这一古义","构形","cuhk-fowl"],
    ["sacrifice-animal","sacrifice-animal-oracle","祭祀用的牲畜；泛指牲畜","古代仪式中被牵到祭台旁的牛","字义","cuhk-sacrifice-animal"],
    ["wing","wing-oracle","翅膀、羽翼，也可表示辅佐、护持","鸟展开翅翼，带动羽毛扇动","本义","cuhk-wing"],
    ["leopard","leopard-oracle","豹子；豹类动物","长尾、圆形斑纹的豹在林中行走","本义","cuhk-leopard"],
    ["piglet","piglet-oracle","小猪","大猪旁的小猪迈着短腿走动","本义","cuhk-piglet"],
    ["pursue","pursue-oracle","追赶、驱逐，也表示依次","步行者追赶跑开的猪","构形","cuhk-pursue"],
    ["teeth","teeth-oracle","牙齿，也可引申指年龄、年资","口张开露出上下排牙齿","本义","cuhk-teeth"],
    ["blood","blood-oracle","血液；早期还指祭祀所用的血","象征血液的一滴红色液滴落入祭皿","构形","cuhk-blood"],
    ["silkworm-shu","silkworm-shu-oracle","《说文》葵中蠶","《说文》葵中蠶字书义示意：幼虫蜷曲爬行","字书义","cuhk-silkworm-shu"],
    ["classic", "classic-oracle", "典籍、典章；常法、规范。", "双手展开编连的竹简，再将简册置于基座上", "构形", "form-and-meaning"],
    ["drum", "drum-oracle", "鼓，为一种打击乐器；也指打鼓、敲奏。", "一只手执鼓槌击打有支承的鼓，鼓面振动", "构形", "form-and-meaning"],
    ["boundary", "boundary-oracle", "划定疆界；封授；封存、封闭。", "两块土地的边界上，人将小树植入土中作标志", "构形", "form-and-meaning"],
    ["crowned", "crowned-oracle", "皇帝、君主；古时也有盛大、美丽等义。", "据有虞氏皇而祭：带羽饰的玉冠冕戴在头上（冠冕释形示意）", "文例", "ancient-example"],
    ["clan", "clan-oracle", "姓氏；氏族。古时也用于称呼。", "据乎簋文例：持礼器的人把宝簋奉给姞氏", "文例", "ancient-example"],
    ["reply", "reply-oracle", "回答；面对；相对；正确。", "据帛书文例：两人相对而坐，一人应答", "文例", "ancient-example"],
    ["round-rim", "round-rim-oracle", "人员；成员。早期亦作圆形之圆。", "鼎口的轮廓展开为圆形示意，与鼎形对照", "构形", "form-and-meaning"],
    ["offering", "offering-oracle", "将要；率领；古时也有奉献之义。", "据《诗经·我将》文例：双手将供食放置在几案上", "文例", "ancient-example"],
    ["toll", "toll-oracle", "政治、政事；古时也写作征收或征伐的征。", "据鄂君启舟节铭文：船行至关口，向官吏出示通行的金节", "文例", "ancient-example"],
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
    ["burning-woods","burning-woods-oracle","焚烧林木","树木根部火焰升起，枝叶逐渐焦枯","本义","form-and-meaning"],
    ["cai-carve","cai-carve-oracle","刻字","青铜壶器身上，手持刻具刻下线条","文例示意","ancient-example"],
    ["song-house","song-house-oracle","屋中木形","屋顶之下的木梁柱（据一种居宅构形说示意）","构形","form-and-meaning"],
    ["rope-making","rope-making-oracle","搓绳","双手分持细绳，合并为较粗绳索","本义","form-and-meaning"],
    ["observe-tree","observe-tree-oracle","观察","人睁开眼向树木看去","本义","form-and-meaning"],
    ["mugwort","mugwort-oracle","蒿草","野地蒿草的细裂叶和小花序随风摆动","字书义","form-and-meaning"],
    ["sack-one-mouth","sack-one-mouth-oracle","橐：有底小囊袋","将粮食放入有底布袋，收束单一袋口","字书义","form-and-meaning"],
    ["gui-vessel","gui-vessel-oracle","盛谷物的簋","低圈足圆腹双耳青铜簋，手将煮熟谷物盛入器中","本义","form-and-meaning"],
    ["ritual-prayer", "ritual-prayer-oracle", "祝祷、祝告；主持祝祷的人；祝愿。", "跪坐祝祷者合掌开口，面对神主", "构形", "form-and-meaning"],
    ["ascend-offer", "ascend-offer-oracle", "登上、升进；古指登台奉献祭品。", "手捧盛黍的高足豆，沿阶登上祭坛", "文例示意", "form-and-meaning"],
    ["welcome-guest", "welcome-guest-oracle", "宾客；以礼待客；古亦指赠送。", "来客走到屋檐下，主人出门行礼迎接", "构形", "form-and-meaning"],
    ["burial", "burial-oracle", "埋葬；安葬死者。", "以席裹覆的遗体随承床缓缓放入墓坑，覆土安葬", "构形示意", "form-and-meaning"],
    ["annual-rite", "annual-rite-oracle", "祭祀；商代也以每轮周祭为一年。", "祭礼随时节周而复始，以一轮表示一年", "字义示意", "form-and-meaning"],
    ["ancestor-table", "ancestor-table-oracle", "祖先；祖父；始祖。古文字构形有陈肉于俎祭祀之说。", "将祭品陈放于有脚的俎，示意一种构形解释", "构形示意", "form-and-meaning"],
    ["marriage", "marriage-oracle", "男子娶妻；迎娶。", "新人同席持合卺酒器，示意《礼记·昏义》婚礼", "文例示意", "wedding-ritual"],
    ["ritual-pyre", "ritual-pyre-oracle", "上帝、天帝；帝王；甲骨文亦用作禘祭的禘。", "河边郊地成束柴薪燃起，示意卜辞中向河神行禘祭", "文例示意", "form-and-meaning"],
    ["border-state", "border-state-oracle", "邦国、诸侯国；疆域。", "两处聚落间的田界植树，表现邦国疆域", "构形", "form-and-meaning"],
    ["clan-banner", "clan-banner-oracle", "部族、宗族、同宗之人；群族。", "同一部族的成员从各处向共同的旗帜聚拢", "字义示意", "form-and-meaning"],
    ['holding', 'holding-oracle', '执持', '手伸向禾秆，握住并提起', '构形', 'form-and-meaning']
  ]);

  group('meaning-scenes-body.js', [
    ["variant-travel","variant-travel-oracle","军旅；随行；旅行。","旗帜下三人相随，布旗迎风飘扬","构形示意","form-and-meaning"],
    ["variant-firewood","variant-firewood-oracle","新鲜、初有；古义为砍木取薪。","木柴被劈开，露出新鲜的木质断面","构形示意","form-and-meaning"],
    ["variant-scatter","variant-scatter-oracle","分开；散开；不集中。古文字有清除草木之说。","手持木耙将成簇枝叶向两侧分开","构形示意","form-and-meaning"],
    ["variant-race","variant-race-oracle","竞争；争先。学者有并肩竞逐的构形解释。","两个头戴饰带的人并肩奔跑","构形示意","form-and-meaning"],
    ["variant-wildgrass","variant-wildgrass-oracle","草莽、野草；广阔；粗率。","犬穿行在高低层叠的野草之间","构形示意","form-and-meaning"],
    ["variant-stonecook","variant-stonecook-oracle","众多；庶民；古义与烹煮有关。","火焰加热石板，石板上的食物冒出热气","构形示意","form-and-meaning"],
    ["variant-brushox","variant-brushox-oracle","侵入；逐渐进逼。早期构形有刷洗牛的解释。","人物用刷帚沿牛背轻轻刷洗，水滴落下","构形示意","form-and-meaning"],
    ["variant-lord","variant-lord-oracle","诸侯；侯爵。古义为射侯，即供射礼使用的靶。","架上垂下张布箭靶，布面随风轻动","构形示意","form-and-meaning"],
    ["variant-climb","variant-climb-oracle","登上；乘坐；四匹马牵引的车为一乘。","人物攀上树杈，双脚踏住粗枝","构形示意","form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["variant-westnest", "variant-westnest-oracle", "西方；早期有鸟巢及鸟归巢的解释。", "夕阳下鸟收拢双翼，归入枝杈间的巢", "构形示意", "form-and-meaning"],
    ["variant-beside", "variant-beside-oracle", "旁边；广泛；其他。", "主屋旁另有一舍，人物从侧屋门中走来", "文例示意", "ancient-example"],
    ["variant-pairbags", "variant-pairbags-oracle", "同类；成组；古国名；姓。", "两只束口布袋并列，手把第二只放到第一只旁", "构形示意", "form-and-meaning"],
    ["variant-migrate", "variant-migrate-oracle", "迁移；搬迁；调任。", "携带家中包裹的两人沿道路向新聚落行进", "字义示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["variant-discontinue", "variant-discontinue-oracle", "废除；停止；替代。", "两人原本立在相齐的平台，一人缓步下阶", "构形示意", "form-and-meaning"],
    ["variant-yu-pipes", "variant-yu-pipes-oracle", "在；向；往。早期构形有竽管或吁气之说。", "人物双手持竽，吹入气流，竽管参差成列", "构形示意", "form-and-meaning"],
    ["variant-covenant", "variant-covenant-oracle", "立盟誓；结盟；盟约。", "两位使者在礼案前奉持盟约简册、相向行礼", "字义示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["canonical-hidden-vessels", "canonical-hidden-vessels-oracle", "区域；区别；古有收藏、隐匿之义。", "将三只小陶器藏入一只带盖木匣中", "构形示意", "form-and-meaning"],
    ["canonical-resounding-valley", "canonical-resounding-valley-oracle", "广大；扩充、弘扬。早期有声音宏大之义。", "山谷中人张口呼喊，回声随山势向远处扩展", "字义示意", "form-and-meaning"],
    ["canonical-fine-rain", "canonical-fine-rain-oracle", "微小；轻视；无。", "细雨落在池中浮叶与水面，细小雨点泛出微圈", "文例示意", "ancient-example"]
  ]);

  group('meaning-scenes-body.js', [
    ["variant-longhair","variant-longhair-oracle","长久、长度；长者，年长；生长。","长发老人拄杖行走，发丝垂至肩背","构形示意","form-and-meaning"],
    ["variant-droopinghair","variant-droopinghair-oracle","柔弱下垂；冉冉，渐渐；姓。","柔软长须被手轻拂后沿两颊下垂","字书义","form-and-meaning"],
    ["variant-eyeinspect","variant-eyeinspect-oracle","察看、反省；节省或省去；行政区域。","人俯身细察草木，视线与手指聚在幼苗","文例示意","form-and-meaning"],
    ["variant-girdle","variant-girdle-oracle","古代束在腰间的大带；引申指绅士、乡绅。","衣袍外束上宽绅带，两端衣带垂下","字书义","form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["variant-mourning","variant-mourning-oracle","丧失；丧亡；丧事、哀悼。","丧礼中的亲属披素服在灵前低头哀悼","字书义","form-and-meaning"],
    ["variant-officialholding","variant-officialholding-oracle","持握；拘执；执掌、执行。","古代执事者双手持起木制笏板","文例示意","form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["variant-openingdoor","variant-openingdoor-oracle","打开；开始；启发；禀告。","手推开单扇木门，逐渐显露庭院和光线","构形示意","form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["sealextra-pagehead","sealextra-pagehead-oracle","古指头部；今指书页、一页纸。","跪坐者低首行礼，头部和短小身形清楚对照","构形示意","form-and-meaning"],
    ["sealextra-seven","sealextra-seven-oracle","数词，六与八之间。","手将贝壳计数物排成上四下三，合为七枚","文例示意","form-and-meaning"]
  ]);

  group('meaning-scenes-objects.js', [
    ["variant-change", "variant-change-oracle", "更换、改变；继承；更加。", "两位官员交接木牍，示意继任职事。", "文例示意", "ancient-example"],
    ["variant-levy", "variant-levy-oracle", "责任；要求、责问。西周金文中用于赋税。", "农人交纳袋装粮食，收纳者记账，示意古代赋税。", "文例示意", "ancient-example"],
    ["variant-drawpattern", "variant-drawpattern-oracle", "描绘、图画；划分界限；计划。", "手执笔沿着帛面描绘弧形图案。", "构形示意", "form-and-meaning"],
    ["variant-equipped", "variant-equipped-oracle", "准备、具备；全部；防备。", "将行囊、水葫芦和叠放的布包备齐。", "字义示意", "form-and-meaning"],
    ["variant-casket", "variant-casket-oracle", "匣、盒；包含、容纳；书信。", "铜镜收进镜匣，盒盖合拢，示意容纳义。", "字义示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-objects.js', [
    ["variant-orchid", "variant-orchid-oracle", "喜爱、悦服；美好；讨好。", "人物拿起开花兰草，赏其芳香。", "文例示意", "ancient-example"],
    ["variant-admonish", "variant-admonish-oracle", "警戒；告诫；戒除。", "老者向后辈展开简册，指示书中的告诫。", "文例示意", "ancient-example"],
    ["variant-ear-cord", "variant-ear-cord-oracle", "连接、联结；结合、联合。", "丝绳穿连小饰物，挂在耳边。", "构形示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-objects.js', [
    ["exact-moonscribe", "exact-moonscribe-oracle", "霸主、称霸；古文字又表示月相。", "夜空月光渐盈，执笔者记录月相日期。", "文例示意", "ancient-example"],
    ["exact-bedside", "exact-bedside-oracle", "殷商；盛大、深切；古义有病痛重之说。", "病人卧床护住腹部，照顾者在旁问候。", "文例示意", "ancient-example"],
    ["exact-finishedrobe", "exact-finishedrobe-oracle", "结束、完成；士卒；去世。", "将缝好的衣服袖口向内折叠，再折整衣身。", "构形示意", "form-and-meaning"],
    ["exact-endmusic", "exact-endmusic-oracle", "终止、完毕；究竟；竟然。", "琴曲奏至末音，琴师抬手，余音渐止。", "字书义", "form-and-meaning"]
  ]);

  group('meaning-scenes-objects.js', [
    ["exact-kitchenedge", "exact-kitchenedge-oracle", "刀口、锋缘。", "厨刀切过蔬菜，浅色刀缘清楚可见。", "构形示意", "form-and-meaning"],
    ["exact-paired-bones", "exact-paired-bones-oracle", "聚集、屯驻；艰难；甲骨卜辞用作卜骨计量单位。", "四对经过整理的肩胛骨陆续摆放，表示卜骨计量。", "文例示意", "ancient-example"],
    ["exact-order-scroll", "exact-order-scroll-oracle", "次第、顺序；第二、次等；停驻。", "三人按先后次序传递一卷公文。", "文例示意", "ancient-example"],
    ["exact-hearing", "exact-hearing-oracle", "听不到声音；听力缺失。", "铃声响起时听者未转身，另一位人物以手势交流。", "字义示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-nature.js', [
    ["variant-depth","variant-depth-oracle","水深；引申为深切、深入。","水边人物把系绳石坠逐渐放入深潭","字义示意","form-and-meaning"],
    ["variant-daylight","variant-daylight-oracle","白天，从日出到日落之间。","白昼时太阳移过天空，木表在地面的影子随之移动","字义示意","form-and-meaning"],
    ["mo","moOracle","太阳将落，天色将暗。","夕阳逐渐沉入草木之间","构形","cuhk-mo"]
  ]);

  group('meaning-scenes-nature.js', [
    ["variant-dun-vessel","variant-dun-vessel-oracle","敦厚；敦促；古读 duì，是盛黍稷的食器。","揭开青铜敦的器盖，露出热腾腾的谷物","字义示意","form-and-meaning"],
    ["variant-difficulty","variant-difficulty-oracle","困难、艰难；困苦。","风雨中守望者在鼓旁击鼓示警","构形示意","form-and-meaning"],
    ["variant-display-goods","variant-display-goods-oracle","陈列、陈设；商铺；放纵；大写数字四。","双手将织席展开，旁边备有低几","文例示意","ancient-example"]
  ]);

  group('meaning-scenes-nature.js', [
    ["branch-chou-date","branch-chou-date-oracle","十二地支第二位，用于纪日、纪年等。","手指点选十二个纪日标记中的第二个","纪日示意","ancient-example"],
    ["branch-hai-date","branch-hai-date-oracle","十二地支第十二位，古可纪日、纪时。","夜色下，纪日标记移向地支循环的最后一位","纪日示意","ancient-example"],
    ["branch-xu-date","branch-xu-date-oracle","十二地支第十一位，用于纪日、纪年等。","铜鼎旁放置三月纪日示意牌，标出地支第十一位","文例示意","ancient-example"],
    ["stem-wu-date","stem-wu-date-oracle","十天干第五位，古可纪日及用作祖先庙号。","甲骨旁放置天干纪日标记，手选第五位","文例示意","ancient-example"]
  ]);

  group('meaning-scenes-body.js', [
    ["ritual-recommend","ritual-recommend-oracle","荐献、进献；引荐、推荐。","双手捧着盛放供物的器皿，缓缓陈放在祭案上","文例示意","form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["dig-earth-caves","dig-earth-caves-oracle","陶土烧成的器物；制陶。古形有俯身掏挖洞穴之说。","阶梯状土山旁，两人俯身挖掘，掏出上下两个土穴","构形示意","form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["shield-display", "shield-display-oracle", "盾牌；古代用于遮护身体的器具。", "人物从木架上取下方盾，转至身前，显示盾面遮护身体。", "构形示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["single-clan", "single-clan-oracle", "一个；单独。古文字单也用作族名、国名。", "从一排陶器中拿出一件，单独摆放，示意单独、一个的义项。", "字义示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["court-govern", "court-govern-oracle", "古义有治理、君主、官长、法则；也表示罪刑。今亦读pì，如开辟。", "厅堂内官长坐于案前听取来人陈报，接过文书审阅，示意治理。", "文例示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["call-hu", "call-hu-oracle", "古义为呼叫、召唤；后来多用作语气助词，表示疑问、感叹等。", "一人手拢在嘴边高声呼唤，远处的听者回身并走近。", "字义示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["hold-implement", "hold-implement-oracle", "古指兵器；也指士兵、军队。", "双手从架上捧起一件古代仪仗器物，示意手持兵械的古义。", "构形示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["standing-upright", "standing-upright-oracle", "站立；竖立；建立。", "蹲着的人缓缓起身，将身体站直、两脚踏在地面上、双臂舒展。", "构形示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["restless-dog", "restless-dog-oracle", "古指犬狂躁；引申指失常、猛烈、狂放。", "一只犬在空地上惊躁地来回走动，尾巴和耳朵姿态不断变化。", "字义示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["leave-seat", "leave-seat-oracle", "向后移动；离开、退出。", "一位宾客在低食案前起身，离开席垫，走向厅门。", "构形示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["boundary-plant", "boundary-plant-oracle", "草木丰茂，丰姿；古文字丰也可作封的初文。现代“丰富”的丰另是豐的简化字。", "界线上两株小树，枝上渐生叶片，呈丰茂之状。", "字义示意", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["bone-support","bone-support-oracle","骨头；支撑身体的坚硬组织。","骨骼模型弯曲手臂，右侧放大显示两端骨节相互支撑。","构形示意","form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["hui-thread-whorl","hui-thread-whorl-oracle","仁爱、恩惠；给予好处。初文「叀」有纺轮的构形解释。","三股丝线逐渐在纺轮轴上收束，示意惠的初文「叀」","构形示意","whorl-form"]
  ]);

  group('meaning-scenes-body.js', [
    ["neck-high", "neck-high-oracle", "高；过甚；古字书亦释人的颈项。", "人物微微仰首，颈部随头部抬起而伸展。", "字书义", "form-and-meaning"],
    ["stem-calendar", "stem-calendar-oracle", "十天干的第七位，用以纪日、纪年；又指年龄。", "日历示意：书写者依次标记十枚竹签，标出第七位。", "字义示意", "form-and-meaning"],
    ["big-speaking", "big-speaking-oracle", "古义为大言；又用作国名、朝代名、姓氏。", "一人挥袖向听者大声说话，听者专注聆听。", "字书义", "form-and-meaning"],
    ["luo-river", "luo-river-oracle", "洛水，古水名；亦用于洛阳、洛邑等地名。", "河流在坡岸和田野间流动，近岸细浪与远处支流相接。", "字义示意", "form-and-meaning"],
    ["lead-by-hand", "lead-by-hand-oracle", "率领；统帅；主帅。古字亦用于佩巾。", "前行的人回身伸手，引导同伴越过不平的道路。", "字义示意", "form-and-meaning"],
    ["frontier-village", "frontier-village-oracle", "边郊；边邑；引申为浅陋、鄙陋。", "城墙之外是田地与架空粮仓，农人将收获的谷物运至仓边。", "构形示意", "form-and-meaning"],
    ["stone-stairs", "stone-stairs-oracle", "台阶、阶梯；引申为级别、次序。", "人物将脚踏在相邻台阶上，由低处逐级向上登台。", "本义", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["sprout-curve", "sprout-curve-oracle", "十天干的第二位；又表示顺序第二。", "嫩芽穿过土层，弯曲的茎慢慢伸出地面。", "字书义示意", "form-and-meaning"],
    ["coil-cord", "coil-cord-oracle", "自己、自身；天干第六位。古文字构形有屈曲丝绳之说。", "手牵丝绳，将散着的绳索绕成连续曲折的形状。", "构形示意", "form-and-meaning"],
    ["coiled-serpent", "coiled-serpent-oracle", "十二地支的第六位，巳时为上午九时至十一时。", "一条小蛇沿地面蜿蜒爬行，停下后身体自然盘曲。", "构形示意", "form-and-meaning"],
    ["stem-nine", "stem-nine-oracle", "天干的第九位；古人又将天干用于先祖的称号。", "人将盛有谷物的铜礼器安放在祭案上，旁边有先祖名的木主。", "文例示意", "form-and-meaning"],
    ["platform-base", "platform-base-oracle", "天干第三位。古文字形有器物底座、高台等解释。", "器皿缓缓落入有足的木质底座，稳稳放在上方。", "构形示意", "form-and-meaning"],
    ["wood-chisel", "wood-chisel-oracle", "艰辛、辛辣；天干第八位。早期形有凿形工具之说。", "木工手持凿子处理木料，木屑从木面槽口落下。", "构形示意", "form-and-meaning"],
    ["stem-cycle-end", "stem-cycle-end-oracle", "天干第十位，又用于纪日、纪年及先祖名号。", "书写者查看先前刻有纹路的骨片，在竹签上记下日次。", "文例示意", "form-and-meaning"],
    ["utter-word", "utter-word-oracle", "说、称作；常用于引出所说的话。", "侧面人脸张口发声，气息线条由口中轻轻伸出。", "本义", "form-and-meaning"],
    ["meet-traveler", "meet-traveler-oracle", "相遇、碰上；引申为迎接。", "两位旅人从不同道路走来，走近后停下，彼此招手致意。", "本义", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["above-line", "above-line-oracle", "上方、高处；上升；在尊位者。", "小鸟振翅飞起，最后停在横伸的树枝上方。", "本义", "form-and-meaning"],
    ["below-line", "below-line-oracle", "下方、低处；下降；后来、在下者。", "水平水面上浮着小舟，游鱼向水下更深处潜游。", "本义", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["two-standing", "two-standing-oracle", "并立；并行；一同；又表示且。", "两人走近，肩并肩正面站立在同一地面。", "本义", "form-and-meaning"],
    ["earthly-third", "earthly-third-oracle", "地支第三位，用于干支纪年、纪日、纪时；又有敬义。", "依次排列十二地支签，将第三枚寅签从签列取出，与纪日竹签并列。", "字义示意", "form-and-meaning"],
    ["ritual-seat", "ritual-seat-oracle", "古义屈膝坐；古礼中代先人受祭的活人；后借指遗体。", "身着礼服的人屈膝坐于几上，同席祭品与坐具清楚可见。", "本义", "form-and-meaning"],
    ["open-birdnet", "open-birdnet-oracle", "鸟网；张网；包括、排列，亦指丝织品。", "飞来的鸟在绳网中部落停，翅膀收拢，网眼轻轻承住鸟身。", "本义", "form-and-meaning"],
    ["mountain-valley", "mountain-valley-oracle", "山谷，两山之间的低地；引申为水流汇聚之处。", "高低两座山之间形成低狭谷地，细泉沿谷口流出。", "本义", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["auspicious-ram", "auspicious-ram-oracle", "吉祥、福善；古形由羊与示组成。", "羊在祭台旁，礼者把盛物的铜器安放于祭台上，表现祈福之意。", "构形示意", "form-and-meaning"],
    ["cooperative-lift", "cooperative-lift-oracle", "起身、兴起；兴旺；兴致。繁体为興。", "两人俯身握住木桶，两双手共同托举，木桶随人起身而升高。", "构形示意", "form-and-meaning"],
    ["linked-hook", "linked-hook-oracle", "勾连、弯曲；后又表示句子。", "手提铜铃，将铃上弯钩与上方悬钩勾连，松手后铜铃挂起。", "本义", "form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["distinct-appearance", "distinct-appearance-oracle", "不同、殊异；感到惊讶。今简化为「异」。", "两旁人物正面站立，中间人物的面貌有别，两手缓缓上举，表现特异。", "构形示意", "form-and-meaning"],
    ["gan-riverbank","gan-riverbank-oracle","古义之一：河岸。","木料轻放在河边岸上，清水在岸旁泛起细波。","文例示意","ancient-example"]
  ]);

  group('meaning-scenes-body.js', [
    ["silk-unroll","silk-unroll-oracle","丝织品；古时亦用作书写材料。","一手稳住丝帛卷，另一手展开并提起帛面，丝织品随之垂褶。","本义","form-and-meaning"],
    ["hollow-tripod","hollow-tripod-oracle","古代煮食的炊器，三足中空，与器腹相通。","陶鬲架在火上，三只袋状空足与器腹连成一体，口中谷物渐热。","本义","form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["child-study","child-study-oracle","年幼的人；儿童。古时还用于称奴仆等。","曹全碑“君童齔好學”：幼年学童坐在竹简前，执笔学习，长者指点。","文例示意","ancient-example"]
  ]);

  group('meaning-scenes-body.js', [
    ["leather-stretch","leather-stretch-oracle","加工后的皮革；引申为改变、革新。","两手牵紧木架两侧的系绳，革片展平，呈现皮革的边缘形状及质地。","本义示意","form-and-meaning"]
  ]);

  group('meaning-scenes-body.js', [
    ["jade-play","jade-play-oracle","玩赏、把玩；后来也表示摆弄、做、奏乐等。","双手托持长形玉器并轻轻转动，呈现两手持玉、把玩玉器的构形。","本义示意","form-and-meaning"],
    ["jade-qi-display","jade-qi-display-oracle","古代斧钺类器物，也用作礼仪器物；后来表示亲属、忧伤等。","礼案上一块古代玉礼器随遮布揭开显露，呈现礼仪器物的轮廓。","本义示意","form-and-meaning"],
    ["field-passage","field-passage-oracle","经过、经历；引申为过去的事、依次、遍及。","行人沿田间小径从两株谷禾之间走过，脚步与禾形对应。","本义示意","form-and-meaning"],
    ["grain-case","grain-case-oracle","劫掠、侵扰；也指实施劫掠的人。","居民捧空粮篮向官员陈述失粮，官员记录案情，表现寇盗之患。","本义示意","form-and-meaning"],
    ["river-edge-walk","river-edge-walk-oracle","旁边、边缘；引申为边境、边远地区。","行人沿河岸小径缓步而行，岸与水分界清楚。","本义示意","form-and-meaning"],
    ["formal-respect","formal-respect-oracle","端庄的仪容、合宜的举止；引申为仁义、道义和正当。","两人相见，举手作揖，俯身致敬，再端身相对。","古义示意","form-and-meaning"],
    ["beard-stroke","beard-stroke-oracle","胡须、面部的毛发；也表示等待、应当或必须。","长须从下颌垂下，男子抬手捋须，显出面毛形态。","本义示意","form-and-meaning"],
    ["covered-vessel-hai","covered-vessel-hai-oracle","伤害、损害；也指祸害。早期字形有器盖相合等解释。","手持器盖缓缓扣在器皿上，示意早期构形的器盖相合说。","构形一说","form-and-meaning"],
    ["fear-dream","fear-dream-oracle","害怕、畏惧；也表示敬畏、尊重。","睡梦中出现令人惊恐的身影，男子惊醒后仰身退避，表现畏惧。","本义示意","form-and-meaning"],
    ["jade-bi-offering","jade-bi-offering-oracle","中间有圆孔的扁圆形玉器，古代用于礼仪、祭祀和赠礼。","双手从礼台捧起扁圆的玉璧，翻转为正面示出中心小孔，表现进献玉器。","本义示意","form-and-meaning"]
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

  group('meaning-scenes-body.js', [
  [
    "ceremonial-arrival",
    "ceremonial-arrival-oracle",
    "武事；勇武。与文相对；也是古代君王的谥号。",
    "古代礼仪陈设旁，一位来客向前行走，继而止步；示意戈与足两个古文字构件。",
    "构形示意",
    "form-and-meaning"
  ],
  [
    "ritual-display",
    "ritual-display-oracle",
    "古指兵器，后引申为武事、军旅；也用于古族名。",
    "展陈中的古器物逐渐显露，分别示意戈、盾的形象及戎的两个构件。",
    "构形示意",
    "form-and-meaning"
  ]
]);

  async function load(id) {
    await Promise.all([loadScript('meaning-scene-player.js'), loadScript(scenes.get(id).bundle)]);
    const scene = window.ANCIENT_MEANING_SCENES?.[id];
    if (!scene?.draw || !window.AncientMeaningPlayer) throw new Error(`Missing meaning scene: ${id}`);
    return scene;
  }

  return { get: (id) => scenes.get(id), entries: () => scenes.entries(), load };
})();
