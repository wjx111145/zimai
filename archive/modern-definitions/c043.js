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
    ["𧮫",null,"1","06083","谷 ","7","0","0","ㄐㄩㄝˊ","  ",null,"jué",null,null,null,"[名]\n口上彎曲的地方。《說文解字．谷部》：「𧮫，口上阿也。」清．段玉裁．注：「口上阿，謂口吻已上之肉，隨口卷曲。」\n[形]\n笑的樣子。《廣韻．入聲．藥韻》：「𧮫，笑貌。」",null,null]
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
