#!/usr/bin/env python3
"""Export exact three independently checked four-script courses; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[['shield-display-oracle', '盾', 'c021', 'oracle-42_EFAA', 'oracle-1.woff2', 2, 'e92462e7a0d9da0cf70c5e9eeec64f3efb228471'], ['shield-display-bronze', '盾', 'c021', 'bronze-31_F463', 'bronze-1.woff2', 1, '5982fddf558cc5199e99d1c25b512cc9b6bba8bf'], ['shield-display-seal', '盾', 'c021', 'seal-27_76FE', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'], ['shield-display-clerical', '盾', 'c021', 'clerical-91_F3DA', 'clerical-2.woff2', 0, 'c2f02edc65830c83a9343f2ba75b64f9b75decbe'], ['single-clan-oracle', '單', 'c007', 'oracle-41_E70F', 'oracle-19.woff2', 1, 'e6ed446fc1de3242f3980a4fc877242636363002'], ['single-clan-bronze', '單', 'c007', 'bronze-31_E6AB', 'bronze-22.woff2', 2, '3a82c3f6d61cdb44b101f7b2237d4d4445e39089'], ['single-clan-seal', '單', 'c007', 'seal-27_55AE', 'seal-17.woff2', 0, 'd30931ff88236e4e05820996ec9000f66317601e'], ['single-clan-clerical', '單', 'c007', 'clerical-91_E7DB', 'clerical-30.woff2', 1, 'cd4db863319052f74cbf984a1e1a7284b29c3eee'], ['court-govern-oracle', '辟', 'c031', 'oracle-43_E131', 'oracle-0.woff2', 1, '25db48de79f4a0a7082d17a0f76615de4e267b00'], ['court-govern-bronze', '辟', 'c031', 'bronze-33_E6AF', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'], ['court-govern-seal', '辟', 'c031', 'seal-27_8F9F', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'], ['court-govern-clerical', '辟', 'c031', 'clerical-93_E4CD', 'clerical-0.woff2', 0, '913f4da935fcd7d691f13a9bebd77e41b0301f34']]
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
  script={0:'甲骨文',1:'金文',2:'小篆',3:'隶书'}[period]
  metadata[key]={'image':image,'period':script,'label':label,'source':f'汉典字形资料 · {label} · 字形 {row[5]}；識印固定版本字体轮廓（{name}，slot {slot}）','url':row[6],'license':'CC0 1.0','assetSource':BASE+name,'alt':f'{label}中的「{char}」{script}字形','witnessId':witness}
  records[key]={'character':char,'period':period,'witnessId':witness,'archiveLabel':archiveLabel,'sourceUrl':row[6],'license':row[8],'image':image,'sha256':hashlib.sha256(svg).hexdigest(),'font':str(p.relative_to(ROOT)),'slot':slot,'fontSha256':hashes[name]}
 write('assets/glyphs/batch/curated-three30-sources.json',(json.dumps({'records':records},ensure_ascii=False,indent=2)+'\n').encode(),check)
 start='// BEGIN GENERATED CURATED THREE30 GLYPHS'
 end='// END GENERATED CURATED THREE30 GLYPHS'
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
