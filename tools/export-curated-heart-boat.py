#!/usr/bin/env python3
"""Export exact bronze/clerical archive witnesses for 心 and 舟; no tracing."""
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
 ('heart-bronze','心','c011','bronze-33_EB49','bronze-10.woff2',0,'13188351737e6899114a6bc4de3e387dc6f1531e'),
 ('heart-clerical','心','c011','clerical-93_EC45','clerical-14.woff2',1,'3ffd15ab145230e6d7609852507f4035c585e3f8'),
 ('boat-bronze','舟','c025','bronze-33_E317','bronze-13.woff2',0,'c0fc07216faa28a2c303578092a1098d0f5b27d3'),
 ('boat-clerical','舟','c025','clerical-93_E25B','clerical-17.woff2',0,'7f785c8e2dd3dd198a21797db0228fe5baf79632')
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
 metadata={};manifest_records={}
 for key,char,chunk,witness,name,slot,gitblob in RECORDS:
  row=next(row for row in js(f'archive/shards/{chunk}.js')[char] if row[0]==witness)
  period=1 if key.endswith('bronze') else 3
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
  script='金文' if period==1 else '隶书'
  metadata[key]={'image':image,'period':script,'label':label,'source':f'汉典字形资料 · {label} · 字形 {row[5]}；識印固定版本字体轮廓（{name}，slot {slot}）','url':row[6],'license':'CC0 1.0','assetSource':BASE+name,'alt':f'{label}中的「{char}」{script}字形','witnessId':witness}
  manifest_records[key]=dict(character=char,chunk=chunk,witnessId=witness,period=period,sourceUrl=row[6],license=row[8],image=image,font=str(p.relative_to(ROOT)),fontUrl=BASE+name,fontGitBlob=gitblob,fontSha256=hashes[name],slot=slot,glyphName=g,viewBox=[x,y,x2-x,y2-y],sha256=hashlib.sha256(svg).hexdigest())
 for prefix,char,chunk,ids in [('heart','心','c011',['oracle-42_ECBF','seal-27_5FC3']),('boat','舟','c025',['oracle-42_F6F3','seal-27_821F'])]:
  for wid in ids:
   row=next(r for r in js(f'archive/shards/{chunk}.js')[char] if r[0]==wid)
   key=prefix+'-'+wid.split('-')[0]
   assert row[8]=='CC0-1.0' and row[7]==f'assets/glyphs/batch/{key}.svg'
   data=(ROOT/row[7]).read_bytes()
   manifest_records[key]=dict(character=char,chunk=chunk,witnessId=wid,period=row[1],sourceUrl=row[6],license=row[8],image=row[7],gitBlob=blob(data),sha256=hashlib.sha256(data).hexdigest())
 write('assets/glyphs/batch/curated-heart-boat-sources.json',(json.dumps(dict(atlasCommit=ATLAS,records=manifest_records),ensure_ascii=False,indent=2)+'\n').encode(),check)
 start='// BEGIN GENERATED CURATED HEART BOAT GLYPHS'
 end='// END GENERATED CURATED HEART BOAT GLYPHS'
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
