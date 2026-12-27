#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 三、外、野、夢; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('three-bronze', '三', 'c003', 'bronze-31_E166', 'bronze-8.woff2', 0, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('three-seal', '三', 'c003', 'seal-27_4E09', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('three-clerical', '三', 'c003', 'clerical-91_E158', 'clerical-11.woff2', 0, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'), ('outside-oracle', '外', 'c008', 'oracle-42_EF58', 'oracle-9.woff2', 0, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('outside-bronze', '外', 'c008', 'bronze-32_F0FB', 'bronze-9.woff2', 0, '059c4f4ea9d5f1e93614399e586ce6919ec03725'), ('outside-seal', '外', 'c008', 'seal-27_5916', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('outside-clerical', '外', 'c008', 'clerical-92_EF1E', 'clerical-13.woff2', 1, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'), ('wild-bronze', '野', 'c032', 'bronze-34_E09E', 'bronze-11.woff2', 0, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('wild-seal', '野', 'c032', 'seal-27_91CE', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('wild-clerical', '野', 'c032', 'clerical-94_E620', 'clerical-15.woff2', 1, 'df2dfc67f54d0944ef09a084e8c237b2616b6d68'), ('dream-bronze', '夢', 'c008', 'bronze-34_F38A', 'bronze-23.woff2', 0, 'd3ffecd893b6153fccc677b00d133bc68796f06b'), ('dream-seal', '夢', 'c008', 'seal-27_5922', 'seal-17.woff2', 0, 'd30931ff88236e4e05820996ec9000f66317601e'), ('dream-clerical', '夢', 'c008', 'clerical-92_EF14', 'clerical-30.woff2', 0, 'cd4db863319052f74cbf984a1e1a7284b29c3eee')]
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
 metadata={'three-oracle': {'image': 'archive/illustrations/jgw-1203/0030.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0030', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「三」，编号 0030；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0030.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0030.svg', 'alt': 'JGW 0030 数据集归字「三」的甲骨文摹本', 'witnessId': 'oracle-0030'}, 'wild-oracle': {'image': 'archive/illustrations/jgw-1203/0978.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0978', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「野」，编号 0978；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0978.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0978.svg', 'alt': 'JGW 0978 数据集归字「野」的甲骨文摹本', 'witnessId': 'oracle-0978'}, 'dream-oracle': {'image': 'archive/illustrations/jgw-1203/0572.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0572', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「夢」，编号 0572；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0572.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0572.svg', 'alt': 'JGW 0572 数据集归字「夢」的甲骨文摹本', 'witnessId': 'oracle-0572'}}
 for glyph,expected in [('0030', 'be134379119ea08157fc8236b82c92c60e9a10d8'), ('0978', '438ae4cdebc5ac661a4ce791ce2eab1ab562da9a'), ('0572', '05f73aa140e3bd5345c2ca303a1d55700b3859dd')]:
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
 start='// BEGIN GENERATED CURATED PLACES NUMBERS GLYPHS'
 end='// END GENERATED CURATED PLACES NUMBERS GLYPHS'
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
