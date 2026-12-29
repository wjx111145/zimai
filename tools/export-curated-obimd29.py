#!/usr/bin/env python3
"""Exact OBIMD facsimile crop plus three licensed archive font contours.
Without --obimd-dir, reproduce from the preserved original JPG. Supply
--obimd-dir to verify the pinned dataset ZIP and transcription metadata too.
"""
import argparse, base64, hashlib, io, json, re, zipfile
from pathlib import Path
from PIL import Image, ImageOps
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
PATH='assets/glyphs/batch/'
SRC='archive/obimd/'
PIN='4820d2f11a8f45f3347591fdcd5f6466706b0dce'
BASE=f'https://huggingface.co/datasets/KLOBIP/OBIMD/tree/{PIN}'
ATLAS='https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/fonts/'
HASHES={'data.json':'b504b0d4e7a0126d494c161f5445c5ee4225659ff5e94182685fce35d261aa19','main.json':'17db8ffebf246571dd004c5ef7c42316e6c6dde74210fbdab466a4067c45de6e','facsimile.zip':'b1544e34ee1a6a34fc0a83475a227fd2141a67293f795eaa3c52760fedb50b0e','LICENSE':'e576994f883eb8533005f1547f8805cb66e778784b2f05402b097c4a3bcc7312'}
COURSES=[
    dict(id='ritual-recommend',char='薦',head='c027',number=35906,label='xdjmj3ywdf',group='InscriptionSentence2',order=7,
         bbox=(267,42,59,71),crop=(263,38,331,117),inkbounds=(8,10,62,71),
         original='1dee60566761b24d92b22a373afe79d206c77aee15eb1c3e345cfa4883c38821',
         cropHash='184df2818a05dc02d1b427be9cbfc537c6835b722fa47bf08cdd43df82f20e66',
         inkHash='013bf1244c83f58d7032473f688fdb67437006206725b06c6d38f07460fe7129',
         cropName='h35906-jian-crop.png',oracleLabel='商代晚期 · 甲骨文合集 35906 · 黄组',
         later=[(1,'bronze','bronze-33_E8DE','bronze-32.woff2',0),(2,'seal','seal-27_85A6','seal-28.woff2',0),(3,'clerical','clerical-93_E842','clerical-44.woff2',3)]),
    dict(id='dig-earth-caves',char='陶',head='c033',number=5788,label='du1603bntk',group='InscriptionSentence1',order=2,
         bbox=(373,477,73,187),crop=(369,473,450,668),inkbounds=(7,6,75,188),
         original='71a0f2b455ab1c433345e422fb255d1b54d6c033c94d3e3d39048e5332e1573e',
         cropHash='9472650af5c6cea5a8a67f3bf7cb794fea25a6a423688f6bb94be08c17962d98',
         inkHash='ce5a2efd337840bde9f68889c50a1d7571397c5ddeca9e58febcc77a0347806f',
         cropName='h05788-tao-crop.png',oracleLabel='商代 · 甲骨文合集 5788',
         later=[(1,'bronze','bronze-34_E461','bronze-9.woff2',0),(2,'seal','seal-27_9676','seal-4.woff2',0),(3,'clerical','clerical-94_EB20','clerical-12.woff2',2)]),
]
def sha(b):return hashlib.sha256(b).hexdigest()
def write(p,data,check):
    p=ROOT/p
    if check: assert p.read_bytes()==data,p
    else:p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(data)
def js(p,s):
    return json.loads(re.sub(r',\s*}(?=\s*$)','}',(ROOT/p).read_text().split(s,1)[1].strip().rstrip(';')))
def png(img):
    b=io.BytesIO();img.save(b,format='PNG');return b.getvalue()
