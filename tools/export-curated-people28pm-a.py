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
RECORDS=[('infantCrown-oracle', '兒', 'c005', 'oracle-42_F77A', 'oracle-19.woff2', 1, 'e6ed446fc1de3242f3980a4fc877242636363002'), ('infantCrown-bronze', '兒', 'c005', 'bronze-33_E409', 'bronze-20.woff2', 5, 'e0ecd12bb517184b4cfde33183776f0c06ea58fd'), ('infantCrown-seal', '兒', 'c005', 'seal-27_5152', 'seal-16.woff2', 0, '78736f1466f788d2704a83d6c669fdcee57af22d'), ('infantCrown-clerical', '兒', 'c005', 'clerical-93_E28E', 'clerical-29.woff2', 0, 'd59131f26f0402e0d5c7eddb3197ebfb1b2dd6f4'), ('drumJoy-oracle', '喜', 'c007', 'oracle-42_E4B8', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('drumJoy-bronze', '喜', 'c007', 'bronze-36_E61D', 'bronze-10.woff2', 6, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('drumJoy-seal', '喜', 'c007', 'seal-27_559C', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('drumJoy-clerical', '喜', 'c007', 'clerical-92_E287', 'clerical-14.woff2', 0, '3ffd15ab145230e6d7609852507f4035c585e3f8'), ('offeringFoodYi-oracle', '宜', 'c009', 'oracle-43_F3DD', 'oracle-11.woff2', 1, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'), ('offeringFoodYi-bronze', '宜', 'c009', 'bronze-32_F54E', 'bronze-11.woff2', 2, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('offeringFoodYi-seal', '宜', 'c009', 'seal-27_5B9C', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('offeringFoodYi-clerical', '宜', 'c009', 'clerical-92_F29C', 'clerical-15.woff2', 1, 'df2dfc67f54d0944ef09a084e8c237b2616b6d68'), ('tasteSpoon-oracle', '旨', 'c013', 'oracle-42_E4A7', 'oracle-12.woff2', 2, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'), ('tasteSpoon-bronze', '旨', 'c013', 'bronze-32_E411', 'bronze-13.woff2', 3, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('tasteSpoon-seal', '旨', 'c013', 'seal-27_65E8', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('tasteSpoon-clerical', '旨', 'c013', 'clerical-92_E27A', 'clerical-17.woff2', 0, '7f785c8e2dd3dd198a21797db0228fe5baf79632'), ('evenGrain-oracle', '齊', 'c036', 'oracle-42_F011', 'oracle-30.woff2', 2, '6ff3931f9048619df1dcdcb32e4e2eee906f29b8'), ('evenGrain-bronze', '齊', 'c036', 'bronze-32_F172', 'bronze-39.woff2', 5, '54741d20efc9aa1b77088d9bbd82fe4ee2e346b2'), ('evenGrain-seal', '齊', 'c036', 'seal-27_9F4A', 'seal-36.woff2', 0, 'bd87713e3ea3b02ac55e7d895df253426599437a'), ('evenGrain-clerical', '齊', 'c036', 'clerical-92_EF64', 'clerical-54.woff2', 0, '878b71fe93d0aae38c6f680c0af22d7c08d12629'), ('droopingGrain-oracle', '委', 'c008', 'oracle-42_F132', 'oracle-9.woff2', 1, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('droopingGrain-bronze', '委', 'c008', 'bronze-33_F5A6', 'bronze-10.woff2', 0, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('droopingGrain-seal', '委', 'c008', 'seal-27_59D4', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('droopingGrain-clerical', '委', 'c008', 'clerical-93_F774', 'clerical-13.woff2', 0, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede')]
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
 start='// BEGIN GENERATED CURATED PEOPLE 28 PM A GLYPHS'
 end='// END GENERATED CURATED PEOPLE 28 PM A GLYPHS'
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
