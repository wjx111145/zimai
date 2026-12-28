#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 正、各、劳、求、祈; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[['journeyGoal-oracle', '正', 'c016', 'oracle-41_E84A', 'oracle-12.woff2', 1, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'], ['journeyGoal-bronze', '正', 'c016', 'bronze-31_E75B', 'bronze-13.woff2', 1, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'], ['journeyGoal-seal', '正', 'c016', 'seal-27_6B63', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'], ['journeyGoal-clerical', '正', 'c016', 'clerical-91_E89D', 'clerical-17.woff2', 0, '7f785c8e2dd3dd198a21797db0228fe5baf79632'], ['reachShelter-oracle', '各', 'c006', 'oracle-41_E603', 'oracle-2.woff2', 1, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'], ['reachShelter-bronze', '各', 'c006', 'bronze-31_E652', 'bronze-2.woff2', 1, 'e657946818be553a7c0afb905ae10955ece2a9eb'], ['reachShelter-seal', '各', 'c006', 'seal-27_5404', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'], ['reachShelter-clerical', '各', 'c006', 'clerical-91_E7A0', 'clerical-4.woff2', 0, '33b1f67a8a963d2f1116c872a135b2ccb0f19493'], ['sewByLamplight-oracle', '勞', 'c005', 'oracle-45_EC2B', 'oracle-19.woff2', 0, 'e6ed446fc1de3242f3980a4fc877242636363002'], ['sewByLamplight-bronze', '勞', 'c005', 'bronze-39_E398', 'bronze-21.woff2', 2, '24b94df42c53211c6fdc6edf858407132f019701'], ['sewByLamplight-seal', '勞', 'c005', 'seal-27_52DE', 'seal-16.woff2', 0, '78736f1466f788d2704a83d6c669fdcee57af22d'], ['sewByLamplight-clerical', '勞', 'c005', 'clerical-94_E738', 'clerical-29.woff2', 0, 'd59131f26f0402e0d5c7eddb3197ebfb1b2dd6f4'], ['searchMetal-oracle', '求', 'c016', 'oracle-41_F149', 'oracle-7.woff2', 0, '5f3e16184838504db6da72323ab7cb6a1636412c'], ['searchMetal-bronze', '求', 'c016', 'bronze-33_E16E', 'bronze-7.woff2', 2, '2483de778ef1167cf7ddeb09de680995ba2d0dab'], ['searchMetal-seal', '求', 'c016', 'seal-27_88D8', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'], ['searchMetal-clerical', '求', 'c016', 'clerical-93_E1B8', 'clerical-10.woff2', 2, '1ce6612d5ac33aa80b9d088392ae925de679ddb4'], ['rainPrayer-oracle', '祈', 'c021', 'oracle-41_E15D', 'oracle-6.woff2', 1, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'], ['rainPrayer-bronze', '祈', 'c021', 'bronze-31_E148', 'bronze-7.woff2', 1, '2483de778ef1167cf7ddeb09de680995ba2d0dab'], ['rainPrayer-seal', '祈', 'c021', 'seal-27_7948', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'], ['rainPrayer-clerical', '祈', 'c021', 'clerical-91_E128', 'clerical-10.woff2', 1, '1ce6612d5ac33aa80b9d088392ae925de679ddb4']]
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
 start='// BEGIN GENERATED CURATED ACTIONS 28 B GLYPHS'
 end='// END GENERATED CURATED ACTIONS 28 B GLYPHS'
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
