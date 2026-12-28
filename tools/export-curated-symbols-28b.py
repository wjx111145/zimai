#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 可、才、必、夫、甫、弗、不、丁; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('permission-gate-oracle', '可', 'c006', 'oracle-42_E437', 'oracle-4.woff2', 3, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'), ('permission-gate-bronze', '可', 'c006', 'bronze-32_E374', 'bronze-5.woff2', 0, 'cef1647615efb008f01a5faa78d7eda3f8d5bfae'), ('permission-gate-seal', '可', 'c006', 'seal-27_53EF', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('permission-gate-clerical', '可', 'c006', 'clerical-92_E21E', 'clerical-7.woff2', 0, '6aa9257a9af96e112855cb9603dce13503c551d4'), ('earth-stake-oracle', '才', 'c012', 'oracle-42_EB7D', 'oracle-0.woff2', 0, '25db48de79f4a0a7082d17a0f76615de4e267b00'), ('earth-stake-bronze', '才', 'c012', 'bronze-32_EAEF', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('earth-stake-seal', '才', 'c012', 'seal-27_624D', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('earth-stake-clerical', '才', 'c012', 'clerical-92_E9A3', 'clerical-1.woff2', 1, '5e1df935485d501042f1b60fbeba2825dbe856ea'), ('ancient-handle-oracle', '必', 'c011', 'oracle-42_F666', 'oracle-0.woff2', 1, '25db48de79f4a0a7082d17a0f76615de4e267b00'), ('ancient-handle-bronze', '必', 'c011', 'bronze-31_E430', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('ancient-handle-seal', '必', 'c011', 'seal-27_5FC5', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('ancient-handle-clerical', '必', 'c011', 'clerical-91_E61E', 'clerical-0.woff2', 0, '913f4da935fcd7d691f13a9bebd77e41b0301f34'), ('adult-hairpin-oracle', '夫', 'c008', 'oracle-43_E769', 'oracle-2.woff2', 1, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'), ('adult-hairpin-bronze', '夫', 'c008', 'bronze-33_EAFA', 'bronze-2.woff2', 0, 'e657946818be553a7c0afb905ae10955ece2a9eb'), ('adult-hairpin-seal', '夫', 'c008', 'seal-27_592B', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('adult-hairpin-clerical', '夫', 'c008', 'clerical-93_EBDE', 'clerical-3.woff2', 0, '17dc3b7d0197525dcca84d885516c0217bb32c77'), ('seedling-plot-oracle', '甫', 'c020', 'oracle-45_F15A', 'oracle-2.woff2', 1, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'), ('seedling-plot-bronze', '甫', 'c020', 'bronze-31_F355', 'bronze-2.woff2', 0, 'e657946818be553a7c0afb905ae10955ece2a9eb'), ('seedling-plot-seal', '甫', 'c020', 'seal-27_752B', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('seedling-plot-clerical', '甫', 'c020', 'clerical-91_F34F', 'clerical-3.woff2', 2, '17dc3b7d0197525dcca84d885516c0217bb32c77'), ('cannot-restore-oracle', '弗', 'c010', 'oracle-43_EE67', 'oracle-2.woff2', 2, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'), ('cannot-restore-bronze', '弗', 'c010', 'bronze-33_F29A', 'bronze-2.woff2', 0, 'e657946818be553a7c0afb905ae10955ece2a9eb'), ('cannot-restore-seal', '弗', 'c010', 'seal-27_5F17', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('cannot-restore-clerical', '弗', 'c010', 'clerical-93_F801', 'clerical-3.woff2', 0, '17dc3b7d0197525dcca84d885516c0217bb32c77'), ('flower-calyx-oracle', '不', 'c003', 'oracle-43_EB5C', 'oracle-0.woff2', 1, '25db48de79f4a0a7082d17a0f76615de4e267b00'), ('flower-calyx-bronze', '不', 'c003', 'bronze-33_EE20', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('flower-calyx-seal', '不', 'c003', 'seal-27_4E0D', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('flower-calyx-clerical', '不', 'c003', 'clerical-93_F384', 'clerical-1.woff2', 1, '5e1df935485d501042f1b60fbeba2825dbe856ea'), ('square-town-oracle', '丁', 'c003', 'oracle-43_F675', 'oracle-1.woff2', 5, 'e92462e7a0d9da0cf70c5e9eeec64f3efb228471'), ('square-town-bronze', '丁', 'c003', 'bronze-34_E66E', 'bronze-1.woff2', 0, '5982fddf558cc5199e99d1c25b512cc9b6bba8bf'), ('square-town-seal', '丁', 'c003', 'seal-27_4E01', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('square-town-clerical', '丁', 'c003', 'clerical-94_EC45', 'clerical-2.woff2', 0, 'c2f02edc65830c83a9343f2ba75b64f9b75decbe')]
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
 start='// BEGIN GENERATED CURATED SYMBOLS 28 B GLYPHS'
 end='// END GENERATED CURATED SYMBOLS 28 B GLYPHS'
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
