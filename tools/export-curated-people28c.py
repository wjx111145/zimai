#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 巫、央、姓、姜、妹; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('sleeveRitual-oracle', '巫', 'c010', 'oracle-42_E328', 'oracle-9.woff2', 0, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('sleeveRitual-bronze', '巫', 'c010', 'bronze-32_E2A3', 'bronze-10.woff2', 0, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('sleeveRitual-seal', '巫', 'c010', 'seal-27_5DEB', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('sleeveRitual-clerical', '巫', 'c010', 'clerical-92_E1B0', 'clerical-13.woff2', 2, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'), ('middleFrame-oracle', '央', 'c008', 'oracle-45_E003', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('middleFrame-bronze', '央', 'c008', 'bronze-32_E81C', 'bronze-11.woff2', 1, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('middleFrame-seal', '央', 'c008', 'seal-27_592E', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('middleFrame-clerical', '央', 'c008', 'clerical-92_E54D', 'clerical-15.woff2', 3, 'df2dfc67f54d0944ef09a084e8c237b2616b6d68'), ('familyName-oracle', '姓', 'c008', 'oracle-43_EC8C', 'oracle-10.woff2', 3, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('familyName-bronze', '姓', 'c008', 'bronze-33_F04F', 'bronze-11.woff2', 0, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('familyName-seal', '姓', 'c008', 'seal-27_59D3', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('familyName-clerical', '姓', 'c008', 'clerical-93_F6E0', 'clerical-14.woff2', 2, '3ffd15ab145230e6d7609852507f4035c585e3f8'), ('hornedAdornment-oracle', '姜', 'c008', 'oracle-43_EC8D', 'oracle-4.woff2', 1, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'), ('hornedAdornment-bronze', '姜', 'c008', 'bronze-33_F066', 'bronze-4.woff2', 1, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('hornedAdornment-seal', '姜', 'c008', 'seal-27_59DC', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('hornedAdornment-clerical', '姜', 'c008', 'clerical-93_F6E2', 'clerical-6.woff2', 1, '8fe4eede9ef76c139c9fcaf0a1c847c0a889bad4'), ('littleSister-oracle', '妹', 'c008', 'oracle-43_ECF2', 'oracle-5.woff2', 1, 'b62ccee3acac007555c43b36559aa5c57858a2e4'), ('littleSister-bronze', '妹', 'c008', 'bronze-33_F1BE', 'bronze-6.woff2', 0, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('littleSister-seal', '妹', 'c008', 'seal-27_59B9', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('littleSister-clerical', '妹', 'c008', 'clerical-93_F73A', 'clerical-8.woff2', 2, 'abbed311e6e4d84fb69af8d5ac5787f506b7e3e2')]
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
 start='// BEGIN GENERATED CURATED PEOPLE 28 C GLYPHS'
 end='// END GENERATED CURATED PEOPLE 28 C GLYPHS'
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
