#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 受、比、企; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('receive-oracle', '受', 'c006', 'oracle-42_E1CF', 'oracle-8.woff2', 6, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('receive-bronze', '受', 'c006', 'bronze-31_F75E', 'bronze-8.woff2', 3, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('receive-seal', '受', 'c006', 'seal-27_53D7', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('receive-clerical', '受', 'c006', 'clerical-91_F621', 'clerical-12.woff2', 2, '5691cd4f86601da146837919fde5593d245b04f7'), ('sideBySide-oracle', '比', 'c016', 'oracle-42_F609', 'oracle-0.woff2', 1, '25db48de79f4a0a7082d17a0f76615de4e267b00'), ('sideBySide-bronze', '比', 'c016', 'bronze-33_E0AB', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('sideBySide-seal', '比', 'c016', 'seal-27_6BD4', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('sideBySide-clerical', '比', 'c016', 'clerical-93_E00A', 'clerical-0.woff2', 0, '913f4da935fcd7d691f13a9bebd77e41b0301f34'), ('tiptoe-oracle', '企', 'c004', 'oracle-42_F48F', 'oracle-6.woff2', 1, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('tiptoe-bronze', '企', 'c004', 'bronze-34_ECD1', 'bronze-7.woff2', 0, '2483de778ef1167cf7ddeb09de680995ba2d0dab'), ('tiptoe-seal', '企', 'c004', 'seal-27_4F01', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('tiptoe-clerical', '企', 'c004', 'clerical-92_F585', 'clerical-10.woff2', 0, '1ce6612d5ac33aa80b9d088392ae925de679ddb4')]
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
 start='// BEGIN GENERATED CURATED BODY ACTIONS 27A GLYPHS'
 end='// END GENERATED CURATED BODY ACTIONS 27A GLYPHS'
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
