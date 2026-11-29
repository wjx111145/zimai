// 中華民國教育部（Ministry of Education, R.O.C.）。《重編國語辭典修訂本》
// （版本編號：2015_20260929）網址：https://dict.revised.moe.edu.tw/
// CC BY-ND 3.0 臺灣 https://creativecommons.org/licenses/by-nd/3.0/tw/
// 教育部原始使用說明與資料版本見本目錄的 SOURCES.md。
// 本檔由 tools/import-modern-definitions.py 生成，保留來源選錄列的欄位原值。
(() => {
  const source = 'https://dict.revised.moe.edu.tw/search.jsp?md=1&word=';
  const label = '中華民國教育部《重編國語辭典修訂本》';
  const definitions = Object.assign(Object.create(null), {});
  const rows = [
    ["𩱚",null,"1","00986","鬲 ","23","13","1","ㄆㄨ","語音 ",null,"pū",null,null,null,"[動]\n食物煮沸時，溢出湯汁。如：「米湯𩱚出來了，快熄火吧！」","(二)（讀音）ㄅㄛˊ bó（00086）",null]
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
