#!/usr/bin/env python3
"""Export exact archive script witnesses for 昌、易、具; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('morning-call-oracle', '昌', 'c014', 'oracle-42_EE00', 'oracle-0.woff2', 0, '25db48de79f4a0a7082d17a0f76615de4e267b00'), ('morning-call-bronze', '昌', 'c014', 'bronze-36_F4D1', 'bronze-0.woff2', 1, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('morning-call-seal', '昌', 'c014', 'seal-27_660C', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('morning-call-clerical', '昌', 'c014', 'clerical-92_EDA4', 'clerical-1.woff2', 0, '5e1df935485d501042f1b60fbeba2825dbe856ea'), ('grant-cowries-oracle', '易', 'c014', 'oracle-43_E340', 'oracle-11.woff2', 1, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'), ('grant-cowries-bronze', '易', 'c014', 'bronze-33_E82B', 'bronze-11.woff2', 1, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('grant-cowries-seal', '易', 'c014', 'seal-27_6613', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('grant-cowries-clerical', '易', 'c014', 'clerical-93_E739', 'clerical-15.woff2', 0, 'df2dfc67f54d0944ef09a084e8c237b2616b6d68'), ('prepare-tripod-oracle', '具', 'c005', 'oracle-41_ED24', 'oracle-4.woff2', 1, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'), ('prepare-tripod-bronze', '具', 'c005', 'bronze-31_ED5D', 'bronze-4.woff2', 1, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('prepare-tripod-seal', '具', 'c005', 'seal-27_5177', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('prepare-tripod-clerical', '具', 'c005', 'clerical-91_EF89', 'clerical-6.woff2', 1, '8fe4eede9ef76c139c9fcaf0a1c847c0a889bad4')]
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
 start='// BEGIN GENERATED CURATED RELATIONS 28-D'
 end='// END GENERATED CURATED RELATIONS 28-D'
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
