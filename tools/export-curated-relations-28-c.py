#!/usr/bin/env python3
"""Export exact archive script witnesses for 我、否、作、牡; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('self-reference-oracle', '我', 'c012', 'oracle-43_EFA3', 'oracle-9.woff2', 2, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('self-reference-bronze', '我', 'c012', 'bronze-33_F43F', 'bronze-10.woff2', 1, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('self-reference-seal', '我', 'c012', 'seal-27_6211', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('self-reference-clerical', '我', 'c012', 'clerical-94_E045', 'clerical-13.woff2', 0, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'), ('refuse-offer-oracle', '否', 'c006', 'oracle-43_EB5C', 'oracle-2.woff2', 0, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'), ('refuse-offer-bronze', '否', 'c006', 'bronze-33_EE56', 'bronze-2.woff2', 1, 'e657946818be553a7c0afb905ae10955ece2a9eb'), ('refuse-offer-seal', '否', 'c006', 'seal-27_5426', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('refuse-offer-clerical', '否', 'c006', 'clerical-91_E7AA', 'clerical-3.woff2', 0, '17dc3b7d0197525dcca84d885516c0217bb32c77'), ('make-vessel-oracle', '作', 'c004', 'oracle-42_F4F1', 'oracle-13.woff2', 1, '85975c29f8ed8f01ebdb667f0a3b8cd5cc05d33a'), ('make-vessel-bronze', '作', 'c004', 'bronze-32_F7DF', 'bronze-13.woff2', 0, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('make-vessel-seal', '作', 'c004', 'seal-27_4F5C', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('make-vessel-clerical', '作', 'c004', 'clerical-92_F67F', 'clerical-18.woff2', 0, '93659f2e242cb10ee827cb13606aa338df55abeb'), ('bull-mu-oracle', '牡', 'c019', 'oracle-41_E434', 'oracle-6.woff2', 1, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('bull-mu-bronze', '牡', 'c019', 'bronze-31_E481', 'bronze-6.woff2', 0, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('bull-mu-seal', '牡', 'c019', 'seal-27_7261', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('bull-mu-clerical', '牡', 'c019', 'clerical-91_E664', 'clerical-9.woff2', 2, '499337bc0b08ca0f423bffc94a3fff192f940cce')]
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
 start='// BEGIN GENERATED CURATED RELATIONS 28-C'
 end='// END GENERATED CURATED RELATIONS 28-C'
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
