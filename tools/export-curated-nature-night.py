#!/usr/bin/env python3
"""Export exact bronze, seal and clerical archive witnesses for 旦、星、天、河、州、永; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('dawn-bronze', '旦', 'c013', 'bronze-32_EECB', 'bronze-1.woff2', 0, '5982fddf558cc5199e99d1c25b512cc9b6bba8bf'), ('dawn-seal', '旦', 'c013', 'seal-27_65E6', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('dawn-clerical', '旦', 'c013', 'clerical-92_EE01', 'clerical-2.woff2', 0, 'c2f02edc65830c83a9343f2ba75b64f9b75decbe'), ('stars-bronze', '星', 'c014', 'bronze-32_EFDA', 'bronze-11.woff2', 0, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('stars-seal', '星', 'c014', 'seal-27_E5AD', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('stars-clerical', '星', 'c014', 'clerical-92_EE73', 'clerical-14.woff2', 0, '3ffd15ab145230e6d7609852507f4035c585e3f8'), ('heaven-bronze', '天', 'c008', 'bronze-31_E035', 'bronze-9.woff2', 0, '059c4f4ea9d5f1e93614399e586ce6919ec03725'), ('heaven-seal', '天', 'c008', 'seal-27_5929', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('heaven-clerical', '天', 'c008', 'clerical-91_E01C', 'clerical-13.woff2', 0, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'), ('stream-bronze', '河', 'c017', 'bronze-33_EBEE', 'bronze-3.woff2', 0, '9e82755ab8f22765a28eabc09e259784e01300e3'), ('stream-seal', '河', 'c017', 'seal-27_6CB3', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('stream-clerical', '河', 'c017', 'clerical-93_EE8F', 'clerical-4.woff2', 0, '33b1f67a8a963d2f1116c872a135b2ccb0f19493'), ('islet-bronze', '州', 'c010', 'bronze-33_ECAC', 'bronze-13.woff2', 0, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('islet-seal', '州', 'c010', 'seal-27_5DDE', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('islet-clerical', '州', 'c010', 'clerical-93_F22E', 'clerical-17.woff2', 0, '7f785c8e2dd3dd198a21797db0228fe5baf79632'), ('lasting-bronze', '永', 'c016', 'bronze-33_ECB8', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'), ('lasting-seal', '永', 'c016', 'seal-27_6C38', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('lasting-clerical', '永', 'c016', 'clerical-93_F253', 'clerical-16.woff2', 0, '29ebbfbf23b98168dd615eeb5372f856a3e20b91')]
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
 metadata={'dawn-oracle': {'image': 'archive/illustrations/jgw-1203/0506.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0506', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「旦」，编号 0506；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0506.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0506.svg', 'alt': 'JGW 0506 数据集归字「旦」的甲骨文摹本', 'witnessId': 'oracle-0506'}, 'stars-oracle': {'image': 'archive/illustrations/jgw-1203/0144.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0144', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「星」，编号 0144；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0144.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0144.svg', 'alt': 'JGW 0144 数据集归字「星」的甲骨文摹本', 'witnessId': 'oracle-0144'}, 'heaven-oracle': {'image': 'archive/illustrations/jgw-1203/0003.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0003', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「天」，编号 0003；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0003.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0003.svg', 'alt': 'JGW 0003 数据集归字「天」的甲骨文摹本', 'witnessId': 'oracle-0003'}, 'stream-oracle': {'image': 'archive/illustrations/jgw-1203/0773.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0773', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「河」，编号 0773；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0773.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0773.svg', 'alt': 'JGW 0773 数据集归字「河」的甲骨文摹本', 'witnessId': 'oracle-0773'}, 'islet-oracle': {'image': 'archive/illustrations/jgw-1203/0823.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0823', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「州」，编号 0823；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0823.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0823.svg', 'alt': 'JGW 0823 数据集归字「州」的甲骨文摹本', 'witnessId': 'oracle-0823'}, 'lasting-oracle': {'image': 'archive/illustrations/jgw-1203/0825.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0825', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「永」，编号 0825；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0825.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0825.svg', 'alt': 'JGW 0825 数据集归字「永」的甲骨文摹本', 'witnessId': 'oracle-0825'}}
 for glyph,expected in [('0506', 'a409ddea351a173c2cb1f4abc6c1556e2f1891c9'), ('0144', '99629212f5f4bf5ef16cff3fabb404fc03625104'), ('0003', '690eefe573f7d7efddab257e1d35ea2645dd0095'), ('0773', 'bda111c3f9e6cd17ef54c3268d005615e2c1f0d0'), ('0823', '8edd7fde8fa90663ab9ee1d9ff30947b329372b5'), ('0825', '98d141cce29bdabfe16816ca740bf3be8fee1601')]:
  assert blob((ROOT/f"archive/illustrations/jgw-1203/{glyph}.svg").read_bytes())==expected, glyph
 for key,char,chunk,witness,name,slot,gitblob in RECORDS:
  row=next(row for row in js(f'archive/shards/{chunk}.js')[char] if row[0]==witness)
  period={'bronze':1,'seal':2,'clerical':3}[key.rsplit('-',1)[1]]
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
  script={1:'金文',2:'小篆',3:'隶书'}[period]
  metadata[key]={'image':image,'period':script,'label':label,'source':f'汉典字形资料 · {label} · 字形 {row[5]}；識印固定版本字体轮廓（{name}，slot {slot}）','url':row[6],'license':'CC0 1.0','assetSource':BASE+name,'alt':f'{label}中的「{char}」{script}字形','witnessId':witness}
 start='// BEGIN GENERATED CURATED NATURE NIGHT GLYPHS'
 end='// END GENERATED CURATED NATURE NIGHT GLYPHS'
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
