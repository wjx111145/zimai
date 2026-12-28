#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 先、向、孫、守、旬; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('leadFirst-oracle', '先', 'c005', 'oracle-42_F7FA', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('leadFirst-bronze', '先', 'c005', 'bronze-33_E439', 'bronze-10.woff2', 1, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('leadFirst-seal', '先', 'c005', 'seal-27_5148', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('leadFirst-clerical', '先', 'c005', 'clerical-93_E2BF', 'clerical-14.woff2', 0, '3ffd15ab145230e6d7609852507f4035c585e3f8'), ('roomEcho-oracle', '向', 'c006', 'oracle-42_F1DE', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('roomEcho-bronze', '向', 'c006', 'bronze-32_F3CE', 'bronze-10.woff2', 0, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('roomEcho-seal', '向', 'c006', 'seal-27_5411', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('roomEcho-clerical', '向', 'c006', 'clerical-92_F1C4', 'clerical-14.woff2', 0, '3ffd15ab145230e6d7609852507f4035c585e3f8'), ('grandchildLine-oracle', '孫', 'c009', 'oracle-43_F0E6', 'oracle-21.woff2', 1, 'e3fd9ef83718f683f991b3510e109db6b5c2d82e'), ('grandchildLine-bronze', '孫', 'c009', 'bronze-33_F64D', 'bronze-23.woff2', 2, 'd3ffecd893b6153fccc677b00d133bc68796f06b'), ('grandchildLine-seal', '孫', 'c009', 'seal-27_5B6B', 'seal-18.woff2', 0, '6d594f008b8d5d01647980fd9c1e8a26b3620106'), ('grandchildLine-clerical', '孫', 'c009', 'clerical-94_E17A', 'clerical-31.woff2', 0, '3c7c5e8305eb3674c289f4f04a1cadf6757597cf'), ('guardHouse-oracle', '守', 'c009', 'oracle-45_F5D7', 'oracle-8.woff2', 0, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('guardHouse-bronze', '守', 'c009', 'bronze-32_F546', 'bronze-8.woff2', 2, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('guardHouse-seal', '守', 'c009', 'seal-27_5B88', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('guardHouse-clerical', '守', 'c009', 'clerical-92_F28C', 'clerical-12.woff2', 2, '5691cd4f86601da146837919fde5593d245b04f7'), ('tenDayCycle-oracle', '旬', 'c013', 'oracle-43_E142', 'oracle-10.woff2', 4, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('tenDayCycle-bronze', '旬', 'c013', 'bronze-33_E6D8', 'bronze-11.woff2', 0, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('tenDayCycle-seal', '旬', 'c013', 'seal-27_65EC', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('tenDayCycle-clerical', '旬', 'c013', 'clerical-93_E4DE', 'clerical-15.woff2', 0, 'df2dfc67f54d0944ef09a084e8c237b2616b6d68')]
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
 start='// BEGIN GENERATED CURATED PEOPLE 28 A GLYPHS'
 end='// END GENERATED CURATED PEOPLE 28 A GLYPHS'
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
