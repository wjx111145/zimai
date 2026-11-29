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
    ["𥝌",null,"1","05296","禾 ","5","0","0","ㄐㄧ","  ",null,"jī",null,null,null,"[名]\n因受阻而彎曲，無法往上生長的樹梢。《說文解字．𥝌部》：「𥝌，木之曲頭止不能上也。」",null,null]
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
