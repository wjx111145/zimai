#!/usr/bin/env python3
"""Deterministic export of selected 木/禾 historical witnesses."""
import argparse, hashlib, json, importlib.util
from pathlib import Path
spec=importlib.util.spec_from_file_location("base", Path(__file__).with_name("export-curated-four-glyphs.py"))
base=importlib.util.module_from_spec(spec); spec.loader.exec_module(base)
root=base.ROOT
base.UPSTREAM_FONT_BLOBS.update({
    "bronze-6.woff2":"687b4bbeed30a2cbf114c4be77c7c4c867314922",
    "clerical-9.woff2":"499337bc0b08ca0f423bffc94a3fff192f940cce",
    "bronze-3.woff2":"9e82755ab8f22765a28eabc09e259784e01300e3",
    "clerical-4.woff2":"33b1f67a8a963d2f1116c872a135b2ccb0f19493",
})
RECORDS=[
("tree","木","c014","0428","8fb184a5443cee8571eee3ece4fbe45ebfc90dae", "bronze-32_E92A","bronze-6.woff2","seal-27_6728","clerical-92_E66C","clerical-9.woff2"),
("grain","禾","c022","0536","556762852c28f3d26683abdb1c3ba124373e99cc", "bronze-31_EA60","bronze-3.woff2","seal-27_79BE","clerical-92_EFC1","clerical-4.woff2")
]
def main():
    p=argparse.ArgumentParser(description=__doc__); p.add_argument("--check",action="store_true"); args=p.parse_args()
    manifest=(root/"archive/typography/SHA256SUMS.txt").read_bytes().replace(b"\r\n",b"\n")
    assert hashlib.sha256(manifest).hexdigest()==base.MANIFEST_SHA
    hashes={name:digest for digest,name in (line.split() for line in manifest.decode().splitlines())}
    slots=base.assignment("archive/witness-fonts.js","window.ZimaiWitnessFonts=")
    glyphs={}; evidence={}
    for prefix,char,chunk,jgw,blob,bronze,bfont,seal,clerical,cfont in RECORDS:
        rows={r[0]:r for r in base.assignment(f"archive/shards/{chunk}.js",f'window.ZimaiArchiveShards["{chunk}"] = ')[char]}
        for i,(w,font) in enumerate([("oracle-"+jgw,None),(bronze,bfont),(seal,None),(clerical,cfont)]):
            row=rows[w]; key=prefix+"-"+base.PERIODS[i]; assert row[1]==i
            if i==0:
                assert row[8]=="CC-BY-4.0" and row[6]==base.JGW+jgw+".svg" and base.git_blob((root/row[7]).read_bytes())==blob
                image=row[7]; source_url=row[6]; label=f"档案归字摹本 · JGW {jgw}"
                source=f"Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「{char}」，编号 {jgw}；原始 SVG"
                license="CC BY 4.0"; details={"gitBlob":blob}
            else:
                assert row[8]=="CC0-1.0" and slots[char][w]==0
                assert sum(1 for a,b in slots[char].items() if a.startswith(base.PERIODS[i]+"-") and b==0)==1
                label=" · ".join(x for x in (row[4],row[2],row[3]) if x)
                license="CC0 1.0"; source=f"历史字形资料 · {label} · 字形 {row[5]}"
                if font:
                    assert not row[7]
                    svg,name,viewbox=base.export_outline(root/"archive/typography"/font,hashes[font],char)
                    image=f"assets/glyphs/batch/{key}.svg"; base.write_or_check(root/image,svg,args.check)
                    source_url=base.ATLAS_BASE+"fonts/"+font
                    source+=f"；識印固定版本 {base.ATLAS}，{font}，slot 0 字体轮廓"
                    details={"font":font,"fontSha256":hashes[font],"fontGitBlob":base.UPSTREAM_FONT_BLOBS[font],"slot":0,"glyphName":name,"viewBox":viewbox}
                else:
                    assert row[7] and (root/row[7]).is_file()
                    image=row[7]; source_url=("https://github.com/zhouyongh/hanzi-glyphs-svg/blob/main/glyphs/seal/"+("3DFA9" if char=="木" else "3E3D3")+".svg"); details={}
            glyphs[key]={"image":image,"period":base.SCRIPTS[i],"label":label,"source":source,"url":row[6],"license":license,"assetSource":source_url,"alt":f"{label} 中「{char}」的{base.SCRIPTS[i]}字形","witnessId":w}
            evidence[key]={"character":char,"chunk":chunk,"witnessId":w,"sourceUrl":row[6],"license":row[8],"image":image,"assetSource":source_url,"sha256":hashlib.sha256((root/image).read_bytes()).hexdigest(),**details}
    start="// BEGIN GENERATED CURATED PLANTS"
    end="// END GENERATED CURATED PLANTS"
    block=start+"\nObject.assign(window.ANCIENT_GLYPHS, "+json.dumps(glyphs,ensure_ascii=False,indent=2)+");\n"+end
    path=root/"batch-glyphs.js"; original=path.read_text()
    if args.check: assert original.split(start)[1].split(end)[0]==block.split(start)[1].split(end)[0]
    elif start in original:
        assert original.count(start)==original.count(end)==1
        first,last=original.index(start),original.index(end)+len(end)
        path.write_text(original[:first]+block+original[last:])
    else: path.write_text(original.rstrip()+"\n\n"+block+"\n")
    base.write_or_check(root/"assets/glyphs/batch/curated-plants-sources.json",(json.dumps({"atlasCommit":base.ATLAS,"records":evidence},ensure_ascii=False,indent=2)+"\n").encode(),args.check)
    print("PASS: Eight exact 木/禾 witnesses")
if __name__=="__main__": main()
