#!/usr/bin/env python3
"""Reproduce the exact upper/lower small-seal source crops and ink components."""
import argparse, hashlib, subprocess, tempfile
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/'assets/glyphs/batch'
# Source PDFs are independent scans of dated editions; both hashes are fixed.
CUTS={
 'above-line':('alt1.pdf',21,[1645,410,1782,571],82,55,'70d067cb2024ef027b07c7b979a2f477c19c4f178f36433b2c1cd081425b3935'),
 'below-line':('song1.pdf',10,[2263,724,2363,849],145,115,'520f1b4bf46a3eb74c5c1226dc7cec0d559d89fb93c9f06f692806e2dc78cbe8')
}
def derive(raw,threshold,span):
 a=raw.convert('L').point(lambda v:max(0,min(255,round((threshold-v)*255/span))))
 w,h=a.size;p=a.load();seen=set();groups=[]
 for y in range(h):
  for x in range(w):
   if (x,y) in seen or not p[x,y]:continue
   seen.add((x,y));todo=[(x,y)];group=[(x,y)]
   while todo:
    X,Y=todo.pop()
    for dx in (-1,0,1):
     for dy in (-1,0,1):
      i,j=X+dx,Y+dy
      if 0<=i<w and 0<=j<h and (i,j) not in seen and p[i,j]:
       seen.add((i,j));todo.append((i,j));group.append((i,j))
   groups.append(group)
 mask=Image.new('L',(w,h));m=mask.load()
 for x,y in max(groups,key=len):m[x,y]=p[x,y]
 x1,y1,x2,y2=mask.getbbox();assert 0<x1<x2<w and 0<y1<y2<h
 out=Image.new('RGBA',(w,h),(17,17,17));out.putalpha(mask);return out
def run(check,source_dir):
 for id,(name,page,crop,threshold,span,pdfhash) in CUTS.items():
  raw=Image.open(BASE/(id+'-seal-source.png')).convert('RGB')
  if source_dir:
   source=Path(source_dir)/name
   assert hashlib.sha256(source.read_bytes()).hexdigest()==pdfhash
   with tempfile.TemporaryDirectory() as td:
    target=Path(td)/'render'
    subprocess.run(['pdftoppm','-f',str(page),'-l',str(page),'-scale-to','2800','-singlefile','-png',str(source),str(target)],check=True)
    assert Image.open(target.with_suffix('.png')).convert('RGB').crop(crop).tobytes()==raw.tobytes(),(id,'crop mismatch')
  cleaned=derive(raw,threshold,span);path=BASE/(id+'-seal.png')
  if check: assert Image.open(path).convert('RGBA').tobytes()==cleaned.tobytes(),id
  else:cleaned.save(path)
 print('PASS' if check else 'Generated',len(CUTS),'verifiable positive seal glyphs from original prints')
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');p.add_argument('--source-dir');a=p.parse_args();run(a.check,a.source_dir)
