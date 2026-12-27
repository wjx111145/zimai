#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 市、用、印; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('market-stalls-oracle', '市', 'c010', 'oracle-45_ECF7', 'oracle-8.woff2', 0, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('market-stalls-bronze', '市', 'c010', 'bronze-32_E81A', 'bronze-8.woff2', 0, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('market-stalls-seal', '市', 'c010', 'seal-27_5E02', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('market-stalls-clerical', '市', 'c010', 'clerical-92_E535', 'clerical-12.woff2', 0, '5691cd4f86601da146837919fde5593d245b04f7'), ('handled-bucket-bronze', '用', 'c020', 'bronze-31_F2BA', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'), ('handled-bucket-seal', '用', 'c020', 'seal-27_7528', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('handled-bucket-clerical', '用', 'c020', 'clerical-91_F344', 'clerical-16.woff2', 0, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'), ('sealing-press-bronze', '印', 'c006', 'bronze-33_E66B', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'), ('sealing-press-seal', '印', 'c006', 'seal-27_5370', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('sealing-press-clerical', '印', 'c006', 'clerical-93_E4AB', 'clerical-16.woff2', 0, '29ebbfbf23b98168dd615eeb5372f856a3e20b91')]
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
 metadata={'handled-bucket-oracle': {'image': 'archive/illustrations/jgw-1203/0253.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0253', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「用」，编号 0253；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0253.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0253.svg', 'alt': 'JGW 0253 数据集归字「用」的甲骨文摹本', 'witnessId': 'oracle-0253'}, 'sealing-press-oracle': {'image': 'archive/illustrations/jgw-1203/0666.svg', 'period': '甲骨文', 'label': '档案归字摹本 · JGW 0666', 'source': 'Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「印」，编号 0666；原始 SVG 未改动', 'url': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0666.svg', 'license': 'CC BY 4.0', 'assetSource': 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/0666.svg', 'alt': 'JGW 0666 数据集归字「印」的甲骨文摹本', 'witnessId': 'oracle-0666'}}
 for glyph,expected in [('0253', 'b9399d2dc3b207e5ea30023c79b4c92e1b7ff5e2'), ('0666', '8d65e4f01e7a579b64bdf71ad5368bfae84b60dc')]:
  assert blob((ROOT/f"archive/illustrations/jgw-1203/{glyph}.svg").read_bytes())==expected,glyph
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
 start='// BEGIN GENERATED CURATED OBJECTS 27EVE-C'
 end='// END GENERATED CURATED OBJECTS 27EVE-C'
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
