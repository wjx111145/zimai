#!/usr/bin/env python3
"""Preserve exact original RGB crops and isolate printed ink from a PDM scan."""
import argparse, hashlib, subprocess, tempfile
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/'assets/glyphs/batch'
PDF_SHA='4a95d8a7f4ba7c30b9080045814c2ec126a4ba01465026c4d619aff462ba3f43'
CUTS={'cooperative-lift':(10,[554,529,648,657],2),'linked-hook':(3,[684,599,768,729],2)}

def derive(raw,count):
    a=raw.convert('L').point(lambda v:max(0,min(255,round((180-v)*255/150))))
    w,h=a.size; p=a.load(); seen=set(); comps=[]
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
            comps.append(group)
    mask=Image.new('L',(w,h));m=mask.load()
    for group in sorted(comps,key=len,reverse=True)[:count]:
        for x,y in group:m[x,y]=p[x,y]
    out=Image.new('RGBA',(w,h),(17,17,17));out.putalpha(mask);return out

def main(check,source=None):
    if source: assert hashlib.sha256(Path(source).read_bytes()).hexdigest()==PDF_SHA
    for id,(page,crop,count) in CUTS.items():
        rp=BASE/(id+'-seal-source.png')
        if source:
            with tempfile.TemporaryDirectory() as td:
                target=Path(td)/'render'
                subprocess.run(['pdftoppm','-f',str(page),'-l',str(page),'-scale-to','2800','-singlefile','-png',str(source),str(target)],check=True)
                raw=Image.open(target.with_suffix('.png')).convert('RGB').crop(crop)
                if check: assert raw.tobytes()==Image.open(rp).convert('RGB').tobytes(),id
                else: raw.save(rp)
        else: raw=Image.open(rp).convert('RGB')
        result=derive(raw,count);p=BASE/(id+'-seal.png')
        if check: assert Image.open(p).convert('RGBA').tobytes()==result.tobytes(),id
        else: result.save(p)
    print('PASS' if check else 'Generated','exact print crop and ink separation for 興, 句')
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');p.add_argument('--source-pdf');a=p.parse_args();main(a.check,a.source_pdf)
