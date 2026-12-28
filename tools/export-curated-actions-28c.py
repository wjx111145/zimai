#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 速、复、事、引; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[['inviteArrival-oracle', '速', 'c031', 'oracle-41_E980', 'oracle-8.woff2', 0, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'], ['inviteArrival-bronze', '速', 'c031', 'bronze-31_E82D', 'bronze-9.woff2', 0, '059c4f4ea9d5f1e93614399e586ce6919ec03725'], ['inviteArrival-seal', '速', 'c031', 'seal-27_901F', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'], ['inviteArrival-clerical', '速', 'c031', 'clerical-91_E941', 'clerical-12.woff2', 2, '5691cd4f86601da146837919fde5593d245b04f7'], ['returnHome-oracle', '復', 'c011', 'oracle-41_E9B5', 'oracle-21.woff2', 1, 'e3fd9ef83718f683f991b3510e109db6b5c2d82e'], ['returnHome-bronze', '復', 'c011', 'bronze-31_E941', 'bronze-25.woff2', 0, 'b7a51f531c95347d3b49da8e9b5fb0a33bc4a83b'], ['returnHome-seal', '復', 'c011', 'seal-27_5FA9', 'seal-19.woff2', 0, '697f8ca31d93da16e8a2390d734b7a849f3c28a2'], ['returnHome-clerical', '復', 'c011', 'clerical-91_EA86', 'clerical-32.woff2', 1, 'f7e94c6cb8cc4d410df702c250c49144a12ca393'], ['officeRecords-oracle', '事', 'c003', 'oracle-41_F067', 'oracle-8.woff2', 1, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'], ['officeRecords-bronze', '事', 'c003', 'bronze-31_F0B4', 'bronze-8.woff2', 0, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'], ['officeRecords-seal', '事', 'c003', 'seal-27_4E8B', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'], ['officeRecords-clerical', '事', 'c003', 'clerical-91_F147', 'clerical-11.woff2', 0, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'], ['divertWater-oracle', '引', 'c010', 'oracle-43_F093', 'oracle-11.woff2', 0, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'], ['divertWater-bronze', '引', 'c010', 'bronze-33_F5FF', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'], ['divertWater-seal', '引', 'c010', 'seal-27_5F15', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'], ['divertWater-clerical', '引', 'c010', 'clerical-94_E132', 'clerical-16.woff2', 1, '29ebbfbf23b98168dd615eeb5372f856a3e20b91']]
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
 for key,char,chunk,witness,name,slot,gitblob in RECORDS:
  row=next(row for row in js(f'archive/shards/{chunk}.js')[char] if row[0]==witness)
  period={'oracle':0,'bronze':1,'seal':2,'clerical':3}[key.rsplit('-',1)[1]]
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
  script={0:'甲骨文',1:'金文',2:'小篆',3:'隶书'}[period]
  metadata[key]={'image':image,'period':script,'label':label,'source':f'汉典字形资料 · {label} · 字形 {row[5]}；識印固定版本字体轮廓（{name}，slot {slot}）','url':row[6],'license':'CC0 1.0','assetSource':BASE+name,'alt':f'{label}中的「{char}」{script}字形','witnessId':witness}
 start='// BEGIN GENERATED CURATED ACTIONS 28 C GLYPHS'
 end='// END GENERATED CURATED ACTIONS 28 C GLYPHS'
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
