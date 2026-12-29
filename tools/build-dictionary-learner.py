"""Reviewed modern-query lookup to the fixed MOE Concised dictionary.
Preserve every column and every source pronunciation; separate multiple
modern traditional forms rather than mapping/merging historical heads.
"""
import argparse
from collections import defaultdict
from hashlib import sha256
from io import BytesIO
import json
import re
from pathlib import Path
from zipfile import ZipFile
import openpyxl
ROOT=Path(__file__).resolve().parent.parent
ZIP='dict_concised_2014_20260929.zip'
ZIP_SHA='5bab99dac44ad7a6ccdcf481e770e8aca05ede7445c4cc25b8199e0e5df64cf2'
GUIDE_SHA='0bb35da2444915b3b747e57b0b5833698b54dc439edb0e3b2873bef74bb259b6'
UNIHAN_SHA='3f23cd71872633f3350875d25bd388e83b60fa71807634c9a600ec26f38a68ab'
# Explicit human-reviewed contemporary crosswalk. Some canonical Taiwan heads
# are written differently from the appendix variant, backed by reciprocal Unihan.
# Source heads with independent sense content only (including all pronunciations
# and source reference rows for that head). No compound-only lookup added.
REVIEWED={
'开':'開','历':'歷曆','术':'術','饥':'飢饑','兰':'蘭','汇':'匯彙','发':'發髮','当':'當噹',
'团':'團糰','伪':'偽','众':'眾','冲':'沖衝','产':'產','决':'決','尽':'盡儘','纤':'纖縴',
'坛':'壇罈','坝':'壩','苏':'蘇囌','园':'園','呐':'吶','佣':'佣傭','闲':'閒閑',
'厕':'廁','侣':'侶','屉':'屜','弥':'彌瀰','线':'線','荡':'蕩','药':'藥','树':'樹',
'战':'戰','骂':'罵','哗':'嘩','钟':'鍾鐘','钩':'鉤','须':'須鬚','说':'說','绝':'絕',
'换':'換','获':'獲穫','恶':'惡噁','唤':'喚','赃':'贓','钻':'鑽','胰':'胰','脏':'臟髒',
'阅':'閱','悦':'悅','绿':'綠','摆':'擺襬','签':'簽籤',
'别':'別','囱':'囪','挣':'掙','厘':'厘釐','竖':'豎','奖':'獎','涣':'渙','绣':'繡',
'酝':'醞','厢':'廂','虚':'虛','睁':'睜','脱':'脫','盗':'盜','焕':'煥','淀':'澱',
'窑':'窯','绷':'繃','锈':'鏽','锐':'銳','税':'稅','筝':'箏','奥':'奧','谣':'謠',
'摇':'搖','蜕':'蛻','颓':'頹','毁':'毀','遥':'遙','韵':'韻','墙':'牆','蕴':'蘊',
'横':'橫','踪':'蹤','凛':'凜','颜':'顏','潜':'潛','橱':'櫥','篱':'籬','缰':'韁','鳄':'鱷'
}
def load(p):return json.loads(p.read_text().split(' = ',1)[1].rstrip(';\n'))
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);p.add_argument('norms',type=Path);p.add_argument('--check',action='store_true');a=p.parse_args()
 raw=(a.source/ZIP).read_bytes();assert sha256(raw).hexdigest()==ZIP_SHA
 assert sha256((ROOT/'archive/dictionary-learner/MOE-usage.pdf').read_bytes()).hexdigest()==GUIDE_SHA
 uv=(a.norms/'Unihan_Variants.txt').read_bytes();assert sha256(uv).hexdigest()==UNIHAN_SHA
 variants=defaultdict(dict)
 for l in uv.decode().splitlines():
  if l.startswith('U+'):
   cp,k,values=l.split('\t')
   if k in ('kTraditionalVariant','kSimplifiedVariant'):variants[chr(int(cp[2:],16))][k]=[chr(int(v[2:],16)) for v in values.split()]
 for h,targets in REVIEWED.items():
  for t in targets:
   if h!=t:assert t in variants[h]['kTraditionalVariant'] and h in variants[t]['kSimplifiedVariant'],(h,t)
  assert h not in load(ROOT/'archive/dictionary-only/index.js') and h not in load(ROOT/'archive/dictionary-xref/index.js')
 with ZipFile(BytesIO(raw)) as z:
  book=openpyxl.load_workbook(BytesIO(z.read(ZIP.replace('.zip','.xlsx'))),read_only=True,data_only=True)
 sheet=book['辭典匯出_1150929'];fields=list(next(sheet.iter_rows(values_only=True)))
 assert len(fields)==15 and fields[0]=='字詞名' and fields[13]=='釋義'
 wanted=set(''.join(REVIEWED.values()));by=defaultdict(list);numbers={}
 for r in sheet.iter_rows(min_row=2,values_only=True):
  if r[0] in wanted:
   row=list(r);assert len(row)==15 and isinstance(row[1],str) and isinstance(row[13],str) and row[13].strip();assert row[1] not in numbers
   by[row[0]].append(row);numbers[row[1]]=row[0]
 index={};shards=defaultdict(dict)
 for h,targets in REVIEWED.items():
  assert all(by[t] for t in targets),(h,targets)
  rows=[r for t in targets for r in by[t]]
  # No count if the whole group is only a "see [compound]" or bare reference.
  assert any(not r[13].strip().startswith('→') and not re.fullmatch(r'同「[^」]+」。?',r[13].strip()) for r in rows),(h,targets)
  chunk=f'l{ord(h)%8:02x}';index[h]=[list(targets),chunk];shards[chunk][h]=rows
 serial=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':'))
 prefix='// 中華民國教育部《國語辭典簡編本》2014_20260929；CC BY-ND 3.0 臺灣。原始完整欄位。\n'
 out=ROOT/'archive/dictionary-learner'
 files={out/'index.js':prefix+'window.ZimaiDictionaryLearnerIndex = '+serial(index)+';\n'}
 for k,rows in sorted(shards.items()):files[out/(k+'.js')]=prefix+'window.ZimaiDictionaryLearnerRows ??= Object.create(null);\nwindow.ZimaiDictionaryLearnerRows['+serial(k)+'] = '+serial(rows)+';\n'
 if a.check:
  assert set(out.glob('*.js'))==set(files)
  for f,c in files.items():assert f.read_text()==c,f
 else:
  for f,c in files.items():f.write_text(c)
 print(json.dumps({'heads':len(index),'source_rows':sum(len(rows) for shard in shards.values() for rows in shard.values()),'fields':fields},ensure_ascii=False))
if __name__=='__main__':main()
