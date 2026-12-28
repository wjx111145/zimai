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
RECORDS=[['oldOwl-oracle', '舊', 'c025', 'oracle-41_F7C3', 'oracle-26.woff2', 1, '0386276a4ad174a1370599bc8ba472cb212e122a'], ['oldOwl-bronze', '舊', 'c025', 'bronze-31_F61F', 'bronze-32.woff2', 2, 'c047fb13b3afe67e334fd42c55050b8fff1a2fec'], ['oldOwl-seal', '舊', 'c025', 'seal-27_820A', 'seal-27.woff2', 0, '580dfa1fa8014df4ee264b88a7243e0b811061d4'], ['oldOwl-clerical', '舊', 'c025', 'clerical-91_F4CC', 'clerical-43.woff2', 0, '4a0d591ece5e06d1d023408e34d0d4eeab51c13c'], ['clearMeal-oracle', '徹', 'c011', 'oracle-41_F1D0', 'oracle-22.woff2', 1, 'b0c1809a250fef6384f710075890363644b9d9f1'], ['clearMeal-bronze', '徹', 'c011', 'bronze-31_F1C0', 'bronze-25.woff2', 1, 'b7a51f531c95347d3b49da8e9b5fb0a33bc4a83b'], ['clearMeal-seal', '徹', 'c011', 'seal-27_5FB9', 'seal-19.woff2', 0, '697f8ca31d93da16e8a2390d734b7a849f3c28a2'], ['clearMeal-clerical', '徹', 'c011', 'clerical-91_F24A', 'clerical-32.woff2', 0, 'f7e94c6cb8cc4d410df702c250c49144a12ca393'], ['turnBanner-oracle', '旋', 'c013', 'oracle-42_EE34', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'], ['turnBanner-bronze', '旋', 'c013', 'bronze-32_EF2E', 'bronze-11.woff2', 0, '8439b0b929639a2c99dc08498b2415bb1e15bab3'], ['turnBanner-seal', '旋', 'c013', 'seal-27_65CB', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'], ['turnBanner-clerical', '旋', 'c013', 'clerical-92_EE55', 'clerical-15.woff2', 0, 'df2dfc67f54d0944ef09a084e8c237b2616b6d68'], ['twistedCord-oracle', '率', 'c019', 'oracle-43_F145', 'oracle-5.woff2', 1, 'b62ccee3acac007555c43b36559aa5c57858a2e4'], ['twistedCord-bronze', '率', 'c019', 'bronze-33_F7C2', 'bronze-6.woff2', 0, '687b4bbeed30a2cbf114c4be77c7c4c867314922'], ['twistedCord-seal', '率', 'c019', 'seal-27_7387', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'], ['twistedCord-clerical', '率', 'c019', 'clerical-94_E3B9', 'clerical-8.woff2', 0, 'abbed311e6e4d84fb69af8d5ac5787f506b7e3e2'], ['steamingRice-oracle', '曾', 'c014', 'oracle-45_F150', 'oracle-12.woff2', 1, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'], ['steamingRice-bronze', '曾', 'c014', 'bronze-31_E3C0', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'], ['steamingRice-seal', '曾', 'c014', 'seal-27_66FE', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'], ['steamingRice-clerical', '曾', 'c014', 'clerical-91_E5E8', 'clerical-17.woff2', 0, '7f785c8e2dd3dd198a21797db0228fe5baf79632']]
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
 start='// BEGIN GENERATED CURATED ACTIONS 28 PM A GLYPHS'
 end='// END GENERATED CURATED ACTIONS 28 PM A GLYPHS'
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
