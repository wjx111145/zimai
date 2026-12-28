#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for afternoon action and object scenes; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[['elephantWork-oracle', '爲', 'c019', 'oracle-41_EDFA', 'oracle-24.woff2', 1, '3ccbbb1a8159732bf4c0f2ab4870b7862dc51281'], ['elephantWork-bronze', '爲', 'c019', 'bronze-31_EE4C', 'bronze-28.woff2', 0, 'f98d13f04155d61370e83e2014388bb2fbae0089'], ['elephantWork-seal', '爲', 'c019', 'seal-27_70BA', 'seal-23.woff2', 0, '1479d86f0c863e4fce36f877e328541840198048'], ['elephantWork-clerical', '爲', 'c019', 'clerical-91_F05E', 'clerical-38.woff2', 0, '960e60200187745ba585b5787039eed244d13d46'], ['weighGrain-oracle', '量', 'c032', 'oracle-42_EDE1', 'oracle-5.woff2', 1, 'b62ccee3acac007555c43b36559aa5c57858a2e4'], ['weighGrain-bronze', '量', 'c032', 'bronze-33_E0F8', 'bronze-5.woff2', 0, 'cef1647615efb008f01a5faa78d7eda3f8d5bfae'], ['weighGrain-seal', '量', 'c032', 'seal-27_91CF', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'], ['weighGrain-clerical', '量', 'c032', 'clerical-93_E091', 'clerical-7.woff2', 2, '6aa9257a9af96e112855cb9603dce13503c551d4'], ['completeWall-oracle', '成', 'c012', 'oracle-43_F6AE', 'oracle-0.woff2', 1, '25db48de79f4a0a7082d17a0f76615de4e267b00'], ['completeWall-bronze', '成', 'c012', 'bronze-34_E6D9', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'], ['completeWall-seal', '成', 'c012', 'seal-27_6210', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'], ['completeWall-clerical', '成', 'c012', 'clerical-94_EC55', 'clerical-1.woff2', 1, '5e1df935485d501042f1b60fbeba2825dbe856ea'], ['chaseTraveler-oracle', '追', 'c031', 'oracle-41_E8E5', 'oracle-13.woff2', 1, '85975c29f8ed8f01ebdb667f0a3b8cd5cc05d33a'], ['chaseTraveler-bronze', '追', 'c031', 'bronze-31_E8A4', 'bronze-13.woff2', 0, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'], ['chaseTraveler-seal', '追', 'c031', 'seal-27_8FFD', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'], ['chaseTraveler-clerical', '追', 'c031', 'clerical-91_EA04', 'clerical-18.woff2', 1, '93659f2e242cb10ee827cb13606aa338df55abeb'], ['meetOpposite-oracle', '逆', 'c031', 'oracle-41_E876', 'oracle-6.woff2', 1, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'], ['meetOpposite-bronze', '逆', 'c031', 'bronze-31_E836', 'bronze-6.woff2', 1, '687b4bbeed30a2cbf114c4be77c7c4c867314922'], ['meetOpposite-seal', '逆', 'c031', 'seal-27_9006', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'], ['meetOpposite-clerical', '逆', 'c031', 'clerical-91_E948', 'clerical-9.woff2', 1, '499337bc0b08ca0f423bffc94a3fff192f940cce']]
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
  assert row[1]==period and row[8]=='CC0-1.0'
  if name is None:
   assert row[7] and blob((ROOT/row[7]).read_bytes())==gitblob
   metadata[key]={'image':row[7],'period':'小篆','label':'說文篆文 · 中央研究院小學堂','source':'中央研究院小學堂 · 說文篆文 · 字形 27.6298；原始 PNG 未改动','url':row[6],'license':'CC0 1.0','assetSource':row[6],'alt':'說文篆文中的「折」小篆字形','witnessId':witness}
   continue
  assert not row[7] and slots[char][witness]==slot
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
 start='// BEGIN GENERATED CURATED ACTIONS 28 PM C GLYPHS'
 end='// END GENERATED CURATED ACTIONS 28 PM C GLYPHS'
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
