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
RECORDS=[('liftBurden-oracle', '克', 'c005', 'oracle-42_F08B', 'oracle-4.woff2', 1, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'), ('liftBurden-bronze', '克', 'c005', 'bronze-32_F270', 'bronze-5.woff2', 5, 'cef1647615efb008f01a5faa78d7eda3f8d5bfae'), ('liftBurden-seal', '克', 'c005', 'seal-27_514B', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('liftBurden-clerical', '克', 'c005', 'clerical-92_EFB4', 'clerical-7.woff2', 0, '6aa9257a9af96e112855cb9603dce13503c551d4'), ('carveJadeGrid-oracle', '周', 'c006', 'oracle-41_E5BB', 'oracle-12.woff2', 0, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'), ('carveJadeGrid-bronze', '周', 'c006', 'bronze-31_E60F', 'bronze-13.woff2', 1, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('carveJadeGrid-seal', '周', 'c006', 'seal-27_5468', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('carveJadeGrid-clerical', '周', 'c006', 'clerical-91_E77A', 'clerical-17.woff2', 1, '7f785c8e2dd3dd198a21797db0228fe5baf79632'), ('restAtInn-oracle', '宛', 'c009', 'oracle-42_F285', 'oracle-9.woff2', 1, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('restAtInn-bronze', '宛', 'c009', 'bronze-32_F586', 'bronze-9.woff2', 0, '059c4f4ea9d5f1e93614399e586ce6919ec03725'), ('restAtInn-seal', '宛', 'c009', 'seal-27_5B9B', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('restAtInn-clerical', '宛', 'c009', 'clerical-92_F1CF', 'clerical-13.woff2', 2, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'), ('craftImitation-oracle', '效', 'c013', 'oracle-41_F1E4', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('craftImitation-bronze', '效', 'c013', 'bronze-31_F1E5', 'bronze-10.woff2', 2, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('craftImitation-seal', '效', 'c013', 'seal-27_6548', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('craftImitation-clerical', '效', 'c013', 'clerical-91_F25D', 'clerical-14.woff2', 2, '3ffd15ab145230e6d7609852507f4035c585e3f8'), ('pairedVessels-oracle', '爽', 'c019', 'oracle-43_E659', 'oracle-8.woff2', 1, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('pairedVessels-bronze', '爽', 'c019', 'bronze-31_F374', 'bronze-9.woff2', 1, '059c4f4ea9d5f1e93614399e586ce6919ec03725'), ('pairedVessels-seal', '爽', 'c019', 'seal-27_723D', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('pairedVessels-clerical', '爽', 'c019', 'clerical-91_F36F', 'clerical-12.woff2', 2, '5691cd4f86601da146837919fde5593d245b04f7'), ('thoughtfulMind-oracle', '念', 'c011', 'oracle-41_E622', 'oracle-6.woff2', 0, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('thoughtfulMind-bronze', '念', 'c011', 'bronze-33_EB69', 'bronze-6.woff2', 2, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('thoughtfulMind-seal', '念', 'c011', 'seal-27_5FF5', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('thoughtfulMind-clerical', '念', 'c011', 'clerical-93_ECBE', 'clerical-9.woff2', 1, '499337bc0b08ca0f423bffc94a3fff192f940cce'), ('teachWisdom-oracle', '智', 'c014', 'oracle-41_F572', 'oracle-12.woff2', 0, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'), ('teachWisdom-bronze', '智', 'c014', 'bronze-35_F6B2', 'bronze-13.woff2', 4, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('teachWisdom-seal', '智', 'c014', 'seal-27_667A', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('teachWisdom-clerical', '智', 'c014', 'clerical-91_F40F', 'clerical-17.woff2', 2, '7f785c8e2dd3dd198a21797db0228fe5baf79632'), ('nimbleWeave-oracle', '敏', 'c013', 'oracle-41_F1DB', 'oracle-6.woff2', 1, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('nimbleWeave-bronze', '敏', 'c013', 'bronze-31_F1CF', 'bronze-6.woff2', 1, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('nimbleWeave-seal', '敏', 'c013', 'seal-27_654F', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('nimbleWeave-clerical', '敏', 'c013', 'clerical-91_F254', 'clerical-9.woff2', 2, '499337bc0b08ca0f423bffc94a3fff192f940cce')]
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
 start='// BEGIN GENERATED CURATED PEOPLE 28 PM C GLYPHS'
 end='// END GENERATED CURATED PEOPLE 28 PM C GLYPHS'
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
