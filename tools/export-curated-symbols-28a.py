#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 介、公、勿、方、古、甲、白、司、民、召、吉、亞; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('between-people-oracle', '介', 'c003', 'oracle-41_E3A8', 'oracle-4.woff2', 1, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'), ('between-people-bronze', '介', 'c003', 'bronze-33_E660', 'bronze-4.woff2', 0, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('between-people-seal', '介', 'c003', 'seal-27_4ECB', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('between-people-clerical', '介', 'c003', 'clerical-91_E603', 'clerical-6.woff2', 0, '8fe4eede9ef76c139c9fcaf0a1c847c0a889bad4'), ('clay-urn-oracle', '公', 'c005', 'oracle-41_E3C1', 'oracle-2.woff2', 1, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'), ('clay-urn-bronze', '公', 'c005', 'bronze-31_E407', 'bronze-2.woff2', 0, 'e657946818be553a7c0afb905ae10955ece2a9eb'), ('clay-urn-seal', '公', 'c005', 'seal-27_516C', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('clay-urn-clerical', '公', 'c005', 'clerical-91_E60D', 'clerical-4.woff2', 1, '33b1f67a8a963d2f1116c872a135b2ccb0f19493'), ('prohibit-oracle', '勿', 'c005', 'oracle-43_E213', 'oracle-9.woff2', 1, '0cb21c5c87e89dcc145a4205a707c0c98dae7ba5'), ('prohibit-bronze', '勿', 'c005', 'bronze-33_E7C8', 'bronze-10.woff2', 0, '13188351737e6899114a6bc4de3e387dc6f1531e'), ('prohibit-seal', '勿', 'c005', 'seal-27_52FF', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('prohibit-clerical', '勿', 'c005', 'clerical-93_E6E7', 'clerical-14.woff2', 0, '3ffd15ab145230e6d7609852507f4035c585e3f8'), ('square-vessel-oracle', '方', 'c013', 'oracle-42_F739', 'oracle-2.woff2', 1, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'), ('square-vessel-bronze', '方', 'c013', 'bronze-33_E3E1', 'bronze-2.woff2', 0, 'e657946818be553a7c0afb905ae10955ece2a9eb'), ('square-vessel-seal', '方', 'c013', 'seal-27_65B9', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('square-vessel-clerical', '方', 'c013', 'clerical-93_E281', 'clerical-3.woff2', 1, '17dc3b7d0197525dcca84d885516c0217bb32c77'), ('old-solid-oracle', '古', 'c006', 'oracle-41_EBFA', 'oracle-2.woff2', 1, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'), ('old-solid-bronze', '古', 'c006', 'bronze-31_EB16', 'bronze-3.woff2', 0, '9e82755ab8f22765a28eabc09e259784e01300e3'), ('old-solid-seal', '古', 'c006', 'seal-27_53E4', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('old-solid-clerical', '古', 'c006', 'clerical-91_EC56', 'clerical-4.woff2', 1, '33b1f67a8a963d2f1116c872a135b2ccb0f19493'), ('head-armor-oracle', '甲', 'c020', 'oracle-43_F5FF', 'oracle-4.woff2', 7, '8c40054bb6ceab86433f09a5af4488d0dc78fb35'), ('head-armor-bronze', '甲', 'c020', 'bronze-34_E613', 'bronze-4.woff2', 0, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('head-armor-seal', '甲', 'c020', 'seal-27_7532', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('head-armor-clerical', '甲', 'c020', 'clerical-94_EC07', 'clerical-5.woff2', 1, '69302622f0cc1711f6ab8856afd0be34868382bd'), ('white-horse-oracle', '白', 'c020', 'oracle-42_F45C', 'oracle-0.woff2', 2, '25db48de79f4a0a7082d17a0f76615de4e267b00'), ('white-horse-bronze', '白', 'c020', 'bronze-32_F6DF', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('white-horse-seal', '白', 'c020', 'seal-27_767D', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('white-horse-clerical', '白', 'c020', 'clerical-92_F543', 'clerical-0.woff2', 1, '913f4da935fcd7d691f13a9bebd77e41b0301f34'), ('govern-office-oracle', '司', 'c006', 'oracle-43_E06A', 'oracle-8.woff2', 1, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('govern-office-bronze', '司', 'c006', 'bronze-33_E603', 'bronze-9.woff2', 4, '059c4f4ea9d5f1e93614399e586ce6919ec03725'), ('govern-office-seal', '司', 'c006', 'seal-27_53F8', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('govern-office-clerical', '司', 'c006', 'clerical-93_E46E', 'clerical-12.woff2', 0, '5691cd4f86601da146837919fde5593d245b04f7'), ('village-folk-oracle', '民', 'c016', 'oracle-41_F43F', 'oracle-6.woff2', 3, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('village-folk-bronze', '民', 'c016', 'bronze-33_F27D', 'bronze-6.woff2', 0, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('village-folk-seal', '民', 'c016', 'seal-27_6C11', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('village-folk-clerical', '民', 'c016', 'clerical-93_F7F0', 'clerical-8.woff2', 0, 'abbed311e6e4d84fb69af8d5ac5787f506b7e3e2'), ('call-person-oracle', '召', 'c006', 'oracle-41_E53A', 'oracle-12.woff2', 1, '503b36bf558f5a75ca1c894e8b1eea3f51a4493c'), ('call-person-bronze', '召', 'c006', 'bronze-31_E525', 'bronze-13.woff2', 0, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('call-person-seal', '召', 'c006', 'seal-27_53EC', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('call-person-clerical', '召', 'c006', 'clerical-91_E731', 'clerical-17.woff2', 0, '7f785c8e2dd3dd198a21797db0228fe5baf79632'), ('good-fortune-oracle', '吉', 'c006', 'oracle-41_E58A', 'oracle-3.woff2', 1, 'c2a379f0c5dd99d9d70814109d11a59e4872d563'), ('good-fortune-bronze', '吉', 'c006', 'bronze-31_E5CE', 'bronze-4.woff2', 0, 'f53e8a41242268aab893bdd2eb5bd374a8670859'), ('good-fortune-seal', '吉', 'c006', 'seal-27_5409', 'seal-2.woff2', 0, 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40'), ('good-fortune-clerical', '吉', 'c006', 'clerical-91_E76F', 'clerical-5.woff2', 0, '69302622f0cc1711f6ab8856afd0be34868382bd'), ('cross-chamber-oracle', '亞', 'c003', 'oracle-43_F525', 'oracle-18.woff2', 1, '2c407c0ae048a948ae919465395ab998b01982ad'), ('cross-chamber-bronze', '亞', 'c003', 'bronze-34_E4A6', 'bronze-20.woff2', 0, 'e0ecd12bb517184b4cfde33183776f0c06ea58fd'), ('cross-chamber-seal', '亞', 'c003', 'seal-27_4E9E', 'seal-15.woff2', 0, '66b6eeade48cbd7b3ad9f815546909c885276827'), ('cross-chamber-clerical', '亞', 'c003', 'clerical-94_EB71', 'clerical-28.woff2', 0, '4748d4969c19b9a78ff230d00dd397893e608432')]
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
 start='// BEGIN GENERATED CURATED SYMBOLS 28 A GLYPHS'
 end='// END GENERATED CURATED SYMBOLS 28 A GLYPHS'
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