def export_course(course,check,obimd,data,m,records,glyphs):
    ID=course['id'];char=course['char'];number=course['number'];label=course['label']
    record_name=f'H{number}';fac_name=f'h{number:05}.jpg';original_path='facsimile/'+fac_name
    fac=SRC+fac_name; bbox=course['bbox'];crop=course['crop']
    ORIGINAL=course['original'];CROP=course['cropHash'];INK=course['inkHash']
    if obimd:
        record=next(x for x in data if x['RubbingName']==record_name)
        assert record['Facsimile']==original_path
        group=next(x for x in record['RecordUtilSentenceGroupVoList'] if x['GroupCategory']==course['group'])
        assert {'Position':','.join(map(str,bbox)),'OrderNumber':course['order'],'SeatFont':0,'Mark':-1,'Label':label,'SubLabel':label} in group['RecordUtilOracleCharVoList']
        assert m[label]=={'codepoint':char,'transcription':[char]}
        original=zipfile.ZipFile(obimd/'facsimile.zip').read(record['Facsimile'])
        write(fac,original,check)
    else:
        original=(ROOT/fac).read_bytes()
        assert sha((ROOT/(SRC+'LICENSE')).read_bytes())==HASHES['LICENSE']
    assert sha(original)==ORIGINAL
    img=Image.open(io.BytesIO(original)).convert('RGB').crop(crop)
    raw=png(img);assert sha(raw)==CROP
    mask=ImageOps.invert(img.convert('L'))
    assert mask.point(lambda p:255 if p>=96 else 0).getbbox()==course['inkbounds']
    alpha=Image.new('RGBA',img.size,(0,0,0,0));alpha.putalpha(mask)
    ink=png(alpha);assert sha(ink)==INK
    rawcrop=SRC+course['cropName'];inkPath=PATH+ID+'-oracle.png';image=PATH+ID+'-oracle.svg'
    write(rawcrop,raw,check);write(inkPath,ink,check)
    # The original animation player expects an embeddable SVG mask. Preserve
    # every raster pixel instead of vectorizing or tracing the source.
    w,h=img.size
    svg=(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><image width="{w}" height="{h}" href="data:image/png;base64,{base64.b64encode(ink).decode()}"/></svg>\n').encode()
    write(image,svg,check)
    key=ID+'-oracle'
    records[key]={'character':char,'period':0,'sourceRecord':record_name,'originalPath':original_path,'group':course['group'],'order':course['order'],'label':label,'bbox':list(bbox),'crop':list(crop),'sourceUrl':BASE,'license':'CC-BY-4.0','facsimile':fac,'facsimileSha256':ORIGINAL,'rawCrop':rawcrop,'rawCropSha256':CROP,'image':image,'sha256':sha(svg),'inkImage':inkPath,'inkSha256':INK}
    glyphs[key]={'image':image,'period':'甲骨文','label':course['oracleLabel'],'source':f'OBIMD（KLOBIP）专家摹本 {record_name}；保留原图像裁片、反相灰度透明墨像，CC BY 4.0。','url':BASE,'license':'CC BY 4.0','assetSource':BASE,'alt':f'甲骨文合集{number}专家摹本「{char}」字形'}
    manifest=(ROOT/'archive/typography/SHA256SUMS.txt').read_bytes().replace(b'\r\n',b'\n')
    assert sha(manifest)=='fd4bc3d07be2384df79cf3241ed40800587bd012a7fdd2582d2a384464d00996'
    hashes={name:digest for digest,name in (x.split() for x in manifest.decode().splitlines())}
    rows={r[0]:r for r in js(f'archive/shards/{course["head"]}.js',' = ')[char]}
    slots=js('archive/witness-fonts.js','window.ZimaiWitnessFonts=')[char]
    for i,script,wid,font,slot in course['later']:
        key=ID+'-'+script; r=rows[wid]
        assert r[1]==i and r[8]=='CC0-1.0' and not r[7] and slots[wid]==slot
        p=ROOT/'archive/typography'/font
        assert sha(p.read_bytes())==hashes[font]
        with TTFont(p) as f:
            g=f.getBestCmap()[ord(char)]
            if slot:
                table=f['GSUB'].table
                feat=next(fr.Feature for fr in table.FeatureList.FeatureRecord if fr.FeatureTag==f'ss{slot:02d}')
                assert len(feat.LookupListIndex)==1
                lookup=table.LookupList.Lookup[feat.LookupListIndex[0]]
                assert lookup.LookupType==1 and lookup.LookupFlag==0
                matches=[sub.mapping[g] for sub in lookup.SubTable if g in sub.mapping]
                assert len(matches)==1 and matches[0]!=g
                g=matches[0]
            gs=f.getGlyphSet();flip=(1,0,0,-1,0,0)
            bounds=BoundsPen(gs);gs[g].draw(TransformPen(bounds,flip))
            x,y,x2,y2=bounds.bounds;assert x2>x and y2>y
            pen=SVGPathPen(gs);gs[g].draw(TransformPen(pen,flip))
            cmds=pen.getCommands();assert cmds.startswith('M') and 'Z' in cmds
            image=PATH+key+'.svg'
            svg=f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {x2-x} {y2-y}">\n<path fill="#111" d="{cmds}"/>\n</svg>\n'.encode()
            write(image,svg,check)
        label=' · '.join(x for x in [r[4],r[2],r[3]] if x)
        records[key]={'character':char,'period':i,'witnessId':wid,'sourceUrl':r[6],'license':r[8],'image':image,'sha256':sha(svg),'font':str(p.relative_to(ROOT)),'slot':slot,'fontSha256':hashes[font]}
        glyphs[key]={'image':image,'period':['甲骨文','金文','小篆','隶书'][i],'label':label,'source':f'中研院小學堂字形资料 · {label} · 字形 {r[5]}；識印固定版本字体轮廓（{font}，slot {slot}）','url':r[6],'license':'CC0 1.0','assetSource':ATLAS+font,'alt':f'{label}「{char}」字形','witnessId':wid}
def main(check,obimd):
    data=m=None
    if obimd:
        for p,h in HASHES.items():assert sha((obimd/p).read_bytes())==h,p
        data=json.loads((obimd/'data.json').read_text())
        m=json.loads((obimd/'main.json').read_text())
        write(SRC+'LICENSE',(obimd/'LICENSE').read_bytes(),check)
    records={};glyphs={}
    for course in COURSES:
        export_course(course,check,obimd,data,m,records,glyphs)
    write(PATH+'curated-obimd29-sources.json',(json.dumps({'datasetCommit':PIN,'datasetHashes':HASHES,'records':records},ensure_ascii=False,indent=2)+'\n').encode(),check)
    start='// BEGIN GENERATED CURATED OBIMD29 GLYPHS';end='// END GENERATED CURATED OBIMD29 GLYPHS'
    block=start+'\nObject.assign(window.ANCIENT_GLYPHS, '+json.dumps(glyphs,ensure_ascii=False,indent=2)+');\n'+end
    p=ROOT/'batch-glyphs.js';old=p.read_text()
    if check:assert old[old.index(start):old.index(end)+len(end)]==block
    else:p.write_text(old[:old.index(start)]+block+old[old.index(end)+len(end):] if start in old else old.rstrip()+'\n\n'+block+'\n')
    print('PASS' if check else 'Generated',len(records),'exact OBIMD-backed witnesses')
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');p.add_argument('--obimd-dir',type=Path);a=p.parse_args();main(a.check,a.obimd_dir)
