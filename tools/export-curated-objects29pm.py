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
RECORDS=[('variant-change', [('更', 'c014', 'oracle-41_F209', 'oracle-2.woff2', 1), ('更', 'c014', 'bronze-35_F45C', 'bronze-2.woff2', 0), ('㪅', 'c000', 'seal-27_66F4', 'seal-12.woff2', 0), ('更', 'c014', 'clerical-91_F296', 'clerical-4.woff2', 0)]), ('variant-levy', [('責', 'c030', 'oracle-42_ED0D', 'oracle-27.woff2', 1), ('責', 'c030', 'bronze-32_ED4F', 'bronze-34.woff2', 0), ('𧵩', 'c043', 'seal-27_8CAC', 'seal-44.woff2', 0), ('責', 'c030', 'clerical-92_EB87', 'clerical-47.woff2', 0)]), ('variant-drawpattern', [('畫', 'c020', 'oracle-41_F088', 'oracle-25.woff2', 0), ('畫', 'c020', 'bronze-31_F121', 'bronze-29.woff2', 0), ('𨽶', 'c044', 'seal-27_756B', 'seal-45.woff2', 0), ('畫', 'c020', 'clerical-91_F179', 'clerical-39.woff2', 0)]), ('variant-equipped', [('備', 'c004', 'oracle-44_E24B', 'oracle-18.woff2', 0), ('備', 'c004', 'bronze-32_F7BC', 'bronze-20.woff2', 0), ('僃', 'c004', 'seal-27_5099', 'seal-16.woff2', 0), ('備', 'c004', 'clerical-92_F609', 'clerical-28.woff2', 0)]), ('variant-casket', [('函', 'c005', 'oracle-42_EFC5', 'oracle-3.woff2', 1), ('函', 'c005', 'bronze-32_F150', 'bronze-3.woff2', 0), ('圅', 'c007', 'seal-27_51FD', 'seal-17.woff2', 0), ('函', 'c005', 'clerical-92_EF50', 'clerical-4.woff2', 0)])]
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
 for id,rows in RECORDS:
  for i,(char,chunk,wid,font,slot) in enumerate(rows):
   archive={r[0]:r for r in read_assign(f'archive/shards/{chunk}.js',' = ')[char]}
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
 write(P/'curated-objects29pm-sources.json',(json.dumps({'records':records},ensure_ascii=False,indent=2)+'\n').encode(),check)
 start='// BEGIN GENERATED CURATED OBJECTS29PM GLYPHS'
 end='// END GENERATED CURATED OBJECTS29PM GLYPHS'
 block=start+'\nObject.assign(window.ANCIENT_GLYPHS, '+json.dumps(glyphs,ensure_ascii=False,indent=2)+');\n'+end
 p=ROOT/'batch-glyphs.js';old=p.read_text()
 if check: assert old[old.index(start):old.index(end)+len(end)]==block
 else: p.write_text(old[:old.index(start)]+block+old[old.index(end)+len(end):] if start in old else old.rstrip()+'\n\n'+block+'\n')
 print('PASS' if check else 'Generated',len(records),'verified source records')
if __name__=='__main__':
 arg=argparse.ArgumentParser();arg.add_argument('--check',action='store_true');main(arg.parse_args().check)
