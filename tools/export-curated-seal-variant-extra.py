#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 10 variant-backed common characters; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[['sealextra-two-oracle', '二', 'c003', 'oracle-43_F23E', 'oracle-2.woff2', 0, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'], ['sealextra-two-bronze', '二', 'c003', 'bronze-33_F830', 'bronze-2.woff2', 0, 'e657946818be553a7c0afb905ae10955ece2a9eb'], ['sealextra-two-seal', '弍', 'c010', 'seal-27_4E8C', 'seal-19.woff2', 0, '697f8ca31d93da16e8a2390d734b7a849f3c28a2'], ['sealextra-two-clerical', '二', 'c003', 'clerical-94_E499', 'clerical-2.woff2', 0, 'c2f02edc65830c83a9343f2ba75b64f9b75decbe'], ['sealextra-five-oracle', '五', 'c003', 'oracle-43_F537', 'oracle-9.woff2', 0, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'], ['sealextra-five-bronze', '五', 'c003', 'bronze-34_E4BC', 'bronze-10.woff2', 0, '13188351737e6899114a6bc4de3e387dc6f1531e'], ['sealextra-five-seal', '𠄡', 'c037', 'seal-27_4E94', 'seal-36.woff2', 0, 'bd87713e3ea3b02ac55e7d895df253426599437a'], ['sealextra-five-clerical', '五', 'c003', 'clerical-94_EB7C', 'clerical-14.woff2', 1, '3ffd15ab145230e6d7609852507f4035c585e3f8'], ['sealextra-lost-oracle', '亡', 'c003', 'oracle-43_EFE7', 'oracle-9.woff2', 1, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'], ['sealextra-lost-bronze', '亡', 'c003', 'bronze-33_F49A', 'bronze-10.woff2', 3, '13188351737e6899114a6bc4de3e387dc6f1531e'], ['sealextra-lost-seal', '亾', 'c003', 'seal-27_4EA1', 'seal-15.woff2', 0, '66b6eeade48cbd7b3ad9f815546909c885276827'], ['sealextra-lost-clerical', '亡', 'c003', 'clerical-94_E086', 'clerical-13.woff2', 2, 'bdac1bc86fd5f1d65819c2c5db664c7b315afede'], ['sealextra-sweet-oracle', '甘', 'c020', 'oracle-42_E33B', 'oracle-2.woff2', 4, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'], ['sealextra-sweet-bronze', '甘', 'c020', 'bronze-36_E432', 'bronze-2.woff2', 1, 'e657946818be553a7c0afb905ae10955ece2a9eb'], ['sealextra-sweet-seal', '𤮺', 'c041', 'seal-27_7518', 'seal-41.woff2', 0, '82b71a65989eb9f1d765bfa0593ec367635accd7'], ['sealextra-sweet-clerical', '甘', 'c020', 'clerical-92_E1B4', 'clerical-3.woff2', 0, '17dc3b7d0197525dcca84d885516c0217bb32c77'], ['sealextra-right-oracle', '右', 'c006', 'oracle-41_E589', 'oracle-11.woff2', 1, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'], ['sealextra-right-bronze', '右', 'c006', 'bronze-31_E5A1', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'], ['sealextra-right-seal', '𠮢', 'c038', 'seal-27_53F3', 'seal-37.woff2', 0, 'aa2a6e4009506e1f3f86d71e2be5c1f3e5eacfc5'], ['sealextra-right-clerical', '右', 'c006', 'clerical-91_F0A4', 'clerical-16.woff2', 1, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'], ['sealextra-grow-oracle', '生', 'c020', 'oracle-42_EC58', 'oracle-8.woff2', 1, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'], ['sealextra-grow-bronze', '生', 'c020', 'bronze-32_EC0F', 'bronze-8.woff2', 0, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'], ['sealextra-grow-seal', '𤯓', 'c041', 'seal-27_751F', 'seal-41.woff2', 0, '82b71a65989eb9f1d765bfa0593ec367635accd7'], ['sealextra-grow-clerical', '生', 'c020', 'clerical-92_EA0F', 'clerical-11.woff2', 0, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'], ['sealextra-together-oracle', '共', 'c005', 'oracle-41_ED66', 'oracle-2.woff2', 2, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'], ['sealextra-together-bronze', '共', 'c005', 'bronze-31_ED87', 'bronze-2.woff2', 3, 'e657946818be553a7c0afb905ae10955ece2a9eb'], ['sealextra-together-seal', '𦱹', 'c042', 'seal-27_5171', 'seal-42.woff2', 0, 'bb73ed7dd5928acfb6c255886b0f144f1c52798b'], ['sealextra-together-clerical', '共', 'c005', 'clerical-91_EFA3', 'clerical-4.woff2', 0, '33b1f67a8a963d2f1116c872a135b2ccb0f19493'], ['sealextra-light-oracle', '光', 'c005', 'oracle-43_E5A4', 'oracle-3.woff2', 3, 'c2a379f0c5dd99d9d70814109d11a59e4872d563'], ['sealextra-light-bronze', '光', 'c005', 'bronze-33_E985', 'bronze-3.woff2', 0, '9e82755ab8f22765a28eabc09e259784e01300e3'], ['sealextra-light-seal', '灮', 'c018', 'seal-27_5149', 'seal-23.woff2', 0, '1479d86f0c863e4fce36f877e328541840198048'], ['sealextra-light-clerical', '光', 'c005', 'clerical-93_EA3B', 'clerical-4.woff2', 0, '33b1f67a8a963d2f1116c872a135b2ccb0f19493'], ['sealextra-nose-oracle', '自', 'c025', 'oracle-41_F514', 'oracle-13.woff2', 1, '85975c29f8ed8f01ebdb667f0a3b8cd5cc05d33a'], ['sealextra-nose-bronze', '自', 'c025', 'bronze-31_F467', 'bronze-13.woff2', 1, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'], ['sealextra-nose-seal', '𦣼', 'c042', 'seal-27_81EA', 'seal-42.woff2', 0, 'bb73ed7dd5928acfb6c255886b0f144f1c52798b'], ['sealextra-nose-clerical', '自', 'c025', 'clerical-91_F3DE', 'clerical-18.woff2', 0, '93659f2e242cb10ee827cb13606aa338df55abeb'], ['sealextra-red-oracle', '赤', 'c030', 'oracle-43_E611', 'oracle-1.woff2', 1, 'e92462e7a0d9da0cf70c5e9eeec64f3efb228471'], ['sealextra-red-bronze', '赤', 'c030', 'bronze-33_E9B9', 'bronze-1.woff2', 0, '5982fddf558cc5199e99d1c25b512cc9b6bba8bf'], ['sealextra-red-seal', '烾', 'c018', 'seal-27_8D64', 'seal-23.woff2', 0, '1479d86f0c863e4fce36f877e328541840198048'], ['sealextra-red-clerical', '赤', 'c030', 'clerical-93_EAC5', 'clerical-1.woff2', 0, '5e1df935485d501042f1b60fbeba2825dbe856ea']]
VARIANTS=[('二', '弍', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=562'), ('五', '𠄡', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=581'), ('亡', '亾', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=649'), ('甘', '𤮺', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=28151'), ('右', '𠮢', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=5384'), ('生', '𤯓', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=28196'), ('共', '𦱹', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=2755'), ('光', '灮', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=2425'), ('自', '𦣼', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=36691'), ('赤', '烾', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=43476')]
CHUNKS={'二': 'c003', '弍': 'c010', '五': 'c003', '𠄡': 'c037', '亡': 'c003', '亾': 'c003', '甘': 'c020', '𤮺': 'c041', '右': 'c006', '𠮢': 'c038', '生': 'c020', '𤯓': 'c041', '共': 'c005', '𦱹': 'c042', '光': 'c005', '灮': 'c018', '自': 'c025', '𦣼': 'c042', '赤': 'c030', '烾': 'c018', '谷': 'c029', '噱': 'c007'}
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
 for c,v,src in VARIANTS:
  left={x[0] for x in js('archive/shards/'+CHUNKS[c]+'.js')[c]}
  right={x[0] for x in js('archive/shards/'+CHUNKS[v]+'.js')[v]}
  assert len(left & right)>=2 and ('seal-27_'+format(ord(c),'X')) in right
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
 start='// BEGIN GENERATED CURATED SEAL VARIANT EXTRA GLYPHS'
 end='// END GENERATED CURATED SEAL VARIANT EXTRA GLYPHS'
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
