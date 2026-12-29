#!/usr/bin/env python3
"""Recover seal glyph pixels from exact public-domain print crops without drawing.
Keep largest valid ink component(s); omitted regions are detached printing/page
marks, not part of the character. Raw color crop is preserved for inspection.
"""
import argparse, hashlib, json, subprocess, tempfile
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/'assets/glyphs/batch'
CUTS={'sealextra-pagehead':(4,19,[510,564,598,698],2,'a5313114f58a8458e3f9ac17ac9541699d7dcfe7bd18d67f7fa00c8ee19c2881',145,115),'sealextra-seven':('alt',63,[2496,441,2573,544],1,'dafc004931434ccaaa6e74f6777b7f6c6ba7b3a1ecdcfed013a37c7468ad317f',105,80)}

def derive(raw,count,cutoff,range_):
 gray=raw.convert('L'); a=gray.point(lambda v:max(0,min(255,round((cutoff-v)*255/range_))))
 w,h=a.size; seen=set(); comps=[]; p=a.load()
 for y in range(h):
  for x in range(w):
   if (x,y) in seen or not p[x,y]:continue
   seen.add((x,y)); todo=[(x,y)];group=[(x,y)]
   while todo:
    X,Y=todo.pop()
    for dx in (-1,0,1):
     for dy in (-1,0,1):
      i,j=X+dx,Y+dy
      if 0<=i<w and 0<=j<h and (i,j) not in seen and p[i,j]:
       seen.add((i,j));todo.append((i,j));group.append((i,j))
   comps.append(group)
 mask=Image.new('L',(w,h));m=mask.load()
 for group in sorted(comps,key=len,reverse=True)[:count]:
  for x,y in group:m[x,y]=p[x,y]
 out=Image.new('RGBA',(w,h),(17,17,17));out.putalpha(mask);return out
def run(check,source_dir):
 for id,(volume,page,crop,count,pdfhash,cutoff,range_) in CUTS.items():
  raw=Image.open(BASE/(id+'-seal-source.png')).convert('RGB')
  if source_dir:
   source=Path(source_dir)/(f'song{volume}.pdf' if volume!='alt' else 'secondedition-seal.pdf')
   assert hashlib.sha256(source.read_bytes()).hexdigest()==pdfhash
   with tempfile.TemporaryDirectory() as td:
    target=Path(td)/'render'
    subprocess.run(['pdftoppm','-f',str(page),'-l',str(page),'-scale-to','2800','-singlefile','-png',str(source),str(target)],check=True)
    recovered=Image.open(target.with_suffix('.png')).convert('RGB').crop(crop)
    assert recovered.tobytes()==raw.tobytes(),(id,'crop mismatch')
  cleaned=derive(raw,count,cutoff,range_)
  p=BASE/(id+'-seal.png')
  if check: assert Image.open(p).convert('RGBA').tobytes()==cleaned.tobytes(),id
  else: cleaned.save(p)
 print('PASS' if check else 'Generated',len(CUTS),'unchanged scan-ink silhouettes')
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');p.add_argument('--source-dir');a=p.parse_args();run(a.check,a.source_dir)
