#!/usr/bin/env python3
"""Export exact bronze, seal and clerical archive witnesses for 東、南、北; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('east-bronze', '東', 'c014', 'bronze-32_EA43', 'bronze-26.woff2', 0, '20635db05eee694b95135892a479105bcef1a3bd'), ('east-seal', '東', 'c014', 'seal-27_6771', 'seal-21.woff2', 0, '0766fadc9e8a48d1cab330f56ee553be57f3b08b'), ('east-clerical', '東', 'c014', 'clerical-92_E964', 'clerical-35.woff2', 0, '8bd7fba6c2b63da0dae9f84dbf47f730fc378b28'), ('south-bronze', '南', 'c006', 'bronze-32_EBE5', 'bronze-6.woff2', 0, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('south-seal', '南', 'c006', 'seal-27_5357', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('south-clerical', '南', 'c006', 'clerical-92_E9FB', 'clerical-9.woff2', 0, '499337bc0b08ca0f423bffc94a3fff192f940cce'), ('north-bronze', '北', 'c005', 'bronze-33_E0B2', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('north-seal', '北', 'c005', 'seal-27_5317', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('north-clerical', '北', 'c005', 'clerical-93_E01A', 'clerical-0.woff2', 0, '913f4da935fcd7d691f13a9bebd77e41b0301f34')]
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
 metadata={'east-oracle': {'image': 'archive/illustrations/jgw-1203/0456.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0456', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「東」，编号 0456；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0456.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0456.svg', 'alt': 'JGW 0456 数据集归字「東」的甲骨文摹本', 'witnessId': 'oracle-0456'}, 'south-oracle': {'image': 'archive/illustrations/jgw-1203/0470.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0470', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「南」，编号 0470；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0470.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0470.svg', 'alt': 'JGW 0470 数据集归字「南」的甲骨文摹本', 'witnessId': 'oracle-0470'}, 'north-oracle': {'image': 'archive/illustrations/jgw-1203/0620.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0620', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「北」，编号 0620；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0620.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0620.svg', 'alt': 'JGW 0620 数据集归字「北」的甲骨文摹本', 'witnessId': 'oracle-0620'}}
 for glyph,expected in [('0456', '4f13675457188e75bbeb7293d6add4ddb46f2803'), ('0470', 'f50d9efd6e965ac8051c3c7fa99691a5c88c1559'), ('0620', 'a00bb01a6e2652a373ad23a8103eb2e1f4f54286')]:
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
 start='// BEGIN GENERATED CURATED DIRECTIONS GLYPHS'
 end='// END GENERATED CURATED DIRECTIONS GLYPHS'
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
