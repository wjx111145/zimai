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
RECORDS=[['brokenVessel-oracle', '敗', 'c013', 'oracle-41_F22B', 'oracle-22.woff2', 3, 'b0c1809a250fef6384f710075890363644b9d9f1'], ['brokenVessel-bronze', '敗', 'c013', 'bronze-31_F256', 'bronze-26.woff2', 0, '20635db05eee694b95135892a479105bcef1a3bd'], ['brokenVessel-seal', '敗', 'c013', 'seal-27_6557', 'seal-20.woff2', 0, 'af4831abc90fbe51f2c7e252c6be4960a162930a'], ['brokenVessel-clerical', '敗', 'c013', 'clerical-91_F2DC', 'clerical-34.woff2', 0, '41503162c8482f42e1a6746d05f4e3c249a03fdc'], ['smoothHair-oracle', '順', 'c034', 'oracle-44_E25B', 'oracle-29.woff2', 0, 'de087f838b436d03ef3700c7573cdbeacb662472'], ['smoothHair-bronze', '順', 'c034', 'bronze-33_E4C0', 'bronze-38.woff2', 0, '512e30540cffe3cd816dd292a3504f45b4e3ddb2'], ['smoothHair-seal', '順', 'c034', 'seal-27_9806', 'seal-34.woff2', 0, 'f3c4254d73af834616dedd1bc13427d7a7b14ab3'], ['smoothHair-clerical', '順', 'c034', 'clerical-93_E3C3', 'clerical-52.woff2', 1, 'c62a6742e0161d90602291aca7817fd2f8616d1a'], ['hostGuest-oracle', '御', 'c011', 'oracle-41_E9E3', 'oracle-12.woff2', 1, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'], ['hostGuest-bronze', '御', 'c011', 'bronze-31_E980', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'], ['hostGuest-seal', '御', 'c011', 'seal-27_5FA1', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'], ['hostGuest-clerical', '御', 'c011', 'clerical-91_EB17', 'clerical-16.woff2', 1, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'], ['terraceTemple-oracle', '就', 'c009', 'oracle-42_E8D0', 'oracle-4.woff2', 0, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'], ['terraceTemple-bronze', '就', 'c009', 'bronze-34_E75F', 'bronze-4.woff2', 2, 'f53e8a41242268aab893bdd2eb5bd374a8670859'], ['terraceTemple-seal', '就', 'c009', 'seal-27_5C31', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'], ['terraceTemple-clerical', '就', 'c009', 'clerical-92_E55E', 'clerical-6.woff2', 0, '8fe4eede9ef76c139c9fcaf0a1c847c0a889bad4'], ['dispatchLetter-oracle', '遣', 'c031', 'oracle-41_E8D6', 'oracle-7.woff2', 1, '5f3e16184838504db6da72323ab7cb6a1636412c'], ['dispatchLetter-bronze', '遣', 'c031', 'bronze-31_E86C', 'bronze-7.woff2', 1, '2483de778ef1167cf7ddeb09de680995ba2d0dab'], ['dispatchLetter-seal', '遣', 'c031', 'seal-27_9063', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'], ['dispatchLetter-clerical', '遣', 'c031', 'clerical-91_E9AD', 'clerical-10.woff2', 0, '1ce6612d5ac33aa80b9d088392ae925de679ddb4']]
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
 start='// BEGIN GENERATED CURATED ACTIONS 28 PM D GLYPHS'
 end='// END GENERATED CURATED ACTIONS 28 PM D GLYPHS'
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
