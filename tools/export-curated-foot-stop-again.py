#!/usr/bin/env python3
"""Export exact bronze/clerical archive witnesses for 足、止、又; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[
 ('tongue-bronze','舌','c025','bronze-34_F074','bronze-8.woff2',0,'739e234454ab1a30d81af9ac34ebb34d8b8cfe62'),
 ('tongue-seal','舌','c025','seal-27_820C','seal-4.woff2',0,'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'),
 ('tongue-clerical','舌','c025','clerical-91_EC26','clerical-11.woff2',1,'f1bc05b56fa0bd230299c7de3ae5576380971eb0'),
 ('foot-clerical','足','c030','clerical-91_EBB5','clerical-18.woff2',0,'93659f2e242cb10ee827cb13606aa338df55abeb'),
 ('stop-bronze','止','c016','bronze-31_E707','bronze-13.woff2',0,'c0fc07216faa28a2c303578092a1098d0f5b27d3'),
 ('stop-seal','止','c016','seal-27_6B62','seal-6.woff2',0,'a6ae0eae12fb82eca27903d7cb30d9241a31be92'),
 ('stop-clerical','止','c016','clerical-91_E83B','clerical-17.woff2',1,'7f785c8e2dd3dd198a21797db0228fe5baf79632'),
 ('again-bronze','又','c006','bronze-31_EEB5','bronze-12.woff2',0,'2d3ad096684e79880038a8e10f59f51508796e39'),
 ('again-seal','又','c006','seal-27_53C8','seal-6.woff2',0,'a6ae0eae12fb82eca27903d7cb30d9241a31be92'),
 ('again-clerical','又','c006','clerical-91_F09D','clerical-16.woff2',0,'29ebbfbf23b98168dd615eeb5372f856a3e20b91')
]
RAW=[
 ('tongue','舌','c025','0146','734c0a1a19851eeea7de01ff6c6fe8f303d8dd2c'),
 ('foot','足','c030','0137','88668edcb83690744d4e79742c9cd5aeb1e7b075'),
 ('stop','止','c016','0097','a9f805e1268d98ff61c436781b319234a91728d8'),
 ('again','又','c006','0196','399b790423fa0c192bf0d16d90e55f42335ea0ba')
]

def js(path):
 text=(ROOT/path).read_text().split(' = ' if 'shards/' in path else 'window.ZimaiWitnessFonts=',1)[1].strip().rstrip(';')
 return json.loads(re.sub(r',\s*}(?=\s*$)','}',text))
def blob(b):
 return hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest()
def write(path,data,check):
 p=ROOT/path
 if check: assert p.read_bytes()==data,path
 else:p.write_bytes(data)
def main(check):
 manifest=(ROOT/'archive/typography/SHA256SUMS.txt').read_bytes().replace(b'\r\n',b'\n')
 assert hashlib.sha256(manifest).hexdigest()=='fd4bc3d07be2384df79cf3241ed40800587bd012a7fdd2582d2a384464d00996'
 hashes={name:digest for digest,name in (line.split() for line in manifest.decode().splitlines())}
 slots=js('archive/witness-fonts.js')
 metadata={}
 for key,char,chunk,num,gitblob in RAW:
  row=next(row for row in js(f'archive/shards/{chunk}.js')[char] if row[0]=='oracle-'+num)
  assert row[1]==0 and row[8]=='CC-BY-4.0' and blob((ROOT/row[7]).read_bytes())==gitblob
  label='甲骨文档案归字摹本 · JGW '+num
  metadata[key+'-oracle']={'image':row[7],'period':'甲骨文','label':label,'source':label+'（oracle-bone-jgw-1203 v0.3）','url':row[6],'license':'CC BY 4.0','assetSource':row[6],'alt':char+'的甲骨文摹本','witnessId':row[0]}
 for key,char,chunk,witness,name,slot,gitblob in RECORDS:
  row=next(row for row in js(f'archive/shards/{chunk}.js')[char] if row[0]==witness)
  period={'bronze':1,'seal':2,'clerical':3}[key.split('-')[-1]]
  assert row[1]==period and row[8]=='CC0-1.0' and not row[7] and slots[char][witness]==slot
  assert sum(w.startswith(witness.split('-')[0]+'-') and n==slot for w,n in slots[char].items())==1
  p=ROOT/'archive/typography'/name
  raw=p.read_bytes()
  assert blob(raw)==gitblob and hashlib.sha256(raw).hexdigest()==hashes[name]
  with TTFont(p) as f:
   g=f.getBestCmap()[ord(char)]
   if slot:
    table=f['GSUB'].table
    feature=next(fr.Feature for fr in table.FeatureList.FeatureRecord if fr.FeatureTag==f'ss{slot:02d}')
    assert len(feature.LookupListIndex)==1
    lookup=table.LookupList.Lookup[feature.LookupListIndex[0]]
    assert lookup.LookupType==1 and lookup.LookupFlag==0
    matches=[sub.mapping[g] for sub in lookup.SubTable if g in sub.mapping]
    assert len(matches)==1 and matches[0]!=g
    g=matches[0]
   gs=f.getGlyphSet();flip=(1,0,0,-1,0,0)
   bounds=BoundsPen(gs);gs[g].draw(TransformPen(bounds,flip))
   x,y,x2,y2=bounds.bounds
   assert x2>x and y2>y
   pen=SVGPathPen(gs);gs[g].draw(TransformPen(pen,flip))
   cmds=pen.getCommands();assert cmds and cmds.startswith('M')
   image=f'assets/glyphs/batch/{key}.svg'
   svg=f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {x2-x} {y2-y}">\n<path fill="#111" d="{cmds}"/>\n</svg>\n'.encode()
   write(image,svg,check)
  label=' · '.join(x for x in (row[4],row[2],row[3]) if x)
  script={1:'金文',2:'小篆',3:'隶书'}[period]
  metadata[key]={'image':image,'period':script,'label':label,'source':f'汉典字形资料 · {label} · 字形 {row[5]}；識印固定版本字体轮廓（{name}，slot {slot}）','url':row[6],'license':'CC0 1.0','assetSource':BASE+name,'alt':f'{label}中的「{char}」{script}字形','witnessId':witness}
 start='// BEGIN GENERATED CURATED FOOT STOP AGAIN GLYPHS'
 end='// END GENERATED CURATED FOOT STOP AGAIN GLYPHS'
 block=start+'\nObject.assign(window.ANCIENT_GLYPHS, '+json.dumps(metadata,ensure_ascii=False,indent=2)+');\n'+end
 p=ROOT/'batch-glyphs.js';orig=p.read_text()
 if check: assert orig[orig.index(start):orig.index(end)+len(end)]==block
 else:
  if start in orig: orig=orig[:orig.index(start)]+block+orig[orig.index(end)+len(end):]
  else: orig=orig.rstrip()+'\n\n'+block+'\n'
  p.write_text(orig)
 print('PASS' if check else 'Generated',len(metadata),'exact pinned archive outlines')
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true');main(parser.parse_args().check)
