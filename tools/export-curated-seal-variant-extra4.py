#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 7 variant-backed common characters; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[['sealextra-record-oracle', '史', 'c006', 'oracle-41_F052', 'oracle-8.woff2', 3, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'], ['sealextra-record-bronze', '史', 'c006', 'bronze-31_F04D', 'bronze-8.woff2', 1, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'], ['sealextra-record-seal', '㕜', 'c000', 'seal-27_53F2', 'seal-11.woff2', 0, '9d25768dd4b31782859e801507d1c3e7d3048973'], ['sealextra-record-clerical', '史', 'c006', 'clerical-91_F146', 'clerical-11.woff2', 3, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'], ['sealextra-clear-oracle', '乍', 'c003', 'oracle-43_F018', 'oracle-12.woff2', 1, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'], ['sealextra-clear-bronze', '乍', 'c003', 'bronze-33_F4A0', 'bronze-13.woff2', 0, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'], ['sealextra-clear-seal', '𠆦', 'c037', 'seal-27_4E4D', 'seal-36.woff2', 0, 'bd87713e3ea3b02ac55e7d895df253426599437a'], ['sealextra-clear-clerical', '乍', 'c003', 'clerical-94_E087', 'clerical-17.woff2', 0, '7f785c8e2dd3dd198a21797db0228fe5baf79632'], ['sealextra-farm-oracle', '農', 'c031', 'oracle-41_E327', 'oracle-28.woff2', 1, '9468dc7b7af48a6a284c47a124cdc3f25587d5b7'], ['sealextra-farm-bronze', '農', 'c031', 'bronze-31_EDB5', 'bronze-35.woff2', 0, 'a2fe32ec58506de54c7141f430c224184173f9a0'], ['sealextra-farm-seal', '䢉', 'c002', 'seal-27_8FB2', 'seal-14.woff2', 0, 'd1e8657c136f1f0dc67aaeef556f74ae1b9dc0be'], ['sealextra-farm-clerical', '農', 'c031', 'clerical-91_EFF2', 'clerical-49.woff2', 0, '8d1ad2a15ca7cf86bf4231db8386fa16861b10e6'], ['sealextra-buy-oracle', '買', 'c030', 'oracle-42_ED14', 'oracle-27.woff2', 1, '484e30d77739344cb6c0b353a9d54b89d7eda083'], ['sealextra-buy-bronze', '買', 'c030', 'bronze-32_ED6A', 'bronze-34.woff2', 0, 'dec9d094285229dfde7dde6c6a4b982baf7d4335'], ['sealextra-buy-seal', '𧵽', 'c043', 'seal-27_8CB7', 'seal-44.woff2', 0, '29704e43e4d684789ad5ff0020c2ffb77d10e4d7'], ['sealextra-buy-clerical', '買', 'c030', 'clerical-92_EB98', 'clerical-47.woff2', 1, '10c411a864d33c32be878b3ad573c817523fdb5e'], ['sealextra-feast-oracle', '鄉', 'c032', 'oracle-42_ED43', 'oracle-28.woff2', 0, '9468dc7b7af48a6a284c47a124cdc3f25587d5b7'], ['sealextra-feast-bronze', '鄉', 'c032', 'bronze-33_E672', 'bronze-36.woff2', 1, 'e1307a5ca137f53f74c5704c6804ffb4001960ea'], ['sealextra-feast-seal', '𨞰', 'c044', 'seal-27_9109', 'seal-44.woff2', 0, '29704e43e4d684789ad5ff0020c2ffb77d10e4d7'], ['sealextra-feast-clerical', '鄉', 'c032', 'clerical-92_ED0E', 'clerical-49.woff2', 0, '8d1ad2a15ca7cf86bf4231db8386fa16861b10e6'], ['sealextra-guard-oracle', '衛', 'c028', 'oracle-41_EA9D', 'oracle-27.woff2', 1, '484e30d77739344cb6c0b353a9d54b89d7eda083'], ['sealextra-guard-bronze', '衛', 'c028', 'bronze-31_EA27', 'bronze-33.woff2', 2, '47155f15bdaa97e13b9b4cd0ca960bec318fe559'], ['sealextra-guard-seal', '䘙', 'c002', 'seal-27_885B', 'seal-14.woff2', 0, 'd1e8657c136f1f0dc67aaeef556f74ae1b9dc0be'], ['sealextra-guard-clerical', '衛', 'c028', 'clerical-91_EB92', 'clerical-45.woff2', 1, '8875c4f22a3fb4e9a895b95df8345f836072e944'], ['sealextra-clerk-oracle', '吏', 'c006', 'oracle-41_E04D', 'oracle-5.woff2', 1, 'b62ccee3acac007555c43b36559aa5c57858a2e4'], ['sealextra-clerk-bronze', '吏', 'c006', 'bronze-31_F0C9', 'bronze-5.woff2', 0, 'cef1647615efb008f01a5faa78d7eda3f8d5bfae'], ['sealextra-clerk-seal', '叓', 'c006', 'seal-27_540F', 'seal-16.woff2', 0, '78736f1466f788d2704a83d6c669fdcee57af22d'], ['sealextra-clerk-clerical', '吏', 'c006', 'clerical-91_E045', 'clerical-7.woff2', 2, '6aa9257a9af96e112855cb9603dce13503c551d4']]
VARIANTS=[('史', '㕜', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=5441'), ('乍', '𠆦', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=271'), ('農', '䢉', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=44967'), ('買', '𧵽', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=43078'), ('鄉', '𨞰', 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E9%84%89'), ('衛', '䘙', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=40294'), ('吏', '叓', 'https://dict.variants.moe.edu.tw/dictView.jsp?ID=5465&q=1')]
CHUNKS={'史': 'c006', '㕜': 'c000', '乍': 'c003', '𠆦': 'c037', '農': 'c031', '䢉': 'c002', '買': 'c030', '𧵽': 'c043', '鄉': 'c032', '𨞰': 'c044', '衛': 'c028', '䘙': 'c002', '吏': 'c006', '叓': 'c006'}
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
 start='// BEGIN GENERATED CURATED SEAL VARIANT EXTRA4 GLYPHS'
 end='// END GENERATED CURATED SEAL VARIANT EXTRA4 GLYPHS'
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
