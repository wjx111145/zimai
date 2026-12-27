#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 涉、宗、室、安; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('ford-river-oracle', '涉', 'c017', 'oracle-43_E97E', 'oracle-8.woff2', 7, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('ford-river-bronze', '涉', 'c017', 'bronze-33_EC90', 'bronze-8.woff2', 1, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('ford-river-seal', '涉', 'c017', 'seal-27_E972', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('ford-river-clerical', '涉', 'c017', 'clerical-93_F20B', 'clerical-11.woff2', 0, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'), ('ancestral-hall-oracle', '宗', 'c009', 'oracle-42_F237', 'oracle-13.woff2', 5, '85975c29f8ed8f01ebdb667f0a3b8cd5cc05d33a'), ('ancestral-hall-bronze', '宗', 'c009', 'bronze-32_F5B3', 'bronze-13.woff2', 0, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('ancestral-hall-seal', '宗', 'c009', 'seal-27_5B97', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('ancestral-hall-clerical', '宗', 'c009', 'clerical-92_F322', 'clerical-18.woff2', 0, '93659f2e242cb10ee827cb13606aa338df55abeb'), ('dwelling-room-oracle', '室', 'c009', 'oracle-42_F1CC', 'oracle-8.woff2', 2, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('dwelling-room-bronze', '室', 'c009', 'bronze-32_F39F', 'bronze-8.woff2', 1, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('dwelling-room-seal', '室', 'c009', 'seal-27_5BA4', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('dwelling-room-clerical', '室', 'c009', 'clerical-92_F1B1', 'clerical-12.woff2', 0, '5691cd4f86601da146837919fde5593d245b04f7'), ('settled-kneel-oracle', '安', 'c009', 'oracle-42_F1F7', 'oracle-0.woff2', 5, '25db48de79f4a0a7082d17a0f76615de4e267b00'), ('settled-kneel-bronze', '安', 'c009', 'bronze-32_F3FC', 'bronze-0.woff2', 2, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('settled-kneel-seal', '安', 'c009', 'seal-27_5B89', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('settled-kneel-clerical', '安', 'c009', 'clerical-92_F1F1', 'clerical-0.woff2', 1, '913f4da935fcd7d691f13a9bebd77e41b0301f34')]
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
 start='// BEGIN GENERATED CURATED EVE27 PLACES FIRST GLYPHS'
 end='// END GENERATED CURATED EVE27 PLACES FIRST GLYPHS'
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
