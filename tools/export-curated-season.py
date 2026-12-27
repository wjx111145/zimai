#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 歲、季、秌（秋）; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('yearcycle-oracle', '歲', 'c016', 'oracle-41_E807', 'oracle-23.woff2', 0, '3030aa8793e86df1f56707d56b4f76b17fd5ea81'), ('yearcycle-bronze', '歲', 'c016', 'bronze-31_E73B', 'bronze-27.woff2', 0, 'f6476cfe4d165adcda6513dcffbf2940da99b2f7'), ('yearcycle-seal', '歲', 'c016', 'seal-27_6B72', 'seal-22.woff2', 0, '1806388ed5b1813af0900cd6919668134b8ebd7a'), ('yearcycle-clerical', '歲', 'c016', 'clerical-91_E87A', 'clerical-36.woff2', 0, 'c30d7ccbd5437d9fab591ef4bd2cf907629e3df3'), ('youngest-bronze', '季', 'c009', 'bronze-34_E8EE', 'bronze-4.woff2', 0, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('youngest-seal', '季', 'c009', 'seal-27_5B63', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('youngest-clerical', '季', 'c009', 'clerical-94_ECDF', 'clerical-5.woff2', 0, '69302622f0cc1711f6ab8856afd0be34868382bd'), ('autumn-oracle', '秌', 'c022', 'oracle-43_F1FB', 'oracle-25.woff2', 0, 'ee589d44e70766ac41741d6b0128650f4aa40488'), ('autumn-bronze', '秌', 'c022', 'bronze-34_EE9D', 'bronze-30.woff2', 0, 'd21df371f810a1f74c0d13c1ba39a5037c339d7b'), ('autumn-seal', '秌', 'c022', 'seal-27_79CB', 'seal-25.woff2', 0, 'c99265798fd56a83e80cdc74502986f20473a019'), ('autumn-clerical', '秌', 'c022', 'clerical-92_F09D', 'clerical-40.woff2', 0, '26039078d66f00143bb519fa5bb65667610f9e23')]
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
 metadata={'youngest-oracle': {'image': 'archive/illustrations/jgw-1203/1039.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 1039', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「季」，编号 1039；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1039.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/1039.svg', 'alt': 'JGW 1039 数据集归字「季」的甲骨文摹本', 'witnessId': 'oracle-1039'}}
 for glyph,expected in [('1039', 'bdbfa5a6caba68017dfab7afb8863e1958d06f01')]:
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
 start='// BEGIN GENERATED CURATED SEASON GLYPHS'
 end='// END GENERATED CURATED SEASON GLYPHS'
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
