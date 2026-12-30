#!/usr/bin/env python3
"""Export exact 冎 initial form and later 骨 script witnesses; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[['restless-dog-oracle', '狂', 'c019', 'oracle-43_E4C0', 'oracle-4.woff2', 1, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'], ['restless-dog-bronze', '狂', 'c019', 'bronze-38_E1B7', 'bronze-5.woff2', 0, 'cef1647615efb008f01a5faa78d7eda3f8d5bfae'], ['restless-dog-seal', '𤝵', 'c041', 'seal-27_72C2', 'seal-40.woff2', 0, '23e9bc6ffc0c34b0669849a6296abde64525b56a'], ['restless-dog-clerical', '狂', 'c019', 'clerical-93_E924', 'clerical-7.woff2', 0, '6aa9257a9af96e112855cb9603dce13503c551d4'], ['leave-seat-oracle', '退', 'c031', 'oracle-42_E9FB', 'oracle-9.woff2', 0, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'], ['leave-seat-bronze', '退', 'c031', 'bronze-31_E950', 'bronze-9.woff2', 0, '059c4f4ea9d5f1e93614399e586ce6919ec03725'], ['leave-seat-seal', '𢓴', 'c039', 'seal-27_E197', 'seal-39.woff2', 0, '1ee35688af4c6d3a1693a4a1d4d1110e4ec30735'], ['leave-seat-clerical', '退', 'c031', 'clerical-91_EAE1', 'clerical-13.woff2', 0, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'], ['boundary-plant-oracle', '丰', 'c003', 'oracle-42_EC70', 'oracle-2.woff2', 4, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'], ['boundary-plant-bronze', '丰', 'c003', 'bronze-32_EC2F', 'bronze-2.woff2', 0, 'e657946818be553a7c0afb905ae10955ece2a9eb'], ['boundary-plant-seal', '𡴀', 'c038', 'seal-27_4E30', 'seal-38.woff2', 0, 'dacf4976e7c6cdb36956dcc1465d0da4a0495113'], ['boundary-plant-clerical', '丰', 'c003', 'clerical-92_EA17', 'clerical-3.woff2', 0, '17dc3b7d0197525dcca84d885516c0217bb32c77']]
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
 records={}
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
  archiveLabel=' · '.join(x for x in (row[4],row[2],row[3]) if x)
  label=archiveLabel
  if key in ("restless-dog-clerical","boundary-plant-clerical"): label="马王堆帛书 · "+row[2]
  script={0:'甲骨文',1:'金文',2:'小篆',3:'隶书'}[period]
  metadata[key]={'image':image,'period':script,'label':label,'source':f'汉典字形资料 · {label} · 字形 {row[5]}；識印固定版本字体轮廓（{name}，slot {slot}）','url':row[6],'license':'CC0 1.0','assetSource':BASE+name,'alt':f'{label}中的「{char}」{script}字形','witnessId':witness}
  records[key]={'character':char,'period':period,'witnessId':witness,'archiveLabel':archiveLabel,'sourceUrl':row[6],'license':row[8],'image':image,'sha256':hashlib.sha256(svg).hexdigest(),'font':str(p.relative_to(ROOT)),'slot':slot,'fontSha256':hashes[name]}
 write('assets/glyphs/batch/curated-variants30pm-sources.json',(json.dumps({'records':records},ensure_ascii=False,indent=2)+'\n').encode(),check)
 start='// BEGIN GENERATED CURATED VARIANTS30PM GLYPHS'
 end='// END GENERATED CURATED VARIANTS30PM GLYPHS'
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
