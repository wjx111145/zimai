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
RECORDS=[['woodHarvest-oracle', '伐', 'c004', 'oracle-42_F51B', 'oracle-2.woff2', 1, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'], ['woodHarvest-bronze', '伐', 'c004', 'bronze-32_F826', 'bronze-2.woff2', 2, 'e657946818be553a7c0afb905ae10955ece2a9eb'], ['woodHarvest-seal', '伐', 'c004', 'seal-27_4F10', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'], ['woodHarvest-clerical', '伐', 'c004', 'clerical-92_F780', 'clerical-2.woff2', 1, 'c2f02edc65830c83a9343f2ba75b64f9b75decbe'], ['farJourney-oracle', '征', 'c011', 'oracle-41_E86F', 'oracle-12.woff2', 2, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'], ['farJourney-bronze', '征', 'c011', 'bronze-31_E7FC', 'bronze-13.woff2', 3, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'], ['farJourney-seal', '征', 'c011', 'seal-27_E15D', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'], ['farJourney-clerical', '征', 'c011', 'clerical-91_E8E1', 'clerical-17.woff2', 0, '7f785c8e2dd3dd198a21797db0228fe5baf79632'], ['feastFinished-oracle', '咸', 'c006', 'oracle-41_E576', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'], ['feastFinished-bronze', '咸', 'c006', 'bronze-31_E595', 'bronze-10.woff2', 3, '13188351737e6899114a6bc4de3e387dc6f1531e'], ['feastFinished-seal', '咸', 'c006', 'seal-27_54B8', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'], ['feastFinished-clerical', '咸', 'c006', 'clerical-91_E767', 'clerical-14.woff2', 1, '3ffd15ab145230e6d7609852507f4035c585e3f8'], ['lastWeave-oracle', '終', 'c023', 'oracle-43_F0F5', 'oracle-26.woff2', 1, '0386276a4ad174a1370599bc8ba472cb212e122a'], ['lastWeave-bronze', '終', 'c023', 'bronze-33_F6A6', 'bronze-31.woff2', 1, '121a6fe7f99d3448966ea8ef97493df3258eab0f'], ['lastWeave-seal', '終', 'c023', 'seal-27_7D42', 'seal-26.woff2', 0, '579e013cf094ac7bf3ad05e8a87c4507724df61b'], ['lastWeave-clerical', '終', 'c023', 'clerical-94_E240', 'clerical-41.woff2', 0, 'a145317e64bf06c3276eda710261c23d33b9309d'], ['ritualArchery-oracle', '射', 'c009', 'oracle-42_E810', 'oracle-7.woff2', 1, '5f3e16184838504db6da72323ab7cb6a1636412c'], ['ritualArchery-bronze', '射', 'c009', 'bronze-32_E798', 'bronze-8.woff2', 3, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'], ['ritualArchery-seal', '射', 'c009', 'seal-27_F0F5', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'], ['ritualArchery-clerical', '射', 'c009', 'clerical-92_E4D4', 'clerical-11.woff2', 3, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0']]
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
 start='// BEGIN GENERATED CURATED ACTIONS 28 PM E GLYPHS'
 end='// END GENERATED CURATED ACTIONS 28 PM E GLYPHS'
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
