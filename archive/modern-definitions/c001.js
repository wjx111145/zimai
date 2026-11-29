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
    ["㭘",null,"1","06892","木 ","10","6","0","ㄒㄧㄚˊ","  ",null,"xiá",null,null,null,"[名]\n劍匣、劍鞘。《說文解字．木部》：「㭘，劍柙也。」清．王念孫《廣雅疏證．卷八上．釋器》：「㭘，劍削也。」疏證：「凡刀劍室通謂之削，字或作鞘。」",null,null],
    ["㹜",null,"1","11085","犬 ","8","4","0","ㄧㄣˊ","  ",null,"yín",null,null,null,"[動]\n兩隻狗互相咬。《說文解字．犬部》：「㹜，兩犬相齧也。」",null,null],
    ["䀇",null,"1","04162","皿 ","16","11","0","ㄍㄨˇ","  ",null,"gǔ",null,null,null,"[名]\n古代一種烹飪的器具。《說文解字．皿部》：「䀇，器也。」",null,null],
    ["䀠",null,"1","06051","目 ","10","5","0","ㄐㄩˋ","  ",null,"jù",null,null,null,"[形]\n眼睛左右張望的樣子。《說文解字．䀠部》：「䀠，左右視也。」",null,null],
    ["䈰",null,"1","08868","竹 ","16","10","0","ㄕㄠ","  ",null,"shāo",null,null,null,"[名]\n1.用細竹條製成的刷鍋用具。《說文解字．竹部》：「䈰，陳留謂飯帚曰䈰。」\n2.古代盛飯的竹器。《說文解字．竹部》：「䈰，一曰飯器，容五升。」\n3.裝筷子的竹筒。《說文解字．竹部》：「䈰，一曰宋、魏謂箸筩為䈰。」\n4.桶子。如：「水䈰」。",null,null]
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
