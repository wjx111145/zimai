#!/usr/bin/env python3
"""Export verified archival bronze and clerical witnesses for 貝 and 弓."""
import importlib.util
import json
import hashlib
from pathlib import Path
import argparse

spec = importlib.util.spec_from_file_location('curated_four', Path(__file__).with_name('export-curated-four-glyphs.py'))
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)
base.UPSTREAM_FONT_BLOBS.update({
 'bronze-34.woff2':'dec9d094285229dfde7dde6c6a4b982baf7d4335',
 'clerical-47.woff2':'10c411a864d33c32be878b3ad573c817523fdb5e',
 'bronze-2.woff2':'e657946818be553a7c0afb905ae10955ece2a9eb',
 'seal-1.woff2':'a0aaa2532cc73edf93746f38a71b0d29522250a1',
 'clerical-4.woff2':'33b1f67a8a963d2f1116c872a135b2ccb0f19493',
})
RECORDS=(
 ('shell','貝','c030',(('bronze-32_ECA5','bronze-34.woff2'),('clerical-92_EAD4','clerical-47.woff2'))),
 ('bow','弓','c010',(('bronze-33_F5E9','bronze-2.woff2'),('seal-27_5F13','seal-1.woff2'),('clerical-94_E10D','clerical-4.woff2'))),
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
            base.require(p in (1,2,3) and row[8]=='CC0-1.0' and not row[7] and slots[char][wid]==0,'Invalid witness')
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
        originals = [('shell-oracle','oracle-42_ECCA'),('shell-seal','seal-27_8C9D')] if char=='貝' else [('bow-oracle','oracle-0934')]
        for key,wid in originals:
            row=by_id[wid]
            base.require(row[7] and row[8] in ('CC0-1.0','CC-BY-4.0'),'Invalid existing archive asset')
            data=(root/row[7]).read_bytes()
            if char=='弓':
                base.require(base.git_blob(data)=='59da62e7fde11b13c7f9140054381ce1cdeb0ee4','JGW blob pin failed')
                glyphs[key]=dict(image=row[7],period='甲骨文',label='甲骨文摹本 · JGW 0934',source='Qing-sheng Li and Yu-lin Bian (2026), Oracle Bone Glyphs: Parametric Vector Dataset (v0.3), doi:10.5281/zenodo.22467946 · JGW 0934',url=row[6],license='CC BY 4.0',assetSource=row[6],alt='JGW 0934 中「弓」的甲骨文字形',witnessId=wid)
            provenance[key]=dict(character=char,chunk=chunk,period=row[1],witnessId=wid,sourceUrl=row[6],license=row[8],image=row[7],gitBlob=base.git_blob(data),sha256=hashlib.sha256(data).hexdigest())
    manifest=(json.dumps(dict(atlasCommit=base.ATLAS,records=provenance),ensure_ascii=False,indent=2)+'\n').encode()
    base.write_or_check(root/'assets/glyphs/batch/curated-shell-bow-sources.json',manifest,check)
    start='// BEGIN CURATED SHELL BOW GLYPHS'
    end='// END CURATED SHELL BOW GLYPHS'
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
    print('PASS: five exact pinned outlines and three existing archival glyphs')
if __name__=='__main__':main()
