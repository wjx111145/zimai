#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 申、卜、文、直; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('lightning-stroke-bronze', '申', 'c020', 'bronze-34_EA38', 'bronze-8.woff2', 0, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('lightning-stroke-seal', '申', 'c020', 'seal-27_7533', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('lightning-stroke-clerical', '申', 'c020', 'clerical-94_EDB7', 'clerical-11.woff2', 0, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'), ('cracking-shell-bronze', '卜', 'c006', 'bronze-31_F2B4', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('cracking-shell-seal', '卜', 'c006', 'seal-27_535C', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('cracking-shell-clerical', '卜', 'c006', 'clerical-91_F321', 'clerical-1.woff2', 0, '5e1df935485d501042f1b60fbeba2825dbe856ea'), ('body-pattern-bronze', '文', 'c013', 'bronze-33_E5A0', 'bronze-10.woff2', 0, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('body-pattern-seal', '文', 'c013', 'seal-27_6587', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('body-pattern-clerical', '文', 'c013', 'clerical-93_E448', 'clerical-13.woff2', 0, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'), ('straight-gaze-bronze', '直', 'c021', 'bronze-33_F47D', 'bronze-13.woff2', 0, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('straight-gaze-seal', '直', 'c021', 'seal-27_76F4', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('straight-gaze-clerical', '直', 'c021', 'clerical-94_E071', 'clerical-17.woff2', 1, '7f785c8e2dd3dd198a21797db0228fe5baf79632')]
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
 metadata={'lightning-stroke-oracle': {'image': 'archive/illustrations/jgw-1203/1050.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 1050', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「申」，编号 1050；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1050.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1050.svg', 'alt': 'JGW 1050 数据集归字「申」的甲骨文摹本', 'witnessId': 'oracle-1050'}, 'cracking-shell-oracle': {'image': 'archive/illustrations/jgw-1203/0250.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0250', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「卜」，编号 0250；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0250.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0250.svg', 'alt': 'JGW 0250 数据集归字「卜」的甲骨文摹本', 'witnessId': 'oracle-0250'}, 'body-pattern-oracle': {'image': 'archive/illustrations/jgw-1203/0660.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0660', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「文」，编号 0660；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0660.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0660.svg', 'alt': 'JGW 0660 数据集归字「文」的甲骨文摹本', 'witnessId': 'oracle-0660'}, 'straight-gaze-oracle': {'image': 'archive/illustrations/jgw-1203/0924.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0924', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「直」，编号 0924；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0924.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0924.svg', 'alt': 'JGW 0924 数据集归字「直」的甲骨文摹本', 'witnessId': 'oracle-0924'}}
 for glyph,expected in [('1050', '4f98c09de78c10e4ae3fbeae974b82abb6b2a483'), ('0250', '964585a724ba1363f0353b8559038ee4b35ae7b1'), ('0660', '1c47ce3ec94ab72f1c9be3989762995ee2214ae9'), ('0924', '2af97e25186bdca77c18e2b53be2e475a7d0cbfd')]:
  assert blob((ROOT/f"archive/illustrations/jgw-1203/{glyph}.svg").read_bytes())==expected, glyph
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
 start='// BEGIN GENERATED CURATED SYMBOLS EVE B GLYPHS'
 end='// END GENERATED CURATED SYMBOLS EVE B GLYPHS'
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
