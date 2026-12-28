#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 王、午、且、四; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('royal-emblem-oracle', '王', 'c019', 'oracle-41_E1ED', 'oracle-9.woff2', 0, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('royal-emblem-bronze', '王', 'c019', 'bronze-31_E180', 'bronze-9.woff2', 0, '059c4f4ea9d5f1e93614399e586ce6919ec03725'), ('royal-emblem-seal', '王', 'c019', 'seal-27_738B', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('royal-emblem-clerical', '王', 'c019', 'clerical-91_E16D', 'clerical-13.woff2', 1, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'), ('rice-pestle-oracle', '午', 'c006', 'oracle-44_E0AB', 'oracle-9.woff2', 0, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('rice-pestle-bronze', '午', 'c006', 'bronze-34_EA0C', 'bronze-10.woff2', 0, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('rice-pestle-seal', '午', 'c006', 'seal-27_5348', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('rice-pestle-clerical', '午', 'c006', 'clerical-94_ED9B', 'clerical-14.woff2', 1, '3ffd15ab145230e6d7609852507f4035c585e3f8'), ('top-food-stand-oracle', '且', 'c003', 'oracle-43_F3B6', 'oracle-7.woff2', 1, '5f3e16184838504db6da72323ab7cb6a1636412c'), ('top-food-stand-bronze', '且', 'c003', 'bronze-34_E2F4', 'bronze-7.woff2', 0, '2483de778ef1167cf7ddeb09de680995ba2d0dab'), ('top-food-stand-seal', '且', 'c003', 'seal-27_4E14', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('top-food-stand-clerical', '且', 'c003', 'clerical-94_E901', 'clerical-10.woff2', 1, '1ce6612d5ac33aa80b9d088392ae925de679ddb4'), ('four-rods-oracle', '四', 'c007', 'oracle-43_F509', 'oracle-8.woff2', 0, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('four-rods-bronze', '四', 'c007', 'bronze-34_E47B', 'bronze-9.woff2', 0, '059c4f4ea9d5f1e93614399e586ce6919ec03725'), ('four-rods-seal', '四', 'c007', 'seal-27_56DB', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('four-rods-clerical', '四', 'c007', 'clerical-94_EB58', 'clerical-12.woff2', 1, '5691cd4f86601da146837919fde5593d245b04f7')]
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
 start='// BEGIN GENERATED CURATED SYMBOLS 28 C GLYPHS'
 end='// END GENERATED CURATED SYMBOLS 28 C GLYPHS'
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
