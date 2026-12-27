#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 百、少、多、六; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('count-hundred-bronze', '百', 'c020', 'bronze-31_F51E', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('count-hundred-seal', '百', 'c020', 'seal-27_767E', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('count-hundred-clerical', '百', 'c020', 'clerical-91_F414', 'clerical-0.woff2', 0, '913f4da935fcd7d691f13a9bebd77e41b0301f34'), ('few-grains-bronze', '少', 'c009', 'bronze-31_E39F', 'bronze-8.woff2', 0, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('few-grains-seal', '少', 'c009', 'seal-27_5C11', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('few-grains-clerical', '少', 'c009', 'clerical-91_E5B7', 'clerical-11.woff2', 0, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'), ('many-meat-bronze', '多', 'c008', 'bronze-32_F12D', 'bronze-1.woff2', 0, '5982fddf558cc5199e99d1c25b512cc9b6bba8bf'), ('many-meat-seal', '多', 'c008', 'seal-27_591A', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('many-meat-clerical', '多', 'c008', 'clerical-92_EF32', 'clerical-2.woff2', 0, 'c2f02edc65830c83a9343f2ba75b64f9b75decbe'), ('six-sheep-bronze', '六', 'c005', 'bronze-34_E4D3', 'bronze-5.woff2', 0, 'cef1647615efb008f01a5faa78d7eda3f8d5bfae'), ('six-sheep-seal', '六', 'c005', 'seal-27_516D', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('six-sheep-clerical', '六', 'c005', 'clerical-94_EB8F', 'clerical-8.woff2', 0, 'abbed311e6e4d84fb69af8d5ac5787f506b7e3e2')]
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
 metadata={'count-hundred-oracle': {'image': 'archive/illustrations/jgw-1203/0269.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0269', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「百」，编号 0269；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0269.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0269.svg', 'alt': 'JGW 0269 数据集归字「百」的甲骨文摹本', 'witnessId': 'oracle-0269'}, 'few-grains-oracle': {'image': 'archive/illustrations/jgw-1203/0056.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0056', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「少」，编号 0056；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0056.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0056.svg', 'alt': 'JGW 0056 数据集归字「少」的甲骨文摹本', 'witnessId': 'oracle-0056'}, 'many-meat-oracle': {'image': 'archive/illustrations/jgw-1203/0524.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0524', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「多」，编号 0524；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0524.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0524.svg', 'alt': 'JGW 0524 数据集归字「多」的甲骨文摹本', 'witnessId': 'oracle-0524'}, 'six-sheep-oracle': {'image': 'archive/illustrations/jgw-1203/1017.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 1017', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「六」，编号 1017；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1017.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1017.svg', 'alt': 'JGW 1017 数据集归字「六」的甲骨文摹本', 'witnessId': 'oracle-1017'}}
 for glyph,expected in [('0269', '327e28fea4db5a817cbf6cb05bdcabb1970b541d'), ('0056', '8fc522c2b8d22c16644e724b24651ba6aef7c49c'), ('0524', 'a795381adc0f27a2bbeb9ea22bb6a4349d135b04'), ('1017', 'a444cb4907fadfd4082227a3ddc394626ba907c8')]:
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
 start='// BEGIN GENERATED CURATED SYMBOLS EVE C GLYPHS'
 end='// END GENERATED CURATED SYMBOLS EVE C GLYPHS'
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
