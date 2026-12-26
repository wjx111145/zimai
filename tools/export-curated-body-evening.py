#!/usr/bin/env python3
"""Export exact four attested archive script witnesses for 人体动作九字; no tracing."""
import json, hashlib, re, argparse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
BASE=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/'
RECORDS=[('brow-oracle', '眉', 'c021', 'oracle-41_F500', 'oracle-5.woff2', 1, 'b62ccee3acac007555c43b36559aa5c57858a2e4'), ('brow-bronze', '眉', 'c021', 'bronze-31_F3C9', 'bronze-6.woff2', 0, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('brow-seal', '眉', 'c021', 'seal-27_7709', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('brow-clerical', '眉', 'c021', 'clerical-91_F3CE', 'clerical-8.woff2', 1, 'abbed311e6e4d84fb69af8d5ac5787f506b7e3e2'), ('body-oracle', '身', 'c030', 'oracle-44_E23B', 'oracle-8.woff2', 1, 'da5a8aa88debcdd8d6177501fdba4f1b3d7d1226'), ('body-bronze', '身', 'c030', 'bronze-33_E10A', 'bronze-8.woff2', 0, '739e234454ab1a30d81af9ac34ebb34d8b8cfe62'), ('body-seal', '身', 'c030', 'seal-27_8EAB', 'seal-4.woff2', 0, 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c'), ('body-clerical', '身', 'c030', 'clerical-93_E0BF', 'clerical-11.woff2', 0, 'f1bc05b56fa0bd230299c7de3ae5576380971eb0'), ('step-oracle', '步', 'c016', 'oracle-41_E7D2', 'oracle-0.woff2', 1, '25db48de79f4a0a7082d17a0f76615de4e267b00'), ('step-bronze', '步', 'c016', 'bronze-31_E73A', 'bronze-0.woff2', 0, '72e5e99296b509807b5bcfd4140a1b5d281562fa'), ('step-seal', '步', 'c016', 'seal-27_6B65', 'seal-0.woff2', 0, '60581d781993bee063d375618edc488c94b80572'), ('step-clerical', '步', 'c016', 'clerical-91_E874', 'clerical-1.woff2', 0, '5e1df935485d501042f1b60fbeba2825dbe856ea'), ('woman-oracle', '女', 'c008', 'oracle-43_EC67', 'oracle-6.woff2', 1, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('woman-bronze', '女', 'c008', 'bronze-33_F00B', 'bronze-6.woff2', 0, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('woman-seal', '女', 'c008', 'seal-27_5973', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('woman-clerical', '女', 'c008', 'clerical-93_F6D6', 'clerical-9.woff2', 2, '499337bc0b08ca0f423bffc94a3fff192f940cce'), ('child-oracle', '子', 'c009', 'oracle-43_E6CC', 'oracle-13.woff2', 1, '85975c29f8ed8f01ebdb667f0a3b8cd5cc05d33a'), ('child-bronze', '子', 'c009', 'bronze-34_E869', 'bronze-13.woff2', 0, 'c0fc07216faa28a2c303578092a1098d0f5b27d3'), ('child-seal', '子', 'c009', 'seal-27_5B50', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('child-clerical', '子', 'c009', 'clerical-94_ECC4', 'clerical-18.woff2', 0, '93659f2e242cb10ee827cb13606aa338df55abeb'), ('mother-oracle', '母', 'c016', 'oracle-43_ECB4', 'oracle-6.woff2', 1, '736e14e73d338b2b7e4874b118f7d5dfb32e5f08'), ('mother-bronze', '母', 'c016', 'bronze-33_F14C', 'bronze-6.woff2', 0, '687b4bbeed30a2cbf114c4be77c7c4c867314922'), ('mother-seal', '母', 'c016', 'seal-27_6BCD', 'seal-3.woff2', 0, 'bce1f07e160aad7675aa914d329833e86d7ffbe0'), ('mother-clerical', '母', 'c016', 'clerical-93_F70F', 'clerical-9.woff2', 0, '499337bc0b08ca0f423bffc94a3fff192f940cce'), ('father-oracle', '父', 'c019', 'oracle-41_EED8', 'oracle-2.woff2', 1, '5865ec74faf37f4559b4b0ed257871f0b1abc53f'), ('father-bronze', '父', 'c019', 'bronze-31_EEF5', 'bronze-2.woff2', 0, 'e657946818be553a7c0afb905ae10955ece2a9eb'), ('father-seal', '父', 'c019', 'seal-27_7236', 'seal-1.woff2', 0, 'a0aaa2532cc73edf93746f38a71b0d29522250a1'), ('father-clerical', '父', 'c019', 'clerical-91_F0B4', 'clerical-3.woff2', 0, '17dc3b7d0197525dcca84d885516c0217bb32c77'), ('friend-oracle', '友', 'c006', 'oracle-41_EFE7', 'oracle-11.woff2', 1, '09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2'), ('friend-bronze', '友', 'c006', 'bronze-31_F007', 'bronze-12.woff2', 0, '2d3ad096684e79880038a8e10f59f51508796e39'), ('friend-seal', '友', 'c006', 'seal-27_53CB', 'seal-6.woff2', 0, 'a6ae0eae12fb82eca27903d7cb30d9241a31be92'), ('friend-clerical', '友', 'c006', 'clerical-91_F11B', 'clerical-16.woff2', 0, '29ebbfbf23b98168dd615eeb5372f856a3e20b91'), ('rest-oracle', '休', 'c004', 'oracle-42_EAD6', 'oracle-10.woff2', 1, '478a808252ac2a77e6cbb8d69a8552f914b0ec5c'), ('rest-bronze', '休', 'c004', 'bronze-32_E9FC', 'bronze-11.woff2', 1, '8439b0b929639a2c99dc08498b2415bb1e15bab3'), ('rest-seal', '休', 'c004', 'seal-27_4F11', 'seal-5.woff2', 0, 'cd78d69e5f90cfc27fd0a938a33688f781f92db9'), ('rest-clerical', '休', 'c004', 'clerical-92_E920', 'clerical-14.woff2', 0, '3ffd15ab145230e6d7609852507f4035c585e3f8')]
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
 start='// BEGIN GENERATED CURATED BODY EVENING GLYPHS'
 end='// END GENERATED CURATED BODY EVENING GLYPHS'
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
