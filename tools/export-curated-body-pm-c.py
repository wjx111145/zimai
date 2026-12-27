#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 化、育、及; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('transformFigure-oracle', '化', 'c005', 'oracle-45_EBED', 'oracle-3.woff2', 1, 'c2a379f0c5dd99d9d70814109d11a59e4872d563'), ('transformFigure-bronze', '化', 'c005', 'bronze-33_E067', 'bronze-3.woff2', 0, '9e82755ab8f22765a28eabc09e259784e01300e3'), ('transformFigure-seal', '化', 'c005', 'seal-27_5316', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('transformFigure-clerical', '化', 'c005', 'clerical-92_F80D', 'clerical-5.woff2', 1, '69302622f0cc1711f6ab8856afd0be34868382bd'), ('nurture-oracle', '育', 'c025', 'oracle-43_F7C2', 'oracle-12.woff2', 2, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'), ('nurture-bronze', '育', 'c025', 'bronze-34_E944', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'), ('nurture-seal', '育', 'c025', 'seal-27_80B2', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('nurture-clerical', '育', 'c025', 'clerical-94_ED19', 'clerical-16.woff2', 1, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'), ('catchUp-oracle', '及', 'c006', 'oracle-41_EF4F', 'oracle-3.woff2', 1, 'c2a379f0c5dd99d9d70814109d11a59e4872d563'), ('catchUp-bronze', '及', 'c006', 'bronze-31_EFA4', 'bronze-4.woff2', 0, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('catchUp-seal', '及', 'c006', 'seal-27_53CA', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('catchUp-clerical', '及', 'c006', 'clerical-91_F0DD', 'clerical-5.woff2', 1, '69302622f0cc1711f6ab8856afd0be34868382bd')]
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
 start='// BEGIN GENERATED CURATED BODY PM 27 C GLYPHS'
 end='// END GENERATED CURATED BODY PM 27 C GLYPHS'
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
