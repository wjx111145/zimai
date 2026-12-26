#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 亲属与言语五字; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('elderBrother-oracle', '兄', 'c005', 'oracle-42_F7C7', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('elderBrother-bronze', '兄', 'c005', 'bronze-33_E415', 'bronze-11.woff2', 0, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('elderBrother-seal', '兄', 'c005', 'seal-27_5144', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('elderBrother-clerical', '兄', 'c005', 'clerical-93_E2A7', 'clerical-14.woff2', 0, '3ffd15ab145230e6d7609852507f4035c585e3f8'), ('youngerBrother-oracle', '弟', 'c010', 'oracle-42_EA30', 'oracle-1.woff2', 1, 'e92462e7a0d9da0cf70c5e9eeec64f3efb228471'), ('youngerBrother-bronze', '弟', 'c010', 'bronze-32_E90B', 'bronze-1.woff2', 0, '5982fddf558cc5199e99d1c25b512cc9b6bba8bf'), ('youngerBrother-seal', '弟', 'c010', 'seal-27_5F1F', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('youngerBrother-clerical', '弟', 'c010', 'clerical-92_E624', 'clerical-2.woff2', 0, 'c2f02edc65830c83a9343f2ba75b64f9b75decbe'), ('old-oracle', '老', 'c024', 'oracle-42_F6C5', 'oracle-5.woff2', 1, 'b62ccee3acac007555c43b36559aa5c57858a2e4'), ('old-bronze', '老', 'c024', 'bronze-33_E17D', 'bronze-5.woff2', 0, 'cef1647615efb008f01a5faa78d7eda3f8d5bfae'), ('old-seal', '老', 'c024', 'seal-27_8001', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('old-clerical', '老', 'c024', 'clerical-93_E1BD', 'clerical-7.woff2', 0, '6aa9257a9af96e112855cb9603dce13503c551d4'), ('seeing-oracle', '見', 'c028', 'oracle-42_F821', 'oracle-27.woff2', 1, '484e30d77739344cb6c0b353a9d54b89d7eda083'), ('seeing-bronze', '見', 'c028', 'bronze-33_E455', 'bronze-33.woff2', 0, '47155f15bdaa97e13b9b4cd0ca960bec318fe559'), ('seeing-seal', '見', 'c028', 'seal-27_898B', 'seal-29.woff2', 0, 'd28680da9b6a0aa81c48256a7447ae81e18d0f70'), ('seeing-clerical', '見', 'c028', 'clerical-93_E2CB', 'clerical-45.woff2', 0, '8875c4f22a3fb4e9a895b95df8345f836072e944'), ('speech-oracle', '言', 'c028', 'oracle-41_EC87', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('speech-bronze', '言', 'c028', 'bronze-31_EB9E', 'bronze-11.woff2', 0, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('speech-seal', '言', 'c028', 'seal-27_8A00', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('speech-clerical', '言', 'c028', 'clerical-91_ECC7', 'clerical-15.woff2', 1, 'df2dfc67f54d0944ef09a084e8c237b2616b6d68')]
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
 start='// BEGIN GENERATED CURATED BODY KINSHIP GLYPHS'
 end='// END GENERATED CURATED BODY KINSHIP GLYPHS'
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
