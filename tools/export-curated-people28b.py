#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 聽、視、妻、命、如、任; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('listenVoices-oracle', '聽', 'c024', 'oracle-43_EC25', 'oracle-26.woff2', 3, '0386276a4ad174a1370599bc8ba472cb212e122a'), ('listenVoices-bronze', '聽', 'c024', 'bronze-33_EEF5', 'bronze-31.woff2', 0, '121a6fe7f99d3448966ea8ef97493df3258eab0f'), ('listenVoices-seal', '聽', 'c024', 'seal-27_807D', 'seal-27.woff2', 0, '580dfa1fa8014df4ee264b88a7243e0b811061d4'), ('listenVoices-clerical', '聽', 'c024', 'clerical-93_F4EA', 'clerical-43.woff2', 1, '4a0d591ece5e06d1d023408e34d0d4eeab51c13c'), ('inspectPottery-oracle', '視', 'c028', 'oracle-42_F822', 'oracle-27.woff2', 1, '484e30d77739344cb6c0b353a9d54b89d7eda083'), ('inspectPottery-bronze', '視', 'c028', 'bronze-33_E467', 'bronze-33.woff2', 1, '47155f15bdaa97e13b9b4cd0ca960bec318fe559'), ('inspectPottery-seal', '視', 'c028', 'seal-27_8996', 'seal-29.woff2', 0, 'd28680da9b6a0aa81c48256a7447ae81e18d0f70'), ('inspectPottery-clerical', '視', 'c028', 'clerical-93_E2D8', 'clerical-45.woff2', 1, '8875c4f22a3fb4e9a895b95df8345f836072e944'), ('bindHairWife-oracle', '妻', 'c008', 'oracle-41_F1E3', 'oracle-6.woff2', 5, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('bindHairWife-bronze', '妻', 'c008', 'bronze-33_F11C', 'bronze-7.woff2', 1, '2483de778ef1167cf7ddeb09de680995ba2d0dab'), ('bindHairWife-seal', '妻', 'c008', 'seal-27_59BB', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('bindHairWife-clerical', '妻', 'c008', 'clerical-93_F702', 'clerical-10.woff2', 1, '1ce6612d5ac33aa80b9d088392ae925de679ddb4'), ('appointRuler-oracle', '命', 'c006', 'oracle-41_E539', 'oracle-6.woff2', 1, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('appointRuler-bronze', '命', 'c006', 'bronze-31_E4EE', 'bronze-6.woff2', 1, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('appointRuler-seal', '命', 'c006', 'seal-27_547D', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('appointRuler-clerical', '命', 'c006', 'clerical-91_E726', 'clerical-9.woff2', 0, '499337bc0b08ca0f423bffc94a3fff192f940cce'), ('answerThenGo-oracle', '如', 'c008', 'oracle-43_ED87', 'oracle-7.woff2', 4, '5f3e16184838504db6da72323ab7cb6a1636412c'), ('answerThenGo-bronze', '如', 'c008', 'bronze-33_F213', 'bronze-8.woff2', 0, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('answerThenGo-seal', '如', 'c008', 'seal-27_5982', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('answerThenGo-clerical', '如', 'c008', 'clerical-93_F78D', 'clerical-11.woff2', 4, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'), ('carryResponsibility-oracle', '任', 'c004', 'oracle-42_F4F6', 'oracle-7.woff2', 1, '5f3e16184838504db6da72323ab7cb6a1636412c'), ('carryResponsibility-bronze', '任', 'c004', 'bronze-32_F7F9', 'bronze-7.woff2', 1, '2483de778ef1167cf7ddeb09de680995ba2d0dab'), ('carryResponsibility-seal', '任', 'c004', 'seal-27_4EFB', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('carryResponsibility-clerical', '任', 'c004', 'clerical-92_F6D7', 'clerical-10.woff2', 2, '1ce6612d5ac33aa80b9d088392ae925de679ddb4')]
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
 start='// BEGIN GENERATED CURATED PEOPLE 28 B GLYPHS'
 end='// END GENERATED CURATED PEOPLE 28 B GLYPHS'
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
