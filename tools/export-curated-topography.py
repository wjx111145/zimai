#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 高、宇、陸、降、遠; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('high-bronze', '高', 'c035', 'bronze-32_E7FE', 'bronze-2.woff2', 0, 'e657946818be553a7c0afb905ae10955ece2a9eb'), ('high-seal', '高', 'c035', 'seal-27_9AD8', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('high-clerical', '高', 'c035', 'clerical-92_E517', 'clerical-3.woff2', 1, '17dc3b7d0197525dcca84d885516c0217bb32c77'), ('eaves-bronze', '宇', 'c009', 'bronze-32_F3D3', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'), ('eaves-seal', '宇', 'c009', 'seal-27_5B87', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('eaves-clerical', '宇', 'c009', 'clerical-92_F1D4', 'clerical-16.woff2', 0, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'), ('land-oracle', '陸', 'c033', 'oracle-45_F1A9', 'oracle-28.woff2', 0, '9468dc7b7af48a6a284c47a124cdc3f25587d5b7'), ('land-bronze', '陸', 'c033', 'bronze-34_E41C', 'bronze-37.woff2', 0, '4ae1c9d023e8c16ac9e1c6b220410bb6dd9e28d4'), ('land-seal', '陸', 'c033', 'seal-27_9678', 'seal-33.woff2', 0, '3b6fe4811ff9594b911be1967a8acfdc33fba57e'), ('land-clerical', '陸', 'c033', 'clerical-94_EA8C', 'clerical-51.woff2', 0, '2976f3198f2504fd4bb395460f2cc5679bf91144'), ('descend-bronze', '降', 'c033', 'bronze-34_E436', 'bronze-4.woff2', 0, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('descend-seal', '降', 'c033', 'seal-27_964D', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('descend-clerical', '降', 'c033', 'clerical-94_EAC4', 'clerical-6.woff2', 1, '8fe4eede9ef76c139c9fcaf0a1c847c0a889bad4'), ('distant-bronze', '遠', 'c031', 'bronze-31_E8C7', 'bronze-35.woff2', 0, 'a2fe32ec58506de54c7141f430c224184173f9a0'), ('distant-seal', '遠', 'c031', 'seal-27_9060', 'seal-31.woff2', 0, '03016553fdd387dd93d4e87baf7005cf2215053e'), ('distant-clerical', '遠', 'c031', 'clerical-91_EA34', 'clerical-49.woff2', 1, '8d1ad2a15ca7cf86bf4231db8386fa16861b10e6')]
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
 metadata={'high-oracle': {'image': 'archive/illustrations/jgw-1203/0405.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0405', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「高」，编号 0405；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0405.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0405.svg', 'alt': 'JGW 0405 数据集归字「高」的甲骨文摹本', 'witnessId': 'oracle-0405'}, 'eaves-oracle': {'image': 'archive/illustrations/jgw-1203/1123.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 1123', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「宇」，编号 1123；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1123.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1123.svg', 'alt': 'JGW 1123 数据集归字「宇」的甲骨文摹本', 'witnessId': 'oracle-1123'}, 'descend-oracle': {'image': 'archive/illustrations/jgw-1203/1010.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 1010', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「降」，编号 1010；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1010.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1010.svg', 'alt': 'JGW 1010 数据集归字「降」的甲骨文摹本', 'witnessId': 'oracle-1010'}, 'distant-oracle': {'image': 'archive/illustrations/jgw-1203/1068.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 1068', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「遠」，编号 1068；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1068.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1068.svg', 'alt': 'JGW 1068 数据集归字「遠」的甲骨文摹本', 'witnessId': 'oracle-1068'}}
 for glyph,expected in [('0405', '2cc5df00413526d23d8c9f388954f5d8e54fc727'), ('1123', '9ccd8190533a7275e06cb309f8472a37a1b1c085'), ('1010', 'f510c4c61fa553e66838860dcd90272566012f6f'), ('1068', '797cc8dda6058e50939d0b4b3e6dc41014472dd4')]:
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
 start='// BEGIN GENERATED CURATED TOPOGRAPHY GLYPHS'
 end='// END GENERATED CURATED TOPOGRAPHY GLYPHS'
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
