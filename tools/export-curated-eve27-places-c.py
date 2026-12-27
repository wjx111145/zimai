#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 疆、幽、沈、青; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('field-frontier-bronze', '疆', 'c020', 'bronze-34_E143', 'bronze-4.woff2', 5, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('field-frontier-seal', '疆', 'c020', 'seal-27_F65C', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('field-frontier-clerical', '疆', 'c020', 'clerical-94_E69E', 'clerical-6.woff2', 0, '8fe4eede9ef76c139c9fcaf0a1c847c0a889bad4'), ('lamplit-silk-oracle', '幽', 'c010', 'oracle-42_E14B', 'oracle-11.woff2', 1, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'), ('lamplit-silk-bronze', '幽', 'c010', 'bronze-31_F6F9', 'bronze-12.woff2', 2, '2d3ad096684e79880038a8e10f59f51508796e39'), ('lamplit-silk-seal', '幽', 'c010', 'seal-27_5E7D', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('lamplit-silk-clerical', '幽', 'c010', 'clerical-91_F5CD', 'clerical-16.woff2', 0, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'), ('jade-immersion-oracle', '沈', 'c016', 'oracle-43_E8BE', 'oracle-8.woff2', 3, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('jade-immersion-bronze', '沈', 'c016', 'bronze-33_EC5F', 'bronze-8.woff2', 0, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('jade-immersion-seal', '沈', 'c016', 'seal-27_6C88', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('jade-immersion-clerical', '沈', 'c016', 'clerical-93_F0F5', 'clerical-11.woff2', 2, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'), ('indigo-hue-bronze', '青', 'c034', 'bronze-32_E5EF', 'bronze-7.woff2', 1, '2483de778ef1167cf7ddeb09de680995ba2d0dab'), ('indigo-hue-seal', '青', 'c034', 'seal-27_9752', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('indigo-hue-clerical', '青', 'c034', 'clerical-92_E3A2', 'clerical-10.woff2', 0, '1ce6612d5ac33aa80b9d088392ae925de679ddb4')]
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
 metadata={'field-frontier-oracle': {'image': 'archive/illustrations/jgw-1203/0983.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0983', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「疆」，编号 0983；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0983.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0983.svg', 'alt': 'JGW 0983 数据集归字「疆」的甲骨文摹本', 'witnessId': 'oracle-0983'}, 'indigo-hue-oracle': {'image': 'archive/illustrations/jgw-1203/0383.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0383', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「青」，编号 0383；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0383.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0383.svg', 'alt': 'JGW 0383 数据集归字「青」的甲骨文摹本', 'witnessId': 'oracle-0383'}}
 for glyph,expected in [('0983', '687ba903c0b00520cf4cca36b5eb14b82e953f50'), ('0383', 'ecf81b3a5791b64861c0ac11cd4815f33552276c')]:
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
 start='// BEGIN GENERATED CURATED EVE27 PLACES THIRD GLYPHS'
 end='// END GENERATED CURATED EVE27 PLACES THIRD GLYPHS'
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
