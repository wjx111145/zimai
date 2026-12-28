#!/usr/bin/env python3
"""Export exact archive script witnesses for 因、此、至、同、每、伯; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('wrapped-person-oracle', '因', 'c007', 'oracle-43_E581', 'oracle-11.woff2', 0, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'), ('wrapped-person-bronze', '因', 'c007', 'bronze-32_EC8D', 'bronze-12.woff2', 2, '2d3ad096684e79880038a8e10f59f51508796e39'), ('wrapped-person-seal', '因', 'c007', 'seal-27_56E0', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('wrapped-person-clerical', '因', 'c007', 'clerical-92_EAA8', 'clerical-16.woff2', 0, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'), ('stopping-here-oracle', '此', 'c016', 'oracle-41_E83F', 'oracle-1.woff2', 1, 'e92462e7a0d9da0cf70c5e9eeec64f3efb228471'), ('stopping-here-bronze', '此', 'c016', 'bronze-31_E74D', 'bronze-1.woff2', 1, '5982fddf558cc5199e99d1c25b512cc9b6bba8bf'), ('stopping-here-seal', '此', 'c016', 'seal-27_6B64', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('stopping-here-clerical', '此', 'c016', 'clerical-91_E88F', 'clerical-1.woff2', 1, '5e1df935485d501042f1b60fbeba2825dbe856ea'), ('arrive-landmark-oracle', '至', 'c025', 'oracle-43_EB8A', 'oracle-12.woff2', 3, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'), ('arrive-landmark-bronze', '至', 'c025', 'bronze-33_EE65', 'bronze-13.woff2', 0, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('arrive-landmark-seal', '至', 'c025', 'seal-27_81F3', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('arrive-landmark-clerical', '至', 'c025', 'clerical-93_F398', 'clerical-17.woff2', 0, '7f785c8e2dd3dd198a21797db0228fe5baf79632'), ('equal-measures-oracle', '同', 'c006', 'oracle-42_F38F', 'oracle-9.woff2', 1, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('equal-measures-bronze', '同', 'c006', 'bronze-32_F669', 'bronze-9.woff2', 0, '059c4f4ea9d5f1e93614399e586ce6919ec03725'), ('equal-measures-seal', '同', 'c006', 'seal-27_540C', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('equal-measures-clerical', '同', 'c006', 'clerical-92_F442', 'clerical-13.woff2', 0, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'), ('hairpin-woman-oracle', '每', 'c016', 'oracle-41_E295', 'oracle-5.woff2', 1, 'b62ccee3acac007555c43b36559aa5c57858a2e4'), ('hairpin-woman-bronze', '每', 'c016', 'bronze-31_E2DA', 'bronze-6.woff2', 0, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('hairpin-woman-seal', '每', 'c016', 'seal-27_6BCF', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('hairpin-woman-clerical', '每', 'c016', 'clerical-91_E289', 'clerical-8.woff2', 1, 'abbed311e6e4d84fb69af8d5ac5787f506b7e3e2'), ('eldest-brother-oracle', '伯', 'c004', 'oracle-42_F49B', 'oracle-0.woff2', 1, '25db48de79f4a0a7082d17a0f76615de4e267b00'), ('eldest-brother-bronze', '伯', 'c004', 'bronze-32_F793', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('eldest-brother-seal', '伯', 'c004', 'seal-27_4F2F', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('eldest-brother-clerical', '伯', 'c004', 'clerical-92_F5A7', 'clerical-0.woff2', 2, '913f4da935fcd7d691f13a9bebd77e41b0301f34')]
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
 start='// BEGIN GENERATED CURATED RELATIONS 28-B'
 end='// END GENERATED CURATED RELATIONS 28-B'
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
