#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 兒、喜、宜、旨、齊、委; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('handBump-oracle', '尤', 'c009', 'oracle-43_F62F', 'oracle-11.woff2', 2, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'), ('handBump-bronze', '尤', 'c009', 'bronze-39_EC1F', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'), ('handBump-seal', '尤', 'c009', 'seal-27_5C24', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('handBump-clerical', '尤', 'c009', 'clerical-94_EC33', 'clerical-16.woff2', 1, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'), ('sweepServant-oracle', '僕', 'c004', 'oracle-45_E3F6', 'oracle-18.woff2', 1, '2c407c0ae048a948ae919465395ab998b01982ad'), ('sweepServant-bronze', '僕', 'c004', 'bronze-35_EF21', 'bronze-20.woff2', 3, 'e0ecd12bb517184b4cfde33183776f0c06ea58fd'), ('sweepServant-seal', '僕', 'c004', 'seal-27_50D5', 'seal-16.woff2', 0, '78736f1466f788d2704a83d6c669fdcee57af22d'), ('sweepServant-clerical', '僕', 'c004', 'clerical-91_EF3C', 'clerical-28.woff2', 0, '4748d4969c19b9a78ff230d00dd397893e608432'), ('servantPosture-oracle', '奴', 'c008', 'oracle-44_E267', 'oracle-6.woff2', 0, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('servantPosture-bronze', '奴', 'c008', 'bronze-33_F1CC', 'bronze-6.woff2', 2, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('servantPosture-seal', '奴', 'c008', 'seal-27_5974', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('servantPosture-clerical', '奴', 'c008', 'clerical-93_F746', 'clerical-9.woff2', 0, '499337bc0b08ca0f423bffc94a3fff192f940cce'), ('campGroup-oracle', '師', 'c010', 'oracle-42_EBFC', 'oracle-21.woff2', 0, 'e3fd9ef83718f683f991b3510e109db6b5c2d82e'), ('campGroup-bronze', '師', 'c010', 'bronze-32_EBA4', 'bronze-24.woff2', 0, '17a786b4b6dee524ebe283703e724f4675d45f38'), ('campGroup-seal', '師', 'c010', 'seal-27_5E2B', 'seal-18.woff2', 0, '6d594f008b8d5d01647980fd9c1e8a26b3620106'), ('campGroup-clerical', '師', 'c010', 'clerical-92_E9CB', 'clerical-32.woff2', 0, 'f7e94c6cb8cc4d410df702c250c49144a12ca393'), ('reciteLow-oracle', '今', 'c003', 'oracle-42_E793', 'oracle-4.woff2', 1, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'), ('reciteLow-bronze', '今', 'c003', 'bronze-32_E703', 'bronze-4.woff2', 0, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('reciteLow-seal', '今', 'c003', 'seal-27_4ECA', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('reciteLow-clerical', '今', 'c003', 'clerical-92_E470', 'clerical-6.woff2', 1, '8fe4eede9ef76c139c9fcaf0a1c847c0a889bad4'), ('attendIllness-oracle', '疾', 'c020', 'oracle-42_F38A', 'oracle-3.woff2', 2, 'c2a379f0c5dd99d9d70814109d11a59e4872d563'), ('attendIllness-bronze', '疾', 'c020', 'bronze-32_F658', 'bronze-4.woff2', 0, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('attendIllness-seal', '疾', 'c020', 'seal-27_75BE', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('attendIllness-clerical', '疾', 'c020', 'clerical-92_F3BF', 'clerical-5.woff2', 2, '69302622f0cc1711f6ab8856afd0be34868382bd'), ('answerYes-oracle', '唯', 'c006', 'oracle-41_E56A', 'oracle-9.woff2', 1, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('answerYes-bronze', '唯', 'c006', 'bronze-31_E53C', 'bronze-10.woff2', 1, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('answerYes-seal', '唯', 'c006', 'seal-27_552F', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('answerYes-clerical', '唯', 'c006', 'clerical-91_E742', 'clerical-13.woff2', 0, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede')]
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
 start='// BEGIN GENERATED CURATED PEOPLE 28 PM D GLYPHS'
 end='// END GENERATED CURATED PEOPLE 28 PM D GLYPHS'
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
