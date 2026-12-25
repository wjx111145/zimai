#!/usr/bin/env python3
"""Verify the original 人、牛 archive SVGs and export pinned slot-0 metal and clerical witnesses."""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
spec = importlib.util.spec_from_file_location("four", Path(__file__).with_name("export-curated-four-glyphs.py"))
four = importlib.util.module_from_spec(spec)
spec.loader.exec_module(four)
four.UPSTREAM_FONT_BLOBS.update({
    "bronze-7.woff2": "2483de778ef1167cf7ddeb09de680995ba2d0dab",
    "bronze-6.woff2": "687b4bbeed30a2cbf114c4be77c7c4c867314922",
    "clerical-9.woff2": "499337bc0b08ca0f423bffc94a3fff192f940cce",
    "clerical-10.woff2": "1ce6612d5ac33aa80b9d088392ae925de679ddb4",
})
ROOT = four.ROOT
RECORDS = (
    ("person","人","c003","oracle-42_F47E","seal-27_4EBA",("bronze-32_F71B","bronze-7.woff2"),("clerical-92_F564","clerical-10.woff2")),
    ("ox","牛","c019","oracle-41_E431","seal-27_725B",("bronze-31_E47B","bronze-6.woff2"),("clerical-91_E653","clerical-9.woff2")),
)
START = "// BEGIN GENERATED CURATED HUMAN GLYPHS"
END = "// END GENERATED CURATED HUMAN GLYPHS"
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check",action="store_true")
    args=parser.parse_args()
    m=(ROOT/"archive/typography/SHA256SUMS.txt").read_bytes().replace(b"\r\n",b"\n")
    assert hashlib.sha256(m).hexdigest()==four.MANIFEST_SHA
    hashes={name:digest for digest,name in (line.split() for line in m.decode("ascii").splitlines())}
    slots=four.assignment("archive/witness-fonts.js","window.ZimaiWitnessFonts=")
    glyphs, provenance={}, {}
    for prefix,char,chunk,oracle,seal,bronze,clerical in RECORDS:
        rows={r[0]:r for r in four.assignment(f"archive/shards/{chunk}.js",f'window.ZimaiArchiveShards["{chunk}"] = ')[char]}
        for period,witness in ((0,oracle),(2,seal)):
            row=rows[witness]
            key=prefix+"-"+four.PERIODS[period]
            assert row[1]==period and row[8]=="CC0-1.0" and row[7]==f"assets/glyphs/batch/{key}.svg"
            data=(ROOT/row[7]).read_bytes()
            provenance[key]={"character":char,"witnessId":witness,"period":period,"sourceUrl":row[6],"image":row[7],"license":row[8],"sha256":hashlib.sha256(data).hexdigest(),"gitBlob":four.git_blob(data)}
        for period,(witness,filename) in ((1,bronze),(3,clerical)):
            row=rows[witness]
            assert row[1]==period and row[8]=="CC0-1.0" and not row[7] and slots[char][witness]==0
            assert sum(x.startswith(four.PERIODS[period]+"-") and s==0 for x,s in slots[char].items())==1
            font=ROOT/"archive/typography"/filename
            data,name,view=four.export_outline(font,hashes[filename],char)
            key=prefix+"-"+four.PERIODS[period]
            image=f"assets/glyphs/batch/{key}.svg"
            four.write_or_check(ROOT/image,data,args.check)
            citation=" · ".join(dict.fromkeys(x for x in (row[4],row[2],row[3]) if x))
            url=four.ATLAS_BASE+"fonts/"+filename
            glyphs[key]={"image":image,"period":four.SCRIPTS[period],"label":citation+" · 由已核验字体轮廓导出","source":f"汉典字形资料 · {citation} · 字形 {row[5]}；由已核验字体轮廓导出（識印固定版本 {four.ATLAS}，{filename}，slot 0）","url":row[6],"license":"CC0 1.0","assetSource":url,"alt":f"{citation} 中「{char}」的{four.SCRIPTS[period]}字形","witnessId":witness}
            provenance[key]={"character":char,"witnessId":witness,"period":period,"sourceUrl":row[6],"image":image,"license":row[8],"font":str(font.relative_to(ROOT)),"fontUrl":url,"fontSha256":hashes[filename],"fontGitBlob":four.UPSTREAM_FONT_BLOBS[filename],"slot":0,"glyphName":name,"viewBox":view,"sha256":hashlib.sha256(data).hexdigest()}
    block=START+"\nObject.assign(window.ANCIENT_GLYPHS, "+json.dumps(glyphs,ensure_ascii=False,indent=2)+");\n"+END
    path=ROOT/"batch-glyphs.js"
    text=path.read_text()
    if args.check:
        assert text[text.index(START):text.index(END)+len(END)]==block
    else:
        if START in text: text=text[:text.index(START)]+block+text[text.index(END)+len(END):]
        else: text=text.rstrip()+"\n\n"+block+"\n"
        path.write_text(text)
    four.write_or_check(ROOT/"assets/glyphs/batch/curated-human-sources.json",(json.dumps({"atlasCommit":four.ATLAS,"records":provenance},ensure_ascii=False,indent=2)+"\n").encode(),args.check)
    print("PASS" if args.check else "Generated",len(provenance),"verified 人、牛 witnesses")
if __name__=="__main__": main()
