#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for afternoon action and object scenes; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[['birdForward-oracle', '進', 'c031', 'oracle-41_E97E', 'oracle-28.woff2', 1, '9468dc7b7af48a6a284c47a124cdc3f25587d5b7'], ['birdForward-bronze', '進', 'c031', 'bronze-31_E80B', 'bronze-35.woff2', 1, 'a2fe32ec58506de54c7141f430c224184173f9a0'], ['birdForward-seal', '進', 'c031', 'seal-27_9032', 'seal-31.woff2', 0, '03016553fdd387dd93d4e87baf7005cf2215053e'], ['birdForward-clerical', '進', 'c031', 'clerical-91_E918', 'clerical-49.woff2', 0, '8d1ad2a15ca7cf86bf4231db8386fa16861b10e6'], ['roadDoubt-oracle', '疑', 'c020', 'oracle-42_F598', 'oracle-11.woff2', 0, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'], ['roadDoubt-bronze', '疑', 'c020', 'bronze-34_E93E', 'bronze-11.woff2', 0, '8439b0b929639a2c99dc08498b2415bb1e15bab3'], ['roadDoubt-seal', '疑', 'c020', 'seal-27_7591', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'], ['roadDoubt-clerical', '疑', 'c020', 'clerical-94_ED06', 'clerical-15.woff2', 0, 'df2dfc67f54d0944ef09a084e8c237b2616b6d68'], ['brideArrival-oracle', '歸', 'c016', 'oracle-41_E76B', 'oracle-23.woff2', 1, '3030aa8793e86df1f56707d56b4f76b17fd5ea81'], ['brideArrival-bronze', '歸', 'c016', 'bronze-31_E715', 'bronze-27.woff2', 1, 'f6476cfe4d165adcda6513dcffbf2940da99b2f7'], ['brideArrival-seal', '歸', 'c016', 'seal-27_6B78', 'seal-22.woff2', 0, '1806388ed5b1813af0900cd6919668134b8ebd7a'], ['brideArrival-clerical', '歸', 'c016', 'clerical-91_E853', 'clerical-36.woff2', 0, 'c30d7ccbd5437d9fab591ef4bd2cf907629e3df3'], ['passageClear-oracle', '通', 'c031', 'oracle-41_E8C8', 'oracle-9.woff2', 1, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'], ['passageClear-bronze', '通', 'c031', 'bronze-31_E84D', 'bronze-9.woff2', 0, '059c4f4ea9d5f1e93614399e586ce6919ec03725'], ['passageClear-seal', '通', 'c031', 'seal-27_901A', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'], ['passageClear-clerical', '通', 'c031', 'clerical-91_E970', 'clerical-13.woff2', 0, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'], ['uprightPath-oracle', '德', 'c011', 'oracle-41_E9A1', 'oracle-1.woff2', 1, 'e92462e7a0d9da0cf70c5e9eeec64f3efb228471'], ['uprightPath-bronze', '德', 'c011', 'bronze-31_E92A', 'bronze-1.woff2', 1, '5982fddf558cc5199e99d1c25b512cc9b6bba8bf'], ['uprightPath-seal', '德', 'c011', 'seal-27_5FB7', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'], ['uprightPath-clerical', '德', 'c011', 'clerical-91_EA6F', 'clerical-2.woff2', 0, 'c2f02edc65830c83a9343f2ba75b64f9b75decbe']]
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
  assert row[1]==period and row[8]=='CC0-1.0'
  if name is None:
   assert row[7] and blob((ROOT/row[7]).read_bytes())==gitblob
   metadata[key]={'image':row[7],'period':'小篆','label':'說文篆文 · 中央研究院小學堂','source':'中央研究院小學堂 · 說文篆文 · 字形 27.6298；原始 PNG 未改动','url':row[6],'license':'CC0 1.0','assetSource':row[6],'alt':'說文篆文中的「折」小篆字形','witnessId':witness}
   continue
  assert not row[7] and slots[char][witness]==slot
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
 start='// BEGIN GENERATED CURATED ACTIONS 28 PM B GLYPHS'
 end='// END GENERATED CURATED ACTIONS 28 PM B GLYPHS'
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
