#!/usr/bin/env python3
"""Export exact witnesses for alternate archival head forms, no redrawing."""
import argparse, hashlib, json, re
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
P=ROOT/'assets/glyphs/batch'
ATLAS='ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
PERIODS=['甲骨文','金文','小篆','隶书']
RECORDS=[('variant-travel', '𣃨', 'c040', [('oracle-42_EE42', 'oracle-34.woff2', 4), ('bronze-32_EF54', 'bronze-43.woff2', 3), ('seal-27_65C5', 'seal-39.woff2', 0), ('clerical-92_EE5B', 'clerical-58.woff2', 0)]), ('variant-firewood', '𣂺', 'c040', [('oracle-43_F3FD', 'oracle-34.woff2', 0), ('bronze-34_E346', 'bronze-43.woff2', 0), ('seal-27_65B0', 'seal-39.woff2', 0), ('clerical-94_E955', 'clerical-58.woff2', 0)]), ('variant-scatter', '𢿨', 'c040', [('oracle-41_F298', 'oracle-34.woff2', 0), ('bronze-31_F81F', 'bronze-43.woff2', 0), ('seal-27_6563', 'seal-39.woff2', 0), ('clerical-91_F76C', 'clerical-58.woff2', 0)]), ('variant-race', '𧫘', 'c043', [('oracle-41_EC95', 'oracle-36.woff2', 0), ('bronze-31_EC6C', 'bronze-46.woff2', 0), ('seal-27_7AF6', 'seal-43.woff2', 0), ('clerical-91_EEE7', 'clerical-61.woff2', 0)]), ('variant-wildgrass', '𦷶', 'c042', [('oracle-42_EB74', 'oracle-36.woff2', 0), ('bronze-35_E428', 'bronze-46.woff2', 0), ('seal-27_83BD', 'seal-42.woff2', 0), ('clerical-91_E598', 'clerical-61.woff2', 0)]), ('variant-stonecook', '𢉙', 'c039', [('oracle-43_E1E6', 'oracle-33.woff2', 0), ('bronze-33_E763', 'bronze-42.woff2', 0), ('seal-27_5EB6', 'seal-38.woff2', 0), ('clerical-93_E61F', 'clerical-57.woff2', 0)]), ('variant-brushox', '㑴', 'c000', [('oracle-42_F4F4', 'oracle-17.woff2', 2), ('bronze-32_F7E4', 'bronze-18.woff2', 0), ('seal-27_4FB5', 'seal-11.woff2', 0), ('clerical-92_F69E', 'clerical-26.woff2', 0)]), ('variant-lord', '矦', 'c021', [('oracle-42_E839', 'oracle-25.woff2', 0), ('bronze-32_E7AA', 'bronze-30.woff2', 0), ('seal-27_4FAF', 'seal-25.woff2', 0), ('clerical-92_E4DE', 'clerical-40.woff2', 0)]), ('variant-climb', '𠅞', 'c037', [('oracle-42_EA57', 'oracle-31.woff2', 0), ('bronze-32_E91C', 'bronze-40.woff2', 0), ('seal-27_4E58', 'seal-36.woff2', 0), ('clerical-92_E658', 'clerical-55.woff2', 0)])]
def sha(b): return hashlib.sha256(b).hexdigest()
def read_assign(p, sep):
 return json.loads(re.sub(r',\s*}(?=\s*$)','}',(ROOT/p).read_text().split(sep,1)[1].strip().rstrip(';')))
def write(path,b,check):
 if check: assert path.read_bytes()==b, f'Mismatch {path}'
 else: path.write_bytes(b)
def main(check):
 m=(ROOT/'archive/typography/SHA256SUMS.txt').read_bytes().replace(b'\r\n',b'\n')
 assert sha(m)=='fd4bc3d07be2384df79cf3241ed40800587bd012a7fdd2582d2a384464d00996'
 hashes={name:d for d,name in (l.split() for l in m.decode().splitlines())}
 slots=read_assign('archive/witness-fonts.js','window.ZimaiWitnessFonts=')
 glyphs={}; records={}
 for id,char,chunk,rows in RECORDS:
  archive={r[0]:r for r in read_assign(f'archive/shards/{chunk}.js',' = ')[char]}
  for i,(wid,font,slot) in enumerate(rows):
   key=id+'-'+['oracle','bronze','seal','clerical'][i]
   r=archive[wid]; assert r[1]==i and r[8]=='CC0-1.0'
   label=' · '.join(s for s in [r[4],r[2],r[3]] if s)
   if font:
    assert not r[7] and slots[char][wid]==slot
    path=ROOT/'archive/typography'/font
    fontb=path.read_bytes();assert sha(fontb)==hashes[font]
    with TTFont(path) as f:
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
     gs=f.getGlyphSet(); flip=(1,0,0,-1,0,0)
     bounds=BoundsPen(gs);gs[g].draw(TransformPen(bounds,flip))
     x,y,x2,y2=bounds.bounds;assert x2>x and y2>y
     pen=SVGPathPen(gs);gs[g].draw(TransformPen(pen,flip))
     cmds=pen.getCommands();assert cmds.startswith('M') and 'Z' in cmds
     image=f'assets/glyphs/batch/{key}.svg'
     svg=f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {x2-x} {y2-y}">\n<path fill="#111" d="{cmds}"/>\n</svg>\n'.encode()
     write(ROOT/image,svg,check)
    source=f'中研院小學堂字形资料 · {label} · 字形 {r[5]}；識印固定版本字体轮廓（{font}，slot {slot}）'
    extra={'font':str(path.relative_to(ROOT)),'slot':slot,'fontSha256':sha(fontb)}
    asset=f'https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/fonts/{font}'
   else:
    image=r[7];assert image==f'assets/glyphs/batch/{key}.svg'
    # Original batch asset, already pinned by the archive loader.
    asset='https://github.com/zhouyongh/hanzi-glyphs-svg/blob/main/glyphs/'+{
      'fish-oracle':'oracle/9667.svg','fish-bronze':'bronze/8498.svg',
      'river-oracle':'oracle/3767.svg','river-bronze':'bronze/3122.svg'
    }[key]
    source=f'中研院小學堂字形资料 · {label} · 字形 {r[5]}'
    extra={}
   records[key]={'character':char,'period':i,'witnessId':wid,'sourceUrl':r[6],'license':r[8],'image':image,'sha256':sha((ROOT/image).read_bytes()),**extra}
   glyphs[key]={'image':image,'period':PERIODS[i],'label':label,'source':source,'url':r[6],'license':'CC0 1.0','assetSource':asset,'alt':f'{label}「{char}」字形','witnessId':wid}
 write(P/'curated-variants29-sources.json',(json.dumps({'records':records},ensure_ascii=False,indent=2)+'\n').encode(),check)
 start='// BEGIN GENERATED CURATED VARIANTS29 GLYPHS'
 end='// END GENERATED CURATED VARIANTS29 GLYPHS'
 block=start+'\nObject.assign(window.ANCIENT_GLYPHS, '+json.dumps(glyphs,ensure_ascii=False,indent=2)+');\n'+end
 p=ROOT/'batch-glyphs.js';old=p.read_text()
 if check: assert old[old.index(start):old.index(end)+len(end)]==block
 else: p.write_text(old[:old.index(start)]+block+old[old.index(end)+len(end):] if start in old else old.rstrip()+'\n\n'+block+'\n')
 print('PASS' if check else 'Generated',len(records),'verified source records')
if __name__=='__main__':
 arg=argparse.ArgumentParser();arg.add_argument('--check',action='store_true');main(arg.parse_args().check)
