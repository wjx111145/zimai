#!/usr/bin/env python3
"""Export exact witnesses for canonical archival head forms, no redrawing."""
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
RECORDS=[('above-line', '上', 'c003', [('oracle-41_E063', 'oracle-7.woff2', 1), ('bronze-31_E06C', 'bronze-8.woff2', 0), ('clerical-91_E04B', 'clerical-11.woff2', 1)]), ('below-line', '下', 'c003', [('oracle-41_E091', 'oracle-10.woff2', 1), ('bronze-31_E09A', 'bronze-10.woff2', 2), ('clerical-91_E080', 'clerical-14.woff2', 0)])]
PRINTS={'above-line': ('NLC892-312002098767-313236_說文解字_十五卷_第1冊.pdf', '清光绪十一年蕉心室刊本《说文解字》卷一上 · 丄部正篆 · 第21页', '70d067cb2024ef027b07c7b979a2f477c19c4f178f36433b2c1cd081425b3935', 21, [1645, 410, 1782, 571], 82, 55, 'NLC131.1-254.13-21-上', '3dd89cf22e4b554e4831024b356bf294f3c4be71580bdaf48e87e79455bbe1d2', 'e117c538d5e9f9dfae7536b3db19b486f8dbd9c3e8505361e117a629952d72a0'), 'below-line': ('NLC892-008432440-83591_說文解字_第1冊.pdf', '宋元重修本《说文解字》卷一上 · 丄部正篆 · 第10页', '520f1b4bf46a3eb74c5c1226dc7cec0d559d89fb93c9f06f692806e2dc78cbe8', 10, [2263, 724, 2363, 849], 145, 115, 'NLC09588-1-10-下', '2388f502f0b48035ac1a4c5b0562b38f488711f93b5e1e966ad52124fb946b64', 'ba725087db19abe78d021b7a99f97b2858882355b1032df81813cb7b0b2582d8')}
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
  for i,(wid,font,slot) in zip((0,1,3),rows):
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

  from urllib.parse import quote
  filename,label,pdfsha,page,crop,threshold,span,sid,rawhash,sealhash=PRINTS[id]
  key=id+'-seal'; image=f'assets/glyphs/batch/{key}.png';raw=f'assets/glyphs/batch/{key}-source.png'
  assert sha((ROOT/image).read_bytes())==sealhash and sha((ROOT/raw).read_bytes())==rawhash
  source='https://commons.wikimedia.org/wiki/File:'+quote(filename)
  h=hashlib.md5(filename.encode()).hexdigest()
  direct=f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/'+quote(filename)
  glyphs[key]={'image':image,'period':'小篆','label':label,'source':f'中国国家图书馆馆藏 · {label}；原裁片存档，取原印迹像素','url':source,'license':'Public domain','assetSource':direct+'#page='+str(page),'alt':f'{label}「{char}」字形','externalSourceId':sid}
  records[key]={'character':char,'period':2,'sourceId':sid,'sourceUrl':source,'license':'PDM-1.0','licenseUrl':'https://creativecommons.org/publicdomain/mark/1.0/','image':image,'sha256':sealhash,'rawImage':raw,'rawSha256':rawhash,'sourcePdf':direct,'sourcePdfSha256':pdfsha,'pdfPage':page,'rasterLongEdge':2800,'cropBox':crop,'threshold':threshold,'span':span,'components':1,'section':'卷一上·丄部'}
 write(P/'curated-more29c-sources.json',(json.dumps({'records':records},ensure_ascii=False,indent=2)+'\n').encode(),check)
 start='// BEGIN GENERATED CURATED MORE29C GLYPHS'
 end='// END GENERATED CURATED MORE29C GLYPHS'
 block=start+'\nObject.assign(window.ANCIENT_GLYPHS, '+json.dumps(glyphs,ensure_ascii=False,indent=2)+');\n'+end
 p=ROOT/'batch-glyphs.js';old=p.read_text()
 if check: assert old[old.index(start):old.index(end)+len(end)]==block
 else: p.write_text(old[:old.index(start)]+block+old[old.index(end)+len(end):] if start in old else old.rstrip()+'\n\n'+block+'\n')
 print('PASS' if check else 'Generated',len(records),'verified source records')
if __name__=='__main__':
 arg=argparse.ArgumentParser();arg.add_argument('--check',action='store_true');main(arg.parse_args().check)
