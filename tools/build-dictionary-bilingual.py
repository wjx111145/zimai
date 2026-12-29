"""CC-CEDICT exact modern headword fallback with separately licensed Chinese glosses.

Use the pinned MDBG snapshot, not a mutable live lookup. No historical head
or character form is changed. Retain all exact simplified query-head source
lines, including variants and reading distinctions.
"""
import argparse
from collections import defaultdict
from hashlib import sha256
import json
from pathlib import Path
import re
from zipfile import ZipFile

ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'archive/dictionary-bilingual'
ZIP_SHA='9d2d076eacdb4e28a250b43e031ef04d664db3991c6a7edfae4eda4ad26743e4'
TEXT_SHA='0c4bfe13d02e4f0583c56eb8abd196246ffc61a0cbde54a18ad47b813e4c17e8'
VERSION='2026-12-28T09:15:13Z'
# The following Chinese explanations are independently reviewed adaptations
# of the corresponding CC-CEDICT definitions, also CC BY-SA 4.0.
# Tuple: exact source-head set, (reading shown, source pinyin, authored text).
REVIEWED={
 '乓':('乓',[('pāng','pang1','拟声词，模拟物体碰撞时发出的响声。')]),
 '汹':('洶',[('xiōng','xiong1','水势急猛而翻涌；也形容声势或局势剧烈、纷乱。')]),
 '卧':('臥',[('wò','wo4','身体躺下或伏下，如仰卧、俯卧。')]),
 '矾':('礬',[('fán','fan2','矾类矿物盐的名称，常见的有明矾。')]),
 '账':('賬',[('zhàng','zhang4','钱财收支的记录、账单，也指欠下需要偿还的钱。')]),
 '净':('凈淨',[('jìng','jing4','洁净；也表示全部、只剩，或扣除有关部分后的实际数额。在传统戏曲中，净是以花脸为主要特征的男性行当。')]),
 '叁':('叁參',[('sān','san1','数字“三”的大写，常用于金额书写。')]),
 '挎':('挎',[('kuà','kua4','把物品挂在胳膊、肩上或身体侧面携带，如挎包。')]),
 '咪':('咪',[('mī','mi1','呼唤猫时发出的拟声词。')]),
 '艳':('艶艷豓豔',[('yàn','yan4','色彩鲜明、容貌美丽；某些词中与男女情爱有关；古文中也有羡慕之义。')]),
 '凄':('凄悽淒',[('qī','qi1','寒冷刺骨；也形容环境冷落、心情悲伤。')]),
 '着':('着著',[
  ('zhāo','zhao1','下棋走的一步；也指招数、办法。部分口语里还表示同意或放入某物。'),
  ('zháo','zhao2','碰到、受到影响或燃烧；放在动词后，也表示动作获得了结果，如睡着、找着。'),
  ('zhe','zhe5','助词，放在动词等词后，表示动作正在进行或某种状态持续，如站着、门开着。'),
  ('zhuó','zhuo2','穿戴、接触、使用或施加，如着装、着陆、着手。')]),
 '羡':('羨',[('xiàn','xian4','羡慕，因喜爱别人的事物或境遇而希望自己也能拥有。')]),
 '碱':('鹻鹼',[('jiǎn','jian3','化学中与酸相对的一类物质；也可指日常使用的碱性物质，如纯碱。')]),
 '膨':('膨',[('péng','peng2','胀大、鼓起，体积变得比原来更大。')]),
}

def main():
 p=argparse.ArgumentParser(description=__doc__)
 p.add_argument('source',type=Path,help='MDBG cedict_1_0_ts_utf-8_mdbg.zip or path to the pinned ZIP')
 p.add_argument('--check',action='store_true')
 a=p.parse_args()
 raw=a.source.read_bytes();assert sha256(raw).hexdigest()==ZIP_SHA
 with ZipFile(a.source) as z:source=z.read('cedict_ts.u8')
 assert sha256(source).hexdigest()==TEXT_SHA
 lines=source.decode('utf-8').splitlines()
 headers=[l for l in lines if l.startswith('#')]
 assert '#! date='+VERSION in headers and '#! license=https://creativecommons.org/licenses/by-sa/4.0/' in headers
 rows=defaultdict(list);seen=defaultdict(list)
 for line in lines:
  if line.startswith('#'):continue
  m=re.fullmatch(r'(\S+) (\S+) \[([^\]]+)\] (/.*/)',line)
  if m and m[2] in REVIEWED:
   rows[m[2]].append(line);seen[m[2]].append((m[1],m[3],m[4]))
 index={};data={}
 for h,(heads,glosses) in REVIEWED.items():
  assert set(heads)=={r[0] for r in seen[h]},(h,seen[h])
  for _,pinyin,_ in glosses:
   assert any(r[1]==pinyin and not r[2].startswith(('/variant of','/old variant of','/used in','/see ')) for r in seen[h]),h
  assert h!='着' or all(r[1]!='zhu4' for r in seen[h])
  index[h]=[list(heads),'m00']
  data[h]={'glosses':[[reading,text] for reading,_,text in glosses],'sourceRows':rows[h]}
 sep=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
 banner='// CC-CEDICT (MDBG and contributors), 1.0 '+VERSION+'; source lines and adapted Chinese glosses: CC BY-SA 4.0.\n'
 files={OUT/'index.js':banner+'window.ZimaiDictionaryBilingualIndex = '+sep(index)+';\n',
        OUT/'m00.js':banner+'window.ZimaiDictionaryBilingualRows ??= Object.create(null);\nwindow.ZimaiDictionaryBilingualRows["m00"] = '+sep(data)+';\n',
        OUT/'source-extract.txt':'\n'.join(headers+[line for line in lines if any(line.startswith(t+' '+h+' [') for h,(heads,_) in REVIEWED.items() for t in heads)])+'\n'}
 for f,c in files.items():
  if a.check:assert f.read_bytes()==c.encode(),f
  else:f.write_text(c)
 print(json.dumps({'heads':len(index),'completeSourceLines':sum(len(v) for v in rows.values()),'sourceVersion':VERSION}))
if __name__=='__main__':main()
