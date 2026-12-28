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
RECORDS=[('orderedSlips-oracle', '侖', 'c004', 'oracle-45_E3E2', 'oracle-18.woff2', 0, '2c407c0ae048a948ae919465395ab998b01982ad'), ('orderedSlips-bronze', '侖', 'c004', 'bronze-32_E700', 'bronze-20.woff2', 0, 'e0ecd12bb517184b4cfde33183776f0c06ea58fd'), ('orderedSlips-seal', '侖', 'c004', 'seal-27_4F96', 'seal-15.woff2', 0, '66b6eeade48cbd7b3ad9f815546909c885276827'), ('orderedSlips-clerical', '侖', 'c004', 'clerical-92_E46C', 'clerical-28.woff2', 0, '4748d4969c19b9a78ff230d00dd397893e608432'), ('luxuryDisplay-oracle', '夸', 'c008', 'oracle-43_E658', 'oracle-4.woff2', 1, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'), ('luxuryDisplay-bronze', '夸', 'c008', 'bronze-33_EA03', 'bronze-5.woff2', 1, 'cef1647615efb008f01a5faa78d7eda3f8d5bfae'), ('luxuryDisplay-seal', '夸', 'c008', 'seal-27_5938', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('luxuryDisplay-clerical', '夸', 'c008', 'clerical-93_EB0B', 'clerical-7.woff2', 0, '6aa9257a9af96e112855cb9603dce13503c551d4'), ('earthenHeight-oracle', '堯', 'c007', 'oracle-43_F2E5', 'oracle-20.woff2', 1, '5ed6a056e5e8175d0251e812bf46ab717086972b'), ('earthenHeight-bronze', '堯', 'c007', 'bronze-34_F520', 'bronze-22.woff2', 0, '3a82c3f6d61cdb44b101f7b2237d4d4445e39089'), ('earthenHeight-seal', '堯', 'c007', 'seal-27_582F', 'seal-17.woff2', 0, 'd30931ff88236e4e05820996ec9000f66317601e'), ('earthenHeight-clerical', '堯', 'c007', 'clerical-94_E607', 'clerical-30.woff2', 0, 'cd4db863319052f74cbf984a1e1a7284b29c3eee'), ('relayCarriage-oracle', '傳', 'c004', 'oracle-42_F506', 'oracle-18.woff2', 2, '2c407c0ae048a948ae919465395ab998b01982ad'), ('relayCarriage-bronze', '傳', 'c004', 'bronze-32_F808', 'bronze-20.woff2', 2, 'e0ecd12bb517184b4cfde33183776f0c06ea58fd'), ('relayCarriage-seal', '傳', 'c004', 'seal-27_50B3', 'seal-16.woff2', 0, '78736f1466f788d2704a83d6c669fdcee57af22d'), ('relayCarriage-clerical', '傳', 'c004', 'clerical-92_F716', 'clerical-28.woff2', 0, '4748d4969c19b9a78ff230d00dd397893e608432'), ('paceBehind-oracle', '後', 'c011', 'oracle-42_E9F9', 'oracle-14.woff2', 1, '5c940c3571497a0d5400e7e54c681318ab5999e8'), ('paceBehind-bronze', '後', 'c011', 'bronze-31_E954', 'bronze-15.woff2', 0, '1f39f68a67d1cff46f4e7e1f761bf42b5cd5d98b'), ('paceBehind-seal', '後', 'c011', 'seal-27_5F8C', 'seal-8.woff2', 0, '547dcf25d6a089e899a8e4b9a40ebb5aa6b28f56'), ('paceBehind-clerical', '後', 'c011', 'clerical-91_EAEB', 'clerical-21.woff2', 1, '850aed501b3af2e922cc5103ac9e195eb6946ca4'), ('pairedAntlers-oracle', '麗', 'c036', 'oracle-44_E280', 'oracle-30.woff2', 0, '6ff3931f9048619df1dcdcb32e4e2eee906f29b8'), ('pairedAntlers-bronze', '麗', 'c036', 'bronze-33_E8F4', 'bronze-39.woff2', 0, '54741d20efc9aa1b77088d9bbd82fe4ee2e346b2'), ('pairedAntlers-seal', '麗', 'c036', 'seal-27_9E97', 'seal-35.woff2', 0, '3cd01e74981f03a7c7758127942a1b4e3f06ce9a'), ('pairedAntlers-clerical', '麗', 'c036', 'clerical-93_E881', 'clerical-54.woff2', 0, '878b71fe93d0aae38c6f680c0af22d7c08d12629')]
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
 start='// BEGIN GENERATED CURATED PEOPLE 28 PM B GLYPHS'
 end='// END GENERATED CURATED PEOPLE 28 PM B GLYPHS'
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
