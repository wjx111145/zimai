#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 即、既、利、入、盥; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[['toMeal-oracle', '卽', 'c006', 'oracle-42_E6C6', 'oracle-19.woff2', 0, 'e6ed446fc1de3242f3980a4fc877242636363002'], ['toMeal-bronze', '卽', 'c006', 'bronze-32_E630', 'bronze-21.woff2', 2, '24b94df42c53211c6fdc6edf858407132f019701'], ['toMeal-seal', '卽', 'c006', 'seal-27_5373', 'seal-16.woff2', 0, '78736f1466f788d2704a83d6c669fdcee57af22d'], ['toMeal-clerical', '卽', 'c006', 'clerical-92_E3C6', 'clerical-29.woff2', 0, 'd59131f26f0402e0d5c7eddb3197ebfb1b2dd6f4'], ['finishedMeal-oracle', '既', 'c013', 'oracle-42_E6F2', 'oracle-4.woff2', 1, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'], ['finishedMeal-bronze', '既', 'c013', 'bronze-32_E63C', 'bronze-4.woff2', 0, 'f53e8a41242268aab893bdd2eb5bd374a8670859'], ['finishedMeal-seal', '旣', 'c013', 'seal-27_65E2', 'seal-20.woff2', 0, 'af4831abc90fbe51f2c7e252c6be4960a162930a'], ['finishedMeal-clerical', '既', 'c013', 'clerical-92_E3DB', 'clerical-5.woff2', 3, '69302622f0cc1711f6ab8856afd0be34868382bd'], ['grainHarvest-oracle', '利', 'c005', 'oracle-42_E244', 'oracle-5.woff2', 1, 'b62ccee3acac007555c43b36559aa5c57858a2e4'], ['grainHarvest-bronze', '利', 'c005', 'bronze-31_F836', 'bronze-5.woff2', 0, 'cef1647615efb008f01a5faa78d7eda3f8d5bfae'], ['grainHarvest-seal', '利', 'c005', 'seal-27_5229', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'], ['grainHarvest-clerical', '利', 'c005', 'clerical-91_F7B7', 'clerical-7.woff2', 2, '6aa9257a9af96e112855cb9603dce13503c551d4'], ['enterInside-oracle', '入', 'c005', 'oracle-42_E7C4', 'oracle-7.woff2', 1, '5f3e16184838504db6da72323ab7cb6a1636412c'], ['enterInside-bronze', '入', 'c005', 'bronze-32_E73D', 'bronze-8.woff2', 2, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'], ['enterInside-seal', '入', 'c005', 'seal-27_5165', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'], ['enterInside-clerical', '入', 'c005', 'clerical-92_E49A', 'clerical-11.woff2', 2, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'], ['ritualHandwash-oracle', '盥', 'c021', 'oracle-42_E627', 'oracle-16.woff2', 1, 'c0001faa90d3d4c4d3e53ed258a66ef140a2d0a5'], ['ritualHandwash-bronze', '盥', 'c021', 'bronze-32_E5B3', 'bronze-17.woff2', 0, '7910bf2b54dd3bc7c147d4b41c2ce0259c1efab0'], ['ritualHandwash-seal', '盥', 'c021', 'seal-27_76E5', 'seal-10.woff2', 0, '4bcd239e6ec43769fb8ccce3c6f095d28b9e6684'], ['ritualHandwash-clerical', '盥', 'c021', 'clerical-92_E364', 'clerical-24.woff2', 0, 'f7065b57bbefbdbef53f51e712cfe6ac7c64362b']]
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
 start='// BEGIN GENERATED CURATED ACTIONS 28 A GLYPHS'
 end='// END GENERATED CURATED ACTIONS 28 A GLYPHS'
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
