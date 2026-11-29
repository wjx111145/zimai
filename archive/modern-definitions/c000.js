// 中華民國教育部（Ministry of Education, R.O.C.）。《重編國語辭典修訂本》
// （版本編號：2015_20260929）網址：https://dict.revised.moe.edu.tw/
// CC BY-ND 3.0 臺灣 https://creativecommons.org/licenses/by-nd/3.0/tw/
// 教育部原始使用說明與資料版本見本目錄的 SOURCES.md。
// 本檔由 tools/import-modern-definitions.py 生成，保留來源選錄列的欄位原值。
(() => {
  const source = 'https://dict.revised.moe.edu.tw/search.jsp?md=1&word=';
  const label = '中華民國教育部《重編國語辭典修訂本》';
  const definitions = Object.assign(Object.create(null), {
  "㐁": [
    {
      "text": "《说文解字》用㐁表示舌头的样子。《集韵》还记了席子、没有光泽和竹子表皮几项意思。",
      "label": "据教育部《異體字字典》㐁条",
      "url": "https://dict.variants.moe.edu.tw/dictView.jsp?ID=78524",
      "reading": "tiàn"
    },
    {
      "text": "读 xī 时，㐁是“西”的一种写法。",
      "label": "据教育部《異體字字典》㐁条",
      "url": "https://dict.variants.moe.edu.tw/dictView.jsp?ID=78524",
      "reading": "xī"
    }
  ],
  "㐭": [
    {
      "text": "㐭（lǐn）指储藏粮食的仓房。它是“廩”（简体“廪”）的古字。《说文解字》以㐭为字头，把廩列为它的异体。",
      "label": "据教育部《異體字字典》㐭条",
      "url": "https://dict.variants.moe.edu.tw/dictView.jsp?ID=57796",
      "reading": "lǐn"
    }
  ],
  "㚕": [
    {
      "text": "㚕表示“大”。《说文解字》把字形里的“大”视为表义部件，把“弗”视为声符。",
      "label": "据教育部《異體字字典》㚕条",
      "url": "https://dict.variants.moe.edu.tw/dictView.jsp?ID=81970",
      "reading": "bì · fú"
    }
  ]
});
  const rows = [
    ["㕙",null,"1","06175","厶 ","15","13","0","ㄐㄩㄣˋ","  ",null,"jùn",null,null,null,"[名]\n狡兔，或泛指兔子。《玉篇．兔部》：「㕙，狡兔。」宋．吳潛〈賀新郎．汲水驅炎熱〉詞：「玉㕙擣藥何時歇。幾千年，陰晴隱現，團圓虧缺。」",null,null],
    ["㫃",null,"1","10984","方 ","6","2","0","ㄧㄢˇ","  ",null,"yǎn",null,null,null,"[形]\n旌旗隨風飛揚的樣子。《說文解字．㫃部》：「㫃，旌旗之游、㫃蹇之貌。」",null,null]
  ];
  for (const row of rows) {
    const character = row[0];
    const reading = row[11];
    (definitions[character] ??= []).push({
      text: row[15],
      label,
      url: `${source}${encodeURIComponent(`=${character}`)}`,
      reading,
    });
  }
  Object.assign(window.ZimaiModernDefinitions ??= Object.create(null), definitions);
})();
