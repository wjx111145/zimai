#!/usr/bin/env python3
"""Export verified archival bronze and clerical witnesses for 馬 and 羊."""
import importlib.util
import json
import hashlib
from pathlib import Path
import argparse

spec = importlib.util.spec_from_file_location('curated_four', Path(__file__).with_name('export-curated-four-glyphs.py'))
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)
base.UPSTREAM_FONT_BLOBS.update({
    'bronze-38.woff2':'512e30540cffe3cd816dd292a3504f45b4e3ddb2',
    'clerical-53.woff2':'8658d953e674b8c8e823534a549dbfbac79e18d4',
    'bronze-11.woff2':'8439b0b929639a2c99dc08498b2415bb1e15bab3',
    'clerical-15.woff2':'df2dfc67f54d0944ef09a084e8c237b2616b6d68',
})
RECORDS = (
    ('horse','馬','c035',(('bronze-33_E881','bronze-38.woff2'),('clerical-93_E75D','clerical-53.woff2'))),
    ('sheep','羊','c024',(('bronze-31_F643','bronze-11.woff2'),('clerical-91_F4D5','clerical-15.woff2'))),
)
def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--check',action='store_true')
    check=parser.parse_args().check
    root=base.ROOT
    raw=(root/'archive/typography/SHA256SUMS.txt').read_bytes().replace(b'\r\n',b'\n')
    base.require(hashlib.sha256(raw).hexdigest()==base.MANIFEST_SHA,'Pinned manifest differs')
    hashes={f:h for h,f in (x.split() for x in raw.decode().splitlines())}
    slots=base.assignment('archive/witness-fonts.js','window.ZimaiWitnessFonts=')
    glyphs={}
    provenance={}
    for prefix,char,chunk,records in RECORDS:
        rows=base.assignment(f'archive/shards/{chunk}.js',f'window.ZimaiArchiveShards["{chunk}"] = ')[char]
        by_id={x[0]:x for x in rows}
        for wid,filename in records:
            row=by_id[wid]
            p=row[1]
            period=base.PERIODS[p]
            base.require(p in (1,3) and row[8]=='CC0-1.0' and not row[7] and slots[char][wid]==0,'Invalid witness')
            base.require(sum(x.startswith(period+'-') and y==0 for x,y in slots[char].items())==1,'Ambiguous default')
            path=root/'archive/typography'/filename
            svg,name,viewbox=base.export_outline(path,hashes[filename],char)
            key=f'{prefix}-{period}'
            image=f'assets/glyphs/batch/{key}.svg'
            base.write_or_check(root/image,svg,check)
            citation=' · '.join(dict.fromkeys(x for x in (row[4],row[2],row[3]) if x))
            url=base.ATLAS_BASE+'fonts/'+filename
            glyphs[key]=dict(image=image,period=base.SCRIPTS[p],label=citation+' · 由已核验字体轮廓导出',source=f'档案材料 · {citation} · 来源编号 {row[5]}；識印固定版本 {base.ATLAS}，{filename}，slot 0',url=row[6],license='CC0 1.0',assetSource=url,alt=f'{citation} 中「{char}」的{base.SCRIPTS[p]}字形，已核验字体轮廓',witnessId=wid)
            provenance[key]=dict(character=char,chunk=chunk,period=p,witnessId=wid,sourceUrl=row[6],license=row[8],image=image,font=str(path.relative_to(root)),fontSha256=hashes[filename],fontUrl=url,fontGitBlob=base.UPSTREAM_FONT_BLOBS[filename],slot=0,glyphName=name,viewBox=viewbox,sha256=hashlib.sha256(svg).hexdigest())
        # Existing two direct archive assets remain the main opener and seal; preserve original bytes.
        for key,wid in zip((f'{prefix}-oracle',f'{prefix}-seal'),('oracle-43_E37B','seal-27_99AC') if char=='馬' else ('oracle-41_F7F3','seal-27_7F8A')):
            row=by_id[wid]
            base.require(row[7] and row[8]=='CC0-1.0','Invalid existing archive asset')
            data=(root/row[7]).read_bytes()
            provenance[key]=dict(character=char,chunk=chunk,period=row[1],witnessId=wid,sourceUrl=row[6],license=row[8],image=row[7],gitBlob=base.git_blob(data),sha256=hashlib.sha256(data).hexdigest())
    manifest=(json.dumps(dict(atlasCommit=base.ATLAS,records=provenance),ensure_ascii=False,indent=2)+'\n').encode()
    base.write_or_check(root/'assets/glyphs/batch/curated-animal-sources.json',manifest,check)
    start='// BEGIN CURATED ANIMAL GLYPHS'
    end='// END CURATED ANIMAL GLYPHS'
    block=start+'\nObject.assign(window.ANCIENT_GLYPHS, '+json.dumps(glyphs,ensure_ascii=False,indent=2)+');\n'+end
    file=root/'batch-glyphs.js';existing=file.read_text()
    if check:
        base.require(block in existing,'Generated metadata differs')
    else:
        if start in existing:
            existing=existing[:existing.index(start)]+block+existing[existing.index(end)+len(end):]
        else:
            existing=existing.rstrip()+'\n\n'+block+'\n'
        file.write_text(existing)
    print('PASS: four exact pinned outlines and four existing archival glyphs')
if __name__=='__main__':main()
