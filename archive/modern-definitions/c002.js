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
    ["䏿",null,"1","06288","肉 ","12","8","0","ㄑㄧˇ","  ",null,"qǐ",null,null,null,"[名]\n小腿後肥大的部分。俗稱為「腿肚子」。清．王念孫《廣雅疏證．卷六下．釋親》：「䏿，腨也。」",null,null],
    ["䖵",null,"1","04665","虫 ","12","6","0","ㄎㄨㄣ","  ",null,"kūn",null,null,null,"[名]\n蟲類的總稱。《說文解字．䖵部》：「䖵，蟲之總名也。」清．段玉裁．注：「蟲之總名稱䖵，凡經傳言昆蟲即䖵蟲也。」",null,null],
    ["䟫",null,"1","08514","足 ","12","5","0","ㄔㄥˊ","  ",null,"chéng",null,null,null,"[動]\n支撐。通「撐」。《周禮．冬官考工記．弓人》：「維角䟫之，欲宛而無負弦。」",null,null]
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
