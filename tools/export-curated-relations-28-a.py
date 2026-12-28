#!/usr/bin/env python3
"""Export exact archive script witnesses for 再、在、有、曲、网、何; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('repeat-bowing-oracle', '再', 'c005', 'oracle-42_E10D', 'oracle-12.woff2', 1, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'), ('repeat-bowing-bronze', '再', 'c005', 'bronze-31_F6B5', 'bronze-12.woff2', 1, '2d3ad096684e79880038a8e10f59f51508796e39'), ('repeat-bowing-seal', '再', 'c005', 'seal-27_518D', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('repeat-bowing-clerical', '再', 'c005', 'clerical-91_F5C2', 'clerical-16.woff2', 0, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'), ('being-present-oracle', '在', 'c007', 'oracle-43_F2B7', 'oracle-12.woff2', 1, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'), ('being-present-bronze', '在', 'c007', 'bronze-34_E037', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'), ('being-present-seal', '在', 'c007', 'seal-27_5728', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('being-present-clerical', '在', 'c007', 'clerical-94_E53A', 'clerical-17.woff2', 1, '7f785c8e2dd3dd198a21797db0228fe5baf79632'), ('holding-meat-oracle', '有', 'c014', 'oracle-42_EED0', 'oracle-11.woff2', 2, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'), ('holding-meat-bronze', '有', 'c014', 'bronze-32_F091', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'), ('holding-meat-seal', '有', 'c014', 'seal-27_6709', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('holding-meat-clerical', '有', 'c014', 'clerical-92_EED6', 'clerical-16.woff2', 1, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'), ('bent-vessel-oracle', '曲', 'c014', 'oracle-44_E292', 'oracle-7.woff2', 1, '5f3e16184838504db6da72323ab7cb6a1636412c'), ('bent-vessel-bronze', '曲', 'c014', 'bronze-33_F5DD', 'bronze-7.woff2', 0, '2483de778ef1167cf7ddeb09de680995ba2d0dab'), ('bent-vessel-seal', '曲', 'c014', 'seal-27_66F2', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('bent-vessel-clerical', '曲', 'c014', 'clerical-94_E0D2', 'clerical-10.woff2', 0, '1ce6612d5ac33aa80b9d088392ae925de679ddb4'), ('woven-mesh-oracle', '网', 'c024', 'oracle-42_F3C4', 'oracle-9.woff2', 0, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('woven-mesh-bronze', '网', 'c024', 'bronze-32_F693', 'bronze-10.woff2', 0, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('woven-mesh-seal', '网', 'c024', 'seal-27_7F51', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('woven-mesh-clerical', '网', 'c024', 'clerical-92_F46E', 'clerical-13.woff2', 0, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'), ('shouldering-load-oracle', '何', 'c004', 'oracle-42_E3DD', 'oracle-3.woff2', 1, 'c2a379f0c5dd99d9d70814109d11a59e4872d563'), ('shouldering-load-bronze', '何', 'c004', 'bronze-32_F7B8', 'bronze-3.woff2', 0, '9e82755ab8f22765a28eabc09e259784e01300e3'), ('shouldering-load-seal', '何', 'c004', 'seal-27_4F55', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('shouldering-load-clerical', '何', 'c004', 'clerical-92_F5EC', 'clerical-4.woff2', 0, '33b1f67a8a963d2f1116c872a135b2ccb0f19493')]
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
 start='// BEGIN GENERATED CURATED RELATIONS 28-A'
 end='// END GENERATED CURATED RELATIONS 28-A'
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
